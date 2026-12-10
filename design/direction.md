# Direction: napasin-portfolio · Studio

Chosen at owner check 2 (2026-12-10, `design/decisions.md`): round 3's Studio, with lime as the accent and one second colour so colour runs 60 : 30 : 10; the work index laid out from Astryx's Mixed Gallery template. Key screens on their real routes: `#/` home, `#/work` (and `?tag=vibe-coding`), `#/case/clinic-from-zero`. Widths 1440 and 390. Shots of the chosen screens: `design/review/direction/chosen/`.

What it must feel like: a designer's own dark room with the work lit up in it, a person in it (a face, the time where they are, whether they take work), and one strong blue wall. Never: a template filled in, an app dashboard, or the fashionable cream, serif and terracotta portfolio. Seen most: the case study page.

## Colour: 60 : 30 : 10

| Share | Colour | Where it may appear | Where it may not |
|---|---|---|---|
| 60 | The ground, a ladder of warm neutral shades (owner 2026-12-10), each level a step you see at a glance: page `#0E0E0D` → raised `#1B1B19` → raised again `#272724` → overlay `#33322F`; light scheme page `#F3F2EE` → raised `#E7E5DE` → raised again `#DAD7CF` → overlay `#FBFAF7` (lightest, so it floats). Ink `#EDEBE5` / `#151513`, secondary `#A29F97` / `#5E5C56` | Page ground, running text, pictures sit on it. Astryx tokens: page = `--color-background-body` and `-surface`; raised = `-card` (cards, panels, a failed figure's frame); raised again = `-muted` (a part inside a raised one; every image slot still to come, label in secondary ink: COMMAND 2026-12-10, confirmed by the owner 2026-12-10, since the covers are built from cobalt blocks a cobalt slot read as a picture); overlay = `-popover` (menus, popovers, tooltips) | Never a line to divide: a step of shade, or space. No tint of cobalt or lime in a grey |
| 30 | Cobalt, the field: `#2433E0`, one step up `#3442E8`. The same in both schemes | As a **surface in large areas**: the contact band at the foot of every page, the head of a case study, the stations panel of a result | Never small text on the ground, never an icon, a line or a tint. No gradient |
| 10 | Lime: `#D4FF3A` on dark and on cobalt; `#456000` on the light ground | Links (external and in running text), focus, the selected tab and the page you are on in the nav (a line under it), the status dot, the cursor label, a hovered title, the word in hand in the experiments, the stations' numbers, "Result." | Never a large fill. Anything filled with lime takes dark ink `#0E0E0D` |

Tags are the one exception to "no third hue" (owner 2026-12-10): every tag is an Astryx `Badge` in Badge's own colours, one steady colour per list so the three kinds read at a glance: discipline `purple`, domain `teal`, focus `neutral` (`TAG_COLOUR` in `pages/shared.tsx`). On the cobalt field the same three kinds take field tints (`field.ts`): discipline light purple and domain light teal with dark ink, neutral a step of cobalt, so neutral stays the quietest. Badges are labels, never links; they stay small, so they do not move the 60 : 30 : 10. Pictures carry their own colour. Share by page (measured by area at 1440): home about 25 % cobalt (contact band and the covers; the experiments band sits on the dark ground, owner 2026-12-10), work about 40 % (four slots and contact), case study about 15 % (head, stations, one slot, contact). The case study is the page seen most, so across a visit it lands near a third; home runs over on purpose, it is the first impression.

Why cobalt: it sits opposite lime (yellow-green against blue-violet), so the two never muddy each other, and it stands on the warm black as a wall, not a glow. `#2433E0` is a little deeper than the `#2B3BFF` the owner saw in round 3: across a third of the page the brighter one glares, and the deeper one gives text more room.

Tokens (`apps/napasin-portfolio/src/theme/`): `theme.ts` holds the ground, lime as `--color-accent` / `--color-text-accent`, and cobalt as the site's own `--color-background-field` and `--color-background-field-raised`. `field.ts` is the field theme: a band switches to it (Astryx `Theme`) and every Astryx part inside reads cobalt as its ground, white `#FFFFFF` as ink, `#B9BFFF` as secondary, bright lime as accent.

Contrast (WCAG AA, measured): ink on the ground 16.2, secondary 7.3 (6.7 on the step up); lime on the ground 16.7, dark ink on lime 16.7; light scheme ink 16.3, secondary 6.0, dark lime 6.4 (5.8 on the step up), white on dark lime 7.2. On cobalt: white 8.0, secondary 4.6, lime 6.9; on the raised slot: white 6.8, lime 5.9 (the slot's label is white for that reason).

## Type

- One face: Bricolage Grotesque (variable, optical sizes), light 300, for the display line (76px at 1440, 40px at 390, leading 1.02), headings (36 / 20) and reading. No face that looks like code anywhere (owner 2026-12-10): the label role is the theme's text type `note`, Bricolage at 13px, weight 420, lower-case, tracking 0.01em, for every label, fact, the clock, the nav, the header name, the tab row and the cursor label; labels in parentheses: "(works)", "(index)", "(contact)", "(02) problem". Tags are Badges (Colour). The code role falls to the same sans; no mono face is loaded.
- Reading: running text of a case study is Astryx's `large` type, about 20px at 1440 and 18px at 390, weight 350, leading 1.6, held to a 640px measure. Body (17px, leading 1.6) for points and lines under headings; supporting for captions.
- The header name is one more label at the nav's size (14px, regular), not a logo, and starts at the page column's left edge.
- Why: Bricolage has ink traps and a slightly bent drawing that keep a large light line from looking like a default grotesk; at 13px its optical size opens up, so the lower-case labels read as notes in the same voice, not as a second face.

## Grid, density, shape

- Frame: Astryx block "AppShell - Top Nav Only"; the TopNav sits on the ground (surface variant) and its items line up with the page column. Page column 1360 with a 24px inset; column grid 12 / 8 / 4 by its width (`.np-page` container query), gutter 24 at 12 columns, 16 below.
- Home (hierarchical): from Astryx's side-gallery template, the line on eight columns, portrait, status, current job, one sentence and two links on three; the four works as a one-height strip in Astryx Carousel ("(scroll)" at 390); the experiments band; the tags on one three-part line.
- Work (masonry): from Astryx's **mixed-gallery** template. Its frame is kept: header (VStack gap 2) over the gallery (VStack gap 6), three columns at a 12px gutter, one column when the gallery is 720px or narrower, AspectRatio tiles at the picture's own ratio with the element radius, the first tile spanning two columns as the template's hero. Adapted: tiles are captioned (title and three tag Badges, 32px to the next tile) and placed under the column that ends first in the owner's order; the lower-case tag filter between header and gallery (TabList; a Selector at 390), the tag in the address.
- Covers keep their dark ground in both schemes (owner 2026-12-10): a cover's frame is the covers' own ground `#191917`, never a light mat.
- Case study figures: every figure sits on the raised mat (Card `default`, inset 4) so a transparent picture reads; one with dark lines takes the light scheme's mat. Two widths only: the 640 measure for small figures and slots, the full nine for wide ones; a pair shares one frame. Points: three-up only for three or six, two-up for two or four, any other count a list at the measure with the title run in. Next (and a single sibling) is one row: cover on five of nine, label, title and tags on four.
- Case study (sidebar): from Astryx's documentation-design template. The head is a cobalt band; below on the ground the cover, then 3 + 9 at 1440: Astryx Outline in a sticky rail, the body on nine columns with text at 640 and every figure, the points and the stations at the full nine. One column and no rail at 390.
- Density: few things per screen. A work tile is the cover, the title and three tag Badges, nothing else.
- Shape: small corners, 4px on pictures, slots, panels and controls. Nothing round but the status dot and the theme dot. No borders on tiles, cards, panels or sections and no dividers; borders stay only on controls and in Astryx's own anatomy.

## How emphasis is made

In this order: size (the display line, then headings), then the cobalt field (a whole region steps forward), then lime (one mark: what is selected, what is under the pointer, what is a link). Space carries structure: tight inside a group, wider between groups, widest between sections; sections are opened by a label in parentheses and separated by space only. There is no filled button in the main views; links are underlined text. Media is no exception: a recording's play control is a secondary Button, the same kind as Pause and Try again, so the control does not change kind between states and lime stays a mark, not a fill.

## Motion

Slow and few. Theme motion `tempo 1.3`, `crisp` (no overshoot). Sections and tiles below the first screen fade and rise 24px once as they scroll in. On a work: the cover zooms to 1.035 inside its frame, the title turns lime, a small lime "(view case)" label follows the pointer. On the big words: the word in hand turns lime and the picture slot beside follows it. The status dot does not pulse. Under reduced motion nothing travels: things appear in place and the cursor label sits on the pointer. On touch the pointer effects are off.

## Hand-made, and why (Astryx has nothing for the job)

All in `src/pages/play.tsx` and `src/pages/site.css`, timed with Astryx's motion tokens.

| Part | Why hand-made | Reduced motion | Touch |
|---|---|---|---|
| Page grid 12 / 8 / 4 (`.np-grid`) | Astryx Grid cannot span per width; the mixed-gallery template does the same with a container query | n/a | n/a |
| Masonry placement (`useMasonry`, `.np-masonry`) | Mixed-gallery packs tiles of their own heights; CSS grid alone cannot put a tile under the column that ends first. Each tile is measured and placed; DOM order stays the reading order | n/a | n/a |
| Field band (`FieldBand`, `.np-field`) | a full-width surface behind a Layout in the field theme; Section paints only inside its width | n/a | n/a |
| Scroll entrance (`.np-reveal`) | `useEntryAnimation` animates on mount only, not on scroll | shown at once | same as desktop |
| Cursor label (`CursorLabel`) | nothing in Astryx follows the pointer | sits on the pointer | not drawn |
| The theme dot | an Astryx IconButton; only the stored choice is ours | n/a | n/a |
| Strip start line (`.np-strip`) | Astryx Carousel centres its items on the cross axis and has no prop for it; one rule aligns them to the start so a tile whose title wraps does not push its neighbours down (alignment only, no spacing) | n/a | n/a |
| The time in Bangkok | Astryx Timestamp in Asia/Bangkok; only the 15-second tick is ours | n/a | n/a |
| The name set very large at the foot | a word at 20 % of the page width; no Text size reaches it. Hidden from reading | n/a | n/a |
| Image slot still to come (`MediaToCome`) | Astryx Skeleton is a loading state; the slot is a muted Card (the raised-again grey) with a short centred label ("recording to come"), named for reading "Image to come: …" | n/a | n/a |
| Cover still then GIF (`useAnimatedSrc`) | R12: nothing in Astryx defers one picture behind another. The still loads first; the GIF is fetched after load and an idle moment, only in view, and swapped in once complete | the still only, never the GIF | same as desktop |
| Viewer closed by Back (`useViewer` in `shared.tsx`) | Astryx Lightbox closes on Close, Esc and a tap beside; it does not tie itself to the browser's history, so the phone's back gesture would leave the case study. Opening adds one history entry at the same address; Back closes the viewer and keeps the place | n/a | same as desktop |
| Figure / failed | an Astryx Card (raised) in AspectRatio at the picture's ratio holding the caption; only the switch on the image's error is ours | n/a | n/a |
| About and résumé lists and print (`pages/about.css`, C-04) | The résumé's entries and the four steps are semantic `ol`/`ul` on the page grid, spaced by the site's classes: Astryx List's row inset would pull them off the column edge, and print needs its gaps in millimetres to fit one A4 page. Print hides the shell's header and contact band and lets the shell's frames flow as blocks, or Chrome starts the résumé on page 2 | n/a | n/a |
| Services rows (`.np-split`, `.np-proof-cover`) | a row on the page's own column lines inside the eight-column main (three, then five); Astryx Grid cannot span per container width. The proof's cover keeps its 112px beside a title that wraps | n/a | n/a |
| Owner view layout (`src/owner/owner.css`, C-06) | the spans of the header and the counts on the page grid and the open row's three groups side by side; Astryx Grid cannot change spans per container width. The rest is Astryx: AppShell, Table with row expansion, List and BottomSheet at 390, SegmentedControl, Badge, Banner, EmptyState | n/a | n/a |

Theme overrides that carry the look (`theme.ts` → `components`): the text type `note` (the label role); lower-case Bricolage for tabs, nav items and the nav heading; the nav heading's size and weight; the nav's inline padding to the page column; the selected nav item as a lime line; a transparent ClickableCard does not clip its caption. Astryx's own strings in the shell (skip link, menu and close button, external-link hint, lightbox close) are set to the case's copy through `InternationalizationProvider` overrides (`content/copy.ts`).

The audit's allow list (`apps/napasin-portfolio/astryx-audit.allow.json`) names the grid-cell class names, the clock wrapper and the two `nav` landmarks with their reasons.

## Open

- Since C-02 every public case study has its animated cover (16:10, still first, then the GIF) on the case head, home and the index; the index's tiles are now one ratio, so the gallery's rhythm comes from the lead tile only. The cobalt share of home and the index rose with the covers' cobalt shapes.
- The selected nav item is underlined through a theme override on Astryx's `data-selected="selected"` attribute (the theming table lists `data-selected` but not its value).
