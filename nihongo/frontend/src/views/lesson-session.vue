<script setup lang="ts">
import type { LessonDetail, LessonQuestion, LessonSummary } from '@nihongo/shared/types'

import { computed, onMounted, ref, shallowRef } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { completeLesson, getLesson, getLessons } from '@/api/lessons'
import { markLessonSeen } from '@/api/study'
import JaText from '@/components/ja/ja-text.vue'
import AppShell from '@/components/layout/app-shell.vue'
import QuizRunner from '@/components/session/quiz-runner.vue'
import SessionBar from '@/components/session/session-bar.vue'
import SessionComplete from '@/components/session/session-complete.vue'
import StreakMoment from '@/components/session/streak-moment.vue'
import GrammarLesson from '@/components/study/grammar-lesson.vue'
import KanaLesson from '@/components/study/kana-lesson.vue'
import Button from '@/components/ui/button.vue'
import { useFurigana } from '@/composables/use-furigana'
import { ROUTES } from '@/constants'
import { buildCourses, nextInCourse } from '@/lib/course-path'
import { isNetworkError, queueAction } from '@/offline/queue'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * One lesson: learn it, then answer questions on it.
 *
 * Graded here, in the browser, and never sent to the scheduler. A question
 * answered half a minute after reading the explanation says nothing about
 * whether it will be remembered next week, and `srs_cards` is a fold over the
 * review log — one fabricated entry inflates every interval after it, forever.
 * What IS sent, on completion, is the score and the list of questions missed:
 * enough for the topic to enter review and for the missed ones to come back
 * first.
 */
const route = useRoute()
const router = useRouter()
const lang = useLanguageStore()
const todayStore = useTodayStore()
const { mode, loadKnownKanji, loadSettings, toggleReadings } = useFurigana()

type Phase = 'teach' | 'quiz' | 'done' | 'streak'

/** Where the teach deck is, so the bar fills while it is read. */
const teachStep = ref({ index: 0, total: 1 })
/** Right answers in a row, which warms the bar. */
const combo = ref(0)
/** XP the finished lesson earned, once the server says. */
const earned = ref<number | null>(null)
/** Whether today already counted before this lesson: if not, the streak moment follows. */
let countedBefore = true

const detail = shallowRef<LessonDetail | null>(null)
/** The lesson to go on to once this one is done. */
const nextLesson = ref<Pick<LessonSummary, 'slug' | 'title' | 'titleFurigana'> | null>(null)
const loading = ref(true)
const phase = ref<Phase>('teach')

/** The questions, once the deck is read. The runner asks them. */
const questions = ref<LessonQuestion[]>([])
/** How the quiz went, once it ends. */
const result = ref<{ right: number, total: number, missed: string[] }>({ right: 0, total: 0, missed: [] })
/** How far through the quiz, for the bar. */
const quizProgress = ref({ answered: 0, total: 1 })

async function finish(outcome: { right: number, total: number, missed: string[] }) {
  result.value = outcome
  phase.value = 'done'
  const slug = String(route.params.slug)
  const score = outcome.total === 0 ? 100 : Math.round((outcome.right / outcome.total) * 100)
  const missedPromptIds = outcome.missed
  try {
    earned.value = (await completeLesson(slug, { score, missedPromptIds }, lang.code)).xp
  } catch (e) {
    // The lesson still happened. Offline, it is queued and sent once the
    // phone is back — it used to be lost, and the topic never reached review.
    if (isNetworkError(e))
      await queueAction({ type: 'lessonComplete', languageCode: lang.code, slug, score, missedPromptIds })
  }
  // What comes after, so the done screen leads somewhere instead of back to a list.
  // The next lesson in path order on this lesson's course: the same one Home
  // now opens on, so "Next" never points past a lesson still waiting.
  try {
    nextLesson.value = nextInCourse(buildCourses(await getLessons(lang.code)), slug)
  } catch {
    nextLesson.value = null
  }
}

/**
 * How far through the whole lesson: the teach deck is the first third, the
 * quiz the rest, each question answered (for good) a step.
 */
const progress = computed(() => {
  if (phase.value === 'teach')
    return (teachStep.value.index / Math.max(1, teachStep.value.total)) * 0.3
  if (phase.value === 'quiz')
    return 0.3 + 0.7 * (quizProgress.value.answered / Math.max(1, quizProgress.value.total))
  return 1
})

/** After the score: today's streak, the first time today counts, then home. */
async function afterDone() {
  if (phase.value === 'done' && !countedBefore) {
    await todayStore.refresh(lang.code, true)
    if (todayStore.today?.streak.studiedToday) {
      phase.value = 'streak'
      return
    }
  }
  void router.push(ROUTES.TODAY)
}

function startQuiz() {
  // Reading the explanation is what admits a topic to review, so record it the
  // moment the deck is finished rather than waiting for the quiz. Someone who
  // reads a lesson and walks away has still met it, and should meet it again in
  // review rather than be shown it cold as though it were new.
  if (detail.value)
    void markLessonSeen(detail.value.studyItemId).catch(() => {})

  questions.value = [...(detail.value?.questions ?? [])]
  quizProgress.value = { answered: 0, total: questions.value.length }
  if (questions.value.length > 0)
    phase.value = 'quiz'
  else
    void finish({ right: 0, total: 0, missed: [] })
}

onMounted(async () => {
  countedBefore = todayStore.today?.streak.studiedToday ?? true
  void loadKnownKanji(lang.code)
  void loadSettings()
  try {
    detail.value = await getLesson(String(route.params.slug), lang.code)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <AppShell immersive bare>
    <SessionBar
      v-if="phase === 'teach' || phase === 'quiz'"
      :progress="progress"
      :close-to="ROUTES.TODAY"
      :furigana="phase === 'quiz' ? mode !== 'off' : null"
      :english-option="Boolean(detail?.lesson)"
      @toggle-furigana="toggleReadings"
    />
    <div class="mx-auto max-w-xl px-5 pb-40 pt-2">
      <p v-if="loading" class="mt-16 text-center text-[var(--color-muted)]">
        Loading…
      </p>

      <template v-else-if="detail">
        <!-- TEACH — the same deck the study introduction shows, so a topic
             reads identically wherever you meet it. -->
        <KanaLesson
          v-if="phase === 'teach' && detail.kana"
          :kana="detail.kana"
          :finish-label="detail.questions.length > 0 ? 'Quiz me' : 'Got it'"
          @step="(i, n) => teachStep = { index: i, total: n }"
          @done="startQuiz"
        />

        <GrammarLesson
          v-else-if="phase === 'teach' && detail.lesson"
          :lesson="detail.lesson"
          :finish-label="detail.questions.length > 0 ? 'Quiz me' : 'Got it'"
          @step="(i, n) => teachStep = { index: i, total: n }"
          @done="startQuiz"
        />

        <!-- QUIZ -->
        <QuizRunner
          v-else-if="phase === 'quiz'"
          :questions="questions"
          @progress="(a, n, c) => { quizProgress = { answered: a, total: n }; combo = c }"
          @finished="finish"
        />

        <!-- DONE -->
        <SessionComplete
          v-else-if="phase === 'done'"
          :right="result.right"
          :total="result.total"
          :xp="earned"
          :note="result.missed.length > 0
            ? `${result.missed.length} ${result.missed.length === 1 ? 'question' : 'questions'} to see again: ${result.missed.length === 1 ? 'it comes' : 'they come'} first when this topic comes round in review.`
            : 'This topic is now in your reviews, and comes back as you go.'"
          @continue="afterDone"
        >
          <div class="mt-6 flex flex-wrap justify-center gap-3">
            <!-- A missed question is due straight away: review it while the
                 lesson is fresh, rather than meet it cold days later. -->
            <Button v-if="result.missed.length > 0" variant="ghost" :to="ROUTES.REVIEW">
              Review the {{ result.missed.length === 1 ? 'one' : 'ones' }} you missed
            </Button>
            <Button v-if="nextLesson" variant="ghost" :to="ROUTES.LESSON_DETAIL(nextLesson.slug)">
              Next: <span style="font-family: var(--font-jp)"><JaText :text="nextLesson.title" :segments="nextLesson.titleFurigana" /></span>
            </Button>
          </div>
        </SessionComplete>

        <StreakMoment
          v-else-if="phase === 'streak'"
          :streak="todayStore.today?.streak.current ?? 1"
          @continue="router.push(ROUTES.TODAY)"
        />
      </template>

      <p v-else class="mt-16 text-center text-[var(--color-muted)]">
        That lesson doesn't exist.
      </p>
    </div>
  </AppShell>
</template>
