<script setup lang="ts">
import { kanaToRomaji } from '@nihongo/shared/lib'
import { computed } from 'vue'

/**
 * How a kanji is said: on in katakana, kun in hiragana, each with its romaji,
 * so a card teaches いち as well as "one". The okurigana after KANJIDIC's dot
 * is set apart (た + べる). Shared by the Writing page and the review card, so
 * both say the same thing about the same character.
 */
const props = withDefaults(defineProps<{
  readings: readonly string[]
  centered?: boolean
}>(), { centered: false })

const parts = computed(() => props.readings.map((reading) => {
  const [stem = '', okurigana = ''] = reading.split('.')
  return { key: reading, stem, okurigana, romaji: kanaToRomaji(stem + okurigana) }
}))
</script>

<template>
  <ul v-if="parts.length" class="flex flex-wrap gap-x-5 gap-y-2" :class="centered ? 'justify-center text-center' : ''">
    <li v-for="r in parts" :key="r.key" class="leading-tight">
      <span class="text-lg text-heading" style="font-family: var(--font-jp)">{{ r.stem }}<span v-if="r.okurigana" class="text-muted">{{ r.okurigana }}</span></span>
      <span class="block text-xs text-muted">{{ r.romaji }}</span>
    </li>
  </ul>
</template>
