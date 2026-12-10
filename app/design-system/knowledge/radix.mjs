// Radix colour helpers shared by the importer and the generator: nearest hue, neutral pairing, a solid colour with its foreground.
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { contrast, hexToOklch, parseColor } from "./formulas.mjs"

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const radix = JSON.parse(fs.readFileSync(path.join(HERE, "radix-scales.json"), "utf8")).color
export const NEUTRALS = new Set(["gray", "mauve", "slate", "sage", "olive", "sand"])
const PAIR = { mauve: ["violet", "purple", "plum", "pink", "crimson", "ruby", "red", "tomato"], slate: ["sky", "cyan", "blue", "indigo", "iris"], sage: ["mint", "teal", "jade", "green"], olive: ["grass", "lime"], sand: ["gold", "bronze", "brown", "yellow", "amber", "orange"] }
export const neutralOf = (hue) => Object.entries(PAIR).find(([, hs]) => hs.includes(hue))?.[0] ?? "gray"
export const hues = Object.keys(radix.radix).filter((h) => !NEUTRALS.has(h))

const lab = (oklch) => { const { L, C, h } = parseColor(oklch); return [L, C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)] }
const step9 = Object.fromEntries(hues.map((h) => [h, radix.radix[h]["9"].$value]))

/** The Radix hue whose step 9 is closest to a hex colour (in OKLab). A colour with almost no chroma maps to gray. */
export function nearestHue(hex) {
  const target = lab(hexToOklch(hex))
  if (Math.hypot(target[1], target[2]) < 0.03) return "gray"
  let best = null
  for (const [h, v] of Object.entries(step9)) {
    const l = lab(v), d = Math.hypot(0.5 * (l[0] - target[0]), l[1] - target[1], l[2] - target[2])
    if (!best || d < best.d) best = { h, d }
  }
  return best.h
}

/**
 * A solid colour from a hue for one mode, with the foreground that passes 4.5:1 on it. Step 9 first with the mode's light label,
 * then its dark label; otherwise the next steps (10, 11 in light; 10, 8, 7 in dark), same order. `failing` is set if nothing reaches 4.5:1.
 */
export function solid(hue, mode = "light") {
  const scale = mode === "light" ? "radix" : "radix-dark"
  const at = (n) => radix[scale][hue][String(n)].$value
  // the two label colours of the mode: the light one (near-white) and the dark one (near-black), each a step of that mode's gray
  const lightRef = mode === "light" ? { scale: "radix", hue: "gray", step: 1 } : { scale: "radix-dark", hue: "gray", step: 12 }
  const darkRef = mode === "light" ? { scale: "radix", hue: "gray", step: 12 } : { scale: "radix-dark", hue: "gray", step: 1 }
  const value = (r) => radix[r.scale][r.hue][String(r.step)].$value
  for (const step of mode === "light" ? [9, 10, 11] : [9, 10, 8, 7]) {
    for (const ref of [lightRef, darkRef]) {
      const ratio = contrast(value(ref), at(step))
      if (ratio >= 4.5) return { step, bg: at(step), fg: value(ref), fgRef: ref, ratio }
    }
  }
  const ratio = contrast(value(lightRef), at(9))
  return { step: 9, bg: at(9), fg: value(lightRef), fgRef: lightRef, ratio, failing: true }
}
