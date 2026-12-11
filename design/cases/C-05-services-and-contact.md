# C-05 Services: a freelance client starts a conversation

| | |
|---|---|
| Does | A prospective freelance client sees what the designer offers, sees proof for each offer, and starts a conversation by email |
| Role | Freelance client |
| Covers | AC-11, AC-08 (contact), AC-10 |
| Priority | must |
| Size | S |

## Flow

1. Client picks services (header, the home link, or the line at the end of every case study) → the status ("open to a few projects", the same value as home), what I do (four offers, each with one line and one or two public case studies as proof), how I work, ways to work together (project, embedded, advisory), and a "Start a conversation" section · Services / populated
2. Client picks a proof case study → it opens (C-02); Back returns to Services at the same place · Case study / populated
3. Client picks the address in "Start a conversation" → their mail app opens with the address, a subject line and a short body filled in · Services / populated
4. No mail app, or they prefer it → "Copy email" copies the address (C-00 email copied); LinkedIn is the second way · Services / email copied

Ends: the client has an email started or the address copied.
Fails: the mail link does nothing → Copy email and LinkedIn are next to it (C-00 shared errors).

## Screens and states

| Screen | Route | State | Shows |
|---|---|---|---|
| Services | `#/services` | populated | one-line pitch to a client; status; four offers with proof links; how I work; ways to work together; start a conversation: what to send (the problem, timing, team), the address as a mail link, Copy email, LinkedIn |
| | `#/services` | offer without proof | an offer whose case studies are not public shows without a proof link; the offer stays |

## Rules

- R1 Offers: AI product design; service design and blueprinting; product design 0→1 and 1→n; design ops with AI agents (renamed from "Design systems & DesignOps", since the design-system case is out).
- R2 Proof links point only to public case studies (C-00 R4).
- R3 No prices and no form; contact is email and LinkedIn (C-00 R6).
- R4 Facts quoted here come from the facts list `board.md` → Facts (owned by C-00, R2): number of hospitals (F-24, settled). Years designing (F-14, now 7 or 8) and years in healthcare AI (F-08) are to settle, so those lines are left out until settled.
- R5 "How I work" is the owner's three points, the same block as on About (C-04 R7), not a second text.

## Copy

Reused from C-00, not repeated here: `C00.shell.status` (the status line), `C00.contact.copy`, `C00.contact.copied`, `C00.contact.copyFailed`, `C00.contact.linkedin`, `C00.contact.external`, and the contact band at the foot (`C00.contact.*`). Rows C05.how.* are the one "How I work" block: About (C-04) reads the same keys.

| Key | Text | Where |
|---|---|---|
| C05.page.title | Services · Napasin Intarayotha | browser tab, `#/services` |
| C05.page.description | Product and service design for healthcare and AI: what I offer, how I work, and how to start a conversation. | meta description |
| C05.hero.label | (services) | small label above the headline |
| C05.hero.title | Product and service design for healthcare and AI | h1, light large display line |
| C05.hero.line | Four ways I can help, each with a case study to show for it. | one line under the h1 |
| C05.offers.label | (what I do) | section label |
| C05.offers.1.title | AI product design | offer 1 heading |
| C05.offers.1.line | Where the AI drafts and a person decides. | offer 1 one-liner |
| C05.offers.1.get | You get the flows where people check and correct what the AI wrote, and what happens when it is wrong. | offer 1, what the client gets |
| C05.offers.2.title | Service design and blueprinting | offer 2 heading |
| C05.offers.2.line | The whole journey, and the backstage that runs it. | offer 2 one-liner |
| C05.offers.2.get | You get a service blueprint, the tools for your staff, and a way to see where the time goes. | offer 2, what the client gets |
| C05.offers.3.title | Product design, 0→1 and 1→n | offer 3 heading |
| C05.offers.3.line | From a first idea to a product in daily use. | offer 3 one-liner |
| C05.offers.3.get | You get flows, screens and a prototype, with the decisions written down for your team. | offer 3, what the client gets |
| C05.offers.4.title | Design ops with AI agents | offer 4 heading |
| C05.offers.4.line | A team of AI agents that plans, builds and reviews design work. | offer 4 one-liner |
| C05.offers.4.get | You get a setup your team can run, with a person checking every step. | offer 4, what the client gets (confirmed by the owner, 2026-12-10) |
| C05.offers.proof.label | (proof) | before the proof links of an offer; not shown for an offer with no public case study |
| C05.offers.proof.aria | Case study: {title} | accessible name of a proof link |
| C05.how.label | (how I work) | section label, also on About |
| C05.how.title | How I work | section heading, also on About |
| C05.how.1.title | AI augments. It doesn't replace. | point 1 heading |
| C05.how.1.text | Every AI product I design starts from one question: what should the human own? AI drafts the clinical note, the doctor signs it. AI answers the routine call, a person takes the one that matters. | f-10, changed ("the human takes" to "a person takes"): the same text as C04.how.1.text |
| C05.how.2.title | Don't trust. Verify. | point 2 heading |
| C05.how.2.text | "Looks right" isn't a quality bar. I measure: clinic visits timed at every station, design output audited by checks that recalculate everything themselves. If it can't be checked, it isn't done. | point 2 text; the owner's number of gates is left out until F-12 is settled (text confirmed by the owner, 2026-12-10) |
| C05.how.3.title | Design the backstage first. | point 3 heading |
| C05.how.3.text | A clinic visit isn’t won in the exam room. It’s won in the workflows around it. The best improvements are usually invisible to the person receiving them. | f-10, changed: the same text as C04.how.3.text; the unsettled "20-minute" (F-09) is gone |
| C05.together.label | (working together) | section label |
| C05.together.title | Ways to work together | section heading |
| C05.together.project.title | Project | way 1 heading |
| C05.together.project.text | A defined scope, with an end. | way 1 text |
| C05.together.embedded.title | Embedded | way 2 heading |
| C05.together.embedded.text | Part of your team, working beside it. | way 2 text |
| C05.together.advisory.title | Advisory | way 3 heading |
| C05.together.advisory.text | Reviews and direction while your team builds. | way 3 text |
| C05.start.label | (start) | section label |
| C05.start.title | Start a conversation | section heading; smoke step |
| C05.start.line | Send the problem, the timing and who is on the team. I write back by email. | one line under the heading |
| C05.start.email | (removed) | f-10: "Email me" is dropped; the address is the link (audit C3, R2: one route to write, one to copy) |
| C05.start.email.subject | Project enquiry | subject line filled in the mail |
| C05.start.email.body | The problem:%0A%0AThe timing:%0A%0AWho is on the team:%0A | f-10, new: body filled in the mail, three lines to complete (audit C5); `%0A` is a line break |
| C05.start.email.aria | Email me at {email} | accessible name of the address link |
| C05.start.address | {email} | f-10: the address, now the mailto link, in a borderless card; Copy email stays beside it |
| C05.start.copy.aria | Copy the email address | accessible name of Copy email (visible text is `C00.contact.copy`) |
| C05.start.copy.done.aria | Email address copied | live message when the address is copied (visible text is `C00.contact.copied`) |
| C05.start.linkedin.aria | LinkedIn, opens in a new tab | accessible name of the LinkedIn link |
| C05.state.noproof | | offer without public proof: no text, no label, no link; the offer stays |
| C05.hero.start | start a conversation ↓ | link beside the status at 390, jumps to the band |
| C05.offers.4.proof | (the proof line is the Atelier `result`: C02.atelier.result) | f-10: the proof of offer 4 no longer says "shown as a recording of one run"; it reads "A brief becomes a prototype people can click, with a check at every stop." Offer 3's proof (nursing-handover) now has a prototype figure |
| C05.state.copyfailed | Copy it by hand | same as `C00.contact.copyFailed`; shown if copying fails, address stays selectable |

## Smoke

```json smoke
[
  { "goto": "#/" },
  { "click": "services" },
  { "see": "Start a conversation" },
  { "click": "Copy email" },
  { "see": "Copied" }
]
```

## Assumptions

- The mail link fills a subject line ("Project enquiry") so the owner can sort these mails; the client writes the rest.
- The only availability cue is the status the owner sets by hand in the content, shown on home and here from one value (C-00 shell.status); no dates, because they go stale.
- The fourth offer becomes design ops with AI agents, proven by the Vibe coding case studies (Designing How Design Works first).
- Services quotes one fact, 40+ hospitals (F-24, settled 2026-12-09); years designing is out while F-14 is open (the owner's Figma says both 7 and 8), and "four years in healthcare AI" while F-08 is open.
- Services stays in the header: work · experiments · about · résumé · services · contact (owner 2026-12-09).
- The page takes the Studio look (`design/direction.md`): offers divided by space, no cards with borders, "Email me" and "Copy email" as underlined text of equal weight, the cobalt contact band at the foot; `uid` picks the Astryx template.
- Proof links: AI product design → 3, 4 and 5 (5 as a case study, with no project); service design → 1; product design → 2 and 3; design ops with AI agents → 7. An offer whose proof is Draft shows without the link.

- uwd: offers are one line and one "you get" line each; no prices, durations, day counts or years. The old site's "few weeks to months" and "a quarter or more" are left out because the owner's own text has no such figures.
- uwd: "How I work" point 2 drops "10 gates" (F-12) and says "checks"; point 3 keeps "20-minute" from the owner's text, which waits on F-09. If F-09 stays open, drop "20-minute" and read "The clinic visit".
- uwd: no reply-time promise; the page says only that I write back by email. The "full-time at Looloo" line of the old site is not used.
- uwd: C-04 reads the C05.how.* keys for its "How I work" block; its own copy must not repeat the text.
- uid: the page starts from Astryx's course-detail template (the pitch in a main column, the way in on a sticky rail): main on eight of twelve columns (offers, How I work, ways), "Start a conversation" on three as a raised Card; one column at 390 with the rail last.
- uid: proofs, at most two per offer and no case study twice on the page: AI product design → 3 and 5; service design → 1; product design → 2 (Draft, hidden) and 4 instead of 3, so Turn Voices into Clinical Notes is not shown twice; design ops → 7. Each proof shows its cover small, its title and its result in words (PresScribe's carries F-24, 40+ hospitals).
- uid: "How I work" point 3 is shown as "The clinic visit wasn't won…" without "20-minute" while F-09 is open; the row stays [confirm].
- uid: Copy email is the contact band's own control (CopyEmailButton, its label "Copied" live) in the card too, so it looks one way on the page; C05.start.copy.aria and C05.start.copy.done.aria are not used (the visible words name it); C05.start.linkedin.aria is Astryx's own external-link hint.
- uid (ui-critic round 1): at 390 the card is not drawn; the cobalt band carries C05.start.label, title, line and the mail subject on this page (Shell `contact` words); a "start a conversation ↓" link beside the status jumps to it (C05.hero.start [draft]). "(proof)" is not shown; the offer's one-liner is body size so the title leads; How I work numbers are grey.
- uid: the covers' dark ground is in the image files themselves (opaque PNG and GIF). Closed (owner 2026-12-10): covers keep their dark ground in both schemes, no light versions; the cover's frame takes the covers' ground `#191917` (`.np-cover`), so no light mat shows around one in the light scheme (f-03).
- uid: the smoke step clicks "services" (the header item is lower-case, C00.shell.nav.services).
- uid: Back from a proof returns to the same place on Services only (the place is kept on the history entry); the shared rule for every page stays with C-00.
- uid: C05 copy lives in its own file (`content/copyServices.ts`) so the shared copy table is untouched; About imports `pages/HowIWork.tsx`.
- f-10 (uid): "How I work" on Services is the same block and grid as on About (the cobalt band, label and title on three columns, three points on nine); the Start card has no border and carries only the address and Copy email, LinkedIn and GitHub stay in the foot band.
- f-10 (uid): the head is one column (headline, status, line), the offers beside a sticky Start card; ways to work together are rows split title : text.

## Review notes

### flow-checker
- flow-checker · should · R4 quotes "years" and "number of hospitals" from the facts list, but years in healthcare AI is F-08 (unsettled, left out of Services) and number of hospitals is in no facts list · name the facts this page uses in the C-00 facts list, and say which line goes when one is unsettled
- flow-checker · should · step 2 promises Back returns to Services "at the same place"; with hash routes the scroll point is not kept by default · add a rule: scroll is restored on back for every page (shared, in C-00)
- flow-checker · should · the file and smoke name this "Services and contact" while the board, header and AC-11 say "Services", and contact is owned by C-00 · rename the case "Services" so one thing has one name

### uax (synthetic)

- uax (synthetic) · freelance client, laptop with webmail only · presses "Email me", nothing opens or an unwanted mail app opens; "Copy email" is a secondary button · for many visitors the mailto is the weak path; the plan lacks equal weight for Copy email and a visible address in text (hypothesis, matters: medium)
- uax (synthetic) · freelance client · has read three offers and cannot tell whether the designer is free or what a project costs or how long a reply takes; no availability line, no price, no reply time · the assumption drops availability, so the client lacks any cue on "is it worth writing"; plan lacks a line on how fast and what happens after the mail is sent (hypothesis, matters: medium)
- uax (synthetic) · freelance client reading a KindMore case study · wants to hire, sees contact in the footer but no Services link · the path from a case to Services is absent (see C-02) (hypothesis, matters: medium)
- uax (synthetic) · freelance client, not a designer · the fourth offer "design ops with AI agents" with proof from the agent-team case is unreadable as something a client buys; "embedded" and "advisory" are unexplained · label and words of offers lack plain-language lines; no example of what a client gets (hypothesis, matters: medium)
- uax (synthetic) · freelance client · picks a proof case, reads, presses Back and expects the same spot on Services · flow promises it; with hash routes this is not guaranteed and no state describes the scroll point (hypothesis, matters: low)

### ui-critic
- ui-critic · must · services--390 · the raised "Start a conversation" card ends about 100px above the cobalt contact band, which asks again ("Have a role or a project in mind?") with the same address, Copy email (now a button with an icon) and LinkedIn: two blocks with one job, stacked, and the second contradicts the first in how Copy email looks (Load / Similarity) · at 390 put Start inside the cobalt band on this page (its label, heading, line, address and links on the field, replacing the band's own contact row; the band's foot and name stay), so the page closes with one way in on the field cobalt is there for; the sticky raised card stays at 1440 only · Services.tsx:99-101, 164-198
- ui-critic · should · services--390 · the way in sits at about 82 % of an 8,500px page; nothing above the offers says where it is, the header's "contact" goes to the generic band · add one underlined lower-case link "start a conversation ↓" beside the status line in the head (at 390 only, or both widths), jumping to Start · Services.tsx:61-67
- ui-critic · should · services--1440, services--390 · the numbers of How I work "(01) (02) (03)" are lime while the offers' "(01)…(04)" a screen above are secondary grey: one mark, two colours, and lime on numbers belongs to the stations only (direction, Colour) · set the How I work numbers in secondary ink like the offers (also fixes About, which shares the block) · HowIWork.tsx
- ui-critic · should · services--1440 · the same action "Copy email" is an underlined text link in the card and a button with a copy icon in the band at the foot of the same page · one treatment on this page; with the 390 fix above, at 1440 the band's row may stay, but keep the card's text link as the model (case Assumptions: equal-weight underlined text) · Services.tsx:185-191
- ui-critic · should · services--1440 · each offer stacks five text levels (number, 36px title, 20px white line, grey "you get", "(proof)" label) before the proof; the white one-liner and the 36px title compete, and "(proof)" repeats four times · drop the "(proof)" label after the first offer or drop it entirely (the cover already says "case study"), and set the one-liner in body ink so the title leads · Services.tsx:118-125
- ui-critic · should · services--1440--light · the proof covers keep their near-black mat, so on the pale ground the four small dark squares are the heaviest marks on the page, heavier than the display line · give the proof cover the light scheme's raised mat (as figures with dark lines do), or let the cover image sit without its dark mat in light · Services.tsx:146-148
- ui-critic · fine · the 8 + 1 + 3 sidebar is earned here (the page's job is to start a conversation, and the rail holds it in view while the offers scroll); the head, light display line, lower-case labels in parentheses, offers split three / five, no borders but Card's own, no mono, no hand-drawn parts (audit 0 / 0 / 0) all sit well beside the key screens.

## Feedback
