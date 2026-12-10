# Third-party sources

Where this design system takes ideas, names or content from, and under which licence. "Used" means something is in this folder now; "planned" means a later phase will use it and this file will be updated with the licence text at that point.

| Source | Licence | Used | What |
|---|---|---|---|
| Astryx, https://github.com/meta/astryx | MIT, Copyright (c) 2026 Meta Platforms, Inc. | used | the components, page templates, tokens and per-component docs (`@astryxdesign/core`, `@astryxdesign/theme-neutral`, `@astryxdesign/cli`); UID depends on the published packages and does not copy their source |
| shadcn/ui, https://github.com/shadcn-ui/ui | MIT, Copyright (c) 2023 shadcn | removed in 2.0.0 | the previous component library and semantic colour names; no source from it remains in `registry/` |
| Lucide, https://lucide.dev | ISC | used | interface icons through `lucide-react` (the components import them) |
| Radix Colors, https://www.radix-ui.com/colors | MIT, Copyright (c) 2021 Radix | used | the 31 colour scales (12 steps, light and dark) kept as data in `knowledge/radix-scales.json` for the palette domain and the design-brief generator (nearest hue, contrast check) |
| Radix Primitives, https://www.radix-ui.com | MIT | removed in 2.0.0 | the previous components' behaviour; Astryx supplies it now |
| Simple Icons, https://simpleicons.org | CC0 for the data; brand logos remain trademarks of their owners | removed in 2.0.0 | `BrandIcon` is gone; brand logos come from the owner's file |
| UI UX Pro Max, https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT, Copyright (c) 2024 Next Level Builder | used (Phase E) | the UX, app interface, chart, motion, style, product, landing and reasoning data, filtered to UID's rules in `knowledge/` (colour, fonts, icons and decorative styles are left out; palettes are re-derived as Radix hues) and a search script |
| Impeccable, https://github.com/pbakaus/impeccable | Apache-2.0 | used (Phase F) | the idea of named design commands, a critique rubric and detector rules for generated-looking interfaces. The ten playbooks and the rules are rewritten for UID, not copied; the Apache-2.0 notice and a statement of changes will be added here |
| Taste Skill, https://github.com/Leonxlnx/taste-skill | MIT, Copyright (c) 2026 Leonxlnx | used (Phase F) | rules and the idea of a browser gate (`tools/gate`). Its image, icon and scene library is not used |
| Beautiful UI, https://www.beautifului.dev | MIT, Copyright (c) 2026 Shane Levine | used (Phase D) | the names and purposes of its AI-interface components (Loading State, Thinking, Streaming Text, Approval Card, Tool Chips, Task Rows, Recommendation Card, Context Cards). The site publishes previews only, so UID writes its own specs |

shadcn/ui MIT notice (applies to the items taken from it):

> MIT License. Copyright (c) 2023 shadcn. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
