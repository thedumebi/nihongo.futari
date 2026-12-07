<script setup lang="ts">
import type { StreakCalendar, StreakGoal, StudySettings } from '@nihongo/shared/types'

import { STREAK_GOALS } from '@nihongo/shared/constants'
import { FREEZE_CAP, FREEZE_EARN_EVERY, goalProgressPercent, STREAK_GOAL_XP_PER_DAY } from '@nihongo/shared/lib'
import { Flower2 } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed, onMounted, ref } from 'vue'

import { getStreakCalendar } from '@/api/progress'
import { getStudySettings, updateStudySettings } from '@/api/settings'
import AppShell from '@/components/layout/app-shell.vue'
import StreakCalendarView from '@/components/progress/streak-calendar.vue'
import StreakDayDetail from '@/components/progress/streak-day-detail.vue'
import StreakWeek from '@/components/progress/streak-week.vue'
import Tooltip from '@/components/ui/tooltip.vue'
import { useToast } from '@/composables/use-toast'
import { useLanguageStore } from '@/store/language'

/**
 * The streak, and a month-by-month calendar of what was done each day. Tap a
 * day to see it: the reviews, the lessons and sessions, and whether a freeze
 * covered it.
 */

// ============ Stores ============
const lang = useLanguageStore()

// ============ Composables ============
const toast = useToast()

// ============ Constants ============
const GOAL_LABELS: Record<StreakGoal, string> = { 3: 'Basic', 7: 'Good', 14: 'Great' }
const GOALS = STREAK_GOALS.map(days => ({ days, label: GOAL_LABELS[days] }))

// ============ Reactive State ============
/** The streak goal, or null for none; read with the settings. */
const goal = ref<StudySettings['streakGoal']>(null)
const savingGoal = ref(false)
/** The goal buttons wait for the saved goal, so a tap never races the read. */
const goalReady = ref(false)
const goalFailed = ref(false)
/** Months already read, so paging back and forth asks once each. */
const months = ref(new Map<string, StreakCalendar>())
const month = ref<string | null>(null)
const selected = ref<string | null>(null)
const loading = ref(true)
const failed = ref(false)
/** The month last asked for, so a failed load can be tried again. */
const asked = ref<string | undefined>(undefined)

const freezeTip = `A freeze covers a day you miss, so your streak carries on. You earn one for every ${FREEZE_EARN_EVERY} days you study, and hold ${FREEZE_CAP} at most. Miss more days in a row than you have freezes and the streak starts again.`

// ============ Computed Properties ============
const shown = computed(() => (month.value ? months.value.get(month.value) : undefined) ?? null)
/** The latest read, for the numbers at the top: they are about today, whichever month is open. */
const latest = computed(() => [...months.value.values()].at(-1) ?? null)
const today = computed(() => latest.value?.today ?? '')
const selectedDay = computed(() => shown.value?.days.find(d => d.date === selected.value) ?? null)
const canGoBack = computed(() => {
  const firstDay = latest.value?.firstDay
  return Boolean(month.value && firstDay && firstDay.slice(0, 7) < month.value)
})
/** Whether today already counts: before it does, the streak ends yesterday. */
const studiedToday = computed(() => {
  const l = latest.value
  return Boolean(l?.days.some(d => d.date === l.today && d.studied))
})
const goalLine = computed(() => {
  const g = goal.value
  const n = latest.value?.currentStreak ?? 0
  if (!g && n >= Math.max(...STREAK_GOALS))
    return 'Your streak is past every goal. Keep it going.'
  if (!g)
    return 'Pick a goal. Your reminders count down to it, and reaching it earns bonus XP.'
  if (n >= g)
    return `Goal reached. Set a bigger one, or keep going past ${g}.`
  const left = g - n
  return `${left} more ${left === 1 ? 'day' : 'days'} to reach it, for +${g * STREAK_GOAL_XP_PER_DAY} XP. Reminders count down with you.`
})
/** A line under the number: what today means for the streak. */
const streakLine = computed(() => {
  const l = latest.value
  if (!l)
    return ''
  if (l.currentStreak === 0)
    return 'Study today to start a new streak.'
  if (studiedToday.value)
    return l.currentStreak === l.longestStreak ? 'Today counts. This is your longest streak yet.' : 'Today counts. Come back tomorrow to keep it going.'
  return 'Study today to keep it going.'
})
const canGoForward = computed(() => Boolean(month.value && today.value && month.value < today.value.slice(0, 7)))

// ============ Lifecycle Hooks ============
onMounted(() => {
  void load()
  getStudySettings().then((settings) => {
    goal.value = settings.streakGoal
    goalReady.value = true
  }).catch(() => {
    // Without the saved goal, choosing one could silently replace it: say so
    // and leave the buttons off rather than show an empty choice.
    goalFailed.value = true
  })
})

// ============ Methods ============
async function load(target?: string) {
  asked.value = target
  failed.value = false
  if (target && months.value.has(target)) {
    open(target)
    return
  }
  loading.value = true
  try {
    const calendar = await getStreakCalendar(target, lang.code)
    months.value.set(calendar.month, calendar)
    open(calendar.month)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

/** Show a month, keeping the selection inside it: today in this month, else its last day so far. */
function open(target: string) {
  month.value = target
  if (selected.value?.startsWith(target))
    return
  const end = DateTime.fromISO(`${target}-01`).endOf('month').toISODate()!
  selected.value = today.value.startsWith(target) ? today.value : end
}

/**
 * A goal the streak is already past, and not the one chosen: a goal is
 * something to reach, so it is offered only while it is still ahead.
 */
function passed(days: StreakGoal): boolean {
  return goal.value !== days && (latest.value?.currentStreak ?? 0) >= days
}

/** Choose a goal, or tap the chosen one again to clear it. Shown at once, put back if the save fails. */
async function chooseGoal(days: StreakGoal) {
  if (savingGoal.value || !goalReady.value || passed(days))
    return
  const before = goal.value
  const next = before === days ? null : days
  goal.value = next
  savingGoal.value = true
  try {
    await updateStudySettings({ streakGoal: next })
  } catch {
    goal.value = before
    toast.error('Could not save your goal. Try again.')
  } finally {
    savingGoal.value = false
  }
}

function step(by: number) {
  if (month.value)
    void load(DateTime.fromISO(`${month.value}-01`).plus({ months: by }).toFormat('yyyy-MM'))
}
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-xl px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-4">
      <h1 class="text-3xl font-semibold">
        Streak
      </h1>

      <p v-if="loading && !latest" class="mt-8 text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="failed && !latest" class="mt-8 text-[var(--color-danger)]">
        Could not load your streak.
        <button type="button" class="ml-1 underline underline-offset-4" @click="load(asked)">
          Try again
        </button>
      </p>

      <template v-else-if="latest">
        <!-- The streak first: the week so far with a flower on every day it
             covers, and the count said in words, as the moment after a session
             says it. The card is the app's own navy with the streak's rose set
             behind it as a solid offset shadow. -->
        <section class="mt-4 mb-2 mr-2 rounded-3xl bg-[var(--color-primary)] px-4 py-6 text-center text-[var(--btn-text)] shadow-[8px_8px_0_0_var(--color-streak)]">
          <StreakWeek :streak="latest.currentStreak" :today="latest.today" :includes-today="studiedToday" inverse />
          <p class="mt-5 text-2xl font-bold">
            You are on a {{ latest.currentStreak }}-day streak
          </p>
          <p class="mx-auto mt-2 max-w-xs text-sm opacity-90">
            {{ streakLine }}
          </p>
        </section>

        <!-- A goal to aim the streak at, and how far along it is. -->
        <section class="mt-6 rounded-2xl border border-[var(--color-border)] p-4">
          <div class="flex items-baseline justify-between">
            <h2 class="font-semibold">
              Streak goal
            </h2>
            <span v-if="goal" class="text-sm tabular-nums text-[var(--color-muted)]">{{ Math.min(latest.currentStreak, goal) }} / {{ goal }} days</span>
          </div>
          <p class="mt-1 text-sm" :class="goalFailed ? 'text-[var(--color-danger)]' : 'text-[var(--color-muted)]'">
            {{ goalFailed ? 'Could not load your goal. Reload the page to set one.' : goalLine }}
          </p>
          <div v-if="goal" class="mt-3 h-2 overflow-hidden rounded-full bg-[var(--color-surface)]">
            <div class="h-full rounded-full bg-[var(--color-streak)] transition-all" :style="{ width: `${goalProgressPercent(latest.currentStreak, goal)}%` }" />
          </div>
          <div class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Streak goal">
            <button
              v-for="g in GOALS"
              :key="g.days"
              type="button"
              role="radio"
              :aria-checked="goal === g.days"
              class="flex items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition sm:flex-col sm:items-start"
              :class="[goal === g.days ? 'border-[var(--color-primary)]' : 'border-[var(--color-border)]', passed(g.days) ? 'opacity-50' : '']"
              :disabled="savingGoal || !goalReady || passed(g.days)"
              @click="chooseGoal(g.days)"
            >
              <span class="font-semibold">{{ g.days }} days</span>
              <span class="text-sm text-[var(--color-muted)]">{{ passed(g.days) ? 'Already passed' : g.label }}</span>
            </button>
          </div>
        </section>

        <!-- The record, and the guards that carry a streak over a missed day. -->
        <section class="mt-3 rounded-2xl border border-[var(--color-border)] p-4">
          <div class="flex items-center justify-between">
            <h2 class="font-semibold">
              <Tooltip :content="freezeTip" position="bottom">
                <span class="underline decoration-dotted underline-offset-4">Streak guards</span>
              </Tooltip>
            </h2>
            <span class="text-sm tabular-nums text-[var(--color-muted)]">{{ latest.freezes }} of {{ FREEZE_CAP }}</span>
          </div>
          <div class="mt-3 flex gap-3">
            <span
              v-for="i in FREEZE_CAP"
              :key="i"
              class="flex h-12 w-12 items-center justify-center rounded-full"
              :class="i <= latest.freezes ? 'bg-[var(--color-cloud)] text-[var(--color-accent)] ring-2 ring-[var(--color-accent)]' : 'bg-[var(--color-surface)] text-[var(--color-border)]'"
              :aria-label="i <= latest.freezes ? 'Guard held' : 'Guard not yet earned'"
            >
              <Flower2 class="h-6 w-6" />
            </span>
          </div>
          <p class="mt-3 text-sm text-[var(--color-muted)]">
            Longest streak: <span class="font-semibold text-[var(--color-text)] tabular-nums">{{ latest.longestStreak }} {{ latest.longestStreak === 1 ? 'day' : 'days' }}</span>
          </p>
        </section>

        <StreakCalendarView
          v-if="shown && selected"
          class="mt-6"
          :month="shown.month"
          :today="today"
          :days="shown.days"
          :selected="selected"
          :can-go-back="canGoBack"
          :can-go-forward="canGoForward"
          :loading="loading"
          @select="selected = $event"
          @back="step(-1)"
          @forward="step(1)"
        />
        <p v-if="failed" class="mt-3 text-sm text-[var(--color-danger)]">
          Could not load that month.
          <button type="button" class="ml-1 underline underline-offset-4" @click="load(asked)">
            Try again
          </button>
        </p>

        <StreakDayDetail v-if="shown && selected" class="mt-4" :date="selected" :today="today" :day="selectedDay" />
      </template>
    </div>
  </AppShell>
</template>
