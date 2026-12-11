# Spacing, sizes and touch

## The scale
Astryx spacing is a set of steps; a step `n` is `n x 0.25rem` (`--spacing-4` is 1rem = 16px). Component props (`gap`, `padding`, `rowGap`) accept: 0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10. In your own CSS use `var(--spacing-N)`, never `13px`.

| Step | rem | px | Step | rem | px |
|---|---|---|---|---|---|
| 0.5 | 0.125 | 2 | 4 | 1 | 16 |
| 1 | 0.25 | 4 | 5 | 1.25 | 20 |
| 2 | 0.5 | 8 | 6 | 1.5 | 24 |
| 3 | 0.75 | 12 | 8 | 2 | 32 |

Most spacing inside components is 1 to 4; larger steps are for layout. Borders are not spacing (`--border-width`, 1px).

## Element sizes
Controls take their height from `--size-element-sm | md | lg` (28, 32 and 36px in the UID theme) so rows of controls line up. Pick one size per group; do not mix heights in one row.

## Touch targets
Anything a finger can press is at least 44 x 44px (2.75rem). Astryx controls are 28 to 36px with a fine pointer. The visible control may be smaller if the hit area is extended with padding. Verify at 375px with a coarse pointer (emulate touch): a measured gap here is a defect to fix in the theme (`adaptations` for a coarse pointer) or with larger sizes, not a reason to skip the rule.

## Optical alignment
Geometry is not always what the eye reads as aligned. Rules:
- An icon beside text is centred on the text's x-height/cap-height band, not on the line box.
- Round shapes (circles, avatars) overshoot a flat edge by a hair to look the same size; a play triangle sits slightly right of centre.
- A leading icon and the text above or below it share a left edge by the visible glyph, not by the icon box's padding.
- A card with an image or icon at its edge uses the nested radius rule (`shape.md`).

These are judgement calls, reviewed by `design-critic` on screenshots; nothing checks them automatically.

## Checks
`ds:gate` measures hit targets and overflow in a browser at 375, 768 and 1280px. `ds:check` rejects literal sizes only where it can read them (colours); a literal `px` in a style is caught by review and `ds:slop`.
