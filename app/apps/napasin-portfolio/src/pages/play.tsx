/**
 * Play: the small hand-made effects of the site. Astryx has motion tokens and hooks for components that mount or reveal on hover
 * (useEntryAnimation, useContainerReveal), but nothing for scroll entrances, a pointer-following label or a masonry that packs tiles of
 * their own heights, so each is written here, small, and timed with Astryx's motion tokens (--duration-*, --ease-*) in play.css.
 *
 * Rules every effect keeps:
 * - prefers-reduced-motion: nothing travels; things appear in place (see play.css).
 * - touch or a coarse pointer: pointer effects do nothing (they listen only under `(hover: hover) and (pointer: fine)`).
 * - nothing blocks reading or the keyboard: effects are decoration on top of links that work without them.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { CircleIcon } from 'lucide-react'
import { IconButton } from '@astryxdesign/core/IconButton'
import { Icon } from '@astryxdesign/core/Icon'
import { Text } from '@astryxdesign/core/Text'
import { Timestamp } from '@astryxdesign/core/Timestamp'
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { copy, t } from '~/content/copy'

// ---------- Media queries read once per call ----------

const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches
export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)')
export const finePointer = () => mq('(hover: hover) and (pointer: fine)')

// ---------- Colour mode: dark by default (owner 2026-12-09), the theme dot switches to light; kept across pages ----------

type Mode = 'light' | 'dark'
const MODE_KEY = 'np-mode'
const modeListeners = new Set<() => void>()
const readMode = (): Mode => {
  try {
    return localStorage.getItem(MODE_KEY) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}
export function useColorMode(): [Mode, () => void] {
  const mode = useSyncExternalStore(
    (cb) => {
      modeListeners.add(cb)
      return () => modeListeners.delete(cb)
    },
    readMode,
    () => 'dark' as Mode,
  )
  const toggle = () => {
    try {
      localStorage.setItem(MODE_KEY, mode === 'dark' ? 'light' : 'dark')
    } catch {
      /* private mode: the switch lasts for this page only */
    }
    modeListeners.forEach((l) => l())
  }
  return [mode, toggle]
}

/** The theme dot (after Vucko's header): one filled dot, an Astryx IconButton. Its name says what it does. */
export function ThemeDot() {
  const [mode, toggle] = useColorMode()
  const name = t(mode === 'dark' ? 'C00.shell.theme.toLight' : 'C00.shell.theme.toDark')
  return (
    <IconButton
      variant="ghost"
      size="sm"
      label={name}
      tooltip={name}
      icon={<Icon icon={CircleIcon} size="xsm" color="primary" style={{ fill: 'currentColor' }} />}
      onClick={toggle}
    />
  )
}

// ---------- Bangkok time: Astryx Timestamp in the Asia/Bangkok zone; only the minute tick is ours ----------

/** "bangkok 11:43 pm" (C00.shell.time); read aloud as "Time in Bangkok: 11:43 pm" (C00.shell.time.aria). */
const [TIME_BEFORE] = copy['C00.shell.time'].split('{time}')
const [ARIA_BEFORE] = copy['C00.shell.time.aria'].split('{time}')
export function BangkokTime({ prefix = TIME_BEFORE.trim() }: { prefix?: string }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(t)
  }, [])
  return (
    <span className="np-clock">
      {prefix && <span aria-hidden><Text type="note" color="secondary">{prefix} </Text></span>}
      <VisuallyHidden>{ARIA_BEFORE}</VisuallyHidden>
      <Timestamp value={now} format="time" timezoneID="Asia/Bangkok" hasTooltip={false} type="note" color="secondary" />
    </span>
  )
}

// ---------- Scroll entrances: one observer for the page; .np-reveal fades and rises once, on the theme's entrance curve ----------

/**
 * Marks `.np-reveal` elements `is-in` as they enter. A burst of entries right after a resize (a screenshot tool growing the window, a
 * phone turning) appears at once instead of animating, so a still capture never catches things mid-way.
 */
// The last time the window changed size: a reveal or a count right after it shows its end state at once.
let lastResize = -Infinity
if (typeof window !== 'undefined') window.addEventListener('resize', () => (lastResize = performance.now()))
const justResized = () => performance.now() - lastResize < 1200

export function useReveal(key: string) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('.np-reveal:not(.is-in)')]
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in', 'no-anim'))
      return
    }
    // A window that grows by much (a screenshot tool taking the whole page, a phone turning) shows everything still hidden at once.
    let h = window.innerHeight
    const onResize = () => {
      if (window.innerHeight > h + 200) document.querySelectorAll<HTMLElement>('.np-reveal:not(.is-in)').forEach((e) => e.classList.add('is-in', 'no-anim'))
      h = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    const io = new IntersectionObserver(
      (entries) => {
        const instant = justResized()
        let i = 0
        for (const en of entries) {
          if (!en.isIntersecting) continue
          const el = en.target as HTMLElement
          if (instant) el.classList.add('no-anim')
          else el.style.setProperty('--np-stagger', String(i++ % 4))
          el.classList.add('is-in')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    // Things already on the first screen show at once: an entrance is for what scrolls in, not for the page itself.
    const vh = window.innerHeight
    for (const el of els) {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('is-in', 'no-anim')
      else io.observe(el)
    }
    return () => {
      io.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [key])
}

// ---------- The site's cursor (owner 2026-12-10, f-05): the owner's Figma component "Cursor", recoloured ----------

/**
 * One element for the whole site, made here (not rendered by React) so it can move into a modal dialog's top layer and stay above it.
 * Three states: a white 24px dot by default; a lime 32px circle over any other link or button; a lime pill with a dot, a label and an
 * arrow over anything that opens a case study (`data-cursor="<label>"`, or a word of the experiments). Over a text field ours hides and
 * the native I-beam shows. Fine pointers with hover only; the native cursor is hidden only while ours shows. Decorative: aria-hidden,
 * pointer-events none, the links keep their own names. `off`: the owner view keeps the native cursor (a working tool).
 */
const CASE_TARGET = '.np-words a'
const ACTION = 'a[href], button, [role="button"], [role="tab"], [role="option"], [role="menuitem"], summary, label, select, input[type="checkbox"], input[type="radio"]'
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]'

export function CursorLabel({ off = false }: { off?: boolean }) {
  useEffect(() => {
    if (off || !finePointer()) return
    const root = document.documentElement
    const el = document.createElement('div')
    el.className = 'np-cursor'
    el.setAttribute('aria-hidden', 'true')
    // One shape that changes between the dot, the ring and the pill (site.css); the pill's content sits inside it.
    el.innerHTML = '<span class="np-cursor-shape"><span class="np-cursor-pill"><span class="np-cursor-mark"></span><span class="np-cursor-label"></span><span class="np-cursor-arrow"></span></span></span>'
    const label = el.querySelector<HTMLElement>('.np-cursor-label')!
    const pill = el.querySelector<HTMLElement>('.np-cursor-pill')!
    document.body.appendChild(el)
    const reduce = prefersReducedMotion()
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, shown = false
    const tick = () => {
      // A short ease behind the pointer; with reduced motion it sits on the pointer.
      cx = reduce ? x : cx + (x - cx) * 0.35
      cy = reduce ? y : cy + (y - cy) * 0.35
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = shown && (Math.abs(x - cx) > 0.2 || Math.abs(y - cy) > 0.2) ? requestAnimationFrame(tick) : 0
    }
    const show = (on: boolean) => {
      shown = on
      el.classList.toggle('is-on', on)
      root.classList.toggle('np-cursor-on', on)
    }
    // f-09: ours gives way to the native pointer over selectable text (the I-beam), over a text field, in full screen, and outside
    // the window; it is re-read from the element under the pointer after a scroll, a route change and a dialog opening or closing, so
    // it never keeps a state the page under it no longer has.
    let inside = false
    const isText = (target: Element) => {
      if (target.closest('[data-cursor], ' + ACTION) || target.closest(CASE_TARGET)) return false
      if (getComputedStyle(target).userSelect === 'none') return false
      return [...target.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && (n.textContent ?? '').trim().length > 0)
    }
    const place = (target: Element | null) => {
      if (!inside || document.fullscreenElement) { show(false); return }
      // A modal dialog sits in the top layer: the cursor moves into it so it stays above.
      const dialog = target?.closest('dialog')
      const host = dialog && dialog.matches(':modal') ? dialog : document.body
      if (el.parentElement !== host) host.appendChild(el)
      if (!target || target.closest(TEXT_FIELD) || isText(target)) {
        show(false)
        return
      }
      const open = target.closest<HTMLElement>('[data-cursor]') ?? null
      const kind = open || target.closest(CASE_TARGET) ? 'open' : target.closest(ACTION) ? 'action' : 'default'
      if (kind === 'open') {
        const text = open?.dataset.cursor || t('C00.shell.cursor')
        if (label.textContent !== text) label.textContent = text
        // The pill's width is its content's, so the shape can animate to it (width: auto cannot be animated).
        el.style.setProperty('--np-pill-w', `${Math.ceil(pill.offsetWidth)}px`)
      }
      const prev = el.dataset.state
      if (prev !== kind) {
        // Leaving the pill, the words go first and the shape follows (site.css reads data-from).
        if (prev === 'open') el.dataset.from = 'open'
        else delete el.dataset.from
        el.dataset.state = kind
      }
      if (!shown) {
        cx = x
        cy = y
        show(true)
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      inside = true
      x = e.clientX
      y = e.clientY
      place(e.target instanceof Element ? e.target : null)
    }
    let rechecking = 0
    const recheck = () => {
      if (!inside || rechecking) return
      rechecking = requestAnimationFrame(() => {
        rechecking = 0
        place(document.elementFromPoint(x, y))
      })
    }
    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) { inside = false; show(false) }
    }
    const onOut = () => { inside = false; show(false) }
    const onFullscreen = () => { if (document.fullscreenElement) show(false); else recheck() }
    window.addEventListener('scroll', recheck, { passive: true })
    window.addEventListener('hashchange', recheck)
    document.addEventListener('focusin', recheck)
    document.addEventListener('fullscreenchange', onFullscreen)
    document.documentElement.addEventListener('mouseleave', onOut)
    // Pressing squeezes the shape a little; it lets go on release.
    const onDown = (e: PointerEvent) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') el.classList.add('is-pressed') }
    const onUp = () => el.classList.remove('is-pressed')
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    document.addEventListener('pointerout', onLeave)
    window.addEventListener('blur', onOut)
    return () => {
      window.removeEventListener('scroll', recheck)
      window.removeEventListener('hashchange', recheck)
      document.removeEventListener('focusin', recheck)
      document.removeEventListener('fullscreenchange', onFullscreen)
      document.documentElement.removeEventListener('mouseleave', onOut)
      window.removeEventListener('blur', onOut)
      cancelAnimationFrame(rechecking)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.removeEventListener('pointerout', onLeave)
      cancelAnimationFrame(raf)
      root.classList.remove('np-cursor-on')
      el.remove()
    }
  }, [off])
  return null
}

