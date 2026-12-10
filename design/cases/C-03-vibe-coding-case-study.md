# C-03 Open what was built: a Vibe coding case study

| | |
|---|---|
| Does | A reader of a Vibe coding case study opens the thing that was built (live, or as a recording) and sees which part the agents did and which part the designer did by hand |
| Role | Hiring manager, freelance client |
| Covers | AC-06; AC-03 and AC-04 through the C-02 template |
| Priority | must |
| Size | S |

The page is the C-02 case study with one added block, placed right after the cover, on the ground, in the Studio look (`design/direction.md`; it wins where this file disagrees). It applies to every case study whose discipline is Vibe coding, the owner's experiments: Designing How Design Works (Atelier), Designing With an AI Partner (Studio 44), A Prototype the Developers Can Run (Virtual Agent), NRV Knowledge, and later this portfolio (`board.md` → Content inventory).

## Flow

1. Reader opens a Vibe coding case study → C-02 head and cover, then the "What was built" block: one sentence on the artefact, "Open the prototype" (live) and/or "Watch the recording" with its length · Vibe case / populated
2. Reader picks "Open the prototype" → it opens in a new tab; the case study stays where it was · Vibe case / populated
3. Reader picks "Watch the recording" → the video loads (its poster kept, the play control shows it is loading), then plays in place with controls and captions; nothing loads or plays before this · Vibe case / recording loading, then recording playing
4. Reader reads on → two lists side by side (stacked at 390): what the agents did, what I did by hand; then the setup: which agents, which checks, what the owner decided at each check · Vibe case / populated
5. Reader reaches the end → as C-02 step 4 (more from the project, next, contact)

Ends: the reader has seen the built thing working and knows which part was the designer's.
Fails: the recording does not load → its frame shows the caption and a link to the file, the live link stays (Vibe case / recording failed). The live prototype is down → the reader meets the other site's error in its own tab; the recording on this page still works.

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Vibe case | `#/case/<slug>` | populated | C-02 head and cover; What was built: one-line, live link, the recording's poster (the cover's still) with its length and what to watch for; one plain sentence on what an agent is here; what the agents did / what I did by hand (side by side at 1440, stacked at 390); the setup; then the body |
| | `#/case/<slug>` | recording loading | poster kept, the play control marked as loading |
| | `#/case/<slug>` | recording playing | the video playing in place, controls, captions on |
| | `#/case/<slug>` | recording only | no live link; one line saying why it is not open (made for an employer, or a desktop app) |
| | `#/case/<slug>` | live only | no recording; the live link with "best on a desktop" where the prototype is not built for 390 |
| | `#/case/<slug>` | recording failed | caption kept, a link to open the file, live link if any still offered |

## Rules

- R1 A Vibe coding case study shows a live link, a recording, or the slot "recording to come" until its recording exists (owner 2026-12-10); a missing recording never holds it back (C-06 lists it under to come).
- R2 "What the agents did" and "What I did by hand" are both required and both name concrete things (a screen, a check, a decision), never a share in percent.
- R3 A live link opens in a new tab and shows dummy data only. A prototype made for a client or employer is shown by recording unless the owner marks it cleared. The Virtual Agent prototype and Studio 44 are recording only (decisions 2026-12-09); Studio 44's recording and screens show no name, face or clip of the friend, who has agreed.
- R4 The recording never autoplays and never loads before the reader asks (C-00 R7); it has captions and a stated length.
- R5 The agent team is called Atelier everywhere (decision 2026-12-09), including screenshots, file paths shown in figures and the recording. No figure shows the workspace folder name.
- R6 Facts about the team (number of agents, number of checks, owner checks, runs) come from the facts list like any other fact (F-12, F-29). No cost-per-run or other money figure appears (decision 2026-12-09).
- R7 NRV Knowledge is about "a restaurant chain"; its recording and screens are reshot with the client's name and brand removed (decision 2026-12-09).

## Copy

| Key | Text | Where |
|---|---|---|
| C03.built.agent | Here, an agent is an AI assistant given one job. | block "What was built", one plain sentence under the one-line, above the two lists; same on every Vibe case |
| C03.rec.label | Recording | accessible name of the recording's frame (group) |
| C03.rec.play | Watch the recording | play control on the poster, visible text and name; nothing loads or plays before it is pressed (R4); the smoke clicks this text |
| C03.rec.length | {length} | beside the play control, as m:ss, for example "1:45"; always shown (R4) |
| C03.rec.captions | captions on | after the length, a small label, shown when the file has captions |
| C03.rec.watch.atelier | Watch for: a brief turning into a plan, then a built case and its review. | line under the poster on Atelier; one line of what to look for |
| C03.rec.watch.studio-44 | Watch for: a clip going from raw file to the review of kept and dropped sentences. | line under the poster on Studio 44 |
| C03.rec.watch.va-prototype | Watch for: a flow drawn, a test call, a campaign sent for approval. | line under the poster on the Virtual Agent prototype |
| C03.rec.watch.nrv-knowledge | Watch for: a question, its answer with sources, then the dashboard. | line under the poster on NRV Knowledge |
| C03.rec.poster.alt | Still from the recording. Press play to watch. | alt text of the poster; the recording's own description is the figure's alt in the content source, not repeated |
| C03.rec.video.aria | Recording: {title} | accessible name of the video element once it plays |
| C03.rec.loading | Loading the recording | name of the play control while the file loads (poster kept, spinner on the control); read aloud once |
| C03.rec.pause | Pause | play control while the video plays |
| C03.rec.resume | Play | the same control while paused |
| C03.rec.captions.track | English | label of the captions track |
| C03.rec.failed.title | The recording did not load | frame of Vibe case / recording failed, in place of the video; the caption stays under it |
| C03.rec.failed.line | Check your connection and try again, or open the file. | under that title |
| C03.rec.failed.retry | Try again | button in the failed frame; loads once more |
| C03.rec.failed.file | Open the recording file | link in the failed frame to the MP4, in a new tab |
| C03.rec.tocome | recording to come | slot label while no file exists: reuses C00.slot.image with what = "recording", read as C00.slot.aria; no play control and no length shown |
| C03.only.employer | Shown as a recording only: the platform is an employer’s product. | one line in the block, Virtual Agent prototype (recording only); replaces the live link |
| C03.only.client | Shown as a recording only: it was made for a restaurant chain. | one line in the block, NRV Knowledge |
| C03.only.desktop | Shown as a recording only: it is a desktop app. | one line in the block, Studio 44 |
| C03.live.link | Open the prototype | underlined text link, Vibe case / populated and live only; opens a new tab; offered on no case today (Atelier has none) |
| C03.live.aria | Open the prototype: {title} (opens in a new tab) | accessible name of the live link |
| C03.live.dummy | Dummy data only. | small line after the live link |
| C03.live.desktop | Best on a desktop. | small line after the live link where the prototype is not built for 390 |
| C03.split.label | Who did what | accessible name of the group that holds the two lists; the two headings are the content's "What the agents did" and "What I did by hand" |
| C03.rec.seek | Position in the recording | accessible name of the position slider while the recording plays |
| C03.rec.fullscreen | Full screen | icon button beside the position while the recording plays |
| C03.state.label | (state) recording player | label of the state page `#/state/recording`, test clip only |
| C03.state.title | Recording player, test clip | heading and tab title of the state page |
| C03.state.caption | A six-second test clip to show the player. It is not from any case study. | caption of the test clip on the state page |
| C03.state.watch | Watch for: the lime mark going round the desk. | watch line of the test clip on the state page |

## Smoke

```json smoke
[
  { "goto": "#/case/atelier" },
  { "see": "What the agents did" },
  { "see": "What I did by hand" },
  { "see": "recording to come" },
  { "see": "My part" },
  { "goto": "#/state/recording" },
  { "click": "Watch the recording" },
  { "see": "Pause" },
  { "click": "Pause" },
  { "see": "Play" },
  { "goto": "#/state/recording?show=failed" },
  { "see": "The recording did not load" },
  { "see": "Open the recording file" }
]
```

## Assumptions

- The Atelier case study takes the owner's card title "Designing How Design Works" (Vibe coding · Design practice · Operations) and stays `must`: it is the only experiment whose evidence is all in a repo.
- "Designing With an AI Partner" is Studio 44 (owner 2026-12-09).
- The Virtual Agent prototype and NRV Knowledge stay as their own `should` experiments (owner 2026-12-09); their bodies are written in the first build so the experiments band and the Vibe coding filter show what the owner passed at check 2.
- The recordings of 7, 9, 10 and 11 are made by COMMAND from the product repos during `/build`, with the workspace name, the friend (Studio 44) and the client's brand (NRV) removed, and checked for them before they count (C-06). They are not owed by the owner. Closed by the owner 2026-12-10: until a recording exists the case study is public with "recording to come"; a missing recording is never owed and never holds it back (C-06 lists it under to come).
- A recording is an MP4 with captions, at most about 2 minutes and 10 MB; its poster is the cover's still.
- The Atelier setup names agents and checks without counts until F-12 is settled. Run counts and time may be shown, from F-29.
- idea-to-release (open source) appears inside the Atelier case study as where the team came from, not as its own case study.
- The block sits after the cover so the reader can see the thing before reading about it. For Atelier, what was built is a way of working: the block's one-line says so and its recording is a run from brief to review; "Open the prototype" is not offered.
- The block takes the Studio shapes: no borders, the two lists divided by space, the links as underlined text (no filled button).

- Copy (uwd): no recording is made yet, so for the prototype the four experiments stay public with their recording shown as "recording to come" (C03.rec.tocome); when a recording arrives it replaces the slot, and "Watch the recording" and the length appear then. The smoke step "Watch the recording" only passes once a recording exists.
- Copy: the two split headings, the figures' alt and captions, and the setup are in the content source and not rows here; the va-prototype and nrv-knowledge bodies already say "recording only" in a paragraph, so C03.only.* would repeat it: uid shows one of the two, uwd may then drop the body sentence.
- Copy: the live-link rows are written for when a live case exists (none today) and are not bound before then.
- uid: no recording exists, so the smoke's "Watch the recording" runs on the state page `#/state/recording` (not linked from the site), which plays a six-second test clip made from the Atelier cover with ffmpeg (`public/fixtures/`); no case study shows it. On `#/case/atelier` the smoke sees "recording to come" instead.
- uid: Astryx has no in-place player (Lightbox plays video only full-screen), so the frame is the native video element with Astryx controls: Button (play, its own loading state, pause), Slider (position), IconButton (full screen); captions from the file's WebVTT track, on by default. A recording is turned on by giving `file`, `length` and `captions` in `src/content/vibe.ts`.
- uid: the pair "what the agents did / what I did by hand" is moved up to follow "What was built" on every Vibe case (the bodies had a problem section between), with C03.built.agent above it; each list keeps its own number and heading so the outline reaches both.
- uid: on Studio 44, VA and NRV the body's "shown as a recording" sentence is not shown; the C03.only line under the recording says it once. The "watch for" line shows only once a file exists (it is about what plays).
- uid: "live only" (C03.live.*) is built and shown only on the state page (`?show=live`, dummy address), since no case has a live link.
- f-01: the play control is a secondary Button like Pause, no lime fill (written into direction.md); the pair's agent definition is left out when the body already says what an agent is (Atelier).
- f-02 (owner 2026-12-10): the VA prototype case study no longer mentions the logo or logomark; "Made the brand" became "Gave the interface its voice" (the voice only), so the two by-hand lists stay five and five. [draft]


## Review notes

### flow-checker
- flow-checker · should · the assumption has the agent-team case say "7 agents, 2 checks, 3 owner checks", but that is F-12, unsettled and left out of cases 3 and 15 by `board.md`; step 4's "setup: which agents, which checks, what the owner decided at each check" then has nothing to show · keep the setup as names of agents and checks (no counts) until F-12 is settled, and drop the numbers from the assumption
- flow-checker · should · there is a "recording only" state but no "live only" state (a case with a live link and no recording); the block's layout and the smoke assume a recording · add Vibe case / live only, or require a recording for every Vibe coding case study in R1
- flow-checker · should · "recording playing" has no state for the video loading after the reader presses play (R4 says it loads only then) · add Vibe case / recording loading: poster frame kept, a spinner on the play control
- flow-checker · should · R5 bans the workspace name in figures, but the `repo` figures of cases 3, 6, 13, 14, 15 (board, case file, review shot, run recording) are shot from a workspace whose folder, title and paths carry it, and no step checks them · add a rule: every repo figure and recording is checked for the word, the folder path and the client brand before it counts as supplied in C-06

### uax (synthetic)

- uax (synthetic) · hiring manager, phone · taps "Open the prototype" and gets a desktop-only prototype in a new tab, unusable at 390 · plan lacks a rule for phone: recording first, live link marked "best on desktop", or a note on each live link (hypothesis, matters: high)
- uax (synthetic) · freelance client, on a recording-only case (VA, Studio 44, NRV) · looks for something to click, sees "Watch the recording" and the one line saying why it is not open; wonders whether it exists at all · the recording-only state is a line of text; plan lacks a poster frame, length and what to look for in the recording so the visitor commits to watching (hypothesis, matters: medium)
- uax (synthetic) · hiring manager at a desk with sound off · presses play, recording has captions "on" but no state for loading, buffering or fullscreen at 390; unknown file size on mobile data · "recording playing" is the only video state besides failed; loading and fullscreen are missing (hypothesis, matters: medium)
- uax (synthetic) · freelance client · reads "What the agents did" and does not know what an agent is or what "by hand" is set against · plan lacks one plain sentence of definition above the two lists, for readers outside the field (hypothesis, matters: medium)
- uax (synthetic) · hiring manager · on the va-prototype case (employer's product, shown by recording) wants to see the platform's real screens and finds the recording; no sign that the employer has agreed · the plan keeps "cleared" only in an assumption; no state or owed item says the recording has been cleared (see C-06) (hypothesis, matters: high)
- uax (synthetic) · hiring manager reading the agent-team case · the block "What was built" comes right after the first screen, but for the agent-team and this-portfolio cases what was built is a process, not a clickable thing; "Open the prototype" has no target · R1 needs a link or recording, yet the first one is a recording of a run, whose point is the process; the block's title and buttons are not adapted (hypothesis, matters: low)

### ui-critic
- ui-critic · should · state_recording--1440 · "Watch the recording" is a filled lime button, the only filled button on the site, while direction.md says no filled button in the main views; after a press it turns into an outlined "Pause", so the same control changes kind between states · keep the lime fill (it is the one action of the block, and lime with dark ink is allowed) and write it into direction.md as the one exception, or make play a secondary Button like Pause and Try again · pages/Vibe.tsx:199
- ui-critic · should · state_recording_show_playing--1440, --390 · the captions are drawn in the browser's default sans on a black box, a second face on a site with one face, and at 1440 they are larger than the page's h2 · style the cue (::cue) in Bricolage at the body size with the overlay grey behind it · pages/site.css
- ui-critic · should · state_recording*--1440 · the video's own ground is a shade off the mat, so two vertical bands show left and right of the picture on the poster and while playing · encode the clip on the mat's raised grey, or set the video's background to the mat colour so the pillarbox disappears · public/fixtures, pages/Vibe.tsx
- ui-critic · should · state_recording_show_failed--1440 · the failed frame has a 1px outline that the poster, the slots and the figure mats do not; next to them it reads as another component · drop the outline so the frame is the raised Card like every other figure · pages/Vibe.tsx
- ui-critic · should · case_va_prototype--1440 · under the slot two small grey lines stack as if both were captions ("The prototype at work…" and "Shown as a recording only…"), so the reason it is not live reads as a caption · set C03.only as its own line in the block at body size, above the one-line, and keep only the caption under the slot · pages/Vibe.tsx
- ui-critic · should · case_atelier--1440, --390 · "Here, an agent is an AI assistant given one job." sits alone in secondary ink between the roles and the pair, and on Atelier it repeats the paragraph above ("Each agent is an AI assistant with one job") · on Atelier drop C03.built.agent; on the others put it directly under the one-line, not as a floating line before the pair · pages/Vibe.tsx
- ui-critic · should · case_atelier--390 · Proximity: the gap from the Atelier paragraph to the first role (about 16px) is smaller than the gap between roles (about 40px), so "Lead designer" reads as part of the paragraph · open the roles with the same gap as between two groups, or a label "(the team)" · pages/Vibe.tsx

## Feedback
