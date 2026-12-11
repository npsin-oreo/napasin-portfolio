import { defineTheme } from '@astryxdesign/core/theme'
// A relative path, not the @uid/theme alias: `astryx theme build` loads this file without the bundler's aliases.
import { uidTheme } from '../../../../design-system/theme/uid/uidTheme'

/**
 * Napasin portfolio, direction "Studio" (owner check 2, 2026-12-10): a quiet dark studio with two colours, used 60 : 30 : 10.
 *
 * 60  The ground: warm near-black, one shade lighter for a surface, never a stroke. Light scheme behind the theme dot.
 * 30  Cobalt, the field: a surface in large areas only (the contact band of every page, the experiments band on home, the case study
 *     head, the result panel, every image slot still to come). Never small text on the ground. Same in both schemes. Its own text roles
 *     live in the field theme (field.ts), which a band switches to.
 * 10  Lime, the accent: links, focus, the selected tab, the status dot, the cursor label, hover marks. Bright lime on dark and on cobalt;
 *     a dark lime-green on the light ground (6.4 : 1). Anything filled with lime takes dark ink.
 *
 * Type: one face, Bricolage Grotesque (light, optical sizes), for the big line, headings, reading and the labels. No face that looks
 * like code (owner 2026-12-10): the label role ("note": labels in parentheses, facts, the nav, the header name, the clock) is
 * Bricolage at 13px, lower-case, a hair of tracking. Every pair is [light, dark]; the site opens dark (owner 2026-12-09).
 */

/** Lime. Dark: #D4FF3A, 16.7 : 1 on the ground, 6.9 : 1 on cobalt. Light: #456000, 6.4 : 1 on the light ground, 5.8 : 1 on its card. */
export const lime: [string, string] = ['#456000', '#D4FF3A']
/** Cobalt, the field, and the field one step up (an image slot, a panel inside a band). The same in both schemes. */
export const cobalt = '#2433E0'
export const cobaltRaised = '#3442E8'
/**
 * Text on the field: white 8.0 : 1 on cobalt and 6.8 : 1 on the raised step; soft 4.6 : 1 on cobalt (labels, secondary lines; on the
 * raised step the label is white); bright lime 6.9 and 5.9.
 */
export const onField = { primary: '#FFFFFF', secondary: '#B9BFFF', accent: '#D4FF3A', ink: '#0E0E0D' }

const sans = 'Bricolage Grotesque Variable'

export const colorModes = ['light', 'dark']

export const npTheme = defineTheme({
  name: 'np',
  extends: uidTheme,
  color: { accent: lime, neutralStyle: 'warm', contrast: 'standard' },
  typography: {
    scale: { base: 16, ratio: 1.25 },
    body: { family: sans, fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: { family: sans, fallbacks: 'ui-sans-serif, system-ui, sans-serif', weight: 'normal' },
    // No mono face (owner 2026-12-10): the code role is the same sans.
    code: { family: sans, fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
  },
  // Small corners: pictures 4px, controls 4px. Nothing round but the status dot and the theme dot.
  radius: { base: 4, multiplier: 1 },
  // Slow and calm: durations a third longer than Astryx's, the crisp curve (no overshoot).
  motion: { tempo: 1.3, character: 'crisp' },
  tokens: {
    // No mono face anywhere (owner 2026-12-10): the code role, which nothing on the site uses, falls to the same sans, not to a
    // system monospace.
    '--font-family-code': '"Bricolage Grotesque Variable", ui-sans-serif, system-ui, sans-serif',
    '--color-accent': lime,
    '--color-on-accent': ['#FFFFFF', '#0E0E0D'],
    '--color-text-accent': lime,
    '--color-icon-accent': lime,
    // 60: a ladder of warm neutral shades (owner 2026-12-10): each level of surface is a step of shade you see at a glance, never a
    // line. Page -> raised (cards, panels, a failed figure's frame) -> raised again (a part inside a raised one, wells) -> overlay
    // (popovers, menus, tooltips). Dark steps up in lightness; light steps down, its overlay is the lightest so it floats.
    '--color-background-body': ['#F3F2EE', '#0E0E0D'],
    '--color-background-surface': ['#F3F2EE', '#0E0E0D'],
    '--color-background-card': ['#E7E5DE', '#1B1B19'],
    '--color-background-muted': ['#DAD7CF', '#272724'],
    '--color-background-popover': ['#FBFAF7', '#33322F'],
    '--color-text-primary': ['#151513', '#EDEBE5'],
    '--color-text-secondary': ['#5E5C56', '#A29F97'],
    '--color-border': ['#CFCBC2', '#3A3936'],
    // 30: the field, named here so every part reads it from the theme (the field theme maps it onto its ground). Astryx has no field
    // role, so the two tokens are the site's own (the builder writes them; the type only knows Astryx's names).
    ...({
      '--color-background-field': [cobalt, cobalt],
      '--color-background-field-raised': [cobaltRaised, cobaltRaised],
    } as Record<string, [string, string]>),
    // Type: one light display line, light headings. Reading text is `large` (20px at 1440, 18px at 390) at a readable weight.
    '--text-display-1-size': 'clamp(2.5rem, 1.2rem + 4.4vw, 4.75rem)',
    '--text-display-1-weight': '300',
    '--text-display-1-leading': '1.02',
    '--text-display-2-size': 'clamp(2.25rem, 1.4rem + 3vw, 3.5rem)',
    '--text-display-2-weight': '300',
    '--text-display-2-leading': '1.05',
    '--text-display-3-size': 'clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)',
    '--text-display-3-weight': '300',
    '--text-display-3-leading': '1.1',
    '--text-heading-1-weight': '300',
    '--text-heading-2-size': 'clamp(1.625rem, 1.25rem + 1.2vw, 2.25rem)',
    '--text-heading-2-weight': '300',
    '--text-heading-2-leading': '1.2',
    '--text-heading-3-size': '1.25rem',
    '--text-heading-3-weight': '400',
    '--text-heading-3-leading': '1.4',
    '--text-body-size': '1.0625rem',
    '--text-body-leading': '1.6',
    '--text-large-weight': '350',
    '--text-large-size': 'clamp(1.125rem, 1rem + 0.35vw, 1.3125rem)',
    '--text-large-leading': '1.6',
  },
  components: {
    // The label ("note"): lower-case Bricolage at 13px, regular, a hair of tracking. Labels in parentheses, facts, the clock. At this
    // size the face's optical-size axis opens it up, so it reads as a note beside the light display line, not as a second face.
    text: {
      'type:note': {
        fontFamily: 'var(--font-family-body)',
        fontSize: '0.8125rem',
        lineHeight: '1.45',
        letterSpacing: '0.01em',
        textTransform: 'lowercase',
        fontWeight: '420',
      },
    },
    // Text links are underlined, primary ones too (Vucko: underlined links instead of buttons); a thin line, set a little low.
    link: {
      'color:primary': { textDecorationLine: 'underline', textDecorationThickness: '1px', textUnderlineOffset: '0.3em' },
    },
    // A transparent clickable card is a link around a picture and its caption: it must not clip the caption (a descender or a Badge's
    // edge sat on the clip). The picture clips itself (its frame).
    'clickable-card': {
      'variant:transparent': { overflow: 'visible' },
    },
    'top-nav': {
      // The nav's items line up with the page column: the 1360 frame centred, its 24px inset, less the 8px of an item's own padding.
      base: { paddingInline: 'calc(max((100vw - 1360px) / 2, 0px) + var(--spacing-4))' },
    },
    'top-nav-item': {
      base: { fontFamily: 'var(--font-family-body)', textTransform: 'lowercase', letterSpacing: '0.01em', fontSize: '0.875rem' },
      // Selection is lime, as on the tab row: the page you are on is ink with a lime line under it, not a grey filled pill.
      'selected:selected': {
        backgroundColor: 'transparent',
        color: 'var(--color-text-primary)',
        textDecorationLine: 'underline',
        textDecorationColor: 'var(--color-accent)',
        textDecorationThickness: '2px',
        textUnderlineOffset: '0.5em',
      },
    },
    // The name reads as one more label, not a logo: the nav's own size and weight. The heading text takes the `large` size and the
    // semibold weight from tokens, so the two tokens are set again for the heading only.
    'top-nav-heading': {
      base: {
        fontFamily: 'var(--font-family-body)', textTransform: 'lowercase', letterSpacing: '0.01em',
        '--text-large-size': '0.875rem', '--text-large-leading': '1.4', '--font-weight-semibold': '400',
      },
    },
    // Small corners everywhere a surface holds a picture or stands for one (direction: 4px on pictures, slots, panels).
    card: {
      base: { borderRadius: 'var(--radius-element)' },
    },
    // The empty state's title in the site's light heading voice, not a bold UI title.
    'empty-state-title': {
      base: { fontSize: 'var(--text-heading-2-size)', fontWeight: '300', lineHeight: 'var(--text-heading-2-leading)' },
    },
    // The phone menu sits on the overlay step of the ladder, so it reads as above the page, not as more page.
    'mobile-nav-drawer': {
      base: { backgroundColor: 'var(--color-background-popover)' },
    },
    // A bottom sheet is the top layer: the overlay step, so it is lighter than the scrimmed page under it, never the page's ground.
    // Astryx paints the panel with --color-background-surface at a specificity a theme override cannot beat, so the token is set here.
    'bottom-sheet': {
      base: { '--color-background-surface': 'var(--color-background-popover)' },
    },
    tab: {
      base: { fontFamily: 'var(--font-family-body)', textTransform: 'lowercase', fontSize: '0.8125rem' },
    },
  },
  adaptations: {
    rules: [{ when: { width: { below: 'sm' } }, value: { tokens: { '--text-heading-3-size': '1.125rem' } } }],
  },
})
