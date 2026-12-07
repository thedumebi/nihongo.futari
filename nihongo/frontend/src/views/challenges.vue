<script setup lang="ts">
import type { AchievementView, StreakCalendar } from '@nihongo/shared/types'

import { QUEST_XP } from '@nihongo/shared/lib'
import { Award, CalendarCheck, Check, ChevronRight, Lock, Target } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed, onMounted, ref } from 'vue'

import { getStreakCalendar, listAchievements } from '@/api/progress'
import AppShell from '@/components/layout/app-shell.vue'
import Segmented from '@/components/ui/segmented.vue'
import { ROUTES } from '@/constants'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * Challenges: today's three goals, this month's challenge, and the medals.
 *
 * The goals are the day's quests (the same all day, each worth XP); the
 * month's challenge is counted from the streak calendar, so it can never
 * disagree with it; the medals are the achievements.
 */

// ============ Stores ============
const lang = useLanguageStore()
const store = useTodayStore()

// ============ Reactive State ============
const tab = ref<'goals' | 'medals'>('goals')
const TABS = [
  { value: 'goals' as const, label: 'Goals' },
  { value: 'medals' as const, label: 'Medals' }
]
const calendar = ref<StreakCalendar | null>(null)
const achievements = ref<AchievementView[]>([])

/** Where each quest is done, so a goal is a way in rather than a chore list. */
const QUEST_LINKS: Record<string, string> = {
  'reviews-20': ROUTES.REVIEW,
  'reviews-50': ROUTES.REVIEW,
  'new-5': ROUTES.LEARN,
  'speak-1': ROUTES.SPEAK,
  'story-1': ROUTES.SPEAK,
  'lesson-1': ROUTES.TODAY,
  'conversation-2': ROUTES.CONVERSATIONS,
  'shadowing-1': ROUTES.CONVERSATIONS,
  'reading-1': ROUTES.READ,
  'crossword-1': ROUTES.CROSSWORD,
  'recall-1': ROUTES.RECALL,
  'game-1': ROUTES.PRACTICE,
  'listening-1': ROUTES.GAME_LISTENING,
  'kanji-build-1': ROUTES.GAME_KANJI_BUILD,
  'verb-forms-1': ROUTES.GAME_VERB_FORMS,
  'particles-1': ROUTES.GAME_PARTICLES,
  'ghost-boss-1': ROUTES.GAME_GHOST_BOSS
}

// ============ Computed Properties ============
const quests = computed(() => store.today?.quests ?? [])
const questsDone = computed(() => quests.value.filter(q => q.done).length)

/** The month's challenge: study on twenty days of it. */
const MONTH_TARGET = 20
const monthName = computed(() => calendar.value ? DateTime.fromISO(`${calendar.value.month}-01`).toFormat('LLLL') : '')
const daysStudied = computed(() => calendar.value?.days.filter(d => d.studied).length ?? 0)
const daysLeft = computed(() => {
  if (!calendar.value)
    return 0
  const today = DateTime.fromISO(calendar.value.today)
  return Math.round(today.endOf('month').diff(today, 'days').days)
})

const medals = computed(() => achievements.value.filter(a => a.unlockedAt || !a.secret))

// ============ Lifecycle Hooks ============
onMounted(async () => {
  void store.refresh(lang.code)
  const [c, a] = await Promise.allSettled([getStreakCalendar(undefined, lang.code), listAchievements(lang.code)])
  if (c.status === 'fulfilled')
    calendar.value = c.value
  if (a.status === 'fulfilled')
    achievements.value = a.value.achievements
})
</script>

<template>
  <AppShell :back-to="ROUTES.TODAY" title="Challenges">
    <div class="mx-auto max-w-xl px-4 pb-10">
      <Segmented v-model="tab" :options="TABS" label="Show" class="mt-4" />

      <template v-if="tab === 'goals'">
        <div class="mt-6 flex items-baseline justify-between">
          <h2 class="text-xl font-semibold">
            Daily goals
          </h2>
          <span class="text-sm text-[var(--color-muted)]">{{ questsDone }} of {{ quests.length }} done</span>
        </div>
        <ul class="mt-3 divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
          <li v-for="q in quests" :key="q.code">
            <router-link :to="QUEST_LINKS[q.code] ?? ROUTES.TODAY" class="flex items-center gap-4 p-4">
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                :class="q.done ? 'bg-[var(--color-success)] text-[var(--btn-text)]' : 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]'"
              >
                <component :is="q.done ? Check : Target" class="h-5 w-5" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block font-semibold">{{ q.title }}</span>
                <span class="mt-2 block h-2.5 overflow-hidden rounded-full bg-[var(--color-surface)]">
                  <span
                    class="block h-full rounded-full"
                    :class="q.done ? 'bg-[var(--color-success)]' : 'bg-[var(--color-sun)]'"
                    :style="{ width: `${Math.min(100, Math.round(q.progress / q.target * 100))}%` }"
                  />
                </span>
                <span class="mt-1 block text-xs tabular-nums text-[var(--color-muted)]">{{ Math.min(q.progress, q.target) }} / {{ q.target }} · {{ QUEST_XP }} XP</span>
              </span>
              <ChevronRight v-if="!q.done" class="h-5 w-5 text-[var(--color-muted)]" />
            </router-link>
          </li>
          <li v-if="!quests.length" class="p-4 text-sm text-[var(--color-muted)]">
            Today's goals appear once you have started a course.
          </li>
        </ul>

        <template v-if="calendar">
          <h2 class="mt-8 text-xl font-semibold">
            {{ monthName }} challenge
          </h2>
          <router-link :to="ROUTES.STREAK" class="mt-3 flex items-center gap-4 rounded-2xl bg-[var(--color-cloud)] p-5">
            <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--btn-text)]">
              <CalendarCheck class="h-7 w-7" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-semibold">Study on {{ MONTH_TARGET }} days this month</span>
              <span class="mt-2 block h-2.5 overflow-hidden rounded-full bg-[var(--color-card)]">
                <span class="block h-full rounded-full bg-[var(--color-primary)]" :style="{ width: `${Math.min(100, Math.round(daysStudied / MONTH_TARGET * 100))}%` }" />
              </span>
              <span class="mt-1 block text-xs tabular-nums text-[var(--color-muted)]">
                {{ Math.min(daysStudied, MONTH_TARGET) }} / {{ MONTH_TARGET }} days
                <template v-if="daysStudied < MONTH_TARGET"> · {{ daysLeft }} {{ daysLeft === 1 ? 'day' : 'days' }} left</template>
              </span>
            </span>
          </router-link>
        </template>
      </template>

      <template v-else>
        <p class="mt-6 text-sm text-[var(--color-muted)]">
          {{ medals.filter(m => m.unlockedAt).length }} of {{ medals.length }} earned
        </p>
        <div class="mt-3 grid grid-cols-3 gap-3">
          <div
            v-for="m in medals"
            :key="m.code"
            class="flex flex-col items-center rounded-2xl border border-[var(--color-border)] p-3 text-center"
            :title="m.description"
          >
            <span
              class="flex h-14 w-14 items-center justify-center rounded-full"
              :class="m.unlockedAt ? 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]' : 'bg-[var(--color-surface)] text-[var(--color-muted)]'"
            >
              <component :is="m.unlockedAt ? Award : Lock" class="h-7 w-7" />
            </span>
            <span class="mt-2 text-xs font-semibold leading-tight">{{ m.title }}</span>
            <span class="mt-1 text-[0.7rem] leading-tight text-[var(--color-muted)]">{{ m.unlockedAt ? m.description : `${m.progress} / ${m.threshold}` }}</span>
          </div>
        </div>
      </template>
    </div>
  </AppShell>
</template>
