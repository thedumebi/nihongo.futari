<script setup lang="ts">
import type { AchievementView } from '@nihongo/shared/types'

import { Award, Lock } from 'lucide-vue-next'
import { computed } from 'vue'

import { ACHIEVEMENT_ICONS, ACHIEVEMENT_TINTS } from '@/constants/achievements'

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
/** Its own icon, earned or not: a locked badge shows what it will be, greyed, with a lock beside it. */
const icon = computed(() => ACHIEVEMENT_ICONS[props.achievement.icon] ?? Award)
const tint = computed(() => ACHIEVEMENT_TINTS[props.achievement.category] ?? ACHIEVEMENT_TINTS.milestone)
const percent = computed(() => Math.min(100, Math.round(props.achievement.progress / Math.max(1, props.achievement.threshold) * 100)))
</script>

<template>
  <div class="flex h-full items-center gap-4 rounded-2xl border border-[var(--color-border)] p-4 sm:flex-col sm:gap-0 sm:text-center">
    <span
      class="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
      :class="earned ? tint : 'bg-[var(--color-surface)] text-[var(--color-muted)]'"
    >
      <component :is="icon" class="h-7 w-7" :class="earned ? '' : 'opacity-50'" />
      <span
        v-if="!earned"
        class="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-locked)] text-[var(--color-muted)]"
        aria-label="Locked"
      >
        <Lock class="h-2.5 w-2.5" :stroke-width="3" />
      </span>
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
