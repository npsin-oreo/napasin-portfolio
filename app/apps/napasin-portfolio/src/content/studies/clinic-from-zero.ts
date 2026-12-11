// Body of the case study "clinic-from-zero" (Figma section 1). Moved out of ../site.ts in f-12 so that every body is its own file and none
// is in the first chunk.
import { copy } from '../copy'
import { illus, img, pic, type CaseBody } from '../site'

export const clinic: CaseBody = {
  slug: 'clinic-from-zero',
  scope: 'Service model, patient journey, clinic operation, staff tools, and patient-facing experience.',
  role: 'Service Designer',
  part: copy['C02.part.clinic-from-zero'],
  workedWith: ['Doctors', 'Product', 'Engineering'],
  skills: ['Research', 'Product Strategy', 'Service Design'],
  what: 'KindMore is a neighbourhood clinic I designed end to end: the service, the patient’s way through it, and the tools that let 2 staff and 1 doctor run it.',
  resultLong: 'A visit where every step moves forward: a shorter registration, a doctor who stays with the patient, and care that continues on LINE after the visit.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'A seamless clinic experience, door to door',
      blocks: [
        { kind: 'points', items: [
          { title: 'Service', text: 'Design a workflow that lets 2 staff and 1 doctor run the clinic efficiently, without sacrificing speed or patient comfort.' },
          { title: 'Exam room', text: 'Designed to keep doctors focused on care, while the system handles the documentation.' },
          { title: 'Connect', text: 'Keep care beyond the clinic, through aftercare and community connection.' },
        ] },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: '“Going to the hospital”: a phrase many Thais are already tired of hearing',
      blocks: [
        { kind: 'p', text: copy['C02.clinic.we.1'] },
        { kind: 'p', text: 'People often trust hospitals more than clinics, but that trust has a cost: more time, more waiting, and often higher expenses.' },
        { kind: 'points', items: [
          { title: 'More convenience, higher cost', text: 'Private hospitals offer faster service and a smoother experience, but at a price that can be difficult to afford.' },
          { title: 'Lower cost, more waiting', text: 'Public hospitals make care more accessible, but patients often trade the money saved for longer waits and more steps.' },
        ] },
        { kind: 'figure', image: img('figma/clinic-problem.jpg', 1536 / 1024, 'A triangle of cheap, fast and worth: public hospitals sit at cheap, private hospitals at worth, health centres at fast, and KindMore Clinic in the middle.', 'Where care sits for a patient: cheap, fast or worth it. KindMore aims at the middle.', 1536), size: 'small' },
        { kind: 'p', text: copy['C02.clinic.we.2'] },
      ],
    },
    {
      id: 'solution', label: 'Solution', heading: 'Design the backstage first',
      blocks: [
        { kind: 'p', text: copy['C02.clinic.we.3'] },
        { kind: 'figure', image: img('kindmore-blueprint.png', 1600 / 361, 'Service blueprint of a clinic visit in swim lanes, from scanning a QR code to leaving with medicine, with staff actions and systems below the line of visibility.', 'The service blueprint: what the patient does above the line of visibility, what staff and systems do behind it.', 1600) },
        { kind: 'points', items: [
          { title: 'Arrive: make every visit effortless', text: 'Faster registration, shorter queues, and less work for staff.' },
          { title: 'Care: keep doctors focused on patients', text: 'A streamlined workspace and AI support reduce documentation work.' },
          { title: 'Connect: care beyond the clinic', text: 'LINE keeps patients connected through appointments, medication guidance, and follow-ups.' },
        ] },
      ],
    },
    {
      id: 'flow', label: 'Flow', heading: 'Where the time went, and what we changed',
      blocks: [
        { kind: 'points', items: [
          { title: 'Shorten registration and prescreen', text: copy['C02.clinic.we.4'] },
          { title: 'Designed around the doctor', text: 'The AI doesn’t just transcribe conversations; it turns them into structured clinical notes in the format doctors actually use. The doctor’s screen stays focused, showing only what they need and supporting the way they actually work.' },
        ] },
        { kind: 'pair', images: [
          pic('figma', 'clinic-flow-1', 1920 / 1070, 'A journey map of the nurse’s work in a visit, stage by stage: setup, scanning the ID card, assisting the patient, vital signs, calling the patient in, the video call, printing documents.', 'The nurse’s journey through one visit, from setup to printing the papers.'),
          pic('figma', 'clinic-dispensing', 1920 / 1034, 'The dispensing dialog: the medicines of one visit, each checked against its shelf code, and the medical certificate ready to print. Dummy data.', 'Dispensing: each medicine is checked against its shelf code. Dummy data.'),
        ] },
        { kind: 'figure', size: 'small', image: img('kindmore-exam-note.jpg', 2000 / 1524, 'The exam room screen of the clinic system, in Thai: vital signs, the clinical note with an ICD-10 diagnosis, and an AI summary panel. Dummy patient data.', 'The exam room screen: vital signs and the clinical note, with the AI summary beside them. Dummy patient data.', 2000) },
        { kind: 'points', items: [
          { title: 'Hierarchy follows frequency', text: 'The front desk puts first what staff do most: manage today’s queue, dispense medication, and collect payment. Anything outside their role is removed, keeping the screen focused and fast.' },
          { title: 'Safety under speed', text: 'Medication shelves are coded to match the system, helping staff find the right medicine faster and reducing dispensing errors.' },
          { title: 'More connection with LINE', text: 'Care doesn’t end after the visit. LINE helps patients book appointments, see their health information, and stay connected with the clinic through follow-ups and updates.' },
        ] },
        { kind: 'figure', image: { ...img('kindmore-line-flow.png', 2000 / 691, 'Flow diagram of the clinic’s LINE account: welcome, ID, OTP, booking, reminders and history screens joined by decision points and error paths.', 'The LINE flow, from the first welcome to booking, reminders and history, with every error path drawn.', 2000), ground: 'light' } },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'The consultation was never the problem',
      blocks: [
        { kind: 'p', text: 'Everything around it was. The challenge wasn’t to make doctors faster. It was to remove the friction around them.' },
        { kind: 'p', text: copy['C02.clinic.we.5'] },
        { kind: 'stations', items: [
          { title: 'Registration', text: 'An ID card reader and two paths, Thai and international.' },
          { title: 'Wait for the doctor', text: 'One queue of the day’s patients, which the front desk works from.' },
          { title: 'Consultation', text: 'The AI writes the note; the doctor stays with the patient.' },
          { title: 'Payment and pharmacy', text: 'Coded shelves, and a payment step kept simple.' },
        ] },
        { kind: 'p', text: 'The result is a visit where every step moves forward: patients feel less waiting, not less care, and the doctor’s time goes to the patient.' },
        { kind: 'figure', image: illus('figures', 'exam-room-photo', 4 / 3, copy['C02.illus.clinic-from-zero.exam-room.alt'], copy['C02.illus.clinic-from-zero.exam-room.caption'], 'exam-room photo'), size: 'small' },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Service bottlenecks aren’t always digital', text: 'Space, staffing, and case routing can shape the experience as much as the product itself.' },
          { title: 'Think in systems', text: 'Design for real behaviour, not assumptions. The service has to adapt to the patients who actually walk through the door.' },
          { title: 'Fast can still feel human', text: 'The best efficiency happens backstage, so patients feel less waiting, not less care.' },
        ] },
      ],
    },
  ],
}
