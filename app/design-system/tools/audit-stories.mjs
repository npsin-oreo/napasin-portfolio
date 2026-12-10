// Runs every Storybook story in a real browser and fails on any finding. No finding is a conformance claim:
// axe covers about a third of WCAG; keyboard and screen-reader checks stay manual.
//
//   npm run ds:audit                  build Storybook, audit, exit 1 on findings
//   AUDIT_SKIP_BUILD=1 npm run ds:audit   reuse .storybook-static
//   AUDIT_CHROME=/path/to/chrome      browser to use (default: a Chromium in the Playwright cache)
//
// Per story, in light and dark:
//   desktop 1280px: axe (WCAG 2.0/2.1/2.2 A and AA, best practice); row heights are exactly 32 / 40 / 48; text inputs are >= 16px
//   mobile 390px with touch (pointer: coarse): axe; no horizontal scroll; every pressable box is >= 44 x 44px;
//     row heights are 44 / 44 / 48 (row tokens never shorter than the touch target)
// The axe `region` rule (page content inside landmarks) is off: a story is a component in isolation, not a page.
// By-design exceptions live in tools/audit-allow.json with a reason: [{ "story": "...", "rule": "...", "reason": "..." }].
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { chromium } from "playwright-core"
import { findChrome, serveDir } from "./lib/storybook-run.mjs"
import { measure } from "./lib/measure.mjs"

const require = createRequire(import.meta.url)
const root = path.resolve(import.meta.dirname, "..")
const site = path.join(root, ".storybook-static")
const work = path.join(root, ".audit")
const PORT = 6112
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]
const ROW = { sm: 32, default: 40, lg: 48, "icon-sm": 32, icon: 40, "icon-lg": 48 }
const COARSE_MIN = 44

if (!process.env.AUDIT_SKIP_BUILD) execFileSync("npx", ["storybook", "build", "-o", site, "--quiet"], { cwd: root, stdio: "inherit" })

const server = serveDir(site, PORT)
const stories = Object.values(JSON.parse(fs.readFileSync(path.join(site, "index.json"), "utf8")).entries).filter((e) => e.type === "story")
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8")
const allow = JSON.parse(fs.readFileSync(path.join(root, "tools/audit-allow.json"), "utf8"))
const allowed = (f) => allow.some((a) => a.story === f.story && a.rule === f.rule)
const exe = findChrome()
const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })

const all = []
const contexts = [
  { name: "desktop", viewport: { width: 1280, height: 800 }, coarse: false, opts: {} },
  { name: "mobile", viewport: { width: 390, height: 800 }, coarse: true, opts: { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
]
for (const theme of ["light", "dark"]) {
  for (const c of contexts) {
    const page = await (await browser.newContext({ viewport: c.viewport, ...c.opts })).newPage()
    for (const story of stories) {
      for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        await page.goto(`http://localhost:${PORT}/iframe.html?id=${story.id}&viewMode=story`, { waitUntil: "load", timeout: 60000 })
        await page.waitForSelector("#storybook-root > *, [data-radix-popper-content-wrapper], [role=dialog]", { timeout: 5000 }).catch(() => {})
        await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme)
        await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" })
        await page.waitForTimeout(200)
        await page.evaluate(axeSource)
        const { violations } = await page.evaluate((tags) => window.axe.run(document.body, { runOnly: { type: "tag", values: tags }, rules: { region: { enabled: false } } }), TAGS)
        for (const v of violations) all.push({ theme, device: c.name, story: story.id, rule: v.id, impact: v.impact, target: v.nodes[0].target.join(" "), why: v.nodes[0].failureSummary?.split("\n").slice(1, 3).join(" ").trim() })
        for (const m of await page.evaluate(measure, { coarse: c.coarse, ROW, COARSE_MIN })) all.push({ theme, device: c.name, story: story.id, ...m })
        break
      } catch (err) {
        if (attempt === 2) all.push({ theme, device: c.name, story: story.id, rule: "run-error", why: String(err).slice(0, 160) })
      }
      }
    }
    await page.context().close()
  }
}
await browser.close()
server.close()

const findings = all.filter((f) => !allowed(f))
fs.mkdirSync(work, { recursive: true })
fs.writeFileSync(path.join(work, "report.json"), JSON.stringify(findings, null, 2))
const byRule = Object.groupBy(findings, (f) => f.rule)
for (const [rule, list] of Object.entries(byRule)) {
  console.log(`\n${rule} x${list.length}`)
  const seen = new Set()
  for (const f of list) {
    const key = `${f.story}|${f.target}|${f.why}`
    if (seen.has(key)) continue
    seen.add(key)
    console.log(`  ${f.story} (${f.theme}, ${f.device}) ${f.target ?? ""} ${f.why ?? ""}`)
  }
}
console.log(`\n${stories.length} stories x 2 themes x 2 devices, ${findings.length} findings, ${all.length - findings.length} allowed (report: .audit/report.json)`)
process.exit(findings.length ? 1 : 0)
