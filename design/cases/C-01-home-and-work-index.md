# C-01 Home and work index

| | |
|---|---|
| Does | A visitor learns who this is on the first screen, sees the owner's works and experiments at once, and narrows all work to one tag (for example Vibe coding) to pick a case study |
| Role | Hiring manager, freelance client |
| Covers | AC-01, AC-02, AC-10 |
| Priority | must |
| Size | S |

The look is `design/direction.md` ("Studio"); where this file and `direction.md` disagree, `direction.md` wins, except the one assumption on the experiments band below. Home (`#/`) and the work index (`#/work`, `?tag=`) are already on `main` from the direction work; this build completes their states and real content.

## Flow

1. Visitor opens the site → the display line ("I'm Napasin, a product and service designer.") on eight columns; beside it on three: portrait, status, current job (employer and years), one sentence and two text links (about and résumé · services); below, the four works as a one-height strip · Home / populated
2. Visitor scrolls → the experiments: the public Vibe coding case studies as big stacked words with a picture slot beside that follows the word in hand, and a link to all experiments; then the tags on one three-part line and a link to all work · Home / populated
3. Visitor picks a work or an experiment → the case study opens (C-02, or C-03 for a Vibe coding one) · Case study / populated
4. Visitor picks "all work" or a tag on home → the work index, unfiltered or with that tag set · Work index / populated or filtered
5. On the work index the visitor picks a tag (or experiments in the header) → only case studies with that tag stay, the count updates, the address carries the tag so the link can be shared; for Vibe coding a one-line intro to the experiments shows above the gallery · Work index / filtered
6. Visitor picks "All" → the filter clears · Work index / populated
7. Visitor opens a shared link with a tag that has no public case study, or a tag that does not exist → a line naming the tag and saying nothing matches, "Show all work", the filter set back to All · Work index / no results
8. Visitor picks a tile → case study (step 3)

Ends: the visitor is on a case study they chose.
Fails: an unknown tag gives the no-results state with a way to all work; a cover that fails uses Figure / failed (C-00); no public case study at all gives Work index / none public.

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Home | `#/` | populated | label, display line; portrait, status dot and status, current job (F-30 title, F-15 employer and years), one sentence, two text links; works strip: each a cover, title and three tags; experiments on the dark ground: big words, the word in hand in lime, its picture slot beside; tags line (discipline · domain · focus); all work; contact band (C-00) |
| | `#/` | few | fewer than four public works or fewer than two public experiments: the ones there are, then the links; a section with none is left out; the strip does not stretch to fill |
| | `#/` at 390 | populated | the display line, then status and current job, sentence and links, then the top of the first work in view (R6); the strip scrolls sideways inside itself with "(scroll)"; the experiment words stand alone without the picture slot |
| | `#/` | reduced motion · touch | covers show their still (C-00 R12); nothing travels on scroll; on touch no cursor label and no hover zoom |
| Work index | `#/work` | populated | label line ("(index)", count), title, one line; tag filter (All, then discipline and domain tags; a Selector at 390); the Mixed Gallery: three columns at 1440, the first tile spanning two, each tile a cover at its own ratio, title and three tags, nothing else; one column at 390 |
| | `#/work?tag=vibe-coding` | filtered | the tag selected in the filter and in the address, count of matches, matching tiles only, re-packed; the experiments intro line above |
| | `#/work?tag=<other>` | no results | "No case study is tagged <tag>", "Show all work", the filter on All |
| | `#/work` | none public | one line that the work is being prepared, the filter hidden, the contact band (C-00) |

## Rules

- R1 Only public case studies appear (C-00 R4). A tag with no public case study is not offered in the filter or on home.
- R2 One tag at a time; "All" is the default and is always first.
- R3 The selected tag is kept in the address, so back and a shared link restore it.
- R4 Order is the owner's order (`board.md` → Content inventory, Ord), the same on home and on the index. Home shows Works (the public ones of Ord 1 to 6) and Experiments (every public case study whose discipline is Vibe coding). The index shows both in one gallery; the masonry places a tile under the column that ends first, but reading and Tab order stay the owner's order.
- R5 A work tile, on home and on the index, shows its cover, title and three tags only: no one-line, no project, no reading time (owner 2026-12-09). The whole tile opens the case study; its tags are labels inside it, not separate links.
- R6 The first screen at 1440 shows the display line and the four works whole; at 390 the display line and the top of the first work. The portrait, status, job, sentence and links may not push the works below that line.
- R7 The current job reads title, employer and years: "UXUI Designer" (F-30, settled by the owner 2026-12-10) and F-15. The full career line is on About (C-04).
- R8 The filter offers discipline and domain tags only (C-00 R3); focus tags are labels.
- R9 Covers follow C-00 R12: on home's first screen the strip loads stills only, and the videos start once the text is in place, and only the covers in view play.

## Copy

| Key | Text | Where |
|---|---|---|
Reused from C-00, not repeated: `C00.shell.status` (status line next to the dot), `C00.shell.cursor` (cursor label on a tile), `C00.shell.page.home`, `C00.shell.page.title`, `C00.notfound.contact` ("Write to me"), the contact band. A `{name}` is filled by the app; `{nn}` is a count with two digits.

**Home**

| Key | Text | Where |
|---|---|---|
| C01.home.label | (product & service designer, bangkok) | small label above the display line |
| C01.home.intro | I’m Napasin, a product and service designer. | display line, h1 (owner's Figma) |
| C01.home.portrait.alt | Portrait of Napasin | portrait image alt |
| C01.home.now | (now) {role}, {org}, since {since} | under the status; role "UXUI Designer" (F-30), org "Looloo Technology", since the first year of F-15 (2022). f-14 [draft]: "since 2022" keeps the line to one line (critic H-2) |
| C01.home.level | In design since 2019, from packaging and brand to product and service. | f-10, new: one line under C01.home.now, so a reader sees level and span in the first screen. Years of design are not stated (F-14 unsettled); 2019 is F-17 (first job). No "senior". Confirmed by the owner, 2026-12-11 |
| ~~C01.home.result~~ | removed f-14 | critic H-1: one work's result read as the title of all four; PresScribe's result stays once, on its tile (C01.home.tile.result) |
| C01.home.tile.result | 30,000+ cases in 40+ hospitals | f-10, new: one line under the title of the PresScribe tile only (F-24); no other tile carries a result line; hidden from the tile's accessible name |
| C01.home.sentence | I design healthcare products and the services around them, and build prototypes with Atelier, my team of AI agents. | one sentence under the portrait (confirmed by the owner, 2026-12-10) |
| C01.home.link.about | about and résumé | text link to `#/about` |
| C01.home.link.services | services | text link to `#/services` |
| C01.home.works.label | (works) {nn} | works strip heading, h2 |
| C01.home.works.aria | Works | Carousel accessible name |
| C01.home.works.all | all work | link under the strip to `#/work` |
| C01.home.works.scroll | (scroll) | beside the link, at 390 only |
| C01.home.tile.aria | {title}. {tags} | accessible name of a work tile (tags joined by commas) |
| C01.home.exp.label | (experiments) {nn} | experiments band heading, h2 |
| C01.home.exp.aria | Experiments | the band and the word list accessible name |
| C01.home.exp.line | Design experiments born from questions I couldn’t leave unanswered. | one line in the band (owner's Figma) |
| C01.home.exp.all | all experiments | link to `#/work?tag=vibe-coding`; same size as "all work" |
| C01.home.exp.lead.title | Designing How Design Works | f-10, new: title above the Badges of the lead experiments tile (the title of the Atelier case study) |
| C01.home.exp.word.aria | {project}: {title} | accessible name of a big word |
| C01.home.tags.label | (browse by tag) | tags line label |
| C01.home.tags.aria | Browse by tag | tags line navigation name |
| C01.home.tags.all | (removed) | f-10: removed; "all work" appears once on home, under the strip (C01.home.works.all) |

**Work index**

| Key | Text | Where |
|---|---|---|
| C01.work.label | (index) | label, left of the line |
| C01.work.count | ({nn}) | count when All is set |
| C01.work.count.filtered | ({nn} of {total}) | count when a tag is set (two digits each) |
| C01.work.title | work | h1 when All is set; with a tag the h1 is that tag in lower case, except Vibe coding (next row) |
| C01.work.title.vibe | experiments | f-10, new: h1 when Vibe coding is set, the same name as the nav; "vibe coding" stays the name of the selected tab |
| C01.work.line | Every case study, in the order I would show them. | one line under the title |
| C01.work.line.vibe | Built with AI agents. Each one you can watch. | f-10, shortened (one line at 1440): one line when Vibe coding is set |
| C01.work.page.title | Work | browser title part, All set; with a tag the tag's label; Vibe coding: "Experiments" |
| C01.work.list.heading | Case studies | f-09: hidden heading of the gallery (h2 between the page's h1 and the tiles' h3) |
| C01.work.page.description | Case studies in healthcare, enterprise and AI, and experiments built with AI agents. | meta description |
| C01.work.filter.aria | Filter by tag | tab row accessible name, 1440 |
| C01.work.filter.all | All | first tab, 1440 |
| C01.work.select.label | show | f-10, lower case (the site's note style): Selector label, 390 |
| C01.work.select.all | All work ({n}) | Selector first option |
| C01.work.select.discipline | Discipline | Selector group title |
| C01.work.select.domain | Domain | Selector group title |
| C01.work.select.option | {tag} ({n}) | Selector option |
| C01.work.status | Showing {n} of {total} case studies | read by screen readers when the filter changes, not drawn |
| C01.work.tile.aria | {title}. {tags} | accessible name of a tile |

**States**

| Key | Text | Where |
|---|---|---|
| C01.work.noresults.title | No case study is tagged “{tag}” | no results; {tag} is the tag's label, or the address text when it does not exist |
| C01.work.noresults.line | The tag may have been renamed, or its case studies are not public yet. | under the title |
| C01.work.noresults.action | Show all work | button, sets the filter back to All |
| C01.work.none.title | The case studies are being prepared | none public, h2 (filter hidden) |
| C01.work.none.line | Write to me in the meantime. | under the title; "Write to me" links to the contact band |

Few (home): no new text; a section with none is left out with its label.

## Smoke

```json smoke
[
  { "goto": "#/" },
  { "see": "Napasin" },
  { "see": "30,000+ cases in 40+ hospitals" },
  { "gone": "PresScribe: 30,000+" },
  { "see": "Designing a Clinic from Zero" },
  { "goto": "#/work" },
  { "click": "Vibe coding" },
  { "see": "Designing How Design Works" },
  { "goto": "#/work?tag=no-such-tag" },
  { "see": "Show all work" },
  { "click": "Show all work" },
  { "click": "Designing a Clinic from Zero" },
  { "see": "My part" },
  { "goto": "#/work" },
  { "scroll": 600 },
  { "click": "Designing How Design Works" },
  { "see": "My part" },
  { "scrollY": 0 },
  { "back": true },
  { "at": "#/work" },
  { "scrollY": 600 }
]
```

## Assumptions

- Home and the work index are two pages: home is the short pitch with the owner's works and experiments; the index is the full gallery with the filter, one click away.
- Home follows the owner's Figma home in content; "How I work" is not on home, it lives on About and Services (C-04, C-05).
- The owner's cut fixes the shop window: home's works are the owner's, not "the first public". In the prototype the works are 1, 3, 4, 5 (2 and 6 are Draft) and the experiments 7, 9, 10, 11, all four with bodies written in the first build (board, Build order 2). An experiment whose recording is not made yet stays public with "recording to come" (owner 2026-12-10).
- The filter takes one tag at a time; combining tags is not needed for 11 case studies. The counts stay in the 390 Selector and are left off the tabs at 1440 so all tags fit one row; the count of matches shows above the gallery.
- The Symptom Checker shows no project anywhere (owner: not KindMore; its project is not known, F-34).
- Tiles do not link their tags (a link inside a clickable tile is a trap for keyboard and screen reader); tags link to the filtered index from home's tags line and the case study's first screen (C-02).
- Home keeps the works as a one-height strip in Astryx Carousel, not the masonry: four landscape covers of near one ratio gain nothing from masonry, and the strip keeps the first screen short. At 1440 all four fit and nothing scrolls.
- The work index is Astryx's Mixed Gallery (owner 2026-12-10): three columns at a 12px gutter, one column when the gallery is 720px or narrower, the first tile spanning two columns, tiles at their picture's own ratio, 32px from a caption to the next tile. When a GIF cover arrives with a different ratio, the gallery re-packs by itself.
- An experiment with no cover yet shows the shared Image slot / to come band (f-10); today every experiment has its cover.
- On home the word in hand (pointer or focus; the first at rest) is lime, the rest secondary ink; the picture slot beside shows that experiment's cover. At 390 the words stand alone.
- Home's experiments band sits on the dark ground (owner 2026-12-10); the contact band keeps the cobalt field. Measured at 1440: cobalt about 25 % of home's pixels (contact band 23 % by area, the rest the covers' shapes).
- The experiments band is set apart by space and its label only, not by a raised band: the covers carry the raised grey as their own ground, so on a raised band the preview's frame disappears.
- Home's strip shows four tiles across the page column at 1440 (316px each, nothing scrolls), two at medium widths, one at 84 % of the column at 390 so the three tags fit and the next tile peeks in. Tiles of a row start on one line (Astryx Carousel centres its items; aligned to the start in `site.css`).
- The states "few" (home) and "none public" (index) are shown with today's content through `?preview=few` and `?preview=none`, for review only; nothing links there.
- None public: the EmptyState's action is a secondary button "Write to me" (C00.notfound.contact) that scrolls to the contact band, since EmptyState takes its description as plain text; the label line and count are hidden with the filter.
- No results: the count reads (00) and the filter sits on All; the action "Show all work" is a secondary button (no filled button in the main views).

- Copy: the owner's home line and experiments line are kept as written ("Looloo tecnology" and "base in Bangkok" are fixed; the experiments title line "I experiment with the design process that answers my curiosity." is left off home to keep text short, it may serve About or Services). The one sentence under the portrait is mine; the owner confirmed it (2026-12-10).
- Copy: the work tile carries no blurb or reading time; its only text is title and three tag Badges (R5). Counts are two-digit in labels, plain in the Selector.
- Copy: "(scroll)" and the tags line separators are not rows of their own beyond C01.home.works.scroll; the "|" between tags is decoration, hidden from reading.
- f-01: the masonry gives the lead two columns only with three or more than four tiles; two or four tiles sit in two columns, 2 + 2; home's tag line is the tiles' Badges, each inside a Link; an experiment's line drops the project name its word already says.
- f-10 (uid): home shows the level (C01.home.level) beside the portrait and the result line (C01.home.result) as the works heading, so both are on the first screen at 1440 and within two screens at 390; the PresScribe tile carries its result under the title (C01.home.tile.result).
- f-10 (uid): the work index is a plain grid in reading order (six tracks, a lead tile three wide), not masonry: varied without a three-up wall, and nothing moves after the first paint. Its experiments filter is titled "experiments".
- f-14: home's works band is opened by the label "(works) 04" alone; the portrait (88px, 72 at 390) sits beside status, now and level in one row; "all experiments" ends its section at the left like "all work".

## Review notes

### flow-checker
- flow-checker · should · the work index has no state for zero public case studies (every one Held or Draft because derived status flips, see C-06), only Home has "few" · add Work index / empty: one line and the contact block, the filter hidden
- flow-checker · should · step 7 puts a tag that exists but has no public case study and an unknown tag in one state, while R1 removes such a tag from the filter; the shared link then shows a selected tag that is not in the list · say the unknown or empty tag is shown as "No case study is tagged <x>" and the filter falls back to All selected
- flow-checker · should · tags shown on a card and on the case study first screen (C-02) are not said to link to `#/work?tag=`; the home tag list does, so the same object acts two ways · make every tag chip a link to the filtered index, in C-01 and C-02

### uax (synthetic)

- uax (synthetic) · hiring manager, phone · opens home at 390: intro, then two path buttons, then the first card; the card is pushed to the very bottom or below the fold · flow step 1 puts the two paths between intro and cards, which fights AC-01 at 390 ("start of the first card"); the plan lacks a rule for how tall the paths may be at 390 (hypothesis, matters: high)
- uax (synthetic) · hiring manager · home "features the first six public"; with the board's statuses the public ones in order are 1, 2, 3, 6, 9, 10, so the LINE case (thin, should) and the nurse-note case (stopped at wireframes) sit on the first screen's neighbours and two stronger Draft cases are absent · the "first six public" rule makes the shop window depend on what is finished, not on what is strongest; the plan lacks a separate "featured" flag or an owner note on this (hypothesis, matters: high)
- uax (synthetic) · freelance client, new to the terms · sees tag "Vibe coding" in the filter and on cards and does not know what it means or why it is a tag next to Healthcare · no one-line meaning of a tag; C-00 R3 defines it for the team only. Plan lacks tag help text on the index (hypothesis, matters: medium)
- uax (synthetic) · hiring manager · filters Vibe coding, opens a case, presses Back · returns to the index; the filter is in the address but the scroll point and which card she was on are not in any state · no "return to same place" state (C-02 promises it for figures only) (hypothesis, matters: medium)
- uax (synthetic) · freelance client opening a shared `?tag=` link · no-results line says nothing matches "this tag"; it does not repeat which tag, and a valid tag that later loses all its public cases looks the same as a typo · the no-results state lacks the tag's name in the line and a different wording for known vs unknown tag (hypothesis, matters: low)
- uax (synthetic) · hiring manager at 390 · eight tags with counts plus "All" wrap into several rows above the list, so the first card on the index is again below the fold · no rule for how the filter lays out at 390 (one scrolling row, a select, or wrapped); a sideways-scrolling row would break R8 of C-00 (hypothesis, matters: medium)

### ui-critic
- ui-critic · must · work--1440, work--390, work_tag_vibe_coding--1440 (NRV Knowledge tile) · the cover's cobalt blocks run off the right edge of the mat: the long base bar and the fifth block are cut by the frame, the only cover on the index that does not sit inside its inset, so it reads as a cropping error · re-export the nrv-knowledge cover with the same inset as the other seven (shapes inside about 10 % of the frame on all four sides) · public/covers (nrv-knowledge), content/site.ts:118
- ui-critic · should · work_tag_vibe_coding--1440 · four tiles leave a whole empty tile hole: NRV sits alone under the lead's left half, the middle column below the lead is empty and the right column ends 300px higher, so the lower half of the page is two-thirds dark · when the filter leaves four or fewer tiles, place the fourth under the column that ends first counting the lead's second column, or drop the lead span so the four sit 2 + 2 · pages/Work.tsx (useMasonry in play.tsx)
- ui-critic · should · index--1440, index--390 (browse by tag) · the tag line is underlined words with pipes, wrapped to two lines (three at 390, one line starts with a bare "|"), while every other tag on the site is a coloured Badge; the direction's "one three-part line" (discipline · domain · focus) is not visible, it is one run of nine words · group the line by kind with the kind's label (discipline / domain) and keep it on one line at 1440, or move the separators so no line starts with one · pages/Home.tsx:99
- ui-critic · should · index--1440 experiments · the preview's caption ("designing how design works" + three Badges) repeats the subtitle under the word in hand, and the NRV subtitle repeats its own word ("nrv knowledge: nrv knowledge: what a branch learns stays") · drop the caption under the slot (the word in hand already names it) and strip the project prefix from the subtitle · pages/Home.tsx:147
- ui-critic · should · work--390, work_tag_no_such_tag--390 · the count "(08)" sits on its own line between the intro line and the h1, floating; at 1440 it is on the label line at the right · keep it on the label line at 390 too: "(index)" left, "(08)" right · pages/Work.tsx
- ui-critic · should · index--1440, index--390 hero · "(now) looloo technology, 2022 to present" breaks with "present" alone on the second line · let the status column take one more column at 1440, or write "2022 to now" so it holds one line · pages/Home.tsx

## Feedback
