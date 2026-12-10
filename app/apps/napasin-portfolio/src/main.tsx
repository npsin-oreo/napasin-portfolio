import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Theme } from '@astryxdesign/core/theme'
import { Button } from '@astryxdesign/core/Button'
import { EmptyState } from '@astryxdesign/core/EmptyState'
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
import { parseHash, useHash, useScrollTopOnRoute } from '~/pages/shared'
import { About } from '~/pages/About'
import { CaseStudy } from '~/pages/Case'
import { Home } from '~/pages/Home'
import { Project } from '~/pages/Project'
import { RecordingState } from '~/pages/RecordingState'
import { Page, Shell } from '~/pages/Shell'
import { Services } from '~/pages/Services'
import { Work } from '~/pages/Work'
// C-06: the owner view, a lazy chunk of the prototype build only. `npm run build:public` (mode "public") folds this to null, so the
// public bundle holds no owner route, code or copy (R4); `npm run check:public` proves it.
import { lazy, Suspense } from 'react'
const OwnerView = import.meta.env.MODE === 'public' ? null : lazy(() => import('~/owner/OwnerView'))

/**
 * Not found (C-00): the label, one line, a way to all work and home (two actions, as EmptyState asks; the line itself says "write to me" and the contact band follows). The same answer for an
 * unknown address and a case study that is not public, so a draft's title is never shown. Astryx EmptyState; the label sits in its
 * decorative slot above the title (the title carries the meaning).
 */
function NotFound() {
  return (
    <Shell screen="other" exactTitle={t('C00.notfound.page.title')}>
      <Page paddingBlock={10}>
        <EmptyState
          headingLevel={1}
          icon={<Text type="note" color="secondary">{t('C00.notfound.label')}</Text>}
          title={t('C00.notfound.title')}
          description={t('C00.notfound.line')}
          actions={
            <>
              <Button variant="secondary" label={t('C00.notfound.work')} href="#/work" />
              <Button variant="ghost" label={t('C00.notfound.home')} href="#/" />
            </>
          }
        />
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
  if (OwnerView && (path === '/owner' || path.startsWith('/owner/'))) return <Suspense fallback={null}><OwnerView path={path} params={params} /></Suspense>
  if (path === '/') return <Home />
  if (path === '/work') return <Work tag={params.get('tag')} />
  // C-04: About holds the résumé; #/resume and ?section=resume land on its résumé part.
  if (path === '/about' || path === '/resume') return <About toResume={path === '/resume' || params.get('section') === 'resume'} printOff={params.get('print') === 'off'} />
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
  useScrollTopOnRoute(hash)
  const { path, params } = parseHash(hash)
  return (
    <InternationalizationProvider locale="en" overrides={astryxOverrides}>
      <Theme theme={npTheme} mode={mode}>
        <Route path={path} params={params} />
      </Theme>
    </InternationalizationProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
