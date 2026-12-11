import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { CaptionsIcon, MaximizeIcon, PauseIcon, PlayIcon } from 'lucide-react'
import { AspectRatio } from '@astryxdesign/core/AspectRatio'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Center } from '@astryxdesign/core/Center'
import { Heading } from '@astryxdesign/core/Heading'
import { Icon } from '@astryxdesign/core/Icon'
import { IconButton } from '@astryxdesign/core/IconButton'
import { Link } from '@astryxdesign/core/Link'
import { Slider } from '@astryxdesign/core/Slider'
import { HStack, StackItem, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { ToggleButton } from '@astryxdesign/core/ToggleButton'
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import type { Block, CaseSection, Image } from '~/content/site'
import { t } from '~/content/copy'
import { t3, type Recording, type Vibe } from '~/content/vibe'
import { MediaToCome, useIsPhone } from './shared'

/**
 * C-03: the parts a Vibe coding case study adds to the C-02 template.
 *
 * The recording (R4): Astryx has no in-place player (Lightbox plays a video only in its full-screen overlay, and the case wants it played
 * in place on the page), so the frame is the native video element and every control is Astryx's: the play control a Button (its own
 * loading state while the file loads), the position a Slider, full screen an IconButton. Nothing is fetched before the reader presses
 * play: before that the frame is the poster image only. Captions are the file's WebVTT track, on by default.
 */

type State = 'poster' | 'loading' | 'playing' | 'paused' | 'failed'
const base = import.meta.env.BASE_URL
const at = (p: string) => (/^(https?:|\/)/.test(p) ? p : `${base}${p}`)
const mmss = (s: number) => {
  const v = Math.max(0, Math.floor(s || 0))
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, '0')}`
}

/** A recording's figure in place of its slot: "to come" while it has no file; else the poster, then the player. */
export function RecordingFigure({
  rec,
  image,
  title,
  poster,
  watch,
  note,
  tail,
  demo,
}: {
  rec: Recording
  /** The slot figure from the body: its alt is the recording's text alternative, its caption the figure's caption. */
  image: Image
  title: string
  poster?: string
  watch?: string
  /** One more line under the caption once a file exists (C03.rec.thai: the recorded interface is in Thai). */
  note?: string
  /** The line on why there is no live link, or the live link (LiveOrOnly inline): the last words of the one caption paragraph. */
  tail?: ReactNode
  /** State page only: starts the fixture in a state without a press (test clip; never a case study's recording). */
  demo?: 'loading' | 'playing' | 'paused' | 'failed'
}) {
  const describe = useId()
  const ref = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<State>('poster')
  const [attempt, setAttempt] = useState(0)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const ratio = image.ratio
  const isPhone = useIsPhone()
  // Captions are on by default; the reader can turn them off (f-09) with a toggle beside the other controls.
  const [captions, setCaptions] = useState(true)

  const start = () => {
    setState('loading')
    setAttempt((a) => a + 1)
  }
  useEffect(() => {
    if (demo && rec.file) start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo])
  useEffect(() => {
    const v = ref.current
    const onFs = () => { if (v) v.controls = document.fullscreenElement === v }
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [attempt])
  useEffect(() => {
    const track = ref.current?.textTracks?.[0]
    if (track) track.mode = captions ? 'showing' : 'hidden'
  }, [captions, attempt, state])
  // At 390 a 1440-wide recording is unreadable in the column (f-09): pressing Play opens it full screen, turned to landscape where the
  // phone allows. The press still counts as the reader's gesture while the video arrives.
  const fullscreen = () => {
    const v = ref.current
    if (!v?.requestFullscreen) return
    void v.requestFullscreen().then(() => {
      const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }
      return o?.lock?.('landscape')
    }).catch(() => {})
  }
  useEffect(() => {
    if (isPhone && attempt > 0 && !demo) fullscreen()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt])

  // One paragraph (f-10, audit S5): what it shows, what to watch for, the Thai note and why there is no live link, at one gap.
  const caption = (
    <figcaption className="np-caption">
      <Text type="supporting" color="secondary">
        {image.caption}
        {rec.file && watch && <Text type="supporting" color="primary"> {watch}</Text>}
        {rec.file && note && ` ${note}`}
        {tail && <> {tail}</>}
      </Text>
    </figcaption>
  )

  // C03.rec.tocome: no file yet: the slot's quiet band (C-00), no caption, no play control and no length.
  if (!rec.file) return <MediaToCome slot="recording" band />

  const src = rec.webm && typeof document !== 'undefined' && document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? rec.webm : rec.file
  const posterSrc = at(rec.poster ?? poster ?? '')
  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) void v.play().catch(() => setState('paused'))
    else v.pause()
  }

  if (state === 'failed') {
    return (
      <VStack as="figure" gap={2} aria-label={t3('C03.rec.label')} aria-describedby={describe}>
        <VisuallyHidden><span id={describe}>{image.alt}</span></VisuallyHidden>
        {/* The frame keeps the recording's ratio as its least height and grows when the words need more (a phone). Raised step. */}
        <Card variant="default" padding={6} className="np-mat" style={{ aspectRatio: String(ratio) }}>
          <Center height="100%">
            <VStack gap={4} hAlign="center">
              <VStack gap={1} hAlign="center">
                <Heading level={3} justify="center">{t3('C03.rec.failed.title')}</Heading>
                <Text color="secondary" justify="center">{t3('C03.rec.failed.line')}</Text>
              </VStack>
              <HStack gap={4} vAlign="center" hAlign="center" wrap="wrap">
                <Button variant="secondary" label={t3('C03.rec.failed.retry')} onClick={start} />
                <Link href={at(rec.file)} target="_blank" hasUnderline color="primary">{t3('C03.rec.failed.file')}</Link>
              </HStack>
            </VStack>
          </Center>
        </Card>
        {caption}
      </VStack>
    )
  }

  const playing = state === 'playing' || state === 'paused'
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
        onChange={(v: number) => {
          if (ref.current) ref.current.currentTime = v / 10
          setTime(v / 10)
        }}
      />
    </StackItem>
  )
  const captionsToggle = rec.captions ? (
    <ToggleButton label={t3('C03.rec.captions.toggle')} isIconOnly icon={<Icon icon={CaptionsIcon} />} isPressed={captions} onPressedChange={setCaptions} />
  ) : null
  const clock = <Text type="note" color="secondary" hasTabularNumbers>{`${mmss(time)} / ${mmss(duration)}`}</Text>
  return (
    <VStack as="figure" gap={3} aria-label={t3('C03.rec.label')} aria-describedby={describe}>
      <VisuallyHidden><span id={describe}>{image.alt}</span></VisuallyHidden>
      {/* The mat rule (f-10): the poster and the player sit on the raised mat, inset 4, like every figure. */}
      <Card variant="default" padding={4} className="np-mat">
      <AspectRatio ratio={ratio} fit="cover" className="np-frame">
        {state === 'poster' ? (
          <img src={posterSrc} alt={t3('C03.rec.poster.alt')} decoding="async" />
        ) : (
          <video
            key={attempt}
            ref={ref}
            src={at(src)}
            poster={posterSrc}
            preload="auto"
            playsInline
            muted={!!demo}
            aria-label={t3('C03.rec.video.aria', { title })}
            onClick={toggle}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onCanPlay={(e) => {
              if (state !== 'loading' || demo === 'loading') return
              const v = e.currentTarget
              if (demo === 'paused') {
                v.currentTime = Math.min(2.5, v.duration / 2)
                setState('paused')
                return
              }
              void v.play().catch(() => setState('paused'))
            }}
            onPlaying={() => setState('playing')}
            onPause={(e) => { if (!e.currentTarget.error) setState((s) => (s === 'loading' ? s : 'paused')) }}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            onError={() => setState('failed')}
          >
            {rec.captions && <track kind="captions" src={at(rec.captions)} srcLang="en" label={t3('C03.rec.captions.track')} default />}
          </video>
        )}
      </AspectRatio>
      </Card>
      {playing ? (
        <VStack gap={2}>
          <HStack gap={3} vAlign="center">
            <Button
              variant="secondary"
              label={t3(state === 'playing' ? 'C03.rec.pause' : 'C03.rec.resume')}
              icon={<Icon icon={state === 'playing' ? PauseIcon : PlayIcon} />}
              onClick={toggle}
            />
            {!isPhone && seek}
            {!isPhone && clock}
            {!isPhone && captionsToggle}
            {isPhone ? (
              <Button variant="secondary" label={t3('C03.rec.fullscreen')} icon={<Icon icon={MaximizeIcon} />} onClick={fullscreen} />
            ) : (
              <IconButton variant="ghost" label={t3('C03.rec.fullscreen')} icon={<Icon icon={MaximizeIcon} />} onClick={fullscreen} />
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
      ) : (
        <HStack gap={4} vAlign="center" wrap="wrap">
          {/* Secondary, like Pause and Try again: direction.md has no filled button in the main views, media included. */}
          <Button
            variant="secondary"
            label={t3(state === 'loading' ? 'C03.rec.loading' : 'C03.rec.play')}
            icon={<Icon icon={PlayIcon} />}
            isLoading={state === 'loading'}
            onClick={start}
            data-cursor={t('C00.shell.cursor.watch')}
          />
          {/* "0:39 · no sound · captions on" (D10): every recording is silent. */}
          <Text type="note" color="secondary" hasTabularNumbers>
            {[rec.length, t3(rec.captions ? 'C03.rec.captions' : 'C03.rec.silent')].filter(Boolean).join(' · ')}
          </Text>
        </HStack>
      )}
      {caption}
    </VStack>
  )
}

/** Why there is no live link (C03.only.*), or the live link with its notes (R3): inline, the last words of the recording's caption. */
export function LiveOrOnly({ v, title }: { v: Vibe; title: string }) {
  if (v.live) {
    return (
      <>
        <Link href={v.live.href} target="_blank" hasUnderline color="primary" label={t3('C03.live.aria', { title })}>{t3('C03.live.link')}</Link>
        {` ${t3('C03.live.dummy')}`}
        {v.live.desktop && ` ${t3('C03.live.desktop')}`}
      </>
    )
  }
  if (!v.only) return null
  return <>{t3(v.only === 'employer' ? 'C03.only.employer' : v.only === 'client' ? 'C03.only.client' : 'C03.only.desktop')}</>
}

/** The body's recording slot ("What was built"), and a paragraph that repeats the "recording only" line (shown once, as C03.only.*). */
export const isRecordingSlot = (b: Block): b is { kind: 'figure'; image: Image } => b.kind === 'figure' && b.image.slot === 'recording'
export const repeatsOnly = (b: Block, v: Vibe) => !!v.only && b.kind === 'p' && /shown as a recording/i.test(b.text)

/** The body already says what an agent is (Atelier does, in its own words): then the pair's definition is not shown again. */
export const definesAgent = (sections: CaseSection[]) => sections.some((s) => s.blocks.some((b) => b.kind === 'p' && /\ban AI assistant\b/i.test(b.text)))

