<script setup lang="ts">
import type { FuriganaMode } from '@nihongo/shared/constants'
import type { SpeakStepView, WordGloss } from '@nihongo/shared/types'

import { thinkingTimeMs } from '@nihongo/shared/lib'
import { Pause, Play, RotateCcw, SkipBack, Volume2 } from 'lucide-vue-next'
import { computed, onBeforeUnmount, ref, watch } from 'vue'

import TokenLine from '@/components/ja/token-line.vue'
import WordMeaning from '@/components/ja/word-meaning.vue'
import FeedbackPanel from '@/components/session/feedback-panel.vue'
import SelfCheck from '@/components/session/self-check.vue'
import TeacherLine from '@/components/speak/teacher-line.vue'
import { recordAnswer, releaseCelebration } from '@/composables/use-answer-streak'
import { playAudio, playAudioQueue, prefetchAudio, stopAudio } from '@/composables/use-audio'

/**
 * A session, one step at a time, on screen.
 *
 * Each prompt runs: the teacher asks (spoken), a thinking pause sized to the
 * answer, then the answer — written and spoken — and the learner says honestly
 * whether they got it. Anything they did not comes back once at the end, the
 * way the method keeps bringing pieces round again.
 */
interface Props {
  steps: SpeakStepView[]
  mode: FuriganaMode
  knownKanji?: Set<string>
  /** Thinking-time multiplier. A change applies to the pause already running. */
  thinkScale: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  finished: [result: { gotIt: number, total: number }]
  /** A prompt answered "Not quite", by its step index — on a retry too. */
  missed: [index: number]
}>()

type Phase = 'explain' | 'narrate' | 'asking' | 'thinking' | 'answer' | 'done'

// ============ Reactive State ============
/** Positions into `steps`, in the order they will be met; misses are appended. */
const order = ref<number[]>(props.steps.map((_, i) => i))
const position = ref(0)
const phase = ref<Phase>('explain')
/** First-try result per prompt index. */
const firstTry = ref(new Map<number, boolean>())
const retried = ref(new Set<number>())
/** When the current thinking pause began, and how far through it is (0–1) for the ring. */
const thinkStarted = ref(0)
const thinkDone = ref(0)
/** Holding the thinking pause: no reveal until resumed, however long that takes. */
const held = ref(false)
let heldAt = 0
const word = ref<WordGloss | null>(null)
const picked = ref<number | null>(null)
/** A narration's English, shown on request — the passage is to be understood by ear first. */
const showEnglish = ref(false)

let run = 0
let timer: ReturnType<typeof setTimeout> | null = null
let frame = 0

// ============ Computed Properties ============
const step = computed(() => props.steps[order.value[position.value] ?? -1] ?? null)
const isRetry = computed(() => step.value !== null && position.value >= props.steps.length)
const prompts = computed(() => props.steps.filter(s => s.kind === 'prompt').length)
const progress = computed(() => Math.min(1, position.value / order.value.length))
/** The whole pause for this answer at the CURRENT setting — not the one it started with. */
// The lit button in the control bar: what the learner does next, if anything.
const wayOn = computed(() => {
  if (phase.value === 'explain' || phase.value === 'narrate')
    return { label: 'Next', act: next }
  if (phase.value === 'asking' || phase.value === 'thinking')
    return { label: 'Show answer', act: reveal }
  return null
})
const thinkMs = computed(() => thinkingTimeMs(step.value?.reading ?? '', props.thinkScale))

// ============ Watchers ============
// Changing the time to answer mid-pause moves the reveal: what has already
// elapsed counts, and the rest is whatever the new length leaves.
watch(() => props.thinkScale, () => {
  if (phase.value !== 'thinking')
    return
  if (held.value)
    thinkDone.value = Math.min(1, (heldAt - thinkStarted.value) / thinkMs.value)
  else
    schedule(run)
})

watch(() => props.steps, () => {
  order.value = props.steps.map((_, i) => i)
  position.value = 0
  firstTry.value = new Map()
  retried.value = new Set()
  void prefetchAudio(props.steps.flatMap(s => [...s.say.map(x => x.audio), s.answerAudio]))
  void enter()
}, { immediate: true })

// ============ Lifecycle Hooks ============
onBeforeUnmount(() => {
  run++
  clearTimer()
  stopAudio()
})

// ============ Methods ============
function clearTimer() {
  if (timer)
    clearTimeout(timer)
  timer = null
  cancelAnimationFrame(frame)
}

/** (Re)arm the reveal for the time left at the current setting, and keep the ring moving. */
function schedule(current: number) {
  clearTimer()
  const tick = () => {
    thinkDone.value = Math.min(1, (performance.now() - thinkStarted.value) / thinkMs.value)
    if (thinkDone.value < 1)
      frame = requestAnimationFrame(tick)
  }
  tick()
  timer = setTimeout(() => {
    if (current === run)
      reveal()
  }, Math.max(0, thinkStarted.value + thinkMs.value - performance.now()))
}

async function enter() {
  const current = ++run
  clearTimer()
  word.value = null
  picked.value = null
  held.value = false
  showEnglish.value = false
  const s = step.value
  if (!s) {
    phase.value = 'done'
    const answered = [...firstTry.value.values()]
    emit('finished', { gotIt: answered.filter(Boolean).length, total: answered.length })
    return
  }
  if (s.kind === 'explain') {
    phase.value = 'explain'
    await playAudioQueue(s.say.map(x => x.audio))
    return
  }
  // A story's narrator reads a passage: listen, follow the words, move on.
  if (s.kind === 'narrate') {
    phase.value = 'narrate'
    playAudio(s.answerAudio)
    return
  }
  phase.value = 'asking'
  await playAudioQueue(s.say.map(x => x.audio))
  if (current !== run)
    return
  phase.value = 'thinking'
  thinkStarted.value = performance.now()
  schedule(current)
}

/** Stop the thinking clock where it is, or start it again from there. */
function toggleHold() {
  if (phase.value !== 'thinking')
    return
  if (held.value) {
    // The time spent held does not count against the pause.
    thinkStarted.value += performance.now() - heldAt
    held.value = false
    schedule(run)
  } else {
    heldAt = performance.now()
    held.value = true
    clearTimer()
  }
}

function reveal() {
  held.value = false
  clearTimer()
  stopAudio()
  phase.value = 'answer'
  playAudio(step.value?.answerAudio)
}

function next() {
  stopAudio()
  position.value++
  void enter()
}

async function answer(gotIt: boolean) {
  const index = order.value[position.value]!
  recordAnswer(gotIt, { hold: true })
  if (!gotIt)
    emit('missed', props.steps[index]!.index)
  // Gone back to a prompt already answered: the first answer is the one that counts.
  if (!isRetry.value && !firstTry.value.has(index))
    firstTry.value = new Map(firstTry.value).set(index, gotIt)
  // A miss comes round once more at the end — not forever.
  if (!gotIt && !retried.value.has(index)) {
    retried.value = new Set(retried.value).add(index)
    order.value = [...order.value, index]
  }
  // The next prompt starts its countdown at once: a celebration comes first, and the run waits for it.
  await releaseCelebration()
  next()
}

/**
 * Back one step, played again from its start: the explanation or passage is
 * heard again, a prompt asks again and runs its countdown. Nothing skips
 * forward; the way on is answering.
 */
function previous() {
  if (position.value === 0)
    return
  stopAudio()
  position.value--
  void enter()
}

function replay() {
  const s = step.value
  if (!s)
    return
  if (phase.value === 'answer' || phase.value === 'narrate')
    playAudio(s.answerAudio)
  else
    void playAudioQueue(s.say.map(x => x.audio))
}

function onPick(index: number | null) {
  picked.value = index
  word.value = index === null ? null : step.value?.tokens[index]?.w ?? null
}

function restart() {
  order.value = props.steps.map((_, i) => i)
  position.value = 0
  firstTry.value = new Map()
  retried.value = new Set()
  void enter()
}

defineExpose({ restart, prompts })
</script>

<template>
  <div>
    <div class="h-1 overflow-hidden rounded-full bg-[var(--color-border)]" aria-hidden="true">
      <div class="h-full bg-[var(--color-primary)] transition-all" :style="{ width: `${progress * 100}%` }" />
    </div>

    <div v-if="step && phase !== 'done'" class="mt-6 min-h-[16rem] rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
      <p v-if="isRetry" class="mb-2 text-xs uppercase tracking-wide text-[var(--color-muted)]">
        Once more
      </p>

      <TeacherLine :say="step.say" :class="step.kind === 'prompt' ? 'text-lg font-medium' : 'text-lg'" />

      <!-- The pause: a ring that empties as the thinking time runs out. -->
      <div v-if="phase === 'thinking'" class="mt-8 flex flex-col items-center gap-3">
        <svg viewBox="0 0 36 36" class="h-16 w-16 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="16" fill="none" stroke="var(--color-border)" stroke-width="3" />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="var(--color-primary)"
            stroke-width="3"
            stroke-dasharray="100.5"
            :stroke-dashoffset="100.5 * thinkDone"
          />
        </svg>
        <p class="text-sm text-[var(--color-muted)]">
          {{ held ? 'Paused. Take as long as you need' : 'Say it out loud' }}
        </p>
      </div>

      <!-- A narration: the passage, its words tappable, its English on request. -->
      <div v-if="phase === 'narrate' && step.text" class="text-center">
        <p class="text-xs uppercase tracking-wide text-[var(--color-muted)]">
          Listen
        </p>
        <p class="mt-4 text-2xl leading-[2.2] sm:text-3xl">
          <TokenLine
            :tokens="step.tokens"
            :text="step.text"
            :reading="step.reading ?? ''"
            :mode="mode"
            :known-kanji="knownKanji"
            :selected="picked"
            @pick="onPick"
          />
        </p>
        <p v-if="showEnglish && step.note" class="mt-3 text-sm text-[var(--color-muted)]">
          {{ step.note }}
        </p>
        <button v-else-if="step.note" type="button" class="mt-3 text-sm text-[var(--color-muted)] underline underline-offset-4" @click="showEnglish = true">
          Show the English
        </button>
      </div>
    </div>

    <!-- The controls float along the bottom in one pane of glass, as the tab
         bar does on the other pages, with the way on lit inside it. The
         spacer keeps the end of the page clear of it. -->
    <div v-if="phase !== 'done'" class="h-24" aria-hidden="true" />
    <nav
      v-if="phase !== 'done'"
      class="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
      aria-label="Session controls"
    >
      <div class="liquid-glass pointer-events-auto mx-auto flex max-w-md items-center gap-0.5 rounded-full p-1.5">
        <button type="button" class="liquid-glass-icon" aria-label="Previous" :disabled="position === 0" @click="previous">
          <SkipBack class="h-5 w-5" />
        </button>
        <button type="button" class="liquid-glass-icon" aria-label="Hear it again" @click="replay">
          <Volume2 class="h-5 w-5" />
        </button>
        <button
          v-if="phase === 'thinking'"
          type="button"
          class="liquid-glass-icon"
          :aria-label="held ? 'Carry on the countdown' : 'Pause the countdown'"
          @click="toggleHold"
        >
          <Play v-if="held" class="h-5 w-5" />
          <Pause v-else class="h-5 w-5" />
        </button>
        <button
          v-if="wayOn"
          type="button"
          class="liquid-glass-option liquid-glass-pill flex h-11 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full px-3 font-semibold text-[var(--color-text)]"
          @click="wayOn.act"
        >
          {{ wayOn.label }}
        </button>
        <span v-else class="flex-1" />
        <button type="button" class="liquid-glass-icon" aria-label="Start the session again" @click="restart">
          <RotateCcw class="h-5 w-5" />
        </button>
      </div>
    </nav>

    <!-- The answer comes up on the same card as every other answer, neutral,
         since the learner is the one who grades it. -->
    <FeedbackPanel v-if="phase === 'answer' && step" :correct="null" :enter-continues="false">
      <div v-if="step.text" class="pb-1 text-center">
        <p class="text-2xl leading-[2.2]">
          <TokenLine
            :tokens="step.tokens"
            :text="step.text"
            :reading="step.reading ?? ''"
            :mode="mode"
            :known-kanji="knownKanji"
            :selected="picked"
            @pick="onPick"
          />
        </p>
        <p v-if="step.note" class="mt-2 text-sm text-[var(--color-muted)]">
          {{ step.note }}
        </p>
        <button
          type="button"
          class="mx-auto mt-3 flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
          @click="replay"
        >
          <Volume2 class="h-4 w-4" />
          Hear it again
        </button>
      </div>
      <template #actions>
        <SelfCheck @answer="answer" />
      </template>
    </FeedbackPanel>

    <WordMeaning v-if="word" :word="word" @close="onPick(null)" />
  </div>
</template>
