<script setup lang="ts">
import { computed } from 'vue'

/**
 * How far through a session, as a bar.
 *
 * Go blue, warming to rose as a run of right answers builds, so a streak of
 * correct answers is felt without a number. Used by the lesson's bar and
 * the review's, so both fill and warm the same way.
 */
interface Props {
  /** 0 to 1. */
  progress: number
  /** Right answers in a row. */
  combo?: number
}

const props = withDefaults(defineProps<Props>(), { combo: 0 })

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
const percent = computed(() => Math.round(Math.max(0, Math.min(1, props.progress)) * 100))
</script>

<template>
  <div
    class="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--color-surface)]"
    role="progressbar"
    :aria-valuenow="percent"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      class="h-full rounded-full transition-[width] duration-500 ease-out"
      :style="{ width: `${Math.max(3, percent)}%`, background: fill }"
    />
  </div>
</template>
