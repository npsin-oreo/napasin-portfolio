# C-02 Read a case study and move on

| | |
|---|---|
| Does | A reader opens one case study, gets the point and the designer's part on the first screen, reads it to the end in 5 to 10 minutes, and moves to another case study of the same project or the next one |
| Role | Hiring manager, freelance client |
| Covers | AC-03, AC-04, AC-05, AC-09, AC-10; the image-slot half of AC-07 |
| Priority | must |
| Size | M |

This is the one page template for every case study in `board.md` → Content inventory. C-03 adds the Vibe coding block to it. The look is `design/direction.md` ("Studio", sidebar layout from Astryx's documentation template); where this file and `direction.md` disagree, `direction.md` wins. `#/case/clinic-from-zero` is already on `main` from the direction work; this build makes it the template for every case study and adds the project page and the figure viewer.

## Flow

1. Reader arrives from a tile, a project page, a next link or a shared address → the short cobalt head: all work, three tags, title, author line; right under it on the ground what it is, the result, the credit (my part, project, worked with, skills); then the cover · Case study / populated
2. Reader scrolls, or picks a section in the rail → the body: the owner's sections (overview, problem, solution or design approach, flow or final design or prototype, result, what I learned; a case may skip or rename one), figures with captions, points and the result's stations on a cobalt panel · Case study / populated
3. Reader picks a figure (a blueprint, a screen flow) → it opens larger over the page; it can be zoomed and panned at 390; close, Esc or the phone's back gesture return to the same scroll point · Figure enlarged
4. Reader reaches the end → "More from <project>" with the project's other public case studies, then the next case study, then a one-line link to Services, then the contact band (C-00) · Case study / populated
5. Reader picks the next case study → it opens at its top · Case study / populated
6. Reader picks the project name (head or end) → the project page: what the project is, years, my role across it, team, outcome, its case studies as tiles in the owner's order · Project / populated
7. Reader picks a tile on the project page → step 1 for that one

Ends: the reader has read the case study and is on another case study, the project page, Services or the contact band.
Fails: a figure that fails to load uses Figure / failed (C-00); a link to a case study or a project page that is not public gives Not found (C-00).

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Case study | `#/case/<slug>` | populated | short cobalt head (f-06): ← all work, three tags (discipline and domain link to `#/work?tag=`), title, author line; on the ground under it what it is, "Result." and the result (six columns) beside the credit row (five); cover; at 1440 the Outline rail (3 columns, sticky) and the body (9 columns, text at 640, figures, points and stations at the full nine); end: more from the project, next (title and cover), Services line, contact band |
| | `#/case/<slug>` at 390 | populated | one column, no rail; the head stacks (cobalt about 35 % of the first screen), what it is, the result and the credit stack under it on the ground; figures at full width, tap to enlarge |
| | `#/case/<slug>` | images to come | f-14: no published page has a slot; a picture still owed is an illustration (f-15: one interface of the work as groups of components, not abstract blocks) whose caption starts "Illustration:" (clinic exam room, PresScribe delivery contexts, Nursing handover document and prototype). The slot component stays for drafts and later use |
| | `#/case/<draft-slug>` (prototype only) | draft | f-14: a Draft (clinic-operating-interface, voice-ai-call-centers, this-portfolio) read as the real case study page, a warning band "Draft, not public" at the top with "Back to the owner view"; the public build answers Not found and holds none of its text or files |
| | `#/case/<slug>` | reduced motion | the cover shows its still (C-00 R12); sections appear in place |
| | `#/case/<slug>` | fact left out | a credit or head field whose fact is to settle (a year, a number) is left out with its label; the row closes up (C-00 R2) |
| | `#/case/<slug>` | no project known | no project field, no "More from", no project link (today: Symptom Checker, F-34); next, Services and contact still end the page |
| | `#/case/<slug>` | only one in project | no "More from"; the project name is plain text; its years and team show in the head instead (R5) |
| | `#/case/<slug>` | last in order | next points to the first case study in the order |
| Figure enlarged | over `#/case/<slug>` | populated | the figure large on the dark ground, caption, close; zoom and pan at 390; back closes it |
| Project | `#/project/<slug>` | populated | project name; f-14: on the body's nine under the head (one left edge), the paragraph and "My role" (Lead designer. + F-22) at the measure, years, team and outcome in one row; its public case studies as tiles (cover, title, three tags), owner's order; contact band |
| | `#/project/<slug>` | some not public | only public case studies listed; no count of hidden ones |
| | `#/project/<slug>` with fewer than two public | not found | the Not found page (C-00); nothing links here (R5) |

## Rules

- R1 No reading time in minutes is shown anywhere on the site (owner 2026-12-10). The owner view counts the words of each body.
- R2 Length: 500 to 1,400 words of body (owner 2026-12-09); outside it the case study cannot be published (C-06 shows why). A case study may read in 3 to 5 minutes; nothing blocks on it (owner 2026-12-10).
- R3 The head and the lines right under it (f-06) always hold what it is, my part, the result and the tags (AC-04). "My part" comes before "Worked with". When the result's number is a fact to settle, the result is stated in words with no number; it is never left empty. Today that is 1 and 6. Once the owner settles the fact, the number may join the words.
- R4 Dates, numbers, roles and team lines come from `board.md` → Facts (C-00 R2); the body refers to a fact by id, it does not retype it.
- R5 A project page exists only for a project with two or more public case studies (today: PresScribe). Otherwise the project name is plain text, there is no "More from", its years and team show in the head, and `#/project/<slug>` answers Not found.
- R6 Next: the next public case study in the owner's order; after the last, the first; never the one being read. It sits on the ground, not on cobalt, so it does not run into the contact band.
- R7 Every figure has a caption and alt text; every screen in a figure shows dummy data.
- R8 A case study tells one decision or one artefact and is complete alone; it may point to a sibling at the end, or in one line of its overview (the owner's "To understand the context, read the PresScribe case" in 4).
- R9 A title never carries a number that is a fact; numbers live in the facts list. A product's own name with a number in it (Studio 44) is a name.
- R10 Every case study ends with the same one-line link to Services before the contact band (AC-11).
- R11 The credit row (role, scope, worked with, skills) of 1 to 5 is fact F-33; the project-wide role and team (F-20 to F-23) show on the project page. 5 uses only its own row: no KindMore role or team line (owner: not a KindMore project).
- R12 A figure that redraws a real document (the nurses' handover sheet in 4) shows dummy data only and is captioned as a redraw.
- R13 The cover follows C-00 R12: it sits just below the head, so on the first screen at 1440 its still loads with the page and the video starts after the text.

## Copy

| Key | Text | Where |
|---|---|---|
| C02.case.head.label | About this case study | name of the cobalt head band, screen readers only |
| C02.case.back | ← all work | back link above the tags; to `#/work` |
| C02.case.tag.aria | All {tag} work | accessible name of a discipline or domain tag, which links to `#/work?tag=`; the focus tag is a plain label |
| C02.case.author | By Napasin Intarayotha, Product & Service Designer | head, under the title (F-13) |
| C02.case.what | {what it is, one or two sentences} | head, first line under the author; each case study carries its own in the content source (`what`) |
| C02.case.result.label | Result. | head, before the result line; the line is the content's `resultLong`, or a settled fact |
| C02.case.credit.part | My part | credit row label; f-10: the value is one or two sentences of what I did when the study has them (`part`, rows C02.part.*), else the role title (R3, F-33) |
| C02.part.clinic-from-zero | Lead designer. I was the only designer on the team. I led the service blueprint, then designed the clinic system, the staff tools and the LINE account patients use after the visit. | f-10, new: My part of Designing a Clinic from Zero (F-20, settled; "the team" = F-21). No year: F-02 is unsettled |
| C02.part.presscribe-clinical-notes | Lead designer. I was the only designer on PresScribe. I owned its UX and UI, the design system, the note formats and the integration with hospital systems. | f-10, new: My part of Turn Voices into Clinical Notes (F-22) |
| C02.role.rule | Titles in Title Case; no "and" lists in lower case | f-10, new rule for the role title where no sentence exists: Service Designer, Product Designer, Product and Brand Designer, Designer and Team Lead, Designer and Product Owner, Designer |
| C02.role.atelier | Designer and Team Lead | f-10, changed from "Designer and lead of the team": My part of Designing How Design Works |
| C02.role.va-prototype | Product and Brand Designer | f-10, changed from "Product and brand designer" (F-25) |
| C02.role.studio-44 | Designer and Product Owner | f-10, changed from "Designer and product owner" |
| C02.case.credit.project | Project | credit row label; the value is the project name, a link only when R5 allows; the label and the field are left out when no project is known |
| C02.case.credit.with | Worked with | credit row label; the value is the list, in the owner's order |
| C02.case.credit.skills | Skills | credit row label |
| C02.case.credit.years | Years | credit row label, only when a project has no page of its own and its years are settled (R5); f-11: no longer shown, replaced by C02.case.credit.when |
| C02.case.credit.when | When | f-11, new: credit row label for the project's dates, same condition (R5); the value is the settled fact, KindMore F-02 "Late 2024" (owner 2026-12-11) on Designing a Clinic from Zero. Not on Clinic's Operating Interface (unwritten) |
| C02.case.credit.team | Team | credit row label, same condition (the team line of the facts list) |
| C02.case.rail.label | On this page | name and visible label of the outline rail at 1440 |
| C02.case.onpage | on this page | f-09: the sticky Button at 390 that opens the outline in a sheet |
| C02.case.section.label | ({nn}) {section} | mono label above each section heading, section name lower-case except the word "I", which keeps its capital: "(01) overview", "(03) design approach", "(06) what I learned", "(03) what I did by hand" (f-10) |
| C02.case.section.learned | What I learned | heading and rail entry of the last section; capital I |
| C02.case.figure.hint | Tap to enlarge | caption hint at 390 only, in secondary ink (lime only while pressed), under the first figure of a page only; the figure's name stays "Enlarge: {alt}" (C00.figure.open). Same word as the cursor pill (f-10) |
| C02.case.figure.dummy | Dummy data. | last words of every caption of a screen, a redrawn document or a prototype (R7, R12); the captions themselves are in the content source |
| C02.case.more.label | (project) | mono label above the project's other case studies; f-14 (critic P-3): it no longer repeats the heading |
| C02.case.more.heading | More from {project} | heading of that list; shown only when the project has another public case study |
| C02.case.more.project | About the {project} project | link under that list to `#/project/<slug>`; only when the project has a page (R5) |
| C02.case.project.aria | {project}: the project and all its case studies | accessible name of the project name when it links to the project page |
| C02.case.next.label | (next case study) | mono label above the next case study, so it reads as the owner's order and not as a recommendation |
| C02.case.next.aria | Next case study: {title} | accessible name of the next link |
| C02.case.services.line | Planning a service or a product of your own? | end of every case study, before the contact band (R10); one line, not a card |
| C02.case.services.link | See how I work with clients | link at the end of that line, to `#/services` |
| C02.viewer.label | Enlarged figure | accessible name of the dialog that holds the enlarged figure |
| C02.viewer.close | Close | close button; the same text as C00.figure.close, Esc and the phone's back gesture do the same |
| C02.viewer.zoomIn | Zoom in | button in the viewer, at 390 and 1440 |
| C02.viewer.zoomOut | Zoom out | button in the viewer |
| C02.viewer.reset | Fit to screen | button in the viewer, returns the figure to its first size |
| C02.viewer.hint | Pinch to zoom, drag to move | one line at the foot of the viewer at 390, shown for the first 3 seconds after it opens and then gone; the pinch works inside the viewer only |
| C02.viewer.zoom.level | {n}% | zoom level, read aloud as "Zoom {n} percent" |
| C02.project.label | (project) | mono label above the project name |
| C02.project.back | ← all work | back link on the project page; to `#/work` |
| C02.project.role | My role | label of the role line (F-20 or F-22) |
| C02.project.team | Team | label of the team line (F-21 or F-23) |
| C02.project.years | Years | label, shown only when the dates are settled (F-01, F-02 are not yet) |
| C02.project.outcome | Outcome | label of the outcome facts (F-24 for PresScribe) |
| C02.project.studies | Case studies | heading above the tiles, in the owner's order |
| C02.project.presscribe.line | PresScribe is an AI medical scribe that turns the doctor–patient conversation into a structured clinical note. I designed it end to end, then asked where the same capability could help next. | project page, the one paragraph |
| C02.project.presscribe.desc | PresScribe, an AI medical scribe: two case studies, one for doctors and one for nurses. | page description for search and link previews |
| C02.project.outcome.line | {the outcome facts of the project, read from the facts list} | project page; for PresScribe "30,000+ cases documented · 40+ hospitals · App Store and Google Play" (F-24) |
| C02.page.description | {the case study's `what`} | page description of each case study, in place of C00.shell.page.description |
| C02.clinic.we.1 | The research asked what people expect from a clinic: when they seek care, where they go, why they choose it, and what their journey looks like. It took the question into the local community, into public and private hospitals, and across different healthcare coverage systems. | f-10, replaces the first paragraph of section "problem" in `clinic` (was "We asked … We took the question …"); says what was done without claiming who |
| C02.clinic.we.2 | KindMore wasn’t trying to compete with hospitals on breadth of care. Its position is a different trade-off: accessible pricing, predictable speed, and personal care for everyday health needs. | f-10, replaces the last paragraph of "problem" (was "We positioned it around …") |
| C02.clinic.we.3 | I led the service blueprint. Using it and the patient journey, the team and I identified unnecessary steps in the existing flow, and I redesigned the backstage process into a leaner, more efficient registration system. | f-10, replaces the paragraph of section "solution" (was "Using the service blueprint … we identified … and redesigned …"; F-20: led the blueprint, owned the clinic system) |
| C02.clinic.we.4 | Research led to a shorter registration flow, with Thai ID card readers and separate paths for Thai and international patients, so staff no longer waste time searching through irrelevant fields. | f-10, replaces the first point text of "flow" (was "Research led us to shorten …") |
| C02.clinic.we.5 | So the team and I timed the visit at every station, and I worked on the stages around the consultation, not the consultation itself. | f-10, replaces the second paragraph of "result" (was "So we timed … and worked on …"; F-20: measurement with the wider team) |
| C02.presscribe.result.stores | Available on the App Store and Google Play. | f-10, new: one body line under the two figures of the result panel of Turn Voices into Clinical Notes. The third item "App Store and Google Play / where doctors can get it" is removed from `stations`; the panel shows only 30,000+ cases documented and 40+ hospitals (F-24) |
| C02.atelier.result | A brief becomes a prototype people can click, with a check at every stop. | f-10, changed from "Shown as a recording of one run, from brief to review": the Study `result`, which home, the index and Services (the proof of offer 4) show |
| C02.atelier.result.long | A brief becomes a prototype people can click, with every case checked before and after it is built. The recording shows four views from one run: the board, a case file, the built page and the view I work from. | f-10, changed: `resultLong` of Atelier; the recording now exists and is 33 seconds, so the sentence says what it shows and not "one run from brief to review" |
| C02.figure.symptom-checker.1.alt | A diagram of the reframe: the first concept, which collected prescreen information for the clinic, beside the flow after research, which helps the patient understand symptoms and decide whether to seek care. | f-10: alt of `figma-exports/symptom-checker/figure-1.jpg` (section "reframe"); written from the study text, the image was not opened |
| C02.figure.symptom-checker.1.caption | From a tool that saves the clinic work to one that helps the patient decide. | f-10: caption of figure 1 of symptom-checker |
| C02.figure.symptom-checker.2.alt | Nine screens of the prototype in order, from the first symptom question to the summary and the next step. Dummy data. | f-10: alt of `figma-exports/symptom-checker/figure-2.jpg` (section "flow") |
| C02.figure.symptom-checker.2.caption | The flow in nine screens, from the first symptom to a summary and a next step. Dummy data. | f-10: caption of figure 2 of symptom-checker |
| C02.figure.nursing-handover.2.alt | The handover prototype: a shift’s information captured, structured into a summary, reviewed by the nurse and handed over. Dummy data. | f-10: alt of `figma-exports/nursing-handover/figure-2.jpg` (section "prototype") |
| C02.figure.nursing-handover.2.caption | The prototype, from a whole shift to a summary the next nurse can act on. Dummy data. | f-10: caption of figure 2 of nursing-handover |
| C02.part.clinic-operating-interface | Lead designer. I was the only designer on the team. I designed the system that runs KindMore’s daily work, for the front desk, the exam room, the medication shelf and payment. | f-13 [draft], new: My part of Clinic’s Operating Interface (F-20, F-21); no year, F-02 is not used on this study |
| C02.what.clinic-operating-interface | The clinic system of KindMore, which runs the day from registration and consultation to medication and payment. I designed it around how doctors and staff actually work, not around how hospital software is built. | f-13 [draft], new: `what` of Clinic’s Operating Interface; head, first line |
| C02.result.long.clinic-operating-interface | Doctors and staff moved through the daily work, from registration to payment, with minimal guidance, and the system was used in the real clinic from day one. | f-13 [draft], new: `resultLong`, from the owner’s Figma Result; no number (F-09 is not settled) |
| C02.figure.clinic-operating-interface.slots | front desk home · medication card and coded shelf | f-13 [draft], new: two slots with no caption, named in the owner view; the exam-room note is the file already in the app |
| C02.role.voice-ai-call-centers | Product and Brand Designer | f-13 [draft], new: same as C02.role.va-prototype (F-25) |
| C02.part.voice-ai-call-centers | Lead designer. I was the only designer on Virtual Agent. I designed the platform that call-centre teams use to build, test, run and tune the voice bot. | f-13 [draft], new: My part of Voice AI for Call Centers (F-25) |
| C02.what.voice-ai-call-centers | Virtual Agent is a platform where call-centre teams build, test, run and tune a Thai voice bot without a developer. I designed the product the team uses. | f-13 [draft], new: `what` of Voice AI for Call Centers; same description as `va-prototype` |
| C02.result.long.voice-ai-call-centers | The platform reached proof-of-concept stage and was piloted with enterprise trial clients; an MVP redesign is in development. | f-13 [draft], new: `resultLong`, in words because F-03 and F-11 are not settled (F-27) |
| C02.figure.voice-ai-call-centers.slots | platform structure · playbook builder | f-13 [draft], new: two slots with no caption, owed by the owner |
| C02.role.this-portfolio | Designer and Team Lead | f-13 [draft], new: same as C02.role.atelier |
| C02.what.this-portfolio | This site was built with Atelier, my team of AI agents. I wrote the brief, chose the look and judged every result; the agents planned, built, wrote and checked. | f-13 [draft], new: `what` of This Portfolio, Built the Same Way |
| C02.result.long.this-portfolio | A portfolio redone from zero, from the first decision on 9 December to going live on 11 December, with every correction of mine written down and every check still readable. | f-13 [draft], new: `resultLong`; dates from `design/decisions.md` |
| C02.figure.this-portfolio.slots | board · recording · before and after | f-13 [draft], new: three slots with no caption, from the repo (not owed by the owner) |

Page titles reuse C00.shell.page.title with the case study's or the project's name. The bodies of the case studies (section headings, paragraphs, points, stations, alt texts and captions of every figure) are not rows here: they are written in the content source (`app/apps/napasin-portfolio/src/content/site.ts` for `clinic-from-zero`, `src/content/studies/` for the others) and are not repeated. Not repeated from C-00 either: not found, figure failed, image slot, contact band, cover alt text rules.
| C02.part.nursing-handover | Lead designer. I led the research into the nursing shift handover and designed the Nurse Note prototype. | f-14 [draft]: owner 2026-12-11, lead designer in every project; from the body (research, prototype) |
| C02.part.symptom-checker | Lead designer. I led the research that reframed the tool, designed its flow and tested the prototype. | f-14 [draft]: from the study's scope (discovery, research, flow design, prototype testing) |
| C02.part.atelier | Lead designer and team lead. I wrote Atelier’s roles, rules and checks, and decided at every stop. | f-14 [draft]: from the body's "what" |
| C02.part.studio-44 | Lead designer and product owner. I designed Studio 44 and decided what the AI may change, and built it with AI agents. | f-14 [draft]: from the scope |
| C02.part.va-prototype | Lead designer, product and brand. I designed the platform and built its prototype with Atelier, as the spec for the developers. | f-14 [draft]: F-25 and the body's "what" |
| C02.part.nrv-knowledge | Lead designer. I designed the assistant, the phone view and the dashboard, and the rules for what the AI may do. | f-14 [draft]: from the scope |
| C02.part.this-portfolio | Lead designer and team lead. I wrote the brief, chose the look and judged every result; the agents planned, built, wrote and checked. | f-14 [draft]: the body's "what", in the draft file |
| C02.project.role.value | Lead designer. {role} | f-14 [draft]: project page, My role: "Lead designer." then F-22 as settled |
| C02.illus.clinic-from-zero.exam-room.caption / .alt | Illustration: the doctor’s desk from above, … | f-14: from `app/figures/figures.md`, f-15: remade for the component pictures (figure maker's text) |
| C02.illus.presscribe.delivery.caption / .alt | Illustration: the same note in three places, … | f-14: from `app/figures/figures.md`, f-15: remade for the component pictures |
| C02.illus.nursing.document.caption / .alt | Illustration: a handover sheet for one bed, … | f-14: from `app/figures/figures.md`, f-15: remade for the component pictures; the figure is back after the first paragraph of Design approach |
| C02.illus.nursing.prototype.caption / .alt | Illustration: the prototype’s flow in four screens, … | f-14: from `app/figures/figures.md`, f-15: remade for the component pictures; replaces C02.figure.nursing-handover.2.* (the Figma editor screenshot, critic N-1) |

## Smoke

```json smoke
[
  { "goto": "#/" },
  { "click": "Designing a Clinic from Zero" },
  { "see": "My part" },
  { "see": "My part" },
  { "click": "Turn Voices into Clinical Notes" },
  { "see": "My part" },
  { "click": "PresScribe" },
  { "see": "Rethinking Nursing Documentation" },
  { "click": "Rethinking Nursing Documentation" },
  { "see": "My part" },
  { "see": "More from PresScribe" },
  { "click": "A Smarter Symptom Checker" },
  { "see": "My part" },
  { "gone": "More from" },
  { "goto": "#/project/kindmore" },
  { "see": "This page is not here" },
  { "goto": "#/case/clinic-from-zero" },
  { "click": "flow" },
  { "at": "#/case/clinic-from-zero?section=flow" },
  { "reload": true },
  { "at": "#/case/clinic-from-zero?section=flow" },
  { "inview": "Where the time went, and what we changed" },
  { "click": "result" },
  { "back": true },
  { "at": "#/project/kindmore" },
  { "goto": "#/case/presscribe-clinical-notes" },
  { "see": "Illustration: the same note in three places" },
  { "gone": "image to come" },
  { "see": "Available on the App Store and Google Play." },
  { "see": "A Smarter Symptom Checker" },
  { "goto": "#/case/nursing-handover" },
  { "see": "Lead designer." },
  { "see": "Illustration: a handover sheet for one bed" },
  { "see": "Illustration: the prototype’s flow in four screens" },
  { "goto": "#/case/clinic-from-zero" },
  { "see": "Illustration: the doctor’s desk from above" }
]
```

## Assumptions

- f-11: the credit item for a project's dates is labelled "When", not "Years", because the owner's value is a time ("Late 2024"), not a span; the project page label C02.project.years stays until a project with a page has settled dates.
- A project with two or more public case studies gets its own page, because a project is where the dates, team and outcome live once.
- Reading pace 200 words a minute and 15 seconds a figure, so 500 to 1,400 words with 6 to 10 figures lands at 5 to 10 minutes.
- The page follows the owner's anatomy from Figma (back, three tags, title, anchors, credit row, sections, what I learned); the Outline rail serves as the anchors. One voice, one move per case study is `uwd`'s job.
- The figure viewer is the answer to wide diagrams at 390 instead of a sideways scroll.
- While F-09 and F-10 are unsettled, Designing a Clinic from Zero states its result in words and its overview drops "20 min door to door". Turn Voices into Clinical Notes shows F-24 and leaves out "40% time saved" (F-06). Rethinking Nursing Documentation states a result that holds whether the Nurse Note stopped or went on (F-31).
- Titles are the owner's from Figma, capitals evened out by `uwd`; none carries a fact number.
- The Services link at the end is one line, not a card, so the end stays more, next, contact.
- The head keeps my part (role only), project, worked with and skills; the long scope sentence stays in the content but off the first screen, to cut density.
- In the clinic body the first "What I learned" point, untitled in Figma, reads "Service bottlenecks aren't always digital"; the skill "Service Designer" reads "Service Design".
- The clinic's measure figure moves from required to optional and owed: the old file is a stock photo, and the Result's stations panel carries the point in words. Owner says yes, or the clinic case goes Draft until a real measure picture exists.
- The LINE phone screen with a user name that may be a real patient's is not used; the LINE flow diagram is.
- KindMore has one public case study (2 is Draft, 5 is not KindMore), so it has no project page and the clinic case shows no "More from"; PresScribe (3 and 4) is the one project page in the prototype.
- The exam-room photo has a private person's face, so its place is an Image slot / to come band ("image to come"), no caption (f-10).
- The project page shows its case studies as the same tiles as the index (cover, title, three tags), following the owner's "a tile is cover, title, three tags" and less text.
- The first screen's tags link to the filtered index (discipline and domain); focus is a label (C-00 R3).
- On the phone, the back gesture while a figure is enlarged closes the viewer and keeps the place, rather than leaving the case study.
- Running text is Astryx's `large` type (about 20px at 1440, 18px at 390, leading 1.6) in a 640px measure; points and captions at body and supporting size.
- Copy keys are renamed from `case.*` to `C02.case.*`, `C02.viewer.*`, `C02.project.*` (owner's instruction for this pass); no code bound the old ones yet. The reading time was removed (owner 2026-12-10); the smoke steps that saw "min read" now see "My part" in the credit row.
- The four bodies (1, 3, 4, 5) are written in the content source, not in this table. Before the figures are real, a body of about 700 to 900 words reads at 4 to 5 minutes, under R2's 5; the reading time rises as slots become pictures (15 seconds each). The owner's "prefer the short end" wins over a longer body. Settled (2026-12-10): a case study may read in 3 to 5 minutes, no reading time is shown, and only the word range is checked.
- Case 1: a result station and one overview line were tightened. "A queue the front desk can see and move" (not in any source) became "One queue of the day's patients, which the front desk works from" (old product page: the queue is the front desk's main object). "Short checkout" became "a payment step kept simple" (Figma 2). "Patients wait less without feeling rushed" became "feel less waiting, not less care" (Figma 1).
- Case 3: F-06 "40% time saved" and the repeated case-2 learnings are left out; the result stands on F-24 (30,000+ cases, 40+ hospitals, App Store and Google Play). The old site's "no audio stored" and "30-40%" lines are not used (privacy claim and F-06). The plain-text note format and the low-confidence drug figure (optional, owed) are not in the body. The sentence "We accepted that cost because a product that cannot enter the hospital's workflow is never used" is mine, from the old integration page (confirmed by the owner, 2026-12-10).
- Case 4: the story is the shift handover (F-31): no word on how far the prototype went or whether it was tested with nurses; the result is the workflow centred on continuity. The owner's half-missing "Trading Completeness for Relevance" sentence is completed by me: "a handover that says everything is hard to act on; we kept what the next nurse needs to continue care and left the rest to the patient's record" (confirmed by the owner, 2026-12-10). The link to case 3 is a plain sentence, "For the context, read the case study 'Turn Voices into Clinical Notes'", for uid to turn into a link.
- Case 5: no project, no KindMore role or team; "Patients" and "Clinical Team" stay in Worked with as the owner wrote them (F-33). The one figure Figma calls the reframe is an optional slot.
- Figures with an empty `src` are image slots: 3 has two (the app screens, a file in the old site's `public/images/presscribe-screens.png` that uid may copy in; the four delivery contexts, a Figma frame), 4 has two (the redrawn handover document, the prototype), 5 has two (the flow screens, the reframe). All are alt-texted and captioned; screens say "Dummy data".
- "Trading adoption for integration" and "Trading completeness for relevance" are kept as sentences in the owner's voice, not as headings.
- Build (uid, 2026-12-10): tags in the head are Badges and do not link, because `direction.md` (updated 2026-12-10, "Badges are labels, never links") wins over this file; C02.case.tag.aria is not bound until the owner wants tag links back.
- Build: the cover sits at the top of the nine-column body, beside the rail, at its own 16:10 and never cropped; full width at 16:10 would be 820px tall before the first word of the body.
- Build: the viewer is Astryx's Lightbox with its own zoom (pinch, double-tap, +/-, 0 to fit); it has no zoom buttons, zoom level or hint slot, so C02.viewer.zoomIn, zoomOut, reset, zoom.level and hint are not bound rather than drawn over Astryx's dialog. Its dialog name is set to C02.viewer.label and its Close to C02.viewer.close.
- Build: opening a figure adds one history entry at the same address, so Back or the phone's back gesture closes the viewer and keeps the place; `#/case/<slug>?figure=<n>` opens the n-th picture of the body (a link to one figure; used for the review shot).
- Build: "Tap to enlarge" shows at 390 only, after the caption, in the accent colour.
- Build: a project with no page shows its team in the head from the facts list (KindMore: F-21); years are left out while F-01 is to settle; f-11: F-02 is settled (late 2024, owner 2026-12-11), so Designing a Clinic from Zero shows "When: Late 2024". Virtual Agent's team (F-26) is not shown on va-prototype, because that team built the product, not the prototype.
- Build: next and "More from" use the index's tile (cover, title, three tags) two across at 1440, so a 16:10 cover stays whole; the next tile's link is named "Next case study: {title}".
- Build: a station whose title is a number (PresScribe's "30,000+", "40+") shows the title large in place of the station's index.
- Build: the PresScribe screens figure uses the old cover (`presscribe-cover.png`, laptop and two phones), which is the "✓ screens (the old cover, now a body figure)" of the board; its alt was corrected to what the picture shows (sign-in, the record button, a draft note) [confirm]. `presscribe-screens.png` of the old site is a Figma canvas in Thai, not what the body describes, so it was not copied.
- Build: the quoted case study title in a paragraph (nursing-handover's overview) links to that case study.
- Build: all bodies are 517 to 685 words, inside R2's word range; reading time is no longer computed or shown (owner 2026-12-10).
- Build: the PresScribe body retypes F-24's numbers in its result paragraph and stations instead of reading them from the facts list (R4); kept as uwd wrote them, the values match F-24.
- Build: the smoke now starts on home and also walks symptom-checker (no project: no "More from") and a project with one public case study (`#/project/kindmore` answers Not found).
- Fix round 1 (uid): image slots moved off cobalt to the raised-again grey with a short label (COMMAND's decision, confirmed by the owner 2026-12-10); cobalt now means head, stations, covers and contact only. `direction.md` updated.
- Fix round 1: short slot names were added to the bodies as a `slot` field beside uwd's words: delivery contexts, handover document, prototype, reframe diagram, flow screens, recording, review screen, flow canvas, answer and its source [draft].
- Fix round 1: at 390 the head drops Team and Skills (they stay at 1440), so the cover comes up a screen.
- Fix round 1: the project page takes the cobalt head like a case study, and its list opens with "(case studies) 02" as its heading.
- f-06 (owner 2026-12-10): the cobalt head holds only all work, the tags, the title and the author line, with tight padding (about 28 % of the first screen at 1440, 35 % at 390); what it is, "Result." and the credit move to the ground right under it and above the cover, in the same order. The project page's head is cut the same way: back, label, name on cobalt; its line and facts on the ground.
- Fix round 1: the exam-room screen's photographed face is kept as exported; whether it is stock or generated is for the owner [confirm].

- f-07 (2026-12-10): the cover plays as video (`clinic-from-zero.mp4` over `clinic-from-zero-still.jpg`), muted and looped while in view, paused off screen, still only under reduced motion; the old GIF and PNG still are removed. The figure viewer shows stills only.
- f-10 (uid): head rule for all eight: short band, "all work" in the rail, tags/title/author on the body column (one left edge); lead, Result and an even three-column credits list under it; the cover at the 640 measure after the credits. A recording stands in the body where the text speaks of it, not at the head.
- f-10 (uid): symptom checker reframe and flow and the nursing prototype are real Figma exports now; the nursing handover-document slot is removed (the only source shows real patient data) and listed as owed in the owner view.
- f-10 (uid): PresScribe: "Available on the App Store and Google Play." is a line under the stations, not a big figure; the next study skips any study shown in "More from" above it, so PresScribe's next is A Smarter Symptom Checker.
- f-10 (uid): rows of points vary by content (list with run-in title, numbered row, split, pair) so no page repeats the same three-up block more than twice; clinic body speaks in "I" (clinic.we.1-5).
- f-14: "My part" is its own line at the measure above the short facts (one row, one column per fact); every study's part opens "Lead designer." (owner 2026-12-11).
- f-14: the cobalt stations panel is kept for the stations of a result (the clinic, PresScribe's reach with the stores line as its third column); process steps (Atelier's run, Symptom Checker, Nursing's prototype, the drafts) are a numbered row on the ground. Their words are not cut to one line: that is the writer's.
- f-14: the drafts live in `src/content/drafts/` (moved from `studies/`), loaded only by the prototype build; this portfolio's cover is its board illustration, so the board shows twice on that draft until a cover is made.
- f-14: Atelier's four renders are single figures at the full nine (A-1); Studio 44 opens on its problem (V-2); the Symptom Checker reframe is at the measure (Y-1).

## Review notes

### flow-checker
- flow-checker · must · R3 says the result is never left out of the first screen (AC-04), but C-00 R2 leaves unsettled facts out, and the results of the two `must` Published case studies are unsettled facts (kindmore-blueprint: F-09 "~20 min"; presscribe-one-button: F-06 "30-40% less"); the title "A clinic visit in 20 minutes" and this case's smoke step retype F-09 against R4 · rule: when the result's number is unsettled, the first screen states a qualitative result; titles carry no fact numbers (retitle 1 and 13) or the owner settles F-09 first; fix the smoke step to the new title
- flow-checker · should · `#/project/<slug>` of a project with fewer than two public case studies (Virtual Agent, Atelier, Studio 44, NRV) has no defined answer, yet R5 says it has no page, and C-04 links projects from the résumé · say it gives Not found (C-00), and C-04 links straight to the case study; list the project slugs in `board.md`
- flow-checker · should · project page "years" for KindMore and PresScribe are both unsettled (F-01, F-02), so the project page and every first-screen "project and year" for cases 1, 2, 5, 7-11 shows no year; no state covers it · add Case study / Project "year left out" state using the shared C-00 fact-left-out state
- flow-checker · should · at 390 the phone's back gesture on Figure enlarged is not specified; if it leaves the case study the reader loses the place · back closes the viewer and keeps the scroll point
- flow-checker · add? · the end of a case study offers only contact to a freelance client, while the hiring reader gets About in the header; with two readers of equal weight · add a one-line "Work with me" link to Services beside the contact block at the end

### uax (synthetic)

- uax (synthetic) · hiring manager arriving on a case from a shared link, not from home · first screen says "my part" in first person but the page never says whose; the header name is the only clue and at 390 it may sit behind the menu button · plan lacks an author line (name, title) on the case study first screen for the reader who skipped home (hypothesis, matters: high)
- uax (synthetic) · hiring manager · reaches the end and sees "More from KindMore" and then "Next case study" that leads to an unrelated project (owner's order) · two forward links with no label of how they differ; "Next" after kindmore-blueprint is PresScribe, which reads as a recommendation. Plan lacks a label such as "Next in the list" or a reason (hypothesis, matters: medium)
- uax (synthetic) · hiring manager, phone · opens a blueprint figure, zooms with two fingers, then taps the phone's Back to leave · the viewer has close and Esc but no state for Back (it would leave the case) and no hint that it can be pinched; pinch can fight the browser's page zoom · plan lacks Back-closes-viewer and a "pinch to zoom" cue at 390 (hypothesis, matters: high)
- uax (synthetic) · freelance client · case study first screen needs a "result" but the numbers are unsettled (F-05, F-06, F-09) and are left out of the page · R3 says the result is never left out, C-00 R2 says an unsettled number shows nothing in its place; the plan lacks the rule that a qualitative result takes its place, and the owner does not know which cases need that wording written (hypothesis, matters: high)
- uax (synthetic) · freelance client who read one KindMore case and wants to hire · the page ends with More, Next and the contact block; nothing says "I take this kind of work" or links Services · no step from a case study to Services (AC-11 path starts only from header or home) (hypothesis, matters: medium)
- uax (synthetic) · hiring manager · sees the project name as a link on one case and as plain text on another case of a project that has one public study; later the link appears when a second study publishes · inconsistent affordance, and the "years and team on first screen" fallback is empty when F-02 or F-04 hold the dates, so the first screen of that case shows no years at all (hypothesis, matters: low)
- uax (synthetic) · hiring manager · wants to know how long before starting, scrolls to find reading time · fine on first screen, but there is no way to see the sections or jump (no outline); with 700 to 1,400 words at 390 the reader cannot skim to "result" quickly · plan lacks a section outline or anchors for a skimming reader (hypothesis, matters: low)

### ui-critic

- ui-critic · must · case_clinic_from_zero 1440 and 390, (04) flow · the LINE flow figure is a transparent PNG laid straight on the dark ground (`mat="transparent"`): its dark connector lines and small screens vanish into `#0E0E0D`, it reads as scattered white specks, the only figure on the page that cannot be read in place · give a figure whose picture has no ground of its own a mat: the raised step (`mat="default"`, `#1B1B19`) with the Card's inset, or export it on white like the blueprint; keep `transparent` only for pictures that carry their own ground · `pages/Case.tsx:200`, `:206-207`; `content/site.ts:254`
- ui-critic · must · case_atelier 1440, (01) and every slot · the body slot shows the figure's full alt sentence as its label ("recording of one atelier run: a brief, the plan, …"), not "… to come"; on clinic it happens to read "exam-room photo to come" only because that alt was written so. On atelier the cover (cobalt rectangles on dark) is followed straight by a 978 × 550 plain cobalt slab with a small sentence in it, so the first two pictures of the page read as "a picture made of cobalt blocks, then a bigger cobalt block": a reader cannot tell the missing picture from the real one, and the label repeats the caption under it · label every body slot with `slotLabel(<short name>)` ("recording to come"), the same short form as clinic, never the alt; and see the should on the slot colour · `pages/shared.tsx:166`
- ui-critic · must · case head 1440 and 390 (clinic, atelier, symptom-checker) · the focus Badge on cobalt ("Operations", "Patient experience") is a near-black pill, the darkest thing in the head: a hole in the field, exactly what `field.ts` says it prevents ("the neutral one is a step of cobalt, the quietest"); the `--color-neutral` override does not reach Badge's neutral fill · bind the field's neutral Badge to a cobalt step (`#3442E8`/`#4250EB`) with white ink, through Badge's own theme entry in the field theme, so the three read purple, teal, quiet blue · `theme/field.ts:34`
- ui-critic · must · case_clinic_from_zero and case_atelier 1440, the end · "(next case study)" is one 16:10 tile in a two-across grid: it fills the left half (476px) and the right half of the nine columns stays empty for 400px, then the Services line; the page ends lopsided (anti-slop: empty half) on the screen that should hand the reader on · make Next one full-width row of the nine: cover on 5 columns, the "(next case study)" label, title at heading size and tags on 4 beside it, vertically centred; or keep the tile and put the Services line in the right half beside it. At 390 it stays one column · `pages/Case.tsx:128-133`
- ui-critic · should · case_atelier 1440 (01)-(06), case_clinic_from_zero (01), (03), (04), (06) · every section ends in the same three-up grid of a small heading and grey text at the full nine (atelier: 6, 5, 5, 4, 3 items in a row of five such grids; clinic: five); with 5 or 4 items the last row is an orphan of two or one with a hole beside it. Read at a squint the body is a features page of equal tiles (anti-slop: even grid of equals; Similarity: things that differ in kind look alike) · keep the three-up only where there are exactly three parallel ideas (clinic's overview, the learned points); render longer lists at the 640 measure as a list with the title run in bold before the text, so they read as reading, not as tiles; never leave a last row of one · `pages/Case.tsx:163-173`
- ui-critic · should · case_clinic_from_zero 1440 and 390, (05) result · the stations panel (cobalt) and the exam-room slot (cobalt one step up) are 150px apart (30px at 390) with only one paragraph between: two cobalt slabs read as one long blue wall, and the slot outshouts the stations that carry the result. The same family question holds page-wide: the new covers are built from cobalt 4px-cornered rectangles, the same shape and colour as a slot · move slots off the field: the raised-again neutral step (`#272724`) with the "… to come" label in secondary ink, so cobalt means "the case's own colour" in head, stations, covers and contact only; update `direction.md` Colour and "Image slot" to match. If cobalt slots stay, at least never stack a slot next to the stations panel · `pages/shared.tsx:289-301`
- ui-critic · should · case_clinic_from_zero 1440, body figures · five figure widths on one page: the triangle at about 514px, the exam-room slot at 560, text at 640, the pair at two halves, the rest at the full nine; the triangle and the slot end on no line of the grid or the measure · two widths only: the measure (640) for small figures and slots, the full nine for wide ones · `pages/Case.tsx:200` (`maxWidth 560`)
- ui-critic · should · case_clinic_from_zero 1440, (04) flow pair · the two figures have different heights (journey table about 265px, dispensing screen about 338px), so their captions sit on different lines · give the pair one ratio (AspectRatio with `fit="contain"` on the raised mat) so the captions align
- ui-critic · should · case_clinic_from_zero 1440, (04) flow, exam-room screen · the screen shows a photographed face beside a full patient name ("สมชาย ทองดี") and ID numbers; the caption says dummy data, but a real-looking face is the one thing a reviewer cannot verify · confirm the photo is stock or generated, or swap it for an initial avatar in the export
- ui-critic · should · case head at 390 · the head is 1085px tall; the first screen at 390 is all cobalt and the Team line (three lines) and Skills push the reading time and the cover two screens down. R3 needs what, part, result and tags, not Team · at 390 drop Team and Skills from the head into the end of (01), or collapse them under "My part" in one line; keep part, project, worked with and reading time · `pages/Case.tsx:63-79`
- ui-critic · should · project_presscribe 1440 · "Case studies" is the only section heading on the site without its label in parentheses, and the page has no cobalt anywhere above the contact band, so it reads as a plainer sibling of the case head it links from · open the list with "(case studies) 02" like "(works) 04" on home; consider the cobalt head band for the project name, so a project and a case study share one head
- ui-critic · note · the rail showing "what I learned" as the current item in the full-page shots is the tall-window shot, not the page: at 1440 × 900 it marks "overview" at the top and "solution" mid-page. The figure viewer is Astryx Lightbox as shipped (caption band with "more" at 390 is its anatomy); the backdrop lets the blurred cobalt head show through, which is Astryx's own.

## Feedback
