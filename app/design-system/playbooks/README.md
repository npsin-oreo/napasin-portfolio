# Playbooks

Ten named procedures for improving an interface, in UID's terms. Each one says when to use it, what to read, the steps, the tools that give evidence, and what "done" means. They are rewritten for UID after the idea of named design commands in Impeccable (see `NOTICE.md`); none is a copy.

A playbook is a method, not a rule. The rules are in `DESIGN.md` and the foundation files, and the tools enforce them. Evidence comes from tools; judgement (taste, optical balance, whether the copy is right) is the reviewer's, and is marked as judgement.

## Pick one by intent
| You want to | Playbook |
|---|---|
| know what is wrong with a screen and what to do first | `critique.md` |
| find the measurable defects (contrast, targets, tokens, scroll) | `audit.md` |
| finish a screen that works but looks unfinished | `polish.md` |
| make it survive real data, errors and edge cases | `harden.md` |
| make it work at another size, input or device | `adapt.md` |
| fix the type: scale, weights, measure, Thai and Latin | `typeset.md` |
| fix the structure: regions, grid, rhythm, hierarchy | `layout.md` |
| make motion purposeful, or remove it | `animate.md` |
| fix the words: labels, errors, empty states | `clarify.md` |
| remove what does not earn its place | `distill.md` |

Usual order for a new screen: `layout` then `typeset` then `clarify`, then `audit`, then `critique`, then `polish`. For a screen under change: `critique` first; it names the playbooks to run.

## The tools the playbooks call
| Tool | What it proves |
|---|---|
| `npm run ds:check` | tokens, specs, code classes, emoji, slop patterns in code, generated files, TypeScript |
| `npm run ds:slop -- <path>` | anti-slop patterns in source (gradients, glass, side stripes, hard shadows, placeholder copy ...) |
| `npm run ds:gate -- --url <url>` | a real page, in light and dark at 375, 768 and 1280: axe, touch targets, scroll, rendered slop, fonts and sizes against the tokens, the 4px grid, console errors |
| `npm run ds:audit` | every Storybook story, light and dark, desktop and touch |
| `npm run ds:baseline` | a screenshot per story compared with the last accepted one |
| `npm run knowledge:search -- "<query>" --domain <d>` | advice from the filtered knowledge base |
| `npm run knowledge:brief -- "<product>"` | a design brief in UID's terms |

## Reading order for any playbook
1. `DESIGN.md` (the rules and the Operate mode default).
2. The foundation file for the dimension (`typography.md`, `spacing.md`, `color.md`, `motion.md`).
3. `components/INDEX.md`: pick components by intent, never by name search.
4. The playbook.

## Output of a playbook
A short report: what was checked, what failed (with the file, the page and the tool that said so), what was changed, and what is left for judgement. A claim that something is fixed names the check that now passes.
