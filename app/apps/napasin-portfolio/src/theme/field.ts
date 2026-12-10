import { defineTheme } from '@astryxdesign/core/theme'
import { cobalt, cobaltRaised, npTheme, onField } from './theme'

/**
 * The field: the 30 of 60 : 30 : 10. A band switches to this theme and every Astryx part inside reads cobalt as its ground, white and a
 * soft blue-white as its text, bright lime as its accent (with dark ink on a lime fill). The same in both schemes on purpose: the field is
 * the brand's second colour, not a shade of the ground. Only the colour roles change; type, spacing, radius and motion are the site's.
 */
const both = (v: string): [string, string] => [v, v]

export const npFieldTheme = defineTheme({
  name: 'np-field',
  extends: npTheme,
  tokens: {
    '--color-background-body': both(cobalt),
    '--color-background-surface': both(cobalt),
    '--color-background-card': both(cobaltRaised),
    '--color-background-muted': both(cobaltRaised),
    '--color-text-primary': both(onField.primary),
    '--color-text-secondary': both(onField.secondary),
    '--color-icon-primary': both(onField.primary),
    '--color-icon-secondary': both(onField.secondary),
    '--color-accent': both(onField.accent),
    '--color-text-accent': both(onField.accent),
    '--color-icon-accent': both(onField.accent),
    '--color-on-accent': both(onField.ink),
    '--color-border': both('#4A57EC'),
    // Tag Badges on cobalt (owner 2026-12-10, Badge colours): the ground's tints sink into cobalt or turn into dark holes, so on the
    // field discipline and domain take light tints with dark ink and the neutral one is a step of cobalt, the quietest of the three.
    '--color-background-purple': both('#E6DAFF'),
    '--color-text-purple': both('#3A1C78'),
    '--color-background-teal': both('#C6F3E8'),
    '--color-text-teal': both('#0B4A3E'),
    // Astryx's theme draws the neutral Badge from the gray pair (not --color-neutral): bound here to a cobalt step with white ink.
    '--color-neutral': both('#4250EB'),
    '--color-background-gray': both('#4250EB'),
    '--color-text-gray': both('#FFFFFF'),
    '--color-overlay-hover': both('rgba(255, 255, 255, 0.10)'),
    '--color-overlay-pressed': both('rgba(255, 255, 255, 0.16)'),
  },
})
