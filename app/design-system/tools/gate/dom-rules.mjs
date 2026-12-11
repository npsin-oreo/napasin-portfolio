// Rendered-page rules. `domScan` runs inside the page (page.evaluate) and returns findings. It looks at what the browser
// computed, so it catches slop that is not visible in the source (a stylesheet, a library, generated markup).
// Ids shared with tools/slop/rules.mjs: gradient-text, gradient-background, glass, side-stripe, hard-shadow, glow, placeholder-copy.
// Page-only ids: eyebrow, section-numbers, identical-card-grid, nested-cards, off-grid-spacing, off-scale-type, foreign-font, emoji-glyph.
export function domScan({ fonts, sizes, grid }) {
  const out = []
  const vis = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" }
  const all = [...document.body.querySelectorAll("*")].filter(vis)
  const flatOnly = (img) => img.split(/,(?![^(]*\))(?=\s*(?:repeating-)?(?:linear|radial|conic)-gradient\()/).every((g) => {
    const stops = g.match(/(?:rgba?|hsla?|color|oklch|oklab|lab|lch|hwb)\([^()]*\)/g) ?? []
    return /gradient\(/.test(g) && stops.length >= 2 && new Set(stops).size === 1
  })
  const label = (el) => el.tagName.toLowerCase() + (el.getAttribute("data-slot") ? `[${el.getAttribute("data-slot")}]` : el.id ? `#${el.id}` : "") + (el.className && typeof el.className === "string" ? "." + el.className.split(/\s+/).slice(0, 2).join(".") : "")
  const add = (rule, el, why) => out.push({ rule, target: label(el), why })
  const seen = new Set()
  const once = (rule, el, why) => { const k = rule + label(el); if (!seen.has(k)) { seen.add(k); add(rule, el, why) } }

  for (const el of all) {
    const s = getComputedStyle(el)
    // decoration from computed style
    if (s.backgroundClip === "text" && (s.webkitTextFillColor === "rgba(0, 0, 0, 0)" || s.color === "rgba(0, 0, 0, 0)")) once("gradient-text", el, "text filled by a background (gradient text)")
    // A "gradient" of one colour (every stop the same) is a flat fill sized or layered with background-size (a tint band behind a word, an
    // overlay on a pressed control); it shows no colour change, so it is not the decorative gradient this rule is about.
    if (/gradient\(/.test(s.backgroundImage) && s.backgroundClip !== "text" && !flatOnly(s.backgroundImage)) once("gradient-background", el, s.backgroundImage.slice(0, 60))
    if (/blur\(/.test(s.backdropFilter || "") && !el.closest("[role=dialog],[data-slot=sheet-overlay],[data-slot=dialog-overlay],[data-slot=drawer-overlay],[data-slot=alert-dialog-overlay]")) once("glass", el, `backdrop-filter ${s.backdropFilter}`)
    const sides = ["Left", "Right"].filter((d) => parseFloat(s["border" + d + "Width"]) >= 2 && s["border" + d + "Style"] !== "none" && parseFloat(s["borderTopWidth"]) < 2 && parseFloat(s["borderBottomWidth"]) < 2)
    if (sides.length && el.getBoundingClientRect().height > 24 && !/^(hr|li|th|td)$/i.test(el.tagName) && el.getAttribute("role") !== "separator" && !el.closest("[data-slot=resizable-handle],[data-slot=separator]")) once("side-stripe", el, `${sides.join("+")} border of ${s["border" + sides[0] + "Width"]} on one side`)
    for (const sh of (s.boxShadow === "none" ? [] : s.boxShadow.split(/,(?![^(]*\))/))) {
      const nums = (sh.replace(/rgba?\([^)]*\)|oklch\([^)]*\)|color\([^)]*\)/g, "").match(/-?\d+(\.\d+)?px/g) ?? []).map(parseFloat)
      if (nums.length >= 3 && !/inset/.test(sh)) {
        const [x, y, blur] = nums
        if (blur === 0 && (x !== 0 || y !== 0)) once("hard-shadow", el, `box-shadow ${sh.trim().slice(0, 50)}`)
        if (x === 0 && y === 0 && blur >= 6) once("glow", el, `box-shadow ${sh.trim().slice(0, 50)}`)
      }
    }
  }

  // type and font conformance
  for (const el of all) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
    const s = getComputedStyle(el), first = s.fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase()
    if (!fonts.some((f) => first === f) && !/^(system-ui|ui-monospace|sans-serif|monospace)$/.test(first)) once("foreign-font", el, `font ${first}`)
    const px = parseFloat(s.fontSize)
    if (!sizes.some((v) => Math.abs(v - px) < 0.6)) once("off-scale-type", el, `${px}px is not on the type scale`)
  }

  // 4px grid: padding, margin and gap of boxes. Report the share that is off the grid (a threshold is applied by the caller).
  let total = 0, off = 0
  const worst = new Map()
  // Astryx components own their internal spacing (em-based paddings, scaled with the type), so the grid rule applies to the app's own boxes and to
  // layout primitives, not to what is inside a component such as a Button, TextInput or CodeBlock.
  const OWNED = '[class*="astryx-"]:not([class*="astryx-app-shell"]):not([class*="astryx-layout"]):not([class*="astryx-stack"]):not([class*="astryx-grid"])'
  for (const el of all) {
    if (el.closest(OWNED)) continue
    const s = getComputedStyle(el)
    for (const k of ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "marginTop", "marginBottom", "rowGap", "columnGap"]) {
      const v = parseFloat(s[k])
      if (!v || Number.isNaN(v)) continue
      total++
      if (Math.abs(v / grid - Math.round(v / grid)) > 0.02 && !(v < 1)) { off++; worst.set(`${k}=${v}px`, (worst.get(`${k}=${v}px`) ?? 0) + 1) }
    }
  }
  out.push({ rule: "off-grid-spacing", target: "page", ratio: total ? off / total : 0, total, off, why: `${off} of ${total} spacing values are not multiples of ${grid}px; most common: ${[...worst.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${k} x${n}`).join(", ") || "none"}`, info: true })

  // structure: eyebrows, numbered sections, identical card grids, nested cards
  const headings = [...document.querySelectorAll("h1,h2,h3")].filter(vis)
  for (const h of headings) {
    const prev = h.previousElementSibling
    if (prev && vis(prev) && prev.textContent.trim().length > 0 && prev.textContent.trim().length <= 32) {
      const s = getComputedStyle(prev)
      if (s.textTransform === "uppercase" && parseFloat(s.fontSize) <= 14 && !/^h[1-6]$/i.test(prev.tagName)) once("eyebrow", prev, `"${prev.textContent.trim()}" above a heading: let the heading speak`)
    }
  }
  for (const h of headings) if (/^\s*(0?\d{1,2})\s*(\/|\.|-)\s*(0?\d{1,2})?\s*$/.test(h.previousElementSibling?.textContent ?? "") || /^\s*0\d\s*$/.test(h.previousElementSibling?.textContent ?? "")) once("section-numbers", h, "a section number before the heading")
  const cardLike = (el) => el.getAttribute("data-slot") === "card" || (typeof el.className === "string" && el.className.split(/\s+/).includes("card"))
  for (const el of all.filter(cardLike)) if (el.parentElement?.closest("[data-slot=card]") && cardLike(el)) once("nested-cards", el, "a card inside a card")
  for (const parent of all) {
    const kids = [...parent.children].filter((c) => vis(c) && cardLike(c))
    if (kids.length >= 3) {
      const sig = (c) => [...c.children].map((x) => x.tagName.toLowerCase() + (x.querySelector("svg") ? "+icon" : "")).join(",") + "|" + Math.round(c.getBoundingClientRect().width)
      if (new Set(kids.map(sig)).size === 1 && kids.every((k) => (k.firstElementChild?.tagName.toLowerCase() === "svg" || k.firstElementChild?.querySelector("svg")) && k.querySelector("h1,h2,h3,h4,[class*=title]"))) once("identical-card-grid", parent, `${kids.length} same-size cards of icon, heading and text`)
    }
  }
  // glyphs and placeholder copy in text
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  // pictographs and emoji only: (c) (r) (tm) and the middle dot are ordinary text
  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]|\p{Emoji_Presentation}/u
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement
    if (!el || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(el.tagName) || !vis(el)) continue
    const t = n.textContent
    if (emoji.test(t)) once("emoji-glyph", el, `"${t.trim().slice(0, 20)}": icons are lucide-react, never glyphs`)
    if (/lorem ipsum|john doe|jane doe|your (text|title) here/i.test(t)) once("placeholder-copy", el, t.trim().slice(0, 40))
  }
  return out
}
