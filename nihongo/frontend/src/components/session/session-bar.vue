<script setup lang="ts">
import { Eye, EyeOff, Settings, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

import SessionSettings from '@/components/session/session-settings.vue'
import { ROUTES } from '@/constants'

/**
 * The top of a session: close, how far through, and the reading aid.
 *
 * The bar is green, and warms to rose as a run of right answers builds,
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

// ============ Constants ============
/** Right answers in a row before the bar starts to warm. */
const WARM_AT = 3
/** …and by when it is fully rose. */
const HOT_AT = 8

// ============ Computed Properties ============
const fill = computed(() => {
  const heat = Math.max(0, Math.min(1, (props.combo - WARM_AT) / (HOT_AT - WARM_AT)))
  if (props.combo < WARM_AT)
    return 'var(--color-success)'
  return `linear-gradient(90deg, color-mix(in srgb, var(--color-success) ${Math.round((1 - heat) * 100)}%, var(--color-streak)), var(--color-streak))`
})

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
      <div
        class="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--color-surface)]"
        role="progressbar"
        :aria-valuenow="Math.round(progress * 100)"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          class="h-full rounded-full transition-[width] duration-500 ease-out"
          :style="{ width: `${Math.max(3, Math.round(progress * 100))}%`, background: fill }"
        />
      </div>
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
