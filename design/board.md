# Board: napasin-portfolio

Status: `planned` → `ready` (owner check 1) → `building` → `merged` → `corrected`

Where it stands (2026-12-10): owner check 1 passed; owner check 2 passed and the direction "Studio" is merged on `main` (`design/direction.md`). C-00, C-01 and C-02 already have their key screens on real routes from the direction work (`#/`, `#/work[?tag=]`, `#/case/clinic-from-zero`); their builds complete them. Every case is ready for `/build`.

Two meanings of "case": the rows below are **flow cases** (what gets built). The portfolio's own **case studies** are content, listed in the Content inventory further down; they all use the C-02 page (and C-03 for Vibe coding).

| Case | Does | Covers | Priority | Size | Units (Cx/Av/Si/Mi) | Mandays UX + UI | Build guess | Order | Status |
|---|---|---|---|---|---|---|---|---|---|
| [C-00](cases/C-00-shell-and-shared.md) Shell, contact, shared states | frame, contact band on every page, not found, image slots and covers, figure failed, content rules | AC-07 (rule), AC-08, AC-09, AC-10 | must | S | 6 (0/1/2/3) | 0.85 + 1.00 | ~5 USD | 1 | merged |
| [C-02](cases/C-02-read-a-case-study.md) Read a case study and move on | case study template, figure viewer, project page, next | AC-03, AC-04, AC-05, AC-07, AC-09, AC-10 | must | M | 7 (1/1/1/4) | 1.30 + 1.40 | ~12 USD | 2 | merged |
| [C-01](cases/C-01-home-and-work-index.md) Home and work index | who this is, works and experiments on home, Mixed Gallery index, tag filter | AC-01, AC-02, AC-10 | must | S | 5 (0/2/1/2) | 0.85 + 1.00 | ~5 USD | 3 (parallel) | merged |
| [C-03](cases/C-03-vibe-coding-case-study.md) Vibe coding case study | recording or live link, agents vs by hand | AC-06, AC-03, AC-04 | must | S | 4 (0/1/1/2) | 0.60 + 0.70 | ~5 USD | 3 (parallel) | merged |
| [C-04](cases/C-04-about-and-resume.md) About and résumé | one page, save as PDF | AC-08, AC-09, AC-10 | must | S | 4 (0/2/0/2) | 0.70 + 0.80 | ~5 USD | 3 (parallel) | merged |
| [C-05](cases/C-05-services-and-contact.md) Services | offers with proof, start a conversation | AC-11, AC-08, AC-10 | must | S | 2 (0/1/0/1) | 0.35 + 0.40 | ~5 USD | 3 (parallel) | merged |
| [C-06](cases/C-06-owner-evidence.md) Owner evidence view | statuses, owed and to-come items, preview, facts to settle | AC-07, AC-09, AC-03 | must | M | 7 (0/1/3/3) | 1.00 + 1.20 | ~12 USD | 3 (parallel) | merged |

Total: 7 cases · S 5 / M 2 / L 0 · 35 units · 5.65 UX + 6.50 UI = **12.15 mandays** · build here **~49 USD** (guess, per `knowledge/ux/estimate.md` §5). No size changed in this update: the owner's answers and the look change content and states inside the cases, not their screens. Part of the UI of C-00, C-01 and C-02 was spent in `/direction`, so their builds will likely come in under the guess; the guess is kept as the ceiling.

Not in that estimate: writing the case studies. There are 12 (card 8 is out). The first build now writes **nine** bodies, not six: the six `must` ones (Ord 1 to 5 and 7) and the three `should` experiments (9, 10, 11), because home's experiments band and the Vibe coding filter are the look the owner passed at check 2 and they show only public case studies. Five `must` ones have the owner's own text in Figma, so `uwd` edits rather than writes. Here about 2 to 3 USD each with `uwd`, so the run is about 49 + 20 to 27 = **~69 to 76 USD** (was ~61 to 67; +3 bodies). Also outside the estimate and done by COMMAND outside the cases: the animated cover of every case study (decision 2026-12-10) and the recordings of 7, 9, 10 and 11 from their product repos. Figures the owner must make are listed below as **owed** and are not estimated.

Build order:
1. C-00 first: completes the shell already on `main` (menu at 390, figure failed, image slots, the cover rule R12, the light scheme, Not found) with the Facts list below as its content.
2. Before C-02 and C-03 are built: `uwd` writes the bodies of Ord 1 to 5, 7, 9, 10 and 11, 500 to 1,400 words each, from the sources in the Content inventory, straight into the content source, and clears the "Unfinished in the owner's file" list. *figma* figures are exported only if the Figma plan allows this month; otherwise they stay as placeholder slots (decision 2026-12-09) and do not hold the case study back (C-06 R1). The C-01, C-02 and C-03 smoke steps run on these bodies, not on stand-in text.
3. C-02 (the page every case study uses, crossing home → case → project → next).
4. The rest in parallel: C-01, C-03, C-04, C-05, C-06. Covers and recordings arrive from COMMAND as they are made; a case study whose recording is not made yet stays Draft (C-03 R1) and drops off the public lists, which C-01's "few" state already handles.

A case study whose body is not written yet is a **Draft** (C-06 R1: words owed), never a failure: it is not marked to publish in the prototype, so it cannot become Held, and no smoke step opens it. The `later` body (13; 12 dropped by the owner, 2026-12-10) are written when the owner asks.

If the owner wants less: the flow cases are all small and tied to a requirement; cut **content** instead. Move the `should` experiments back out of the first build (saves ~8 USD; home's experiments band then shows Atelier alone), and in C-06 drop Preview (one Simple unit, 0.35 mandays; C-06 then falls to S).

## Requirement coverage

| AC | Requirement | Cases |
|---|---|---|
| AC-01 | first screen: who and cases | C-01 (C-00 R7 and R12: nothing heavy first, covers load their still first) |
| AC-02 | list and filter by tag, Vibe coding a tag | C-01 (C-00 R3: tag lists) |
| AC-03 | one page, complete, 500 to 1,400 words; may read in 3 to 5 minutes; no reading time shown (owner 2026-12-10) | C-02, C-03, C-06 (length check) |
| AC-04 | first screen: what, my part, result, tags | C-02, C-03 |
| AC-05 | project siblings and next, no dead end | C-02 (C-00 R1: way back) |
| AC-06 | Vibe coding: live or recording, agents vs by hand | C-03 |
| AC-07 | owed list for the owner; an image still to come keeps its slot as a named placeholder, never a broken image | C-06, C-02, C-00 R4 and R5 |
| AC-08 | about and résumé one page, PDF, contact everywhere | C-04, C-00, C-05 |
| AC-09 | one source of facts | C-00 R2 (owns the Facts list), C-02, C-04, C-05, C-06 |
| AC-10 | 390 and 1440 | all, C-00 R8 |
| AC-11 | services for a freelance client | C-05 |

## Content inventory (case studies)

Base: the owner's own cut in Figma (`inputs/02-figma-rewrite.md`): six works, the experiment cards, "How I work". Order = the owner's order; home shows the public **Works** (Ord 1 to 6) and the public **Experiments** (every case study whose discipline is Vibe coding, in this order). Ord numbers are ids and are kept; 8 is not used (card dropped by the owner 2026-12-09). Tags: three per case study, discipline · domain · focus, from the closed lists in C-00 R3 (owner 2026-12-09); the filter offers discipline and domain only.

Sources: **Figma** = `inputs/02-figma-rewrite.md`, the base of the copy; **old** = the old site (its own repo, branch `main` on GitHub), used for evidence and detail; **repo** = a product repo.

Covers: every case study gets a new animated vector cover (GIF with a still first frame, decision 2026-12-10; since f-07 a short silent video with a JPEG still, depth and surface), made by COMMAND outside the cases. A cover is never owed by the owner and is not listed per row. Until a case study's cover exists, its cover slot shows the still in use today (1, 3, 4, 5) or the cobalt "cover to come" slot (C-00 R12). The old cover pictures (✓ front, ✓ PresScribe screens, ✓ VA cover, idea-to-release cover) are no longer covers; where useful they stay as body figures.

Figures: ✓ = file exists (old site's `public/images/` or already in the app); *figma* = a frame in the owner's Figma file, exported when the plan allows, a placeholder slot until then (not owed); *repo* = shot or recorded from the product repo by COMMAND during `/build` (not owed); **owed** = must be made by the owner. Req = required to publish, opt = shown as a placeholder slot until it exists (decision 2026-12-09). "Proto status" holds once the body is written.

| Ord | Slug | Title | Project | Tags | Sources | Words | Figures | Proto status | Priority |
|---|---|---|---|---|---|---|---|---|---|
| 1 | clinic-from-zero | Designing a Clinic from Zero | KindMore | Service design · Healthcare · Operations | Figma §1; old kindmore §1, §2, §5, §6, research §1 to §3, product §4 (registration), LINE parts | 700-1,000 | req ✓ blueprint, ✓ line-flow, ✓ exam note, ✓ problem triangle (*figma*, exported); opt ✓ front, **owed** measure (the old file is a stock photo), **owed** registration V1 → V2 (dummy data), **owed** exam-room photo with no faces | Published | must |
| 2 | clinic-operating-interface | Clinic's Operating Interface | KindMore | Product design · Healthcare · Workflow | Figma §2; old kindmore/product §1, §2, §3, §5, kindmore §3 | 600-1,000 | req ✓ exam note, **owed** front-desk home, **owed** medication card and coded shelf (check the Figma "Final design" frames first: if they hold them, they are *figma*); opt **owed** ICD-10 close-up | Draft | must |
| 3 | presscribe-clinical-notes | Turn Voices into Clinical Notes | PresScribe | Product design · Healthcare · Clinical notes | Figma §3; old presscribe/application, presscribe §3 to §5, presscribe/integration | 600-1,000 | req ✓ screens (the old cover, now a body figure), *figma* the four delivery contexts (app, web, HIS, Chrome extension); opt **owed** plain-text note format, low-confidence drug held | Published | must |
| 4 | nursing-handover | Rethinking Nursing Documentation | PresScribe | Research · Healthcare · Workflow | Figma §4; old presscribe/nurse-note, presscribe §2 | 700-1,000 | req *figma* the current handover document (redrawn with dummy data), *figma* the prototype (capture → structure → review → handover); opt ✓ research | Published | must |
| 5 | symptom-checker | A Smarter Symptom Checker | not known (F-34) | Research · Healthcare · Patient experience | Figma §5 only (not in the old site) | 750-1,000 | req *figma* flow screens (start, body area, pain scale, summary, next step); opt *figma* the reframe diagram | Published | must |
| 6 | voice-ai-call-centers | Voice AI for Call Centers | Virtual Agent | Product design · Enterprise · Voice AI | Figma lists it, no page written; old virtual-agent §1, §2, §3, §5 (operator console) | 700-1,100 | req **owed** platform IA, **owed** playbook builder; opt **owed** health dashboard, ✓ capacity | Draft | should |
| 7 | atelier | Designing How Design Works | Atelier | Vibe coding · Design practice · Operations | Figma card and "How I work" §2; repo: workspace `CLAUDE.md`, agent definitions, `knowledge/`; old idea-to-release as history | 800-1,200 | req *repo* board, a case file, a review note with its shot, recording of a run (all with the workspace name removed) | Published | must |
| 9 | studio-44 | Designing With an AI Partner | Studio 44 | Vibe coding · Personal · Creative tools | Figma card only; repo `products/studio-44` | 700-1,000 | req *repo* recording (no name, face or clip of the friend), 2-3 screens | Published | should |
| 10 | va-prototype | A Prototype the Developers Can Run | Virtual Agent | Vibe coding · Enterprise · Voice AI | repo `products/virtual-agent-platform` brief, board, delivery | 700-1,000 | req *repo* recording (recording only), 2-3 screens from its `design/review/direction/` | Published | should |
| 11 | nrv-knowledge | NRV Knowledge: What a Branch Learns Stays | NRV Knowledge | Vibe coding · Food & beverage · Knowledge | repo `products/nervous-system` brief, board | 700-1,000 | req *repo* recording and screens reshot without the client's brand | Published | should |
| ~~12~~ | ~~va-brand~~ | ~~A Logomark and a Bilingual Voice~~ | ~~Virtual Agent~~ | ~~Brand · Enterprise · Voice AI~~ | ~~old virtual-agent §4~~ | | | Dropped by the owner, 2026-12-10 | |
| 13 | this-portfolio | This Portfolio, Built the Same Way | Atelier | Vibe coding · Design practice · Operations | this product's repo, after delivery | 600-900 | req *repo* board, before/after, recording | Draft | later |

"How I work" (Figma, three points) is not a case study: it is one content block shown on About (C-04) and Services (C-05). Its point 2 holds F-12 ("10 gates") and is shown without the number until F-12 is settled.

### What happened to the 15 planned before

| Old | Now |
|---|---|
| 1 kindmore-blueprint | merged into 1 (its spine) |
| 5 kindmore-registration | merged into 1, the "shorten registration" step (Thai ID card reader, separate Thai and international paths); V1 → V2 kept as an optional figure |
| 7 kindmore-measurement-loop | merged into 1, the Result (how each station was timed); also behind "How I work" §2 |
| 9 kindmore-line | merged into 1, the Connect step |
| 8 kindmore-his | merged into 2 |
| 2 presscribe-one-button | merged into 3 |
| 11 presscribe-his-integration | merged into 3, the four delivery contexts and "Trading adoption for integration" |
| 10 presscribe-nurse-note | merged into 4; the story changes from "stopped at wireframes" to the shift handover (F-31) |
| 4 va-operator-console | merged into 6, the owner's title |
| 3 agent-team | becomes 7 under the owner's card title |
| 13 studio-44 | becomes 9 under the owner's card title "Designing With an AI Partner" (owner 2026-12-09) |
| 6 va-prototype, 14 nrv-knowledge | stay as their own `should` experiments (owner 2026-12-09) |
| ~~12 va-brand~~ | dropped by the owner, 2026-12-10 |
| 15 this-portfolio | stays, `later` |

Out: the design system + Figma sync, and the Figma card "Building a System That Scales" that stood for it (owner 2026-12-09); idea-to-release as its own case study (history inside 7); the 12 anchor cards of the old index. New with no old source: 5 (Symptom Checker).

Titles carry no number that is a fact (C-02 R9). The owner's overview line of 1 ("… with 20 min door to door") carries F-09 and is shown without the number until it is settled. Result in words on the first screen (C-02 R3) because the number is unsettled: 1 (F-09, F-10) and 6 (F-03, F-11). 3 shows the settled F-24 (30,000+ cases, 40+ hospitals) and leaves "40% time saved" (F-06) out.

### Unfinished in the owner's file (for `uwd`; not published as written)

- Résumé "leadership": the entry "team improving · Looloo Technology" has a placeholder in Thai, not text. Left out of the page and the print until the owner writes it.
- Case 4, "Trading Completeness for Relevance": the sentence starts mid-thought ("It was to preserve…"); its first half is missing.
- Case 3, Result: below the numbers the file repeats the three "What I learned" bodies of case 2; drop them. Case 3's own "What I learned" ends without a full stop on its second point.
- "Looloo tecnology" on the home career line is misspelt: Looloo Technology.
- Smaller, for the same pass: "l'm" with a lower-case L (About headline), "base in Bangkok", "who start from craft", "jc&co communication" (the résumé's company name is JC&CO Communications, F-16), lower-case "i" in "What i learned" and "How i work", case 3 and 4 page tags swapped (use the home tags, as in this table).

## Facts (content owned by C-00)

The one source of every date, number, role and team line (C-00 R2, AC-09). Pages, tiles, the résumé, Services and the owner view read from here; a body refers to a fact by id, it does not retype it. A number not in this list is not used anywhere. Settled facts show as written; facts to settle are left out until the owner settles them, and then move up to Settled with their date.

### Settled

Source: "old" = the old site; "Figma" = `inputs/02-figma-rewrite.md`; "owner" = `decisions.md`. "As of" is given only where a source gives one.

| Id | Fact | Value | Source | As of | Used by |
|---|---|---|---|---|---|
| F-13 | Name, title on the site, place | Napasin Intarayotha · Product & Service Designer · Bangkok, Thailand | old `lib/site.ts`, `app/resume`; Figma home ("a product and service designer"). The current job title is F-30 | not given | C-00, C-01, C-02 author line, C-04 |
| F-15 | Job: Looloo Technology | 2022 to present · Bangkok (title: F-30, UXUI Designer) | old `app/resume`; Figma résumé "2022 - Current", home career line, About "Early 2022" (all agree) | not given | C-01 current job, C-04 |
| F-16 | Job: JC&CO Communications (PR agency) | Graphic Designer · 2020 to 2022 · Bangkok | old `app/resume`; Figma résumé and home (agree) | n/a | C-04 |
| F-17 | Job: Workprint Studio | Packaging Designer · 2019 to 2020 · Bangkok | old `app/resume`; Figma résumé and home (agree) | n/a | C-04 |
| F-18 | Education and courses | B.A. Communications Art & Design, KMITL; Advanced Design System "One-to-Many" (Day-1 Academy); AI Design System Bootcamp (Design Lasyyy) | old `app/resume`; Figma résumé (agree) | n/a | C-04 |
| F-19 | Languages | Thai (native) · English (professional working proficiency) | old `app/resume` | n/a | C-04 |
| F-20 | KindMore: my role across the project | End-to-end Product & Service Designer, solo designer on the team; owned LINE OA, the clinic HIS, the PresScribe integration; led the service blueprint | old `app/work/kindmore` | n/a | 1, 2, project page, C-04 |
| F-21 | KindMore: team | PM, 4 engineers, QA, consulting doctors; layout, ops and measurement with the wider team | old `app/work/kindmore` | n/a | same as F-20 |
| F-22 | PresScribe: my role across the project | End-to-end Product & Service Designer, solo designer; owned all UX and UI, the design system, note formats and ICD-10 flow, integration UX | old `app/work/presscribe` | n/a | 3, 4, project page, C-04 |
| F-23 | PresScribe: team | PM, ML engineers, QA, consulting doctors (the same crew as KindMore) | old `app/work/presscribe` | n/a | same as F-22 |
| F-24 | PresScribe: reach | 30,000+ cases documented · 40+ hospitals · App Store and Google Play | old (all pages agree); Figma §3; owner 2026-12-09: settled without an "as of" | not given (owner) | 3, project page, C-04, C-05 |
| F-25 | Virtual Agent: my role | Product and brand designer, solo; features scoped by PM; the agent itself (voice, intents) owned by ML | old `app/work/virtual-agent` | n/a | 6, 10, C-04 |
| F-26 | Virtual Agent: team | PM (feature requirements), BD (business case), ML (voice, intents, latency) | old `app/work/virtual-agent` | n/a | 6 |
| F-27 | Virtual Agent: stage | POC piloted with enterprise trial clients; MVP redesign in development | old `app/work/virtual-agent` | not given | 6, 10, C-04 |
| F-28 | idea-to-release (history in 7) | open source (MIT), a Claude Code plugin; 26 skills, 8 agents, 6 commands, 6 gates | old `app/work/idea-to-release`, `app/resume` | not given | 7 |
| F-29 | Facts of the repo case studies (7, 9, 10, 11, 13) | read from each product repo's `design/board.md` and git log when `uwd` writes the body, added here then as their own rows; no money figures | the product repos named in the Content inventory | the date read | 7, 9, 10, 11, 13 |
| F-30 | Current job title at Looloo | UXUI Designer | owner 2026-12-10 (settled; was open with "product designer", "UX/UI designer" and "UX/UI Designer → Product & Service Design") | n/a | C-01 current job, C-04 résumé experience (screen and print) |
| F-32 | KindMore: clinic staffing | 2 staff and 1 doctor run the clinic | Figma §1; old research ("one doctor in one room") agrees | not given | 1, 2 |
| F-02 | KindMore dates | Late 2024 | owner 2026-12-11 (wins over the old site: "2023 →" About, "2025-26" work index, "Sep 2025 → Mar 2026 opening" old case) | n/a | 1 (credit "When"); 2 unwritten, no year |
| F-33 | Credit rows of case studies 1 to 5 | role, scope, worked with and skills of each, as written in Figma §1 to §5 (5's row names no project and no KindMore team) | Figma | n/a | 1 to 5 (C-02 first screen) |

### To settle (owner)

The values found; none is picked. Until settled, each is left out of the pages named (C-00 R2), with the line that holds it; it does not block publishing.

| Id | Fact | Values found | Left out of |
|---|---|---|---|
| F-01 | PresScribe dates | "2022 →" (old work index, old About; Figma About "Early 2022 … products like PresScribe"); "Mid 2024 → early 2025 release" (old case) | 3, 4, project page, About |
| F-03 | Virtual Agent operators | title "six kinds of operator" and "six product areas" over a table of five roles | 6 |
| F-04 | Virtual Agent dates | "2023 →" (old work index); none in the case | 6, 10 |
| F-05 | KindMore registration speed | "~30% faster than the clinics we surveyed", no method given | 1 |
| F-06 | PresScribe documentation time | "30-40% less per case" (old case); "down a third" (old work index); "40% time saved per case" (Figma §3); no method given | 3, About |
| F-07 | Design-system pipeline speed | "~40% faster" (old résumé, old design-system case) | About (the résumé bullet is dropped with the design-system work) |
| F-08 | Years in healthcare AI | "4 years" (old About; Figma About "4 years in AI healthcare"); PresScribe "Mid 2024" (old case) | About, Services |
| F-09 | KindMore visit time | "~20 min" door to door (old, Figma); stages: old five add to 21; Figma four: registration ~3, wait ~5, consult ~8, payment & pharmacy ~5, also 21; consult "~8 min, nearly 40%" (8 of 20 is 40%, of 21 is 38%) | 1 (title line and result), 2 |
| F-10 | KindMore numbers as of when | 800+ visits a month, 500+ new patients, 5.0★ from 170+ reviews, "four months at 100%" (old); Figma repeats the first three and adds "nearly a quarter of reviewers mentioned speed" (old "~1 in 4"); no as-of date | 1, About |
| F-11 | Virtual Agent pilot clients | "insurance and banking" (old case); "insurance/banking/finance" (old résumé) | 6, About |
| F-12 | Atelier size and checks | "7 agents and 2 checks" (input); three owner checks in the workflow; "10 gates that recalculate everything themselves" (Figma How I work §2); 8 roles / 6 gates of idea-to-release (F-28) | 7, 13, How I work §2 |
| F-14 | Years designing | 7 (old résumé, About, Services; Figma About "Seven years in"); 8 (Figma About "8 years designing"). First job 2019 (F-17): settled by the owner 2026-12-11 ("In design since 2019"); the number of years stays open and is not shown | About, Services, résumé summary |
| F-31 | Nurse Note: how far it went | "wireframes tested with real nurses … a few days of prototyping bought the clarity to stop" (old presscribe, nurse-note); a prototype and "a new workflow centered on continuity", no word of stopping (Figma §4) | 4 (first-screen result in words that hold for both) |
| F-34 | Symptom Checker: its project | none found; not KindMore (owner 2026-12-09); the owner has been asked | 5 (project line, project page, "More from"), résumé selected projects |
