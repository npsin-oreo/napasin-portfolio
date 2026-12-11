// Draft by the writer, not yet read by the owner.
// Body of the case study "this-portfolio". Same shape as `clinic` in ../site.ts (first-screen lines, then sections of blocks).
// Not registered anywhere: the builder wires it and keeps it unpublished. Written from this product's own repo (brief, decisions, board, the two audits).
// No money figures, no logo, no internal role names, no workspace name.
import { illus, type CaseBody } from '../site'

// f-14: the figures still owed are illustrations (app/figures/figures.md); the recording's is its poster until the recording exists.

export const thisPortfolio: CaseBody = {
  slug: 'this-portfolio',
  scope: 'The redesign of this portfolio, from brief to a live site, run with a team of AI agents.',
  role: 'Designer and Team Lead',
  part: 'Lead designer and team lead. I wrote the brief, chose the look and judged every result; the agents planned, built, wrote and checked.',
  workedWith: ['A team of AI agents'],
  skills: ['Design Operations', 'Human-in-the-loop', 'Claude Code', 'Visual Direction'],
  what: 'This site was built with Atelier, my team of AI agents. I wrote the brief, chose the look and judged every result; the agents planned, built, wrote and checked.',
  resultLong: 'A portfolio redone from zero, from the first decision on 9 December to going live on 11 December, with every correction of mine written down and every check still readable.',
  sections: [
    {
      id: 'problem', label: 'Problem', heading: 'A portfolio nobody could read in one sitting',
      blocks: [
        { kind: 'p', text: 'My old portfolio split each story across spine pages and sub-pages and repeated it. Most of its image slots were empty, its home page showed no work, and the work I had built with AI agents could not be found or opened.' },
        { kind: 'p', text: 'I decided to redo it from zero, as many short case studies, and to build it the way I now build everything: with Atelier, the team of agents I describe in “Designing How Design Works”.' },
        { kind: 'figure', image: illus('drafts', 'board', 16 / 9, 'Illustration of a table with the columns Case, Size and Status and five rows, C-01 to C-05, with sizes M, L, S, M and L. The first two rows carry a check mark; the third, C-03, is lime and reads Build; the last is grey.', 'Illustration: the board of this project, one row per case with its size and its status.', 'board'), size: 'small' },
      ],
    },
    {
      id: 'built', label: 'What was built', heading: 'A site made the way it describes',
      blocks: [
        { kind: 'p', text: 'The result is the site you are reading: a home page, a work index with filters, case studies with a viewer for figures, About and a résumé that prints on one page, Services, and a view only I can open that lists what each case study still owes.' },
        { kind: 'figure', image: illus('drafts', 'recording', 16 / 10, 'Illustration of a video player. Behind a large lime play button is a page in miniature: a wide blue panel with a heading shown as bars and three cards below it. The player’s bar shows the progress line and the time 0:42.', 'Illustration: a poster for the recording of the site, which opens on the home page.', 'recording') },
      ],
    },
    {
      id: 'agents-did', label: 'What the agents did', heading: 'What the agents did',
      blocks: [
        { kind: 'points', items: [
          { title: 'Planned', text: 'The lead designer turned my brief into seven cases with flows and states, and sized the board. Invented users and a flow checker reviewed the plan before anything was built.' },
          { title: 'Built', text: 'The builder made the screens, one case at a time, several in parallel, each on its own branch.' },
          { title: 'Wrote the words', text: 'The writer wrote labels, errors and the case studies’ text from my own Figma draft and from the old site.' },
          { title: 'Checked their own work', text: 'Every case ran its steps to the end, the critic reviewed screenshots, and a separate check listed parts drawn by hand where the design system had a component.' },
          { title: 'Applied my comments', text: 'Each batch of my feedback became a numbered fix, checked the same way.' },
        ] },
      ],
    },
    {
      id: 'by-hand', label: 'What I did by hand', heading: 'What I did by hand',
      blocks: [
        { kind: 'points', items: [
          { title: 'Chose the look', text: 'I turned down the first two rounds of screens and chose in the third. The builder did not choose; it showed me options.' },
          { title: 'Set the scope', text: 'I decided which case studies were in, which were dropped, and which stayed drafts until they had evidence.' },
          { title: 'Settled the facts', text: 'A number or date I had not settled stayed off the site until I had.' },
          { title: 'Corrected the taste', text: 'Blue, lime, the cursor and the covers, as in the run below.' },
        ] },
      ],
    },
    {
      id: 'run', label: 'The run', heading: 'Three stops, one audit, then live',
      blocks: [
        { kind: 'stations', items: [
          { title: 'Plan', text: 'I wrote the brief, with eleven things the site had to do. The lead turned it into seven cases. I stopped, read them, and passed the plan.' },
          { title: 'Direction', text: 'The builder showed the key screens in two looks. In the first round I accepted neither: the type and layout read as generic AI output. In the second, one was closer but too plain. In the third I chose one and changed it.' },
          { title: 'Build', text: 'The cases were built in parallel, each with its words, screens, tests, screenshots and a critic, then merged. I read the merged prototype and sent my corrections back.' },
          { title: 'Audit', text: 'An independent audit used the site in a browser at both widths. Its findings were fixed in two batches, mechanics first, then layout and words.' },
        ] },
        { kind: 'p', text: 'My corrections were specific. The blue field was too glaring, so it got a deeper blue; I then went back to the original and made the display text lime instead. I asked for my own cursor, a white dot that becomes a lime ring over a link. The flat covers became covers with depth and surface. And I wanted real recordings of the prototypes, not pictures of them.' },
        { kind: 'figure', image: illus('drafts', 'before-and-after', 16 / 10, 'Illustration of two browser windows with a small arrow between them. The one titled Before is filled with sixteen small flat panels of text bars packed tightly together. The one titled After has four parts: a wide blue panel, a large lime panel, and two small ones.', 'Illustration: the same page before, flat and crowded, and after, calm, with one area that stands out.', 'before and after'), size: 'small' },
        { kind: 'p', text: 'The audit found what the builders’ own checks had passed. Empty image slots were the largest things on three pages. The same next case study appeared twice in a row. A click on the page outline wrote an address that opened the home page when reloaded, so no section could be shared. A recording promised on two pages did not exist yet. All of it was fixed except what I chose to keep, such as the look of the covers. Then the site went live.' },
      ],
    },
    {
      id: 'limits', label: 'Limits', heading: 'Where it goes wrong',
      blocks: [
        { kind: 'points', items: [
          { title: 'The checks passed and the page was still wrong', text: 'Every case ran its steps to the end, yet the audit found things a person sees at once. Passing a smoke step is not the same as reading the page.' },
          { title: 'Not everything was tested', text: 'The audits did not cover a real phone, Safari, Firefox or a screen reader.' },
          { title: 'Some work is still owed', text: 'Several figures are still slots. A real résumé file is not made. Both wait on me.' },
        ] },
      ],
    },
    {
      id: 'learned', label: 'What I learned', heading: 'What I learned',
      blocks: [
        { kind: 'points', items: [
          { title: 'Taste takes rounds', text: 'The agents can make options quickly. Saying no three times is still my work.' },
          { title: 'Audit from outside the build', text: 'The builders and their checks share blind spots. A fresh pair of eyes at both widths found the worst problems.' },
          { title: 'Write the decision down', text: 'Every correction became one line with its date, so the next round started from what I had decided, not from memory.' },
        ] },
      ],
    },
  ],
}
