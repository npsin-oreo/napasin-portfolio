// Visual baselines: one PNG per story, theme and device, taken in headless Chrome from the built Storybook.
//
//   npm run ds:baseline:update    take the images into baselines/ (commit them with the change that caused them)
//   npm run ds:baseline           compare against baselines/, write diffs to .audit/baseline-diff/, exit 1 on a difference
//   BASELINE_ONLY=button          only stories whose id contains this
//   AUDIT_SKIP_BUILD=1            reuse .storybook-static
//
// Images are clipped to the story's content (or the viewport for full-screen and overlay stories), light and dark,
// at 1024px wide and at 390px wide with touch. A difference is more than 0.3% of pixels and at least 50 pixels changed (pixelmatch, threshold 0.1).
// Baselines belong to the machine and browser that took them: fonts and anti-aliasing differ elsewhere, so they are a
// regression net for this repo's own changes, not a cross-machine contract. Optical alignment is still judged by eye.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { chromium } from "playwright-core"
import pixelmatch from "pixelmatch"
import { PNG } from "pngjs"
import { findChrome, serveDir } from "./lib/storybook-run.mjs"

const root = path.resolve(import.meta.dirname, "..")
const site = path.join(root, ".storybook-static")
const dir = path.join(root, "baselines")
const diffDir = path.join(root, ".audit", "baseline-diff")
const PORT = 6113
const update = process.argv.includes("--update")
const only = process.env.BASELINE_ONLY
const MAX_DIFF = 0.003 // share of pixels (an accordion or collapsible settling gives 0.1 to 0.2%)
const MIN_PIXELS = 50 // a few anti-aliased pixels are not a regression

if (!process.env.AUDIT_SKIP_BUILD) execFileSync("npx", ["storybook", "build", "-o", site, "--quiet"], { cwd: root, stdio: "inherit" })
const server = serveDir(site, PORT)
const stories = Object.values(JSON.parse(fs.readFileSync(path.join(site, "index.json"), "utf8")).entries).filter((e) => e.type === "story" && (!only || e.id.includes(only)))
const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
const devices = [
  { name: "desktop", viewport: { width: 1024, height: 640 }, opts: {} },
  { name: "mobile", viewport: { width: 390, height: 640 }, opts: { isMobile: true, hasTouch: true } },
]
const problems = []
let taken = 0, same = 0
for (const theme of ["light", "dark"]) {
  for (const d of devices) {
    const page = await (await browser.newContext({ viewport: d.viewport, deviceScaleFactor: 1, reducedMotion: "reduce", ...d.opts })).newPage()
    for (const story of stories) {
      const file = path.join(dir, story.id, `${theme}-${d.name}.png`)
      try {
        await page.goto(`http://localhost:${PORT}/iframe.html?id=${story.id}&viewMode=story&globals=theme:${theme}`, { waitUntil: "load", timeout: 60000 })
        await page.waitForSelector("#storybook-root > *, [data-radix-popper-content-wrapper], [role=dialog]", { timeout: 5000 }).catch(() => {})
        await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme)
        await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}" })
        await page.evaluate(() => document.fonts.ready)
        await page.waitForFunction((t) => document.documentElement.classList.contains("dark") === (t === "dark") && getComputedStyle(document.body).backgroundColor !== "", theme)
        await page.waitForTimeout(500)
        const box = await page.evaluate(() => {
          const root = document.getElementById("storybook-root")
          const fixed = [...document.querySelectorAll("[role=dialog],[data-radix-popper-content-wrapper],[data-vaul-drawer]")].length > 0
          const r = root?.firstElementChild?.getBoundingClientRect()
          const full = fixed || !r || r.height > innerHeight * 0.9 || r.width > innerWidth * 0.98
          return full ? null : { x: Math.max(0, r.x - 16), y: Math.max(0, r.y - 16), width: Math.min(innerWidth, r.width + 32), height: Math.min(innerHeight, r.height + 32) }
        })
        const buf = await page.screenshot(box ? { clip: box } : {})
        if (update) {
          fs.mkdirSync(path.dirname(file), { recursive: true })
          fs.writeFileSync(file, buf)
          taken++
        } else if (!fs.existsSync(file)) {
          problems.push(`${story.id} ${theme}-${d.name}: no baseline (run ds:baseline:update)`)
        } else {
          const a = PNG.sync.read(fs.readFileSync(file)), b = PNG.sync.read(buf)
          if (a.width !== b.width || a.height !== b.height) {
            problems.push(`${story.id} ${theme}-${d.name}: size ${a.width}x${a.height} -> ${b.width}x${b.height}`)
          } else {
            const out = new PNG({ width: a.width, height: a.height })
            const n = pixelmatch(a.data, b.data, out.data, a.width, a.height, { threshold: 0.1 })
            if (n >= MIN_PIXELS && n / (a.width * a.height) > MAX_DIFF) {
              fs.mkdirSync(diffDir, { recursive: true })
              fs.writeFileSync(path.join(diffDir, `${story.id}--${theme}-${d.name}.png`), PNG.sync.write(out))
              problems.push(`${story.id} ${theme}-${d.name}: ${n} pixels differ (${((n / (a.width * a.height)) * 100).toFixed(2)}%)`)
            } else same++
          }
        }
      } catch (err) {
        problems.push(`${story.id} ${theme}-${d.name}: ${String(err).slice(0, 120)}`)
      }
    }
    await page.context().close()
  }
}
await browser.close()
server.close()
if (update) {
  console.log(`${taken} baseline images written to baselines/${problems.length ? `, ${problems.length} failed` : ""}`)
  for (const p of problems) console.log("  " + p)
  process.exit(problems.length ? 1 : 0)
}
for (const p of problems) console.log("  " + p)
console.log(`${same} images match, ${problems.length} differ or are missing (diffs: .audit/baseline-diff/)`)
process.exit(problems.length ? 1 : 0)
