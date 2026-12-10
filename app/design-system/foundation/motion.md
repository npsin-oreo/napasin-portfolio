# Motion

Motion explains a change; it never decorates.

## Tokens (Astryx)
| Token | Default | Use |
|---|---|---|
| `--duration-fast` | 125ms (min 95, max 165) | press, hover and focus feedback, small state changes |
| `--duration-medium` | 300ms (min 225, max 400) | panels, menus, dialogs, enter and exit of overlays |
| `--duration-slow` | 700ms (min 525, max 935) | continuous or ambient motion only (a progress loop), not a transition the user waits for |
| `--duration-exit` | 125ms | something leaving: exits are quicker than entrances |
| `--ease-standard`, `--ease-entrance`, `--ease-move`, `--ease-exit` | curves | entering and responding / moving between positions / leaving |

The theme sets the feel with two knobs, `motion: { tempo, character }` (tempo 0.75 to 1.5 scales every duration; character is `crisp | standard | expressive`). UID's default is the Astryx default. Do not set a duration or curve by hand: use the token.

## Rules
- Press, hover and focus: fast. Panels and overlays: medium. A user never waits on slow.
- Animate `opacity` and `transform`; do not animate `width`, `height`, `top` or `left` of large areas.
- Under `prefers-reduced-motion: reduce` Astryx caps motion (about 200ms) and drops the movement; a state communicated only by motion also needs a static signal.
- Loading and streaming use one looping motion at a time and stop when the result arrives.
- No bounce, parallax or decorative looping in product UI.

## Checks
`ds:gate` loads each page with `prefers-reduced-motion: reduce` and fails if anything loops or keeps running. `ds:slop` rejects hover lift and bounce.
