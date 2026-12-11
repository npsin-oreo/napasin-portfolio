import { useState } from 'react'
import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Badge } from '@astryxdesign/core/Badge'
import { Carousel } from '@astryxdesign/core/Carousel'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { career, filterTags, person, publicStudies, type Study } from '~/content/site'
import { caseHref, Cover, parseHash, TAG_COLOUR, TagBadges, tagLabels, useHash, useIsPhone } from './shared'
import { useColorMode } from './play'
import { Page, Shell } from './Shell'
import { ownRatio, WorkTile } from './parts'

const portrait = `${import.meta.env.BASE_URL}images/me/napasin-portrait-240.jpg`
const nn = (n: number) => String(n).padStart(2, '0')
/** A tile's accessible name (C01.home.tile.aria, C01.work.tile.aria): the title, then its three tags. */
export const tileLabel = (s: Study, key: 'C01.home.tile.aria' | 'C01.work.tile.aria' = 'C01.home.tile.aria') => t(key, { title: s.title, tags: tagLabels(s).join(', ') })

/**
 * The public works and experiments of home in the owner's order (R4). `?preview=few` and `?preview=none` show the states "few" and
 * "none public" with the content as it is today (a preview for the review only; nothing links to it).
 */
export function useHomeLists() {
  const preview = parseHash(useHash()).params.get('preview')
  const works = publicStudies.filter((s) => s.group === 'works')
  const experiments = publicStudies.filter((s) => s.group === 'experiments')
  if (preview === 'none') return { works: [], experiments: [] }
  if (preview === 'few') return { works: works.slice(0, 2), experiments: experiments.slice(0, 1) }
  return { works, experiments }
}

/**
 * Home. Starts from Astryx's side-gallery template (a copy column held against pictures, off-balance), adapted after Vucko: the line on
 * eight columns, the portrait and the few facts on three; then the works as a strip of covers of one height, four across at 1440
 * ("(scroll)" at 390); then the experiments on the dark ground (owner 2026-12-10: cobalt on home is the contact band only) as big words
 * (the word in hand lime, the rest soft) with the picture slot beside following the word; the tags on one three-part line.
 * Grid: hierarchical, the line over one strip. A section with nothing public is left out with its label (state "few").
 */
export function Home() {
  const { works, experiments } = useHomeLists()
  const now = career[0]
  const isPhone = useIsPhone()
  const tags = filterTags()
  return (
    <Shell screen="home">
      <Page gap={8}>
        <div className="np-grid np-hero">
          <VStack gap={5} className="np-hero-line">
            <Text type="note" color="secondary">{t('C01.home.label')}</Text>
            <Heading level={1} type="display-1" textWrap="balance">{t('C01.home.intro')}</Heading>
          </VStack>
          <VStack gap={4} className="np-hero-side">
            {/* f-14 (H-2, H-3): the portrait beside status, now and level, one row at both widths, so the column ends near the line's
                last line and the works strip reaches the first screen at 390. */}
            <HStack gap={4} vAlign="start">
              <VStack width={isPhone ? 72 : 88} className="np-hero-portrait">
                <AspectRatio ratio={4 / 5} fit="cover" className="np-frame">
                  <img src={portrait} alt={t('C01.home.portrait.alt')} decoding="async" />
                </AspectRatio>
              </VStack>
              <VStack gap={1}>
                <HStack gap={2} vAlign="center">
                  <StatusDot variant="accent" label={person.status} />
                  <Text type="note">{person.status}</Text>
                </HStack>
                <Text type="note" color="secondary">{t('C01.home.now', { role: now.role ?? '', org: now.org, since: now.years.match(/\d{4}/)?.[0] ?? now.years })}</Text>
                {/* H2 (UX): level and span in the first screen. */}
                <Text type="note" color="secondary">{t('C01.home.level')}</Text>
              </VStack>
            </HStack>
            <Text color="secondary">{t('C01.home.sentence')}</Text>
            <HStack gap={5} wrap="wrap">
              <Link href="#/about" hasUnderline color="primary" className="np-hit">{t('C01.home.link.about')}</Link>
              <Link href="#/services" hasUnderline color="primary" className="np-hit">{t('C01.home.link.services')}</Link>
            </HStack>
          </VStack>
        </div>

        {works.length > 0 && (
          <VStack gap={4} as="section" aria-labelledby="np-works">
            {/* f-14 (H-1): the label alone; PresScribe's result is said once, on its own tile. */}
            <Text as="h2" id="np-works" type="note" color="secondary">{t('C01.home.works.label', { nn: nn(works.length) })}</Text>
            {/* H3 (UI): no arrows at 390, where "(scroll)" says it and the arrow sat on the first cover. */}
            <Carousel label={t('C01.home.works.aria')} gap={4} hasEdgeFade={false} hasButtons={!isPhone} className="np-strip">
              {works.map((s) => (
                <VStack key={s.slug} vAlign="start" className="np-strip-item">
                  <WorkTile s={s} ratio={ownRatio(s)} reveal={false} label={tileLabel(s)} result={s.slug === 'presscribe-clinical-notes' ? t('C01.home.tile.result') : undefined} />
                </VStack>
              ))}
            </Carousel>
            <HStack hAlign="between">
              <Link href="#/work" hasUnderline color="primary" className="np-hit">{t('C01.home.works.all')}</Link>
              {isPhone && works.length > 1 && <Text type="note" color="secondary">{t('C01.home.works.scroll')}</Text>}
            </HStack>
          </VStack>
        )}
      </Page>

      {experiments.length > 0 && <Experiments items={experiments} />}

      {(works.length > 0 || experiments.length > 0) && tags.length > 0 && (
        <Page paddingBlock={10}>
          <div className="np-grid np-trio np-reveal" role="navigation" aria-label={t('C01.home.tags.aria')}>
            <Text type="note" color="secondary">{t('C01.home.tags.label')}</Text>
            {/* The same Badges as the tiles' tags; a Badge is read-only, so each sits inside its own Link (Badge's guidance). */}
            {/* 12px between tag links (T1), so their 44px touch targets do not overlap. */}
            <HStack gap={3} wrap="wrap" vAlign="center">
              {tags.map((tag) => (
                <Link key={tag.id} href={`#/work?tag=${tag.id}`} type="inherit" color="inherit" label={tag.label} className="np-hit">
                  <Badge variant={TAG_COLOUR[tag.kind]} label={tag.label} />
                </Link>
              ))}
            </HStack>
          </div>
        </Page>
      )}
    </Shell>
  )
}

/** The line under an experiment's word: its title without the project's name when the title opens with it (the word already says it). */
const subtitle = (s: Study) => {
  const rest = s.project && s.title.toLowerCase().startsWith(`${s.project.toLowerCase()}:`) ? s.title.slice(s.project.length + 1).trim() : s.title
  return rest.charAt(0).toUpperCase() + rest.slice(1)
}

/**
 * Experiments as big words (Vucko's services list) on the dark ground: each project name is a link, the one under the pointer or focus is
 * lime and the rest soft; its cover slot, title and tags follow on the left. On a phone the words stand alone with their titles under them.
 */
function Experiments({ items }: { items: Study[] }) {
  const [active, setActive] = useState(0)
  // S8: in the light scheme the lime turns olive, muddy at display size; the word in hand is ink, underlined, and olive stays for links.
  const [mode] = useColorMode()
  const cur = items[active]
  const pick = (el: EventTarget) => {
    const a = (el as Element).closest('a')
    const list = a?.closest('nav')
    if (!a || !list) return
    const i = [...list.querySelectorAll('a')].indexOf(a as HTMLAnchorElement)
    if (i >= 0) setActive(i)
  }
  return (
    <section aria-labelledby="np-exp">
      <Page gap={8} paddingBlock={8}>
        <div className="np-grid np-trio">
          <Text as="h2" id="np-exp" type="note" color="secondary">{t('C01.home.exp.label', { nn: nn(items.length) })}</Text>
          <Text type="large">{t('C01.home.exp.line')}</Text>
        </div>
        <div className="np-grid np-exp">
          <VStack gap={3} className="np-preview" aria-hidden>
            <Cover image={cur.cover} ratio={ownRatio(cur)} />
            {/* H2: the tile's title above its Badges, as in the chosen key screen. */}
            <VStack gap={2}>
              <Heading level={3}>{cur.slug === 'atelier' ? t('C01.home.exp.lead.title') : cur.title}</Heading>
              <TagBadges tags={cur.tags} />
            </VStack>
          </VStack>
          <nav className="np-words" aria-label={t('C01.home.exp.aria')} onPointerOver={(e) => pick(e.target)} onFocus={(e) => pick(e.target)}>
            {items.map((s, i) => (
              <VStack key={s.slug} gap={0} paddingBlockEnd={2}>
                <Link href={caseHref(s)} type="display-1" color={i === active ? (mode === 'light' ? 'primary' : 'accent') : 'secondary'} hasUnderline={mode === 'light' && i === active} label={t('C01.home.exp.word.aria', { project: s.project, title: s.title })}>
                  {s.project.toLowerCase()}
                </Link>
                <Text type="note" color="secondary">{subtitle(s)}</Text>
              </VStack>
            ))}
          </nav>
        </div>
        {/* f-14 (H-4): "all experiments" ends its section at the left, as "all work" does. */}
        <HStack>
          <Link href="#/work?tag=vibe-coding" hasUnderline color="primary" className="np-hit">{t('C01.home.exp.all')}</Link>
        </HStack>
      </Page>
    </section>
  )
}
