// Body of the case study "presscribe-clinical-notes". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import type { CaseBody } from '../site'

// Figures with src '' are image slots until the file exists. `presscribe-screens.png` is in the old site's public/images and is to be copied;
// the four delivery contexts are Figma frames to export. F-06 ("40% time saved") is left out; F-24 is used.
const owed = (ratio: number, alt: string, caption: string) => ({ src: '', ratio, alt, caption })

export const presscribeClinicalNotes: CaseBody = {
  slug: 'presscribe-clinical-notes',
  scope: 'End-to-end AI product experience.',
  role: 'Product Designer',
  part: copy['C02.part.presscribe-clinical-notes'],
  workedWith: ['Doctors', 'Product', 'ML/AI', 'Engineering'],
  skills: ['UX Research', 'AI Interaction Design', 'Workflow Design', 'Prototyping', 'Usability Testing'],
  what: 'PresScribe is an AI medical scribe that turns the doctor–patient conversation into a structured clinical note. I designed the experience so the doctor’s attention stays on the patient.',
  resultLong: 'PresScribe grew from an AI documentation concept into a product used in real clinics and hospitals: 30,000+ cases documented in 40+ hospitals.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'Give doctors their attention back',
      blocks: [
        { kind: 'p', text: 'I designed PresScribe around one idea: doctors should spend their attention on patients, while the AI handles the documentation in the background.' },
        { kind: 'p', text: 'We did not start with a product. We started with a question: where can AI actually help Thai healthcare? So we went to the hospitals and watched how doctors, nurses, and staff spend a shift. Across every role, the heaviest shared pain was the same: getting patient information into the system.' },
        { kind: 'p', text: 'We chose to start with doctors in the outpatient room. It has the highest patient volume, and it is a controlled setting where the technology could succeed first.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'Doctors were looking at screens when they should be looking at patients',
      blocks: [
        { kind: 'p', text: 'Clinical documentation happens in the same few minutes in which a doctor has to listen, observe, ask questions, and decide. Every moment spent typing takes attention away from the patient.' },
        { kind: 'p', text: 'Without PresScribe, the doctor listens, examines, types, and then restructures what was typed into clinical fields.' },
        { kind: 'p', text: 'It looked like a typing problem. It wasn’t. Doctors don’t want to type faster; they want to stop thinking about typing. And an AI that writes the note raises the stakes, because a wrong note can mean wrong treatment. So the question became: how does a doctor come to trust a note they didn’t write?' },
      ],
    },
    {
      id: 'approach', label: 'Design approach', heading: 'How might AI document the visit without becoming another thing to manage?',
      blocks: [
        { kind: 'p', text: 'Doctors don’t need a wall of text. They need information structured the way they already document care.' },
        { kind: 'p', text: 'And one interface would not be enough. Hospitals already have different systems, workflows, and technical limits. So instead of asking doctors to move into a new tool, we designed PresScribe to meet them where they already work.' },
        { kind: 'points', items: [
          { title: 'Meet doctors where they work', text: 'Don’t force a new workflow when the existing one already works.' },
          { title: 'Keep the clinical output consistent', text: 'The goal stays the same: turn conversations into usable, structured clinical notes.' },
          { title: 'Adapt the interface, not the mental model', text: 'Each integration may look different, but recording, reviewing, and confirming stay familiar.' },
        ] },
      ],
    },
    {
      id: 'design', label: 'Final design', heading: 'The core experience: listen, structure, review',
      blocks: [
        { kind: 'p', text: 'In the room, the interaction is almost nothing: press start, talk, press stop. Every element I considered adding had to pass one test: does this pull the doctor’s eyes back to a screen? If it did, it lost. An early idea, a live transcript scrolling on screen, came out before anything was built, once doctors explained that patients would be uneasy watching their own words appear.' },
        { kind: 'p', text: 'After the visit the job flips. The draft appears, editable in place, in the format that doctor writes in, and nothing reaches the medical record until the doctor reviews and confirms it. AI drafts. The doctor decides.' },
        { kind: 'figure', image: { src: `${import.meta.env.BASE_URL}images/presscribe-cover.webp`, ratio: 1600 / 872, alt: 'The PresScribe app on a laptop and two phones: sign-in, the record button, and a draft note to review. Dummy data.', caption: 'The core experience in the app: record, draft, review. Dummy data.' } },
        { kind: 'p', text: 'One AI capability reaches doctors in four delivery contexts.' },
        { kind: 'points', items: [
          { title: 'PresScribe application', text: 'The full experience, designed as a standalone product.' },
          { title: 'Web integration', text: 'The same clinical-note capability, adapted to another operational environment.' },
          { title: 'HIS integration', text: 'The AI embedded directly in the hospital’s existing clinical workflow.' },
          { title: 'Chrome extension', text: 'Not every hospital can change its system. So sometimes the product has to change instead.' },
        ] },
        // f-10: a slot still to come has no caption (C00.slot.caption.none); its caption returns with the picture.
        { kind: 'figure', image: { ...owed(16 / 9, 'The four ways PresScribe reaches a doctor, side by side: the app, the web, the hospital system, and a Chrome extension. Dummy data.', ''), slot: 'delivery contexts' } },
        { kind: 'p', text: 'Trading adoption for integration: the experience feels seamless, but it needs more technical effort and depends on each hospital’s systems. We accepted that cost because a product that cannot enter the hospital’s workflow is never used.' },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'From experiment to real clinical use',
      blocks: [
        { kind: 'p', text: 'PresScribe grew from an AI documentation concept into a product used across real clinical environments, helping doctors spend less time documenting and more time with patients.' },
        { kind: 'stations', items: [
          { title: '30,000+', text: 'cases documented' },
          { title: '40+', text: 'hospitals' },
        ], note: copy['C02.presscribe.result.stores'] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'AI should remove work, not create a new workflow', text: 'If doctors have to keep managing the AI, the product has only replaced one task with another.' },
          { title: 'Trust comes from keeping humans in control', text: 'In clinical work, automation should make decisions easier to review.' },
        ] },
      ],
    },
  ],
}
