---
name: heatmap-grid
title: Heatmap grid
source: uid
status: implemented
category: data
description: A table of two categories, such as weekday by hour, where a darker cell means a larger value.
use_for: when a value depends on two categories and the pattern matters more than the exact numbers (busiest hours, error rate by day and region)
not_for: a calendar year of daily activity (use heatmap), a trend over time (use a line chart), more than about 24 columns or 12 rows
files: [registry/ui/heatmap-grid.tsx]
dependencies: [@astryxdesign/core]
registryDependencies: []
exports: [HeatmapGrid]
row: false
---

# Heatmap grid

## Purpose
Shows a number for each pair of two categories and lets the eye find the peaks. Every cell prints its value, so the colour is never the only signal.

## Anatomy
Root `div` (`data-slot="heatmap-grid"`) holding a scrollable region, a real `table` (caption, column headers, row headers, cells `data-slot="heatmap-grid-cell"` with `data-level` 0 to 4) and a legend (`data-slot="heatmap-grid-legend"`).

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `values` | `number[][]` | required | `values[row][column]` |
| `rowLabels`, `columnLabels` | string[] | required | one per row and column |
| `caption` | string | required | shown above and names the region |
| `max` | number | largest value | value of the darkest step |
| `ramp` | `blue`, `shamrock`, `orange`, `pink`, `purple` | `blue` | Astryx data ramp |
| `showValues` | boolean | `true` | print the number in each cell |
| `formatCell` | `({row, column, value}) => string` | "row, column: value" | tooltip and accessible name |
| `onCellClick` | `({row, column, value}) => void` | | makes each cell a button |
| `hideLegend`, `legendLabels` | | shown, "Less"/"More" | |

## States
Rest, hover (tooltip from `title`), focus (when `onCellClick` is set, the cell button), empty (all zero: every cell uses the lightest step).

## Interaction
Read-only by default. With `onCellClick` each cell is a button reached by Tab and activated by Enter or Space. The wide table scrolls inside its own region, which is focusable so the keyboard can scroll it. With `onCellClick` on a touch device (pointer: coarse) every cell is a 44px target and the region scrolls sideways, because 24 columns cannot fit a phone at that size.

## Tokens
Colours `--color-data-<ramp>-1` to `-5`; the text on each cell is black or white, chosen from the theme's real colour by contrast; gap `spacing-0-5`; cell height 1.75rem.

## Accessibility
A `table` with `caption`, `th scope="col"` and `th scope="row"`. The number is printed in every cell, so colour is not the only signal. The text colour is picked for contrast against the actual cell colour (4.5:1 or more with the Astryx blue ramp; check a new ramp). The tooltip is a `title`, which only a pointer sees; with `showValues` the number is visible to everyone.

## Composition
Built from a plain `table` and Astryx data tokens (Astryx has no stable heatmap: its `ChartHeatmapGL` is canvas-based and only published on the canary tag). Put it in a `Card` with a heading.

## Do and don't
- Do keep the caption specific: "Calls answered by weekday and hour".
- Do set `max` when two heatmaps must be compared on the same scale.
- Don't rely on the legend alone; keep `showValues` on unless the grid is too dense to print numbers.
- Don't use it for fewer than about 10 cells; a table or bar chart reads better.
