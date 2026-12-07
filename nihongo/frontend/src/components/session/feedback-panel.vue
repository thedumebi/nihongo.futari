<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

/**
 * What an answer got: a card that comes up in the middle of the screen once
 * it is checked, over the choices, which fade behind it.
 *
 * A green header for right, a red one for not quite, then the answer and why,
 * then one wide button to go on; Enter does the same on a keyboard. It sat
 * along the bottom edge before, like a sheet; floating it in the middle, inset
 * from the sides, keeps the answer where the eye already is (the question),
 * which is how Bunpo places it.
 *
 * Every answer in the app comes up here: a lesson's questions, a review card
 * (whose ratings fill the `actions` slot) and the games.
 */
interface Props {
  correct: boolean
  /** The header's word. Defaults to "Correct" / "Not quite". */
  title?: string
  continueLabel?: string
  /**
   * Whether Enter goes on. Off where the page already reads its own keys
   * (a review, where Enter picks a rating), so one key press is not two.
   */
  enterContinues?: boolean
}

const props = withDefaults(defineProps<Props>(), { title: undefined, continueLabel: 'Continue', enterContinues: true })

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
  if (props.enterContinues)
    timer = setTimeout(() => document.addEventListener('keydown', onKey), 0)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <!-- The veil fades what is behind the card and swallows taps, so a stray
       touch on a faded choice cannot land; Continue is the way on. The click
       stops here too: the card is fixed, but in the page it sits inside the
       question, and a review's question opens its picture on any tap. -->
  <div class="feedback-veil fixed inset-0 z-40 flex items-center justify-center bg-[color-mix(in_srgb,var(--color-bg)_55%,transparent)] px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]" @click.stop>
    <div
      class="feedback-pop w-full max-w-md overflow-hidden rounded-2xl border bg-[var(--color-card)] shadow-[0_12px_40px_rgba(0,0,0,0.18)]"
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
        <!-- In place of the one button: a review's ratings, say. -->
        <slot name="actions">
          <button
            type="button"
            class="btn w-full"
            :class="props.correct ? 'btn-success' : 'btn-primary'"
            @click="emit('continue')"
          >
            {{ continueLabel }}
          </button>
        </slot>
        <p v-if="$slots.hint" class="mt-2 text-center text-xs text-[var(--color-muted)]">
          <slot name="hint" />
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.feedback-veil {
  animation: feedback-fade 160ms ease-out;
}

.feedback-pop {
  animation: feedback-pop 200ms ease-out;
}

@keyframes feedback-fade {
  from {
    opacity: 0;
  }
}

@keyframes feedback-pop {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.97);
  }
}

@media (prefers-reduced-motion: reduce) {
  .feedback-veil,
  .feedback-pop {
    animation: none;
  }
}
</style>
