---
name: audio-player
title: Audio player
source: uid
status: implemented
category: data
description: Play and pause, a seek slider and the elapsed and total time for one recording, with an optional download slot.
use_for: listening to one recorded call or voice sample (call review, voice management, test calls)
not_for: music or video playlists; a recording the viewer may not hear (do not render it); live audio (use the live transcript)
files: [registry/ui/audio-player.tsx]
dependencies: [@astryxdesign/core, lucide-react]
registryDependencies: []
exports: [AudioPlayer]
row: false
---

# Audio player

## Purpose
Astryx has no media player. This block gives one consistent, keyboard and screen-reader operable player for call recordings and voice samples.

## Anatomy
Root `div` (`data-slot="audio-player"`, `role="group"` named by `label`), a native `audio` element (no browser controls), an `IconButton` for play and pause, an Astryx `Slider` for the position, `Text` for elapsed and total time, an optional `downloadSlot`, and an error message (`role="alert"`).

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `src` | string | required | audio file URL |
| `label` | string | required | names the player |
| `labels` | `{ play, pause, seek, unavailable }` | English | control names in the product's language |
| `downloadSlot` | node |  | a download `IconButton` or `Button`; leave out when downloading is not allowed |
| `onPlay` | `() => void` |  | fires when playback starts, for example to write a listened event |

## States
Ready (paused), playing, ended (position returns to 0), loading (the slider is not shown until the duration is known and finite) and failed (play button disabled, no slider, message shown).

## Interaction
Space or Enter on the button toggles play. The slider moves with the arrow keys, Home and End. Dragging the slider seeks. There is no autoplay.

## Tokens
Gaps `spacing-2` and `spacing-3`; the control sizes come from Astryx `IconButton` (`lg`) and `Slider`; text colour for errors `color-text-error`.

## Accessibility
The group is named; the play button changes its name between Play and Pause; the slider has a name and a text value in minutes and seconds; the error is announced. The play button meets the 44px target at `lg`. Nothing moves, so reduced motion needs no case. A screen reader's announcement of the audio itself cannot be tested here.

## Composition
Built on Astryx `IconButton`, `Slider` and `Text`, and `lucide-react` icons. Put it in call review beside the transcript; pass the download control through `downloadSlot` only for roles allowed to download.

## Do and don't
- Do name the player after the call it plays.
- Do write the control names in the user's language.
- Don't autoplay.
- Don't render it for a role that may not hear the recording.
