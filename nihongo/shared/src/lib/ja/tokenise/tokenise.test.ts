import { describe, expect, it } from 'vitest'

import { buildFrontIndex, buildTokenIndex, tokenise } from './index.js'

/**
 * A stand-in dictionary. Small on purpose: every entry here is one the tests
 * below actually reason about, so a failure names the rule it broke.
 */
const INDEX = buildTokenIndex([
  '傘',
  '食べる',
  '行く',
  '学校',
  '学',
  '校長',
  '本',
  '持つ',
  '大きい',
  'ください',
  'すみません'
])

describe('tokenise', () => {
  it('takes the longest exact match, not the first', () => {
    // 学校 must beat 学, or every compound is eaten by its first character.
    expect(tokenise('学校', INDEX)).toEqual([{ t: '学校', key: '学校' }])
  })

  it('keeps particles as their own tokens', () => {
    // They are what a beginner asks about most; merged into a run they would
    // stop being tappable.
    expect(tokenise('傘を', INDEX)).toEqual([
      { t: '傘', key: '傘' },
      { t: 'を' }
    ])
  })

  it('resolves an inflected form to its dictionary entry', () => {
    expect(tokenise('食べて', INDEX)).toEqual([{ t: '食べて', key: '食べる' }])
    expect(tokenise('行った', INDEX)).toEqual([{ t: '行った', key: '行く' }])
  })

  it('keeps the whole inflected run in one token', () => {
    // 食べたい is one thing the reader wants to tap, not 食べ plus たい.
    expect(tokenise('食べたい', INDEX)).toEqual([{ t: '食べたい', key: '食べる' }])
  })

  it('on a tie, takes the form with the least left unmatched', () => {
    // 見に shares only 見 with both, and the longer word sorts first; the
    // stem of 見る is what is written.
    const index = buildTokenIndex(['見せびらかす', '見る', '食べれませんでした', '食べる'])
    expect(tokenise('見に', index)).toEqual([{ t: '見に', key: '見る' }])
    expect(tokenise('食べすぎました', index)).toEqual([{ t: '食べすぎました', key: '食べる' }])
  })

  it('does not claim a kanji on one character of agreement', () => {
    // 校長 shares only 校 with nothing in reach; a single shared kanji is not
    // evidence, so the character is left bare rather than mis-glossed.
    expect(tokenise('校', INDEX)).toEqual([{ t: '校' }])
  })

  it('still matches genuine one-character words', () => {
    expect(tokenise('本', INDEX)).toEqual([{ t: '本', key: '本' }])
  })

  it('groups non-Japanese runs into a single token', () => {
    const tokens = tokenise('傘、ABC。', INDEX)
    expect(tokens).toEqual([
      { t: '傘', key: '傘' },
      { t: '、ABC。' }
    ])
  })

  it('rebuilds the original line exactly', () => {
    const line = 'すみません、傘を持っていますか。'
    expect(tokenise(line, INDEX).map(t => t.t).join('')).toBe(line)
  })

  it('matches kana-only dictionary words', () => {
    expect(tokenise('ください', INDEX)).toEqual([{ t: 'ください', key: 'ください' }])
  })

  it('leaves the だ of だった and だろう to the copula', () => {
    const index = buildTokenIndex(['一方だ', '一方', 'だった', 'だろう'])
    expect(tokenise('一方だった', index)).toEqual([{ t: '一方', key: '一方' }, { t: 'だった', key: 'だった' }])
    expect(tokenise('一方だろう', index)).toEqual([{ t: '一方', key: '一方' }, { t: 'だろう', key: 'だろう' }])
    expect(tokenise('一方だ', index)).toEqual([{ t: '一方だ', key: '一方だ' }])
  })

  it('returns nothing for an empty line', () => {
    expect(tokenise('', INDEX)).toEqual([])
  })

  describe('a lone kanji that is a word of its own', () => {
    const index = buildTokenIndex(['長', '長い', '歩', '歩く', 'ながら', '雪', '雪ぐ', 'のに', '三回', '回'])
    const fronts = buildFrontIndex(['長く', '長か', '長け', '歩き', '歩か', '雪ぎ', '雪が'])

    it('gives way to the conjugated word it starts', () => {
      expect(tokenise('長く', index, fronts)).toEqual([{ t: '長く', key: '長い' }])
      expect(tokenise('歩きながら', index, fronts)).toEqual([{ t: '歩きながら', key: '歩く' }])
    })

    it('stays itself where it fronts nothing', () => {
      expect(tokenise('長は', index, fronts)).toEqual([{ t: '長', key: '長' }, { t: 'は' }])
      expect(tokenise('回を', index, fronts)).toEqual([{ t: '回', key: '回' }, { t: 'を' }])
    })

    it('is not bent by a particle that only spells a stem', () => {
      // 雪が is the ない stem of 雪ぐ "to rinse", and in 雪が降る it is 雪 | が.
      expect(tokenise('雪が降る', index, fronts).slice(0, 2)).toEqual([{ t: '雪', key: '雪' }, { t: 'が' }])
    })

    it('stops the run before a word that starts a unit of its own', () => {
      expect(tokenise('長かったのに', index, fronts)).toEqual([{ t: '長かった', key: '長い' }, { t: 'のに', key: 'のに' }])
    })

    it('changes nothing without fronts', () => {
      expect(tokenise('長く', index)).toEqual([{ t: '長', key: '長' }, { t: 'く' }])
    })
  })
})
