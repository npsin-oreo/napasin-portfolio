# Grid per device

Three devices, tested at 375, 768 and 1280 wide (the UID rule that every screen is responsive at these widths). Astryx gives the pieces: `Grid` for columns, `Stack` for a row or column, `Layout` for page regions, and `AppShell` for the frame and its mobile navigation. Widths are fluid; margins and gaps are spacing steps.

| Device | Width | Columns (typical) | Page padding | Gap |
|---|---|---|---|---|
| Mobile | under 640px | 1, sometimes 2 for small cards | step 4 (16px) | step 4 |
| Tablet | 640 to 1023px | 2 to 3 | step 6 (24px) | step 4 |
| Desktop | 1024px and up | 3 to 4, or 12 in a custom layout | step 6 to 8 (24 to 32px) | step 4 to 6 |

Content stays in a centred column of about 1080px (or `Layout`'s `contentWidth`) on wider screens.

```tsx
// Cards that fill the row and wrap by themselves: no breakpoints to write
<Grid columns={{ minWidth: 220, repeat: 'fit' }} gap={4}>{cards}</Grid>
// Two-column hero that stacks on a phone
<Grid columns={{ minWidth: 320 }} gap={8} align="center">{...}</Grid>
```

## Rules
- Layout width and column spans are fluid. Prefer `Grid columns={{ minWidth }}` (the browser decides how many fit) over per-breakpoint column counts. A full-screen section uses `100dvh` for height, and the root has `overflow-x: clip`.
- Nothing scrolls sideways at 375, 768 or 1280, and nothing overlaps. A wide table scrolls inside its own container.
- Page padding comes from the shell (`AppShell contentPadding`) or the wrapper, never from each child.
- A layout that needs a column count the pattern does not give is reconsidered, not squeezed.

`screen-layout.md` has the seven layout archetypes across these devices.
