import type { FuriganaMode } from '@nihongo/shared/constants'
import type { FuriganaSegment, TextReadings } from '@nihongo/shared/types'

import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useFurigana } from '@/composables/use-furigana'

import JaText from './ja-text.vue'

vi.mock('@/api/client', () => ({ default: { get: vi.fn(), patch: vi.fn() } }))
vi.mock('@/api/settings', () => ({ getStudySettings: vi.fn() }))

interface Text { text: string, segments?: FuriganaSegment[], readings?: TextReadings }

/** What is printed, as [text, ruby over it] for ruby and plain strings beside it. */
function drawn(mode: FuriganaMode, props: Text) {
  useFurigana().mode.value = mode
  const wrapper = mount(JaText, { props })
  return {
    ruby: wrapper.findAll('ruby').map(r => [r.element.firstChild?.textContent, r.find('rt').text()]),
    text: wrapper.text()
  }
}

const nan = { text: '何 (what)', segments: [{ t: '何', r: 'なん' }, { t: ' (what)' }] }

describe('jaText', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('writes the kanji out in kana for someone on hiragana', () => {
    expect(drawn('kana', nan)).toEqual({ ruby: [], text: 'なん (what)' })
  })

  it('puts romaji over the kanji, and nothing over the English', () => {
    expect(drawn('romaji', nan).ruby).toEqual([['何', 'nan']])
  })

  it('romanises kana beside English without covering the English', () => {
    expect(drawn('romaji', { text: 'say です here' }).ruby).toEqual([['です', 'desu']])
  })

  it('says the particles as they are said', () => {
    expect(drawn('romaji', { text: 'は / を / へ' }).ruby).toEqual([['は', 'wa'], ['を', 'o'], ['へ', 'e']])
  })

  it('finds a word\'s reading from the card inside a longer line', () => {
    const readings = { 人: [{ t: '人', r: 'ひと' }] }
    expect(drawn('kana', { text: 'What is 人?', readings }).text).toBe('What is ひと?')
  })
})
