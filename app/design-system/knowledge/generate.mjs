#!/usr/bin/env node
// A design brief for a product, filtered to UID's system (Astryx plus UID's theme). Reads the knowledge data and answers in UID's terms:
// which layout archetypes (and the Astryx template for each), which styles (only UID-compatible ones), which accent colour for the
// theme (the nearest Radix hue, with the contrast checked in both modes), which UID blocks apply, the UX rules, and the fixed
// choices to build with. It never invents a colour, a font or an icon set: those are fixed.
//
//   node knowledge/generate.mjs "<what the product is>" [--name "Acme"] [--json]
//
// The theme patch it prints is advice, never applied: a person (or the design agent, with the user's approval) sets `color.accent`
// in the product's defineTheme and runs `npm run theme:build`; Astryx then keeps generated text at 4.5:1 or more.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { search, load, bm25 } from "./search.mjs"
import { radix, solid, neutralOf } from "./radix.mjs"
import { toSrgb } from "./formulas.mjs"
import { parseCsv } from "./csv.mjs"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")

// Layout archetype -> the Astryx pieces and the template to start from (`npx astryx template <id>`).
export const ARCHETYPE = {
  "LYT-APP": { component: "AppShell + SideNav", template: "shell-side-nav" },
  "LYT-WEB": { component: "AppShell + TopNav", template: "shell-top-nav" },
  "LYT-MOBILE": { component: "AppShell (switches to MobileNav on small screens)", template: "shell-side-nav" },
  "LYT-SPLIT": { component: "Resizable list and detail panes in a Layout", template: "table-inbox" },
  "LYT-FLOW": { component: "Stepper in a Layout", template: "form-wizard" },
  "LYT-AUTH": { component: "Center + Card", template: "login-card" },
  "LYT-CANVAS": { component: "Layout with panels", template: "canvas-editor" },
}
const hexOf = (oklch) => "#" + toSrgb(oklch).map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase()

/** UID blocks by intent (the specs in components/): Astryx components are picked with `npx astryx component --list`. */
function componentsFor(query, n = 6) {
  const specs = fs.readdirSync(path.join(ROOT, "components")).filter((f) => f.endsWith(".md") && !/^(INDEX|_template)/.test(f)).map((f) => {
    const t = fs.readFileSync(path.join(ROOT, "components", f), "utf8")
    const get = (k) => (t.match(new RegExp(`^${k}: (.*)$`, "m")) ?? [])[1] ?? ""
    return { name: f.replace(".md", ""), use_for: get("use_for"), description: get("description"), category: get("category") }
  })
  const hits = bm25(specs, { name: 3, use_for: 3, description: 1 }, query).slice(0, n).map((h) => h.row)
  const add = (...names) => { for (const nm of names) if (!hits.some((h) => h.name === nm)) { const s = specs.find((x) => x.name === nm); if (s) hits.push(s) } }
  if (/chart|analytic|dashboard|report|metric|monitor|call|contact center|peak|traffic/i.test(query)) add("heatmap-grid")
  if (/otp|verification|mfa|two-factor|2fa|sign ?in|login|secure|bank|insurance/i.test(query)) add("otp-input")
  return hits
}

export function generate(query, { name, productType } = {}) {
  const candidates = productType ? load("product").filter((r) => r["Product Type"].toLowerCase() === productType.toLowerCase()).map((row) => ({ row })) : search("product", query, { n: 3 })
  const product = candidates[0]?.row
  if (!product) return { error: `no product type matches "${query}"; try a plainer description (for example "analytics dashboard", "online store", "meditation app")` }
  const pal = load("palette").find((p) => p["Product Type"] === product["Product Type"])
  const hue = product["Radix Hue"], neutral = product["Radix Neutral"]
  const light = solid(hue, "light"), dark = solid(hue, "dark")
  const accent = [hexOf(radix.radix[hue][String(light.step)].$value), hexOf(radix["radix-dark"][hue][String(dark.step)].$value)]
  // advice for the product's defineTheme: Astryx expands one accent seed (or a [light, dark] pair) into the whole palette
  const patch = { color: { accent, neutralStyle: ["mauve", "slate", "sage"].includes(neutralOf(hue)) ? "cool" : "neutral" } }
  const ids = new Set(product["Layout"].split(" "))
  if (/checkout|onboard|sign ?up|registration|booking|wizard/i.test(query)) ids.add("LYT-FLOW")
  if (/log ?in|sign ?in|password|auth/i.test(query)) ids.add("LYT-AUTH")
  const layouts = [...ids].map((id) => ({ id, ...ARCHETYPE[id] }))
  const styles = product["UID Styles"].split(" + ")
  const landing = product["Landing Page Pattern"] && !/^N\/A/i.test(product["Landing Page Pattern"]) ? search("landing", product["Landing Page Pattern"], { n: 1 })[0]?.row : undefined
  const ux = search("ux", query, { n: 6 }).map((h) => h.row)
  const high = load("ux").filter((r) => r["Severity"] === "High" && /accessib|forms|touch|interaction/i.test(r["Category"])).slice(0, 4)
  const charts = /dashboard|analytic|report|chart|metric|monitor|financ|trading/i.test(`${query} ${product["Product Type"]}`) ? search("chart", query, { n: 3 }).map((h) => h.row) : []
  const reasoning = search("reasoning", product["Product Type"], { n: 1 })[0]?.row
  return { name: name ?? product["Product Type"], query, otherMatches: candidates.slice(1).map((c) => c.row["Product Type"]), product, palette: pal, hue, neutral, light, dark, patch, layouts, styles, landing, ux: [...ux, ...high.filter((h) => !ux.includes(h))], charts, reasoning, components: componentsFor(`${query} ${product["Product Type"]} ${product["Key Considerations"]}`) }
}

export function toMarkdown(g) {
  if (g.error) return g.error
  const p = g.product
  const L = []
  L.push(`# Design brief: ${g.name}`, "", `Matched product type: **${p["Product Type"]}** (for "${g.query}"). Advice only: the rules in DESIGN.md win.${g.otherMatches.length ? ` Other close matches: ${g.otherMatches.join(", ")} (rerun with --product "<type>" to use one).` : ""}`, "")
  L.push("## Layout", ...g.layouts.map((l) => `- \`${l.id}\`: ${l.component}; start from \`npx astryx template ${l.template}\``), "", "Choose by the job: see composition/screen-layout.md. Destinations are data, shared by every archetype of the product.", "")
  L.push("## Style", `UID-compatible styles for this product: ${g.styles.map((s) => `**${s}**`).join(", ")}.`, `Key considerations: ${p["Key Considerations"]}`)
  if (g.landing) L.push(`Landing pattern: **${g.landing["Pattern Name"]}**, sections: ${g.landing["Section Order"]}.`)
  L.push("")
  L.push("## Colour", `${g.light.failing || g.dark.failing ? "**No step of this hue reaches 4.5:1 with a label colour in " + (g.light.failing ? "light" : "dark") + " mode: pick another hue.** " : ""}Nearest Radix hue for this product: **${g.hue}** (neutral family **${g.neutral}**; the base system uses \`gray\`).`, "",
    `- Light \`primary\`: ${g.hue}-${g.light.step} with ${g.light.fgRef.hue}-${g.light.fgRef.step} text, ${g.light.ratio.toFixed(2)}:1`,
    `- Dark \`primary\`: ${g.hue}-${g.dark.step} with ${g.dark.fgRef.hue}-${g.dark.fgRef.step} text, ${g.dark.ratio.toFixed(2)}:1`, "",
    "Theme patch (advice, not applied): set this in the product's `defineTheme`, then run `npm run theme:build`. Astryx expands the accent into the whole palette and keeps generated text at 4.5:1 or more; check any pair you write by hand. For a full palette run `npx astryx theme palette generate`.", "```json", JSON.stringify(g.patch, null, 2), "```", "")
  L.push("## Components (by intent)", "Pick Astryx components with `npx astryx component --list` and the look-alike groups in COMPONENT.md. UID blocks that fit this product:", ...(g.components.length ? g.components.map((c) => `- \`ui/${c.name}\`: ${c.use_for || c.description}`) : ["- none: Astryx covers it"]), "")
  L.push("## UX rules that apply", ...g.ux.map((r) => `- **${r["Issue"]}** (${r["Category"]}, ${r["Severity"]}): ${r["Do"]}${r["Don't"] ? ` Do not: ${r["Don't"]}` : ""}`), "")
  if (g.charts.length) L.push("## Charts", ...g.charts.map((c) => `- ${c["Data Type"]}: **${c["Best Chart Type"]}** (alternatives: ${c["Secondary Options"]}). Not when: ${c["When NOT to Use"]}. Fallback: ${c["A11y Fallback"]}`), "", "Colours are `chart-1` to `chart-5` only; never colour alone.", "")
  if (g.reasoning?.["Anti_Patterns"]) L.push("## Avoid", `- ${g.reasoning["Anti_Patterns"]}`, "")
  L.push("## Theme and tokens (fixed, do not change per product)",
    "- Components: `@astryxdesign/core`. Colour, spacing, radius, type and motion come from the theme's tokens (`npx astryx docs tokens`), never literals.",
    "- Fonts: Noto Sans Thai and Geist Mono. Spacing: Astryx spacing steps. Touch: 44px minimum targets on touch (check with the responsive-qa skill).",
    "- Icons: lucide-react only (or Astryx's semantic icon names); brand logos as images; never emoji.")
  return L.join("\n") + "\n"
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const nameAt = args.indexOf("--name"), prodAt = args.indexOf("--product")
  const query = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--name" && args[i - 1] !== "--product").join(" ")
  if (!query) { console.error('usage: node knowledge/generate.mjs "<what the product is>" [--name Acme] [--product "E-commerce"] [--json]'); process.exit(2) }
  const g = generate(query, { name: nameAt >= 0 ? args[nameAt + 1] : undefined, productType: prodAt >= 0 ? args[prodAt + 1] : undefined })
  if (args.includes("--json")) { const { tokens, ...rest } = g; console.log(JSON.stringify(rest, null, 2)) } else console.log(toMarkdown(g))
  process.exit(g.error ? 1 : 0)
}
