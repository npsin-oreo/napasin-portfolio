import * as React from "react"

type AllocationBarProps = {
  /** The cap the two shares are part of (for example Max concurrent calls). Must be above 0. */
  max: number
  inbound: number
  outbound: number
  /** Capacity used by test calls. It does not count towards `max`: it is drawn on its own row under the bar. */
  test?: number
  /** Names of the parts, in the product's language. Required: the bar is not read by colour or position. */
  labels: { inbound: string; outbound: string; max: string; test?: string; overMax?: string }
  /** Formats a number for the text beside the bar. Defaults to the plain number. */
  formatValue?: (n: number) => string
  className?: string
}

const pct = (n: number, max: number) => `${Math.max(0, Math.min(100, (n / max) * 100))}%`

/**
 * One track split into the Inbound and Outbound shares of Max, with the numbers as text beside it. Test usage sits
 * outside Max, on its own row. A share is told apart by solid or dashed fill and by its text label, never by colour alone. This is not
 * `ProgressBar`, whose documentation says not to stack bars for one quantity.
 */
function AllocationBar({ max, inbound, outbound, test, labels, formatValue = String, className }: AllocationBarProps) {
  const safeMax = max > 0 ? max : 1
  const over = inbound + outbound > safeMax
  const track: React.CSSProperties = { position: "relative", height: "var(--spacing-3, 12px)", borderRadius: "var(--radius-inner)", background: "var(--color-background-muted)", border: "1px solid var(--color-border)", overflow: "hidden", display: "flex" }
  return (
    <div data-slot="allocation-bar" role="group" aria-label={`${labels.inbound} ${formatValue(inbound)}, ${labels.outbound} ${formatValue(outbound)}, ${labels.max} ${formatValue(max)}`} className={className}>
      <div aria-hidden="true" style={track}>
        <div style={{ width: pct(inbound, safeMax), background: "var(--color-accent)" }} />
        <div
          style={{
            width: pct(Math.min(outbound, Math.max(0, safeMax - inbound)), safeMax),
            boxSizing: "border-box",
            background: "var(--color-background-surface)",
            border: "2px dashed var(--color-accent)",
          }}
        />
      </div>
      <dl style={{ display: "flex", flexWrap: "wrap", columnGap: "var(--spacing-4)", rowGap: "var(--spacing-1)", margin: "var(--spacing-2) 0 0", fontSize: "var(--font-size-sm)" }}>
        {[
          [labels.inbound, inbound],
          [labels.outbound, outbound],
          [labels.max, max],
        ].map(([name, n]) => (
          <div key={String(name)} style={{ display: "flex", columnGap: "var(--spacing-1)" }}>
            <dt>{name}</dt>
            <dd style={{ margin: 0, fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{formatValue(Number(n))}</dd>
          </div>
        ))}
      </dl>
      {test !== undefined && labels.test ? (
        <p style={{ margin: "var(--spacing-1) 0 0", fontSize: "var(--font-size-sm)", color: "var(--color-text-secondary)" }}>
          {labels.test} <span style={{ fontVariantNumeric: "tabular-nums", fontWeight: 600 }}>{formatValue(test)}</span>
        </p>
      ) : null}
      {over ? (
        <p role="alert" style={{ margin: "var(--spacing-1) 0 0", fontSize: "var(--font-size-sm)", color: "var(--color-text-error, var(--color-text-primary))" }}>
          {labels.overMax ?? "The shares are above the maximum."}
        </p>
      ) : null}
    </div>
  )
}

export { AllocationBar }
export type { AllocationBarProps }
