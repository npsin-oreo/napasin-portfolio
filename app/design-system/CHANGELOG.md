# Changelog

All notable changes to the design system. Consumers copy a UID block's source into an app and use Astryx as a package, so this file is how they learn what changed. Entries: Added, Changed, Deprecated, Removed, Fixed. A breaking change is a removed or renamed export, prop, variant or size, a changed default, or changed DOM role or label semantics; renaming or removing a semantic token is breaking, adding one is not.

## 3.1.0 (2026-11-20)
### Changed
- `ui/masked-value`: `maskedLabel` now accepts a node, not only a string, so the badge word can carry its own `lang` (WCAG 3.1.2). Strings still work (not breaking).

## 3.0.0 (2026-11-20)
### Changed (breaking for blocks that read surface tokens)
- Surfaces are neutral greys that differ in shade, not tinted by the accent. The UID theme keeps `neutralStyle: 'neutral'` and sets `--color-background-body|surface|card|popover|muted` and `--color-border` in true neutral greys, light and dark (before: the `cool` neutral palette tinted every surface towards the teal accent, for example the page at `rgb(228, 244, 245)`). A coloured surface is now the exception, for a page with many cards where colour helps emphasis (`uid-design/DESIGN.md`, section 1). The accent (teal) is unchanged. Major bump because the rule in `add-component` calls a theme change that moves a token a block reads breaking.
- Touch sizes (44px elements, headings as 44px targets) now also apply below 1024px wide with any pointer (before: only `pointer: coarse`), because the Definition of Done checks tap targets at 375 and 768 whatever the pointer. A fine pointer on a wide screen keeps the compact sizes.
- `tools/gate/qa-probe.mjs` no longer reports the screen-reader-only elements (1px wide or high, such as the skip link) as clipped text at 200% size.
- Elevation is expressed by the surface shade (page < surface < card < popover, lighter is higher in both modes); a drop shadow is optional and only for a surface that floats.
- Visual baselines of all stories are retaken; `ds:audit` stays at 0 findings in light and dark.

## 2.1.0 (2026-11-20)
### Added
- Four UID blocks for the Virtual Agent platform prototype, each with a spec and stories: `ui/masked-value` (a phone, email or ID shown by its last characters with a Masked badge and a hidden sentence; the full value only when unmasked), `ui/audio-player` (play and pause, seek slider, elapsed and total time, optional download slot), `ui/allocation-bar` (one track split into inbound and outbound shares of Max, test usage outside Max, values as text, solid and dashed segments) and `ui/sentiment-timeline` (sentiment segments as buttons with icon and word that move a transcript, plus an equivalent text list). Astryx has no component for any of them (checked against `astryx component --list`).
- `tools/gate/qa-probe.mjs` (`npm run ds:qa-probe`): the layout and accessibility checks of `responsive-qa` in headless Playwright (screenshots at 375/768/1280, console, sideways scroll, tap targets, one h1 and one main, reflow at 320 px, 200% text with spacing, keyboard walk with focus not covered), for runs that have no Chrome tools. `qa-verifier` uses it with `ds:gate:app` when the Chrome tools are missing.

## 2.0.0 (branch astryx-migration, not released until merged to main)
The shadcn, Radix and Tailwind component library is replaced by Astryx (`@astryxdesign/core`, Meta's open source design system, Beta 0.7.x, pinned). Decision and reasons: `docs/decisions.md` (2026-11-19).

### Breaking
- The 93 shadcn-based components (`registry/ui/*`), their specs, stories and 520 baselines are removed. Use the Astryx component of the same intent (`npx astryx component --list`); the API differs everywhere (for example `value` instead of `checked`, `gap` as a spacing step, `isDisabled`).
- The three-tier token pipeline (`tokens/`, `dist/theme.css`, `dist/tokens.resolved.json`) is removed. Tokens are the Astryx theme's (`--color-*`, `--spacing-*`, `--radius-*`); `theme/uid/uidTheme.ts` replaces `tokens/*.json`.
- Native token names change (`backgroundSurface`, `UIDTokens.Spacing.s4`); the Kotlin colours are `UIDLightColors` and `UIDDarkColors`.
- The shadcn registry (`registry.json`, `components.json`), `npm run add:component`, the scaffold/port tools and the preview site (`preview/`, `ds:gate:preview`) are removed. The class-name code checker (`check-code`) is replaced by code rules in `ds:check`. `tokens:test` is gone.
- Tailwind is no longer used; apps need no build plugin.

### Added
- Astryx dependencies (`@astryxdesign/core`, `theme-neutral`, `cli`, StyleX) and the UID theme (`theme/uid`, `npm run theme:build`).
- `ui/otp-input` and `ui/heatmap-grid` (weekday by hour, on the Astryx data ramps), with specs and stories.
- `tools/export-platforms.mjs` rewritten to read the built theme (`npm run tokens:export`); tests including a Swift type-check against the iOS SDK.
- Code rules in `ds:check`: no literal colours, no Radix/Tailwind/cva/clsx imports, no icon library but lucide.
- Storybook wrapped in the Astryx theme and the light/dark toggle; the browser gate reads allowed font sizes from the built theme.
- `COMPONENT.md` is now a guide to picking an Astryx component (CLI, look-alike groups in Astryx names, checked against `astryx component --list`) plus UID's own blocks; `scripts/export-inventory.mjs` writes UXD's inventory from Astryx and the UID blocks.
- The design-brief generator answers in Astryx terms (a template per layout archetype, a theme accent patch); Radix scales and colour formulas moved into `knowledge/`.

- `apps/gallery`: one page per Astryx component (usage, anatomy, best practices, accessibility, every example and variant with its code, props), built from the pinned Astryx CLI and shown in a black-primary theme with a System/Light/Dark switch. Run with `npm run gallery`.
- UID theme: coarse-pointer sizes (`adaptations`) so controls reach 44px on touch.

### Changed
- Browser gate: allowed font sizes are measured in the page (Astryx scales type on touch), an Astryx text field is measured by its visible box, a clipped skip link is not a pointer target, and the 4px-grid share ignores Astryx components' own internal spacing.
- `foundation/*.md`, `composition/*.md`, the `uid-design` skill docs, the agents and the READMEs describe the Astryx workflow.
- `apps/prototype` is rebuilt on Astryx (home, login, dashboard, landing).
- The 44px touch target of the brand link in `SideNav` and `TopNav` headings is now set by the UID theme's coarse-pointer adaptation (`components`), not by CSS in `apps/prototype`.

### Removed
- `BrandIcon` and `simple-icons`; `@radix-ui/colors` and the Radix, cva, clsx, tailwind-merge, cmdk, vaul, sonner and other shadcn-stack dependencies from `@uid/design-system`.

### Verified (2026-11-19, macOS, Chrome)
- `npm run ds:audit`: 6 stories x 2 themes x 2 devices, 0 findings. It found two real defects in the new blocks, both fixed: `ui/otp-input` overflowed a 390px screen (now boxes sit in groups that wrap as units, `groupSize`), and `ui/heatmap-grid` did not shrink in a centred container and was 26px per cell when clickable on touch (now full width, and 44px cells with an inner scroll region on a coarse pointer).
- `npm run ds:gate:app`: 4 routes, 24 views, 0 blocking. The navigation brand links were 32px on touch; `apps/prototype` makes them 44px in its CSS (move this into the theme when Astryx exposes the heading size).
- `npm run ds:baseline:update` took 24 baseline images (macOS); `ds:baseline` compares clean. `npm run eval:repo -- --build`: 120/120.

### Open
- The Chrome gates have not run in CI (Linux): baselines are per-OS and the first Linux run of `ds:audit` and `ds:gate:app` is untested.
- Screen-reader behaviour and full keyboard walks of the blocks and the gallery are not checked.

## 1.0.0 (branch design-system-v2, not released until merged to main)
The design system rebuilt from the ground up. It replaces the old component library (0.1.3), deleted in phase H; its history is in git before the merge of `design-system-v2`.

### Added
- Three-tier tokens: tier 1 is the Radix Colors scales (31 hues x 12 steps, light and dark) and the numeric scales, tier 2 the shadcn semantic names, tier 3 component tokens. Light and dark, rem units, a 4px grid, a row ladder (32/40/48, 44 on touch), a type scale from formulas, WCAG contrast checked for every pair.
- 93 components with one spec each: 56 from shadcn adapted to UID's rules, 37 written for UID (chip, citation, heatmap, file upload, data table, date picker, AI states and chat pieces, and the seven layout shells with a lookup by `LYT-*` ID).
- Registry in the shadcn schema (`registry/registry.json`), `components.json`, and `npm run add:component` (copies a component with its dependencies into an app).
- Storybook (130 stories), a preview site, 520 baseline images, a browser audit of every story, a browser gate for real pages, an anti-slop scan, ten playbooks and a filtered design knowledge base with a brief generator.
- Platform exports from the same tokens: JSON, SwiftUI, Compose and Android XML (`dist/platforms`).

### Changed
- Semantic colour names are shadcn's. The old `main-*` and `interaction-*` names, `Button size="xl"`, `Badge status` and the 7 page templates are not carried over; the prototype app was rebuilt on the new system.

### Removed
- Not carried over from the old library: the page templates (`AuthFlow`, `StatusPage`, the ERP, chat, dashboard and website templates: `PATTERNS.md` maps each screen type to shells and components instead), `illustration`, `message-steps` (use `thinking-trace`), `questionnaire` (use `approval-card`), `typography` (the `.typeset` prose layer), `DeviceFrame` (the preview site has its own frames), the `main-*`/`interaction-*` token names, and the Figma-exported token source.

### Fixed
- Found by the new checks while building: specs missing dependencies (calendar, carousel, form, sonner, data-table, pagination, sidebar and others), a table whose scroll container was not keyboard-reachable, a spinner that ignored reduced motion, and brand-icon needing Node types.
