<script setup lang="ts">
import { computed, onMounted } from 'vue'

import AppShell from '@/components/layout/app-shell.vue'
import PracticeCard from '@/components/practice/practice-card.vue'
import { ROUTES } from '@/constants'
import { spot } from '@/lib/spots'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * Practice: everything that uses what you already know.
 *
 * Reviews first, because they are what keeps it; then speaking and
 * listening, then the games, then the reference shelves. Each is a card with
 * a drawing, as the rest of the app's menus are.
 */

// ============ Stores ============
const lang = useLanguageStore()
const store = useTodayStore()

// ============ Computed Properties ============
const today = computed(() => store.today)
const due = computed(() => today.value?.due ?? 0)

const SPEAK = computed(() => [
  {
    to: today.value?.nextSpeak ? ROUTES.SPEAK_SESSION(today.value.nextSpeak.code) : ROUTES.SPEAK,
    title: 'Speak',
    text: today.value?.nextSpeak
      ? `Next: ${today.value.nextSpeak.titleEn}. Hear the English, say the Japanese.`
      : 'Hear the English, say the Japanese, building up a sentence at a time.',
    art: spot('talk')
  },
  {
    to: ROUTES.RECALL,
    title: 'Recall',
    text: 'Your shaky words, hands-free: hear the meaning, say the word out loud.',
    art: spot('teacup')
  },
  {
    to: today.value?.suggestedReading ? ROUTES.READING_DETAIL(today.value.suggestedReading.code) : ROUTES.READ,
    title: 'Read aloud',
    text: today.value?.suggestedReading
      ? `Suggested: ${today.value.suggestedReading.titleEn}. Short speeches, read at your own pace.`
      : 'Short speeches to read aloud, scrolling as you go.',
    art: spot('book')
  },
  {
    to: ROUTES.WRITING,
    title: 'Writing',
    text: 'Kana and kanji, stroke by stroke, checked as you draw.',
    art: spot('pencil')
  }
])

const GAMES = [
  { to: ROUTES.CROSSWORD, title: 'Crossword', text: 'A daily puzzle from the words you know.', art: spot('bento') },
  { to: ROUTES.GAME_LISTENING, title: 'Listening', text: 'おばさん or おばあさん? Hear a word and pick which it was.', art: spot('koinobori') },
  { to: ROUTES.GAME_VERB_FORMS, title: 'Verb forms', text: '書く → 書いて, 書きたい: verbs you know, in the forms you choose.', art: spot('ramen') },
  { to: ROUTES.GAME_PARTICLES, title: 'Particles', text: 'は, が, を, に, で? Pick the particle that fits.', art: spot('bridge') },
  { to: ROUTES.GAME_KANJI_BUILD, title: 'Build a kanji', text: 'Put kanji together from their parts.', art: spot('torii') },
  { to: ROUTES.GAME_GHOST_BOSS, title: 'Ghost boss', text: 'The cards that keep slipping, once a week.', art: spot('lantern') }
]

const LOOK_UP = [
  { to: ROUTES.DICTIONARY, title: 'Dictionary', text: 'Any word, its readings, and how a verb changes.', art: spot('book') },
  { to: ROUTES.GRAMMAR, title: 'Grammar', text: 'Every pattern, at every level, explained.', art: spot('crane') },
  { to: ROUTES.SOUND_SERIES, title: 'Sound families', text: 'Parts that tell you how a kanji is read.', art: spot('umbrella') }
]

// ============ Lifecycle Hooks ============
onMounted(() => {
  void store.refresh(lang.code)
})
</script>

<template>
  <AppShell>
    <div class="mx-auto max-w-xl px-4 pb-10">
      <h1 class="pt-4 text-center text-base font-semibold">
        Practice
      </h1>

      <h2 class="mt-6 text-xl font-semibold">
        Review
      </h2>
      <div class="mt-3 space-y-3">
        <PracticeCard
          :to="due > 0 ? ROUTES.REVIEW : ROUTES.DUE"
          title="Your review"
          :badge="due > 0 ? `${due} due` : undefined"
          text=""
          :art="spot('sakura')"
        >
          <template v-if="due > 0">
            The words, kanji and grammar you have learned, at the moment you are about to forget them.
          </template>
          <template v-else>
            Nothing due right now. Everything you have learned is resting.
          </template>
        </PracticeCard>
        <PracticeCard
          :to="ROUTES.DUE"
          title="What's coming up"
          text="Everything due today and over the next days, card by card."
          :art="spot('fuji')"
        />
      </div>

      <h2 class="mt-8 text-xl font-semibold">
        Speak and listen
      </h2>
      <div class="mt-3 space-y-3">
        <PracticeCard v-for="c in SPEAK" :key="c.title" v-bind="c" />
      </div>

      <h2 class="mt-8 text-xl font-semibold">
        Games
      </h2>
      <p class="mt-1 text-sm text-[var(--color-muted)]">
        Short, built from words you know. They count for your streak, never for your reviews.
      </p>
      <div class="mt-3 grid gap-3 sm:grid-cols-2">
        <PracticeCard v-for="g in GAMES" :key="g.to" v-bind="g" />
      </div>

      <h2 class="mt-8 text-xl font-semibold">
        Look it up
      </h2>
      <div class="mt-3 space-y-3">
        <PracticeCard v-for="g in LOOK_UP" :key="g.to" v-bind="g" />
      </div>
    </div>
  </AppShell>
</template>
