// Lists where an app draws by hand what Astryx has. A report, not a gate: every line is a place to look, not a verdict.
// Usage (from the folder holding apps/ and design-system/):
//   node design-system/tools/review/astryx-audit.mjs --app apps/<name> [--json] [--base <ref file>]
// Three counts, all from what is RENDERED in JSX (an import alone proves nothing: a file can import Astryx's chat and a page can still
// render a hand-made transcript):
//   1. Astryx components that no file renders, split into "likely needed" (the app has a hand-made thing with that job) and the rest.
//   2. Raw HTML structures and roles written by hand (lists, definition lists, tables, buttons, inputs, nav, progress, dialogs).
//   3. Class names that sound like a component Astryx has (card, chip, badge, dot, tab, step, toolbar, timeline, tooltip ...).
// The allow list `astryx-audit.allow.json` beside the app's package.json holds what was looked at and kept, each with its reason; an entry
// there is not reported again. Shape: { "classes": { "vb-heat": "reason" }, "structures": { "<table": "reason" }, "unused": { "Chat": "reason" } }
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : d }
const root = process.cwd()
const appArg = opt("--app")
if (!appArg) { console.error("--app apps/<name> is required"); process.exit(2) }
const app = path.resolve(root, appArg)
const src = path.join(app, "src")
const core = [path.join(root, "node_modules/@astryxdesign/core/dist"), path.join(app, "node_modules/@astryxdesign/core/dist")].find((p) => fs.existsSync(p))
if (!core) { console.error("@astryxdesign/core is not installed"); process.exit(2) }

const allowFile = path.join(app, "astryx-audit.allow.json")
const allow = fs.existsSync(allowFile) ? JSON.parse(fs.readFileSync(allowFile, "utf8")) : {}
const allowed = (group, key) => Boolean(allow[group] && allow[group][key])

const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (/\.tsx$/.test(e.name)) out.push(p)
  }
  return out
}
const files = walk(src).map((p) => ({ rel: path.relative(src, p), text: fs.readFileSync(p, "utf8") }))
const filesWith = (re) => files.filter((f) => re.test(f.text)).map((f) => f.rel)

// 1. Astryx components nobody renders. Sub-components live in the same folder (Dialog -> DialogHeader), so a folder counts as used when
// any JSX tag starts with one of the names it exports.
const exportsOf = (name) => {
  const f = path.join(core, name, "index.d.ts")
  if (!fs.existsSync(f)) return [name]
  const names = [...fs.readFileSync(f, "utf8").matchAll(/\b([A-Z][A-Za-z0-9]+)\b/g)].map((m) => m[1])
  return [...new Set([name, ...names])]
}
const components = fs.readdirSync(core).filter((n) => /^[A-Z][A-Za-z]+$/.test(n) && fs.statSync(path.join(core, n)).isDirectory())
// What the app would hand-build if it skipped this component: the class-name stems and tags that point at it.
const jobs = {
  Card: /(^|-)card/, ClickableCard: /(^|-)card/, SelectableCard: /(^|-)card/, StatusDot: /dot$|live/, Indicator: /dot$|count/, Divider: /divider|rule$/,
  Toolbar: /toolbar|filter/, Tooltip: /tooltip|hint/, Popover: /popover|pop$/, HoverCard: /hover/, Avatar: /avatar/, Token: /chip|tag|token|pill/,
  Stepper: /step/, List: /list$/, Item: /item$|row$/, MetadataList: /(^|-)kv|facts?$|meta/, Timestamp: /time$|date$/, Timer: /timer|clock|elapsed/,
  Chat: /line$|turn|bubble|transcript|msg/, Collapsible: /fold|collaps|accordion|expand/, ProgressBar: /prog|bar$/, EmptyState: /empty/,
  CodeBlock: /code/, Breadcrumbs: /crumb|trail/, TabList: /tabs?$/, Skeleton: /skeleton|skel/, Banner: /banner|notice|alert/, Badge: /badge/,
  Calendar: /month|calendar|day$/, Slider: /slider/, Switch: /switch|toggle/, InputGroup: /pw-toggle|addon|affix/, TreeList: /tree/, Kbd: /kbd/,
}
const classCounts = new Map()
for (const f of files) for (const m of f.text.matchAll(/className=(?:"([^"]+)"|\{`([^`]+)`\})/g)) {
  for (const c of (m[1] || m[2]).split(/\s+/)) {
    if (!/^[a-z][a-z0-9]*-[a-z0-9-]+$/.test(c)) continue
    const e = classCounts.get(c) || { n: 0, files: new Set() }
    e.n++; e.files.add(f.rel); classCounts.set(c, e)
  }
}
const unused = []
for (const name of components) {
  const tags = exportsOf(name)
  const used = files.some((f) => tags.some((t) => new RegExp(`<${t}[\\s/>]`).test(f.text)))
  if (used || allowed("unused", name)) continue
  const stem = jobs[name]
  const rivals = stem ? [...classCounts.entries()].filter(([c]) => stem.test(c) && !allowed("classes", c)).map(([c, e]) => `${c} (${e.n})`) : []
  unused.push({ name, rivals })
}

// 2. Raw structures.
const structures = [
  ["<button", /<button[\s>]/, "Button, IconButton, ToggleButton, Link, Item"], ["<input", /<input[\s/>]/, "TextInput, CheckboxInput, RadioList, FileInput, Switch"],
  ["<select", /<select[\s>]/, "Selector"], ["<textarea", /<textarea[\s>]/, "TextArea"], ["<table", /<table[\s>]/, "Table"],
  ["<ul / <ol", /<(ul|ol)[\s>]/, "List, Item"], ["<dl", /<dl[\s>]/, "MetadataList"], ["<nav", /<nav[\s>]/, "Breadcrumbs, TabList, SideNav, Outline"],
  ["<progress / role=progressbar", /<progress[\s>]|role="progressbar"/, "ProgressBar"], ["<details", /<details[\s>]/, "Collapsible"],
  ["<hr", /<hr[\s/>]/, "Divider"], ["<dialog / role=dialog", /<dialog[\s>]|role="dialog"/, "Dialog, AlertDialog, Drawer, BottomSheet"],
  ["role=tablist / tab", /role="tab(list)?"/, "TabList"], ["role=switch", /role="switch"/, "Switch"], ["role=menu", /role="menu(item)?"/, "DropdownMenu"],
  ["role=tooltip / title=", /role="tooltip"/, "Tooltip, InfoTip"], ["aria-expanded on own element", /<(button|div|span)[^>]*aria-expanded/, "Collapsible, DropdownMenu"],
  ["tabIndex={0} on own element", /<(div|span|li|tr)[^>]*tabIndex=\{0\}/, "an Astryx control"],
].map(([key, re, instead]) => ({ key, instead, files: filesWith(re) })).filter((s) => s.files.length && !allowed("structures", s.key))

// 3. Class names that sound like a component.
const sounds = /(^|-)(chip|pill|tag|badge|dot|avatar|tooltip|popover|menu|tabs?|steps?|card|divider|skeleton|spinner|toast|banner|alert|crumbs?|pager|toggle|switch|slider|progress|accordion|timeline|kbd|code|toolbar|empty|bubble|line|drawer|dialog|sheet)(-|$)/
const classes = [...classCounts.entries()].filter(([c]) => sounds.test(c) && !allowed("classes", c)).map(([c, e]) => ({ name: c, uses: e.n, files: [...e.files] })).sort((a, b) => b.uses - a.uses)

const report = { app: appArg, unusedWithRivals: unused.filter((u) => u.rivals.length), unusedOther: unused.filter((u) => !u.rivals.length).map((u) => u.name), structures, classes }
if (args.includes("--json")) { console.log(JSON.stringify(report, null, 2)); process.exit(0) }

const cut = (list, n = 4) => list.slice(0, n).join(", ") + (list.length > n ? `, +${list.length - n}` : "")
console.log(`Astryx audit · ${appArg} · ${files.length} files\n`)
console.log(`1. Astryx components never rendered, while the app has a part that sounds like the same job (${report.unusedWithRivals.length})`)
for (const u of report.unusedWithRivals) console.log(`   ${u.name}  <-  ${cut(u.rivals, 5)}`)
console.log(`\n   Never rendered, no rival found (${report.unusedOther.length}): ${report.unusedOther.join(", ")}`)
console.log(`\n2. Structures written by hand (${structures.length})`)
for (const s of structures) console.log(`   ${s.key}  ·  ${s.files.length} files  ·  Astryx: ${s.instead}\n      ${cut(s.files)}`)
console.log(`\n3. Class names that sound like a component (${classes.length})`)
for (const c of classes) console.log(`   ${c.name}  ·  ${c.uses}  ·  ${cut(c.files, 3)}`)
console.log(`\nLooked at and kept: write the reason in ${path.relative(root, allowFile)} ({ "classes": {}, "structures": {}, "unused": {} }).`)
