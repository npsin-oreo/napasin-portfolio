// Draft by the writer, not yet read by the owner.
// Body of the case study "clinic-operating-interface". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Not registered anywhere: the builder wires it and keeps it unpublished. A fact is used only if it is Settled in design/board.md.
import { illus, type CaseBody } from '../site'

// f-14: the two figures still owed are illustrations (app/figures/figures.md) until real screens exist. The exam-room note is the file already in the app.

export const clinicOperatingInterface: CaseBody = {
  slug: 'clinic-operating-interface',
  scope: 'End-to-end product design.',
  role: 'Product Designer',
  part: 'Lead designer. I was the only designer on the team. I designed the system that runs KindMore’s daily work, for the front desk, the exam room, the medication shelf and payment.',
  workedWith: ['Doctors', 'Clinic Staff', 'Product', 'Engineering'],
  skills: ['UX Research', 'Workflow Mapping', 'Information Architecture', 'Interaction Design', 'Prototyping', 'Usability Testing'],
  what: 'The clinic system of KindMore, which runs the day from registration and consultation to medication and payment. I designed it around how doctors and staff actually work, not around how hospital software is built.',
  resultLong: 'Doctors and staff moved through the daily work, from registration to payment, with minimal guidance, and the system was used in the real clinic from day one.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'The clinic was designed to move fast. The software had to keep up',
      blocks: [
        { kind: 'p', text: 'I designed the clinic information system that runs KindMore’s daily operation, from registration and consultation to medication and payment. KindMore is the neighbourhood clinic described in “Designing a Clinic from Zero”; this study is about the software inside it.' },
        { kind: 'p', text: 'Software like this is usually called a HIS, a hospital information system. Instead of fitting clinic work into one, the team and I built the interface around how doctors and staff actually work. I was the only designer; the team also had a PM, four engineers, QA and consulting doctors.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'The software shouldn’t become another task',
      blocks: [
        { kind: 'p', text: 'In a small clinic, two staff and one doctor run the day. Staff switch between registration, medication and payment, while the doctor has to stay with the patient. Traditional HIS workflows tend to show too much and make people adapt to the system. Every unnecessary field, screen and click adds friction to an already busy day.' },
        { kind: 'points', items: [
          { title: 'Everything is visible at once', text: 'Irrelevant fields compete with the task at hand.' },
          { title: 'Navigation follows the system’s structure', text: 'Staff have to understand the software before they can finish the work.' },
          { title: 'Different roles share the same complexity', text: 'The interface doesn’t reflect what each role actually needs.' },
        ] },
        { kind: 'p', text: 'The challenge was simple: how might we make the system fit the clinic’s workflow, and not the other way around?' },
      ],
    },
    {
      id: 'approach', label: 'Design approach', heading: 'Frequency over completeness',
      blocks: [
        { kind: 'p', text: 'Staff handle the queue, medication and payment again and again through the day. So these actions became the primary navigation, and the infrequent administrative functions were pushed back.' },
        { kind: 'points', items: [
          { title: 'A traditional HIS', text: 'Database structure, then modules, then functions.' },
          { title: 'The KindMore system', text: 'Daily work, then role, then next action.' },
        ] },
        { kind: 'p', text: 'That changed what I drew first. Not a list of modules, but what each person does next.' },
      ],
    },
    {
      id: 'final', label: 'Final design', heading: 'One system, four jobs',
      blocks: [
        { kind: 'stations', items: [
          { title: 'Front desk', text: 'Built for speed. Today’s queue, medication and payment stay front and centre, and irrelevant actions stay out of the way.' },
          { title: 'Exam room', text: 'Built around the doctor. Only the essential clinical tools are shown, and AI turns the conversation into a structured note, so the doctor can give more attention to the patient.' },
          { title: 'Medication', text: 'Safety without slowing down. Clear medication information and a coded shelf layout help staff find the right medicine quickly and reduce picking errors.' },
          { title: 'Payment', text: 'A faster end to the visit. Billing and payment are kept simple, so staff can close the visit without another complicated step.' },
        ] },
        { kind: 'figure', image: illus('drafts', 'front-desk-home', 16 / 9, 'Illustration of a window with three columns headed Queue, Exam and Pay. Each holds patient cards with queue numbers from A06 to A14; the first card in Queue, A12, is lime, and the last card in Pay, A06, is grey with a check mark.', 'Illustration: the front desk’s board, with each patient’s queue number in the column of the station they are at.', 'front desk home'), size: 'small' },
        { kind: 'p', text: 'The exam room is where the system stays most out of the way. The screen holds the vital signs and the clinical note, with an ICD-10 diagnosis, and an AI summary panel beside them.' },
        { kind: 'figure', size: 'small', image: { src: `${import.meta.env.BASE_URL}images/kindmore-exam-note.jpg`, px: 2000, ratio: 2000 / 1524, alt: 'The exam room screen of the clinic system, in Thai: vital signs, the clinical note with an ICD-10 diagnosis, and an AI summary panel. Dummy patient data.', caption: 'The exam room screen: vital signs and the clinical note, with the AI summary beside them. Dummy patient data.' } },
        { kind: 'p', text: 'Medication carries the same idea from the screen to the shelves. The shelves are coded to match the system, so what the screen says and what the hand reaches for agree.' },
        { kind: 'figure', image: illus('drafts', 'medication-card-and-coded-shelf', 16 / 9, 'Illustration of a blue medication card carrying a lime plate that reads B3, beside a shelf of nine bins labelled A1 to C3. The bin labelled B3 is lime; the others are blue or grey.', 'Illustration: a medication card and the shelf it is coded to, the code on the card matching one bin.', 'medication card and coded shelf'), size: 'small' },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'Used in the real clinic from day one',
      blocks: [
        { kind: 'p', text: 'Doctors and staff could move through the daily workflows with minimal guidance, from registration and consultation to dispensing and payment.' },
        { kind: 'p', text: 'The visit as a whole, and how it was timed, is in “Designing a Clinic from Zero”.' },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Workflow matters more than feature count', text: 'A useful clinical system is defined by how smoothly people can work, not by how much it can do.' },
          { title: 'Each role needs a different level of information', text: 'Showing less, at the right moment, can make a system faster and easier to trust.' },
          { title: 'The best system gets out of the way', text: 'When the interface fits the work, doctors and staff can focus more on patients and less on software.' },
        ] },
      ],
    },
  ],
}
