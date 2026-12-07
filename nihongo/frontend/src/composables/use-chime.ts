import { useLocalStorage } from '@vueuse/core'

/**
 * The little sound an answer makes: a bright rising two-note chime for right,
 * a soft low falling one for not quite.
 *
 * Synthesised with Web Audio rather than shipped as clips, so there is nothing
 * to download, nothing to cache offline and nothing that can fail to load.
 * Short and quiet on purpose: heard fifty times a session, it has to stay a
 * pleasure, and it must never talk over the Japanese audio that follows.
 *
 * Off in Settings → Sound effects; the choice is per device, like the volume.
 */
export const chimesEnabled = useLocalStorage('go-chimes', true)

let context: AudioContext | null = null

function audioContext(): AudioContext | null {
  if (typeof window === 'undefined')
    return null
  const Ctor = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor)
    return null
  context ??= new Ctor()
  if (context.state === 'suspended')
    void context.resume()
  return context
}

/** One soft bell-like note: a sine with a quick attack and a gentle fade. */
function note(ctx: AudioContext, frequency: number, start: number, length: number, volume: number): void {
  const osc = ctx.createOscillator()
  const overtone = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  overtone.type = 'sine'
  osc.frequency.setValueAtTime(frequency, start)
  // A faint octave above gives the note a bell's shimmer.
  overtone.frequency.setValueAtTime(frequency * 2, start)
  const overtoneGain = ctx.createGain()
  overtoneGain.gain.setValueAtTime(0.18, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)
  osc.connect(gain)
  overtone.connect(overtoneGain)
  overtoneGain.connect(gain)
  gain.connect(ctx.destination)
  osc.start(start)
  overtone.start(start)
  osc.stop(start + length + 0.02)
  overtone.stop(start + length + 0.02)
}

/** Play the chime for an answer, if chimes are on. Never throws. */
export function playChime(correct: boolean): void {
  if (!chimesEnabled.value)
    return
  try {
    const ctx = audioContext()
    if (!ctx)
      return
    const t = ctx.currentTime + 0.01
    if (correct) {
      // E6 then A6: up a fourth, bright and quick.
      note(ctx, 1318.5, t, 0.22, 0.16)
      note(ctx, 1760, t + 0.09, 0.35, 0.14)
    } else {
      // A low, rounded fall: G3 to E3, quieter, so a miss is noted, not scolded.
      note(ctx, 196, t, 0.18, 0.18)
      note(ctx, 164.8, t + 0.12, 0.3, 0.16)
    }
  } catch {
    // A browser without Web Audio simply stays quiet.
  }
}

/** The chime switch and player, for a settings row or a page that grades by hand. */
export function useChime() {
  return { enabled: chimesEnabled, play: playChime }
}
