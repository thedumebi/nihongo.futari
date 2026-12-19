<script setup lang="ts">
/**
 * A line of English with Japanese in it, rendered the way the reader asked for.
 *
 * Explanations are written as prose — "食べる → 食べます, 食べて, 食べた" — and were
 * printed as plain text, so the furigana and romaji settings never reached
 * them. They only ever applied to the tokenised parts of the page, and an
 * explanation was not one. At N5 that leaves most of the lesson unreadable by
 * the person the lesson is for.
 *
 * The split is the shared `scriptRuns`, which the server uses too: it sends
 * each Japanese stretch's readings keyed by the text and its place there, and
 * this hands the stretch to `TokenLine` and leaves the English alone.
 *
 * Its words are tappable, as a sentence's are: the dotted underline promises
 * a meaning. A tap is reported up rather than answered here, so one lesson
 * card with several of these still shows a single meaning at a time.
 */
import type { FuriganaMode } from '@nihongo/shared/constants'
import type { ProseReadings, WordGloss } from '@nihongo/shared/types'

import { proseRunKey, scriptRuns } from '@nihongo/shared/lib'
import { computed } from 'vue'

import FuriganaText from '@/components/ja/furigana-text.vue'
import TokenLine from '@/components/ja/token-line.vue'

const props = defineProps<{
  text: string
  /** The lesson's readings, as it was served with them. */
  prose: ProseReadings
  /** The whole text this is a piece of (a bold phrase, a paragraph), and where the piece starts. */
  source?: string
  at?: number
  mode: FuriganaMode
  knownKanji?: Set<string>
  /** The word open in this text, as `run:token`, or null. */
  selected?: string | null
}>()

const emit = defineEmits<{
  /** A word tapped (its key and gloss), or null when the open one is tapped again. */
  pick: [key: string | null, word: WordGloss | null]
}>()

const parts = computed(() => scriptRuns(props.text).map(run => ({
  ...run,
  glossed: run.ja ? props.prose[proseRunKey(props.source ?? props.text, (props.at ?? 0) + run.at)] : undefined
})))

/** Which token of run `i` is open, for TokenLine's highlight. */
function selectedIn(i: number): number | null {
  const [run, token] = (props.selected ?? '').split(':')
  return run === String(i) && token !== undefined ? Number(token) : null
}

function onPick(i: number, token: number | null) {
  const word = token === null ? null : parts.value[i]?.glossed?.tokens[token]?.w ?? null
  emit('pick', word ? `${i}:${token}` : null, word)
}
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <TokenLine
      v-if="part.glossed"
      :tokens="part.glossed.tokens"
      :text="part.text"
      :reading="part.glossed.reading"
      :mode="mode"
      :known-kanji="knownKanji"
      :selected="selectedIn(i)"
      class="inline"
      @pick="t => onPick(i, t)"
    />
    <!-- A stretch that came without readings (an older saved copy of the
         lesson): the Japanese still shows, and its kana still romanise. -->
    <FuriganaText v-else-if="part.ja" :text="part.text" :mode="mode" :known-kanji="knownKanji" />
    <template v-else>
      {{ part.text }}
    </template>
  </template>
</template>
