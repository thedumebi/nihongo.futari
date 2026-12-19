<script setup lang="ts">
import type { LessonSummary } from '@nihongo/shared/types'

import { KANA_LESSON_PREFIX } from '@nihongo/shared/constants'
import { Check, Lock } from 'lucide-vue-next'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import JaText from '@/components/ja/ja-text.vue'
import { ROUTES } from '@/constants'
import { spotFor } from '@/lib/spots'

/**
 * One lesson on the course path: a round picture, its title beside it, and
 * the line that joins it to the next.
 *
 * A kana row shows its first character, which says more than any drawing
 * could; a grammar lesson shows a small drawing, the same one every time for
 * the same lesson. Done is a blue ring with a tick; the lesson to do next is
 * blue and says so.
 */
interface Props {
  lesson: LessonSummary
  /** This is the lesson to do next. */
  current?: boolean
  /** Draw the joining line above (not on the first node of a chapter). */
  joinAbove?: boolean
  /** The line below leads on to more. */
  joinBelow?: boolean
  /** Waits for the lessons before it: shown, not opened. */
  locked?: boolean
}

const props = withDefaults(defineProps<Props>(), { current: false, joinAbove: true, joinBelow: true, locked: false })

const emit = defineEmits<{ blocked: [] }>()

// ============ Computed Properties ============
const done = computed(() => props.lesson.status === 'learned' || props.lesson.status === 'known')
const isKana = computed(() => props.lesson.slug.startsWith(KANA_LESSON_PREFIX))
/** The character a kana lesson is named by: あ for あいうえお. */
const glyph = computed(() => [...props.lesson.title][0] ?? '')
const spot = computed(() => spotFor(props.lesson.slug))
/** A kana lesson's "Hiragana: か行" is the useful half after the colon. */
const subtitle = computed(() => isKana.value
  ? props.lesson.meaningShort.split(': ').slice(1).join(': ')
  : props.lesson.meaningShort)

const ring = computed(() => {
  if (done.value)
    return 'border-[var(--color-success)]'
  if (props.current)
    return 'border-[var(--color-primary)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--color-primary)_15%,transparent)]'
  if (props.lesson.status === 'seen')
    return 'border-[color-mix(in_srgb,var(--color-primary)_45%,transparent)]'
  return 'border-[var(--color-border)]'
})
</script>

<template>
  <!-- A locked lesson is a button that says why, not a link that opens it. -->
  <component
    :is="locked ? 'button' : RouterLink"
    :id="current ? 'path-current' : undefined"
    v-bind="locked ? { 'type': 'button', 'aria-disabled': 'true' } : { to: ROUTES.LESSON_DETAIL(lesson.slug) }"
    class="group relative flex w-full items-center gap-4 py-3 text-left"
    :class="locked ? 'cursor-default' : ''"
    @click="locked && emit('blocked')"
  >
    <!-- The line that strings the lessons together. -->
    <span
      v-if="joinAbove"
      class="absolute left-[2.25rem] top-0 h-3 w-[3px] -translate-x-1/2"
      :class="done ? 'bg-[var(--color-success)]' : 'bg-[var(--color-border)]'"
      aria-hidden="true"
    />
    <span
      v-if="joinBelow"
      class="absolute bottom-0 left-[2.25rem] h-3 w-[3px] -translate-x-1/2"
      :class="done ? 'bg-[var(--color-success)]' : 'bg-[var(--color-border)]'"
      aria-hidden="true"
    />

    <span
      class="relative flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-full border-[3px] bg-[var(--color-card)] transition group-hover:scale-105"
      :class="ring"
    >
      <span
        v-if="isKana"
        class="text-3xl font-medium"
        :class="done || current ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)]'"
        style="font-family: var(--font-jp)"
      >{{ glyph }}</span>
      <img v-else :src="spot" alt="" class="h-[3.9rem] w-[3.9rem] rounded-full" :class="done || current || lesson.status === 'seen' ? '' : 'opacity-60 grayscale'">
      <span
        v-if="done"
        class="absolute -bottom-1.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-success)] text-[var(--btn-text)]"
        aria-label="Done"
      >
        <Check class="h-3 w-3" :stroke-width="3.5" />
      </span>
      <span
        v-else-if="locked"
        class="absolute -bottom-1.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-locked)] text-[var(--color-muted)]"
        aria-label="Locked"
      >
        <Lock class="h-2.5 w-2.5" :stroke-width="3" />
      </span>
    </span>

    <span class="min-w-0 flex-1" :class="locked ? 'opacity-55' : ''">
      <span class="block text-lg font-semibold leading-snug" style="font-family: var(--font-jp)"><JaText v-if="!isKana" :text="lesson.title" :segments="lesson.titleFurigana" /><template v-else>{{ lesson.title }}</template></span>
      <span v-if="subtitle" class="block truncate text-sm text-[var(--color-muted)]"><JaText v-if="!isKana" :text="subtitle" :segments="lesson.meaningFurigana" /><template v-else>{{ subtitle }}</template></span>
    </span>
    <span
      v-if="current"
      class="btn-primary shrink-0 rounded-full border px-3 py-1 text-sm font-semibold"
    >{{ lesson.status === 'seen' ? 'Continue' : 'Start' }}</span>
  </component>
</template>
