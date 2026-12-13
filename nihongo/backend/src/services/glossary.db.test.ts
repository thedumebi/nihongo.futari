import { describe, expect, it } from 'vitest'

import { SOU_SENSES } from '../lib/set-phrases.js'
import { glossary, glossLine } from './glossary.service.js'

/** Each token of a line with the first meaning it was given. */
async function read(line: string, reading: string) {
  const g = await glossary('ja')
  return glossLine(line, g, reading, { regroupKana: true })
    .filter(t => !/^[、。]$/.test(t.t))
    .map(t => [t.t, t.w?.meanings[0] ?? null])
}

/** Each token of a line with the word it was given, as spelling and reading. */
async function words(line: string, reading: string) {
  const g = await glossary('ja')
  return glossLine(line, g, reading, { regroupKana: true })
    .filter(t => !/^[、。]$/.test(t.t))
    .map(t => [t.t, t.w ? `${t.w.form} ${t.w.reading}` : null])
}

describe('glossLine', () => {
  it('reads a one-kanji word where it stands alone, and its verb or adjective where it bends', async () => {
    // 長 "chief", 歩 and 回 are words (seed 228), yet 長く is 長い and
    // 歩きながら is 歩く.
    expect(await words('長く住んでいた。', 'ながく すんで いた。')).toEqual([['長く', '長い ながい'], ['住んで', '住む すむ'], ['いた', expect.any(String)]])
    expect((await words('歩きながら、話します。', 'あるきながら、 はなします。'))[0]).toEqual(['歩きながら', '歩く あるく'])
    expect((await words('この回は長い。', 'この かい わ ながい。'))[1]).toEqual(['回', '回 かい'])
  })

  it('keeps です for the copula, not a pattern column that mentions it', async () => {
    const tokens = await read('学生です。', 'がくせい です。')
    expect(tokens[1]).toEqual(['です', expect.stringMatching(/polite "is"/)])
  })

  it('reads 足 as "foot", not the stem of 足す, and keeps 足りなく whole', async () => {
    expect((await read('足がいたいです。', 'あし が いたい です。')).map(([t]) => t)).toEqual(['足', 'が', 'いたい', 'です'])
    // The dictionary's own 足 now (seed 223), ahead of the hand-listed one.
    expect((await read('足がいたいです。', 'あし が いたい です。'))[0]).toEqual(['足', 'foot'])
    const tokens = await read('家が足りなくなった。', 'いえ が たりなく なった。')
    expect(tokens.map(([t]) => t)).toEqual(['家', 'が', '足りなく', 'なった'])
    expect(tokens[2]![1]).toBe('to be sufficient')
  })

  it('leaves ですか to its pieces, not a pattern column that frames a topic', async () => {
    const tokens = await read('学生ですか。', 'がくせい です か。')
    expect(tokens.map(t => t[0])).toEqual(['学生', 'です', 'か'])
  })

  it('leaves a title that is two words and a particle in its pieces', async () => {
    const tokens = await read('行く必要はない。', 'いく ひつよう わ ない。')
    expect(tokens.map(t => t[0])).toEqual(['行く', '必要', 'は', 'ない'])
  })

  it('cuts a pattern titled with its copula at the copula', async () => {
    const tokens = await read('行くつもりです。', 'いく つもり です。')
    expect(tokens.map(t => t[0])).toEqual(['行く', 'つもり', 'です'])
  })

  it('reads a そう from the word before it', async () => {
    expect((await read('はい、そうです。', 'はい、 そう です。'))[1]).toEqual(['そう', SOU_SENSES.so.meaning])
    expect((await read('雨が降るそうです。', 'あめ が ふる そう です。'))[3]).toEqual(['そう', SOU_SENSES.hearsay.meaning])
    expect((await read('元気そうですね。', 'げんき そう です ね。')).slice(0, 2))
      .toEqual([['元気', expect.any(String)], ['そう', SOU_SENSES.looks.meaning]])
  })

  it('takes an adjective or verb stem with そう as one word', async () => {
    const tokens = await read('雨が降りそうです。', 'あめ が ふりそう です。')
    expect(tokens[2]).toEqual(['降りそう', expect.stringMatching(/to fall/)])
  })

  it('leaves そうですね whole when it opens the line', async () => {
    const tokens = await read('そうですね。', 'そう です ね。')
    expect(tokens).toEqual([['そうですね', expect.stringMatching(/that's right/)]])
  })

  it('conjugates the hand-listed kana verbs', async () => {
    expect((await read('いただけませんか。', 'いただけません か。'))[0]?.[0]).toBe('いただけません')
    expect((await read('犬にパンをやらないでください。', 'いぬ に ぱん お やらないで ください。'))[4]?.[0]).toBe('やらないで')
    expect((await read('母にそうじさせられました。', 'はは に そうじ させられました。'))[3]?.[0]).toBe('させられました')
  })

  it('takes お and a verb stem as one word, the keigo frame', async () => {
    const tokens = await read('かばんをお持ちします。', 'かばん お おもち します。')
    expect(tokens.map(t => t[0])).toEqual(['かばん', 'を', 'お持ち', 'します'])
    expect(tokens[2]?.[1]).toMatch(/to hold/)
  })

  it('takes a past form with らしい whole, not as the conditional', async () => {
    const tokens = await read('ケンさんはもう来たらしい。', 'けんさん わ もう きたらしい。')
    expect(tokens.at(-1)?.[0]).toBe('来たらしい')
  })

  it('gives a spelling the entry its reading in the line says', async () => {
    expect(await words('この人は先生です。', 'この ひと わ せんせい です。')).toEqual([
      ['この', 'この この'],
      ['人', '人 ひと'],
      ['は', 'は は'],
      ['先生', '先生 せんせい'],
      ['です', 'です です']
    ])
    expect((await words('来週開かれます。', 'らいしゅう ひらかれます。'))[1]).toEqual(['開かれます', '開く ひらく'])
    expect((await words('ドアが開きます。', 'どあ が あきます。'))[2]).toEqual(['開きます', '開く あく'])
  })

  it('keeps a place name whole when its kanji have readings of their own', async () => {
    expect((await words('京都に行く。', 'きょうと に いく。'))[0]).toEqual(['京都', '京都 きょうと'])
    expect((await words('東京に住んでいます。', 'とうきょう に すんで います。'))[0]).toEqual(['東京', '東京 とうきょう'])
  })

  it('finds a passive written in kana', async () => {
    const tokens = await words('わたしは友だちにたすけられました。', 'わたし わ ともだち に たすけられました。')
    expect(tokens.at(-1)).toEqual(['たすけられました', '助ける たすける'])
  })

  it('keeps an N5 kana reading when an N4 word shares it', async () => {
    const tokens = await read('あしたは休みです。', 'あした わ やすみ です。')
    expect(tokens[0]).toEqual(['あした', 'tomorrow'])
  })
})
