#!/usr/bin/env node
// Headless version of the Chrome checks in .claude/skills/responsive-qa (sections A and B2-B4). It exists because the Chrome MCP
// server is not available to the headless sessions the pipeline starts. axe (B1), touch targets by hit-test, sideways scroll and the
// rendered slop rules are `npm run ds:gate:app`; run that too. This script measures what the gate does not:
//   A  every route x 375/768/1280: screenshot, console errors/warnings, sideways scroll, small tap targets, one h1 and one main
//   B2 reflow at 320 CSS px (WCAG 1.4.10)
//   B3 200% text size + text spacing (WCAG 1.4.4, 1.4.12): sideways scroll and clipped text
//   B4 keyboard walk at 375 and 1280: Tab through the page, focus must not be covered (WCAG 2.4.11), the order is printed
//
//   node tools/gate/qa-probe.mjs [--app apps/virtual-agent] [--routes /,/login] [--out <dir>] [--no-build] [--max-tabs 40]
// From the repository root: npm run ds:qa-probe -- --app apps/virtual-agent --routes /
// Prints one JSON object (and a table) and exits 1 when any check fails. A check that cannot run is `not run: <reason>`, never pass.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright-core"
import { findChrome, serveDir } from "../lib/storybook-run.mjs"

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..")
const args = process.argv.slice(2)
const one = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d }
const app = path.resolve(repo, one("--app", "apps/prototype"))
const out = path.resolve(one("--out", path.join(os.tmpdir(), "uid-qa-probe")))
const maxTabs = Number(one("--max-tabs", "40"))
const routes = one("--routes", "/").split(",")
const PORT = Number(one("--port", process.env.UID_PROBE_PORT ?? "6152"))
fs.mkdirSync(out, { recursive: true })
if (!args.includes("--no-build")) execFileSync("npm", ["run", "build"], { cwd: app, stdio: "inherit" })
if (!fs.existsSync(path.join(app, "dist", "index.html"))) {
  console.log(JSON.stringify({ verdict: "not run", reason: `no build at ${path.join(app, "dist")}` }))
  process.exit(2)
}

const WIDTHS = [375, 768, 1280]
const url = (r) => `http://localhost:${PORT}/index.html${r === "/" ? "" : "#" + r}`
const slug = (r) => (r === "/" ? "root" : r.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""))

// the target-size probe of the skill (touch rule applies to actions, not inputs; dense containers are reviewed, not failed)
const TOUCH = () => {
  const touch = innerWidth < 1024
  const items = [...document.querySelectorAll("a[href],button,[role=button]")]
    .map((e) => ({ e, r: e.getBoundingClientRect() }))
    .filter((x) => x.r.width > 1 && x.r.height > 1 && x.e.getAttribute("tabindex") !== "-1" && !x.e.closest("p,li") && !["checkbox", "radio", "switch"].includes(x.e.getAttribute("role")))
    .map((x) => ({
      n: x.e.tagName + ":" + (x.e.getAttribute("aria-label") || x.e.textContent.trim().slice(0, 20)) + " " + Math.round(x.r.width) + "x" + Math.round(x.r.height),
      h: x.r.height, dense: !!x.e.closest("table,[role=toolbar],[role=grid],[role=listbox],[role=menu]"),
    }))
  return {
    overflowX: document.documentElement.scrollWidth > innerWidth,
    fail: touch ? items.filter((x) => x.h < 44 && !x.dense).map((x) => x.n) : [],
    review: items.filter((x) => x.dense && x.h < 44).map((x) => x.n),
    h1: document.querySelectorAll("h1").length, main: document.querySelectorAll("main,[role=main]").length,
  }
}
// elements 1px high or wide are the screen-reader-only pattern (skip link, hidden labels), hidden on purpose, so they are not clipped text
const SPACING = async () => {
  const st = document.createElement("style")
  st.textContent = "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}"
  document.head.append(st)
  document.documentElement.style.fontSize = "200%"
  await new Promise((r) => setTimeout(r, 300))
  const clipped = [...document.querySelectorAll("body *")].filter((e) => {
    const c = getComputedStyle(e)
    return /hidden|clip/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 1 && e.clientHeight > 1 && e.clientWidth > 1 && e.textContent.trim()
  }).map((e) => e.tagName + "." + String(e.className).slice(0, 40))
  return { overflowX: document.documentElement.scrollWidth > innerWidth, clippedN: clipped.length, clipped: clipped.slice(0, 5) }
}
const OBSCURED = () => {
  const el = document.activeElement
  if (!el || el === document.body) return null
  const r = el.getBoundingClientRect()
  const p = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
  const name = el.tagName + (el.getAttribute("aria-label") ? "[" + el.getAttribute("aria-label") + "]" : "") + (el.textContent.trim() ? ":" + el.textContent.trim().slice(0, 20) : "")
  return { el: name, covered: !(p && (el.contains(p) || p.contains(el))), visible: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight }
}

const server = serveDir(path.join(app, "dist"), PORT)
const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
const results = []
const add = (route, check, pass, detail) => results.push({ route, check, pass, detail })

async function open(width, route, mobile) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, ...(mobile ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}) })
  const page = await ctx.newPage()
  const logs = []
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) logs.push(`${m.type()}: ${m.text().slice(0, 160)}`) })
  page.on("pageerror", (e) => logs.push(`pageerror: ${String(e).slice(0, 160)}`))
  await page.goto(url(route), { waitUntil: "networkidle" })
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" })
  await page.waitForTimeout(400)
  return { ctx, page, logs }
}

try {
  for (const route of routes) {
    for (const w of WIDTHS) {
      const { ctx, page, logs } = await open(w, route, w === 375)
      const shot = path.join(out, `${slug(route)}-${w}.png`)
      await page.screenshot({ path: shot, fullPage: true })
      const m = await page.evaluate(TOUCH)
      add(route, `A layout ${w}: sideways scroll`, !m.overflowX, m.overflowX ? "page scrolls sideways" : "none")
      add(route, `A tap targets ${w}`, m.fail.length === 0, m.fail.length ? m.fail.slice(0, 6).join("; ") : `review ${m.review.length}`)
      add(route, `A console ${w}`, logs.length === 0, logs.slice(0, 4).join(" | ") || "clean")
      if (w === 1280) add(route, "A structure: one h1, one main", m.h1 === 1 && m.main === 1, `h1=${m.h1} main=${m.main}`)
      add(route, `A screenshot ${w}`, true, shot)
      await ctx.close()
    }
    {
      const { ctx, page } = await open(320, route, true)
      const m = await page.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth, sw: document.documentElement.scrollWidth, iw: innerWidth }))
      add(route, "B2 reflow 320", !m.overflowX, `scrollWidth ${m.sw} / innerWidth ${m.iw}`)
      await ctx.close()
    }
    {
      const { ctx, page } = await open(1280, route, false)
      const m = await page.evaluate(SPACING)
      add(route, "B3 200% text + spacing", !m.overflowX && m.clippedN === 0, `overflowX=${m.overflowX} clipped=${m.clippedN} ${m.clipped.join(",")}`)
      await ctx.close()
    }
    for (const w of [375, 1280]) {
      const { ctx, page } = await open(w, route, w === 375)
      const order = []
      let covered = []
      for (let i = 0; i < maxTabs; i++) {
        await page.keyboard.press("Tab")
        const f = await page.evaluate(OBSCURED)
        if (!f) continue
        if (order.length && order[order.length - 1] === f.el && i > 3) { /* focus stayed: end of the page or a trap, stop */ break }
        order.push(f.el)
        if (f.covered || !f.visible) covered.push(f.el)
      }
      add(route, `B4 keyboard ${w}: focus not covered`, covered.length === 0 && order.length > 0,
        order.length === 0 ? "no element received focus" : `${order.length} stops; covered/hidden: ${covered.slice(0, 5).join("; ") || "none"}; first: ${order.slice(0, 4).join(" > ")}`)
      await ctx.close()
    }
  }
} catch (e) {
  results.push({ route: "-", check: "probe", pass: false, detail: `not run: ${String(e).slice(0, 200)}` })
} finally {
  await browser.close()
  server.close()
}
const failed = results.filter((r) => !r.pass)
console.log("| route | check | pass | detail |\n|---|---|---|---|")
for (const r of results) console.log(`| ${r.route} | ${r.check} | ${r.pass ? "pass" : "FAIL"} | ${String(r.detail).replace(/\|/g, "/")} |`)
console.log(`\nqa-probe: ${failed.length ? "FAIL" : "PASS"} · ${failed.length} failing of ${results.length} checks (screenshots in ${out}; axe and hit-test targets: npm run ds:gate:app)`)
process.exit(failed.length ? 1 : 0)
