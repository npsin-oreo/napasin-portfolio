# Fixed in f-12 (technical leftovers)

No visual redesign, no copy change. Checks on this branch: `npm run build`, `npm run check:public`, `npm run smoke -- --app apps/napasin-portfolio --all` (7 cases, 0 failed), `npm run astryx:audit` (0 findings), `npm run ds:gate:app` on the seven routes (0 axe findings; only foreign-font and off-scale-type, which are the look).

## 1. First-load weight

Measured on the public build (`dist-public`), served statically, opened in Chrome at 1440 until the network is idle. Requests the route makes; gzip at level 9 of each text file (media and fonts as they are).

| Route | | Before | After |
|---|---|---|---|
| `#/` | JS | 2 req, 992 KB raw, 311 KB gz | 3 req, 860 KB raw, 269 KB gz |
| | CSS | 1 req, 520 KB raw, 64 KB gz | 1 req, 333 KB raw, 42 KB gz |
| | all | 15 req, 3192 KB raw | 16 req, 2875 KB raw |
| `#/work` | JS | 2 req, 992 KB raw, 311 KB gz | 7 req, 943 KB raw, 298 KB gz |
| | CSS | 520 KB raw, 64 KB gz | 333 KB raw, 42 KB gz |
| | all | 16 req, 3581 KB raw | 21 req, 3347 KB raw |
| `#/case/atelier` | JS | 11 req, 1196 KB raw, 378 KB gz | 9 req, 995 KB raw, 315 KB gz |
| | CSS | 520 KB raw, 64 KB gz | 333 KB raw, 42 KB gz |
| | all | 18 req, 2421 KB raw | 16 req, 2034 KB raw |

Font: one 129 KB woff2 on every route, unchanged. Media (cover stills and videos) unchanged.

What was cut:
- The work index is its own chunk (its Selector, TabList and their parts were in the first chunk).
- Case study bodies out of the first chunk: each body is one file in `content/studies/` (clinic moved out of `site.ts`); `site.ts` reads only their file names (a lazy glob that is never loaded) to know which studies have a body; `content/bodies.ts` loads them with the case study page.
- The recording player's controls (Astryx Slider, ToggleButton) are their own chunk, fetched when Play is pressed; until then the Play row stands in place.
- The UID theme's CSS (`uid.css`, 64 KB) was imported but never applies (the site uses its own built themes): removed.
- Astryx's one stylesheet for every component: a build step (`vite.config.ts`, `dropUnusedAtomicCss`) hands Lightning CSS, Vite's own CSS minifier, every StyleX class that astryx.css defines and no JavaScript module names, so rules that can never match are dropped before the file is named (the file's hash is the hash of what ships).
- The figure viewer (Lightbox) was already lazy; the owner view is not in the public build (check:public).

Not reached: under 250 KB gz for `#/`. What remains is React (about 60 KB gz) and the Astryx parts home really renders: Theme with its runtime (generateThemeRules is imported by Theme), the i18n provider and its ICU message parser, AppShell, TopNav, Link (which carries Tooltip and the Layer system), Button, Carousel, and the two built themes. The app's own code in the first chunk is now about 20 KB gz. Going lower means replacing Astryx components on home or patching Astryx; not done.

Page moves stay seamless: App keeps the current page on screen until the next page's chunk is here (then renders it in the same pass), so moving between pages never shows the plain frame; only a first visit straight to a page shows it while its chunk arrives. Checked on the public build: home to work to case study by address (no hover prefetch) showed no frame; focus lands on each page's h1; Back to home restored scrollY 1200.

## 2. First paint before script

Done. `index.html` holds `<!--np-boot-->`; the build (and dev) fills it (`vite.config.ts`, `prerenderShell`) from `src/content/copy.ts`, the same copy the app binds: the name as a link home (the short name at 390), the five nav links, and the hero's label and h1. index.html's head script hides the hero when the address is not home. The frame sits where the app's header and hero do (measured at 1440 and 390: name, nav, label and h1 on the same positions and sizes), so the swap to the app does not move them. Readable with script off.

## 3. Accessibility (gate)

- contentinfo inside another landmark: fixed. The contact band (`<footer>`) now follows AppShell's `<main>` instead of sitting inside it. Page heights and the band are unchanged (compared at 1440 and 390).
- Visible text not in the accessible name ("back to top ↑", name "Back to the top of the page"): fixed. The name is the visible words; the arrow is aria-hidden. `C00.contact.top.aria` is now unused (left in the copy table; uwd may delete it).
- Duplicate landmark "How I work" (About, Services): fixed. The field band around the block has no name; the section inside is named by its heading.
- "Fonts named but not loaded: Bricolage Grotesque Variable": not real. On the public build the latin woff2 loads (200), `document.fonts.check('16px "Bricolage Grotesque Variable"')` is true and the h1's font is it; the latin-ext and vietnamese faces stay "unloaded" because no character on the page needs them.
- foreign-font and off-scale-type: the chosen look, left.

## 4. Dead code

- Tag "Brand": removed from the tag list (no case study used it; the filters already hid it).
- Old GIF path: `useAnimatedSrc`, the `gif` field of an image, `VIDEO_COVERS` and `ALL_COVERS_VIDEO` removed; every cover is its video and JPEG still.
- `public/` files nothing references, removed: `images/figma/cover-home-4.png` (404 KB), `images/figma/cover-home-5.png` (368 KB), `images/kindmore-examroom-photo.jpg` (332 KB), `images/kindmore-front.jpg` (216 KB). Draft covers (clinic-operating-interface, voice-ai-call-centers) stay: the owner view uses them.
- The 6-second test clip: `#/state/recording` answers Not found in the public build and `public/fixtures` (test clip mp4, webm, poster, captions) is left out of `dist-public`; the prototype build keeps both for the review.

## 5. Other engines

Not done: Playwright here has only Chromium (browser cache: chromium and chromium headless shell); WebKit and Firefox are not installed, and nothing was downloaded.

## 6. Vercel

- `vercel.json`: long cache for hashed assets (`/assets/*`: one year, immutable), one day plus a week of stale-while-revalidate for `/images/*` and `/recordings/*` (not hashed, so not immutable), and `/` and `/index.html` revalidated every time.
- Clean clone: nothing new is git-ignored and needed. The prerender reads `src/content/copy.ts` (committed); the CSS step reads `@astryxdesign/core/astryx.css` from node_modules; `src/built/*` and the UID theme are generated by `build:public` as before. Built from a fresh clone of this branch with the same node_modules: passes.
