import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { copy } from './src/content/copy.ts'

/**
 * f-12: Astryx ships one stylesheet for every component (astryx.css, ~330 KB), compiled by StyleX into atomic classes (`x1abc2d`). The
 * site uses a few dozen components, so most of those rules can never match. This plugin reads every StyleX class astryx.css defines,
 * and notes every one named in any JavaScript module as the modules are transformed (all of them, the lazy pages too, before tree
 * shaking, so the list of names in use is generous). A class astryx.css defines and no JavaScript names is handed to Lightning CSS, Vite's CSS
 * minifier, as an unused symbol: a rule whose every selector needs one is dropped. This happens before the file is named, so the CSS
 * file's hash is the hash of what ships. Anything that is not a StyleX class (the site's `np-` classes, element and attribute selectors,
 * `:root`, @property, @keyframes, @font-face) is kept.
 */
function dropUnusedAtomicCss(): Plugin {
  const stylexClass = /\bx[a-z0-9]{4,9}\b/g
  const inCss = new Set<string>()
  const inJs = new Set<string>()
  const unused: string[] = []
  return {
    name: 'np-drop-unused-atomic-css',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      const options = ((config.css as { lightningcss?: Record<string, unknown> }).lightningcss ??= {})
      options.unusedSymbols = unused
    },
    transform(code, id) {
      if (/\.(m?js|tsx?|jsx)$/.test(id.split('?')[0])) for (const m of code.matchAll(stylexClass)) inJs.add(m[0])
      return null
    },
    buildEnd() {
      const sheet = fs.readFileSync(createRequire(import.meta.url).resolve('@astryxdesign/core/astryx.css'), 'utf8')
      for (const m of sheet.matchAll(/\.(x[a-z0-9]{4,9})(?![\w-])/g)) inCss.add(m[1])
      unused.length = 0
      for (const c of inCss) if (!inJs.has(c)) unused.push(c)
    },
  }
}

/**
 * f-12: the first paint is readable before the script arrives. index.html holds `<!--np-boot-->` in the root; this fills it, at build
 * and in dev, with the header (the name as a link home, the five nav links) and the hero's label and line (hidden by index.html's head
 * script when the address is not home), all read from the same copy the app binds (src/content/copy.ts), so there is no second text to keep in step.
 * The app replaces it on its first render; main.tsx's Boot shows the same frame (the name) while a page's chunk arrives.
 */
function prerenderShell(): Plugin {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const nav: [keyof typeof copy, string][] = [
    ['C00.shell.nav.work', '#/work'],
    ['C00.shell.nav.experiments', '#/work?tag=vibe-coding'],
    ['C00.shell.nav.about', '#/about'],
    ['C00.shell.nav.resume', '#/about?section=resume'],
    ['C00.shell.nav.services', '#/services'],
  ]
  const html = [
    '<div class="np-boot" aria-busy="true">',
    `<header class="np-boot-bar"><a class="np-boot-name" href="#/" aria-label="${esc(copy['C00.shell.brand.aria'])}"><span class="np-boot-full">${esc(copy['C00.shell.brand'])}</span><span class="np-boot-short">${esc(copy['C00.shell.brand.short'])}</span></a>`,
    `<nav class="np-boot-nav" aria-label="${esc(copy['C00.shell.nav.label'])}">${nav.map(([k, href]) => `<a href="${href}">${esc(copy[k])}</a>`).join('')}</nav></header>`,
    `<main class="np-boot-hero"><p class="np-boot-label">${esc(copy['C01.home.label'])}</p><h1 class="np-boot-line">${esc(copy['C01.home.intro'])}</h1></main>`,
    '</div>',
  ].join('')
  return {
    name: 'np-prerender-shell',
    transformIndexHtml: (page) => page.replace('<!--np-boot-->', html),
  }
}

/**
 * f-12: the public build leaves out public/fixtures (the test clip of the review-only state page #/state/recording).
 * f-14: and every file of the drafts: their illustrations (public/images/drafts) and their covers (public/images/covers/<draft-slug>*),
 * the drafts being the files of src/content/drafts/ other than index.ts.
 */
function dropFixturesFromPublic(): Plugin {
  let outDir = ''
  let root = ''
  let isPublic = false
  return {
    name: 'np-drop-fixtures-from-public',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = path.resolve(config.root, config.build.outDir)
      isPublic = config.mode === 'public'
    },
    closeBundle() {
      if (!isPublic) return
      fs.rmSync(path.join(outDir, 'fixtures'), { recursive: true, force: true })
      fs.rmSync(path.join(outDir, 'images', 'drafts'), { recursive: true, force: true })
      const drafts = fs.readdirSync(path.join(root, 'src/content/drafts')).filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.slice(0, -3))
      const covers = path.join(outDir, 'images', 'covers')
      for (const f of fs.existsSync(covers) ? fs.readdirSync(covers) : []) if (drafts.some((d) => f.startsWith(`${d}.`) || f.startsWith(`${d}-`))) fs.rmSync(path.join(covers, f))
    },
  }
}

// The app uses Astryx directly (@astryxdesign/core) with the UID theme built by `npm run theme:build -w @uid/design-system`
// (the predev and prebuild scripts run it). `@uid/theme` is that built theme; `~` is this app's own src.
export default defineConfig({
  plugins: [react(), dropUnusedAtomicCss(), prerenderShell(), dropFixturesFromPublic()],
  resolve: {
    alias: {
      '@uid/theme': fileURLToPath(new URL('../../design-system/theme/uid', import.meta.url)),
      '~': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: { fs: { allow: ['../..'] } },
})
