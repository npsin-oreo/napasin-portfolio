// Playbook checks: each playbook has its sections, and every command and file it names exists, so a playbook cannot point at a tool
// that was renamed or removed.
import fs from "node:fs"
import path from "node:path"

export const PLAYBOOKS = ["critique", "audit", "polish", "harden", "adapt", "typeset", "layout", "animate", "clarify", "distill"]

export function checkPlaybooks(root) {
  const errs = []
  const err = (rule, msg) => errs.push({ rule, msg })
  const dir = path.join(root, "playbooks")
  // playbooks are run from the repository root, so its scripts are the ones that count (the design-system package is a workspace of it)
  const own = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"))
  const up = path.join(root, "..", "package.json")
  const parent = fs.existsSync(up) ? JSON.parse(fs.readFileSync(up, "utf8")) : null
  const pkg = parent?.workspaces?.some((w) => w === "design-system" || w === "./design-system") ? parent : own
  const index = fs.existsSync(path.join(dir, "README.md")) ? fs.readFileSync(path.join(dir, "README.md"), "utf8") : ""
  for (const name of PLAYBOOKS) {
    const file = path.join(dir, `${name}.md`)
    if (!fs.existsSync(file)) { err("playbook-missing", `playbooks/${name}.md is missing`); continue }
    const text = fs.readFileSync(file, "utf8")
    if (!text.startsWith(`# ${name[0].toUpperCase()}${name.slice(1)}`)) err("playbook-title", `playbooks/${name}.md must start with "# ${name[0].toUpperCase()}${name.slice(1)}"`)
    for (const must of ["**Use when:**", "**Read:**", "## Steps", "## Done when"]) if (!text.includes(must) && !(name === "critique" && must === "**Read:**" && false)) err("playbook-section", `playbooks/${name}.md has no "${must}"`)
    if (!index.includes(`\`${name}.md\``)) err("playbook-index", `playbooks/README.md does not list ${name}.md`)
  }
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter((x) => x.endsWith(".md")) : []) {
    const text = fs.readFileSync(path.join(dir, f), "utf8")
    for (const m of text.matchAll(/npm run ([\w:.-]+)/g)) if (!(m[1] in pkg.scripts)) err("playbook-command", `playbooks/${f}: \`npm run ${m[1]}\` is not a script in package.json`)
    for (const m of text.matchAll(/`((?:foundation|composition|components)\/[\w./*-]+\.md)`/g)) if (!m[1].includes("*") && !fs.existsSync(path.join(root, m[1]))) err("playbook-file", `playbooks/${f}: \`${m[1]}\` does not exist`)
    for (const m of text.matchAll(/`((?:DESIGN|NOTICE)\.md)`/g)) if (!fs.existsSync(path.join(root, m[1]))) err("playbook-file", `playbooks/${f}: \`${m[1]}\` does not exist`)
  }
  return errs
}
