import * as React from "react"
import { useTheme } from "@astryxdesign/core/theme"

type HeatmapGridRamp = "blue" | "teal" | "shamrock" | "orange" | "pink" | "purple"

type HeatmapGridProps = {
  /** values[row][column]. Every row must have one value per column label. */
  values: number[][]
  rowLabels: string[]
  columnLabels: string[]
  /** Names the table for screen readers and is shown above it. Required. */
  caption: string
  /** Value that maps to the darkest step. Defaults to the largest value. */
  max?: number
  /** Which Astryx data ramp colours the cells. Defaults to blue. */
  ramp?: HeatmapGridRamp
  /** Text of one cell's tooltip and accessible name. */
  formatCell?: (cell: { row: string; column: string; value: number }) => string
  /** Print the value inside each cell. Defaults to true; when false the value is only in the name. */
  showValues?: boolean
  /** Makes each cell a button, for opening the calls behind it. */
  onCellClick?: (cell: { row: number; column: number; value: number }) => void
  /** Hides the "Less ... More" legend. */
  hideLegend?: boolean
  legendLabels?: { less: string; more: string }
  /** A short line at the start of the legend row, read by assistive technology too: what the columns leave out, e.g. a lunch break ("พัก 12:00–13:00"). */
  note?: React.ReactNode
  className?: string
}

// True on a touch device (pointer: coarse). Clickable cells grow to a 44px target there and the table scrolls inside its own region.
function useCoarsePointer() {
  return React.useSyncExternalStore(
    (cb) => { const m = window.matchMedia("(pointer: coarse)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb) },
    () => window.matchMedia("(pointer: coarse)").matches,
    () => false,
  )
}

const STEPS = 5 // ramp steps: -1 is the lightest, -5 the darkest

// Relative luminance of "#rrggbb" or "rgb(r, g, b)", for choosing readable text on a cell.
function luminance(colour: string | undefined): number {
  if (!colour) return 1 // no token value (for example a theme without this ramp): treat the cell as white
  const hex = colour.trim().match(/^#([0-9a-f]{6})/i)
  const rgb = hex ? [0, 2, 4].map((i) => parseInt(hex[1].slice(i, i + 2), 16)) : (colour.match(/[\d.]+/g) ?? ["255", "255", "255"]).slice(0, 3).map(Number)
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
// Black or white, whichever has the higher contrast against the cell.
const inkFor = (colour: string | undefined) => (ratio(luminance(colour), 0) >= ratio(luminance(colour), 1) ? "black" : "white")

const levelOf = (value: number, max: number) => (value <= 0 || max <= 0 ? 0 : Math.min(STEPS - 1, Math.floor((value / (max + 1e-9)) * STEPS)))

/**
 * A heatmap for a grid of two categories, such as weekday by hour: the darker the cell, the larger the value. It is a real
 * `table`, every cell prints its number (colour is never the only signal), and the colours are the theme's data ramp.
 */
function HeatmapGrid({ values, rowLabels, columnLabels, caption, max, ramp = "blue", formatCell = (c) => `${c.row}, ${c.column}: ${c.value}`, showValues = true, onCellClick, hideLegend, legendLabels = { less: "Less", more: "More" }, note, className }: HeatmapGridProps) {
  const { tokens } = useTheme()
  const coarse = useCoarsePointer()
  const target = onCellClick && coarse // clickable cells on touch: 44px
  const top = max ?? Math.max(0, ...values.flat())
  // Level 0 (no value) uses the lightest step; levels 1..4 use steps 2..5 of the ramp, so zero and low values stay distinct.
  const stepVar = (level: number) => `--color-data-${ramp}-${level + 1}`
  const bg = (level: number) => `var(${stepVar(level)})`
  const ink = (level: number) => inkFor((tokens as Record<string, string | undefined>)[stepVar(level)])

  return (
    <div data-slot="heatmap-grid" className={className} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-2)", width: "100%", maxWidth: "100%", minWidth: 0 }}>
      <div role="group" aria-label={caption} tabIndex={0} style={{ overflowX: "auto" }}>
        <table style={{ borderCollapse: "separate", borderSpacing: "var(--spacing-0-5)", fontSize: "var(--font-size-xs, 0.75rem)" }}>
          <caption style={{ textAlign: "start", paddingBottom: "var(--spacing-2)", fontSize: "var(--font-size-sm, 0.875rem)" }}>{caption}</caption>
          <thead>
            <tr>
              <td />
              {columnLabels.map((c) => (
                <th key={c} scope="col" style={{ fontWeight: 400, minWidth: "1.75rem", paddingBottom: "var(--spacing-1)" }}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rowLabels.map((r, ri) => (
              <tr key={r}>
                <th scope="row" style={{ textAlign: "start", fontWeight: 500, paddingInlineEnd: "var(--spacing-2)", whiteSpace: "nowrap" }}>
                  {r}
                </th>
                {columnLabels.map((c, ci) => {
                  const value = values[ri]?.[ci] ?? 0
                  const level = levelOf(value, top)
                  const name = formatCell({ row: r, column: c, value })
                  const style: React.CSSProperties = { background: bg(level), color: ink(level), textAlign: "center", padding: 0, height: target ? "2.75rem" : "1.75rem", minWidth: target ? "2.75rem" : undefined, borderRadius: "var(--radius-inner, 0.25rem)" }
                  return (
                    <td key={c} data-slot="heatmap-grid-cell" data-level={level} title={name} aria-label={showValues ? undefined : name} style={style}>
                      {onCellClick ? (
                        <button type="button" aria-label={name} onClick={() => onCellClick({ row: ri, column: ci, value })} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%", height: "100%", lineHeight: target ? "2.75rem" : "1.75rem", borderRadius: "inherit" }}>
                          {showValues ? value : null}
                        </button>
                      ) : showValues ? (
                        value
                      ) : null}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {(!hideLegend || note) && (
        <div data-slot="heatmap-grid-legend-row" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "var(--spacing-1) var(--spacing-4)", justifyContent: note ? "space-between" : "flex-end", fontSize: "var(--font-size-xs, 0.75rem)" }}>
          {note && <span data-slot="heatmap-grid-note">{note}</span>}
          {!hideLegend && (
            <div data-slot="heatmap-grid-legend" aria-hidden style={{ display: "flex", alignItems: "center", gap: "var(--spacing-1)", marginInlineStart: "auto" }}>
              <span>{legendLabels.less}</span>
              {Array.from({ length: STEPS }, (_, l) => (
                <span key={l} style={{ display: "block", width: "0.75rem", height: "0.75rem", borderRadius: "var(--radius-inner, 0.25rem)", background: bg(l) }} />
              ))}
              <span>{legendLabels.more}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export { HeatmapGrid }
export type { HeatmapGridProps, HeatmapGridRamp }
