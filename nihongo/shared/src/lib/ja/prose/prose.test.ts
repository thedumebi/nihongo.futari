import { describe, expect, it } from 'vitest'

import { proseParagraphs, proseRunKey, scriptRuns, segmentsFrom, sliceSegments } from './index.js'

describe('scriptRuns', () => {
  it('cuts a text into its Japanese and the rest, with where each starts', () => {
    expect(scriptRuns('Say 何ですか, not 何')).toEqual([
      { ja: false, text: 'Say ', at: 0 },
      { ja: true, text: '何ですか', at: 4 },
      { ja: false, text: ', not ', at: 8 },
      { ja: true, text: '何', at: 14 }
    ])
  })

  it('spells the text out again', () => {
    const text = '〜時 (when) / 3時に **時** e.g. コーヒー'
    expect(scriptRuns(text).map(r => r.text).join('')).toBe(text)
  })
})

describe('proseRunKey', () => {
  it('tells the same word apart in two places and in two texts', () => {
    const keys = [proseRunKey('時 and 三時', 0), proseRunKey('時 and 三時', 7), proseRunKey('時', 0)]
    expect(new Set(keys).size).toBe(3)
  })
})

describe('proseParagraphs', () => {
  it('marks bold and gives every part its place in the whole text', () => {
    const text = 'One **食べる** here.\n\n**二** two'
    const parts = proseParagraphs(text)
    expect(parts.map(p => p.map(x => [x.text, x.bold]))).toEqual([
      [['One ', false], ['食べる', true], [' here.', false]],
      [['二', true], [' two', false]]
    ])
    for (const part of parts.flat())
      expect(text.slice(part.at, part.at + part.text.length)).toBe(part.text)
  })
})

describe('sliceSegments', () => {
  const segments = [{ t: 'at ' }, { t: '何番', r: 'なんばん' }, { t: 'ですか' }]

  it('keeps the readings inside the stretch', () => {
    expect(sliceSegments(segments, 3, 7)).toEqual([{ t: '何番', r: 'なんばん' }, { t: 'です' }])
  })

  it('drops a reading it would have to cut, rather than give half a word the whole of it', () => {
    expect(sliceSegments(segments, 4, 5)).toEqual([{ t: '番' }])
  })
})

describe('segmentsFrom', () => {
  const readings = {
    食べる: [{ t: '食', r: 'た' }, { t: 'べる' }],
    食べ物: [{ t: '食', r: 'た' }, { t: 'べ' }, { t: '物', r: 'もの' }],
    食べ: [{ t: '食', r: 'WRONG' }, { t: 'べ' }]
  }

  it('finds a known word inside a longer line', () => {
    expect(segmentsFrom('What does 食べる mean?', readings)).toEqual([
      { t: 'What does ' },
      { t: '食', r: 'た' },
      { t: 'べる' },
      { t: ' mean?' }
    ])
  })

  it('takes the longest word that fits, not the first part of it', () => {
    expect(segmentsFrom('食べ物', readings)).toBe(readings['食べ物'])
    expect(segmentsFrom('食べ物だ', readings).map(s => s.r ?? s.t).join('')).toBe('たべものだ')
  })

  it('gives back a text nothing covers, plain', () => {
    expect(segmentsFrom('何', readings)).toEqual([{ t: '何' }])
    expect(segmentsFrom('何', {})).toEqual([{ t: '何' }])
  })
})
