# Tokens

UID's tokens are Astryx's. A theme is `defineTheme({...})`; building it turns the theme into CSS custom properties (`--color-text-primary`, `--spacing-4`, `--radius-element`, `--duration-fast`) that Astryx components read. Nothing in UID's code writes a colour, a size or a duration by hand.

## Where they live
| What | Where |
|---|---|
| UID's default theme | `design-system/theme/uid/uidTheme.ts` (Astryx neutral, UID accent, Noto Sans Thai and Geist Mono) |
| A product's theme | its own `defineTheme({ extends: uidTheme, ... })` in the app (the Virtual Agent theme extends neutral with the logo accent) |
| The built theme | `theme/uid/uid.css` and `uid.js` from `npm run theme:build` (generated, not committed) |
| The Astryx defaults | `npx astryx docs tokens` (colour, spacing, size, border, focus, radius, shadow, duration, ease, typography) |

## Use
- In an Astryx component: pass its props (`gap={4}`, `padding={6}`, `variant="primary"`). The prop scale is the token scale.
- In your own CSS or style: `var(--color-text-primary)`, `var(--spacing-4)`, `var(--radius-container)`. Never a literal.
- In JavaScript that needs a value (a chart, a canvas): `useTheme().tokens`, or `resolveThemeTokens(builtTheme, { mode })`. Read the built theme: an unbuilt theme does not expand its `color` config, so its accent and surfaces are wrong.

## Light and dark
Every colour is `light-dark(a, b)`; the page's mode (`<Theme mode="system | light | dark">`) picks. Design and check both. The data colours (`--color-data-*`) are the same in both modes, so on a dark surface the lightest steps are bright: check them there.

## Adding or changing a token
1. Edit the theme (`color`, `typography`, `radius`, `motion`, or a `tokens` override) in `defineTheme`.
2. `npm run theme:build`, then look at the result in both modes (`npx astryx experimental theme editor show <name> --png` shows real components).
3. `npm run tokens:export` rewrites the native files; `npm run tokens:check` fails if they are stale.
4. A hand-written colour pair (an accent without its `--color-on-accent`, a surface without its text) is yours to check at 4.5:1.

## Native platforms
`npm run tokens:export` writes `dist/platforms/`: `json/tokens.json`, `ios/UIDTokens.swift` (SwiftUI, light and dark), `android/UIDTokens.kt` (Compose) and `android/res/values(-night)/uid_colors.xml`. Names follow the token: `--color-background-surface` is `backgroundSurface`; spacing steps are `s0`, `s0_5`, `s4`. Not exported: shadows, easing curves, focus style and web-only values.

## Checks
`tokens:check` rebuilds the theme and fails if `dist/platforms` is stale. `ds:check` rejects a literal colour in `registry/` and `stories/` (`raw-colour`).
