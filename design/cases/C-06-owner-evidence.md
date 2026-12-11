# C-06 Owner sees what each case study still owes

| | |
|---|---|
| Does | The owner sees every case study with its status and exactly what it still owes (a figure, a recording, a fact, words), previews a draft as it would look, and knows which ones can go public |
| Role | Owner |
| Covers | AC-07, AC-09 (facts to settle), AC-03 (length check) |
| Priority | must |
| Size | M |

## Flow

1. Owner opens the owner view (address not linked from the site) → counts by status, then a list of every case study: title, project, status, words, what is owed (count) · Owner list / populated
2. Owner picks "Needs something" → only Draft and Held case studies stay · Owner list / filtered
3. Owner opens a row → three groups: owed by you (each figure's caption and what it must show, words over or under the range); to come from the team (Figma exports, repo shots and recordings, the cover), each with where it stands; left out (the unsettled facts this page omits) · Owner list / row open
4. Owner picks "Preview" on a row → the case study as the public would see it (its image slots in place, C-00 R5), with a bar saying it is a preview and not public, and each slot marked "owed by you" or "to come" · Preview / populated
5. Owner picks "Back to the list" → owner list, same filter and row open · Owner list / row open
6. Owner picks "Facts to settle" → each disputed fact: the values found, where each was found, the pages it is left out of · Facts / populated
7. Owner picks "Back to the list" → owner list as it was left (filter kept) · Owner list / populated; or picks "Home" (on the list or on Facts) → the public home page (C-01)
8. Owner supplies the evidence in the content source (outside this view) and reloads → the row's owed count drops; at zero the status moves to Ready, or to Published if marked to publish. A fact settled there reappears on the public pages that use it · Owner list / populated

Ends: the owner knows, per case study, what to supply, and sees it go Ready or Published once supplied.
Fails: nothing is owed anywhere → Owner list / all clear. A preview of a slug that does not exist → Not found (C-00).

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Owner list | `#/owner` | populated | links "Facts to settle" and "Home" at the top; counts by status; list: title, project, status, words, owed count; filter All / Needs something; f-14: a Draft's title has "Read draft" under it, the owed count has the real pictures owed under it |
| Draft | `#/case/<draft-slug>` (prototype only) | populated | f-14: the real case study page with the band "Draft, not public" and "Back to the owner view" at the top |
| | `#/owner?needs=1` | filtered | Draft and Held rows only |
| | `#/owner` at 390 | populated | each row stacks: title, status, owed count; the rest in the open row |
| | `#/owner?needs=1` | all clear | one line that nothing is owed, a link back to All |
| | `#/owner` | row open | owed by you, to come, left out, one item per line; Preview; on a Ready row, one line instead saying how to publish it (set the publish mark of this case study in the content source, then reload) |
| Preview | `#/owner/preview/<slug>` | populated | preview bar (not public, n items owed, Back to the list); the C-02 or C-03 page with each image slot marked owed by you or to come |
| Facts | `#/owner/facts` | populated | "Back to the list" and "Home" at the top; facts to settle: fact, the values and where each was found, pages it is left out of; settled facts below, with value, source and as-of where one exists |
| | `#/owner/facts` | all settled | "Back to the list" and "Home"; one line that nothing is left to settle, then the settled facts |

## Statuses of a case study (owned here)

| Status | Means | Public | Moves to |
|---|---|---|---|
| Draft | something is owed; not marked to publish | no | Ready when the last item is supplied; Held when the owner marks it to publish |
| Ready | nothing owed; not marked to publish | no | Published when the owner marks it; Draft if an item becomes owed |
| Published | nothing owed; marked to publish | yes | Held if an item becomes owed; Ready if the owner unmarks it |
| Held | marked to publish but something is owed | no | Published when the item is supplied; Draft if the owner unmarks it |

## Rules

- R1 A case study owes something, and cannot be public, when: a required figure marked **owed** (the owner must make it) has no file; a Vibe coding case study has neither a live link nor a recording; its body is under 500 or over 1,400 words (C-02 R2; no reading time is counted, owner 2026-12-10); a body not written yet (words owed: a Draft, never an error). Not owing, listed under "to come": a *figma* figure not exported yet (shown as a slot, decision 2026-12-09), a *repo* figure not shot yet, the cover (C-00 R12). An optional owed figure is listed under "owed by you" but does not block. An unsettled fact does not block: it is left out (C-00 R2) and listed under "left out".
- R1a A *repo* figure or recording counts as supplied only once checked for the workspace's own name, folder paths, the client's brand and real people (C-00 R9, R10; C-03 R3, R7).
- R2 Status is worked out from the content, never set by hand; the owner sets only "mark to publish".
- R3 In the prototype the public page keeps every image slot in place (C-00 R5); only Preview marks who owes it.
- R4 The owner view has no login (decision 2026-12-09): it is not linked, not in the sitemap, marked no-index, and in the final site it is left out of the public build.
- R5 Status names and colours are the same wherever they show.
- R6 Facts reads the facts list `board.md` → Facts (owned by C-00, R2): To settle first, Settled below. This view shows it and decides nothing.
- R7 Every owner screen has a way back (C-00 R1): the list links to Facts and Home; Facts and Preview link back to the list.
- R8 Only a case study whose required evidence is complete (R1) is published; every other one is Draft (or Held) and readable here only, in Preview (decision 2026-12-09). There is no "publish all with stand-ins" mode.

## Copy

Voice: working notes to one reader. Sentence case, short. Section labels follow the shell: lower-case in parentheses. `{n}`, `{title}`, `{words}` are filled by the app. Plural: the `.one` row when n is 1, else `.other`. Shell, contact, Not found, slots and alt text are C00 rows and are not repeated; a slot in Preview uses C00.slot.image with the marks below beside it.

| Key | Text | Where |
|---|---|---|
| C06.page.title | Owner view · Napasin Intarayotha | browser tab title of the list (the C00.shell.page.title pattern is not used here) |
| C06.page.title.facts | Facts to settle · Owner view | browser tab title of Facts |
| C06.page.title.preview | Preview: {title} · Owner view | browser tab title of Preview |
| C06.page.robots | noindex, nofollow | robots meta of every owner screen; not read aloud |
| C06.list.label | (owner view) | label above the list title |
| C06.list.title | What each case study still needs | Owner list, page title |
| C06.list.intro | Only you see this page. It is not linked, not in search, and not in the public site. | Owner list, line under the title |
| C06.list.link.facts | Facts to settle | Owner list, link at the top, to `#/owner/facts` |
| C06.list.link.home | Home | Owner list, link at the top, to `#/` |
| C06.counts.label | (by status) | label above the counts |
| C06.counts.aria | Case studies by status | accessible name of the counts group |
| C06.counts.item | {n} {status} | one count: "6 Published", "2 Draft" |
| C06.counts.ready | {n} ready for you to mark | line under the counts when any Ready row exists; counts Ready rows |
| C06.filter.label | Show | accessible name of the filter |
| C06.filter.all | All | filter option |
| C06.filter.needs | Needs something | filter option; Draft and Held rows |
| C06.filter.count | {n} of {total} shown | line beside the filter |
| C06.col.title | Case study | column head, and row label at 390 |
| C06.col.project | Project | column head |
| C06.col.status | Status | column head |
| C06.col.words | Words | column head |
| C06.col.owed | Owed | column head |
| C06.row.project.none | No project yet | project cell of the Symptom Checker (F-34) |
| C06.row.words | {words} words | words cell |
| C06.row.words.none | Not written | words cell when the body does not exist |
| C06.row.owed | {n} owed | owed cell when n is above 0 |
| C06.row.owed.none | Nothing owed | owed cell when n is 0 |
| C06.row.open | Show what is owed | row toggle's accessible name when closed |
| C06.row.close | Hide details | row toggle's accessible name when open |
| C06.row.wasPublic | Was public | mark on a Held row that was Published before; it is off the public site now |
| C06.row.marked | Marked to publish | not shown since f-01: the status says it (Held and Published are marked) |
| C06.row.notMarked | Not marked to publish | not shown since f-01: the status says it |
| C06.status.published | Published | status name, everywhere |
| C06.status.ready | Ready | status name, everywhere |
| C06.status.draft | Draft | status name, everywhere |
| C06.status.held | Held | status name, everywhere |
| C06.status.published.means | On the public site. | status help, in the open row and the legend |
| C06.status.ready.means | Nothing owed. Not public until you mark it to publish. | status help |
| C06.status.draft.means | Something is owed. Not public. | status help |
| C06.status.held.means | Marked to publish, but something is still owed. Not public until it is supplied. | status help; "Held" does not mean paused |
| C06.legend.label | (statuses) | label above the status legend, shown under the counts |
| C06.owed.label | (owed by you) | open row, group label; what only you can make and what holds the case study back (the row's count) |
| C06.owed.figure | Figure: {caption} | an owed figure; {caption} is the figure's own caption |
| C06.owed.figure.shows | Must show: {what} | second line of an owed figure; what it has to show |
| C06.owed.figure.optional | Optional. Does not hold this case study back. | not shown since f-01: optional figures have their own group (C06.optional.*) |
| C06.owed.figure.required | Required to publish. | not shown since f-01: everything under (owed by you) is required |
| C06.owed.figure.dummy | Use dummy data. | added line where the figure shows a product screen |
| C06.owed.figure.nofaces | No faces. | added line on the exam-room photo |
| C06.owed.recording | A live link or a recording | owed item on a Vibe coding case study with neither |
| C06.owed.words.under | Body is {words} words. The range is 500 to 1,400. | owed item, body too short |
| C06.owed.words.over | Body is {words} words. The range is 500 to 1,400. Cut {n}. | owed item, body too long |
| C06.owed.words.none | Body not written yet. | owed item on a case study with no body |
| C06.owed.check | Check {what} for the workspace name, folder paths, the client's brand and real people. | owed item on a supplied repo shot or recording that is not checked yet; {what} is its name (R1a) |
| C06.owed.where | Put it in: {path} | line under each owed item: the file or field in the content source to supply |
| C06.owed.none | Nothing owed by you. | open row, when the group is empty |
| C06.come.label | (to come from the team) | open row, group label; does not hold the case study back |
| C06.come.figma | {what}: Figma export | to-come item; its slot stays on the page |
| C06.come.repo | {what}: shot from the product repo | to-come item |
| C06.come.recording | {what}: recording from the product repo | to-come item |
| C06.come.cover | Animated cover | to-come item, when the cover is not made yet |
| C06.come.state.waiting | Not started | where an item stands |
| C06.come.state.planned | Planned for the build | where an item stands |
| C06.come.state.blocked | Waiting on the Figma plan | where an item stands, for a Figma export the plan does not allow this month |
| C06.come.none | Nothing to come. | open row, when the group is empty |
| C06.left.label | (left out) | open row, group label |
| C06.left.intro | These facts are not settled, so this page leaves them out. | line under the group label |
| C06.left.item | {fact}. Left out of this page. | one item; {fact} is the fact's name, for example "PresScribe documentation time" |
| C06.left.settle | Settle it on Facts | link on a left-out item, to `#/owner/facts` |
| C06.left.none | No facts are left out of this page. | open row, when the group is empty |
| C06.row.preview | Preview | open row, link to `#/owner/preview/{slug}` |
| C06.row.preview.aria | Preview {title} | accessible name of the link above |
| C06.row.publish | To publish, set the publish mark of this case study in the content source, then reload. | open row of a Ready row, instead of the three groups' empty lines; the field name is fixed at build |
| C06.row.publish.where | Field: {path} | line under the one above |
| C06.row.published | On the public site. To take it off, unmark it in the content source and reload. | open row of a Published row, one line |
| C06.row.held.note | Was public. It is off the public site until the owed items are supplied. | open row of a Held row that was Published; the old address shows Not found |
| C06.list.reload | After you supply an item, reload this page. The count drops and the status moves on its own. | line at the foot of an open row |
| C06.list.after | After delivery this page is not in the public site. Run the site on your own machine to see it. | note under the list |
| C06.list.empty.title | Nothing is owed | Owner list / all clear, title |
| C06.list.empty.line | Every case study has what it needs. | Owner list / all clear, line |
| C06.list.empty.action | Show all | Owner list / all clear, link back to All |
| C06.list.empty.all | No case studies yet. | Owner list when the content source holds none |
| C06.preview.bar | Preview. This is not public. | preview bar, fixed at the top |
| C06.preview.owed | {n} items owed by you | preview bar; use `.one` "1 item owed by you" when n is 1 |
| C06.preview.owed.none | Nothing owed by you | preview bar when n is 0 |
| C06.preview.status | Status: {status} | preview bar |
| C06.preview.back | Back to the list | preview bar, link to `#/owner` with the filter and open row kept |
| C06.preview.mark.owed | Owed by you | mark on an image slot in Preview |
| C06.preview.mark.come | To come | mark on an image slot in Preview |
| C06.preview.mark.aria.owed | Owed by you: {what it shows} | accessible name of an owed slot in Preview |
| C06.preview.mark.aria.come | To come from the team: {what it shows} | accessible name of a to-come slot in Preview |
| C06.preview.left | Left out until settled: {fact} | marker at the spot where an unsettled fact was left out of the page |
| C06.preview.words | Words not written yet | Preview of a case study with no body, in the body's place |
| C06.preview.notfound.title | No case study with this address | Preview / unknown slug, title (this view's own words; the page stays inside the owner view) |
| C06.preview.notfound.line | Check the address, or go back to the list. | Preview / unknown slug, line |
| C06.facts.label | (owner view) | label above the Facts title |
| C06.facts.title | Facts to settle | Facts, page title |
| C06.facts.intro | Each fact below has more than one value. None is used until you pick one. | Facts, line under the title |
| C06.facts.back | Back to the list | Facts, link at the top |
| C06.facts.home | Home | Facts, link at the top |
| C06.facts.open.label | (to settle) | label above the facts to settle |
| C06.facts.col.fact | Fact | column head |
| C06.facts.col.values | Values found | column head |
| C06.facts.col.left | Left out of | column head |
| C06.facts.value.source | Found in: {source} | under each value; {source} is "old site", "your Figma file" or the page |
| C06.facts.left.none | No page | cell when a fact is left out of no page |
| C06.facts.settle.how | To settle a fact, write the value in the facts list in the content source and reload. It moves to Settled and shows on the pages that use it. | note under the list of facts to settle |
| C06.facts.settled.label | (settled) | label above the settled facts |
| C06.facts.settled.col.fact | Fact | column head |
| C06.facts.settled.col.value | Value | column head |
| C06.facts.settled.col.source | Source | column head |
| C06.facts.settled.col.asof | As of | column head |
| C06.facts.asof.none | Not given | as-of cell where no source gives a date |
| C06.facts.asof.na | n/a | as-of cell where a date has no meaning |
| C06.facts.settled.empty | No facts are settled yet. | below the label when Settled is empty |
| C06.facts.allClear.title | Nothing is left to settle | Facts / all settled, title |
| C06.facts.allClear.line | Every fact below is settled and shows on the pages that use it. | Facts / all settled, line |
| C06.facts.settled.note | Settled by you, 2026-12-09: PresScribe's 30,000+ cases and 40+ hospitals, shown without an as-of date. | note under the settled facts [confirm] |
| C06.link.skip | Skip to the list | first focusable link on owner screens, shown on focus |
| C06.preview.owed.one | 1 item owed by you | preview bar when n is 1 |
| C06.row.expand | Show what is owed: {title} | accessible name of a closed row's toggle, with the row's title |
| C06.row.collapse | Hide details: {title} | accessible name of an open row's toggle |
| C06.state.sample | A sample, to check how this page looks. It is not your content. | banner on `?state=` sample states |
| C06.state.real | Show the real list | link in that banner |
| C06.preview.left.label | (left out of this page) | reserved label for the left-out facts in the preview bar |
| C06.optional.label | (optional, by you) | open row, group label: what you may still make that does not hold the case study back [draft] |
| C06.optional.intro | Not counted as owed. They do not hold this case study back. | line under that label, once for the group [draft] |
| C06.preview.mark.optional | Optional | mark on an optional image slot in Preview [draft] |
| C06.preview.mark.aria.optional | Optional, by you: {what it shows} | accessible name of an optional slot in Preview [draft] |
| C06.row.read | Read draft | f-14 [draft]: per Draft row, opens `#/case/<slug>` |
| C06.row.read.aria | Read the draft of {title} | f-14 [draft] |
| C06.draft.bar | Draft, not public | f-14 [draft]: the band at the top of a draft's page |
| C06.draft.line | Only the prototype shows this page. The public site has no link to it, and its address answers Not found there. | f-14 [draft] |
| C06.draft.back | Back to the owner view | f-14 [draft] |
| C06.illus.label | (real picture owed) | f-14 [draft]: group of an open row |
| C06.illus.intro | An illustration stands in for each until a real picture exists. Not counted as owed. | f-14 [draft] |
| C06.illus.item | Real picture owed: {caption} | f-14 [draft] |
| C06.row.illus | {n} real pictures owed (.one: 1 real picture owed) | f-14 [draft]: under the Owed count |

## Smoke

```json smoke
[
  { "goto": "#/owner" },
  { "click": "Clinic’s Operating Interface" },
  { "see": "(real picture owed)" },
  { "click": "Preview" },
  { "see": "not public" },
  { "click": "Back to the list" },
  { "click": "Facts to settle" },
  { "see": "PresScribe" },
  { "click": "Back to the list" },
  { "see": "Needs something" },
  { "click": "Read the draft of Voice AI for Call Centers" },
  { "see": "Draft, not public" },
  { "see": "Most of this product is states and permissions" },
  { "see": "Illustration: a playbook as a column of steps" },
  { "click": "Back to the owner view" },
  { "click": "Read the draft of This Portfolio, Built the Same Way" },
  { "see": "Draft, not public" },
  { "see": "Illustration: a poster for the recording of the site" }
]
```

## Assumptions

- The owner publishes by setting a flag in the content source; this view only reads. No publish button, because there is no login.
- In the prototype, case studies whose required evidence exists, or can be exported from the owner's Figma or taken from the product repos during `/build`, are marked Published; the rest show as Draft here (now 2, 6, 13; 12 dropped by the owner 2026-12-10), so the prototype tells the truth about what is owed.
- "Held" is kept apart from "Draft" so that "I want it out" and "it is complete" stay two facts.
- The facts to settle are the list in `board.md` → Facts; this view shows them, it does not decide them. Each value names its source (old site or the owner's Figma), since the two now disagree on several (F-06, F-14, F-31; F-30 settled 2026-12-10).
- In the prototype only case studies whose body `uwd` has written are marked to publish; an unwritten one shows as Draft with words owed, so no smoke step depends on stand-in text.
- The owner list links to Facts and Home, and Facts links back to the list and Home, at the top of each screen.
- A Ready row tells the owner in one line how to publish: set its publish mark in the content source and reload (the exact field name is fixed at build).
- "Owed" and "to come" are kept apart (board, Content inventory): the owner sees only what she must make, and a slot waiting for a Figma export or a cover never holds a case study back. Owner says yes, or *figma* figures count as owed again and 3, 4 and 5 go Draft until exported.
- The Symptom Checker's project (F-34) shows on Facts as a fact to settle; its row shows no project.
- uwd: owner view copy is English, sentence case, with labels in parentheses as in the shell; "Held" keeps its name (the case owns it) but every Held row says what it means ("marked to publish, still owed"), against the "paused" misreading.
- uwd: the list shows "marked to publish" on each row and a Ready count line, so the one thing the owner can act on today does not hide behind the Needs something filter.
- uwd: each owed item carries the file or field to put it in (C06.owed.where); the exact path is filled at build.
- uwd: Preview marks a left-out fact where it was removed (C06.preview.left), and clearance of repo shots and recordings is an owed item (R1a).
- uwd: an unknown slug in Preview gets its own owner-view message, not the public Not found, so the owner is not told "not public yet" by mistake. Change to C00.notfound if the owner prefers the public one.
- uwd: C06.facts.settled.note repeats a decision; it is `[confirm]` only because it quotes the owner's word on a statistic.
- The owner view takes the Studio look's ground, type and spacing; status is shown as text with one mark, lime only for Published, no new colour (`direction.md`: no third hue).
- uid: the list holds 11 rows: Ord 8 is not used and Ord 12 was dropped by the owner (2026-12-10), so 1 to 7, 9 to 11 and 13.
- uid: the publish mark is `status: 'published'` of a case study in `src/content/site.ts`; everything else (owed, to come, left out, words, status) is worked out in `src/owner/model.ts` from site.ts, the bodies, `vibe.ts`, `facts.ts` and a new `src/content/evidence.ts` (the board's figure list: owner / figma / repo, req / opt, file to put it in).
- uid (f-02): the owner settled length (2026-12-10): a case study may read in 3 to 5 minutes and no reading time is shown or counted. The Reading time column, its owed item and its copy are gone; Words stays.
- uid: a Vibe coding recording is made by COMMAND from the product repo, so it is listed under to come ("Planned for the build") and does not hold the case study back, as C-03 shipped it. Owner 2026-12-10: experiments are public with "recording to come", so a recording is never owed; with neither a live link nor a planned recording it is listed to come. Today: 8 Published, 3 Draft, 0 Ready, 0 Held.
- uid: rows are ordered by what needs the owner (Held, Draft, Ready, Published), then the owner's order (flow-checker: Held first).
- uid: states the real content does not show are sample states on the address, never linked, each with a banner saying so: `#/owner?state=mixed` (one Ready, This Portfolio; one Held that was public, NRV Knowledge), `#/owner?needs=1&state=clear` (all clear), `#/owner?state=empty` (no case studies), `#/owner/facts?state=settled` (all settled).
- uid: at 390 the table becomes one List with dividers (Table's own guidance) and an open row rises as a BottomSheet (Astryx incident-console template); filter and open rows live in the address so "Back to the list" returns to the same view.
- uid: Preview marks every slot still to come with a Badge (Owed by you, warning; To come, neutral). Left-out facts have no position in the body, so Preview lists them in the preview bar ("Left out until settled: …") instead of at the spot.
- uid: status colours are Badge's own (COMMAND), by what the owner does next: Held warning, Draft neutral, Ready info, Published success. This replaces "lime only for Published" above.
- uid: the smoke step clicks "Clinic’s Operating Interface" with the title's own typographic apostrophe.
- uid: the public build is `npm run build:public` (vite mode "public", into `dist-public/`); the owner view is a lazy chunk the public mode folds away. `npm run check:public` builds both and fails if any owner route, copy or CSS is in the public files.
- uid: C06.legend.label is not shown: each count carries its status meaning, so the counts are the legend.
- f-01: one rule for owed: an item is owed when it holds the case study back (the row count, the status, the "(owed by you)" group and Preview's "Owed by you" mark all use model.ts `blocks`); an optional figure or a reading time not counted yet sits in "(optional, by you)" and is never counted.
- f-01: the publish mark and the 5 to 10 range are said once (the status and the column head), not on each row; an empty group is one line under the others, not a column.
- f-14: a Draft owes the owner's reading ("the writer's draft: read it, then mark it or send corrections"), so it shows as Draft, never Ready, until she marks it. Each row of a Draft has "Read draft" to its real page. Illustrations are listed under "(real picture owed)" and under the Owed count, never counted as owed.

## Review notes

### flow-checker
- flow-checker · must · status is worked out from the content (R2) and a body outside 700 to 1,400 words is owed (R1), but no case or board line says the bodies of the 8 "Published" case studies get written before `/build` (the board leaves the 15 case studies out of the estimate); with stub bodies every one goes Held, home falls to "few" and the C-01, C-02, C-03 smokes fail · decide in the board: write the 6 `must` bodies with `uwd` before the build of C-02, or let the prototype count words of stand-in text marked as such
- flow-checker · must · Facts (`#/owner/facts`) has no way back to the owner list or Home, and the Owner list "Shows" column has neither the Facts link nor the Home link that C-00 R1 promises · add "Back to the list" on Facts, and "Facts to settle" and "Home" on the Owner list
- flow-checker · should · the owner list at 390 has seven columns and no stated narrow layout (AC-10 is for every page) · say the row stacks: title, status, owed count; the rest in the open row
- flow-checker · should · a Held case study that was Published drops off every public list and its old address gives Not found without warning; the owner learns it only by opening this view · show Held rows first and mark "was public" on them
- flow-checker · add? · a "Ready" row (nothing owed, not marked) tells the owner it can go public but the view never says how (which flag, in which file) · one line in the open row: "To publish, set publish: true in <file>"

### uax (synthetic)

- uax (synthetic) · owner, knows the product, wants to publish what is ready · "Needs something" shows Draft and Held; a Ready case waits for her to mark it, and that case is not in the filter, so the one thing she can act on today hides · the filter and counts lack a "Ready, waiting for you to mark" group (hypothesis, matters: high)
- uax (synthetic) · owner · reads the status "Held" and takes it as "on hold, I paused it" when it means marked to publish but something is owed · label would be misread; suggest a name that says "waiting for evidence". Also the list does not show whether a row is marked to publish, so Draft vs Held vs Ready is not readable at a glance (hypothesis, matters: medium)
- uax (synthetic) · owner · opens a row, sees the owed figure with its caption, then has to work out where in the content source to put the file · the owed item lacks the file path or field to supply; step 7 happens "outside this view" with no pointer (hypothesis, matters: high)
- uax (synthetic) · owner · a Published case still carries the client's brand in a screenshot, or a recording of the employer's product has no clearance · R1 owes only figures, link or recording, words; clearance of recordings (C-03 R3), brand removal (NRV), dummy data (C-02 R7), alt text and the banned word (C-00 R9) are not owed items, so a case can be Published while breaking the hard rules (hypothesis, matters: high)
- uax (synthetic) · owner, after delivery · the owner view is left out of the public build, so she cannot see what is owed once the site is live · no state or instruction for how the owner reaches this view after delivery (local run only) (hypothesis, matters: medium)
- uax (synthetic) · owner in Preview · sees owed figures as marked slots, but facts left out of the page leave nothing visible, so she cannot see where a sentence or number is missing · Preview lacks a marker where an unsettled fact was left out (hypothesis, matters: medium)

### ui-critic
- ui-critic · must · owner_open_clinic_operating_interface_2Cclinic_from_zero--1440 (Designing a Clinic from Zero) · the row says "Nothing owed" and is Published, and its open panel heads the first group "(owed by you)" with three figures under it; the page's one job (what is still owed) contradicts itself · when every owed figure of a row is optional, label the group "(optional, by you)" and say "Does not hold it back" once at the group, not per item; keep "(owed by you)" for blocking items only · owner/List.tsx:290
- ui-critic · must · owner_open_clinic_operating_interface_2Cclinic_from_zero--390 · the BottomSheet panel is painted on the page ground (#0E0E0D) while the scrimmed page behind it is lighter, so the top layer is the darkest surface and the sheet reads as a hole, held only by a 1px edge; the ladder runs backwards · give the sheet panel the overlay step (raised again or popover) through the theme's BottomSheet override, so it is the lightest layer as direction.md says · owner/List.tsx:202, theme/theme.ts
- ui-critic · should · owner--1440 · every Status cell carries a second line "marked to publish" / "not marked to publish" that only repeats the status (Published is always marked, Draft today never), and seven rows carry "outside 5 to 10" under the reading time for a floor not confirmed; twelve rows of repeated small text bury the one column that matters (Owed) · show the mark line only on Held and Ready rows, and the reading-time note once as a column-head note while the floor is unconfirmed · owner/List.tsx:139, 152
- ui-critic · should · owner--1440 · numbers are left-aligned (Words, Reading time) and the table's rules start 34px left of the page column the title and counts sit on · right-align the number columns on tabular figures and keep the row content on the page column (Astryx Table's own row inset is fine; the table wrapper should not bleed) · owner/owner.css
- ui-critic · should · owner_open_clinic_operating_interface_2Cclinic_from_zero--1440 · Clinic's Operating Interface: "(to come from the team)" is empty ("Nothing to come.") yet keeps a full third, so four long owed items are squeezed into one third and their paths wrap mid-name, while the middle third is empty · drop an empty group to a one-line note under the others and give "(owed by you)" the width · owner/List.tsx:290
- ui-critic · should · owner_open_…--1440 · "Required to publish." and "Optional. Does not hold this case study back." are the same small white line; the one distinction the owner acts on has no weight · show it as a Badge beside the figure title (Required warning, Optional neutral), the same Badge colours as the status · owner/List.tsx:293
- ui-critic · should · owner_state_mixed… / owner_needs_1_state_clear--1440 · "4 ready for you to mark" is plain text in lime; lime means link or selected everywhere else on the site · set it in ink with the Ready Badge beside it, or make it a link that sets the filter to Ready rows · owner/List.tsx:91
- ui-critic · should · owner_open_…--390 · in the sheet's meta row Status, Project and Words share a line and Reading time wraps alone to a second row · two columns, two rows (status · project, words · reading time) · owner/List.tsx
- ui-critic · should · owner_facts--1440 · the settled table's columns (Value at 225, Source at 609) do not line up with the to-settle table above (Values found at 249, Left out of at 681), so the page has two sets of column lines · give both tables the same column widths for the shared columns · owner/Facts.tsx
- ui-critic · should · owner_preview_clinic_operating_interface--1440 · "Words not written yet" is centred across nine columns while the slots below sit at the 640 measure on the left edge · set it left at the measure, as the body would start · owner/Preview.tsx

## Feedback
