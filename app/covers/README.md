# Covers

One animated vector cover per case study. Each folder is a HyperFrames project named by the case study's slug; `out/<slug>.gif` and `out/<slug>-still.png` are what the site uses.

Run the CLI from inside a cover's folder with `../hf.sh <command>` (`check --json`, `snapshot --at 0,1,2`, `render --format gif --fps 15 --quality delivery -o out/<slug>.gif`).

## The rules every cover follows (the accepted sample is `clinic-from-zero`)

- 1600 x 1000, 6 seconds, one seamless loop: the last frame equals the first. The first frame is a complete picture, never empty.
- Three colours only: ground `#191917`, cobalt `#2433E0` (in use: `#3442E8`) as the large flat shapes, lime `#D4FF3A` as the one small actor (a dot, a line, a mark). Quiet structure in ink `#EDEBE5` at 0.4 to 0.55 opacity, 3px lines.
- No text, no numbers, no letters, no logos, no faces, no gradients, no shadows, no glow. Corners 6px. Lines 3px (ink) and 5px (lime).
- One idea from the case study, told by the lime actor moving through the cobalt shapes. Cause before effect; things rest between moves; arrive on a long ease-out, leave on an ease-in. No breathing, pulsing or floating loops.
- Everything is a function of timeline time: one paused GSAP timeline, no timers, no randomness.
