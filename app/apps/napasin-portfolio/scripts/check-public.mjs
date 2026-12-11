#!/usr/bin/env node
// R4 of C-06: the owner view is left out of the public build. Builds the public site (vite mode "public", into dist-public/) and
// the prototype (dist/), then looks for the owner view's route, code and copy in every file of each. Passes when the public build
// holds none of them and the prototype holds all (so the check is known to see them). Usage, from the app: npm run check:public
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const markers = [
  "#/owner",                                  // the route the owner opens
  "/owner/preview/",                          // Preview's route
  "C06.",                                     // any key of the owner view's copy
  "What each case study still needs",         // C06.list.title
  "Only you see this page",                   // C06.list.intro
  "Preview. This is not public.",             // C06.preview.bar
  "noindex, nofollow",                        // C06.page.robots
  "Waiting on the Figma plan",                // C06.come.state.blocked
  "np-owner-",                                // the owner view's own CSS
]
const run = (script) => execFileSync("npm", ["run", script], { cwd: app, stdio: ["ignore", "ignore", "inherit"] })
const files = (dir) => fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, String(f))).filter((f) => /\.(js|css|html|json|txt|xml|map)$/.test(f) && fs.statSync(f).isFile())
const scan = (dir) => {
  const text = files(dir).map((f) => fs.readFileSync(f, "utf8")).join("\n")
  return markers.filter((m) => text.includes(m))
}

run("build:public")
run("build")
const pub = scan(path.join(app, "dist-public"))
const proto = scan(path.join(app, "dist"))
const pubFiles = files(path.join(app, "dist-public")).filter((f) => /\.(js|css)$/.test(f)).length
console.log(`public build (dist-public, ${pubFiles} js/css files): ${pub.length ? `FOUND ${pub.join(" | ")}` : `none of ${markers.length} owner markers`}`)
console.log(`prototype build (dist): ${proto.length} of ${markers.length} owner markers found${proto.length < markers.length ? ` (missing: ${markers.filter((m) => !proto.includes(m)).join(" | ")})` : ""}`)
if (pub.length || proto.length < markers.length) process.exit(1)
console.log("ok: the owner view is in the prototype and not in the public build")
