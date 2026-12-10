# Setup

## Use Astryx and the UID theme in an app
From the repository root, `npm install` (the design system and the apps are npm workspaces; Node 22 or newer, CI uses 24). An app needs:

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
```

```css
/* src/index.css: reset, Astryx components, then the theme (built by `npm run theme:build -w @uid/design-system`) */
@import "@astryxdesign/core/reset.css";
@import "@astryxdesign/core/astryx.css";
@import "@uid/theme/uid.css";
```

```tsx
// src/main.tsx
import { Theme } from '@astryxdesign/core/theme'
import { uidTheme } from '@uid/theme/uid.js'
<Theme theme={uidTheme} mode="system"><App /></Theme>
```

`apps/prototype` is the working example (alias `@uid/theme` in `vite.config.ts` and `tsconfig.json`, `predev` and `prebuild` run `theme:build`). No Tailwind and no build plugin. A product with its own brand extends the UID theme in its own `defineTheme` (see `foundation/tokens.md`). Dark mode is `<Theme mode="light | dark | system">`. Fonts are not bundled: load Noto Sans Thai and Geist Mono in `index.html`, or the fallbacks show.

## Ask Astryx
Run these from `design-system/` (or any folder with the CLI installed):

```bash
npx astryx component --list     # every component and its import path
npx astryx component Button     # props, accessibility, examples
npx astryx template --list      # page templates; `npx astryx template login-card` prints one
npx astryx docs tokens          # the token reference; `npx astryx docs` lists every topic
```

## Check everything

```bash
npm run theme:build     # builds theme/uid (needed before the checks, Storybook and the app)
npm run tokens:export   # writes dist/platforms/ (JSON, SwiftUI, Compose, Android XML) from the built theme
npm run tokens:check    # theme builds and dist/platforms is current
npm run ds:check        # every rule: specs, code rules, emoji, slop, platforms, generated files, TypeScript
npm run ds:test         # tests of the checks and the generators
npm run ds:build        # regenerate components/INDEX.md and the agents' COMPONENT.md from the specs
npm run ds:storybook    # Storybook on http://localhost:6007
npm run ds:audit        # build Storybook and audit every story in Chrome
npm run knowledge:search -- "form validation" --domain ux   # design knowledge, filtered to UID
npm run knowledge:brief -- "sales analytics dashboard"       # a design brief in UID's terms (Astryx templates, a theme accent)
npm run ds:slop -- <path>        # anti-slop patterns in source
npm run ds:gate -- --url <url>   # the browser gate on a real page
npm run ds:gate:app              # build apps/prototype and gate its routes
npm run ds:baseline     # compare every story's screenshot with baselines/ (ds:baseline:update after an intended change)
```

The audit and the gate need a Chromium: they look in the Playwright cache, or set `AUDIT_CHROME=/path/to/chrome`. The gate runs light and dark at 375 with touch, 768 and 1280 (axe, touch targets by hit-test, sideways scroll, fonts and sizes against the theme's tokens, rendered slop rules, reduced motion).

## Components
Astryx components are used as they are. A UID block is `components/<name>.md` (the spec) plus `registry/ui/<name>.tsx` plus `stories/<name>.stories.tsx`; copy the `.tsx` into an app or import it by path. Stories are wrapped in the UID theme and follow the light/dark toggle (`.storybook/preview.tsx`). Adding one: the `add-component` skill.

## Changing a token
See "Adding or changing a token" in `foundation/tokens.md`.
