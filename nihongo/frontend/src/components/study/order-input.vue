<script setup lang="ts">
import type { FuriganaMode } from '@nihongo/shared/constants'
import type { FuriganaSegment } from '@nihongo/shared/types'

import { computed } from 'vue'

import FuriganaText from '@/components/ja/furigana-text.vue'

/**
 * Rebuild a sentence from its parts — Bunpo's "choose the word order".
 *
 * Extracted from `study.vue` so the lesson quiz can ask it too. The tiles carry
 * their own ruby: a word-order question whose chips you cannot read is a
 * jigsaw, not a language exercise.
 *
 * Holds no state of its own. `placed` is indices into `tiles`, owned by the
 * caller, so Study can keep it in the card's reset cycle and a lesson can throw
 * it away between questions.
 */
const props = defineProps<{
  /** The shuffled pieces. */
  tiles: string[]
  /** Ruby per tile, keyed by the tile's own text. */
  tileFurigana: Record<string, FuriganaSegment[] | undefined>
  /** Indices into `tiles`, in the order they were placed. */
  placed: number[]
  revealed: boolean
  mode: FuriganaMode
  knownKanji?: Set<string>
}>()

defineEmits<{
  (e: 'place', tileIndex: number): void
  (e: 'remove', position: number): void
}>()

/**
 * Every tile the same height, with or without a reading over it: a tile with
 * ruby is a line taller, and a row of mixed heights reads as two kinds of
 * piece. Room for the ruby is kept on all of them whenever readings can show;
 * with furigana off no tile has any, so none needs the room.
 */
const tileHeight = computed(() => props.mode === 'off' ? 'min-h-12' : 'min-h-[4.25rem]')
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- The line being built. Empty slots make it obvious this is an
         arrangement rather than a text field. -->
    <div
      class="flex min-h-16 flex-wrap items-end gap-2 border-b-2 border-[var(--color-border)] pb-2 text-xl"
      style="font-family: var(--font-jp)"
    >
      <button
        v-for="(tileIndex, position) in placed"
        :key="`placed-${position}`"
        type="button"
        class="inline-flex items-end justify-center rounded-xl border-2 border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 shadow-[0_2px_0_var(--color-border)] transition hover:opacity-70"
        :class="tileHeight"
        :disabled="revealed"
        @click="$emit('remove', position)"
      >
        <FuriganaText
          :text="tiles[tileIndex] ?? ''"
          :segments="tileFurigana[tiles[tileIndex] ?? '']"
          :mode="mode"
          :known-kanji="knownKanji"
        />
      </button>
      <span v-if="placed.length === 0" class="text-base text-[var(--color-muted)]">
        Tap the words below
      </span>
    </div>

    <div class="mt-6 flex flex-wrap justify-center gap-2" style="font-family: var(--font-jp)">
      <button
        v-for="(tile, tileIndex) in tiles"
        :key="`tile-${tileIndex}`"
        type="button"
        class="inline-flex items-end justify-center rounded-xl border-2 px-3 py-2 text-xl transition"
        :class="[tileHeight, placed.includes(tileIndex)
          ? 'border-transparent bg-[var(--color-surface)] text-transparent [&_*]:text-transparent'
          : 'border-[var(--color-border)] bg-[var(--color-card)] shadow-[0_2px_0_var(--color-border)] hover:border-[color-mix(in_srgb,var(--color-primary)_50%,transparent)]']"
        :disabled="revealed || placed.includes(tileIndex)"
        @click="$emit('place', tileIndex)"
      >
        <FuriganaText
          :text="tile"
          :segments="tileFurigana[tile]"
          :mode="mode"
          :known-kanji="knownKanji"
        />
      </button>
    </div>
  </div>
</template>
