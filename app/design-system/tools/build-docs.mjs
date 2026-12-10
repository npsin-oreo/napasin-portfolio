#!/usr/bin/env node
// Generates components/INDEX.md and the agents' component map (.claude/skills/uid-design/COMPONENT.md) from the specs of UID's own blocks.
// Astryx's components are not copied here: the Astryx CLI is their source of truth (`npx astryx component <Name>`).
//   node tools/build-docs.mjs           write both
//   node tools/build-docs.mjs --check   fail if either is stale
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { CATEGORIES, loadSpecs } from "./lib/spec.mjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
export function buildIndex(specs) {
  const L = ["# Component index", "", "UID's own blocks on top of Astryx (for Astryx components use `npx astryx component --list`). Generated from `components/*.md` by `npm run ds:build`. Do not edit. Pick by **intent**, never by name search. A component marked `spec` is documented but has no code yet.", ""]
  for (const cat of CATEGORIES) {
    const list = specs.filter((s) => s.fm.category === cat)
    if (!list.length) continue
    L.push(`## ${cat[0].toUpperCase()}${cat.slice(1)}`, "", "| Key | Exports | Use for | Not for | Source | Status |", "|---|---|---|---|---|---|")
    for (const s of list) L.push(`| \`ui/${s.fm.name}\` | ${s.fm.exports.join(", ")} | ${s.fm.use_for} | ${s.fm.not_for} | ${s.fm.source} | ${s.fm.status} |`)
    L.push("")
  }
  return L.join("\n")
}

// Look-alike groups, in Astryx component names. tools/test/docs.test.mjs checks that every name exists in `astryx component --list`.
export const LOOKALIKES = [
  "Tooltip, HoverCard, Popover (a few words / a preview on hover / a small panel with controls)",
  "Badge, StatusDot, Token, Tokenizer (a status or count / a status dot / a tag / tags the user adds and removes)",
  "Selector, MultiSelector, ComplexSelector, Typeahead (one of a short list / several / a large or tree list / type to search)",
  "Dialog, AlertDialog, Drawer, BottomSheet (a task / a confirmation / a side panel / a bottom panel on touch)",
  "TextInput, TextArea, InputGroup, NumberInput, ChatComposer (one line / several lines / a field with a prefix or button / a number / a chat message)",
  "Banner, Toast, EmptyState (stays on the page / confirms and fades / nothing to show)",
  "Table, List, Item, TreeList (rows and columns / a simple list / one row of a list / a hierarchy)",
  "TabList, SegmentedControl, Collapsible, Stepper (sibling views / a switch among two to four options / one hidden section / steps in order)",
  "Skeleton, Spinner, ProgressBar (layout is loading / a short wait / measurable progress)",
  "AppShell, Layout, TopNav, SideNav, MobileNav (the page frame / the regions of a page / top navigation / side navigation / small screens)",
  "CheckboxInput, RadioList, Switch, ToggleButton (independent yes or no / one of a few visible options / a setting that applies at once / a pressed state)",
]

/** The component map the agents read (.claude/skills/uid-design/COMPONENT.md): how to pick an Astryx component, then UID's own blocks. */
export function buildComponentMap(specs) {
  const L = ["# COMPONENT.md: how to pick a component (read-only, generated)", "",
    "Generated from `design-system/tools/build-docs.mjs` and `design-system/components/*.md` by `npm run ds:build`. Do not edit.", "",
    "## How to pick", "",
    "UID builds on Astryx (`@astryxdesign/core`). **Select by intent, never by name search.**",
    "1. Ask the Astryx CLI, from `design-system/`: `npx astryx component --list` (every component and its import path), `npx astryx component <Name>` (props, accessibility, examples), `npx astryx template --list` (page templates), `npx astryx docs` (tokens, theming, layout). The CLI is the source of truth for Astryx; this file does not copy it.",
    "2. Import each component from its own path, for example `import {Button} from '@astryxdesign/core/Button'`.",
    "3. Start a page from a template when one fits (`npx astryx template <id>`), then adapt it to the plan.",
    "4. Use a UID block (last section) only for what Astryx has no component for. Never create a one-off inside an app.", "",
    "## Look-alike groups", "",
    "The wrong pick is common here. Read `npx astryx component <Name>` for every member (its Do and Don't) before choosing:", "", ...LOOKALIKES.map((x) => `- ${x}`), "",
    "## UID blocks", "", "Components UID adds on top of Astryx. Import from the registry source path (`registry/ui/<name>.tsx`) or copy the file into the app.", ""]
  for (const cat of CATEGORIES) {
    const list = specs.filter((s) => s.fm.category === cat)
    if (!list.length) continue
    L.push(`### ${cat[0].toUpperCase()}${cat.slice(1)}`, "", "| Key | Exports | Use for | Not for |", "|---|---|---|---|")
    for (const s of list) L.push(`| ui/${s.fm.name} | ${s.fm.exports.join(", ")} | ${s.fm.use_for} | ${s.fm.not_for} |`)
    L.push("")
  }
  return L.join("\n")
}

export function buildAll(root = ROOT) {
  const specs = loadSpecs(path.join(root, "components")).filter((s) => s.fm)
  const out = { "components/INDEX.md": buildIndex(specs) }
  // the agents' component map lives with the skill, in the repository that holds the design system (skipped in a bare copy)
  if (fs.existsSync(path.join(root, "..", ".claude", "skills", "uid-design"))) out["../.claude/skills/uid-design/COMPONENT.md"] = buildComponentMap(specs)
  return out
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = buildAll()
  const check = process.argv.includes("--check")
  let stale = 0
  for (const [rel, text] of Object.entries(files)) {
    const p = path.join(ROOT, rel)
    if (check) {
      if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== text) { console.error(`FAIL [generated-fresh] ${rel} is stale: run npm run ds:build`); stale++ }
    } else { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text); console.log(`wrote ${rel}`) }
  }
  if (check) { console.log(stale ? `generated files FAILED: ${stale} stale` : "generated files OK"); process.exit(stale ? 1 : 0) }
}
