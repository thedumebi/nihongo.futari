<script setup lang="ts">
/**
 * The teach half of a writing-system lesson: one row of the syllabary.
 *
 * Deliberately not the grammar deck. A grammar topic is one pattern explained
 * at length across several slides; a kana row is five characters, and what a
 * reader needs is to see each one large, hear it, and say it back. Bending one
 * component to do both would make both worse.
 *
 * Listen and learn: one character at a time, large, played as it arrives,
 * with its romaji under it; then the whole row together before the quiz.
 *
 * No furigana here, for the obvious reason: this IS the furigana. The romaji
 * sits under each character permanently rather than following the display
 * setting, because someone on this lesson has nothing else to read it with.
 */
import type { LessonDetail } from '@nihongo/shared/types'

import { Volume2 } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'

import Button from '@/components/ui/button.vue'
import { playAudio, playAudioQueue } from '@/composables/use-audio'

const props = defineProps<{
  kana: NonNullable<LessonDetail['kana']>
  /** Wording for the last card's button — a quiz follows, or nothing does. */
  finishLabel?: string
}>()

const emit = defineEmits<{
  (e: 'done'): void
  (e: 'step', index: number, total: number): void
}>()

// ============ Reactive State ============
/** Which character is showing; one past the last is the whole row. */
const index = ref(0)
const playing = ref(false)

// ============ Computed Properties ============
const total = computed(() => props.kana.characters.length + 1)
const current = computed(() => props.kana.characters[index.value] ?? null)
const scriptName = computed(() => props.kana.script === 'hiragana' ? 'Hiragana' : 'Katakana')

// ============ Watchers ============
watch(index, (i) => {
  emit('step', i, total.value)
  if (current.value)
    say(current.value.audio)
}, { immediate: true })

// ============ Methods ============
function say(audio: string | null | undefined) {
  playing.value = true
  playAudio(audio)
  window.setTimeout(() => {
    playing.value = false
  }, 600)
}

/** The whole row, in order — the way the rows are actually memorised. */
function sayAll() {
  void playAudioQueue(props.kana.characters.map(c => c.audio))
}

function next() {
  if (index.value >= total.value - 1)
    emit('done')
  else
    index.value += 1
}
</script>

<template>
  <div class="flex min-h-[calc(100dvh-8rem)] flex-col">
    <p class="text-center font-semibold">
      {{ current ? 'Listen and learn' : 'The whole row' }}
    </p>
    <p class="mt-1 text-center text-sm text-[var(--color-muted)]">
      {{ scriptName }} · <span style="font-family: var(--font-jp)">{{ kana.rowLabel }}</span>
    </p>

    <div class="flex flex-1 items-center justify-center py-8">
      <!-- One character: big, its sound on tap. -->
      <button
        v-if="current"
        :key="current.character"
        type="button"
        class="card-in flex w-56 flex-col items-center rounded-3xl border-2 bg-[var(--color-card)] px-6 py-8 shadow-[0_3px_0_var(--color-border)] transition"
        :class="playing ? 'border-[var(--color-primary)]' : 'border-[var(--color-border)]'"
        :aria-label="`Hear ${current.character}, ${current.romaji}`"
        @click="say(current.audio)"
      >
        <span class="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--color-border)] text-[var(--color-primary)]">
          <Volume2 class="h-6 w-6" />
        </span>
        <span class="mt-4 text-8xl leading-none" style="font-family: var(--font-jp)">{{ current.character }}</span>
        <span class="mt-4 text-xl text-[var(--color-muted)]">{{ current.romaji }}</span>
      </button>

      <!-- The row together, to hear in order and tap one by one. -->
      <div v-else class="card-in flex flex-col items-center gap-6">
        <div class="flex flex-wrap justify-center gap-3">
          <button
            v-for="c in kana.characters"
            :key="c.character"
            type="button"
            class="flex h-24 w-20 flex-col items-center justify-center rounded-2xl border-2 border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_2px_0_var(--color-border)] transition hover:border-[var(--color-primary)]"
            @click="say(c.audio)"
          >
            <span class="text-4xl" style="font-family: var(--font-jp)">{{ c.character }}</span>
            <span class="mt-1 text-xs text-[var(--color-muted)]">{{ c.romaji }}</span>
          </button>
        </div>
        <button
          type="button"
          class="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)]"
          @click="sayAll"
        >
          <Volume2 class="h-4 w-4" />
          Hear the whole row
        </button>
      </div>
    </div>

    <Button variant="primary" block @click="next">
      {{ current ? 'Continue' : (finishLabel ?? 'Got it') }}
    </Button>
  </div>
</template>

<style scoped>
.card-in {
  animation: card-in 260ms ease-out;
}

@keyframes card-in {
  from {
    transform: translateX(24px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .card-in {
    animation: none;
  }
}
</style>
