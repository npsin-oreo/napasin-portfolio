# Component index

UID's own blocks on top of Astryx (for Astryx components use `npx astryx component --list`). Generated from `components/*.md` by `npm run ds:build`. Do not edit. Pick by **intent**, never by name search. A component marked `spec` is documented but has no code yet.

## Forms

| Key | Exports | Use for | Not for | Source | Status |
|---|---|---|---|---|---|
| `ui/otp-input` | OtpInput | entering an SMS, email or authenticator code of a known length (MFA, sign-in, confirming a phone number) | ordinary text or numbers, passwords, a code of unknown length (use input) | uid | implemented |

## Data

| Key | Exports | Use for | Not for | Source | Status |
|---|---|---|---|---|---|
| `ui/allocation-bar` | AllocationBar | showing how a cap (for example Max concurrent calls) is shared between two uses, and what is used outside it | progress toward a goal (use ProgressBar); more than two shares or a trend over time (use a table or a chart) | uid | implemented |
| `ui/audio-player` | AudioPlayer | listening to one recorded call or voice sample (call review, voice management, test calls) | music or video playlists; a recording the viewer may not hear (do not render it); live audio (use the live transcript) | uid | implemented |
| `ui/heatmap-grid` | HeatmapGrid | when a value depends on two categories and the pattern matters more than the exact numbers (busiest hours, error rate by day and region) | a calendar year of daily activity (use heatmap), a trend over time (use a line chart), more than about 24 columns or 12 rows | uid | implemented |
| `ui/masked-value` | MaskedValue | showing a personal value the viewer is not allowed to see in full (call lists, call review, user lists, exports) | a value anyone may see in full (use text); a value that is secret for everyone, like a password (do not show it at all); redacting words inside a sentence (use ChatTokenizedText) | uid | implemented |
| `ui/sentiment-timeline` | SentimentTimeline | showing how the mood of one call changed over time and jumping to a stretch (call review) | a count or share by category (use a table with ProgressBar); a heatmap of values (use heatmap-grid); many calls at once | uid | implemented |
