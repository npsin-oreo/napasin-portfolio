// The one source of every date, number, role and team line (C-00 R2, AC-09), copied from design/board.md -> Facts. Pages read a fact
// by its id; they never retype it. A fact to settle has no value here on purpose: a page that needs it leaves its line out (the label
// goes with the value, no dash, no "TBC"), and the owner view lists where. A value that is not in this file is not shown anywhere.

export type FactId =
  | 'F-13' | 'F-15' | 'F-16' | 'F-17' | 'F-18' | 'F-19' | 'F-20' | 'F-21' | 'F-22' | 'F-23' | 'F-24' | 'F-25' | 'F-26' | 'F-27'
  | 'F-28' | 'F-30' | 'F-32'
  // To settle (owner): ids only, no value.
  | 'F-01' | 'F-02' | 'F-03' | 'F-04' | 'F-05' | 'F-06' | 'F-07' | 'F-08' | 'F-09' | 'F-10' | 'F-11' | 'F-12' | 'F-14'
  | 'F-31' | 'F-34'

export type Fact = { id: FactId; fact: string; value: string; source: string; asOf?: string }

/** Settled: shown as written. */
export const settled: Fact[] = [
  { id: 'F-13', fact: 'Name, title on the site, place', value: 'Napasin Intarayotha · Product & Service Designer · Bangkok, Thailand', source: 'old site, Figma home' },
  { id: 'F-15', fact: 'Job: Looloo Technology', value: '2022 to present · Bangkok', source: 'old résumé, Figma (agree)' },
  { id: 'F-16', fact: 'Job: JC&CO Communications', value: 'Graphic Designer · 2020 to 2022 · Bangkok', source: 'old résumé, Figma (agree)' },
  { id: 'F-17', fact: 'Job: Workprint Studio', value: 'Packaging Designer · 2019 to 2020 · Bangkok', source: 'old résumé, Figma (agree)' },
  { id: 'F-18', fact: 'Education and courses', value: 'B.A. Communications Art & Design, KMITL; Advanced Design System "One-to-Many" (Day-1 Academy); AI Design System Bootcamp (Design Lasyyy)', source: 'old résumé, Figma (agree)' },
  { id: 'F-19', fact: 'Languages', value: 'Thai (native) · English (professional working proficiency)', source: 'old résumé' },
  { id: 'F-20', fact: 'KindMore: my role', value: 'End-to-end Product & Service Designer, solo designer on the team; owned LINE OA, the clinic HIS, the PresScribe integration; led the service blueprint', source: 'old KindMore case' },
  { id: 'F-21', fact: 'KindMore: team', value: 'PM, 4 engineers, QA, consulting doctors; layout, ops and measurement with the wider team', source: 'old KindMore case' },
  { id: 'F-22', fact: 'PresScribe: my role', value: 'End-to-end Product & Service Designer, solo designer; owned all UX and UI, the design system, note formats and ICD-10 flow, integration UX', source: 'old PresScribe case' },
  { id: 'F-23', fact: 'PresScribe: team', value: 'PM, ML engineers, QA, consulting doctors', source: 'old PresScribe case' },
  { id: 'F-24', fact: 'PresScribe: reach', value: '30,000+ cases documented · 40+ hospitals · App Store and Google Play', source: 'old site, Figma §3; owner 2026-12-09' },
  { id: 'F-25', fact: 'Virtual Agent: my role', value: 'Product and brand designer, solo; features scoped by PM; the agent itself owned by ML', source: 'old Virtual Agent case' },
  { id: 'F-26', fact: 'Virtual Agent: team', value: 'PM (feature requirements), BD (business case), ML (voice, intents, latency)', source: 'old Virtual Agent case' },
  { id: 'F-27', fact: 'Virtual Agent: stage', value: 'POC piloted with enterprise trial clients; MVP redesign in development', source: 'old Virtual Agent case' },
  { id: 'F-28', fact: 'idea-to-release', value: 'open source (MIT), a Claude Code plugin; 26 skills, 8 agents, 6 commands, 6 gates', source: 'old idea-to-release case, old résumé' },
  { id: 'F-30', fact: 'Current job title at Looloo', value: 'UXUI Designer', source: 'owner 2026-12-10' },
  { id: 'F-32', fact: 'KindMore: clinic staffing', value: '2 staff and 1 doctor run the clinic', source: 'Figma §1; old research' },
]

/** To settle (owner): left out of every public page until the owner picks a value; then the fact moves up with its date. */
export const toSettle: { id: FactId; fact: string; leftOutOf: string }[] = [
  { id: 'F-01', fact: 'PresScribe dates', leftOutOf: '3, 4, project page, About' },
  { id: 'F-02', fact: 'KindMore dates', leftOutOf: '1, 2, project page, About' },
  { id: 'F-03', fact: 'Virtual Agent operators', leftOutOf: '6' },
  { id: 'F-04', fact: 'Virtual Agent dates', leftOutOf: '6, 10, 12' },
  { id: 'F-05', fact: 'KindMore registration speed', leftOutOf: '1' },
  { id: 'F-06', fact: 'PresScribe documentation time', leftOutOf: '3, About' },
  { id: 'F-07', fact: 'Design-system pipeline speed', leftOutOf: 'About' },
  { id: 'F-08', fact: 'Years in healthcare AI', leftOutOf: 'About, Services' },
  { id: 'F-09', fact: 'KindMore visit time', leftOutOf: '1, 2' },
  { id: 'F-10', fact: 'KindMore numbers', leftOutOf: '1, About' },
  { id: 'F-11', fact: 'Virtual Agent pilot clients', leftOutOf: '6, About' },
  { id: 'F-12', fact: 'Atelier size and checks', leftOutOf: '7, 13, How I work §2' },
  { id: 'F-14', fact: 'Years designing', leftOutOf: 'About, Services, résumé summary' },
  { id: 'F-31', fact: 'Nurse Note: how far it went', leftOutOf: '4' },
  { id: 'F-34', fact: 'Symptom Checker: its project', leftOutOf: '5, résumé selected projects' },
]

/** The value of a settled fact, or null when it is still to settle: the caller leaves its line out. */
export function fact(id: FactId): string | null {
  return settled.find((f) => f.id === id)?.value ?? null
}
/** One part of a fact written "a · b · c". */
export const factPart = (id: FactId, i: number) => fact(id)?.split(' · ')[i] ?? null

// ---------- For the owner view (C-06): the values found for each fact to settle, and where each was found (board.md -> Facts) ----------
// No public page reads these: a fact to settle stays out of every page until the owner picks one value and moves it up to `settled`.

/** One value found for a fact to settle. `source` is "old site", "your Figma file", or the page or file it came from. */
export type Found = { value: string; source: string }
export const found: Partial<Record<FactId, Found[]>> = {
  'F-01': [{ value: '2022 →', source: 'old site: work index and About; your Figma file: About' }, { value: 'Mid 2024 → early 2025 release', source: 'old site: the PresScribe case' }],
  'F-02': [{ value: '2023 →', source: 'old site: About' }, { value: '2025-26', source: 'old site: work index' }, { value: 'Sep 2025 → Mar 2026 opening', source: 'old site: the KindMore case' }],
  'F-03': [{ value: 'six kinds of operator; six product areas', source: 'old site: the Virtual Agent case, its titles' }, { value: 'five roles', source: 'old site: the Virtual Agent case, the table under those titles' }],
  'F-04': [{ value: '2023 →', source: 'old site: work index' }],
  'F-05': [{ value: '~30% faster than the clinics we surveyed (no method given)', source: 'old site: the KindMore case' }],
  'F-06': [{ value: '30-40% less per case', source: 'old site: the PresScribe case' }, { value: 'down a third', source: 'old site: work index' }, { value: '40% time saved per case', source: 'your Figma file: case 3' }],
  'F-07': [{ value: '~40% faster', source: 'old site: résumé and the design-system case' }],
  'F-08': [{ value: '4 years', source: 'old site: About; your Figma file: About' }, { value: 'PresScribe from mid 2024', source: 'old site: the PresScribe case' }],
  'F-09': [{ value: '~20 min door to door', source: 'old site; your Figma file' }, { value: '21 min across five stages', source: 'old site' }, { value: '21 min across four stages: registration ~3, wait ~5, consult ~8, payment and pharmacy ~5', source: 'your Figma file' }, { value: 'consult ~8 min, nearly 40%', source: 'old site; your Figma file' }],
  'F-10': [{ value: '800+ visits a month, 500+ new patients, 5.0★ from 170+ reviews, four months at 100%', source: 'old site' }, { value: 'the first three, and nearly a quarter of reviewers mentioned speed', source: 'your Figma file' }],
  'F-11': [{ value: 'insurance and banking', source: 'old site: the Virtual Agent case' }, { value: 'insurance, banking, finance', source: 'old site: résumé' }],
  'F-12': [{ value: '7 agents and 2 checks', source: 'the brief of this site' }, { value: 'three owner checks', source: 'the workflow itself' }, { value: '10 gates that recalculate everything themselves', source: 'your Figma file: How I work' }, { value: '8 roles and 6 gates', source: 'old site: idea-to-release' }],
  'F-14': [{ value: '7', source: 'old site: résumé, About, Services; your Figma file: About (“Seven years in”)' }, { value: '8', source: 'your Figma file: About (“8 years designing”)' }],
  'F-31': [{ value: 'wireframes tested with real nurses; a few days of prototyping bought the clarity to stop', source: 'old site: the Nurse Note case' }, { value: 'a prototype and a new workflow centred on continuity', source: 'your Figma file: case 4' }],
  'F-34': [{ value: 'none found; not KindMore (you, 2026-12-09)', source: 'your Figma file: case 5 names no project' }],
}

/** Settled facts whose source gives no date though one would mean something ("Not given"); every other settled fact has no as-of ("n/a"). */
export const asOfNotGiven: FactId[] = ['F-13', 'F-15', 'F-24', 'F-27', 'F-28', 'F-32']
