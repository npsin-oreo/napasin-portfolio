---
name: sentiment-timeline
title: Sentiment timeline
source: uid
status: implemented
category: data
description: Sentiment along one call as buttons with an icon and a word, each moving the transcript to its start, with the same segments listed as text.
use_for: showing how the mood of one call changed over time and jumping to a stretch (call review)
not_for: a count or share by category (use a table with ProgressBar); a heatmap of values (use heatmap-grid); many calls at once
files: [registry/ui/sentiment-timeline.tsx]
dependencies: [lucide-react]
registryDependencies: []
exports: [SentimentTimeline]
row: false
---

# Sentiment timeline

## Purpose
Lets a reviewer see where in a call the sentiment turned negative and jump to that moment in the transcript.

## Anatomy
Root `div` (`data-slot="sentiment-timeline"`, `role="group"` named by `label`), a row of segment buttons (icon and word, sized by duration, at least 44px wide), and a list of the same segments as text buttons.

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `segments` | `{ id, start, end, sentiment }[]` | required | seconds; sentiment is `positive`, `neutral` or `negative` |
| `duration` | number | required | call length in seconds |
| `onSeek` | `(seconds) => void` | required | called with the segment start |
| `label` | string | required | names the chart |
| `sentimentLabels` | record of three words | required | the word for each sentiment |
| `activeId` | string |  | segment under the playhead |

## States
Rest, focus (browser focus ring), active (a heavier border and `aria-current`), and empty (no segments: nothing is drawn).

## Interaction
Click, tap or Enter and Space on a segment or on a list item calls `onSeek` with the segment start. Tab moves between segments in time order.

## Tokens
Border `color-border`, active border `color-text-primary`, fill `color-background-surface` or `color-background-muted` for negative, radius `radius-inner`, gaps `spacing-1` and `spacing-0-5`.

## Accessibility
Each segment is a button named with the sentiment word and the time range. A sentiment is shown by an icon and a word, never by colour alone. The text list is an equivalent for anyone who cannot use the chart. Targets are 44px or larger.

## Composition
Uses `lucide-react` icons. Put it above the transcript in call review and let `onSeek` scroll the transcript; keep it separate from `heatmap-grid`, which has no time axis.

## Do and don't
- Do always show the word with the icon.
- Do keep the text list.
- Don't use colour as the only cue.
- Don't use it for categories without a time axis.
