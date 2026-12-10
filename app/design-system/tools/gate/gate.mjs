#!/usr/bin/env node
// The browser gate: opens real pages in headless Chrome and fails on what a person or a checker would reject. A page that passes is
// not "accessible" or "well designed" (axe covers about a third of WCAG; taste and optical balance are judged by eye), but a page
// that fails is wrong.
//
//   node tools/gate/gate.mjs --url <url> [--url <url2>] [--out .gate] [--themes light,dark] [--devices mobile,tablet,desktop]
//                            [--allow rule,rule] [--max-off-grid 0.2] [--json]
//
// Per url, theme and device (375px with touch, 768px, 1280px):
//   axe (WCAG A/AA 2.x and best practice), touch targets proven by hit-testing, sideways scroll, row heights, input font size,
//   the rendered anti-slop rules (tools/gate/dom-rules.mjs), fonts and font sizes against the theme's tokens, the share of spacing off the
//   4px grid, console errors, failed requests, and a screenshot in --out.
// Exit 1 on any blocking finding. Not blocking: the off-grid share is reported, and fails only above --max-off-grid.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { createRequire } from "node:module"
import { createHash } from "node:crypto"
import { chromium } from "playwright-core"
import { findChrome } from "../lib/storybook-run.mjs"
import { measure } from "../lib/measure.mjs"
import { domScan } from "./dom-rules.mjs"

const require = createRequire(import.meta.url)
const root = path.resolve(import.meta.dirname, "..", "..")
// Allowed font sizes come from the built UID theme (written by `npm run tokens:export`): every --font-size-* and --text-*-size token.
const tokensFile = path.join(root, "dist", "platforms", "json", "tokens.json")
if (!fs.existsSync(tokensFile)) throw new Error("dist/platforms/json/tokens.json is missing: run `npm run theme:build && npm run tokens:export` first")
const themeTokens = JSON.parse(fs.readFileSync(tokensFile, "utf8")).light
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]
const ROW = { sm: 32, default: 40, lg: 48, "icon-sm": 32, icon: 40, "icon-lg": 48 }
const px = (rem) => parseFloat(rem) * 16
const SIZES = [...new Set(Object.entries(themeTokens).filter(([k]) => /^--font-size-|^--text-.+-size$/.test(k)).map(([, v]) => px(v)))]
// Astryx changes its type tokens by device (touch scaling "dynamic type" and a coarse-pointer adaptation in the theme), so the allowed
// sizes are also measured in the page itself: a probe element per token reads the size that token really resolves to there.
const FONTS = ["noto sans thai", "geist mono"]
const SIZE_TOKENS = Object.keys(themeTokens).filter((k) => /^--font-size-|^--text-.+-size$/.test(k))
const DEVICES = {
  mobile: { viewport: { width: 375, height: 800 }, coarse: true, opts: { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
  tablet: { viewport: { width: 768, height: 1024 }, coarse: false, opts: {} },
  desktop: { viewport: { width: 1280, height: 800 }, coarse: false, opts: {} },
}

/** `touch: false` skips the 44px touch-target check: a product whose brief says "Touch: no" keeps Astryx's own control sizes at every width. */
/** Runs the gate. Returns { findings, pages }. `findings` are blocking unless `info`. */
export async function gate({ urls, out, themes = ["light", "dark"], devices = ["mobile", "tablet", "desktop"], allow = [], maxOffGrid = 0.2, touch = true, log = () => {} }) {
  const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8")
  const exe = findChrome()
  const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
  const findings = [], pages = []
  fs.mkdirSync(out, { recursive: true })
  try {
    for (const url of urls) for (const theme of themes) for (const d of devices) {
      const dev = DEVICES[d]
      const page = await (await browser.newContext({ viewport: dev.viewport, ...dev.opts, colorScheme: theme })).newPage()
      const errors = []
      page.on("pageerror", (e) => errors.push(`script error: ${e.message.slice(0, 140)}`))
      page.on("console", (m) => m.type() === "error" && !/favicon|Failed to load resource.*404/.test(m.text()) && errors.push(`console: ${m.text().slice(0, 140)}`))
      page.on("requestfailed", (r) => !/favicon/.test(r.url()) && errors.push(`request failed: ${r.url().slice(0, 100)}`))
      const where = { url, theme, device: d }
      try {
        await page.goto(url, { waitUntil: "load", timeout: 60000 })
        await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {})
        await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme)
        await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" })
        await page.evaluate(() => document.fonts.ready)
        await page.waitForTimeout(300)
        await page.evaluate(axeSource)
        const violations = await page.evaluate(async (tags) => {
          const { violations } = await window.axe.run(document.body, { runOnly: { type: "tag", values: tags }, rules: { region: { enabled: false } } })
          // label-content-name-mismatch: axe 4.x drops every combining mark (Thai vowels and tone marks: \u0E31, \u0E34-\u0E3A, \u0E47-\u0E4E) before it
          // splits the words, so a Thai name that begins with its visible words ("เพิ่ม" in "เพิ่มไฟล์") is cut into different pieces and reported.
          // A node is kept only when its accessible name really does not contain its visible text (spaces and joiners ignored, as Thai has none),
          // the visible text read both as axe reads it and as the browser renders it (axe leaves out a word kept whole in an inline-block inside
          // a line-clamped box, so its text has a hole the name has not).
          const plain = (x) => x.normalize("NFC").toLowerCase().replace(/[\s\u00AD\u200B-\u200D\u2060\uFEFF]+/g, "")
          const real = (n) => {
            try {
              const el = document.querySelector(n.target[0]); if (!el || n.target.length > 1) return true
              window.axe.setup(document)
              try {
                const vis = window.axe.commons.text.visibleVirtual(window.axe.utils.getNodeFromTree(el), false, false, { ignoreIconLigature: true })
                const name = plain(window.axe.commons.text.accessibleText(el))
                return !name.includes(plain(vis)) && !name.includes(plain(el.innerText ?? ""))
              } finally { window.axe.teardown() }
            } catch { return true }
          }
          return violations.map((v) => ({ id: v.id, help: v.help, nodes: (v.id === "label-content-name-mismatch" ? v.nodes.filter(real) : v.nodes).map((n) => ({ target: n.target, html: n.html })) })).filter((v) => v.nodes.length)
        }, TAGS)
        // The target names the first node (as axe does); `html` is its opening tag, so an allow line can name a node whose selector is only a generated id.
        for (const v of violations) findings.push({ ...where, rule: `axe:${v.id}`, target: v.nodes[0].target.join(" ").slice(0, 80), html: v.nodes[0].html.slice(0, 200), why: v.help })
        for (const m of await page.evaluate(measure, { coarse: touch && dev.coarse, ROW, COARSE_MIN: 44 })) findings.push({ ...where, ...m })
        const live = await page.evaluate((tokens) => {
          const host = document.querySelector("[data-astryx-theme]") ?? document.body
          return tokens.map((tk) => { const el = document.createElement("span"); el.style.cssText = `position:absolute;visibility:hidden;font-size:var(${tk})`; host.appendChild(el); const v = parseFloat(getComputedStyle(el).fontSize); el.remove(); return v }).filter(Boolean)
        }, SIZE_TOKENS)
        const sizes = [...new Set([...SIZES, ...live.map((n) => Math.round(n * 100) / 100)])]
        for (const f of await page.evaluate(domScan, { fonts: FONTS, sizes, grid: 4 })) {
          if (f.rule === "off-grid-spacing") { if (f.ratio > maxOffGrid) findings.push({ ...where, ...f, info: false, why: `${f.why} (limit ${(maxOffGrid * 100).toFixed(0)}%)` }); else findings.push({ ...where, ...f, info: true }) }
          else findings.push({ ...where, ...f })
        }
        for (const e of errors) findings.push({ ...where, rule: "runtime-error", target: "page", why: e })
        // A long address (Thai words in a query are percent-encoded, nine characters a letter) would pass the file system's 255-byte name limit
        // (ENAMETOOLONG, reported as a gate-error): such a name keeps its first 120 characters and a short hash of the whole.
        const base = (new URL(url).pathname + new URL(url).hash).replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "index"
        const name = base.length > 160 ? `${base.slice(0, 120)}-${createHash("sha1").update(base).digest("hex").slice(0, 10)}` : base
        const file = path.join(out, `${name}--${theme}-${d}.png`)
        await page.screenshot({ path: file, fullPage: true })
        pages.push({ ...where, screenshot: file })
        log(`${url} ${theme} ${d}`)
      } catch (err) {
        findings.push({ ...where, rule: "gate-error", target: "page", why: String(err).slice(0, 160) })
      }
      await page.context().close()
    }
    // prefers-reduced-motion: with it on and no animation switched off by the gate, nothing may keep moving. A looping or long animation
    // that still runs is a finding; short state changes are fine (the duration tokens drop to 0.01ms).
    for (const url of urls) {
      const page = await (await browser.newContext({ viewport: DEVICES.desktop.viewport, reducedMotion: "reduce" })).newPage()
      const where = { url, theme: "light", device: "reduced-motion" }
      try {
        await page.goto(url, { waitUntil: "load", timeout: 60000 })
        await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {})
        await page.waitForTimeout(700)
        const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && (a.effect?.getComputedTiming().iterations === Infinity || (a.effect?.getComputedTiming().duration ?? 0) > 100)).map((a) => (a.effect?.target?.getAttribute?.("data-slot") ?? a.effect?.target?.tagName ?? "?") + " " + (a.animationName ?? a.transitionProperty ?? "")))
        for (const r of [...new Set(running)].slice(0, 5)) findings.push({ ...where, rule: "reduced-motion", target: r, why: "still animating with prefers-reduced-motion: reduce" })
      } catch (err) {
        findings.push({ ...where, rule: "gate-error", target: "page", why: String(err).slice(0, 160) })
      }
      await page.context().close()
    }
  } finally { await browser.close() }
  // by-design exceptions, each with a reason: tools/gate/allow.json ({ url substring, rule, optional target substring }). The target substring is
  // looked for in the node's selector and, for an axe finding, in its opening tag (a node named by a generated id is found by its attributes).
  const allowFile = path.join(import.meta.dirname, "allow.json")
  const byDesign = fs.existsSync(allowFile) ? JSON.parse(fs.readFileSync(allowFile, "utf8")) : []
  const allowed = (f) => allow.includes(f.rule) || byDesign.some((a) => a.rule === f.rule && f.url.includes(a.url) && (!a.target || String(f.target).includes(a.target) || String(f.html ?? "").includes(a.target)))
  return { findings: findings.filter((f) => !allowed(f)), pages }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const all = (name) => args.flatMap((a, i) => (a === name ? [args[i + 1]] : []))
  const one = (name, d) => all(name)[0] ?? d
  const urls = all("--url")
  if (!urls.length) { console.error("usage: node tools/gate/gate.mjs --url <url> [--url ...] [--out .gate] [--themes light,dark] [--devices mobile,tablet,desktop] [--allow rule,rule] [--max-off-grid 0.2] [--json]"); process.exit(2) }
  const { findings, pages } = await gate({ urls, out: path.resolve(one("--out", path.join(root, ".gate"))), themes: one("--themes", "light,dark").split(","), devices: one("--devices", "mobile,tablet,desktop").split(","), allow: one("--allow", "").split(",").filter(Boolean), maxOffGrid: Number(one("--max-off-grid", "0.2")), log: (m) => !args.includes("--json") && console.error("  checked " + m) })
  const blocking = findings.filter((f) => !f.info)
  if (args.includes("--json")) console.log(JSON.stringify({ pages, findings }, null, 2))
  else {
    const byRule = Object.groupBy(blocking, (f) => f.rule)
    for (const [rule, list] of Object.entries(byRule)) {
      console.log(`\n${rule} x${list.length}`)
      const seen = new Set()
      for (const f of list) { const k = `${f.target}|${f.why}`; if (seen.has(k)) continue; seen.add(k); console.log(`  ${new URL(f.url).pathname}${new URL(f.url).hash} (${f.theme}, ${f.device}) ${f.target} ${f.why ?? ""}`) }
    }
    for (const f of findings.filter((x) => x.info && x.rule === "off-grid-spacing" && x.theme === "light" && x.device === "desktop")) console.log(`\ninfo: ${new URL(f.url).pathname}${new URL(f.url).hash}: ${f.why}`)
    console.log(`\n${pages.length} page view(s) checked, ${blocking.length} blocking finding(s). Screenshots in ${path.relative(process.cwd(), path.resolve(one("--out", path.join(root, ".gate"))))}.`)
  }
  process.exit(blocking.length ? 1 : 0)
}
