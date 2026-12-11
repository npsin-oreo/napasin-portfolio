// C-03: what a Vibe coding case study adds to the C-02 template. Copy of design/cases/C-03-vibe-coding-case-study.md (## Copy), bound
// by key; rows marked [draft] there were written by uid and wait for uwd. Kept in its own file so the shared copy.ts stays untouched.
import type { Image } from './site'

export const copyC03 = {
  'C03.built.agent': 'Here, an agent is an AI assistant given one job.',
  'C03.rec.label': 'Recording',
  'C03.rec.play': 'Watch the recording',
  'C03.rec.captions': 'no sound · captions on',
  'C03.rec.poster.alt': 'Still from the recording. Press play to watch.',
  'C03.rec.video.aria': 'Recording: {title}',
  'C03.rec.loading': 'Loading the recording',
  'C03.rec.pause': 'Pause',
  'C03.rec.resume': 'Play',
  'C03.rec.captions.track': 'English',
  'C03.rec.seek': 'Position in the recording',
  'C03.rec.fullscreen': 'Full screen',
  'C03.rec.captions.toggle': 'Captions',
  'C03.rec.failed.title': 'The recording did not load',
  'C03.rec.failed.line': 'Check your connection and try again, or open the file.',
  'C03.rec.failed.retry': 'Try again',
  'C03.rec.failed.file': 'Open the recording file',
  'C03.only.employer': 'Shown as a recording only: the platform is an employer’s product.',
  'C03.only.client': 'Shown as a recording only: it was made for a restaurant chain.',
  'C03.only.desktop': 'Shown as a recording only: it is a desktop app.',
  'C03.live.link': 'Open the prototype',
  'C03.live.aria': 'Open the prototype: {title} (opens in a new tab)',
  'C03.live.dummy': 'Dummy data only.',
  'C03.live.desktop': 'Best on a desktop.',
  'C03.split.label': 'Who did what',
  'C03.state.label': '(state) recording player', // the state page of the player, test clip only
  'C03.state.title': 'Recording player, test clip',
  'C03.state.caption': 'A six-second test clip to show the player. It is not from any case study.',
  'C03.state.watch': 'Watch for: the lime mark going round the desk.',
  'C03.rec.thai': 'The interface is in Thai; captions describe each step.',
  // f-08 / f-10: the four key screens of each recorded case study, shown as figures in its body; the Atelier figures and recording (f-10).
  'C03.rec.silent': 'no sound',
  'C03.rec.watch.atelier': 'Watch for: the board, one case file, the built page, then the view I decide from.',
  'C03.rec.watch.studio-44': 'Watch for: a clip going from the AI’s draft to the review of kept and dropped sentences, then the render.',
  'C03.rec.watch.va-prototype': 'Watch for: a greeting edited on the canvas, then a test call that explains each decision.',
  'C03.rec.watch.nrv-knowledge': 'Watch for: a question, its answer with sources, then the dashboard and the case behind it.',
  'C03.rec.atelier.alt': 'Recording of 33 seconds from one Atelier run: the board, a case file, the built page and the view I work from.',
  'C03.rec.atelier.caption': 'Four views from one run, 33 seconds.',
  'C03.still.va-prototype.1.alt': 'The flow canvas of a voice-bot playbook, in Thai: steps joined by their exits, an add-a-step panel on the left and the agent settings on the right. Dummy data.',
  'C03.still.va-prototype.1.caption': 'The canvas: each step is a card, its exits drawn as lines. Dummy data.',
  'C03.still.va-prototype.2.alt': 'A Say step selected on the canvas, its settings open on the right while the greeting is edited. The card shows the new words.',
  'C03.still.va-prototype.2.caption': 'Edit a step in the side panel and its card changes as you type.',
  'C03.still.va-prototype.3.alt': 'A test call in the browser: the canvas marks the steps passed, and the side panel lists what the AI said and what the system decided.',
  'C03.still.va-prototype.3.caption': 'A test call: what the AI says and what the system decides are listed apart.',
  'C03.still.va-prototype.4.alt': 'The end of a test: the whole flow zoomed out, and the side panel showing where the call ended and the data collected.',
  'C03.still.va-prototype.4.caption': 'The test ends with where the call finished and the data it collected.',
  'C03.still.studio-44.1.alt': 'The clip list, in Thai: the clip to continue, the clips due first, and every clip with its step, draft length against target and due time. Mock data.',
  'C03.still.studio-44.1.caption': 'The clip list: where each clip stands and what is due first. Mock data.',
  'C03.still.studio-44.2.alt': 'Step three, the review: each sentence of the clip with its time, kept or dropped with a reason, and a preview on the right. The draft runs 34.7 seconds against a 30-second target.',
  'C03.still.studio-44.2.caption': 'The review: each sentence kept or dropped, with the AI’s reason. The draft is 4.7 seconds over.',
  'C03.still.studio-44.3.alt': 'The same review after the suggested cut was accepted: one more sentence marked as cut by the creator, the draft at 31.1 seconds, and a note with an undo.',
  'C03.still.studio-44.3.caption': 'After one suggested cut: 1.1 seconds over, and the cut can be undone.',
  'C03.still.studio-44.4.alt': 'The render step finished: the vertical video on the left, what is still open before posting in the middle, the file and its actions on the right.',
  'C03.still.studio-44.4.caption': 'Rendered: the file, and what is left to do before posting.',
  'C03.still.nrv-knowledge.1.alt': 'A chat on a phone, in Thai: a staff member asks what to check when the freezer is not cold. The assistant answers in four steps and lists two sources, a procedure and a past case that only managers can open. Dummy data.',
  'C03.still.nrv-knowledge.1.caption': 'An answer in the chat, with its two sources under it. Dummy data.',
  'C03.still.nrv-knowledge.2.alt': 'The procedure opened on the phone at page 3 of 8, with the five lines used in the answer highlighted.',
  'C03.still.nrv-knowledge.2.caption': 'The source, opened at the cited page with the lines used highlighted.',
  'C03.still.nrv-knowledge.3.alt': 'The executive dashboard, in Thai: open cases, problems seen in several branches, the week’s counts, overdue cases by branch and the most common problems. Dummy data.',
  'C03.still.nrv-knowledge.3.caption': 'The dashboard: a problem that repeats across branches shows early. Dummy data.',
  'C03.still.nrv-knowledge.4.alt': 'A closed case: its fix, a new door seal, the branch and dates, closed by the AI, and the three branch-group messages it came from. Dummy data.',
  'C03.still.nrv-knowledge.4.caption': 'A case closed from the branch group’s own messages. Its fix now answers the next question.',
  'C03.still.atelier.board.alt': 'The Atelier board: seven cases in a table, each with its size and its status, and the order they are built in.',
  'C03.still.atelier.board.caption': 'The board: seven cases, each sized and marked with where it stands, and the order they are built in.',
  'C03.still.atelier.case.alt': 'One case file open: its flow, the states of its screens and its test steps, all in one document.',
  'C03.still.atelier.case.caption': 'One case, one file: the flow, the states and the test steps that run to its end.',
  'C03.still.atelier.review.alt': 'A built page beside the critic’s findings, each marked must or should.',
  'C03.still.atelier.review.caption': 'A built page next to the critic’s findings. A finding marked must is fixed before the case merges.',
  'C03.still.atelier.directions.alt': 'The three key screens of the chosen look, side by side.',
  'C03.still.atelier.directions.caption': 'The three key screens of the chosen look. Every later screen is judged against them.',
} as const

export type C03Key = keyof typeof copyC03
type StillSlug = 'va-prototype' | 'studio-44' | 'nrv-knowledge'
export const t3 = (key: C03Key, vars: Record<string, string | number> = {}) =>
  copyC03[key].replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))

const REC = `${import.meta.env.BASE_URL}recordings/`

/** A figure of the Atelier study (f-10): `public/recordings/atelier/<name>.jpg` at 1920 for the page, `-full` (3200) for the viewer. */
export function atelierStill(name: 'board' | 'case' | 'review' | 'directions', ratio: number): Image {
  return {
    src: `${REC}atelier/${name}.jpg`,
    full: `${REC}atelier/${name}-full.jpg`,
    ratio,
    alt: copyC03[`C03.still.atelier.${name}.alt`],
    caption: copyC03[`C03.still.atelier.${name}.caption`],
    slot: name,
  }
}
/**
 * A key screen from a recording (f-08): `public/recordings/<slug>/still-<n>.jpg`, a 1920-wide copy for the page. A desktop still has its
 * 2880-wide original beside it (`-full`), loaded only by the viewer; a phone still is small enough to be its own full file.
 */
export function still(slug: StillSlug, n: 1 | 2 | 3 | 4, opts: { phone?: boolean; slot?: string } = {}): Image {
  const key = `C03.still.${slug}.${n}` as const
  return {
    src: `${REC}${slug}/still-${n}.jpg`,
    full: opts.phone ? undefined : `${REC}${slug}/still-${n}-full.jpg`,
    ratio: opts.phone ? 750 / 1624 : 2880 / 1800,
    alt: copyC03[`${key}.alt` as C03Key],
    caption: copyC03[`${key}.caption` as C03Key],
    slot: opts.slot,
  }
}

/**
 * A recording: an MP4 with captions (Assumption in C-03), its poster the recording's own frame (f-08; the cover stays on the head). `file` empty = no file yet: the slot
 * "recording to come" shows and no play control or length (C03.rec.tocome). Dropping a path into `file` (under public/) and its
 * length turns the slot into the player.
 */
export type Recording = {
  /** Path under the app's public folder, e.g. 'recordings/atelier.mp4'. Empty: to come. */
  file: string
  /** A WebM of the same, tried first when present. */
  webm?: string
  /** WebVTT captions under public/. */
  captions?: string
  /** m:ss, always shown with the play control (R4). */
  length?: string
  /** Defaults to the case study's cover still. */
  poster?: string
}

export type Vibe = {
  recording: Recording
  /** A live prototype (R3: dummy data only). None is cleared today. */
  live?: { href: string; desktop?: boolean }
  /** Why there is no live link (C03.only.*). */
  only?: 'employer' | 'client' | 'desktop'
  /** C03.rec.watch.<slug>: one line of what to look for. */
  watch?: string
  /** The recorded interface is in Thai (C03.rec.thai under the recording). */
  thai?: boolean
}

/** Every Vibe coding case study (board Content inventory). Recorded by COMMAND from the product repos (f-08); Atelier's rendered from its own files (f-10). */
const recorded = (slug: StillSlug, length: string): Recording => ({
  file: `recordings/${slug}.mp4`,
  captions: `recordings/${slug}.vtt`,
  poster: `recordings/${slug}-poster.jpg`,
  length,
})
export const vibe: Record<string, Vibe> = {
  atelier: { recording: { file: 'recordings/atelier.mp4', captions: 'recordings/atelier.vtt', poster: 'recordings/atelier-poster.jpg', length: '0:33' }, watch: copyC03['C03.rec.watch.atelier'] },
  'studio-44': { recording: recorded('studio-44', '0:35'), thai: true, only: 'desktop', watch: copyC03['C03.rec.watch.studio-44'] },
  'va-prototype': { recording: recorded('va-prototype', '0:39'), thai: true, only: 'employer', watch: copyC03['C03.rec.watch.va-prototype'] },
  'nrv-knowledge': { recording: recorded('nrv-knowledge', '0:31'), thai: true, only: 'client', watch: copyC03['C03.rec.watch.nrv-knowledge'] },
}

/** The test clip of the state page (#/state/recording): made from a cover with ffmpeg, never shown as any case study's recording. */
export const fixtureRecording: Recording = {
  file: 'fixtures/test-clip.mp4',
  webm: 'fixtures/test-clip.webm',
  captions: 'fixtures/test-clip.vtt',
  length: '0:06',
  poster: 'fixtures/test-clip-poster.jpg',
}
