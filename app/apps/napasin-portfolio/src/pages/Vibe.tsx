import { useEffect, useId, useRef, useState } from 'react'
import { MaximizeIcon, PauseIcon, PlayIcon } from 'lucide-react'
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
import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import type { Block, CaseSection, Image, Point } from '~/content/site'
import { t } from '~/content/copy'
import { t3, type Recording, type Vibe } from '~/content/vibe'
import { MediaToCome, slotLabel } from './shared'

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
  demo,
}: {
  rec: Recording
  /** The slot figure from the body: its alt is the recording's text alternative, its caption the figure's caption. */
  image: Image
  title: string
  poster?: string
  watch?: string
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

  const caption = (
    <figcaption>
      <Text type="supporting" color="secondary">
        {image.caption}
        {rec.file && watch && <Text type="supporting" color="primary"> {watch}</Text>}
      </Text>
    </figcaption>
  )

  // C03.rec.tocome: no file yet; no play control and no length.
  if (!rec.file) {
    return (
      <VStack as="figure" gap={2}>
        <MediaToCome ratio={ratio} label={slotLabel('recording')} />
        {caption}
      </VStack>
    )
  }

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
        <Card variant="default" padding={6} style={{ aspectRatio: String(ratio) }}>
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
  return (
    <VStack as="figure" gap={3} aria-label={t3('C03.rec.label')} aria-describedby={describe}>
      <VisuallyHidden><span id={describe}>{image.alt}</span></VisuallyHidden>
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
      {playing ? (
        <HStack gap={3} vAlign="center">
          <Button
            variant="secondary"
            label={t3(state === 'playing' ? 'C03.rec.pause' : 'C03.rec.resume')}
            icon={<Icon icon={state === 'playing' ? PauseIcon : PlayIcon} />}
            onClick={toggle}
          />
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
          <Text type="note" color="secondary" hasTabularNumbers>{`${mmss(time)} / ${mmss(duration)}`}</Text>
          <IconButton variant="ghost" label={t3('C03.rec.fullscreen')} icon={<Icon icon={MaximizeIcon} />} onClick={() => void ref.current?.requestFullscreen?.()} />
        </HStack>
      ) : (
        <HStack gap={4} vAlign="center" wrap="wrap">
          {/* Secondary, like Pause and Try again: direction.md has no filled button in the main views, media included. */}
          <Button
            variant="secondary"
            label={t3(state === 'loading' ? 'C03.rec.loading' : 'C03.rec.play')}
            icon={<Icon icon={PlayIcon} />}
            isLoading={state === 'loading'}
            onClick={start}
          />
          {(rec.length || rec.captions) && (
            <Text type="note" color="secondary" hasTabularNumbers>
              {[rec.length, rec.captions ? t3('C03.rec.captions') : ''].filter(Boolean).join(' · ')}
            </Text>
          )}
        </HStack>
      )}
      {caption}
    </VStack>
  )
}

/** The line after the recording: why there is no live link (C03.only.*), or the live link with its notes (R3). */
export function LiveOrOnly({ v, title }: { v: Vibe; title: string }) {
  if (v.live) {
    return (
      <Text type="supporting" color="secondary">
        <Link href={v.live.href} target="_blank" hasUnderline color="primary" label={t3('C03.live.aria', { title })}>{t3('C03.live.link')}</Link>
        {` ${t3('C03.live.dummy')}`}
        {v.live.desktop && ` ${t3('C03.live.desktop')}`}
      </Text>
    )
  }
  if (!v.only) return null
  return <Text type="supporting" color="secondary">{t3(v.only === 'employer' ? 'C03.only.employer' : v.only === 'client' ? 'C03.only.client' : 'C03.only.desktop')}</Text>
}

/** The body's recording slot ("What was built"), and a paragraph that repeats the "recording only" line (shown once, as C03.only.*). */
export const isRecordingSlot = (b: Block): b is { kind: 'figure'; image: Image } => b.kind === 'figure' && b.image.slot === 'recording'
export const repeatsOnly = (b: Block, v: Vibe) => !!v.only && b.kind === 'p' && /shown as a recording/i.test(b.text)

/** The body already says what an agent is (Atelier does, in its own words): then the pair's definition is not shown again. */
export const definesAgent = (sections: CaseSection[]) => sections.some((s) => s.blocks.some((b) => b.kind === 'p' && /\ban AI assistant\b/i.test(b.text)))

const pointsOf = (s: CaseSection): Point[] => s.blocks.flatMap((b) => (b.kind === 'points' ? b.items : []))

/**
 * What the agents did / what I did by hand (R2), as one pair: the definition of an agent above, then the two lists side by side at 1440
 * (two of the body's nine columns each half), stacked at 390. Each list keeps its own heading and number, so the outline still reaches
 * both. Divided by space only (direction: no lines); each item runs its title in before its line, like the body's longer points.
 */
export function Split({ agents, hand, numbers, define = true }: { agents: CaseSection; hand: CaseSection; numbers: [string, string]; define?: boolean }) {
  return (
    <VStack gap={6} role="group" aria-label={t3('C03.split.label')}>
      {define && (
        <VStack maxWidth={640}>
          <Text type="large" color="secondary">{t3('C03.built.agent')}</Text>
        </VStack>
      )}
      <div className="np-cols np-cols--2">
        {[agents, hand].map((s, i) => (
          <VStack key={s.id} as="section" aria-labelledby={s.id} gap={6}>
            <VStack gap={2}>
              <Text type="note" color="secondary">{t('C02.case.section.label', { nn: numbers[i], section: s.label })}</Text>
              <Heading level={2} id={s.id}>{s.heading}</Heading>
            </VStack>
            <VStack gap={4} role="list" aria-label={s.heading}>
              {pointsOf(s).map((p) => (
                <Text key={p.title} as="p" role="listitem" color="secondary">
                  <Text color="primary" weight="medium">{p.title}. </Text>
                  {p.text}
                </Text>
              ))}
            </VStack>
          </VStack>
        ))}
      </div>
    </VStack>
  )
}
