// One command for the whole design system. Run with `npm run ds:check`. Fails (exit 1) with one line per problem.
//   docs:      every component spec is complete, matches its code, and has a story
//   code:      registry/ and stories/ use Astryx tokens only: no literal colours, no Radix, Tailwind, cva or clsx, no icon libraries but lucide
//   knowledge: the design knowledge base and the playbooks are consistent
//   platforms: dist/platforms is what the built theme produces
//   generated: registry/registry.json and components/INDEX.md are up to date
import { checkKnowledge } from "../knowledge/check.mjs"
import { detect } from "./slop/detect.mjs"
import { checkPlaybooks } from "./lib/playbooks.mjs"
import { checkPlatforms } from "./export-platforms.mjs"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { buildAll as buildDocs } from "./build-docs.mjs"
import { CATEGORIES, FIELDS, SECTIONS, SOURCES, STATUSES, loadSpecs } from "./lib/spec.mjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2705}\u{274C}]/u

const walk = (dir, exts, skip = ["node_modules", ".storybook-static", ".audit"]) => {
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.includes(e.name)) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(p, exts, skip))
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p)
  }
  return out
}

export function checkDocs(root) {
  const errs = []
  const err = (rule, msg) => errs.push({ rule, msg })
  const specs = loadSpecs(path.join(root, "components"))
  const known = new Set(specs.map((s) => s.basename))
  for (const s of specs) {
    const tag = `components/${s.basename}.md`
    if (!s.fm) { err("spec-frontmatter", `${tag}: no frontmatter`); continue }
    for (const f of FIELDS) if (!(f in s.fm)) err("spec-frontmatter", `${tag}: missing \`${f}\``)
    if (s.fm.name !== s.basename) err("spec-frontmatter", `${tag}: name \`${s.fm.name}\` must equal the file name`)
    if (!SOURCES.includes(s.fm.source)) err("spec-frontmatter", `${tag}: source must be ${SOURCES.join(" | ")}`)
    if (!STATUSES.includes(s.fm.status)) err("spec-frontmatter", `${tag}: status must be ${STATUSES.join(" | ")}`)
    if (!CATEGORIES.includes(s.fm.category)) err("spec-frontmatter", `${tag}: category must be one of ${CATEGORIES.join(", ")}`)
    for (const f of ["files", "dependencies", "registryDependencies", "exports"]) if (f in s.fm && !Array.isArray(s.fm[f])) err("spec-frontmatter", `${tag}: \`${f}\` must be a [list]`)
    if (typeof s.fm.row !== "boolean") err("spec-frontmatter", `${tag}: row must be true or false`)
    for (const f of ["description", "use_for", "not_for"]) if (!s.fm[f]) err("spec-frontmatter", `${tag}: \`${f}\` is empty`)
    for (const sec of SECTIONS) if (!s.sections[sec]) err("spec-section", `${tag}: missing or empty section \`## ${sec}\``)
    for (const d of s.fm.registryDependencies ?? []) if (!known.has(d)) err("spec-registry", `${tag}: registryDependency \`${d}\` is not a registry item`)
    if (s.fm.status === "implemented") {
      if (!s.fm.files?.length) err("spec-code", `${tag}: implemented but no files`)
      for (const f of s.fm.files ?? []) if (!fs.existsSync(path.join(root, f))) err("spec-code", `${tag}: ${f} does not exist`)
      if (!fs.existsSync(path.join(root, "stories", `${s.basename}.stories.tsx`))) err("spec-story", `${tag}: implemented but stories/${s.basename}.stories.tsx is missing`)
      for (const f of s.fm.files ?? []) {
        const p = path.join(root, f)
        if (!fs.existsSync(p) || !f.startsWith("registry/ui/")) continue
        const code = fs.readFileSync(p, "utf8")
        const exported = new Set([...(code.match(/export \{([^}]*)\}/g) ?? []).flatMap((b) => b.replace(/export \{|\}/g, "").split(",").map((x) => x.trim().replace(/^type\s+/, "")).filter(Boolean))])
        for (const e of s.fm.exports) if (!exported.has(e)) err("spec-code", `${tag}: exports \`${e}\` but ${f} does not export it`)
        for (const e of exported) if (!s.fm.exports.includes(e)) err("spec-code", `${tag}: ${f} exports \`${e}\` which the spec does not list`)
        const pkgs = new Set(), reg = new Set()
        for (const m of code.matchAll(/^\s*import\s[\s\S]*?\sfrom\s+["']([^"']+)["']/gm)) {
          const mod = m[1]
          if (mod.startsWith("@/components/ui/")) reg.add(mod.split("/").pop())
          else if (!mod.startsWith(".") && !mod.startsWith("@/") && mod !== "react") pkgs.add(mod.startsWith("@") ? mod.split("/").slice(0, 2).join("/") : mod.split("/")[0])
        }
        if ([...pkgs].sort().join() !== [...(s.fm.dependencies ?? [])].sort().join()) err("spec-registry", `${tag}: dependencies should be [${[...pkgs].sort().join(", ")}] (what ${f} imports), found [${(s.fm.dependencies ?? []).join(", ")}]`)
        if ([...reg].sort().join() !== [...(s.fm.registryDependencies ?? [])].sort().join()) err("spec-registry", `${tag}: registryDependencies should be [${[...reg].sort().join(", ")}], found [${(s.fm.registryDependencies ?? []).join(", ")}]`)
      }
    }
  }
  const specNames = new Set(specs.map((s) => s.basename))
  for (const f of walk(path.join(root, "registry", "ui"), [".tsx"])) {
    const n = path.basename(f, ".tsx")
    if (!specNames.has(n)) err("spec-missing", `registry/ui/${n}.tsx has no components/${n}.md`)
  }
  return errs
}

// Code rules for registry/ and stories/. Colour comes from Astryx tokens (var(--color-...)) or the theme, never a literal; the shadcn stack
// (Radix, Tailwind, cva, clsx) stays out; icons come from lucide-react or Astryx's own icon names.
const RAW_COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\(/
const BANNED_STACK = /from\s+["'](?:radix-ui|@radix-ui\/[^"']+|class-variance-authority|clsx|tailwind-merge|tailwindcss|@shadcn\/[^"']+)["']/
const ICON_BANNED = /from\s+["'](?:react-icons[^"']*|@heroicons\/[^"']+|@phosphor-icons\/[^"']+|@tabler\/[^"']+|iconify[^"']*|@fortawesome\/[^"']+|@mui\/icons-material[^"']*|feather-icons[^"']*)["']/
export function checkCode(root, files) {
  const errs = []
  for (const f of files) {
    const rel = path.relative(root, f)
    fs.readFileSync(f, "utf8").split("\n").forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, "")
      const at = (rule, msg) => errs.push({ rule, msg: `${rel}:${i + 1}: ${msg}` })
      if (/slop-ok:/.test(line)) return
      if (RAW_COLOUR.test(code)) at("raw-colour", "colour comes from Astryx tokens (var(--color-...)), never a literal")
      if (BANNED_STACK.test(code)) at("no-shadcn-stack", "the shadcn stack (Radix, Tailwind, cva, clsx) is gone; compose Astryx components")
      if (ICON_BANNED.test(code)) at("icons", "icons come from lucide-react or Astryx's icon names")
    })
  }
  return errs
}

export function runAll(root = ROOT) {
  const errs = []
  errs.push(...checkDocs(root))
  if (fs.existsSync(path.join(root, "knowledge", "uid.json"))) errs.push(...checkKnowledge(path.join(root, "knowledge")))
  errs.push(...checkCode(root, [...walk(path.join(root, "registry"), [".ts", ".tsx"]), ...walk(path.join(root, "stories"), [".tsx"])]))
  for (const f of walk(root, [".md", ".mjs", ".json", ".css", ".ts", ".tsx", ".html"])) {
    fs.readFileSync(f, "utf8").split("\n").forEach((line, i) => { if (EMOJI.test(line)) errs.push({ rule: "emoji", msg: `${path.relative(root, f)}:${i + 1}: emoji is not allowed anywhere` }) })
  }
  for (const f of detect([path.join(root, "registry"), path.join(root, "stories")])) errs.push({ rule: `slop:${f.rule}`, msg: `${path.relative(root, f.file)}:${f.line} \`${f.token}\`: ${f.why} Fix: ${f.fix}.` })
  if (fs.existsSync(path.join(root, "playbooks"))) errs.push(...checkPlaybooks(root))
  errs.push(...checkPlatforms(root))
  const gen = buildDocs(root)
  for (const [rel, text] of Object.entries(gen)) {
    const p = path.join(root, rel)
    if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== text) errs.push({ rule: "generated-fresh", msg: `${rel} is stale: run npm run ds:build` })
  }
  return errs
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const errs = runAll()
  for (const e of errs) console.error(`FAIL [${e.rule}] ${e.msg}`)
  console.log(errs.length ? `design system FAILED: ${errs.length} problem(s)` : "design system OK")
  process.exit(errs.length ? 1 : 0)
}
