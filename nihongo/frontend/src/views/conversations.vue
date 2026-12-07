<script setup lang="ts">
import type { DialogueListResponse } from '@nihongo/shared/types'

import { looksLikeRomaji, romajiToHiragana } from '@nihongo/shared/lib'
import { Check, Search } from 'lucide-vue-next'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import { listDialogues } from '@/api/dialogues'
import CoverageBadge from '@/components/ja/coverage-badge.vue'
import AppShell from '@/components/layout/app-shell.vue'
import Segmented from '@/components/ui/segmented.vue'
import { ROUTES } from '@/constants'
import { useLanguageStore } from '@/store/language'

/**
 * Conversations, grouped by where they happen.
 *
 * They are scheduled like everything else, but a conversation is not a
 * flashcard: waiting for the review queue to offer one is no way to find it,
 * and it is the part of the app a beginner is most likely to want on purpose.
 */
const route = useRoute()
const lang = useLanguageStore()

const dialogues = ref<DialogueListResponse['dialogues']>([])
const loading = ref(true)
const errorMsg = ref('')

const query = ref('')
/** One level, or '' for all. `?level=N5` from Progress's coverage picks it. */
const level = ref(typeof route.query.level === 'string' ? route.query.level : '')

/** Only the levels that have conversations, easiest first. */
const levelOptions = computed(() => {
  const present = new Set(dialogues.value.map(d => d.level).filter((l): l is string => Boolean(l)))
  const order = ['N5', 'N4', 'N3', 'N2', 'N1']
  return [{ value: '', label: 'All' }, ...order.filter(l => present.has(l)).map(l => ({ value: l, label: l }))]
})

/**
 * What to match on, romaji folded to kana.
 *
 * Someone looking for the conversation with itterasshai in it will type it the
 * way they heard it, without a Japanese keyboard — so the romaji form is
 * converted and both are tried, the same courtesy the grammar page extends.
 */
const needles = computed(() => {
  const raw = query.value.trim().toLowerCase()
  if (!raw)
    return []
  const kana = looksLikeRomaji(raw) ? romajiToHiragana(raw) : ''
  return kana && kana !== raw ? [raw, kana] : [raw]
})

function matches(d: DialogueListResponse['dialogues'][number]): boolean {
  if (needles.value.length === 0)
    return true
  const haystack = [d.title, d.situation, d.unitTitle, d.keywords]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return needles.value.some(n => haystack.includes(n))
}

const found = computed(() => dialogues.value.filter(d => (!level.value || d.level === level.value) && matches(d)))

/** Grouped by scenario, in the order the API returned them. */
const groups = computed(() => {
  const out = new Map<string, { title: string, items: DialogueListResponse['dialogues'] }>()
  for (const d of found.value) {
    const key = d.unit ?? 'other'
    const group = out.get(key) ?? { title: d.unitTitle ?? 'Other', items: [] }
    group.items.push(d)
    out.set(key, group)
  }
  return [...out.values()]
})

async function load() {
  loading.value = true
  errorMsg.value = ''
  try {
    dialogues.value = (await listDialogues(lang.code)).dialogues
  } catch {
    errorMsg.value = 'Could not load the conversations.'
    dialogues.value = []
  } finally {
    loading.value = false
  }
}

watch(() => lang.code, load)
onMounted(load)
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-2xl px-6 py-12">
      <h1 class="text-3xl font-semibold">
        Conversations
      </h1>
      <p class="mt-2 text-[var(--color-muted)]">
        Short exchanges you work through a turn at a time. Pick a reply and find out whether it
        works, and if not, why not.
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]">
        Under each one: how many of its words you already know. It rises as you learn, whether or
        not you have opened it.
      </p>

      <div v-if="!loading && !errorMsg" class="relative mt-6 max-w-sm">
        <Search class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
        <input
          v-model="query"
          type="search"
          placeholder="Search conversations"
          class="w-full rounded-lg border border-[var(--color-border)] bg-transparent py-2 pl-9 pr-3 text-base sm:text-sm outline-none transition focus:border-[var(--color-text)]"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
        >
      </div>
      <Segmented v-if="!loading && !errorMsg && levelOptions.length > 2" v-model="level" class="mt-4" label="Level" :options="levelOptions" />

      <p v-if="loading" class="mt-10 text-center text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="errorMsg" class="mt-10 text-center text-sm text-[var(--color-danger)]">
        {{ errorMsg }}
      </p>
      <p v-else-if="dialogues.length === 0" class="mt-10 text-center text-[var(--color-muted)]">
        No conversations yet.
      </p>
      <p v-else-if="found.length === 0" class="mt-10 text-center text-[var(--color-muted)]">
        <template v-if="query">
          Nothing matches &ldquo;{{ query }}&rdquo;{{ level ? ` at ${level}` : '' }}.
        </template>
        <template v-else>
          No {{ level }} conversations yet.
        </template>
      </p>

      <section v-for="group in groups" v-else :key="group.title" class="mt-8">
        <h2 class="text-sm uppercase tracking-wide text-[var(--color-muted)]">
          {{ group.title }}
        </h2>
        <!-- One to a line on a phone, picture beside the words: the title,
             situation, level and turns stack beside the scene rather than
             share the row with it. Columns start from `sm`. -->
        <ul class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <li v-for="d in group.items" :key="d.code">
            <router-link
              :to="ROUTES.CONVERSATION_DETAIL(d.code)"
              class="flex h-full overflow-hidden rounded-2xl border border-[var(--color-border)] transition hover:bg-[var(--color-card)] sm:flex-col"
            >
              <!--
                This conversation's own drawing, contained rather than cropped:
                these have breathing room designed in, and filling the box would
                cut it off. `aria-hidden` because the card's title and situation
                already say what it is.
              -->
              <span class="relative block aspect-[4/3] w-24 shrink-0 self-center bg-[var(--color-card)] sm:w-auto sm:self-auto">
                <img
                  v-if="d.image"
                  :src="d.image"
                  alt=""
                  aria-hidden="true"
                  class="h-full w-full object-contain"
                  loading="lazy"
                >
                <span v-if="d.learned || d.practised" class="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-[var(--color-success-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--color-success)]">
                  <Check class="h-3.5 w-3.5" aria-hidden="true" /> {{ d.learned ? 'Learned' : 'Practised' }}
                </span>
              </span>
              <span class="flex min-w-0 flex-1 flex-col p-3">
                <span class="block font-semibold leading-tight">{{ d.title }}</span>
                <span class="mt-1 line-clamp-2 block text-xs text-[var(--color-muted)]">{{ d.situation }}</span>
                <span class="mt-auto pt-2 text-xs text-[var(--color-muted)]">{{ d.level ? `${d.level} · ` : '' }}{{ d.turnCount }} turns</span>
                <CoverageBadge class="mt-0.5" :coverage="d.coverage" />
              </span>
            </router-link>
          </li>
        </ul>
      </section>
    </div>
  </AppShell>
</template>
