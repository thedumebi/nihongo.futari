<script setup lang="ts">
import type { TextReadings } from '@nihongo/shared/types'

import JaText from '@/components/ja/ja-text.vue'

/**
 * Pick one of several answers.
 *
 * Extracted from `study.vue` so the lesson quiz can ask a multiple-choice
 * question without forking the study loop — bolting a second copy of this into
 * a new view is exactly how the grammar lesson ended up somewhere nobody would
 * find it.
 *
 * Deliberately dumb: it knows the options, which one is right, and what was
 * chosen. It does not know about cards, scheduling or what happens next, so
 * Study and Lessons can each decide that for themselves.
 */
defineProps<{
  options: string[]
  /** The correct option, revealed alongside the choice once answered. */
  correct: string
  /** What the reader picked, or '' before they have. */
  chosen: string
  /** After the answer is shown, every button locks and colours. */
  revealed: boolean
  /**
   * How to show an option, when that differs from the value it answers with —
   * a series reading is graded as キョウ but shown as きょう to a reader in
   * hiragana mode.
   */
  label?: (option: string) => string
  /**
   * How the options read. Without them (a kana card, whose options are the
   * kana it is asking about) an option is printed as it is.
   */
  readings?: TextReadings
}>()

defineEmits<{ (e: 'choose', option: string): void }>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <button
      v-for="option in options"
      :key="option"
      type="button"
      class="min-h-[3.25rem] rounded-xl border-2 bg-[var(--color-card)] px-4 py-3 text-center text-lg transition active:scale-[0.99]"
      :class="[
        !revealed ? 'border-[var(--color-border)] hover:border-[color-mix(in_srgb,var(--color-primary)_50%,transparent)]' : '',
        revealed && option === correct ? 'border-[var(--color-correct)] bg-[var(--color-correct-soft)] font-semibold text-[var(--color-text)]' : '',
        revealed && option === chosen && option !== correct ? 'border-[var(--color-incorrect)] bg-[var(--color-incorrect-soft)] text-[var(--color-text)]' : '',
        revealed && option !== correct && option !== chosen ? 'border-[var(--color-border)] opacity-40' : '',
      ]"
      :disabled="revealed"
      @click="$emit('choose', option)"
    >
      <JaText v-if="readings && !label" :text="option" :readings="readings" />
      <template v-else>
        {{ label ? label(option) : option }}
      </template>
    </button>
  </div>
</template>
