import test from "node:test"
import assert from "node:assert/strict"
import { scanSource, RULES } from "../slop/rules.mjs"

const ids = (text, file = "registry/ui/x.tsx") => scanSource(text, file).map((f) => f.rule)
const cls = (c) => `<div className="${c}" />\n`

test("every rule has an id, a reason and a fix, and ids are unique", () => {
  assert.equal(new Set(RULES.map((r) => r.id)).size, RULES.length)
  for (const r of RULES) assert.ok(r.id && r.why.length > 20 && r.fix.length > 5, r.id)
})

test("gradient text and gradient backgrounds", () => {
  assert.ok(ids(cls("bg-gradient-to-r from-pink-500 bg-clip-text text-transparent")).includes("gradient-text"))
  assert.ok(ids(cls("bg-linear-to-r from-primary")).includes("gradient-background"))
  assert.ok(ids("background: linear-gradient(90deg, red, blue);\n").includes("gradient-background"))
  assert.deepEqual(ids(cls("bg-muted text-foreground")), [])
})

test("glass is rejected except in the overlay components that own the scrim", () => {
  assert.ok(ids(cls("backdrop-blur-md bg-white/30")).includes("glass"))
  assert.ok(!ids(cls("backdrop-blur-xs"), "registry/ui/dialog.tsx").includes("glass"))
})

test("side stripes, hard shadows and glows", () => {
  assert.ok(ids(cls("border-l-4 border-primary")).includes("side-stripe"))
  assert.deepEqual(ids(cls("border-l")), [], "a 1px divider is fine")
  assert.ok(ids(cls("shadow-[4px_4px_0_0_black]")).includes("hard-shadow"))
  assert.ok(ids(cls("shadow-[0_0_20px_oklch(0.6_0.2_250)]")).includes("glow"))
  assert.deepEqual(ids(cls("shadow-[0_0_0_1px_var(--border)]")), [], "a 1px ring drawn as a shadow is a border")
})

test("hover lift, bounce, oversized radius", () => {
  assert.ok(ids(cls("hover:scale-105")).includes("hover-lift"))
  assert.ok(ids(cls("animate-bounce")).includes("hover-lift"))
  assert.ok(ids(cls("rounded-3xl")).includes("oversized-radius"))
  assert.deepEqual(ids(cls("rounded-lg hover:bg-accent")), [])
})

test("copy: placeholder text and generic labels", () => {
  assert.ok(ids("<p>Lorem ipsum dolor sit amet</p>\n").includes("placeholder-copy"))
  assert.ok(ids("<Button>Click here</Button>\n").includes("generic-cta"))
  assert.deepEqual(ids("<Button>Create project</Button>\n"), [])
})

test("the default purple, comments and reviewed exceptions", () => {
  assert.ok(ids(cls("bg-violet-600 text-white")).includes("default-purple"))
  assert.deepEqual(ids("// bg-gradient-to-r bg-clip-text text-transparent\n"), [])
  assert.deepEqual(ids(cls("rounded-3xl") .replace("\n", " // slop-ok: a one-off illustration frame\n")), [])
})

test("playbooks: all ten exist with their sections, and every command and file they name is real", async () => {
  const { checkPlaybooks, PLAYBOOKS } = await import("../lib/playbooks.mjs")
  const root = new URL("../..", import.meta.url).pathname.replace(/%20/g, " ")
  assert.equal(PLAYBOOKS.length, 10)
  assert.deepEqual(checkPlaybooks(root), [])
  // a playbook that names a script that does not exist is caught
  const fs = await import("node:fs"), os = await import("node:os"), path = await import("node:path")
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "uid-pb-"))
  try {
    fs.cpSync(path.join(root, "playbooks"), path.join(tmp, "playbooks"), { recursive: true })
    fs.copyFileSync(path.join(root, "package.json"), path.join(tmp, "package.json"))
    fs.appendFileSync(path.join(tmp, "playbooks", "audit.md"), "\nRun `npm run ds:nothing`.\n")
    assert.ok(checkPlaybooks(tmp).some((e) => e.rule === "playbook-command"))
  } finally { fs.rmSync(tmp, { recursive: true, force: true }) }
})
