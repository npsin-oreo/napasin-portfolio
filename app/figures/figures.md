# Figures

Illustrations that stand in for pictures the site does not have yet (owner 2026-12-11: each shows one piece of the work's interface as a group of recognisable components in their assembled state, with a few short English words and invented numbers, in the covers' look; never abstract blocks). Each is a still made with the covers' kit: components with thickness and a lit rim on a dark table, cobalt, one lime part, areas about 60 / 30 / 10 (ground 56 to 68, blue 24 to 33, lime 6 to 12, measured with `node app/covers/_tools/shares.mjs <jpg>`). No real name, logo, face, client data or traced screenshot; text that is not a loud label is a bar.

Each figure is `<study>/<slot>.html` (the source) and `<study>/<slot>.jpg` (3840 wide: a 1920-wide page at twice the size). `_kit/` holds a copy of the covers' kit (`kit.css`, `kit.js`, `fonts/` from `app/covers/_kit/`; copy them again when the covers' kit changes), `fig.css` (a figure is drawn 1600 wide, as a cover is, and shown 1920 wide, so the kit's sizes keep their share of the frame), `fig.js` (`Fig.scene(h)`, a larger code or number, the small arrow, a piece that lies over the others) and `sheet.html` (the contact sheet's page). The recipe, the rules and the forbidden list are in `app/covers/README.md`; a figure draws the assembled picture only, with no timeline. `node app/figures/render.mjs` from the repo root renders every figure again and remakes `_sheet.jpg`; a second argument renders only the figures whose path contains it.

| Study | Slot | Ratio | File | Stands for |
|---|---|---|---|---|
| clinic-from-zero | exam-room photo (Result, after the last paragraph) | 4:3 | `clinic-from-zero/exam-room-photo.jpg` | The exam room as a place: the doctor's desk from above, with the visit screen on a tablet, a card reader, a small printer and a queue ticket |
| presscribe-clinical-notes | delivery contexts (after the four delivery contexts) | 16:9 | `presscribe-clinical-notes/delivery-contexts.jpg` | One note component in the places it reaches a doctor: a phone, a desktop window, a panel docked in a larger system |
| nursing-handover | handover document (Design approach, after the first paragraph; the slot is off the page today) | 16:10 | `nursing-handover/handover-document.jpg` | The handover sheet: one patient, and what is true now, what to watch and what comes next |
| nursing-handover | prototype (Prototype, after the four steps; replaces the editor screenshot) | 2880:1108 | `nursing-handover/prototype.jpg` | The prototype's flow in four phone screens: list, patient, write, hand over |
| clinic-operating-interface (draft) | front desk home (Final design, after the four jobs) | 16:9 | `clinic-operating-interface/front-desk-home.jpg` | The front desk's board: patient cards with queue numbers, in columns by station |
| clinic-operating-interface (draft) | medication card and coded shelf (Final design, end) | 16:9 | `clinic-operating-interface/medication-card-and-coded-shelf.jpg` | A medication card with its code plate, beside the shelf of coded bins it points to |
| voice-ai-call-centers (draft) | platform structure (after "a role sees only the places that are its own") | 16:9 | `voice-ai-call-centers/platform-structure.jpg` | The platform as one window with three places: calls, playbooks, numbers |
| voice-ai-call-centers (draft) | playbook builder (Final design, after the first paragraph) | 16:9 | `voice-ai-call-centers/playbook-builder.jpg` | A playbook as a column of step cards, with one step's settings open at the side |
| this-portfolio (draft) | board (Problem, end) | 16:9 | `this-portfolio/board.jpg` | The project's board as a table of cases: id, size, status |
| this-portfolio (draft) | recording (What was built) | 16:10 | `this-portfolio/recording.jpg` | A poster for the recording still owed: a video player over the site's home in miniature. A still, not the recording |
| this-portfolio (draft) | before and after (The run, after the corrections) | 16:10 | `this-portfolio/before-and-after.jpg` | The same page before (flat, crowded) and after (calm, one lime area) |

The project pages and the other published case studies have no slot still to come.

## Captions and alt texts

**clinic-from-zero / exam-room photo**
- Caption: Illustration: the doctor's desk from above, with the visit on a tablet, a card reader, and the printer that hands out the queue ticket.
- Alt: Illustration of a desk seen from above. A tablet shows a visit screen: a patient header, three vitals tiles reading 120/80, 36.8 and 72, a card headed Visit and a list. Beside it are a card reader showing 450 above a keypad, and a small printer with a lime ticket numbered A12.

**presscribe-clinical-notes / delivery contexts**
- Caption: Illustration: the same note in three places, on a phone, in a desktop window, and docked inside a larger system.
- Alt: Illustration of three devices side by side, each holding a card headed Note with lines of text shown as bars: a phone, a desktop window, and a larger window where the note is a lime panel docked beside a patient header, a tile reading 72 and a list.

**nursing-handover / handover document**
- Caption: Illustration: a handover sheet for one bed, grouped into what is true now, what to watch and what comes next.
- Alt: Illustration of a tablet page. A blue patient row reads 12A. Below it are three groups: Now, with four checked rows; Watch, in lime, with two open rows and one checked; and Next, with four open rows.

**nursing-handover / prototype**
- Caption: Illustration: the prototype's flow in four screens, from the ward's list to one patient, the note, and the handover sent.
- Alt: Illustration of four phone screens in a row with small arrows between them: a list of beds 12A, 12B and 14A; the patient in 12A with a tile reading 72; a microphone and waveform above a card headed Note; and three checked rows above a large lime button with a check mark and the word Send.

**clinic-operating-interface / front desk home**
- Caption: Illustration: the front desk's board, with each patient's queue number in the column of the station they are at.
- Alt: Illustration of a window with three columns headed Queue, Exam and Pay. Each holds patient cards with queue numbers from A06 to A14; the first card in Queue, A12, is lime, and the last card in Pay, A06, is grey with a check mark.

**clinic-operating-interface / medication card and coded shelf**
- Caption: Illustration: a medication card and the shelf it is coded to, the code on the card matching one bin.
- Alt: Illustration of a blue medication card carrying a lime plate that reads B3, beside a shelf of nine bins labelled A1 to C3. The bin labelled B3 is lime; the others are blue or grey.

**voice-ai-call-centers / platform structure**
- Caption: Illustration: the platform's three places in one window: calls, playbooks and numbers.
- Alt: Illustration of a wide window with three regions. Calls holds a tile with a waveform and the count 128 above a list of rows. Playbooks holds three cards with a flow icon, the first in lime. Numbers holds two cards reading 555 0142 and 555 0187.

**voice-ai-call-centers / playbook builder**
- Caption: Illustration: a playbook as a column of steps, with the settings of the chosen step open at the side.
- Alt: Illustration of a window with four step cards in a column, Greet, Ask, Book and End; Book is lime. To the right a blue panel headed Book holds four rows with switches, above a grey button and a lime button that reads Save.

**this-portfolio / board**
- Caption: Illustration: the board of this project, one row per case with its size and its status.
- Alt: Illustration of a table with the columns Case, Size and Status and five rows, C-01 to C-05, with sizes M, L, S, M and L. The first two rows carry a check mark; the third, C-03, is lime and reads Build; the last is grey.

**this-portfolio / recording**
- Caption: Illustration: a poster for the recording of the site, which opens on the home page.
- Alt: Illustration of a video player. Behind a large lime play button is a page in miniature: a wide blue panel with a heading shown as bars and three cards below it. The player's bar shows the progress line and the time 0:42.

**this-portfolio / before and after**
- Caption: Illustration: the same page before, flat and crowded, and after, calm, with one area that stands out.
- Alt: Illustration of two browser windows with a small arrow between them. The one titled Before is filled with sixteen small flat panels of text bars packed tightly together. The one titled After has four parts: a wide blue panel, a large lime panel, and two small ones.
