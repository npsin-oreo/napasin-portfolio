// Body of the case study "nursing-handover". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import { illus, type CaseBody } from '../site'

// Both figures are Figma frames still to export (image slots until then). The handover document is a redraw with dummy data (C-02 R12).
// F-31 (how far the Nurse Note went) is not stated: the result is in words that hold either way. The "Trading Completeness for Relevance"
// sentence is completed here because the owner's file lost its first half (confirmed by the owner, 2026-12-10).
/** A Figma export (f-10): a 1920-wide JPEG for the page, the original beside it (`-full`) for the viewer. */

export const nursingHandover: CaseBody = {
  slug: 'nursing-handover',
  scope: 'Product discovery / Workflow research / AI experience design.',
  role: 'Product Designer',
  part: copy['C02.part.nursing-handover'],
  workedWith: ['Nurses', 'Product'],
  skills: ['UX Research', 'Workflow Mapping', 'Product Discovery', 'AI Interaction Design', 'Prototyping'],
  what: 'Research into the nursing shift handover, and a prototype that gives the next nurse what they need to act on.',
  resultLong: 'The same AI that writes doctors’ notes, redesigned around nursing work, became a new workflow centred on continuity between shifts.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'Extending PresScribe beyond the doctor’s room',
      blocks: [
        { kind: 'p', text: 'After designing PresScribe for doctors, we asked whether the same AI capability could support other clinical roles. Instead of starting with a feature, we researched how nurses actually work and where information becomes hardest to manage.' },
        { kind: 'p', text: 'That research led us to one of the most complex workflows in inpatient care: the nursing shift handover.' },
        { kind: 'p', text: 'For the context, read the case study “Turn Voices into Clinical Notes”.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'Every shift starts with rebuilding the patient story',
      blocks: [
        { kind: 'p', text: 'On an inpatient ward, patient information builds up all through the shift. Nurses keep track of changes in condition, treatments, observations, pending tasks, and what the next shift has to follow up on.' },
        { kind: 'p', text: 'Before handing over, all of that has to be gathered, summarised, reorganised, and explained again, patient by patient. The process is highly manual, and the next nurse often has to take notes all over again.' },
        { kind: 'p', text: 'The problem wasn’t a lack of information. It was continuity. The more information nurses collect, the harder it is to see what matters for the next shift.' },
        { kind: 'points', items: [
          { title: 'Today’s handover', text: 'Collect information, organise notes, prepare the handover, explain patient by patient, and the next nurse takes notes again.' },
        ] },
        { kind: 'p', text: 'How might we turn a complex shift into a handover the next nurse can understand and act on immediately?' },
      ],
    },
    {
      id: 'approach', label: 'Design approach', heading: 'Don’t automate the notes. Understand the handover',
      blocks: [
        { kind: 'p', text: 'PresScribe already knew how to turn clinical conversations into structured information. But a nursing handover is a different job from a doctor’s consultation, so we started with the handover document nurses use today: what they need to say, what changes during a shift, and what has to survive into the next one.' },
        // f-14: the handover document is an illustration until a redraw with dummy data exists (its only source shows real patient data).
        { kind: 'figure', image: illus('figures', 'handover-document', 16 / 10, copy['C02.illus.nursing.document.alt'], copy['C02.illus.nursing.document.caption'], 'handover document'), size: 'small' },
        { kind: 'points', items: [
          { title: 'Capture what happened', text: 'Reduce the need to rebuild the whole shift from memory and scattered notes.' },
          { title: 'Structure what matters', text: 'Turn loose information into a clear summary of the patient’s current state and what needs attention next.' },
          { title: 'Preserve continuity', text: 'The output should help the next nurse continue care, not just record what the last nurse did.' },
        ] },
        { kind: 'p', text: 'The product shift was small to say and large to design: the same AI capability, a different clinical job.' },
        { kind: 'points', items: [
          { title: 'PresScribe', text: 'Doctor and patient, a clinical conversation, a structured clinical note, support for documentation.' },
          { title: 'Nurse Note', text: 'Nurse and shift information, handover context, a structured patient summary, support for continuity of care.' },
        ] },
      ],
    },
    {
      id: 'prototype', label: 'Prototype', heading: 'Summarise for the next action, not for the archive',
      blocks: [
        { kind: 'p', text: 'A handover should make three things clear: what is happening now, what changed during this shift, and what needs to happen next, meaning pending tasks, risks, and follow-ups.' },
        { kind: 'stations', items: [
          { title: 'Capture', text: 'Nurses record relevant information as they work, instead of rewriting it all when the handover comes.' },
          { title: 'Structure', text: 'The AI sorts it into a consistent shape: current status, important changes, follow-up items.' },
          { title: 'Review', text: 'The AI prepares a draft. Nurses stay responsible: they review and correct it before it is shared.' },
          { title: 'Handover', text: 'The incoming nurse gets a structured summary built around what to understand and act on next, not another block of notes.' },
        ] },
        { kind: 'figure', image: illus('figures', 'prototype', 2880 / 1108, copy['C02.illus.nursing.prototype.alt'], copy['C02.illus.nursing.prototype.caption'], 'prototype') },
        { kind: 'p', text: 'Trading completeness for relevance: a handover that says everything is hard to act on. We kept what the next nurse needs to continue care and left the rest to the patient’s record.' },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'From transcription technology to a new clinical workflow',
      blocks: [
        { kind: 'p', text: 'Nurse Note carried the idea behind PresScribe beyond doctor documentation. The research showed that the same AI capability could solve a different problem once it was redesigned around nursing work.' },
        { kind: 'p', text: 'The result was not simply PresScribe for nurses. It was a new workflow centred on continuity between shifts.' },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'More information doesn’t mean a better handover', text: 'The real value is helping nurses identify what the next person needs to know.' },
          { title: 'AI becomes useful when it understands the transition of work', text: 'In nursing, documentation matters, but continuity between people, shifts, and actions matters more.' },
        ] },
      ],
    },
  ],
}
