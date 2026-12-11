// Body of the case study "studio-44". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Written by uwd; uid wires it into the page. A fact is used only if it is Settled in design/board.md.
import { copy } from '../copy'
import type { CaseBody } from '../site'
import { still } from '../vibe'

export const studio44: CaseBody = {
  slug: 'studio-44',
  scope: 'The four-step flow, the review screen, the rules for what the AI may change, and the Thai interface.',
  role: copy['C02.role.studio-44'],
  part: copy['C02.part.studio-44'],
  workedWith: ['AI agents (Atelier)'],
  skills: ['AI product UX', 'Human-in-the-loop', 'Claude Code'],
  what: 'Studio 44 is a personal desktop app for a creator who cuts short vertical clips by hand. The AI makes a first draft of the cut, and the creator checks it.',
  resultLong: 'A working prototype in which a clip goes through four steps, from raw file to a finished video, and every cut the AI made can be seen, explained and overruled.',
  sections: [
    {
      id: 'problem', label: 'Problem', heading: 'Most of the editing time goes on three things',
      blocks: [
        { kind: 'p', text: 'Each clip took one to two hours of hand editing. Most of it went on choosing which points to keep, watching the raw footage, and cutting the shots. The aim for the app was a clip in about twenty minutes, spent checking the AI’s draft. That is a target I have not measured.' },
      ],
    },
    {
      id: 'built', label: 'What was built', heading: 'An editing room for one',
      blocks: [
        { kind: 'figure', image: { src: '', ratio: 1440 / 900, slot: 'recording', alt: 'Recording of Studio 44: a clip the AI has drafted, the review of kept and dropped sentences, one suggested cut accepted, then the render.', caption: 'A clip, from raw file to rendered video. Mock data; no real person appears.' } },
        { kind: 'p', text: 'The app is a desktop tool that sits next to the editing app the creator already uses. Each clip runs through four steps: upload, the AI’s draft, review sentence by sentence, render.' },
        { kind: 'pair', images: [still('studio-44', 1), still('studio-44', 4)] },
        { kind: 'p', text: 'I built it as an experiment in working with an AI partner on a tool for one person: a real need, a single user and no one to hand it off to.' },
      ],
    },
    {
      id: 'agents-did', label: 'What the agents did', heading: 'What the agents did',
      blocks: [
        { kind: 'points', items: [
          { title: 'Planned the cases', text: 'Upload, the AI’s wait, review, subtitles, sound effects, a timeline, render and a saved style, each with its states.' },
          { title: 'Built every screen', text: 'In Thai, on mock data, in a dark editing-room look I picked.' },
          { title: 'Wrote the Thai copy', text: 'Labels, errors and empty states.' },
          { title: 'Built the one real part', text: 'For footage with nobody talking, the app reads files on the Mac, asks Claude to choose the ranges from small frame strips, and renders a real video file.' },
          { title: 'Tested like a user', text: 'Invented users walked the app and reported where they got stuck.' },
        ] },
      ],
    },
    {
      id: 'by-hand', label: 'What I did by hand', heading: 'What I did by hand',
      blocks: [
        { kind: 'points', items: [
          { title: 'Cut the product into four steps', text: 'I settled the order: upload, draft, review, render, with nothing the creator must find outside them.' },
          { title: 'Set the rules for the AI', text: 'It never changes the saved style on its own, never renders unless asked, and each of its edits is marked and can be undone in one move.' },
          { title: 'Chose the review by sentence', text: 'Not by shot. The transcript leads, and the timeline sits below.' },
          { title: 'Decided what stays out', text: 'No upload, no posting, no billing, no phone.' },
          { title: 'Read the test findings', text: 'I decided which findings of the invented users became fixes.' },
        ] },
      ],
    },
    {
      id: 'review', label: 'The review', heading: 'Every cut shows why',
      blocks: [
        { kind: 'p', text: 'In step three each sentence is marked kept or dropped, with the AI’s reason. The sentences it is unsure of come first. One action overrules a choice, and the draft’s length changes against the target at once.' },
        { kind: 'pair', images: [still('studio-44', 2, { slot: 'review screen' }), still('studio-44', 3)] },
      ],
    },
    {
      id: 'limits', label: 'Limits', heading: 'Where it goes wrong',
      blocks: [
        { kind: 'points', items: [
          { title: 'Most of it is a prototype', text: 'Apart from the footage cut, uploads and AI results are mock data. It shows the flow, not a working editor.' },
          { title: 'Small things slipped through', text: 'A test found menus that never closed, a missing undo and a trim that stuck. The agents had built and checked them, and I fixed them in a batch.' },
          { title: 'The AI’s choices can be wrong', text: 'It picks ranges from still frames, so it can keep a dull moment. That is why a person reviews every range.' },
        ] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Decide what the human owns first', text: 'Once the creator’s job was clear, the AI’s job followed.' },
          { title: 'Show the reason with the choice', text: 'A kept or dropped mark with a reason is quicker to trust and to overrule.' },
          { title: 'One user is enough to start', text: 'A tool for one person is small enough to finish and to question.' },
        ] },
      ],
    },
  ],
}
