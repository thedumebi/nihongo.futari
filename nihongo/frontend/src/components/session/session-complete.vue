<script setup lang="ts">
import { Sparkles } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'

import cheer from '@/assets/scenes/cheer.svg'
import steady from '@/assets/scenes/steady.svg'

/**
 * The end of a lesson, a checkpoint or a review: a drawing, a word for how it
 * went, the score and the XP it earned, counted up, and one button on.
 */
interface Props {
  right: number
  total: number
  /** XP this earned. Null when it is not known (sent offline, say). */
  xp?: number | null
  /** Said under the score: what happens to what was missed. */
  note?: string
  continueLabel?: string
}

const props = withDefaults(defineProps<Props>(), { xp: null, note: undefined, continueLabel: 'Continue' })

const emit = defineEmits<{ continue: [] }>()

// ============ Reactive State ============
const shownRight = ref(0)
const shownXp = ref(0)

// ============ Computed Properties ============
const ratio = computed(() => props.total === 0 ? 1 : props.right / props.total)
const headline = computed(() => {
  if (ratio.value === 1)
    return 'Congrats! That was perfect.'
  if (ratio.value >= 0.8)
    return 'Great work!'
  if (ratio.value >= 0.5)
    return 'Nice effort. Keep going.'
  return 'Done. Every miss comes back to practise.'
})
const art = computed(() => ratio.value >= 0.8 ? cheer : steady)

// ============ Lifecycle Hooks ============
/** Count up, the score first and then the XP, so each lands in turn. */
onMounted(() => {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    shownRight.value = props.right
    shownXp.value = props.xp ?? 0
    return
  }
  const steps = 20
  let i = 0
  const tick = setInterval(() => {
    i += 1
    shownRight.value = Math.round(props.right * Math.min(1, i / steps))
    shownXp.value = Math.round((props.xp ?? 0) * Math.max(0, Math.min(1, (i - steps / 2) / steps)))
    if (i >= steps * 1.5)
      clearInterval(tick)
  }, 40)
})
</script>

<template>
  <div class="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
    <div class="flex flex-1 flex-col items-center justify-center text-center">
      <img :src="art" alt="" class="pop-in h-44 w-44">
      <h1 class="mt-6 text-2xl font-bold">
        {{ headline }}
      </h1>
      <div class="mt-8 flex gap-14">
        <div>
          <p class="text-sm text-[var(--color-muted)]">
            Score
          </p>
          <p class="mt-1 text-3xl tabular-nums">
            {{ shownRight }}/{{ total }}
          </p>
        </div>
        <div v-if="xp !== null">
          <p class="text-sm text-[var(--color-muted)]">
            XP earned
          </p>
          <p class="mt-1 flex items-center justify-center gap-1 text-3xl tabular-nums">
            {{ shownXp }}<Sparkles class="h-5 w-5 text-[var(--color-xp)]" />
          </p>
        </div>
      </div>
      <p v-if="note" class="mx-auto mt-6 max-w-sm text-sm text-[var(--color-muted)]">
        {{ note }}
      </p>
      <slot />
    </div>
    <button type="button" class="btn btn-primary btn-block" @click="emit('continue')">
      {{ continueLabel }}
    </button>
  </div>
</template>

<style scoped>
.pop-in {
  animation: pop-in 420ms cubic-bezier(0.2, 1.4, 0.4, 1);
}

@keyframes pop-in {
  from {
    transform: scale(0.6);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pop-in {
    animation: none;
  }
}
</style>
