<script setup lang="ts">
import type { LessonQuestion } from '@nihongo/shared/types'

import { XP_FOR_ACTIVITY } from '@nihongo/shared/types'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { recordActivity } from '@/api/activities'
import { getLesson } from '@/api/lessons'
import AppShell from '@/components/layout/app-shell.vue'
import QuizRunner from '@/components/session/quiz-runner.vue'
import SessionBar from '@/components/session/session-bar.vue'
import SessionComplete from '@/components/session/session-complete.vue'
import StreakMoment from '@/components/session/streak-moment.vue'
import Button from '@/components/ui/button.vue'
import { useFurigana } from '@/composables/use-furigana'
import { ROUTES } from '@/constants'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * A chapter's checkpoint: questions from each of its lessons, mixed, before
 * moving on.
 *
 * Graded here like a lesson's quiz and, like it, never sent to the
 * scheduler. Passing is recorded as a `checkpoint` activity under the
 * chapter's ref, which is how the path knows to draw the flag green; it
 * counts for the streak and earns XP once a day like any activity.
 */

// ============ Stores ============
const route = useRoute()
const router = useRouter()
const lang = useLanguageStore()
const todayStore = useTodayStore()

// ============ Composables ============
const { mode, loadKnownKanji, loadSettings, toggleReadings } = useFurigana()

// ============ Constants ============
/** Questions taken from each lesson. */
const PER_LESSON = 2
/** The most a checkpoint asks. */
const MAX_QUESTIONS = 12
/** The share right first time that passes. */
const PASS_MARK = 0.7

// ============ Reactive State ============
const phase = ref<'loading' | 'quiz' | 'done' | 'streak' | 'empty'>('loading')
const questions = ref<LessonQuestion[]>([])
const progress = ref({ answered: 0, total: 1 })
const combo = ref(0)
const result = ref({ right: 0, total: 0, missed: [] as string[] })
/** The quiz is remounted for a retry, with a fresh draw. */
const attempt = ref(0)
let countedBefore = true

// ============ Computed Properties ============
const ref_ = computed(() => String(route.query.ref ?? ''))
const chapter = computed(() => String(route.query.chapter ?? ''))
const slugs = computed(() => String(route.query.lessons ?? '').split(',').filter(Boolean))
const passed = computed(() => result.value.total > 0 && result.value.right / result.value.total >= PASS_MARK)

// ============ Lifecycle Hooks ============
onMounted(async () => {
  countedBefore = todayStore.today?.streak.studiedToday ?? true
  void loadKnownKanji(lang.code)
  void loadSettings()
  await draw()
})

// ============ Methods ============
function shuffle<T>(items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

/** A couple of questions from every lesson in the chapter, in a random order. */
async function draw() {
  phase.value = 'loading'
  const lessons = await Promise.all(slugs.value.map(s => getLesson(s, lang.code).catch(() => null)))
  const pool = lessons.flatMap(l => shuffle(l?.questions ?? []).slice(0, PER_LESSON))
  questions.value = shuffle(pool).slice(0, MAX_QUESTIONS)
  progress.value = { answered: 0, total: questions.value.length }
  combo.value = 0
  attempt.value += 1
  phase.value = questions.value.length > 0 ? 'quiz' : 'empty'
}

function finish(outcome: { right: number, total: number, missed: string[] }) {
  result.value = outcome
  phase.value = 'done'
  if (passed.value && ref_.value) {
    void recordActivity({
      kind: 'checkpoint',
      refId: ref_.value,
      score: outcome.right,
      total: outcome.total
    }, lang.code)
  }
}

async function afterDone() {
  if (passed.value && !countedBefore) {
    await todayStore.refresh(lang.code, true)
    if (todayStore.today?.streak.studiedToday) {
      phase.value = 'streak'
      return
    }
  }
  void router.push(ROUTES.TODAY)
}
</script>

<template>
  <AppShell immersive bare>
    <SessionBar
      v-if="phase === 'quiz' || phase === 'loading'"
      :progress="progress.answered / Math.max(1, progress.total)"
      :combo="combo"
      :close-to="ROUTES.TODAY"
      :furigana="mode !== 'off'"
      @toggle-furigana="toggleReadings"
    />
    <div class="mx-auto max-w-xl px-5 pb-40 pt-2">
      <p v-if="phase === 'loading'" class="mt-16 text-center text-[var(--color-muted)]">
        Gathering the chapter's questions…
      </p>

      <template v-else-if="phase === 'quiz'">
        <p class="mb-2 text-center text-sm font-semibold text-[var(--color-muted)]">
          Checkpoint{{ chapter ? ` · Chapter ${chapter}` : '' }}
        </p>
        <QuizRunner
          :key="attempt"
          :questions="questions"
          @progress="(a, n, c) => { progress = { answered: a, total: n }; combo = c }"
          @finished="finish"
        />
      </template>

      <SessionComplete
        v-else-if="phase === 'done'"
        :right="result.right"
        :total="result.total"
        :xp="passed && route.query.passed !== '1' ? XP_FOR_ACTIVITY.checkpoint : null"
        :note="passed
          ? `Checkpoint passed. Chapter ${chapter} is done: on to the next.`
          : `${Math.ceil(result.total * PASS_MARK)} right first time passes. Have another look at the lessons, then try again.`"
        :continue-label="passed ? 'Continue' : 'Back to the path'"
        @continue="afterDone"
      >
        <Button v-if="!passed" class="mt-6" variant="ghost" @click="draw">
          Try again
        </Button>
      </SessionComplete>

      <StreakMoment
        v-else-if="phase === 'streak'"
        :streak="todayStore.today?.streak.current ?? 1"
        @continue="router.push(ROUTES.TODAY)"
      />

      <div v-else class="mt-16 text-center">
        <p class="text-[var(--color-muted)]">
          This chapter has no questions to ask yet.
        </p>
        <Button class="mt-6" :to="ROUTES.TODAY">
          Back to the path
        </Button>
      </div>
    </div>
  </AppShell>
</template>
