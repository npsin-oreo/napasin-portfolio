# Typography

## Fonts
`Noto Sans Thai` carries Thai and Latin (the UID theme's body face), `Geist Mono` is code. A theme names a family but Astryx never loads it: load it in the app (`<link>` in `index.html`) and give fallbacks, otherwise the fallback silently becomes your type. Thai is the primary language; check every page with Thai copy.

## Type tokens (Astryx)
| Token | Size | Weight | Leading | Use |
|---|---|---|---|---|
| `text-heading-1` ... `-6` | 1.5rem down to 0.625rem | 600 | 1.33 to 1.6 | page and section titles, in order |
| `text-body` | 0.875rem | 400 | 1.43 | running text |
| `text-label` | 0.875rem | 500 | 1.43 | field labels, buttons |
| `text-supporting` | 0.75rem | 400 | 1.67 | captions, helper text, metadata |
| `text-code` | 0.875rem | 400 | 1.43 | code, IDs, API keys |
| `text-display-1` ... | 2.625rem and up | 400 | 1.24 | hero and marketing only |

Use the components: `Heading level={n}` (the level is the document outline, the style follows), `Text type="body | label | supporting | code"`. Do not set `font-size` by hand; if a size is wrong, change `typography.scale` in the theme.

## Rules
- Exactly one `h1` per page; heading levels do not skip.
- Body text is at least 14px (0.875rem) on screens; supporting text may be 12px but not for anything that must be read to act.
- Thai needs room for stacked tone marks and vowels: keep line-height at 1.4 or more (the body token is 1.43), never clip a line box, and do not add letter-spacing to Thai text.
- Thai has no spaces between words. Allow wrapping (do not force `nowrap` on running text), truncate with `Text` truncation instead of cutting characters, and test a long unbroken Thai string in a narrow column.
- Mixed Thai and Latin text uses one family; numbers use tabular figures in tables.
- Line length 45 to 75 characters for reading text.

## Checks
`ds:gate` loads pages and fails on text clipped by its box or horizontal overflow. Thai rendering (tone marks, line height) is reviewed by eye on the screenshots; there is no automatic check.
