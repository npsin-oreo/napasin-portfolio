import { forwardRef, lazy, Suspense, useEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode, type RefObject } from 'react'
// C-06: the slot marks of Preview (SlotMarkContext).
import { createContext, useContext } from 'react'
import { CheckIcon, CopyIcon, Maximize2Icon } from 'lucide-react'
import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Theme } from '@astryxdesign/core/theme'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Center } from '@astryxdesign/core/Center'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Icon } from '@astryxdesign/core/Icon'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Badge } from '@astryxdesign/core/Badge'
import { Text } from '@astryxdesign/core/Text'
import { useMediaQuery } from '@astryxdesign/core/hooks'
import { t } from '~/content/copy'
import { person, tagById, type Image, type Study, type TagKind } from '~/content/site'
import { npFieldTheme } from '~/built/np-field'
import { npTheme } from '~/built/np'
import { finePointer, prefersReducedMotion, useColorMode } from './play'
import { replaceRoute, routeWith, sectionHref, useHash } from './nav'

// ---------- Routing and scroll live in nav.ts (f-09); re-exported here for the pages that import them from shared ----------

export { parseHash, useHash } from './nav'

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

/**
 * Link component for TopNavItem `as`: a real anchor to the contact block. Its address is this page's contact section
 * (`#/work?section=contact`), so a new tab or a reload lands there too; a plain click replaces the address and scrolls.
 */
export const ContactAnchor = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(function ContactAnchor({ onClick, ...rest }, ref) {
  useHash()
  return (
    <a
      {...rest}
      ref={ref}
      href={sectionHref(CONTACT_ID)}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        replaceRoute(sectionHref(CONTACT_ID))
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

/** Running text keeps a 640 measure; small figures and every slot still to come take it too (direction.md). */
export const MEASURE = 640

/**
 * The mat rule (f-10, one rule for every picture): a figure, a pair, a recording's poster and player all sit on the raised mat (Card
 * `default`, inset 4) with no hairline (`np-mat`), so a transparent picture reads on the dark ground and every picture has the same
 * frame. A transparent picture with dark lines (`ground: 'light'`) takes the light scheme's mat. A pair is laid out by its two ratios
 * (`np-pair`), so both pictures share one height and fill it: nothing is letterboxed and nothing is cropped.
 * `hint`: "Tap to enlarge" at 390, under the first figure of a page only.
 */
export function Figure({ image, maxWidth, defaultOpen = false, n, hint = false }: { image: Image; maxWidth?: number; defaultOpen?: boolean; n?: number; hint?: boolean }) {
  const card = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useViewer(defaultOpen, n, card)
  // The viewer and its full-size file are fetched only once the figure is opened (f-09); it stays mounted after, for its closing motion.
  const [opened, setOpened] = useState(defaultOpen)
  useEffect(() => { if (open) setOpened(true) }, [open])
  const [failed, setFailed] = useState(false)
  const isPhone = useIsPhone()
  const [mode] = useColorMode()
  // A slot still to come (S1, f-10): a short quiet band at the measure, the label only, no caption until the picture arrives.
  if (!image.src) return <MediaToCome slot={image.slot} band />
  // Figure / failed (C-00): the picture did not load. A frame of the same size on the ground's step up holds the caption alone; no
  // broken-image icon, no extra words, nothing to open.
  if (failed) {
    return (
      <VStack as="figure" gap={2} maxWidth={maxWidth}>
        {/* The picture's ratio is the frame's least height (CSS aspect-ratio with an auto height grows to fit its content), so a long
            caption in a short frame keeps the Card's own inset instead of touching its edges. Raised step of the ladder (card). */}
        <Card variant="default" padding={6} className="np-mat" style={{ aspectRatio: String(image.ratio) }}>
          <Center height="100%">
            <figcaption><Text type="supporting" color="secondary" justify="center">{image.caption /* C00.figure.failed: the caption alone */}</Text></figcaption>
          </Center>
        </Card>
      </VStack>
    )
  }
  // The viewer's caption says how to zoom (Lightbox zooms on a double click or tap, or + and Enter), so no one has to guess it.
  const zoomHint = t(finePointer() ? 'C00.figure.zoom.hint' : 'C00.figure.zoom.hint.touch')
  return (
    <VStack as="figure" gap={2} maxWidth={maxWidth}>
      <Theme theme={npTheme} mode={image.ground === 'light' ? 'light' : mode}>
        <ClickableCard ref={card} label={t('C00.figure.open', { alt: image.alt })} onClick={() => setOpen(true)} padding={4} variant="default" className="np-openable np-mat" data-cursor={t('C00.shell.cursor.open')}>
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" style={{ ...imgFill, aspectRatio: String(image.ratio) }} onError={() => setFailed(true)} />
          {/* It can be opened: a small mark in the corner for touch and keyboard (the pointer's pill says "Enlarge"). */}
          <span className="np-enlarge" role="img" aria-label={t('C00.figure.mark')}><Icon icon={Maximize2Icon} size="sm" /></span>
        </ClickableCard>
      </Theme>
      {(image.caption || (hint && isPhone)) && (
        <figcaption className="np-caption">
          <Text type="supporting" color="secondary">
            {image.caption}
            {/* C02.case.figure.hint: at 390 only, under the first figure of a page, in secondary ink (lime while pressed). */}
            {hint && isPhone && <span className="np-hint"> {t('C02.case.figure.hint')}</span>}
          </Text>
        </figcaption>
      )}
      {opened && (
        <Suspense fallback={null}>
          <LazyLightbox isOpen={open} onOpenChange={setOpen} media={{ src: image.full ?? image.src, alt: image.alt, caption: `${image.caption ? `${image.caption} ` : ''}${zoomHint}` }} hasZoom />
        </Suspense>
      )}
    </VStack>
  )
}

/** The viewer is its own chunk (with its gestures), fetched the first time a figure is opened. */
const LazyLightbox = lazy(() => import('@astryxdesign/core/Lightbox').then((m) => ({ default: m.Lightbox })))

/**
 * The figure viewer's open state, tied to the browser's history (C-02 step 3): opening adds one history entry whose address names the
 * figure (`?figure=<n>`, a link to it), so the phone's back gesture (or the browser's Back) closes the viewer and keeps the reader's place
 * instead of leaving the case study. Closing with Close or Esc takes that entry back off, and focus returns to the figure (f-09). Opened
 * from a shared `?figure=` link, the page's own entry loses the figure first, so closing and reloading does not open it again.
 */
function useViewer(defaultOpen: boolean, n: number | undefined, card: RefObject<HTMLDivElement | null>): [boolean, (v: boolean) => void] {
  const [open, setOpenState] = useState(false)
  const pushed = useRef(false)
  const backToFigure = () => window.setTimeout(() => card.current?.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true }), 0)
  const setOpen = (v: boolean) => {
    if (v && !pushed.current) {
      const state = window.history.state
      const figure = n ? routeWith('figure', String(n)) : window.location.hash
      window.history.replaceState(state, '', routeWith('figure', null))
      window.history.pushState({ ...(state ?? {}), npViewer: true }, '', figure)
      pushed.current = true
    }
    if (!v && pushed.current) {
      pushed.current = false
      window.history.back()
    }
    if (!v) backToFigure()
    setOpenState(v)
  }
  useEffect(() => {
    const onPop = () => {
      if (!pushed.current) return
      pushed.current = false
      setOpenState(false)
      backToFigure()
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (defaultOpen) setOpen(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultOpen])
  return [open, setOpen]
}

/**
 * Transitional (until every cover has its video, `VIDEO_COVERS` in site.ts): a cover still on its GIF. Remove with the last GIF.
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

/** The page has loaded and an idle moment has passed (the text is on screen): moving covers may start (R12). */
function afterText(fn: () => void): () => void {
  let idleId: number | undefined
  const hasIdle = typeof window.requestIdleCallback === 'function'
  const go = () => { idleId = hasIdle ? window.requestIdleCallback(fn, { timeout: 1500 }) : window.setTimeout(fn, 300) }
  if (document.readyState === 'complete') go()
  else window.addEventListener('load', go, { once: true })
  return () => {
    window.removeEventListener('load', go)
    if (idleId !== undefined) { if (hasIdle) window.cancelIdleCallback(idleId); else window.clearTimeout(idleId) }
  }
}

/**
 * Covers as video (R12, owner 2026-12-10; f-09). The still is the picture and the poster: it shows first and carries the alt. The video
 * lies over it, hidden from assistive tech, and is only there once the text is on screen and motion is allowed. It stays
 * `preload="none"` until its cover is on screen (not near it: a cover below the fold costs nothing on arrival), then plays once
 * (muted, inline) and rests on its last frame, so nothing on the page moves for long (WCAG 2.2.2). Pointing at its tile or focusing it
 * plays it again, looping while the pointer stays. A video that fails to load is taken away and the still stays; turning reduced motion
 * on takes it away too.
 */
export function useCoverVideo(target: RefObject<HTMLElement | null>, video?: string, still?: string) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const inView = useRef(false)
  const played = useRef(false)
  const [active, setActive] = useState(false)
  const [near, setNear] = useState(false)
  const [shown, setShown] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    setActive(false); setNear(false); setShown(false); setFailed(false); played.current = false
    if (!video) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cancel = afterText(() => { if (!prefersReducedMotion()) setActive(true) })
    const onMotion = () => { setActive(!motion.matches); if (motion.matches) setShown(false) }
    motion.addEventListener('change', onMotion)
    return () => { cancel(); motion.removeEventListener('change', onMotion) }
  }, [video])
  useEffect(() => {
    const el = target.current
    if (!active || !el) return
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1]
      inView.current = e.isIntersecting
      if (e.isIntersecting) setNear(true)
      const v = videoRef.current
      if (!v) return
      // The first run plays when the cover first comes on screen; leaving pauses it, coming back finishes it.
      if (e.isIntersecting && !played.current) v.play().catch(() => {})
      else if (!e.isIntersecting) v.pause()
    })
    io.observe(el)
    // Pointing at the tile (or focusing its link) plays the cover again, looping while the pointer stays.
    const host = el.closest<HTMLElement>('.np-tile') ?? el.parentElement ?? el
    const again = () => {
      const v = videoRef.current
      if (!v || prefersReducedMotion()) return
      v.loop = true
      v.play().catch(() => {})
    }
    const rest = () => { const v = videoRef.current; if (v) v.loop = false }
    host.addEventListener('pointerenter', again)
    host.addEventListener('pointerleave', rest)
    host.addEventListener('focusin', again)
    host.addEventListener('focusout', rest)
    return () => {
      io.disconnect(); inView.current = false
      host.removeEventListener('pointerenter', again)
      host.removeEventListener('pointerleave', rest)
      host.removeEventListener('focusin', again)
      host.removeEventListener('focusout', rest)
    }
  }, [active, target])
  // The video arrives in the page after the observer's first answer: start it if its cover is already in view.
  useEffect(() => {
    const v = videoRef.current
    if (near && v && inView.current && !played.current) v.play().catch(() => {})
  }, [near, active])
  const on = Boolean(video) && active && !failed && near
  return {
    on,
    props: {
      ref: videoRef,
      src: video,
      // The still is the poster (it is already in the cache from the picture under it).
      poster: still,
      preload: 'auto',
      muted: true,
      playsInline: true,
      disablePictureInPicture: true,
      'aria-hidden': true,
      tabIndex: -1,
      className: 'np-cover-motion',
      'data-shown': shown ? 'true' : undefined,
      onPlaying: () => setShown(true),
      onEnded: () => { played.current = true },
      onError: () => setFailed(true),
    } as const,
  }
}

/** A cover's still is fetched only once its frame is on screen (or at once for the cover of a case study's first screen). */
function useOnScreen(target: RefObject<HTMLElement | null>, eager: boolean) {
  const [seen, setSeen] = useState(eager)
  useEffect(() => {
    if (seen) return
    const el = target.current
    if (!el || !('IntersectionObserver' in window)) { setSeen(true); return }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect() }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [seen, target])
  return seen
}
/** An empty picture (no request) that holds the frame until the still is fetched. */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

/**
 * An image that does not exist yet (owner 2026-12-09). A slot is the raised-again grey step of the ladder (`muted`) with one label in
 * secondary ink, "image to come" (C00.slot.image): it names no picture, so it cannot describe one that is not there. In a body (`band`,
 * f-10, audit S1) it is a short quiet band at the 640 measure (16:5, about 200px), never the largest thing on a page, with no caption.
 * A cover slot keeps the cover's own shape. Astryx's Skeleton is a loading state ("never indefinitely"), so the slot is a muted Card.
 * `slot` is the content's short name of the picture owed; only the owner view's Preview reads it (its marks).
 */
export function MediaToCome({ ratio = 16 / 5, slot, band = false }: { ratio?: number; slot?: string; band?: boolean }) {
  const label = t(slot === 'cover' ? 'C00.slot.cover' : 'C00.slot.image')
  const mark = useContext(SlotMarkContext)?.(slot ?? 'image')
  const frame = (
    <AspectRatio ratio={band ? 16 / 5 : ratio}>
      <Card variant="muted" padding={4} height="100%" className="np-mat" role="img" aria-label={mark?.aria ?? t('C00.slot.aria')}>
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
  return band ? <VStack maxWidth={MEASURE} width="100%">{frame}</VStack> : frame
}

/**
 * C-06 Preview only: who owes each slot still to come ("owed by you" or "to come"), by the slot's short name. No public page provides
 * it, so a public slot is unchanged.
 */
export const SlotMarkContext = createContext<((what: string) => { node: ReactNode; aria: string } | null) | null>(null)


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
 * A cover in a fixed frame that clips (the hover zoom stays inside). The still first and always; the video over it while in view
 * (R12, `useCoverVideo`), or, for a cover whose video has not arrived yet, the GIF after the still (`useAnimatedSrc`). No cover yet:
 * the slot "cover to come". A cover whose still fails to load keeps its frame on the ground's step up, with nothing broken in it.
 */
export function Cover({ image, ratio = 16 / 10, priority = false, still = false }: { image?: Image; ratio?: number; priority?: boolean; still?: boolean }) {
  const [ref, src] = useAnimatedSrc(image?.src ?? '', image?.video || still ? undefined : image?.gif)
  const seen = useOnScreen(ref, priority)
  // `still`: a small thumbnail (Services' proofs) shows the still only; moving pictures at 112px add weight and nothing else (C6).
  const motion = useCoverVideo(ref, still ? undefined : image?.video, image?.src)
  const [failed, setFailed] = useState(false)
  if (!image) return <MediaToCome ratio={ratio} slot="cover" />
  if (failed) {
    return (
      <AspectRatio ratio={ratio}>
        <Card variant="default" padding={0} height="100%" role="img" aria-label={image.alt} />
      </AspectRatio>
    )
  }
  return (
    <AspectRatio ratio={ratio} fit="cover" className="np-frame np-cover">
      {/* `priority`: the cover on the first screen of a case study (R13): its still loads with the page. Any other still waits until
          its frame is on screen (f-09), so nothing below the fold is fetched on arrival. */}
      <img ref={ref} src={seen ? src : BLANK} alt={image.alt} fetchPriority={priority ? 'high' : 'auto'} decoding="async" onError={() => { if (seen) setFailed(true) }} />
      {motion.on && <video {...motion.props} />}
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
