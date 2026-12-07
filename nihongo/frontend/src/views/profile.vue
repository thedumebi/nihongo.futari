<script setup lang="ts">
import type { AchievementView, LeagueView } from '@nihongo/shared/types'

import { LEAGUE_TIERS } from '@nihongo/shared/constants'
import { Award, ChevronRight, Flower2, Lock, Medal, Settings, Sparkles, TrendingUp, Users } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'

import { getLeague } from '@/api/leagues'
import { listAchievements } from '@/api/progress'
import AppShell from '@/components/layout/app-shell.vue'
import LeagueShield from '@/components/leagues/league-shield.vue'
import { ROUTES } from '@/constants'
import { useAuthStore } from '@/store/auth'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * Profile: who you are in the app, and how far you have come.
 *
 * The four numbers that matter (streak, XP, league, top-three finishes), the
 * achievements, then the ways into progress, friends and settings.
 */

// ============ Stores ============
const auth = useAuthStore()
const lang = useLanguageStore()
const store = useTodayStore()

// ============ Reactive State ============
const league = ref<LeagueView | null>(null)
const achievements = ref<AchievementView[]>([])

// ============ Computed Properties ============
const name = computed(() => auth.user?.name?.trim() || 'Learner')
const initial = computed(() => name.value.slice(0, 1).toUpperCase())
const streak = computed(() => store.today?.streak.current ?? 0)
const xp = computed(() => store.today?.xp.total ?? 0)
const tierName = computed(() => league.value ? LEAGUE_TIERS[league.value.tier]?.name ?? '' : '')

/** Earned ones first, newest first; then the nearest to earning. Secret ones only once earned. */
const shelf = computed(() => achievements.value
  .filter(a => a.unlockedAt || !a.secret)
  .sort((a, b) => {
    if (a.unlockedAt && b.unlockedAt)
      return b.unlockedAt.localeCompare(a.unlockedAt)
    if (a.unlockedAt || b.unlockedAt)
      return a.unlockedAt ? -1 : 1
    return b.progress / b.threshold - a.progress / a.threshold
  })
  .slice(0, 8))
const earned = computed(() => achievements.value.filter(a => a.unlockedAt).length)

const LINKS = [
  { to: ROUTES.PROGRESS, icon: TrendingUp, title: 'My progress', text: 'Words, kanji and grammar by level, and how ready you are.' },
  { to: ROUTES.STREAK, icon: Flower2, title: 'Streak', text: 'Your calendar, and the guards that keep a streak alive.' },
  { to: ROUTES.FRIENDS, icon: Users, title: 'Friends', text: 'Add friends and see who studied today.' }
]

// ============ Lifecycle Hooks ============
onMounted(async () => {
  void store.refresh(lang.code)
  const [l, a] = await Promise.allSettled([getLeague(), listAchievements(lang.code)])
  if (l.status === 'fulfilled')
    league.value = l.value
  if (a.status === 'fulfilled')
    achievements.value = a.value.achievements
})
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-xl px-4 pb-10">
      <div class="flex items-center justify-between pt-4">
        <span class="w-10" />
        <h1 class="text-base font-semibold">
          Profile
        </h1>
        <router-link
          :to="ROUTES.SETTINGS"
          class="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-surface)]"
          aria-label="Settings"
        >
          <Settings class="h-5 w-5" />
        </router-link>
      </div>

      <div class="mt-4 flex flex-col items-center">
        <span class="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-cloud)] text-4xl font-semibold text-[var(--color-primary)]">
          {{ initial }}
        </span>
        <p class="mt-3 text-2xl font-semibold">
          {{ name }}
        </p>
      </div>

      <h2 class="mt-8 text-xl font-semibold">
        Statistics
      </h2>
      <div class="mt-3 grid grid-cols-2 gap-3">
        <router-link :to="ROUTES.STREAK" class="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] p-4">
          <Flower2 class="h-7 w-7 shrink-0 text-[var(--color-streak)]" />
          <span>
            <span class="block text-lg font-semibold tabular-nums">{{ streak }}</span>
            <span class="block text-sm text-[var(--color-muted)]">Day streak</span>
          </span>
        </router-link>
        <div class="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] p-4">
          <Sparkles class="h-7 w-7 shrink-0 text-[var(--color-xp)]" />
          <span>
            <span class="block text-lg font-semibold tabular-nums">{{ xp.toLocaleString() }}</span>
            <span class="block text-sm text-[var(--color-muted)]">Total XP</span>
          </span>
        </div>
        <router-link :to="ROUTES.LEAGUES" class="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] p-4">
          <LeagueShield v-if="league" :tier="league.tier" :size="1.9" />
          <span>
            <span class="block text-lg font-semibold">{{ league?.standings ? tierName : 'None' }}</span>
            <span class="block text-sm text-[var(--color-muted)]">Current league</span>
          </span>
        </router-link>
        <div class="flex items-center gap-3 rounded-2xl border border-[var(--color-border)] p-4">
          <Medal class="h-7 w-7 shrink-0 text-[var(--color-sun)]" />
          <span>
            <span class="block text-lg font-semibold tabular-nums">{{ league?.topThreeFinishes ?? 0 }}</span>
            <span class="block text-sm text-[var(--color-muted)]">Top 3 finishes</span>
          </span>
        </div>
      </div>

      <div class="mt-8 flex items-baseline justify-between">
        <h2 class="text-xl font-semibold">
          Achievements
        </h2>
        <router-link :to="ROUTES.ACHIEVEMENTS" class="text-sm font-semibold text-[var(--color-primary)]">
          View all
        </router-link>
      </div>
      <p class="mt-1 text-sm text-[var(--color-muted)]">
        {{ earned }} earned
      </p>
      <div class="-mx-4 mt-3 flex snap-x gap-3 overflow-x-auto px-4 pb-2">
        <router-link
          v-for="a in shelf"
          :key="a.code"
          :to="ROUTES.ACHIEVEMENTS"
          class="flex w-32 shrink-0 snap-start flex-col items-center rounded-2xl border border-[var(--color-border)] p-4 text-center"
        >
          <span
            class="flex h-14 w-14 items-center justify-center rounded-full"
            :class="a.unlockedAt ? 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]' : 'bg-[var(--color-surface)] text-[var(--color-muted)]'"
          >
            <component :is="a.unlockedAt ? Award : Lock" class="h-7 w-7" />
          </span>
          <span class="mt-2 text-sm font-semibold leading-tight">{{ a.title }}</span>
          <span v-if="!a.unlockedAt" class="mt-1 text-xs tabular-nums text-[var(--color-muted)]">{{ a.progress }} / {{ a.threshold }}</span>
        </router-link>
      </div>

      <div class="mt-6 divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
        <router-link v-for="l in LINKS" :key="l.to" :to="l.to" class="flex items-center gap-3 p-4">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-cloud)] text-[var(--color-primary)]">
            <component :is="l.icon" class="h-5 w-5" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block font-semibold">{{ l.title }}</span>
            <span class="block text-sm text-[var(--color-muted)]">{{ l.text }}</span>
          </span>
          <ChevronRight class="h-5 w-5 text-[var(--color-muted)]" />
        </router-link>
      </div>
    </div>
  </AppShell>
</template>
