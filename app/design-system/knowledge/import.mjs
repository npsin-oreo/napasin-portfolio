#!/usr/bin/env node
// Builds knowledge/data/*.csv from the UI UX Pro Max data (MIT), filtered to UID: see knowledge/uid.json for what is kept and why.
//
//   node knowledge/import.mjs <path to ui-ux-pro-max/data>     (or set UUPM_DATA)
//
// The output is committed, so the import is only run to refresh the knowledge. Nothing here is a copy of upstream files:
// each CSV is a filtered, extended view (UID columns are added: UID styles, Radix hue, layout archetypes, duration token).
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseCsv, toCsv } from "./csv.mjs"
import { neutralOf, nearestHue, solid } from "./radix.mjs"

const HERE = path.dirname(fileURLToPath(import.meta.url))
const src = process.argv[2] ?? process.env.UUPM_DATA
if (!src || !fs.existsSync(src)) { console.error("usage: node knowledge/import.mjs <ui-ux-pro-max/data>"); process.exit(2) }
const uid = JSON.parse(fs.readFileSync(path.join(HERE, "uid.json"), "utf8"))
const read = (f) => parseCsv(fs.readFileSync(path.join(src, f), "utf8"))
const out = (f, rows, cols) => { fs.writeFileSync(path.join(HERE, "data", f), toCsv(rows, cols)); console.log(`${f}: ${rows.length} rows`) }
const pick = (r, cols) => Object.fromEntries(cols.map((c) => [c, r[c] ?? ""]))

// ---- Radix hue matching: knowledge/radix.mjs ----------------------------------------------------------------------------------
function solidLight(hue) { const r = solid(hue, "light"); return { step: r.step, foreground: r.fgRef.step === 12 ? "gray-12" : r.fgRef.step === 1 ? "white" : "white", ratio: r.ratio } }

// ---- guideline files: keep every row, flag code examples that need translating into UID's tokens ------------------------
const needsNote = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|emoji|phosphor|heroicons|font-size:\s*\d+px|\bgsap\b/i
const note = (r) => (needsNote.test(`${r["Code Example Good"] ?? ""} ${r["Do"] ?? ""}`) ? "The code is illustrative: in UID use semantic tokens (bg-primary), lucide-react icons and rem units." : "")
for (const [file, name] of [["ux-guidelines.csv", "ux.csv"], ["app-interface.csv", "app.csv"]]) {
  const rows = read(file).map((r) => ({ ...pick(r, ["No", "Category", "Issue", "Platform", "Description", "Do", "Don't", "Code Example Good", "Code Example Bad", "Severity"]), "UID Note": note(r) }))
  out(name, rows)
}

// ---- charts ---------------------------------------------------------------------------------------------------------------
out("charts.csv", read("charts.csv").map((r) => ({ ...pick(r, ["No", "Data Type", "Keywords", "Best Chart Type", "Secondary Options", "When to Use", "When NOT to Use", "Data Volume Threshold", "Accessibility Risk", "Accessibility Notes", "A11y Fallback", "Interactive Level"]), "UID Colour": "Use chart-1 to chart-5 (Radix blue, teal, violet, orange, red); each is 3:1 or more against the background in both modes. Do not use colour alone: add a legend, labels or shapes." })))

// ---- motion: GSAP dropped, durations mapped to our tokens ------------------------------------------------------------------
const tok = uid.motion.tokens
const durationToken = (d) => {
  const nums = (d.match(/\d+/g) ?? []).map(Number)
  if (!nums.length) return "none: tied to scroll or controlled by the user"
  const hi = Math.max(...nums)
  return hi <= tok.fast * 2 ? `--duration-base (${tok.base}ms)` : hi <= tok.slow ? `--duration-slow (${tok.slow}ms)` : `longer than --duration-slow (${tok.slow}ms): needs a reason, and a reduced-motion alternative`
}
out("motion.csv", read("motion.csv").map((r) => ({ ...pick(r, ["No", "Category", "Intensity Tier", "Keywords", "Trigger", "Duration", "Easing", "Do", "Don't", "Performance Notes"]), "UID Duration": durationToken(r["Duration"]), "UID Easing": "--ease-out for entering and hover, --ease-in-out for moving between states", "UID Note": "Motion stops with prefers-reduced-motion (the duration tokens become 0.01ms)." })))

// ---- styles: only the allow-list ------------------------------------------------------------------------------------------------
const allow = new Set(uid.styles.allow)
const styles = read("styles.csv").filter((r) => allow.has(r["Style Category"]))
const upstreamMode = (r, k) => r[Object.keys(r).find((c) => c.startsWith(k))] ?? ""
out("styles.csv", styles.map((r) => ({ ...pick(r, ["No", "Style Category", "Type", "Keywords", "Effects & Animation", "Best For", "Do Not Use For"]), "Light Mode": upstreamMode(r, "Light Mode"), "Dark Mode": upstreamMode(r, "Dark Mode"), ...pick(r, ["Performance", "Accessibility", "Mobile-Friendly", "Complexity"]), "UID Note": "Build it from the semantic tokens; the colours and effects named upstream are not used." })))

// ---- palettes: product type -> nearest Radix hue ---------------------------------------------------------------------------------
const palettes = read("colors.csv").map((r) => {
  const hue = nearestHue(r["Primary"]), accent = nearestHue(r["Accent"]), s = solidLight(hue)
  return { "Product Type": r["Product Type"], "Upstream Primary": r["Primary"], "Radix Hue": hue, "Radix Accent Hue": accent, "Radix Neutral": neutralOf(hue), "Primary Step": String(s.step), "Primary Foreground": s.foreground, "Contrast": s.ratio.toFixed(2), "Notes": r["Notes"] }
})
out("palettes.csv", palettes)
const hueOf = new Map(palettes.map((p) => [p["Product Type"], p]))

// ---- products: add UID styles, Radix hue and layout archetypes --------------------------------------------------------------------
const layouts = (p) => {
  const t = `${p["Product Type"]} ${p["Keywords"]}`.toLowerCase(), l = new Set()
  if (/dashboard|admin|saas|analytics|crm|erp|b2b|tool|platform|management|monitor|workspace|fintech|banking|trading|portal/.test(t)) l.add("LYT-APP")
  if (/landing|marketing|portfolio|blog|e-?commerce|shop|store|restaurant|agency|news|magazine|documentation|brochure|event|hotel|travel|real estate|publication/.test(t)) l.add("LYT-WEB")
  if (/mobile|\bios\b|android|habit|fitness|wellness|meditation|ride|delivery|dating/.test(t) || /\bapp\b/.test(p["Product Type"].toLowerCase())) l.add("LYT-MOBILE")
  if (/email|inbox|messag|chat|file manager|contacts|ticket|helpdesk|support/.test(t)) l.add("LYT-SPLIT")
  if (/checkout|onboarding|booking|wizard|application form|signup|registration/.test(t)) l.add("LYT-FLOW")
  if (/editor|design tool|whiteboard|diagram|canvas|video editing|drawing|\bide\b|page builder|app builder/.test(t)) l.add("LYT-CANVAS")
  if (!l.size) l.add("LYT-APP")
  return [...l].join(" ")
}
const uidStyles = (p) => {
  const text = `${p["Primary Style Recommendation"]} + ${p["Secondary Styles"]} + ${p["Dashboard Style (if applicable)"]}`
  const hit = uid.styles.allow.filter((a) => text.toLowerCase().includes(a.toLowerCase()))
  return (hit.length ? hit : [uid.styles.fallback]).join(" + ")
}
out("products.csv", read("products.csv").map((p) => {
  const pal = hueOf.get(p["Product Type"])
  return { ...pick(p, ["No", "Product Type", "Keywords", "Primary Style Recommendation", "Secondary Styles", "Landing Page Pattern", "Dashboard Style (if applicable)", "Key Considerations", "rtl_level"]), "UID Styles": uidStyles(p), "Radix Hue": pal?.["Radix Hue"] ?? "gray", "Radix Neutral": pal?.["Radix Neutral"] ?? "gray", "Layout": layouts(p) }
}))

// ---- landing patterns and reasoning (decision rules and anti-patterns per product category) ------------------------------------
out("landing.csv", read("landing.csv").map((r) => pick(r, ["No", "Pattern Name", "Keywords", "Section Order", "Primary CTA Placement", "Conversion Optimization", "Pattern ID", "Aliases"])))
out("reasoning.csv", read("ui-reasoning.csv").map((r) => pick(r, ["No", "UI_Category", "Recommended_Pattern", "Style_Priority", "Typography_Mood", "Key_Effects", "Decision_Rules", "Anti_Patterns", "Severity"])))
console.log("done: see knowledge/uid.json for what was left out")
