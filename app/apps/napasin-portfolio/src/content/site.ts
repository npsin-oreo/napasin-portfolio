// Content for the /direction key screens. Copy is the owner's own (design/inputs/02-figma-rewrite.md) with plain mistakes fixed;
// lines marked [draft] in the case files were written here and wait for uwd. Facts come from design/board.md -> Facts:
// a fact still to settle (F-09 visit time, F-10 KindMore numbers, F-12 Atelier size) is not shown.

import { copy } from './copy'
import { fact, factPart, type FactId } from './facts'

/** F-13 and C-00's contact rows. The status is set by hand (C00.shell.status); it is tied to no calendar. */
export const person = {
  name: factPart('F-13', 0)!,
  title: factPart('F-13', 1)!,
  place: factPart('F-13', 2)!,
  email: 'napasin.int@gmail.com', // C00.contact.email (owner 2026-12-10)
  linkedin: 'https://www.linkedin.com/in/napasin-intarayotha-76b7952b6',
  github: 'https://github.com/npsin-oreo',
  status: copy['C00.shell.status'],
}

/** F-15 to F-17 and F-30 (the current title, owner 2026-12-10): each job reads "Role, Employer". */
export const career = [
  { org: 'Looloo Technology', role: fact('F-30'), years: factPart('F-15', 0)! },
  { org: 'JC&CO Communications', role: factPart('F-16', 0), years: factPart('F-16', 1)! },
  { org: 'Workprint Studio', role: factPart('F-17', 0), years: factPart('F-17', 1)! },
]

export type TagKind = 'discipline' | 'domain' | 'focus'
export type Tag = { id: string; label: string; kind: TagKind }

/** C-00 R3: three closed lists. Discipline and domain are filters; focus is a plain label. */
export const tags: Tag[] = [
  { id: 'service-design', label: 'Service design', kind: 'discipline' },
  { id: 'product-design', label: 'Product design', kind: 'discipline' },
  { id: 'research', label: 'Research', kind: 'discipline' },
  { id: 'vibe-coding', label: 'Vibe coding', kind: 'discipline' },
  { id: 'healthcare', label: 'Healthcare', kind: 'domain' },
  { id: 'enterprise', label: 'Enterprise', kind: 'domain' },
  { id: 'food-beverage', label: 'Food & beverage', kind: 'domain' },
  { id: 'design-practice', label: 'Design practice', kind: 'domain' },
  { id: 'personal', label: 'Personal', kind: 'domain' },
  { id: 'operations', label: 'Operations', kind: 'focus' },
  { id: 'workflow', label: 'Workflow', kind: 'focus' },
  { id: 'clinical-notes', label: 'Clinical notes', kind: 'focus' },
  { id: 'patient-experience', label: 'Patient experience', kind: 'focus' },
  { id: 'voice-ai', label: 'Voice AI', kind: 'focus' },
  { id: 'creative-tools', label: 'Creative tools', kind: 'focus' },
  { id: 'knowledge', label: 'Knowledge', kind: 'focus' },
]
export const tagById = (id: string) => tags.find((t) => t.id === id)

/**
 * A picture. A cover may also carry `video`, its moving version (R12, owner 2026-12-10: covers play as short silent video): the still
 * (`src`) shows first and always, as the video's poster; the video is fetched only near the viewport, plays muted and looped while in
 * view, and never under reduced motion.
 */
export type Image = {
  src: string
  alt: string
  caption: string
  ratio: number
  /** The cover's video (H.264 mp4, a seamless loop); `src` is its poster still. */
  video?: string
  /** A slot still to come: the short name of what is owed ("recording" -> "recording to come"); never the alt sentence. */
  slot?: string
  /** A larger file of the same picture, loaded only by the viewer (a screen still shot at twice the size). */
  full?: string
  /** A transparent picture whose lines are dark: shown on the light mat so it reads on the dark ground. */
  ground?: 'light'
  /** The file's pixel width (f-14, direction.md "Picture size"): the page never shows it wider than half of it, for 2x screens. */
  px?: number
  /** An illustration standing in for a real picture (owner 2026-12-11; f-15: one interface of the work as groups of components): its caption starts "Illustration:"; the owner view lists it as a real picture owed. */
  illustration?: boolean
}

export type Study = {
  slug: string
  title: string
  /** Empty when the project is not known: nothing is shown in its place. */
  project: string
  tags: [string, string, string]
  /** What it is, in one line. */
  line: string
  /** The result in words (C-02 R3), or a settled fact. */
  result: string
  /** A photo or screen that exists; none = the case study shows as a row, never as an empty picture. */
  cover?: Image
  turn: string
  group: 'works' | 'experiments'
  /** C-00 R4: public only when Published (statuses owned by C-06). A draft answers Not found. */
  status: 'published' | 'draft'
}

/** An image owed: no file yet; the page keeps its slot and names it (owner 2026-12-09). `alt` is the slot's label. */
export const owed = (ratio: number, label: string, caption: string): Image => ({ src: '', ratio, alt: label, caption, slot: label.replace(/ to come$/, '') })

export const img = (src: string, ratio: number, alt: string, caption: string, px?: number): Image => ({ src: `${import.meta.env.BASE_URL}images/${src}`, ratio, alt, caption, px })

/**
 * f-14: a picture with a page-size file (`<dir>/<name>.jpg`, about 1920 wide, `px`) and its full file (`<name>-full.jpg`), which only the
 * viewer loads.
 */
export const pic = (dir: string, name: string, ratio: number, alt: string, caption: string, px = 1920): Image => {
  const base = `${import.meta.env.BASE_URL}images/${dir}/${name}`
  return { src: `${base}.jpg`, full: `${base}-full.jpg`, ratio, alt, caption, px }
}
/** f-14: an illustration (app/figures/) in place of a picture still owed, marked as one. */
export const illus = (dir: string, name: string, ratio: number, alt: string, caption: string, slot?: string): Image => ({ ...pic(dir, name, ratio, alt, caption), illustration: true, slot })

/**
 * The animated covers (owner 2026-12-10): one per case study, 1600 x 1000 (16:10), a short silent video `covers/<slug>.mp4` with its still
 * `covers/<slug>-still.jpg` as the poster (C-00 R12). f-12: every cover has its video; the GIF fallback is gone.
 * The alt says what the picture shows; the caption is never shown for a cover.
 */
export const COVER_RATIO = 16 / 10
/** The files of a cover by its slug: the video and its JPEG still. */
export const coverFiles = (slug: string): Pick<Image, 'src' | 'video'> => {
  const base = `${import.meta.env.BASE_URL}images/covers/${slug}`
  return { src: `${base}-still.jpg`, video: `${base}.mp4` }
}
const cover = (slug: string, alt: string): Image => ({ ...coverFiles(slug), ratio: COVER_RATIO, alt, caption: '' })
export const covers: Record<string, Image> = {
  'clinic-from-zero': cover('clinic-from-zero', 'A tablet showing one clinic visit: a rail of the steps Arrive, Queue, Exam and Pay, a patient header, three tiles of vital signs, a lime Note card, a short list and a lime Save button.'),
  'presscribe-clinical-notes': cover('presscribe-clinical-notes', 'A desktop window of the scribe at work: a timer, a voice waveform and a lime microphone button beside a lime Note bar over four cards headed S, O, A and P.'),
  'nursing-handover': cover('nursing-handover', 'A tablet showing a nurse’s handover: a list of beds, the chosen patient’s Now, Watch and Next columns with Watch in lime, a temperature tile, a row passing the patient from one nurse to the next, and a lime Hand over button.'),
  'symptom-checker': cover('symptom-checker', 'A phone of question cards with a progress row, between a Fever? card with No and lime Yes buttons and a lime Next step card above a score tile with a rising line.'),
  atelier: cover('atelier', 'A desktop window with a board of cases in the columns Brief, Plan, Build and Check, one case card in lime, beside a lime agent panel and a blue profile card with a line chart.'),
  'studio-44': cover('studio-44', 'A video editor on a wide screen: a player, a list of clips and a lime Cut card above a ruler with a lime playhead, and a timeline of clips named Hook and Keep, Keep in lime, over their sound waves.'),
  'va-prototype': cover('va-prototype', 'A desktop window with a call-flow builder: step cards Greet, Ask, Route and End joined by lines, a lime Voice settings panel with a slider and a switch, a short list and a lime Save button.'),
  'nrv-knowledge': cover('nrv-knowledge', 'A desktop window searching what the branches know: Branch and Case filters beside a search for Fridge, and a lime Found card among blue cards of notes and counts.'),
}

/** The public case studies in the owner's order (board Content inventory). 2 and 6 are Draft and not shown. No reading time is shown (owner 2026-12-10). */
export const studies: Study[] = [
  {
    slug: 'clinic-from-zero', title: 'Designing a Clinic from Zero', project: 'KindMore', tags: ['service-design', 'healthcare', 'operations'],
    line: 'A workflow that lets 2 staff and 1 doctor run a clinic, without sacrificing speed or patient comfort.',
    result: 'A visit where every step moves forward', turn: 'Design the backstage first.', group: 'works', status: 'published',
  },
  {
    slug: 'presscribe-clinical-notes', title: 'Turn Voices into Clinical Notes', project: 'PresScribe', tags: ['product-design', 'healthcare', 'clinical-notes'],
    line: 'An AI medical scribe that turns the doctor–patient conversation into structured notes, inside the systems hospitals already use.',
    result: '30,000+ cases documented in 40+ hospitals', turn: 'Give doctors their attention back.', group: 'works', status: 'published',
  },
  {
    slug: 'nursing-handover', title: 'Rethinking Nursing Documentation', project: 'PresScribe', tags: ['research', 'healthcare', 'workflow'],
    line: 'Research into the nursing shift handover, and a prototype that gives the next nurse what they need to act on.',
    result: 'A new workflow centred on continuity between shifts', turn: 'Don’t automate the notes. Understand the handover.', group: 'works', status: 'published',
  },
  {
    slug: 'symptom-checker', title: 'A Smarter Symptom Checker', project: '' /* owner 2026-12-09: not KindMore; its project is not known yet */, tags: ['research', 'healthcare', 'patient-experience'],
    line: 'A prescreen tool that research turned into help with one question: should I see a doctor?',
    result: 'A validated shift from clinic intake to patient decision support', turn: 'From clinic efficiency to patient confidence.', group: 'works', status: 'published',
  },
  {
    slug: 'atelier', title: 'Designing How Design Works', project: 'Atelier', tags: ['vibe-coding', 'design-practice', 'operations'],
    line: 'Atelier, a team of AI agents that plans, writes, builds and reviews design work, with me deciding at every check.',
    result: copy['C02.atelier.result'], turn: 'Don’t trust. Verify.', group: 'experiments', status: 'published',
  },
  {
    slug: 'studio-44', title: 'Designing With an AI Partner', project: 'Studio 44', tags: ['vibe-coding', 'personal', 'creative-tools'],
    line: 'A personal app, built with AI agents, that turns a long recording into short clips.',
    result: 'Shown as a recording of the app at work', turn: 'An editing room for one.', group: 'experiments', status: 'published',
  },
  {
    slug: 'va-prototype', title: 'A Prototype the Developers Can Run', project: 'Virtual Agent', tags: ['vibe-coding', 'enterprise', 'voice-ai'],
    line: 'A working prototype of an enterprise voice-agent platform, built with Atelier and handed to developers as the spec.',
    result: 'Shown as a recording of the prototype', turn: 'The spec is the prototype.', group: 'experiments', status: 'published',
  },
  {
    slug: 'nrv-knowledge', title: 'NRV Knowledge: What a Branch Learns Stays', project: 'NRV Knowledge', tags: ['vibe-coding', 'food-beverage', 'knowledge'],
    line: 'A knowledge tool for a restaurant chain, so what one branch learns reaches every other.',
    result: 'Shown as a recording, without the client’s brand', turn: 'What a branch learns stays.', group: 'experiments', status: 'published',
  },
  // f-14: the drafts (board Content inventory: 2, 6, 13) live in ../content/drafts/ and only the prototype build loads them.
]

export const experimentsIntro = {
  title: 'I experiment with the design process that answers my curiosity.',
  line: 'Design experiments born from questions I couldn’t leave unanswered.',
}

// ---------- The body of a case study (the bodies themselves are in ./studies, one file each) ----------

export type Point = { title: string; text: string }
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'points'; items: Point[] }
  | { kind: 'figure'; image: Image; size?: 'small' }
  | { kind: 'pair'; images: [Image, Image]; size?: 'small' }
  | { kind: 'stations'; items: Point[]; note?: string }
export type CaseSection = { id: string; label: string; heading: string; blocks: Block[] }

/** The body of a case study: the first screen's lines beyond the Study row, then its sections. One per public case study, by slug. */
export type CaseBody = {
  slug: string
  /** The long scope sentence: kept in the content, off the first screen (Assumption in C-02). */
  scope: string
  role: string
  /** f-10: what I did, one or two sentences (C02.part.*); the credit shows it in place of the role title when it exists. */
  part?: string
  workedWith: string[]
  skills: string[]
  what: string
  resultLong: string
  sections: CaseSection[]
}


/**
 * C-02 R1: the words of a body and its real figures, for the owner view (no reading time is shown anywhere, owner 2026-12-10). The cover
 * counts once it is real; a slot still to come counts for nothing. Words: section headings, paragraphs, and the titles and lines of points
 * and stations.
 */
export function countBody(sections: CaseSection[], hasCover: boolean) {
  let words = 0
  let figures = hasCover ? 1 : 0
  const count = (s: string) => s.split(/\s+/).filter(Boolean).length
  for (const s of sections) {
    words += count(s.heading)
    for (const b of s.blocks) {
      if (b.kind === 'p') words += count(b.text)
      if (b.kind === 'points' || b.kind === 'stations') for (const p of b.items) words += count(p.title) + count(p.text)
      if (b.kind === 'figure' && b.image.src) figures += 1
      if (b.kind === 'pair') figures += b.images.filter((i) => i.src).length
    }
  }
  return { words, figures }
}

/**
 * Which case studies have a body: one file per body in ./studies, named by its slug. f-12: only the file names are read here (the glob is
 * not loaded), so the bodies stay out of the first chunk; the case study page reads them from ./bodies.
 */
const written = new Set(Object.keys(import.meta.glob('./studies/*.ts')).map((f) => f.replace(/^\.\/studies\/|\.ts$/g, '')))
export const hasBody = (slug: string) => written.has(slug)

// Covers of every public case study.
for (const s of studies) {
  if (s.status === 'published') s.cover = covers[s.slug]
}

export const publicStudies = studies.filter((s) => s.status === 'published' && hasBody(s.slug))
/** C-00 R4: a case study page is reachable only when it is public; any other slug answers Not found. */
export const publicStudy = (slug: string) => publicStudies.find((s) => s.slug === slug)
/** R6: the next public case study in the owner's order; after the last, the first; never the one being read. */
export const nextAfter = (slug: string, skip: string[] = []) => {
  const i = publicStudies.findIndex((s) => s.slug === slug)
  // f-10 (P1): a case study already shown just above (more from the project) is skipped, so the foot never shows one twice.
  for (let k = 1; k < publicStudies.length; k++) {
    const s = publicStudies[(i + k) % publicStudies.length]
    if (!skip.includes(s.slug)) return s
  }
  return publicStudies[(i + 1) % publicStudies.length]
}
export const moreFromProject = (slug: string) => {
  const me = publicStudies.find((s) => s.slug === slug)
  if (!me?.project) return []
  return publicStudies.filter((s) => s.project === me.project && s.slug !== slug)
}

// ---------- Projects (C-02 R5, R11) ----------

/**
 * A project's facts are read from the facts list by id (R4). PresScribe's years (F-01) are to settle, so they are left out with their
 * label; KindMore's (F-02) are settled: late 2024 (owner 2026-12-11). A project has a page only when two or more of its case studies are public (R5).
 */
export type Project = { slug: string; name: string; line?: string; description?: string; years: FactId; role?: FactId; team?: FactId; outcome?: FactId }
export const projects: Project[] = [
  { slug: 'presscribe', name: 'PresScribe', line: copy['C02.project.presscribe.line'], description: copy['C02.project.presscribe.desc'], years: 'F-01', role: 'F-22', team: 'F-23', outcome: 'F-24' },
  { slug: 'kindmore', name: 'KindMore', years: 'F-02', role: 'F-20', team: 'F-21' },
]
export const projectByName = (name: string) => projects.find((p) => p.name === name)
export const projectStudies = (p: Project) => publicStudies.filter((s) => s.project === p.name)
/** The project's page, only when it exists (R5); otherwise undefined and the project name is plain text. */
export const projectPage = (name: string) => {
  const p = projectByName(name)
  return p && projectStudies(p).length >= 2 ? p : undefined
}
export const publicProject = (slug: string) => {
  const p = projects.find((x) => x.slug === slug)
  return p && projectPage(p.name) ? p : undefined
}

/** Filter tags with their counts; a tag with no public case study is not offered (C-01 R1). */
export function filterTags() {
  return tags
    .filter((t) => t.kind !== 'focus')
    .map((t) => ({ ...t, count: publicStudies.filter((s) => s.tags.includes(t.id)).length }))
    .filter((t) => t.count > 0)
}
