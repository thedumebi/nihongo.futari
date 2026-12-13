import db from '@nihongo/shared/db'
import { dialogueReplies, dialogues, dialogueTurns, kana, languageLevels, sentences, studyItems, words, wordSenses } from '@nihongo/shared/db/schema'
import { recallGloss, speakSegments, speakSpoken } from '@nihongo/shared/lib'
import { and, asc, eq, inArray } from 'drizzle-orm'

import { audioKeyFor, englishVoiceFor, GLOSS_AUDIO_LEVELS, VOICE_OTHER as VOICE, VOICE_LEARNER, VOICE_RECALL, voiceForClip } from '../../lib/audio-key.js'
import { PARTICLE_SENTENCES } from '../data/particles/sentences.js'
import { READINGS } from '../data/readings/index.js'
import { SPEAK } from '../data/speak/index.js'
import { japaneseLine, teacherLine } from '../data/speak/types.js'

export type AudioKind = 'kana' | 'words' | 'sentences' | 'dialogues' | 'speak' | 'readings' | 'glosses'

export const AUDIO_KINDS: AudioKind[] = ['kana', 'words', 'sentences', 'dialogues', 'speak', 'readings', 'glosses']

/** One clip the content asks for. `name` is what `--redo` matches. */
export interface AudioTarget { name: string, text: string, voice?: string }

/** The bucket key a clip is stored under. */
export function audioTargetKey(kind: AudioKind, target: AudioTarget): string {
  return kind === 'kana'
    ? `audio/${kind}/${target.name}.m4a`
    : `audio/${kind}/${audioKeyFor(target.text, target.voice ?? VOICE)}.m4a`
}

/**
 * Every clip one kind of audio needs: what generate-audio records and
 * prune-audio keeps. One list for both, so a clip is never recorded that the
 * pruner would delete, or deleted while something still plays it.
 */
export async function audioTargets(kind: AudioKind): Promise<AudioTarget[]> {
  let targets: AudioTarget[]
  if (kind === 'kana') {
    targets = (await db
      .select({ script: kana.script, romaji: kana.romaji, text: kana.character })
      .from(kana))
      .map(r => ({ name: `${r.script}-${r.romaji}`, text: r.text }))
  } else if (kind === 'words') {
    targets = (await db
      .select({ entSeq: words.entSeq, text: words.primaryReading })
      .from(words)
      .where(eq(words.published, true)))
      .filter(r => r.entSeq !== null)
      .map(r => ({ name: String(r.entSeq), text: r.text, voice: voiceForClip(r.entSeq!) }))
  } else if (kind === 'sentences') {
    // Named by the row id, not the Tanaka id: the file has to be findable from
    // a prompt, and prompts carry sentence ids.
    targets = [
      ...(await db
        .select({ id: sentences.id, text: sentences.text })
        .from(sentences)
        .where(eq(sentences.published, true)))
        .map(r => ({ name: r.id, text: r.text, voice: voiceForClip(r.id) })),
      // Sentences written for Particles: approved by reading and hearing them,
      // so recorded before they are published.
      ...PARTICLE_SENTENCES.map(s => ({ name: s.id, text: s.t, voice: voiceForClip(s.id) }))
    ]
  } else if (kind === 'readings') {
    // Every line of every speech, from the authored data — a speech is
    // approved by listening to it, so its audio exists before it is published.
    const lines = new Map<string, { text: string, voice: string }>()
    for (const reading of READINGS) {
      for (const stanza of reading.stanzas) {
        for (const line of stanza)
          lines.set(audioKeyFor(line.t, VOICE), { text: line.t, voice: VOICE })
      }
    }
    targets = [...lines].map(([name, line]) => ({ name, ...line }))
  } else if (kind === 'glosses') {
    // The English prompt for each word a Recall session can ask: words at the
    // recorded levels that have a study item, said by one teacher voice.
    const rows = await db
      .select({ glosses: wordSenses.glosses })
      .from(words)
      .innerJoin(languageLevels, eq(languageLevels.id, words.levelId))
      .innerJoin(wordSenses, and(eq(wordSenses.wordId, words.id), eq(wordSenses.sortIndex, 0)))
      .innerJoin(studyItems, and(eq(studyItems.wordId, words.id), eq(studyItems.published, true)))
      .where(and(eq(words.published, true), inArray(languageLevels.code, [...GLOSS_AUDIO_LEVELS])))
    const lines = new Map<string, { text: string, voice: string }>()
    for (const r of rows) {
      const text = recallGloss(r.glosses.filter(g => g.lang === 'en').map(g => g.text))
      if (text)
        lines.set(audioKeyFor(text, VOICE_RECALL), { text, voice: VOICE_RECALL })
    }
    targets = [...lines].map(([name, line]) => ({ name, ...line }))
  } else if (kind === 'speak') {
    // From the authored data, not the database: a session is unpublished until
    // it is approved, and its clips have to exist BEFORE that, so the reviewer
    // hears what learners will. Every teacher line is recorded run by run —
    // English in the session's teacher voice, each {Japanese} run in Kyoko — and every
    // answer in Kyoko.
    const lines = new Map<string, { text: string, voice: string }>()
    const add = (text: string, voice: string) => lines.set(audioKeyFor(text, voice), { text, voice })
    for (const session of SPEAK) {
      for (const step of session.steps) {
        for (const segment of speakSegments(teacherLine(step)).filter(speakSpoken))
          add(segment.text, segment.lang === 'ja' ? VOICE : englishVoiceFor(session.number))
        const ja = japaneseLine(step)
        if (ja)
          add(ja, VOICE)
      }
    }
    targets = [...lines].map(([name, line]) => ({ name, ...line }))
  } else {
    // Every line of every conversation, plus every reply you can pick — a wrong
    // one is worth hearing too, since hearing why it sounds off is half the
    // lesson. Named by row id, which is what the API hands the player.
    const turnRows = await db
      .select({
        id: dialogueTurns.id,
        speaker: dialogueTurns.speaker,
        text: dialogueTurns.text
      })
      .from(dialogueTurns)
      .innerJoin(dialogues, eq(dialogues.id, dialogueTurns.dialogueId))
      .where(eq(dialogues.published, true))
      .orderBy(asc(dialogueTurns.id))

    const replyRows = await db
      .select({ id: dialogueReplies.id, text: dialogueReplies.text })
      .from(dialogueReplies)
      .innerJoin(dialogueTurns, eq(dialogueTurns.id, dialogueReplies.turnId))
      .innerJoin(dialogues, eq(dialogues.id, dialogueTurns.dialogueId))
      .where(eq(dialogues.published, true))
      .orderBy(asc(dialogueReplies.id))

    targets = [
      ...turnRows.map(r => ({
        name: r.id,
        text: r.text,
        voice: r.speaker === 'learner' ? VOICE_LEARNER : VOICE
      })),
      // Replies are always your own lines, so they take the learner voice.
      ...replyRows.map(r => ({ name: r.id, text: r.text, voice: VOICE_LEARNER }))
    ]
  }

  return targets
}
