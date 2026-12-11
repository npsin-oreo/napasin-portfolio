// Every public case study's body, by slug (f-12: out of site.ts, so it loads with the case study page and not with home). One file per body
// in ./studies, named by its slug; site.ts reads the same file names to know which studies have a body.
import type { CaseBody } from './site'

const files = import.meta.glob<Record<string, CaseBody>>('./studies/*.ts', { eager: true })
export const bodies: Record<string, CaseBody> = Object.fromEntries(
  Object.values(files).flatMap((m) => Object.values(m)).filter((b): b is CaseBody => typeof b === 'object' && b !== null && 'sections' in b).map((b) => [b.slug, b]),
)
