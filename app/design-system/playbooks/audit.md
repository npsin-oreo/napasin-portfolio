# Audit

Find the measurable defects. It documents; it does not fix. The fixing is for other playbooks.

**Use when:** before a release, after a large change, or when asked "does it meet our rules?".
**Read:** `DESIGN.md` hard rules; `foundation/*.md` for the dimension that fails.

## Steps
1. **Code:** `npm run ds:check` (tokens, classes, emoji, slop in code, TypeScript). Every finding names the file, the line and the rule.
2. **Page:** `npm run ds:gate -- --url <page> ...` for each distinct screen, in the default themes and devices. For a component library also `npm run ds:audit`.
3. **Group** findings by dimension and count them:
   - *Accessibility:* axe results, touch targets under 44px, missing names, focus.
   - *Theming:* raw colours, dark-mode overrides, contrast of the semantic pairs.
   - *Responsive:* sideways scroll, regions without a replacement, input text under 16px.
   - *Tokens:* off-scale type, foreign fonts, spacing off the 4px grid.
   - *Slop:* gradients, glass, side stripes, hard shadows, placeholder copy, generic labels.
4. **Score** each dimension 0 to 4 from the counts (0 fails a checker; 4 clean, and the manual keyboard pass was done).
5. **List** what a tool cannot see and was not checked: screen-reader announcements, real assistive technology, optical balance, copy.

## Output
A table: dimension, score, count, the worst example, the playbook that fixes it. Plus the "not checked" list. No fixes.

## Done when
Every finding has a tool and a location, and "not checked" is explicit. A clean audit says "no findings from these tools", never "accessible".
