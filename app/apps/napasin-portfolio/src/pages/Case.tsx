import { Fragment, type ReactNode } from 'react'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Outline } from '@astryxdesign/core/Outline'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { fact } from '~/content/facts'
import { bodies, moreFromProject, nextAfter, projectByName, projectPage, publicStudies, type Block as BlockT, type Study } from '~/content/site'
import { Cover, Figure, FieldBand, TagBadges, useIsPhone, usePageDescription } from './shared'
import { FieldPage, Page, Shell } from './Shell'
import { ownRatio, WorkRow, WorkTile } from './parts'
import { vibe as vibeBySlug } from '~/content/vibe'
import { definesAgent, isRecordingSlot, LiveOrOnly, RecordingFigure, repeatsOnly, Split } from './Vibe'

const num = (i: number) => String(i + 1).padStart(2, '0')
/** Running text stays near 70 characters; figures take the whole body (nine columns at 1440). */
const MEASURE = 640

/**
 * Case study, the one template for every case study (C-02). Starts from Astryx's documentation-design template (article beside a sticky
 * outline). The head is a full-width band in the field colour: back, tags, the title and the author line on ten columns, then what it is
 * and the result on six beside a compact credit on five, ending on the reading time. Below on the ground the grid 3 + 9 at 1440: the rail
 * holds the Outline (it marks the section being read) and stays in view; the body is nine columns and opens on the cover, the first
 * picture of the page; running text keeps a 640 measure at the `large` reading size; every figure, the points and the stations use the
 * full nine. The stations of a result sit on a field panel. Sections are separated by space only, each opened by a "(02) problem" label.
 * The end: more from the project (when it has another public case study), the next case study, the Services line, then the contact band.
 * At 390: one column, no rail.
 *
 * `figure`: the address `#/case/<slug>?figure=<n>` opens the n-th picture of the body in the viewer (a shareable link to one figure).
 */
export function CaseStudy({ study, figure }: { study: Study; figure?: number }) {
  const body = bodies[study.slug]
  const next = nextAfter(study.slug)
  const more = moreFromProject(study.slug)
  const page = study.project ? projectPage(study.project) : undefined
  // R5: a project with no page of its own shows its years and team in the head (a fact still to settle is left out with its label).
  const single = study.project && !page ? projectByName(study.project) : undefined
  const years = single ? fact(single.years) : null
  const team = single?.team ? fact(single.team) : null
  usePageDescription(body.what)
  // At 390 the head keeps what R3 needs (what, part, result, tags) and the reading time; team and skills stay at 1440 only.
  const isPhone = useIsPhone()

  // C-03: a Vibe coding case study takes the recording in place of its slot and the pair "what the agents did / what I did by hand"
  // right after "What was built" (the block after the cover), so the reader sees the thing and who made which part before reading on.
  const vibe = study.tags.includes('vibe-coding') ? vibeBySlug[study.slug] : undefined
  const agents = vibe && body.sections.find((s) => s.id === 'agents-did')
  const hand = vibe && body.sections.find((s) => s.id === 'by-hand')
  const split = agents && hand ? [agents, hand] : []
  const sections = split.length
    ? body.sections.flatMap((s, i) => (split.includes(s) ? [] : i === 0 ? [s, ...split] : [s]))
    : body.sections
  const outline = sections.map((s) => ({ id: s.id, label: s.label.toLowerCase().replace(/\bi\b/g, 'I'), level: 2 }))
  // Pictures are numbered in reading order, so `?figure=` can open one.
  let n = 0
  const nextFigure = () => ++n

  return (
    <Shell screen="case" title={study.title}>
      <FieldPage label={t('C02.case.head.label')}>
        <div className="np-grid np-head">
          <VStack gap={4} className="np-title">
            <HStack gap={4} vAlign="center" wrap="wrap">
              <Link href="#/work" type="supporting" color="secondary">{t('C02.case.back')}</Link>
              <TagBadges tags={study.tags} />
            </HStack>
            <VStack gap={3}>
              <Heading level={1} type="display-1" textWrap="balance">{study.title}</Heading>
              <Text type="note" color="secondary">{t('C02.case.author')}</Text>
            </VStack>
          </VStack>
          <VStack gap={3} className="np-lead">
            <Text type="large">{body.what}</Text>
            <Text type="large" color="secondary"><Text type="large" color="accent">{t('C02.case.result.label')} </Text>{body.resultLong}</Text>
          </VStack>
          <VStack className="np-credit" gap={4}>
            <MetadataList orientation="horizontal" columns="multi" label={{ position: 'top' }}>
              <MetadataListItem label={t('C02.case.credit.part')}>{body.role}</MetadataListItem>
              {study.project && (
                <MetadataListItem label={t('C02.case.credit.project')}>
                  {page ? (
                    <Link href={`#/project/${page.slug}`} hasUnderline color="primary" label={t('C02.case.project.aria', { project: study.project })}>{study.project}</Link>
                  ) : (
                    study.project
                  )}
                </MetadataListItem>
              )}
              {years && <MetadataListItem label={t('C02.case.credit.years')}>{years}</MetadataListItem>}
              <MetadataListItem label={t('C02.case.credit.with')}>{body.workedWith.join(', ')}</MetadataListItem>
              {team && !isPhone && <MetadataListItem label={t('C02.case.credit.team')}>{team}</MetadataListItem>}
              {!isPhone && <MetadataListItem label={t('C02.case.credit.skills')}>{body.skills.join(', ')}</MetadataListItem>}
            </MetadataList>
          </VStack>
        </div>
      </FieldPage>

      <Page>
        <div className="np-grid np-case">
          <VStack className="np-rail" gap={4}>
            <Text type="note" color="secondary" aria-hidden>{t('C02.case.rail.label')}</Text>
            <Outline items={outline} label={t('C02.case.rail.label')} offset={96} density="compact" />
          </VStack>
          <VStack gap={10} as="article" aria-label={study.title} className="np-wide">
            {/* R13: the cover sits just below the head; its still loads with the page, the GIF after the text. */}
            <Cover image={study.cover} ratio={ownRatio(study)} priority />
            {sections.map((s, i) => s === hand ? null : s === agents && hand ? (
              <VStack key="split" paddingBlockStart={10} className="np-reveal">
                <Split agents={agents} hand={hand} numbers={[num(i), num(i + 1)]} define={!definesAgent(sections)} />
              </VStack>
            ) : (
              <VStack key={s.id} gap={6} as="section" aria-labelledby={s.id} paddingBlockStart={i ? 10 : 0} className="np-reveal">
                <VStack gap={2} maxWidth={MEASURE}>
                  <Text type="note" color="secondary">{t('C02.case.section.label', { nn: num(i), section: s.label })}</Text>
                  <Heading level={2} id={s.id}>{s.heading}</Heading>
                </VStack>
                {s.blocks.map((b, j) =>
                  vibe && isRecordingSlot(b) ? (
                    <VStack key={j} gap={4}>
                      <RecordingFigure rec={vibe.recording} image={b.image} title={study.title} poster={study.cover?.src} watch={vibe.watch} />
                      <LiveOrOnly v={vibe} title={study.title} />
                    </VStack>
                  ) : vibe && repeatsOnly(b, vibe) ? null : (
                    <Block key={j} b={b} label={s.label} next={nextFigure} open={figure} />
                  ),
                )}
              </VStack>
            ))}
          </VStack>
        </div>
      </Page>

      <Page paddingBlock={8}>
        <div className="np-grid np-case">
          <VStack gap={10} className="np-wide">
            {more.length > 0 && page && (
              <VStack gap={6} as="section" aria-labelledby="np-more" className="np-reveal">
                <VStack gap={2}>
                  <Text type="note" color="secondary">{t('C02.case.more.label', { project: study.project })}</Text>
                  <Heading level={2} id="np-more">{t('C02.case.more.heading', { project: study.project })}</Heading>
                </VStack>
                {more.length === 1 ? (
                  <WorkRow s={more[0]} />
                ) : (
                  <div className="np-cols np-cols--tiles">
                    {more.map((s) => <WorkTile key={s.slug} s={s} ratio={ownRatio(s)} reveal={false} />)}
                  </div>
                )}
                <Link href={`#/project/${page.slug}`} hasUnderline color="primary">{t('C02.case.more.project', { project: study.project })}</Link>
              </VStack>
            )}

            <nav aria-label={t('C02.case.next.aria', { title: next.title })} className="np-reveal">
              <WorkRow s={next} overline={t('C02.case.next.label')} label={t('C02.case.next.aria', { title: next.title })} />
            </nav>

            <Text type="large" color="secondary">
              {t('C02.case.services.line')} <Link href="#/services" type="inherit" hasUnderline color="primary">{t('C02.case.services.link')}</Link>.
            </Text>
          </VStack>
        </div>
      </Page>
    </Shell>
  )
}

/** A paragraph that names another case study in quotes (“Turn Voices into Clinical Notes”) links that name to it (R8). */
function withStudyLinks(text: string): ReactNode {
  const parts = text.split(/(“[^”]+”)/)
  return parts.map((part, i) => {
    const s = publicStudies.find((x) => `“${x.title}”` === part)
    return s ? (
      <Fragment key={i}>“<Link href={`#/case/${s.slug}`} type="inherit" hasUnderline color="primary">{s.title}</Link>”</Fragment>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  })
}

/** Stations whose titles are numbers (a reach: "30,000+", "40+") show the number large; otherwise they are numbered in order. */
const isFigureTitle = (s: string) => /^[\d.,]+\+?$/.test(s)

function Block({ b, label, next, open }: { b: BlockT; label: string; next: () => number; open?: number }) {
  if (b.kind === 'p') return <VStack maxWidth={MEASURE}><Text as="p" type="large">{withStudyLinks(b.text)}</Text></VStack>
  if (b.kind === 'points') {
    // Points vary by count: three or six parallel ideas side by side in three; two or four in two; any other count is read as a list at
    // the measure, the title run in before the line. No grid ever ends on an orphan cell.
    const n = b.items.length
    if (n % 3 === 0 || n % 2 === 0 && n <= 4)
      return (
        <div className={n % 3 === 0 ? 'np-cols np-cols--3' : 'np-cols np-cols--2'}>
          {b.items.map((p) => (
            <VStack key={p.title} gap={2}>
              <Heading level={3}>{p.title}</Heading>
              <Text color="secondary">{p.text}</Text>
            </VStack>
          ))}
        </div>
      )
    return (
      <VStack gap={4} maxWidth={MEASURE}>
        {b.items.map((p) => (
          <Text key={p.title} as="p" color="secondary">
            <Text color="primary" weight="medium">{p.title}. </Text>
            {p.text}
          </Text>
        ))}
      </VStack>
    )
  }
  if (b.kind === 'stations') {
    const reach = b.items.some((p) => isFigureTitle(p.title))
    return (
      <FieldBand isPanel>
        <Card variant="transparent" padding={8}>
          <div className="np-cols np-cols--4" role="list" aria-label={label}>
            {b.items.map((p, i) => (
              <VStack key={p.title} gap={2} role="listitem">
                {reach ? (
                  <Text type="display-2" color="accent" hasTabularNumbers>{p.title}</Text>
                ) : (
                  <>
                    <Text type="display-2" color="accent" hasTabularNumbers aria-hidden>{i + 1}</Text>
                    <Heading level={3}>{p.title}</Heading>
                  </>
                )}
                <Text color="secondary">{p.text}</Text>
              </VStack>
            ))}
          </div>
        </Card>
      </FieldBand>
    )
  }
  if (b.kind === 'figure') {
    const i = next()
    return <Figure image={b.image} maxWidth={b.size === 'small' ? MEASURE : undefined} defaultOpen={open === i} />
  }
  const a = next()
  const c = next()
  // A pair shares one frame (the taller of the two shapes), so both end on one line and their captions align.
  const frame = Math.min(b.images[0].ratio, b.images[1].ratio)
  return (
    <div className="np-cols np-cols--2">
      <Figure image={b.images[0]} frameRatio={frame} defaultOpen={open === a} />
      <Figure image={b.images[1]} frameRatio={frame} defaultOpen={open === c} />
    </div>
  )
}
