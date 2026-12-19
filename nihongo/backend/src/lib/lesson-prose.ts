import type { GrammarReadings, ProseReadings } from '@nihongo/shared/types'

import { hasKanji, proseRunKey, scriptRuns, sliceSegments } from '@nihongo/shared/lib'

import type { glossary } from '../services/glossary.service.js'

import { glossLine } from '../services/glossary.service.js'
import { readingsFor } from '../services/grammar-furigana.service.js'

type Glossary = Awaited<ReturnType<typeof glossary>>

/**
 * Japanese embedded in English prose, with readings attached.
 *
 * An explanation is mostly English with Japanese dropped into it: "食べる →
 * 食べます, 食べて, 食べた". Each Japanese stretch is cut into tappable words, and
 * reads as the checked readings say (`grammar_furigana`, precomputed and
 * reviewed). It used to be read from the dictionary one word at a time here,
 * with no line to say which word it was: a kanji on its own was left bare
 * (何, 人), and 何番 was given its own spelling as its reading.
 *
 * Keyed by the text and the place in it, so one lesson can hold 時 as both とき
 * and じ.
 */
export function lessonProse(texts: ReadonlyArray<string | null | undefined>, g: Glossary, readings: GrammarReadings): ProseReadings {
  const out: ProseReadings = {}
  for (const text of new Set(texts)) {
    if (!text)
      continue
    const segments = readingsFor(readings, text)
    for (const run of scriptRuns(text)) {
      if (!run.ja)
        continue
      const tokens = glossLine(run.text, g, hasKanji(run.text) ? sliceSegments(segments, run.at, run.at + run.text.length) : undefined)
      out[proseRunKey(text, run.at)] = { text: run.text, reading: tokens.map(t => t.r ?? t.t).join(''), tokens }
    }
  }
  return out
}
