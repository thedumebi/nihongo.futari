import type { WritingCharacter, WritingQueue } from '@nihongo/shared/types'

import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import WritingView from './writing.vue'

interface Pending { params: { levelCode?: string }, resolve: (q: WritingQueue) => void }
const pending: Pending[] = []

vi.mock('@/api/writing', () => ({
  getQueue: (params: Pending['params']) => new Promise<WritingQueue>((resolve) => {
    pending.push({ params, resolve })
  })
}))
vi.mock('@/composables/use-answer-streak', () => ({
  celebrationOpen: { value: false },
  useAnswerStreak: () => ({ recordAnswer: () => {}, releaseCelebration: async () => {} })
}))

function kanji(character: string): WritingCharacter {
  return { character, kind: 'kanji', viewBox: 109, label: character, readings: [], strokeCount: 1, strokes: [], row: null, variant: null }
}

function queue(chars: string[]): WritingQueue {
  return { items: chars.map(kanji), total: chars.length }
}

describe('writing', () => {
  it('keeps the N5 deck when the slower all-levels load lands after it', async () => {
    const wrapper = mount(WritingView, {
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          PageTour: true,
          Tooltip: { template: '<div><slot /></div>' },
          WritingCanvas: { template: '<div />', methods: { clear() {}, undo() {} } },
          Dropdown: { props: ['modelValue'], emits: ['update:modelValue'], template: '<button class="deck" @click="$emit(\'update:modelValue\', \'kanji\')" />' }
        }
      }
    })
    pending.shift()!.resolve(queue(['あ']))
    await flushPromises()

    await wrapper.find('button.deck').trigger('click')
    await flushPromises()
    const allLevels = pending.shift()!
    expect(allLevels.params.levelCode).toBeUndefined()

    await wrapper.findAll('button').find(b => b.text() === 'N5')!.trigger('click')
    await flushPromises()
    const n5 = pending.at(-1)!
    expect(n5.params.levelCode).toBe('N5')

    n5.resolve(queue(['一', '二']))
    await flushPromises()
    allLevels.resolve(queue(['一', '二', '動', '命']))
    await flushPromises()

    expect(wrapper.text()).toContain('1 / 2')
    expect(wrapper.text()).not.toContain('1 / 4')
  })
})
