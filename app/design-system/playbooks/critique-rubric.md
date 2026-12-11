# Critique rubric

Used by `critique.md`. Score each dimension 0 to 4 from evidence. A score without a named piece of evidence is not a score.

| Dimension | 0 | 2 | 4 | Evidence |
|---|---|---|---|---|
| **Task clarity** | the user cannot tell what to do first | the main action is findable after reading | the main action is obvious and the rest recedes | one primary action per view; the first thing read is the task |
| **Hierarchy** | everything the same weight | two levels, muddy third | size, weight and space agree on 3 clear levels | type scale steps, spacing groups (tight inside, generous between) |
| **Consistency** | each region looks different | mostly the same components, some one-offs | only system components, same states everywhere | `ds:gate` slop and token findings; components from INDEX |
| **States and data** | only the happy path exists | loading and empty exist | loading, empty, error, partial, long and short content all designed | the states list in each component spec; real content tried |
| **Accessibility** | fails a checker | passes a checker, awkward by keyboard | passes, and the keyboard and screen reader path is deliberate | `ds:gate` axe and touch results; a keyboard pass by hand |
| **Responsiveness** | breaks at 375 or 768 | works, regions drop without replacement | every region has a replacement; touch and pointer both right | `ds:gate` at three widths; `screen-layout.md` rules |
| **Copy** | generic labels, jargon, placeholders | clear but flat | controls name their action; errors say what and how to recover | `ds:slop` placeholder and label rules; read it aloud |
| **Restraint** | decoration carries the design | some decoration | nothing without a job | slop findings; `distill.md` |

Total out of 32. Below 16: redesign the structure (`layout`). 16 to 24: fix the lowest two dimensions. Above 24: `polish`.

What a rubric cannot score (judgement, say so in the report): optical alignment, whether the visual direction fits the product, whether the copy sounds like the product.
