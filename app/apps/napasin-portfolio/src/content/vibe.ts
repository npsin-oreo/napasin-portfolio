// C-03: what a Vibe coding case study adds to the C-02 template. Copy of design/cases/C-03-vibe-coding-case-study.md (## Copy), bound
// by key; rows marked [draft] there were written by uid and wait for uwd. Kept in its own file so the shared copy.ts stays untouched.

export const copyC03 = {
  'C03.built.agent': 'Here, an agent is an AI assistant given one job.',
  'C03.rec.label': 'Recording',
  'C03.rec.play': 'Watch the recording',
  'C03.rec.captions': 'captions on',
  'C03.rec.poster.alt': 'Still from the recording. Press play to watch.',
  'C03.rec.video.aria': 'Recording: {title}',
  'C03.rec.loading': 'Loading the recording',
  'C03.rec.pause': 'Pause',
  'C03.rec.resume': 'Play',
  'C03.rec.captions.track': 'English',
  'C03.rec.seek': 'Position in the recording',
  'C03.rec.fullscreen': 'Full screen',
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
} as const

export type C03Key = keyof typeof copyC03
export const t3 = (key: C03Key, vars: Record<string, string | number> = {}) =>
  copyC03[key].replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))

/**
 * A recording: an MP4 with captions (Assumption in C-03), its poster the cover's still. `file` empty = no file yet: the slot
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
}

/** Every Vibe coding case study (board Content inventory). No recording exists yet (COMMAND, Assumption in C-03). */
export const vibe: Record<string, Vibe> = {
  atelier: { recording: { file: '' }, watch: 'Watch for: a brief turning into a plan, then a built case and its review.' },
  'studio-44': { recording: { file: '' }, only: 'desktop', watch: 'Watch for: a clip going from raw file to the review of kept and dropped sentences.' },
  'va-prototype': { recording: { file: '' }, only: 'employer', watch: 'Watch for: a flow drawn, a test call, a campaign sent for approval.' },
  'nrv-knowledge': { recording: { file: '' }, only: 'client', watch: 'Watch for: a question, its answer with sources, then the dashboard.' },
}

/** The test clip of the state page (#/state/recording): made from a cover with ffmpeg, never shown as any case study's recording. */
export const fixtureRecording: Recording = {
  file: 'fixtures/test-clip.mp4',
  webm: 'fixtures/test-clip.webm',
  captions: 'fixtures/test-clip.vtt',
  length: '0:06',
  poster: 'fixtures/test-clip-poster.jpg',
}
