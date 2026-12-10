// Shared by scripts that drive a built Storybook in headless Chrome (audit-stories).
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

export function findChrome() {
  if (process.env.AUDIT_CHROME || process.env.A11Y_CHROME) return process.env.AUDIT_CHROME || process.env.A11Y_CHROME
  for (const base of [path.join(os.homedir(), 'Library/Caches/ms-playwright'), path.join(os.homedir(), '.cache/ms-playwright')]) {
    if (!fs.existsSync(base)) continue
    const dirs = fs.readdirSync(base).filter((d) => d.startsWith('chromium-')).sort().reverse()
    for (const d of dirs) {
      for (const rel of [
        'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing',
        'chrome-mac/Chromium.app/Contents/MacOS/Chromium',
        'chrome-linux/chrome',
      ]) {
        const p = path.join(base, d, rel)
        if (fs.existsSync(p)) return p
      }
    }
  }
  return undefined // fall back to playwright's channel lookup
}

const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }

/** Static server for a built Storybook directory (falls back to index.html). */
export function serveDir(site, port) {
  return http
    .createServer((req, res) => {
      let p = path.join(site, decodeURIComponent(req.url.split('?')[0]))
      if (!p.startsWith(site) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(site, 'index.html')
      res.setHeader('content-type', mime[path.extname(p)] ?? 'application/octet-stream')
      fs.createReadStream(p).pipe(res)
    })
    .listen(port)
}
