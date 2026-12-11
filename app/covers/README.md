# Covers

One animated cover per case study. Each folder is a HyperFrames project named by the case study's slug; `out/<slug>.mp4` and `out/<slug>-still.jpg` are what the site uses.

Run the CLI from inside a cover's folder with `../hf.sh <command>` (`check --json`, `snapshot --at 0,1.5,3,4.5,5.9`, `render -o out/<slug>-raw.mp4`). Then encode for the site: `ffmpeg -i out/<slug>-raw.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart out/<slug>.mp4` and the still from the frame at about 4 s as JPEG (`-q:v 4`). The raw render is not kept.

## The rules every cover follows (the accepted sample is `clinic-from-zero`; owner 2026-12-10: depth and surface, not flat vector)

- 1600 x 1000, 6 seconds, one seamless loop: the last frame equals the first. The first frame is a complete picture, never empty.
- Colours: the table `#191917` family, cobalt `#2433E0` (in use: `#3442E8`) as the large shapes, lime `#D4FF3A` as the one small actor. Quiet structure in ink `#EDEBE5` at low opacity or as dark trays.
- The shapes are objects on a dark table, not a drawing: each block has a little thickness (a darker side face of about 12px, a lit top rim), one light from the upper left, a soft contact shadow and a wider soft shadow, a fixed-seed film grain over everything. The lime actor is a small glossy bead with a soft spill of light on the surface it passes and its own shadow; a lime line glows a little. Take the filters, gradients and grain from `clinic-from-zero/index.html` so the ten covers are one set. Quiet and expensive, like a product still: no neon, no chrome, no app-icon gloss.
- No text, no numbers, no letters, no logos, no faces. Corners 6px.
- One idea from the case study, told by the lime actor moving through the cobalt shapes. Cause before effect; things rest between moves; arrive on a long ease-out, leave on an ease-in. No breathing, pulsing or floating loops.
- Everything is a function of timeline time: one paused GSAP timeline, no timers, no randomness.
