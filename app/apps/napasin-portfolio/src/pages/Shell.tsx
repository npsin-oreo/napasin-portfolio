import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react'
// C-06: the preview bar of the owner view (ShellBannerContext).
import { createContext, useContext } from 'react'
import { AppShell } from '@astryxdesign/core/AppShell'
import { Heading } from '@astryxdesign/core/Heading'
import { Layout, LayoutContent } from '@astryxdesign/core/Layout'
import { Link } from '@astryxdesign/core/Link'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav'
import { t } from '~/content/copy'
import { person } from '~/content/site'
import { BangkokTime, CursorLabel, ThemeDot, useReveal } from './play'
import { goToTop, routeWith, useHash } from './nav'
import { CONTACT_ID, ContactAnchor, CopyEmailButton, FieldBand, mobileMenu, useCopyEmail, useIsPhone, usePageTitle } from './shared'

export type Screen = 'home' | 'work' | 'experiments' | 'case' | 'about' | 'resume' | 'services' | 'other'

/** The page frame: 1360 wide with a 24px inset, so the column grid is 1312 at 1440. The top nav lines up with it (theme.ts). */
export const PAGE_WIDTH = 1360

/** One page column on the 12 / 8 / 4 grid (play.css `.np-page`). */
export function Page({ children, gap = 10, paddingBlock = 8 }: { children: ReactNode; gap?: 6 | 8 | 10; paddingBlock?: 8 | 10 }) {
  return (
    <Layout
      height="auto"
      contentWidth={PAGE_WIDTH}
      content={
        <LayoutContent padding={6} isScrollable={false}>
          <VStack gap={gap} paddingBlock={paddingBlock} className="np-page">{children}</VStack>
        </LayoutContent>
      }
    />
  )
}

/** A full-width band in the field colour holding one page column (the experiments on home, the head of a case study). */
/** `paddingBlock`: 10 by default; the head of a case study or project is a short band (8, f-06). */
export function FieldPage({ children, gap = 8, label, id, paddingBlock = 10 }: { children: ReactNode; gap?: 6 | 8 | 10; label?: string; id?: string; paddingBlock?: 8 | 10 }) {
  return (
    <FieldBand as="section" label={label} id={id}>
      <Layout
        height="auto"
        contentWidth={PAGE_WIDTH}
        content={
          <LayoutContent padding={6} isScrollable={false}>
            <VStack gap={gap} paddingBlock={paddingBlock} className="np-page">{children}</VStack>
          </LayoutContent>
        }
      />
    </FieldBand>
  )
}

/**
 * The frame, from Astryx block "AppShell - Top Nav Only", made plain after Vucko's header: the name as a label at the nav's own size and
 * weight, the six links lower-case, then the time in Bangkok and the theme dot. The nav sits on the ground at the page column's edge.
 * Every page ends on the contact band in the field colour and the name set very large.
 */
/** The header name: a link home whose accessible name is the full name (C00.shell.brand.aria), at 390 and in the drawer too. */
const BrandLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function BrandLink(props, ref) {
  return <a {...props} ref={ref} aria-label={t('C00.shell.brand.aria')} />
})

/** `title`: the page's own title for the browser tab (C00.shell.page.title); none on home. `exactTitle` is used as it is (Not found). */
export function Shell({ screen, children, title = null, exactTitle, contact }: { screen: Screen; children: ReactNode; title?: string | null; exactTitle?: string; contact?: ContactWords }) {
  const isPhone = useIsPhone()
  const banner = useContext(ShellBannerContext)
  usePageTitle(title, exactTitle)
  useReveal(`${screen}-${typeof window !== 'undefined' ? window.location.hash : ''}`)
  // f-12 (gate): the contact band is the page's contentinfo, so it sits after AppShell's main, not inside it.
  return (
    <>
      <AppShell
        height="auto"
        mobileNav={mobileMenu}
        banner={banner}
        variant="surface"
        topNav={
          <TopNav
            label={t('C00.shell.nav.label')}
            heading={<TopNavHeading heading={t(isPhone ? 'C00.shell.brand.short' : 'C00.shell.brand')} headingHref="#/" as={BrandLink} />}
            startContent={
              <>
                <TopNavItem label={t('C00.shell.nav.work')} href="#/work" isSelected={screen === 'work' || screen === 'case'} />
                <TopNavItem label={t('C00.shell.nav.experiments')} href="#/work?tag=vibe-coding" isSelected={screen === 'experiments'} />
                <TopNavItem label={t('C00.shell.nav.about')} href="#/about" isSelected={screen === 'about'} />
                <TopNavItem label={t('C00.shell.nav.resume')} href="#/about?section=resume" isSelected={screen === 'resume'} />
                <TopNavItem label={t('C00.shell.nav.services')} href="#/services" isSelected={screen === 'services'} />
                <TopNavItem label={t('C00.shell.nav.contact')} as={ContactAnchor} />
              </>
            }
            endContent={
              <HStack gap={2} vAlign="center">
                <BangkokTime />
                <ThemeDot />
              </HStack>
            }
          />
        }
      >
        <VStack gap={0}>
          {children}
          <CursorLabel off={banner != null} />
        </VStack>
      </AppShell>
      <Contact words={contact} />
    </>
  )
}

/**
 * The contact band of every page (C-00), in the field colour: the label, the question, the address, Copy email, LinkedIn and GitHub;
 * then the title and place with "back to top", and the name set very large (hidden from reading). Clipboard blocked: the address is
 * selected and "Copy it by hand" shows beside it.
 */
/** A page may put its own words in the band (C-05 at 390: "Start a conversation"): label, heading, one line, and the mail's subject. */
export type ContactWords = { label: string; heading: string; line: string; subject?: string; body?: string }

function Contact({ words }: { words?: ContactWords }) {
  const { state, copy } = useCopyEmail('np-email')
  const mailto = `mailto:${person.email}${words?.subject ? `?subject=${encodeURIComponent(words.subject)}${words.body ? `&body=${words.body}` : ''}` : ''}`
  // "back to top" is a real link to this page without its section, so a new tab opens the same page at its top.
  const hash = useHash()
  return (
    <FieldBand as="footer" id={CONTACT_ID}>
      <Layout
        height="auto"
        contentWidth={PAGE_WIDTH}
        content={
          <LayoutContent padding={6} isScrollable={false}>
            <VStack gap={10} paddingBlockStart={10} paddingBlockEnd={6} className="np-page">
              <div className="np-grid np-trio">
                <Text type="note" color="secondary">{words?.label ?? t('C00.contact.label')}</Text>
                {words ? (
                  <VStack gap={3}>
                    <Heading level={2} type="display-3" color="accent">{words.heading}</Heading>
                    <Text color="secondary">{words.line}</Text>
                  </VStack>
                ) : (
                  <Heading level={2} type="display-3" color="accent">{t('C00.contact.heading')}</Heading>
                )}
                <VStack gap={3} hAlign="start">
                  <HStack gap={3} wrap="wrap" vAlign="center">
                    <Link href={mailto} type="large" color="primary" hasUnderline className="np-hit" label={t('C00.contact.email.aria', { email: person.email })}>
                      <span id="np-email">{person.email}</span>
                    </Link>
                    {state === 'failed' && <Text type="note" color="secondary" role="status">{t('C00.contact.copyFailed')}</Text>}
                  </HStack>
                  <HStack gap={4} wrap="wrap" vAlign="center">
                    <Link href={person.linkedin} isExternalLink color="primary" hasUnderline className="np-hit">{t('C00.contact.linkedin')}</Link>
                    <Link href={person.github} isExternalLink color="primary" hasUnderline className="np-hit">{t('C00.contact.github')}</Link>
                    <CopyEmailButton variant="ghost" size="sm" state={state} onCopy={copy} />
                  </HStack>
                </VStack>
              </div>
              <VStack gap={3}>
                <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
                  <Text type="note" color="secondary">{person.title} · {person.place}</Text>
                  <Link
                    href={routeWith('section', null, hash)}
                    type="supporting"
                    color="secondary"
                    className="np-hit"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                      e.preventDefault()
                      goToTop()
                    }}
                  >
                    {/* f-12 (gate): the name is the visible words, so a voice user can say what they see; the arrow is not read. */}
                    {t('C00.contact.top').replace(/\s*↑$/, '')}
                    {t('C00.contact.top').endsWith('↑') && <span aria-hidden> ↑</span>}
                  </Link>
                </HStack>
                <p className="np-wordmark" aria-hidden>{t('C00.contact.wordmark')}</p>
              </VStack>
            </VStack>
          </LayoutContent>
        }
      />
    </FieldBand>
  )
}

/** C-06 Preview only: the preview bar, in AppShell's banner slot above the nav. Nothing on any public page. */
export const ShellBannerContext = createContext<ReactNode>(null)
