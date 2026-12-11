import type { Meta, StoryObj } from "@storybook/react-vite"

import { HeatmapGrid } from "@/components/ui/heatmap-grid"

const meta = {
  title: "Data/Heatmap grid",
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const hours = Array.from({ length: 24 }, (_, h) => String(h))
const values = days.map((_, d) => hours.map((_, h) => Math.round((Math.exp(-(((h - 11) / 3) ** 2)) * 60 + Math.exp(-(((h - 16) / 2.5) ** 2)) * 45) * (d >= 5 ? 0.35 : 1) + ((d * 7 + h * 3) % 5))))

export const Default: Story = { render: () => <HeatmapGrid caption="Calls answered by weekday and hour (sample data)" rowLabels={days} columnLabels={hours} values={values} /> }
export const Clickable: Story = { render: () => <HeatmapGrid caption="Calls answered by weekday and hour (sample data)" rowLabels={days} columnLabels={hours} values={values} onCellClick={() => {}} /> }
export const OrangeRamp: Story = { render: () => <HeatmapGrid caption="Errors by weekday and hour (sample data)" ramp="orange" rowLabels={days} columnLabels={hours} values={values} /> }
