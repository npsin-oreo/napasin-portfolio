# Covers

One animated cover per case study. Each folder is a HyperFrames project named by the case study's slug; `out/<slug>.mp4` and `out/<slug>-still.jpg` are what the site uses. The still is the poster shown before the video plays and the picture shown when motion is reduced.

Run the CLI from inside a cover's folder with `../hf.sh <command>` (`check --json`, `snapshot --at 0.5,2,3.5,4.7,5`, `render -o out/<slug>-raw.mp4`). Then encode for the site: `ffmpeg -i out/<slug>-raw.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart out/<slug>.mp4` and the still from the frame at the cover's still time as JPEG: `ffmpeg -ss 4.7 -i out/<slug>-raw.mp4 -frames:v 1 -q:v 4 out/<slug>-still.jpg`. The raw render is not kept.

## The recipe (owner 2026-12-11: "one interface of the work as the hero, its components rising and settling as groups, a few short words and real-looking numbers; motion as before; 60/30/10". The finished example is `clinic-from-zero`; the material is still depth and surface, owner 2026-12-10)

Everything a cover is drawn with is in `_kit/`. A cover does not invent a shape, a colour, a shadow or an ease: it arranges the kit's parts.

### The picture's anatomy

1. **The hero interface.** One screen of the work, lying on the dark table as a device (`s.device`) or a window (`s.window`). One per picture.
2. **Three to five component groups.** The screen's parts, as surfaces with thickness in three tones: cobalt for the large parts, lime for the one part the story is about and the one primary button, dark for the quiet parts. A group is one to four pieces that belong together and rise together.
3. **The bead and its path.** The lime bead is the actor (a patient, a call, a file, a request). It walks a path of three to five stations, sidebar steps or places on the screen, and each station's group rises when the bead lands on it. Cause before effect.
4. **Words and numbers.** A few short words where a real screen has its loudest labels (a step, a card's heading, the primary button) and two or three numbers that look real for the domain (`120/80`, `36.8`, `72`). Everything else that would be text is a bar.

### The rules, with numbers

| What | Rule |
|---|---|
| Frame | 1600 x 1000, 6 s, 30 fps, one seamless loop: the last frame equals the first. The first frame is a complete picture (every part present, lying in the screen), never empty |
| Device | 78 to 82% of the frame's width (1248 to 1312 px), table visible on all four sides (100 px or more above and below), its wide soft shadow under it. `clinic-from-zero`: 1296 x 776 at 152, 112 |
| Pieces | Corners 6 px, side face 12 px, gap between pieces 16 px. A piece is never under 100 px high: the device gets its air from the table, not from small components |
| Words | At most 8 in the picture, one or two syllables, English. Every word is legible when the frame is shown 330 px wide: `k-word` is 46 px (never under 44), `k-head` 56 px, `k-num` 72 px, weight 600, full ink on dark or cobalt and dark ink on lime. A word that cannot be that big is dropped for an icon |
| Numbers | 2 or 3, plausible for the domain, never a real record |
| Icons | Only the kit's 12 glyphs (person, pulse, thermometer, bars, spark, check, play, mic, cart, card, search, node), 40 px or more |
| Rise | Travel 24 to 40 px (`travel: 32` on the scene), a quarter of it to the left, toward the light. Each piece takes 0.7 s on `power3.out`: no overshoot, no bounce. Pieces of a group follow one another by 0.1 s. While a piece rises its shadow slides away and grows, its face comes out of the shade and its detail fills in |
| Timings in the 6 s | 0 to 0.3 rest. The bead leaves for the first station at 0.3; a walk takes 0.45 to 0.55 s on `power3.inOut`; a group starts to rise 0.1 s before the bead lands; the bead rests 0.25 s or more at each station. The last group has settled by 4.45. **4.45 to 5.0 the assembled picture holds.** At 5.0 the bead leaves, the groups settle back into the screen (0.65 s, `power2.inOut`), a new bead comes in and is home by 5.95 |
| The still | The frame at **4.7 s**: every group up, every card written, the bead on its last station. A cover whose hold is elsewhere says its still time in the comment at the top of its `index.html` |
| 60/30/10 | Area shares, measured from inside a cover's folder with `node ../_tools/shares.mjs <image>`: ground 55 to 66%, blue 25 to 35%, lime 7 to 12%. In range at the still and for at least two thirds of the loop (measure frames at 1, 3 and 5 s as well). `clinic-from-zero`: 62 / 28 / 10 at the still |
| Lime | One large lime piece, one lime button, the bead. Nothing else |
| Files | `out/<slug>.mp4` 300 to 650 KB, `out/<slug>-still.jpg` under 150 KB |
| Check | `../hf.sh check --json`: 0 errors |
| Code | One paused GSAP timeline registered on `window.__timelines["main"]`; everything is a function of its time. No timers, no randomness, no clock |

Material, unchanged: the shapes are objects on a dark table, not a drawing. One light from the upper left, a lit top rim, a darker side face, a contact shadow and a wider soft shadow, a fixed-seed film grain over everything. The bead is small and glossy with a soft spill of light and its own shadow. Things rest between moves; they arrive on a long ease-out and leave on an ease-in. No breathing, pulsing or floating loops. Quiet and expensive, like a product still: no neon, no chrome, no app-icon gloss.

### Forbidden

- Real names of people, client names, product names or logos; faces (the avatar is the person glyph).
- Thai text. Words are English and short.
- Tracing a real screenshot. The hero is the screen's idea rebuilt from the kit's parts, not its pixels.
- More than one hero: no second device, no floating phone beside the screen.
- Sprinkled lime: no lime dots, underlines, badges or icons.
- Readable fake paragraphs, placeholder Latin, small print. Body text is bars.
- A colour outside ground, cobalt, lime and ink; a shadow, gradient or ease that is not the kit's.

### The kit (`_kit/`)

| File | What it is |
|---|---|
| `kit.css` | Variables (`--ground #191917`, `--ink`, `--field #2433e0`, `--lime #d4ff3a`), the table ground, the grain layer, the display face (Bricolage Grotesque from `fonts/`, the variable woff2 HyperFrames loads from the project) and the text styles `k-word`, `k-head`, `k-num` |
| `kit.js` | `Kit.scene()`: `device`, `window`, `panel`, `step` (sidebar step with a socket), `track`, `surface(tone, ...)` in `dark`, `cobalt`, `lime`, `tile` (icon and number), `card` (heading and bars), `button`, `bead`, `mount`. Parts that lie on a surface: `Kit.bar`, `chip`, `avatar`, `icon`, `row` (list row), `wave` (waveform bars), `spark` (sparkline), `word`, `head`, `num`. `Kit.motion(tl, scene)`: `rest`, `walk` (the bead to a station), `station` (a step in use), `rise` (a group rises and settles; `stagger`, `dur`; the travel is the scene's), `write` (a card writes itself), `loop` (the reset that makes the last frame the first; the time you give it ends the hold) |
| `template.html` | The skeleton of a cover |
| `install.mjs` | `node ../_kit/install.mjs` from a cover's folder copies `kit.css`, `kit.js` and `fonts/` beside its `index.html` (and the template, if there is no `index.html`). A HyperFrames project is standalone, so each cover carries its own copy; run it again when the kit changes |
| `demo.html`, `demo.jpg` | Every part once. Open the page in a browser to see the parts and the motion |

You draw the **assembled** picture: the coordinates you write are the still. `rest()` lowers every piece that has a `group` into the screen at 0 s, and `rise(n, t)` brings group n back up. A piece with no `group` never moves. Pieces lower in the frame are drawn over pieces above them, so a piece that is up may cover the foot of one still lying above it.

### How to make the next cover

1. Read the case study and choose the one screen that is the work. Name its three to five groups and the order a visit, a call or a task passes through them: that order is the bead's path.
2. Choose the words (8 at most) and the numbers (2 or 3). Check them against the forbidden list.
3. In the cover's folder run `node ../_kit/install.mjs`. Keep `meta.json`, `hyperframes.json` and `package.json`. Write the scene in `index.html` after `clinic-from-zero/index.html`: device, panel and steps, the groups, the bead; then the timeline with `rest`, `walk` and `rise` per station, `write` if a card writes itself, `loop(5.0, ...)`.
4. `../hf.sh check --json`: 0 errors.
5. `../hf.sh snapshot --at 0.5,2,3.5,4.7,5`. Look at each frame at full size and scaled to 330 px wide (`ffmpeg -i frame.png -vf scale=330:-1 small.png`): every word legible, every rise seen, no piece hidden by another by mistake.
6. `node ../_tools/shares.mjs` on the frames. Out of range: change the sizes of the pieces, not the colours.
7. Render, encode the mp4 and the still at the still time, delete the raw file. Check the mp4's size, and that the first and last frame are the same picture.

### A still illustration from the same kit

The figure slots inside case studies (`app/figures/<study>/<slot>.html`, rendered by `node app/figures/render.mjs` with headless Chromium, no HyperFrames and no GSAP) use the same kit as a still:

- The page has `<meta name="figure" content="WxH">`, links `../../covers/_kit/kit.css` and `../../covers/_kit/kit.js`, and has no `#root` of its own: `Kit.scene({ w: W, h: H })` then `s.mount()` makes the table, the stage and the grain at that size. Any aspect ratio; the gradients and the shadows follow the scene's size.
- The assembled state only: draw the picture and stop. No timeline, no `Kit.motion`. A step that is in use takes `active: true`; the bead is `s.bead(x, y)` with no tail.
- Quieter than a cover: one hero, two or three groups, at most 4 words, the bead optional. Lime is one piece or the bead, 3 to 8% of the area; blue 20 to 35%.
- The same forbidden list. Draw it 1600 wide (`render.mjs` writes it at twice the size), so the kit's sizes hold as they are: a word is 46 px, a side face 12 px, a gap 16 px.

All eleven covers follow this recipe since 2026-12-11 (f-15 put them in the site).
