# Harden

Make a screen survive real use: long text, no data, slow or failing requests, odd input, other languages.

**Use when:** the screen looks right with the demo data and has not met anything else.
**Read:** the States section of each component spec; `foundation/typography.md` (Thai and Latin).

## Steps
1. **List the data cases** for each region: empty, one item, many items (hundreds), a very long name, a very short one, missing optional fields, Thai and Latin mixed, right-to-left if the product supports it.
2. **List the request cases:** loading, slow (over 3 seconds), failed, partial, permission denied, offline.
3. **Try each** in the page (a story or a test fixture per case). Look for: overflow, overlap, layout shift, text cut so that meaning is lost, controls pushed off screen, nothing telling the user what happened.
4. **Fix with the system, not around it:** `skeleton` for known layout, `loading-state` for waits, `empty` for nothing to show, `alert` for failures in the page, `sonner` for confirmations, `field` errors on the field. Truncate with a way to read the whole text (a title or a detail view).
5. **Input:** every field has a label, a format hint, an error that says what is wrong and how to fix it, and keeps the user's text after an error. Forms are never lost on failure.
6. **Check** with `ds:gate` (scroll, console errors) at 375 with the long and empty cases rendered.

## Done when
Each case in steps 1 and 2 has been rendered and either works or has a designed state. The list of cases is in the pull request.
