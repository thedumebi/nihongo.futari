<script setup lang="ts">
import type { LeagueView } from '@nihongo/shared/types'

import { LEAGUE_TIERS } from '@nihongo/shared/constants'
import { ChevronDown, ChevronRight, ChevronUp, Users } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed, onMounted, ref } from 'vue'

import { getLeague } from '@/api/leagues'
import steady from '@/assets/scenes/steady.svg'
import AppShell from '@/components/layout/app-shell.vue'
import LeagueShield from '@/components/leagues/league-shield.vue'
import Button from '@/components/ui/button.vue'
import { ROUTES } from '@/constants'

/**
 * Leagues: this week's group, ranked by XP.
 *
 * Nobody joins by hand. The first XP of the week (a review, a lesson, a game)
 * puts a learner into a group at their tier; when the week ends the top of
 * the group move up a tier and the bottom of a big group drop one. Until the
 * first XP, the page says how long is left to join and how.
 */

// ============ Reactive State ============
const league = ref<LeagueView | null>(null)
const loading = ref(true)
const failed = ref(false)

// ============ Computed Properties ============
const tierName = computed(() => LEAGUE_TIERS[league.value?.tier ?? 0]?.name ?? '')
const daysLeft = computed(() => {
  if (!league.value)
    return 0
  return Math.max(1, Math.ceil(DateTime.fromISO(league.value.endsAt).diffNow('days').days))
})
const endsIn = computed(() => daysLeft.value === 1 ? 'Ends today' : `Ends in ${daysLeft.value} days`)
const standings = computed(() => league.value?.standings ?? [])
/** Where the promotion zone stops and the demotion zone starts, by rank. */
const promoteTo = computed(() => league.value?.promote ?? 0)
const demoteFrom = computed(() => standings.value.length - (league.value?.demote ?? 0) + 1)

/** Avatar circles, coloured by learner so a face is recognised week to week. */
const HUES = ['primary', 'accent', 'sky', 'sage', 'streak', 'blossom', 'muted', 'plum'].map(t => `var(--color-${t})`)

/** How last week ended, in a sentence. */
const lastWeekLine = computed(() => {
  const last = league.value?.lastWeek
  if (!last)
    return ''
  const where = `#${last.rank} in ${LEAGUE_TIERS[last.tier]?.name} with ${last.xp} XP`
  if (last.outcome === 'up')
    return `Last week you finished ${where}, and moved up to ${LEAGUE_TIERS[last.tier + 1]?.name}.`
  if (last.outcome === 'down')
    return `Last week you finished ${where}, and dropped to ${LEAGUE_TIERS[last.tier - 1]?.name}. Win it back this week.`
  return `Last week you finished ${where}.`
})

// ============ Lifecycle Hooks ============
onMounted(async () => {
  try {
    league.value = await getLeague()
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-xl px-4 pb-10">
      <h1 class="pt-4 text-center text-base font-semibold">
        Leagues
      </h1>

      <p v-if="loading" class="mt-16 text-center text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="failed || !league" class="mt-16 text-center text-[var(--color-muted)]">
        Could not load the league. Check your connection.
      </p>

      <template v-else>
        <!-- The tiers, the learner's own large and in colour. -->
        <div class="mt-6 flex items-end justify-center gap-2">
          <LeagueShield
            v-for="(t, i) in LEAGUE_TIERS"
            :key="t.name"
            :tier="i"
            :locked="i > Math.max(league.tier, league.bestTier)"
            :size="i === league.tier ? 4.5 : 2.75"
          />
        </div>
        <h2 class="mt-4 text-center text-2xl font-semibold">
          {{ tierName }} league
        </h2>

        <div v-if="!league.enabled" class="mt-10 text-center">
          <p class="text-[var(--color-muted)]">
            You have turned leagues off, so you are not in a group and nobody sees your XP.
          </p>
          <Button class="mt-6" :to="`${ROUTES.SETTINGS}#leagues`">
            Turn leagues on
          </Button>
        </div>

        <!-- Not in a group yet this week: how to get into one. -->
        <template v-else-if="!league.standings">
          <p class="mt-1 text-center text-sm text-[var(--color-muted)]">
            Time left to join a league
          </p>
          <p class="mt-1 text-center font-semibold">
            {{ daysLeft }} {{ daysLeft === 1 ? 'day' : 'days' }}
          </p>
          <div class="mt-8 border-t border-[var(--color-border)] pt-10 text-center">
            <img :src="steady" alt="" class="mx-auto h-36 w-36">
            <p class="mx-auto mt-6 max-w-xs text-lg font-medium">
              Complete 1 activity to join this week's leaderboard
            </p>
            <p v-if="lastWeekLine" class="mx-auto mt-3 max-w-sm text-sm text-[var(--color-muted)]">
              {{ lastWeekLine }}
            </p>
            <Button class="mt-8" block :to="ROUTES.TODAY">
              Browse activities
            </Button>
          </div>
        </template>

        <template v-else>
          <p class="mt-1 text-center text-sm text-[var(--color-muted)]">
            <template v-if="league.promote > 0">
              Top {{ league.promote }} advance to the next league
            </template>
            <template v-else>
              More learners join as the week goes on
            </template>
          </p>
          <p class="mt-1 text-center text-sm font-semibold">
            {{ endsIn }}
          </p>

          <p v-if="lastWeekLine" class="mt-5 rounded-2xl bg-[var(--color-surface)] px-4 py-3 text-center text-sm">
            {{ lastWeekLine }}
          </p>

          <ol class="mt-6 border-t border-[var(--color-border)]">
            <template v-for="row in standings" :key="row.rank">
              <li
                v-if="row.rank === demoteFrom && league.demote > 0"
                class="flex items-center gap-2 py-2 text-xs font-semibold text-[var(--color-danger)]"
              >
                <ChevronDown class="h-4 w-4" /> Demotion zone
                <span class="h-px flex-1 bg-[var(--color-danger)] opacity-40" />
              </li>
              <li
                class="flex items-center gap-3 px-2 py-3"
                :class="row.isMe ? '-mx-2 rounded-2xl bg-[var(--color-surface)] px-4' : ''"
              >
                <span
                  class="flex h-7 min-w-7 items-center justify-center rounded-full px-1 text-sm tabular-nums"
                  :class="row.isMe ? 'bg-[var(--color-text)] text-[var(--color-bg)]' : 'bg-[var(--color-surface)] text-[var(--color-muted)]'"
                >{{ row.rank }}</span>
                <span
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-semibold text-white"
                  :style="{ background: HUES[row.hue % HUES.length] }"
                  aria-hidden="true"
                >{{ row.name.slice(0, 1).toUpperCase() }}</span>
                <span class="min-w-0 flex-1 truncate" :class="row.isMe ? 'font-semibold' : ''">{{ row.name }}</span>
                <span class="shrink-0 tabular-nums text-[var(--color-muted)]">{{ row.xp }} XP</span>
              </li>
              <li
                v-if="row.rank === promoteTo && promoteTo < standings.length"
                class="flex items-center gap-2 py-2 text-xs font-semibold text-[var(--color-success)]"
              >
                <ChevronUp class="h-4 w-4" /> Promotion zone
                <span class="h-px flex-1 bg-[var(--color-success)] opacity-40" />
              </li>
            </template>
          </ol>
        </template>

        <router-link
          :to="ROUTES.FRIENDS"
          class="mt-10 flex items-center gap-3 rounded-2xl border border-[var(--color-border)] p-4 transition hover:border-[var(--color-primary)]"
        >
          <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-cloud)] text-[var(--color-primary)]">
            <Users class="h-5 w-5" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block font-semibold">Study with friends</span>
            <span class="block text-sm text-[var(--color-muted)]">Add a friend by code, and see who studied today.</span>
          </span>
          <ChevronRight class="h-5 w-5 text-[var(--color-muted)]" />
        </router-link>
      </template>
    </div>
  </AppShell>
</template>
