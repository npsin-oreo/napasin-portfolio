// Box scan: the insets of every card, panel, bar and hand-made box on every route, grouped by the line of JSX that draws it.
//   npm run boxes:scan -- --app apps/<slug> [--widths 1440,1280] [--routes "#/a,#/b"] [--json out.json] [--base http://localhost:5173/] [--jobs 6]
//   npm run boxes:scan -- --from out.json        re-score a saved run with the current rules, no browser
// Runs against the app's dev server (React's debug stack and Vite's source maps give file:line); without --base it starts one itself.
// Routes: the `#/...` routes of the Screens tables of the case files (--cases dir, default ../design/cases), or --routes.
// Measured per box (an Astryx Card, LayoutPanel/Header/Footer, Toolbar, Banner, dialog or popover body, and any element of ours with a
// border or a surface of its own): the inset from its inner edge to its content on four sides, the gaps between the children of its
// first real layout, the heights of a row's children, children overlapping or leaving the box.
// Findings:
//   unequal-inset  the four insets differ (a bar, a band (Section), a banner and a toolbar may have one block inset and one inline
//                  inset: 8 / 12 or 8 / 16)
//   offstep-inset  an inset that is not on the 4px steps;  offstep-padding  a picture's own padding off the steps
// A picture (role="img" or aria-hidden: a video frame, a chart strip, a subtitle sample) is checked only for its own padding and overlaps:
// where its content sits is its composition.
//   zero-inset     content touching the edge (a band with its own padding, a Toolbar or Section, may touch it)
//   mixed-gaps     siblings of one layout with different gaps;  offstep-gap  a gap off the 4px steps
//   row-heights    the children of one row with different heights
//   overlap / leaves-box
// Not findings (by design): form fields whose content fills the box (number, text area, date-time, select); room at the bottom of a
// scrollable panel or of a panel that fills a column; Astryx's edge compensation (a ghost button or tab at a toolbar's or banner's edge
// is pulled out by a negative margin so its label lines up: the inset is measured where the layout puts it); a Banner's icon beside its
// message. A run prints the causes with how often, the insets seen and an example route.
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { chromium } from "playwright-core"
import { root, opt, caseFiles, readCase } from "./lib.mjs"

const from = opt("--from")
let rows = []
let routes = []
const widths = opt("--widths", "1440").split(",").map(Number)

function measure() {
  const vis = (e) => { const c = getComputedStyle(e); if (c.display === "none" || c.visibility === "hidden" || +c.opacity === 0) return false; const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; for (let p = e; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.clipPath?.includes("inset(50%)") || (s.position === "absolute" && s.clip?.startsWith("rect(0"))) return false } return true }
  const bg = (e) => { const c = getComputedStyle(e).backgroundColor; return c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c) ? c : null }
  const border = (e) => { const c = getComputedStyle(e); return ["Top", "Right", "Bottom", "Left"].some((s) => parseFloat(c["border" + s + "Width"]) > 0 && c["border" + s + "Style"] !== "none") }
  const effBg = (e) => { for (let p = e.parentElement; p; p = p.parentElement) { const b = bg(p); if (b) return b } return "rgb(0,0,0)" }
  const cls = (e) => [...e.classList].filter((c) => /^astryx-|^[a-z0-9]{2,5}-/.test(c) && !/^x[0-9a-z]{5,9}$/.test(c))
  const isKnown = (e) => e.matches('.astryx-card, .astryx-layout-panel, .astryx-layout-header, .astryx-layout-footer, .astryx-banner, .astryx-dialog-body, [class*="astryx-dialog"] [class*="-body"], .astryx-popover, .astryx-section:has(> [role="toolbar"])')
  // Fields whose content fills the box, and Astryx controls: their insets are the component's own.
  const FIELD = /astryx-(field-status|number-input|text-area|textarea|date-time-input|date-input|time-input|select|combobox|search-input|text-input)/
  const CONTROL = /astryx-(button|badge|switch|checkbox|radio|tab|tooltip|skeleton|avatar|token|chip|segmented|slider|progress|stepper|step|status-dot|kbd|item|list-item|table|top-nav|app-shell|link|toast)/
  const boxes = []
  for (const e of document.querySelectorAll("body *")) {
    if (!vis(e) || e.childElementCount === 0) continue
    const r = e.getBoundingClientRect(); if (r.width < 48 || r.height < 28) continue
    if ([...e.classList].some((c) => FIELD.test(c)) || e.closest('[class*="astryx-number-input"], [class*="astryx-text-area"], [class*="astryx-date-time-input"]')) continue
    const known = isKnown(e)
    const own = !known && (border(e) || (bg(e) && bg(e) !== effBg(e)))
    if (!known && !own) continue
    if (!known && e.closest('button, a, input, textarea, select, [role="tab"], [role="option"], [role="menuitem"], td, th, .astryx-badge, .astryx-item, .astryx-list-item')) continue
    if (!known && cls(e).some((c) => CONTROL.test(c))) continue
    if (!known && !e.className) continue
    boxes.push(e)
  }
  const out = []
  // A child's box where the layout puts it: Astryx's edge compensation pulls a slot out with a negative margin; add it back.
  const laid = (k) => { const r = k.getBoundingClientRect(); const c = getComputedStyle(k); const m = (s) => Math.min(0, parseFloat(c["margin" + s]) || 0); return { top: r.top - m("Top"), right: r.right + m("Right"), bottom: r.bottom + m("Bottom"), left: r.left - m("Left"), height: r.height, width: r.width, raw: r } }
  for (const box of boxes) {
    const br = box.getBoundingClientRect(); const cs = getComputedStyle(box)
    // A frame (the same border on all four sides, as a Card's) is measured from its outer edge, as it is seen; a divider on one side is
    // not part of the inset.
    const bw0 = { t: parseFloat(cs.borderTopWidth), r: parseFloat(cs.borderRightWidth), b: parseFloat(cs.borderBottomWidth), l: parseFloat(cs.borderLeftWidth) }
    const framed = bw0.t > 0 && bw0.t === bw0.r && bw0.r === bw0.b && bw0.b === bw0.l
    const bw = framed ? { t: 0, r: 0, b: 0, l: 0 } : bw0
    const flow = (e) => [...e.children].filter(vis).filter((k) => !["absolute", "fixed"].includes(getComputedStyle(k).position))
    // Descend through wrappers of one child; stop at one that is taller than its content (a line given a height, as a bar's line).
    const taller = (e) => { const ks = flow(e); if (!ks.length) return false; const r = e.getBoundingClientRect(); const rr = ks.map((k) => k.getBoundingClientRect()); const c = getComputedStyle(e); return r.height - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - (Math.max(...rr.map((x) => x.bottom)) - Math.min(...rr.map((x) => x.top))) > 2 }
    let holder = box; for (let i = 0; i < 8; i++) { const k = flow(holder); if (k.length === 1 && k[0].childElementCount && !(bg(k[0]) || border(k[0])) && !taller(k[0])) holder = k[0]; else break }
    const kids = flow(holder); if (!kids.length) continue
    const rs = kids.map(laid)
    const inset = { t: Math.round(Math.min(...rs.map((r) => r.top)) - br.top - bw.t), r: Math.round(br.right - bw.r - Math.max(...rs.map((r) => r.right))), b: Math.round(br.bottom - bw.b - Math.max(...rs.map((r) => r.bottom))), l: Math.round(Math.min(...rs.map((r) => r.left)) - br.left - bw.l) }
    // A child that is a band with its own padding (a Toolbar or Section, as a footer's first row) may touch the box's edge.
    const isBand = (k) => k.matches('.astryx-section') || Boolean(k.querySelector(':scope > .astryx-section'))
    const band = { t: kids.some((k, i) => isBand(k) && Math.abs(rs[i].top - br.top - bw.t) <= 1), b: kids.some((k, i) => isBand(k) && Math.abs(br.bottom - bw.b - rs[i].bottom) <= 1), l: kids.some((k, i) => isBand(k) && Math.abs(rs[i].left - br.left - bw.l) <= 1), r: kids.some((k, i) => isBand(k) && Math.abs(br.right - bw.r - rs[i].right) <= 1) }
    const leafEls = [...box.querySelectorAll("*")].filter((e) => vis(e) && !e.closest('table, .astryx-table, hr, [role="separator"], [role="tooltip"], [popover]') && ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || ["svg", "IMG", "INPUT", "TEXTAREA", "BUTTON", "VIDEO", "CANVAS"].includes(e.tagName)))
    const lr = leafEls.map((e) => e.getBoundingClientRect())
    const leaf = lr.length ? { t: Math.round(Math.min(...lr.map((r) => r.top)) - br.top - bw.t), r: Math.round(br.right - bw.r - Math.max(...lr.map((r) => r.right))), b: Math.round(br.bottom - bw.b - Math.max(...lr.map((r) => r.bottom))), l: Math.round(Math.min(...lr.map((r) => r.left)) - br.left - bw.l) } : inset
    const pad = ["Top", "Right", "Bottom", "Left"].map((s) => Math.round(parseFloat(cs["padding" + s]) + parseFloat(cs["border" + s + "Width"]))).join("/")
    const lcs = getComputedStyle(holder)
    const row = (lcs.display.includes("flex") && lcs.flexDirection.startsWith("row")) || (lcs.display.includes("grid") && kids.length > 1 && Math.abs(rs[0].raw.top - rs[1].raw.top) < 2)
    // An Astryx List or EmptyState spaces its own parts (density, anatomy): those gaps are the component's.
    const ownGaps = holder.matches('[class*="astryx-list"], [class*="astryx-metadata-list"], [class*="astryx-empty-state"]') || Boolean(holder.closest('[class*="astryx-empty-state"]'))
    const gaps = []; if (!ownGaps) for (let i = 1; i < rs.length; i++) gaps.push(Math.round(row ? rs[i].raw.left - rs[i - 1].raw.right : rs[i].raw.top - rs[i - 1].raw.bottom))
    const heights = row ? rs.map((r) => Math.round(r.height)) : []
    let overlaps = 0; for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) { const a = rs[i].raw, c = rs[j].raw; if (Math.min(a.right, c.right) - Math.max(a.left, c.left) > 1 && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > 1) overlaps++ }
    // A panel that scrolls, or fills a column taller than its content: room at the bottom is meant, and content below its foot scrolls.
    const scroll = /(auto|scroll)/.test(cs.overflowY) || box.matches(".astryx-layout-panel")
    const leaves = rs.filter((r) => r.raw.left < br.left - 1 || r.raw.right > br.right + 1 || r.raw.top < br.top - 1 || (!scroll && r.raw.bottom > br.bottom + 1)).length
    // Children packed to the end or the centre of a row: the free side is not an inset.
    const justify = row ? lcs.justifyContent : "normal"
    const centred = row ? /center/.test(lcs.justifyContent) : /center/.test(lcs.alignItems)
    const kind = box.matches(".astryx-banner") ? "banner" : box.matches(".astryx-layout-header, .astryx-layout-footer, .astryx-banner-content, .astryx-section") ? "bar" : "box"
    // A picture (a video frame, a chart strip, a sample of a subtitle): where its content sits is its composition, not an inset. Only its
    // own paddings are checked against the steps, and its parts for overlap.
    const picture = Boolean(box.closest('[role="img"], [aria-hidden="true"]'))
    const padIn = ["Top", "Right", "Bottom", "Left"].map((s) => Math.round(parseFloat(cs["padding" + s]) * 2) / 2)
    let src = ""; const fk = Object.keys(box).find((k) => k.startsWith("__reactFiber"))
    let comp = cls(box).slice(0, 1).join("") || box.tagName.toLowerCase()
    for (let f = box[fk], i = 0; f && i < 30; f = f.return, i++) { const l = (f._debugStack?.stack || "").split("\n").find((l) => l.includes("/src/")); if (l) { src = l.trim(); if (typeof f.type !== "string") comp = f.type?.displayName || f.type?.name || comp; break } }
    out.push({ comp, cls: cls(box).join(" "), src, kind, scroll, justify, centred, band, flush: framed ? bw0.t : 0, picture, padIn, inset, leaf, pad, gaps, row, heights, overlaps, leaves, w: Math.round(br.width), h: Math.round(br.height), text: box.textContent.trim().slice(0, 40) })
  }
  return out
}

// Astryx parts whose insets and rows are the component's own anatomy (a dialog's header: title beside the close button; the app bar:
// brand beside its nav; a file drop zone; a dialog or popover frame around its own parts, each measured on its own).
const ANATOMY = /^(DialogHeader|Dialog|AppShell|TopNav|FileInput)$/

/** The findings of one measured box, by the rules in the head of this file. */
function findings(x) {
  if (ANATOMY.test(x.comp) || !x.src) return [] // no line of ours: an Astryx part laid out by its parent component
  // Content flush with a frame (a Card of padding 0 around a table) has the frame's width as its inset: that is 0.
  const z = (v) => (x.flush && v <= x.flush ? 0 : v)
  const t = z(x.inset.t), r = z(x.inset.r), b = z(x.inset.b), l = z(x.inset.l); const f = []
  if (x.picture) {
    if (x.padIn.some((v) => v % 4 !== 0)) f.push("offstep-padding")
    if (x.overlaps) f.push("overlap")
    return f
  }
  const zero = x.flush ? [] : [["t", t], ["r", r], ["b", x.scroll ? 1 : b], ["l", l]].filter(([k, v]) => v <= 0 && x.leaf[k] <= 2 && !x.band?.[k]).map(([k]) => k)
  if (zero.length) f.push(`zero-inset(${zero.join("")})`)
  const freeL = /end|center|right/.test(x.justify ?? ""), freeR = /center|start|left/.test(x.justify ?? "") && !/end/.test(x.justify ?? "")
  const barFreeR = x.kind !== "box" && r > l
  const sides = [t, freeR || barFreeR ? null : r, x.scroll ? null : b, freeL ? null : l].filter((v) => v !== null)
  const centredEven = x.centred && Math.abs(t - (x.scroll ? t : b)) <= 1 && Math.abs(r - l) <= 1
  if (!centredEven && sides.some((v) => v > 0 && v % 4 !== 0)) f.push("offstep-inset")
  // A box: one inset on all sides, or content centred in it with the same inset on opposite sides. A bar or a banner: one block inset
  // and one inline inset; room after the content at the end of a bar is free space, not an inset.
  const even = x.kind === "box"
    ? new Set(sides).size === 1 || centredEven
    : t === (x.scroll ? t : b) && (freeL || freeR || r >= l)
  if (!even) f.push(!x.scroll && t === r && r === l && b > t ? "bottom-slack" : "unequal-inset")
  if (x.kind !== "banner" && x.gaps.length > 1 && new Set(x.gaps).size > 1) f.push("mixed-gaps")
  if (x.gaps.some((g) => g % 4 !== 0 && g > 0)) f.push("offstep-gap")
  if (x.row && x.kind !== "banner" && !ANATOMY.test(x.comp) && x.heights.length > 1 && new Set(x.heights).size > 1) f.push("row-heights")
  if (x.overlaps) f.push("overlap")
  if (x.leaves) f.push("leaves-box")
  return f
}

if (from) {
  const saved = JSON.parse(fs.readFileSync(from, "utf8")); rows = saved.rows; routes = saved.routes ?? [...new Set(rows.map((x) => x.route))]
} else {
  const appArg = opt("--app"); if (!appArg) { console.error("--app apps/<name> is required"); process.exit(2) }
  const app = path.resolve(root, appArg)
  const given = opt("--routes")
  routes = given ? given.split(",") : [...new Set(caseFiles().flatMap((f) => readCase(f).routes))]
  let base = opt("--base"); let vite
  if (!base) {
    const { createServer } = createRequire(path.join(app, "package.json"))("vite")
    vite = await createServer({ root: app, logLevel: "error", server: { port: 0 } }); await vite.listen()
    base = `http://localhost:${vite.httpServer.address().port}/`
  }
  const browser = await chromium.launch({ channel: "chrome" })
  for (const width of widths) {
    const queue = [...routes]; const per = new Map()
    await Promise.all(Array.from({ length: Number(opt("--jobs", "6")) }, async () => {
      for (let r; (r = queue.shift()) !== undefined;) {
        const page = await browser.newPage({ viewport: { width, height: 900 } })
        try { await page.goto(base + "#" + r.replace(/^#/, "")); await page.waitForTimeout(700); per.set(r, await page.evaluate(measure)) } catch (e) { console.error(r, e.message) }
        await page.close()
      }
    }))
    for (const r of routes) for (const x of per.get(r) ?? []) rows.push({ route: r, width, ...x })
  }
  await browser.close()
  // file:line of the JSX through the dev server's inline source maps
  const { SourceMapConsumer } = createRequire(path.join(app, "package.json"))("source-map-js")
  const maps = new Map()
  const original = async (frame) => {
    const m = frame.match(/(http:\/\/[^)\s]+?\/src\/[^?):]+)(?:\?[^:]*)?:(\d+):(\d+)/); if (!m) return frame
    const [, u, line, col] = m
    if (!maps.has(u)) { const t = await (await fetch(u)).text(); const mm = t.match(/sourceMappingURL=data:application\/json;(?:charset=utf-8;)?base64,([A-Za-z0-9+/=]+)/); maps.set(u, mm ? new SourceMapConsumer(JSON.parse(Buffer.from(mm[1], "base64").toString())) : null) }
    const c = maps.get(u); const rel = u.replace(/^.*\/src\//, "src/")
    if (!c) return `${rel}:?`
    return `${rel}:${c.originalPositionFor({ line: +line, column: +col - 1 }).line}`
  }
  for (const x of rows) x.at = x.src ? await original(x.src) : `(class) ${x.cls}`
  if (vite) await vite.close()
}

const find = []
for (const x of rows) { const f = findings(x); if (f.length) find.push({ ...x, f }) }
const groups = new Map()
for (const x of find) { const k = `${x.comp} @ ${x.at}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x) }
const sorted = [...groups].sort((a, b) => b[1].length - a[1].length)
console.log(`${routes.length} routes at ${[...new Set(rows.map((x) => x.width ?? widths[0]))].join(", ")}: ${rows.length} boxes measured, ${find.length} with findings, ${sorted.length} causes\n`)
for (const [k, xs] of sorted) {
  const kinds = {}; for (const x of xs) for (const f of x.f) { const n = f.replace(/\(.*/, ""); kinds[n] = (kinds[n] || 0) + 1 }
  const uniq = (fn, n = 4) => [...new Set(xs.map(fn))].slice(0, n).join(", ")
  const ex = xs[0]
  console.log(`${xs.length}×  ${k}  [${ex.cls}]`)
  console.log(`     ${Object.entries(kinds).map(([a, n]) => `${a} ${n}`).join(" · ")} · padding+border ${uniq((x) => x.pad, 3)} · insets t/r/b/l ${uniq((x) => `${x.inset.t}/${x.inset.r}/${x.inset.b}/${x.inset.l}`)} · e.g. ${ex.route} "${ex.text}" gaps ${JSON.stringify(ex.gaps)}${ex.row ? " heights " + JSON.stringify(ex.heights) : ""} · ${new Set(xs.map((x) => x.route)).size} routes`)
}
if (opt("--json")) fs.writeFileSync(opt("--json"), JSON.stringify({ routes, rows, find }, null, 1))
