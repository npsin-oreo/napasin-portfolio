# Polish

Finish a screen that works. The last pass before it ships, and only that: no redesign, no new features.

**Use when:** structure, copy and states are settled and the screen still looks unfinished.
**Read:** `foundation/spacing.md` (optical alignment), `foundation/shape.md`, `foundation/motion.md`.

## Steps
1. **Run the gate** (`ds:gate`) and fix every blocking finding first; polish on a failing page is decoration.
2. **Alignment (judgement, by eye):** icons and text share a cap-height line; numbers align; nothing sits 1 or 2px off. Look at the page at 1280 and 375.
3. **Rhythm:** tight inside a group, generous between groups, more space above a heading than below. Values stay on the 4px grid.
4. **Radius:** inner = outer minus padding. Check every nested rounded box.
5. **States:** every interactive element has hover, focus (the solid 2px ring with offset), pressed, disabled. Tab through the page.
6. **Details:** consistent icon size (16px in text), tabular numbers in tables, a real favicon and title, no truncated text that hides meaning.
7. **Re-run** `ds:gate`; for components also `ds:audit` and `ds:baseline` (accept a changed baseline only when the change was intended).

## Done when
The gate is clean, the alignment pass found nothing, and any accepted baseline change is explained in the commit.
