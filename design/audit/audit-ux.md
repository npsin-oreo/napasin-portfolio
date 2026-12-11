# UX audit: napasin-portfolio

2026-12-10. The prototype was used in Chrome through Playwright at 1440x900 and at 390x844 with touch, on the dev server (`localhost:5173`). Load weight was measured on the existing `app/apps/napasin-portfolio/dist` build, served locally. No product file was changed. Scripts and screenshots: `/private/tmp/claude-501/s/987958656503/scratchpad/ux-audit/`.

Not tested: a real phone, Safari or Firefox, a screen reader, a real pinch gesture, whether the mail link opens a mail app. `#/owner` was skipped as asked.

Marks: `must` = a visitor is misled or blocked; `should` = a visitor hesitates or loses something; `could` = polish.

## What works (measured)

- Every route: one `h1`, its own `<title>`, `lang="en"`, no console error, no failed request (one aborted cover video on a page change, harmless), no sideways scroll at 390 or 1440.
- All 15 header and footer links go where they say; the current page is marked with `aria-current`; `contact` scrolls to the contact band and moves focus to its heading.
- Keyboard: every stop has a visible ring (2px lime, 3px offset; also on the blue band and on tiles), the skip link works, Esc closes the figure viewer and focus returns to the figure, the recording's Play, position and Full screen are reachable and work with Enter, Space, arrows, Home and End.
- Text contrast passes AA everywhere in both themes (lowest 4.56:1, the 13px labels on the blue band).
- Reduced motion: no cover video is put in the page, the cursor has no transition, scrolling to contact, to the top and to a section is instant.
- Copy email: the button says "Copied" for 3 seconds; with the clipboard blocked the address is selected and "Copy it by hand" shows.
- Tag filters: Back and Forward step through them correctly; an unknown tag gets a clear empty state with a way out. Not found has two ways out plus the nav.
- The résumé prints to one clean A4 page with name, title and contact lines.

## 1. Hiring manager, 90 seconds

| # | Mark | Page, width | What happens | Why it matters | Fix |
|---|---|---|---|---|---|
| H1 | must | `#/case/nursing-handover`, `#/case/symptom-checker`, `#/case/atelier`, both | These three case studies show no real picture at all: 0 figures, 2 + 2 + 1 grey "to come" slots. `presscribe-clinical-notes` has 1 figure (4.1 screens down) and 1 slot. Two of the four works on the home page are among them. | A screener opens a featured work and finds an abstract cover and grey boxes. It reads as unfinished and gives no evidence of craft. | Until the figures exist, show on home only the case studies with real figures (clinic, the three recorded prototypes), or export the Figma frames first. |
| H2 | should | `#/`, both | Level is never stated. The page says "product and service designer", then "(now) uxui designer, 2022 to present". The résumé shows 2019 as the start. No "senior", no years of experience. | "At what level" is one of the three things a screener wants in the first screen; they have to work it out from the résumé dates. | One line in the hero: years in design and in product, and the level being sought. |
| H3 | should | `#/`, both | Work tiles show a title and three tags, no result. The strongest fact on the site ("30,000+ cases documented in 40+ hospitals") appears only on Services and in the résumé. | Nothing tells a 90-second reader which case is the strongest or what the work achieved. | Put the one-line result under each tile title (Services already has these lines); lead with the PresScribe number. |
| H4 | should | `#/`, `#/work`, 1440 | Cmd+click on a tile opens the case in the same tab (middle click opens a new tab). | Screeners open several cases in tabs; this takes them off the list instead. | Let the tile's click handler ignore clicks with a modifier key, so the link's own behaviour applies. |
| H5 | should | `#/about`, both | "Save as PDF" opens the print dialog; the tab title at that moment is "About · Napasin Intarayotha", so the saved file gets that name. There is no PDF file to download. | The file lands in a recruiter's folder named "About". On a phone, printing to PDF takes several more steps. | Set the title to "Napasin Intarayotha, résumé" while printing; better, ship a real PDF and link it. |
| H6 | should | all | No link preview data (no `og:` tags) and an empty favicon. With hash routes every shared link previews as the home page, or as nothing. | A portfolio link is pasted into LinkedIn, Slack and email; it shows a bare URL and a blank tab icon. | Add a favicon and `og:title`, `og:description`, `og:image`; decide on real paths instead of hash routes at delivery. |
| H7 | could | `#/about?section=resume`, 1440 | The "Résumé" heading lands at y=40 under the 49px sticky header: its top is cut. Fine at 390 (y=75). | The landing looks slightly off. | `scroll-margin-top` of about 72px on the résumé section. |
| H8 | could | `#/`, both | Covers are abstract animations; no real screen is visible anywhere on home. | A screener judging visual craft sees no product UI before opening a case. | Owner's decision; one real screenshot in the hero or on hover would answer it. |
| H9 | could | all | "My part" is written three ways: "Service Designer", "Product and brand designer", "Designer and lead of the team". Section labels read "(06) what i learned", "(03) what i did by hand". | Small signs of an unfinished edit. | One capitalisation rule; keep "I" upper-case in labels. |

Path counts: strongest case 1 click from home; résumé PDF 2 clicks (résumé, Save as PDF); contact 1 click from any page.

## 2. Design lead reading a case study (`clinic-from-zero`, `va-prototype`)

| # | Mark | Page, width | What happens | Why it matters | Fix |
|---|---|---|---|---|---|
| D1 | must | `#/case/atelier`, `#/services`, both | The head of the Atelier case says "The recording follows one run from brief to review", and Services says "shown as a recording of one run". The page shows "recording to come". | A claim of evidence that is not there. | Remove both lines until the recording exists, or record it. |
| D2 | must | any case, 1440 | Clicking an item of "on this page" replaces the address with `#flow`. Reloading or sharing that address opens the home page. `#/case/clinic-from-zero#result` answers Not found. | A lead who jumps to a section and copies the link sends colleagues to the wrong page. There is no working link to a section. | Keep the route in the address: scroll in code and write `#/case/<slug>?section=<id>`; read it on load. |
| D3 | should | any case, 1440 | Each outline click adds a history entry: after three clicks Back must be pressed four times to return to the work list. | Back feels stuck. | Use `history.replaceState` for section jumps. |
| D4 | should | `clinic-from-zero`, both | The body speaks as "we" throughout ("we asked", "we identified", "we timed"). "My part" is only the title "Service Designer". The result has no number, though the text says every station was timed. No year appears on any case study. | The lead cannot tell what this designer did personally, how much changed, or when. | Two or three "I did" lines under My part; one before/after figure from the timing; the years in the credit block. |
| D5 | should | `#/work` → case → Back, both | Back returns to the top of the list (y=0), not to where the reader was (y=900 in the test). | After each case the reader scrolls the list again to find the next one. | Remember the scroll position per history entry and restore it on Back and Forward. |
| D6 | should | figure viewer, both | A single click or tap on the open figure does nothing; only a double click or double tap zooms (to 2x at 1440, 3.2x at 390). Nothing says so. At 390 "Tap to enlarge" opens the picture at 390px wide against 310px on the page. | Desktop screenshots 2880px wide stay unreadable on a phone unless the reader guesses the gesture. | Zoom on the first tap, or show "double-tap to zoom" in the viewer. |
| D7 | should | `va-prototype` recording, 1440 | In full screen there is no pointer at all: the native cursor is hidden by `html.np-cursor-on * { cursor: none }` and the site's cursor is not inside the full-screen layer. The native controls are showing. | The reader cannot see where they point while trying to pause or leave full screen. | Turn the custom cursor off while `document.fullscreenElement` is set. |
| D8 | should | any case, 390 | No outline and no progress mark. `clinic-from-zero` is 9,511px (11.3 screens), `va-prototype` 7,468px (8.8). The only jump is "back to top" in the footer. | A phone reader cannot skip to the result or see how much is left. | A collapsed "on this page" control under the head, or a sticky one. |
| D9 | should | `va-prototype` recording, 390 | A 1440-wide Thai interface plays at 342px wide. The position slider is about 140px long with a 20px thumb. | Nothing on screen is legible; the captions carry the whole story. Seeking is fiddly. | Start in full screen (landscape) on phones, or crop the recording to the part being described. |
| D10 | could | recording, both | The recording has no sound; the label says "0:39 · captions on" only. | A reader turns the volume up and waits. | "0:39 · no sound · captions on". |
| D11 | could | `va-prototype`, both | Order is: what was built, what the agents did, what I did by hand, then the problem. | The reader meets the answer before the question. "My part" itself is very clear here. | Move a two-line problem above the recording. |
| D12 | could | any case, 1440 | The animated cover is 611px tall under the head, so the first real figure sits 1.5 to 2.5 screens down. | Evidence starts late. | A shorter cover band on case pages. |

What helps: the head (what, result, my part, tags) fits the first screen at both widths; the outline is sticky and marks the section being read; captions are on by default and describe each step; nothing of the recording loads before Play (1,264 KB saved); the page ends on the next case study. Reading: 762 and 706 words, about 4 minutes.

## 3. Client arriving on `#/services`

| # | Mark | Page, width | What happens | Why it matters | Fix |
|---|---|---|---|---|---|
| C1 | must | `#/services`, both | Same as D1: the proof line for "Design ops with AI agents" promises a recording that does not exist. The proof for "Product design, 0→1 and 1→n" is `nursing-handover`, which has no figure. | The offer says "each with a case study to show for it"; two of five proofs do not show it. | Point each offer at a case with real figures, or finish those two first. |
| C2 | should | `#/services`, both | The offer and the next step are clear, but nothing says how long a typical piece of work is, when the designer is free, how fast a reply comes, or how this fits beside the full-time job named on home. | These are a client's first questions before writing. | One line in the "Start a conversation" card: availability, typical length, reply within N days. |
| C3 | could | `#/services`, 1440 | In the card the address is plain text; the link is the 72px "Email me" under it. | People click the address. | Make the address the link, as the footer does. |
| C4 | could | `#/services`, 390 | "start a conversation ↓" is 143x20px. The card itself is 3,370px down, in the footer. | The one action of the page is a small target. | Make it a button of 44px. |
| C5 | could | `#/services`, both | The mail link fills the subject ("Project enquiry") and no body. | The card asks for "the problem, the timing and who is on the team". | Prefill those three as lines in the body. |
| C6 | could | `#/services`, 1440 | Five 107px-wide thumbnails each load and play their cover video: 1,325 KB of video. | Weight with no benefit at that size. | Stills only for thumbnails. |

What works: four offers, each with what the client gets; three ways to work together; the card stays in view while scrolling at 1440; at 390 the footer band takes the card's words. Copy email and its blocked-clipboard fallback both work.

## 4. Mechanics

### Navigation

| # | Mark | Page, width | What happens | Why it matters | Fix |
|---|---|---|---|---|---|
| N1 | should | every page change, both | Focus is meant to move to the new page's `h1` but stays on `body`. The code looks for `main h1`; the page's main region is a `div[role=main]`, so nothing matches. "Back to top" has the same miss: focus stays on the link in the footer. | A keyboard or screen reader user starts each new page from the top of the header. | Query `[role="main"] h1` in `useScrollTopOnRoute` (shared.tsx) and in the footer link (Shell.tsx). |
| N2 | should | — | See D2, D3, D5: section links, history entries, scroll position on Back. | | |
| N3 | could | `#/case/<slug>?figure=2`, both | The link opens the figure. After closing, the address still has `?figure=2`, so a reload opens it again. Opening a figure by hand never writes this address. | The shareable figure link exists but cannot be discovered. | Write `?figure=n` with `replaceState` on open, remove it on close. |
| N4 | could | `#/work`, both | Headings go from `h1` to `h3` (the tiles); every other page has no skipped level. | Minor for screen reader navigation. | Tiles as `h2` on the index. |
| N5 | could | `#/about?section=resume` | The title stays "About · …" while the nav marks "résumé". | Tab and history show the wrong name. | "Résumé · …" for that address. |

### Keyboard and the custom cursor

| # | Mark | Page, width | What happens | Why it matters | Fix |
|---|---|---|---|---|---|
| K1 | should | all, 1440 | Over running text the native cursor is `none` and a 24px white dot shows instead of the I-beam. Selecting text still works. | A lead copying a sentence cannot see where the selection starts. | Over text that is not a link, hide the dot and let the I-beam show, as is done for fields. |
| K2 | should | `#/work` 1440, `#/` 390 | Inside a tile, the row of tags and the space right of it do not open the case; the cursor still shows "View case" there. At 390 on `#/work` the same spot does open it. | A click or tap that looks valid does nothing. | Stretch the tile's link over the whole tile. |
| K3 | could | figure viewer, 1440 | Opening or closing the viewer without moving the mouse leaves no pointer on screen (ours is in the other layer, the native one hidden) until the mouse moves. | A brief "where is my pointer". | Move the cursor element on the viewer's open and close, not only on pointer move. |
| K4 | could | any page, 1440 | After scrolling with the wheel the cursor keeps its last state ("View case") although the tile has moved away, until the mouse moves. | Stale label. | Re-read the element under the pointer on scroll. |
| K5 | could | covers, reduced motion | The 700ms zoom of a cover's still on hover still runs with reduced motion. | The one motion left. | Add it to the reduced-motion rule. |
| K6 | should | `#/`, `#/work`, `#/services` | Up to four cover videos loop at once with no way to pause them (reduced motion is the only switch). | Moving content that never stops distracts from reading; WCAG 2.2.2 asks for a pause. | Play a cover only on hover or focus, or stop after one loop. |

### Touch at 390

Targets under 44px (measured): hero links "about and résumé" 136x24 and "services" 63x24; "all work" 51x20; nine tag links 24 high, 8px apart; "← all work" 67x20; "Jump to résumé" 119x24; "start a conversation ↓" 143x20; footer address 212x28, LinkedIn 72x24, GitHub 62x24, "back to top" 85x20; filter options 36 high; recording slider thumb 20x20. Header, menu items, Copy email, Save as PDF, Play and Full screen are 44.

| # | Mark | What happens | Fix |
|---|---|---|---|
| T1 | should | The links above are text-sized. The smallest are the 20px ones and the tag links. | 44px hit area on the standalone links (padding, not bigger type); 12px between tags. |
| T2 | — | Menu: opens as a dialog, six items 303x44, Esc and Close work, focus returns to the button, Contact scrolls to the band, the page behind is locked. No finding. | |
| T3 | — | Tag filter: a select with counts; picking a tag updates the address, Back restores it. Works. | |
| T4 | — | Home carousel: swipes, the arrows are 44px and disable at each end, a vertical swipe on it scrolls the page. Works. No sideways page scroll. | |
| T5 | — | Viewer: system Back closes it and keeps the place; Close is 44px. Zoom: see D6. | |

### Reading

- Body text in case studies: 21px at 1440 with 46 to 66 characters a line (median about 54); 19px at 390 with about 33 a line. About and the résumé: 17px and 16px. Good.
- Smallest text is 13px, used for some 40 labels a page, lower-case, in secondary colour. It passes contrast; it is small for the phone.
- Alt text: present on every image, none empty; figures describe what is shown, covers describe the drawing. Link texts read alone ("PresScribe: read the case study", "Next case study: …").
- `could`: the default is always dark; a visitor whose system is light still gets dark. The switch is remembered.

### Performance (the `dist` build, cold cache)

JS and CSS are one file each: 1,277 KB and 534 KB as written, 397 KB and 66 KB gzipped. The first figure below assumes the host compresses text; the second is uncompressed.

| First load | Requests | Transfer | Of which video | Images |
|---|---|---|---|---|
| `#/` 1440 | 17 | about 2.7 MB (4.0 MB) | 1,799 KB, 5 files | 312 KB |
| `#/` 390 | 11 | about 1.5 MB (2.8 MB) | 691 KB, 2 files | 195 KB |
| `#/work` 1440 | 22 | about 3.2 MB (4.6 MB) | 2,305 KB, 8 files | 344 KB |
| `#/work` 390 | 17 | about 2.0 MB (3.3 MB) | 1,075 KB, 3 files | 344 KB |

| # | Mark | What happens | Why it matters | Fix |
|---|---|---|---|---|
| P1 | should | On `#/work` at 1440 all eight cover videos load on arrival; five are below the screen (the rule is "within half a screen", and the masonry puts them there). On home one off-screen cover loads. | 2.3 MB of video before the visitor scrolls. | Load a cover's video only when it is on screen; keep `preload="none"` until then. |
| P2 | should | The figure viewer keeps a hidden full-size `<img>` in the page for every figure, so all of them load on arrival and `loading="lazy"` has no effect. `va-prototype`: 1,804 KB of `-full.jpg` files nobody asked for. `clinic-from-zero`: 1,239 KB of figures at load. | Each case study costs 1.2 to 1.8 MB more than it shows. | Render the viewer only while it is open. |
| P3 | should | `#/work` at 1440 shifts after first paint: CLS 0.14 on the build, 0.59 on the dev server (good is under 0.1). The tiles are laid out once, then packed by the masonry code, and the footer jumps. 0 at 390; 0.00 to 0.03 elsewhere. | The list visibly jumps on a slow machine. | Run the masonry measure in `useLayoutEffect`, or give the grid its packed layout in CSS. |
| P4 | should | Nothing is in the HTML before the script: `index.html` has an empty root, and the text waits for 463 KB (gzipped) of JS and CSS. | On a slow phone connection the visitor sees a blank dark page for seconds; AC-01 says no asset loads before the text. | Prerender the pages at delivery; split the owner view and the viewer out of the first chunk. |
| P5 | could | Largest files: `index.js` 1,277 KB; `va-prototype.mp4` 1,264 KB (on Play only); `presscribe-cover.png` 787 KB; `nursing-handover.mp4` cover 616 KB (the others are 306 to 451 KB); `kindmore-exam-note.png` 586 KB; `still-*-full.jpg` 320 to 587 KB each; the portrait is 600px wide (94 KB) for a 60px slot on home. | | Re-encode the one heavy cover; PNG screenshots to WebP or JPEG; a small portrait for home. |

No console error and no failed request on any route at either width.

### Motion

With `prefers-reduced-motion: reduce`: covers stay as stills (0 `<video>` in the page), the cursor follows without easing or transitions, entrances show at once, and contact, top and section jumps are instant. One leftover: K5.

### Content gaps a visitor notices

- Seven "to come" slots on five case studies: exam-room photo (clinic), delivery contexts (PresScribe), handover document and prototype (nursing), reframe diagram and flow screens (symptom checker), recording (Atelier). See H1, D1.
- Dates agree between home, About and the résumé (2022 to present; 2020 to 2022; 2019 to 2020). The title differs by design ("Product & Service Designer" on the site, "UXUI Designer" as the job); see H2. Education has no years.
- No placeholder text, no `[draft]` mark, no broken image, no dead link found. The only self link is "All" on `#/work`, which is the current filter and marked as such.
- The résumé's "Virtual Agent" project links to the prototype experiment, since the Virtual Agent case study is a draft.

## Top 10, by how much each hurts a visitor

1. **H1** `must`: three case studies, two of them featured on home, show no real figure, only "to come" slots.
2. **D1 / C1** `must`: the Atelier head and Services promise a recording that is not there.
3. **D2** `must`: an outline click turns the address into `#flow`; reload or share lands on home; no section link works.
4. **H2 + H3** `should`: level is never stated, and tiles show no result; the 30,000+ figure is not on home.
5. **P4 + P1 + P2** `should`: blank page until 463 KB of script; 2.3 MB of cover video on `#/work`; 1.2 to 1.8 MB of hidden full-size figures per case.
6. **D4** `should`: in the lead case "my part" is a title and the body says "we"; the result has no number and no year.
7. **D6** `should`: figures zoom only on a double tap that nothing announces; on a phone desktop screenshots stay unreadable.
8. **D5 + D3** `should`: Back returns to the top of the list, and outline clicks pile up in history.
9. **D8 + D9** `should`: on a phone a case is 9 to 11 screens with no outline, and the recording plays at 342px wide.
10. **D7 + K1 + K2** `should`: no pointer in full-screen video; no I-beam over text; the tag row of a tile is dead; Cmd+click (H4) opens in the same tab.
