#!/usr/bin/env node
// Scans files or folders for anti-slop patterns (tools/slop/rules.mjs). Exit 1 if there are findings.
//
//   node tools/slop/detect.mjs <path...> [--json]      (npm run ds:slop -- <path>)
//
// A line may carry `slop-ok: <reason>` for a reviewed exception. Rendered pages are checked by tools/gate/gate.mjs.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { scanSource } from "./rules.mjs"

const EXT = new Set([".tsx", ".ts", ".jsx", ".js", ".css", ".html", ".vue", ".svelte", ".astro", ".mdx"])
function* walk(p) {
  const st = fs.statSync(p)
  if (st.isFile()) { if (EXT.has(path.extname(p))) yield p; return }
  for (const e of fs.readdirSync(p, { withFileTypes: true })) {
    if (/^(node_modules|dist|generated|\.[^/]+|build|coverage)$/.test(e.name)) continue
    yield* walk(path.join(p, e.name))
  }
}

export function detect(paths) {
  const out = []
  for (const p of paths.filter((x) => fs.existsSync(x))) for (const f of walk(p)) for (const hit of scanSource(fs.readFileSync(f, "utf8"), f)) out.push({ file: f, ...hit })
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const paths = args.filter((a) => !a.startsWith("--"))
  if (!paths.length) { console.error("usage: node tools/slop/detect.mjs <path...> [--json]"); process.exit(2) }
  const findings = detect(paths)
  if (args.includes("--json")) console.log(JSON.stringify(findings, null, 2))
  else {
    for (const f of findings) console.log(`${f.file}:${f.line} [${f.rule}] \`${f.token}\`\n    ${f.why}\n    fix: ${f.fix}`)
    console.log(findings.length ? `\n${findings.length} slop finding(s).` : "No slop patterns found.")
  }
  process.exit(findings.length ? 1 : 0)
}
