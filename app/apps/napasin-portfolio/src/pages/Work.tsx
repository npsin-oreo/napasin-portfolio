import { useRef } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { Heading } from '@astryxdesign/core/Heading'
import { Selector } from '@astryxdesign/core/Selector'
import { VStack } from '@astryxdesign/core/Stack'
import { Tab, TabList } from '@astryxdesign/core/TabList'
import { Text } from '@astryxdesign/core/Text'
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { t } from '~/content/copy'
import { filterTags, publicStudies, tagById } from '~/content/site'
import { tileLabel } from './Home'
import { useMasonry } from './play'
import { parseHash, scrollToContact, useHash, useIsPhone, usePageDescription } from './shared'
import { Page, Shell } from './Shell'
import { ownRatio, WorkTile } from './parts'

const href = (tag: string | null) => (tag ? `#/work?tag=${tag}` : '#/work')
const nn = (n: number) => String(n).padStart(2, '0')

/**
 * Work index, from Astryx's mixed-gallery template (owner 2026-12-10): a header (VStack gap 2) over the gallery (VStack gap 6), the
 * gallery a masonry of three columns at a 12px gutter that drops to one column when its container is 720px or less, tiles in
 * AspectRatio frames at the picture's own ratio with the theme's element radius, each captioned (title and three tags). The first
 * work spans two columns, as the template's hero does. Adapted: the page's 1360 frame and dark ground, the header as the site's
 * three-part line and the big lower-case word, the tag filter between header and gallery (TabList, a Selector on a phone; the tag
 * lives in the address), the cursor label and the slow zoom on hover. States: filtered, no results (an unknown tag or one with nothing
 * public: the filter on All), none public (the filter hidden).
 */
export function Work({ tag }: { tag: string | null }) {
  const isPhone = useIsPhone()
  // `?preview=none`: the state "none public" with today's content (a preview for the review only; nothing links to it).
  const all = parseHash(useHash()).params.get('preview') === 'none' ? [] : publicStudies
  const tags = all.length ? filterTags() : []
  const known = tag ? tags.find((x) => x.id === tag) : null
  const items = known ? all.filter((s) => s.tags.includes(known.id)) : all
  const unknownLabel = tag ? tagById(tag)?.label ?? tag : ''
  const go = (v: string | null) => { window.location.hash = href(v && v !== 'all' ? v : null).slice(1) }
  const grid = useRef<HTMLDivElement>(null)
  useMasonry(grid, [tag, isPhone, all.length])
  usePageDescription(t('C01.work.page.description'))

  return (
    <Shell screen={tag === 'vibe-coding' ? 'experiments' : 'work'} title={known ? known.label : t('C01.work.page.title')}>
      <Page gap={6}>
        <VStack gap={2}>
          <div className="np-grid np-trio">
            <Text type="note" color="secondary">{t('C01.work.label')}</Text>
            {all.length > 0 && (
              <Text type="large" color="secondary">{t(known?.id === 'vibe-coding' ? 'C01.work.line.vibe' : 'C01.work.line')}</Text>
            )}
            {all.length > 0 && (
              <Text type="note" color="secondary" hasTabularNumbers>
                {known
                  ? t('C01.work.count.filtered', { nn: nn(items.length), total: nn(all.length) })
                  : t('C01.work.count', { nn: nn(tag ? 0 : items.length) })}
              </Text>
            )}
          </div>
          <Heading level={1} type="display-1">{known ? known.label.toLowerCase() : t('C01.work.title')}</Heading>
        </VStack>
        <VisuallyHidden role="status" aria-live="polite">
          {all.length > 0 && (!tag || known) ? t('C01.work.status', { n: items.length, total: all.length }) : ''}
        </VisuallyHidden>
        {all.length > 0 && (isPhone ? (
          <Selector
            label={t('C01.work.select.label')}
            value={known ? known.id : 'all'}
            onChange={(v) => go(v)}
            options={[
              { value: 'all', label: t('C01.work.select.all', { n: all.length }) },
              { type: 'section' as const, title: t('C01.work.select.discipline'), options: tags.filter((x) => x.kind === 'discipline').map((x) => ({ value: x.id, label: t('C01.work.select.option', { tag: x.label, n: x.count }) })) },
              { type: 'section' as const, title: t('C01.work.select.domain'), options: tags.filter((x) => x.kind === 'domain').map((x) => ({ value: x.id, label: t('C01.work.select.option', { tag: x.label, n: x.count }) })) },
            ]}
            width="100%"
          />
        ) : (
          <TabList value={known ? known.id : 'all'} onChange={(v) => go(v)} size="sm" aria-label={t('C01.work.filter.aria')}>
            <Tab value="all" label={t('C01.work.filter.all')} href={href(null)} />
            {tags.map((x) => (
              <Tab key={x.id} value={x.id} label={x.label} href={href(x.id)} />
            ))}
          </TabList>
        ))}

        {all.length === 0 ? (
          <EmptyState
            headingLevel={2}
            title={t('C01.work.none.title')}
            description={t('C01.work.none.line')}
            actions={<Button variant="secondary" label={t('C00.notfound.contact')} onClick={scrollToContact} />}
          />
        ) : tag && !known ? (
          <EmptyState
            headingLevel={2}
            title={t('C01.work.noresults.title', { tag: unknownLabel })}
            description={t('C01.work.noresults.line')}
            actions={<Button variant="secondary" label={t('C01.work.noresults.action')} href={href(null)} />}
          />
        ) : (
          <div className="np-gallery">
            <div className={items.length === 4 || items.length === 2 ? 'np-masonry np-masonry--pairs' : 'np-masonry'} ref={grid}>
              {items.map((s, i) => (
                <div key={s.slug} className={i === 0 && (items.length === 3 || items.length > 4) ? 'np-masonry-lead' : undefined}>
                  <WorkTile s={s} ratio={ownRatio(s)} headingLevel={2} label={tileLabel(s, 'C01.work.tile.aria')} />
                </div>
              ))}
            </div>
          </div>
        )}
      </Page>
    </Shell>
  )
}
