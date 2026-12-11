#!/usr/bin/env node
// Searches the UID design knowledge (knowledge/data/*.csv): BM25 ranking over the fields of each domain.
//
//   node knowledge/search.mjs "<query>" --domain <domain> [-n 5] [--json]
//   node knowledge/search.mjs --domains          list the domains
//
// Domains: ux, app, chart, motion, style, palette, product, landing, reasoning. Pick by intent: "form validation" in ux,
// "dashboard" in product. Results are advice; the rules in DESIGN.md win over any row.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseCsv } from "./csv.mjs"

const DATA = path.join(path.dirname(fileURLToPath(import.meta.url)), "data")

// fields: searched, with a weight (keyword-like columns count more); show: printed.
export const DOMAINS = {
  ux: { file: "ux.csv", title: "UX guidelines", fields: { Category: 2, Issue: 3, Description: 1, Do: 1, "Don't": 1 }, show: ["Category", "Issue", "Platform", "Severity", "Description", "Do", "Don't", "UID Note"] },
  app: { file: "app.csv", title: "App interface guidelines", fields: { Category: 2, Issue: 3, Description: 1, Do: 1, "Don't": 1 }, show: ["Category", "Issue", "Platform", "Severity", "Description", "Do", "Don't", "UID Note"] },
  chart: { file: "charts.csv", title: "Chart types", fields: { "Data Type": 3, Keywords: 3, "Best Chart Type": 2, "When to Use": 1 }, show: ["Data Type", "Best Chart Type", "Secondary Options", "When to Use", "When NOT to Use", "Accessibility Risk", "A11y Fallback", "UID Colour"] },
  motion: { file: "motion.csv", title: "Motion", fields: { Category: 3, Keywords: 3, Trigger: 1, Do: 1 }, show: ["Category", "Intensity Tier", "Trigger", "Duration", "UID Duration", "UID Easing", "Do", "Don't", "UID Note"] },
  style: { file: "styles.csv", title: "UI styles (UID-compatible only)", fields: { "Style Category": 3, Keywords: 3, "Best For": 2, Type: 1 }, show: ["Style Category", "Type", "Best For", "Do Not Use For", "Effects & Animation", "Accessibility", "Complexity", "UID Note"] },
  palette: { file: "palettes.csv", title: "Radix hue per product type", fields: { "Product Type": 4, Notes: 1, "Radix Hue": 2 }, show: ["Product Type", "Radix Hue", "Radix Accent Hue", "Radix Neutral", "Primary Step", "Primary Foreground", "Contrast", "Notes"] },
  product: { file: "products.csv", title: "Product types", fields: { "Product Type": 4, Keywords: 3, "Key Considerations": 1, "UID Styles": 1 }, show: ["Product Type", "UID Styles", "Landing Page Pattern", "Dashboard Style (if applicable)", "Radix Hue", "Radix Neutral", "Layout", "Key Considerations"] },
  landing: { file: "landing.csv", title: "Landing page patterns", fields: { "Pattern Name": 3, Keywords: 3, Aliases: 2, "Section Order": 1 }, show: ["Pattern Name", "Section Order", "Primary CTA Placement", "Conversion Optimization"] },
  reasoning: { file: "reasoning.csv", title: "Decision rules by category", fields: { UI_Category: 4, Recommended_Pattern: 2, Style_Priority: 1, Anti_Patterns: 1 }, show: ["UI_Category", "Recommended_Pattern", "Style_Priority", "Key_Effects", "Anti_Patterns", "Severity"] },
}

const STOP = new Set(["a", "an", "the", "and", "or", "for", "of", "to", "in", "on", "with", "that", "is", "are", "my", "our", "your", "app", "site"].filter((w) => w !== "app"))
const tokenize = (s) => (String(s).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []).filter((t) => !STOP.has(t)).map((t) => (t.length > 3 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t))
const cache = new Map()
export function load(domain) {
  if (!cache.has(domain)) cache.set(domain, parseCsv(fs.readFileSync(path.join(DATA, DOMAINS[domain].file), "utf8")))
  return cache.get(domain)
}

/** BM25 (k1 1.5, b 0.75) with field weights: a term in a weighted field counts that many times. Returns { row, score } sorted. */
export function bm25(rows, fields, query) {
  const docs = rows.map((r) => {
    const tf = new Map(); let len = 0
    for (const [f, w] of Object.entries(fields)) for (const t of tokenize(r[f])) { tf.set(t, (tf.get(t) ?? 0) + w); len += w }
    return { tf, len }
  })
  const avg = docs.reduce((a, d) => a + d.len, 0) / Math.max(1, docs.length)
  const df = new Map()
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  const q = [...new Set(tokenize(query))]
  const scored = rows.map((row, i) => {
    let score = 0
    for (const t of q) {
      const f = docs[i].tf.get(t) ?? 0
      if (!f) continue
      const idf = Math.log(1 + (rows.length - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5))
      score += idf * ((f * 2.5) / (f + 1.5 * (0.25 + 0.75 * (docs[i].len / avg))))
    }
    return { row, score }
  })
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score)
}

export function search(domain, query, { n = 5 } = {}) {
  if (!DOMAINS[domain]) throw new Error(`unknown domain "${domain}" (${Object.keys(DOMAINS).join(", ")})`)
  return bm25(load(domain), DOMAINS[domain].fields, query).slice(0, n)
}

const render = (domain, hits) =>
  hits.map((h, i) => `### ${i + 1}. ${h.row[DOMAINS[domain].show[0]]}  (score ${h.score.toFixed(2)})\n` + DOMAINS[domain].show.slice(1).filter((c) => h.row[c]).map((c) => `- **${c}:** ${h.row[c]}`).join("\n")).join("\n\n")

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  if (args.includes("--domains")) { for (const [k, v] of Object.entries(DOMAINS)) console.log(`${k.padEnd(10)} ${v.title}`); process.exit(0) }
  const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined }
  const domain = flag("--domain"), n = Number(flag("-n") ?? 5)
  const query = args.filter((a, i) => !a.startsWith("-") && !["--domain", "-n"].includes(args[i - 1])).join(" ")
  if (!query || !domain) { console.error('usage: node knowledge/search.mjs "<query>" --domain <' + Object.keys(DOMAINS).join("|") + "> [-n 5] [--json]"); process.exit(2) }
  const hits = search(domain, query, { n })
  if (args.includes("--json")) console.log(JSON.stringify(hits.map((h) => ({ score: Number(h.score.toFixed(3)), ...Object.fromEntries(DOMAINS[domain].show.map((c) => [c, h.row[c]])) })), null, 2))
  else console.log(hits.length ? `## ${DOMAINS[domain].title}: "${query}"\n\n${render(domain, hits)}` : `No results for "${query}" in ${domain}.`)
}
