import type { SpeakStepView } from '@nihongo/shared/types'

import env from '@nihongo/shared/env'
import { speakSegments, speakSpoken } from '@nihongo/shared/lib'
import { speakStoredPromptSchema } from '@nihongo/shared/types'

import { dialogueAudioPath, englishVoiceFor, readingAudioPath, speakAudioPath, VOICE_LEARNER, VOICE_OTHER } from './audio-key.js'
import { respelledVersion } from './spoken-text.js'

/**
 * Where media is served from.
 *
 * The database stores ROOT-RELATIVE paths — `/audio/words/1234.m4a` — written
 * by the importers and the kana seed. This turns one into a URL at the moment
 * it is served.
 *
 * Storing the path rather than an absolute URL is what makes the bucket
 * movable: changing host is an env change and a redeploy, not a migration
 * across four importers and a seed file.
 *
 * The bucket is the ONLY source. Neither tree is in the frontend image any
 * more (`.dockerignore` excludes both), so there is no origin fallback to fall
 * back to — development reads from the bucket exactly as production does, and
 * the two cannot drift. An unset base is therefore a misconfiguration rather
 * than a mode, which is what the check below is for.
 */
const base = (env.R2_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')

if (!base) {
  const message = 'R2_PUBLIC_BASE_URL is not set, so audio and images have no origin to be served from. See DEPLOY.md step 7a.'
  // Fatal in production, where a silent miss means every clip and illustration
  // 404s while the pages around them keep working — the worst kind of failure
  // to notice. Loud but survivable elsewhere, so a test run or a pipeline
  // script that never touches media still starts.
  if (env.NODE_ENV === 'production')
    throw new Error(message)
  console.warn(`[assets] ${message}`)
}

export function assetUrl(path: string): string {
  // Anything already absolute is left alone: a future importer may store a
  // full URL, and rewriting one would corrupt it.
  if (!base || !path.startsWith('/'))
    return path
  return `${base}${path}`
}

/**
 * The same, for the loosely-typed `exercise_prompts.assets` jsonb.
 *
 * Only string values that look like paths are touched; anything else in the
 * bag — `sentenceId`, the stroke arrays, `viewBox` — passes through untouched.
 */
export function withAssetUrls(assets: Record<string, unknown>): Record<string, unknown> {
  let changed = false
  const out: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(assets)) {
    if (typeof value === 'string' && value.startsWith('/')) {
      const url = assetUrl(value)
      changed ||= url !== value
      out[key] = url
      continue
    }
    out[key] = value
  }

  // Hand back the original object when nothing moved, so the common
  // no-bucket case allocates nothing.
  return changed ? out : assets
}

/** Where a line of a speech is heard. `readingAudioPath` files every one under this voice. */
export function readingLineAudio(text: string): string {
  return assetUrl(`${readingAudioPath(text)}${respelledVersion(text, VOICE_OTHER)}`)
}

/** Where a conversation's line is heard, in its speaker's voice. A reply is the learner's. */
export function dialogueLineAudio(text: string, speaker: string): string {
  const voice = speaker === 'learner' ? VOICE_LEARNER : VOICE_OTHER
  return assetUrl(`${dialogueAudioPath(text, voice)}${respelledVersion(text, voice)}`)
}

/**
 * A conversation's review card, given the clip for each turn and reply.
 *
 * Worked out from the line, never read from the stored prompt: the copies
 * there name clips by row id, as they were filed before clips were named for
 * their text, and the bucket no longer holds any of those.
 */
export function withDialogueAudio(prompt: Record<string, unknown>): Record<string, unknown> {
  if (prompt.kind !== 'dialogue' || !Array.isArray(prompt.turns))
    return prompt

  const heard = (row: unknown, speaker: string) =>
    typeof row === 'object' && row !== null && 'text' in row && typeof row.text === 'string'
      ? { ...row, audio: dialogueLineAudio(row.text, speaker) }
      : row

  const turns = prompt.turns.map((turn) => {
    if (typeof turn !== 'object' || turn === null)
      return turn
    const t = turn as Record<string, unknown>
    const replies = Array.isArray(t.replies) ? t.replies.map(reply => heard(reply, 'learner')) : t.replies
    return { ...heard(t, t.speaker === 'learner' ? 'learner' : 'other') as Record<string, unknown>, replies }
  })

  return { ...prompt, turns }
}

/**
 * A Speak teacher line, cut into runs, each with the clip `audio:speak` made
 * for it: English in the session's teacher voice, {Japanese} in Kyoko. Shared
 * by sessions and by review cards so the two can never name different clips.
 */
export function speakSay(en: string, sessionNumber: number): SpeakStepView['say'] {
  return speakSegments(en).map(segment => ({
    ...segment,
    audio: speakSpoken(segment)
      ? segment.lang === 'ja' ? speakAnswerAudio(segment.text) : assetUrl(speakAudioPath(segment.text, englishVoiceFor(sessionNumber)))
      : null
  }))
}

/** Where Japanese in Speak is heard, in an answer or in the teacher's line. */
export function speakAnswerAudio(text: string): string {
  return assetUrl(`${speakAudioPath(text, VOICE_OTHER)}${respelledVersion(text, VOICE_OTHER)}`)
}

/**
 * A missed Speak prompt, made playable as a review card.
 *
 * The prompt row stores content only (see `speakStoredPromptSchema`); the clips
 * are worked out here, as they are for a session. The word cuts are added by
 * `withPromptTokens`, as a cloze's are.
 */
export function withSpeakAudio(prompt: Record<string, unknown>): Record<string, unknown> {
  if (prompt.kind !== 'speak')
    return prompt
  const parsed = speakStoredPromptSchema.safeParse(prompt)
  if (!parsed.success)
    return prompt
  const { en, ...rest } = parsed.data
  return { ...rest, say: speakSay(en, rest.session.number), answerAudio: speakAnswerAudio(rest.text) }
}
