#!/usr/bin/env node
// Gives a cover its own copy of the kit. A HyperFrames project is standalone: it cannot read ../_kit.
// From inside a cover's folder:  node ../_kit/install.mjs
// - copies kit.css, kit.js and fonts/ beside index.html (run it again after the kit changes)
// - no index.html yet: copies template.html to index.html
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const kit = path.dirname(fileURLToPath(import.meta.url))
if (path.resolve(".") === kit) { console.error("run it from inside a cover's folder"); process.exit(2) }
for (const f of ["kit.css", "kit.js"]) fs.copyFileSync(path.join(kit, f), f)
fs.mkdirSync("fonts", { recursive: true })
for (const f of fs.readdirSync(path.join(kit, "fonts"))) fs.copyFileSync(path.join(kit, "fonts", f), path.join("fonts", f))
if (!fs.existsSync("index.html")) fs.copyFileSync(path.join(kit, "template.html"), "index.html")
console.log("kit copied into " + path.resolve("."))
