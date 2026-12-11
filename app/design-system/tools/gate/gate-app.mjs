#!/usr/bin/env node
// Builds a Vite app from the repo (default apps/prototype) and runs the browser gate on its hash routes.
//
//   node tools/gate/gate-app.mjs [--app apps/prototype] [--routes /,/login,/dashboard,/landing] [--no-build] [--themes ..] [--devices ..]
// From the repository root: npm run ds:gate:app
import { execFileSync } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { serveDir } from "../lib/storybook-run.mjs"
import { gate } from "./gate.mjs"

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..")
const args = process.argv.slice(2)
const one = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d }
const app = path.resolve(repo, one("--app", "apps/prototype"))
if (!args.includes("--no-build")) execFileSync("npm", ["run", "build"], { cwd: app, stdio: "inherit" })
const PORT = Number(process.env.UID_GATE_PORT ?? 6151) // parallel batch copies set their own port (scripts/batch-parallel.mjs)
const server = serveDir(path.join(app, "dist"), PORT)
const routes = one("--routes", "/,/login,/dashboard,/landing").split(",")
const urls = routes.map((r) => `http://localhost:${PORT}/index.html${r === "/" ? "" : "#" + r}`)
// The 44px touch-target check runs only for a touch product: the brief's line "Touch: yes" (products/<slug>/design/brief.md beside app/), or --touch.
// Without a brief the check stays on, as before.
import fs from "node:fs"
const briefFile = path.resolve(repo, "..", "design", "brief.md")
const brief = fs.existsSync(briefFile) ? fs.readFileSync(briefFile, "utf8") : null
const touch = args.includes("--touch") || (brief ? /^Touch:\s*yes/im.test(brief) : true)
console.log(`touch targets (44px): ${touch ? "checked" : "not checked (brief: Touch is not yes)"}`)
const { findings, pages } = await gate({ touch, urls, out: path.join(repo, "design-system", ".gate"), themes: one("--themes", "light,dark").split(","), devices: one("--devices", "mobile,tablet,desktop").split(","), allow: one("--allow", "").split(",").filter(Boolean) })
server.close()
const blocking = findings.filter((f) => !f.info)
for (const [rule, list] of Object.entries(Object.groupBy(blocking, (f) => f.rule))) {
  console.log(`\n${rule} x${list.length}`)
  const seen = new Set()
  for (const f of list) { const k = `${f.url}|${f.target}`; if (seen.has(k)) continue; seen.add(k); console.log(`  ${new URL(f.url).hash || "/"} (${f.theme}, ${f.device}) ${f.target} ${f.why ?? ""}`.slice(0, 220)) }
}
for (const f of findings.filter((x) => x.info && x.theme === "light" && x.device === "desktop")) console.log(`info ${new URL(f.url).hash || "/"}: ${f.why}`)
console.log(`\n${urls.length} routes, ${pages.length} views checked, ${blocking.length} blocking finding(s).`)
process.exit(blocking.length ? 1 : 0)
