import type { AnswerScript } from '@nihongo/shared/constants'
import type { AnswerMode, StudyQueueItem } from '@nihongo/shared/types'

import { useLocalStorage } from '@vueuse/core'

/**
 * "Pick instead of typing": a typed question shows options to tap instead.
 *
 * Typing Japanese on a phone is its own skill, and some days it is the wrong
 * one to practise. With this on, a question that would ask for typing offers
 * four options, or a dictation offers its words to put in order. The pick is
 * graded as the typed answer would be, by the same grader, so a right pick
 * counts fully. On this device, like the sound settings.
 */
export const pickInsteadOfTyping = useLocalStorage('go-pick-instead-of-typing', false)

/** How a typed question should be answered right now, given the setting. */
export function answerModeFor(question: Pick<StudyQueueItem, 'inputMode' | 'typedChoices'> | undefined): AnswerMode {
  if (!question || question.inputMode !== 'text' || !pickInsteadOfTyping.value || !question.typedChoices)
    return 'type'
  return question.typedChoices.kind
}

/**
 * The question's instruction, worded for how it is being answered: "Type the
 * reading" over four options to tap would be telling the reader to do
 * something the screen does not let them do.
 */
export function instructionFor(instruction: string, mode: AnswerMode): string {
  if (mode === 'tiles')
    return instruction.replace(/type what you hear/i, 'put what you hear in order')
  if (mode === 'pick')
    return instruction.replace(/^Type\b/, 'Choose').replace(/type what you hear/i, 'choose what you hear')
  return instruction
}

/**
 * The cue over the answer, for how it is being answered: "Answer in hiragana"
 * and "Romaji works too" over four options to tap would ask for typing the
 * screen does not offer.
 */
export function scriptFor(script: AnswerScript, mode: AnswerMode): AnswerScript {
  if (mode === 'pick')
    return 'choose'
  if (mode === 'tiles')
    return 'order'
  return script
}
