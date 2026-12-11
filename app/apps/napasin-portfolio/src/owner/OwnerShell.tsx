import { useEffect, type ReactNode } from 'react'
import { AppShell } from '@astryxdesign/core/AppShell'
import { Badge } from '@astryxdesign/core/Badge'
import { Banner } from '@astryxdesign/core/Banner'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import { Link } from '@astryxdesign/core/Link'
import { TopNav, TopNavHeading } from '@astryxdesign/core/TopNav'
import { astryxOverrides, t } from '~/content/copy'
import { ThemeDot } from '~/pages/play'
import { t6, type C06Key } from './copy'
import type { Status } from './model'
import './owner.css'

/**
 * R4: the owner view is not linked, not in search and not in the public build. Every owner screen says so to robots
 * (C06.page.robots) and takes the tab title it is given; both are put back when the screen closes.
 */
export function useOwnerPage(title: string) {
  useEffect(() => {
    const before = document.title
    document.title = title
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = t6('C06.page.robots')
    document.head.appendChild(meta)
    return () => {
      document.title = before
      meta.remove()
    }
  }, [title])
}

/** Astryx's own strings in the owner view: the skip link goes to the list (C06.link.skip); a row's toggle says what it opens. */
export const ownerOverrides = {
  en: {
    ...astryxOverrides.en,
    '@astryx.appShell.skipToContent': t6('C06.link.skip'),
    '@astryx.tableRowExpansion.expandRow': t6('C06.row.open'),
    '@astryx.tableRowExpansion.collapseRow': t6('C06.row.close'),
    '@astryx.tableRowExpansion.expandRowNamed': t6('C06.row.expand', { title: '{label}' }),
    '@astryx.tableRowExpansion.collapseRowNamed': t6('C06.row.collapse', { title: '{label}' }),
  },
}

export function OwnerI18n({ children }: { children: ReactNode }) {
  return <InternationalizationProvider locale="en" overrides={ownerOverrides}>{children}</InternationalizationProvider>
}

/**
 * The owner view's frame: Astryx AppShell with a top nav that holds the name (not a link: the way out is "Home" on each screen) and the
 * theme dot; no public nav and no contact band, since this is a working page for one person. On the ground, like the site.
 */
export function OwnerShell({ title, children }: { title: string; children: ReactNode }) {
  useOwnerPage(title)
  return (
    <OwnerI18n>
      <AppShell
        height="auto"
        variant="surface"
        topNav={<TopNav label={t6('C06.list.label')} heading={<TopNavHeading heading={t('C00.shell.brand')} />} endContent={<ThemeDot />} />}
      >
        {children}
      </AppShell>
    </OwnerI18n>
  )
}

/**
 * Status colours (R5: the same wherever a status shows). Badge's own colours, by what the owner does next: Held is the one that needs
 * her now (warning: marked, but something is owed), Draft is still being made (neutral), Ready waits for her mark (info), Published
 * is on the site (success).
 */
const STATUS_BADGE: Record<Status, 'warning' | 'neutral' | 'info' | 'success'> = { held: 'warning', draft: 'neutral', ready: 'info', published: 'success' }
export const statusName = (s: Status) => t6(`C06.status.${s}` as C06Key)
export const statusMeans = (s: Status) => t6(`C06.status.${s}.means` as C06Key)
export function StatusBadge({ status }: { status: Status }) {
  return <Badge variant={STATUS_BADGE[status]} label={statusName(status)} />
}

/** A sample state (`?state=`) says so at the top, with the way back to the real content. */
export function SampleBanner({ back }: { back: string }) {
  return (
    <Banner
      status="info"
      title={t6('C06.state.sample')}
      collapsible={false}
      endContent={<Link href={back} hasUnderline color="primary">{t6('C06.state.real')}</Link>}
    />
  )
}

/** The address of the owner list with its filter, open rows and sample state kept (Preview and Facts lead back to it). */
export function listHref({ needs, open, state }: { needs?: boolean; open?: string[]; state?: string | null }) {
  const q = new URLSearchParams()
  if (needs) q.set('needs', '1')
  if (open?.length) q.set('open', open.join(','))
  if (state) q.set('state', state)
  const s = q.toString()
  return `#/owner${s ? `?${s}` : ''}`
}
