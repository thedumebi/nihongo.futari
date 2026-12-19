<script setup lang="ts">
import type { DueItem } from '@nihongo/shared/types'

import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

import { getDue } from '@/api/due'
import JaText from '@/components/ja/ja-text.vue'
import AppShell from '@/components/layout/app-shell.vue'
import Button from '@/components/ui/button.vue'
import { useFurigana } from '@/composables/use-furigana'
import { ROUTES } from '@/constants'
import { onSyncChange } from '@/offline/sync'
import { useLanguageStore } from '@/store/language'

const { spell } = useFurigana()

/**
 * What is due, listed.
 *
 * The progress page could say "3 due" and the only way to find out what those
 * three WERE was to start a session and be handed them one at a time. A count
 * you cannot open is not information. This page names them.
 */
const lang = useLanguageStore()

const items = ref<DueItem[]>([])
const byKind = ref<Array<{ kind: string, count: number }>>([])
const total = ref(0)
const totalCards = ref(0)
const serverTime = ref('')
const nextDueAt = ref<string | null>(null)

/**
 * A ticking clock, so the countdown below counts down.
 *
 * Without it the phrase would be right when the page loaded and quietly wrong
 * for as long as the tab stayed open, which is the failure mode of every "in 2
 * hours" that never moves.
 */
const nowTick = ref(Date.now())
let ticker: ReturnType<typeof setInterval> | undefined
/** Fires when the next card comes due, so it appears here that minute. */
let dueTimer: ReturnType<typeof setTimeout> | undefined
let stopSyncWatch: (() => void) | undefined
let lastSynced: number | null = null

/** "3 hours", "12 minutes", "2 days" — the wait, in the largest useful unit. */
const nextDue = computed(() => {
  if (!nextDueAt.value)
    return ''
  const ms = new Date(nextDueAt.value).getTime() - nowTick.value
  if (ms <= 0)
    return 'less than a minute'
  const minutes = Math.round(ms / 60000)
  if (minutes < 60)
    return `${minutes} minute${minutes === 1 ? '' : 's'}`
  const hours = Math.round(minutes / 60)
  if (hours < 24)
    return `${hours} hour${hours === 1 ? '' : 's'}`
  const days = Math.round(hours / 24)
  return `${days} day${days === 1 ? '' : 's'}`
})
const kind = ref('')
const offset = ref(0)
const loading = ref(true)
const errorMsg = ref('')

const PAGE = 50

const KIND_LABELS: Record<string, string> = {
  'kana': 'Kana',
  'kanji': 'Kanji',
  'word': 'Vocabulary',
  'grammar': 'Grammar',
  'sentence': 'Sentences',
  'phonetic-series': 'Sound series',
  'speak': 'Speak'
}

const FACET_LABELS: Record<string, string> = {
  meaning: 'meaning',
  production: 'production',
  reading: 'reading',
  listening: 'listening',
  writing: 'writing',
  usage: 'usage',
  pitch: 'pitch'
}

/**
 * "Vocabulary · meaning · production".
 *
 * Built here rather than in the template: a `v-for` around a separator put the
 * whitespace in the wrong place and rendered "MEANING· PRODUCTION".
 */
function describe(item: DueItem): string {
  return [
    KIND_LABELS[item.kind] ?? item.kind,
    ...item.facets.map(f => FACET_LABELS[f.facet] ?? f.facet)
  ].join(' \u00B7 ')
}

const hasMore = computed(() => offset.value + items.value.length < total.value)

/**
 * How overdue a card is, in words.
 *
 * Relative to the SERVER's clock, not the device's: a phone with a skewed clock
 * would otherwise report everything as due days ago or not yet due at all.
 */
function overdue(due: string): string {
  const base = serverTime.value ? new Date(serverTime.value).getTime() : Date.now()
  const mins = Math.round((base - new Date(due).getTime()) / 60000)
  if (mins < 1)
    return 'just now'
  if (mins < 60)
    return `${mins} min ago`
  const hours = Math.round(mins / 60)
  if (hours < 24)
    return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`
  const days = Math.round(hours / 24)
  return `${days} ${days === 1 ? 'day' : 'days'} ago`
}

/**
 * Fetch the list. `quiet` refreshes in place — no spinner, no lost scroll —
 * for the automatic refreshes: a card coming due, an answer syncing, the
 * minute ticking over, or coming back to the tab.
 */
async function load(quiet = false) {
  if (!quiet)
    loading.value = true
  errorMsg.value = ''
  try {
    const data = await getDue({
      languageCode: lang.code,
      limit: PAGE,
      offset: offset.value,
      ...(kind.value ? { kind: kind.value } : {})
    })
    items.value = data.items
    byKind.value = data.byKind
    total.value = data.total
    totalCards.value = data.totalCards
    serverTime.value = data.serverTime
    nextDueAt.value = data.nextDueAt
    armDueTimer()
  } catch {
    if (quiet)
      return
    errorMsg.value = "Couldn't load what's due."
    items.value = []
  } finally {
    loading.value = false
  }
}

const MAX_TIMER_MS = 60 * 60 * 1000

function armDueTimer() {
  clearTimeout(dueTimer)
  if (!nextDueAt.value)
    return
  const wait = Math.min(MAX_TIMER_MS, Math.max(0, new Date(nextDueAt.value).getTime() - Date.now()) + 1000)
  dueTimer = setTimeout(() => void load(true), wait)
}

function onVisible() {
  if (document.visibilityState === 'visible')
    void load(true)
}

function selectKind(next: string) {
  kind.value = kind.value === next ? '' : next
  offset.value = 0
  void load()
}

function page(delta: number) {
  offset.value = Math.max(0, offset.value + delta * PAGE)
  void load()
}

watch(() => lang.code, () => {
  offset.value = 0
  void load()
})

onMounted(() => {
  void load()
  // A minute is the finest unit the phrase shows, so a minute is how often it
  // needs to change — and the list is re-read with it, so cards that came due
  // while it was open (not only the very next one) turn up too.
  ticker = setInterval(() => {
    nowTick.value = Date.now()
    if (document.visibilityState === 'visible')
      void load(true)
  }, 60_000)
  // Answers reaching the server take cards off this list.
  stopSyncWatch = onSyncChange((state) => {
    if (state.lastSyncedAt !== null && state.lastSyncedAt !== lastSynced) {
      lastSynced = state.lastSyncedAt
      void load(true)
    }
  })
  document.addEventListener('visibilitychange', onVisible)
})

onUnmounted(() => {
  if (ticker)
    clearInterval(ticker)
  clearTimeout(dueTimer)
  stopSyncWatch?.()
  document.removeEventListener('visibilitychange', onVisible)
})
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-3xl px-6 py-12">
      <div class="flex flex-wrap items-baseline gap-3">
        <h1 class="text-3xl font-semibold">
          Review
        </h1>
        <span class="text-[var(--color-muted)]">
          {{ total }} {{ total === 1 ? 'item' : 'items' }}
          <span v-if="totalCards > total" class="opacity-70">&middot; {{ totalCards }} cards</span>
        </span>
        <router-link v-if="total > 0" :to="`${ROUTES.STUDY}?mode=due`" class="ml-auto">
          <Button variant="primary">
            Start reviewing
          </Button>
        </router-link>
      </div>

      <p class="mt-2 text-sm text-[var(--color-muted)]">
        What is due now, oldest first: the ones waiting longest are closest to being
        forgotten. Start reviewing to go through them one at a time.
      </p>

      <div v-if="byKind.length > 1" class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="k in byKind"
          :key="k.kind"
          type="button"
          class="rounded-full border px-3 py-1.5 text-sm transition"
          :class="kind === k.kind
            ? 'border-[var(--color-text)] text-[var(--color-text)]'
            : 'border-[var(--color-border)] text-[var(--color-muted)] hover:border-[var(--color-text)]'"
          @click="selectKind(k.kind)"
        >
          {{ KIND_LABELS[k.kind] ?? k.kind }}
          <span class="text-[var(--color-muted)]">{{ k.count }}</span>
        </button>
      </div>

      <p v-if="loading" class="mt-10 text-center text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="errorMsg" class="mt-10 text-center text-sm text-[var(--color-danger)]">
        {{ errorMsg }}
      </p>

      <div v-else-if="items.length === 0" class="mt-10 rounded-xl border border-[var(--color-border)] p-10 text-center">
        <p class="text-xl font-semibold">
          Nothing is due.
        </p>
        <p v-if="nextDue" class="mt-3 text-sm text-[var(--color-muted)]">
          The next card is due in <span class="font-medium text-[var(--color-text)]">{{ nextDue }}</span>.
        </p>
        <p class="mt-3 text-sm text-[var(--color-muted)]">
          Everything you've learned is still resting. New words are waiting whenever you want them.
        </p>
        <router-link :to="`${ROUTES.STUDY}?mode=new`" class="mt-6 inline-block">
          <Button variant="ghost">
            Learn something new
          </Button>
        </router-link>
      </div>

      <ul v-else class="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
        <li v-for="item in items" :key="item.studyItemId" class="flex items-center gap-4 py-3">
          <component
            :is="item.href ? 'router-link' : 'span'"
            :to="item.href ?? undefined"
            class="min-w-0 flex-1"
            :class="item.href ? 'group' : ''"
          >
            <span
              class="text-lg"
              :class="item.href ? 'group-hover:underline' : ''"
              style="font-family: var(--font-jp)"
            ><JaText v-if="item.kind !== 'kana'" :text="item.subject" :segments="item.subjectFurigana" /><template v-else>{{ item.subject }}</template></span>
            <span v-if="item.detail" class="ml-2 truncate text-sm text-[var(--color-muted)]"><JaText :text="item.detail" :segments="item.detailFurigana" /></span>
            <span v-if="item.kanjiReadings.length" class="ml-2 text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">{{ item.kanjiReadings.map(spell).join('・') }}</span>
          </component>

          <!-- One row per ITEM, so the skills waiting on it are listed rather
               than each getting a row of its own. 仕事 used to appear four
               times under a header counting something else again. -->
          <span class="shrink-0 text-xs uppercase tracking-wide text-[var(--color-muted)]">
            {{ describe(item) }}
          </span>

          <!-- A ghost is a card that has lapsed enough times to come back on a
               shortened schedule. Worth flagging: these are the ones costing
               you time. -->
          <span
            v-if="item.ghost"
            class="shrink-0 rounded-full border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-muted)]"
            :title="`Lapsed ${item.facets.reduce((n, f) => n + f.lapses, 0)} times`"
          >
            ghost
          </span>

          <span class="w-24 shrink-0 text-right text-xs text-[var(--color-muted)]">
            {{ overdue(item.due) }}
          </span>
        </li>
      </ul>

      <div v-if="!loading && (offset > 0 || hasMore)" class="mt-6 flex items-center justify-between">
        <Button variant="ghost" :disabled="offset === 0" @click="page(-1)">
          Previous
        </Button>
        <span class="text-sm text-[var(--color-muted)]">
          {{ offset + 1 }}–{{ offset + items.length }} of {{ total }}
        </span>
        <Button variant="ghost" :disabled="!hasMore" @click="page(1)">
          Next
        </Button>
      </div>
    </div>
  </AppShell>
</template>
