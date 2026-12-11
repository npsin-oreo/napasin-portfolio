---
name: allocation-bar
title: Allocation bar
source: uid
status: implemented
category: data
description: One track split into the Inbound and Outbound shares of a maximum, with the numbers as text and test usage drawn outside the maximum.
use_for: showing how a cap (for example Max concurrent calls) is shared between two uses, and what is used outside it
not_for: progress toward a goal (use ProgressBar); more than two shares or a trend over time (use a table or a chart)
files: [registry/ui/allocation-bar.tsx]
dependencies: []
registryDependencies: []
exports: [AllocationBar]
row: false
---

# Allocation bar

## Purpose
Shows one capacity split in two, so an admin sees at a glance how much of Max goes to inbound and outbound calls and what test calls use on top.

## Anatomy
Root `div` (`data-slot="allocation-bar"`, `role="group"` named with all values), a decorative track with an inbound segment and a dashed-outline outbound segment (hidden from assistive technology), a definition list with the label and value of each share and of Max, a line for test usage, and an over-maximum message (`role="alert"`).

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `max` | number | required | the cap; above 0 |
| `inbound`, `outbound` | number | required | the two shares |
| `test` | number |  | capacity used by test calls; not part of Max; drawn on its own line |
| `labels` | `{ inbound, outbound, max, test?, overMax? }` | required | names in the product's language |
| `formatValue` | `(n) => string` | plain number | how a number is written |

## States
Within Max, over Max (the message appears; the bar fills to Max), and empty (all shares 0).

## Interaction
None. It is a display; the values change in a form next to it.

## Tokens
Track `color-background-muted` with a `color-border` edge, inbound `color-accent`, outbound a dashed outline of the same colour on `color-background-surface`, radius `radius-inner`, gaps `spacing-1`, `spacing-2`, `spacing-4`.

## Accessibility
A share is never told by colour alone: the outbound segment has a dashed outline (inbound is solid) and every value is text beside the bar. The group has an accessible name that lists all the values, and the bar itself is hidden from assistive technology so nothing is read twice. Over Max is announced.

## Composition
Self-contained, no Astryx dependency. Put it in the Inbound settings and Usage screens next to the number fields that set the shares.

## Do and don't
- Do show the numbers as text.
- Do draw test usage outside Max.
- Don't use it for progress.
- Don't stack more than two shares in one bar.
