import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { List, ListItem } from '@astryxdesign/core/List'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { proportional, Table, type TableColumn } from '@astryxdesign/core/Table'
import { Text } from '@astryxdesign/core/Text'
import { Page } from '~/pages/Shell'
import { useIsPhone } from '~/pages/shared'
import { t6 } from './copy'
import { factsToSettle, settledFacts } from './model'
import { listHref, OwnerShell, SampleBanner } from './OwnerShell'

type Open = ReturnType<typeof factsToSettle>[number]
type Settled = ReturnType<typeof settledFacts>[number]

/** A fact's name with its id beside it, as the facts list names it ("F-06"). */
function FactName({ fact, id }: { fact: string; id: string }) {
  return (
    <VStack gap={0.5}>
      <Text weight="medium">{fact}</Text>
      <Text type="supporting" color="secondary">{id}</Text>
    </VStack>
  )
}

function Values({ f }: { f: Open }) {
  return (
    <VStack gap={3}>
      {f.values.map((v, i) => (
        <VStack key={i} gap={0.5}>
          <Text>{v.value}</Text>
          <Text type="supporting" color="secondary">{t6('C06.facts.value.source', { source: v.source })}</Text>
        </VStack>
      ))}
    </VStack>
  )
}
const leftOut = (f: Open) => (f.pages.length ? f.pages.join(', ') : t6('C06.facts.left.none'))
const asOf = (f: Settled) => (f.asOf === 'none' ? t6('C06.facts.asof.none') : f.asOf === 'na' ? t6('C06.facts.asof.na') : f.asOf)

/**
 * Facts (C-06 step 6, R6): the facts list of the content source, shown and never decided here. From the same table-page frame as the
 * list: header with the way back, then the facts to settle (each value with where it was found, and the pages it is left out of), then
 * the settled ones. At 390 each table is a List with dividers.
 */
export function OwnerFacts({ params }: { params: URLSearchParams }) {
  const state = params.get('state')
  const open = factsToSettle(state)
  const settled = settledFacts()
  const isPhone = useIsPhone()
  // "Back to the list" keeps the list as it was left: the filter and open rows ride along in the address.
  const back = listHref({ needs: params.get('needs') === '1', open: (params.get('open') ?? '').split(',').filter(Boolean), state: state === 'settled' ? null : state })

  const openColumns: TableColumn<Open>[] = [
    { key: 'fact', header: t6('C06.facts.col.fact'), width: proportional(1.2, { minWidth: 200 }), renderCell: (f) => <FactName fact={f.fact} id={f.id} /> },
    { key: 'values', header: t6('C06.facts.col.values'), width: proportional(2.4, { minWidth: 320 }), renderCell: (f) => <Values f={f} /> },
    { key: 'left', header: t6('C06.facts.col.left'), width: proportional(1.2, { minWidth: 180 }), renderCell: (f) => <Text color="secondary">{leftOut(f)}</Text> },
  ]
  const settledColumns: TableColumn<Settled>[] = [
    { key: 'fact', header: t6('C06.facts.settled.col.fact'), width: proportional(1.2, { minWidth: 200 }), renderCell: (f) => <FactName fact={f.fact} id={f.id} /> },
    { key: 'value', header: t6('C06.facts.settled.col.value'), width: proportional(2.4, { minWidth: 320 }), renderCell: (f) => <Text>{f.value}</Text> },
    { key: 'source', header: t6('C06.facts.settled.col.source'), width: proportional(1.2, { minWidth: 160 }), renderCell: (f) => <Text color="secondary">{f.source}</Text> },
    { key: 'asof', header: t6('C06.facts.settled.col.asof'), width: proportional(0.6, { minWidth: 100 }), renderCell: (f) => <Text color="secondary">{asOf(f)}</Text> },
  ]

  return (
    <OwnerShell title={t6('C06.page.title.facts')}>
      <Page gap={10}>
        {state && <SampleBanner back="#/owner/facts" />}
        <div className="np-grid np-owner-head">
          <VStack gap={3} className="np-owner-title">
            <Text type="note" color="secondary">{t6('C06.facts.label')}</Text>
            <Heading level={1}>{t6('C06.facts.title')}</Heading>
            <Text color="secondary">{t6('C06.facts.intro')}</Text>
          </VStack>
          <HStack gap={6} wrap="wrap" className="np-owner-links">
            <Link href={back} hasUnderline color="primary">{t6('C06.facts.back')}</Link>
            <Link href="#/" hasUnderline color="primary">{t6('C06.facts.home')}</Link>
          </HStack>
        </div>

        <VStack gap={4} as="section" aria-labelledby="np-facts-open">
          <Text type="note" color="secondary" id="np-facts-open">{t6('C06.facts.open.label')}</Text>
          {open.length === 0 ? (
            <VStack gap={2}>
              <Heading level={2}>{t6('C06.facts.allClear.title')}</Heading>
              <Text color="secondary">{t6('C06.facts.allClear.line')}</Text>
            </VStack>
          ) : (
            <>
              {isPhone ? (
                <List hasDividers edge="flush">
                  {open.map((f) => (
                    <ListItem
                      key={f.id}
                      label={<FactName fact={f.fact} id={f.id} />}
                      description={
                        <VStack gap={3} paddingBlockStart={2}>
                          <Values f={f} />
                          <Text type="supporting" color="secondary">{t6('C06.facts.col.left')}: {leftOut(f)}</Text>
                        </VStack>
                      }
                      align="first-line"
                    />
                  ))}
                </List>
              ) : (
                <Table data={open} columns={openColumns} idKey="id" verticalAlign="top" density="compact" />
              )}
              <Text type="supporting" color="secondary">{t6('C06.facts.settle.how')}</Text>
            </>
          )}
        </VStack>

        <VStack gap={4} as="section" aria-labelledby="np-facts-settled">
          <Text type="note" color="secondary" id="np-facts-settled">{t6('C06.facts.settled.label')}</Text>
          {settled.length === 0 ? (
            <Text color="secondary">{t6('C06.facts.settled.empty')}</Text>
          ) : isPhone ? (
            <List hasDividers edge="flush">
              {settled.map((f) => (
                <ListItem
                  key={f.id}
                  label={<FactName fact={f.fact} id={f.id} />}
                  description={
                    <VStack gap={1} paddingBlockStart={2}>
                      <Text>{f.value}</Text>
                      <Text type="supporting" color="secondary">{f.source} · {t6('C06.facts.settled.col.asof')}: {asOf(f)}</Text>
                    </VStack>
                  }
                  align="first-line"
                />
              ))}
            </List>
          ) : (
            <Table data={settled} columns={settledColumns} idKey="id" verticalAlign="top" density="compact" />
          )}
          <Text type="supporting" color="secondary">{t6('C06.facts.settled.note')}</Text>
        </VStack>
      </Page>
    </OwnerShell>
  )
}
