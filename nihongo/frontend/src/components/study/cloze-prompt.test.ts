import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useFurigana } from '@/composables/use-furigana'

import ClozePrompt from './cloze-prompt.vue'

vi.mock('@/api/client', () => ({ default: { get: vi.fn(), patch: vi.fn() } }))
vi.mock('@/api/settings', () => ({ getStudySettings: vi.fn() }))

function blank(revealed: boolean) {
  return mount(ClozePrompt, {
    props: {
      before: 'あれは',
      after: 'ですか',
      beforeTokens: [],
      afterTokens: [],
      beforeSegments: [{ t: 'あれは' }],
      afterSegments: [{ t: 'ですか' }],
      answer: '何',
      readings: { 何: [{ t: '何', r: 'なん' }] },
      revealed,
      mode: 'kana',
      selectedBefore: null,
      selectedAfter: null
    }
  }).text().replace(/\s+/g, '')
}

describe('clozePrompt', () => {
  beforeEach(() => {
    localStorage.clear()
    useFurigana().mode.value = 'kana'
  })

  it('fills the blank in the reader\'s own script, and only once the answer is out', () => {
    expect(blank(false)).toBe('あれはですか')
    expect(blank(true)).toBe('あれはなんですか')
  })
})
