import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { MaskedValue } from "@/components/ui/masked-value"

const meta = { title: "Data/Masked value" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Phone: Story = { render: () => <MaskedValue kind="phone" last4="4821" /> }
export const Email: Story = { render: () => <MaskedValue kind="email" last4=".com" maskedLabel="Masked" /> }
export const Id: Story = { render: () => <MaskedValue kind="id" last4="0912" /> }
export const Unmasked: Story = { render: () => <MaskedValue kind="phone" last4="4821" isUnmasked value="081-234-4821" /> }
