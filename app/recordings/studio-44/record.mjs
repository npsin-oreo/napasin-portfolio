// Records the 44 Studio prototype for the case study: studio-44.mp4, a poster, four stills and captions.vtt.
// Run: node record.mjs            (from this folder; needs the system ffmpeg)
// The prototype is read only: this script serves it with its own vite on port 5312 (or uses one already there),
// drives it in headless Chrome, and changes nothing in its repo. What is replaced on the page is replaced at capture time only.
// REC_TMP=<folder> sets where the frames go (default: the system temp folder).
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const PRODUCT = path.resolve(HERE, '../../../../studio-44') // the prototype's repo, beside this product
const APP = path.join(PRODUCT, 'app')
const PORT = 5312
const BASE = `http://localhost:${PORT}/`
const TMP = process.env.REC_TMP || path.join(os.tmpdir(), 'rec-s44')
const FRAMES = path.join(TMP, 'frames')
const W = 1440, H = 900

const require = createRequire(path.join(APP, 'package.json'))
const { chromium } = require('playwright-core')
const { findChrome } = await import(path.join(APP, 'design-system/tools/lib/storybook-run.mjs')) // the same Chrome the prototype's shots.mjs uses

// ── The server: ours, on 5312 only ───────────────────────────────────────────────────────────
const up = async () => { try { return (await fetch(BASE)).ok } catch { return false } }
let server = null
if (!(await up())) {
  server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], { cwd: path.join(APP, 'apps/studio-44'), stdio: 'ignore' })
  for (let i = 0; i < 60 && !(await up()); i++) await new Promise((r) => setTimeout(r, 500))
  if (!(await up())) { server.kill(); throw new Error('the prototype did not start on port ' + PORT) }
}

// ── What runs in the page before the app: the pointer, and the capture-time replacements ─────
const inPage = ({ pointer }) => {
  // 1. Nothing photographic is ever shown: any image, video or canvas becomes a flat neutral block.
  const css = document.createElement('style')
  css.textContent = `
    img, video, canvas, picture { visibility: hidden !important; }
    [style*="background-image"] { background-image: none !important; }
    #rec-pointer { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none; width: 26px; height: 26px; will-change: transform; filter: drop-shadow(0 2px 3px rgba(0,0,0,.55)); }
    #rec-ring { position: fixed; left: 0; top: 0; z-index: 2147483646; pointer-events: none; width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; border: 2px solid rgba(255,255,255,.9); opacity: 0; }
    #rec-ring.go { animation: rec-ring .45s ease-out; }
    @keyframes rec-ring { from { opacity: .9; transform: var(--at) scale(.35); } to { opacity: 0; transform: var(--at) scale(1.15); } }
    *, *::before, *::after { caret-color: transparent; }
  `
  // 2. Names that could belong to somebody are replaced by neutral words, in every text node, also after a re-render.
  const swaps = [
    [/คลังเสียงห้องอัดบ้านสวน|คลังเสียงบ้านสวน/g, 'คลังเสียงตัวอย่าง'],
    [/Kaset Loops/g, 'Sample Loops'],
    [/คลิปปีนผา 5 ไฟล์/g, 'Clip 12'],
    [/ปีนผา/g, 'Clip'],
  ]
  const fix = (node) => {
    const walk = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
    for (let t = node.nodeType === 3 ? node : walk.nextNode(); t; t = walk.nextNode()) {
      let s = t.nodeValue
      for (const [re, to] of swaps) s = s.replace(re, to)
      if (s !== t.nodeValue) t.nodeValue = s
    }
  }
  const boot = () => {
    document.head.appendChild(css)
    fix(document.body)
    new MutationObserver((ms) => { for (const m of ms) { if (m.type === 'characterData') fix(m.target); for (const n of m.addedNodes) fix(n) } })
      .observe(document.body, { subtree: true, childList: true, characterData: true })
    if (!pointer) return
    const p = document.createElement('div')
    p.id = 'rec-pointer'
    p.innerHTML = '<svg viewBox="0 0 26 26" width="26" height="26"><path d="M3 2 L3 20 L8 15.6 L11.4 23.4 L14.6 22 L11.3 14.4 L18 14.2 Z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>'
    const ring = document.createElement('div')
    ring.id = 'rec-ring'
    document.body.append(ring, p)
    const at = (x, y) => { p.style.transform = `translate(${x - 3}px, ${y - 2}px)`; ring.style.setProperty('--at', `translate(${x}px, ${y}px)`) }
    at(window.__recAt?.[0] ?? 720, window.__recAt?.[1] ?? 560)
    window.addEventListener('mousemove', (e) => at(e.clientX, e.clientY), true)
    window.addEventListener('mousedown', () => { ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go') }, true)
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot)
}

/** Stops the run if anything that must not be seen is on the page. */
async function clean(page, where) {
  const bad = await page.evaluate(() => {
    const text = document.body.innerText
    const hits = []
    for (const re of [new RegExp('sla' + 'very', 'i'), /ปีนผา/, /[\w.]+@[\w.]+\.\w+/, /\/Users\//, /0\d{1,2}[- ]?\d{3}[- ]?\d{4}/]) { const m = text.match(re); if (m) hits.push(m[0]) }
    for (const el of document.querySelectorAll('img, video, canvas')) if (getComputedStyle(el).visibility !== 'hidden') hits.push('<' + el.tagName.toLowerCase() + '> shown')
    return hits
  })
  if (bad.length) throw new Error(`not clean at ${where}: ${bad.join(', ')}`)
}

const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: 'chrome' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ── The flow, once for the film (a pointer, real time) and once for the stills (scale 2, no pointer) ─────
async function flow(page, { film, mark = () => {}, still = async () => {} }) {
  let pos = [720, 560]
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const moveTo = async (x, y) => {
    if (!film) { pos = [x, y]; await page.mouse.move(x, y); return }
    const [x0, y0] = pos
    const ms = Math.min(950, Math.max(520, Math.hypot(x - x0, y - y0) * 1.15))
    const t0 = Date.now()
    for (;;) {
      const t = Math.min(1, (Date.now() - t0) / ms), k = ease(t)
      await page.mouse.move(x0 + (x - x0) * k, y0 + (y - y0) * k)
      if (t >= 1) break
      await sleep(12)
    }
    pos = [x, y]
  }
  const rest = (ms) => (film ? sleep(ms) : sleep(Math.min(ms, 700)))
  const click = async (locator) => {
    await locator.waitFor({ state: 'visible' })
    const b = await locator.boundingBox()
    await moveTo(Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2))
    if (film) await sleep(260)
    await page.mouse.down(); await sleep(70); await page.mouse.up()
  }
  /** Stills are taken with the pointer off every control, so nothing is in its hover state. */
  const shoot = async (name) => { if (film) return; await page.mouse.move(1128, 560); await sleep(500); await clean(page, name); await still(name) }

  // 1. The clip list: the clip left in the middle of its review.
  await clean(page, 'the clip list')
  mark('list'); await shoot('list'); await rest(1700)
  await click(page.getByRole('link', { name: 'ตรวจต่อ' }).or(page.getByRole('button', { name: 'ตรวจต่อ' })).first())
  await page.getByText('ความยาวร่าง').first().waitFor()
  // 2. The review: every sentence kept or dropped by the AI, with its reason.
  mark('review'); await rest(2600); await shoot('review'); await clean(page, 'the review')
  // 3. Only the sentences the AI is unsure of; the creator agrees with one.
  await click(page.getByText('ไม่แน่ใจ 3', { exact: true }))
  mark('unsure'); await rest(1700)
  await click(page.getByRole('button', { name: 'ตรวจแล้ว' }).first())
  await page.getByText('3 จาก 5').first().waitFor()
  await rest(1900)
  await click(page.getByText('ทั้งหมด', { exact: true }).first())
  await rest(1200)
  // 4. The draft is over its target: the AI suggests what to cut, the creator accepts.
  await click(page.getByText('ดูที่ AI แนะนำให้ตัด'))
  await page.getByRole('button', { name: 'ทำตามที่แนะนำ' }).waitFor()
  mark('suggest'); await rest(2300); await shoot('suggest')
  await click(page.getByRole('button', { name: 'ทำตามที่แนะนำ' }))
  await page.getByText('31.1').first().waitFor()
  await rest(2400); await shoot('accepted')
  // 5. Step 4: the summary before the render, then the render itself.
  await click(page.getByText('ไปเรนเดอร์'))
  await page.getByText('สรุปก่อนเรนเดอร์').waitFor()
  mark('render'); await clean(page, 'the render summary'); await rest(2300)
  await click(page.getByRole('button', { name: 'เรนเดอร์เลย' }))
  await page.getByRole('button', { name: 'เรนเดอร์อยู่ดี' }).waitFor()
  await rest(1500)
  await click(page.getByRole('button', { name: 'เรนเดอร์อยู่ดี' }))
  await page.getByText('กำลังเรนเดอร์').first().waitFor()
  mark('rendering')
  await page.getByText('เรนเดอร์เสร็จแล้ว').waitFor({ timeout: 20000 })
  mark('done'); await clean(page, 'the finished render')
  if (film) { await sleep(500); const b = await page.getByText('แสดงไฟล์ใน Finder').boundingBox(); await moveTo(Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2 - 44)) }
  await rest(2600); await shoot('done')
}

async function open(scale, pointer) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, colorScheme: 'dark', deviceScaleFactor: scale })
  const page = await ctx.newPage()
  await page.addInitScript(inPage, { pointer })
  // ?engine=none is the prototype's own switch: the list then holds only its mock clips, not the clip recorded from real files.
  await page.goto(BASE + '#/clips?engine=none')
  await page.getByText('เริ่มคลิปใหม่').first().waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.mouse.move(720, 560)
  await sleep(900)
  return { ctx, page }
}

try {
  fs.rmSync(FRAMES, { recursive: true, force: true })
  fs.mkdirSync(FRAMES, { recursive: true })

  // ── The film: Chrome's own screencast, every frame with its time, put together by ffmpeg at 25 fps ─────
  {
    const { ctx, page } = await open(1, true)
    const cdp = await ctx.newCDPSession(page)
    const frames = [] // { file, t } in seconds
    let n = 0
    cdp.on('Page.screencastFrame', (f) => {
      const file = path.join(FRAMES, `f${String(++n).padStart(5, '0')}.jpg`)
      fs.writeFileSync(file, Buffer.from(f.data, 'base64'))
      frames.push({ file, t: f.metadata.timestamp })
      cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {})
    })
    const marks = {}
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 96, maxWidth: W, maxHeight: H, everyNthFrame: 1 })
    await page.mouse.move(721, 560); await sleep(300) // a first frame
    await flow(page, { film: true, mark: (k) => { marks[k] = Date.now() / 1000 } })
    const end = Date.now() / 1000
    await cdp.send('Page.stopScreencast')
    await sleep(200)
    await ctx.close()

    const t0 = marks.list
    const start = frames.findLastIndex((f) => f.t <= t0)
    const use = frames.slice(Math.max(0, start)).filter((f) => f.t <= end)
    use[0].t = t0
    // One entry per frame of the film: at each 1/25 s, the last picture Chrome had drawn by then.
    const count = Math.round((end - t0) * 25)
    let j = 0
    const list = Array.from({ length: count }, (_, k) => { while (j + 1 < use.length && use[j + 1].t <= t0 + k / 25) j++; return `file '${use[j].file}'\nduration 0.04` }).join('\n') + '\n'
    fs.writeFileSync(path.join(TMP, 'frames.txt'), list)
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(TMP, 'frames.txt'),
      '-vf', `scale=${W}:${H}:flags=lanczos:in_range=full:out_range=tv,format=yuv420p`, '-r', '25', '-c:v', 'libx264', '-preset', 'slow', '-crf', '28', '-color_range', 'tv', '-an', '-movflags', '+faststart', path.join(HERE, 'studio-44.mp4')])
    const total = count / 25
    console.log(`film: ${use.length} frames, ${total.toFixed(1)} s`)

    // ── Captions, timed to the marks of this run ──
    const at = (k) => marks[k] - t0
    const ts = (s) => { const m = Math.floor(s / 60); return `00:${String(m).padStart(2, '0')}:${(s - m * 60).toFixed(3).padStart(6, '0')}` }
    const cues = [
      [0, at('review') - 0.1, 'The creator opens a clip the AI has already drafted from the raw footage.'],
      [at('review'), at('unsure') - 0.3, 'Every sentence is marked kept or dropped, with the AI’s reason beside it.'],
      [at('unsure') - 0.3, at('suggest') - 0.8, 'The creator checks the sentences the AI was unsure about first.'],
      [at('suggest') - 0.8, at('render') - 0.1, 'The draft runs long, so the AI suggests one cut and the creator accepts it.'],
      [at('render'), at('rendering') - 0.1, 'A summary shows what goes into the file and what is still open.'],
      [at('rendering'), total, 'The clip renders in the background into a finished vertical video.'],
    ]
    fs.writeFileSync(path.join(HERE, 'captions.vtt'), 'WEBVTT\n\n' + cues.map(([a, b, text], i) => `${i + 1}\n${ts(Math.max(0, a))} --> ${ts(Math.min(total, b))}\n${text}\n`).join('\n'))
  }

  // ── The stills and the poster: the same flow at device scale 2, no pointer ─────
  {
    const { ctx, page } = await open(2, false)
    const names = { list: 'still-1.jpg', review: 'still-2.jpg', suggest: 'studio-44-poster.jpg', accepted: 'still-3.jpg', done: 'still-4.jpg' }
    await flow(page, { film: false, still: (k) => page.screenshot({ path: path.join(HERE, names[k]), type: 'jpeg', quality: 92 }) })
    await ctx.close()
  }
} finally {
  await browser.close()
  if (server) server.kill() // only the server this script started
}
