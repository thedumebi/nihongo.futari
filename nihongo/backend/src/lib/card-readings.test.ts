import type { GrammarReadings } from '@nihongo/shared/types'

import { describe, expect, it, vi } from 'vitest'

import { cardReadings } from './card-readings.js'

// The dictionary is a database, and the last thing asked; here it knows nothing.
vi.mock('../services/glossary.service.js', () => ({ glossLine: (text: string) => [{ t: text }] }))

type Card = Parameters<typeof cardReadings>[0]

const grammar: GrammarReadings = new Map([
  ['何 + です', [{ t: '何', r: 'なん' }, { t: ' + です' }]],
  ['何か', [{ t: '何', r: '何' }, { t: 'か' }]]
])
const sources = { grammar, answers: new Map([['飲む', 'のむ']]), g: {} as never }

function card(over: Partial<Card>): Card {
  return { templateCode: 'mcq', prompt: {}, answer: { primary: '', accepted: [] }, distractors: [], typedChoices: null, ...over } as Card
}

const kana = (card: Card, text: string) => cardReadings(card, sources)[text]?.map(s => s.r ?? s.t).join('')

describe('cardReadings', () => {
  it('reads a grammar pattern from the checked readings', () => {
    expect(kana(card({ prompt: { kind: 'grammar', pattern: '何 + です' } }), '何 + です')).toBe('なん + です')
  })

  it('drops a reading that is the kanji itself', () => {
    expect(cardReadings(card({ prompt: { kind: 'grammar', pattern: '何か' } }), sources)).toEqual({})
  })

  it('reads the answer by the kana it accepts, and an option by another card\'s', () => {
    const c = card({ prompt: { kind: 'word' }, answer: { primary: '食べる', accepted: ['食べる', 'たべる'] }, distractors: ['飲む'] })
    expect(kana(c, '食べる')).toBe('たべる')
    expect(kana(c, '飲む')).toBe('のむ')
  })

  it('reads a verb\'s other forms as options', () => {
    const c = card({ prompt: { kind: 'conjugation', word: '書く', reading: 'かく', verbClass: 'godan' }, answer: { primary: '書いて', accepted: ['書いて'] }, distractors: ['書きます'] })
    expect(kana(c, '書いて')).toBe('かいて')
    expect(kana(c, '書きます')).toBe('かきます')
  })

  it('spells a dictation\'s line from the kana of its words', () => {
    const c = card({ prompt: { kind: 'dictation' }, answer: { primary: '上は、春だ。', accepted: [], tokens: [['上は', 'うえは'], ['、'], ['春', 'はる'], ['だ'], ['。']] } })
    expect(kana(c, '上は、春だ。')).toBe('うえは、はるだ。')
  })

  it('says nothing on a kanji card, where the reading is the question', () => {
    expect(cardReadings(card({ prompt: { kind: 'kanji', word: '人', reading: 'ひと' }, answer: { primary: 'ひと', accepted: [] } }), sources)).toEqual({})
  })
})
