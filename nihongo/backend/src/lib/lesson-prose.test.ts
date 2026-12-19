import type { GrammarReadings } from '@nihongo/shared/types'

import { proseRunKey } from '@nihongo/shared/lib'
import { describe, expect, it, vi } from 'vitest'

import { lessonProse } from './lesson-prose.js'

// The dictionary is a database; here a stretch is one word, read as it is told.
vi.mock('../services/glossary.service.js', () => ({
  glossLine: (text: string, _g: unknown, segments?: { t: string, r?: string }[]) =>
    (segments ?? [{ t: text }]).map(s => ({ t: s.t, r: s.r }))
}))
vi.mock('../services/grammar-furigana.service.js', () => ({
  readingsFor: (readings: GrammarReadings, text: string) => readings.get(text) ?? []
}))

const text = '時 is とき alone, but 三時 is さんじ'
const readings: GrammarReadings = new Map([[text, [
  { t: '時', r: 'とき' },
  { t: ' is とき alone, but ' },
  { t: '三時', r: 'さんじ' },
  { t: ' is さんじ' }
]]])

describe('lessonProse', () => {
  it('reads the same kanji by its place in the text', () => {
    const prose = lessonProse([text], {} as never, readings)
    expect(prose[proseRunKey(text, 0)]!.reading).toBe('とき')
    expect(prose[proseRunKey(text, text.indexOf('三時'))]!.reading).toBe('さんじ')
  })

  it('keeps every Japanese stretch and no English, and skips texts that are not there', () => {
    const prose = lessonProse([text, text, null, undefined, 'English only'], {} as never, readings)
    expect(Object.values(prose).map(p => p.text)).toEqual(['時', 'とき', '三時', 'さんじ'])
  })
})
