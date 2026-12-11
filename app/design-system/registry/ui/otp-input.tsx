import * as React from "react"
import { CircleX } from "lucide-react"
import { TextInput } from "@astryxdesign/core/TextInput"

type OtpInputProps = {
  /** Number of boxes. Defaults to 6. */
  length?: number
  /** The code so far, as a string of at most `length` characters. */
  value: string
  onChange: (value: string) => void
  /** Called once, when the last box is filled. */
  onComplete?: (value: string) => void
  /** Names the group, for example "Verification code". Required: the boxes have no visible label. */
  label: string
  /** Name of one box for screen readers. Defaults to "Digit 3 of 6". */
  getBoxLabel?: (index: number, length: number) => string
  /** `numeric` accepts digits only (default); `alphanumeric` accepts letters and digits. */
  kind?: "numeric" | "alphanumeric"
  /** Marks every box as invalid and shows `message` under the boxes. */
  error?: string
  isDisabled?: boolean
  /** Focus the first box on mount. */
  autoFocus?: boolean
  /** Boxes per group. Groups wrap as units on a narrow screen. Defaults to half the length (3 + 3, 4 + 4), or the whole code when it is 4 long or less. */
  groupSize?: number
  /** Stretch the boxes to the full width of the column (default: at most 24rem). */
  isFullWidth?: boolean
  className?: string
}

const clean = (s: string, kind: "numeric" | "alphanumeric") => (kind === "numeric" ? s.replace(/\D/g, "") : s.replace(/[^A-Za-z0-9]/g, ""))

/**
 * A one-time-code field: one box per character. Typing moves to the next box, Backspace on an empty box goes back and
 * clears the previous one, the arrow keys move between boxes, and pasting a whole code fills every box. The first box
 * carries `autocomplete="one-time-code"` so the phone can offer the SMS code.
 */
function OtpInput({ length = 6, value, onChange, onComplete, label, getBoxLabel = (i, n) => `Digit ${i + 1} of ${n}`, kind = "numeric", error, isDisabled, autoFocus, groupSize, isFullWidth, className }: OtpInputProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const errorId = React.useId()
  const chars = Array.from({ length }, (_, i) => value[i] ?? "")
  const size = Math.max(1, groupSize ?? (length <= 4 ? length : Math.ceil(length / 2)))
  const groups = Array.from({ length: Math.ceil(length / size) }, (_, g) => chars.map((c, i) => ({ c, i })).slice(g * size, (g + 1) * size))
  const inputs = () => Array.from(box.current?.querySelectorAll("input") ?? []) as HTMLInputElement[]
  const focusAt = (i: number) => inputs()[Math.max(0, Math.min(length - 1, i))]?.focus()

  const commit = (next: string[]) => {
    // A box can only be filled if every box before it is: the code is always a prefix.
    const text = next.join("").slice(0, length)
    onChange(text)
    if (text.length === length) onComplete?.(text)
  }

  return (
    <div data-slot="otp-input" className={className}>
      <div
        ref={box}
        role="group"
        aria-label={label}
        aria-describedby={error ? errorId : undefined}
        // One row at every width: the boxes share the width equally (min 2.5rem each), the wider gap between the groups kept (C-00 fix 1).
        style={{ display: "flex", flexWrap: "nowrap", columnGap: "var(--spacing-4)", inlineSize: "100%", maxInlineSize: isFullWidth ? "none" : "24rem" }}
        onPaste={(e) => {
          const text = clean(e.clipboardData.getData("text"), kind).slice(0, length)
          if (!text) return
          e.preventDefault()
          onChange(text)
          if (text.length === length) onComplete?.(text)
          focusAt(text.length)
        }}
      >
        {groups.map((g, gi) => (
          <div key={gi} data-slot="otp-group" style={{ display: "flex", gap: "var(--spacing-2)", flex: g.length, minInlineSize: 0 }}>
            {g.map(({ c, i }) => (
          <div key={i} data-slot="otp-box" style={{ flex: 1, minInlineSize: "2.5rem" }}>
          <TextInput
            label={getBoxLabel(i, length)}
            isLabelHidden
            value={c}
            width="100%"
            isDisabled={isDisabled}
            hasAutoFocus={autoFocus && i === 0}
            inputMode={kind === "numeric" ? "numeric" : "text"}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            autoCapitalize={kind === "alphanumeric" ? "characters" : "off"}
            status={error ? { type: "error" } : undefined}
            onChange={(v) => {
              // A whole code arriving in one box (the phone's one-time-code autofill, a password manager, a test fill) fills that box and the ones after it.
              const typed = clean(v, kind)
              if (typed.length > 1 && !chars[i]) {
                const next = [...chars]
                typed.slice(0, length - i).split("").forEach((ch, k) => { next[i + k] = ch })
                commit(next)
                focusAt(Math.min(length - 1, i + typed.length))
                return
              }
              const ch = typed.slice(-1)
              const next = [...chars]
              next[i] = ch
              commit(next)
              if (ch && i < length - 1) focusAt(i + 1)
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !chars[i] && i > 0) {
                e.preventDefault()
                const next = [...chars]
                next[i - 1] = ""
                commit(next)
                focusAt(i - 1)
              } else if (e.key === "ArrowLeft") focusAt(i - 1)
              else if (e.key === "ArrowRight") focusAt(i + 1)
              else if (e.key === "Home") focusAt(0)
              else if (e.key === "End") focusAt(length - 1)
            }}
          />
          </div>
            ))}
          </div>
        ))}
      </div>
      {error ? (
        // Danger text with its icon under the boxes, the same crossed circle as every field error (index.css): never colour alone.
        <p id={errorId} role="alert" style={{ margin: "var(--spacing-2) 0 0", display: "flex", alignItems: "flex-start", gap: "var(--spacing-2)", color: "var(--color-text-error, var(--color-text-primary))", font: "inherit", fontSize: "var(--font-size-sm, 0.875rem)" }}>
          <CircleX aria-hidden style={{ flex: "none", inlineSize: "1em", blockSize: "1em", marginBlockStart: "0.25em" }} />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  )
}

export { OtpInput }
export type { OtpInputProps }
