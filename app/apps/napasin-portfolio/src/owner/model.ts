// C-06: every case study's status and what it still needs, worked out from the content source (R2): never set by hand. Reads the
// studies and their publish mark (site.ts), their bodies (words, figures with an empty `src`), the recordings (vibe.ts),
// the facts to settle (facts.ts) and the evidence list (evidence.ts) for what the others cannot say.

import { asOfNotGiven, found, settled, toSettle, type FactId } from '~/content/facts'
import { evidence, WORDS, type Need } from '~/content/evidence'
import { bodies } from '~/content/bodies'
import { countBody, covers, studies as publicList, type Image, type Study } from '~/content/site'
import { draftStudies } from '~/content/drafts'

/** f-14: every case study the owner view knows: the public list and the drafts (registered by importing ../content/drafts). */
const studies: Study[] = [...publicList, ...draftStudies]
import { vibe } from '~/content/vibe'

export type Status = 'published' | 'ready' | 'draft' | 'held'
/** Order of the counts and of the list: what needs the owner first (Held, then Draft), then what waits for her mark, then what is out. */
export const STATUS_ORDER: Status[] = ['held', 'draft', 'ready', 'published']

export type Owed =
  | { kind: 'figure'; caption: string; shows?: string; required: boolean; dummy?: boolean; noFaces?: boolean; where: string; slot?: string }
  | { kind: 'recording'; where: string }
  | { kind: 'words-none'; where: string }
  | { kind: 'words-under' | 'words-over'; words: number; cut: number; where: string }
  | { kind: 'check'; what: string; where: string }
  /** f-14: an illustration stands in for a real picture: listed so it is not forgotten, never counted as owed. */
  | { kind: 'illustration'; caption: string; where: string }

export type Come = { kind: 'figma' | 'repo' | 'recording' | 'cover'; what: string; state: 'waiting' | 'planned' | 'blocked'; slot?: string }
export type Left = { id: FactId; fact: string }

export type Row = {
  study: Study
  ord: number
  status: Status
  marked: boolean
  wasPublic: boolean
  hasBody: boolean
  words: number | null
  owed: Owed[]
  /** Items that hold the case study back (R1): the owed count. Optional figures are listed but not counted. */
  blocking: number
  come: Come[]
  left: Left[]
  cover?: Image
}

const APP = 'app/apps/napasin-portfolio'
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
/** What counts as owed by the owner: an item that holds the case study back. The row's count, its status and the open row's "(owed by you)" group all use this. */
export const blocks = (o: Owed) => (o.kind === 'figure' ? o.required : o.kind !== 'illustration')

/** Every picture of a body, in reading order (figures and pairs). */
function bodyImages(slug: string): Image[] {
  const body = bodies[slug]
  if (!body) return []
  return body.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === 'figure' ? [b.image] : b.kind === 'pair' ? b.images : [])))
}

export function coverOf(s: Study): Image | undefined {
  return covers[s.slug] ?? s.cover
}

/** A need that is still to come from the team (not owed): its kind and where it stands. */
function comeOf(n: Need): Come {
  if (n.source === 'figma') return { kind: 'figma', what: n.name, state: 'blocked', slot: n.slot }
  if (n.slot === 'recording' || /recording/i.test(n.name)) return { kind: 'recording', what: n.name, state: 'planned', slot: n.slot }
  return { kind: 'repo', what: n.name, state: 'planned', slot: n.slot }
}

export function deriveRow(s: Study): Row {
  const ev = evidence[s.slug]
  const ord = ev?.ord ?? 0
  const body = bodies[s.slug]
  const cover = coverOf(s)
  const owed: Owed[] = []
  const come: Come[] = []
  const needs = ev?.needs ?? []
  const rec = vibe[s.slug]?.recording
  const isVibe = s.tags.includes('vibe-coding')

  // Figures in the body with no file yet: what the evidence list says of them (owed by the owner, a Figma export, a repo shot).
  const seen = new Set<Need>()
  for (const img of bodyImages(s.slug)) {
    const slot = img.slot ?? 'image'
    const need = needs.find((n) => n.slot === slot)
    if (need) seen.add(need)
    // The recording slot is replaced by the player once vibe.ts names a file (C-03).
    const supplied = slot === 'recording' && isVibe ? !!rec?.file : !!img.src
    // f-14: an illustration in a real picture's place: listed as a real picture owed (not counted); a recording's poster also leaves
    // the recording to come.
    if (img.illustration) {
      owed.push({ kind: 'illustration', caption: img.caption.replace(/^Illustration:\s*/, ''), where: need?.file ?? `${APP}/public/images/` })
      if (slot === 'recording' && need && need.source !== 'owner') come.push(comeOf(need))
      continue
    }
    if (supplied) {
      if (need?.source === 'repo' && !need.checked) owed.push({ kind: 'check', what: need.name.toLowerCase(), where: need.file })
      continue
    }
    if (!need || need.source === 'owner') {
      owed.push({ kind: 'figure', caption: img.caption, shows: need?.shows ?? img.alt, required: need?.required ?? true, dummy: need?.dummy, noFaces: need?.noFaces, where: need?.file ?? `${APP}/public/images/`, slot })
    } else come.push(comeOf(need))
  }
  // Figures the body does not hold yet (a draft's, or a shot not placed).
  for (const n of needs) {
    if (seen.has(n)) continue
    if (n.supplied) {
      if (n.source === 'repo' && !n.checked) owed.push({ kind: 'check', what: n.name.toLowerCase(), where: n.file })
      continue
    }
    const slot = n.slot ?? n.name.toLowerCase()
    if (n.source === 'owner') owed.push({ kind: 'figure', caption: n.caption ?? n.name, shows: n.shows, required: n.required, dummy: n.dummy, noFaces: n.noFaces, where: n.file, slot })
    else come.push({ ...comeOf(n), slot })
  }
  if (!cover) come.push({ kind: 'cover', what: 'cover', state: 'waiting', slot: 'cover' })
  // f-14: a Draft is the writer's until the owner has read it: that reading is owed, so it stays a Draft (never Ready) until she marks it.
  if (s.status === 'draft' && body) owed.push({ kind: 'check', what: 'the writer’s draft: read it, then mark it or send corrections', where: ev?.body ?? `${APP}/src/content/drafts/${s.slug}.ts` })

  // R1, as the owner settled it (2026-12-10): an experiment goes public with "recording to come" until its recording exists. A missing
  // recording is never owed and never holds a case study back; with neither a live link nor a planned recording it is listed to come.
  const recordingPlanned = come.some((c) => c.kind === 'recording') || !!rec?.file
  if (isVibe && !vibe[s.slug]?.live && !recordingPlanned) come.push({ kind: 'recording', what: 'Recording', state: 'planned', slot: 'recording' })

  // Words (C-02 R1, R2), counted from the body. No reading time (owner 2026-12-10).
  let words: number | null = null
  const where = ev?.body ?? `${APP}/src/content/studies/${s.slug}.ts`
  if (!body) owed.push({ kind: 'words-none', where })
  else {
    words = countBody(body.sections, !!cover).words
    if (words < WORDS.min) owed.push({ kind: 'words-under', words, cut: 0, where })
    if (words > WORDS.max) owed.push({ kind: 'words-over', words, cut: words - WORDS.max, where })
  }

  const left = toSettle.filter((f) => f.leftOutOf.split(/,\s*/).includes(String(ord))).map((f) => ({ id: f.id, fact: f.fact }))
  return finish({ study: s, ord, status: 'draft', marked: s.status === 'published', wasPublic: false, hasBody: !!body, words, owed, blocking: 0, come, left, cover })
}

/** Status from the content (R2): marked or not, and whether anything still holds it back. */
function finish(r: Row): Row {
  const blocking = r.owed.filter(blocks).length
  const status: Status = r.marked ? (blocking ? 'held' : 'published') : blocking ? 'draft' : 'ready'
  // A Held case study with a written body was public before it began to owe (its old address now answers Not found).
  return { ...r, blocking, status, wasPublic: status === 'held' && r.hasBody }
}

const byNeed = (a: Row, b: Row) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) || a.ord - b.ord

/**
 * Sample states (`?state=`), to see the states the real content does not show today. Never linked; each says on the page that it is a
 * sample. clear: everything owed is supplied. mixed: one case study Ready (all supplied, not marked) and one Held (its recording placed
 * but not checked, R1a). empty: no case studies.
 */
export type SampleState = 'clear' | 'mixed' | 'empty'
export const sampleState = (v: string | null): SampleState | null => (v === 'clear' || v === 'mixed' || v === 'empty' ? v : null)

function supplyAll(r: Row): Row {
  return finish({ ...r, owed: [], words: r.words ?? 742, hasBody: true })
}

export function ownerRows(state: SampleState | null = null): Row[] {
  if (state === 'empty') return []
  let rows = studies.map(deriveRow)
  if (state === 'clear') rows = rows.map(supplyAll)
  if (state === 'mixed') {
    rows = rows.map((r) => {
      if (r.study.slug === 'this-portfolio') return supplyAll(r)
      if (r.study.slug === 'nrv-knowledge') {
        const rec = evidence['nrv-knowledge'].needs.find((n) => n.slot === 'recording')!
        return finish({ ...r, come: r.come.filter((c) => c.kind !== 'recording'), owed: [{ kind: 'check', what: 'the recording', where: rec.file }, ...r.owed] })
      }
      return r
    })
  }
  return rows.sort(byNeed)
}

export const isNeeding = (r: Row) => r.status === 'draft' || r.status === 'held'

// ---------- Facts (R6: the facts list, shown, never decided here) ----------

/** "3, 4, project page, About": case study numbers become their titles; the other pages stay as written. */
export function pagesOf(leftOutOf: string): string[] {
  return leftOutOf.split(/,\s*/).filter(Boolean).map((p) => {
    const slug = Object.keys(evidence).find((k) => String(evidence[k].ord) === p)
    return slug ? studies.find((s) => s.slug === slug)?.title ?? p : p
  })
}

export function factsToSettle(state: string | null) {
  if (state === 'settled') return []
  return toSettle.map((f) => ({ ...f, values: found[f.id] ?? [], pages: pagesOf(f.leftOutOf) }))
}

export function settledFacts() {
  return settled.map((f) => ({ ...f, asOf: f.asOf ?? (asOfNotGiven.includes(f.id) ? 'none' : 'na') }))
}
