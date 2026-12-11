# C-00 Shell, contact and shared states

| | |
|---|---|
| Does | Every visitor gets the same frame on every page: who this is, where to go, how to make contact, and what they see when a picture is missing or still to come |
| Role | Hiring manager, freelance client, owner |
| Covers | AC-08 (contact on every page), AC-09, AC-10, the publish and image-slot rules of AC-07 |
| Priority | must |
| Size | S |

The look is `design/direction.md` ("Studio"). Where this file and `direction.md` disagree on a screen, `direction.md` wins. Already on `main` from the direction work: header, contact band, theme dot, time in Bangkok, Not found, image slots; this build completes the rest.

## Flow

1. Visitor opens any page → header on the dark ground: the name as a mono label (links home), work · experiments · about · résumé · services · contact, the time in Bangkok, the theme dot; at the foot the cobalt contact band, then the name set very large · Shell / populated
2. At 390 the visitor taps the menu button → the menu opens over the page with the six links, the page behind stops scrolling; a link, the close button or Esc closes it, and focus returns to the menu button (or moves to the page chosen) · Shell / menu open
3. Visitor picks the theme dot → the page switches between the dark and the light scheme; the choice is kept across pages and visits · Shell / light scheme
4. Visitor picks contact in the header → the page scrolls to the contact band (email, LinkedIn, GitHub) · Shell / populated
5. Visitor picks "Copy email" → the address is on the clipboard and the button reads "Copied" for 3 seconds · Shell / email copied
6. Visitor follows a link to a case study that does not exist or is not public → a not-found page with a way to all work and home · Not found / populated

Ends: the visitor is on the page they chose, or has the email address copied.
Fails: an image that does not load shows its caption in a frame of the same size with no broken icon (Figure / failed); a mail app that does not open leaves "Copy email" as the fallback.

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Shell | every route | populated | header: name, work, experiments (`#/work?tag=vibe-coding`), about, résumé (`#/about?section=resume`), services, contact, time in Bangkok, theme dot; the page you are on has a lime line under its link; foot: cobalt contact band (label, question, email, Copy email, LinkedIn, GitHub, back to top), then the name set very large (hidden from reading) |
| | every route at 390 | menu open | AppShell's own drawer with the six links and a close button; focus moves into it and stays; page scroll locked; Esc or close returns focus to the menu button, a link moves it to the new page's heading |
| | every route | light scheme | the same page on the light ground (`direction.md` colour table); cobalt and the placement of every part unchanged |
| | every route | email copied | the button reads "Copied" for 3 seconds; clipboard blocked: the address is shown selected for copying by hand |
| | every route | loading | the text is there at once; every picture holds its space until loaded, no layout jump; a cover shows its still first (R12) |
| Image slot (shared part) | inside pages | to come | an image not made yet: a short band (16:5 at the 640 measure) in the raised-again grey, the label "image to come" in secondary ink, no caption (R5, f-10); never the largest thing on a page |
| Figure (shared part) | inside pages | failed | caption kept, a frame of the same size on the ground's step up, no broken-image icon |
| Cover (shared part) | home strip, index tiles, case study, project page, next | populated · reduced motion · to come | the cover's video over its still (the poster); under reduced motion the still only, never the video; with no cover yet, the still in use today or the image slot "cover to come" |
| Not found | `#/not-found` and any unknown route | populated | one line saying the page is not here, links to all work and home; the same answer for an unpublished case study, so drafts are not revealed |

## Shared errors

| Cause | What the visitor sees | What they can do | Input kept |
|---|---|---|---|
| Unknown or unpublished route | Not found page | go to all work or home | n/a |
| Image fails to load | caption in a frame of the same size | read on; reload the page | n/a |
| External link down (live prototype, LinkedIn) | the other site's own error, in a new tab | close the tab; the portfolio tab is untouched | n/a |
| Clipboard blocked | the address shown selected | copy by hand or use the mail link | n/a |

## Rules

- R1 A way back: a case study links to all work (and its project page when one exists); a project page links to all work; the owner view links to home. No page below the top level lacks a way to its parent.
- R2 One source of facts (AC-09): every date, number, role and team line lives once in `board.md` → Facts, content owned by this case: Settled facts with value, source and an "as of" where one exists; facts To settle with the values found and none picked. Pages, tiles, the résumé, Services and the owner view read from there (C-02 R4, C-04 R1, C-05 R4, C-06 R6). A fact to settle is left out of public pages with the line or field that holds it: the label goes with the value, no dash or "TBC", the layout closes up. The owner view lists where it was left out. A value not in the list is not shown anywhere.
- R3 Tags (owner 2026-12-09): every case study carries exactly three, in this order, each from a closed list:
  - Discipline: Service design, Product design, Research, Brand, Vibe coding.
  - Domain: Healthcare, Enterprise, Food & beverage, Design practice, Personal.
  - Focus: Operations, Workflow, Clinical notes, Patient experience, Voice AI, Creative tools, Knowledge.
  Discipline and domain are the filters (C-01); focus is a plain label. Vibe coding is the discipline of every experiment: the thing shown was built by the designer with AI agents and can be watched or opened. A new tag is added here first, never typed on a page.
- R4 A case study is public only when its status is Published (statuses owned by C-06). Public lists, the next link, project pages and the sitemap show public case studies only.
- R5 Image slots (owner 2026-12-09, for the prototype until the images arrive; replaces "no empty box"): an image not made yet, required or optional, keeps its slot in place at its own size and ratio as the shared Image slot / to come, labelled with what it will show. No invented or generated pictures stand in for evidence. Real images stay where they exist. Whether a missing image holds a case study back from publishing is C-06 R1.
- R6 Contact is email, LinkedIn and GitHub. No phone number anywhere, including the printed résumé, and no form (owner 2026-12-09).
- R7 Nothing heavy loads before the first text: no 3D, no video autoplay, pictures lazy below the first screen, covers by R12.
- R8 Every page works at 390 and 1440 with no sideways scroll; wide figures can be opened larger (C-02) instead of scrolling sideways.
- R9 The workspace's own name never appears anywhere on the site, including screenshots, alt text, file names, recordings and metadata. The agent team is called Atelier (owner 2026-12-09).
- R10 Names: KindMore and PresScribe may be named (owner 2026-12-09); every other client is described, never named ("a restaurant chain" for NRV Knowledge).
- R11 Widths are 390 and 1440 (owner 2026-12-09).
- R12 Covers (owner 2026-12-10): every case study has one cover, an animated cover made by COMMAND (depth and surface since owner 2026-12-10; since f-15 one interface of the work as groups of components, owner 2026-12-11), played as a short silent video (`<slug>.mp4`, H.264, 1600x1000, 6 s seamless loop) with a JPEG still (`<slug>-still.jpg`) as its poster; a cover may also be a still alone. The still loads first and always; the video is fetched only after the page's text has rendered and the cover is near the viewport, plays muted, looped and inline only while in view and pauses when it leaves, so a video never delays the first screen (R7) and on home and the index only the covers on screen play. A video that fails leaves the still. Until a cover's video arrives it keeps its older GIF (`VIDEO_COVERS` in site.ts). Budget: a video about 400 KB, the still at most about 150 KB. Under reduced motion only the still shows. A cover is decoration plus one alt text naming the case study's subject; it carries no fact. A cover is never owed by the owner; until it exists the slot shows the still in use today or Image slot / to come ("cover to come").

## Copy

| Key | Text | Where |
|---|---|---|
| C00.shell.brand | napasin intarayotha | header, left; links home. Mono, lower-case |
| C00.shell.brand.short | napasin | the same at 390 |
| C00.shell.brand.aria | Napasin Intarayotha, home | accessible name of the header name link |
| C00.shell.nav.label | Site | accessible name of the header navigation |
| C00.shell.nav.work | work | header link to all work |
| C00.shell.nav.experiments | experiments | header link to work filtered by Vibe coding |
| C00.shell.nav.about | about | header link |
| C00.shell.nav.resume | résumé | header link to the résumé on About |
| C00.shell.nav.services | services | header link |
| C00.shell.nav.contact | contact | header link; scrolls to the contact band |
| C00.shell.menu.open | Menu | button at 390 that opens the drawer (accessible name; the icon alone is shown) |
| C00.shell.menu.close | Close menu | close button in the drawer |
| C00.shell.skip | Skip to content | first focusable link on every page, shown on focus |
| C00.shell.time | bangkok 11:43 pm | header end; the clock's pattern is "bangkok h:mm am/pm", lower-case |
| C00.shell.time.aria | Time in Bangkok: 11:43 PM | read aloud for the clock |
| C00.shell.theme.toLight | Switch to the light theme | theme dot's name and tooltip while the page is dark |
| C00.shell.theme.toDark | Switch to the dark theme | theme dot's name and tooltip while the page is light |
| C00.shell.status | open to a few projects | home beside the portrait (C-01) and Services (C-05), one value in the content; a status of availability, set by hand (confirmed by the owner, 2026-12-10) |
| C00.shell.cursor | View case | the label in the lime cursor pill over anything that opens a case study (set upper case by the cursor); decoration only, hidden from reading |
| C00.shell.cursor.open | Enlarge | f-10, changed from "Open": the same over a figure that opens larger; one word for the pill, the button name and the touch hint; decoration only |
| C00.shell.cursor.watch | Watch | the same over a recording's play control; decoration only |
| C00.shell.page.title | {page} · Napasin Intarayotha | browser tab title of every page except home; {page} is the page's own title |
| C00.shell.page.home | Napasin Intarayotha · Product & Service Designer | browser tab title of home (F-13) |
| C00.shell.page.description | Product and service designer in Bangkok. Case studies in healthcare, enterprise and AI. | page description for search and link previews, until a page gives its own |
| C00.contact.label | (contact) | mono label above the contact question |
| C00.contact.heading | Have a role or a project in mind? | contact band, every page |
| C00.contact.email | napasin.int@gmail.com | the address, as a mail link (owner 2026-12-10) |
| C00.contact.email.aria | Write to napasin.int@gmail.com | accessible name of the mail link |
| C00.contact.copy | Copy email | contact band button |
| C00.contact.copied | Copied | the same button for 3 seconds after copying |
| C00.contact.copyFailed | Copy it by hand | shown beside the address when the clipboard is blocked; the address is selected |
| C00.contact.linkedin | linkedin | contact band link, opens in a new tab |
| C00.contact.github | github | contact band link, opens in a new tab |
| C00.contact.external | opens in a new tab | accessible hint on the two links above and on every external link |
| C00.contact.top | back to top ↑ | contact band |
| C00.contact.top.aria | Back to the top of the page | accessible name of the link above |
| C00.contact.footer | Napasin Intarayotha · Product & Service Designer · Bangkok, Thailand | foot of the contact band (F-13); the built band may show the title and place only, the name being the large word below |
| C00.contact.wordmark | napasin | the name set very large under the band; hidden from reading |
| C00.notfound.label | (not found) | mono label above the title |
| C00.notfound.title | This page is not here | not found |
| C00.notfound.line | It may have moved, or it is not public yet. If you were sent this link, write to me. | not found; the same words for an unknown address and an unpublished case study |
| C00.notfound.work | All work | not found button, to `#/work` |
| C00.notfound.home | Home | not found button, to `#/` |
| C00.notfound.contact | Write to me | not found link, to the contact band |
| C00.notfound.page.title | Page not found · Napasin Intarayotha | browser tab title of not found |
| C00.figure.open | Enlarge | f-10, changed from "Open larger": tooltip and accessible name prefix of a figure that opens; the name is "Enlarge: {alt}" |
| C00.figure.mark | Enlarge | f-10, new: accessible name of the small corner mark on a figure (the mark is an icon; no visible word) |
| C00.figure.close | Close | close button of the enlarged figure |
| C00.figure.zoom.hint | Double-click or press + to zoom. | f-09: end of the viewer's caption, fine pointer |
| C00.figure.zoom.hint.touch | Double-tap to zoom. | f-09: end of the viewer's caption, touch |
| C00.figure.failed | {caption} | a figure that did not load shows its caption alone in the same frame; no extra words and no broken icon |
| C00.slot.cover | image to come | f-10, changed from "cover to come": Image slot / to come on a cover |
| C00.slot.image | image to come | f-10, changed from "{what it shows} to come": the one label of every slot still to come; it names no picture, so it cannot describe one that is not there. The slot's `slot` name stays in the content for the owner view (C-06) and is not drawn |
| C00.slot.caption.none | (none) | f-10, new: a slot still to come shows no caption and no alt sentence. Remove the captions of: clinic-from-zero "exam-room photo", presscribe-clinical-notes "delivery contexts", nursing-handover "handover document". The caption returns with the picture |
| C00.slot.aria | Image to come | f-10, changed from "Image to come: {what it shows}": accessible name of a slot; the slot is not a link and not focusable |
| C00.alt.cover | {the case study's subject, one sentence} | alt text of a cover: what the picture shows and which case it belongs to, no result and no number; the GIF and its still carry the same text |
| C00.alt.figure | {what is on the screen or photo, one or two sentences} | alt text of a figure: describe what is seen, never start with "image of" or "picture of"; name dummy data where it applies; no workspace name |
| C00.alt.decor | (empty) | a picture that adds nothing to the text, such as the large name or a background: empty alt |
| C00.alt.caption | {what the reader should take from it, one sentence} | caption of a figure; it does not repeat the alt text |

## Smoke

```json smoke
[
  { "goto": "#/" },
  { "click": "contact" },
  { "see": "linkedin" },
  { "click": "Copy email" },
  { "see": "Copied" },
  { "goto": "#/case/does-not-exist" },
  { "see": "All work" },
  { "goto": "#/work" },
  { "click": "contact" },
  { "at": "#/work?section=contact" },
  { "reload": true },
  { "inview": "Have a role or a project in mind?" }
]
```

## Assumptions

- The site's cursor (owner 2026-12-10, f-05): over any link or button that does not open a case study it is the lime 32px circle (COMMAND's assumption); over a text field ours hides and the native I-beam shows; over body text it stays the white dot. No card opens a project page, so "View project" has no row yet.
- Contact is the cobalt band at the foot of every page, reached by the header's contact link; there is no separate contact page.
- The contact email is the owner's own, `napasin.int@gmail.com` (owner 2026-12-10).
- The owner's name, portrait, LinkedIn and GitHub are shown, as the subject of the site.
- The header is the owner's choice of 2026-12-09: work · experiments · about · résumé · services · contact. LinkedIn sits in the contact band.
- "Experiments" is the work index filtered by Vibe coding (`#/work?tag=vibe-coding`), not a page of its own.
- An unpublished case study answers with the same not-found page as an unknown address, so drafts are not exposed.
- Old addresses (`/work/kindmore`, `/resume`, …) point to the new pages at delivery; the prototype does not model this.
- The facts list stays in `board.md` → Facts (owned here, too long for this file); where several sources agree, a fact counts as settled even with no "as of"; where they disagree, it goes to To settle with every value, and the newer source does not win by itself.
- The phone menu is AppShell's own drawer with the six header links; Astryx does not open a drawer with custom content, so the contact links are reached through contact, not listed in the menu.
- The storefront photo shows the clinic's phone number on the door; it is blurred in the app's copy so no phone number appears on the site.
- An Outline anchor (`#result`) in the address keeps the case study open; only addresses that start with `#/` are routes.
- Pictures with faces of private people (two Figma covers, the old exam-room photo) are not used anywhere.
- Fewer borders (owner 2026-12-09): no outline on tiles, cards, panels or sections and no dividers; distance makes groups, and a region that must stand apart takes a surface (the cobalt field or one step up). Borders stay on controls and in Astryx's own anatomy.
- The site opens on the dark ground; the theme dot switches to the light scheme and the choice is kept in the browser across pages.
- The time in Bangkok updates every 15 seconds while the page is open. The status "open to a few projects" is set by hand in the content, tied to no calendar.
- Every page ends on the name set very large, hidden from screen readers. Faces are bundled with the app, not loaded from a font service.
- Until their cases are built, About, Résumé, Services and the owner view answer Not found.
- Covers: the video and its still are delivered side by side (`<slug>.mp4`, `<slug>-still.jpg`); the page decides which one to show (R12). Under reduced motion no video is placed at all. Settled 2026-12-10: covers play as video (f-07); a GIF stays only for a cover whose video has not arrived.
- A cover video much heavier than about 400 KB goes back to COMMAND to be cut down; it is not shown in the meantime (the still is).
- Copy (uwd): keys now carry the case id (`C00.`); `uid` renames the existing ones. Voice is the direction's: mono lower-case labels in parentheses, one short sentence, no marketing line. The old `contact.line` ("Write to me about a role…") is dropped as one more line of text the owner would cut; the heading and the address carry the band.
- Copy (uwd): the nav, "Copy email" and "Copied" keep their wording from the build. "Open to work" in the build's status dot becomes "open to a few projects", the line already in this table; whether it is true on the day of delivery is the owner's word.
- Copy (uwd): the not-found line ends "If you were sent this link, write to me" so a draft link handed out by hand is not a dead end (uax) and the title of a draft is never shown.
- Copy (uwd): "work", "experiments", "about", "résumé", "services", "contact" are written lower-case in the header, as the owner's Figma draft does; in running text they take a capital ("Work", "Experiments") as the owner writes them in the brief.
- COMMAND's assumption, awaiting the owner: cobalt `#2433E0` stays as the second colour (the 30 of 60 : 30 : 10). Owner says yes, or names another colour; it lives in two tokens, so a change touches no case.
- uid (build): copy is bound by key from `app/apps/napasin-portfolio/src/content/copy.ts`; Astryx's own strings in the shell (skip link, menu button "Menu", "Close menu", the drawer's name, the external-link hint, the lightbox's Close) are set to these rows through Astryx's `InternationalizationProvider` overrides. The external hint is read as "(opens in a new tab)": the parentheses separate it from the link's name.
- uid (build): the Facts live in `content/facts.ts` (settled with value and source; to settle by id with no value); `person` and `career` read from it. The tag lists stay in `content/site.ts` (R3). Drafts (2, 6, 13; 12 dropped by the owner 2026-12-10) are listed with status Draft and answer Not found.
- uid (build): a Published case study whose page is not built yet (all but clinic-from-zero) also answers Not found until its case lands.
- uid (build): a link in the phone menu, and any route change after the first load, moves focus to the new page's h1; "back to top" moves it there too.
- uid (build): the smoke step `see "LinkedIn"` reads `see "linkedin"`, the copy as written.
- uid (build): an image slot's label follows C00.slot.image ("image to come", f-10); its name for reading is C00.slot.aria.
- uid (build): a cover takes a still and an optional GIF (`Image.gif`); the sample GIF on `main` is not wired in, waiting for the owner.
- uid (f-07): a cover now takes a still and its video (`Image.video`, `coverFiles(slug)` in site.ts); `Image.gif` is transitional until every cover's video has arrived.
- Owner 2026-12-10: no face that looks like code. DM Mono is gone; labels are Bricolage at 13px, lower-case (text type `note`).
- Owner 2026-12-10: tags are Astryx Badges in Badge colours, one colour per list: discipline purple, domain teal, focus neutral. They are labels, not links; on the case head the discipline and domain no longer link to the filter.
- Owner 2026-12-10: surfaces are a ladder of warm dark shades (page, raised, raised again, overlay) with a matching light ladder; the phone menu sits on the overlay step.
- uid (round 1): Not found keeps two actions (All work, Home), as Astryx EmptyState asks; the row C00.notfound.contact ("Write to me") is not shown, the line itself says "write to me" and the contact band sits right below.
- uid (round 1): a failed figure's caption stays in `supporting` (sentence case) at both widths, not `note`, which is lower-case; the frame grows with the caption instead.
- f-10 (uid): an image slot is a short band, never at its picture's full size: the audit (S1) found empty slots larger than the real pictures; the band keeps the place without pretending to be the picture. A place with no usable picture is removed instead (nursing handover document).
- f-10 (uid): not found shows two underlined links (All work, Home) on the left edge instead of a centred empty state with buttons, so it reads as a page of the site.

## Review notes

### flow-checker
- flow-checker · must · R2 names `board.md` → Facts as the one source of every date, number, role and team line "with its value and an as-of date", but that table holds only the 12 unsettled facts; no case creates the settled facts (project years, team lines, KindMore 800+ visits, number of hospitals in C-05 R4, run counts in C-03), so every page that shows a fact has no data and AC-09 has no source to build from · add a Facts list of all facts (settled with value and as-of, unsettled with values found) as content owned here, and point C-02, C-04, C-05, C-06 to it
- flow-checker · should · R2 says an unsettled fact is left out "with its line", but no case says what a slot looks like when its fact is out (a project with no years, a résumé job with no dates, a first-screen result that was a number) · add one shared state "fact left out" here: the label goes with the value, no dash or "TBC", the layout closes up
- flow-checker · should · hard rule bans the word in "file name, URL or metadata", and the delivery repo carries `design/` whose brief, decisions and this file spell the word out in the rule itself · decide at delivery whether `design/` is pushed with the portfolio; if it is, write the rule without the word ("the workspace's name")
- flow-checker · add? · the 390 menu has no state for Esc, scroll lock and focus return; and there is no "back to top" on 1,400-word pages · add to the menu state; skip back-to-top unless ui-critic asks

### uax (synthetic)

- uax (synthetic) · hiring manager, phone, 3 minutes, wants the résumé · looks in the header for "Résumé" or "CV" and finds only Work, Services, About, Contact; has to guess About holds it · header and menu label the page About only; the résumé is half the reason this reader comes. Plan lacks a label or sub-link that names it (hypothesis, matters: high)
- uax (synthetic) · hiring manager, phone, 3 minutes · opens the menu, taps Contact: menu closes and the page scrolls to the footer; on a short page the footer is already in view so nothing seems to happen · no state for "Contact tapped while the contact block is already on screen" or for menu closing then scrolling; no visible highlight of the block after the jump (hypothesis, matters: medium)
- uax (synthetic) · freelance client, arrives from a link the designer sent about a case study that is still Draft · gets the same not-found page as a typo and thinks the site is broken or the designer careless · the rule hides drafts, but a link the owner hands out personally dead-ends; the plan lacks a not-found wording that is calm and says "not public yet, write to me" without revealing the draft's title (hypothesis, matters: medium)
- uax (synthetic) · anyone with an old link (`/work/kindmore`, `/resume`) from LinkedIn or an old CV · lands on not-found; the assumption says redirects are not modelled · nothing in the plan tests or lists the old-address map before delivery; it is only an assumption line, so it can be forgotten (hypothesis, matters: medium)
- uax (synthetic) · hiring manager sharing a case link in Slack or LinkedIn · the pasted link shows a plain title or none · routes are hash routes; link preview (title, description, cover) and metadata free of the workspace's private name (R9) are not planned as a page-level thing; no case for share previews (hypothesis, matters: medium, see summary)
- uax (synthetic) · freelance client · copies email, sees "Copied" fade after a few seconds, looks away and misses it · confirmation only fades; no persistent sign (button label change) is planned and the clipboard-blocked state shows selected text only on failure (hypothesis, matters: low)

### ui-critic

- ui-critic · must · figure-failed--390 · the caption of a failed figure fills its short 4:1 frame edge to edge: three lines of 17px text with about 3px above and below, so it reads as text spilling out of a box, not a frame holding a caption · keep the frame's ratio only as a minimum (min-height of the ratio, let it grow to padding + caption) and set the caption in `note` at 390 so it sits centred with the Card's own inset on all four sides · app/apps/napasin-portfolio/src/pages/shared.tsx:164-169
- ui-critic · should · figure-failed--1440, --390 · the failed frame is `#272724` (raised again), but `direction.md` names raised `#1B1B19` (Card `default`) for a failed figure's frame; raised-again is meant for a part inside a raised one, so the ladder is used without its reason · Card `variant="default"` · app/apps/napasin-portfolio/src/pages/shared.tsx:165
- ui-critic · should · image-slot--1440, --390, chosen/work--1440 · slots and the failed frame have about 12px corners while the photos beside them have 4px; on the index the cobalt slots look softer than the covers in the same gallery (direction: 4px on pictures, slots, panels) · give the slot's and the failed frame's Card the element radius (4px) through the theme's card override or the `.np-frame` radius · shared.tsx:241, 165
- ui-critic · should · contact--390, --1440 · Alignment: the ghost "Copy email" button's own padding pushes its icon about 24px in from the left edge of the email above it (390) and about 11px in at 1440, so the action row does not share the email's edge · order the row linkedin · github · Copy email (text links take the edge), or use the `secondary` variant whose box edge sits on the column · app/apps/napasin-portfolio/src/pages/Shell.tsx:130
- ui-critic · should · chosen/case_clinic_from_zero--1440 (head on cobalt) · tags on the field: the neutral "Operations" Badge is a near-black pill, the darkest and heaviest of the three, a hole in the cobalt; the purple "Service design" sits one hue step from cobalt and goes muddy. On the dark ground and the light scheme the three tints are calm and read as three kinds · render TagBadges in the field band with the field theme's Badge colours (or Badge `variant` with the lighter field tints), so neutral is the quietest of the three on cobalt too · shared.tsx:301-306
- ui-critic · should · not-found--1440, --390 · three actions in three styles (outlined button, ghost button, underlined link) under a small bold 20px title; Astryx EmptyState asks for one or two actions, and the bold title is the only bold heading on a site whose headings are light · keep EmptyState; actions "All work" (secondary) and "Home" (ghost), move "write to me" into the line as a link; set the empty-state title to the theme's heading weight through `components['empty-state-title']` · app/apps/napasin-portfolio/src/main.tsx:37-43
- ui-critic · should · shell-light--390, --1440 · after the tap the theme dot keeps a grey hover square (88px at 390) behind it; on dark it is invisible, on light it reads as a stray box in the header · clear hover on touch (hover styles only under `(hover: hover)`), or take the shot with the pointer moved off · app/apps/napasin-portfolio/src/pages/play.tsx:59-63
- ui-critic · should · shell--390 · the header's right group is spaced unevenly: the clock floats mid-header, 50px to the dot, then 85px from the dot to the menu button · one gap (16px) between clock, dot and menu, the group pushed to the end · app/apps/napasin-portfolio/src/pages/Shell.tsx:87-88
- ui-critic · should · shell--1440 (home strip) · the four tiles of the "one-height" strip start at four different heights (tops step by up to 24px), so the titles and badges do not line up; this is either the scroll rise caught mid-way or a real misalignment · take shots after reveal has finished; if it stays, align the strip's tiles at the top (C-01)
- ui-critic · should · chosen/case_clinic_from_zero--1440 · the reference shot itself is broken: at the foot the header and the case head are pasted over the contact band, so the bar every critic judges against shows a defect that is not on the page · COMMAND retakes the chosen case study shot
- ui-critic · should · astryx-audit.allow.json · the reason for `np-clock` says it wraps the Timestamp "with its mono prefix"; there is no mono face any more · rewrite the reason (the "bangkok" prefix in `note`) · app/apps/napasin-portfolio/astryx-audit.allow.json
- ui-critic · note · owner changes of 2026-12-10, as seen: (1) the label role holds: lower-case, parentheses and secondary colour keep "(works) 04", "(contact)", "(not found)" a voice of their own, and the size step to 17–20px body and the 76px display line keeps the hierarchy clear; nothing went flat. (2) Badges sit well on the dark and light grounds and stay small enough not to move 60 : 30 : 10; only on cobalt they fight (above). (3) The ladder is visible: overlay `#33322F` of the phone menu stands clearly off the dimmed page, the failed frame off the ground; raised `#1B1B19` is not seen in these shots.

## Feedback
