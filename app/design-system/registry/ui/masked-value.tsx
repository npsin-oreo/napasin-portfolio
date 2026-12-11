import * as React from "react"
import { Badge } from "@astryxdesign/core/Badge"

type MaskedValueKind = "phone" | "email" | "id"

type MaskedValueProps = {
  /** What is hidden. It picks the default explanation. Defaults to `phone`. */
  kind?: MaskedValueKind
  /** The last characters that stay visible, already cut by the server (normally 4). Required: the full value is never passed while masked. */
  last4: string
  /** The full value. Pass it only while `isUnmasked` is true, after the user gave a reason (Break-glass); a masked field never receives it. */
  value?: string
  isUnmasked?: boolean
  /** Text of the badge. Defaults to "Masked". Write it in the product's language; pass a node such as `<span lang="en">Masked</span>` when the word is in another language than the page (WCAG 3.1.2). */
  maskedLabel?: React.ReactNode
  /** Read by screen readers instead of the bullets. Defaults to a sentence for the kind plus the visible characters. */
  explanation?: string
  className?: string
}

const DEFAULT_EXPLANATION: Record<MaskedValueKind, string> = {
  phone: "Phone number hidden. Last characters:",
  email: "Email address hidden. Last characters:",
  id: "ID number hidden. Last characters:",
}

const hidden: React.CSSProperties = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 }

/**
 * A personal value that stays hidden except its last characters, with a "Masked" badge and a hidden sentence for screen
 * readers. One block so the privacy rule is the same on every screen that shows a phone number, email or ID. The full
 * value is shown only when `isUnmasked` is true and `value` was passed; the component never reveals anything by itself.
 */
function MaskedValue({ kind = "phone", last4, value, isUnmasked = false, maskedLabel = "Masked", explanation, className }: MaskedValueProps) {
  if (isUnmasked && value !== undefined) {
    return (
      <span data-slot="masked-value" data-kind={kind} data-state="unmasked" className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
        {value}
      </span>
    )
  }
  return (
    <span
      data-slot="masked-value"
      data-kind={kind}
      data-state="masked"
      className={className}
      style={{ display: "inline-flex", alignItems: "center", columnGap: "var(--spacing-2)", flexWrap: "wrap" }}
    >
      <span aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "0.04em" }}>
        {"••••"}
        {last4}
      </span>
      <span style={hidden}>{`${explanation ?? DEFAULT_EXPLANATION[kind]} ${last4}`}</span>
      <Badge label={maskedLabel} variant="neutral" />
    </span>
  )
}

export { MaskedValue }
export type { MaskedValueProps, MaskedValueKind }
