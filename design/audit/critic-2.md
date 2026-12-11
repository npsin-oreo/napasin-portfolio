# UI review 2: napasin-portfolio, main, 2026-12-11

Fresh shots of `main` after f-09 and f-10, built `dist`, in `design/review/critic-2/` (git-ignored): 1440 and 390 dark for home, work, the eight case studies, `#/project/presscribe`, About and Services; 1440 light for home, Designing a Clinic from Zero and About. Judged against `design/direction.md` and `design/review/direction/chosen/`. Owner decisions not reopened: the cobalt field, lime display text on it, the covers' look, dark by default, Bricolage, Badges for tags. Astryx audit: 0 hand-drawn structures, 0 class names, allow list unchanged.

Marks: **must** = a designer would not ship it. **should** = clearly better fixed. **could** = polish.

## The top 10 of the first audit

| # | Finding (audit-ui.md) | Now | What is seen |
|---|---|---|---|
| 1 | S1 / A1 / P3 / K1: "to come" slots the biggest thing on the page | fixed | Both remaining slots (clinic, PresScribe) are 640 × 200 bands, no caption, smaller than every picture on the page. Atelier opens on real work. See G1 for the slots on a live site. |
| 2 | P1: Nursing shown twice in a row | fixed | PresScribe: "More from PresScribe" (Nursing), then Next is A Smarter Symptom Checker. |
| 3 | S2: 610px cover under the head | fixed | The cover is at the 640 measure after lead, result and credits on all eight. |
| 4 | P2: "App Store and Google Play" as a stat | fixed | Two stats and a white line. New: the two stats sit on the left half of a full-nine panel and the right 40 % is empty cobalt (P-1). |
| 5 | S4 / V1 / K3: one mat rule, recordings on mats, crop the scrim | partly | One mat everywhere, recordings on it, no letterbox. But the cropped dispensing dialog is now a small file stretched and soft (K-1), and the nursing picture is a raw Figma canvas (N-1). |
| 6 | C1: one left edge, even credits | partly | Head, lead, credits and cover share x = 398. The credits are still uneven: "My part" is a five-line paragraph squeezed into a third, and "Skills" falls alone into a second row on five studies (C-1). |
| 7 | S6: the three equal columns ending every section | partly | Fewer three-up rows, but the repetition moved: the vibe-coding studies now run four "bold lead + grey sentence" lists in a row, and the cobalt numbered panel is on four studies (C-3, C-4). |
| 8 | S3: covers vary in scale and camera | not | Out of scope (owner's covers). Index still reads as one picture eight times. |
| 9 | R1 / R2: Services How I work, bordered card | fixed | Same cobalt band as About on the 3 + 9 split; the card has no border and one address plus Copy email. |
| 10 | S5: caption line height, one recording caption | not | Measured: `figcaption.np-caption` is 17px with line-height 1.4 (23.8px), the text inside is 13px, so a wrapped caption still has lines 24px apart (G2). The recording caption is one paragraph, but 980px wide and three lines at the full nine. |

Also checked from the rest of the first audit: H1, H2, H3, W1, W2, W3, C2, C3, C5, K1, K2, P5, V2, J1, B1, B2, B3, B4, R3, N1 fixed as seen. W4 partly ("show" is lower case but still the bold white field label, not the note style). C4 not (the "QA" Q tail still reads as an underline; accepted as the typeface). S8 better than asked: "atelier" is ink in light now.

## Site-wide and shared

| # | Mark | Where, width | What is seen | Fix |
|---|---|---|---|---|
| G1 | should | clinic, PresScribe, 1440 and 390 | The site is live, and two grey bands still say "image to come". On PresScribe it is one of only two pictures on the page and sits right under the four delivery contexts, so it reads as the missing picture of that list. The direction's own rule says a study with no picture for a place leaves the place out. | Ask the owner to drop both slots now that the site is public (the owner decided to keep them on 2026-12-09, before it was live). Until then no change. |
| G2 | should | every figure caption, 1440 and 390 | A wrapped caption has about 24px between its 13px lines, so two lines still read as two loose captions (S5 not landed). | Put the note size on the figcaption itself, so line-height 1.4 resolves to about 18px: `site.css:391`. |
| G3 | should | recording captions (VA, NRV, Studio 44), 1440 | The caption runs across the full nine (about 980px) for two to three lines at 13px, with "Watch for" in white inside a grey sentence. The longest line of small text on the site. | Hold every caption to the 640 measure; full-nine pictures keep a 640 caption under their left edge. |
| G4 | should | every openable figure, 1440 and 390 | The enlarge mark (28px dark square, 24px in) sits on the picture and lands on the app's own controls: on the exam-room screen it covers the top-right button, on VA it sits on the toolbar, on the nine-screen strip on the last phone. It reads as part of the screenshot UI. | Put the mark in the mat, outside the picture (top-right corner of the 16px inset), or show it only on focus and touch: `site.css:353`, `shared.tsx:173`. |
| G5 | could | case studies at 390 | "on this page" sits 16px under the cobalt head and about 130px above the lead, so it belongs to the head, not to the page. Its sheet opens almost full height for seven links and is 60 % empty. | Equal space above and below the control (or 24 / 24). Sheet height to its content if Astryx Popover allows it; leave it if that is its anatomy. |

## Home `#/`

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| H-1 | must | 1440, 390 | The strip of four works is headed "PresScribe: 30,000+ cases documented in 40+ hospitals." at 20px, above a strip whose first tile is the clinic. The same figure repeats under the second tile. One work's result reads as the title of all four, and the first screen says it twice. | Keep the section label "(works) 04" alone, as on the chosen key screen, and let the PresScribe tile carry its result line. Or make the line about all four work ("Healthcare products in daily use, from one clinic to 40+ hospitals") [copy]: `Home.tsx:84`. |
| H-2 | should | 1440 | The side column is now portrait, status, "(now) …, 2022 to / present", the level line on two lines, the sentence and two links: about 410px tall next to a headline of 190px, so a 220px empty block sits under the headline. "present" and "to product and service." hang alone on second lines. | Portrait to the left of status, now and level (one row, as in the chosen screen), so the column ends near the headline's last line. Shorten "now" to one line ("uxui designer, looloo technology, since 2022") [copy]: `Home.tsx:57-70`. |
| H-3 | should | 390 | The first screen (844) is headline, portrait at 96 alone on the left of a 342 column, then five lines of notes; the first cover starts at about 850, so no work shows on arrival. | Portrait beside the status lines at 390 too (a 72 to 96px thumb with the notes on its right), which brings the strip's heading into the first screen. |
| H-4 | could | 1440 | "all work" sits under the strip at the left, "all experiments" at the top right of its section. Two places for the same kind of link. | Put both at the end of their section, left. |

## Work index `#/work`

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| W-1 | could | 390 | The Selector label "show" is lower case now but still bold, white and bigger than every other label (W4 partly). | The label in the note style, secondary ink, if Astryx Selector's label accepts the note type; else leave it. |

The grid is clean: two leads then two rows of three, one edge, no ragged end. It now matches the direction.

## Case studies, shared anatomy

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| C-1 | should | 1440 | Credits: "My part" is a sentence of four to five lines set in a third of the nine, beside one-word facts; on PresScribe, Nursing, Atelier, VA, NRV "Skills" drops alone into a second row with two empty cells beside it. The block looks unfinished on every study. | "My part" as its own line at the 640 measure above the facts (it is a sentence, not a fact); the facts in one row of three or four short items; Skills in the same row or under My part: `Case.tsx:114-127`. |
| C-2 | should | 1440 | The 4 : 5 split (clinic "Hierarchy follows frequency", Services "Ways to work together") starts its text column at x = 846, an edge used by nothing else on the page, and runs it to 1376, past the measure the body holds. | Text column on the body grid's line (the 640 measure starts at 398; put the title on 398 and the text on the column line at 718 or the pair's 899). |
| C-3 | should | 1440, Atelier, VA, NRV, Studio 44 | Each vibe-coding study now runs "What the agents did" (five run-in items), "What I did by hand" (five), "limits" (run-in, two columns) and "What I learned" (run-in): four lists of bold lead + grey sentence in a row, the same skeleton on four pages. It is the S6 pattern in a new form. | Keep the run-in for one list per page. Make "What I did by hand" the numbered row or a pair against "What the agents did" (two columns: agents / me), and "limits" a plain paragraph. |
| C-4 | should | 1440, clinic, Atelier, symptom checker, Nursing | The cobalt numbered panel (1–4 or 1–5 in lime) is now on four studies; on the symptom checker each of five columns holds a seven-line paragraph, a wall of light-blue text on cobalt. The direction gives the panel to "the stations of a result". | Keep cobalt for the clinic's stations (a result). Elsewhere set process steps on the ground as a numbered row, and cut each step to one line. |

## Designing a Clinic from Zero

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| K-1 | must | 1440 at 2x, 390 | The dispensing dialog, the nurse's journey and the triangle are soft: the files are 316, 444 and 542px wide and are shown at 454, 436 and 608px, so on a 2x screen they are stretched three times. The dialog is visibly blurred next to the sharp exam-room screen below it. This is the study the direction names as the most seen. | Export the three from Figma at 2x or more (at least 1200px wide), same crops: `content/site.ts:240, 264, 265`. |
| K-2 | could | 1440 | The triangle figure has about 40px of its own white margin inside the mat, so it looks inset twice compared with the screenshots beside it. | Crop the file to the diagram. |

## Turn Voices into Clinical Notes

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| P-1 | should | 1440 | The stations panel holds two stats on the left half of the full nine; the right 40 % is empty cobalt. | Panel at the 640 measure, or the two stats in the first two of three columns with the stores line in the third. |
| P-2 | could | 1440 | The device render sits off-centre in its mat (about 95px empty left, 45px right). | Centre or crop the file. |
| P-3 | could | 1440 | "(more from presscribe)" above "More from PresScribe": the label repeats the heading. | Label "(project)" or drop it. |

## Rethinking Nursing Documentation

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| N-1 | must | 1440, 390 | The only real picture (2.6 : 1) is a Figma prototype canvas: grey canvas, frame names "iPhone 13 mini - 23 / 22 / 10", Figma's blue flow-start tag "Nurse Note Use…" cut at the left edge, blue prototype wires across the screens, and the bottom half mostly empty grey. At 390 it is 342 × 130 and nothing can be read. It looks like a screenshot of the editor, not a figure. | Export the frames themselves (no prototype view, no labels) and set them as one row of five or six key screens on the mat, or a pair of two readable screens at 640: `nursing-prototype.jpg`. |

## A Smarter Symptom Checker

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| Y-1 | should | 1440 | The reframe diagram is a white slab at the full nine (946 × 260) that repeats the paragraph right above it word for word ("understand symptoms, verify the concern, decide…"). | Show it at the 640 measure (direction: small figures at 640), or drop the sentence it repeats [copy]. |
| Y-2 | should | 1440, 390 | The nine-screen strip sits 24px under the five-column cobalt panel, so the two compete; the ninth screen is cut at the right edge; each phone is about 100px wide, so the Thai cannot be read without opening it. | Space as between sections above the strip; crop the file so the ninth screen is whole; or show four key screens at a readable size and keep the nine in the viewer. |

## Designing How Design Works (Atelier)

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| A-1 | should | 1440 | The four document renders in "the run" are small dark cards inside the mat (a frame in a frame), with text of 4–6px; the direction pair shows three tiny screens in the top half of a mat with an empty lower third. They read as generated thumbnails. | Crop each render to its content so the text is at least 11px at the pair size, or show the board and the case file one at a time at the full nine. |
| A-2 | should | 1440 | The recording poster (board.md) shows the mouse pointer sitting on "C-02". The board render below repeats the same board. | Poster from a frame without the pointer; or let the poster be another of the four views so the board is not shown twice. |

## A Prototype the Developers Can Run, NRV Knowledge, Designing With an AI Partner

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| V-1 | should | 1440, NRV | The KPI dashboard is the recording poster at the full nine and again the left picture of the next pair; the poster also shows the pointer. | A different poster frame (the chat answer with its sources, which the caption names first). |
| V-2 | could | 1440, Studio 44 | Section order is "what was built, what the agents did, what I did by hand, problem": the problem comes fourth, after VA was reordered problem-first (D11). | Problem first, as on VA. |

The VA and Studio 44 screenshot pairs on dark mats are still the best figures on the site.

## Project `#/project/presscribe`

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| J-1 | should | 1440 | The head now puts the title on x = 398 like the case head, but the summary under it starts at 64 and the facts at 955: the head and body no longer share an edge, which is what C1 fixed on the case page. | Summary on 398 at the 640 measure, facts under it as the case's credits, or the head title back to 64. |
| J-2 | could | 1440 | A 220px hole under the summary beside the facts (J2 of the first audit, still). | Moves away with J-1. |

## About `#/about`

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| – | – | 1440, 390, light | Looks finished: the line is three lines, one Save as PDF, the portrait fills the column at 390, the light scheme holds. No finding. | – |

## Services `#/services`

| # | Mark | Width | What is seen | Fix |
|---|---|---|---|---|
| R-1 | could | 1440 | In the "Start a conversation" card, Copy email starts about 12px right of the address above it (the ghost button's own inset). | Leave it if that is Button's anatomy; otherwise align its icon to the address edge. |

## Counts

must 3 (H-1, K-1, N-1) · should 17 · could 9.
