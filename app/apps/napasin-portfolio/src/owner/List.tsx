import { useMemo, useState, type ReactNode } from 'react'
import { BottomSheet } from '@astryxdesign/core/BottomSheet'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { List, ListItem } from '@astryxdesign/core/List'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { proportional, Table, useTableRowExpansion, type TableColumn } from '@astryxdesign/core/Table'
import { Text } from '@astryxdesign/core/Text'
import { PUBLISH_FIELD } from '~/content/evidence'
import { Page } from '~/pages/Shell'
import { useIsPhone } from '~/pages/shared'
import { t6, t6n } from './copy'
import { blocks, isNeeding, ownerRows, STATUS_ORDER, type Come, type Owed, type Row, type SampleState } from './model'
import { listHref, OwnerShell, SampleBanner, statusMeans, statusName, StatusBadge } from './OwnerShell'

const num = (n: number) => n.toLocaleString('en-US')

/**
 * Owner list (C-06 steps 1 to 3, 5, 7). From Astryx's table-page template: a header, a block of record-level facts (here the counts by
 * status, each with what it means), a scope toggle (All / Needs something) with the count shown, then one flat Table whose rows open in
 * place (useTableRowExpansion) to the three groups. At 390 the table becomes one List with dividers, as Table's own guidance says, and a
 * row opens in a BottomSheet (the incident-console template's detail on a phone). Filter, open rows and sample state live in the address,
 * so Preview's "Back to the list" returns to the same view.
 */
export function OwnerList({ params }: { params: URLSearchParams }) {
  const state = params.get('state') as SampleState | null
  const needs = params.get('needs') === '1'
  const rows = useMemo(() => ownerRows(state), [state])
  const [open, setOpen] = useState<Set<string>>(() => new Set((params.get('open') ?? '').split(',').filter(Boolean)))
  const isPhone = useIsPhone()

  const shown = needs ? rows.filter(isNeeding) : rows
  const ready = rows.filter((r) => r.status === 'ready').length
  const go = (next: { needs?: boolean; open?: Set<string> }) => {
    const href = listHref({ needs: next.needs ?? needs, open: [...(next.open ?? open)], state })
    if (next.needs !== undefined) window.location.hash = href
    else window.history.replaceState(window.history.state, '', href)
  }
  const toggle = (slug: string) => {
    const next = new Set(open)
    if (next.has(slug)) next.delete(slug)
    else next.add(slug)
    setOpen(next)
    go({ open: next })
  }
  const backQuery = (slug: string) => {
    const q = new URLSearchParams()
    if (needs) q.set('needs', '1')
    q.set('open', [...new Set([...open, slug])].join(','))
    if (state) q.set('state', state)
    return q.toString()
  }

  return (
    <OwnerShell title={t6('C06.page.title')}>
      <Page gap={10}>
        {state && <SampleBanner back="#/owner" />}
        <div className="np-grid np-owner-head">
          <VStack gap={3} className="np-owner-title">
            <Text type="note" color="secondary">{t6('C06.list.label')}</Text>
            <Heading level={1}>{t6('C06.list.title')}</Heading>
            <Text color="secondary">{t6('C06.list.intro')}</Text>
          </VStack>
          <HStack gap={6} wrap="wrap" className="np-owner-links">
            <Link href={`#/owner/facts${listHref({ needs, open: [...open], state }).slice('#/owner'.length)}`} hasUnderline color="primary">{t6('C06.list.link.facts')}</Link>
            <Link href="#/" hasUnderline color="primary">{t6('C06.list.link.home')}</Link>
          </HStack>
        </div>

        {rows.length > 0 && (
          <VStack gap={4} as="section" aria-label={t6('C06.counts.aria')}>
            <Text type="note" color="secondary" aria-hidden>{t6('C06.counts.label')}</Text>
            <div className="np-grid np-owner-counts" role="list">
              {STATUS_ORDER.map((s) => {
                const n = rows.filter((r) => r.status === s).length
                return (
                  <VStack key={s} gap={2} role="listitem" aria-label={t6('C06.counts.item', { n, status: statusName(s) })}>
                    <HStack gap={3} vAlign="center">
                      <Text type="display-3" hasTabularNumbers color={n ? 'primary' : 'secondary'} aria-hidden>{n}</Text>
                      <StatusBadge status={s} />
                    </HStack>
                    <Text type="supporting" color="secondary">{statusMeans(s)}</Text>
                  </VStack>
                )
              })}
            </div>
            {ready > 0 && <Text>{t6('C06.counts.ready', { n: ready })}</Text>}
          </VStack>
        )}

        <VStack gap={4} as="section" aria-label={t6('C06.list.title')} id="np-owner-list">
          {rows.length > 0 && (
            <HStack gap={4} vAlign="center" wrap="wrap">
              <SegmentedControl label={t6('C06.filter.label')} value={needs ? 'needs' : 'all'} onChange={(v) => go({ needs: v === 'needs' })} size="sm">
                <SegmentedControlItem value="all" label={t6('C06.filter.all')} />
                <SegmentedControlItem value="needs" label={t6('C06.filter.needs')} />
              </SegmentedControl>
              <Text type="supporting" color="secondary" hasTabularNumbers role="status">{t6('C06.filter.count', { n: shown.length, total: rows.length })}</Text>
            </HStack>
          )}
          {rows.length === 0 ? (
            <EmptyState title={t6('C06.list.empty.all')} headingLevel={2} />
          ) : shown.length === 0 ? (
            <EmptyState
              headingLevel={2}
              title={t6('C06.list.empty.title')}
              description={t6('C06.list.empty.line')}
              actions={<Button variant="secondary" label={t6('C06.list.empty.action')} href={listHref({ state })} />}
            />
          ) : isPhone ? (
            <PhoneList rows={shown} open={open} toggle={toggle} backQuery={backQuery} />
          ) : (
            <RowsTable rows={shown} open={open} toggle={toggle} backQuery={backQuery} />
          )}
        </VStack>

        <Text type="supporting" color="secondary">{t6('C06.list.after')}</Text>
      </Page>
    </OwnerShell>
  )
}

/** f-14: a Draft with a written body is read as its real case study page (prototype only), marked "Draft, not public" at the top. */
const isDraft = (r: Row) => r.study.status === 'draft' && r.hasBody
function ReadDraft({ r }: { r: Row }) {
  return (
    <Link href={`#/case/${r.study.slug}`} type="supporting" hasUnderline color="primary" label={t6('C06.row.read.aria', { title: r.study.title })} onClick={(e) => e.stopPropagation()}>
      {t6('C06.row.read')}
    </Link>
  )
}

type RowsProps = { rows: Row[]; open: Set<string>; toggle: (slug: string) => void; backQuery: (slug: string) => string }

function WordsCell({ r }: { r: Row }) {
  return r.words === null ? <Text color="secondary">{t6('C06.row.words.none')}</Text> : <Text hasTabularNumbers>{t6('C06.row.words', { words: num(r.words) })}</Text>
}
function OwedCell({ r }: { r: Row }) {
  const owed = r.blocking ? <Text weight="medium" hasTabularNumbers>{t6('C06.row.owed', { n: r.blocking })}</Text> : <Text color="secondary">{t6('C06.row.owed.none')}</Text>
  // f-14: the illustrations standing in for real pictures, under the count, so they are not forgotten (not counted as owed).
  const illus = r.owed.filter((o) => o.kind === 'illustration').length
  if (!illus) return owed
  return (
    <VStack gap={0.5} hAlign="start">
      {owed}
      <Text type="supporting" color="secondary" hasTabularNumbers>{t6n('C06.row.illus', illus)}</Text>
    </VStack>
  )
}
/**
 * The status, and "Was public" under a Held row that was published. The publish mark is not repeated per row: it follows from the
 * status (Held and Published are marked, Draft and Ready are not), and the counts above say what each status means.
 */
function StatusCell({ r }: { r: Row }) {
  if (!r.wasPublic) return <StatusBadge status={r.status} />
  return (
    <VStack gap={1} hAlign="start">
      <StatusBadge status={r.status} />
      <Text type="note" color="secondary">{t6('C06.row.wasPublic')}</Text>
    </VStack>
  )
}

function RowsTable({ rows, open, toggle, backQuery }: RowsProps) {
  const expansion = useTableRowExpansion<Row>({
    expandedKeys: open,
    onToggle: toggle,
    getRowKey: (r) => r.study.slug,
    getRowLabel: (r) => r.study.title,
    renderExpanded: (r) => <RowDetail r={r} backQuery={backQuery(r.study.slug)} />,
    hasRowClickExpansion: true,
    panelVariant: 'muted',
  })
  const columns: TableColumn<Row>[] = [
    {
      key: 'title', header: t6('C06.col.title'), width: proportional(2.6, { minWidth: 260 }),
      renderCell: (r) => (isDraft(r) ? <VStack gap={1} hAlign="start"><Text weight="medium">{r.study.title}</Text><ReadDraft r={r} /></VStack> : <Text weight="medium">{r.study.title}</Text>),
    },
    { key: 'project', header: t6('C06.col.project'), width: proportional(1.4, { minWidth: 120 }), renderCell: (r) => (r.study.project ? <Text>{r.study.project}</Text> : <Text color="secondary">{t6('C06.row.project.none')}</Text>) },
    { key: 'status', header: t6('C06.col.status'), width: proportional(1.6, { minWidth: 150 }), renderCell: (r) => <StatusCell r={r} /> },
    { key: 'words', header: t6('C06.col.words'), width: proportional(1.1, { minWidth: 100 }), align: 'end', renderCell: (r) => <WordsCell r={r} /> },
    { key: 'owed', header: t6('C06.col.owed'), width: proportional(1.3, { minWidth: 150 }), renderCell: (r) => <OwedCell r={r} /> },
  ]
  return <Table data={rows} columns={columns} idKey={(r) => r.study.slug} plugins={{ expansion }} hasHover verticalAlign="top" density="compact" />
}

/** 390: each row stacks title, status and owed count; the rest opens in a sheet from the bottom. */
function PhoneList({ rows, open, toggle, backQuery }: RowsProps) {
  const current = rows.find((r) => open.has(r.study.slug))
  return (
    <>
      <List hasDividers edge="flush">
        {rows.map((r) => (
          <ListItem
            key={r.study.slug}
            label={<Text weight="medium">{r.study.title}</Text>}
            description={
              <VStack gap={1} hAlign="start">
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <StatusBadge status={r.status} />
                  <OwedCell r={r} />
                </HStack>
                {isDraft(r) && <ReadDraft r={r} />}
              </VStack>
            }
            onClick={() => toggle(r.study.slug)}
            align="first-line"
          />
        ))}
      </List>
      {current && (
        <BottomSheet isOpen onOpenChange={(v) => { if (!v) toggle(current.study.slug) }} label={current.study.title} padding={6} height="tall">
          <VStack gap={6}>
            <VStack gap={3}>
              <Heading level={2}>{current.study.title}</Heading>
              <MetadataList columns={2} label={{ position: "top" }}>
                <MetadataListItem label={t6('C06.col.status')}><StatusCell r={current} /></MetadataListItem>
                <MetadataListItem label={t6('C06.col.project')}>{current.study.project || t6('C06.row.project.none')}</MetadataListItem>
                <MetadataListItem label={t6('C06.col.words')}><WordsCell r={current} /></MetadataListItem>
              </MetadataList>
            </VStack>
            <RowDetail r={current} backQuery={backQuery(current.study.slug)} />
          </VStack>
        </BottomSheet>
      )}
    </>
  )
}

// ---------- The open row: owed by you, to come from the team, left out ----------

function owedLines(o: Owed): { label: string; lines: ReactNode[] } {
  const where = <Text type="supporting" color="secondary" key="where">{t6('C06.owed.where', { path: o.where })}</Text>
  switch (o.kind) {
    case 'figure':
      return {
        label: t6('C06.owed.figure', { caption: o.caption }),
        lines: [
          o.shows && <Text type="supporting" color="secondary" key="shows">{t6('C06.owed.figure.shows', { what: o.shows })}</Text>,
          (o.dummy || o.noFaces) && (
            <Text type="supporting" color="secondary" key="how">
              {[o.dummy && t6('C06.owed.figure.dummy'), o.noFaces && t6('C06.owed.figure.nofaces')].filter(Boolean).join(' ')}
            </Text>
          ),
          where,
        ].filter(Boolean),
      }
    case 'recording':
      return { label: t6('C06.owed.recording'), lines: [where] }
    case 'words-none':
      return { label: t6('C06.owed.words.none'), lines: [where] }
    case 'words-under':
      return { label: t6('C06.owed.words.under', { words: num(o.words) }), lines: [where] }
    case 'words-over':
      return { label: t6('C06.owed.words.over', { words: num(o.words), n: num(o.cut) }), lines: [where] }
    case 'check':
      return { label: t6('C06.owed.check', { what: o.what }), lines: [where] }
    case 'illustration':
      return { label: t6('C06.illus.item', { caption: o.caption }), lines: [where] }
  }
}

const comeLabel = (c: Come) =>
  c.kind === 'cover' ? t6('C06.come.cover') : t6(c.kind === 'figma' ? 'C06.come.figma' : c.kind === 'repo' ? 'C06.come.repo' : 'C06.come.recording', { what: c.what })
const comeState = (c: Come) => t6(c.state === 'blocked' ? 'C06.come.state.blocked' : c.state === 'planned' ? 'C06.come.state.planned' : 'C06.come.state.waiting')

/** One group of the open row: its label in parentheses, an optional line that holds for the whole group, then one item per line. */
function Group({ label, intro, children }: { label: string; intro?: string; children: ReactNode[] }) {
  return (
    <VStack gap={2}>
      <Text type="note" color="secondary">{label}</Text>
      {intro && <Text type="supporting" color="secondary">{intro}</Text>}
      <List density="compact" edge="flush">{children}</List>
    </VStack>
  )
}

const owedItem = (o: Owed, i: number) => {
  const { label, lines } = owedLines(o)
  return <ListItem key={i} label={<Text>{label}</Text>} description={lines.length ? <VStack gap={0.5}>{lines}</VStack> : undefined} align="first-line" />
}

function RowDetail({ r, backQuery }: { r: Row; backQuery: string }) {
  // One rule with the row's count (model.ts `blocks`): "owed by you" holds only what holds the case study back; what the owner may
  // still make but that does not hold it back (an optional figure, a reading time not counted yet) is its own group, never counted.
  const owed = r.owed.filter(blocks)
  const optional = r.owed.filter((o) => !blocks(o) && o.kind !== 'illustration')
  const illustrations = r.owed.filter((o) => o.kind === 'illustration')
  // Groups with items sit side by side; an empty one is one line under them (a Draft or Held row only), never a column of its own.
  const settledRow = r.status === 'ready' || r.status === 'published'
  const empties = settledRow
    ? []
    : [!owed.length && t6('C06.owed.none'), !r.come.length && t6('C06.come.none'), !r.left.length && t6('C06.left.none')].filter(Boolean)
  return (
    <VStack gap={6} paddingBlock={2}>
      {r.status === 'ready' && (
        <VStack gap={1}>
          <Text>{t6('C06.row.publish')}</Text>
          <Text type="supporting" color="secondary">{t6('C06.row.publish.where', { path: PUBLISH_FIELD })}</Text>
        </VStack>
      )}
      {r.status === 'published' && <Text>{t6('C06.row.published')}</Text>}
      {r.status === 'held' && r.wasPublic && <Text>{t6('C06.row.held.note')}</Text>}
      {(r.status === 'draft' || (r.status === 'held' && !r.wasPublic)) && <Text type="supporting" color="secondary">{statusMeans(r.status)}</Text>}

      {(owed.length > 0 || optional.length > 0 || illustrations.length > 0 || r.come.length > 0 || r.left.length > 0) && (
        <div className="np-owner-groups">
          {owed.length > 0 && <Group label={t6('C06.owed.label')}>{owed.map(owedItem)}</Group>}
          {optional.length > 0 && <Group label={t6('C06.optional.label')} intro={t6('C06.optional.intro')}>{optional.map(owedItem)}</Group>}
          {illustrations.length > 0 && <Group label={t6('C06.illus.label')} intro={t6('C06.illus.intro')}>{illustrations.map(owedItem)}</Group>}
          {r.come.length > 0 && (
            <Group label={t6('C06.come.label')}>
              {r.come.map((c, i) => <ListItem key={i} label={<Text>{comeLabel(c)}</Text>} description={<Text type="supporting" color="secondary">{comeState(c)}</Text>} />)}
            </Group>
          )}
          {r.left.length > 0 && (
            <Group label={t6('C06.left.label')} intro={t6('C06.left.intro')}>
              {r.left.map((f) => (
                <ListItem
                  key={f.id}
                  label={<Text>{t6('C06.left.item', { fact: f.fact })}</Text>}
                  description={<Link href="#/owner/facts" type="supporting" hasUnderline color="primary">{t6('C06.left.settle')}</Link>}
                />
              ))}
            </Group>
          )}
        </div>
      )}
      {empties.length > 0 && <Text type="supporting" color="secondary">{empties.join(' ')}</Text>}

      <HStack gap={6} vAlign="center" wrap="wrap">
        {isDraft(r) && <ReadDraft r={r} />}
        <Link href={`#/owner/preview/${r.study.slug}?${backQuery}`} hasUnderline color="primary" label={t6('C06.row.preview.aria', { title: r.study.title })}>
          {t6('C06.row.preview')}
        </Link>
        <Text type="supporting" color="secondary">{t6('C06.list.reload')}</Text>
      </HStack>
    </VStack>
  )
}

