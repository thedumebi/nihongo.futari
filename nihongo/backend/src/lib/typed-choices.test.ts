import type { ChoicePools } from '@nihongo/shared/types'

import { describe, expect, it } from 'vitest'

import { answersByTemplate, typedChoicesFor } from './typed-choices.js'

/** A typed question, with only the parts a test is about filled in. */
function question(over: Partial<Parameters<typeof typedChoicesFor>[0]>): Parameters<typeof typedChoicesFor>[0] {
  return {
    id: 'q-1',
    templateCode: 'reading-input',
    inputMode: 'text',
    graderCode: 'exact-kana',
    prompt: {},
    answer: { primary: 'みず', accepted: ['みず'] },
    ...over
  }
}

const POOLS: ChoicePools = new Map([
  ['reading-input', ['みず', 'みせ', 'やま', 'かわ', 'そら', 'あたらしい', 'ミズ', '水']],
  ['typed-cloze', ['に', 'で', 'を', 'が', '金曜日', '火曜日', '学校', '先生', 'きのう']],
  ['kana-romaji', ['a', 'i', 'u', 'e', 'o', 'ka']],
  ['conjugation-drill', ['見ます', '書きます']],
  ['dictation', ['こんにちは。', 'こんばんは。', 'すみません。', 'ありがとう。', 'おはようございます。', 'ごちそうさまでした。']]
])

describe('typedChoicesFor', () => {
  it('offers the right answer among three lookalikes in the same script', () => {
    const choices = typedChoicesFor(question({}), POOLS)
    expect(choices?.kind).toBe('pick')
    const options = choices?.kind === 'pick' ? choices.options : []
    expect(options).toHaveLength(4)
    expect(options).toContain('みず')
    // Hiragana of about the same length: never the kanji, never the long word.
    for (const o of options)
      expect(['みず', 'みせ', 'やま', 'かわ', 'そら']).toContain(o)
  })

  it('never offers a wrong option the grader would accept', () => {
    // ミズ is みず in katakana, so offering it would make two right answers.
    const choices = typedChoicesFor(question({ answer: { primary: 'みず', accepted: ['みず', 'ミズ'] } }), POOLS)
    const options = choices?.kind === 'pick' ? choices.options : []
    expect(options.filter(o => o === 'みず' || o === 'ミズ')).toEqual(['みず'])
  })

  it('offers particles for a particle blank', () => {
    const choices = typedChoicesFor(question({ templateCode: 'typed-cloze', graderCode: 'normalised-jp', answer: { primary: 'に', accepted: ['に'] } }), POOLS)
    const options = choices?.kind === 'pick' ? [...choices.options].sort() : []
    expect(options).toEqual(['が', 'で', 'に', 'を'])
  })

  it('offers the same verb in other forms for a conjugation', () => {
    const choices = typedChoicesFor(question({
      templateCode: 'conjugation-drill',
      graderCode: 'normalised-jp',
      prompt: { word: '食べる', reading: 'たべる', verbClass: 'ichidan' },
      answer: { primary: '食べます', accepted: ['食べます', 'たべます'] }
    }), POOLS)
    const options = choices?.kind === 'pick' ? choices.options : []
    expect(options).toHaveLength(4)
    expect(options).toContain('食べます')
    expect(options.every(o => o.startsWith('食べ'))).toBe(true)
  })

  it('cuts a sentence dictation into its words, out of order, without punctuation', () => {
    const choices = typedChoicesFor(question({
      templateCode: 'dictation',
      graderCode: 'normalised-jp',
      answer: { primary: '妹が家に帰ってくる。', accepted: [], tokens: [['妹', 'いもうと'], ['が'], ['家', 'いえ'], ['に'], ['帰って'], ['くる'], ['。']] }
    }), POOLS)
    expect(choices?.kind).toBe('tiles')
    const tiles = choices?.kind === 'tiles' ? choices.tiles : []
    expect([...tiles].sort()).toEqual(['が', 'くる', 'に', '妹', '家', '帰って'].sort())
    expect(tiles.join('')).not.toBe('妹が家に帰ってくる')
  })

  it('offers a one-word dictation four options, punctuation and all', () => {
    const choices = typedChoicesFor(question({
      templateCode: 'dictation',
      graderCode: 'normalised-jp',
      answer: { primary: 'こんにちは。', accepted: ['こんにちは。'], tokens: [['こんにちは'], ['。']] }
    }), POOLS)
    expect(choices?.kind).toBe('pick')
    const options = choices?.kind === 'pick' ? choices.options : []
    expect(options).toHaveLength(4)
    expect(options).toContain('こんにちは。')
    expect(options.every(o => o.endsWith('。'))).toBe(true)
  })

  it('takes wrong options from the questions served alongside first', () => {
    const lesson = [
      question({ id: 'a', templateCode: 'dictation', answer: { primary: 'おはようございます。', accepted: [] } }),
      question({ id: 'b', templateCode: 'dictation', answer: { primary: 'こんにちは。', accepted: [] } }),
      question({ id: 'c', templateCode: 'dictation', answer: { primary: 'こんばんは。', accepted: [] } })
    ]
    const choices = typedChoicesFor(lesson[0]!, POOLS, answersByTemplate(lesson))
    const options = choices?.kind === 'pick' ? choices.options : []
    expect(options).toHaveLength(4)
    expect(options).toEqual(expect.arrayContaining(['おはようございます。', 'こんにちは。', 'こんばんは。']))
  })

  it('shows the same options in the same order every time', () => {
    expect(typedChoicesFor(question({}), POOLS)).toEqual(typedChoicesFor(question({}), POOLS))
  })

  it('offers nothing for a question that is not typed, or when too few lookalikes exist', () => {
    expect(typedChoicesFor(question({ inputMode: 'choice' }), POOLS)).toBeNull()
    expect(typedChoicesFor(question({ answer: { primary: 'あたらしい', accepted: [] } }), POOLS)).toBeNull()
  })
})
