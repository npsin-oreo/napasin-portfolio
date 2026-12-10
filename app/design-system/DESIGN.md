# UID design system

The source of truth for how UID builds interfaces: a theme, foundation rules, composition and a few components of UID's own, on top of **Astryx** (`@astryxdesign/core`, Meta's open source design system). Agents read this first. It replaced the shadcn-based component library, which is gone.

> **Status (migration to Astryx):** Astryx provides the components, templates, tokens and per-component docs (`npx astryx component <Name>`). UID provides the theme (`theme/uid`), the rules (`foundation/`, `composition/`, `playbooks/`), the checks and gates, the knowledge base, native token exports, and two blocks Astryx lacks (`ui/otp-input`, `ui/heatmap-grid`). Astryx is Beta (0.7.x): the version is pinned and upgraded deliberately (`add-component` skill, step 7).

## Who it is for and in which mode
UID builds **product interfaces**: dashboards, tools, forms, admin, settings, chat. The default mode is **Operate**: the visitor completes a task, so scanning speed, consistency and familiar patterns beat expression. Brand shows in precise detail (a token, a state, a microcopy choice), not in decoration. Marketing and reading surfaces (Persuade, Read) may use the display type scale and more room, with the same tokens and checks.

## Guidelines
1. **Use what exists.** Pick an Astryx component or template by intent (`npx astryx component --list`, `npx astryx template --list`, the look-alike groups in `components/INDEX.md` and the skill's `COMPONENT.md`) before writing markup. Compose (a settings page is `TabList` + `Card` + form controls), do not reinvent. A missing component is added as a UID block with its spec first, then used.
2. **Tokens, not values.** Colour, spacing, radius, type, size and motion come from the theme's tokens or the components' props. No raw colour, no arbitrary spacing, no off-scale font size. Details: `foundation/tokens.md`.
3. **Controls share a size ladder** (`--size-element-sm|md|lg`), and every pressable control has a 44px hit area on touch (the gate proves it on a coarse-pointer phone).
4. **Spacing is a step of 4px** (`--spacing-N`, `gap={N}`). Text is `rem`, layout is fluid, borders are `px`.
5. **Nested corners are concentric:** `outer radius = inner radius + padding`.
6. **Type follows the theme's scale:** `Heading` and `Text` only; line height 1.4 or more for Thai.
7. **Contrast is measured, not judged:** `(L1 + 0.05) / (L2 + 0.05)`, text 4.5:1, UI 3:1, in light and dark.
8. **One icon family:** `lucide-react` for the interface (or Astryx's semantic icon names); brand logos from the owner's file. Never emoji.
9. **Every screen works at 375, 768 and 1280** on the grid in `composition/grid.md`, with no sideways scroll.
10. **Accessible by default:** visible focus, labels, keyboard operation, `prefers-reduced-motion`. A dialog, sheet or drawer always has a title.
11. **Copy is plain.** A control says what happens ("Save changes"). An error says what went wrong and how to fix it. No filler, no exclamation, no emoji.
12. **Looks made for the product:** see the anti-slop list.

## Anti-slop (the tells of generic AI-made UI)
Each of these is a defect. The ones that can be read from code are checked by `ds:check` and `ds:slop` (literal colour, the old shadcn stack, other icon libraries, emoji, gradients, glass); the rendered ones by `ds:gate` and `ds:audit` (contrast, touch targets, off-scale type, console errors). The rest `design-critic` flags.
- A purple-to-blue gradient as the main visual; glassmorphism or glow as decoration.
- Cards inside cards; a rounded tile with an icon above every heading; every block the same card.
- Grey text on a coloured background; contrast below the rule.
- One font for everything with no hierarchy; the same weight and size for heading and body.
- Emoji used as icons or as section markers; mixed icon sets.
- Everything centred; identical spacing everywhere; a hero of two pill buttons.
- Motion with no purpose; looping decoration; no reduced-motion fallback.
- Invented claims, testimonials, numbers or logos.

## Documents

| Path | What it holds | Status |
|---|---|---|
| `setup.md` | how to use the system in an app | done |
| `theme/uid/` | the UID default theme (`defineTheme`); `npm run theme:build` builds it | done |
| `foundation/tokens.md` | where tokens live, how to add or change one, native export | done |
| `foundation/color.md` · `typography.md` · `spacing.md` · `shape.md` · `iconography.md` · `motion.md` | one rule set each, in Astryx's tokens | done; code-level checks run in `ds:check`, rendered ones in `ds:gate` |
| `composition/grid.md` | grid per device | done (a proposal, used in `apps/prototype`) |
| `composition/screen-layout.md` | the seven layout archetypes across devices, each with its Astryx template | done |
| `components/<name>.md`, `components/INDEX.md` | one spec per UID block, intent map (generated) | 2 blocks (`otp-input`, `heatmap-grid`) |
| `registry/ui/` | the source of UID's blocks | 2 blocks |
| `stories/`, `.storybook/` | Storybook: a story per block, light and dark, wrapped in the UID theme | 2 blocks |
| `baselines/`, `tools/baseline.mjs` | one screenshot per story, theme and device; `npm run ds:baseline` compares | to be taken (`npm run ds:baseline:update`) |
| `tools/` | `check.mjs` (all rules), `build-docs.mjs` (index and component map), `export-platforms.mjs` (native tokens), `audit-stories.mjs` (browser audit), tests | done |
| `dist/` | generated, not committed: `platforms/` (JSON, Swift, Kotlin, XML) | generated |
| `knowledge/` | UX, chart, motion, style, product and landing knowledge filtered to UID, a BM25 search script and a design-brief generator (Astryx templates and a theme accent patch) | done |
| `playbooks/` | critique, audit, polish, harden, adapt, typeset, layout, animate, clarify, distill, and the critique rubric | done; `ds:check` verifies every command and file they name |
| `tools/slop/`, `tools/gate/` | anti-slop rules for source, and the browser gate for rendered pages | done |
| `NOTICE.md` | third-party sources and licences | done |

## Layout archetypes
The seven IDs the pipeline already uses stay: `LYT-APP`, `LYT-WEB`, `LYT-MOBILE`, `LYT-SPLIT`, `LYT-FLOW`, `LYT-AUTH`, `LYT-CANVAS`. UXD's design and the NAV table refer to them.
