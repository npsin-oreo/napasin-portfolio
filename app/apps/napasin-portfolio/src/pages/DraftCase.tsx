import type { ReactNode } from 'react'
import { Banner } from '@astryxdesign/core/Banner'
import { Link } from '@astryxdesign/core/Link'
import { draftStudy } from '~/content/drafts'
import { OwnerI18n } from '~/owner/OwnerShell'
import { t6 } from '~/owner/copy'
import { CaseStudy } from './Case'
import { useIsPhone } from './shared'
import { ShellBannerContext } from './Shell'

/**
 * f-14: a Draft read as the real case study page (#/case/<draft-slug>), in the prototype build only (main.tsx folds this chunk out of
 * the public build). The page is the one template every case study uses; a warning Banner in AppShell's banner slot says at the top, on
 * every screen of it, that it is a draft and not public, with the way back to the owner view. Any other slug: `notFound`.
 */
export function DraftCase({ slug, figure, notFound }: { slug: string; figure?: number; notFound: ReactNode }) {
  const study = draftStudy(slug)
  // At 390 the band keeps its title and the way back; the line beside them would wrap into a narrow column.
  const isPhone = useIsPhone()
  if (!study) return <>{notFound}</>
  const bar = (
    <OwnerI18n>
      <Banner
        status="warning"
        container="section"
        collapsible={false}
        title={t6('C06.draft.bar')}
        description={isPhone ? undefined : t6('C06.draft.line')}
        endContent={<Link href={`#/owner?open=${slug}`} hasUnderline color="inherit">{t6('C06.draft.back')}</Link>}
      />
    </OwnerI18n>
  )
  return (
    <ShellBannerContext.Provider value={bar}>
      <CaseStudy key={slug} study={study} figure={figure} />
    </ShellBannerContext.Provider>
  )
}
