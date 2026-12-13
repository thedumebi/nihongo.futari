import { describe, expect, it } from 'vitest'

import { getCharacter, getQueue, kanjiReadingsByCharacter } from './writing.service.js'

describe('writing readings', () => {
  it('gives each queued kanji its readings, on first, not just its meaning', async () => {
    const { items } = await getQueue({ languageCode: 'ja', kind: 'kanji', levelCode: 'N5', limit: 200 })
    const one = items.find(i => i.character === '一')
    expect(one?.readings.slice(0, 2)).toEqual(['イチ', 'イツ'])
    expect(one?.readings).toContain('ひと.つ')
    expect(one?.readings.some(r => r.includes('-'))).toBe(false)
  })

  it('puts the kun reading a learner meets first ahead of KANJIDIC order', async () => {
    // KANJIDIC lists く.う first; 食べる is N5, 食う N3.
    expect((await getCharacter('ja', '食'))?.readings).toEqual(['ショク', 'ジキ', 'た.べる', 'く.う'])
    // 行う is the more frequent word, but 行く is N5 and 行う N4.
    expect((await getCharacter('ja', '行'))?.readings.slice(2)).toEqual(['い.く', 'ゆ.く'])
  })

  it('gives a review card the same readings as the Writing page, by character', async () => {
    const byCharacter = await kanjiReadingsByCharacter('lang-ja', ['食', '行', '🙂'])
    expect(byCharacter.get('食')).toEqual((await getCharacter('ja', '食'))?.readings)
    expect(byCharacter.get('行')).toEqual((await getCharacter('ja', '行'))?.readings)
    expect(byCharacter.has('🙂')).toBe(false)
  })
})
