// Body of the case study "symptom-checker". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import type { CaseBody } from '../site'

// No project is named (F-34) and no KindMore role, team or fact is used. Figures are Figma frames still to export (image slots until then).
/** A Figma export (f-10): a 1920-wide JPEG for the page, the original beside it (`-full`) for the viewer. */
const fig = (name: string, ratio: number, alt: string, caption: string) => ({ src: `${import.meta.env.BASE_URL}images/figma/${name}.jpg`, full: `${import.meta.env.BASE_URL}images/figma/${name}-full.jpg`, ratio, alt, caption })

export const symptomChecker: CaseBody = {
  slug: 'symptom-checker',
  scope: 'Product discovery / Research / Flow design / Prototype testing.',
  role: 'Product Designer',
  part: copy['C02.part.symptom-checker'],
  workedWith: ['Patients', 'Product', 'Clinical Team', 'Engineering'],
  skills: ['UX Research', 'Product Discovery', 'Conversation Design', 'Interaction Design', 'Prototyping', 'Usability Testing'],
  what: 'A prescreen tool for patients that research turned into help with one question: should I see a doctor?',
  resultLong: 'Prototype testing and interviews changed the product from a clinic intake tool into a decision-support tool for the patient.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'Helping people decide when to seek care',
      blocks: [
        { kind: 'p', text: 'The Symptom Checker started as a self-prescreening tool for patients before they enter the clinic. The idea was simple: collect symptoms early, structure the information, and reduce repetitive questions at the front desk.' },
        { kind: 'p', text: 'But research changed the direction. Testing and interviews showed that people were not mainly looking for a faster check-in. They wanted help with a more personal question: “Is this something I should see a doctor about?”' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'Patients don’t think in medical fields. They think in symptoms',
      blocks: [
        { kind: 'p', text: 'People often know what they feel, but not how to describe it in clinically useful language. A headache might come with dizziness, nausea, pain in one area, or symptoms that only appear under certain conditions. Turning that into useful information usually takes a clinician asking a series of follow-up questions.' },
        { kind: 'p', text: 'A long medical form pushes that work onto the patient. The challenge was to collect enough information to be useful without making people feel they were filling out a medical record.' },
        { kind: 'points', items: [
          { title: 'The first assumption', text: 'Self-prescreen before the clinic: describe symptoms, complete the prescreen, arrive at the clinic, and staff receive structured information.' },
          { title: 'What research showed', text: 'The question people asked was not “What should the clinic know before I arrive?” but “Should I go and see a doctor?”' },
        ] },
        { kind: 'p', text: 'How might we help people verify what they are feeling and make a more confident decision about seeking care?' },
      ],
    },
    {
      id: 'approach', label: 'Design approach', heading: 'Guide the conversation without trying to diagnose',
      blocks: [
        { kind: 'p', text: 'We designed the experience around structured questioning, not an open AI conversation. It starts with what the patient already knows, their symptoms, and gradually asks for the context needed to understand them better.' },
        { kind: 'points', items: [
          { title: 'Start with familiar language', text: 'Patients choose symptoms in words they already understand, not medical terms.' },
          { title: 'Ask only what becomes relevant', text: 'Follow-up questions adapt to earlier answers, so there are fewer unnecessary questions.' },
          { title: 'Make difficult information easier to express', text: 'Body-area selection, pain scales, yes/no questions, and multiple-choice answers help patients describe what they feel.' },
        ] },
      ],
    },
    {
      id: 'reframe', label: 'Product reframe', heading: 'From clinic efficiency to patient confidence',
      blocks: [
        { kind: 'p', text: 'The first concept collected prescreen information to reduce staff workload. After research, the flow became: understand symptoms, verify the concern, decide whether to seek care. Research had changed the product from a clinic intake tool into a patient decision-support tool.' },
        { kind: 'figure', image: { ...fig('symptom-reframe', 2730 / 750, copy['C02.figure.symptom-checker.1.alt'], copy['C02.figure.symptom-checker.1.caption']), slot: 'reframe diagram' }, size: 'small' },
      ],
    },
    {
      id: 'flow', label: 'Flow', heading: 'From “I don’t feel well” to a clearer picture',
      blocks: [
        { kind: 'stations', items: [
          { title: 'Start simple', text: 'Begin with what the patient already knows. Common symptoms come first, not clinical categories, which lowers the barrier to starting.' },
          { title: 'Reveal complexity gradually', text: 'Ask the next useful question, not every possible question. More questions appear only when earlier answers make them relevant.' },
          { title: 'Make symptoms easier to describe', text: 'Use interaction instead of medical vocabulary: body-area selection, pain scales, and simple answer formats.' },
          { title: 'Review before moving forward', text: 'A summary lets patients check what the system understood and correct anything that feels wrong.' },
          { title: 'Support the decision', text: 'The result gives a clearer picture of the symptoms without presenting itself as a replacement for a clinician.' },
        ] },
        { kind: 'figure', image: { ...fig('symptom-flow', 2880 / 790, copy['C02.figure.symptom-checker.2.alt'], copy['C02.figure.symptom-checker.2.caption']), slot: 'flow screens' } },
        { kind: 'p', text: 'The hardest trade-off was between more questions and more drop-off. More context improves the quality of the assessment, but long flows tire people and they leave. Fewer questions feel faster, but may not collect enough to be useful. Our rule: ask only when the answer can meaningfully change the next step.' },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'The prototype changed what we believed the product should be',
      blocks: [
        { kind: 'p', text: 'Prototype testing and interviews showed that the strongest value was not faster clinic prescreening. Users responded more strongly to using the experience to verify their symptoms and decide whether seeking care made sense.' },
        { kind: 'p', text: 'The project ended with a validated shift in product direction: from operational intake for the clinic to decision support for the patient.' },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Research should be allowed to change the product', text: 'Validation is not about proving the first idea right. The most useful outcome was finding that the original framing of the problem was wrong.' },
          { title: 'Patients need guidance, not medical forms', text: 'Good symptom collection starts from the way people describe how they feel, then adds structure gradually.' },
          { title: 'In healthcare, clarity is worth more than certainty', text: 'The product became more useful when it stopped acting like a diagnosis tool and helped people make a better-informed next decision.' },
        ] },
      ],
    },
  ],
}
