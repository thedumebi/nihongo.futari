<script setup lang="ts">
import type { StreakCalendar } from '@nihongo/shared/types'

import { FREEZE_CAP, FREEZE_EARN_EVERY } from '@nihongo/shared/lib'
import { Flower2, Snowflake } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed, onMounted, ref } from 'vue'

import { getStreakCalendar } from '@/api/progress'
import AppShell from '@/components/layout/app-shell.vue'
import StreakCalendarView from '@/components/progress/streak-calendar.vue'
import StreakDayDetail from '@/components/progress/streak-day-detail.vue'
import Tooltip from '@/components/ui/tooltip.vue'
import { useLanguageStore } from '@/store/language'

/**
 * The streak, and a month-by-month calendar of what was done each day. Tap a
 * day to see it: the reviews, the lessons and sessions, and whether a freeze
 * covered it.
 */

// ============ Stores ============
const lang = useLanguageStore()

// ============ Reactive State ============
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
/** A line under the number: what today means for the streak. */
const streakLine = computed(() => {
  const l = latest.value
  if (!l)
    return ''
  const studiedToday = l.days.some(d => d.date === l.today && d.studied)
  if (l.currentStreak === 0)
    return 'Study today to start a new streak.'
  if (studiedToday)
    return l.currentStreak === l.longestStreak ? 'Today counts. This is your longest streak yet.' : 'Today counts. Come back tomorrow to keep it going.'
  return 'Study today to keep it going.'
})
const canGoForward = computed(() => Boolean(month.value && today.value && month.value < today.value.slice(0, 7)))

// ============ Lifecycle Hooks ============
onMounted(() => load())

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
        <!-- The streak first and large, as the thing this page is for; the
             record and the guards that protect it underneath. The card is the
             app's own navy, with the streak's rose set behind it as a solid
             offset shadow, like a print slightly out of register. -->
        <section class="mt-4 mb-2 mr-2 rounded-3xl bg-[var(--color-primary)] p-6 text-[var(--btn-text)] shadow-[8px_8px_0_0_var(--color-streak)]">
          <div class="flex items-center gap-4">
            <Flower2 class="h-14 w-14 shrink-0 text-[var(--color-streak)]" :stroke-width="1.6" />
            <div>
              <p class="text-5xl font-bold tabular-nums leading-none">
                {{ latest.currentStreak }}
              </p>
              <p class="mt-1 text-base font-semibold">
                day streak
              </p>
            </div>
          </div>
          <p class="mt-4 text-sm opacity-90">
            {{ streakLine }}
          </p>
        </section>

        <dl class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-2xl border border-[var(--color-border)] p-4">
            <dt class="text-sm text-[var(--color-muted)]">
              Longest
            </dt>
            <dd class="mt-1 text-2xl font-semibold tabular-nums">
              {{ latest.longestStreak }} <span class="text-sm font-normal text-[var(--color-muted)]">{{ latest.longestStreak === 1 ? 'day' : 'days' }}</span>
            </dd>
          </div>
          <div class="rounded-2xl border border-[var(--color-border)] p-4">
            <dt class="text-sm text-[var(--color-muted)]">
              <Tooltip :content="freezeTip" position="bottom">
                <span class="underline decoration-dotted underline-offset-4">Freezes</span>
              </Tooltip>
            </dt>
            <dd class="mt-1 flex items-center gap-1.5 text-2xl font-semibold tabular-nums">
              <Snowflake class="h-5 w-5 text-[var(--color-accent)]" />
              {{ latest.freezes }} <span class="text-sm font-normal text-[var(--color-muted)]">of {{ FREEZE_CAP }}</span>
            </dd>
          </div>
        </dl>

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
