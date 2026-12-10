# Typeset

Fix the type. Size, weight, measure and line height come from the scale; the fonts are fixed.

**Use when:** hierarchy is muddy, text is hard to read, or sizes were set by hand.
**Read:** `foundation/typography.md`, `foundation/tokens.md`.

## Steps
1. **Inventory** the sizes and weights on the page (the gate reports any size off the scale and any foreign font).
2. **Map each to the scale:** UI text is `text-xs|sm|base|lg|xl|2xl...` (ratio 1.25 from 1rem, `text-sm` 14/20 is the named exception); headings of display weight use `text-display-1..5` (weight 600 built in). No `leading-*`, no `text-[13px]`.
3. **Hierarchy:** three levels at most per view, differing by size and weight together. Body 16px (`text-base`) in reading text, `text-sm` in dense tools, `text-xs` for metadata only.
4. **Measure:** reading text between 45 and 75 characters per line (`max-w-prose` or a column).
5. **Thai and Latin:** Noto Sans Thai covers both; check Thai line height (tall marks need the 1.4 to 1.6 ratio), do not letter-space Thai, and do not set Thai in all caps (there are none).
6. **Numbers:** `tabular-nums` in tables and counters; right-align numeric columns.
7. **Inputs:** 16px so iOS does not zoom.

## Done when
`ds:gate` reports no off-scale type or foreign font, every level is on the scale, and reading text is within the measure.
