import * as React from "react"
import { withThemeByClassName } from "@storybook/addon-themes"
import type { Preview } from "@storybook/react-vite"
import { Theme } from "@astryxdesign/core/theme"
import { uidTheme } from "../theme/uid/uid.js"
import "./storybook.css"

// The audit and baseline tools switch dark mode by toggling the `dark` class on <html> (and the themes addon does the same from the
// toolbar). This decorator follows that class so the Astryx <Theme> and the page agree.
function useDarkClass() {
  const read = () => document.documentElement.classList.contains("dark")
  const [dark, setDark] = React.useState(read)
  React.useEffect(() => {
    const obs = new MutationObserver(() => setDark(read()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    setDark(read())
    return () => obs.disconnect()
  }, [])
  return dark
}

function AstryxFrame({ children }: { children: React.ReactNode }) {
  const dark = useDarkClass()
  return (
    <Theme theme={uidTheme} mode={dark ? "dark" : "light"}>
      <div style={{ background: "var(--color-background-body)", color: "var(--color-text-primary)", padding: "var(--spacing-4)", boxSizing: "border-box", maxWidth: "100%", minWidth: 0 }}>{children}</div>
    </Theme>
  )
}

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    // A violation fails the story. `npm run ds:audit` runs the same axe rules in a real browser, plus
    // touch-target and overflow checks. By-design exceptions are listed with a reason in tools/audit-allow.json.
    a11y: { test: "error" },
    backgrounds: { disabled: true },
  },
  decorators: [(Story) => <AstryxFrame><Story /></AstryxFrame>, withThemeByClassName({ themes: { light: "", dark: "dark" }, defaultTheme: "light" })],
}

export default preview
