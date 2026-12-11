# C-04 About and résumé

| | |
|---|---|
| Does | A hiring manager checks who the designer is and their history on one page, and saves or prints the résumé |
| Role | Hiring manager (also read by freelance clients) |
| Covers | AC-08, AC-09, AC-10 |
| Priority | must |
| Size | S |

## Flow

1. Visitor picks About or Résumé (header, home path, or a case study) → short story of who this is and how they work, portrait, then the résumé on the same page: experience with dates, selected projects linking to their case studies, skills, education; Résumé lands on the résumé part · About / populated
2. Visitor picks a project in the résumé → its case study or project page (C-02) · Case study / populated
3. Visitor picks "Save as PDF" → the browser's print dialog opens with a one-to-two-page résumé layout (no header, no menu, contact at top, links printed as text) · Résumé print / populated
4. Visitor saves or prints, or cancels → back on the About page where they were · About / populated
5. Visitor picks Contact → contact block (C-00)

Ends: the visitor has the résumé as a PDF or on paper, or has moved to a case study or contact.
Fails: the portrait fails to load → Figure / failed (C-00) without the caption box, the text moves up (About / no portrait). A browser without print → the page itself is readable and copyable.

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| About | `#/about` | populated | name, title, place; the owner's headline and intro; the career line (jobs and years, F-15 to F-17, moved here from home); "From craft to operations" (craft, product, service, operations); how I work (the owner's three points); portrait; résumé: experience, selected projects, skills (design, research, AI & DesignOps, tools), education; Save as PDF; contact |
| | `#/about` | no portrait | the same without the portrait, no gap left |
| | `#/about?section=resume` | populated | the page scrolled to the résumé part (the header's Résumé link and the old `/resume` land here) |
| Résumé print | print of `#/about` | populated | one-column résumé: name, title, contact (email, LinkedIn, GitHub), summary, experience, projects, skills, education; no images, no phone; fits one A4 page |

## Rules

- R1 Every date, employer, title and number on this page and in print comes from the facts list `board.md` → Facts (owned by C-00, R2): F-13 to F-19 for the person, jobs, education and languages; the project facts for the selected projects. The résumé cannot say something a case study does not.
- R2 The print layout is the same content as the page, not a second file, so they cannot disagree.
- R3 Selected projects list only projects with a public case study. Each links to its project page when one exists (C-02 R5), else to its one public case study. A case study with no known project (Symptom Checker, F-34) is not listed until the owner names its project.
- R4 No phone number on the page or in print (owner 2026-12-09, twice; the owner's Figma résumé shows one, it is dropped), no home address, no date of birth.
- R5 An unsettled fact (`board.md` → Facts: dates of PresScribe (KindMore's F-02 settled 2026-12-11 as late 2024; About and the résumé carry no project dates, so nothing changes here), years designing F-14 (first job 2019 settled, the count is not), years in healthcare AI F-08, "~40% faster" F-07) is left out of the page and the print, with its line (C-00 R2). The owner's intro "8 years designing · 4 years in AI healthcare" and "Seven years in" are shown without the numbers until F-14 and F-08 are settled. The design-system pipeline bullet is dropped, since that work is out (owner 2026-12-09).
- R6 The résumé's "leadership" entry is left out until the owner writes it (it is a placeholder in Figma).
- R7 "How I work" is one content block, shown here and on Services (C-05) from the same source; its point 2 shows no gate count until F-12 is settled.

## Copy

| Key | Text | Where |
|---|---|---|
| C04.about.page.title | About | About / populated: {page} of C00.shell.page.title, browser tab |
| C04.resume.page.title | Résumé | f-09: {page} of C00.shell.page.title for #/resume and ?section=resume |
| C04.about.page.description | Who I am, how I work, and my résumé. Product and service designer in Bangkok. | About: page description for search and link previews |
| C04.about.id | Napasin Intarayotha · Product & Service Designer · Bangkok, Thailand | About, top label line (F-13) |
| C04.about.headline | I’m a designer who starts from craft and moves toward systems. | f-10, shortened from "I’m a designer, learner and explorer who starts from craft and moves toward systems." so the display line runs to three lines, not four (audit B3). The longer line was confirmed by the owner, 2026-12-10; the short line kept by the owner, 2026-12-11 |
| C04.about.intro | Hello, I’m Napasin, a designer based in Bangkok. One thread runs through my work: understand the real problem first, then design for it. | About, under the headline (no years, F-14 and F-08 left out) |
| C04.about.portrait.alt | Portrait of Napasin Intarayotha. | About, portrait, alt text |
| C04.about.portrait.caption | Napasin, in Bangkok | About, portrait, caption; the only text of Figure / failed (C-00) when the picture does not load |
| C04.about.jump | Jump to résumé | About, top of page, link to `#/about?section=resume` |
| C04.about.career.label | (career) | About, label of the career line |
| C04.about.career.line | {org}, {years} | About, career line, one per job from F-15 to F-17, current job first |
| C04.about.path.label | (from craft to operations) | About, label above the four steps |
| C04.about.path.craft.title | Craft | About, step 1 title |
| C04.about.path.craft.text | I started in graphic and brand design, where fieldwork taught me to understand people before designing for them. Research-first isn’t something I learned later. It’s how I learned design. | About, step 1 |
| C04.about.path.product.title | Product | About, step 2 title |
| C04.about.path.product.text | In 2022 I moved into UX/UI at Looloo Technology, designing AI healthcare products like PresScribe. It taught me to see clinical documentation not as a typing problem, but as an attention problem. | About, step 2 |
| C04.about.path.service.title | Service | About, step 3 title |
| C04.about.path.service.text | My scope grew from designing KindMore Clinic end to end to shaping Virtual Agent: brand, guidelines and an enterprise voice-agent platform. | About, step 3 |
| C04.about.path.operations.title | Operations | About, step 4 title |
| C04.about.path.operations.text | Today I also design how design gets done. My DesignOps work turns design judgment into repeatable systems. The scope has changed. The principle hasn’t: understand the real work first, then design for it. | About, step 4 (confirmed by the owner, 2026-12-10) |
| C04.how.label | (how I work) | About and Services (C-05), one block from one source (R7) |
| C04.how.1.title | AI augments. It doesn’t replace. | How I work, point 1 |
| C04.how.1.text | Every AI product I design starts from one question: what should the human own? AI drafts the clinical note, the doctor signs it. AI answers the routine call, a person takes the one that matters. | How I work, point 1; f-10: the one text for About and Services (C05.how.1.text now reads the same) |
| C04.how.2.title | Don’t trust. Verify. | How I work, point 2 |
| C04.how.2.text | “Looks right” isn’t a quality bar. I measure: clinic visits timed at every station, design output audited by checks that recalculate everything themselves. If it can’t be checked, it isn’t done. | How I work, point 2 (no gate count, F-12); f-10: "gates" changed to "checks" so About and Services read the same (C05.how.2.text, confirmed by the owner 2026-12-10) |
| C04.how.3.title | Design the backstage first. | How I work, point 3 |
| C04.how.3.text | A clinic visit isn’t won in the exam room. It’s won in the workflows around it. The best improvements are usually invisible to the person receiving them. | How I work, point 3 (no minutes, F-09) |
| C04.resume.label | (résumé) | About, label of the résumé part |
| C04.resume.title | Résumé | About, heading of the résumé part; print document title is C04.print.doc.title |
| C04.resume.save | Save as PDF | f-10: About, head of the résumé part only; the top of the page keeps "Jump to résumé" (audit B1); opens the print dialog |
| C04.resume.save.hint | Opens your browser’s print dialog. Choose “Save as PDF” as the printer. | About, help under Save as PDF, shown on focus and hover |
| C04.resume.save.unavailable | Printing isn’t available in this browser. The résumé below is plain text you can copy. | About / print not available: replaces the hint under Save as PDF; the page stays readable |
| C04.resume.summary | A product and service designer who starts from craft and works toward systems, designing AI products for healthcare and enterprise. | Résumé, summary line, also first line of the print (no years, F-14) |
| C04.resume.experience.heading | Experience | Résumé, heading |
| C04.resume.job.looloo.org | Looloo Technology | Résumé, experience 1, employer (F-15); shown as "UXUI Designer, Looloo Technology" with the title F-30 |
| C04.resume.job.looloo.years | 2022 – present | Résumé, experience 1, years |
| C04.resume.job.looloo.text | AI healthcare (PresScribe, KindMore Clinic), enterprise AI (Virtual Agent), and more. | Résumé, experience 1 |
| C04.resume.job.jcco.role | Graphic Designer | Résumé, experience 2, title (F-16) |
| C04.resume.job.jcco.org | JC&CO Communications | Résumé, experience 2, employer |
| C04.resume.job.jcco.years | 2020 – 2022 | Résumé, experience 2, years |
| C04.resume.job.jcco.text | Key visuals and artwork for a diverse client roster, each piece tuned to that organization’s own identity and voice. | Résumé, experience 2 |
| C04.resume.job.workprint.role | Packaging Designer | Résumé, experience 3, title (F-17) |
| C04.resume.job.workprint.org | Workprint Studio | Résumé, experience 3, employer |
| C04.resume.job.workprint.years | 2019 – 2020 | Résumé, experience 3, years |
| C04.resume.job.workprint.text | Packaging for community-enterprise (OTOP) products: field visits to survey the products and each locality’s identity, then translating both into shelf-ready packaging. | Résumé, experience 3 |
| C04.resume.projects.heading | Selected projects | Résumé, heading; only projects with a public case study (R3) |
| C04.resume.project.presscribe.text | AI medical scribe, designed end to end. 30,000+ cases documented in 40+ hospitals. | Résumé, project 1 (F-22, F-24); links to the PresScribe project page |
| C04.resume.project.kindmore.text | A neighbourhood clinic designed end to end: the service, the patient’s way through it, and the tools staff use. | Résumé, project 2 (F-20); links to its case study |
| C04.resume.project.va.text | Enterprise voice-agent platform: product and brand. Piloted with enterprise trial clients. | Résumé, project 3 (F-25, F-27); links to its public case study |
| C04.resume.project.atelier.text | A team of AI agents that plans, builds and reviews design work. | Résumé, project 4; links to its case study |
| C04.resume.skills.heading | Skills | Résumé, heading |
| C04.resume.skills.design.label | design | Résumé, skill group |
| C04.resume.skills.design.items | Product design (web / responsive) · Service design and blueprinting · Design systems and tokens · Brand identity and guidelines | Résumé, skills |
| C04.resume.skills.research.label | research | Résumé, skill group |
| C04.resume.skills.research.items | Double Diamond · Journey mapping and swim lanes · Usability testing · Research synthesis | Résumé, skills |
| C04.resume.skills.ai.label | ai & designops | Résumé, skill group |
| C04.resume.skills.ai.items | AI product UX · Human-in-the-loop · Claude Code · Code to Figma | Résumé, skills |
| C04.resume.skills.tools.label | tools | Résumé, skill group |
| C04.resume.skills.tools.items | Figma suite · Adobe suite · Next.js and shadcn/ui · GitHub | Résumé, skills |
| C04.resume.education.heading | Education and courses | Résumé, heading |
| C04.resume.education.1.title | B.A., Communications Art and Design | Résumé, education (F-18) |
| C04.resume.education.1.where | Faculty of Architecture, Art and Design, King Mongkut’s Institute of Technology Ladkrabang (KMITL) | Résumé, education |
| C04.resume.education.2.title | Advanced Design System, “One-to-Many” | Résumé, course |
| C04.resume.education.2.where | Day-1 Academy | Résumé, course |
| C04.resume.education.3.title | AI Design System Bootcamp | Résumé, course |
| C04.resume.education.3.where | Design Lasyyy | Résumé, course |
| C04.resume.languages.heading | Languages | Résumé, heading |
| C04.resume.languages.text | Thai (native) · English (professional working proficiency) | Résumé, languages (F-19) |
| C04.resume.links.label | Links | Résumé, accessible label of the email, LinkedIn and GitHub group; shown in print as text |
| C04.resume.link.linkedin | linkedin.com/in/napasin-intarayotha-76b7952b6 | Print, link printed as text |
| C04.resume.link.github | github.com/npsin-oreo | Print, link printed as text |
| C04.print.doc.title | Napasin Intarayotha · Résumé | Print: document title, so the saved file is named by it |
| C04.print.title | Product & Service Designer | Print, under the name (F-13) |
| C04.print.place | Bangkok, Thailand | Print, in the contact line (no phone, no address, R4) |
| C04.resume.project.link.aria | {project}: read the case study | Résumé, accessible name of a project link |

## Smoke

```json smoke
[
  { "goto": "#/" },
  { "click": "about" },
  { "see": "Experience" },
  { "see": "Save as PDF" },
  { "click": "KindMore" },
  { "see": "My part" },
  { "goto": "#/about" },
  { "click": "Jump to résumé" },
  { "at": "#/about?section=resume" },
  { "reload": true },
  { "inview": "Experience" }
]
```

## Assumptions

- The résumé is saved through the browser's print dialog from a print layout of the same page; there is no separate PDF file to keep in step.
- The About page replaces the old About, Résumé and portfolio-PDF pages; the four repeated numbers appear once, in the résumé.
- The old portrait (`napasin-portrait.jpg`) is reused.
- Employer names stay on the résumé (they are the owner's own history); client names do not.
- The résumé's jobs, dates, education and languages are the settled facts F-13 and F-15 to F-19; the old résumé and the owner's Figma résumé agree on all of them except the current job title (F-30, settled by the owner 2026-12-10 as "UXUI Designer") and years (F-14, to settle). Languages come from the old résumé only.
- Content is the owner's Figma About and résumé (headline, intro, four steps, skills, experience, education); the print fits one A4 page as the owner's file does, instead of two.
- The page takes the Studio look (`design/direction.md`): dark ground, mono lower-case labels, no borders, the portrait on the page, the cobalt contact band at the foot; `uid` picks the Astryx template. "Jump to résumé" sits at the top of the page; "Save as PDF" sits in the résumé part (f-10: one place for it, the audit found it twice).
- The print layout is light ground, dark ink, no cobalt and no pictures, whatever scheme the screen is in.
- Job titles are the settled F-16, F-17 and F-30; every job reads "Role, Employer" on the page and in print.

- uwd: the email in print and on the page is C00.contact.email (napasin.int@gmail.com, owner 2026-12-10); no new row. Contact heading and buttons reuse C00.contact.*.
- uwd: left out until settled: years designing (F-14), years in healthcare AI (F-08), project dates (F-01, F-02, F-04), F-06, F-07, F-10, F-11, the gate count (F-12), the minutes in "How I work" point 3 (F-09), the leadership entry, the design-system bullet, the paragraphs about the old "Seven years in".
- uwd: owner's text kept, edited only for spelling and fixed slips ("I’m", "starts", "JC&CO Communications", "How I work"); owner’s course notes under the education entries dropped for length; "Selected projects" are PresScribe, KindMore, Virtual Agent and Atelier (Symptom Checker waits for F-34).
- uwd: a job with its dates settled needs no "date left out" text, so no row for that state; the career line repeats nothing the experience list says beyond employer and years.
- uwd: "How I work" rows are C04.how.*, shared with Services (C-05) from the same source (R7).
- uwd: headline and step 4 (confirmed by the owner, 2026-12-10): the owner’s wording was reshaped ("moves toward systems"; "DesignOps" kept while the design-system work is out).
- uid: About starts from Astryx's side-gallery template (the line on eight columns held against the portrait and the career line on three); the résumé from course-detail (sections down a reading column, each headed on the left). Grid: hierarchical on the 12-column page grid.
- uid: `#/about`, `#/resume` and `#/about?section=resume` all render About; the last two scroll to the résumé part and mark "résumé" in the nav.
- uid: the smoke's "About" became "about": the header item is lower-case (C00.shell.nav.about) and the smoke matches names exactly.
- uid: print shows the résumé part alone (light, ink on white, no nav, no contact band, no pictures) with a print-only head: name, then title · place, then email · LinkedIn · GitHub written out. Project links print as their names, not as addresses: the site's address is not known yet. Fits one A4 page (checked in Chrome).
- uid: "print not available" is shown when the browser has no `window.print` or is an in-app browser (LINE, Facebook, Instagram, WeChat); `#/about?print=off` shows the state for review. Save as PDF is then disabled with C04.resume.save.unavailable under it.
- uid: "How I work" is C-05's shared `HowIWork` (layout `aside`) on the cobalt field; the C04.how.* rows are shown through C05.how.* (R7) and are not wired in the app.
- uid: the career line is dropped from About after ui-critic round 1 (it repeated Experience); home keeps it. C04.about.career.* rows are not wired.
- uid: the four steps are two-up on the nine columns from column 4, the page's one content edge below the head.
- uid: C04.resume.links.label is not shown: the links stand as text in the print head, the page's own links are in the contact band.
- uid: the jobs' years are read from the facts (F-15 to F-17) and set with an en dash; they match the copy rows.
- f-10 (uid): the headline is uwd's "I’m a designer who starts from craft and moves toward systems." (kept by the owner, 2026-12-11); the portrait keeps its column, no fixed max width.

## Review notes

### flow-checker
- flow-checker · should · route `#/about#resume` puts a second `#` in a hash route; the router and the old `/resume` redirect may not resolve it · use `#/about?section=resume` (or `#/about/resume`) and scroll to the résumé part
- flow-checker · should · R5 leaves out the dates of PresScribe and KindMore (F-01, F-02), so the experience section of a résumé shows its two main jobs with no dates, which a hiring manager reads as a gap; no state covers it · add About / experience with a date left out (C-00 fact-left-out state) and mark F-01, F-02 as blocking a good résumé for the owner at check 1
- flow-checker · should · step 2 sends a résumé project to "its case study or project page" with no rule for which; Virtual Agent, Studio 44, NRV and Atelier have no project page (C-02 R5) · R3: link to the project page when it exists, else to its one public case study

### uax (synthetic)

- uax (synthetic) · hiring manager, phone, wants the résumé fast · lands on About: story, how I work, portrait, then the résumé below; "Save as PDF" sits in the résumé part, down the page · plan lacks a place for Save as PDF (and a jump to the résumé) on the first screen at 390 (hypothesis, matters: high)
- uax (synthetic) · hiring manager, phone · taps "Save as PDF", gets a print dialog; on many phones the print route to a file is hidden or unfamiliar, and she wants to forward the file to a colleague · the plan has no real file and no state for "print not available here"; the only fallback is "the page is readable" (hypothesis, matters: high)
- uax (synthetic) · hiring manager · reads the résumé where PresScribe and KindMore dates (F-01, F-02) and "years in healthcare AI" (F-08) are left out; the two main roles have no dates · the résumé is where dates matter most, and leaving them out can read as evasive; the plan lacks a layout that carries a role with no date, and the owner is not told that About is the page most hurt by the open facts (hypothesis, matters: high)
- uax (synthetic) · hiring manager sharing the résumé part · the route `#/about#resume` has two hashes, so the in-page jump may not work with hash routes, and the old `/resume` lands at the top · routing for the anchor is not planned (hypothesis, matters: medium)
- uax (synthetic) · hiring manager · the résumé lists only projects with a public case study; the candidate's third project (VA operator console, Draft) is absent and the list looks thinner than the experience says · the plan lacks a rule for what the résumé says when experience bullets mention work that has no public page (hypothesis, matters: low)
- uax (synthetic) · hiring manager · cancels print and returns · flow says "back where they were"; on a print dialog from a button inside a scrolled page this is the browser's job, but the print layout of the page itself is not reviewable on screen; plan lacks a screen preview of the print version (hypothesis, matters: low)

### ui-critic
- ui-critic · must · About 1440 and 390 (about--1440, about--390) · above the contact band the page has no cobalt and no lime except the nav underline: four screens of warm black, white and grey, with the portrait the only colour. Placed between home (cobalt band) and the case study (cobalt head), About is the one page that reads as a grey profile template. "How I work" sits in a bordered grey Card, the only boxed text block on the page, with its label inside the box instead of in the left label column every other section uses · put "How I work" on the cobalt field (`FieldBand`, full width, its label in the three-column label column, the three points on nine; the field theme does the ink). Reason for the field: it is the statement this page and Services share. This removes the Card and its border · src/pages/about.tsx:190
- ui-critic · should · About 390 (about--390, career line beside the portrait) · the career years break across lines ("2022 – / present", "2019 – / 2020"), so a date range is split in a half-width column · keep each range on one line (nowrap on the years), or set the career line full width under the portrait at 390 · src/pages/about.tsx:154
- ui-critic · should · About 1440, hero · the career line (three employers and years) is the same as the Experience list one scroll down: the same facts twice on one page, which adds to an already text-heavy page (Load) · drop the career line from About, or keep it as the only list and leave the years to the résumé · src/pages/about.tsx:151
- ui-critic · should · About 1440, "(from craft to operations)" · each step's paragraph starts about 16px below the title's baseline, and the paragraphs start on a column (about x 730) that matches neither the résumé's entry text (about x 566) nor anything above; the page has three different inner left edges · start the paragraph on the title's baseline and set the step text on the same column as the résumé's entry text
- ui-critic · should · About 1440, Experience · the dates (13px note) sit higher than the entry title beside them; the row does not share a baseline · align the date to the title's first baseline
- ui-critic · should · About 1440 and print, Experience · the Looloo entry is the employer only while the two older entries are "Role, Employer": the current, most important job reads as the one with something missing · owner to settle F-30; until then this is the résumé's weakest line for a hiring manager
- ui-critic · should · About 1440, hero · the portrait's top edge (y≈94 at 1x) sits above the id line (y≈130) and the headline, so the two columns start at different heights for no reason · start the portrait on the id line
- ui-critic · should · Résumé print (resume-print--a4) · project names are set in the running-text weight, while job titles are semi-bold, so the projects list does not scan as entries; the contact line wraps leaving "Thailand" alone on line 2 · set project names in the entry-title weight; move "Bangkok, Thailand" to the title line ("Product & Service Designer · Bangkok, Thailand") so the contact line fits on one line

## Feedback
