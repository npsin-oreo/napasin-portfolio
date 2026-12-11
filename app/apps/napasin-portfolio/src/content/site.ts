// Content for the /direction key screens. Copy is the owner's own (design/inputs/02-figma-rewrite.md) with plain mistakes fixed;
// lines marked [draft] in the case files were written here and wait for uwd. Facts come from design/board.md -> Facts:
// a fact still to settle (F-09 visit time, F-10 KindMore numbers, F-12 Atelier size) is not shown.

import { copy } from './copy'
import { fact, factPart, type FactId } from './facts'
import { atelier } from './studies/atelier'
import { nrvKnowledge } from './studies/nrv-knowledge'
import { nursingHandover } from './studies/nursing-handover'
import { presscribeClinicalNotes } from './studies/presscribe-clinical-notes'
import { studio44 } from './studies/studio-44'
import { symptomChecker } from './studies/symptom-checker'
import { vaPrototype } from './studies/va-prototype'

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
  { id: 'brand', label: 'Brand', kind: 'discipline' },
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
 * view, and never under reduced motion. `gif` is the older moving version, kept only for a cover whose video has not arrived yet.
 */
export type Image = {
  src: string
  alt: string
  caption: string
  ratio: number
  /** The cover's video (H.264 mp4, a seamless loop); `src` is its poster still. */
  video?: string
  /** Transitional: a cover still on its GIF until its video arrives (see `VIDEO_COVERS`). */
  gif?: string
  /** A slot still to come: the short name of what is owed ("recording" -> "recording to come"); never the alt sentence. */
  slot?: string
  /** A larger file of the same picture, loaded only by the viewer (a screen still shot at twice the size). */
  full?: string
  /** A transparent picture whose lines are dark: shown on the light mat so it reads on the dark ground. */
  ground?: 'light'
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
const owed = (ratio: number, label: string, caption: string): Image => ({ src: '', ratio, alt: label, caption, slot: label.replace(/ to come$/, '') })

const img = (src: string, ratio: number, alt: string, caption: string): Image => ({ src: `${import.meta.env.BASE_URL}images/${src}`, ratio, alt, caption })

/**
 * The animated covers (owner 2026-12-10): one per case study, 1600 x 1000 (16:10). Since the depth-and-surface renders (owner 2026-12-10)
 * a cover is a short silent video, `covers/<slug>.mp4`, with its still `covers/<slug>-still.jpg` as the poster (C-00 R12). A cover whose
 * video has not arrived yet keeps its flat GIF, `covers/<slug>.gif` with `covers/<slug>-still.png`, until then.
 * When a cover's .mp4 and -still.jpg arrive: add its slug to `VIDEO_COVERS`. When all ten are in: set `ALL_COVERS_VIDEO = true`.
 * The alt says what the picture shows; the caption is never shown for a cover.
 */
export const COVER_RATIO = 16 / 10
export const ALL_COVERS_VIDEO = true
export const VIDEO_COVERS: readonly string[] = [
  'clinic-from-zero',
]
/** The files of a cover by its slug: video and its JPEG still, or (until its video arrives) the GIF and its PNG still. */
export const coverFiles = (slug: string): Pick<Image, 'src' | 'video' | 'gif'> => {
  const base = `${import.meta.env.BASE_URL}images/covers/${slug}`
  return ALL_COVERS_VIDEO || VIDEO_COVERS.includes(slug) ? { src: `${base}-still.jpg`, video: `${base}.mp4` } : { src: `${base}-still.png`, gif: `${base}.gif` }
}
const cover = (slug: string, alt: string): Image => ({ ...coverFiles(slug), ratio: COVER_RATIO, alt, caption: '' })
export const covers: Record<string, Image> = {
  'clinic-from-zero': cover('clinic-from-zero', 'Four blue blocks for the steps of a clinic visit above a dotted line, each tied to the staff work below it; a lime dot moves from step to step.'),
  'presscribe-clinical-notes': cover('presscribe-clinical-notes', 'Lime lines of a voice run into one blue button, which writes a line into a note beside it.'),
  'nursing-handover': cover('nursing-handover', 'Blue blocks of shifts side by side; a lime thread carries the notes of one shift into the next.'),
  'symptom-checker': cover('symptom-checker', 'A blue block branches into questions, and a lime dot settles on one answer: what to do next.'),
  atelier: cover('atelier', 'Blue blocks of roles around a desk, joined by thin lines, with a small lime mark going round them.'),
  'studio-44': cover('studio-44', 'Blue clips on an editing timeline under a ruler; a lime playhead runs across and cuts one clip in two.'),
  'va-prototype': cover('va-prototype', 'Blue panels of an app screen beside a side bar, filling in one by one under a lime pointer.'),
  'nrv-knowledge': cover('nrv-knowledge', 'Blue blocks for the branches of a chain under one shelf; a lime note learned at one branch reaches the others.'),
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
  // Drafts (board Content inventory: 2, 6, 13; 12 dropped by the owner 2026-12-10): not public, so not listed and their addresses answer Not found.
  { slug: 'clinic-operating-interface', title: 'Clinic’s Operating Interface', project: 'KindMore', tags: ['product-design', 'healthcare', 'workflow'], line: '', result: '', turn: '', group: 'works', status: 'draft' },
  { slug: 'voice-ai-call-centers', title: 'Voice AI for Call Centers', project: 'Virtual Agent', tags: ['product-design', 'enterprise', 'voice-ai'], line: '', result: '', turn: '', group: 'works', status: 'draft' },
  { slug: 'this-portfolio', title: 'This Portfolio, Built the Same Way', project: 'Atelier', tags: ['vibe-coding', 'design-practice', 'operations'], line: '', result: '', turn: '', group: 'experiments', status: 'draft' },
]

export const experimentsIntro = {
  title: 'I experiment with the design process that answers my curiosity.',
  line: 'Design experiments born from questions I couldn’t leave unanswered.',
}

// ---------- The case study: Designing a Clinic from Zero (Figma section 1) ----------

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
        { kind: 'figure', image: img('figma/clinic-problem.png', 542 / 362, 'A triangle of cheap, fast and worth: public hospitals sit at cheap, private hospitals at worth, health centres at fast, and KindMore Clinic in the middle.', 'Where care sits for a patient: cheap, fast or worth it. KindMore aims at the middle.'), size: 'small' },
        { kind: 'p', text: copy['C02.clinic.we.2'] },
      ],
    },
    {
      id: 'solution', label: 'Solution', heading: 'Design the backstage first',
      blocks: [
        { kind: 'p', text: copy['C02.clinic.we.3'] },
        { kind: 'figure', image: img('kindmore-blueprint.png', 1600 / 361, 'Service blueprint of a clinic visit in swim lanes, from scanning a QR code to leaving with medicine, with staff actions and systems below the line of visibility.', 'The service blueprint: what the patient does above the line of visibility, what staff and systems do behind it.') },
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
          img('figma/clinic-flow-1.png', 444 / 249, 'A journey map of the nurse’s work in a visit, stage by stage: setup, scanning the ID card, assisting the patient, vital signs, calling the patient in, the video call, printing documents.', 'The nurse’s journey through one visit, from setup to printing the papers.'),
          img('figma/clinic-dispensing.png', 316 / 170, 'The dispensing dialog: the medicines of one visit, each checked against its shelf code, and the medical certificate ready to print. Dummy data.', 'Dispensing: each medicine is checked against its shelf code. Dummy data.'),
        ] },
        { kind: 'figure', size: 'small', image: img('kindmore-exam-note.jpg', 2000 / 1524, 'The exam room screen of the clinic system, in Thai: vital signs, the clinical note with an ICD-10 diagnosis, and an AI summary panel. Dummy patient data.', 'The exam room screen: vital signs and the clinical note, with the AI summary beside them. Dummy patient data.') },
        { kind: 'points', items: [
          { title: 'Hierarchy follows frequency', text: 'The front desk puts first what staff do most: manage today’s queue, dispense medication, and collect payment. Anything outside their role is removed, keeping the screen focused and fast.' },
          { title: 'Safety under speed', text: 'Medication shelves are coded to match the system, helping staff find the right medicine faster and reducing dispensing errors.' },
          { title: 'More connection with LINE', text: 'Care doesn’t end after the visit. LINE helps patients book appointments, see their health information, and stay connected with the clinic through follow-ups and updates.' },
        ] },
        { kind: 'figure', image: { ...img('kindmore-line-flow.png', 2000 / 691, 'Flow diagram of the clinic’s LINE account: welcome, ID, OTP, booking, reminders and history screens joined by decision points and error paths.', 'The LINE flow, from the first welcome to booking, reminders and history, with every error path drawn.'), ground: 'light' } },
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
        { kind: 'figure', image: owed(4 / 3, 'exam-room photo to come', ''), size: 'small' },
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

/** Every public case study's body, by slug. A public study with no body here is not reachable (Not found). */
export const bodies: Record<string, CaseBody> = Object.fromEntries(
  [clinic, presscribeClinicalNotes, nursingHandover, symptomChecker, atelier, studio44, vaPrototype, nrvKnowledge].map((b) => [b.slug, b]),
)

// Covers of every public case study.
for (const s of studies) {
  if (s.status === 'published') s.cover = covers[s.slug]
}

export const publicStudies = studies.filter((s) => s.status === 'published' && bodies[s.slug])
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
