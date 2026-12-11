/**
 * The address and the scroll position (f-09). Routes are hashes: #/, #/work[?tag=], #/case/<slug>[?section=<id>][&figure=<n>],
 * #/project/<slug>, #/about[?section=resume], #/resume, #/services. A place inside a page is part of its route (`?section=<id>`), so a
 * section link survives a reload and can be shared; jumping to a section replaces the address instead of adding a history entry.
 *
 * Scroll: every history entry carries a key (history.state.npKey). The place a reader leaves is kept under that key, so Back and Forward
 * return to it; a new entry starts at the top of its page (or at its section). The browser's own restoration is off: it restores before
 * a hash route has drawn its page, so it lands short.
 */
import { useLayoutEffect, useSyncExternalStore } from 'react'

const ROUTE_EVENT = 'np-route'
const isRoute = (h: string) => h === '' || h.startsWith('/')
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function parseHash(hash: string) {
  const [path, query = ''] = hash.split('?')
  return { path: path.replace(/\/+$/, '') || '/', params: new URLSearchParams(query) }
}

/** The section a route lands on: `?section=`, or the résumé for #/resume. */
export const sectionOf = (path: string, params: URLSearchParams) => params.get('section') ?? (path === '/resume' ? 'resume' : null)

const currentRoute = () => {
  const h = window.location.hash.replace(/^#/, '')
  return isRoute(h) ? h || '/' : '/'
}

/** The current route with one search parameter set (or removed with `null`). */
export function routeWith(name: string, value: string | null, route = currentRoute()) {
  const { path, params } = parseHash(route)
  if (value == null) params.delete(name)
  else params.set(name, value)
  const q = params.toString()
  return `#${path}${q ? `?${q}` : ''}`
}
/** The address of a section of the current page: `#/case/clinic-from-zero?section=result`. */
export const sectionHref = (id: string) => routeWith('section', id)

/** Replace the address without a history entry and tell the app (replaceState fires no event). */
export function replaceRoute(href: string) {
  if (href === window.location.hash) return
  window.history.replaceState(window.history.state, '', href)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}

// ---------- One key per history entry, and the place kept under it ----------

type Kind = 'load' | 'new' | 'pop' | 'none'
const STORE = 'np-scroll'
let positions: Record<string, number> = {}
let currentKey = ''
let pending: Kind = 'load'
let lastY = 0
let holding = false // a restore is under way: scrolling does not overwrite the kept place
let installed = false

const keyOf = () => (window.history.state as { npKey?: string } | null)?.npKey
const newKey = () => Math.random().toString(36).slice(2, 10)
const persist = () => { try { sessionStorage.setItem(STORE, JSON.stringify(positions)) } catch { /* private mode */ } }

function ensureKey(): { key: string; fresh: boolean } {
  const k = keyOf()
  if (k) return { key: k, fresh: false }
  const key = newKey()
  window.history.replaceState({ ...(window.history.state ?? {}), npKey: key }, '')
  return { key, fresh: true }
}

function onNav() {
  // A plain anchor (#flow, the skip link's target) is a section of the page it was followed on.
  const h = window.location.hash.replace(/^#/, '')
  if (!isRoute(h)) window.history.replaceState(window.history.state, '', routeWith('section', h, lastRoute))
  const k = keyOf()
  // Same entry: the figure viewer's own entry carries the page's key, so opening or closing it moves nothing.
  if (k && k === currentKey) return
  positions[currentKey] = lastY
  persist()
  const { key, fresh } = ensureKey()
  currentKey = key
  pending = fresh ? 'new' : 'pop'
  holding = true
}

let lastRoute = '/'
/** Installs the history listeners once, before React subscribes, so an anchor is turned into a route before the app reads it. */
export function installNav() {
  if (installed || typeof window === 'undefined') return
  installed = true
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  try { positions = JSON.parse(sessionStorage.getItem(STORE) ?? '{}') } catch { positions = {} }
  const h = window.location.hash.replace(/^#/, '')
  if (!isRoute(h)) window.history.replaceState(window.history.state, '', routeWith('section', h, '/'))
  lastRoute = currentRoute()
  currentKey = ensureKey().key
  window.addEventListener('popstate', onNav)
  window.addEventListener('hashchange', onNav)
  window.addEventListener('scroll', () => {
    lastY = window.scrollY
    if (!holding) positions[currentKey] = lastY
  }, { passive: true })
  window.addEventListener('pagehide', () => { positions[currentKey] = window.scrollY; persist() })
  // A reader who scrolls or presses a key during a restore takes over.
  const release = () => { holding = false }
  window.addEventListener('wheel', release, { passive: true })
  window.addEventListener('touchstart', release, { passive: true })
  window.addEventListener('keydown', release)
}

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  window.addEventListener('popstate', cb)
  window.addEventListener(ROUTE_EVENT, cb)
  return () => {
    window.removeEventListener('hashchange', cb)
    window.removeEventListener('popstate', cb)
    window.removeEventListener(ROUTE_EVENT, cb)
  }
}
export function useHash() {
  return useSyncExternalStore(subscribe, () => {
    const h = window.location.hash.replace(/^#/, '')
    if (isRoute(h)) lastRoute = h || '/'
    return lastRoute
  })
}

// ---------- Landing: top, a section, or the place kept ----------

/** The page's own heading takes focus (without scrolling), so a screen reader starts on the new page. */
// While a page's chunk arrives, React keeps the previous page in the DOM, hidden: only a shown element counts.
const shown = (el: Element) => el.getClientRects().length > 0
const visible = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)].find(shown) ?? null

export function focusPageHeading() {
  const h1 = visible('[role="main"] h1, main h1') ?? visible('h1')
  if (!h1) return false
  if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1')
  h1.focus({ preventScroll: true })
  return document.activeElement === h1
}

/** Scroll entrances (play.tsx) start 24px low: everything is shown in place first, so a jump lands where the section really is. */
const settleEntrances = () => document.querySelectorAll<HTMLElement>('.np-reveal:not(.is-in)').forEach((e) => e.classList.add('is-in', 'no-anim'))

function focusTarget(el: HTMLElement) {
  const heading = el.matches('h1, h2, h3, h4') ? el : el.querySelector<HTMLElement>('h1, h2, h3') ?? el
  if (!heading.hasAttribute('tabindex') && heading.tabIndex < 0) heading.setAttribute('tabindex', '-1')
  heading.focus({ preventScroll: true })
}

/** Scroll to a section (its CSS scroll-margin keeps it clear of the sticky header) and move focus to its heading. */
export function scrollToSection(id: string, smooth = true) {
  const el = visible(`[id="${CSS.escape(id)}"]`)
  if (!el) return false
  settleEntrances()
  el.scrollIntoView({ block: 'start', behavior: smooth && !reduceMotion() ? 'smooth' : 'auto' })
  focusTarget(el)
  return true
}

/** A link to a section of this page: the address takes the section (replaced, no new entry), then the page scrolls there. */
export function goToSection(id: string) {
  replaceRoute(sectionHref(id))
  scrollToSection(id)
}

/** Back to the top: the section leaves the address, the page scrolls up and the page's heading takes focus. */
export function goToTop() {
  replaceRoute(routeWith('section', null))
  window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })
  focusPageHeading()
}

/** Repeats `step` on each frame until it answers true or the time is up (a lazy page, a late section, a page still growing). */
function settle(step: () => boolean, done?: () => void, ms = 1500) {
  const t0 = performance.now()
  const tick = () => {
    if (step() || performance.now() - t0 > ms) { done?.(); return }
    requestAnimationFrame(tick)
  }
  tick()
}

/**
 * Holds the window at `y` until it has stayed there for a moment: a page that is still settling (the masonry packing after the font
 * arrives) can move the scroll through the browser's scroll anchoring, so the place is put back until the page is still. A reader who
 * scrolls takes over at once.
 */
function holdAt(y: number, done: () => void) {
  let still = performance.now()
  settle(() => {
    if (!holding) return true
    if (Math.abs(window.scrollY - y) > 1) { window.scrollTo(0, y); still = performance.now() }
    return performance.now() - still > 700
  }, done, 3000)
}

let lastPath: string | null = null
let lastSection: string | null = null

/**
 * Runs on every route change, after the page has drawn (layout effect): a new page starts at the top or at its section and its heading
 * takes focus; Back and Forward return to the place kept for that entry; a reload lands on its section, or where the reader was.
 */
export function useRouteScroll(hash: string) {
  useLayoutEffect(() => {
    const { path, params } = parseHash(hash)
    const section = sectionOf(path, params)
    const kind = pending
    pending = 'none'
    const pathChanged = path !== lastPath
    const sectionChanged = section !== lastSection
    lastPath = path
    lastSection = section
    const key = currentKey
    const kept = positions[key]
    const finish = () => { holding = false; positions[key] = window.scrollY }

    if (kind === 'none') { holding = false; return }
    if (kind === 'pop' && typeof kept === 'number') {
      // Back or Forward: the place kept, once the page is tall enough to hold it.
      holdAt(kept, finish)
      if (pathChanged) settle(focusPageHeading)
      return
    }
    if (kind === 'load' && !section && typeof kept === 'number' && kept > 0) {
      // A reload without a section: where the reader was.
      holding = true
      holdAt(kept, finish)
      return
    }
    if (section && (kind === 'load' || pathChanged || sectionChanged)) {
      if (pathChanged) window.scrollTo(0, 0)
      settle(() => scrollToSection(section, kind !== 'load' && !pathChanged), finish)
      return
    }
    if (pathChanged && kind !== 'load') {
      window.scrollTo(0, 0)
      settle(focusPageHeading, finish)
      return
    }
    finish()
  }, [hash])
}
