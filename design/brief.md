# Brief: napasin-portfolio

A personal design portfolio, redone from zero. Sources: `inputs/01-redesign-request.md`, `inputs/02-figma-rewrite.md` (the owner's own rewrite, the base of the copy wherever it has the content), `decisions.md` (wins over both), the old site as content and evidence only. The case studies, their evidence and the facts to settle are listed in `board.md`.

## Problem
The current portfolio cannot be read in one sitting: stories are split across spine pages and sub-pages and repeated, 26 of 38 image slots are empty, the home page shows no work, and the work built with AI agents cannot be found or opened.

## Users and roles, and what they do today
| Role | Comes to | Today |
|---|---|---|
| Hiring manager / design lead (equal weight) | screen a candidate in a few minutes: the designer's own part and the evidence | meets a 3D head with four links, then long case pages that point to sub-pages |
| Freelance client (equal weight) | decide whether to start a conversation | same entry; Services exists but the cases speak to hiring managers |
| Owner (maintains content) | see which case still owes evidence or a fact, and publish | edits code; nothing lists what is owed |

No login for anyone. Words readers use: case study, project, role, outcome, prototype, experiment. Devices: phone and desktop.

## Outcome
Number that moves: Not known (no analytics on the old site). Checkable target: every public case study reads alone in 5 to 10 minutes.

## Acceptance criteria
- AC-01 The first screen of the home page says who this is and what they do in one sentence and shows case studies: at 1440 at least three cards whole, at 390 the start of the first card. No 3D, and no asset loads before the text. (R1)
- AC-02 A visitor lists every public case study and filters it by one tag from a closed list; Vibe coding is one of the tags; a filter can be shared as a link. (R2)
- AC-03 Each case study is one page, complete without any other page, 500 to 1,400 words plus figures, and may read in 3 to 5 minutes; no reading time is shown (R3; 500 to 1,400 decided 2026-12-09; length and reading time decided 2026-12-10)
- AC-04 The first screen of a case study states what it is, the designer's part, the result and the tags. (R4)
- AC-05 From a case study the reader reaches the other case studies of its project and one next case study; no page ends without a way on. (R5)
- AC-06 A Vibe coding case study shows what was built and how: a live link or a recording, what the agents did, what was done by hand. (R6)
- AC-07 The owner sees a list of case studies with the evidence each still owes; a case study that owes required evidence from the owner is not public. Until the images arrive, an image not made yet keeps its slot in place as a placeholder that names it; no page shows a broken image. (R7; decisions 2026-12-09)
- AC-08 About and résumé are one page; the résumé can be saved as PDF or printed; contact is reachable from every page. (R8)
- AC-09 Every date, number and role is stated once in one source; pages show it from there and cannot disagree. (R9)
- AC-10 Every page works at 390 and at 1440: no sideways scroll, every action reachable. (R10; decision 2026-12-09)
- AC-11 A freelance client finds what the designer offers and how to work together on a Services page, and can start a conversation from it. (decision 2026-12-09)

## Hard rules
- The workspace's own name never appears: not in text, image, screenshot, recording, file name, URL or metadata. The agent team's public name is **Atelier** (decision 2026-12-09).
- Client names never appear. KindMore and PresScribe may be named (decision 2026-12-09); NRV Knowledge's client is "a restaurant chain", its screens and recording retaken without the client's brand. No patient or personal data; every screen in a figure shows dummy data.
- No phone number on the site; contact is email, LinkedIn and GitHub (decision 2026-12-09).
- The Virtual Agent prototype and Studio 44 are shown by recording only; Studio 44 shows no name, face or clip of the friend (decisions 2026-12-09).
- No cost-per-run or other money figures in the Atelier case study (decision 2026-12-09).
- Only case studies whose required evidence is complete are published; the rest are Draft, readable in the owner view (decision 2026-12-09).
- English only. No CMS, no login; the owner view is unlinked, no-index and left out of the public build (decision 2026-12-09).
- Old copy and the owner's Figma file are content; neither one's layout binds anything. The look is decided at `/direction`.

## Out of scope
Thai version; the 3D avatar home; the portfolio PDF page; a CMS or admin login; a blog; a contact form with a server; a case study about the design system + Figma sync, and the Figma card "Building a System That Scales" (owner 2026-12-09).

## Decider
The owner, against AC-01 to AC-11.

## Constraints
No deadline. English only. Built on this repo's design system with the theme changed for an editorial site; the final stack is decided at delivery. Delivery target: `git@github.com:npsin-oreo/napasin-portfolio.git`.

## Brand facts
Name Napasin Intarayotha; based in Bangkok; title on the site Product & Service Designer (F-13; the current job title is F-30, "UXUI Designer", settled 2026-12-10). The agent team: Atelier. Look: "Studio", chosen at owner check 2 (2026-12-10) and written in `direction.md`: dark ground, lime accent, cobalt as the second colour, Bricolage Grotesque and DM Mono; every case study gets an animated vector cover (GIF). Logo: none; the name is set as a mono label.

Widths: 1440, 390

