// What each case study still needs, as far as the rest of the content source cannot say it (C-06). Copied from design/board.md ->
// Content inventory (figures, their source, req / opt). Everything that can be read elsewhere is read there and not repeated here:
// a figure's caption and alt come from its body (src/content/studies/, `clinic` in site.ts), "supplied" means its `src` is filled,
// words and reading time are counted from the body, the publish mark is `status` in site.ts, facts left out come from facts.ts.
// Only the owner view reads this file; no public page does.

/** Where a figure comes from (board: Figures). owner = only the owner can make it (owed); figma = a frame in the owner's Figma file,
 *  exported when the plan allows (to come); repo = shot or recorded from a product repo during the build (to come). */
export type Source = 'owner' | 'figma' | 'repo'

export type Need = {
  /** The figure's `slot` in the body (or 'recording'). The caption and alt are read from the body; none = not in the body yet. */
  slot?: string
  /** Short name, when the figure is not in a body yet (a draft) or for a to-come item. */
  name: string
  /** Its caption, only when the body does not hold it yet. */
  caption?: string
  source: Source
  /** Required to publish (req) or shown as a slot until it exists (opt). */
  required: boolean
  /** What it has to show (owed items). */
  shows?: string
  /** C06.owed.figure.dummy / .nofaces */
  dummy?: boolean
  noFaces?: boolean
  /** The file to put it in, relative to the product repo. */
  file: string
  /** A file exists for an item the body does not hold (a draft's figure, a repo shot not placed yet). */
  supplied?: boolean
  /** R1a: a repo shot or recording counts as supplied only once checked for the workspace name, folder paths, the client's brand and real people. */
  checked?: boolean
}

export type Evidence = {
  /** The owner's order number (board: Ord); facts name the case studies they are left out of by it. */
  ord: number
  /** The body's file, relative to the product repo (words owed are written there). */
  body: string
  needs: Need[]
}

const APP = 'app/apps/napasin-portfolio'
const IMG = `${APP}/public/images`
// f-08: the recordings of studio-44, va-prototype and nrv-knowledge and their stills are supplied and checked (no workspace name, folder
// path, client brand or real person: see app/recordings/<slug>/); atelier's recording is still to come.
const studyFile = (slug: string) => `${APP}/src/content/studies/${slug}.ts`

/** The publish mark: `status` of the case study in this file ('published' = marked). The owner sets only this (R2). */
export const PUBLISH_FIELD = `status: 'published' in ${APP}/src/content/site.ts`
/** Where a fact is settled. */
export const FACTS_FILE = `${APP}/src/content/facts.ts`
/** Words: the range of a body (owner 2026-12-09, C-02 R2). */
export const WORDS = { min: 500, max: 1400 }
/**
 * Length (owner 2026-12-10): a case study may read in 3 to 5 minutes, and no reading time is shown or counted. Nothing holds a case
 * study back on its length but the word range above.
 */

export const evidence: Record<string, Evidence> = {
  'clinic-from-zero': {
    ord: 1, body: `${APP}/src/content/site.ts`,
    needs: [
      { slot: 'exam-room photo', name: 'Exam-room photo', source: 'owner', required: false, shows: 'The exam room in use: the screen and the conversation on one desk.', noFaces: true, file: `${IMG}/kindmore-exam-room.jpg` },
      { name: 'Measurement at the stations', caption: 'Timing a visit, station by station.', source: 'owner', required: false, shows: 'A real moment of timing a station. The old file is a stock photo.', noFaces: true, file: `${IMG}/kindmore-measure.jpg` },
      { name: 'Registration, V1 and V2', caption: 'Registration before and after: the ID card reader and two paths.', source: 'owner', required: false, shows: 'The registration screen before and after, side by side.', dummy: true, file: `${IMG}/kindmore-registration-v1-v2.png` },
    ],
  },
  'clinic-operating-interface': {
    ord: 2, body: studyFile('clinic-operating-interface'),
    needs: [
      { name: 'Front-desk home', caption: 'The front desk’s home: today’s queue, dispensing and payment first.', source: 'owner', required: true, shows: 'The front desk’s home screen with the day’s queue.', dummy: true, file: `${IMG}/kindmore-front-desk.png` },
      { name: 'Medication card and coded shelf', caption: 'A medication card beside the shelf it is coded to.', source: 'owner', required: true, shows: 'One medication card and the shelf code it matches. Check the Figma “Final design” frames first: if they hold it, it is a Figma export.', dummy: true, file: `${IMG}/kindmore-medication-shelf.png` },
      { name: 'ICD-10 close-up', caption: 'Picking a diagnosis code in the exam note.', source: 'owner', required: false, shows: 'The ICD-10 search in the exam note, close up.', dummy: true, file: `${IMG}/kindmore-icd10.png` },
    ],
  },
  'presscribe-clinical-notes': {
    ord: 3, body: studyFile('presscribe-clinical-notes'),
    needs: [
      { slot: 'delivery contexts', name: 'Delivery contexts', source: 'figma', required: true, file: `${IMG}/figma/presscribe-delivery-contexts.png` },
      { name: 'Plain-text note format', caption: 'The note as plain text, the format doctors paste into any system.', source: 'owner', required: false, shows: 'A finished note in the plain-text format.', dummy: true, file: `${IMG}/presscribe-plain-text-note.png` },
      { name: 'Low-confidence drug held', caption: 'A drug name the AI is not sure of, held for the doctor to confirm.', source: 'owner', required: false, shows: 'A note with one drug flagged as low confidence and held.', dummy: true, file: `${IMG}/presscribe-low-confidence.png` },
    ],
  },
  'nursing-handover': {
    ord: 4, body: studyFile('nursing-handover'),
    needs: [
      // f-10: off the page. The only Figma frame of the document shows real patient data, so the redraw is owed by the owner.
      { name: 'Handover document', caption: 'The current handover document, redrawn with dummy data.', source: 'owner', required: false, shows: 'The handover document nurses use today, redrawn with dummy data. The only source frame holds real patient data and cannot be used.', dummy: true, file: `${IMG}/figma/nursing-handover-document.png` },
      { slot: 'prototype', name: 'Prototype', source: 'figma', required: true, file: `${IMG}/figma/nursing-prototype.jpg` },
    ],
  },
  'symptom-checker': {
    ord: 5, body: studyFile('symptom-checker'),
    needs: [
      { slot: 'flow screens', name: 'Flow screens', source: 'figma', required: true, file: `${IMG}/figma/symptom-flow.jpg` },
      { slot: 'reframe diagram', name: 'Reframe diagram', source: 'figma', required: false, file: `${IMG}/figma/symptom-reframe.jpg` },
    ],
  },
  'voice-ai-call-centers': {
    ord: 6, body: studyFile('voice-ai-call-centers'),
    needs: [
      { name: 'Platform IA', caption: 'How the platform is organised: its areas and who uses each.', source: 'owner', required: true, shows: 'The information architecture of the platform, one map.', file: `${IMG}/va-platform-ia.png` },
      { name: 'Playbook builder', caption: 'The playbook builder: the steps of a call, set up by an operator.', source: 'owner', required: true, shows: 'The playbook builder with one playbook open.', dummy: true, file: `${IMG}/va-playbook-builder.png` },
      { name: 'Health dashboard', caption: 'The health of live calls at a glance.', source: 'owner', required: false, shows: 'The health dashboard during a run of calls.', dummy: true, file: `${IMG}/va-health-dashboard.png` },
    ],
  },
  atelier: {
    ord: 7, body: studyFile('atelier'),
    needs: [
      { slot: 'recording', name: 'Recording of a run', source: 'repo', required: true, file: `${APP}/public/recordings/atelier.mp4`, checked: true },
      { slot: 'board', name: 'The board', source: 'repo', required: true, file: `${APP}/public/recordings/atelier/board.jpg`, checked: true },
      { slot: 'case', name: 'A case file', source: 'repo', required: true, file: `${APP}/public/recordings/atelier/case.jpg`, checked: true },
      { slot: 'review', name: 'A review note with its shot', source: 'repo', required: true, file: `${APP}/public/recordings/atelier/review.jpg`, checked: true },
    ],
  },
  'studio-44': {
    ord: 9, body: studyFile('studio-44'),
    needs: [
      { slot: 'recording', name: 'Recording', source: 'repo', required: true, file: `${APP}/public/recordings/studio-44.mp4`, checked: true },
      { slot: 'review screen', name: 'Review screen', source: 'repo', required: true, file: `${APP}/public/recordings/studio-44/still-2.jpg`, checked: true },
    ],
  },
  'va-prototype': {
    ord: 10, body: studyFile('va-prototype'),
    needs: [
      { slot: 'recording', name: 'Recording', source: 'repo', required: true, file: `${APP}/public/recordings/va-prototype.mp4`, checked: true },
      { slot: 'flow canvas', name: 'Flow canvas', source: 'repo', required: true, file: `${APP}/public/recordings/va-prototype/still-1.jpg`, checked: true },
    ],
  },
  'nrv-knowledge': {
    ord: 11, body: studyFile('nrv-knowledge'),
    needs: [
      { slot: 'recording', name: 'Recording', source: 'repo', required: true, file: `${APP}/public/recordings/nrv-knowledge.mp4`, checked: true },
      { slot: 'answer and its source', name: 'Answer and its source', source: 'repo', required: true, file: `${APP}/public/recordings/nrv-knowledge/still-1.jpg`, checked: true },
    ],
  },
  'this-portfolio': {
    ord: 13, body: studyFile('this-portfolio'),
    needs: [
      { name: 'The board', source: 'repo', required: true, file: `${IMG}/this-portfolio-board.png` },
      { name: 'Before and after', source: 'repo', required: true, file: `${IMG}/this-portfolio-before-after.png` },
      { name: 'Recording', source: 'repo', required: true, file: `${APP}/public/recordings/this-portfolio.mp4` },
    ],
  },
}

/** Covers made for case studies that are not public yet (the public ones are `covers` in site.ts). A case study in neither has its cover to come. */
export const draftCovers: Record<string, string> = {
  'clinic-operating-interface': 'Three panels of a clinic screen side by side, blue blocks in each; a lime dot sits on the block that leads.',
  'voice-ai-call-centers': 'Lime lines of a voice run into a row of blue blocks joined by a thin line, where a lime dot moves along.',
}
