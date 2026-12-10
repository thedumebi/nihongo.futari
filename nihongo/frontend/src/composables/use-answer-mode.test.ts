import { afterEach, describe, expect, it } from 'vitest'

import { answerModeFor, instructionFor, pickInsteadOfTyping } from './use-answer-mode'

const typed = { inputMode: 'text', typedChoices: { kind: 'pick' as const, options: ['a', 'i', 'u', 'e'] } }
const dictation = { inputMode: 'text', typedChoices: { kind: 'tiles' as const, tiles: ['に', '家'] } }

describe('answerModeFor', () => {
  afterEach(() => {
    pickInsteadOfTyping.value = false
  })

  it('types when the setting is off, whatever the question offers', () => {
    expect(answerModeFor(typed)).toBe('type')
  })

  it('picks or builds when the setting is on and the question offers it', () => {
    pickInsteadOfTyping.value = true
    expect(answerModeFor(typed)).toBe('pick')
    expect(answerModeFor(dictation)).toBe('tiles')
  })

  it('still types a question that came with no options', () => {
    pickInsteadOfTyping.value = true
    expect(answerModeFor({ inputMode: 'text', typedChoices: null })).toBe('type')
    expect(answerModeFor({ inputMode: 'choice', typedChoices: null })).toBe('type')
  })
})

describe('instructionFor', () => {
  it('words the instruction for the way it is answered', () => {
    expect(instructionFor('Type the sound in romaji', 'pick')).toBe('Choose the sound in romaji')
    expect(instructionFor('Listen, and type what you hear', 'tiles')).toBe('Listen, and put what you hear in order')
    expect(instructionFor('Type the sound in romaji', 'type')).toBe('Type the sound in romaji')
  })
})
