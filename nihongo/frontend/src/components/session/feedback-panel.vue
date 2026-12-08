<script setup lang="ts">
import { Check, Mic, X } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted } from 'vue'

/**
 * What an answer got: a card that comes up in the middle of the screen once
 * it is checked, over the choices, which fade behind it.
 *
 * A pane of the same glass as the tab bar. Its header is tinted with the
 * verdict: go's blue with a tick for right, its clay complement with a cross
 * for not quite. Below come the answer and why, then one button to go on,
 * tinted to match; Enter does the same on a keyboard. It floats in the middle,
 * inset from the sides, so the answer stays where the eye already is.
 *
 * Every answer in the app comes up here: a lesson's questions, a review card
 * (whose ratings fill the `actions` slot), the games, a conversation's
 * replies, and a spoken answer. That last has no verdict yet: the learner
 * hears the answer and grades themselves. There `correct` is null, so the
 * header is a neutral grey with a mic (what is judged is what they said), and
 * the self-check fills the `actions` slot.
 */
interface Props {
  /** Right, not quite, or null for an answer the learner grades themselves. */
  correct: boolean | null
  /** The header's word. Defaults to "Correct" / "Not quite" / "How did you do?". */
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

// ============ Constants ============
const VERDICTS = {
  right: { color: 'var(--color-correct)', icon: Check, title: 'Correct', strokeWidth: 3 },
  wrong: { color: 'var(--color-incorrect)', icon: X, title: 'Not quite', strokeWidth: 3 },
  self: { color: 'var(--color-muted)', icon: Mic, title: 'How did you do?', strokeWidth: 2.25 }
} as const

// ============ Computed Properties ============
const verdict = computed(() => VERDICTS[props.correct === null ? 'self' : props.correct ? 'right' : 'wrong'])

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
  <div class="feedback-veil fixed inset-0 z-40 flex items-center justify-center px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]" @click.stop>
    <div
      class="feedback-pop liquid-glass liquid-glass-dense w-full max-w-md overflow-hidden rounded-[1.75rem]"
      :style="{ '--verdict': verdict.color }"
      role="status"
      aria-live="polite"
    >
      <p
        class="feedback-tint flex items-center gap-2.5 px-5 py-3.5 font-semibold"
      >
        <span
          class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--btn-text)]"
          style="background: var(--verdict)"
          aria-hidden="true"
        >
          <component :is="verdict.icon" class="h-4 w-4" :stroke-width="verdict.strokeWidth" />
        </span>
        {{ title ?? verdict.title }}
      </p>
      <div v-if="$slots.default" class="max-h-[40dvh] overflow-y-auto px-5 pt-3 text-[var(--color-text)]">
        <slot />
      </div>
      <div class="px-5 pt-4 pb-5">
        <!-- In place of the one button: a review's ratings, say. -->
        <slot name="actions">
          <!-- Sized to its word and centred, not stretched across the card. -->
          <div class="flex justify-center">
            <button
              type="button"
              class="btn btn-primary min-w-40 px-10"
              @click="emit('continue')"
            >
              {{ continueLabel }}
            </button>
          </div>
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
  /* What is behind fades and softens, so the glass card is the one sharp thing. */
  background-color: color-mix(in srgb, var(--color-bg) 40%, transparent);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  animation: feedback-fade 160ms ease-out;
}

/* The verdict's colour, set on the card: the header is tinted with it, and the
 * way on (Continue, or a page's own primary button in the actions slot) is the
 * same tint and the same ink, so the card reads as one piece. */
.feedback-tint {
  background-color: color-mix(in srgb, var(--verdict) 16%, transparent);
  color: var(--verdict);
}

/* Outranks the dark theme's glass button rule, whatever order the sheets load in. */
.feedback-pop.liquid-glass :deep(.btn-primary) {
  border-color: color-mix(in srgb, var(--verdict) 30%, transparent);
  background: color-mix(in srgb, var(--verdict) 16%, transparent);
  color: var(--verdict);
}

.feedback-pop.liquid-glass :deep(.btn-primary:hover) {
  background: color-mix(in srgb, var(--verdict) 24%, transparent);
}

@media (prefers-reduced-transparency: reduce) {
  .feedback-veil {
    background-color: color-mix(in srgb, var(--color-bg) 70%, transparent);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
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
