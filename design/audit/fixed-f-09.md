# f-09: mechanics of the 2026-12-10 audits

One line per finding of `audit-ux.md` and `audit-ui.md`: fixed, not fixed (why), or left for f-10 (layout and content). Proofs are headless Chrome runs on the built `dist` (1440x900 and 390x844 touch), described at the end.

## audit-ux.md

- H1 (case studies with no real figure on home): left for f-10 (content).
- H2 (level never stated): left for f-10 (copy).
- H3 (tiles show no result): left for f-10 (content).
- H4 (Cmd+click on a tile opens in the same tab): fixed / proven. Cmd+click and middle click on a tile, an outline link and "back to top" each open a new tab and leave the page as it was. The tile is Astryx's ClickableCard with a real `href`; it already passed modified clicks to the browser in this build, so nothing in the tile changed; outline, contact and back-to-top links now carry real route addresses, so a new tab lands right.
- H5 (saved PDF named "About"): fixed. Save as PDF sets the title "Napasin Intarayotha · Résumé" before the dialog opens and puts it back after; the tab of `#/resume` and `?section=resume` reads "Résumé · …". A real PDF file: left for f-10 (content).
- H6 (no favicon, no link preview): fixed: an SVG favicon (lime dot on cobalt), `og:title`, `og:description`, `og:image` (`images/og.jpg`), `twitter:card`, `theme-color`. Not fixed: `og:image` is a relative path and links still preview as home, since real paths instead of hash routes are a delivery decision.
- H7 (résumé heading cut under the sticky header): fixed: every section a link lands on clears the header (scroll padding 72px at 1440, 84px at 390).
- H8 (no real screen on home): left for f-10 (owner's decision on covers).
- H9 (three ways of writing "My part", "i" in labels): left for f-10 (copy).
- D1 (Atelier and Services promise a recording that does not exist): left for f-10 (copy).
- D2 (outline click writes `#flow`; reload or share lands on home): fixed / proven. Section links are routes (`#/case/<slug>?section=<id>`), read on load, reload-safe and shareable; the old `#anchor` form is turned into the section route of the page it was followed on.
- D3 (each outline click adds a history entry): fixed / proven: outline, Jump to résumé, contact and back to top replace the address; after three outline clicks one Back leaves the case study.
- D4 ("we" voice, no number, no year): left for f-10 (copy).
- D5 (Back returns to the top of the list): fixed / proven: every history entry keeps its place; Back, Forward and reload return to it; a new page starts at its top.
- D6 (zoom only on an unannounced double tap): fixed: one click, tap, Enter or Space opens the viewer; its caption ends "Double-click or press + to zoom." (touch: "Double-tap to zoom."); each figure shows a small enlarge mark in its corner; Esc and Close return focus to the figure. Zoom itself stays Lightbox's own gesture (double click, pinch, +).
- D7 (no pointer in full-screen video): fixed / proven: ours turns off in full screen and the native pointer shows.
- D8 (no outline at 390): fixed: a sticky "on this page" Button under the header opens the Outline in Astryx's bottom sheet (Popover); picking a section closes it and lands the section under the bar.
- D9 (recording at 342px, fiddly seek): fixed: at 390 Play opens the recording full screen (landscape where allowed; proven headless that full screen opens); the position slider takes its own full-width line. The 20px thumb is Astryx Slider's own size.
- D10 ("no sound" not said): left for f-10 (copy).
- D11 (problem after the answer on VA): left for f-10 (content order).
- D12 (611px cover under the head): left for f-10 (layout).
- C1 (proofs pointing at cases without figures): left for f-10 (content).
- C2 (availability, length, reply time): left for f-10 (copy).
- C3 (address in the card is plain text): left for f-10 (with UI R2, the card's routes).
- C4 ("start a conversation ↓" is 143x20): fixed: a 44px touch target (no layout change).
- C5 (mail body not prefilled): left for f-10 (copy).
- C6 (five proof thumbnails play video): fixed: proofs show the still only.
- N1 (focus not moved to the page's h1): fixed / proven: after a route change focus moves to the shown h1 (the lookup skips the page React keeps hidden while a chunk arrives) without scrolling; back to top does the same.
- N2 (= D2, D3, D5): fixed.
- N3 (`?figure=n` stays after closing; never written): fixed / proven: opening writes `?figure=n` on the viewer's own history entry, closing removes it, and a shared `?figure=` link no longer reopens on reload after closing.
- N4 (`#/work` goes h1 to h3): fixed: a hidden h2 ("Case studies") heads the gallery; the tiles keep their look.
- N5 (title "About" on the résumé address): fixed: "Résumé · Napasin Intarayotha".
- K1 (no I-beam over text): fixed / proven: over selectable text ours hides and the native I-beam shows.
- K2 (tag row of a tile does not open the case): not fixed, not reproduced: on this build every point of the tag row and the space right of it opens the case, on all 8 tiles of `#/work` and all 4 of home at 1440 (hit test and real clicks). The Badges are labels, not links, so nothing there looks separately clickable.
- K3 (no pointer after opening or closing the viewer): fixed: the cursor is re-read and re-hosted on focus moves, so it follows the dialog without a mouse move.
- K4 (stale "View case" after a wheel scroll): fixed: re-read from the element under the pointer on scroll and on route change.
- K5 (hover zoom runs under reduced motion): fixed / proven.
- K6 (cover videos loop with no pause): fixed: a cover plays once when it first comes on screen and rests on its last frame; hover or focus plays it again. Not fixed: one run is 6 s, a second over WCAG's 5 s; shorter clips are an asset change for f-10.
- T1 (touch targets under 44px): fixed for every standalone text link named in the audit (hero links, all work, tags with 12px between them, all work on the case head and the project page, Jump to résumé, start a conversation, footer address, LinkedIn, GitHub, back to top, the résumé's project links), by an invisible 44px area; nothing moves. Not fixed: Selector options (36px) and the Slider thumb (20px) are Astryx's own sizes.
- P1 (all eight cover videos load on `#/work`): fixed / proven. Cause: the video loaded when "within half a screen" and the masonry, packed after paint, first drew every tile near the top. Now a cover's still and video are fetched only when its frame is on screen.
- P2 (hidden full-size figures loaded on arrival): fixed / proven: the viewer (its own chunk) and its full-size file are fetched only when a figure is first opened.
- P3 (CLS 0.14 on `#/work` at 1440): fixed / proven: 0.029. The masonry packs before the first paint and keeps each tile's column when it measures again after the font arrives.
- P4 (blank page until the script): fixed: a static frame in the ground colour with the name in index.html (and while a page's chunk arrives); About, case studies, the project page, Services, the state page and the viewer are split out of the first chunk (first chunk 410 KB to 325 KB gzipped). Not fixed: prerendering, a delivery decision.
- P5 (heavy files): fixed in part: home's portrait is a 240px file (27 KB instead of 94 KB). The PNG screenshots and the heavy nursing cover: left for f-10 (assets).
- Reading, could (dark by default for a light system): not fixed: dark by default is the owner's decision (2026-12-09).
- Console errors and failed requests: none found on any route at either width, before or after.

## audit-ui.md (layout and look)

- S1, S2, S3, S4, S5, S6, S7, S8: left for f-10.
- Home H1, H2, H3 (the Carousel arrow over the first cover at 390), H4, H5: left for f-10.
- Work W1, W2, W3, W4: left for f-10.
- Case C1, C2, C3, C4, C5 (the lime "Tap to enlarge"): left for f-10.
- Clinic K1, K2, K3, K4: left for f-10.
- PresScribe P1, P2, P3, P4, P5: left for f-10.
- VA / NRV V1, V2: left for f-10; V3 is no action.
- Atelier A1: left for f-10.
- Project J1, J2: left for f-10.
- About B1, B2, B3, B4: left for f-10.
- Services R1, R2, R3: left for f-10.
- Owner O1: left for f-10; O2 is no action.
- Not found N1: left for f-10.

## Load, first visit, built `dist`, cold cache

Requests, bytes as served (with text gzipped as a host would), video, images, JS + CSS + HTML gzipped, CLS after 4 s.

| Page, width | Before | After |
|---|---|---|
| `#/` 1440 | 17 req, 4,280 KB (2,950 KB), video 2,045 KB in 5, images 312 KB, text 465 KB gz, CLS 0 | 16 req, 3,531 KB (2,387 KB), video 1,671 KB in 4, images 203 KB, text 384 KB gz, CLS 0 |
| `#/` 390 | 11 req, 2,809 KB (1,479 KB), video 691 KB in 2, images 194 KB, text 465 KB gz, CLS 0 | 12 req, 2,477 KB (1,332 KB), video 691 KB in 2, images 128 KB, text 384 KB gz, CLS 0 |
| `#/work` 1440 | 22 req, 5,506 KB (4,176 KB), video 3,239 KB in 8, images 343 KB, text 465 KB gz, CLS 0.649 (audit: 0.14) | 13 req, 2,866 KB (1,721 KB), video 1,064 KB in 3, images 144 KB, text 384 KB gz, CLS 0.029 |
| `#/work` 390 | 17 req, 3,560 KB (2,231 KB), video 1,293 KB in 3, images 343 KB, text 465 KB gz, CLS 0 | 11 req, 2,449 KB (1,305 KB), video 691 KB in 2, images 101 KB, text 384 KB gz, CLS 0 |

What is left is what is on screen: the four home covers at 1440 are all in the first screen. The first chunk is still 1 MB as written (325 KB gzipped), mostly Astryx's own motion, layer and gesture code that the shell needs.

## How the main fixes were proven

Headless Chrome on the built `dist` (scripts in the session's scratchpad, not in the repo):

- Section link reload: three outline clicks on `#/case/clinic-from-zero` write `?section=…` with history.length unchanged; after a reload, and in a fresh context opening the copied address, the section's heading sits at 72px with focus on it; one Back then leaves the case study. Smoke steps in C-02, C-04 and C-00 repeat this (click, `at`, `reload`, `inview`).
- Back restores scroll: `#/work` wheel-scrolled to 900, a tile opened (lands at 0, focus on its h1), scrolled to 1,500, Back lands at 900, Forward at 1,500, a reload at 900; three runs in a row. Smoke step in C-01 (`scroll`, `back`, `scrollY`).
- Covers fetched lazily: on `#/work` at 1440 the five covers below the fold keep a blank still (no request) and no video; scrolling fetches theirs; request lists in the table above.
- Figure on one click: one click opens the viewer and writes `?figure=n`; no `-full` file fetched before; Esc and Close each leave focus inside the figure; Enter on it opens again.
- Cmd+click: a tile, an outline link and back to top each open one new tab at the right address and leave the page unchanged; middle click on a tile the same.
- Also: cursor over a tile in the pill state, over running text off (native I-beam), off after leaving the window and in full screen; captions toggled from the keyboard; reduced motion: no cover video, no hover zoom, back to top instant; no sideways scroll, one h1 and a title on nine routes at 390; no console error or failed request.

Not proven: a real phone (landscape lock, the sheet's feel), Safari and Firefox, a screen reader.
