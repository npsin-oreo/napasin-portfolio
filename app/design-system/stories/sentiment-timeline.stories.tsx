import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"

import { SentimentTimeline } from "@/components/ui/sentiment-timeline"

const meta = { title: "Data/Sentiment timeline" } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

const sentimentLabels = { positive: "Positive", neutral: "Neutral", negative: "Negative" }
const segments = [
  { id: "a", start: 0, end: 40, sentiment: "neutral" as const },
  { id: "b", start: 40, end: 95, sentiment: "negative" as const },
  { id: "c", start: 95, end: 180, sentiment: "positive" as const },
]

export const Default: Story = {
  render: () => {
    const [at, setAt] = React.useState(0)
    return (
      <div>
        <SentimentTimeline segments={segments} duration={180} onSeek={setAt} label="Sentiment over the call" sentimentLabels={sentimentLabels} activeId={segments.find((s) => at >= s.start && at < s.end)?.id} />
        <p>Transcript position: {at}s</p>
      </div>
    )
  },
}
