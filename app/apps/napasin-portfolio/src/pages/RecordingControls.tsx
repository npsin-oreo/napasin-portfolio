import { CaptionsIcon, MaximizeIcon, PauseIcon, PlayIcon } from 'lucide-react'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'
import { Slider } from '@astryxdesign/core/Slider'
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { ToggleButton } from '@astryxdesign/core/ToggleButton'
import { t3 } from '~/content/vibe'

const mmss = (s: number) => {
  const v = Math.max(0, Math.floor(s || 0))
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`
}

/**
 * C-03 R4: the controls of a recording once it plays (Vibe.tsx, RecordingFigure): Pause or Resume, the position as a Slider, the time,
 * the captions toggle and full screen. f-12: its own chunk, fetched when Play is pressed, so a case study page does not carry the Slider
 * until a reader plays a recording.
 */
export function PlayerControls({ isPhone, isPlaying, time, duration, hasCaptions, captions, onCaptions, onToggle, onFullscreen, onSeek }: {
  isPhone: boolean
  isPlaying: boolean
  time: number
  duration: number
  hasCaptions: boolean
  captions: boolean
  onCaptions: (on: boolean) => void
  onToggle: () => void
  onFullscreen: () => void
  onSeek: (seconds: number) => void
}) {
  const seek = (
    <StackItem size="fill">
      <Slider
        label={t3('C03.rec.seek')}
        isLabelHidden
        valueDisplay="none"
        width="100%"
        min={0}
        max={Math.max(1, Math.round((duration || 1) * 10))}
        value={Math.round(time * 10)}
        formatValue={(v) => mmss(v / 10)}
        onChange={(v: number) => onSeek(v / 10)}
      />
    </StackItem>
  )
  const captionsToggle = hasCaptions ? (
    <ToggleButton label={t3('C03.rec.captions.toggle')} isIconOnly icon={<Icon icon={CaptionsIcon} />} isPressed={captions} onPressedChange={onCaptions} />
  ) : null
  const clock = <Text type="note" color="secondary" hasTabularNumbers>{`${mmss(time)} / ${mmss(duration)}`}</Text>
  return (
    <VStack gap={2}>
      <HStack gap={3} vAlign="center">
        <Button
          variant="secondary"
          label={t3(isPlaying ? 'C03.rec.pause' : 'C03.rec.resume')}
          icon={<Icon icon={isPlaying ? PauseIcon : PlayIcon} />}
          onClick={onToggle}
        />
        {!isPhone && seek}
        {!isPhone && clock}
        {!isPhone && captionsToggle}
        {isPhone ? (
          <Button variant="secondary" label={t3('C03.rec.fullscreen')} icon={<Icon icon={MaximizeIcon} />} onClick={onFullscreen} />
        ) : (
          <IconButton variant="ghost" label={t3('C03.rec.fullscreen')} icon={<Icon icon={MaximizeIcon} />} onClick={onFullscreen} />
        )}
      </HStack>
      {/* At 390 the position takes the whole width on its own line, with the time and the captions toggle beside it. */}
      {isPhone && (
        <HStack gap={3} vAlign="center">
          {seek}
          {clock}
          {captionsToggle}
        </HStack>
      )}
    </VStack>
  )
}
