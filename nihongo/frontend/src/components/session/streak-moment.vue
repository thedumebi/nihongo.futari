<script setup lang="ts">
import type { StudySettings } from '@nihongo/shared/types'

import { goalProgressPercent, STREAK_GOAL_XP_PER_DAY } from '@nihongo/shared/lib'
import { computed, onMounted, ref } from 'vue'

import { getStudySettings } from '@/api/settings'
import StreakWeek from '@/components/progress/streak-week.vue'
import { ROUTES } from '@/constants'

/**
 * The first thing done today, said: "You are on a 3-day streak", over the
 * week so far with a flower on every day that counted.
 *
 * Shown once a day, straight after the session that kept the streak, because
 * that is when it means something.
 */
interface Props {
  streak: number
}

const props = defineProps<Props>()

const emit = defineEmits<{ continue: [] }>()

// ============ Reactive State ============
/** The learner's streak goal: what this streak is counting towards. */
const goal = ref<StudySettings['streakGoal']>(null)
const goalRead = ref(false)

// ============ Computed Properties ============
/** Today is the day the goal was reached, and paid. */
const reached = computed(() => goal.value !== null && props.streak === goal.value)
const goalPercent = computed(() => goalProgressPercent(props.streak, goal.value))
const goalXp = computed(() => (goal.value ?? 0) * STREAK_GOAL_XP_PER_DAY)

// ============ Lifecycle Hooks ============
onMounted(async () => {
  try {
    goal.value = (await getStudySettings()).streakGoal
  } catch {
    // The moment still says the streak; it just cannot speak to a goal.
  } finally {
    goalRead.value = true
  }
})
</script>

<template>
  <div class="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
    <div class="flex flex-1 flex-col items-center justify-center text-center">
      <StreakWeek :streak="streak" bloom />
      <h1 class="mt-10 text-2xl font-bold">
        You are on a {{ streak }}-day streak
      </h1>
      <p class="mx-auto mt-4 max-w-sm text-[var(--color-muted)]">
        Extend your streak by studying every day: lessons, reviews, conversations and games all count.
      </p>

      <!-- The goal this streak is counting towards, reached today, or one to set. -->
      <div v-if="goalRead" class="mt-8 w-full max-w-sm">
        <template v-if="reached">
          <p class="text-lg font-bold text-[var(--color-success)]">
            {{ goal }}-day goal reached
          </p>
          <p class="mt-1 text-sm text-[var(--color-muted)]">
            +{{ goalXp }} XP.
            <router-link :to="ROUTES.STREAK" class="font-semibold text-[var(--color-primary)] underline underline-offset-4">
              Set a bigger goal
            </router-link>
          </p>
        </template>
        <template v-else-if="goal && streak < goal">
          <div class="flex justify-between text-sm">
            <span class="font-semibold">{{ goal }}-day goal</span>
            <span class="tabular-nums text-[var(--color-muted)]">{{ streak }} / {{ goal }}</span>
          </div>
          <div class="mt-2 h-2 overflow-hidden rounded-full bg-[var(--color-surface)]">
            <div class="h-full rounded-full bg-[var(--color-streak)]" :style="{ width: `${goalPercent}%` }" />
          </div>
        </template>
        <router-link v-else-if="!goal" :to="ROUTES.STREAK" class="text-sm font-semibold text-[var(--color-primary)] underline underline-offset-4">
          Set a streak goal
        </router-link>
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-block" @click="emit('continue')">
      Continue
    </button>
  </div>
</template>
