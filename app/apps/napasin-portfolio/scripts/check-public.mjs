#!/usr/bin/env node
// R4 of C-06: the owner view is left out of the public build. f-14: so are the Drafts (src/content/drafts/): their titles, their words,
// their draft band and their files. Builds the public site (vite mode "public", into dist-public/) and the prototype (dist/), then looks
// for each marker in every file of each. Passes when the public build holds none of them and the prototype holds all (so the check is
// known to see them), and when no draft picture or cover file is in dist-public. Usage, from the app: npm run check:public
import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const ownerMarkers = [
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
// f-14: the drafts. Their titles, one sentence from the body of each (as the bundle writes it: a curly apostrophe stays as is), the band
// at the top of a draft page, and the path of their pictures.
const draftMarkers = [
  "Clinic’s Operating Interface",
  "Voice AI for Call Centers",
  "This Portfolio, Built the Same Way",
  "Frequency over completeness",                       // clinic-operating-interface, a section heading
  "Most of this product is states and permissions",    // voice-ai-call-centers, a section heading
  "A portfolio nobody could read in one sitting",      // this-portfolio, a section heading
  "Draft, not public",                                 // C06.draft.bar
  "medication-card-and-coded-shelf",                   // a draft illustration's file name (f-15: the path is built from parts, so
                                                       // "images/drafts/" no longer appears whole once this portfolio has its own cover)
]
const markers = [...ownerMarkers, ...draftMarkers]
const run = (script) => execFileSync("npm", ["run", script], { cwd: app, stdio: ["ignore", "ignore", "inherit"] })
const files = (dir) => fs.readdirSync(dir, { recursive: true }).map((f) => path.join(dir, String(f))).filter((f) => /\.(js|css|html|json|txt|xml|map)$/.test(f) && fs.statSync(f).isFile())
const scan = (dir) => {
  const text = files(dir).map((f) => fs.readFileSync(f, "utf8")).join("\n")
  return markers.filter((m) => text.includes(m))
}
const draftSlugs = fs.readdirSync(path.join(app, "src/content/drafts")).filter((f) => f.endsWith(".ts") && f !== "index.ts").map((f) => f.slice(0, -3))
const draftFiles = (dir) =>
  fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.startsWith(path.join("images", "drafts")) || draftSlugs.some((d) => f.startsWith(path.join("images", "covers", `${d}.`)) || f.startsWith(path.join("images", "covers", `${d}-`))))

run("build:public")
run("build")
const pub = scan(path.join(app, "dist-public"))
const proto = scan(path.join(app, "dist"))
const pubDraftFiles = draftFiles(path.join(app, "dist-public"))
const protoDraftFiles = draftFiles(path.join(app, "dist"))
const pubFiles = files(path.join(app, "dist-public")).filter((f) => /\.(js|css)$/.test(f)).length
console.log(`public build (dist-public, ${pubFiles} js/css files): ${pub.length ? `FOUND ${pub.join(" | ")}` : `none of ${markers.length} markers (${ownerMarkers.length} owner view, ${draftMarkers.length} drafts)`}`)
console.log(`public build: ${pubDraftFiles.length ? `FOUND draft files ${pubDraftFiles.join(", ")}` : "no draft picture or cover file"}`)
console.log(`prototype build (dist): ${proto.length} of ${markers.length} markers found${proto.length < markers.length ? ` (missing: ${markers.filter((m) => !proto.includes(m)).join(" | ")})` : ""}; ${protoDraftFiles.length} draft files`)
if (pub.length || pubDraftFiles.length || proto.length < markers.length || !protoDraftFiles.length) process.exit(1)
console.log("ok: the owner view and the drafts are in the prototype and not in the public build")
