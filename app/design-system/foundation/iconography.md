# Icons

One icon family. No emoji, anywhere (code, copy, docs, stories).

| Use | Source | Rule |
|---|---|---|
| Interface icons | `lucide-react`, passed as the `icon` of an Astryx component (it accepts any SVG component), or Astryx's semantic names (`npx astryx docs icons`), which resolve through the theme's icon registry (the neutral theme uses Lucide) | the only interface icon set. Import named icons. |
| Brand logos (a customer, a payment network) | the owner's own file, as an image or inline SVG | represent the brand, never modified or redrawn. If there is no file, use the name as text. |

## Sizes
Use the component's icon size (`Icon size="sm | md | lg"`), not a pixel value. Match the text: small beside body text, larger in a heading or an empty state. Keep lucide's default stroke so icons on one screen look like one family.

## Rules
- An icon alone is a button: it has an accessible name (`IconButton` takes a `label`) and a touch-sized hit area.
- An icon beside text is optically centred on the text (`spacing.md`).
- Colour comes from the text colour (`currentColor`) or a status token. A brand mark may keep its colour only when the brand is the point.
- Brand logos are trademarks of their owners.

## Checks
`ds:check`: `icons` (imports come from `lucide-react` or Astryx; react-icons, heroicons, phosphor, tabler, font-awesome and the like are rejected) and `emoji` (none in any `.md`, `.json`, `.css`, `.mjs`, `.ts`, `.tsx` or `.html` under `design-system/`).
