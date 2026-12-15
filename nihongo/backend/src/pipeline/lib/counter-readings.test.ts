import { describe, expect, it } from 'vitest'

import { counterReading, kanjiNumber, numberReading, withCounterReadings } from './counter-readings.js'

describe('kanjiNumber and numberReading', () => {
  it('reads 千四百万 as fourteen million, せんよんひゃくまん', () => {
    expect(kanjiNumber('千四百万')).toBe(14_000_000)
    expect(numberReading(14_000_000)).toBe('せんよんひゃくまん')
  })

  it('reads the sound changes of hundreds and thousands', () => {
    expect(numberReading(kanjiNumber('八百')!)).toBe('はっぴゃく')
    expect(numberReading(kanjiNumber('三千')!)).toBe('さんぜん')
    expect(numberReading(kanjiNumber('二千二十六')!)).toBe('にせんにじゅうろく')
  })

  it('refuses what is not a kanji number', () => {
    expect(kanjiNumber('数')).toBeNull()
  })
})

describe('counterReading', () => {
  it.each([
    ['六', '本', 'ろっぽん'],
    ['十', '本', 'じゅっぽん'],
    ['一', '冊', 'いっさつ'],
    ['三', '階', 'さんがい'],
    ['四', '時', 'よじ'],
    ['九', '時', 'くじ'],
    ['三十', '分', 'さんじゅっぷん'],
    ['三', '日', 'みっか'],
    ['二十', '日', 'はつか'],
    ['二十四', '日', 'にじゅうよっか'],
    ['三', '日間', 'みっかかん'],
    ['一', '時間', 'いちじかん'],
    ['一', 'か月', 'いっかげつ'],
    ['一', '週間', 'いっしゅうかん'],
    ['二', '人', 'ふたり'],
    ['九百万', '人', 'きゅうひゃくまんにん'],
    ['二十', '歳', 'はたち'],
    ['八', '歳', 'はっさい'],
    ['四', '月', 'しがつ'],
    ['五', 'つ', 'いつつ'],
    ['何', '本', 'なんぼん'],
    ['何', '日', 'なんにち']
  ])('reads %s%s as %s', (number, counter, reading) => {
    expect(counterReading(number, counter)).toBe(reading)
  })

  it('has no reading for ten things counted with つ', () => {
    expect(counterReading('十', 'つ')).toBeNull()
  })
})

describe('withCounterReadings', () => {
  it('reads a number and counter the annotator split as one word', () => {
    expect(withCounterReadings([{ t: '四', r: 'し' }, { t: '時', r: 'じ' }, { t: 'に' }, { t: '起', r: 'お' }, { t: 'きる' }]))
      .toEqual([{ t: '四時', r: 'よじ' }, { t: 'に' }, { t: '起', r: 'お' }, { t: 'きる' }])
  })

  it('cuts a pair out of a plain segment', () => {
    expect(withCounterReadings([{ t: 'ペンを' }, { t: '六本' }, { t: 'ください' }]))
      .toEqual([{ t: 'ペンを' }, { t: '六本', r: 'ろっぽん' }, { t: 'ください' }])
  })

  it('leaves a pair alone inside a longer word already read whole', () => {
    const segments = [{ t: '一日中', r: 'いちにちじゅう' }]
    expect(withCounterReadings(segments)).toEqual(segments)
  })

  it('leaves 二人称 and 何人 alone', () => {
    expect(withCounterReadings([{ t: '二人称', r: 'ににんしょう' }])).toEqual([{ t: '二人称', r: 'ににんしょう' }])
    expect(withCounterReadings([{ t: '何人', r: 'なんぴと' }])).toEqual([{ t: '何人', r: 'なんぴと' }])
  })

  it('reads round hundreds and thousands with their sound changes', () => {
    expect(counterReading('百', '本')).toBe('ひゃっぽん')
    expect(counterReading('三百', '本')).toBe('さんびゃっぽん')
    expect(counterReading('百', '歳')).toBe('ひゃくさい')
    expect(counterReading('千', '本')).toBe('せんぼん')
    expect(counterReading('一万', '円')).toBe('いちまんえん')
  })

  it('reads days past ten that end in 7 or 9 with しち and く', () => {
    expect(counterReading('十七', '日')).toBe('じゅうしちにち')
    expect(counterReading('二十九', '日')).toBe('にじゅうくにち')
    expect(counterReading('二十七', '日間')).toBe('にじゅうしちにちかん')
  })

  it('leaves 何時 alone where it is read いつ', () => {
    expect(withCounterReadings([{ t: '何時', r: 'いつ' }, { t: 'も' }])).toEqual([{ t: '何時', r: 'いつ' }, { t: 'も' }])
    expect(withCounterReadings([{ t: '何', r: 'なに' }, { t: '時', r: 'とき' }])).toEqual([{ t: '何時', r: 'なんじ' }])
  })

  it('leaves 十分 alone where it means "enough"', () => {
    expect(withCounterReadings([{ t: '十分', r: 'じゅうぶん' }, { t: 'だ' }])).toEqual([{ t: '十分', r: 'じゅうぶん' }, { t: 'だ' }])
    expect(withCounterReadings([{ t: '歩', r: 'ある' }, { t: 'いて' }, { t: '十分', r: 'じゅうぶん' }, { t: 'です' }]))
      .toEqual([{ t: '歩', r: 'ある' }, { t: 'いて' }, { t: '十分', r: 'じゅっぷん' }, { t: 'です' }])
  })

  it('reads a wrongly written 一十二番 as written', () => {
    const segments = [{ t: '一', r: 'いち' }, { t: '十', r: 'じゅう' }, { t: '二', r: 'に' }, { t: '番', r: 'ばん' }]
    expect(withCounterReadings(segments)).toEqual(segments)
  })

  it('changes nothing that already reads right', () => {
    const segments = [{ t: '三日', r: 'みっか' }, { t: 'かかる' }]
    expect(withCounterReadings(segments)).toEqual(segments)
  })
})
