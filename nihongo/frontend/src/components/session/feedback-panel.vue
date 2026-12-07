<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

/**
 * What an answer got: a panel that rises from the bottom once it is checked.
 *
 * A green header for right, a red one for not quite, then the answer and why,
 * then one wide button to go on. The panel covers the bottom of the screen,
 * where the thumb already is, so going on is the same tap every time; Enter
 * does the same on a keyboard.
 */
interface Props {
  correct: boolean
  /** The header's word. Defaults to "Correct" / "Not quite". */
  title?: string
  continueLabel?: string
}

const props = withDefaults(defineProps<Props>(), { title: undefined, continueLabel: 'Continue' })

const emit = defineEmits<{ continue: [] }>()

// ============ Methods ============
function onKey(event: KeyboardEvent) {
  if (event.key === 'Enter' && !(event.target instanceof HTMLTextAreaElement)) {
    event.preventDefault()
    emit('continue')
  }
}

// ============ Lifecycle Hooks ============
// A tick later, so the Enter that submitted the answer is not also read as "go on".
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  timer = setTimeout(() => document.addEventListener('keydown', onKey), 0)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div class="feedback-rise fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:pl-3">
    <div
      class="mx-auto max-w-xl overflow-hidden rounded-2xl border bg-[var(--color-card)] shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
      :class="props.correct ? 'border-[var(--color-success)]' : 'border-[var(--color-danger)]'"
      role="status"
      aria-live="polite"
    >
      <p
        class="px-4 py-3 font-semibold text-[var(--btn-text)]"
        :class="props.correct ? 'bg-[var(--color-success)]' : 'bg-[var(--color-danger)]'"
      >
        {{ title ?? (props.correct ? 'Correct' : 'Not quite') }}
      </p>
      <div v-if="$slots.default" class="max-h-[40dvh] overflow-y-auto px-4 pt-3 text-[var(--color-text)]">
        <slot />
      </div>
      <div class="p-4">
        <button
          type="button"
          class="btn w-full"
          :class="props.correct ? 'btn-success' : 'btn-primary'"
          @click="emit('continue')"
        >
          {{ continueLabel }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.feedback-rise {
  animation: feedback-rise 220ms ease-out;
}

@keyframes feedback-rise {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .feedback-rise {
    animation: none;
  }
}
</style>
