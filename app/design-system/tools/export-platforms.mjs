#!/usr/bin/env node
// Exports a built Astryx theme for other platforms into dist/platforms/ (the native counterpart of theme.css):
//   json/tokens.json                 resolved tokens per mode, for React Native, Flutter, Style Dictionary, docs
//   ios/UIDTokens.swift              SwiftUI: colours switch with light and dark, spacing, radius, sizes, type, motion
//   android/UIDTokens.kt             Jetpack Compose: LightColors and DarkColors, dp and sp values
//   android/res/values/uid_colors.xml, android/res/values-night/uid_colors.xml     Views and XML layouts
//
//   node tools/export-platforms.mjs [--theme theme/uid/uid.js] [--out dist/platforms]
//   node tools/export-platforms.mjs --check    fail if the files in --out differ from what the theme would produce
//
// Source of truth: `astryx theme build theme/uid/uidTheme.ts`, then resolveThemeTokens() on the BUILT module. The unbuilt
// theme does not expand its `color` config, so its accent and surfaces would be wrong. Not emitted: shadows, easing curves,
// focus styles and `--_astryx-*` internals (web only or platform-specific).
// Colours: hex6, hex8 (RRGGBBAA), rgba() and the words black, white and transparent become sRGB. Lengths: 1rem = 16.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import { resolveThemeTokens } from "@astryxdesign/core/theme/tokens"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const DEFAULT_THEME = "theme/uid/uid.js"
const PX = 16
const lengthPx = (v) => (v.endsWith("rem") ? parseFloat(v) * PX : parseFloat(v))
const round = (n) => Math.round(n * 100) / 100
const name = (token, prefix) => token.replace(new RegExp(`^--${prefix}-`), "")
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d+)(.*)$/, "$2$1")
// spacing steps are numbers (0, 0-5, 1-5): s0, s0_5, s1_5. Everything else keeps its camelCase name.
const spaceId = (s) => `s${s.replace(/-/g, "_")}`
// fail on names that collide or are not valid identifiers instead of writing code that does not compile
const unique = (title, ids) => {
  const seen = new Set()
  for (const id of ids) {
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(id)) throw new Error(`${title}: "${id}" is not a valid identifier`)
    if (seen.has(id)) throw new Error(`${title}: duplicate identifier "${id}"`)
    seen.add(id)
  }
}
const snake = (s) => s.replace(/-/g, "_")

// "#RRGGBB" | "#RRGGBBAA" | "rgba(r, g, b, a)" | black | white | transparent  ->  [r, g, b, a] (a 0..255)
export function parseColor(v) {
  const s = v.trim().toLowerCase()
  if (s === "black") return [0, 0, 0, 255]
  if (s === "white") return [255, 255, 255, 255]
  if (s === "transparent") return [0, 0, 0, 0]
  let m = s.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/)
  if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16), m[2] ? parseInt(m[2], 16) : 255]
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/)
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4])
    return [Math.round(+m[1]), Math.round(+m[2]), Math.round(+m[3]), Math.round(a * 255)]
  }
  return null
}
const hex2 = (n) => n.toString(16).padStart(2, "0").toUpperCase()
const argb = ([r, g, b, a]) => hex2(a) + hex2(r) + hex2(g) + hex2(b)

export function collect(light, dark) {
  const colors = [], other = { space: [], size: [], radius: [], border: [], duration: [], fontSize: [], fontWeight: [], textSize: [], textLeading: [], textWeight: [], fontFamily: [] }
  const skipped = []
  for (const [k, lv] of Object.entries(light)) {
    if (k.startsWith("--_astryx")) continue
    const dv = dark[k] ?? lv
    if (k.startsWith("--color-")) {
      const l = parseColor(lv), d = parseColor(dv)
      if (l && d) colors.push([name(k, "color"), l, d])
      else skipped.push(`${k}=${lv}`)
    } else if (k.startsWith("--spacing-")) other.space.push([name(k, "spacing"), round(lengthPx(lv))])
    else if (k.startsWith("--size-")) other.size.push([name(k, "size"), round(lengthPx(lv))])
    else if (k.startsWith("--radius-")) other.radius.push([name(k, "radius"), round(lengthPx(lv))])
    else if (k === "--border-width") other.border.push(["width", round(lengthPx(lv))])
    else if (k.startsWith("--duration-")) other.duration.push([name(k, "duration"), parseFloat(lv) / (lv.endsWith("ms") ? 1000 : 1)])
    else if (k.startsWith("--font-size-")) other.fontSize.push([name(k, "font-size"), round(lengthPx(lv))])
    else if (k.startsWith("--font-weight-")) other.fontWeight.push([name(k, "font-weight"), parseInt(lv, 10)])
    else if (/^--text-.+-size$/.test(k)) other.textSize.push([k.replace(/^--text-|-size$/g, ""), round(lengthPx(lv))])
    else if (/^--text-.+-leading$/.test(k)) other.textLeading.push([k.replace(/^--text-|-leading$/g, ""), parseFloat(lv)])
    else if (/^--text-.+-weight$/.test(k)) other.textWeight.push([k.replace(/^--text-|-weight$/g, ""), parseInt(lv, 10)])
    else if (k.startsWith("--font-family-")) other.fontFamily.push([name(k, "font-family"), lv.split(",")[0].replace(/["']/g, "").trim()])
    else skipped.push(k)
  }
  return { colors, ...other, skipped }
}

const HEAD = "Generated by design-system/tools/export-platforms.mjs from a built Astryx theme. Do not edit; run `npm run theme:build && npm run tokens:export`."

export function buildPlatforms(light, dark, themeName) {
  const t = collect(light, dark)
  const idOf = (title, n) => (title === "Spacing" ? spaceId(n) : camel(n))
  for (const [title, list] of [["Colors", t.colors], ["Spacing", t.space], ["Radius", t.radius], ["Size", t.size], ["Duration", t.duration], ["FontSize", t.fontSize], ["FontFamily", t.fontFamily]]) unique(title, list.map(([n]) => idOf(title, n)))
  const json = JSON.stringify({ description: HEAD, theme: themeName, light, dark }, null, 2) + "\n"

  const swiftColor = ([r, g, b, a]) => `0x${hex2(r)}${hex2(g)}${hex2(b)}, ${(a / 255).toFixed(3)}`
  const swift = [
    `// ${HEAD}`,
    "import SwiftUI",
    "import UIKit",
    "",
    "public enum UIDTokens {",
    "    // Colours switch with the system appearance.",
    "    public enum Colors {",
    ...t.colors.map(([n, l, d]) => `        public static let ${camel(n)} = Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(hex: ${swiftColor(d)}) : UIColor(hex: ${swiftColor(l)}) })`),
    "    }",
    ...[["Spacing", t.space], ["Radius", t.radius], ["Size", t.size]].flatMap(([title, list]) => [`    public enum ${title} {`, ...list.map(([n, v]) => `        public static let ${idOf(title, n)}: CGFloat = ${v}`), "    }"]),
    "    public enum Duration {", ...t.duration.map(([n, v]) => `        public static let ${camel(n)}: Double = ${v}`), "    }",
    "    public enum FontSize {", ...t.fontSize.map(([n, v]) => `        public static let ${camel(n)}: CGFloat = ${v}`), "    }",
    "    public enum FontFamily {", ...t.fontFamily.map(([n, v]) => `        public static let ${camel(n)} = "${v}"`), "    }",
    "}",
    "",
    "extension UIColor {",
    "    convenience init(hex: UInt32, _ alpha: Double) {",
    "        self.init(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: alpha)",
    "    }",
    "}",
    "",
  ].join("\n")

  const kt = [
    `// ${HEAD}`,
    "package uid.tokens",
    "",
    "import androidx.compose.ui.graphics.Color",
    "import androidx.compose.ui.unit.dp",
    "import androidx.compose.ui.unit.sp",
    "",
    "object UIDLightColors {", ...t.colors.map(([n, l]) => `    val ${camel(n)} = Color(0x${argb(l)})`), "}",
    "",
    "object UIDDarkColors {", ...t.colors.map(([n, , d]) => `    val ${camel(n)} = Color(0x${argb(d)})`), "}",
    "",
    "object UIDTokens {",
    ...[["Spacing", t.space, "dp"], ["Radius", t.radius, "dp"], ["Size", t.size, "dp"], ["FontSize", t.fontSize, "sp"]].flatMap(([title, list, unit]) => [`    object ${title} {`, ...list.map(([n, v]) => `        val ${idOf(title, n)} = ${v}.${unit}`), "    }"]),
    "    object DurationMs {", ...t.duration.map(([n, v]) => `        const val ${camel(n)} = ${Math.round(v * 1000)}L`), "    }",
    "}",
    "",
  ].join("\n")

  const xml = (pick) => ['<?xml version="1.0" encoding="utf-8"?>', `<!-- ${HEAD} -->`, "<resources>", ...t.colors.map(([n, l, d]) => `    <color name="uid_${snake(n)}">#${argb(pick === "l" ? l : d)}</color>`), "</resources>", ""].join("\n")

  return {
    files: {
      "json/tokens.json": json,
      "ios/UIDTokens.swift": swift,
      "android/UIDTokens.kt": kt,
      "android/res/values/uid_colors.xml": xml("l"),
      "android/res/values-night/uid_colors.xml": xml("d"),
    },
    skipped: t.skipped,
    counts: { colors: t.colors.length, space: t.space.length, radius: t.radius.length, size: t.size.length, duration: t.duration.length, fontSize: t.fontSize.length },
  }
}

export async function loadBuilt(themeFile) {
  const mod = await import(pathToFileURL(themeFile).href)
  const theme = Object.values(mod).find((v) => v && typeof v === "object" && v.name && v.__built)
  if (!theme) throw new Error(`${themeFile} has no built theme export (run theme:build, not an unbuilt theme)`)
  return theme
}

export function fromTheme(theme) {
  return buildPlatforms(resolveThemeTokens(theme, { mode: "light" }), resolveThemeTokens(theme, { mode: "dark" }), theme.name)
}

// null when the default theme is not built yet; checkPlatforms then says so instead of passing silently
export const defaultBuilt = fs.existsSync(path.join(ROOT, DEFAULT_THEME)) ? await loadBuilt(path.join(ROOT, DEFAULT_THEME)) : null

// [{ rule, msg }] for ds:check: the files in dist/platforms must be what the built default theme produces
export function checkPlatforms(root = ROOT, out = path.join(root, "dist/platforms")) {
  if (!defaultBuilt) return [{ rule: "platforms-fresh", msg: `${DEFAULT_THEME} is not built: run npm run theme:build` }]
  const { files } = fromTheme(defaultBuilt)
  const stale = Object.entries(files).filter(([f, text]) => !fs.existsSync(path.join(out, f)) || fs.readFileSync(path.join(out, f), "utf8") !== text).map(([f]) => f)
  return stale.length ? [{ rule: "platforms-fresh", msg: `dist/platforms is stale (${stale.join(", ")}): run npm run tokens:export` }] : []
}

async function main(argv) {
  const opt = (n, d) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d)
  const themeFile = path.resolve(ROOT, opt("--theme", DEFAULT_THEME))
  const out = path.resolve(ROOT, opt("--out", "dist/platforms"))
  if (!fs.existsSync(themeFile)) {
    console.error(`built theme not found: ${themeFile}\nrun: npm run theme:build`)
    return 2
  }
  const { files, skipped, counts } = fromTheme(await loadBuilt(themeFile))
  if (argv.includes("--check")) {
    const stale = Object.entries(files).filter(([f, text]) => !fs.existsSync(path.join(out, f)) || fs.readFileSync(path.join(out, f), "utf8") !== text).map(([f]) => f)
    if (stale.length) {
      console.error(`FAIL [platforms-fresh] stale: ${stale.join(", ")} (run npm run tokens:export)`)
      return 1
    }
    console.log(`platforms OK: ${Object.keys(files).length} files match the theme`)
    return 0
  }
  for (const [f, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true })
    fs.writeFileSync(path.join(out, f), text)
  }
  console.log(`wrote ${Object.keys(files).length} files to ${path.relative(process.cwd(), out)}: ${JSON.stringify(counts)}; skipped ${skipped.length} web-only or unparsed tokens`)
  return 0
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) process.exit(await main(process.argv.slice(2)))
