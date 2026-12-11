import { forwardRef, Fragment, useMemo, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from 'react'
import { ListIcon } from 'lucide-react'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { LinkProvider } from '@astryxdesign/core/Link'
import { Popover } from '@astryxdesign/core/Popover'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Outline } from '@astryxdesign/core/Outline'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { fact } from '~/content/facts'
import { bodies } from '~/content/bodies'
import { moreFromProject, nextAfter, projectByName, projectPage, publicStudies, type Block as BlockT, type CaseSection, type Point, type Study } from '~/content/site'
import { Cover, Figure, FieldBand, MEASURE, TagBadges, useIsPhone, usePageDescription } from './shared'
import { FieldPage, Page, Shell } from './Shell'
import { goToSection, sectionHref, useHash } from './nav'
import { ownRatio, WorkRow, WorkTile } from './parts'
import { t3, vibe as vibeBySlug } from '~/content/vibe'
import { definesAgent, isRecordingSlot, LiveOrOnly, RecordingFigure, repeatsOnly } from './Vibe'

const num = (i: number) => String(i + 1).padStart(2, '0')
/** A section label: lower-case, but the word "I" keeps its capital (C02.case.section.label, f-10). */
const sectionName = (label: string) => label.toLowerCase().replace(/\bi\b/g, 'I')

/**
 * Case study, the one template for every case study (C-02). Starts from Astryx's documentation-design template (article beside a sticky
 * outline). f-10, the head rule: the cobalt band holds back on the rail's three columns and the tags, the title and the author line on
 * the body's nine, so the head, the summary and the body share one left edge (the body column). Under it on the ground, the grid 3 + 9
 * at 1440: the rail holds the Outline (sticky, it marks the section being read) from the first line; the body opens on what it is and
 * the result at the 640 measure, the credit as an even three-column grid, then the cover at the 640 measure (the same rule on all eight:
 * the cover never takes the full nine on a case page; its full size belongs to home, the index and Next). Running text keeps the 640
 * measure at the `large` reading size; wide figures, pairs, points and the stations use the full nine. Sections are separated by space
 * only, each opened by a "(02) problem" label. The end: more from the project, the next case study (never one already shown above), the
 * Services line, then the contact band. At 390: one column, no rail; back and the tags share one line.
 *
 * `figure`: the address `#/case/<slug>?figure=<n>` opens the n-th picture of the body in the viewer (a shareable link to one figure).
 */
export function CaseStudy({ study, figure }: { study: Study; figure?: number }) {
  const body = bodies[study.slug]
  const more = moreFromProject(study.slug)
  const page = study.project ? projectPage(study.project) : undefined
  const shownMore = more.length > 0 && page ? more : []
  const next = nextAfter(study.slug, shownMore.map((s) => s.slug))
  // R5: a project with no page of its own shows its years and team in the head (a fact still to settle is left out with its label).
  const single = study.project && !page ? projectByName(study.project) : undefined
  const years = single ? fact(single.years) : null
  const team = single?.team ? fact(single.team) : null
  usePageDescription(body.what)
  // At 390 the head keeps what R3 needs (what, part, result, tags); team and skills stay at 1440 only.
  const isPhone = useIsPhone()

  // C-03: a Vibe coding case study takes the recording in place of its slot, and "what the agents did / what I did by hand" right after
  // "What was built", stacked at the measure like any section (f-10, audit V2). The definition of an agent opens the first of the two.
  const vibe = study.tags.includes('vibe-coding') ? vibeBySlug[study.slug] : undefined
  const agents = body.sections.find((s) => s.id === 'agents-did')
  const hand = body.sections.find((s) => s.id === 'by-hand')
  const split = agents && hand ? [agents, hand] : []
  const sections = split.length
    ? body.sections.flatMap((s) => (split.includes(s) ? [] : s.id === 'built' ? [s, ...split] : [s]))
    : body.sections
  const define = vibe && agents && !definesAgent(sections)
  const outline = sections.map((s) => ({ id: s.id, label: sectionName(s.label), level: 2 }))
  const forms = pointForms(sections)
  // Pictures are numbered in reading order, so `?figure=` can open one.
  let n = 0
  const nextFigure = () => ++n
  const longTitle = study.title.length > 30
  // The credit's row of facts: one column per fact shown.
  const facts = [study.project, years, true, team, true].filter(Boolean).length

  return (
    <Shell screen="case" title={study.title}>
      <FieldPage label={t('C02.case.head.label')} paddingBlock={8}>
        <div className="np-grid np-case np-head">
          {!isPhone && (
            <VStack className="np-rail-head">
              <Link href="#/work" type="supporting" color="secondary" className="np-hit">{t('C02.case.back')}</Link>
            </VStack>
          )}
          <VStack gap={4} className="np-wide">
            {isPhone ? (
              <HStack gap={4} vAlign="center" wrap="wrap">
                <Link href="#/work" type="supporting" color="secondary" className="np-hit">{t('C02.case.back')}</Link>
                <TagBadges tags={study.tags} />
              </HStack>
            ) : (
              <TagBadges tags={study.tags} />
            )}
            <VStack gap={3}>
              <Heading level={1} type={isPhone && longTitle ? 'display-2' : 'display-1'} textWrap="balance" color="accent">{study.title}</Heading>
              <Text type="note" color="secondary">{t('C02.case.author')}</Text>
            </VStack>
          </VStack>
        </div>
      </FieldPage>

      {/* 390 (f-09): no rail, so a compact "on this page" control stays under the header and opens the same outline in a sheet. */}
      {isPhone && <OnThisPage items={outline} />}

      <Page>
        <div className="np-grid np-case">
          <VStack className="np-rail" gap={4}>
            <Text type="note" color="secondary" aria-hidden>{t('C02.case.rail.label')}</Text>
            <SectionOutline items={outline} />
          </VStack>
          <VStack gap={10} as="article" aria-label={study.title} className="np-wide">
            <VStack gap={8}>
              <VStack gap={3} maxWidth={MEASURE}>
                <Text type="large">{body.what}</Text>
                <Text type="large" color="secondary"><Text type="large" color="primary" weight="semibold">{t('C02.case.result.label')} </Text>{body.resultLong}</Text>
              </VStack>
              {/* The credit (f-14, C-1): My part is a sentence, so it is its own line at the measure; the short facts follow in one row. */}
              <VStack gap={5}>
                <VStack maxWidth={MEASURE}>
                  <MetadataList label={{ position: 'top' }}>
                    <MetadataListItem label={t('C02.case.credit.part')}>{body.part ?? body.role}</MetadataListItem>
                  </MetadataList>
                </VStack>
                <MetadataList columns={isPhone ? 'single' : facts} label={{ position: 'top' }}>
                {study.project && (
                  <MetadataListItem label={t('C02.case.credit.project')}>
                    {page ? (
                      <Link href={`#/project/${page.slug}`} hasUnderline color="primary" label={t('C02.case.project.aria', { project: study.project })}>{study.project}</Link>
                    ) : (
                      study.project
                    )}
                  </MetadataListItem>
                )}
                {years && <MetadataListItem label={t('C02.case.credit.when')}>{years}</MetadataListItem>}
                <MetadataListItem label={t('C02.case.credit.with')}>{body.workedWith.join(', ')}</MetadataListItem>
                {team && !isPhone && <MetadataListItem label={t('C02.case.credit.team')}>{team}</MetadataListItem>}
                {!isPhone && <MetadataListItem label={t('C02.case.credit.skills')}>{body.skills.join(', ')}</MetadataListItem>}
                </MetadataList>
              </VStack>
            </VStack>
            {/* R13 and the head rule (f-10): the cover at the 640 measure; its still loads with the page, the video after the text. */}
            <VStack maxWidth={MEASURE} width="100%">
              <Cover image={study.cover} ratio={ownRatio(study)} priority />
            </VStack>
            {sections.map((s, i) => {
              // f-14 (C-3): what the agents did and what I did by hand stand side by side, one pair, agents / me.
              if (split.length && s === hand) return null
              const one = (sec: CaseSection, k: number, pair = false) => (
                <VStack key={sec.id} gap={6} as="section" aria-labelledby={sec.id} paddingBlockStart={pair ? 0 : 10} className={pair ? undefined : 'np-reveal'}>
                  <VStack gap={2} maxWidth={MEASURE}>
                    <Text type="note" color="secondary"><span className="np-as-written">{`(${num(k)}) ${sectionName(sec.label)}`}</span></Text>
                    <Heading level={2} id={sec.id}>{sec.heading}</Heading>
                  </VStack>
                  {sec === agents && define && <VStack maxWidth={MEASURE}><Text as="p" type="large">{t3('C03.built.agent')}</Text></VStack>}
                  {sec.blocks.map((b, j) =>
                    vibe && isRecordingSlot(b) ? (
                      <RecordingFigure key={j} rec={vibe.recording} image={b.image} title={study.title} poster={study.cover?.src} watch={vibe.watch} note={vibe.thai ? t3('C03.rec.thai') : undefined} tail={<LiveOrOnly v={vibe} title={study.title} />} />
                    ) : vibe && repeatsOnly(b, vibe) ? null : (
                      <Block key={j} b={b} label={sec.label} next={nextFigure} open={figure} form={pair && b.kind === 'points' ? 'stack' : forms.get(b)} after={sec.blocks[j - 1]?.kind} isResult={sec.id === 'result'} />
                    ),
                  )}
                </VStack>
              )
              if (split.length && s === agents && hand) {
                return (
                  <div key={s.id} className="np-cols np-cols--2 np-duo np-reveal">
                    {one(agents, i, true)}
                    {one(hand, i + 1, true)}
                  </div>
                )
              }
              return one(s, i)
            })}
          </VStack>
        </div>
      </Page>

      <Page paddingBlock={8}>
        <div className="np-grid np-case">
          <VStack gap={10} className="np-wide">
            {shownMore.length > 0 && page && (
              <VStack gap={6} as="section" aria-labelledby="np-more" className="np-reveal">
                {/* P5: the project link belongs to the section's head, not between the rows. */}
                <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
                  <VStack gap={2}>
                    <Text type="note" color="secondary">{t('C02.case.more.label', { project: study.project })}</Text>
                    <Heading level={2} id="np-more">{t('C02.case.more.heading', { project: study.project })}</Heading>
                  </VStack>
                  <Link href={`#/project/${page.slug}`} hasUnderline color="primary" className="np-hit">{t('C02.case.more.project', { project: study.project })}</Link>
                </HStack>
                {shownMore.length === 1 ? (
                  <WorkRow s={shownMore[0]} />
                ) : (
                  <div className="np-cols np-cols--tiles">
                    {shownMore.map((s) => <WorkTile key={s.slug} s={s} ratio={ownRatio(s)} reveal={false} />)}
                  </div>
                )}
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

type OutlineItems = { id: string; label: string; level: number }[]

/**
 * The outline's links are section routes (f-09): Outline writes `#<id>` into the address on its own, which is not a route (a reload or a
 * shared link landed on home). Through LinkProvider its anchors carry `#/case/<slug>?section=<id>` instead, so a new tab, a copied link
 * and a reload all land on the section; a plain click (or Space) replaces the address, with no new history entry, and scrolls there.
 */
function sectionLink(after?: () => void) {
  return forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string }>(function SectionLink({ href = '', to: _to, onClick, onKeyDown, ...rest }, ref) {
    useHash()
    const id = href.startsWith('#') && !href.startsWith('#/') ? href.slice(1) : null
    if (!id) return <a {...rest} ref={ref} href={href} onClick={onClick} onKeyDown={onKeyDown} />
    const go = () => {
      if (!after) { goToSection(id); return }
      // The sheet closes first and gives the page its scroll back; then the page goes to the section.
      after()
      const t0 = performance.now()
      const wait = () => {
        // The sheet holds the page still (overflow hidden on the root) until it has closed.
        const locked = getComputedStyle(document.documentElement).overflow === 'hidden'
        const open = locked && performance.now() - t0 < 1000
        if (open) requestAnimationFrame(wait)
        else window.setTimeout(() => goToSection(id), 30)
      }
      requestAnimationFrame(wait)
    }
    return (
      <a
        {...rest}
        ref={ref}
        href={sectionHref(id)}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
          e.preventDefault()
          go()
        }}
        onKeyDown={(e) => {
          if (e.key !== ' ') return
          e.preventDefault()
          go()
        }}
      />
    )
  })
}
const RailLink = sectionLink()

/** The rail's outline at 1440 (sticky beside the body; it marks the section being read). */
function SectionOutline({ items }: { items: OutlineItems }) {
  return (
    <LinkProvider component={RailLink}>
      <Outline items={items} label={t('C02.case.rail.label')} offset={72} density="compact" />
    </LinkProvider>
  )
}

/** "on this page" at 390: a Button under the header opens the outline in Astryx's bottom sheet; picking a section closes it and goes there. */
function OnThisPage({ items }: { items: OutlineItems }) {
  const [open, setOpen] = useState(false)
  const SheetLink = useMemo(() => sectionLink(() => setOpen(false)), [])
  return (
    <HStack className="np-onpage" paddingInline={6} paddingBlock={2}>
      <Popover
        isOpen={open}
        onOpenChange={setOpen}
        presentation="bottom-sheet"
        label={t('C02.case.rail.label')}
        padding={4}
        content={
          <VStack gap={3}>
            <Text type="note" color="secondary" aria-hidden>{t('C02.case.rail.label')}</Text>
            <LinkProvider component={SheetLink}>
              <Outline items={items} label={t('C02.case.rail.label')} hasScrollOnClick={false} />
            </LinkProvider>
          </VStack>
        }
      >
        <Button variant="secondary" label={t('C02.case.onpage')} icon={<Icon icon={ListIcon} />} />
      </Popover>
    </HStack>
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

/**
 * The form of a list of points (f-10, audit S6): varied by what the list is, so no page ends section after section on the same
 * three-up row. "What I learned", what the agents did and what I did by hand: a list at the measure, the title run in. Limits: a
 * two-column list (an odd count stays a list). Three or six parallel ideas: the first such list of a page is a numbered row, the second
 * a plain three-up row, any later one rows of title and text side by side (a split). Two or four: a pair. Any other count: a list.
 */
type Form = 'numbered' | 'row' | 'split' | 'pair' | 'columns' | 'list' | 'stack' | 'plain'
function pointForms(sections: CaseSection[]) {
  const forms = new Map<BlockT, Form>()
  let threes = 0
  for (const s of sections) {
    for (const b of s.blocks) {
      if (b.kind !== 'points') continue
      const n = b.items.length
      let f: Form
      if (s.id === 'learned' || s.id === 'agents-did' || s.id === 'by-hand') f = 'list'
      // f-14 (C-3): limits read as plain paragraphs, so "What I learned" is the one run-in list of a page.
      else if (s.id === 'limits') f = 'plain'
      else if (n % 3 === 0) f = ++threes === 1 ? 'numbered' : threes === 2 ? 'row' : 'split'
      else if (n === 2 || n === 4) f = 'pair'
      else f = 'list'
      forms.set(b, f)
    }
  }
  return forms
}

/** A point with its title run in before its line. */
const RunIn = ({ p }: { p: Point }) => (
  <Text as="p" color="secondary">
    <Text color="primary" weight="medium">{/[.?!]$/.test(p.title) ? `${p.title} ` : `${p.title}. `}</Text>
    {p.text}
  </Text>
)

/** A point's title and line as one plain sentence pair, no bold lead (limits, f-14). */
const plain = (p: Point) => `${/[.?!]$/.test(p.title) ? p.title : `${p.title}.`} ${p.text}`

function Points({ items, form }: { items: Point[]; form: Form }) {
  if (form === 'plain') return <VStack gap={4} maxWidth={MEASURE}>{items.map((p) => <Text key={p.title} as="p" type="large">{plain(p)}</Text>)}</VStack>
  if (form === 'stack') {
    return (
      <VStack gap={5} role="list">
        {items.map((p) => (
          <VStack key={p.title} gap={1} role="listitem">
            <Text weight="medium">{p.title}</Text>
            <Text color="secondary">{p.text}</Text>
          </VStack>
        ))}
      </VStack>
    )
  }
  if (form === 'list') return <VStack gap={4} maxWidth={MEASURE} role="list">{items.map((p) => <div role="listitem" key={p.title}><RunIn p={p} /></div>)}</VStack>
  if (form === 'columns') return <div className="np-cols np-cols--2" role="list">{items.map((p) => <div role="listitem" key={p.title}><RunIn p={p} /></div>)}</div>
  if (form === 'split') {
    return (
      <VStack gap={6} role="list">
        {items.map((p) => (
          <div key={p.title} className="np-point-split" role="listitem">
            <Heading level={3}>{p.title}</Heading>
            <Text color="secondary">{p.text}</Text>
          </div>
        ))}
      </VStack>
    )
  }
  return (
    <div className={form === 'pair' ? 'np-cols np-cols--2' : 'np-cols np-cols--3'} role="list">
      {items.map((p, i) => (
        <VStack key={p.title} gap={form === 'numbered' ? 3 : 2} role="listitem">
          {form === 'numbered' && <Text type="note" color="secondary" hasTabularNumbers aria-hidden>({String(i + 1).padStart(2, '0')})</Text>}
          <VStack gap={2}>
            <Heading level={3}>{p.title}</Heading>
            <Text color="secondary">{p.text}</Text>
          </VStack>
        </VStack>
      ))}
    </div>
  )
}

function Block({ b, label, next, open, form = 'list', after, isResult = false }: { b: BlockT; label: string; next: () => number; open?: number; form?: Form; after?: BlockT['kind']; isResult?: boolean }) {
  // f-14 (Y-2): a picture right after a row of steps keeps the space of a new group, so the two do not compete.
  if (after === 'stations' && (b.kind === 'figure' || b.kind === 'pair')) {
    return <VStack paddingBlockStart={6}><Block b={b} label={label} next={next} open={open} form={form} isResult={isResult} /></VStack>
  }
  if (b.kind === 'p') return <VStack maxWidth={MEASURE}><Text as="p" type="large">{withStudyLinks(b.text)}</Text></VStack>
  if (b.kind === 'points') return <Points items={b.items} form={form} />
  if (b.kind === 'stations') {
    const reach = b.items.some((p) => isFigureTitle(p.title))
    const cols = b.items.length === 5 ? 'np-cols np-cols--4 np-cols--5' : 'np-cols np-cols--4'
    // f-14 (C-4): the cobalt panel is for the stations of a result (direction.md); steps of a process are a numbered row on the ground.
    if (!reach && !isResult) {
      return (
        <div className={cols} role="list" aria-label={label}>
          {b.items.map((p, i) => (
            <VStack key={p.title} gap={3} role="listitem">
              <Text type="note" color="secondary" hasTabularNumbers aria-hidden>({String(i + 1).padStart(2, '0')})</Text>
              <VStack gap={2}>
                <Heading level={3}>{p.title}</Heading>
                <Text color="secondary">{p.text}</Text>
              </VStack>
            </VStack>
          ))}
        </div>
      )
    }
    // f-14 (P-1): a reach (two numbers) fills three columns: the numbers, then the line that is not a number.
    return (
      <FieldBand isPanel>
        <Card variant="transparent" padding={8}>
          <VStack gap={6}>
            <div className={reach ? 'np-cols np-cols--3' : cols} role="list" aria-label={label}>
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
              {reach && b.note && <VStack role="listitem" vAlign="end" height="100%"><Text>{b.note}</Text></VStack>}
            </div>
            {/* P2: a fact that is not a number (the stores) is a body line beside the figures, never a figure itself. */}
            {!reach && b.note && <Text>{b.note}</Text>}
          </VStack>
        </Card>
      </FieldBand>
    )
  }
  if (b.kind === 'figure') {
    const i = next()
    return <Figure image={b.image} n={i} maxWidth={b.size === 'small' ? MEASURE : undefined} defaultOpen={open === i} hint={i === 1} />
  }
  const a = next()
  const c = next()
  // A pair is laid out by its two ratios (`np-pair`, f-10): both pictures share one height and fill it, nothing letterboxed or cropped.
  const [r1, r2] = [b.images[0].ratio, b.images[1].ratio]
  return (
    <div className="np-pair" style={{ '--np-r1': r1, '--np-r2': r2, ...(b.size === 'small' ? { maxWidth: MEASURE } : {}) } as CSSProperties}>
      <Figure image={b.images[0]} n={a} defaultOpen={open === a} hint={a === 1} />
      <Figure image={b.images[1]} n={c} defaultOpen={open === c} />
    </div>
  )
}
