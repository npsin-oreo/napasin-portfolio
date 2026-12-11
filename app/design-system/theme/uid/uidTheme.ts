import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// UID's default theme: Astryx neutral with the UID accent seed. A product overrides this in its own app
// (see apps/*/theme). Build with `npm run theme:build`; the native exports read the built module.
const touchSizes = () => ({
  tokens: {'--size-element-sm': '44px', '--size-element-md': '44px', '--size-element-lg': '48px'},
  components: {
    // Headings are drawn at fixed row heights; make them 44px targets. (The breadcrumb link has no theme key: the app styles it.)
    'side-nav-heading': {base: {display: 'inline-flex', alignItems: 'center', minHeight: '44px'}},
    'top-nav-heading': {base: {display: 'inline-flex', alignItems: 'center', minHeight: '44px'}},
  },
});

// Fields (owner 2026-11-23, fix f-01): a field is never darker than the card it sits on. Astryx paints every field wrapper in
// --color-background-surface, which is the shade UNDER a card in this ladder, so a field on a card read as a grey well. The fill is the
// popover shade instead: the same as the card in light (white) and one step lighter than the card in dark, so it is never darker than a
// card, a sheet or a dialog. The edge stays --color-border-emphasized (3:1 against the fill, WCAG 1.4.11); focus and status keep
// Astryx's own border colours. Hover adds a second pixel of the same grey inside the edge, so hover is clearly stronger than rest.
const fieldFill = {
  base: {
    backgroundColor: 'var(--color-background-popover)',
    ':hover:not(:focus-within)': {boxShadow: 'inset 0 0 0 1px var(--edge-control-hover, var(--color-border-emphasized))'},
  },
};
const fieldKeys = ['text-input', 'text-area', 'number-input', 'selector', 'multi-selector', 'complex-selector', 'date-input', 'date-range-input', 'date-time-input', 'time-input', 'typeahead', 'tokenizer', 'file-input'] as const;
const fieldComponents = Object.fromEntries(fieldKeys.map((k) => [k, fieldFill]));

export const uidTheme = defineTheme({
  name: 'uid',
  extends: neutralTheme,
  // Neutral palette: card and page surfaces are neutral greys that differ in shade (body, surface, card, muted), not tinted by the accent.
  // A tinted (coloured) page surface is the exception, for a page with many cards where it helps emphasis (docs: DESIGN.md, Surfaces).
  color: {accent: '#217d80', neutralStyle: 'neutral', contrast: 'standard'},
  // Polish pass (owner approved changing the theme, 2026-11-21): the open nav item and the progress-bar fills carry the product colour.
  components: {
    ...fieldComponents,
    // Links are underlined always (1px), so a link is told from text by more than colour; a standalone primary-colour link (a name in a table) underlines on hover only. Copied back from studio-44, 2026-12-03.
    link: {
      base: {textDecorationLine: 'underline', textDecorationThickness: '1px', textUnderlineOffset: '0.2em'},
      'color:primary': {textDecorationLine: 'none', ':hover': {textDecorationLine: 'underline'}},
    },
    // A step not reached yet stays readable (4.5:1): Astryx fades it with opacity, which drops the label below contrast on a dark page. Copied back from studio-44, 2026-12-03.
    'step-label': {'disabled:disabled': {color: 'var(--color-text-secondary)'}},
    'step-indicator': {'disabled:disabled': {opacity: '1', color: 'var(--color-text-secondary)'}},
    // The open page is a light accent pill (14% of the accent), not the same grey as hover; the text stays primary for 4.5:1.
    'side-nav-item': {selected: {backgroundColor: 'color-mix(in srgb, var(--color-accent) 14%, transparent)', color: 'var(--color-text-primary)'}},
    // Secondary buttons are outlined (owner approved 2026-11-22): transparent fill, a dark-grey border (3:1 against the page, WCAG 1.4.11), grey fill on hover.
    button: {
      'variant:secondary': {backgroundColor: 'transparent', color: 'var(--color-text-primary)', boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--color-text-primary) 55%, transparent)'},
    },
    // A bar in a table cell otherwise draws its fill in the text colour whatever its variant.
    'progress-bar-fill': {
      'variant:accent': {backgroundColor: 'var(--color-accent)'},
      'variant:success': {backgroundColor: 'var(--color-success)'},
      'variant:warning': {backgroundColor: 'var(--color-warning)'},
      'variant:error': {backgroundColor: 'var(--color-error)'},
    },
  },
  // `neutralStyle` still leans a little towards the accent hue, so the surface ladder is set here in true neutral greys.
  // Each level differs in shade so a card reads against the page without colour: body (page) < surface < card < popover in light;
  // the reverse order of brightness in dark. Borders and muted fills are black or white at low alpha. The accent stays teal.
  tokens: {
    // Mono is for figures only; Thai next to a figure falls back to a Thai face, not to the system monospace. Copied back from studio-44, 2026-12-03.
    '--font-family-code': '"Geist Mono", ui-monospace, "SF Mono", "Noto Sans Thai", Thonburi, monospace',
    '--color-background-body': ['#EFEFEF', '#121212'],
    '--color-background-surface': ['#F7F7F7', '#1A1A1A'],
    '--color-background-card': ['#FFFFFF', '#202020'],
    '--color-background-popover': ['#FFFFFF', '#262626'],
    '--color-background-muted': ['rgba(0, 0, 0, 0.05)', 'rgba(255, 255, 255, 0.07)'],
    '--color-border': ['rgba(0, 0, 0, 0.10)', 'rgba(255, 255, 255, 0.12)'],
    // The edge of a field: a neutral grey (the seed tints the generated one) at the lightest value that keeps 3:1 against the field fill
    // (#939393 on #FFFFFF 3.07:1; #787878 on a dark popover of #262626 to #2E2E2E 3.45 to 3.08:1). Lighter would leave a white field on a white card unseen.
    '--color-border-emphasized': ['#939393', '#787878'],
  },
  // Spacing by role on the existing scale: inside a group, between groups, between sections of a page. Custom names are theme-local tokens
  // (`tokens` only takes Astryx token names; the type check failed once an app imported this source file).
  localTokens: {
    '--space-group': 'var(--spacing-2)',
    '--space-between-groups': 'var(--spacing-4)',
    '--space-section': 'var(--spacing-6)',
  },
  // Thai first: Noto Sans Thai covers Thai and Latin; the app loads it (apps/*/index.html).
  typography: {
    body: {family: 'Noto Sans Thai', fallbacks: 'Figtree, system-ui, sans-serif'},
    code: {family: 'Geist Mono', fallbacks: 'ui-monospace, "SF Mono", monospace'},
  },
  // Touch: every pressable control is at least 44px (WCAG 2.5.8 AA is 24px; UID asks for more). One height per density (owner 2026-11-24,
  // virtual-agent f-05): 32px fields and buttons for a fine pointer, 44px under a coarse pointer or below 40rem (640px) whatever the pointer,
  // so a phone always gets the touch size. Was below 1024px, which made fields 44px at a 768-1023 desktop window.
  // A product that is not a touch product (brief `Touch: no`, virtual-agent 2026-11-25) turns this block off in its own theme with the same two rules
  // set back to Astryx's sizes (apps/virtual-agent/src/theme.ts).
  adaptations: {
    rules: [
      {when: {pointer: 'coarse'}, value: touchSizes()},
      {when: {width: {below: 'sm'}}, value: touchSizes()},
    ],
  },
});
