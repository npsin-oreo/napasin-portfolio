import { Heading } from '@astryxdesign/core/Heading'
import { VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import type { Image } from '~/content/site'
import { fixtureRecording, t3, type Vibe } from '~/content/vibe'
import { Page, Shell } from './Shell'
import { LiveOrOnly, RecordingFigure } from './Vibe'

/**
 * State page of the recording player (C-03): `#/state/recording[?show=loading|playing|paused|failed|live]`. It plays a six-second test
 * clip made from a cover with ffmpeg, never the recording of any case study (no recording exists yet: the case studies show "recording
 * to come"). Not linked from the site. `show` starts the clip in a state without a press, for the review shots; with no `show` the
 * reader's own flow runs: poster, press, loading, playing.
 */
const clip: Image = {
  src: '',
  ratio: 16 / 9,
  slot: 'recording',
  alt: 'Test clip: blue blocks around a desk with a small lime mark going round them, looped for six seconds.',
  caption: t3('C03.state.caption'),
}

export function RecordingState({ show }: { show: string | null }) {
  const demo = show === 'loading' || show === 'playing' || show === 'paused' || show === 'failed' ? show : undefined
  const rec = demo === 'failed' ? { ...fixtureRecording, webm: undefined, file: 'fixtures/missing.mp4' } : fixtureRecording
  // "live only": no recording, the live link with its notes (dummy address).
  const live: Vibe = { recording: { file: '' }, live: { href: 'https://example.com/', desktop: true } }
  return (
    <Shell screen="other" exactTitle={t3('C03.state.title')}>
      <Page paddingBlock={10}>
        <div className="np-grid np-case">
          <VStack gap={6} className="np-wide">
            <VStack gap={2}>
              <Text type="note" color="secondary">{t3('C03.state.label')}</Text>
              <Heading level={1}>{t3('C03.state.title')}</Heading>
            </VStack>
            {show === 'live' ? (
              <VStack gap={4}>
                <RecordingFigure rec={live.recording} image={clip} title={t3('C03.state.title')} />
                <LiveOrOnly v={live} title={t3('C03.state.title')} />
              </VStack>
            ) : (
              <RecordingFigure
                key={show ?? 'flow'}
                rec={rec}
                image={clip}
                title={t3('C03.state.title')}
                watch={t3('C03.state.watch')}
                demo={demo}
              />
            )}
          </VStack>
        </div>
      </Page>
    </Shell>
  )
}
