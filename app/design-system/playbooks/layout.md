# Layout

Fix the structure: regions, grid, rhythm and hierarchy. Do this before type and copy.

**Use when:** the screen feels crowded, flat, or the eye has no path.
**Read:** `composition/screen-layout.md`, `composition/grid.md`, `foundation/spacing.md`, `foundation/shape.md`.

## Steps
1. **Pick the archetype** (`LYT-APP`, `LYT-WEB`, `LYT-MOBILE`, `LYT-SPLIT`, `LYT-FLOW`, `LYT-AUTH`, `LYT-CANVAS`) by the job, not the look. Use the shell component.
2. **Regions:** name them (navigation, header, main, aside). One `main`. Each region has one job.
3. **Grid:** content spans the columns of the device (4, 8, 12), margin and gutter from the tokens. Spans are the allowed ones; a layout that needs another span is reconsidered.
4. **Groups:** tight spacing inside a group, generous between; related things sit together, unrelated things are apart. Use `gap-*` on flex and grid, never `space-*` or margins between siblings.
5. **Hierarchy:** one primary action per view. Size, weight and position say what is first.
6. **Cards:** a card holds one thing. Never cards inside cards; never three same-size icon-heading-text cards as the whole page structure.
7. **Check** `ds:gate`: no sideways scroll, no overlap, spacing on the 4px grid, no nested cards or identical card grid.

## Done when
Each region has one job, the eye path is first, second, third, and the gate has no layout finding.
