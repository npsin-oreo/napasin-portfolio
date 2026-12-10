// Body of the case study "va-prototype". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import type { CaseBody } from '../site'

export const vaPrototype: CaseBody = {
  slug: 'va-prototype',
  scope: 'A clickable prototype of an enterprise voice-agent platform, in place of static screens, handed to the developers as the spec.',
  role: 'Product and brand designer',
  workedWith: ['Product', 'ML', 'Engineering', 'AI agents (Atelier)'],
  skills: ['Product design', 'Design systems', 'Claude Code'],
  what: 'Virtual Agent is a platform where call-centre teams build, test, run and tune a Thai voice bot without a developer. I built its prototype with Atelier and gave it to the developers to run, instead of pictures.',
  resultLong: 'The developers received a prototype they could open and click through, with its states, roles and errors in place, in versions they could name when they sent comments back.',
  sections: [
    {
      id: 'built', label: 'What was built', heading: 'A prototype that stands in for the spec',
      blocks: [
        { kind: 'figure', image: { src: '', ratio: 16 / 9, slot: 'recording', alt: 'Recording of the Virtual Agent prototype: a flow drawn on the canvas, a browser test call, and the campaign sent for approval.', caption: 'The prototype at work: build a flow, test it, send a campaign for approval. Dummy data.' } },
        { kind: 'p', text: 'The prototype is a working web app on dummy data. A reader can sign in as each of five roles, build a call flow on a canvas, test it in the browser, send a campaign for approval and read the results.' },
        { kind: 'p', text: 'It is shown as a recording only. The platform is an employer’s product, so there is no live link.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'Pictures leave the hard parts out',
      blocks: [
        { kind: 'p', text: 'This product is mostly states and permissions: who may approve, what each role sees, what happens when a call drops. A picture of each screen shows none of that, and the developers have to guess it.' },
        { kind: 'p', text: 'So I made the prototype carry the answer. If a rule can be clicked, it can be argued with and fixed before it is built.' },
      ],
    },
    {
      id: 'agents-did', label: 'What the agents did', heading: 'What the agents did',
      blocks: [
        { kind: 'points', items: [
          { title: 'Turned the requirements into cases', text: 'Each case has its flow, states and errors, from first sign-in to the screens that manage companies and usage.' },
          { title: 'Built the screens', text: 'The full set, on the design system, with a role-aware menu and a status shown the same way everywhere.' },
          { title: 'Built the flow canvas', text: 'Four node types, a live validator, saved versions, and an AI chat that proposes changes to a flow.' },
          { title: 'Checked every build', text: 'Each case ran its steps to the end before it merged, and a critic reviewed screenshots.' },
          { title: 'Applied the feedback', text: 'Comments from the business team became numbered fix rounds.' },
        ] },
      ],
    },
    {
      id: 'by-hand', label: 'What I did by hand', heading: 'What I did by hand',
      blocks: [
        { kind: 'points', items: [
          { title: 'Set the product’s hard rules', text: 'No voice cloning, no pricing page, and nothing on the roadmap drawn as if it works.' },
          { title: 'Cut the canvas down', text: 'I removed features from the first spec, such as a fallback exit and a typed test, until a flow was readable at a glance.' },
          { title: 'Drew the line for the AI', text: 'In the flow chat the AI proposes and the person presses use or don’t use. It never saves, tests or sends.' },
          { title: 'Gave the interface its voice', text: 'How it speaks to the people who use it, on every screen.' },
          { title: 'Chose what to deliver and when', text: 'Five deliveries went out, each tagged so feedback could name a version.' },
        ] },
      ],
    },
    {
      id: 'canvas', label: 'The canvas', heading: 'The AI talks, the system decides',
      blocks: [
        { kind: 'p', text: 'The part I spent most care on is the flow editor. The AI speaks only inside a Say node. Anything that decides which way the call goes is judged by the system, so a flow can be read and tested as a diagram.' },
        { kind: 'figure', image: { src: '', ratio: 16 / 9, slot: 'flow canvas', alt: 'The flow canvas: Say, Action, Logic Split and End nodes joined by exits, with a node settings panel open.', caption: 'The flow canvas, with a node’s settings open. Dummy data.' }, size: 'small' },
      ],
    },
    {
      id: 'limits', label: 'Limits', heading: 'Where it goes wrong',
      blocks: [
        { kind: 'points', items: [
          { title: 'It cannot prove the voice', text: 'Speech quality and response time belong to the ML team. The prototype shows the controls, not how good the bot sounds.' },
          { title: 'Checks were not all run every time', text: 'Some deliveries went out without the full design-system gate or the spacing scans. The delivery notes say so.' },
          { title: 'Mistakes in the data', text: 'Twice a node showed a raw copy key instead of its name. The checks caught it later, not first.' },
        ] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'A prototype settles arguments', text: 'A rule you can click is harder to misread than a rule in a document.' },
          { title: 'Version it like software', text: 'A named version turns “the screen from last week” into a fix someone can find.' },
          { title: 'Say what was not checked', text: 'The developers trust the checks more when they can see which ones were skipped.' },
        ] },
      ],
    },
  ],
}
