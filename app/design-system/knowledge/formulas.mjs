// The rules of the design system as code (foundation/tokens.md). No dependencies.
// Every rule here is also enforced by check.mjs; the tests in test/ pin the numbers.

export const ROOT_PX = 16 // 1rem. Spacing, type and row heights are written in rem and checked at this root size.
export const UNIT = 4 // px. All spacing is a multiple of 4px.

export const px = (rem) => rem * ROOT_PX
export const rem = (pixels) => pixels / ROOT_PX
export const round = (n, digits = 4) => Number(n.toFixed(digits))
export const isMultipleOf = (value, step, eps = 1e-6) => Math.abs(value / step - Math.round(value / step)) < eps

// ---- Radius: outer = inner + padding, so inner = max(outer - padding, 0) (concentric corners).
export const outerRadius = (inner, padding) => inner + padding
export const nestedRadius = (outer, padding) => Math.max(outer - padding, 0)

// ---- Type scale: next size = current x ratio (1.25 for product UI, 1.333 for display sizes >= base).
export function typeScale({ base = ROOT_PX, ratio, from, to }) {
  const out = []
  for (let step = from; step <= to; step++) out.push({ step, px: base * ratio ** step })
  return out
}

// ---- Line height: font size x 1.4 to 1.6, and a multiple of 4px.
// Rule: the smallest multiple of 4px that is >= 1.4 x font size. It is valid when it is also <= 1.6 x font size.
export function snapLineHeight(fontPx, { min = 1.4, max = 1.6, grid = UNIT } = {}) {
  const value = Math.ceil((fontPx * min) / grid - 1e-9) * grid
  return { value, ratio: value / fontPx, ok: value <= fontPx * max + 1e-9 }
}
export const lineHeightRatioOk = (fontPx, lhPx, min = 1.4, max = 1.6) => lhPx >= fontPx * min - 1e-6 && lhPx <= fontPx * max + 1e-6

// ---- Colour: parse, convert to sRGB, WCAG relative luminance and contrast ratio (L1 + 0.05) / (L2 + 0.05).
export function parseColor(input) {
  const s = String(input).trim()
  let m = s.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s*(?:\s+([\d.]+)(?:deg)?)?\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/i)
  if (m) {
    const L = m[2] ? Number(m[1]) / 100 : Number(m[1])
    const alpha = m[5] === undefined ? 1 : m[6] ? Number(m[5]) / 100 : Number(m[5])
    return { space: "oklch", L, C: Number(m[3]), h: m[4] === undefined ? 0 : Number(m[4]), alpha }
  }
  m = s.match(/^#([0-9a-f]{6})$/i)
  if (m) {
    const n = parseInt(m[1], 16)
    return { space: "srgb", r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, alpha: 1 }
  }
  throw new Error(`cannot parse colour: ${input}`)
}

const clamp01 = (x) => Math.min(1, Math.max(0, x))
const encode = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)
const linearize = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)

// -> gamma-encoded sRGB [r, g, b] in 0..1 (out-of-gamut values are clamped)
export function toSrgb(color) {
  const c = typeof color === "string" ? parseColor(color) : color
  if (c.space === "srgb") return [c.r, c.g, c.b]
  const a = c.C * Math.cos((c.h * Math.PI) / 180)
  const b = c.C * Math.sin((c.h * Math.PI) / 180)
  const l_ = (c.L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m_ = (c.L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s_ = (c.L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ]
  return lin.map((x) => encode(clamp01(x)))
}

// gamma-encoded sRGB [r, g, b] in 0..1 -> "oklch(L C H)" (L 3 decimals, C 3, H 1; achromatic colours get hue 0)
export function srgbToOklch([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map(linearize)
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.hypot(a, bb)
  const h = C < 0.0004 ? 0 : ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360
  const f = (n, d) => Number(n.toFixed(d))
  return `oklch(${f(L, 3)} ${C < 0.0004 ? 0 : f(C, 3)} ${f(h, 1)})`
}
export const hexToOklch = (hex) => srgbToOklch([1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255))

// WCAG 2.x relative luminance from gamma-encoded sRGB
export const relativeLuminance = ([r, g, b]) => 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)

// (L1 + 0.05) / (L2 + 0.05), L1 the lighter
export const contrastRatio = (l1, l2) => (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)

// A colour with alpha is composited over the background in gamma space (as browsers do) before measuring.
export function contrast(fg, bg) {
  const f = typeof fg === "string" ? parseColor(fg) : fg
  const b = typeof bg === "string" ? parseColor(bg) : bg
  const bgRgb = toSrgb(b)
  const fgRgb = toSrgb(f)
  const a = f.alpha ?? 1
  const shown = fgRgb.map((c, i) => c * a + bgRgb[i] * (1 - a))
  return contrastRatio(relativeLuminance(shown), relativeLuminance(bgRgb))
}
