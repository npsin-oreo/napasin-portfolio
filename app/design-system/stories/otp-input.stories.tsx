import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { OtpInput } from "@/components/ui/otp-input"

const meta = {
  title: "Forms/OTP input",
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

function Demo({ error }: { error?: string }) {
  const [value, setValue] = React.useState("")
  return <OtpInput label="Verification code" value={value} onChange={setValue} error={error} />
}

export const Default: Story = { render: () => <Demo /> }
export const WithError: Story = { render: () => <Demo error="That code is not right. Check the SMS and try again." /> }
export const Alphanumeric: Story = {
  render: () => {
    const [value, setValue] = React.useState("")
    return <OtpInput label="Recovery code" kind="alphanumeric" length={8} value={value} onChange={setValue} />
  },
}
