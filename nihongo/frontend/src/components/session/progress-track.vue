<script setup lang="ts">
import { computed } from 'vue'

/**
 * How far through a session, as a bar, in go blue. Used by the lesson's bar
 * and the review's, so both fill the same way.
 *
 * It used to warm to rose over a run of right answers; a gradient across the
 * top of every question was more noise than reward.
 */
interface Props {
  /** 0 to 1. */
  progress: number
}

const props = defineProps<Props>()

// ============ Computed Properties ============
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
      class="h-full rounded-full bg-[var(--color-success)] transition-[width] duration-500 ease-out"
      :style="{ width: `${Math.max(3, percent)}%` }"
    />
  </div>
</template>
