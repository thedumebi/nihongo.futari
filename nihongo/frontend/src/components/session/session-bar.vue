<script setup lang="ts">
import { Eye, EyeOff, Settings, X } from 'lucide-vue-next'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import ProgressTrack from '@/components/session/progress-track.vue'
import SessionSettings from '@/components/session/session-settings.vue'
import { ROUTES } from '@/constants'

/**
 * The top of a session: close, how far through, and the reading aid.
 *
 * The bar is go blue, and warms to rose as a run of right answers builds,
 * so a streak of correct answers is felt without a number. The eye toggles
 * furigana on and off for the session, where the page offers it; the gear
 * opens the session's settings (how Japanese is written, sound,
 * celebrations) without leaving it.
 */
interface Props {
  /** 0 to 1. */
  progress: number
  /** Right answers in a row. */
  combo?: number
  /** Where close goes when there is no history to return through. */
  closeTo?: string
  /** Show the furigana switch, and whether readings are showing. */
  furigana?: boolean | null
  /** Offer the "English under examples" switch in the settings: lessons have it. */
  englishOption?: boolean
}

const props = withDefaults(defineProps<Props>(), { combo: 0, closeTo: ROUTES.TODAY, furigana: null, englishOption: false })

const emit = defineEmits<{ toggleFurigana: [] }>()

// ============ Stores ============
const router = useRouter()

// ============ Reactive State ============
const settingsOpen = ref(false)

// ============ Methods ============
function close() {
  if (window.history.state?.back)
    router.back()
  else
    void router.push(props.closeTo)
}
</script>

<template>
  <div class="sticky top-0 z-20 bg-[var(--color-bg)]">
    <div class="mx-auto flex h-14 max-w-xl items-center gap-3 px-3">
      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-[var(--color-surface)]"
        aria-label="Close"
        @click="close"
      >
        <X class="h-6 w-6" :stroke-width="1.8" />
      </button>
      <ProgressTrack :progress="progress" :combo="combo" />
      <button
        v-if="furigana !== null"
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-[var(--color-surface)]"
        :aria-label="furigana ? 'Hide readings' : 'Show readings'"
        :aria-pressed="furigana"
        @click="emit('toggleFurigana')"
      >
        <component :is="furigana ? Eye : EyeOff" class="h-5 w-5" :stroke-width="1.8" />
      </button>
      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-[var(--color-surface)]"
        aria-label="Session settings"
        @click="settingsOpen = true"
      >
        <Settings class="h-5 w-5" :stroke-width="1.8" />
      </button>
    </div>
    <SessionSettings :open="settingsOpen" :show-english-option="englishOption" @close="settingsOpen = false" />
  </div>
</template>
