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
import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react'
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

// ---------- The cursor label: a small label that follows the pointer over a work ("view", "open") ----------

/**
 * One per page. Any element with `data-cursor="<text>"` shows the label while the pointer is over it, in lime. Fine pointers only; the real cursor stays visible. Decorative: aria-hidden, the link keeps its own name.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer()) return
    const reduce = prefersReducedMotion()
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0, shown = false
    const tick = () => {
      // Eased follow; with reduced motion it sits on the pointer.
      cx = reduce ? x : cx + (x - cx) * 0.22
      cy = reduce ? y : cy + (y - cy) * 0.22
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      if (shown && (Math.abs(x - cx) > 0.3 || Math.abs(y - cy) > 0.3)) raf = requestAnimationFrame(tick)
      else raf = 0
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      x = e.clientX
      y = e.clientY
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor]')
      if (target) {
        if (!shown) {
          cx = x
          cy = y
        }
        el.dataset.label = target.dataset.cursor ?? ''
        el.firstElementChild!.textContent = target.dataset.cursor ?? ''
        el.classList.add('is-on')
        shown = true
      } else if (shown) {
        el.classList.remove('is-on')
        shown = false
      }
      if (!raf) raf = requestAnimationFrame(tick)
    }
    const onLeave = () => {
      el.classList.remove('is-on')
      shown = false
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="np-cursor" aria-hidden>
      <span />
    </div>
  )
}

// ---------- Masonry (the work index, after Astryx's mixed-gallery template) ----------

/**
 * Tiles of their own heights packed against each other in the owner's order. The grid has columns and a small row unit; each tile is
 * measured and put in the column that ends first (a lead tile marked `.np-masonry-lead` takes two columns at the top), so the gallery
 * stays even. DOM order stays the reading and Tab order. Re-measured whenever a tile or the grid changes size (fonts, images, width).
 */
export function useMasonry(ref: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const grid = ref.current
    if (!grid) return
    const measure = () => {
      const cs = getComputedStyle(grid)
      const unit = parseFloat(cs.gridAutoRows) || 4
      const cols = cs.gridTemplateColumns.split(' ').filter(Boolean).length || 1
      const ends = new Array(cols).fill(0)
      for (const item of [...grid.children] as HTMLElement[]) {
        // The item is as tall as its tile plus the space before the next one (its own end padding, site.css).
        const rows = Math.max(1, Math.ceil(item.getBoundingClientRect().height / unit))
        const span = item.classList.contains('np-masonry-lead') && cols > 2 ? 2 : 1
        // The column (or pair of columns) that ends first; on a tie the leftmost, so the order reads left to right.
        let best = 0
        let bestEnd = Infinity
        for (let c = 0; c + span <= cols; c++) {
          const end = Math.max(...ends.slice(c, c + span))
          if (end < bestEnd) { best = c; bestEnd = end }
        }
        item.style.gridColumn = `${best + 1} / span ${span}`
        item.style.gridRow = `${bestEnd + 1} / span ${rows}`
        for (let c = best; c < best + span; c++) ends[c] = bestEnd + rows
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(grid)
    for (const item of grid.children) ro.observe(item)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
