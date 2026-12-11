import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"
import { parseCsv, toCsv } from "../csv.mjs"
import { search, load, DOMAINS } from "../search.mjs"
import { generate, toMarkdown } from "../generate.mjs"
import { checkKnowledge } from "../check.mjs"
import { nearestHue, solid, hues } from "../radix.mjs"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..")

test("csv: quotes, doubled quotes, commas and newlines inside a field survive a round trip", () => {
  const rows = [{ a: 'say "hi"', b: "one, two", c: "line1\nline2" }, { a: "", b: "x", c: "" }]
  assert.deepEqual(parseCsv(toCsv(rows)), rows)
  assert.deepEqual(parseCsv("﻿a,b\r\n1,2\r\n"), [{ a: "1", b: "2" }])
})

test("every domain loads and the data passes the knowledge checks", () => {
  for (const d of Object.keys(DOMAINS)) assert.ok(load(d).length > 10, d)
  assert.deepEqual(checkKnowledge(), [])
})

test("search ranks by meaning: a form query finds form guidelines, a chart query finds the trend chart", () => {
  assert.match(search("ux", "form validation errors", { n: 1 })[0].row["Category"], /Forms/)
  assert.equal(search("chart", "bar line time series", { n: 1 })[0].row["Best Chart Type"], "Line Chart")
  assert.deepEqual(search("ux", "zzzzqqqq"), [])
  assert.throws(() => search("nope", "x"), /unknown domain/)
})

test("styles: only UID-compatible ones are in the data; decorative ones are not", () => {
  const names = load("style").map((r) => r["Style Category"])
  for (const bad of ["Glassmorphism", "Neumorphism", "Brutalism", "Cyberpunk UI", "Vaporwave", "Skeuomorphism"]) assert.ok(!names.includes(bad), bad)
  assert.ok(names.includes("Minimalism & Swiss Style"))
})

test("what is left out stays out: no hex palettes, font lists or Phosphor icons", () => {
  const files = fs.readdirSync(path.join(ROOT, "knowledge", "data"))
  for (const f of ["colors.csv", "typography.csv", "google-fonts.csv", "icons.csv"]) assert.ok(!files.includes(f), f)
  assert.ok(!JSON.stringify(load("motion")).includes("gsap."), "GSAP snippets are dropped")
})

test("radix helpers: the nearest hue of a blue is blue-ish, grey maps to gray, and a solid always carries a passing label", () => {
  assert.ok(["blue", "indigo", "sky", "iris"].includes(nearestHue("#2563EB")))
  assert.equal(nearestHue("#808080"), "gray")
  for (const h of hues) for (const mode of ["light", "dark"]) {
    const s = solid(h, mode)
    assert.ok(s.ratio >= 4.5 || s.failing, `${h} ${mode}`)
  }
})

test("the generator answers in UID's terms: Astryx templates, a theme accent patch, and nothing outside the style allow-list", () => {
  for (const q of ["sales analytics dashboard", "meditation app", "online store checkout", "design tool canvas editor"]) {
    const g = generate(q)
    assert.ok(!g.error, q)
    assert.ok(g.layouts.length >= 1 && g.layouts.every((l) => l.component && l.template), q)
    const md = toMarkdown(g)
    for (const must of ["## Layout", "## Colour", "## Components", "## UX rules", "## Theme and tokens", "lucide-react only", "npx astryx template"]) assert.ok(md.includes(must), `${q}: ${must}`)
    assert.ok(!/Glassmorphism|Neumorphism|Brutalism/.test(md), `${q}: a style outside the allow-list`)
    assert.ok(!/tokens\/semantic\.json|tokens:build/.test(md), `${q}: refers to the removed token pipeline`)
    const [light, dark] = g.patch.color.accent
    assert.match(light, /^#[0-9A-F]{6}$/, `${q}: light accent`)
    assert.match(dark, /^#[0-9A-F]{6}$/, `${q}: dark accent`)
  }
})

test("every layout archetype points at an Astryx template that exists", () => {
  const out = execFileSync([path.join(ROOT, "node_modules", ".bin", "astryx"), path.join(ROOT, "..", "node_modules", ".bin", "astryx")].find((p) => fs.existsSync(p)), ["template", "--list"], { encoding: "utf8", cwd: ROOT })
  const ids = new Set([...out.matchAll(/^id:\s+(\S+)/gm)].map((m) => m[1]))
  for (const q of ["sales analytics dashboard", "online store checkout", "login page", "design tool canvas editor"]) for (const l of generate(q).layouts) assert.ok(ids.has(l.template), `${l.id} -> ${l.template} is not an Astryx template`)
})

test("an unmatched description says so instead of guessing", () => {
  assert.match(generate("zzzzqqqq").error, /no product type matches/)
})
