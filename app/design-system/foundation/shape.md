# Shape: radius, borders, elevation

## Radius
Astryx radius tokens are named for what they round: `--radius-inner` (0.375rem, things inside a container), `--radius-element` (0.625rem, controls), `--radius-container` (0.75rem, cards, panels), `--radius-page` (1.75rem, large surfaces), `--radius-chat` (28px, chat bubbles), `--radius-full` (pills, avatars), `--radius-none`. The theme's `radius: { base, multiplier }` scales them together; `none` and `full` never change.

## Nested radius
`outer = inner + padding`, so `inner = max(outer - padding, 0)`. Corners stay concentric, so the gap between the two curves is constant.

| Outer | Padding | Inner |
|---|---|---|
| 12px | 4px | 8px |
| 12px | 8px | 4px |
| 12px | 12px | 0 (square) |
| 16px | 8px | 8px |

In CSS: `border-radius: calc(var(--radius-container) - var(--spacing-2))`. Do not pick the inner radius by eye.

## Borders
`--border-width` (1px) for dividers and control edges; the focus ring is `--focus-outline-width` (2px) at `--focus-outline-offset`. Never rem or %.

## Elevation
Cards, banners and similar take `elevation="none | low | med | high"`. Resting surfaces are `none`; raise a surface only when it floats (menu, dialog, floating banner). Lift with the shadow token plus the surface colour, never a coloured glow.

## Checks
`ds:slop` rejects glows, hard shadows and glass. Whether a nested element's radius equals outer minus padding cannot be read from code: it is reviewed on screenshots.
