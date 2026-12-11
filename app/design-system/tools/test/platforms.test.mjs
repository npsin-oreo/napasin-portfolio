import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { resolveThemeTokens } from "@astryxdesign/core/theme/tokens"
import { buildPlatforms, checkPlatforms, defaultBuilt, fromTheme, parseColor } from "../export-platforms.mjs"

const ROOT = path.resolve(import.meta.dirname, "..", "..")
const built = { skip: !defaultBuilt && "run npm run theme:build first" }

test("parseColor reads every colour format the tokens use", () => {
  assert.deepEqual(parseColor("#006C69"), [0, 108, 105, 255])
  assert.deepEqual(parseColor("#131D1D66"), [19, 29, 29, 102])
  assert.deepEqual(parseColor("rgba(0, 108, 105, 0.2)"), [0, 108, 105, 51])
  assert.deepEqual(parseColor("black"), [0, 0, 0, 255])
  assert.deepEqual(parseColor("transparent"), [0, 0, 0, 0])
  assert.equal(parseColor("oklch(0 0 0 / 5%)"), null)
})

test("the dist/platforms files are exactly what the built theme produces", built, () => {
  assert.deepEqual(checkPlatforms(ROOT), [])
})

test("the exporter reads the BUILT theme: the accent is the expanded one, not the unbuilt default", built, () => {
  const l = resolveThemeTokens(defaultBuilt, { mode: "light" })
  const { files } = fromTheme(defaultBuilt)
  const accent = parseColor(l["--color-accent"])
  const hex = accent.slice(0, 3).map((n) => n.toString(16).padStart(2, "0").toUpperCase()).join("")
  assert.ok(files["android/res/values/uid_colors.xml"].includes(`name="uid_accent">#FF${hex}`))
  assert.notEqual(l["--color-accent"].toLowerCase(), "#1b1b1b")
})

test("every colour is in every output, light and dark", built, () => {
  const { files } = fromTheme(defaultBuilt)
  const l = resolveThemeTokens(defaultBuilt, { mode: "light" })
  const names = Object.keys(l).filter((k) => k.startsWith("--color-") && parseColor(l[k])).map((k) => k.replace(/^--color-/, ""))
  const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^(\d+)(.*)$/, "$2$1")
  for (const n of names) {
    assert.ok(files["ios/UIDTokens.swift"].includes(`static let ${camel(n)} =`), `swift ${n}`)
    assert.equal(files["android/UIDTokens.kt"].split(`val ${camel(n)} = Color(`).length, 3, `kotlin ${n} in light and dark`)
    for (const dir of ["values", "values-night"]) assert.ok(files[`android/res/${dir}/uid_colors.xml`].includes(`name="uid_${n.replace(/-/g, "_")}"`), `${dir} ${n}`)
  }
  const json = JSON.parse(files["json/tokens.json"])
  assert.equal(Object.keys(json.light).length, Object.keys(json.dark).length)
})

test("light and dark differ for the surface and the accent", built, () => {
  const { files } = fromTheme(defaultBuilt)
  const day = files["android/res/values/uid_colors.xml"], night = files["android/res/values-night/uid_colors.xml"]
  for (const n of ["uid_accent", "uid_background_surface", "uid_text_primary"]) {
    const get = (x) => x.match(new RegExp(`name="${n}">(#[0-9A-F]{8})`))[1]
    assert.notEqual(get(day), get(night), n)
  }
})

test("spacing follows the 1rem = 16 rule and every identifier is valid", built, () => {
  const { files } = fromTheme(defaultBuilt)
  assert.ok(files["android/UIDTokens.kt"].includes("val s4 = 16.dp"))
  assert.ok(files["ios/UIDTokens.swift"].includes("static let s4: CGFloat = 16"))
  for (const m of files["android/UIDTokens.kt"].matchAll(/\b(?:val|const val) (\w+)/g)) assert.ok(/^[A-Za-z_]/.test(m[1]), `kotlin ${m[1]}`)
  for (const m of files["ios/UIDTokens.swift"].matchAll(/static let (\w+)/g)) assert.ok(/^[A-Za-z_]/.test(m[1]), `swift ${m[1]}`)
})

test("duplicate or invalid identifiers fail the export instead of producing code that does not compile", () => {
  assert.throws(() => buildPlatforms({ "--color-a-b": "#000000", "--color-aB": "#000000" }, { "--color-a-b": "#000000", "--color-aB": "#000000" }, "t"), /duplicate identifier/)
})

test("the Swift file type-checks against the iOS SDK when Xcode is installed", { skip: !fs.existsSync("/usr/bin/xcrun") && "xcrun not available" }, () => {
  if (!defaultBuilt) return
  try { execFileSync("/usr/bin/xcrun", ["--sdk", "iphonesimulator", "swiftc", "-typecheck", "-target", "arm64-apple-ios17.0-simulator", path.join(ROOT, "dist/platforms/ios/UIDTokens.swift")], { stdio: "pipe" }) } catch (e) { assert.fail(String(e.stderr).slice(0, 600)) }
})
