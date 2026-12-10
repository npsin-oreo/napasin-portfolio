// Shared by smoke.mjs and shots.mjs: build the app, serve dist on a free port, open Chrome, read a case file.
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright-core"
import { findChrome, serveDir } from "../lib/storybook-run.mjs"

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..") // the folder holding apps/ and design-system/
const args = process.argv.slice(2)
export const flag = (n) => args.includes(n)
export const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : d }

export async function start() {
  const appArg = opt("--app")
  if (!appArg) { console.error("--app apps/<name> is required"); process.exit(2) }
  const app = path.resolve(root, appArg)
  if (!flag("--no-build")) execFileSync("npm", ["run", "build"], { cwd: app, stdio: ["ignore", "ignore", "inherit"] })
  const dist = path.join(app, "dist")
  if (!fs.existsSync(path.join(dist, "index.html"))) { console.error(`no build at ${dist}`); process.exit(2) }
  const server = serveDir(dist, 0)
  await new Promise((r) => server.once("listening", r))
  const base = `http://localhost:${server.address().port}/index.html`
  const exe = findChrome()
  const browser = await chromium.launch(exe ? { executablePath: exe } : { channel: "chrome" })
  return { base, browser, stop: async () => { await browser.close(); server.close() } }
}

export const url = (base, route) => base + (route === "/" || route === "#/" ? "" : "#" + route.replace(/^#/, ""))

/** id ("C-07"), routes from the Screens table, and the steps of the ```json smoke block of one case file. */
export function readCase(file) {
  const text = fs.readFileSync(file, "utf8")
  const id = (path.basename(file).match(/^(C-\d+)/) ?? [])[1] ?? path.basename(file, ".md")
  const screens = (text.split(/^## Screens and states\s*$/m)[1] ?? "").split(/^## /m)[0]
  const routes = [...new Set([...screens.matchAll(/`(#\/[^`\s]*)`/g)].map((m) => m[1]))]
  const block = text.match(/```json smoke\s*\n([\s\S]*?)```/)
  let steps = []
  if (block) { try { steps = JSON.parse(block[1]) } catch (e) { throw new Error(`${file}: the smoke block is not valid JSON (${e.message})`) } }
  return { id, routes, steps }
}

export function caseFiles() {
  const one = opt("--case")
  if (one) return [path.resolve(process.cwd(), one)]
  const dir = path.resolve(root, opt("--cases", "../design/cases"))
  return fs.readdirSync(dir).filter((f) => /^C-\d+.*\.md$/.test(f)).sort().map((f) => path.join(dir, f))
}
