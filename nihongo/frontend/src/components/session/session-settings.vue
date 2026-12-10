<script setup lang="ts">
import type { FURIGANA_MODES } from '@nihongo/shared/constants'

import { useLocalStorage } from '@vueuse/core'
import { Check } from 'lucide-vue-next'

import { updateStudySettings } from '@/api/settings'
import BottomSheet from '@/components/ui/bottom-sheet.vue'
import SwitchRow from '@/components/ui/switch-row.vue'
import { pickInsteadOfTyping } from '@/composables/use-answer-mode'
import { setStreakCelebrations, streakCelebrationsOn } from '@/composables/use-answer-streak'
import { chimesEnabled, playChime } from '@/composables/use-chime'
import { FURIGANA_MODE_LABELS, useFurigana } from '@/composables/use-furigana'
import { useToast } from '@/composables/use-toast'

/**
 * The gear in a session's bar: how the Japanese is written, and how the
 * session sounds and celebrates, changed without leaving the lesson.
 *
 * Every choice here is the same preference Settings holds, not a copy for
 * the session: reading mode syncs to the account as it always has, the rest
 * stay on this device. Change it here and Settings agrees.
 */
interface Props {
  open: boolean
  /** Lessons have English under their examples; a review does not. */
  showEnglishOption?: boolean
}

withDefaults(defineProps<Props>(), { showEnglishOption: false })

const emit = defineEmits<{ close: [] }>()

// ============ Composables ============
const toast = useToast()
const { mode } = useFurigana()

// ============ Reactive State ============
/** The same key the grammar lesson reads, so the switch here is that switch. */
const showEnglish = useLocalStorage('go-lesson-english', true)

/** Reading modes, kana first: the order a beginner moves through them. */
const READING_ORDER = ['kana', 'always', 'unknown-only', 'off', 'romaji'] as const satisfies readonly (typeof FURIGANA_MODES[number])[]

// ============ Methods ============
function setChimes(on: boolean) {
  chimesEnabled.value = on
  if (on)
    playChime(true)
}

async function setCelebrations(on: boolean) {
  const before = streakCelebrationsOn.value
  setStreakCelebrations(on)
  try {
    await updateStudySettings({ streakCelebrations: on })
  } catch {
    setStreakCelebrations(before)
    toast.error('Could not save that. Try again.')
  }
}
</script>

<template>
  <BottomSheet :open="open" label="Session settings" size="tall" @close="emit('close')">
    <div class="space-y-6 pb-4">
      <section>
        <h2 class="text-lg font-semibold">
          How Japanese is written
        </h2>
        <p class="mt-1 text-sm text-[var(--color-muted)]">
          Readings over kanji, everywhere in the app.
        </p>
        <div class="mt-3 divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
          <button
            v-for="option in READING_ORDER"
            :key="option"
            type="button"
            class="flex w-full items-center gap-3 p-4 text-left"
            :aria-pressed="mode === option"
            @click="mode = option"
          >
            <span class="min-w-0 flex-1">
              <span class="block font-semibold">{{ FURIGANA_MODE_LABELS[option].label }}</span>
              <span class="mt-0.5 block text-sm text-[var(--color-muted)]">{{ FURIGANA_MODE_LABELS[option].description }}</span>
            </span>
            <span
              class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2"
              :class="mode === option ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--btn-text)]' : 'border-[var(--color-border)]'"
            >
              <Check v-if="mode === option" class="h-4 w-4" :stroke-width="3" />
            </span>
          </button>
        </div>
      </section>

      <section>
        <h2 class="text-lg font-semibold">
          This session
        </h2>
        <div class="mt-3 divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
          <SwitchRow
            v-if="showEnglishOption"
            v-model="showEnglish"
            title="English under examples"
            text="Turn it off to read the Japanese on its own first."
          />
          <SwitchRow
            v-model="pickInsteadOfTyping"
            title="Pick instead of typing"
            text="Questions that ask you to type show four options instead, and a sentence you hear comes as words to put in order. A right pick counts the same."
          />
          <SwitchRow
            :model-value="chimesEnabled"
            title="Sound effects"
            text="A chime for a right answer, a softer one for a wrong one."
            @update:model-value="setChimes"
          />
          <SwitchRow
            :model-value="streakCelebrationsOn"
            title="Celebrations"
            text="A short congratulation at every 5 right in a row."
            @update:model-value="setCelebrations"
          />
        </div>
      </section>
    </div>
  </BottomSheet>
</template>
