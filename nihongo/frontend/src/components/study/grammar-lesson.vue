<script setup lang="ts">
import type { GlossedToken, StudyLesson, WordGloss } from '@nihongo/shared/types'

import { useLocalStorage } from '@vueuse/core'
import { ChevronLeft, ChevronRight, Volume2 } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

import JaProse from '@/components/ja/ja-prose.vue'
import TokenLine from '@/components/ja/token-line.vue'
import WordMeaning from '@/components/ja/word-meaning.vue'
import Button from '@/components/ui/button.vue'
import { playAudio } from '@/composables/use-audio'
import { useFurigana } from '@/composables/use-furigana'
import { ROUTES } from '@/constants'

/**
 * Learn the point, THEN answer questions about it.
 *
 * The complaint this exists for: "everything is a quiz, nothing teaches me
 * stuff before quizzing me". A grammar point's whole study experience was one
 * multiple-choice question — pick the English gloss from four — while
 * `meaningLong`, `nuance`, how it attaches and the mistakes it invites all sat
 * in the database, rendered only on a reference page nothing linked to.
 *
 * A deck of small cards rather than one long page, because that is the shape
 * that gets read. A wall of prose in front of a queue is a wall you dismiss.
 *
 * Reused rather than duplicated: the same component is the lesson before a
 * question and the lesson opened from the Course, so the two cannot drift.
 */
const props = withDefaults(defineProps<{
  lesson: StudyLesson
  /** Wording for the last card's button — a quiz follows, or nothing does. */
  finishLabel?: string
  /**
   * Readings for the Japanese inside the explanation, keyed by the run.
   *
   * Optional because the study introduction shows this same deck without
   * fetching a lesson; there the prose renders as it always did, unruby'd,
   * rather than not at all.
   */
  prose?: Record<string, { text: string, reading: string, tokens: GlossedToken[] }>
}>(), { prose: () => ({}) })

const emit = defineEmits<{
  (e: 'done'): void
  /** Which card is showing, of how many, so a session bar can fill as the deck is read. */
  (e: 'step', index: number, total: number): void
}>()

const { mode, knownKanji } = useFurigana()

/**
 * Whether translations show.
 *
 * Bunpo makes English optional, and it is the right call: reading the Japanese
 * and then checking is a different exercise from reading both at once. Per
 * device rather than per account — it is a reading preference for the moment
 * you are in, not a profile setting, and it changes several times a session.
 */
const showEnglish = useLocalStorage('go-lesson-english', true)

/**
 * The one word open on the card, wherever it was tapped: an example sentence
 * (`ex:2`) or a stretch of explanation (`nuance`). One at a time, because the
 * meaning sheet does not close when another word is pressed; it is replaced.
 */
const picked = ref<{ where: string, key: string, word: WordGloss } | null>(null)

const pickedWord = computed<WordGloss | null>(() => picked.value?.word ?? null)

function pick(example: number, token: number | null): void {
  const word = token === null ? null : props.lesson.examples[example]?.tokens[token]?.w
  picked.value = word ? { where: `ex:${example}`, key: String(token), word } : null
}

function selectedIn(example: number): number | null {
  return picked.value?.where === `ex:${example}` ? Number(picked.value.key) : null
}

/** A word tapped in the "Last time" pair: the sentence from before, or the same one changed. */
function pickPair(which: 'before' | 'after', token: number | null): void {
  const word = token === null ? null : props.lesson.buildsOn?.[which]?.tokens[token]?.w
  picked.value = word ? { where: `pair:${which}`, key: String(token), word } : null
}

function pairSelected(which: 'before' | 'after'): number | null {
  return picked.value?.where === `pair:${which}` ? Number(picked.value.key) : null
}

/** A word tapped in the explanation named `where`. */
function pickProse(where: string, key: string | null, word: WordGloss | null): void {
  picked.value = key && word ? { where, key, word } : null
}

function proseSelected(where: string): string | null {
  return picked.value?.where === where ? picked.value.key : null
}

/**
 * The cards, built from whatever this point actually has.
 *
 * Every section is optional because the corpus is uneven — 353 points all carry
 * `meaningLong` and `nuance`, only 20 carry a formation and 20 a mistake. A
 * point with nothing but its meaning still gets a lesson; it is simply a short
 * one, rather than a deck of empty headings.
 */
type Card
  = | { kind: 'chapter' }
    | { kind: 'last-time' }
    | { kind: 'meaning' }
    | { kind: 'formation' }
    | { kind: 'examples' }
    | { kind: 'nuance' }
    | { kind: 'mistake' }

const cards = computed<Card[]>(() => {
  // The curriculum is linked the way Petzold's *Code* is: a chapter opens on
  // what you can't yet say, and every lesson starts from the one it builds on.
  const list: Card[] = []
  if (props.lesson.chapter?.opens && props.lesson.chapter.arc)
    list.push({ kind: 'chapter' })
  if (props.lesson.buildsOn)
    list.push({ kind: 'last-time' })
  list.push({ kind: 'meaning' })
  if (props.lesson.formations.length > 0)
    list.push({ kind: 'formation' })
  if (props.lesson.examples.length > 0)
    list.push({ kind: 'examples' })
  if (props.lesson.nuance)
    list.push({ kind: 'nuance' })
  if (props.lesson.mistake)
    list.push({ kind: 'mistake' })
  return list
})

const index = ref(0)
const card = computed(() => cards.value[index.value])
const last = computed(() => index.value >= cards.value.length - 1)

// A different point means a different lesson, read from the top.
watch(() => props.lesson.slug, () => {
  index.value = 0
  picked.value = null
})

watch([index, () => cards.value.length], ([i, n]) => emit('step', i, n), { immediate: true })

function next(): void {
  if (last.value) {
    emit('done')
    return
  }
  index.value += 1
  picked.value = null
}

function back(): void {
  if (index.value > 0)
    index.value -= 1
  picked.value = null
}

/**
 * `**bold**` and blank-line paragraphs, and nothing else.
 *
 * The explanations are authored prose, and the ones that teach a system rather
 * than a single pattern need headings — the verb-class lesson is three groups
 * with a name each. Rendering the two markers here is a dozen lines; reaching
 * for a markdown library to get them would ship a parser and an HTML sink into
 * a page that only ever needs emphasis.
 */
function paragraphs(text: string): Array<Array<{ text: string, bold: boolean }>> {
  return text.split(/\n\s*\n/).map(para =>
    para.split('**').map((part, i) => ({ text: part, bold: i % 2 === 1 })).filter(p => p.text !== '')
  )
}

const swipeStart = ref<number | null>(null)

function onTouchStart(e: TouchEvent): void {
  swipeStart.value = e.changedTouches[0]?.clientX ?? null
}

/** A deliberate horizontal drag, not the tail of a vertical scroll or a tap. */
function onTouchEnd(e: TouchEvent): void {
  const from = swipeStart.value
  swipeStart.value = null
  const to = e.changedTouches[0]?.clientX
  if (from === null || to === undefined)
    return
  const dx = to - from
  if (Math.abs(dx) < 60)
    return
  if (dx < 0)
    next()
  else back()
}
</script>

<template>
  <div
    class="mx-auto flex max-w-xl flex-col"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <p class="text-center text-sm text-[var(--color-muted)]">
      Something new: here it is first.
    </p>

    <!-- The point itself stays on screen across every card in the deck, so you
         never have to remember what is being explained. -->
    <div class="mt-6 text-center">
      <p class="text-4xl leading-tight" style="font-family: var(--font-jp)">
        {{ lesson.title }}
      </p>
      <p class="mt-2 text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">
        {{ lesson.pattern }}
      </p>
    </div>

    <div class="mt-6 min-h-[16rem] rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 text-left shadow-[0_2px_0_var(--color-border)]">
      <template v-if="card?.kind === 'chapter' && lesson.chapter">
        <p class="text-center text-xs font-medium tracking-wide text-[var(--color-muted)] uppercase">
          A new chapter
        </p>
        <h3 class="mt-2 text-center text-xl font-semibold">
          {{ lesson.chapter.title }}
        </h3>
        <p class="mt-5 text-base leading-relaxed">
          <JaProse :text="lesson.chapter.arc ?? ''" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('arc')" @pick="(k, w) => pickProse('arc', k, w)" />
        </p>
      </template>

      <template v-else-if="card?.kind === 'last-time' && lesson.buildsOn">
        <h3 class="text-sm font-medium">
          Last time
        </h3>
        <p class="mt-1 text-sm text-[var(--color-muted)]">
          This builds on
          <RouterLink
            :to="ROUTES.LESSON_DETAIL(lesson.buildsOn.slug)"
            class="underline underline-offset-4 transition hover:text-[var(--color-text)]"
            style="font-family: var(--font-jp)"
          >
            {{ lesson.buildsOn.title }}
          </RouterLink>
        </p>
        <!-- The minimal pair: the sentence you already know, then the same
             sentence with this lesson's one change. -->
        <div v-if="lesson.buildsOn.after" class="mt-5 space-y-3">
          <div v-if="lesson.buildsOn.before" class="rounded-2xl bg-[var(--color-bg)] p-3">
            <p class="text-xs text-[var(--color-muted)]">
              You know
            </p>
            <p class="mt-1 text-base leading-relaxed">
              <TokenLine
                :tokens="lesson.buildsOn.before.tokens"
                :text="lesson.buildsOn.before.text"
                :reading="lesson.buildsOn.before.reading ?? ''"
                :mode="mode"
                :known-kanji="knownKanji"
                :selected="pairSelected('before')"
                @pick="t => pickPair('before', t)"
              />
            </p>
            <p v-if="showEnglish && lesson.buildsOn.before.translation" class="mt-1 text-sm text-[var(--color-muted)]">
              {{ lesson.buildsOn.before.translation }}
            </p>
          </div>
          <div class="rounded-2xl border border-[var(--color-primary)] p-3">
            <p class="text-xs text-[var(--color-muted)]">
              Now
            </p>
            <p class="mt-1 text-base leading-relaxed">
              <TokenLine
                :tokens="lesson.buildsOn.after.tokens"
                :text="lesson.buildsOn.after.text"
                :reading="lesson.buildsOn.after.reading ?? ''"
                :mode="mode"
                :known-kanji="knownKanji"
                :selected="pairSelected('after')"
                @pick="t => pickPair('after', t)"
              />
            </p>
            <p v-if="showEnglish && lesson.buildsOn.after.translation" class="mt-1 text-sm text-[var(--color-muted)]">
              {{ lesson.buildsOn.after.translation }}
            </p>
          </div>
        </div>
        <p class="mt-5 text-base leading-relaxed">
          <JaProse :text="lesson.buildsOn.bridge" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('bridge')" @pick="(k, w) => pickProse('bridge', k, w)" />
        </p>
      </template>

      <template v-else-if="card?.kind === 'meaning'">
        <p class="text-center text-xl">
          {{ lesson.meaningShort }}
        </p>
        <div v-if="lesson.meaningLong" class="mt-5 space-y-3">
          <p
            v-for="(para, i) in paragraphs(lesson.meaningLong)"
            :key="i"
            class="text-base leading-relaxed text-[var(--color-text)]"
          >
            <template v-for="(run, j) in para" :key="j">
              <strong v-if="run.bold" class="text-[var(--color-text)]">
                <JaProse :text="run.text" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected(`meaning:${i}:${j}`)" @pick="(k, w) => pickProse(`meaning:${i}:${j}`, k, w)" />
              </strong>
              <JaProse v-else :text="run.text" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected(`meaning:${i}:${j}`)" @pick="(k, w) => pickProse(`meaning:${i}:${j}`, k, w)" />
            </template>
          </p>
        </div>
      </template>

      <template v-else-if="card?.kind === 'formation'">
        <h3 class="text-sm font-medium">
          How it attaches
        </h3>
        <ul class="mt-3 space-y-3">
          <li v-for="(f, i) in lesson.formations" :key="i">
            <p class="text-sm" style="font-family: var(--font-jp)">
              <JaProse :text="f.ruleTemplate" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected(`rule:${i}`)" @pick="(k, w) => pickProse(`rule:${i}`, k, w)" />
            </p>
            <p v-if="f.example" class="mt-1 text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">
              <JaProse :text="f.example" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected(`rule-ex:${i}`)" @pick="(k, w) => pickProse(`rule-ex:${i}`, k, w)" />
            </p>
          </li>
        </ul>
      </template>

      <template v-else-if="card?.kind === 'examples'">
        <div class="flex items-baseline justify-between">
          <h3 class="text-sm font-medium">
            In use
          </h3>
          <button
            type="button"
            class="text-xs text-[var(--color-muted)] underline underline-offset-4 transition hover:text-[var(--color-text)]"
            @click="showEnglish = !showEnglish"
          >
            {{ showEnglish ? 'Hide English' : 'Show English' }}
          </button>
        </div>
        <ul class="mt-3 space-y-4">
          <li v-for="(ex, i) in lesson.examples" :key="ex.sentenceId">
            <div class="flex items-start gap-2">
              <button
                v-if="ex.audio"
                type="button"
                class="mt-1 shrink-0 text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                :aria-label="`Hear ${ex.text}`"
                @click="playAudio(ex.audio)"
              >
                <Volume2 class="h-4 w-4" />
              </button>
              <p class="text-base leading-relaxed">
                <!-- TokenLine and not FuriganaText: it draws the ruby AND makes
                     each word tappable, which is the same affordance a
                     conversation line has. -->
                <TokenLine
                  :tokens="(ex.tokens as GlossedToken[])"
                  :text="ex.text"
                  :reading="ex.reading ?? ''"
                  :mode="mode"
                  :known-kanji="knownKanji"
                  :selected="selectedIn(i)"
                  @pick="t => pick(i, t)"
                />
              </p>
            </div>
            <p v-if="showEnglish && ex.translation" class="mt-1 pl-6 text-sm text-[var(--color-muted)]">
              {{ ex.translation }}
            </p>
          </li>
        </ul>
      </template>

      <template v-else-if="card?.kind === 'nuance'">
        <h3 class="text-sm font-medium">
          Worth knowing
        </h3>
        <p class="mt-3 text-base leading-relaxed">
          <JaProse :text="lesson.nuance ?? ''" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('nuance')" @pick="(k, w) => pickProse('nuance', k, w)" />
        </p>
      </template>

      <template v-else-if="card?.kind === 'mistake' && lesson.mistake">
        <h3 class="text-sm font-medium">
          A common mistake
        </h3>
        <p class="mt-3 text-sm text-[var(--color-danger)]" style="font-family: var(--font-jp)">
          ✗ <JaProse :text="lesson.mistake.wrong" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('wrong')" @pick="(k, w) => pickProse('wrong', k, w)" />
        </p>
        <p class="mt-1 text-sm text-[var(--color-success)]" style="font-family: var(--font-jp)">
          ✓ <JaProse :text="lesson.mistake.right" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('right')" @pick="(k, w) => pickProse('right', k, w)" />
        </p>
        <p class="mt-3 text-base leading-relaxed">
          <JaProse :text="lesson.mistake.whyWrong" :prose="prose" :mode="mode" :known-kanji="knownKanji" :selected="proseSelected('why')" @pick="(k, w) => pickProse('why', k, w)" />
        </p>
      </template>
    </div>

    <!-- Teleported to the foot of the screen: one sheet for every word on the card. -->
    <WordMeaning v-if="pickedWord" :word="pickedWord" @close="picked = null" />

    <!-- Where you are in the deck. Dots rather than "3 of 5" because the
         question is only ever "is there more", and a lesson is never long. -->
    <div v-if="cards.length > 1" class="mt-6 flex items-center justify-center gap-4">
      <button
        type="button"
        class="text-[var(--color-muted)] transition enabled:hover:text-[var(--color-text)] disabled:opacity-30"
        :disabled="index === 0"
        aria-label="Previous"
        @click="back"
      >
        <ChevronLeft class="h-5 w-5" />
      </button>
      <div class="flex gap-1.5">
        <span
          v-for="(_, i) in cards"
          :key="i"
          class="h-2 rounded-full transition-all"
          :class="i === index ? 'w-5 bg-[var(--color-primary)]' : 'w-2 bg-[var(--color-border)]'"
        />
      </div>
      <button
        type="button"
        class="text-[var(--color-muted)] transition enabled:hover:text-[var(--color-text)] disabled:opacity-30"
        :disabled="last"
        aria-label="Next"
        @click="next"
      >
        <ChevronRight class="h-5 w-5" />
      </button>
    </div>

    <div class="mt-8 text-center">
      <Button variant="primary" block @click="next">
        {{ last ? (finishLabel ?? 'Got it, quiz me') : 'Continue' }}
      </Button>
      <p class="mt-4">
        <RouterLink
          :to="lesson.href"
          class="text-xs text-[var(--color-muted)] underline underline-offset-4 transition hover:text-[var(--color-text)]"
        >
          Read the full explanation
        </RouterLink>
      </p>
    </div>
  </div>
</template>
