<script setup lang="ts">
import type { ListeningGame } from '@nihongo/shared/types'

import { Volume2 } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'

import { recordActivity } from '@/api/activities'
import { getListeningGame } from '@/api/games'
import ChoiceGrid from '@/components/games/choice-grid.vue'
import GameEnd from '@/components/games/game-end.vue'
import JaText from '@/components/ja/ja-text.vue'
import PitchAccent from '@/components/ja/pitch-accent.vue'
import AppShell from '@/components/layout/app-shell.vue'
import FeedbackPanel from '@/components/session/feedback-panel.vue'
import Button from '@/components/ui/button.vue'
import { useAnswerStreak } from '@/composables/use-answer-streak'
import { playAudio } from '@/composables/use-audio'
import { ROUTES } from '@/constants'
import { useLanguageStore } from '@/store/language'

/**
 * Listening: hear one word, pick which of two it was.
 *
 * The two differ by a single sound a beginner's ear merges — a long vowel,
 * a small っ, an ん — so this trains exactly the distinction, with real words
 * and their recordings. Written in kana only: the kanji would give it away.
 */

// ============ Stores ============
const { recordAnswer, releaseCelebration } = useAnswerStreak()
const lang = useLanguageStore()

// ============ Constants ============
const CONTRAST_HINT = {
  'long-vowel': 'Listen for a vowel held longer.',
  'small-tsu': 'Listen for a tiny pause: a small っ.',
  'n': 'Listen for an ん.',
  'pitch': 'Same sounds. Only the pitch differs. Read the shapes.'
} as const

// ============ Reactive State ============
const game = ref<ListeningGame | null>(null)
const loading = ref(true)
const failed = ref(false)
const index = ref(0)
const picked = ref<number | null>(null)
const score = ref(0)

// ============ Computed Properties ============
const round = computed(() => game.value?.rounds[index.value] ?? null)
const finished = computed(() => Boolean(game.value) && index.value >= (game.value?.rounds.length ?? 0))

// ============ Lifecycle Hooks ============
onMounted(load)

// ============ Methods ============
async function load() {
  loading.value = true
  failed.value = false
  index.value = 0
  score.value = 0
  picked.value = null
  try {
    game.value = await getListeningGame(lang.code)
    play()
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

function play() {
  if (round.value?.audio)
    void playAudio(round.value.audio)
}

function pick(i: number) {
  if (picked.value !== null || !round.value)
    return
  picked.value = i
  recordAnswer(i === round.value.answer, { hold: true })
  if (i === round.value.answer)
    score.value++
}

async function next() {
  // Moving on: a celebration the last answer earned opens first, and the next question waits for it.
  await releaseCelebration()
  index.value++
  picked.value = null
  if (finished.value)
    void recordActivity({ kind: 'listening-game', refId: 'listening', score: score.value, total: game.value!.rounds.length }, lang.code)
  else
    play()
}
</script>

<template>
  <AppShell immersive :back-to="ROUTES.GAMES">
    <div class="mx-auto max-w-xl px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-4">
      <h1 class="mt-4 text-3xl font-semibold">
        Listening
      </h1>

      <p v-if="loading" class="mt-10 text-center text-[var(--color-muted)]">
        Loading…
      </p>
      <p v-else-if="failed" class="mt-10 text-center text-[var(--color-muted)]">
        Could not load a game. Check your connection.
      </p>
      <p v-else-if="game && game.rounds.length === 0" class="mt-10 text-center text-[var(--color-muted)]">
        No pairs to play yet.
      </p>

      <GameEnd v-else-if="finished && game" :score="score" :total="game.rounds.length" @again="load" />

      <template v-else-if="round && game">
        <p class="mt-2 text-sm text-[var(--color-muted)]">
          {{ index + 1 }} of {{ game.rounds.length }} · <JaText :text="CONTRAST_HINT[round.contrast]" />
        </p>

        <div v-if="round.audio" class="mt-8 flex justify-center">
          <Button round aria-label="Play the word again" @click="play">
            <Volume2 class="h-6 w-6" />
          </Button>
        </div>
        <!-- A pitch round: no sound to play — the question is the meaning, the
             answer is in the shapes. -->
        <p v-else class="mt-8 text-center text-lg">
          Which one means <span class="font-semibold">“{{ round.options[round.answer]!.meaning }}”</span>?
        </p>

        <ChoiceGrid
          class="mt-8"
          :options="round.options.map((_, i) => i)"
          :answer="round.answer"
          :picked="picked"
          @pick="pick"
        >
          <template #default="{ index: i }">
            <span v-if="!round.options[i]!.pitch" class="block py-1 text-3xl" style="font-family: var(--font-jp)"><JaText :text="round.options[i]!.reading" /></span>
            <PitchAccent v-else class="mx-auto w-fit" :reading="round.options[i]!.pitch!.reading" :shape="round.options[i]!.pitch!.shape" :pattern="round.options[i]!.pitch!.pattern" />
            <span v-if="picked !== null" class="mt-2 block text-sm text-[var(--color-muted)]">
              <span style="font-family: var(--font-jp)"><JaText :text="round.options[i]!.text" :reading="round.options[i]!.reading" /></span> · {{ round.options[i]!.meaning }}
            </span>
          </template>
        </ChoiceGrid>

        <FeedbackPanel
          v-if="picked !== null"
          :correct="picked === round.answer"
          continue-label="Next"
          @continue="next"
        >
          <p class="text-sm text-[var(--color-muted)]">
            It was
          </p>
          <p class="text-xl" style="font-family: var(--font-jp)">
            <JaText :text="round.contrast === 'pitch' ? round.options[round.answer]!.text : round.options[round.answer]!.reading" :reading="round.options[round.answer]!.reading" />
          </p>
          <p class="mt-1 text-sm text-[var(--color-muted)]">
            <span style="font-family: var(--font-jp)"><JaText :text="round.options[round.answer]!.text" :reading="round.options[round.answer]!.reading" /></span> · {{ round.options[round.answer]!.meaning }}
          </p>
        </FeedbackPanel>
      </template>
    </div>
  </AppShell>
</template>
