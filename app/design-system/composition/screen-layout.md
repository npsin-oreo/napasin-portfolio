# Screen layout

Seven layout archetypes. A screen picks one by its ID (`design.layouts` in `project.yml`, the `Layout` column of the NAV table). Each is built from Astryx pieces, and `npx astryx template <id>` gives a starting page for it (see the table in the skill's `DESIGN.md`). Destinations are data (a list of `SideNavItem` or `TopNavItem` props), so one list feeds every archetype of a product: the frame changes, the destinations do not.

The grid is in `grid.md`: 4 columns on mobile (under 640px), 8 on tablet, 12 on desktop, with margin and gutter in multiples of 4px. A shell gives the frame; the content inside lays itself out on that grid.

## Choosing
| Question | Archetype |
|---|---|
| Used all day, many destinations (dashboard, admin, tools)? | `LYT-APP` |
| A website with a handful of pages? | `LYT-WEB` |
| A phone app with three to five top-level destinations? | `LYT-MOBILE` |
| Choose from a list, then read or edit the item? | `LYT-SPLIT` |
| One job with a start and an end (checkout, onboarding)? | `LYT-FLOW` |
| One task and nothing else (sign in, reset)? | `LYT-AUTH` |
| The work area is the screen (editor, diagram, board)? | `LYT-CANVAS` |

## Rules for every archetype
- Every region that leaves the screen on a small device has a replacement. Nothing is hidden and forgotten (a sidebar becomes a sheet, a link row becomes a menu, a panel becomes a bottom sheet).
- Landmarks are fixed: one `main` with `id="main-content"`, a skip link on frames with navigation, navigations named "Primary".
- Heights use `dvh` (a full-screen frame is `100dvh` or `min-height: 100dvh`), widths use `%`, `fr` or a max width; the root has `overflow-x: clip` where a section uses `vw`.
- Header bars are 56px (48px for the canvas toolbar). Touch targets inside are 44px or more.
- Nothing scrolls sideways at 375, 768 or 1280, and nothing overlaps.

## The seven, by device

### LYT-APP (`AppShell` + `SideNav`, template `shell-side-nav`)
```
desktop 1280             tablet 768                mobile 375
+------+---------------+  +--+------------------+  +------------------+
| side | header        |  |ic| header           |  | header  [menu]   |
| bar  +---------------+  |on+------------------+  +------------------+
|      | content       |  |  | content          |  | content          |
|      |               |  |  |                  |  |                  |
+------+---------------+  +--+------------------+  +------------------+
 full sidebar (16rem)     icon rail (3rem)          sidebar = sheet
```
Sidebar, header, content. Content padding 16px, 24px from `md`. Use for: apps with many destinations.

### LYT-WEB (`AppShell` + `TopNav`, template `shell-top-nav`)
```
desktop / tablet                      mobile
+--------------------------------+    +------------------+
| brand  links ...      actions  |    | brand   [menu]   |  menu opens the same links in a sheet
+--------------------------------+    +------------------+
|        content (about 1080px)   |    | content          |
+--------------------------------+    +------------------+
| footer                         |    | footer           |
+--------------------------------+    +------------------+
```
Sticky header, centred content column, footer. Use for: websites, documentation.

### LYT-MOBILE (`AppShell`, which switches to its mobile navigation)
```
+------------------+     pushed screen
| title    actions |     +------------------+
+------------------+     | <  title         |
| content          |     +------------------+
|                  |     | content          |
+------------------+     |                  |
| tab tab tab tab  |     +------------------+   no tab bar
+------------------+
```
Top bar, content, bottom tab bar of three to five tabs (icon and word, 48px tall). Depth inside a tab is a stack with a back button. Use for: phone apps.

### LYT-SPLIT (`Layout` with `Resizable` panes, template `table-inbox`)
```
desktop / tablet                mobile (one pane at a time)
+---------+------------------+   +----------+   +----------+
| list    | detail           |   | list     |-->| < detail |
|         |                  |   |          |   |          |
+---------+------------------+   +----------+   +----------+
 32% | 68%, divider draggable
```
List pane and detail pane with a keyboard-resizable divider; on a narrow screen two steps with a back button. The selection is the same state on every device.

### LYT-FLOW (`Stepper` in a `Layout`, template `form-wizard`)
```
+----------------------------------+
| title                      [x]   |
+----------------------------------+
|   progress  step names           |
|   content column (about 576px)      |
+----------------------------------+
|   [Back]                [Next]   |  sticky, safe-area aware
+----------------------------------+
```
No global navigation; the only exits are finishing and closing.

### LYT-AUTH (`Center` + `Card`, template `login-card`)
```
+----------------------------------+
|              brand               |
|          +-----------+           |
|          |   card    |           |
|          +-----------+           |
|             small print          |
+----------------------------------+
```
One centred column (a card up to 400px wide) on the body background. No navigation.

### LYT-CANVAS (`Layout` with side panels and a `Toolbar`, template `canvas-editor`)
```
desktop (lg and up)                 under lg
+--------------------------------+  +------------------+
| toolbar                        |  | toolbar          |
+------+-------------+-----------+  +------------------+
| left |   canvas    | right     |  |      canvas      |
| 240  |             | 288       |  |                  |
+------+-------------+-----------+  +------------------+
                                     panels: the design says how (bottom sheet)
```
The canvas takes all the space the panels leave. Below `lg` the panels are not shown, so a design using this archetype states how the same tools are reached on a narrow screen.

## What is checked
- The browser gate runs on the built app's routes (`npm run ds:gate:app`): light and dark at 375 with touch, 768 and 1280 (axe, touch targets by hit-test, sideways scroll).
- Optical balance (whitespace, alignment between regions) is judged by eye, not by a tool.
