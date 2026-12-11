// Draft by the writer, not yet read by the owner.
// Body of the case study "voice-ai-call-centers". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Not registered anywhere: the builder wires it and keeps it unpublished. A fact is used only if it is Settled in design/board.md.
// F-03 (operators), F-04 (dates) and F-11 (pilot clients) are not settled and are left out. The platform is an employer's product: no live link, no real data.
import { illus, type CaseBody } from '../site'

// f-14: the figures still owed are illustrations (app/figures/figures.md) until real screens exist.

export const voiceAiCallCenters: CaseBody = {
  slug: 'voice-ai-call-centers',
  scope: 'Product design of an enterprise voice-agent platform.',
  role: 'Product and Brand Designer',
  part: 'Lead designer. I was the only designer on Virtual Agent. I designed the platform that call-centre teams use to build, test, run and tune the voice bot.',
  workedWith: ['Product', 'Business Development', 'ML', 'Engineering'],
  skills: ['Product Design', 'Information Architecture', 'Interaction Design', 'Design Systems'],
  what: 'Virtual Agent is a platform where call-centre teams build, test, run and tune a Thai voice bot without a developer. I designed the product the team uses.',
  resultLong: 'The platform reached proof-of-concept stage and was piloted with enterprise trial clients; an MVP redesign is in development.',
  sections: [
    {
      id: 'overview', label: 'Overview', heading: 'A Thai voice bot a call-centre team can run themselves',
      blocks: [
        { kind: 'p', text: 'Virtual Agent is a platform where call-centre teams build, test, run and tune a Thai voice bot without a developer. It is an employer’s product, so this study shows no live link and no real data.' },
        { kind: 'p', text: 'I was its product and brand designer, working alone. The PM scoped the features, a business lead made the business case, and the ML team owned the agent itself: its voice, its intents and its response time. My part was the product the team uses to run that agent.' },
        { kind: 'p', text: 'The product is at proof-of-concept stage. It has been piloted with enterprise trial clients, and an MVP redesign is in development.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'Most of this product is states and permissions',
      blocks: [
        { kind: 'p', text: 'A voice bot is not one screen. It is a set of jobs that belong to different people: who may approve a change, what each role is allowed to see, and what happens when a call drops. A picture of one screen shows none of it.' },
        { kind: 'p', text: 'The people using it are call-centre staff, not engineers. So every rule had to show in the interface, in words and states they could read without asking anyone.' },
        { kind: 'p', text: 'How might a team with no developer build a voice bot, trust it, and know when it needs tuning?' },
      ],
    },
    {
      id: 'approach', label: 'Design approach', heading: 'Four jobs, in the order a team does them',
      blocks: [
        { kind: 'stations', items: [
          { title: 'Build', text: 'The team draws a call as a flow of steps on a canvas, in a builder called the playbook.' },
          { title: 'Test', text: 'The flow is tried in the browser before it reaches a customer, with each decision listed beside the step that made it.' },
          { title: 'Run', text: 'A campaign is sent for approval to the person who may approve it, then it runs.' },
          { title: 'Tune', text: 'Results come back to the team, so they can change the flow and run it again.' },
        ] },
        { kind: 'p', text: 'I gave each job its own place in the platform, and a role sees only the places that are its own.' },
        { kind: 'figure', image: illus('drafts', 'platform-structure', 16 / 9, 'Illustration of a wide window with three regions. Calls holds a tile with a waveform and the count 128 above a list of rows. Playbooks holds three cards with a flow icon, the first in lime. Numbers holds two cards reading 555 0142 and 555 0187.', 'Illustration: the platform’s three places in one window: calls, playbooks and numbers.', 'platform structure'), size: 'small' },
      ],
    },
    {
      id: 'design', label: 'Final design', heading: 'The AI talks, the system decides',
      blocks: [
        { kind: 'p', text: 'The rule I held the playbook to is that the AI speaks only inside a Say step. Anything that decides which way the call goes is judged by the system, so a flow can be read and tested as a diagram.' },
        { kind: 'figure', image: illus('drafts', 'playbook-builder', 16 / 9, 'Illustration of a window with four step cards in a column, Greet, Ask, Book and End; Book is lime. To the right a blue panel headed Book holds four rows with switches, above a grey button and a lime button that reads Save.', 'Illustration: a playbook as a column of steps, with the settings of the chosen step open at the side.', 'playbook builder'), size: 'small' },
        { kind: 'points', items: [
          { title: 'A menu that follows the role', text: 'Each role sees its own parts of the platform, and a status looks the same wherever it appears.' },
          { title: 'A canvas that reads as a diagram', text: 'Four kinds of step, a live check that the flow is valid, and saved versions to go back to.' },
          { title: 'A chat that proposes, never decides', text: 'An AI chat can suggest a change to a flow. The person presses use or don’t use. It never saves, tests or sends.' },
        ] },
      ],
    },
    {
      id: 'result', label: 'Result', heading: 'A stage, not a number',
      blocks: [
        { kind: 'p', text: 'The platform is not finished, so its result is a stage and not a figure: a proof of concept piloted with enterprise trial clients, and an MVP redesign in development.' },
        { kind: 'p', text: 'The platform’s prototype, which I built with Atelier and handed to the developers, is its own study: “A Prototype the Developers Can Run”.' },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Start from what the human should own', text: 'The AI answers the routine call. The person takes the one that matters, and the product has to make that hand-over clear.' },
          { title: 'A product of states needs its states drawn', text: 'Who may approve, what each role sees and what happens when something fails are design work, not details to leave for later.' },
          { title: 'Keep the AI in one place', text: 'When the AI speaks in one kind of step only, a flow stays something a team can read, test and trust.' },
        ] },
      ],
    },
  ],
}
