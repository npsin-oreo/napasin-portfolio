import test from "node:test"
import assert from "node:assert/strict"
import path from "node:path"
import os from "node:os"
import fs from "node:fs"
import { gate } from "../gate/gate.mjs"
import { serveDir, findChrome } from "../lib/storybook-run.mjs"

const fixtures = path.join(import.meta.dirname, "fixtures")
const PORT = 6131
const haveChrome = () => { try { return Boolean(findChrome()) || false } catch { return false } }

test("the gate fails a page full of slop and passes a clean one", { skip: !haveChrome() && "no Chrome found (set AUDIT_CHROME)" }, async () => {
  const server = serveDir(fixtures, PORT)
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "uid-gate-"))
  try {
    const { findings } = await gate({ urls: [`http://localhost:${PORT}/slop-page.html`], out, themes: ["light"], devices: ["desktop"] })
    const rules = new Set(findings.filter((f) => !f.info).map((f) => f.rule))
    for (const r of ["gradient-text", "eyebrow", "identical-card-grid", "side-stripe", "hard-shadow", "glow", "glass", "emoji-glyph", "placeholder-copy", "foreign-font", "reduced-motion"]) assert.ok(rules.has(r), `expected ${r}, got ${[...rules].join(", ")}`)
    const clean = await gate({ urls: [`http://localhost:${PORT}/clean-page.html`], out, themes: ["light", "dark"], devices: ["mobile", "desktop"] })
    assert.deepEqual(clean.findings.filter((f) => !f.info), [], "the clean page has no blocking finding")
    assert.ok(clean.pages.every((p) => fs.existsSync(p.screenshot)), "a screenshot per view")
  } finally {
    server.close()
    fs.rmSync(out, { recursive: true, force: true })
  }
})
