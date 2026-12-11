# UI audit: napasin-portfolio, main, 2026-12-10

Shots were taken fresh from the dev server (`main`) at 1440 and 390 in the dark scheme, plus 1440 light for home, Designing a Clinic from Zero and About. Each page is judged against `direction.md`, `decisions.md` and `review/direction/chosen/`. Owner decisions are taken as fixed. Where a finding touches one, it is about how the decision is carried out, not about the decision.

Marks: **must** means a designer would not send it as it is. **should** means it clearly looks better fixed. **could** is polish.

## Site-wide

| # | Mark | Where | What is wrong, as seen | Fix |
|---|---|---|---|---|
| S1 | must | case studies, 1440 and 390 | Image slots still to come are the biggest objects on the pages they sit on: Atelier "recording to come" (980×550, straight under a 610px cover, so the first two screens are a decoration and then an empty box), PresScribe "delivery contexts to come" (980×550), clinic "exam-room photo to come" (640×480). Each one also keeps a caption that describes a picture nobody can see ("One capability, four delivery contexts. Dummy data."). | Keep the slot (owner 2026-12-09), but make it as quiet as a slot can be: at the 640 measure, a short band of about 16:5 (around 200px), the label only, and no caption until the picture arrives. On Atelier, move the slot below the first text block so the page does not open on cover then empty box. |
| S2 | should | case study head, every case | Directly under the credits, the cover takes the full nine columns at about 610px tall. You have just seen the same picture on home and on the index, and it fills the first screen's best place while the real work (recording, screenshots) starts one and a half screens down. | Show the cover at the 640 measure, or for the three studies with a recording, open with the recording poster and drop the cover there. The cover keeps its job on home, the index and Next. |
| S3 | should | covers, home / work / next / services | All eight covers share one vocabulary (cobalt slabs on a dark table, one lime dot or line). Side by side on the index they read as one picture eight times, and they push the index to about 45 % cobalt. | Within the accepted style (owner 2026-12-10), make each cover distinct in scale and camera: one close crop, one wide, one high angle, one with a single big slab. Let at least two covers be mostly table and lime, with little cobalt. |
| S4 | should | figures on case studies | Screenshot mats do not follow one rule. Most sit inset by about 16px on a raised mat with a visible hairline edge, but the VA and NRV recording posters run edge to edge with no mat, the clinic LINE flow fills its frame in beige, and in a pair the landscape picture is letterboxed (clinic "nurse's journey": about 50px of dead mat above and below it). The direction also says no borders on panels. | Apply one rule: every picture on the raised mat, inset 4 as the direction says, with no hairline. A pair shares one height and both pictures fill it (crop the table or give the pair the table's ratio). Put recordings on the same mat. |
| S5 | should | captions, every case | When a caption wraps to two lines the line gap is about twice the size (13px text, about 27px between lines), so it reads like two loose captions. The recording caption is a stack of three paragraphs with three different gaps (what it shows / interface in Thai / shown as a recording only). | Captions get line-height 1.4 and one gap. Merge the recording's three notes into one caption of at most two sentences. |
| S6 | should | case studies, AI pattern | "Three equal columns, white title, grey sentence" comes back four times per page (overview, points, limits, what I learned), and twice more as two-column lists. It is the feature-grid pattern, and every section ends on the same row. | Follow the direction's own rule (three-up only for three or six) and also vary the form: make "what I learned" a list at the measure with the title run in, and "limits" a two-column list or a single paragraph. Keep at most one three-up row per page. |
| S7 | could | lime, all pages | Lime still means something on the ground (links, the selected tab, the dot, the hovered title). On the field the foot has two lime display lines (the contact line and the giant name) on top of each other on every page, so the last screen of every page is the loudest. | Leave the rule (owner 2026-12-10). Optionally drop the contact line to white body size so the giant name is the one lime thing in the band. |
| S8 | could | light scheme | In the light scheme lime turns olive `#456000`. On "atelier" at 76px it reads muddy brown-green, not as an accent. The pastel Badge fills (pink-purple, mint) add two more hues beside cobalt and olive. | Set the big experiment word in ink, with an underline or the cobalt field for the word in hand in light. Keep olive for links. |

## Home `#/`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| H1 | should | 1440 | Three "all …" links in three sizes: "all work" under the strip is 13px, "all experiments" and the second "all work" are 17px. "all work" also appears twice. | Use one link size (17px) and one place for each link. Drop the second "all work" beside the tags; the tags already lead to the index. |
| H2 | should | 1440 | The experiments lead tile lost its caption line. Under the cover there are only Badges, while the works strip above has title plus Badges. The word list on the right does name it, but the tile alone reads as unfinished. | Put the title (or "designing how design works") back above the Badges, as in the chosen key screen. |
| H3 | should | 390 | The Carousel's round next button sits on top of the first cover's right edge. The second tile peeks only about 40px, cut at "Turn" and "Prod". | Hide the arrow at 390 (the "(scroll)" label is there) or move it below the strip. Let the tile be about 80 % wide so the peek shows a real part of the next cover. |
| H4 | could | 1440 | The hero's right column (portrait 60px, status, sentence, links) is dense next to the airy headline. The portrait is too small to read as a face. | Portrait at about 96px, or the status line above it. |
| H5 | could | 1440 light | Covers keep their dark ground (owner). On the light page the four dark tiles plus the cobalt foot make the page heavy at both ends. | Accept, or lighten the raised mat around them in light only. |

## Work index `#/work`, `#/work?tag=vibe-coding`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| W1 | should | 1440 | Masonry with eight tiles of one ratio. The right column ends about 280px above the left, so the gallery ends ragged with an empty corner over the contact band. The masonry adds nothing because the tiles are the same shape. | Fill the hero row cleanly (lead tile 2 columns, then rows of 3), or give one more tile a tall ratio so the columns end together. |
| W2 | should | 1440 | The header has three parts on three lines with no shared edge: "(index)" label, a grey sentence floating at column 4, "(08)" at the far right, then "work" at 76px under them. The sentence sits above the title it belongs to. | Title first, the sentence under it on the same column, and the count beside the title. On vibe coding the sentence wraps to two lines and pushes the title down; hold it to one line or put it at the measure under the title. |
| W3 | should | 1440 | `?tag=vibe-coding`: the nav underlines "experiments" while the page title says "vibe coding". One page, two names. | Title "experiments", with "vibe coding" as the selected tab. Or rename the nav item. |
| W4 | could | 390 | "(08)" sits alone on a line between the sentence and "work". The Selector's label "Show" is bold white sentence case, the only such label on the site. | Put the count beside the title. Make the label the site's lower-case `note` style. |

## Case study, shared anatomy (clinic, PresScribe, VA, NRV, Atelier)

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| C1 | should | 1440 | The first screen under the head uses three left edges: summary at the page edge (64), credits at 843, then the rail at 64 and the body at 398. The credit block is squeezed: "My part / Project / Worked with" sit in three narrow columns of uneven width, and Team and Skills wrap under them. | Credits on columns 8–12 as a two-column definition grid (label over value, equal columns). Better still, start the summary on the body column (398) so the head, summary and body share one edge. |
| C2 | should | 390 | The head on a long title takes about 43 % of the first screen (VA: three-line title plus tags plus back), over the 40 % the direction sets. | At 390, put "all work" and the Badges on one line, or set the title at 34px for titles over 30 characters. |
| C3 | should | 1440 | "Here, an agent is an AI assistant given one job." floats alone in grey between sections (VA, NRV) and belongs to neither. | Make it the first sentence of section 02, or a caption under the recording. |
| C4 | could | all | "QA" shows an abbreviation underline in the credits (clinic, project page). It reads like a stray link. | Abbreviation without the dotted underline, or write it out. |
| C5 | could | 390 | "Tap to enlarge" in lime after every caption puts three lime marks in a row down the screen. | Secondary ink, lime only on press. Or one hint on the first figure. |

## Designing a Clinic from Zero `#/case/clinic-from-zero`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| K1 | must | 1440, 390 | The exam-room slot (640×480) comes right after the cobalt stations panel, the best moment of the page, and its caption describes a photo that is missing. | See S1: short band, no caption. |
| K2 | should | 1440 | The exam-room screenshot at the full nine is a 980×720 white slab: the brightest, largest thing on the page, brighter than the head. The light Thai UI fights the dark page here more than anywhere else. | Show it at the 640 measure (it can still be opened), or crop to the clinical note and AI panel. Pair the two smaller ones at the full nine instead. |
| K3 | should | 1440 | In the pair, the right screenshot (dispensing dialog) is a full-screen scrim, so it reads grey and muddy beside the left's crisp table. | Crop to the dialog itself. |
| K4 | could | light | In light the mats are fine, but the hairline frame is more visible. | See S4. |

## Turn Voices into Clinical Notes `#/case/presscribe-clinical-notes`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| P1 | must | 1440, 390 | The foot shows Rethinking Nursing Documentation twice in a row, same cover and same title: once under "More from PresScribe", then again as "(next case study)". It looks like a bug. | When the next case is also the only sibling, show it once (as "more from PresScribe" with the project link), or make Next point to the next case outside the project. |
| P2 | must | 1440 | The result panel sets "App Store and Google Play" as a stat at display size. It wraps to three lines and makes the third column twice as tall as 30,000+ and 40+, leaving a big empty cobalt area under the first two. | Two stats only (30,000+, 40+). "Available on App Store and Google Play" becomes a white body line under them, or the panel's caption. |
| P3 | must | 1440 | The "delivery contexts to come" slot is 980×550 at the full nine with a caption. It is the largest empty box on the site. | See S1. |
| P4 | should | 1440 | From the cover to the device mockup there are about 1,800px of text with no picture. The first figure is a marketing render (stock doctors on a laptop) off-centre in its mat, with an empty right and bottom. | Bring one real screen up into "problem" or "design approach". Centre or crop the render. |
| P5 | should | 1440 | "About the PresScribe project" hangs between the two rows, so it reads as the caption of the first. | Put it on the sibling row, under the tags, as part of that row. |

## A Prototype the Developers Can Run `#/case/va-prototype`, NRV Knowledge `#/case/nrv-knowledge`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| V1 | should | 1440 | The recording poster is a light Thai UI with no mat, running into the dark ground with square corners at the bottom. The screenshots further down are on mats. | See S4: the poster on the same mat. |
| V2 | should | 1440 | Sections 02 and 03 sit side by side, each with its own heading at 36px. The page goes from one column to two headings racing each other, then back. | Stack them (02 then 03) at the measure, or keep them side by side under one heading ("who did what"). |
| V3 | could | 1440 | Four screenshots in two pairs work well: dense Thai UI on dark mats sits comfortably at this size. The NRV phone pair at the 640 measure is the best figure on the site. | Use them as the model for the other cases. |

## Designing How Design Works `#/case/atelier`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| A1 | must | 1440, 390 | The page opens head, cover (610px), then an empty "recording to come" (550px), so about two screens show no work. The summary also says "The recording follows one run", which is not true yet. | Move the slot below the first text and roles grid, make it a short band (S1), and change the summary's last sentence while the recording is missing [copy]. |

## Project `#/project/presscribe`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| J1 | should | 1440 | The head has a different anatomy from the case head ("(project)" label on its own line, no Badges, no author line), so the same cobalt band is drawn two ways. | Same layout as the case head: back plus label on one line, title, one meta line. |
| J2 | could | 1440 | The summary on the left ends at about 450px and the facts run to 620px, leaving a hole under the summary. | Fine at this length. Or move "Outcome" up beside the summary as a lead line. |

## About `#/about`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| B1 | should | 1440 | Two "Save as PDF" buttons on one page (hero and résumé head) and a "Jump to résumé" link: three controls for one task. | Keep Save as PDF on the résumé head only. The hero keeps "Jump to résumé". |
| B2 | should | 390 | The portrait is 256px wide in a 342px column, with about 86px of empty space on the right. | Full column width, or a ratio set to the column. |
| B3 | could | 1440 | The display line runs to four lines at 76px. It is the heaviest headline on the site and pushes the four steps below the fold. | Shorten the line [copy], or set it at the 56px heading-display step. |
| B4 | could | 1440 | "Selected projects": four lime links in a row is the densest lime on the ground anywhere. | Fine as links. If it feels loud, project names in ink with the arrow, lime on hover. |

## Services `#/services`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| R1 | should | 1440 | "How I work" is the same three points as on About, but here they sit on the ground, start at column 1 and run 3×3 columns, while the section above uses the 3 + 9 split. On About the same block is a cobalt band. One family, two treatments, two grids. | One treatment for both, on the 3 + 9 split. Or drop it from Services and link to About. |
| R2 | should | 1440 | The "Start a conversation" card has a visible border (the direction says no borders on cards). It offers three contact routes (the address, "Email me", Copy email) and the contact band below repeats them one screen later. | A raised Card with no border. Keep the address with Copy and drop "Email me", or turn the card into a single line pointing to the band. |
| R3 | could | 1440 | The status and the one-line intro float at y≈300 in the right column, tied to nothing. | Align them to the headline's last line, or put them under the headline. |

## Owner view `#/owner`

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| O1 | should | 1440 | The table runs about 24px past the page column on both sides (rows start at 40, the page at 64), so the head and counts do not line up with it. | Table inside the column, or the column padding matched to the table's own row inset. |
| O2 | could | 1440 | The badge colours (yellow Held, blue Ready, green Published) are their own colour set, fine for a tool page. | Leave as is. |

## Not found

| # | Mark | Width | What is wrong | Fix |
|---|---|---|---|---|
| N1 | should | 1440 | It is the only centred page on the site, and its content (about 280px) is smaller than the contact band under it, so the page reads as mostly footer. The two buttons are an outlined button and a bare text button, so they do not look like a pair. | Left-aligned on the grid like every other page. Display line at 76px. Two underlined links, as the direction says (no filled or outlined buttons in main views). Optionally the four works strip under it. |

## Top 10, ordered by how much each improves the look

1. **S1 / A1 / P3 / K1**, case studies: make every "to come" slot a short quiet band at the measure with no caption. On Atelier, stop opening on cover then empty box.
2. **P1**, PresScribe: the same next case shown twice in a row. Show it once.
3. **S2**, every case head: the cover at the full nine (610px) takes the first screen. Show it at 640, or open with the recording poster.
4. **P2**, PresScribe result panel: two stats, and the stores as a line, not a three-line stat.
5. **S4 / V1 / K3**, figures: one mat rule (inset 4, no hairline, recordings on mats, pairs one height, crop scrims).
6. **C1**, case head: one left edge for summary and body, and the credits as an even two-column grid.
7. **S6**, case studies: break the three-equal-columns row that ends every section. Use lists at the measure.
8. **S3**, covers: vary scale and camera between the eight so the index is not one picture eight times.
9. **R1 / R2**, Services: one How I work, on the 3 + 9 grid; a borderless contact card with no repeated routes.
10. **S5**, captions: line-height 1.4 and recording notes merged into one caption.

Verdict: the system holds. Ground, cobalt and lime are where the direction puts them, lime is not overused, and the real Thai screenshots sit well on dark mats when they are shown at the measure or in pairs. What lets the pages down is content placement: oversized empty slots, a duplicated Next, an unbalanced stats panel, and the same cover repeated at full size.
