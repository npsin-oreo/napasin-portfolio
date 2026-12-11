# Colour

Colour is a role, not a value. Components take their colour from the theme's semantic tokens; UID chooses the roles, and the theme chooses the values for light and dark.

## Roles (Astryx tokens)
| Role | Tokens | Use |
|---|---|---|
| Text | `--color-text-primary`, `-secondary`, `-accent`, `-disabled`, `-placeholder` | all text; `secondary` for supporting lines |
| Surface | `--color-background-body`, `-surface`, `-wash` ... | the page, a card, a quiet area |
| Accent | `--color-accent`, `--color-on-accent`, `--color-accent-muted` | the one primary action per view, selection, links; the label on it is `on-accent` |
| Border | `--color-border`, `-emphasized` | dividers, control edges (emphasized for the edge of a control) |
| Status | `--color-info`, `-success`, `-warning`, `-error` (with their text and icon pairs) | state, always with a word or an icon beside it |
| Data | `--color-data-categorical-*`, `--color-data-<hue>-1` to `-5` | charts and heatmaps; step 1 lightest, 5 darkest |
| Overlay, skeleton, track | `--color-overlay`, `--color-skeleton`, `--color-track` | scrims, loading shapes, progress tracks |

## Rules
- One accent. A view has one primary action; everything else is quieter.
- Colour is never the only signal. Status, sentiment, selection, errors and charts also carry a word, an icon or a number (WCAG 1.4.1).
- Contrast: 4.5:1 for text, 3:1 for the edge of a control, a focus ring and meaningful icons (WCAG 2.2 AA). With `color: { accent }` Astryx keeps the text it generates at 4.5:1 or more; a pair you write by hand is yours to measure, in both modes.
- The accent seed is not always the colour you see. A light teal seed (`#60CFCB`) cannot carry white text, so the light-mode primary becomes a deeper step (`#006C69`); the seed shows in dark mode and in the brand mark. Tell the brand owner before they ask.
- Status colours are not derived from the accent; check them against your surfaces.
- No decorative gradients, glows or glass (`ds:slop`).

## Choosing an accent for a product
`node knowledge/generate.mjs "<what the product is>"` suggests the nearest Radix hue with its contrast checked, as a theme patch. A brand colour overrides it. For a full palette: `npx astryx theme palette generate palette.config.json`, then map semantic tokens to its stops.

## Checks
`ds:check` rejects literal colours in code (`raw-colour`). `ds:gate` measures contrast on real pages in light and dark. Axe covers about a third of WCAG; the rest is review.
