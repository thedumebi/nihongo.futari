import { describe, expect, it } from 'vitest'

import { jlptKeys, levelOf, linePairs } from './jlpt-match.js'

const N5 = jlptKeys([
  { expression: '頭', reading: 'あたま' },
  { expression: 'はく', reading: 'はく' },
  { expression: '足; 脚', reading: 'あし' }
])
const N4 = jlptKeys([{ expression: 'ない', reading: 'ない' }, { expression: 'なる', reading: 'なる' }])
const N3 = jlptKeys([
  { expression: '掃く', reading: 'はく' },
  { expression: '出席', reading: 'しゅっせきする' },
  { expression: '為る', reading: 'なる' },
  { expression: '生る', reading: 'なる' }
])
const N1 = jlptKeys([{ expression: '頭', reading: 'かしら' }])
const LISTS = [['N5', N5], ['N4', N4], ['N3', N3], ['N1', N1]] as const

const entry = (kanji: string[], readings: string[], kanaSpellings: string[] = [], usuallyKana = false) => ({ kanji, readings, kanaSpellings, usuallyKana, primary: kanji[0] ?? readings[0]! })

describe('linePairs', () => {
  it('opens a line up into every spelling and reading it names', () => {
    expect(linePairs({ expression: '足; 脚', reading: 'あし' })).toEqual([['足', 'あし'], ['脚', 'あし']])
    expect(linePairs({ expression: '回る、回す', reading: 'まわる、まわす' })).toEqual([['回る', 'まわる'], ['回す', 'まわす']])
  })

  it('reads past a bracketed note, a counter\'s 〜 and a noun read as its verb', () => {
    expect(linePairs({ expression: '結婚', reading: 'けっこん (する)' })).toContainEqual(['結婚', 'けっこん'])
    expect(linePairs({ expression: '出席', reading: 'しゅっせきする' })).toContainEqual(['出席', 'しゅっせき'])
    expect(linePairs({ expression: '～円', reading: '～えん' })).toEqual([['円', 'えん']])
    expect(linePairs({ expression: 'パート (タイム)', reading: 'パート (タイム)' })).toContainEqual(['パートタイム', 'パートタイム'])
  })

  it('takes the dictionary\'s spelling for a line that spells a word with another kanji', () => {
    expect(linePairs({ expression: '唯', reading: 'たった' })).toEqual([['たった', 'たった']])
  })
})

describe('levelOf', () => {
  it('puts an entry on two lists at the easier one, matched by its own reading', () => {
    expect(levelOf(LISTS, entry(['頭'], ['あたま', 'かしら']))).toBe('N5')
  })

  it('does not take an entry that only shares a listed spelling', () => {
    expect(levelOf(LISTS, entry(['頭'], ['とう']))).toBeUndefined()
  })

  it('matches a word the list writes in kana by a common reading of the entry', () => {
    expect(levelOf(LISTS, entry(['履く'], ['はく'], ['はく']))).toBe('N5')
  })

  it('leaves an entry a list names by its kanji to that list, not to a kana line', () => {
    expect(levelOf(LISTS, entry(['掃く'], ['はく'], ['はく']))).toBe('N3')
  })

  it('gives a word usually written in kana the kana line, though a harder list names its kanji', () => {
    expect(levelOf(LISTS, entry(['成る', '為る'], ['なる'], ['なる'], true))).toBe('N4')
  })

  it('keeps a word usually written in kana at the list that names it as it is shown', () => {
    expect(levelOf(LISTS, entry(['生る'], ['なる'], ['なる'], true))).toBe('N3')
  })

  it('does not match a kana line by a rare reading of a common entry', () => {
    expect(levelOf(LISTS, entry(['地震'], ['じしん', 'ない'], ['じしん']))).toBeUndefined()
  })

  it('matches a list line written with two spellings and a noun read as its verb', () => {
    expect(levelOf(LISTS, entry(['足', '脚'], ['あし']))).toBe('N5')
    expect(levelOf(LISTS, entry(['出席'], ['しゅっせき']))).toBe('N3')
  })
})
