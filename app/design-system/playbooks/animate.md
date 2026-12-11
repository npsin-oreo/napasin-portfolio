# Animate

Give motion a job, or remove it. Motion explains a change; it does not decorate.

**Use when:** a state change is confusing, or the page has motion that explains nothing.
**Read:** `foundation/motion.md`, `knowledge` domain `motion`.

## Steps
1. **List every motion** on the screen and write its job in a few words (shows where something went, confirms an action, keeps context). A motion with no job is removed.
2. **Durations from tokens:** `duration-fast` (100ms) for hover and press, `duration-base` (200ms) for most, `duration-slow` (300ms) for large moves. Anything longer needs a reason. Easing: `ease-out` for entering, `ease-in-out` for moving between states.
3. **Properties:** opacity and transform are cheap. Do not animate layout properties (width, height, top) or blur.
4. **Reduced motion:** with `prefers-reduced-motion` the duration tokens become near zero and spinners stop; the state change must still be understood without the animation (the end state is visible at once).
5. **Never** scale or lift cards on hover, bounce icons, autoplay carousels, or loop decoration.
6. **Check:** the slop rules `hover-lift` and `glow`; test the screen with reduced motion on.

## Done when
Every motion has a job and a token duration, and the screen works with motion off.
