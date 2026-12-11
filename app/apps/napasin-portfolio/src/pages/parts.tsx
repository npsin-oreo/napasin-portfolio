import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Heading } from '@astryxdesign/core/Heading'
import { VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { COVER_RATIO, type Study } from '~/content/site'
import { caseHref, Cover, TagBadges } from './shared'

/**
 * A work, after the ProductCard of Astryx's product-gallery template with the owner's cut (2026-12-09): the cover, the title and its
 * three tags, nothing else. One link (a transparent ClickableCard). The outer element carries the cursor label and the hover zoom.
 */
export function WorkTile({ s, ratio, headingLevel = 3, reveal = true, label, result }: { s: Study; ratio: number; headingLevel?: 2 | 3; reveal?: boolean; label?: string; result?: string }) {
  return (
    <div className={`np-tile${reveal ? ' np-reveal' : ''}`} data-cursor={t('C00.shell.cursor')}>
      <ClickableCard href={caseHref(s)} label={label ?? s.title} padding={0} variant="transparent">
        <VStack gap={3}>
          <Cover image={s.cover} ratio={ratio} />
          <VStack gap={2}>
            <VStack gap={1}>
              <Heading level={3} accessibilityLevel={headingLevel}>{s.title}</Heading>
              {/* C01.home.tile.result: one result line, on the PresScribe tile of home only; the card's label leaves it out of the name. */}
              {result && <Text type="supporting" color="secondary">{result}</Text>}
            </VStack>
            <TagBadges tags={s.tags} />
          </VStack>
        </VStack>
      </ClickableCard>
    </div>
  )
}

/**
 * A work as one row across the body (the next case study, a single sibling): the cover on five of nine columns, the label, the title at
 * heading size and the tags on four beside it, centred on the cover. One link, the same ClickableCard as a tile. One column at 390.
 */
export function WorkRow({ s, overline, label }: { s: Study; overline?: string; label?: string }) {
  return (
    <div className="np-tile" data-cursor={t('C00.shell.cursor')}>
      <ClickableCard href={caseHref(s)} label={label ?? s.title} padding={0} variant="transparent">
        <div className="np-row">
          <Cover image={s.cover} ratio={ownRatio(s)} />
          <VStack gap={3}>
            {overline && <Text type="note" color="secondary">{overline}</Text>}
            <Heading level={2} type="display-3">{s.title}</Heading>
            <TagBadges tags={s.tags} />
          </VStack>
        </div>
      </ClickableCard>
    </div>
  )
}

/**
 * The ratio a work's cover is shown at. Every case study has its animated cover at 16:10 (owner 2026-12-10), shown whole, never
 * cropped, on home, the index and the project page; a slot still to come takes the same shape.
 */
export const ownRatio = (s: Study) => s.cover?.ratio ?? COVER_RATIO
