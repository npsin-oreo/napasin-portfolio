// Spacing scan: opens every route linked from #/ (or --routes a,b) at the given widths and reports spacing faults grouped by cause.
//   node design-system/tools/review/spacing-scan.mjs --app apps/<slug> [--no-build] [--widths 1280,375] [--routes "#/a,#/b"] [--json out.json]
// Checks (boxes of visible text and controls, measured in the page):
//   overlap   two text or control boxes within one component (common ancestor at most 4 levels up) overlap by 1px or more
//   touch     a text box 0 to 3px from the edge of a neighbouring boxed thing (button, field, bubble, badge, card) stacked above or below it
//   offstep   inside a panel or card, a gap between stacked children that is not a multiple of 4px
//   outlier   inside a panel or card, a stack of 3+ gaps where one differs from the others (which agree)
//   panelpad  a panel whose inline inset is not 24px (20px under 40rem of work area); a card whose four paddings disagree
//   headgap   a panel head to its body gap that differs from the most common one on the route
//   pagegap   header part to first content block not 32px (20px narrow) / between content blocks not 20 or 32px
// The cause is the nearest element with an identifying class (an Astryx component or one of ours), so one rule shows once.
import { start, url, opt } from "./lib.mjs"
import fs from "node:fs"

const widths = opt("--widths", "1280,375").split(",").map(Number)
const { base, browser, stop } = await start()

async function routeList() {
  const given = opt("--routes")
  if (given) return given.split(",")
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  await page.goto(base); await page.waitForTimeout(800)
  const hrefs = await page.$$eval('a[href^="#/"]', (as) => as.map((a) => a.getAttribute("href")))
  await page.close()
  return [...new Set(hrefs)].filter((h) => h !== "#/" && !/logged-out|login\/?$/.test(h))
}

function scan() {
  const out = []
  const vis = (e) => { const c = getComputedStyle(e); if (c.visibility === "hidden" || c.display === "none" || +c.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && !e.closest('[aria-hidden="true"] .vb-vh, .vb-vh, [data-visually-hidden], .astryx-visually-hidden') }
  const hiddenAnc = (e) => { for (let p = e; p; p = p.parentElement) { const c = getComputedStyle(p); if (c.clipPath && c.clipPath.includes("inset(50%)")) return true; if (c.position === "fixed" && p !== e && p.getBoundingClientRect().width < 3) return true } return false }
  const ident = (e) => {
    for (let p = e, d = 0; p && d < 8; p = p.parentElement, d++) {
      const cls = [...p.classList].filter((c) => /^(astryx-|vb-|vc-|vx-|c\d+-|vt-|wt-|uid-)/.test(c))
      if (cls.length) return cls.slice(0, 2).join(".")
    }
    return e.tagName.toLowerCase()
  }
  const R = (e) => e.getBoundingClientRect()
  // A layer (dialog, drawer, sheet) sits over the page: page text under it is not its neighbour.
  const layerOf = (e) => e.closest('[aria-modal="true"], [role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"]')
  const ownText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
  const lineRects = (e) => { const rg = document.createRange(); const rs = []; for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { rg.selectNodeContents(n); rs.push(...[...rg.getClientRects()].filter((x) => x.width > 0)) } return rs }
  const textRect = (e) => { const rs = lineRects(e); if (!rs.length) return null; return { top: Math.min(...rs.map((x) => x.top)), bottom: Math.max(...rs.map((x) => x.bottom)), left: Math.min(...rs.map((x) => x.left)), right: Math.max(...rs.map((x) => x.right)) } }
  const root = document.querySelector(".uid-work") ?? document.body
  const ctrlSel = 'button, a[href], input, select, textarea, [role="button"], [role="switch"], [role="checkbox"], [role="radio"], [role="tab"], [role="combobox"]'
  const atoms = []
  for (const e of root.querySelectorAll("*")) {
    if (e.closest("svg") && e.tagName !== "svg") continue
    const isCtrl = e.matches(ctrlSel)
    if (!isCtrl && !ownText(e)) continue
    if (!isCtrl && e.closest(ctrlSel)) continue
    if (!vis(e) || hiddenAnc(e)) continue
    const r = isCtrl ? R(e) : textRect(e)
    if (!r) continue
    atoms.push({ e, r, ctrl: isCtrl, rs: isCtrl ? [r] : lineRects(e) })
  }
  // 1. overlaps inside one component
  const byAnc = new Map()
  for (const a of atoms) { let p = a.e.parentElement; for (let d = 0; d < 4 && p; d++, p = p.parentElement) { if (!byAnc.has(p)) byAnc.set(p, []); byAnc.get(p).push(a) } }
  const seen = new Set()
  for (const [anc, list] of byAnc) {
    if (list.length > 60) continue
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j]
      if (a.e.contains(b.e) || b.e.contains(a.e) || layerOf(a.e) !== layerOf(b.e)) continue
      const key = [atoms.indexOf(a), atoms.indexOf(b)].join("-"); if (seen.has(key)) continue
      // Line by line (a wrapped run is several boxes); two text lines may share 1px of their font boxes (Thai glyph boxes are taller than the line).
      const need = a.ctrl || b.ctrl ? 1 : 2
      let w = 0, h = 0
      for (const x of a.rs) for (const y of b.rs) { const ww = Math.min(x.right, y.right) - Math.max(x.left, y.left), hh = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top); if (ww >= need && hh >= need && Math.min(ww, hh) > Math.min(w, h)) { w = ww; h = hh } }
      if (w >= need && h >= need) {
        const pa = getComputedStyle(a.e).position, pb = getComputedStyle(b.e).position
        if (pa === "absolute" || pb === "absolute") continue
        seen.add(key)
        out.push({ check: "overlap", cause: ident(anc), px: -Math.round(Math.min(w, h)), what: `${(a.e.textContent || a.e.tagName).trim().slice(0, 24)} / ${(b.e.textContent || b.e.tagName).trim().slice(0, 24)}` })
      }
    }
  }
  // 2. touching: text above or below a boxed neighbour
  const boxed = [...root.querySelectorAll('button, input, select, textarea, [class*="astryx-card"], [class*="chat-message-bubble"], [class*="astryx-badge"], [class*="astryx-banner"], .vb-panel')].filter(vis)
  for (const a of atoms) {
    if (a.ctrl) continue
    for (const b of boxed) {
      if (b.contains(a.e) || a.e.contains(b) || layerOf(a.e) !== layerOf(b)) continue
      const br = R(b)
      const hov = Math.min(a.r.right, br.right) - Math.max(a.r.left, br.left)
      if (hov < 8) continue
      const d1 = br.top - a.r.bottom, d2 = a.r.top - br.bottom
      const d = d1 >= 0 ? d1 : d2 >= 0 ? d2 : null
      if (d !== null && d <= 3) { let lca = a.e.parentElement; while (lca && !lca.contains(b)) lca = lca.parentElement; out.push({ check: "touch", cause: ident(lca ?? a.e), px: Math.round(d), what: `${a.e.textContent.trim().slice(0, 24)} ~ ${ident(b)}` }) }
    }
  }
  // 3. stacks inside panels and cards
  const holders = [...root.querySelectorAll('.vb-panel, [class*="astryx-card"]')].filter(vis)
  const stacks = new Set()
  for (const h of holders) for (const e of [h, ...h.querySelectorAll("*")]) { if (e.children.length >= 2 && !e.closest("svg, table, [role=log], .astryx-chat-message")) stacks.add(e) }
  for (const s of stacks) {
    // f-36: inline pieces of one run of text that wrapped (a kept word on each line) are lines of text, not stacked boxes (a flex or grid item is
    // never "inline": the parent blockifies it).
    const kids = [...s.children].filter((k) => vis(k) && getComputedStyle(k).position !== "absolute" && !k.matches(".vb-vh") && getComputedStyle(k).display !== "inline")
    if (kids.length < 2) continue
    const gaps = []
    let stacked = true
    for (let i = 1; i < kids.length; i++) {
      const p = R(kids[i - 1]), c = R(kids[i])
      if (c.top < p.bottom - 1) { stacked = false; break }
      gaps.push(+(c.top - p.bottom).toFixed(1))
    }
    if (!stacked || !gaps.length) continue
    const cause = ident(s)
    for (const g of gaps) if (g > 0.5 && Math.abs(g / 4 - Math.round(g / 4)) * 4 > 0.6) out.push({ check: "offstep", cause, px: g, what: gaps.join(",") })
    if (gaps.length >= 3) {
      const cnt = {}; for (const g of gaps) cnt[Math.round(g)] = (cnt[Math.round(g)] ?? 0) + 1
      const vals = Object.entries(cnt).sort((a, b) => b[1] - a[1])
      if (vals.length === 2 && vals[1][1] === 1 && vals[0][1] >= 2 && Math.abs(vals[0][0] - vals[1][0]) >= 4) out.push({ check: "outlier", cause, px: +vals[1][0], what: gaps.join(",") })
    }
  }
  // 4. panel inset, card paddings, head-to-body gap
  const narrow = (document.querySelector(".uid-work") ?? document.body).getBoundingClientRect().width < 640
  const heads = []
  for (const p of document.querySelectorAll(".vb-panel")) {
    if (!vis(p)) continue
    const pr = R(p)
    const head = p.querySelector(":scope .vb-panel-head")
    // An icon on its own filled chip (no text, a background) is the box that sits at the inset, not the glyph inside it (f-36: title icon chips).
    const chip = (e) => !e.textContent.trim() && e.querySelector("svg") && getComputedStyle(e).backgroundColor !== "rgba(0, 0, 0, 0)" && !e.matches(ctrlSel)
    const inner = [...p.querySelectorAll("*")].filter((e) => (ownText(e) || e.matches("svg, " + ctrlSel) || chip(e)) && vis(e) && !e.closest("table, [data-flush], [role=log], .astryx-chat-message-list") && getComputedStyle(e).position !== "absolute")
    if (inner.length) { const left = Math.min(...inner.map((e) => (ownText(e) && !e.matches(ctrlSel) ? textRect(e) : R(e))?.left ?? 1e9)); const lead = inner.find((e) => Math.abs(((ownText(e) && !e.matches(ctrlSel) ? textRect(e) : R(e))?.left ?? 0) - left) < 0.5); const inset = Math.round(left - pr.left); const want = narrow ? 20 : 24; if (Math.abs(inset - want) > 1) out.push({ check: "panelpad", cause: ident(lead.parentElement), px: inset, what: `want ${want}` }) }
    if (head) { const next = head.nextElementSibling ?? head.parentElement.nextElementSibling; if (next && vis(next)) heads.push({ g: Math.round(R(next).top - R(head).bottom), cause: ident(next) }) }
  }
  if (heads.length > 1) { const cnt = {}; for (const h of heads) cnt[h.g] = (cnt[h.g] ?? 0) + 1; const mode = +Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0]; for (const h of heads) if (h.g !== mode) out.push({ check: "headgap", cause: h.cause, px: h.g, what: `most ${mode}` }) }
  for (const c of document.querySelectorAll('[class*="astryx-card"]')) { if (!vis(c)) continue; const s = getComputedStyle(c); const ps = [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft].map(parseFloat); if (ps.some((x) => x > 0) && new Set(ps).size > 2) out.push({ check: "panelpad", cause: ident(c), px: ps.join("/"), what: "card paddings" }) }
  // 5. page rhythm
  const head = document.querySelector(".vb-page-head"), body = document.querySelector(".vb-page-body")
  if (head && body && vis(head)) {
    const kids = [...body.children].filter((k) => vis(k) && getComputedStyle(k).position !== "absolute" && !k.matches(".vb-vh"))
    // The header part's content box (its block-end padding is the gap it gives), against the page's gap: 32px between sections, 20px between groups
    // (direction "Spacing by role": working pages header to tabs to panel 20, the dashboard 32).
    const page = head.closest(".vb-page"); const want = page?.getAttribute("data-gap") === "group" ? 20 : 32
    if (kids[0] && !document.querySelector('[role="dialog"]:not([aria-hidden="true"]) .astryx-bottom-sheet, .astryx-bottom-sheet[data-open]')) { const hb = R(head.querySelector(".astryx-stack") ?? head).bottom; const g = Math.round(R(kids[0]).top - hb); if (Math.abs(g - want) > 1) out.push({ check: "pagegap", cause: "head→" + ident(kids[0]), px: g, what: `want ${want}` }) }
    for (let i = 1; i < kids.length; i++) { const g = Math.round(R(kids[i]).top - R(kids[i - 1]).bottom); if (g >= 0 && g < 200 && ![20, 32].includes(g)) out.push({ check: "pagegap", cause: ident(kids[i - 1]) + "→" + ident(kids[i]), px: g, what: "want 20/32" }) }
  }
  return out
}

const routes = await routeList()
const all = []
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } })
  for (const r of routes) {
    try { await page.goto("about:blank"); await page.goto(url(base, r)); await page.waitForTimeout(600); for (const f of await page.evaluate(scan)) all.push({ ...f, route: r, w }) }
    catch (e) { all.push({ check: "error", cause: String(e.message).slice(0, 80), route: r, w }) }
  }
  await page.close()
}
await stop()
const groups = new Map()
// A cause that is only an Astryx class is the component's own anatomy (a MetadataList's label to value, a Banner's title to description): listed apart.
for (const f of all) { const own = /^astryx-[a-z-]+$/.test(f.cause); const k = `${own ? "astryx-own " : ""}${f.check}  ${f.cause}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f) }
const sorted = [...groups].sort((a, b) => a[0].localeCompare(b[0]) || b[1].length - a[1].length)
console.log(`${routes.length} routes × ${widths.join(",")}: ${all.length} findings in ${groups.size} causes`)
for (const [k, fs_] of sorted) {
  const px = [...new Set(fs_.map((f) => f.px))].slice(0, 5).join(" ")
  const ex = [...new Set(fs_.map((f) => `${f.route}@${f.w}`))].slice(0, 3).join("  ")
  console.log(`${String(fs_.length).padStart(4)}  ${k}  [${px}]  e.g. ${fs_[0].what}  ·  ${ex}`)
}
const j = opt("--json"); if (j) fs.writeFileSync(j, JSON.stringify(all, null, 1))
