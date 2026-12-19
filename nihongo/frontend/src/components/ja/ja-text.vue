<script setup lang="ts">
/**
 * Any Japanese the app prints that is not a sentence to tap: a title, a
 * pattern, an option, an answer, an explanation. Drawn in the reader's own
 * setting, so choosing romaji or hiragana reaches all of it.
 *
 * Titles and options used to be printed as they were stored, which left 何 and
 * 人 on the page with nothing to say how they read.
 *
 * Give it the text's own `segments`, or the `readings` a card came with and it
 * finds its own. A text with neither still romanises its kana.
 */
import type { FuriganaSegment, TextReadings } from '@nihongo/shared/types'

import { segmentsFrom } from '@nihongo/shared/lib'
import { computed } from 'vue'

import FuriganaText from '@/components/ja/furigana-text.vue'
import { useFurigana } from '@/composables/use-furigana'

interface Props {
  text: string
  segments?: FuriganaSegment[]
  /** How texts on this card read, by the text. One inside a longer line is found too. */
  readings?: TextReadings
  /** A single word's kana, where that is all there is. */
  reading?: string
}

const props = withDefaults(defineProps<Props>(), { segments: undefined, readings: undefined, reading: '' })

const { mode, knownKanji } = useFurigana()

const resolved = computed(() => props.segments?.length
  ? props.segments
  : props.readings ? segmentsFrom(props.text, props.readings) : undefined)
</script>

<template>
  <FuriganaText :text="text" :segments="resolved" :reading="reading" :mode="mode" :known-kanji="knownKanji" />
</template>
