import { onBeforeUnmount, onMounted } from 'vue'

/** The categories WebKit's Audio Session API accepts. */
type AudioSessionType = 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record'

/**
 * WebKit's Audio Session API (Safari 16.4 and later). TypeScript's DOM library
 * does not describe it yet, and other browsers do not have it.
 */
interface AudioSessionNavigator {
  audioSession?: { type: AudioSessionType }
}

function audioSession(): AudioSessionNavigator['audioSession'] {
  return typeof navigator === 'undefined' ? undefined : (navigator as Navigator & AudioSessionNavigator).audioSession
}

/**
 * Declare this screen's audio to be a listening session (`playback`) while it
 * is mounted, then hand back whatever type was there before.
 *
 * Left at its default, iOS treats a page's sound as incidental: the Ring/Silent
 * switch mutes it, and it is the first thing let go when the screen locks.
 * Hands-free Speak is listened to with the phone in a pocket, as a podcast is,
 * so it asks to be treated as one. The silent clip between steps still keeps
 * the page awake; this is the platform's own lever alongside it.
 *
 * Does nothing where the API is missing. Nothing to return: it only claims
 * the session for the component's lifetime.
 */
export function usePlaybackSession(): void {
  let previous: AudioSessionType | null = null

  onMounted(() => {
    const session = audioSession()
    if (!session)
      return
    previous = session.type
    session.type = 'playback'
  })

  onBeforeUnmount(() => {
    const session = audioSession()
    if (session && previous !== null)
      session.type = previous
  })
}
