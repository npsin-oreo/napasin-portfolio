// Anti-slop rules for source code. "Slop" is the set of defaults that make an interface look generated: decoration standing in for
// design. Each rule has an id, why it is a defect in UID's terms, and the fix. The rendered-page counterparts (eyebrows, identical
// card grids, section numbers, hard shadows) are in tools/gate/dom-rules.mjs; both share the ids here.
//
// A rule is { id, why, fix, test(line, ctx) -> token | null }. The scan works on one line at a time and looks inside class strings
// and style text, so it covers Tailwind classes, inline styles and CSS.
// "dark:hover:[&_svg:not([class*='size-'])]:size-4" -> { variants: [...], utility: "size-4" } (bracket-aware). Kept here from the old
// code checker: the class-name rules below still catch a Tailwind class in an app that has not moved to Astryx.
function splitVariants(token) {
  const parts = []
  let depth = 0, cur = ""
  for (const ch of token) {
    if (ch === "[" || ch === "(") depth++
    if (ch === "]" || ch === ")") depth--
    if (ch === ":" && depth === 0) { parts.push(cur); cur = ""; continue }
    cur += ch
  }
  const utility = cur.replace(/^!/, "").replace(/^-/, "").replace(/!$/, "")
  return { variants: parts, utility }
}

const classTokens = (line) => [...line.matchAll(/(["'`])((?:\\.|(?!\1).)*)\1/g)].flatMap((m) => m[2].split(/\s+/).filter(Boolean))
const utilities = (line) => classTokens(line).map((t) => ({ raw: t, ...splitVariants(t) })).filter((t) => t.utility)

export const RULES = [
  {
    id: "gradient-text", why: "Gradient text is decoration. Emphasis comes from weight or size, and the text colour comes from a semantic token.", fix: "remove bg-clip-text and text-transparent; use font-semibold or a larger size",
    test: (line) => (/\bbg-clip-text\b/.test(line) && /\btext-transparent\b/.test(line)) || /background-clip:\s*text/.test(line) ? "bg-clip-text + text-transparent" : null,
  },
  {
    id: "gradient-background", why: "Decorative gradients (the purple-to-blue wash) are the signature of generated pages. Surfaces are solid semantic colours.", fix: "use bg-background, bg-muted or bg-card",
    test: (line) => utilities(line).find((t) => /^bg-(gradient|linear|radial|conic)/.test(t.utility))?.raw ?? (/(linear|radial|conic)-gradient\(/.test(line) ? "css gradient" : null),
  },
  {
    id: "glass", why: "Blur and translucency as decoration (glassmorphism) lowers contrast and costs performance. A scrim behind a modal is the one exception, and the dialog components own it.", fix: "use a solid surface (bg-popover, bg-card); keep blur out of components",
    test: (line, ctx) => (ctx.overlay ? null : utilities(line).find((t) => /^backdrop-blur/.test(t.utility))?.raw ?? (/backdrop-filter:\s*blur/.test(line) ? "backdrop-filter: blur" : null)),
  },
  {
    id: "side-stripe", why: "A coloured border on one side of a card, alert or list item (a 'callout' stripe) is a template. Status needs an icon and words.", fix: "use a full border, or an Alert with an icon",
    test: (line) => utilities(line).find((t) => /^border-(l|r|s|e)(-([2-9]|\[[2-9]px\]))$/.test(t.utility))?.raw ?? null,
  },
  {
    id: "hard-shadow", why: "A zero-blur offset shadow (4px 4px 0) is a costume from one style. Depth comes from the shadow tokens.", fix: "use shadow-sm, shadow-md or shadow-lg",
    test: (line) => utilities(line).find((t) => /^shadow-\[\d+px_\d+px_0(px)?[_\]]/.test(t.utility))?.raw ?? (/box-shadow:\s*\d+px\s+\d+px\s+0(px)?\s+/.test(line) ? "hard offset box-shadow" : null),
  },
  {
    id: "glow", why: "A zero-offset coloured halo is decoration, not depth.", fix: "use a shadow token or a ring token",
    test: (line) => utilities(line).find((t) => /^(shadow|drop-shadow)-\[0(px)?_0(px)?_[1-9]\d*px/.test(t.utility))?.raw ?? (/box-shadow:\s*0(px)?\s+0(px)?\s+[1-9]\d*px/.test(line) ? "glow box-shadow" : null),
  },
  {
    id: "hover-lift", why: "Cards that scale or float on hover, and bouncing icons, are motion with no job. Feedback is a colour or background change.", fix: "use hover:bg-accent; remove scale and translate on hover",
    test: (line) => utilities(line).find((t) => t.variants.includes("hover") && /^(scale|-?translate-y|rotate)-/.test(t.utility))?.raw ?? utilities(line).find((t) => /^animate-(bounce|ping)$/.test(t.utility))?.raw ?? null,
  },
  {
    id: "oversized-radius", why: "Radius is a ladder (sm, md, lg, xl, full). Pillowy 2xl and 3xl corners on everything are a default look.", fix: "use rounded-md or rounded-lg",
    test: (line) => utilities(line).find((t) => /^rounded(-[a-z]{1,2})?-(2xl|3xl|4xl)$/.test(t.utility))?.raw ?? null,
  },
  {
    id: "placeholder-copy", why: "Lorem ipsum, 'John Doe', 'Acme Inc' and 'Your text here' mean the copy was never written. Controls name their action; empty and error states say what happened and what to do.", fix: "write the product's own words",
    test: (line) => /\blorem ipsum\b|\bjohn doe\b|\bjane doe\b|\bacme (inc|corp)\b|your (text|title|description|content) here|\bsample text\b/i.test(line) ? "placeholder copy" : null,
  },
  {
    id: "generic-cta", why: "'Get started', 'Learn more' and 'Click here' say nothing about the action. A control names what it does.", fix: "name the action: 'Create project', 'View invoice'",
    test: (line) => />\s*(Click here|Learn more|Get started|Submit|OK)\s*</.test(line) ? "generic label" : null,
  },
  {
    id: "default-purple", why: "The indigo-to-violet default is the generated look. Colour comes from the Radix hue chosen for the product (see knowledge/generate.mjs).", fix: "use semantic tokens (bg-primary)",
    test: (line) => utilities(line).find((t) => /^(bg|text|border|from|to|via|ring)-(violet|purple|indigo|fuchsia)-\d/.test(t.utility))?.raw ?? null,
  },
]

const COMMENT = /^\s*(\/\/|\*|\/\*|<!--)/
/** Scan source text. Returns [{ rule, line, token, why, fix }]. `file` decides the overlay exception (dialog, sheet, drawer, alert-dialog own the scrim). */
export function scanSource(text, file = "") {
  const ctx = { overlay: /(^|\/)(dialog|sheet|drawer|alert-dialog)\.tsx$/.test(file.replaceAll("\\", "/")) }
  const out = []
  text.split("\n").forEach((line, i) => {
    if (COMMENT.test(line)) return
    if (/slop-ok\b/.test(line)) return // an explicit, reviewed exception on the line
    for (const r of RULES) {
      const token = r.test(line, ctx)
      if (token) out.push({ rule: r.id, line: i + 1, token, why: r.why, fix: r.fix })
    }
  })
  return out
}
