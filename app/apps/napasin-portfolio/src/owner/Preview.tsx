import { useEffect, useMemo } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Banner } from '@astryxdesign/core/Banner'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { Heading } from '@astryxdesign/core/Heading'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Link } from '@astryxdesign/core/Link'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { CaseStudy } from '~/pages/Case'
import { FieldPage, Page, Shell, ShellBannerContext } from '~/pages/Shell'
import { Cover, Figure, SlotMarkContext, TagBadges } from '~/pages/shared'
import { t6, t6n } from './copy'
import { blocks, ownerRows, type Owed, type Row, type SampleState } from './model'
import { listHref, OwnerI18n, OwnerShell, statusName } from './OwnerShell'

/** The marks on the image slots of a preview: what the owner must make, and what comes from the team (R3: only Preview marks them). */
function useSlotMarks(r: Row) {
  return useMemo(() => {
    const slotsOf = (list: Owed[]) => new Set(list.flatMap((o) => (o.kind === 'figure' && o.slot ? [o.slot.toLowerCase()] : [])))
    // The same rule as the list: owed is what holds the case study back; an optional figure is marked as optional, not owed.
    const owed = slotsOf(r.owed.filter(blocks))
    const optional = slotsOf(r.owed.filter((o) => !blocks(o)))
    const come = new Set(r.come.flatMap((c) => (c.slot ? [c.slot.toLowerCase()] : [])))
    return (what: string) => {
      const w = what.toLowerCase()
      if (owed.has(w)) return { node: <Badge variant="warning" label={t6('C06.preview.mark.owed')} />, aria: t6('C06.preview.mark.aria.owed', { 'what it shows': what }) }
      if (optional.has(w)) return { node: <Badge variant="neutral" label={t6('C06.preview.mark.optional')} />, aria: t6('C06.preview.mark.aria.optional', { 'what it shows': what }) }
      if (come.has(w)) return { node: <Badge variant="neutral" label={t6('C06.preview.mark.come')} />, aria: t6('C06.preview.mark.aria.come', { 'what it shows': what }) }
      return null
    }
  }, [r])
}

/**
 * The preview bar (C-06 step 4): Astryx Banner in AppShell's banner slot, above the site's own nav, so it stays at the top of the page
 * it previews. It says the page is not public, how much is owed and the status, leads back to the list as it was left, and lists the
 * facts this page leaves out until they are settled (the case study has no mark of its own at the spot).
 */
function PreviewBar({ r, back }: { r: Row; back: string }) {
  const owedByYou = r.blocking
  return (
    <OwnerI18n>
      <Banner
        status="warning"
        container="section"
        collapsible={false}
        title={t6('C06.preview.bar')}
        description={[owedByYou ? t6n('C06.preview.owed', owedByYou) : t6('C06.preview.owed.none'), t6('C06.preview.status', { status: statusName(r.status) })].join(' · ')}
        endContent={<Link href={back} hasUnderline color="inherit">{t6('C06.preview.back')}</Link>}
      >
        {r.left.length > 0 && (
          <VStack gap={1}>
            {r.left.map((f) => <Text key={f.id} type="supporting">{t6('C06.preview.left', { fact: f.fact })}</Text>)}
          </VStack>
        )}
      </Banner>
    </OwnerI18n>
  )
}

/** A case study with no body yet: its head, its cover, the body's place saying the words are not written, and its image slots. */
function DraftPage({ r }: { r: Row }) {
  const slots = r.owed.flatMap((o) => (o.kind === 'figure' ? [o] : []))
  const comeSlots = r.come.filter((c) => c.kind !== 'cover')
  return (
    <Shell screen="case" title={r.study.title}>
      <FieldPage label={t('C02.case.head.label')}>
        <div className="np-grid np-head">
          <VStack gap={4} className="np-title">
            <HStack gap={4} vAlign="center" wrap="wrap">
              <TagBadges tags={r.study.tags} />
            </HStack>
            <VStack gap={3}>
              <Heading level={1} type="display-1" textWrap="balance" color="accent">{r.study.title}</Heading>
              <Text type="note" color="secondary">{t('C02.case.author')}</Text>
            </VStack>
          </VStack>
        </div>
      </FieldPage>
      <Page>
        <div className="np-grid np-case">
          <VStack gap={10} className="np-wide">
            <Cover image={r.cover} priority />
            <EmptyState headingLevel={2} title={t6('C06.preview.words')} />
            {slots.map((o, i) => (
              <Figure key={`o${i}`} image={{ src: '', ratio: 16 / 10, alt: o.caption, caption: o.caption, slot: o.slot }} maxWidth={640} />
            ))}
            {comeSlots.map((c, i) => (
              <Figure key={`c${i}`} image={{ src: '', ratio: 16 / 10, alt: c.what, caption: c.what, slot: c.slot }} maxWidth={640} />
            ))}
          </VStack>
        </div>
      </Page>
    </Shell>
  )
}

/** Preview (C-06 step 4): the case study as the public would see it, marked. Unknown slug: this view's own message, inside the owner view. */
export function OwnerPreview({ slug, params }: { slug: string; params: URLSearchParams }) {
  const state = params.get('state') as SampleState | null
  const r = useMemo(() => ownerRows(state).find((x) => x.study.slug === slug), [slug, state])
  const back = listHref({ needs: params.get('needs') === '1', open: (params.get('open') ?? '').split(',').filter(Boolean), state })
  if (!r) return <PreviewNotFound back={back} />
  return <PreviewOf r={r} back={back} />
}

function PreviewOf({ r, back }: { r: Row; back: string }) {
  const marks = useSlotMarks(r)
  const title = t6('C06.page.title.preview', { title: r.study.title })
  // The public page sets its own tab title in its frame; the owner's title and the robots line go on after it.
  useEffect(() => {
    document.title = title
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = t6('C06.page.robots')
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [title])
  const study = { ...r.study, cover: r.cover }
  return (
    <ShellBannerContext.Provider value={<PreviewBar r={r} back={back} />}>
      <SlotMarkContext.Provider value={marks}>
        {r.hasBody ? <CaseStudy key={r.study.slug} study={study} /> : <DraftPage r={r} />}
      </SlotMarkContext.Provider>
    </ShellBannerContext.Provider>
  )
}

function PreviewNotFound({ back }: { back: string }) {
  return (
    <OwnerShell title={t6('C06.page.title')}>
      <Page paddingBlock={10}>
        <EmptyState
          headingLevel={1}
          title={t6('C06.preview.notfound.title')}
          description={t6('C06.preview.notfound.line')}
          actions={<Button variant="secondary" label={t6('C06.preview.back')} href={back} />}
        />
      </Page>
    </OwnerShell>
  )
}
