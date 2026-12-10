#!/usr/bin/env node
// Screenshots of routes at the product's widths (the Widths line of design/brief.md) plus one page to look at them. From the folder holding apps/:
//   npm run shots -- --app apps/<name> --case ../design/cases/C-07-x.md            -> ../design/review/C-07/
//   npm run shots -- --app apps/<name> --routes /a,/b --out ../design/review/x     any routes
//   ... --compare   pairs routes /direction/a/<screen> with /direction/b/<screen> side by side
//   ... --widths 1920,1280   other widths than the brief's
//   ... --grid      draws the column grid of the current step over the work area: translucent bands in the supporting blue (about 10%) with a 1px line
//                   at each column edge, above the content, pointer-events none. It reads --grid-columns, --grid-gutter and --grid-margin from the
//                   first element under the main region that defines them (the work area's page box, padded by the margin) and caps the content part
//                   at --grid-max when the app sets it (centred). Files get "--grid" before the extension.
//   ... --nav collapsed   collapses the side nav before each shot (clicks the rail's own collapse button, the side nav button that is not an item);
//                   widths where the nav is a drawer are shot as they are. Files get "--nav-collapsed" before the extension.
//   Each run replaces only its own files (its routes, its kind: plain, --grid, --nav-collapsed, both), so kinds and runs can share one folder;
//   index.html lists every shot of the run's routes in the folder.
import fs from "node:fs"
import path from "node:path"
import { flag, opt, readCase, root, start } from "./lib.mjs"
import { url } from "./lib.mjs"

const one = opt("--case")
const c = one ? readCase(path.resolve(process.cwd(), one)) : null
const routes = opt("--routes") ? opt("--routes").split(",").map((r) => r.trim()).filter(Boolean) : c?.routes ?? []
if (!routes.length) { console.error("no routes: give --routes /a,/b or a --case whose Screens table lists routes"); process.exit(2) }
const out = path.resolve(root, opt("--out", `../design/review/${c?.id ?? "shots"}`))
// widths: --widths, else the "Widths: 1280, 1024" line of the product's brief, else 1280 and 375
const briefFile = path.resolve(root, "../design/brief.md")
const briefWidths = fs.existsSync(briefFile) ? (fs.readFileSync(briefFile, "utf8").match(/^\**Widths:?\**:?\s*([\d ,]+)/m) ?? [])[1] : null
const widths = (opt("--widths") ?? briefWidths ?? "1280,375").split(",").map((w) => Number(w.trim())).filter(Boolean)
const mode = opt("--mode", "light")
const grid = flag("--grid")
const navCollapsed = opt("--nav") === "collapsed"
const suffix = `${navCollapsed ? "--nav-collapsed" : ""}${grid ? "--grid" : ""}`
const kindOf = (f) => (f.match(/--\d+((?:--nav-collapsed)?(?:--grid)?)\.png$/) ?? [])[1]
fs.mkdirSync(out, { recursive: true })

const { base, browser, stop } = await start()
const name = (r) => r.replace(/^#?\//, "").replace(/[^a-zA-Z0-9]+/g, "_") || "index"
// Replace only this run's own files: same kind, same routes.
for (const f of fs.readdirSync(out)) if (f.endsWith(".png") && kindOf(f) === suffix && routes.some((r) => f.startsWith(`${name(r)}--`) && /^\d/.test(f.slice(name(r).length + 2)))) fs.rmSync(path.join(out, f))
const shots = []
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 812 : 800 }, colorScheme: mode, deviceScaleFactor: 2 })
  const page = await ctx.newPage()
  for (const r of routes) {
    // A fresh document per route: a page with unsaved input (a form) blocks the next hash change on purpose, so a same-document jump would shoot the old page.
    await page.goto("about:blank")
    await page.goto(url(base, r)); await page.waitForLoadState("networkidle"); await page.waitForTimeout(400); await page.evaluate(() => document.fonts.ready)
    // The app shell scrolls inside its main area, so a full-page shot of the document stops at the viewport. Grow the viewport to the tallest inner scroller first.
    // A route that opens a drawer or a dialog is shot at the viewport's height: a full-page shot stretches the floating surface to the page.
    // What sits below a scroller in the window (a sticky footer) is added, so the grown viewport shows the scroller's whole content above it.
    // A page region marked data-shot-fixed is the window by design (the Playbook editor): its inner scrollers do not grow the shot.
    if (navCollapsed) {
      const hit = await page.evaluate(() => {
        const b = [...document.querySelectorAll(".astryx-side-nav button")].filter((x) => !x.closest(".astryx-side-nav-item") && x.getBoundingClientRect().width > 0).pop()
        if (!b) return false
        b.click(); return true
      })
      if (hit) await page.waitForTimeout(700)
    }
    const floating = await page.evaluate(() => [...document.querySelectorAll('dialog[open], [role="dialog"], [role="alertdialog"]')].some((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 }))
    const tall = floating ? 0 : await page.evaluate(() => Math.max(document.documentElement.scrollHeight, ...[...document.querySelectorAll("*")].filter((e) => e.scrollHeight > e.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowY) && !e.closest("[data-shot-fixed]")).map((e) => e.scrollHeight + e.getBoundingClientRect().top + Math.max(0, window.innerHeight - e.getBoundingClientRect().bottom))))
    const vh = w < 600 ? 812 : 800
    if (tall > vh) { await page.setViewportSize({ width: w, height: Math.min(Math.ceil(tall), 6000) }); await page.waitForTimeout(150) }
    if (grid) await page.evaluate(() => {
      const main = document.querySelector('[role="main"], main') ?? document.body
      const host = [main, ...main.querySelectorAll("*")].find((e) => getComputedStyle(e).getPropertyValue("--grid-columns").trim())
      if (!host) return
      const px = (v) => { const d = document.createElement("div"); d.style.cssText = `position:absolute;visibility:hidden;inline-size:var(${v}, 0px)`; host.appendChild(d); const x = d.getBoundingClientRect().width; d.remove(); return x }
      const cs = getComputedStyle(host)
      const n = Number(cs.getPropertyValue("--grid-columns")), g = px("--grid-gutter"), m = px("--grid-margin"), max = px("--grid-max") || Infinity
      if (cs.position === "static") host.style.position = "relative"
      const inner = host.clientWidth - 2 * m, w = Math.min(inner, max), left = m + (inner - w) / 2, col = (w - (n - 1) * g) / n
      const lay = document.createElement("div")
      lay.setAttribute("aria-hidden", "true")
      lay.style.cssText = `position:absolute;inset-block:0;inset-inline-start:${left}px;inline-size:${w}px;pointer-events:none;z-index:2147483000`
      for (let i = 0; i < n; i++) {
        const c = document.createElement("div")
        c.style.cssText = `position:absolute;inset-block:0;inset-inline-start:${i * (col + g)}px;inline-size:${col}px;background:rgba(59,130,246,.10);box-shadow:inset 1px 0 rgba(59,130,246,.7),inset -1px 0 rgba(59,130,246,.7)`
        lay.appendChild(c)
      }
      host.appendChild(lay)
    })
    const file = `${name(r)}--${w}${suffix}.png`
    // A page taller than the 6000px window is stitched by Chrome from several captures, and a sticky header (and anything painted in
    // the same pass) is drawn again on each tile. Such a page is shot once more in a window as tall as the page, at a pixel ratio of 1
    // so the capture stays under Chrome's 16384px texture limit. (Copied back from napasin-portfolio, 2026-12-10.)
    if (!floating && !grid && !navCollapsed && tall > 6000) {
      const h = Math.min(Math.ceil(tall), 16000)
      const big = await browser.newContext({ viewport: { width: w, height: h }, colorScheme: mode, deviceScaleFactor: 1 })
      const bp = await big.newPage()
      await bp.goto(url(base, r)); await bp.waitForLoadState("networkidle"); await bp.waitForTimeout(600); await bp.evaluate(() => document.fonts.ready)
      await bp.screenshot({ path: path.join(out, file) })
      await big.close()
      shots.push({ route: r, w, file })
      await page.setViewportSize({ width: w, height: vh })
      continue
    }
    await page.screenshot({ path: path.join(out, file), fullPage: !floating })
    shots.push({ route: r, w, file })
    if (tall > vh) await page.setViewportSize({ width: w, height: vh })
  }
  await ctx.close()
}
await stop()

const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch])
const fig = (s) => s ? `<figure><figcaption>${esc(s.route)} · ${s.w}</figcaption><a href="${s.file}"><img src="${s.file}" loading="lazy" style="max-width:${s.w}px"></a></figure>` : "<figure></figure>"
let body = ""
if (flag("--compare")) {
  const screens = [...new Set(routes.map((r) => (r.match(/direction\/[ab]\/(.+)$/) ?? [])[1]).filter(Boolean))]
  for (const sc of screens) for (const w of widths) {
    const pick = (d) => shots.find((s) => s.w === w && s.route.endsWith(`direction/${d}/${sc}`))
    body += `<h2>${esc(sc)} · ${w}</h2><div class="pair"><div><h3>A</h3>${fig(pick("a"))}</div><div><h3>B</h3>${fig(pick("b"))}</div></div>`
  }
} else {
  // Every kind in the folder (plain, --grid, --nav-collapsed), so runs of different kinds read as one sheet.
  const all = fs.readdirSync(out).filter((f) => f.endsWith(".png")).sort()
  for (const r of routes) {
    const mine = all.filter((f) => f.startsWith(`${name(r)}--`) && /^\d+$/.test(f.slice(name(r).length + 2).split(/[-.]/)[0]))
    body += `<h2>${esc(r)}</h2><div class="row">${mine.map((f) => fig({ route: `${r}${(f.match(/(--nav-collapsed)?(--grid)?\.png$/) ?? [""])[0].replace(".png", "")}`, w: Number(f.slice(name(r).length + 2).split(/[-.]/)[0]), file: f })).join("")}</div>`
  }
}
const title = flag("--compare") ? "Direction A / B" : `Shots ${c?.id ?? ""}`
fs.writeFileSync(path.join(out, "index.html"), `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<style>body{font:14px system-ui,sans-serif;margin:24px;background:#f2f2f2;color:#1a1a1a}h1{font-size:20px}h2{font-size:15px;margin:32px 0 8px}h3{font-size:13px;margin:0 0 6px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px}.row{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}figure{margin:0;min-width:0}figcaption{font-size:12px;color:#666;margin-bottom:4px}
img{width:100%;height:auto;display:block;border:1px solid #d0d0d0;background:#fff}@media(max-width:800px){.pair{grid-template-columns:1fr}}</style>
<h1>${title}</h1><p>${new Date().toISOString().slice(0, 16).replace("T", " ")} · ${mode} · click an image for full size</p>${body}`)
console.log(`${shots.length} shots, ${routes.length} route(s) -> ${out}/index.html`)
