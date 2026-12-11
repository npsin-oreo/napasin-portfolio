import * as React from "react"
import { Frown, Meh, Smile } from "lucide-react"

type Sentiment = "positive" | "neutral" | "negative"

type SentimentSegment = {
  id: string
  /** Seconds from the start of the call. */
  start: number
  end: number
  sentiment: Sentiment
}

type SentimentTimelineProps = {
  segments: SentimentSegment[]
  /** Length of the call in seconds. The segments are laid out in proportion to it. */
  duration: number
  /** Called with the segment start (seconds) when a segment or a list item is chosen, to move the transcript there. */
  onSeek: (seconds: number) => void
  /** Names the chart, for example "Sentiment over the call". Required. */
  label: string
  /** Words for the three sentiments, in the product's language. The word is always shown, never only an icon or a colour. */
  sentimentLabels: Record<Sentiment, string>
  /** Segment that is under the playhead, if any. */
  activeId?: string
  className?: string
}

const ICON = { positive: Smile, neutral: Meh, negative: Frown } as const
const fmt = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, "0")}`

/**
 * Sentiment along the call: one segment per stretch, each a button that moves the transcript to its start. A segment is
 * told apart by icon and word, never by colour alone. The same segments are listed below as text, so the chart has an
 * equivalent without sight or a pointer. It shows a trend over time; for a count by category use `heatmap-grid`'s opposite:
 * a table.
 */
function SentimentTimeline({ segments, duration, onSeek, label, sentimentLabels, activeId, className }: SentimentTimelineProps) {
  const total = duration > 0 ? duration : 1
  return (
    <div data-slot="sentiment-timeline" role="group" aria-label={label} className={className}>
      <div style={{ display: "flex", gap: "var(--spacing-0-5, 2px)" }}>
        {segments.map((s) => {
          const Icon = ICON[s.sentiment]
          const name = `${sentimentLabels[s.sentiment]}, ${fmt(s.start)} - ${fmt(s.end)}`
          return (
            <button
              key={s.id}
              type="button"
              aria-label={name}
              aria-current={activeId === s.id ? "true" : undefined}
              title={name}
              onClick={() => onSeek(s.start)}
              style={{
                flex: `${Math.max(0.0001, (s.end - s.start) / total)} 1 0`,
                minWidth: 44,
                minHeight: 44,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "var(--spacing-1)",
                padding: "0 var(--spacing-1)",
                border: activeId === s.id ? "2px solid var(--color-text-primary)" : "1px solid var(--color-border)",
                borderRadius: "var(--radius-inner)",
                background: s.sentiment === "negative" ? "var(--color-background-muted)" : "var(--color-background-surface)",
                color: "var(--color-text-primary)",
                cursor: "pointer",
                font: "inherit",
                fontSize: "var(--font-size-xs)",
                overflow: "hidden",
              }}
            >
              <Icon aria-hidden="true" size={16} />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sentimentLabels[s.sentiment]}</span>
            </button>
          )
        })}
      </div>
      <ul style={{ margin: "var(--spacing-2) 0 0", padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", columnGap: "var(--spacing-4)", rowGap: "var(--spacing-1)", fontSize: "var(--font-size-sm)" }}>
        {segments.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={() => onSeek(s.start)} style={{ minHeight: 44, padding: "0 var(--spacing-1)", border: 0, background: "none", color: "inherit", font: "inherit", textDecoration: "underline", cursor: "pointer" }}>
              {`${fmt(s.start)} - ${fmt(s.end)} ${sentimentLabels[s.sentiment]}`}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { SentimentTimeline }
export type { SentimentTimelineProps, SentimentSegment, Sentiment }
