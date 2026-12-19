<script setup lang="ts">
import type { LessonListResponse } from '@nihongo/shared/types'
import type { ComponentPublicInstance } from 'vue'

import { Check, ChevronDown, Flag, Flower2, Layers, RotateCcw, Trophy } from 'lucide-vue-next'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

import { getLessons } from '@/api/lessons'
import JaText from '@/components/ja/ja-text.vue'
import AppShell from '@/components/layout/app-shell.vue'
import GettingStarted from '@/components/onboarding/getting-started.vue'
import CourseSheet from '@/components/path/course-sheet.vue'
import LanguageSheet from '@/components/path/language-sheet.vue'
import PathNode from '@/components/path/path-node.vue'
import ReviewShortcut from '@/components/path/review-shortcut.vue'
import StageUpModal from '@/components/study/stage-up-modal.vue'
import { useFurigana } from '@/composables/use-furigana'
import { useLessonFirst } from '@/composables/use-lesson-first'
import { useOutOfView } from '@/composables/use-out-of-view'
import { useToast } from '@/composables/use-toast'
import { ROUTES } from '@/constants'
import { buildCourses, checkpointLocked, defaultCourse, pathProgress } from '@/lib/course-path'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * Home: the course as a path.
 *
 * Chapters run down the page, each a short string of lessons with a
 * checkpoint at the end; the lesson to do next is lit, and the page opens
 * scrolled to it. Above the path, the two things that are due every day
 * whatever course you are on: reviews, and today's new words.
 *
 * Which course the path shows (the writing system, or a level's grammar) is
 * chosen from the sheet under the course name, and remembered on the device.
 */

// ============ Stores ============
const lang = useLanguageStore()
const { mode: furiganaMode } = useFurigana()
const languageLabel = computed(() => furiganaMode.value === 'romaji' || furiganaMode.value === 'kana'
  ? lang.current?.name ?? 'Japanese'
  : lang.current?.nativeName ?? '日本語')
const store = useTodayStore()

// ============ Composables ============
const { wordsOpen, learnWordsAnyway } = useLessonFirst()
const toast = useToast()

// ============ Reactive State ============
const list = ref<LessonListResponse | null>(null)
const loading = ref(true)
const failed = ref(false)
const sheetOpen = ref(false)
/** The language sheet, from the language at the top: not the course sheet. */
const languageOpen = ref(false)
const chosen = ref<string | null>(localStorage.getItem('go-course'))
/** The pinned header, and the Review card under it: the shortcut shows once the card is out of sight. */
const header = ref<HTMLElement | null>(null)
const reviewCard = ref<ComponentPublicInstance | null>(null)
const { outOfView: reviewOutOfView } = useOutOfView(reviewCard, header)

// ============ Computed Properties ============
const today = computed(() => store.today)
/** Where Review goes, for the card and the floating shortcut alike. */
const reviewTo = computed(() => (today.value?.due ?? 0) > 0 ? ROUTES.REVIEW : ROUTES.DUE)
const courses = computed(() => list.value ? buildCourses(list.value) : [])
const course = computed(() => courses.value.find(c => c.key === chosen.value)
  ?? courses.value.find(c => c.key === defaultCourse(courses.value, list.value?.next?.slug))
  ?? null)
/** The first lesson not done on this course, and the lessons waiting behind it. */
const progress = computed(() => pathProgress(course.value))
const nextSlug = computed(() => progress.value.current?.slug ?? null)
const percent = computed(() => course.value && course.value.total
  ? Math.round(course.value.completed / course.value.total * 100)
  : 0)

/** New words still to come today: the rest of the limit, never more than the stage has. */
const newLeft = computed(() => Math.max(0, Math.min(
  (today.value?.newLimit ?? 0) - (today.value?.newToday ?? 0),
  today.value?.newAvailable ?? Number.POSITIVE_INFINITY
)))
const lessonFirst = computed(() => today.value?.lessonFirst ?? null)
const wordsReady = computed(() => wordsOpen(lessonFirst.value))
const celebrate = computed(() => today.value?.celebrate ?? null)

/** Banner colours for sections, in turn, as a path's chapters change colour. */
const BANNERS = ['bg-[var(--color-sun-soft)]', 'bg-[var(--color-success-soft)]', 'bg-[var(--color-cloud)]']

// ============ Watchers ============
watch(() => lang.code, () => {
  void load()
})
watch(() => course.value?.key, (next, before) => {
  if (before !== undefined && next !== before)
    void scrollToCurrent()
})

// ============ Lifecycle Hooks ============
onMounted(async () => {
  void store.refresh(lang.code, true)
  await load()
  await scrollToCurrent()
})

// ============ Methods ============
async function load() {
  loading.value = true
  failed.value = false
  try {
    list.value = await getLessons(lang.code)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

/** A tap on a locked lesson says which one comes first, rather than doing nothing. */
function explainLocked() {
  const first = progress.value.current
  toast.warning(first ? `Finish ${first.title} first. Lessons open one after another.` : 'Finish the lessons before this one first.')
}

function explainCheckpoint() {
  toast.warning('The checkpoint opens once every lesson in this chapter is done.')
}

/** Bring the current lesson into view: on arrival, and on changing course. */
async function scrollToCurrent() {
  await nextTick()
  document.getElementById('path-current')?.scrollIntoView({ block: 'center' })
}

function selectCourse(key: string) {
  chosen.value = key
  localStorage.setItem('go-course', key)
  sheetOpen.value = false
  window.scrollTo({ top: 0 })
}

function checkpointLink(chapter: { checkpoint: string, checkpointPassed: boolean, number: number, lessons: Array<{ slug: string }> }) {
  return {
    path: ROUTES.CHECKPOINT,
    query: {
      ref: chapter.checkpoint,
      chapter: String(chapter.number),
      lessons: chapter.lessons.map(l => l.slug).join(','),
      ...(chapter.checkpointPassed ? { passed: '1' } : {})
    }
  }
}
</script>

<template>
  <AppShell>
    <StageUpModal :celebration="celebrate" :language-code="lang.code" />

    <!-- The course you are on, and the streak, pinned while the path scrolls. -->
    <header ref="header" class="sticky top-0 z-20 bg-[var(--color-bg)]/95 backdrop-blur-sm">
      <div class="mx-auto max-w-xl px-4 pb-3 pt-4">
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="flex items-center gap-1 rounded-full py-1 text-sm text-[var(--color-muted)]"
            aria-label="Choose a language"
            @click="languageOpen = true"
          >
            <span class="h-3 w-3 rounded-full bg-[var(--color-danger)]" aria-hidden="true" />
            <!-- Its own name, except to someone who has asked not to be shown kanji. -->
            <span style="font-family: var(--font-jp)">{{ languageLabel }}</span>
            <ChevronDown class="h-4 w-4" />
          </button>
          <RouterLink
            v-if="today"
            :to="ROUTES.STREAK"
            class="ml-auto flex items-center gap-1 font-semibold tabular-nums"
            :aria-label="`${today.streak.current}-day streak`"
          >
            <Flower2
              class="h-6 w-6"
              :class="today.streak.studiedToday ? 'text-[var(--color-streak)]' : 'text-[var(--color-border)]'"
              :stroke-width="2.2"
            />
            {{ today.streak.current }}
          </RouterLink>
          <RouterLink
            :to="ROUTES.CHALLENGES"
            class="btn-primary flex h-9 w-9 items-center justify-center rounded-full border"
            :class="today ? '' : 'ml-auto'"
            aria-label="Challenges"
          >
            <Trophy class="h-[1.1rem] w-[1.1rem]" />
          </RouterLink>
        </div>
        <div class="mt-2 flex items-center gap-4">
          <button type="button" class="flex min-w-0 items-center gap-1 font-semibold" @click="sheetOpen = true">
            <span class="truncate">{{ course?.title ?? 'Your course' }}</span>
            <ChevronDown class="h-4 w-4 shrink-0" />
          </button>
          <span class="ml-auto h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-[var(--color-surface)]" :aria-label="`${percent}% of this course`">
            <span class="block h-full rounded-full bg-[var(--color-success)]" :style="{ width: `${percent}%` }" />
          </span>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-xl px-4 pb-10">
      <GettingStarted />

      <!-- Every day, whatever the course: what is due, and today's words. -->
      <div v-if="today" class="mt-2 grid grid-cols-2 gap-3">
        <RouterLink
          ref="reviewCard"
          :to="reviewTo"
          class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 transition hover:border-[var(--color-primary)]"
        >
          <span class="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <RotateCcw class="h-4 w-4" /> Review
          </span>
          <span class="mt-1 block text-2xl font-bold tabular-nums">{{ today.due }}</span>
          <span class="block text-xs text-[var(--color-muted)]">{{ today.due > 0 ? 'waiting for you' : 'all rested' }}</span>
        </RouterLink>
        <component
          :is="lessonFirst && !wordsReady && newLeft > 0 ? 'button' : 'router-link'"
          :to="lessonFirst && !wordsReady && newLeft > 0 ? undefined : ROUTES.LEARN"
          type="button"
          class="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-left transition hover:border-[var(--color-primary)]"
          @click="lessonFirst && !wordsReady && newLeft > 0 ? learnWordsAnyway(lessonFirst) : undefined"
        >
          <span class="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Layers class="h-4 w-4" /> New words
          </span>
          <span class="mt-1 block text-2xl font-bold tabular-nums">{{ newLeft }}</span>
          <span class="block text-xs text-[var(--color-muted)]">
            {{ lessonFirst && !wordsReady && newLeft > 0 ? 'after today\'s lesson' : newLeft > 0 ? 'left for today' : 'done for today' }}
          </span>
        </component>
      </div>

      <p v-if="loading && !list" class="mt-16 text-center text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="failed" class="mt-16 text-center text-[var(--color-muted)]">
        Could not load your course. Check your connection.
      </p>

      <template v-else-if="course">
        <section v-for="(sec, si) in course.sections" :key="sec.key">
          <div v-for="(chapter, ci) in sec.chapters" :key="chapter.checkpoint" class="mt-8">
            <h2 class="text-3xl font-bold">
              Chapter {{ chapter.number }}
            </h2>
            <p
              class="mt-1 flex items-center gap-1.5 text-sm"
              :class="chapter.completed === chapter.lessons.length ? 'text-[var(--color-success)]' : 'text-[var(--color-muted)]'"
            >
              {{ chapter.completed }}/{{ chapter.lessons.length }} lessons completed
              <span
                v-if="chapter.completed === chapter.lessons.length"
                class="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-success)] text-[var(--btn-text)]"
              >
                <Check class="h-3 w-3" :stroke-width="3.5" />
              </span>
            </p>

            <div
              v-if="ci === 0"
              class="mt-4 flex items-center justify-between rounded-xl px-4 py-3 font-semibold"
              :class="BANNERS[si % BANNERS.length]"
            >
              {{ sec.title }}
            </div>
            <p v-if="ci === 0 && sec.description" class="mt-2 px-1 text-sm text-[var(--color-muted)]">
              <JaText :text="sec.description" :segments="sec.descriptionFurigana" />
            </p>

            <div class="mt-2">
              <PathNode
                v-for="(l, li) in chapter.lessons"
                :key="l.slug"
                :lesson="l"
                :current="l.slug === nextSlug"
                :locked="progress.locked.has(l.slug)"
                :join-above="li > 0"
                @blocked="explainLocked"
              />

              <!-- The checkpoint: the chapter's questions, mixed, before moving on. -->
              <component
                :is="checkpointLocked(chapter) ? 'button' : RouterLink"
                v-bind="checkpointLocked(chapter) ? { 'type': 'button', 'aria-disabled': 'true' } : { to: checkpointLink(chapter) }"
                class="relative -ml-3 flex w-full items-center gap-4 rounded-2xl bg-[var(--color-sun-soft)] py-3 pl-3 pr-4 text-left"
                :class="checkpointLocked(chapter) ? 'opacity-60' : ''"
                @click="checkpointLocked(chapter) && explainCheckpoint()"
              >
                <span class="absolute left-[3rem] top-0 h-3 w-[3px] -translate-x-1/2 bg-[var(--color-border)]" aria-hidden="true" />
                <span
                  class="relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border-[3px] bg-[var(--color-card)]"
                  :class="chapter.checkpointPassed ? 'border-[var(--color-success)]' : 'border-[var(--color-sun)]'"
                >
                  <Flag class="h-7 w-7 text-[var(--color-success)]" :fill="chapter.checkpointPassed ? 'currentColor' : 'none'" />
                  <span
                    v-if="chapter.checkpointPassed"
                    class="absolute -bottom-1.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-success)] text-[var(--btn-text)]"
                  >
                    <Check class="h-3 w-3" :stroke-width="3.5" />
                  </span>
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block text-lg font-semibold">Checkpoint</span>
                  <span class="block text-sm">
                    {{ chapter.checkpointPassed ? 'Passed. Take it again any time.' : 'Test your skills before you move to the next chapter.' }}
                  </span>
                </span>
              </component>
            </div>
          </div>
        </section>
      </template>

      <p v-else-if="!loading" class="mt-16 text-center text-[var(--color-muted)]">
        No lessons yet for this language.
      </p>
    </div>

    <ReviewShortcut :visible="!!today && reviewOutOfView" :to="reviewTo" :due="today?.due ?? 0" />

    <LanguageSheet :open="languageOpen" @close="languageOpen = false" />
    <CourseSheet
      :open="sheetOpen"
      :courses="courses"
      :selected="course?.key ?? null"
      @close="sheetOpen = false"
      @select="selectCourse"
    />
  </AppShell>
</template>
