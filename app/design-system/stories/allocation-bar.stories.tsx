import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { AllocationBar } from "@/components/ui/allocation-bar"

const meta = { title: "Data/Allocation bar" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const labels = { inbound: "Inbound", outbound: "Outbound", max: "Max", test: "Test calls (outside Max)" }

export const Default: Story = { render: () => <AllocationBar max={50} inbound={20} outbound={25} test={4} labels={labels} /> }
export const OverMax: Story = { render: () => <AllocationBar max={50} inbound={30} outbound={35} labels={labels} /> }
