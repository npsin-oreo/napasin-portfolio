// Records the Virtual Agent prototype: va-prototype.mp4, poster, four stills and captions.
//
// 1. Start the prototype (read-only, nothing is written to its repo):
//      cd <products>/virtual-agent-platform/app/apps/virtual-agent && npx vite --port 5311 --strictPort
// 2. node record.mjs            (BASE=http://localhost:5311/  REC_TMP=<folder for frames>  are optional)
//
// Video: frames come from CDP Page.startScreencast (1440x900, page content only), each kept with its
// timestamp, then assembled by the system ffmpeg at 25 fps. Headless Chrome draws no cursor, so a small
// pointer element is injected into the page and moved before every click.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"

const here = import.meta.dirname
const proto = path.resolve(here, "../../../../virtual-agent-platform/app")
const { chromium } = await import(pathToFileURL(path.join(proto, "node_modules/playwright-core/index.mjs")))
const { findChrome } = await import(pathToFileURL(path.join(proto, "design-system/tools/lib/storybook-run.mjs")))

const BASE = process.env.BASE ?? "http://localhost:5311/"
const TMP = process.env.REC_TMP ?? path.join(os.tmpdir(), "rec-va")
const FRAMES = path.join(TMP, "frames")
const W = 1440, H = 900
const EDITOR = "#/company/playbook/editor?id=pb-41&role=OP"
const NODE = "ทักทายและยืนยันผู้รับสาย"
const TYPED = " ขอ 1 นาทีค่ะ"

fs.rmSync(FRAMES, { recursive: true, force: true }); fs.mkdirSync(FRAMES, { recursive: true })
const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const open = async (scale) => {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: scale, locale: "th-TH" })
  const page = await ctx.newPage()
  await page.goto(BASE + EDITOR)
  await page.waitForLoadState("networkidle")
  await page.evaluate(() => document.fonts.ready)
  await page.getByText(NODE, { exact: true }).locator("visible=true").first().waitFor()
  await sleep(1200)
  return { ctx, page }
}
const nodeCard = (page) => page.getByText(NODE, { exact: true }).locator("visible=true").first()
const message = (page) => page.locator("textarea:visible").first()
const button = (page, name) => page.getByRole("button", { name, exact: true }).locator("visible=true").first()

// ---------- the recording ----------
{
  const { ctx, page } = await open(1)
  await page.evaluate(() => {
    const p = document.createElement("div")
    p.id = "rec-pointer"
    p.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.2 2.9 6.4 2.6-1.2-2.9-6.3H18z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><i></i>`
    const s = document.createElement("style")
    s.textContent = `#rec-pointer{position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(700px,640px);transition:transform var(--rec-ms,700ms) cubic-bezier(.45,.05,.25,1);filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}
#rec-pointer svg{display:block;margin:-3px 0 0 -5px}
#rec-pointer i{position:absolute;left:-14px;top:-14px;width:28px;height:28px;border-radius:50%;border:2px solid rgba(17,17,17,.55);opacity:0;transform:scale(.3)}
#rec-pointer.hit i{animation:rec-hit .45s ease-out}
@keyframes rec-hit{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.25)}}`
    document.head.append(s); document.body.append(p)
  })
  await page.mouse.move(700, 640)

  const cdp = await ctx.newCDPSession(page)
  const frames = []
  cdp.on("Page.screencastFrame", (f) => {
    const file = path.join(FRAMES, `f-${String(frames.length).padStart(6, "0")}.jpg`)
    fs.writeFileSync(file, Buffer.from(f.data, "base64"))
    frames.push({ file, t: f.metadata.timestamp })
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {})
  })
  const moveTo = async (x, y, ms = 750) => {
    await page.evaluate(([x, y, ms]) => { const p = document.getElementById("rec-pointer"); p.style.setProperty("--rec-ms", ms + "ms"); p.style.transform = `translate(${x}px,${y}px)` }, [x, y, ms])
    await sleep(ms + 60)
    await page.mouse.move(x, y, { steps: 4 })
  }
  const centre = async (loc, dx = 0, dy = 0) => { const b = await loc.boundingBox(); return [Math.round(b.x + b.width / 2 + dx), Math.round(b.y + b.height / 2 + dy)] }
  const click = async (loc, ms, dx, dy) => {
    const [x, y] = await centre(loc, dx, dy)
    await moveTo(x, y, ms)
    await sleep(180)
    await page.evaluate(() => { const p = document.getElementById("rec-pointer"); p.classList.remove("hit"); void p.offsetWidth; p.classList.add("hit") })
    await page.mouse.click(x, y)
  }

  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 2 })
  await moveTo(701, 640, 50) // one repaint so the first frame arrives at once
  const t0 = Date.now(), marks = {}
  const mark = (k) => { marks[k] = (Date.now() - t0) / 1000; if (process.env.REC_DEBUG) console.log(k, marks[k]) }

  await sleep(1000)
  mark("node"); await click(nodeCard(page), 800)
  await sleep(700)
  await click(message(page), 700, 60, 10)
  await page.keyboard.press("Meta+ArrowDown")
  await sleep(250); mark("type")
  await page.keyboard.type(TYPED, { delay: 40 }); mark("typed") // the editor re-draws the canvas on every key, so each key takes longer than the delay
  await sleep(900)
  mark("test"); await click(button(page, "ทดสอบ"), 750)
  await sleep(1100)
  await click(button(page, "เริ่มทดสอบ"), 600)
  await sleep(700)
  await click(button(page, "ใช้ไมโครโฟน"), 450)
  mark("run")
  await sleep(500)
  await moveTo(880, 760, 900) // out of the way of the flow and the transcript
  await page.getByText("ทางออก 1 ตรง").first().waitFor({ timeout: 40000 }); mark("decide")
  await page.getByText("จบรอบทดสอบ").first().waitFor({ timeout: 40000 }); mark("end")
  await sleep(2000)
  const total = (Date.now() - t0) / 1000
  await cdp.send("Page.stopScreencast")
  await sleep(200)
  await ctx.close()

  // frames → 25 fps H.264. Screencast timestamps are epoch seconds; output frame k shows the last frame drawn by t0 + k/25.
  const SEQ = path.join(TMP, "seq"); fs.rmSync(SEQ, { recursive: true, force: true }); fs.mkdirSync(SEQ)
  let j = 0
  for (let k = 0; k < Math.round(total * 25); k++) {
    const t = t0 / 1000 + k / 25
    while (j + 1 < frames.length && frames[j + 1].t <= t) j++
    fs.linkSync(frames[j].file, path.join(SEQ, `${String(k).padStart(5, "0")}.jpg`))
  }
  execFileSync("ffmpeg", ["-y", "-v", "error", "-framerate", "25", "-i", path.join(SEQ, "%05d.jpg"), "-vf", `fps=25,scale=${W}:${H}:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p`, "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-color_range", "tv", "-an", "-movflags", "+faststart", path.join(here, "va-prototype.mp4")], { stdio: "inherit" })

  const ts = (s) => { const m = Math.floor(s / 60), r = (s - m * 60).toFixed(3).padStart(6, "0"); return `00:${String(m).padStart(2, "0")}:${r}` }
  const cues = [
    [0, marks.node + 2.2, "A saved voice-bot flow opens on the canvas."],
    [marks.node + 2.2, marks.test, "The greeting step is opened and a sentence is added to its message."],
    [marks.test, marks.run, "A test is started from the first step, with sample values for the variables."],
    [marks.run, marks.decide, "The bot speaks the edited greeting, and the canvas follows the call step by step."],
    [marks.decide, marks.end, "Each decision is explained beside the step that made it."],
    [marks.end, total, "The test ends and lists the data it collected."],
  ]
  fs.writeFileSync(path.join(here, "captions.vtt"), "WEBVTT\n\n" + cues.map(([a, b, t], i) => `${i + 1}\n${ts(a)} --> ${ts(b)}\n${t}\n`).join("\n"))
  console.log(`video: ${frames.length} frames, ${total.toFixed(1)} s`, marks)
}

// ---------- stills (same flow, device scale 2, no pointer) ----------
{
  const { ctx, page } = await open(2)
  const still = (n) => page.screenshot({ path: path.join(here, `still-${n}.jpg`), type: "jpeg", quality: 92 })
  await still(1) // the flow on the canvas
  await nodeCard(page).click(); await message(page).click(); await page.keyboard.press("Meta+ArrowDown"); await page.keyboard.type(TYPED)
  await page.mouse.move(700, 700); await sleep(600)
  await still(2) // a step open with its settings, message edited
  await button(page, "ทดสอบ").click(); await button(page, "เริ่มทดสอบ").click(); await button(page, "ใช้ไมโครโฟน").click()
  await page.mouse.move(880, 760)
  await page.getByText("สะดวกชำระยอด").first().waitFor({ timeout: 40000 }); await sleep(500)
  await still(3) // the test running: transcript, decisions, the live step
  await page.getByText("จบรอบทดสอบ").first().waitFor({ timeout: 40000 }); await sleep(1200)
  await still(4) // the result
  await ctx.close()
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", path.join(here, "still-3.jpg"), "-vf", `scale=${W}:${H}:flags=lanczos`, "-q:v", "2", path.join(here, "va-prototype-poster.jpg")], { stdio: "inherit" })
}
await browser.close()
