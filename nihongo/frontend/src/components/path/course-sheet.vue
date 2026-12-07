<script setup lang="ts">
import { BookOpenText, Brush, ChevronRight, Layers, Map as MapIcon, Waves } from 'lucide-vue-next'

import type { buildCourses } from '@/lib/course-path'

import BottomSheet from '@/components/ui/bottom-sheet.vue'
import { ROUTES } from '@/constants'
import { useLanguageStore } from '@/store/language'

/**
 * Choose your course: the writing system, then each level's grammar, then
 * the words and kanji, which come through their own daily queue rather than
 * a path. The language itself is chosen here too, when there is more than one.
 */
interface Props {
  open: boolean
  courses: ReturnType<typeof buildCourses>
  selected: string | null
}

defineProps<Props>()

const emit = defineEmits<{ close: [], select: [key: string] }>()

// ============ Stores ============
const lang = useLanguageStore()

// ============ Constants ============
/** A colour per course badge, so a level is recognised before it is read. */
const BADGE: Record<string, string> = {
  kana: 'bg-[var(--color-sky)]',
  N5: 'bg-[var(--color-sage)]',
  N4: 'bg-[var(--color-accent)]',
  N3: 'bg-[var(--color-muted)]',
  N2: 'bg-[var(--color-streak)]',
  N1: 'bg-[var(--color-primary)]'
}

const MORE = [
  { to: ROUTES.LEARN, icon: Layers, title: 'Today\'s new words', text: 'Words, kanji and kana, a few a day, from the stage you are on.' },
  { to: ROUTES.COURSE, icon: MapIcon, title: 'Word and kanji stages', text: 'Every stage of vocabulary, and how far through each you are.' },
  { to: ROUTES.WRITING, icon: Brush, title: 'Writing', text: 'Kana and kanji, stroke by stroke.' },
  { to: ROUTES.SOUND_SERIES, icon: Waves, title: 'Sound families', text: 'Parts that tell you how a kanji is read.' },
  { to: ROUTES.GRAMMAR, icon: BookOpenText, title: 'Grammar reference', text: 'Look up any pattern, at any level.' }
]

function chapterCount(course: ReturnType<typeof buildCourses>[number]): number {
  return course.sections.reduce((n, s) => n + s.chapters.length, 0)
}
</script>

<template>
  <BottomSheet :open="open" label="Choose your course" size="tall" @close="emit('close')">
    <template #header>
      <p class="text-center text-base font-semibold">
        Course
      </p>
    </template>

    <template v-if="lang.hasChoice">
      <p class="mt-2 text-sm font-semibold">
        Language
      </p>
      <div class="mt-2 flex flex-wrap gap-2">
        <button
          v-for="l in lang.languages"
          :key="l.code"
          type="button"
          class="rounded-full border px-4 py-2 text-sm transition"
          :class="l.code === lang.code ? 'border-[var(--color-primary)] text-[var(--color-primary)]' : 'border-[var(--color-border)]'"
          :disabled="l.itemCount === 0"
          @click="lang.select(l.code)"
        >
          {{ l.nativeName }}
        </button>
      </div>
    </template>

    <p class="mt-3 text-[var(--color-muted)]">
      Choose your course.
    </p>
    <ul class="mt-3 space-y-3">
      <li v-for="c in courses" :key="c.key">
        <button
          type="button"
          class="w-full rounded-2xl border-2 bg-[var(--color-card)] p-4 text-left transition"
          :class="c.key === selected ? 'border-[var(--color-primary)]' : 'border-[var(--color-border)] hover:border-[color-mix(in_srgb,var(--color-primary)_40%,transparent)]'"
          @click="emit('select', c.key)"
        >
          <span class="flex items-center gap-3">
            <span
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
              :class="BADGE[c.key] ?? 'bg-[var(--color-primary)]'"
              :style="c.key === 'kana' ? 'font-family: var(--font-jp)' : ''"
            >{{ c.badge }}</span>
            <span class="min-w-0 flex-1">
              <span class="block font-semibold">{{ c.title }}</span>
              <span class="block text-sm text-[var(--color-muted)]">{{ chapterCount(c) }} chapters · {{ c.completed }}/{{ c.total }} lessons</span>
            </span>
          </span>
          <span class="mt-3 block text-sm">{{ c.description }}</span>
          <span class="mt-3 block h-1.5 overflow-hidden rounded-full bg-[var(--color-surface)]">
            <span class="block h-full rounded-full bg-[var(--color-success)]" :style="{ width: `${c.total ? Math.round(c.completed / c.total * 100) : 0}%` }" />
          </span>
        </button>
      </li>
    </ul>

    <p class="mt-8 font-semibold">
      Words and kanji
    </p>
    <ul class="mt-3 space-y-3">
      <li v-for="m in MORE" :key="m.to">
        <router-link
          :to="m.to"
          class="flex items-center gap-3 rounded-2xl border-2 border-[var(--color-border)] bg-[var(--color-card)] p-4 transition hover:border-[color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
          @click="emit('close')"
        >
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-cloud)] text-[var(--color-primary)]">
            <component :is="m.icon" class="h-5 w-5" />
          </span>
          <span class="min-w-0 flex-1">
            <span class="block font-semibold">{{ m.title }}</span>
            <span class="block text-sm text-[var(--color-muted)]">{{ m.text }}</span>
          </span>
          <ChevronRight class="h-5 w-5 shrink-0 text-[var(--color-muted)]" />
        </router-link>
      </li>
    </ul>
  </BottomSheet>
</template>
