// Runs in the page (page.evaluate). Touch targets proven by hit-testing, sideways scroll, exact row heights, input font size.
// Shared by tools/audit-stories.mjs (every story) and tools/gate/gate.mjs (a real page).
export function measure({ coarse, ROW, COARSE_MIN }) {
  const out = []
  const visible = (el) => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el)
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"
  }
  const sel = 'a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=tab], [role=menuitem], [role=option], [role=checkbox], [role=switch], [role=combobox], summary, [tabindex]:not([tabindex="-1"])'
  if (coarse) {
    for (const el of document.querySelectorAll(sel)) {
      if (!visible(el) || el.disabled || el.closest("[inert],[aria-hidden=true]")) continue
      const s = getComputedStyle(el)
      if (el.tagName === "A" && s.display === "inline") continue // WCAG 2.5.8: a link inside a sentence is exempt
      if (el.matches("[data-radix-focus-guard]")) continue
      if (el.classList.contains("sr-only")) continue // a skip link is revealed by keyboard focus only; it is not a pointer target
      // A skip link that is clipped to 1px is revealed by keyboard focus only; it is not a pointer target.
      if (el.tagName === "A" && (el.getAttribute("href") ?? "").startsWith("#") && el.getBoundingClientRect().width <= 2 && el.getBoundingClientRect().height <= 2) continue
      el.scrollIntoView({ block: "center", inline: "center" })
      // An Astryx text field draws its visible box around a smaller <input>; a press anywhere on the box focuses the input (checked by
      // a real click on the box edge), so the box is the pointer target and is the thing to measure.
      // The same for a native checkbox or radio that Astryx hides at 1px inside its visible card or label (SelectableCard): a press on the card
      // selects it (checked with a real click), so the card is the pointer target.
      const hiddenInput = el.matches("input") && el.getBoundingClientRect().width <= 2 && el.getBoundingClientRect().height <= 2
      const box = hiddenInput
        ? el.closest('label, [class~="astryx-selectable-card"]')
        : el.matches("input, textarea") ? el.closest('[class~="astryx-text-input"], [class~="astryx-text-area"], [class~="astryx-textarea"]') : null
      const target = box ?? el
      const r = target.getBoundingClientRect()
      if (r.width < COARSE_MIN - 0.5 || r.height < COARSE_MIN - 0.5) {
        // A control may be drawn smaller if its hit area is extended (padding or a pseudo-element). Test the real hit area:
        // the four corners of a 44px square around its centre must all land on it (or on the label that drives it).
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2, h = COARSE_MIN / 2 - 1
        const lands = (hit) => hit && (hit === target || target.contains(hit) || hit.closest("label")?.control === el)
        if ([[-h, -h], [h, -h], [-h, h], [h, h]].every(([dx, dy]) => lands(document.elementFromPoint(cx + dx, cy + dy)))) continue
      }
      if (r.width < COARSE_MIN - 0.5 || r.height < COARSE_MIN - 0.5) out.push({ rule: "touch-target", target: (el.getAttribute("data-slot") ?? el.tagName.toLowerCase()) + (el.getAttribute("aria-label") ? `[${el.getAttribute("aria-label")}]` : ""), why: `${Math.round(r.width)}x${Math.round(r.height)}px, needs ${COARSE_MIN}x${COARSE_MIN}` })
    }
    if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) out.push({ rule: "horizontal-scroll", target: "html", why: `scrollWidth ${document.documentElement.scrollWidth} > ${document.documentElement.clientWidth}` })
  }
  for (const el of document.querySelectorAll("[data-slot][data-size]")) {
    const slot = el.getAttribute("data-slot"), size = el.getAttribute("data-size")
    if (!["button", "input", "select-trigger"].includes(slot) || !(size in ROW) || !visible(el)) continue
    const want = coarse ? Math.max(ROW[size], COARSE_MIN) : ROW[size]
    const h = el.getBoundingClientRect().height
    if (Math.abs(h - want) > 0.5) out.push({ rule: "row-height", target: `${slot}[${size}]`, why: `${h.toFixed(1)}px, the row ladder says ${want}px` })
    if (slot !== "button" && el.tagName !== "INPUT" && !el.matches("button")) continue
    if (el.tagName === "INPUT" && parseFloat(getComputedStyle(el).fontSize) < 16) out.push({ rule: "input-font-size", target: `input[${size}]`, why: `${getComputedStyle(el).fontSize}, a text input is at least 16px (iOS zooms below that)` })
  }
  return out
}
