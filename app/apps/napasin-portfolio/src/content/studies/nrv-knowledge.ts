// Body of the case study "nrv-knowledge". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import type { CaseBody } from '../site'
import { still } from '../vibe'

export const nrvKnowledge: CaseBody = {
  slug: 'nrv-knowledge',
  scope: 'A chat assistant, a phone view and a web dashboard that keep what branches learn, and the rules for what the AI may do.',
  role: 'Designer',
  part: copy['C02.part.nrv-knowledge'],
  workedWith: ['AI agents (Atelier)'],
  skills: ['AI product UX', 'Human-in-the-loop', 'Service design'],
  what: 'A knowledge tool for a restaurant chain. Branch staff ask an assistant in the chat they already use, a problem solved in one branch is kept as a case, and executives see which problems repeat.',
  resultLong: 'A working prototype in which a problem posted in a branch chat becomes a case, the assistant answers from approved documents and closed cases, and an executive sees repeats across branches.',
  sections: [
    {
      id: 'built', label: 'What was built', heading: 'What one branch learns reaches the rest',
      blocks: [
        { kind: 'figure', image: { src: '', ratio: 1440 / 900, slot: 'recording', alt: 'Recording of the prototype: a question to the assistant in the chat, its answer with sources, the executive dashboard, and the case a fix came from. The client’s brand is removed.', caption: 'A question in the chat, an answer with its sources, the dashboard and a case. Dummy data; the client’s brand removed.' } },
        { kind: 'p', text: 'The prototype has three parts. In the chat app, staff ask questions and managers see open cases. On the web, executives read a dashboard and admins manage documents and people. Behind them, an AI turns a problem posted in a branch group into a case.' },
        { kind: 'p', text: 'It is shown as a recording, because the work was made for a client.' },
      ],
    },
    {
      id: 'problem', label: 'Problem', heading: 'The answer lived in someone’s head',
      blocks: [
        { kind: 'p', text: 'Staff in a restaurant chain phoned a manager to get an answer. What a branch worked out stayed in its own group chat, and left when people moved on. Executives saw a problem that kept coming back only after it had come back many times.' },
        { kind: 'p', text: 'The brief was to make the fix stay, and to make repeats visible early.' },
        { kind: 'pair', images: [still('nrv-knowledge', 3), still('nrv-knowledge', 4)] },
      ],
    },
    {
      id: 'agents-did', label: 'What the agents did', heading: 'What the agents did',
      blocks: [
        { kind: 'points', items: [
          { title: 'Planned the cases', text: 'Eighteen cases covering registering in the chat, asking, reading open cases, the dashboard, documents, accounts and an audit log.' },
          { title: 'Built the screens', text: 'A phone frame for the chat and a web app for the rest, with the menu changing by role.' },
          { title: 'Wrote the copy in Thai', text: 'Including the answers the assistant gives and the cards it sends.' },
          { title: 'Made the demo data', text: 'Invented branches and invented people only.' },
          { title: 'Checked every build', text: 'Each case ran its steps to the end before it merged.' },
        ] },
      ],
    },
    {
      id: 'by-hand', label: 'What I did by hand', heading: 'What I did by hand',
      blocks: [
        { kind: 'points', items: [
          { title: 'Set what the AI may never do', text: 'It never posts in a branch group, never overwrites what a person edited, and never reopens a closed case.' },
          { title: 'Chose “I don’t know” over a guess', text: 'The assistant answers only from documents in effect today, and says so when it has no source.' },
          { title: 'Drew the access rules', text: 'Who sees which branch, who may reveal masked text, and which actions are logged.' },
          { title: 'Split the must from the should', text: 'I decided which behaviours the first version needs and which can wait.' },
          { title: 'Removed the client’s brand', text: 'Every screen in the recording was reshot without it.' },
        ] },
      ],
    },
    {
      id: 'trust', label: 'Trust', heading: 'The assistant shows where an answer came from',
      blocks: [
        { kind: 'p', text: 'Under each answer sits a card listing its sources. A document opens at the cited page with the used lines highlighted. A case opens only for people allowed to see that branch. A person who can see only their own branch never sees another’s cases.' },
        { kind: 'pair', size: 'small', images: [still('nrv-knowledge', 1, { phone: true, slot: 'answer and its source' }), still('nrv-knowledge', 2, { phone: true })] },
      ],
    },
    {
      id: 'limits', label: 'Limits', heading: 'Where it goes wrong',
      blocks: [
        { kind: 'points', items: [
          { title: 'The AI is simulated', text: 'The prototype shows what the assistant and the case maker do. It does not run a real model on real chats, so I cannot say how often it would open the wrong case.' },
          { title: 'Agents miss the unspoken', text: 'Rules about who may see what had to be written out by me. The agents applied them well once stated, and never asked.' },
          { title: 'Nothing here is measured', text: 'There is no baseline for how many phone calls it would save.' },
        ] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Knowledge needs an owner', text: 'A case the AI opens still needs a person who can correct it.' },
          { title: 'Permissions are design', text: 'The access rules shaped every screen, so I drew them before the screens.' },
          { title: 'Not knowing is a feature', text: 'An assistant that admits a gap is easier to rely on than one that always answers.' },
        ] },
      ],
    },
  ],
}
