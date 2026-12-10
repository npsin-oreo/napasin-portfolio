import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { buildAll, LOOKALIKES } from "../build-docs.mjs"
import { checkCode, checkDocs } from "../check.mjs"

const REAL = path.resolve(import.meta.dirname, "..", "..")

// A scratch copy of the parts the checks read, so a test can break something without touching the repo.
function scratch(fn) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "uid-docs-"))
  try {
    for (const d of ["components", "registry", "stories"]) fs.cpSync(path.join(REAL, d), path.join(tmp, d), { recursive: true })
    return fn(tmp)
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
}
const edit = (root, rel, f) => fs.writeFileSync(path.join(root, rel), f(fs.readFileSync(path.join(root, rel), "utf8")))

test("the shipped specs, code and stories agree", () => {
  assert.deepEqual(checkDocs(REAL), [])
})

test("a spec without a required section is caught", () => {
  scratch((t) => {
    edit(t, "components/otp-input.md", (s) => s.replace("## Accessibility", "## Notes"))
    assert.ok(checkDocs(t).some((e) => e.rule === "spec-section" && /Accessibility/.test(e.msg)))
  })
})

test("a source other than uid is rejected (the shadcn source is gone)", () => {
  scratch((t) => {
    edit(t, "components/otp-input.md", (s) => s.replace("source: uid", "source: shadcn"))
    assert.ok(checkDocs(t).some((e) => e.rule === "spec-frontmatter" && /source must be uid/.test(e.msg)))
  })
})

test("dependencies must match what the code imports", () => {
  scratch((t) => {
    edit(t, "components/heatmap-grid.md", (s) => s.replace("dependencies: [@astryxdesign/core]", "dependencies: []"))
    assert.ok(checkDocs(t).some((e) => e.rule === "spec-registry" && /heatmap-grid\.md: dependencies/.test(e.msg)))
  })
})

test("a component without a spec, and an implemented spec without a story, are caught", () => {
  scratch((t) => {
    fs.writeFileSync(path.join(t, "registry/ui/orphan.tsx"), "export const Orphan = () => null\n")
    assert.ok(checkDocs(t).some((e) => e.rule === "spec-missing" && /orphan/.test(e.msg)))
    fs.rmSync(path.join(t, "stories/otp-input.stories.tsx"))
    assert.ok(checkDocs(t).some((e) => e.rule === "spec-story" && /otp-input/.test(e.msg)))
  })
})

test("code rules: literal colours, the shadcn stack and icon libraries are caught; slop-ok lets a reviewed line through", () => {
  scratch((t) => {
    const f = path.join(t, "registry/ui/bad.tsx")
    const run = (src) => { fs.writeFileSync(f, src); return checkCode(t, [f]).map((e) => e.rule) }
    assert.deepEqual(run('export const a = { color: "#ff0000" }\n'), ["raw-colour"])
    assert.deepEqual(run('export const a = { color: "rgb(1, 2, 3)" }\n'), ["raw-colour"])
    assert.deepEqual(run('import { cva } from "class-variance-authority"\n'), ["no-shadcn-stack"])
    assert.deepEqual(run('import { Slot } from "radix-ui"\n'), ["no-shadcn-stack"])
    assert.deepEqual(run('import { Home } from "react-icons/fa"\n'), ["icons"])
    assert.deepEqual(run('export const a = { color: "var(--color-text-primary)" }\n'), [])
    assert.deepEqual(run('export const a = "#ff0000" // slop-ok: brand sample\n'), [])
    assert.deepEqual(run('// "#ff0000" in a comment is fine\nexport const a = 1\n'), [])
  })
})

test("the generated component map has the three sections the agents rely on", () => {
  const out = buildAll(REAL)
  const map = out["../.claude/skills/uid-design/COMPONENT.md"]
  for (const h of ["## How to pick", "## Look-alike groups", "## UID blocks"]) assert.ok(map.includes(h), h)
  assert.ok(map.includes("ui/otp-input") && map.includes("ui/heatmap-grid"))
  assert.ok(out["components/INDEX.md"].includes("ui/heatmap-grid"))
})

test("every component named in a look-alike group exists in the installed Astryx", () => {
  const bin = path.join(REAL, "node_modules", ".bin", "astryx")
  const bin2 = path.join(REAL, "..", "node_modules", ".bin", "astryx")
  const cli = fs.existsSync(bin) ? bin : bin2
  const list = execFileSync(cli, ["component", "--list"], { encoding: "utf8", cwd: REAL })
  const have = new Set([...list.matchAll(/^name:\s+(\S+)/gm)].map((m) => m[1]))
  const missing = LOOKALIKES.flatMap((g) => g.split("(")[0].split(",").map((x) => x.trim())).filter((n) => n && !have.has(n))
  assert.deepEqual(missing, [], `not in astryx component --list: ${missing.join(", ")}`)
})
