<script setup lang="ts">
import type { FuriganaMode } from '@nihongo/shared/constants'
import type { SpeakPrompt, WordGloss } from '@nihongo/shared/types'

import { Volume2 } from 'lucide-vue-next'
import { onBeforeUnmount, ref, watch } from 'vue'

import TokenLine from '@/components/ja/token-line.vue'
import WordMeaning from '@/components/ja/word-meaning.vue'
import FeedbackPanel from '@/components/session/feedback-panel.vue'
import SelfCheck from '@/components/session/self-check.vue'
import TeacherLine from '@/components/speak/teacher-line.vue'
import { playAudio, playAudioQueue, stopAudio } from '@/composables/use-audio'

/**
 * A Speak prompt you missed, back as a review.
 *
 * The same beat as in the session: hear the English, say the Japanese out
 * loud, then see and hear the answer and say honestly whether you had it. No
 * countdown — in review you take as long as you need — and the self-check is
 * the grade, as it was when you missed it.
 */
interface Props {
  prompt: SpeakPrompt
  mode: FuriganaMode
  knownKanji?: Set<string>
}

const props = defineProps<Props>()

const emit = defineEmits<{
  finished: [gotIt: boolean]
}>()

// ============ Reactive State ============
const revealed = ref(false)
const word = ref<WordGloss | null>(null)
const picked = ref<number | null>(null)

// ============ Watchers ============
watch(() => props.prompt, () => {
  revealed.value = false
  onPick(null)
  void playAudioQueue(props.prompt.say.map(s => s.audio))
}, { immediate: true })

// ============ Lifecycle Hooks ============
onBeforeUnmount(stopAudio)

// ============ Methods ============
function reveal() {
  revealed.value = true
  playAudio(props.prompt.answerAudio)
}

function replay() {
  if (revealed.value)
    playAudio(props.prompt.answerAudio)
  else
    void playAudioQueue(props.prompt.say.map(s => s.audio))
}

function onPick(index: number | null) {
  picked.value = index
  word.value = index === null ? null : props.prompt.tokens[index]?.w ?? null
}
</script>

<template>
  <div>
    <!-- The page labels the card SPEAK already; this says which session. -->
    <p class="mt-1 text-center text-xs text-[var(--color-muted)]">
      Session {{ prompt.session.number }} &middot; {{ prompt.session.titleEn }}
    </p>

    <TeacherLine :say="prompt.say" class="mt-6 text-lg font-medium" />

    <p v-if="!revealed" class="mt-8 text-center text-sm text-[var(--color-muted)]">
      Say it out loud, then check.
    </p>

    <!-- The same pane of glass as a Speak session's controls. -->
    <div class="mt-8 flex justify-center">
      <div class="liquid-glass flex w-full max-w-xs items-center gap-1 rounded-full p-1.5">
        <button
          type="button"
          class="liquid-glass-icon"
          aria-label="Hear it again"
          @click="replay"
        >
          <Volume2 class="h-5 w-5" />
        </button>
        <button
          type="button"
          class="liquid-glass-option liquid-glass-pill flex h-11 flex-1 items-center justify-center rounded-full px-5 font-semibold text-[var(--color-text)] disabled:opacity-50"
          :disabled="revealed"
          @click="reveal"
        >
          Show answer
        </button>
      </div>
    </div>

    <!-- The answer comes up on the same card as every other answer, neutral,
         since the learner is the one who grades it. -->
    <FeedbackPanel v-if="revealed" :correct="null" :enter-continues="false">
      <div class="pb-1 text-center">
        <p class="text-2xl leading-[2.2]">
          <TokenLine
            :tokens="prompt.tokens"
            :text="prompt.text"
            :reading="prompt.reading"
            :mode="mode"
            :known-kanji="knownKanji"
            :selected="picked"
            @pick="onPick"
          />
        </p>
        <p v-if="prompt.note" class="mt-2 text-sm text-[var(--color-muted)]">
          {{ prompt.note }}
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
        <SelfCheck @answer="emit('finished', $event)" />
      </template>
    </FeedbackPanel>

    <WordMeaning v-if="word" :word="word" @close="onPick(null)" />
  </div>
</template>
