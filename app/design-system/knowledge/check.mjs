// Checks the knowledge data: columns, ids, that every style is on the UID allow-list, that every Radix hue and layout ID exists,
// and that the contrast written in palettes.csv is real (4.5:1 or more). Returns [{ rule, msg }]; tools/check.mjs prints them.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseCsv } from "./csv.mjs"
import { DOMAINS } from "./search.mjs"
import { hues, radix, solid } from "./radix.mjs"

const HERE = path.dirname(fileURLToPath(import.meta.url))
const LAYOUTS = new Set(["LYT-APP", "LYT-WEB", "LYT-MOBILE", "LYT-SPLIT", "LYT-FLOW", "LYT-AUTH", "LYT-CANVAS"])

export function checkKnowledge(dir = HERE) {
  const errs = []
  const err = (rule, msg) => errs.push({ rule, msg })
  const uid = JSON.parse(fs.readFileSync(path.join(dir, "uid.json"), "utf8"))
  const data = (f) => parseCsv(fs.readFileSync(path.join(dir, "data", f), "utf8"))
  for (const [domain, d] of Object.entries(DOMAINS)) {
    const file = path.join(dir, "data", d.file)
    if (!fs.existsSync(file)) { err("knowledge-file", `${d.file} (domain ${domain}) is missing: run node knowledge/import.mjs`); continue }
    const rows = data(d.file)
    if (!rows.length) err("knowledge-file", `${d.file} has no rows`)
    for (const c of [...Object.keys(d.fields), ...d.show]) if (rows.length && !(c in rows[0])) err("knowledge-columns", `${d.file} has no column "${c}"`)
    if (rows.length && "No" in rows[0]) {
      const seen = new Set()
      for (const r of rows) { if (seen.has(r["No"])) err("knowledge-ids", `${d.file}: duplicate No ${r["No"]}`); seen.add(r["No"]) }
    }
  }
  const allow = new Set(uid.styles.allow)
  for (const r of data("styles.csv")) if (!allow.has(r["Style Category"])) err("knowledge-styles", `styles.csv has "${r["Style Category"]}", which is not on the UID allow-list (knowledge/uid.json)`)
  for (const r of data("products.csv")) {
    if (r["Radix Hue"] !== "gray" && !hues.includes(r["Radix Hue"])) err("knowledge-radix", `products.csv ${r["Product Type"]}: "${r["Radix Hue"]}" is not a Radix hue`)
    for (const id of r["Layout"].split(" ")) if (!LAYOUTS.has(id)) err("knowledge-layout", `products.csv ${r["Product Type"]}: "${id}" is not a layout archetype`)
    for (const s of r["UID Styles"].split(" + ")) if (!allow.has(s)) err("knowledge-styles", `products.csv ${r["Product Type"]}: style "${s}" is not on the allow-list`)
  }
  for (const r of data("palettes.csv")) {
    const hue = r["Radix Hue"]
    if (hue !== "gray" && !radix.radix[hue]) { err("knowledge-radix", `palettes.csv ${r["Product Type"]}: unknown hue ${hue}`); continue }
    if (Number(r["Contrast"]) < 4.5 || Math.abs(Number(r["Contrast"]) - solid(hue === "gray" ? "gray" : hue, "light").ratio) > 0.01) err("knowledge-contrast", `palettes.csv ${r["Product Type"]}: contrast ${r["Contrast"]} is below 4.5 or stale: run node knowledge/import.mjs`)
  }
  return errs
}
