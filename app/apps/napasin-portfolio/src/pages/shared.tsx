import { forwardRef, useEffect, useRef, useState, useSyncExternalStore, type AnchorHTMLAttributes, type CSSProperties, type ReactNode, type RefObject } from 'react'
// C-06: the slot marks of Preview (SlotMarkContext).
import { createContext, useContext } from 'react'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Theme } from '@astryxdesign/core/theme'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Center } from '@astryxdesign/core/Center'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Icon } from '@astryxdesign/core/Icon'
import { Lightbox } from '@astryxdesign/core/Lightbox'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Badge } from '@astryxdesign/core/Badge'
import { Text } from '@astryxdesign/core/Text'
import { useMediaQuery } from '@astryxdesign/core/hooks'
import { t } from '~/content/copy'
import { person, tagById, type Image, type Study, type TagKind } from '~/content/site'
import { npFieldTheme } from '~/built/np-field'
import { npTheme } from '~/built/np'
import { prefersReducedMotion, useColorMode } from './play'

// ---------- Hash routing: #/, #/work[?tag=<id>], #/case/<slug> ----------

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
// The outline writes a section anchor (#result) into the address. A hash that is not a route keeps the page that holds it; on a fresh
// load with only an anchor, the anchor is treated as a section of the default page.
let lastRoute = '/'
export function useHash() {
  return useSyncExternalStore(subscribe, () => {
    const h = window.location.hash.replace(/^#/, '')
    if (h === '' || h.startsWith('/')) lastRoute = h || '/'
    return lastRoute
  })
}
export function parseHash(hash: string) {
  const [path, query = ''] = hash.split('?')
  return { path: path.replace(/\/+$/, '') || '/', params: new URLSearchParams(query) }
}

/**
 * A new page opens at its top, as a reader expects from a link, and focus moves to its heading (a link in the phone menu, C-00 step 2),
 * so a screen reader starts on the new page. Not on the first load: the browser starts at the top of the document.
 */
let firstRoute = true
export function useScrollTopOnRoute(hash: string) {
  const path = hash.split('?')[0]
  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (firstRoute) {
      firstRoute = false
      return
    }
    const h1 = document.querySelector<HTMLElement>('main h1')
    if (h1) {
      h1.setAttribute('tabindex', '-1')
      h1.focus({ preventScroll: true })
    }
  }, [path])
}

/** The browser tab's title (C00.shell.page.*): "{page} · Napasin Intarayotha"; home has its own; `exact` is used as it is. */
export function usePageTitle(page: string | null, exact?: string) {
  useEffect(() => {
    document.title = exact ?? (page ? t('C00.shell.page.title', { page }) : t('C00.shell.page.home'))
  }, [page, exact])
}

/** The page description for search and link previews (C02.page.description); back to the site's own when the page closes. */
export function usePageDescription(text: string | null) {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta || !text) return
    const before = meta.content
    meta.content = text
    return () => { meta.content = before }
  }, [text])
}

// ---------- Contact: the header's Contact scrolls to the contact block in the footer (C-00 step 3) ----------

export const CONTACT_ID = 'contact'
export const scrollToContact = () => {
  const el = document.getElementById(CONTACT_ID)
  if (!el) return
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  const heading = el.querySelector<HTMLElement>('h2')
  heading?.setAttribute('tabindex', '-1')
  heading?.focus({ preventScroll: true })
}

/** Link component for TopNavItem `as`: a real anchor to the contact block that scrolls instead of changing the route. */
export const ContactAnchor = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function ContactAnchor({ onClick, ...rest }, ref) {
  return (
    <a
      {...rest}
      ref={ref}
      href={`#${CONTACT_ID}`}
      onClick={(e) => {
        onClick?.(e)
        e.preventDefault()
        // The phone menu closes first; scroll once the page behind is unlocked.
        window.setTimeout(scrollToContact, 60)
      }}
    />
  )
})

/**
 * "Copy email" (C-00 step 5): the label turns to "Copied" for 3 seconds. If the clipboard is blocked the address is selected for copying
 * by hand and "Copy it by hand" shows beside it (`failed`), until the next try.
 */
export function useCopyEmail(addressId: string) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(person.email)
      setState('copied')
      timer.current = window.setTimeout(() => setState('idle'), 3000)
    } catch {
      const el = document.getElementById(addressId)
      if (el) {
        const range = document.createRange()
        range.selectNodeContents(el)
        const sel = window.getSelection()
        sel?.removeAllRanges()
        sel?.addRange(range)
      }
      setState('failed')
    }
  }
  return { state, copy }
}

export function CopyEmailButton({ variant = 'secondary', size = 'md', state, onCopy }: { variant?: 'secondary' | 'ghost'; size?: 'sm' | 'md' | 'lg'; state: 'idle' | 'copied' | 'failed'; onCopy: () => void }) {
  const copied = state === 'copied'
  return (
    <Button
      variant={variant}
      size={size}
      label={t(copied ? 'C00.contact.copied' : 'C00.contact.copy')}
      icon={<Icon icon={copied ? CheckIcon : CopyIcon} />}
      onClick={onCopy}
      aria-live="polite"
    />
  )
}

// ---------- Figure: an image with its caption, opened larger on press; the caption alone when the picture fails ----------

// Astryx has no image primitive (its templates fill AspectRatio or a frame with an inline style, #2582): the picture fills the width of
// its frame at its own ratio. The same inline style as the templates, nothing in a stylesheet.
const imgFill: CSSProperties = { display: 'block', width: '100%', height: 'auto' }

/**
 * Every figure sits on a mat (the raised step of the ladder, with the Card's inset), so a transparent picture reads on the dark ground
 * and every figure has the same frame. A transparent picture with dark lines (`ground: 'light'`) takes the light scheme's raised step.
 * `frameRatio`: the pair's shared frame, so two figures side by side end on one line and their captions align.
 */
export function Figure({ image, maxWidth, defaultOpen = false, frameRatio }: { image: Image; maxWidth?: number; defaultOpen?: boolean; frameRatio?: number }) {
  const [open, setOpen] = useViewer(defaultOpen)
  const [failed, setFailed] = useState(false)
  const [ref, src] = useAnimatedSrc(image.src, image.gif)
  const isPhone = useIsPhone()
  const [mode] = useColorMode()
  if (!image.src) {
    return (
      <VStack as="figure" gap={2} maxWidth={maxWidth}>
        <MediaToCome ratio={frameRatio ?? image.ratio} label={slotLabel(image.slot ?? (/^recording/i.test(image.alt) ? 'recording' : 'image'))} />
        <figcaption><Text type="supporting" color="secondary">{image.caption}</Text></figcaption>
      </VStack>
    )
  }
  // Figure / failed (C-00): the picture did not load. A frame of the same size on the ground's step up holds the caption alone; no
  // broken-image icon, no extra words, nothing to open.
  if (failed) {
    return (
      <VStack as="figure" gap={2} maxWidth={maxWidth}>
        {/* The picture's ratio is the frame's least height (CSS aspect-ratio with an auto height grows to fit its content), so a long
            caption in a short frame keeps the Card's own inset instead of touching its edges. Raised step of the ladder (card). */}
        <Card variant="default" padding={6} style={{ aspectRatio: String(frameRatio ?? image.ratio) }}>
          <Center height="100%">
            <figcaption><Text type="supporting" color="secondary" justify="center">{image.caption /* C00.figure.failed: the caption alone */}</Text></figcaption>
          </Center>
        </Card>
      </VStack>
    )
  }
  return (
    <VStack as="figure" gap={2} maxWidth={maxWidth}>
      <Theme theme={npTheme} mode={image.ground === 'light' ? 'light' : mode}>
        <ClickableCard label={t('C00.figure.open', { alt: image.alt })} onClick={() => setOpen(true)} padding={4} variant="default" data-cursor={t('C00.shell.cursor.open')}>
          {frameRatio ? (
            <AspectRatio ratio={frameRatio} fit="contain">
              <img ref={ref} src={src} alt={image.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
            </AspectRatio>
          ) : (
            <img ref={ref} src={src} alt={image.alt} loading="lazy" decoding="async" style={{ ...imgFill, aspectRatio: String(image.ratio) }} onError={() => setFailed(true)} />
          )}
        </ClickableCard>
      </Theme>
      <figcaption>
        <Text type="supporting" color="secondary">
          {image.caption}
          {/* C02.case.figure.hint: at 390 only, where the figure is too small to read in place. */}
          {isPhone && <Text type="supporting" color="accent"> {t('C02.case.figure.hint')}</Text>}
        </Text>
      </figcaption>
      <Lightbox isOpen={open} onOpenChange={setOpen} media={{ src: image.src, alt: image.alt, caption: image.caption }} hasZoom />
    </VStack>
  )
}

/**
 * The figure viewer's open state, tied to the browser's history (C-02 step 3): opening adds one history entry at the same address, so the
 * phone's back gesture (or the browser's Back) closes the viewer and keeps the reader's place instead of leaving the case study. Closing
 * with Close or Esc takes that entry back off.
 */
function useViewer(defaultOpen: boolean): [boolean, (v: boolean) => void] {
  const [open, setOpenState] = useState(false)
  const pushed = useRef(false)
  const setOpen = (v: boolean) => {
    if (v && !pushed.current) {
      window.history.pushState({ npViewer: true }, '')
      pushed.current = true
    }
    if (!v && pushed.current) {
      pushed.current = false
      window.history.back()
    }
    setOpenState(v)
  }
  useEffect(() => {
    const onPop = () => {
      if (!pushed.current) return
      pushed.current = false
      setOpenState(false)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (defaultOpen) setOpen(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultOpen])
  return [open, setOpen]
}

/**
 * Covers (R12): the still loads first and always. The GIF, when there is one, is fetched only after the page has loaded and an idle
 * moment has passed (the text is on screen) and only while the picture is in view; it replaces the still once it has fully arrived,
 * so the swap is one frame and never a half-drawn GIF. Under reduced motion the still stays, and turning reduced motion on swaps back.
 */
export function useAnimatedSrc(still: string, gif?: string): [RefObject<HTMLImageElement | null>, string] {
  const ref = useRef<HTMLImageElement>(null)
  const [src, setSrc] = useState(still)
  useEffect(() => {
    setSrc(still)
    const el = ref.current
    if (!gif || !el) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let cancelled = false
    let io: IntersectionObserver | undefined
    let idleId: number | undefined
    const begin = () => {
      if (cancelled || prefersReducedMotion()) return
      io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        io?.disconnect()
        const pre = new window.Image()
        pre.decoding = 'async'
        pre.onload = () => { if (!cancelled && !prefersReducedMotion()) setSrc(gif) }
        pre.src = gif
      }, { rootMargin: '0px' })
      io.observe(el)
    }
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const afterText = () => { idleId = hasIdle ? window.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 300) }
    if (document.readyState === 'complete') afterText()
    else window.addEventListener('load', afterText, { once: true })
    const onMotion = () => { if (motion.matches) setSrc(still) }
    motion.addEventListener('change', onMotion)
    return () => {
      cancelled = true
      io?.disconnect()
      window.removeEventListener('load', afterText)
      motion.removeEventListener('change', onMotion)
      if (idleId !== undefined) { if (hasIdle) window.cancelIdleCallback(idleId); else window.clearTimeout(idleId) }
    }
  }, [still, gif])
  return [ref, src]
}

/**
 * An image that does not exist yet (owner 2026-12-09): the slot stays at its own size and ratio and names the image owed in a short label
 * ("recording to come"). Since C-02's review (COMMAND 2026-12-10) a slot is the raised-again grey step of the ladder (`muted`) with the
 * label in secondary ink: the covers are built from cobalt blocks, so a cobalt slot read as a picture; cobalt now means the case's own
 * colour only (head, stations, covers, contact). Astryx's Skeleton is a loading state ("never indefinitely"), so the slot is a muted Card
 * with the label centred, the same in every place.
 */
export function MediaToCome({ ratio, label }: { ratio: number; label: string }) {
  const mark = useContext(SlotMarkContext)?.(label.replace(/ to come$/, ''))
  return (
    <AspectRatio ratio={ratio}>
      <Card variant="muted" padding={4} height="100%" role="img" aria-label={mark?.aria ?? t('C00.slot.aria', { what: label.replace(/ to come$/, '') })}>
        <Center height="100%">
          {mark ? (
            <VStack gap={2} hAlign="center">
              {mark.node}
              <Text type="note" color="secondary" justify="center" aria-hidden>{label}</Text>
            </VStack>
          ) : (
            <Text type="note" color="secondary" justify="center" aria-hidden>{label}</Text>
          )}
        </Center>
      </Card>
    </AspectRatio>
  )
}

/**
 * C-06 Preview only: who owes each slot still to come ("owed by you" or "to come"), by the slot's short name. No public page provides
 * it, so a public slot is unchanged.
 */
export const SlotMarkContext = createContext<((what: string) => { node: ReactNode; aria: string } | null) | null>(null)

/** The label of a slot still to come on any image but a cover (C00.slot.image): "blueprint to come". */
export const slotLabel = (what: string) => t('C00.slot.image', { what })

/**
 * A band in the field colour (the 30): full width, the field theme inside so every Astryx part reads cobalt as its ground. The band is
 * the surface; it draws no line.
 */
export function FieldBand({ children, as: As = 'div', id, label, isPanel = false }: { children: ReactNode; as?: 'div' | 'section' | 'footer'; id?: string; label?: string; isPanel?: boolean }) {
  const [mode] = useColorMode()
  return (
    <Theme theme={npFieldTheme} mode={mode}>
      <As className={isPanel ? 'np-field np-field--panel' : 'np-field'} id={id} aria-label={label}>{children}</As>
    </Theme>
  )
}

/**
 * A cover in a fixed frame that clips (the hover zoom stays inside). The still first, the GIF after (R12, `useAnimatedSrc`). No cover yet:
 * the slot "cover to come". A cover that fails to load keeps its frame on the ground's step up, with nothing broken in it.
 */
export function Cover({ image, ratio = 16 / 10, priority = false }: { image?: Image; ratio?: number; priority?: boolean }) {
  const [ref, src] = useAnimatedSrc(image?.src ?? '', image?.gif)
  const [failed, setFailed] = useState(false)
  if (!image) return <MediaToCome ratio={ratio} label={t('C00.slot.cover')} />
  if (failed) {
    return (
      <AspectRatio ratio={ratio}>
        <Card variant="default" padding={0} height="100%" role="img" aria-label={image.alt} />
      </AspectRatio>
    )
  }
  return (
    <AspectRatio ratio={ratio} fit="cover" className="np-frame np-cover">
      {/* `priority`: the cover on the first screen of a case study (R13): its still loads with the page, never lazily. */}
      <img ref={ref} src={src} alt={image.alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" onError={() => setFailed(true)} />
    </AspectRatio>
  )
}

// ---------- Small helpers ----------

export const caseHref = (s: Study) => `#/case/${s.slug}`
export const tagLabels = (s: Study) => s.tags.map((t) => tagById(t)?.label ?? t)
/** Project, then the three tags: "KindMore · Service design · Healthcare · Operations". An unknown project is left out. */
export const metaLine = (s: Study) => [s.project, ...tagLabels(s)].filter(Boolean).join(' · ')
/**
 * The three tags of a case study (R3) as Astryx Badges, in their order discipline · domain · focus. One steady Badge colour per list
 * (owner 2026-12-10: tags take Badge's own colours), so a reader learns the three kinds by colour: discipline purple, domain teal,
 * focus neutral. Badges are labels, not links; the filters stay on the work index.
 */
export const TAG_COLOUR: Record<TagKind, 'purple' | 'teal' | 'neutral'> = { discipline: 'purple', domain: 'teal', focus: 'neutral' }
export function TagBadges({ tags }: { tags: readonly string[] }) {
  return (
    <HStack gap={1} wrap="wrap">
      {tags.map((id) => {
        const tag = tagById(id)
        return <Badge key={id} variant={tag ? TAG_COLOUR[tag.kind] : 'neutral'} label={tag?.label ?? id} />
      })}
    </HStack>
  )
}
export const useIsPhone = () => useMediaQuery('(max-width: 639px)', false)

// ---------- The phone menu (C-00 step 2) ----------

/**
 * AppShell's own drawer, from the TopNav's startContent, below 640px. Astryx 0.7.16: a custom `content` for the drawer does not open
 * (the toggle shows, no dialog), so the drawer holds the six header links; its Contact link scrolls to the contact block.
 */
export const mobileMenu = { breakpoint: 'sm' as const }
