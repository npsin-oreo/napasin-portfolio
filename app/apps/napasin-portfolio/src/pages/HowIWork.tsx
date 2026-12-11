import { Heading } from '@astryxdesign/core/Heading'
import { VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { ts } from '~/content/copyServices'

const POINTS = [
  { title: ts('C05.how.1.title'), text: ts('C05.how.1.text') },
  { title: ts('C05.how.2.title'), text: ts('C05.how.2.text') },
  { title: ts('C05.how.3.title'), text: ts('C05.how.3.text') },
] as const

/**
 * "How I work" (C-05 R5, C-04 R7): the owner's three points, one block shown on Services and About from the same keys (C05.how.*).
 * The section label, the heading, then the three points three-up (the case study's rule: three-up only for three), one column on a
 * phone. Each point: its number as a label, its title, its text in secondary ink. Separated by space only.
 */
export function HowIWork({ id = 'np-how', layout = 'stacked', onField = false }: { id?: string; layout?: 'stacked' | 'aside'; onField?: boolean }) {
  // On the cobalt field (About) the heading is display text, so it is lime (owner 2026-12-10, f-05); on the ground it stays ink.
  const color = onField ? 'accent' : 'primary'
  // `aside` (About, C-04): on the page grid like the page's other sections, the label and heading on the left three columns, the three
  // points on nine. `stacked` (Services) is unchanged.
  if (layout === 'aside') {
    return (
      <section className="np-grid np-how-aside" aria-labelledby={id}>
        <VStack gap={2}>
          <Text type="note" color="secondary"><span className="np-as-written">{ts('C05.how.label')}</span></Text>
          <Heading level={2} type="display-3" id={id} color={color}>{ts('C05.how.title')}</Heading>
        </VStack>
        <Points />
      </section>
    )
  }
  return (
    <VStack as="section" gap={6} aria-labelledby={id}>
      <VStack gap={2}>
        <Text type="note" color="secondary"><span className="np-as-written">{ts('C05.how.label')}</span></Text>
        <Heading level={2} type="display-3" id={id} color={color}>{ts('C05.how.title')}</Heading>
      </VStack>
      <Points />
    </VStack>
  )
}

function Points() {
  return (
    <div className="np-cols np-cols--3">
      {POINTS.map((p, i) => (
        <VStack key={p.title} gap={3}>
          <Text type="note" color="secondary" hasTabularNumbers>({String(i + 1).padStart(2, '0')})</Text>
          <VStack gap={2}>
            <Heading level={3}>{p.title}</Heading>
            <Text color="secondary">{p.text}</Text>
          </VStack>
        </VStack>
      ))}
    </div>
  )
}
