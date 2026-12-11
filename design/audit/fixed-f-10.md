# Fixed in f-10 (layout and content)

One line per finding of `audit-ui.md`, and per finding of `audit-ux.md` that `fixed-f-09.md` left for f-10. Proofs: shots in `design/review/f-10/` (1440 and 390 dark, 1440 light for home, clinic, About) on the built `dist`; build, public-build check, smoke (all cases) and astryx:audit pass.

## audit-ui.md

- S1 (empty slots the largest thing): fixed. A slot is a 16:5 band at the 640 measure (about 640 × 200), "image to come", no caption. Atelier, symptom checker and nursing now have real pictures; two slots remain (clinic exam-room photo, PresScribe delivery contexts), both smaller than every picture on their page.
- S2 (610px cover under the head): fixed. One rule for all eight: the cover at the 640 measure after lead, result and credits; a recording stands in the body where the text speaks of it.
- S3 (covers share one vocabulary): not fixed. Out of scope: the owner chose the covers' look.
- S4 (mats without one rule): fixed. Every picture (figure, pair, poster, player, still) on the same raised mat, padding 4, no visible edge; pairs sized in proportion to their ratios so both are the same height, no empty band.
- S5 (double leading in captions): fixed. Caption line height 1.4 on every line (measured 13px / 18.2px).
- S6 (three equal columns four times a page): fixed. Points take their form from content (run-in list, numbered row, 4 : 5 split, pair); no page shows the same three-up block more than twice; five stations stay one row.
- S7 (lime twice on the field foot): not fixed. Could; the foot is the owner's chosen band, no change of meaning found worth a decision.
- S8 (olive lime in light): not fixed. The light scheme's lime is the contrast-safe step (6.4 : 1); a brighter one fails AA on the light ground. Light Badges left as Astryx's own.
- H1 (three sizes of "all …"): fixed. All "all …" links at one size (17px, primary), "all work" once under the strip.
- H2 (experiments lead tile without caption): fixed. The lead shows its title above the Badges, like the works strip.
- H3 (Carousel button over the first cover at 390): fixed. No buttons at 390 (swipe and "(scroll)"); the next tile peeks wider (76cqi tiles).
- H4 (dense side column, 60px portrait): fixed. Portrait 96px on its own line, then status, now, level, the sentence and the links.
- H5 (light home heavy at both ends): not fixed. Accepted by the owner (covers keep their dark ground).
- W1 (ragged masonry): fixed. Masonry removed: a six-track grid in reading order with a lead tile three tracks wide; no empty corner.
- W2 (header on three edges): fixed. Label, title with the count beside it, the line at the 640 measure, one left edge.
- W3 ("experiments" vs "vibe coding"): fixed. The filtered page is titled "experiments", as the nav.
- W4 ("(08)" alone, "Show" label): fixed. The count sits beside the title at 390 too; the Selector's label is "show" in the label style.
- C1 (three left edges in the first screen): fixed. Head text, lead, credits and cover share the body column's edge (398 at 1440); "all work" in the rail.
- C2 (head over 40 % at 390 on long titles): fixed. Back and tags share one line; a title over 30 characters takes the next smaller display size (the VA head ends at 327 of 844, about 39 %).
- C3 (agent definition floating alone): fixed. It opens "What the agents did" as its first sentence.
- C4 ("QA" underlined): not fixed. No underline in the markup: it is the typeface's Q, whose tail runs flat under the letter.
- C5 (three lime "Tap to enlarge"): fixed. One hint, on the first figure at 390 only, in secondary ink; lime only while pressed.
- K1 (exam-room slot after the stations): fixed. The slot is the short band with no caption, no longer a 640 × 480 box after the stations.
- K2 (exam-room screenshot as a 980 × 720 white slab): fixed. At the 640 measure, as a JPEG (345 KB instead of the PNG).
- K3 (dispensing dialog under a grey scrim): fixed. The file is cropped to the dialog; no scrim.
- K4 (hairline frame visible in light): fixed with S4 (mat edge transparent).
- P1 (Nursing twice in a row): fixed. The next study skips any study shown in "More from" above it; PresScribe's next is the symptom checker.
- P2 ("App Store and Google Play" as a big figure): fixed. Two stations as figures; the stores are a line under them (`presscribe.result.stores`).
- P3 (980 × 550 delivery-contexts slot): fixed with S1 (short band, no caption).
- P4 (1,800px of text before the first picture): not fixed. No real PresScribe screen exists to bring up; the render stays where the text speaks of it. Owed by the owner if wanted.
- P5 ("About the PresScribe project" between rows): fixed. It sits on the "More from PresScribe" heading's line, at its end.
- V1 (recording poster without mat): fixed. Poster and player sit on the mat (S4).
- V2 (sections 02 and 03 side by side): fixed. "What the agents did" and "What I did by hand" are stacked, one column each.
- V3: no action (the audit says it works).
- A1 (two screens with no work on Atelier): fixed. The recording (0:33, no sound, captions on) after the first paragraph and four stills in "the run"; "recording to come" is gone and the summary's promise is true.
- J1 (project head with its own anatomy): fixed. Same band as the case head: back in the rail, label, name, author line.
- J2 (hole under the summary): not fixed. The audit calls it fine at this length.
- B1 (two Save as PDF and a jump): fixed. The hero keeps "Jump to résumé"; Save as PDF is on the résumé's head only.
- B2 (portrait 256 of 342 at 390): fixed. The portrait takes the full column.
- B3 (four-line display headline): fixed. uwd's shorter headline (three lines at 1440), marked [confirm] for the owner.
- B4 (four lime project links): fixed. Project links in the primary ink with underline, not lime.
- R1 (How I work unlike About): fixed. The same cobalt band and grid as About (label and title on three columns, points on nine).
- R2 (bordered card, three routes): fixed. No border; the card has the address (a mail link with subject and body) and Copy email; LinkedIn and GitHub only in the foot band.
- R3 (status and line floating): fixed. The head is one column: headline, status, line.
- O1 (owner table 24px past the column): not fixed. The outdent is Astryx Table's own anatomy (its scroll wrapper), which the app must not restyle; the owner view only.
- O2: no action (the audit says leave).
- N1 (only centred page): fixed. Not found is left-aligned on the page edge: label, title, line at 640, two underlined links.

## audit-ux.md (left for f-10 by f-09)

- H1 (case studies with no real figure on home): fixed in part. Symptom checker and nursing now carry real Figma figures and Atelier its recording; home's tiles still show the covers (owner's choice, see H8).
- H2 (level never stated): fixed. uwd's level line (`home.level`) beside the portrait, on the first screen at 1440 and the first screen at 390.
- H3 (tiles show no result): fixed. Home's works heading is the result (`home.result`, PresScribe: 30,000+ cases in 40+ hospitals) and the PresScribe tile carries its result line.
- H5 (a real PDF): not fixed. A real résumé file needs the owner's content and decision; the print layout stays.
- H8 (no real screen on home): not fixed. The covers are the owner's choice.
- H9 ("My part" written three ways, "i" in labels): fixed. One role line per study from uwd's `part.*` / `role.*` rows; labels that hold "I" keep it capital.
- D1 (Atelier and Services promise a recording): fixed. The Atelier recording is in, so the promise on Services is true.
- D4 ("we" voice, no number, no year): fixed in part. The clinic study speaks in "I" (`clinic.we.1-5`); a number and a year are not added, the facts (F-02, F-10) are not settled.
- D10 ("no sound" not said): fixed. Every recording says "no sound · captions on".
- D11 (VA problem after the answer): fixed. The problem section comes first.
- D12 (611px cover under the head): fixed with UI S2.
- C1 (proofs pointing at cases without figures): fixed. Every Services proof now opens a study with real pictures.
- C2 (availability, length, reply time): not fixed. Facts not given by the owner; no words invented.
- C3 (address in the card is plain text): fixed. The address is the mail link.
- C5 (mail body not prefilled): fixed. Subject and a body with the three questions (problem, timing, team), on the card and in the band.
- P5 (heavy files): fixed. Screenshots as JPEG at about 1920 wide (full size only in the viewer); the PresScribe render as WebP (108 KB instead of 787 KB); the LINE flow diagram 38 KB instead of 227 KB; the nursing cover video 287 KB instead of 616 KB.
- K6 (shorter cover clips): not fixed. Changing the clips' length is a change to the owner's covers; they already play once and rest (f-09).
