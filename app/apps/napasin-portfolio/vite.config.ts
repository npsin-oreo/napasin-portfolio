import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The app uses Astryx directly (@astryxdesign/core) with the UID theme built by `npm run theme:build -w @uid/design-system`
// (the predev and prebuild scripts run it). `@uid/theme` is that built theme; `~` is this app's own src.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@uid/theme': fileURLToPath(new URL('../../design-system/theme/uid', import.meta.url)),
      '~': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: { fs: { allow: ['../..'] } },
})
