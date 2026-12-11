#!/usr/bin/env node
// Renders every figure source (figures/<study>/<slot>.html) to a JPEG beside it at twice the size, and the contact sheet _sheet.jpg.
// From the repo root or from app/ (or give either folder as the first argument):
//   node app/figures/render.mjs            all figures and the sheet
//   node app/figures/render.mjs . nursing  only the figures whose path contains "nursing" (the sheet is always remade)
// The size of a figure is its <meta name="figure" content="WxH">. Chromium comes from playwright-core in node_modules.
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"

const given = path.resolve(process.cwd(), process.argv[2] ?? ".")
const only = process.argv[3]
const root = [given, path.join(given, "app")].find((d) => fs.existsSync(path.join(d, "figures", "_kit")))
if (!root) { console.error("no figures/ folder under " + given); process.exit(2) }
const dir = path.join(root, "figures")
const { chromium } = createRequire(path.join(root, "package.json"))("playwright-core")

const sources = fs.readdirSync(dir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
  .flatMap((d) => fs.readdirSync(path.join(dir, d.name)).filter((f) => f.endsWith(".html")).sort().map((f) => path.join(dir, d.name, f)))
  .sort()

const launch = async () => {
  try { return await chromium.launch() } catch { return await chromium.launch({ channel: "chrome" }) }
}
const browser = await launch()
const sizeOf = (file) => {
  const m = fs.readFileSync(file, "utf8").match(/<meta name="figure" content="(\d+)x(\d+)"/)
  if (!m) throw new Error("no figure size in " + file)
  return { width: Number(m[1]), height: Number(m[2]) }
}

for (const file of sources) {
  if (only && !file.includes(only)) continue
  const size = sizeOf(file)
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 2 })
  await page.goto(pathToFileURL(file).href)
  await page.waitForSelector("#root")
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: file.replace(/\.html$/, ".jpg"), type: "jpeg", quality: 88, clip: { x: 0, y: 0, ...size } })
  await page.close()
  console.log(path.relative(root, file).replace(/\.html$/, ".jpg"), `${size.width * 2}x${size.height * 2}`)
}

// the contact sheet: every figure at one row height, in order
const items = sources.filter((f) => fs.existsSync(f.replace(/\.html$/, ".jpg"))).map((f) => ({ src: path.relative(path.join(dir, "_kit"), f.replace(/\.html$/, ".jpg")).split(path.sep).join("/"), ...sizeOf(f) }))
const sheet = await browser.newPage({ viewport: { width: 2400, height: 800 }, deviceScaleFactor: 1 })
await sheet.goto(pathToFileURL(path.join(dir, "_kit", "sheet.html")).href)
await sheet.evaluate((list) => window.fill(list), items)
await sheet.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0))
await sheet.screenshot({ path: path.join(dir, "_sheet.jpg"), type: "jpeg", quality: 86, fullPage: true })
console.log("figures/_sheet.jpg")
await browser.close()
