import path from "node:path"
import { fileURLToPath } from "node:url"
import type { StorybookConfig } from "@storybook/react-vite"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

// Stories import UID's own blocks as `@/components/ui/<name>` (the registry source). Astryx needs no build plugin.
const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "@storybook/addon-themes"],
  framework: "@storybook/react-vite",
  core: { disableTelemetry: true },
  viteFinal: async (cfg) => {
    cfg.resolve = {
      ...cfg.resolve,
      alias: {
        ...(cfg.resolve?.alias as Record<string, string> | undefined),
        "@/components/ui": path.join(root, "registry/ui"),
      },
    }
    return cfg
  },
}
export default config
