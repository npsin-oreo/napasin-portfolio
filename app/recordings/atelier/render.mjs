// Makes the pictures and the recording of the case study "atelier" from the product repo's own files.
//
//   1. The site must be running (read-only):  cd app/apps/napasin-portfolio && npx vite --port 5173
//   2. From anywhere inside the product repo:  node app/recordings/atelier/render.mjs
//      Options:  --tmp <folder for frames>   --base http://localhost:5173/   --only figures|video
//
// Out, beside this file: figure-board.jpg, figure-case.jpg, figure-review.jpg, figure-directions.jpg,
// atelier.mp4, atelier-poster.jpg, captions.vtt.
//
// The repo root is found by walking up from the working folder; no path is written into any output.
// Documents are rendered from the Markdown as it is in design/ (a few lines of our own, no library); what is
// cut out is listed in notes.md. Video frames are single screenshots with the scroll and the pointer set per
// frame, so the scroll speed does not depend on the machine; the system ffmpeg puts them together at 30 fps.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

const arg = (n, d) => { const i = process.argv.indexOf(n); return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : d }
let root = process.cwd()
while (!fs.existsSync(path.join(root, "design", "board.md"))) { const up = path.dirname(root); if (up === root) throw new Error("run this inside the product repo"); root = up }
const app = path.join(root, "app")
const out = import.meta.dirname
const TMP = path.resolve(arg("--tmp", path.join(os.tmpdir(), "atelier-fig")))
const FRAMES = path.join(TMP, "frames")
const BASE = arg("--base", "http://localhost:5173/")
const ONLY = arg("--only", "")
const { chromium } = await import(pathToFileURL(path.join(app, "node_modules/playwright-core/index.mjs")))
const { findChrome } = await import(pathToFileURL(path.join(app, "design-system/tools/lib/storybook-run.mjs")))
const read = (f) => fs.readFileSync(path.join(root, f), "utf8")
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------- what may never be shown ----------
const banned = [new RegExp(["sla", "very"].join(""), "i"), /[\w.+-]+@[\w-]+\.\w+/, /\bUSD\b|[$฿€]\s?\d/]
const clean = (label, html) => { const text = html.replace(/src="data:[^"]*"/g, "").replace(/<style>[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " "); for (const b of banned) { const m = text.match(b); if (m) throw new Error(`${label}: "${m[0]}" must not be shown`) } return html }

// ---------- Markdown, the little of it these files use ----------
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const inline = (s) => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
  .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<i>$2</i>")
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<span class="link">$1</span>')
/** The text under a heading, up to the next heading of the same or a higher level. */
const section = (md, heading) => {
  const lines = md.split("\n"); const at = lines.findIndex((l) => l.trim() === heading)
  if (at < 0) throw new Error(`no "${heading}"`)
  const level = heading.match(/^#+/)[0].length; const rest = lines.slice(at + 1)
  const end = rest.findIndex((l) => { const m = l.match(/^(#+) /); return m && m[1].length <= level })
  return rest.slice(0, end < 0 ? undefined : end).join("\n").trim()
}
/** Rows of the first Markdown table in a text: [head, ...rows], each an array of cells. */
const rows = (md) => md.split("\n").filter((l) => l.startsWith("|")).filter((l) => !/^\|[\s|:-]+\|$/.test(l)).map((l) => l.slice(1, l.lastIndexOf("|")).split("|").map((c) => c.trim()))
const pill = (s) => `<span class="pill p-${s.toLowerCase().replace(/[^a-z]/g, "")}">${esc(s)}</span>`
const table = (all, { keep, cls = "", cell = (h, c) => inline(c) } = {}) => {
  const [head, ...body] = all; const idx = (keep ?? head).map((h) => head.indexOf(h))
  return `<table class="${cls}"><thead><tr>${idx.map((i) => `<th>${inline(head[i])}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${idx.map((i) => `<td data-col="${esc(head[i])}">${cell(head[i], r[i] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table>`
}
const olist = (md) => `<ol>${md.split("\n").filter((l) => /^\d+\. /.test(l)).map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`
const ulist = (md) => `<ul>${md.split("\n").filter((l) => /^- /.test(l)).map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`
const paras = (md) => md.split(/\n\s*\n/).filter((p) => p.trim() && !/^[|\d#-]/.test(p.trim()) && !p.startsWith("```")).map((p) => `<p>${inline(p.trim())}</p>`).join("")

// ---------- the documents ----------
const board = read("design/board.md"), brief = read("design/brief.md"), c02 = read("design/cases/C-02-read-a-case-study.md"), audit = read("design/audit/audit-ui.md")

const boardRows = rows(board.slice(board.indexOf("| Case |")).split("\n\n")[0])
const boardCell = (h, c) => {
  if (h === "Case") { const m = c.match(/^\[([^\]]+)\]\([^)]+\)\s*(.*)$/); return m ? `<span class="link" data-case="${m[1]}">${m[1]}</span> <b>${esc(m[2])}</b>` : inline(c) }
  if (h === "Status" || h === "Size" || h === "Priority") return pill(c)
  return inline(c)
}
const total = (board.match(/^Total: .*?units/m) ?? [""])[0] // the sentence is cut before the mandays and the cost
const boardHTML = (full) => `
  <h1>${inline(board.match(/^# (.*)$/m)[1])}</h1>
  <p class="lede">${inline(board.match(/^Status: .*$/m)[0])}</p>
  ${full ? `<p>${inline(board.match(/^Where it stands.*$/m)[0])}</p>` : ""}
  ${table(boardRows, { keep: ["Case", "Does", "Covers", "Priority", "Size", "Units (Cx/Av/Si/Mi)", "Order", "Status"], cls: "board", cell: boardCell })}
  <p class="total">${inline(total)}</p>
  <h2>Build order</h2>${olist(board.slice(board.indexOf("\nBuild order:")).split("\n\n")[0])}
  ${full ? `<h2>Requirement coverage</h2>${table(rows(section(board, "## Requirement coverage")), { cls: "cover" })}` : ""}`

const briefHTML = () => `
  <h1>${inline(brief.match(/^# (.*)$/m)[1])}</h1>
  <p class="lede">${inline(brief.split("\n").find((l) => l && !l.startsWith("#")).split(". ")[0])}.</p>
  <h2>Problem</h2>${paras(section(brief, "## Problem"))}
  <h2>Users and roles, and what they do today</h2>${table(rows(section(brief, "## Users and roles, and what they do today")), { cls: "roles" })}
  <h2>Acceptance criteria</h2>${ulist(section(brief, "## Acceptance criteria"))}`

const caseMeta = rows(c02.slice(c02.indexOf("| | |")).split("\n\n")[0])
const flow = section(c02, "## Flow")
const screens = rows(section(c02, "## Screens and states"))
const smoke = c02.match(/```json smoke\s*\n([\s\S]*?)```/)[1].trim()
const smokeHTML = `<pre>${esc(smoke).replace(/&quot;|"(goto|click|see|gone)"/g, (m, k) => (k ? `<i>"${k}"</i>` : m))}</pre>`
const caseHead = `<h1>${inline(c02.match(/^# (.*)$/m)[1])}</h1><dl class="meta">${caseMeta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${k === "Size" || k === "Priority" ? pill(v) : inline(v)}</dd></div>`).join("")}</dl>`
const flowHTML = `<h2>Flow</h2>${olist(flow)}${flow.split("\n").filter((l) => /^(Ends|Fails):/.test(l)).map((l) => `<p class="end">${inline(l).replace(/^(Ends|Fails):/, "<b>$1</b>")}</p>`).join("")}`
// The figure shows the states as a list (screen, route, state); the recording shows the whole table.
const caseFigureHTML = () => `${caseHead}<div class="cols"><div>${flowHTML}</div><div><h2>Screens and states</h2>${table(screens, { keep: ["Screen", "Route", "State"], cls: "states" })}<h2>Smoke</h2>${smokeHTML}</div></div>`
const caseHTML = () => `${caseHead}${flowHTML}<h2>Screens and states</h2>${table(screens, { cls: "states full" })}<h2>Smoke</h2>${smokeHTML}`

const findings = (ids) => { const all = audit.split("\n").filter((l) => l.startsWith("|")).map((l) => l.slice(1, l.lastIndexOf("|")).split("|").map((c) => c.trim())); return ids.map((id) => { const r = all.find((x) => x[0] === id); return { id, mark: r[1], where: r[2], wrong: r[3], fix: r[4] } }) }
const marks = audit.match(/^Marks: (.*)$/m)[1].split(/\.\s+/).slice(0, 2).join(". ") + "."
const reviewHTML = (shots) => `
  <div class="review">
    <div class="shots">${shots.map((s) => `<figure><img src="${s.src}" alt="">${s.pins.map((p) => `<span class="pin" style="left:${p.x}%;top:${p.y}%">${p.id}</span>`).join("")}</figure>`).join("")}</div>
    <div class="notes">
      <p class="eyebrow">ui-critic · review of the built page</p>
      <h1>${inline(audit.split("\n").find((l) => l.startsWith("## Designing a Clinic from Zero")).replace(/^## /, ""))}</h1>
      <p class="lede">${inline(marks)}</p>
      ${findings(["K1", "K2", "K3"]).map((f) => `<article><header><span class="pin">${f.id}</span>${pill(f.mark)}<span class="where">${esc(f.where)}</span></header><p>${inline(f.wrong)}</p><p class="fix"><b>Fix</b> ${inline(f.fix)}</p></article>`).join("")}
    </div>
  </div>`

const font = fs.readFileSync(path.join(app, "node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")).toString("base64")
const css = `
@font-face{font-family:"Bricolage";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:200 800}
:root{--ground:#191917;--raised:#22221F;--line:#34332F;--ink:#EDEBE5;--soft:#A29F97;--lime:#D4FF3A;--cobalt:#2B3BE5}
*{box-sizing:border-box}html{background:var(--ground)}
body{margin:0;background:var(--ground);color:var(--ink);font:400 17px/1.55 "Bricolage",system-ui,sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
.tabs{position:fixed;inset:0 0 auto 0;height:52px;display:flex;align-items:center;gap:4px;padding:0 60px;background:#121211;border-bottom:1px solid var(--line);z-index:5;font-size:14px}
.tabs b{font-weight:500;color:var(--soft);margin-right:20px}
.tabs span{padding:6px 12px;border-radius:6px;color:var(--soft)}.tabs span.on{background:var(--raised);color:var(--ink)}
body.fig .tabs{display:none}
.doc{display:none;padding:108px 72px 96px;max-width:1440px;margin:0 auto}body.fig .doc{padding:64px 72px 72px;max-width:none}
.doc.on{display:block}
h1{font:500 40px/1.15 "Bricolage",sans-serif;letter-spacing:-.01em;margin:0 0 16px}
h2{font:500 14px/1.3 "Bricolage",sans-serif;color:var(--soft);margin:44px 0 14px;letter-spacing:.01em}h2::before{content:"## ";color:#5d5b55}
p{margin:0 0 14px;max-width:940px}.lede{color:var(--soft);font-size:18px}
code{font:inherit;color:#C9C5BA;background:#262622;padding:1px 6px;border-radius:4px;white-space:nowrap}
.link{color:var(--ink);text-decoration:underline;text-decoration-color:#6b6962;text-underline-offset:3px}
table{border-collapse:collapse;width:100%;margin:26px 0 16px;font-size:15.5px;line-height:1.4}
th{font-weight:500;color:var(--soft);text-align:left;padding:0 20px 10px 0;border-bottom:1px solid var(--line);font-size:13.5px;white-space:nowrap}
td{padding:13px 20px 13px 0;border-bottom:1px solid var(--line);vertical-align:top;color:#CFCCC4}
td:last-child,th:last-child{padding-right:0}td b{font-weight:500;color:var(--ink)}
.board td[data-col="Case"]{width:25%;color:var(--ink)}.board td[data-col="Does"]{width:27%}.board td[data-col="Covers"]{width:17%;color:var(--soft)}
.board td[data-col^="Units"],.board td[data-col="Order"]{white-space:nowrap;color:var(--soft)}
.board .link{color:var(--soft);margin-right:6px}
.pill{display:inline-block;font-size:12.5px;line-height:1;font-weight:500;padding:5px 9px;border-radius:99px;background:#2E2D29;color:var(--ink);white-space:nowrap}
.p-merged{background:#24300B;color:var(--lime)}.p-merged::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--lime);margin-right:6px;vertical-align:1px}
.p-must{background:var(--lime);color:#151513}.p-should{background:transparent;box-shadow:inset 0 0 0 1px #6b6962;color:var(--ink)}
.total{color:var(--soft);font-size:15.5px;margin-top:4px}
ol,ul{margin:0;padding:0;list-style:none;counter-reset:n;max-width:940px}
ol li{counter-increment:n;position:relative;padding:0 0 12px 34px;color:#CFCCC4}ol li::before{content:counter(n);position:absolute;left:0;top:0;color:var(--soft)}
ul li{padding:0 0 10px 0;color:#CFCCC4}
.meta{display:grid;grid-template-columns:repeat(4,auto) 1fr;gap:0 40px;margin:26px 0 0;padding:18px 0;border-block:1px solid var(--line);font-size:15.5px}
.meta div:first-child{grid-column:1/-1;margin-bottom:14px;max-width:940px}.meta dt{color:var(--soft);font-size:13.5px;margin-bottom:2px}.meta dd{margin:0}
.end{color:var(--soft);font-size:15.5px;margin:6px 0 0 34px;max-width:900px}.end b{color:var(--ink);font-weight:500}
.cols{display:grid;grid-template-columns:1.12fr 1fr;gap:72px}.cols h2{margin-top:36px}.cols ol li{font-size:15.5px;line-height:1.5;padding-bottom:11px}
.states{margin-top:0}.states td{padding-block:8px}.states td:first-child{color:var(--ink);font-weight:500;white-space:nowrap}.states.full td:nth-child(3){white-space:nowrap}.states.full td:last-child{color:var(--soft);font-size:14.5px}
.cols .states{font-size:14.5px}
pre{margin:0;padding:18px 22px;background:#121211;border-radius:10px;font:13.5px/1.5 ui-monospace,"SF Mono",Menlo,monospace;color:#CFCCC4;columns:2;column-gap:24px}pre i{font-style:normal;color:var(--lime)}
.doc:not(.figcase) pre{max-width:940px}
.review{display:grid;grid-template-columns:1.08fr 1fr;gap:64px;align-items:start}
.shots{display:grid;gap:20px}figure{margin:0;position:relative;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px var(--line)}figure img{display:block;width:100%}
.pin{display:inline-grid;place-items:center;min-width:34px;height:24px;padding:0 7px;border-radius:99px;background:var(--lime);color:#151513;font:600 12.5px/1 "Bricolage",sans-serif}
figure .pin{position:absolute;transform:translate(-50%,-50%);box-shadow:0 0 0 4px rgba(14,14,13,.75)}
.eyebrow{color:var(--soft);font-size:14px;margin-bottom:10px}.notes h1{font-size:32px}.notes .lede{font-size:15.5px;margin-bottom:8px}
article{padding:22px 0;border-top:1px solid var(--line)}article header{display:flex;align-items:center;gap:10px;margin-bottom:10px}.where{color:var(--soft);font-size:13.5px}
article p{font-size:16px;line-height:1.5;margin-bottom:8px}.fix{color:var(--soft)}.fix b{color:var(--ink);font-weight:500;margin-right:6px}
.dir h1{margin-bottom:8px}.dir .row{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:36px}.dir .shot{aspect-ratio:24/25;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px var(--line)}.dir img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}.dir figcaption{color:var(--soft);font-size:14px;margin-top:12px}.dir figure{box-shadow:none;border-radius:0;overflow:visible}
#ptr{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}
#ptr svg{display:block;margin:-3px 0 0 -5px}#ptr i{position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:50%;border:2px solid #D4FF3A;opacity:0}`
const pointerCSS = css.slice(css.indexOf("#ptr{"))
const page1 = (body, cls = "") => `<!doctype html><meta charset="utf-8"><style>${css}</style><body class="${cls}">${body}`

// ---------- browser ----------
const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
const still = async (html, file, width = 1600) => {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2, colorScheme: "dark" })
  const page = await ctx.newPage()
  await page.setContent(clean(file, page1(html, "fig"))); await page.evaluate(() => document.fonts.ready); await sleep(200)
  await page.screenshot({ path: path.join(out, file), type: "jpeg", quality: 90, fullPage: true })
  await ctx.close(); console.log(file)
}
const site = async (scale) => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale, colorScheme: "dark", reducedMotion: "reduce" })
  const page = await ctx.newPage()
  const go = async (route) => { await page.goto("about:blank"); await page.goto(BASE + route); await page.waitForLoadState("networkidle"); await page.evaluate(() => document.fonts.ready); await sleep(600) }
  /** Scroll through the page once so every lazy picture is loaded, then come back to the top. */
  const warm = async () => { const h = await page.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await sleep(120) } await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000) })))); await page.evaluate(() => scrollTo(0, 0)); await sleep(300) }
  return { ctx, page, go, warm }
}

// ---------- the two shots the critic's findings are about ----------
const reviewShots = async () => {
  const { ctx, page, go, warm } = await site(2)
  await go("#/case/clinic-from-zero"); await warm()
  const box = (sel, text) => page.evaluate(([s, t]) => { const e = [...document.querySelectorAll(s)].find((x) => ((x.alt ?? "") + x.innerText).includes(t) && x.getBoundingClientRect().width > 0); const r = e.getBoundingClientRect(); return { x: r.left, y: r.top + scrollY, w: r.width, h: r.height } }, [sel, text])
  const pair = await box("img", "The dispensing screen"), exam = await box("img", "The exam room screen of the clinic system"), slot = await box("figure", "exam-room photo to come")
  const shot = async (y, pins) => { await page.evaluate((v) => scrollTo(0, v), y); await sleep(500); const buf = await page.screenshot({ type: "jpeg", quality: 88 }); return { src: `data:image/jpeg;base64,${buf.toString("base64")}`, pins: pins.map((p) => ({ id: p.id, x: (p.x / 1440) * 100, y: ((p.y - y) / 900) * 100 })) } }
  const a = await shot(Math.round(pair.y - 110), [{ id: "K3", x: pair.x + pair.w - 6, y: pair.y + 8 }, { id: "K2", x: exam.x + exam.w - 6, y: exam.y + 40 }])
  const b = await shot(Math.round(slot.y + slot.h - 870), [{ id: "K1", x: slot.x + slot.w - 6, y: slot.y + 10 }])
  await ctx.close()
  return [a, b]
}

const shots = await reviewShots()
const docs = { board: boardHTML(false), case: caseFigureHTML(), review: reviewHTML(shots) }

if (ONLY !== "video") {
  await still(`<div class="doc on">${docs.board}</div>`, "figure-board.jpg")
  await still(`<div class="doc on figcase">${docs.case}</div>`, "figure-case.jpg")
  await still(`<div class="doc on">${docs.review}</div>`, "figure-review.jpg")
  // Only the chosen direction is kept in the repo, so the picture is its three key screens at 1440 (tops only: the contact band is below the cut).
  const dir = path.join(root, "design/review/direction/chosen")
  const img = (f) => `data:image/png;base64,${fs.readFileSync(path.join(dir, f)).toString("base64")}`
  const keys = [["index--1440.png", "Home"], ["work--1440.png", "Work index"], ["case_clinic_from_zero--1440.png", "Case study"]]
  await still(`<div class="doc on dir"><p class="eyebrow">owner check 2 · the look</p><h1>Direction “Studio”, the chosen key screens</h1><p class="lede">Three real screens at 1440. Every later review is judged against these.</p><div class="row">${keys.map(([f, n]) => `<figure><div class="shot"><img src="${img(f)}" alt=""></div><figcaption>${n}</figcaption></figure>`).join("")}</div></div>`, "figure-directions.jpg")
}

// ---------- the recording ----------
if (ONLY !== "figures") {
  const FPS = 30
  fs.rmSync(FRAMES, { recursive: true, force: true }); fs.mkdirSync(FRAMES, { recursive: true })
  let n = 0, last = null
  const cues = []
  const cue = (text) => { if (cues.length) cues.at(-1).end = n / FPS; cues.push({ start: n / FPS, text }) }
  const ptr = { x: 980, y: 620 }
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const soft = (t) => t * t * (3 - 2 * t)
  let page
  const pointerOn = () => page.evaluate((style) => { if (document.getElementById("ptr")) return; const s = document.createElement("style"); s.textContent = style; document.head.appendChild(s); const p = document.createElement("div"); p.id = "ptr"; p.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.3H18z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i></i>`; document.body.appendChild(p) }, pointerCSS)
  const put = (y, ring = -1) => page.evaluate(([y, x, py, ring]) => { if (y !== null) scrollTo(0, y); const p = document.getElementById("ptr"); p.style.transform = `translate(${x}px,${py}px)`; const i = p.querySelector("i"); i.style.opacity = ring < 0 ? 0 : 1 - ring; i.style.transform = `scale(${0.3 + ring})` }, [y, ptr.x, ptr.y, ring])
  const snap = async () => { last = path.join(FRAMES, `f${String(n++).padStart(5, "0")}.jpg`); await page.screenshot({ path: last, type: "jpeg", quality: 93 }) }
  const hold = async (sec) => { await put(null); await snap(); const src = last; for (let i = 1; i < Math.round(sec * FPS); i++) { last = path.join(FRAMES, `f${String(n++).padStart(5, "0")}.jpg`); fs.copyFileSync(src, last) } }
  const scrollY = () => page.evaluate(() => scrollY)
  /** Scroll to y in sec; with `to`, the pointer travels there in the same time. */
  const glide = async ({ y = null, to = null, sec }) => {
    const y0 = await scrollY(), p0 = { ...ptr }; const f = Math.round(sec * FPS)
    for (let i = 1; i <= f; i++) { const t = i / f; if (to) { ptr.x = p0.x + (to.x - p0.x) * ease(t); ptr.y = p0.y + (to.y - p0.y) * ease(t) } await put(y === null ? null : y0 + (y - y0) * soft(t)); if (to) await page.mouse.move(ptr.x, ptr.y); await snap() }
  }
  const press = async (act) => { for (let i = 0; i < 5; i++) { await put(null, i / 8); await snap() } if (act) await act(); for (let i = 5; i < 9; i++) { await put(null, i / 8); await snap() } }
  const centre = (loc) => loc.boundingBox().then((b) => ({ x: b.x + Math.min(b.width / 2, 60), y: b.y + b.height / 2 }))

  // The documents: one page, four tabs.
  const tabs = [["brief", "brief.md"], ["board", "board.md"], ["case", "C-02-read-a-case-study.md"], ["review", "review notes"]]
  const bodies = { brief: briefHTML(), board: boardHTML(true), case: caseHTML(), review: docs.review }
  const docCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: "dark" })
  const docPage = await docCtx.newPage()
  await docPage.setContent(clean("documents", page1(`<nav class="tabs"><b>design</b>${tabs.map(([id, name]) => `<span data-tab="${id}">${name}</span>`).join("")}</nav>${tabs.map(([id]) => `<div class="doc" id="${id}">${bodies[id]}</div>`).join("")}`)))
  await docPage.evaluate(() => { window.show = (id) => { document.querySelectorAll(".doc").forEach((d) => d.classList.toggle("on", d.id === id)); document.querySelectorAll(".tabs span").forEach((t) => t.classList.toggle("on", t.dataset.tab === id)); scrollTo(0, 0) }; return document.fonts.ready })
  const show = (id) => docPage.evaluate((v) => window.show(v), id)
  const top = (sel) => docPage.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, sel)
  page = docPage; await pointerOn()

  // 1. the brief
  await show("brief"); cue("It starts with a brief: the problem, the readers and what must be true.")
  await hold(1.2); await glide({ y: (await top("#brief h2:nth-of-type(3)")) - 330, sec: 2.2 }); await hold(0.4)
  await glide({ to: await centre(docPage.locator('[data-tab="board"]')), sec: 0.9 }); await press(() => show("board"))

  // 2. the board
  cue("The lead turns the brief into a board of small cases, each with a size.")
  await hold(0.8); await glide({ y: (await top("#board table.board")) - 72, sec: 1.4 }); await hold(1.1)
  const link = docPage.locator('#board [data-case="C-02"]')
  await glide({ to: await centre(link), sec: 0.9 }); await hold(0.3); await press(() => show("case"))

  // 3. one case file
  cue("Each case is one file: its flow, its states and the steps that test it.")
  await hold(0.8); await glide({ y: (await top("#case h2:nth-of-type(2)")) - 120, to: { x: 1180, y: 560 }, sec: 2.4 }); await hold(0.5)
  await glide({ y: (await top("#case pre")) - 520, sec: 2.0 }); await hold(0.7)

  // 4. the built page, in the running site
  const s = await site(1)
  await s.go("#/case/clinic-from-zero"); await s.warm()
  page = s.page; await pointerOn(); ptr.x = 1120; ptr.y = 640
  cue("The builder makes the case a working page of the site.")
  await hold(1.0); await glide({ y: 1250, sec: 2.8 }); await hold(0.3); await glide({ y: 1950, sec: 2.0 }); await hold(0.5)

  // 5. the critic's notes on that page
  page = docPage; await show("review"); ptr.x = 1120; ptr.y = 640
  cue("The critic reviews real screenshots and marks what must change.")
  await hold(1.0); await glide({ y: 170, to: { x: 1010, y: 330 }, sec: 2.0 }); await hold(1.4)

  // 6. the owner view
  await s.go("#/owner"); page = s.page; await pointerOn(); ptr.x = 1010; ptr.y = 330
  cue("The designer sees what each case study still needs, and decides.")
  await hold(0.8)
  // This row's panel lists what the team still has to make and names no file.
  const row = s.page.getByText("Designing How Design Works").first()
  const at = await centre(row)
  await glide({ to: at, sec: 1.0 }); await hold(0.25); await press(() => s.page.mouse.click(at.x, at.y)); await sleep(500)
  await hold(1.0); await glide({ y: 200, to: { x: 900, y: 560 }, sec: 1.4 }); await hold(1.7)
  cues.at(-1).end = n / FPS

  await s.ctx.close(); await docCtx.close()
  const ff = (...a) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...a], { stdio: "inherit" })
  ff("-framerate", String(FPS), "-i", path.join(FRAMES, "f%05d.jpg"), "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-vf", "scale=in_range=full:out_range=tv,format=yuv420p", "-pix_fmt", "yuv420p", "-color_range", "tv", "-movflags", "+faststart", "-an", "-map_metadata", "-1", path.join(out, "atelier.mp4"))
  // Poster: the board with its cases, the pointer on the case that is opened next.
  const posterAt = Math.round((cues[1].start + 4.3) * FPS)
  ff("-i", path.join(FRAMES, `f${String(posterAt).padStart(5, "0")}.jpg`), "-q:v", "3", "-map_metadata", "-1", path.join(out, "atelier-poster.jpg"))
  const ts = (t) => { const ms = Math.round(t * 1000); const p = (v, l = 2) => String(v).padStart(l, "0"); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)}.${p(ms % 1000, 3)}` }
  fs.writeFileSync(path.join(out, "captions.vtt"), `WEBVTT\n\n${cues.map((c, i) => `${i + 1}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`).join("\n")}`)
  console.log(`atelier.mp4  ${(n / FPS).toFixed(1)} s  ${(fs.statSync(path.join(out, "atelier.mp4")).size / 1e6).toFixed(2)} MB`)
}
await browser.close()
