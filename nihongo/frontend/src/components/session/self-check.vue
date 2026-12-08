<script setup lang="ts">
import { Check, X } from 'lucide-vue-next'
import { ref } from 'vue'

/**
 * "Not quite" or "Got it": the learner's own verdict on something they said
 * out loud, where the app has no way to mark it.
 *
 * One glass track holding both, as a review's Hard, Good and Easy are held,
 * each in the colour of the verdict it gives. Neither is lit: there is no
 * suggestion to make, only an honest answer to give.
 *
 * It answers once. The page goes on after an await (a celebration may open
 * first), and the card stays up meanwhile; a second tap must not count the
 * prompt twice or skip the next one.
 */
const emit = defineEmits<{
  answer: [gotIt: boolean]
}>()

// ============ Constants ============
const CHOICES = [
  { gotIt: false, label: 'Not quite', icon: X, color: 'text-[var(--color-incorrect)]' },
  { gotIt: true, label: 'Got it', icon: Check, color: 'text-[var(--color-correct)]' }
] as const

// ============ Reactive State ============
const answered = ref(false)

// ============ Methods ============
function answer(gotIt: boolean) {
  if (answered.value)
    return
  answered.value = true
  emit('answer', gotIt)
}
</script>

<template>
  <div class="liquid-glass-track flex gap-1 rounded-full p-1.5">
    <button
      v-for="choice in CHOICES"
      :key="choice.label"
      type="button"
      class="liquid-glass-option flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-4 font-semibold"
      :class="choice.color"
      :disabled="answered"
      @click="answer(choice.gotIt)"
    >
      <component :is="choice.icon" class="h-4 w-4" :stroke-width="2.5" aria-hidden="true" />
      {{ choice.label }}
    </button>
  </div>
</template>
