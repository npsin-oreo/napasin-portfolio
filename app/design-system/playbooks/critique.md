# Critique

Decide what is wrong with a screen and what to do first. Judgement, backed by evidence from the tools.

**Use when:** a screen exists (in code or in a browser) and the question is "is this good, and what next?".
**Read:** `DESIGN.md`, `critique-rubric.md`, `composition/screen-layout.md` for the screen's archetype.

## Steps
1. **Name the target** and its job in one sentence: who, doing what, on which device. If the job is unclear, stop and ask; a critique of an unclear job is noise.
2. **Gather evidence first, without forming a view:** run `npm run ds:gate -- --url <page>` and `npm run ds:slop -- <source>`. Open the page at 375, 768 and 1280, light and dark, and use it with the keyboard once.
3. **Score** each dimension in `critique-rubric.md`, citing the evidence for each score.
4. **Separate** what is measurable (the tools said so) from what is judgement (optical balance, direction, tone). Label each finding.
5. **Rank** findings by effect on the task, not by how easy they are to fix. At most five go in the report; the rest are a list.
6. **Name the next playbook** for each of the top findings (`layout`, `typeset`, `clarify`, `harden`, `distill`, `polish`).

## Output
Score table, top findings with evidence and the playbook that fixes each, and what the critique could not judge. The report ends with the one question that decides the next step.

## Done when
Every score cites evidence, no finding is a matter of taste stated as fact, and the next playbook is named.
