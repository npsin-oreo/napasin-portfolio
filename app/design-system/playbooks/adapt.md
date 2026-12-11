# Adapt

Make a screen work on another device, input or context. A different frame, not a shrunken copy.

**Use when:** a design exists for one width, pointer or platform and must work on others.
**Read:** `composition/screen-layout.md`, `composition/grid.md`, `foundation/spacing.md` (rows and touch).

## Steps
1. **Name the target contexts:** mobile (375, touch), tablet (768), desktop (1280, pointer), and any other (print, kiosk, right-to-left).
2. **Choose the archetype per context** (`LYT-APP` on desktop is a sheet-and-bottom-bar on mobile, or `LYT-MOBILE`). Destinations stay the same data; only the frame changes.
3. **For every region that leaves the screen, name its replacement** (sidebar to sheet, link row to menu, panel to bottom sheet, table columns to a row detail). Hiding is not adapting.
4. **Input:** rows are 44px or more on touch, hit areas 44px, no hover-only actions, text inputs 16px, gestures have a button alternative.
5. **Content:** reduce by priority, not by truncation; the primary action stays reachable without scrolling on mobile.
6. **Check** `ds:gate` at the three widths: no sideways scroll, targets pass, no overlap.

## Done when
Every region at every width is either shown or has a named replacement, and the gate is clean at 375, 768 and 1280.
