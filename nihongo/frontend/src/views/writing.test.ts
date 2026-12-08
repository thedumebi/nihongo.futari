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

function kanji(character: string, strokes: WritingCharacter['strokes'] = []): WritingCharacter {
  return { character, kind: 'kanji', viewBox: 109, label: character, readings: [], strokeCount: strokes.length, strokes, row: null, variant: null }
}

function queue(chars: string[]): WritingQueue {
  return { items: chars.map(c => kanji(c)), total: chars.length }
}

/** Draws one left-to-right line across the middle when tapped. */
const CanvasStub = {
  emits: ['update:strokes'],
  methods: { clear() {}, undo() {} },
  template: `<button class="draw" @click="$emit('update:strokes', [Array.from({ length: 20 }, (_, i) => ({ x: 20 + i * 4, y: 40 }))])" />`
}

function mountWriting(Canvas: object = { template: '<div />', methods: { clear() {}, undo() {} } }) {
  return mount(WritingView, {
    global: {
      stubs: {
        AppShell: { template: '<div><slot /></div>' },
        PageTour: true,
        Tooltip: { template: '<div><slot /></div>' },
        WritingCanvas: Canvas,
        Dropdown: { props: ['modelValue'], emits: ['update:modelValue'], template: '<button class="deck" @click="$emit(\'update:modelValue\', \'kanji\')" />' }
      }
    }
  })
}

describe('writing', () => {
  it('shows a miss in the middle card, and Try again clears it for another go', async () => {
    pending.length = 0
    const wrapper = mountWriting(CanvasStub)
    // 二: two strokes; only one is drawn.
    pending.shift()!.resolve({
      items: [kanji('二', [
        { index: 0, path: 'M30,35 L80,35', kvgType: null },
        { index: 1, path: 'M20,75 L90,75', kvgType: null }
      ])],
      total: 1
    })
    await flushPromises()

    await wrapper.find('button.draw').trigger('click')
    await wrapper.findAll('button').find(b => b.text() === 'Check')!.trigger('click')

    const card = wrapper.find('[role="status"]')
    expect(card.text()).toContain('Not quite')
    expect(card.text()).toContain('1 of 2 strokes')

    await card.findAll('button').find(b => b.text() === 'Try again')!.trigger('click')
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
  })

  it('keeps the N5 deck when the slower all-levels load lands after it', async () => {
    pending.length = 0
    const wrapper = mountWriting()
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
