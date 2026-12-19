<script setup lang="ts">
import type { AnswerScript } from '@nihongo/shared/constants'
import type { FuriganaSegment, LessonQuestion } from '@nihongo/shared/types'

import { ANSWER_SCRIPT_INFO, answerScriptFor, gradeAnswer } from '@nihongo/shared/lib'
import { furiganaSegmentSchema, glossedTokenSchema } from '@nihongo/shared/types'
import { Volume2 } from 'lucide-vue-next'
import { computed, nextTick, ref, watch } from 'vue'

import JaText from '@/components/ja/ja-text.vue'
import FeedbackPanel from '@/components/session/feedback-panel.vue'
import AnswerCue from '@/components/study/answer-cue.vue'
import ChoiceInput from '@/components/study/choice-input.vue'
import ClozePrompt from '@/components/study/cloze-prompt.vue'
import OrderInput from '@/components/study/order-input.vue'
import Button from '@/components/ui/button.vue'
import Input from '@/components/ui/input.vue'
import { answerModeFor, instructionFor, scriptFor } from '@/composables/use-answer-mode'
import { useAnswerStreak } from '@/composables/use-answer-streak'
import { playAudio } from '@/composables/use-audio'
import { useFurigana } from '@/composables/use-furigana'
import { useScriptChange } from '@/composables/use-script-change'
import { displaySize } from '@/lib/display-size'

/**
 * A run of lesson questions, asked one at a time and graded here.
 *
 * Shared by a lesson's quiz and a chapter's checkpoint. Nothing it grades
 * reaches the scheduler: a question answered a minute after the explanation
 * is not evidence of memory (see `lesson-session.vue`). It reports how far
 * through it is, and at the end the score and every question missed.
 *
 * A choice checks itself on tap; a typed or built answer has a Check button
 * along the bottom. Either way the result rises from the bottom in the
 * feedback panel, with the answer and why, and one button to go on.
 */
interface Props {
  questions: LessonQuestion[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  progress: [answered: number, total: number, combo: number]
  finished: [result: { right: number, total: number, missed: string[] }]
}>()

// ============ Composables ============
const { recordAnswer, releaseCelebration } = useAnswerStreak()
const { mode, knownKanji } = useFurigana()

/** Right answers in a row, which warms the session bar. */
const combo = ref(0)

/** The questions still to ask. Missed ones are pushed back on for a second go. */
const queue = ref<LessonQuestion[]>([...props.questions])
const answered = ref(0)
const firstTimeRight = ref(0)
/** Every question missed at any point, which is what comes back in review. */
const missed = ref<Set<string>>(new Set())
/**
 * How many times each question has been asked this session.
 *
 * A missed question is asked again, as Bunpo does — but only once more. Asking
 * until it is right sounds kinder and is a trap: a typed question you cannot
 * answer becomes an infinite loop with no way out but leaving, and the reader
 * who most needs to move on is the one held there. Two attempts, then the
 * lesson continues; the miss is recorded either way, so review brings it back.
 */
const attempts = ref<Map<string, number>>(new Map())

const answer = ref('')
const placed = ref<number[]>([])
const revealed = ref(false)
const correct = ref(false)

const question = computed(() => queue.value[0])
/** What the question wants, said above the answer as Study says it. */
const total = computed(() => props.questions.length)

/** Typed, or picked from options, or built from tiles: the "Pick instead of typing" setting decides. */
const answerMode = computed(() => answerModeFor(question.value))
const answerScript = computed<AnswerScript | null>(() => question.value ? scriptFor(answerScriptFor(question.value), answerMode.value) : null)
const { changed: scriptChanged } = useScriptChange(question, answerScript)
const answerPlaceholder = computed(() => (answerScript.value && ANSWER_SCRIPT_INFO[answerScript.value].placeholder) || 'Your answer')
const isChoice = computed(() => question.value?.inputMode === 'choice' || answerMode.value === 'pick')
const isOrdering = computed(() => question.value?.inputMode === 'ordering' || answerMode.value === 'tiles')
// Dictation and listening ask about the SOUND, so the clip is the question
// rather than a hint beside it.
const isListening = computed(() =>
  question.value?.templateCode === 'dictation' || question.value?.templateCode === 'listening')

const choices = computed(() => {
  const q = question.value
  if (!q)
    return []
  // A typed question's options come shuffled from the server, stable per question.
  if (answerMode.value === 'pick' && q.typedChoices?.kind === 'pick')
    return q.typedChoices.options
  const options = [q.answer.primary, ...q.distractors.filter((d): d is string => typeof d === 'string')]
  // Stable per question rather than per render, or the options reshuffle under
  // the reader's finger between clicking and the reveal.
  return [...new Set(options)].sort((a, b) => a.localeCompare(b))
})

const orderTiles = computed(() => {
  const q = question.value
  if (answerMode.value === 'tiles' && q?.typedChoices?.kind === 'tiles')
    return q.typedChoices.tiles
  const t = q?.prompt?.tokens
  return Array.isArray(t) ? t.filter((x): x is string => typeof x === 'string') : []
})
/**
 * The prompt is an open record on the wire, so its optional parts are parsed
 * against their schemas here rather than assumed: a part in the wrong shape
 * shows nothing extra instead of breaking the question.
 */
type FuriganaSegments = FuriganaSegment[]

const tokensSchema = glossedTokenSchema.array()
const segmentsSchema = furiganaSegmentSchema.array()

function parsed<T>(schema: { safeParse: (v: unknown) => { success: true, data: T } | { success: false } }, value: unknown, fallback: T): T {
  const result = schema.safeParse(value)
  return result.success ? result.data : fallback
}

/** Readings for each order tile, by tile text; a tile whose readings do not parse just has none. */
const tileFurigana = computed(() => {
  const raw = question.value?.prompt?.tokenFurigana
  const out: Record<string, FuriganaSegments> = {}
  if (raw && typeof raw === 'object') {
    for (const [tile, value] of Object.entries(raw)) {
      const segments = parsed(segmentsSchema, value, null)
      if (segments)
        out[tile] = segments
    }
  }
  return out
})

/** The cloze sentence's words and furigana, attached by the server. */
const clozeTokens = computed(() => ({
  before: parsed(tokensSchema, question.value?.prompt?.beforeTokens, []),
  after: parsed(tokensSchema, question.value?.prompt?.afterTokens, [])
}))
const clozeSegments = computed(() => ({
  before: parsed(segmentsSchema, question.value?.prompt?.beforeFurigana, []),
  after: parsed(segmentsSchema, question.value?.prompt?.afterFurigana, [])
}))

/** How the Japanese on this question reads; none on a kana question, where that is what is asked. */
const readings = computed(() => question.value?.prompt?.kind === 'kana' ? undefined : question.value?.readings)

const promptText = computed(() => {
  const p = question.value?.prompt ?? {}
  const str = (v: unknown) => (typeof v === 'string' ? v : '')

  // A grammar cloze stores its whole sentence with the gap marked by ＿, where
  // a vocabulary cloze stores `before`/`after` either side of it. Reading only
  // the second shape rendered every grammar fill-the-blank as a bare
  // instruction and an empty box — unanswerable unless you already knew the
  // topic. `study.vue` had always handled both; the lesson view dropped one.
  const sentence = str(p.sentence)
  const [gapBefore, gapAfter] = sentence.includes('＿')
    ? [sentence.slice(0, sentence.indexOf('＿')), sentence.slice(sentence.lastIndexOf('＿') + 1)]
    : ['', '']

  return {
    instruction: instructionFor(str(p.instruction), answerMode.value),
    subject: str(p.character) || str(p.word) || '',
    before: str(p.before) || gapBefore,
    after: str(p.after) || gapAfter,
    // `gloss` on a grammar cloze, `translation` on a vocabulary one.
    translation: str(p.translation) || str(p.gloss)
  }
})

/**
 * This question's clip, where it has one.
 *
 * A dictation question is "listen and type what you hear", and the lesson had
 * no audio code at all — so it asked the reader to transcribe silence. The clip
 * was in the prompt's assets the whole time; nothing ever played it.
 */
const audioSrc = computed(() => {
  const src = question.value?.assets?.audio
  return typeof src === 'string' && src ? src : ''
})

// Played on arrival for a listening question, because that IS the question.
// Anything else offers the button and stays quiet.
watch(question, (q) => {
  if (q && audioSrc.value && isListening.value)
    playAudio(audioSrc.value)
}, { immediate: true })

// Shown only after the answer — see the note beside it in the template.
const explanation = computed(() => {
  const v = question.value?.prompt?.explanation
  return typeof v === 'string' ? v : ''
})

// The setting switched from the gear mid-question: start that answer afresh.
watch(answerMode, () => {
  if (!revealed.value) {
    answer.value = ''
    placed.value = []
  }
})

function reset() {
  answer.value = ''
  placed.value = []
  revealed.value = false
  correct.value = false
}

function submit() {
  const q = question.value
  if (!q || revealed.value)
    return

  const given = isOrdering.value
    ? placed.value.map(i => orderTiles.value[i]).join('')
    : answer.value

  correct.value = gradeAnswer(q.graderCode, given, q.answer).correct
  revealed.value = true
  recordAnswer(correct.value, { hold: true })
  combo.value = correct.value ? combo.value + 1 : 0
  emit('progress', answered.value, total.value, combo.value)
  if (correct.value && !missed.value.has(q.id))
    firstTimeRight.value += 1
  if (!correct.value)
    missed.value.add(q.id)
}

/**
 * Whether pressing on asks this question again. A miss comes back once — the
 * second miss moves on — so on the last question "Next" is only true for a
 * first miss; a second one finishes the lesson and must say so.
 */
const willRetry = computed(() => {
  const q = queue.value[0]
  return !correct.value && q !== undefined && (attempts.value.get(q.id) ?? 0) + 1 < 2
})

/** The answer form, to put focus back in its box after each question. */
const form = ref<HTMLFormElement | null>(null)

async function next() {
  // Moving on: a celebration the last answer earned opens first, and the next question waits for it.
  await releaseCelebration()
  const q = queue.value.shift()
  if (!q)
    return
  const tries = (attempts.value.get(q.id) ?? 0) + 1
  attempts.value.set(q.id, tries)

  if (!correct.value && tries < 2) {
    // Bunpo's loop: a missed question is asked again before the lesson ends.
    queue.value.push(q)
  } else {
    answered.value += 1
  }
  reset()
  emit('progress', answered.value, total.value, combo.value)
  if (queue.value.length === 0) {
    emit('finished', { right: firstTimeRight.value, total: total.value, missed: [...missed.value] })
    return
  }
  // The box was disabled while the verdict showed, which drops focus: give it
  // back, so the next answer can be typed straight away.
  await nextTick()
  form.value?.querySelector<HTMLInputElement>('input:not([type=hidden])')?.focus()
}
</script>

<template>
  <!-- QUIZ -->
  <div v-if="question" class="flex flex-col gap-6 pt-2">
    <AnswerCue
      v-if="answerScript"
      :key="question.id"
      :script="answerScript"
      :instruction="promptText.instruction"
      :changed="scriptChanged"
    />
    <p v-else-if="promptText.instruction" class="text-center font-semibold">
      {{ promptText.instruction }}
    </p>

    <div class="flex min-h-[9rem] flex-col items-center justify-center gap-3">
      <p v-if="promptText.subject" class="text-center leading-tight" :class="displaySize(promptText.subject)" style="font-family: var(--font-jp)">
        <JaText v-if="readings" :text="promptText.subject" :readings="readings" />
        <template v-else>
          {{ promptText.subject }}
        </template>
      </p>

      <!-- The sentence in the reader's furigana mode, as Review shows it. -->
      <ClozePrompt
        v-else-if="(promptText.before || promptText.after) && (clozeTokens.before.length || clozeTokens.after.length || clozeSegments.before.length || clozeSegments.after.length)"
        :before="promptText.before"
        :after="promptText.after"
        :before-tokens="clozeTokens.before"
        :after-tokens="clozeTokens.after"
        :before-segments="clozeSegments.before"
        :after-segments="clozeSegments.after"
        :answer="question.answer.primary"
        :readings="readings"
        :revealed="revealed"
        :mode="mode"
        :known-kanji="knownKanji"
        :selected-before="null"
        :selected-after="null"
      />
      <p v-else-if="promptText.before || promptText.after" class="text-center text-2xl leading-relaxed" style="font-family: var(--font-jp)">
        <JaText :text="promptText.before" :readings="readings" /><span
          class="mx-1 inline-block min-w-[3ch] border-b-2 px-2 align-bottom"
          :class="revealed ? 'border-[var(--color-correct)] text-[var(--color-correct)]' : 'border-[var(--color-muted)]'"
        ><JaText v-if="revealed" :text="question.answer.primary" :readings="readings" /></span><JaText :text="promptText.after" :readings="readings" />
      </p>

      <p v-if="promptText.translation" class="text-center text-[var(--color-muted)]">
        <JaText :text="promptText.translation" :readings="readings" />
      </p>

      <!-- Replay: once is rarely enough to transcribe a sentence. -->
      <button
        v-if="audioSrc"
        type="button"
        class="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-primary)] shadow-[0_2px_0_var(--color-border)]"
        :aria-label="isListening ? 'Play again' : 'Listen'"
        @click="playAudio(audioSrc)"
      >
        <Volume2 class="h-6 w-6" />
      </button>
    </div>

    <form ref="form" class="flex flex-col gap-4" @submit.prevent="revealed ? next() : submit()">
      <ChoiceInput
        v-if="isChoice"
        :options="choices"
        :correct="question.answer.primary"
        :chosen="answer"
        :revealed="revealed"
        :readings="readings"
        @choose="(o) => { answer = o; submit() }"
      />

      <OrderInput
        v-else-if="isOrdering"
        :tiles="orderTiles"
        :tile-furigana="tileFurigana"
        :placed="placed"
        :revealed="revealed"
        :mode="mode"
        :known-kanji="knownKanji"
        @place="(i) => placed.push(i)"
        @remove="(p) => placed.splice(p, 1)"
      />

      <Input
        v-else
        v-model="answer"
        :disabled="revealed"
        :placeholder="answerPlaceholder"
        answer
      />

      <!-- Checking a typed or built answer. A choice checks itself. -->
      <div v-if="!isChoice && !revealed" class="fixed inset-x-0 bottom-0 z-30 bg-[var(--color-bg)] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
        <div class="mx-auto max-w-xl">
          <Button type="submit" variant="primary" block :disabled="isOrdering ? placed.length === 0 : answer.trim() === ''">
            Check
          </Button>
        </div>
      </div>
    </form>

    <!-- What the answer got, and why — only once it is in. The
           explanation used to sit above the options and answer the
           question for you; it is the valuable part of a mistake
           question, it just has to come second. -->
    <FeedbackPanel
      v-if="revealed"
      :correct="correct"
      :continue-label="queue.length > 1 || willRetry ? 'Continue' : 'Finish'"
      @continue="next"
    >
      <p class="text-sm text-[var(--color-muted)]">
        Answer
      </p>
      <p class="text-xl" style="font-family: var(--font-jp)">
        <JaText v-if="readings" :text="question.answer.primary" :readings="readings" />
        <template v-else>
          {{ question.answer.primary }}
        </template>
      </p>
      <p v-if="explanation" class="mt-2 text-sm text-[var(--color-muted)]">
        <JaText :text="explanation" :readings="readings" />
      </p>
      <p v-if="!correct && willRetry" class="mt-2 text-sm text-[var(--color-muted)]">
        This one comes back once more before the end.
      </p>
    </FeedbackPanel>
  </div>
</template>
