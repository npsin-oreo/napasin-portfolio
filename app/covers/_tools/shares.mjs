// Area shares of a picture: ground / blue / lime, for the 60/30/10 rule.
// usage: node shares.mjs <image> [<image> ...]   (needs ffmpeg on PATH)
import { execFileSync } from 'node:child_process';
for (const f of process.argv.slice(2)) {
  const w = 320, h = 200;
  const buf = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-frames:v', '1', '-vf', `scale=${w}:${h}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 26 });
  let blue = 0, lime = 0, n = w * h;
  for (let i = 0; i < n * 3; i += 3) {
    const r = buf[i], g = buf[i + 1], b = buf[i + 2];
    if (b > 110 && b - Math.max(r, g) > 50) blue++;            // cobalt faces and their lit tops
    else if (g > 120 && g - b > 60 && r > 90) lime++;           // lime fills, lines and bright glow
  }
  const p = (x) => (100 * x / n).toFixed(1).padStart(5);
  console.log(`ground ${p(n - blue - lime)}%  blue ${p(blue)}%  lime ${p(lime)}%  ${f}`);
}
