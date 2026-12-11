import * as React from "react"
import { Pause, Play } from "lucide-react"
import { IconButton } from "@astryxdesign/core/IconButton"
import { Slider } from "@astryxdesign/core/Slider"
import { Text } from "@astryxdesign/core/Text"

type AudioPlayerProps = {
  /** Audio file URL. The player never downloads or stores it beyond what the browser does to play it. */
  src: string
  /** Names the player for screen readers, for example "Call recording, 3 Mar". Required. */
  label: string
  /** Names of the controls, in the product's language. */
  labels?: { play: string; pause: string; seek: string; unavailable: string }
  /** Optional download control, rendered after the time (an `IconButton` or `Button`). Leave it out when downloading is not allowed. */
  downloadSlot?: React.ReactNode
  /** Called when playback starts, for example to write the "listened" audit event. */
  onPlay?: () => void
  /** Called as the position moves (playing or sought), in seconds, for example to mark the transcript line being played. */
  onTimeChange?: (seconds: number) => void
  /** A request to move the position: a new `n` moves it to `at` seconds (a transcript line chosen to seek the recording). */
  seek?: { at: number; n: number }
  className?: string
}

const DEFAULT_LABELS = { play: "Play", pause: "Pause", seek: "Position", unavailable: "This recording cannot be played." }

const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0))
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`
}

/**
 * Play and pause, a seek slider and the elapsed and total time for one recording. Astryx has no media player. The
 * native audio element does the playback; every control is a real button or slider, so the keyboard and screen
 * readers work (Space or Enter toggles play, arrow keys move the position). No animation, so reduced motion needs no case.
 */
function AudioPlayer({ src, label, labels = DEFAULT_LABELS, downloadSlot, onPlay, onTimeChange, seek, className }: AudioPlayerProps) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [duration, setDuration] = React.useState(0)
  const [failed, setFailed] = React.useState(false)
  const report = React.useRef(onTimeChange)
  report.current = onTimeChange
  React.useEffect(() => {
    if (!seek || !audio.current) return
    audio.current.currentTime = seek.at
    setTime(seek.at)
    report.current?.(seek.at)
  }, [seek?.n]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) {
      void a.play().then(() => onPlay?.()).catch(() => setFailed(true))
    } else a.pause()
  }

  return (
    <div data-slot="audio-player" role="group" aria-label={label} className={className} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: "var(--spacing-3, 12px)", rowGap: "var(--spacing-2)" }}>
      <audio
        ref={audio}
        src={src}
        // f-36: a file held in memory (blob:, data:) is read whole: with "metadata" the browser stops the read after the header and logs the
        // cut request as failed (net::ERR_ABORTED). A file from the network keeps "metadata".
        preload={/^(blob|data):/.test(src) ? "auto" : "metadata"}
        onLoadedMetadata={(e) => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0)}
        onTimeUpdate={(e) => { setTime(e.currentTarget.currentTime); onTimeChange?.(e.currentTarget.currentTime) }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setTime(0) }}
        onError={() => setFailed(true)}
      />
      <IconButton
        label={playing ? labels.pause : labels.play}
        icon={playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        size="lg"
        variant="secondary"
        isDisabled={failed}
        onClick={toggle}
      />
      <div style={{ flex: "1 1 160px", minWidth: 120 }}>
        {failed || !(duration > 0) ? null : (
          <Slider
            label={`${label}: ${labels.seek}`}
            isLabelHidden
            min={0}
            max={duration}
            step={1}
            value={Math.min(time, duration)}
            valueDisplay="none"
            formatValue={fmt}
            onChange={(v: number) => { setTime(v); if (audio.current) audio.current.currentTime = v; onTimeChange?.(v) }}
          />
        )}
      </div>
      <Text type="supporting" hasTabularNumbers>
        {`${fmt(time)} / ${fmt(duration)}`}
      </Text>
      {downloadSlot}
      {failed ? (
        <p role="alert" style={{ flexBasis: "100%", margin: 0, font: "inherit", fontSize: "var(--font-size-sm)", color: "var(--color-text-error, var(--color-text-primary))" }}>
          {labels.unavailable}
        </p>
      ) : null}
    </div>
  )
}

export { AudioPlayer }
export type { AudioPlayerProps }
