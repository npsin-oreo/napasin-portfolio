import { useEffect, useState } from 'react'
import { DownloadIcon } from 'lucide-react'
import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Button } from '@astryxdesign/core/Button'
import { Heading } from '@astryxdesign/core/Heading'
import { Icon } from '@astryxdesign/core/Icon'
import { Link } from '@astryxdesign/core/Link'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t4, type Copy04Key } from '~/content/copy-c04'
import { ts } from '~/content/copyServices'
import { career, person, projectPage, publicStudies } from '~/content/site'
import { caseHref, useIsPhone, usePageDescription } from './shared'
import { goToSection } from './nav'
import { HowIWork } from './HowIWork'
import { FieldPage, Page, Shell } from './Shell'
import './about.css'

const portrait = `${import.meta.env.BASE_URL}images/me/napasin-portrait.jpg`
export const RESUME_ID = 'resume'

/** Years as the facts list writes them ("2022 to present") in the résumé's form ("2022 – present"). */
const yearsOf = (y: string) => y.replace(' to ', ' – ')

/** Texts of the three jobs (F-15 to F-17 carry employer, title and years; the line under each is uwd's). */
const JOB_TEXT: Copy04Key[] = ['C04.resume.job.looloo.text', 'C04.resume.job.jcco.text', 'C04.resume.job.workprint.text']

/**
 * R3: only projects with a public case study; each links to its project page when one exists (C-02 R5), else to its one public case
 * study. Symptom Checker waits for its project (F-34).
 */
const PROJECTS: { name: string; text: Copy04Key }[] = [
  { name: 'PresScribe', text: 'C04.resume.project.presscribe.text' },
  { name: 'KindMore', text: 'C04.resume.project.kindmore.text' },
  { name: 'Virtual Agent', text: 'C04.resume.project.va.text' },
  { name: 'Atelier', text: 'C04.resume.project.atelier.text' },
]
const projectLinks = PROJECTS.map((p) => {
  const page = projectPage(p.name)
  const study = publicStudies.find((s) => s.project === p.name)
  const href = page ? `#/project/${page.slug}` : study ? caseHref(study) : null
  return href ? { ...p, href } : null
}).filter((p): p is { name: string; text: Copy04Key; href: string } => !!p)

const SKILLS: [Copy04Key, Copy04Key][] = [
  ['C04.resume.skills.design.label', 'C04.resume.skills.design.items'],
  ['C04.resume.skills.research.label', 'C04.resume.skills.research.items'],
  ['C04.resume.skills.ai.label', 'C04.resume.skills.ai.items'],
  ['C04.resume.skills.tools.label', 'C04.resume.skills.tools.items'],
]
const EDUCATION: [Copy04Key, Copy04Key][] = [
  ['C04.resume.education.1.title', 'C04.resume.education.1.where'],
  ['C04.resume.education.2.title', 'C04.resume.education.2.where'],
  ['C04.resume.education.3.title', 'C04.resume.education.3.where'],
]
const PATH = ['craft', 'product', 'service', 'operations'] as const

/**
 * Print is not offered where the browser has none (no window.print) or in an in-app browser that ignores it (LINE, Facebook,
 * Instagram, WeChat). `?print=off` shows the same state for review.
 */
function canPrint(forceOff: boolean) {
  if (forceOff || typeof window === 'undefined' || typeof window.print !== 'function') return false
  return !/\b(FBAN|FBAV|Instagram|Line\/|MicroMessenger)\b/.test(navigator.userAgent)
}

/** The saved file is named by the document title (C04.print.doc.title) while the print dialog is open. */
function usePrintTitle() {
  useEffect(() => {
    let before = document.title
    const on = () => { before = document.title; document.title = t4('C04.print.doc.title') }
    const off = () => { document.title = before }
    window.addEventListener('beforeprint', on)
    window.addEventListener('afterprint', off)
    return () => { window.removeEventListener('beforeprint', on); window.removeEventListener('afterprint', off) }
  }, [])
}

/** "Save as PDF": opens the print dialog; its hint shows on hover and focus. Where print is not available, the line says so instead. */
function SaveAsPdf({ printable }: { printable: boolean }) {
  return (
    <VStack gap={2} hAlign="start" className="np-noprint">
      <Button
        variant="secondary"
        label={t4('C04.resume.save')}
        icon={<Icon icon={DownloadIcon} />}
        tooltip={printable ? t4('C04.resume.save.hint') : undefined}
        isDisabled={!printable}
        onClick={() => {
          if (!printable) return
          // The saved file is named by the title at the moment the dialog opens (some browsers read it before beforeprint).
          const before = document.title
          document.title = t4('C04.print.doc.title')
          window.print()
          window.setTimeout(() => { document.title = before }, 0)
        }}
      />
      {!printable && <Text type="supporting" color="secondary" role="status">{t4('C04.resume.save.unavailable')}</Text>}
    </VStack>
  )
}

/**
 * About and the résumé on one page (C-04, AC-08). Grid: hierarchical, on the 12-column page grid, one content edge at column 4 below the
 * head. Head from Astryx's side-gallery template (a copy column held off-balance against a picture): the display line on eight columns,
 * the portrait on three (the career line stays on home; Experience below says it). Then the path in four steps two-up on nine, "How I
 * work" (C-05's shared block) on the cobalt field, and the résumé from Astryx's course-detail template (sections down a reading column,
 * each headed on the left), which is also the print: the same nodes, laid out for A4 by about.css (R2).
 */
export function About({ toResume, printOff }: { toResume: boolean; printOff: boolean }) {
  const [hasPortrait, setHasPortrait] = useState(true)
  const printable = canPrint(printOff)
  usePageDescription(t4('C04.about.page.description'))
  usePrintTitle()
  // #/resume and ?section=resume land on the résumé: nav.ts scrolls to the section (f-09), the tab and the nav say résumé.

  return (
    <Shell screen={toResume ? 'resume' : 'about'} title={t4(toResume ? 'C04.resume.page.title' : 'C04.about.page.title')}>
      {/* The about part is left out of print (a wrapper outside the Layout, nothing between a Layout and its parts). */}
      <div className="np-noprint">
      <Page gap={10}>
        {/* Head */}
        <div className={`np-grid np-about-head${hasPortrait ? '' : ' np-about-head--bare'} np-noprint`}>
          <VStack gap={6} className="np-about-copy">
            <VStack gap={5}>
              <Text type="note" color="secondary">{t4('C04.about.id')}</Text>
              <Heading level={1} type="display-1" textWrap="balance">{t4('C04.about.headline')}</Heading>
            </VStack>
            <VStack maxWidth={640}>
              <Text type="large" color="secondary">{t4('C04.about.intro')}</Text>
            </VStack>
            {/* B1: Save as PDF lives on the résumé's head only; the hero keeps the jump. */}
            <HStack gap={5} vAlign="center" wrap="wrap">
              <Link
                href={`#/about?section=${RESUME_ID}`}
                hasUnderline
                color="accent"
                className="np-hit"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  goToSection(RESUME_ID)
                }}
              >
                {t4('C04.about.jump')}
              </Link>
            </HStack>
          </VStack>
          {hasPortrait && (
            <VStack as="figure" gap={2} className="np-about-portrait">
              <AspectRatio ratio={4 / 5} fit="cover" className="np-frame">
                <img src={portrait} alt={t4('C04.about.portrait.alt')} decoding="async" onError={() => setHasPortrait(false)} />
              </AspectRatio>
              <figcaption><Text type="note" color="secondary">{t4('C04.about.portrait.caption')}</Text></figcaption>
            </VStack>
          )}
        </div>

        {/* From craft to operations */}
        <section className="np-grid np-about-path np-reveal np-noprint" aria-labelledby="np-path">
          <Text as="h2" id="np-path" type="note" color="secondary">{t4('C04.about.path.label')}</Text>
          <ol className="np-cols np-cols--2 np-path-stages">
            {PATH.map((k, i) => (
              <li key={k} className="np-path-stage">
                <VStack gap={3}>
                  <Text type="note" color="secondary" hasTabularNumbers>({String(i + 1).padStart(2, '0')})</Text>
                  <Heading level={3} type="display-3">{t4(`C04.about.path.${k}.title` as Copy04Key)}</Heading>
                  <Text color="secondary">{t4(`C04.about.path.${k}.text` as Copy04Key)}</Text>
                </VStack>
              </li>
            ))}
          </ol>
        </section>
      </Page>

      {/* How I work: the shared block (C05.how.*, R7) on the cobalt field, beside its label like every section */}
      {/* f-12 (gate): no name on the band; the section inside is named by its heading, so the page has one "How I work". */}
      <FieldPage>
        <HowIWork layout="aside" id="np-how-about" onField />
      </FieldPage>
      </div>

      <Resume printable={printable} />
    </Shell>
  )
}

/** One résumé section: its heading on the left three columns, its entries on the next seven (one column at 390 and in print). */
function CvSection({ id, heading, children }: { id: string; heading: string; children: React.ReactNode }) {
  return (
    <section className="np-grid np-cv-row" aria-labelledby={id}>
      <Heading level={3} id={id}>{heading}</Heading>
      <div className="np-cv-body">{children}</div>
    </section>
  )
}

function Resume({ printable }: { printable: boolean }) {
  const isPhone = useIsPhone()
  const linkedin = t4('C04.resume.link.linkedin')
  const github = t4('C04.resume.link.github')
  return (
    <Page gap={10}>
      <div id={RESUME_ID} className="np-cv">
          {/* Screen head: label, title, summary, Save as PDF */}
          <div className="np-grid np-cv-head np-noprint">
            <Text as="p" type="note" color="secondary">{t4('C04.resume.label')}</Text>
            <VStack gap={4}>
              <Heading level={2} type="display-2">{t4('C04.resume.title')}</Heading>
              <Text type="large" color="secondary">{t4('C04.resume.summary')}</Text>
            </VStack>
            <SaveAsPdf printable={printable} />
          </div>

          {/* Print head: name, title, contact as text (no phone, R4) */}
          <div className="np-cv-print" aria-hidden>
            <p className="np-cv-name">{person.name}</p>
            <p>{t4('C04.print.title')} · {t4('C04.print.place')}</p>
            <p className="np-cv-contact">{person.email} · {linkedin} · {github}</p>
            <p className="np-cv-summary">{t4('C04.resume.summary')}</p>
          </div>

          <div className="np-cv-sections">
            <CvSection id="np-cv-exp" heading={t4('C04.resume.experience.heading')}>
              <ol className="np-cv-list np-cv-list--jobs">
                {career.map((c, i) => (
                  <li key={c.org} className="np-cv-entry">
                    <Text type="note" color="secondary">{yearsOf(c.years)}</Text>
                    <VStack gap={1}>
                      <Text weight="medium">{c.role ? `${c.role}, ${c.org}` : c.org}</Text>
                      <Text color="secondary">{t4(JOB_TEXT[i])}</Text>
                    </VStack>
                  </li>
                ))}
              </ol>
            </CvSection>

            <CvSection id="np-cv-projects" heading={t4('C04.resume.projects.heading')}>
              <ul className="np-cv-list np-cv-list--projects">
                {projectLinks.map((p) => (
                  <li key={p.name}>
                    <VStack gap={1}>
                      <Link href={p.href} hasUnderline color="primary" className="np-hit" label={t4('C04.resume.project.link.aria', { project: p.name })}>{p.name}</Link>
                      <Text color="secondary">{t4(p.text)}</Text>
                    </VStack>
                  </li>
                ))}
              </ul>
            </CvSection>

            <CvSection id="np-cv-skills" heading={t4('C04.resume.skills.heading')}>
              <MetadataList columns={isPhone ? 'single' : 2} label={{ position: 'top' }}>
                {SKILLS.map(([label, items]) => (
                  <MetadataListItem key={label} label={t4(label)}>
                    <Text>{t4(items)}</Text>
                  </MetadataListItem>
                ))}
              </MetadataList>
            </CvSection>

            <CvSection id="np-cv-edu" heading={t4('C04.resume.education.heading')}>
              <ul className="np-cv-list np-cv-list--edu">
                {EDUCATION.map(([title, where]) => (
                  <li key={title}>
                    <VStack gap={1}>
                      <Text weight="medium">{t4(title)}</Text>
                      <Text color="secondary">{t4(where)}</Text>
                    </VStack>
                  </li>
                ))}
              </ul>
            </CvSection>

            <CvSection id="np-cv-lang" heading={t4('C04.resume.languages.heading')}>
              <Text>{t4('C04.resume.languages.text')}</Text>
            </CvSection>
          </div>
      </div>
    </Page>
  )
}
