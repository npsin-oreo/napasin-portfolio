# Clarify

Fix the words. Labels, errors, empty states and confirmations: the interface's voice.

**Use when:** users hesitate, mis-click, or an error message does not help.
**Read:** the Accessibility and Interaction sections of the component specs.

## Steps
1. **Collect** every string on the screen: titles, buttons, labels, hints, errors, empty states, confirmations, toasts.
2. **Controls name their action** ("Create project", "Delete 3 files"), not "OK", "Submit", "Click here", "Learn more". The slop rule `generic-cta` finds the usual ones.
3. **Errors say what happened, why if known, and what to do**, next to the field or the thing that failed. No codes alone, no blame.
4. **Empty states** say why it is empty and offer the next step (`empty` component).
5. **Confirmations** for destructive actions name what is lost and whether it can be undone (`alert-dialog`).
6. **Consistency:** one word per concept across the product; sentence case; no exclamation marks on errors.
7. **Language:** write for the product's language first; strings are props or a table so they can be translated; no text inside images.
8. **Placeholder copy** (`lorem ipsum`, "John Doe") is a defect: `ds:slop` and the gate find it.

## Done when
No string is generic or placeholder, every error has a recovery, and the copy was read aloud (judgement).
