// Body of the case study "atelier". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import type { CaseBody } from '../site'
import { atelierStill, copyC03 } from '../vibe'

export const atelier: CaseBody = {
  slug: 'atelier',
  scope: 'The roles, rules and checks of an AI design team, and the run that takes a brief to a clickable prototype.',
  role: copy['C02.role.atelier'],
  part: copy['C02.part.atelier'],
  workedWith: ['A team of AI agents'],
  skills: ['Design Operations', 'Human-in-the-loop', 'Claude Code'],
  what: 'Atelier is a small team of AI agents I set up to take a brief to a designed, clickable prototype quickly. I write its roles, its rules and its checks, and I decide at every stop.',
  resultLong: copy['C02.atelier.result.long'],
  sections: [
    {
      id: 'built', label: 'What was built', heading: 'A design team that runs on files and checks',
      blocks: [
        // f-10: the recording follows the first paragraph, so the page opens on words, then the run.
        { kind: 'p', text: 'Atelier is a way of working, not an app. Each agent is an AI assistant with one job, set down in a short file: what it reads, what it writes and what it must not touch. Together they take a brief to a prototype you can click.' },
        { kind: 'figure', image: { src: '', ratio: 1440 / 900, slot: 'recording', alt: copyC03['C03.rec.atelier.alt'], caption: copyC03['C03.rec.atelier.caption'] } },
        { kind: 'points', items: [
          { title: 'Lead designer', text: 'Turns the brief into cases, flows, states and a sized board.' },
          { title: 'Synthetic users', text: 'Walk the cases as invented personas to find steps that are missing.' },
          { title: 'Researcher', text: 'Reads real transcripts, and runs only when real ones exist.' },
          { title: 'Writer', text: 'Writes the words of each case.' },
          { title: 'UI designer and builder', text: 'Sets the look and builds the screens.' },
          { title: 'Flow checker and UI critic', text: 'One checks the cases before anything is built; the other looks at screenshots of what was.' },
        ] },
      ],
    },
    {
      id: 'agents-did', label: 'What the agents did', heading: 'What the agents did',
      blocks: [
        { kind: 'points', items: [
          { title: 'Planned', text: 'Wrote the cases, flows and states from my brief, and sized the board.' },
          { title: 'Built', text: 'Made the screens as a working prototype, one case at a time, several in parallel.' },
          { title: 'Wrote the words', text: 'Labels, errors and empty states, in the product’s language.' },
          { title: 'Checked their own work', text: 'Dead ends and missing states before the build; every case run to its last step after it; screenshots reviewed; parts drawn by hand where the design system has a component, listed.' },
          { title: 'Found gaps', text: 'Invented users walked the plan and reported where a real person might get stuck.' },
        ] },
      ],
    },
    {
      id: 'by-hand', label: 'What I did by hand', heading: 'What I did by hand',
      blocks: [
        { kind: 'points', items: [
          { title: 'Decided what to build', text: 'Every scope cut is mine. The agents write their assumptions down, and I read them at the next stop.' },
          { title: 'Chose the look', text: 'The builder shows three key screens in two directions. I pick one, and every later screen is judged against it.' },
          { title: 'Wrote the rules', text: 'The agent files and the checks: what each agent may touch, when it must stop, what counts as done.' },
          { title: 'Judged the result', text: 'I open the merged prototype and send my comments back as fixes.' },
          { title: 'Settled the facts', text: 'A number or claim I had not settled stayed out of the cases until I had.' },
        ] },
      ],
    },
    {
      id: 'run', label: 'The run', heading: 'One run, four stops',
      blocks: [
        { kind: 'p', text: 'One file holds one case: its flow, screens, states, copy, test steps and review notes. Nobody works from a hand-off document; everyone reads and writes the case.' },
        // f-14 (A-1): one render at a time at the full nine, so its text reads at the page size.
        { kind: 'figure', image: atelierStill('board', 3200 / 2332) },
        { kind: 'figure', image: atelierStill('case', 3200 / 2474) },
        { kind: 'stations', items: [
          { title: 'Plan', text: 'The lead writes the brief, cases and board. Synthetic users and the flow checker review it. I stop and decide the scope.' },
          { title: 'Direction', text: 'The builder shows the key screens in two looks. I choose.' },
          { title: 'Build', text: 'Each case gets its own branch: words, screens, tests, screenshots, critic. At most two fix rounds, then it merges.' },
          { title: 'Fix', text: 'My comments become a batch of fixes, with the same checks.' },
        ] },
        { kind: 'figure', image: atelierStill('directions', 3200 / 1800) },
        { kind: 'figure', image: atelierStill('review', 3200 / 2118) },
        { kind: 'p', text: 'It grew out of idea-to-release, an open-source Claude Code plugin I published earlier. When I rebuilt it as Atelier I cut its checkpoints, gate reviews and hand-off files on purpose, keeping only what I could verify.' },
      ],
    },
    {
      id: 'limits', label: 'Limits', heading: 'Where it goes wrong',
      blocks: [
        { kind: 'points', items: [
          { title: 'Agents state things they have not settled', text: 'A plan once quoted the size of the team as fact. The flow checker caught it, and I left the number out.' },
          { title: 'The builder redraws what exists', text: 'It draws by hand parts the design system already has. A separate audit lists them, and each is replaced or justified.' },
          { title: 'Invented users are guesses', text: 'They find missing cases, not proof of how people behave. Their notes are marked as hypotheses.' },
          { title: 'A critic sees only a picture', text: 'It can miss how something behaves, which is why every case also runs its steps to the end.' },
        ] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Don’t trust. Verify.', text: '“Looks right” is not a bar. Each rule is written so a check can fail it.' },
          { title: 'Small roles are easier to check', text: 'A one-job agent has an output I can inspect. A single large one hides its mistakes.' },
          { title: 'The human stays in the loop on purpose', text: 'The stops are where my judgment goes. The agents make them cheap to reach.' },
        ] },
      ],
    },
  ],
}
