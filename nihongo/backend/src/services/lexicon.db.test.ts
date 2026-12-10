import { annotate } from '@nihongo/shared/lib'
import { describe, expect, it } from 'vitest'

import { getLexicon } from './lexicon.service.js'

describe('getLexicon', () => {
  it('reads a spelling as its common word, not a rarer homograph', async () => {
    const lexicon = await getLexicon('ja')
    expect(lexicon.words.get('店')).toBe('みせ')
    expect(lexicon.words.get('好き')).toBe('すき')
  })

  it('gives grammar prose the usual reading', async () => {
    const segments = annotate('この店が好きです', await getLexicon('ja'))
    expect(segments.filter(s => s.r)).toEqual([{ t: '店', r: 'みせ' }, { t: '好', r: 'す' }])
  })
})
