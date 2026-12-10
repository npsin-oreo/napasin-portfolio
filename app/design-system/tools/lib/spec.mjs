// Component specs: components/<name>.md. Frontmatter is a flat `key: value` list (arrays as [a, b]); a trailing
// `# comment` after the value is ignored. The spec is the source of truth for registry/registry.json and components/INDEX.md.
import fs from "node:fs"
import path from "node:path"

export const CATEGORIES = ["actions", "forms", "surfaces", "overlays", "navigation", "data", "feedback", "ai", "brand", "layouts"]
export const SOURCES = ["uid"]
export const STATUSES = ["spec", "implemented"]
export const FIELDS = ["name", "title", "source", "status", "category", "description", "use_for", "not_for", "files", "dependencies", "registryDependencies", "exports", "row"]
export const SECTIONS = ["Purpose", "Anatomy", "Variants and props", "States", "Interaction", "Tokens", "Accessibility", "Composition", "Do and don't"]

function value(raw) {
  const v = raw.replace(/\s+#\s.*$/, "").trim()
  if (v.startsWith("[")) return v.slice(1, -1).split(",").map((x) => x.trim()).filter(Boolean)
  if (v === "true") return true
  if (v === "false") return false
  return v
}

export function parseSpec(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) return { fm: null, body: text, sections: {} }
  const fm = {}
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/)
    if (kv) fm[kv[1]] = value(kv[2])
  }
  const sections = {}
  let cur = null
  for (const line of m[2].split("\n")) {
    const h = line.match(/^##\s+(.+?)\s*$/)
    if (h) { cur = h[1]; sections[cur] = []; continue }
    if (cur) sections[cur].push(line)
  }
  for (const k of Object.keys(sections)) sections[k] = sections[k].join("\n").trim()
  return { fm, body: m[2], sections }
}

export function loadSpecs(dir) {
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && f !== "INDEX.md")
    .sort()
    .map((f) => ({ file: path.join(dir, f), basename: f.slice(0, -3), ...parseSpec(fs.readFileSync(path.join(dir, f), "utf8")) }))
}
