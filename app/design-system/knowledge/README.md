# Design knowledge

Searchable advice for choosing and building an interface, **filtered to UID's system**. It comes from the MIT-licensed UI UX Pro Max data (`UPSTREAM.md`), but UID uses a part of it and changes the rest: see `uid.json` for what is kept, what is left out and why. The rules in `DESIGN.md` always win over a row here.

## Use it
```bash
node knowledge/search.mjs "<query>" --domain <domain> [-n 5] [--json]   # npm run knowledge:search -- ...
node knowledge/generate.mjs "<what the product is>" [--name Acme] [--product "E-commerce"] [--json]
```
| Domain | Holds | Pick it when |
|---|---|---|
| `ux` | 120 UX guidelines (Do, Don't, severity) | checking a form, a flow, accessibility, touch, feedback |
| `app` | 32 app interface guidelines | designing for mobile or platform conventions |
| `chart` | 25 chart types with accessibility fallbacks | choosing a chart for a data shape |
| `motion` | 17 motion patterns mapped to UID's duration tokens | deciding what moves and for how long |
| `style` | 22 UID-compatible styles | picking a visual direction (decorative styles are not here) |
| `palette` | the nearest Radix hue for 192 product types, with the contrast checked | choosing a primary colour |
| `product` | 192 product types: styles, landing pattern, Radix hue, layout archetypes | starting a new product |
| `landing` | 34 landing page patterns | structuring a marketing page |
| `reasoning` | decision rules and anti-patterns by category | avoiding the usual mistakes of a product type |

`generate.mjs` combines them into a brief: layout archetypes, styles, the Radix hue for `primary` with a semantic patch (contrast checked in both modes, never applied for you), components by intent, the UX rules that apply, charts, and the fixed tokens. It does not invent a colour, a font or an icon set: those are fixed. If the description matches the wrong product type, the brief lists close matches; rerun with `--product`.

## What UID changes
- **Colour:** upstream's hex palettes are replaced by `palettes.csv`: each product type's primary is matched to the nearest Radix hue, and the step and label colour that pass 4.5:1 are computed with `tokens/formulas.mjs`.
- **Styles:** only the ones on the allow-list in `uid.json` (Operate mode: minimal, Swiss, flat, accessible, dashboards). Glass, neumorphism, brutalism, skeuomorphism and the like are dropped.
- **Motion:** GSAP snippets are dropped; durations are mapped to `--duration-fast|base|slow`.
- **Code in examples** is illustrative; rows that use hex colours, other icon sets or px font sizes carry a note to translate them into semantic tokens, lucide-react and rem.
- **Left out entirely:** hex palettes, font pairings and the Google Fonts list (fonts are fixed), Phosphor icons (UID uses lucide-react), React performance rules.
- The product-to-layout mapping (`Layout` in `products.csv`) is a keyword heuristic, so treat it as a first guess.

## Check and refresh
`npm run ds:check` validates the data (columns, unique ids, styles on the allow-list, Radix hues and layout IDs exist, the stored contrast is real) and `npm run knowledge:test` tests the search and the generator, including that a generated colour patch passes every token check when applied. To refresh from a newer upstream: `node knowledge/import.mjs <path to ui-ux-pro-max/src/ui-ux-pro-max/data>`, then review the diff.
