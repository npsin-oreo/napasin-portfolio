// f-14: the Drafts (board Content inventory 2, 6, 13): case studies written but not public. Only the prototype build loads this module
// (the owner view and the draft route of main.tsx, both folded out of `npm run build:public`), so no title, sentence or picture path of a
// draft is in the public bundle; `npm run check:public` proves it. Importing it registers the draft bodies beside the public ones, so the
// case study page and the owner view read them the same way.
import { bodies } from '../bodies'
import { COVER_RATIO, coverFiles, type CaseBody, type Image, type Study } from '../site'
import { clinicOperatingInterface } from './clinic-operating-interface'
import { thisPortfolio } from './this-portfolio'
import { voiceAiCallCenters } from './voice-ai-call-centers'

/** The covers of the drafts, each with its own video and still (f-15: this portfolio's too). The public build drops their files by slug. */
const draftCover: Record<string, Image> = {
  'clinic-operating-interface': { ...coverFiles('clinic-operating-interface'), ratio: COVER_RATIO, caption: '', alt: 'A wide clinic screen: the stations Desk, Doctor, Meds and Pay along the top with Pay lit, and patient cards in a column under each, the finished ones checked and two queue cards in lime.' },
  'voice-ai-call-centers': { ...coverFiles('voice-ai-call-centers'), ratio: COVER_RATIO, caption: '', alt: 'A desktop window of a live call: the caller’s row with a waveform and a timer, a lime End button, a Refund card and a score tile, and the playbook’s steps Greet and Verify checked with Solve in lime.' },
  'this-portfolio': { ...coverFiles('this-portfolio'), ratio: COVER_RATIO, caption: '', alt: 'A browser window scrolling this site’s home page: the header, a blue intro band with a portrait, four work tiles with the last in lime, and the name napasin in large lime letters, with a lime scroll knob at the side.' },
}

export const draftStudies: Study[] = [
  { slug: 'clinic-operating-interface', title: 'Clinic’s Operating Interface', project: 'KindMore', tags: ['product-design', 'healthcare', 'workflow'], line: clinicOperatingInterface.what, result: '', turn: '', group: 'works', status: 'draft', cover: draftCover['clinic-operating-interface'] },
  { slug: 'voice-ai-call-centers', title: 'Voice AI for Call Centers', project: 'Virtual Agent', tags: ['product-design', 'enterprise', 'voice-ai'], line: voiceAiCallCenters.what, result: '', turn: '', group: 'works', status: 'draft', cover: draftCover['voice-ai-call-centers'] },
  { slug: 'this-portfolio', title: 'This Portfolio, Built the Same Way', project: 'Atelier', tags: ['vibe-coding', 'design-practice', 'operations'], line: thisPortfolio.what, result: '', turn: '', group: 'experiments', status: 'draft', cover: draftCover['this-portfolio'] },
]

export const draftBodies: CaseBody[] = [clinicOperatingInterface, voiceAiCallCenters, thisPortfolio]
for (const b of draftBodies) bodies[b.slug] = b

export const draftStudy = (slug: string) => draftStudies.find((s) => s.slug === slug)
