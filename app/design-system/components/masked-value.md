---
name: masked-value
title: Masked value
source: uid
status: implemented
category: data
description: A phone number, email or ID that shows only its last characters, with a Masked badge and a hidden sentence for screen readers.
use_for: showing a personal value the viewer is not allowed to see in full (call lists, call review, user lists, exports)
not_for: a value anyone may see in full (use text); a value that is secret for everyone, like a password (do not show it at all); redacting words inside a sentence (use ChatTokenizedText)
files: [registry/ui/masked-value.tsx]
dependencies: [@astryxdesign/core]
registryDependencies: []
exports: [MaskedValue]
row: false
---

# Masked value

## Purpose
Makes the privacy rule identical wherever a phone number, email or ID appears. The component receives only the last characters while masked, so the full value cannot leak through it.

## Anatomy
Root `span` (`data-slot="masked-value"`, `data-state` masked or unmasked, `data-kind`), the bullets plus last characters (hidden from assistive technology), a visually hidden sentence with the kind and the last characters, and an Astryx `Badge` carrying `maskedLabel`.

## Variants and props
| Prop | Values | Default | Notes |
|---|---|---|---|
| `kind` | `phone`, `email`, `id` | `phone` | picks the default sentence read to screen readers |
| `last4` | string | required | the last characters, cut by the server; the full value is never passed while masked |
| `value` | string |  | the full value; pass it only while `isUnmasked` is true |
| `isUnmasked` | boolean | `false` | after Break-glass: the user gave a reason and it was logged |
| `maskedLabel` | node | "Masked" | badge text in the product's language; a node such as `<span lang="en">Masked</span>` marks a word in another language than the page |
| `explanation` | string | by kind | replaces the hidden sentence |

## States
Masked (bullets, last characters, badge) and unmasked (the full value, no badge). It has no hover or focus state: it is text, not a control.

## Interaction
None. The Break-glass dialog that decides `isUnmasked` is a separate component; this block only draws the result.

## Tokens
Gap `spacing-2`; the badge is the Astryx `Badge` (`neutral`); digits use tabular figures.

## Accessibility
Screen readers skip the bullets and read the hidden sentence plus the last characters, then the badge text, so the value is never read as 'dot dot dot'. The state is not told by colour: the badge has a word. The badge is read-only (not a button).

## Composition
Built on Astryx `Badge`. Put it in table cells, detail rows and export previews; the unmask action is a `Button` next to it that opens the Break-glass dialog.

## Do and don't
- Do pass only `last4` while masked.
- Do show the badge in every row so the rule reads the same everywhere.
- Don't pass `value` unless `isUnmasked` is true.
- Don't use it to hide values from users who may see them; show plain text.
