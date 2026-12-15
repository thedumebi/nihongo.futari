import { describe, expect, it } from 'vitest'

import { playable, sentenceClip, shuffle, wordOrderTiles } from './word-order.js'

describe('word-order tiles', () => {
  const tokens = [
    { surface: 'さん', charStart: 2, furigana: [{ t: 'さん' }] },
    { surface: 'は', charStart: 4, furigana: [{ t: 'は' }] },
    { surface: '歌います', charStart: 5, furigana: [{ t: '歌', r: 'うた' }, { t: 'います' }] },
    // Added after import at index 1000 + 0, so it comes last by index.
    { surface: '恵子', charStart: 0, furigana: [{ t: '恵子', r: 'けいこ' }] }
  ]

  it('puts the words in sentence order by position, not by index', () => {
    expect(wordOrderTiles(tokens, 's1').correct).toBe('恵子さんは歌います')
  })

  it('reads は as わ on its tile', () => {
    expect(wordOrderTiles(tokens, 's1').tokenFurigana.は).toEqual([{ t: 'は', r: 'わ' }])
  })

  it('shuffles the same way every time for the same sentence', () => {
    const tiles = wordOrderTiles(tokens, 's1').tiles
    expect(tiles).toEqual(wordOrderTiles(tokens, 's1').tiles)
    expect([...tiles].sort()).toEqual(['さん', 'は', '恵子', '歌います'].sort())
  })

  it('shuffles exactly as the importer always has, so stored prompts stay put', () => {
    // The tiles stored for 山に顔があるよ。 since August.
    expect(shuffle(['山', 'に', '顔', 'が', 'ある', 'よ'], '006fbd0b-dd75-4220-a2ca-8161928ae458'))
      .toEqual(['に', 'よ', '顔', '山', 'が', 'ある'])
  })
})

describe('playable', () => {
  const tiles = (surfaces: string[]) => wordOrderTiles(
    surfaces.map((surface, i) => ({ surface, charStart: surfaces.slice(0, i).join('').length, furigana: [{ t: surface }] })),
    'id'
  )

  it('takes four to eight distinct tiles that spell the sentence', () => {
    expect(playable(tiles(['トム', 'は', '生徒', 'です']), 'トムは生徒です')).toBe(true)
  })

  it('refuses three tiles, the most an unindexed name left トムは生徒です', () => {
    expect(playable(tiles(['は', '生徒', 'です']), 'トムは生徒です')).toBe(false)
  })

  it('refuses nine tiles', () => {
    expect(playable(tiles(['あ', 'い', 'う', 'え', 'お', 'か', 'き', 'く', 'け']), 'あいうえおかきくけ')).toBe(false)
  })

  it('refuses two tiles alike, which a learner could not tell apart', () => {
    expect(playable(tiles(['時', 'に', '時', 'まで']), '時に時まで')).toBe(false)
  })

  it('refuses tiles that leave a word out of the sentence', () => {
    expect(playable(tiles(['は', '生徒', 'です', 'ね']), 'トムは生徒ですね')).toBe(false)
  })
})

describe('sentenceClip', () => {
  it('stores the clip by sentence id when the recording says the current text', () => {
    expect(sentenceClip({ id: 's1', text: 'トムは生徒です。', audioText: 'トムは生徒です。', audioVoice: 'v' }))
      .toBe('/audio/sentences/s1.m4a')
  })

  it('stores none when the sentence was reworded since it was recorded', () => {
    expect(sentenceClip({ id: 's1', text: 'トムは先生です。', audioText: 'トムは生徒です。', audioVoice: 'v' })).toBeNull()
  })
})
