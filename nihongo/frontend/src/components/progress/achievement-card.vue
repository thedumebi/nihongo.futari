<script setup lang="ts">
import type { AchievementView } from '@nihongo/shared/types'

import { Award, Lock } from 'lucide-vue-next'
import { computed } from 'vue'

/**
 * One achievement as a badge: a medallion, sand when earned and grey with a
 * lock until then, the title beside it (under it from `sm`, where badges sit
 * in columns), and how far along a locked one is.
 *
 * The one look for an achievement everywhere it appears (Profile's shelf,
 * Progress, the Achievements page), so a badge is recognised wherever it is
 * met. `compact` leaves out the description, for the shelf.
 */
interface Props {
  achievement: AchievementView
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), { compact: false })

// ============ Computed Properties ============
const earned = computed(() => Boolean(props.achievement.unlockedAt))
const percent = computed(() => Math.min(100, Math.round(props.achievement.progress / Math.max(1, props.achievement.threshold) * 100)))
</script>

<template>
  <div class="flex h-full items-center gap-4 rounded-2xl border border-[var(--color-border)] p-4 sm:flex-col sm:gap-0 sm:text-center">
    <span
      class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
      :class="earned ? 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]' : 'bg-[var(--color-surface)] text-[var(--color-muted)]'"
    >
      <component :is="earned ? Award : Lock" class="h-7 w-7" />
    </span>
    <span class="flex min-w-0 flex-1 flex-col sm:mt-2 sm:w-full sm:items-center">
      <span class="text-sm font-semibold leading-tight">{{ achievement.title }}</span>
      <span v-if="!compact" class="mt-1 text-xs text-[var(--color-muted)]">{{ achievement.description }}</span>
      <template v-if="!earned">
        <span class="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface)]">
          <span class="block h-full rounded-full bg-[var(--color-sun)]" :style="{ width: `${percent}%` }" />
        </span>
        <span class="mt-1 text-xs tabular-nums text-[var(--color-muted)]">{{ achievement.progress }} / {{ achievement.threshold }}</span>
      </template>
    </span>
  </div>
</template>
