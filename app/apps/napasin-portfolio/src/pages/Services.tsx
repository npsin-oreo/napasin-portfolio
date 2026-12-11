import { Card } from '@astryxdesign/core/Card'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { ts, type ServicesKey } from '~/content/copyServices'
import { person, publicStudy, type Study } from '~/content/site'
import { caseHref, CONTACT_ID, ContactAnchor, CopyEmailButton, Cover, useCopyEmail, useIsPhone, usePageDescription } from './shared'
import { FieldPage, Page, Shell } from './Shell'
import { HowIWork } from './HowIWork'
import { ownRatio } from './parts'

/**
 * The four offers (R1) and their proof (R2, case Assumptions): board Ord 3 and 5 for AI product design, 1 for service design, 2 and 4 for
 * product design (no case study twice on the page), 7 for design ops. A proof is shown only while its case study is public (C-00 R4); an
 * offer with none keeps its title, line and what you get, with no proof label (state "offer without proof"). At most two proofs per offer
 * (Flow 1: "one or two").
 */
const OFFERS: { n: 1 | 2 | 3 | 4; proof: string[] }[] = [
  { n: 1, proof: ['presscribe-clinical-notes', 'symptom-checker'] },
  { n: 2, proof: ['clinic-from-zero'] },
  { n: 3, proof: ['clinic-operating-interface', 'nursing-handover'] },
  { n: 4, proof: ['atelier'] },
]

const WAYS = ['project', 'embedded', 'advisory'] as const

const nn = (i: number) => `(${String(i).padStart(2, '0')})`

/**
 * Services (C-05), from Astryx's course-detail template: a long page for an offering in two columns, the pitch read in the main column
 * and the way in held in a sticky rail. Adapted to the Studio look: the label and the light display line on eight columns with the
 * status on three; then the main column on eight (the offers, How I work, ways to work together) and the rail on three, a raised Card
 * on the ground's ladder, where the conversation starts. No price, no form, no filled button: Email me and LinkedIn are underlined
 * text and Copy email is the contact band's own control. One column at 390, the rail after the main column. The cobalt contact band closes the page as on every page.
 * Grid: hierarchical (12 columns: 8 + 1 + 3).
 */
export function Services() {
  usePageDescription(ts('C05.page.description'))
  // At 390 the way in is the cobalt band at the foot, carrying the start words; the raised card is drawn at 1440 only (ui-critic round 1).
  const isPhone = useIsPhone()
  // Flow 2: Back from a proof case study returns to the same place: nav.ts keeps the place of every history entry (f-09).
  return (
    <Shell
      screen="services"
      exactTitle={ts('C05.page.title')}
      contact={isPhone ? { label: ts('C05.start.label'), heading: ts('C05.start.title'), line: ts('C05.start.line'), subject: ts('C05.start.email.subject'), body: ts('C05.start.email.body') } : undefined}
    >
      <Page>
        {/* R3: the status and the one line sit under the headline, on its column, not floating beside it. */}
        <VStack gap={5} maxWidth={992}>
          <Text type="note" color="secondary">{ts('C05.hero.label')}</Text>
          <Heading level={1} type="display-1" textWrap="balance">{ts('C05.hero.title')}</Heading>
          <VStack gap={2}>
            <HStack gap={4} vAlign="center" wrap="wrap">
              <HStack gap={2} vAlign="center">
                <StatusDot variant="accent" label={person.status} />
                <Text type="note">{person.status}</Text>
              </HStack>
              {isPhone && <Link as={ContactAnchor} href={`#${CONTACT_ID}`} type="supporting" color="primary" hasUnderline className="np-hit">{ts('C05.hero.start')}</Link>}
            </HStack>
            <Text type="large" color="secondary">{ts('C05.hero.line')}</Text>
          </VStack>
        </VStack>

        <div className="np-grid np-svc">
          <VStack as="section" gap={8} aria-labelledby="np-offers" className="np-svc-main">
            <Text as="h2" id="np-offers" type="note" color="secondary"><span className="np-as-written">{ts('C05.offers.label')}</span></Text>
            <VStack gap={10}>
              {OFFERS.map((o) => <Offer key={o.n} n={o.n} proof={o.proof} />)}
            </VStack>
          </VStack>

          {!isPhone && (
            <VStack className="np-svc-rail">
              <Start />
            </VStack>
          )}
        </div>
      </Page>

      {/* R1: How I work in the same form and grid as on About: the cobalt band, label and heading on three columns, the points on nine. */}
      {/* f-12 (gate): no name on the band; the section inside is named by its heading, so the page has one "How I work". */}
      <FieldPage>
        <HowIWork layout="aside" id="np-how" onField />
      </FieldPage>

      {/* Ways to work together on the same 3 + 9 split, so the page's lower half reads on one grid. */}
      <Page paddingBlock={10}>
        <section className="np-grid np-how-aside" aria-labelledby="np-together">
          <VStack gap={2}>
            <Text type="note" color="secondary">{ts('C05.together.label')}</Text>
            <Heading level={2} type="display-3" id="np-together">{ts('C05.together.title')}</Heading>
          </VStack>
          <VStack gap={5}>
            {WAYS.map((w) => (
              <div key={w} className="np-point-split np-point-split--8">
                <Heading level={3}>{ts(`C05.together.${w}.title` as ServicesKey)}</Heading>
                <Text type="large" color="secondary">{ts(`C05.together.${w}.text` as ServicesKey)}</Text>
              </div>
            ))}
          </VStack>
        </section>
      </Page>
    </Shell>
  )
}

/** One offer: its number and title on three of eight columns; the line, what you get and the proof on five. One column on a phone. */
function Offer({ n, proof }: { n: 1 | 2 | 3 | 4; proof: string[] }) {
  const studies = proof.map(publicStudy).filter((s): s is Study => Boolean(s)).slice(0, 2)
  const key = (part: 'title' | 'line' | 'get') => ts(`C05.offers.${n}.${part}` as ServicesKey)
  return (
    <article className="np-split np-reveal" aria-labelledby={`np-offer-${n}`}>
      <VStack gap={2}>
        <Text type="note" color="secondary" hasTabularNumbers>{nn(n)}</Text>
        <Heading level={3} type="display-3" id={`np-offer-${n}`}>{key('title')}</Heading>
      </VStack>
      <VStack gap={5}>
        <VStack gap={2}>
          <Text>{key('line')}</Text>
          <Text color="secondary">{key('get')}</Text>
        </VStack>
        {studies.length > 0 && (
          <VStack gap={3}>
            {studies.map((s) => <Proof key={s.slug} s={s} />)}
          </VStack>
        )}
      </VStack>
    </article>
  )
}

/**
 * A proof: the case study's animated cover small beside its title and its result in words (for PresScribe the settled F-24). One link,
 * a transparent ClickableCard like a work tile; the cover zooms and the title turns lime under the pointer.
 */
function Proof({ s }: { s: Study }) {
  return (
    <div className="np-tile np-proof" data-cursor={t('C00.shell.cursor')}>
      <ClickableCard href={caseHref(s)} label={ts('C05.offers.proof.aria', { title: s.title })} padding={0} variant="transparent">
        <HStack gap={3} vAlign="center">
          <VStack width={112} className="np-proof-cover">
            <Cover image={s.cover} ratio={ownRatio(s)} still />
          </VStack>
          <VStack gap={1}>
            <Heading level={4}>{s.title}</Heading>
            {s.result && <Text type="note" color="secondary">{s.result}</Text>}
          </VStack>
        </HStack>
      </ClickableCard>
    </div>
  )
}

/**
 * Start a conversation (Flow 3, 4; f-10 R2, C3, C5): what to send, the address as the mail link (subject and the three lines to fill in
 * the body), and Copy email beside it, the contact band's own control (CopyEmailButton, its label live). One route to write, one to
 * copy: no "Email me", no LinkedIn (the band at the foot has it). Clipboard blocked: the address is selected and "Copy it by hand"
 * shows. A raised Card with no border (the mat rule), sticky beside the offers at 1440.
 */
function Start() {
  const { state, copy } = useCopyEmail('np-svc-email')
  // The body is written with its line breaks already encoded (%0A), so only the subject is encoded here.
  const mailto = `mailto:${person.email}?subject=${encodeURIComponent(ts('C05.start.email.subject'))}&body=${ts('C05.start.email.body')}`
  return (
    <Card variant="default" padding={6} className="np-mat">
      <VStack as="section" gap={6} aria-labelledby="np-start">
        <VStack gap={2}>
          <Text type="note" color="secondary">{ts('C05.start.label')}</Text>
          <Heading level={2} type="display-3" id="np-start">{ts('C05.start.title')}</Heading>
        </VStack>
        <Text color="secondary">{ts('C05.start.line')}</Text>
        <VStack gap={2} hAlign="start">
          <Link href={mailto} type="large" color="primary" hasUnderline label={ts('C05.start.email.aria', { email: person.email })}>
            <span id="np-svc-email">{ts('C05.start.address', { email: person.email })}</span>
          </Link>
          {state === 'failed' && <Text type="note" color="secondary" role="status">{ts('C05.state.copyfailed')}</Text>}
          <CopyEmailButton variant="ghost" size="sm" state={state} onCopy={() => { void copy() }} />
        </VStack>
      </VStack>
    </Card>
  )
}
