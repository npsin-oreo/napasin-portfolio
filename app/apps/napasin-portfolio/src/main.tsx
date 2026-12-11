import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import { Text } from '@astryxdesign/core/Text'
import { npTheme } from '~/built/np'
// The one face is bundled (Fontsource), not fetched from a font service: Bricolage Grotesque, for every role (owner 2026-12-10: no
// face that looks like code).
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '~/index.css'
import { useColorMode } from '~/pages/play'
import { astryxOverrides, t } from '~/content/copy'
import { publicProject, publicStudy } from '~/content/site'
import { installNav, parseHash, sectionOf, useHash, useRouteScroll } from '~/pages/nav'
import { Home } from '~/pages/Home'
import { Page, Shell } from '~/pages/Shell'
import { Work } from '~/pages/Work'
// C-06: the owner view, a lazy chunk of the prototype build only. `npm run build:public` (mode "public") folds this to null, so the
// public bundle holds no owner route, code or copy (R4); `npm run check:public` proves it.
import { lazy, Suspense, useEffect } from 'react'
const OwnerView = import.meta.env.MODE === 'public' ? null : lazy(() => import('~/owner/OwnerView'))

// f-09: home and the work index are in the first chunk (a visitor arrives on one of them); every other page is its own chunk, fetched
// when a link to it is pointed at or focused, or when the page is opened.
const pages = {
  about: () => import('~/pages/About'),
  case: () => import('~/pages/Case'),
  project: () => import('~/pages/Project'),
  services: () => import('~/pages/Services'),
  state: () => import('~/pages/RecordingState'),
}
const About = lazy(() => pages.about().then((m) => ({ default: m.About })))
const CaseStudy = lazy(() => pages.case().then((m) => ({ default: m.CaseStudy })))
const Project = lazy(() => pages.project().then((m) => ({ default: m.Project })))
const Services = lazy(() => pages.services().then((m) => ({ default: m.Services })))
const RecordingState = lazy(() => pages.state().then((m) => ({ default: m.RecordingState })))
const fetched = new Set<string>()
function prefetchFor(href: string) {
  const path = parseHash(href.replace(/^#/, '')).path
  const which = path === '/about' || path === '/resume' ? 'about' : path.startsWith('/case/') ? 'case' : path.startsWith('/project/') ? 'project' : path === '/services' ? 'services' : null
  if (!which || fetched.has(which)) return
  fetched.add(which)
  void pages[which]()
}
if (typeof window !== 'undefined') {
  const onIntent = (e: Event) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#/"]')
    if (a) prefetchFor(a.getAttribute('href') ?? '')
  }
  window.addEventListener('pointerover', onIntent, { passive: true })
  window.addEventListener('touchstart', onIntent, { passive: true })
  window.addEventListener('focusin', onIntent)
}

/**
 * While a page's chunk arrives: the same plain frame as index.html's static shell (the ground and the name), never a blank page.
 */
function Boot() {
  return (
    <div className="np-boot" aria-busy="true">
      <p className="np-boot-name">{t('C00.shell.brand')}</p>
    </div>
  )
}

/**
 * Not found (C-00): f-10 (audit N1), on the grid like every other page, left-aligned: the label, the display line, one line at the
 * measure, then the two ways out as underlined links (the direction: no filled or outlined buttons in main views). The same answer for
 * an unknown address and a case study that is not public, so a draft's title is never shown. The contact band follows, as everywhere.
 */
function NotFound() {
  return (
    <Shell screen="other" exactTitle={t('C00.notfound.page.title')}>
      <Page paddingBlock={10}>
        <VStack gap={6} maxWidth={992}>
          <VStack gap={5}>
            <Text type="note" color="secondary">{t('C00.notfound.label')}</Text>
            <Heading level={1} type="display-1" textWrap="balance">{t('C00.notfound.title')}</Heading>
          </VStack>
          <VStack maxWidth={640}>
            <Text type="large" color="secondary">{t('C00.notfound.line')}</Text>
          </VStack>
          <HStack gap={6} wrap="wrap">
            <Link href="#/work" hasUnderline color="primary" className="np-hit">{t('C00.notfound.work')}</Link>
            <Link href="#/" hasUnderline color="primary" className="np-hit">{t('C00.notfound.home')}</Link>
          </HStack>
        </VStack>
      </Page>
    </Shell>
  )
}

/**
 * Routes of the cases: #/ (C-01), #/work[?tag=] (C-01), #/case/<slug>[?figure=<n>] (C-02), #/project/<slug> (C-02). A case study answers
 * only when it is public and its body is written; a project only when it has two or more public case studies (R5). Anything else
 * answers Not found (C-00 R4). About, résumé, Services and the owner view answer Not found until their cases land.
 */
function Route({ path, params }: { path: string; params: URLSearchParams }) {
  if (OwnerView && (path === '/owner' || path.startsWith('/owner/'))) return <OwnerView path={path} params={params} />
  if (path === '/') return <Home />
  if (path === '/work') return <Work tag={params.get('tag')} />
  // C-04: About holds the résumé; #/resume and ?section=resume land on its résumé part.
  if (path === '/about' || path === '/resume') return <About toResume={sectionOf(path, params) === 'resume'} printOff={params.get('print') === 'off'} />
  if (path === '/services') return <Services />
  if (path.startsWith('/case/')) {
    const study = publicStudy(path.slice('/case/'.length))
    if (study) return <CaseStudy key={study.slug} study={study} figure={Number(params.get('figure')) || undefined} />
  }
  if (path.startsWith('/project/')) {
    const project = publicProject(path.slice('/project/'.length))
    if (project) return <Project key={project.slug} project={project} />
  }
  if (path === '/state/recording') return <RecordingState show={params.get('show')} />
  return <NotFound />
}

function App() {
  const [mode] = useColorMode()
  const hash = useHash()
  useRouteScroll(hash)
  const { path, params } = parseHash(hash)
  // The static shell's ground follows the colour mode (index.html reads it before the script; this keeps it in step after a switch).
  useEffect(() => { document.documentElement.dataset.npMode = mode }, [mode])
  return (
    <InternationalizationProvider locale="en" overrides={astryxOverrides}>
      <Theme theme={npTheme} mode={mode}>
        <Suspense fallback={<Boot />}>
          <Route path={path} params={params} />
        </Suspense>
      </Theme>
    </InternationalizationProvider>
  )
}

installNav()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
