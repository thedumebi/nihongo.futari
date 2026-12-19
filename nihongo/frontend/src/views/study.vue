<script setup lang="ts">
import type { AnswerScript } from '@nihongo/shared/constants'
import type {
  DialogueTurn,
  FuriganaSegment,
  GlossedToken,
  HandwritingGrade,
  PhoneticSeriesView,
  ReferenceStroke,
  SpeakPrompt,
  StageCelebration,
  StageProgress,
  Stroke,
  StudyDeck,
  StudyQueueItem,
  StudyQueueQuery,
  StudyQueueResponse,
  Twin,
  WordGloss
} from '@nihongo/shared/types'

import { ANSWER_SCRIPT_INFO, answerScriptFor, gradeHandwriting, gradeWithTwins, looksLikeRomaji, ratingFromGrade, romajiToHiragana, samplePath, scriptOf, seriesReading, takesRomaji, uuidv7, VERB_CLASS_NOTE, VERB_FORM_INFO } from '@nihongo/shared/lib'
import { useLocalStorage } from '@vueuse/core'
import { GraduationCap, Layers, Settings as SettingsIcon, Volume2 } from 'lucide-vue-next'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { VueFinalModal } from 'vue-final-modal'
import { useRoute, useRouter } from 'vue-router'

import type { DropdownOption } from '@/components/ui/dropdown.vue'

import { search } from '@/api/dictionary'
import { getDecks, getQueue, markLessonSeen } from '@/api/study'
import FuriganaText from '@/components/ja/furigana-text.vue'
import JaText from '@/components/ja/ja-text.vue'
import WordMeaning from '@/components/ja/word-meaning.vue'
import AppShell from '@/components/layout/app-shell.vue'
import FeedbackPanel from '@/components/session/feedback-panel.vue'
import ProgressTrack from '@/components/session/progress-track.vue'
import SessionSettings from '@/components/session/session-settings.vue'
import AnswerCue from '@/components/study/answer-cue.vue'
import ChoiceInput from '@/components/study/choice-input.vue'
import ClozePrompt from '@/components/study/cloze-prompt.vue'
import DialogueCard from '@/components/study/dialogue-card.vue'
import GrammarLesson from '@/components/study/grammar-lesson.vue'
import OrderInput from '@/components/study/order-input.vue'
import SeriesCard from '@/components/study/series-card.vue'
import SpeakCard from '@/components/study/speak-card.vue'
import StageUpModal from '@/components/study/stage-up-modal.vue'
import StageWait from '@/components/study/stage-wait.vue'
import PageTour from '@/components/tours/page-tour.vue'
import Button from '@/components/ui/button.vue'
import Dropdown from '@/components/ui/dropdown.vue'
import Tooltip from '@/components/ui/tooltip.vue'
import WritingCanvas from '@/components/writing/writing-canvas.vue'
import WritingReadings from '@/components/writing/writing-readings.vue'
import { answerModeFor, instructionFor, scriptFor } from '@/composables/use-answer-mode'
import { celebrationOpen, useAnswerStreak } from '@/composables/use-answer-streak'
import { playAudio } from '@/composables/use-audio'
import { useFurigana } from '@/composables/use-furigana'
import { useLessonFirst } from '@/composables/use-lesson-first'
import { useLevel } from '@/composables/use-level'
import { sheetOpen } from '@/composables/use-open-sheets'
import { useScriptChange } from '@/composables/use-script-change'
import { ROUTES } from '@/constants'
import { displaySize } from '@/lib/display-size'
import { addMoreNew, readMoreNew } from '@/lib/more-new'
import { cacheBundle, enqueueAnswer, readBundle, requestPersistence } from '@/offline/db'
import { flush, settle } from '@/offline/sync'
import { useLanguageStore } from '@/store/language'

const route = useRoute()

/**
 * `?mode=due` / `?mode=new`.
 *
 * Without it, "Due now" and "Not yet seen" on the progress page both landed on
 * the same mixed queue — two different numbers pointing at one undifferentiated
 * page, which tells the reader nothing about either.
 */
const requestedMode = route.query.mode === 'due' || route.query.mode === 'new'
  ? route.query.mode
  : null

/**
 * Study means NEW. Reviews live on Due now.
 *
 * This used to default to `mixed`, which served due cards alongside new ones —
 * and because due cards are taken first and new ones only get what is left of
 * the session limit, a reader with a normal backlog got a queue of nothing but
 * material they had already seen. Studying stopped introducing anything.
 *
 * The two surfaces now mean two different things, which is the only way either
 * number on the progress page is worth showing: Study brings you what you have
 * never met, Due now brings back what the scheduler asked for.
 */
const mode = ref<'due' | 'new'>(requestedMode ?? 'new')

/**
 * A session entered for one purpose, not the open-ended deck picker.
 *
 * Keyed on the URL having NAMED a mode, not on the mode's value. Deriving it
 * from the mode would mean the ordinary Study page — now `new` by default —
 * counted as focused, and focused sessions hide the deck and level pickers.
 */
const focused = ref(requestedMode !== null)

const router = useRouter()

/**
 * Follow `?mode=` when it changes while the page is open — a tapped reminder
 * or the "cards due for review" link both arrive as a new query on the page
 * already showing. Read once at setup, that change did nothing at all.
 */
watch(() => route.query.mode, (next) => {
  if (next !== 'due' && next !== 'new')
    return
  mode.value = next
  focused.value = true
  resetSession()
  void load()
})

/**
 * Leave the focused session for the ordinary deck picker.
 *
 * Clearing the query is enough — `mode` follows it, the queue reloads, and the
 * deck dropdown comes back.
 */
function clearFocus() {
  mode.value = 'new'
  focused.value = false
  resetSession()
  void router.replace({ query: {} })
  void load()
}

const lang = useLanguageStore()
const { mode: furiganaMode, knownKanji, loadKnownKanji, loadSettings, spell } = useFurigana()
const { recordAnswer, releaseCelebration } = useAnswerStreak()

// Which deck to study. Remembered, because you usually pick up where you left
// off rather than re-choosing every session.
const decks = ref<StudyDeck[]>([])
const deckId = useLocalStorage('go-deck', 'all')

/**
 * Which JLPT level to study, remembered like the deck.
 *
 * Everything is levelled at import, but nothing filtered on it, so a queue for
 * someone starting at N5 could serve N1 vocabulary. Empty means every level,
 * which stays the default — the filter is there for people who want it, not a
 * gate on the corpus.
 */
// Shared with Grammar, Progress and anywhere else that filters by level.
const { level: levelCode, loadLevel } = useLevel()

// `?level=N5` from the course page wins over the remembered choice, so
// following "Continue" lands where the course said it would.
if (typeof route.query.level === 'string' && route.query.level)
  levelCode.value = route.query.level
// `?deck=kind:word` from Progress's coverage, so "Words · N5" opens on words.
if (typeof route.query.deck === 'string' && route.query.deck)
  deckId.value = route.query.deck

const levelOptions = computed<DropdownOption[]>(() => [
  { value: '', label: 'All levels' },
  ...(lang.current?.levels ?? []).map(l => ({ value: l.code, label: l.code }))
])

const levelIcon = GraduationCap

// Readings are chosen in Settings, not here. A second picker for the same
// value was one control too many on a screen that already carries three.

function selectLevel(code: string) {
  levelCode.value = code
  // Both have to be refetched: the deck counts are per level, and a deck can
  // disappear entirely at a level that has none of it.
  void loadDecksAndQueue()
}
const activeDeck = computed(() => decks.value.find(d => d.id === deckId.value))

const deckOptions = computed<DropdownOption[]>(() => {
  const groups: StudyDeck['group'][] = ['kind', 'script', 'scenario']
  return groups.flatMap(group => decks.value
    .filter(d => d.group === group)
    .map(d => ({
      value: d.id,
      label: d.label,
      // "done" only when there is genuinely nothing left. A deck the
      // curriculum has not reached also reports 0 due and 0 unseen, and
      // calling that finished told the reader they had completed 127 grammar
      // cards they had never seen.
      hint: d.due > 0
        ? `${d.due} due`
        : d.unseen > 0
          ? `${d.unseen} new`
          : d.locked > 0 ? 'later' : 'done',
      tooltip: [
        d.description,
        d.locked > 0 && d.due === 0 && d.unseen === 0
          ? `${d.locked} of these open further along the course`
          : `${d.total} cards · ${d.due} due · ${d.unseen} ready to start`
      ].filter(Boolean).join(' · '),
      tooltipPosition: 'right' as const
    })))
})

const deckIcon = Layers

const items = ref<StudyQueueItem[]>([])
/**
 * The top bar's progress: answers given (`sessionSeen`) out of what the
 * session set out to do. A review session's size is what was due when it
 * began, so the bar does not jump back when the next batch arrives.
 */
const sessionSize = ref(0)
/** Right answers in a row, which warms the bar. */
const answerRun = ref(0)
const index = ref(0)
const counts = ref({ due: 0, dueCards: 0, learning: 0, newAvailable: 0, extrasAvailable: 0, ghost: 0, newToday: 0, newLimit: 0, extrasToday: 0, extrasLimit: 0 })
/**
 * Cards already counted towards today, so a card that comes back on a
 * learning step in the same session is not counted twice.
 */
const countedToday = new Set<string>()
/** Practice the daily new-word limit does not apply to. */
const PRACTICE = [
  { label: 'Speak', to: ROUTES.SPEAK },
  { label: 'Conversations', to: ROUTES.CONVERSATIONS },
  { label: 'Read', to: ROUTES.READ },
  { label: 'Recall', to: ROUTES.RECALL },
  { label: 'Games', to: ROUTES.GAMES }
]

/**
 * Today's new WORDS are done. Extra practice (other cards of words already
 * met) can still be coming; the page then says "Practising words you've met".
 */
const wordsDone = computed(() =>
  mode.value === 'new' && counts.value.newLimit > 0
  && counts.value.newToday >= counts.value.newLimit)

/** Extra practice still to come today: under its limit, and something left to give. */
const extrasLeft = computed(() =>
  Math.max(0, Math.min(counts.value.extrasLimit - counts.value.extrasToday, counts.value.extrasAvailable)))

/**
 * Today's new words AND extra practice are done: say so, in any deck. It also
 * required new cards to be waiting in the deck shown, so an empty deck said
 * "caught up" instead, and the other decks it offered all came up empty on
 * the same limit.
 */
const limitReached = computed(() => wordsDone.value && extrasLeft.value === 0)

function learnMore() {
  addMoreNew(lang.code, 5)
  void load()
}

/**
 * Curriculum position, one entry per unfinished level.
 *
 * Without it the gate is invisible: new cards simply stop arriving and nothing
 * explains that it is a stage boundary rather than an empty corpus.
 */
const progress = ref<StageProgress[]>([])
/** The server's verdict on whether a stage was just passed. */
const queueCelebration = ref<StageCelebration | null>(null)

/**
 * Why this deck has no new cards, when the curriculum is the reason.
 *
 * Distinct from an empty deck, and the difference matters: "nothing due" plus
 * a Refresh button is wrong twice over when the material exists and refreshing
 * will never produce it.
 */
const gate = ref<StudyQueueResponse['gate']>(null)
/** In new-words mode: today's lesson, while today's words wait on it. */
const lessonFirst = ref<StudyQueueResponse['lessonFirst']>(null)
const { wordsOpen, learnWordsAnyway } = useLessonFirst()
/** New words are waiting on today's lesson, and the learner has not chosen to go on anyway. */
const lessonWaits = computed(() => mode.value === 'new' && !wordsOpen(lessonFirst.value))

/** The level being studied, or the earliest unfinished one when showing all. */
/**
 * This level's progress, and NO fallback to whatever came first.
 *
 * It used to end `?? progress.value[0]`. `useLevel()` starts at '' until the
 * server setting arrives, no progress row has `level === ''`, and
 * `stageProgress` returns every level ordered by sort_index — so on a fresh
 * device this reliably reported N5 regardless of the level being studied, and
 * the old watcher wrote that into the celebration record. Undefined until the
 * level resolves is the honest answer; the header simply waits a beat.
 */
const stage = computed(() =>
  progress.value.find(p => p.level === levelCode.value))

/**
 * The stage new words are waiting on: every word in it met, today's limit not
 * reached, and too little of it learned for the next stage to open. Study then
 * serves other cards of words already met, and said nothing about why.
 */
const stageWait = computed(() => {
  const filtered = !focused.value && deckId.value !== 'all'
  if (mode.value !== 'new' || filtered || counts.value.newAvailable > 0 || wordsDone.value)
    return null
  return stage.value ?? null
})

const focusLabel = computed(() =>
  mode.value === 'due' ? "Reviewing what's due" : wordsDone.value || stageWait.value ? "Practising words you've met" : 'Learning new words')

const focusHint = computed(() =>
  mode.value === 'due'
    ? 'Only cards the scheduler asked for. Nothing new is mixed in.'
    : wordsDone.value
      ? 'Today\'s new words are done. These are other cards of words you have met: another way to practise each.'
      : stageWait.value
        ? 'No new words are open in this stage right now. These are other cards of words you have met: another way to practise each.'
        : 'Only words you have never met. Nothing you already know is mixed in.')

/**
 * The stage you just finished, while the congratulation is on screen.
 *
 * Advancing a stage was completely silent. The only sign was the counter in the
 * header changing denominator — 48/50 becoming 0/50 — which reads as the app
 * losing your progress rather than granting you the next set. It is the one
 * genuine milestone in the whole loop and it went unremarked.
 *
 * Progress only refreshes when the queue reloads, so this fires at the end of a
 * batch. That is the moment the app actually learns the stage moved; announcing
 * it earlier would mean guessing.
 */
const stageUp = ref<StageCelebration | null>(null)

/**
 * Set from the queue response, which is where the decision is now made.
 *
 * This was `useLocalStorage('go-seen-stage')` compared against the current
 * stage. Three things were wrong with that and all of them showed: the record
 * was per DEVICE, so a second phone had no history and replayed a stage passed
 * weeks ago; the value stored was the CURRENT stage, which falls whenever a
 * seed adds cards to an earlier stage, so finishing that work looked like an
 * advance; and it was written before the level had resolved. The server now
 * compares against the highest stage ever reached and records the announcement
 * as it makes it, so it happens once per account rather than once per browser.
 */
watch(() => queueCelebration.value, (next) => {
  if (next)
    stageUp.value = next
})

/**
 * The "not yet" explanation, assembled here rather than in the template.
 *
 * Built as a string because the markup version put the comma on its own line
 * whenever the formatter reflowed it, and Vue renders that as a space before
 * the punctuation — "stage 12 , and you are on stage 1".
 */
/**
 * The current stage is started but unfinished, and nothing new is left in it.
 *
 * This is a different situation from being gated, and it was being described as
 * if it were the same: the screen said material opens at a later stage while the
 * real reason it was empty is that every card in THIS stage has already been
 * met. Nothing is locked; the remaining ones are simply in progress and come
 * back as reviews rather than as new cards.
 */
const stageInProgress = computed(() => {
  const st = stage.value
  // About the whole stage, so only true when nothing narrows the queue: an
  // empty Kana deck said "every card in stage 4 has been introduced" while
  // 119 of its cards had never been started.
  const filtered = !focused.value && deckId.value !== 'all'
  if (!st || filtered || counts.value.newAvailable > 0 || limitReached.value)
    return null
  const left = st.total - st.learned
  return left > 0 ? left : null
})

const gateSentence = computed(() => {
  const g = gate.value
  if (!g)
    return ''
  const cards = `${g.waiting} ${g.waiting === 1 ? 'card' : 'cards'}`
  const where = stage.value ? `, and you are on stage ${stage.value.stage}` : ''
  return `${cards} here open at stage ${g.opensAtStage}${where}. `
    + 'The course introduces material in order, so these are waiting rather than missing.'
})

/** Decks that still have something to do, for the "what next" prompt. */
const decksWithWork = computed(() =>
  decks.value.filter(d => d.id !== deckId.value && d.id !== 'all' && (d.due + d.learning + d.unseen) > 0))
const loading = ref(true)
const errorMsg = ref('')

const answer = ref('')
/** The gear's sheet: reading mode, sound and celebrations, mid-review. */
const sessionSettingsOpen = ref(false)
const revealed = ref(false)
const wasCorrect = ref(false)
/**
 * Showing a new card's answer BEFORE asking for it.
 *
 * Everything was a quiz. A card would ask for いちばん from someone who had
 * never seen the word, which is not a test of recall but a guess — and getting
 * it wrong teaches nothing, because there was nothing there to recall. The
 * scheduler assumed an introduction had happened somewhere, and no screen ever
 * performed one.
 *
 * A new card now shows what it is first — the subject, its reading, its meaning,
 * with audio and the illustration if there are any — and asks afterwards. Only
 * on the FIRST encounter: a card that has been seen is a review, and putting the
 * answer in front of it would defeat the whole exercise.
 */
const introducing = ref(false)

const expected = ref('')
const answerInput = ref<HTMLInputElement>()
const rated = ref(false)

const sessionSeen = ref(0)
const sessionProgress = computed(() => sessionSize.value === 0 ? 0 : Math.min(1, sessionSeen.value / sessionSize.value))
const sessionCorrect = ref(0)
const startedAt = ref(Date.now())
const shownAt = ref(Date.now())

/**
 * FSRS ratings offered after the answer is revealed.
 *
 * `Again` is chosen automatically on a miss — nobody should have to grade
 * themselves as wrong twice. On a hit, `Good` is the default and Hard/Easy are
 * one keystroke away, so the common case stays a single Enter.
 */
const RATINGS = [
  { value: 2 as const, label: 'Hard', key: '1' },
  { value: 3 as const, label: 'Good', key: '2' },
  { value: 4 as const, label: 'Easy', key: '3' }
]

const current = computed<StudyQueueItem | undefined>(() => items.value[index.value])

/**
 * A card that has never been seen opens on its introduction.
 *
 * Driven off `current` rather than set in `resetCard`, because resetCard runs
 * BEFORE the index moves — reading `isNew` there would describe the card just
 * finished, not the one arriving.
 */
/** The facets of a word or kanji that can be met a new way after its first card. */
const NEW_WAY_FACETS = new Set(['meaning', 'reading', 'production', 'listening', 'writing'])

watch(current, (card) => {
  // Also a word's or kanji's card asked a new way for the first time (a
  // kanji's reading after its meaning): it shows what it is about to ask for
  // before asking, or it is a quiz on something never shown.
  const newWayFirst = Boolean(card?.firstTime && (card.kind === 'word' || card.kind === 'kanji') && NEW_WAY_FACETS.has(card.facet))
  introducing.value = Boolean(card?.isNew) || newWayFirst
}, { immediate: true })

// Kana prompts carry `character`, word prompts carry `word`. One display slot.
/**
 * Whether the card is asking for the English meaning.
 *
 * A drawing of coins beside the options "and / summer vacation / money /
 * overseas student" is not decoration, it is the answer. Decided from the
 * expected answer's own script rather than from the facet name: if what you
 * have to produce is Japanese, a picture of the thing gives nothing away, and
 * if it is English, it gives away everything.
 */
const answerIsEnglish = computed(() => {
  const primary = current.value?.answer?.primary
  return typeof primary === 'string' && scriptOf(primary) === 'other'
})

/**
 * What to actually SHOW when introducing a card.
 *
 * The first version read `prompt.word` and `prompt.reading` and fell back to the
 * bare answer — which is empty on half the card types. A cloze has neither
 * field, so it introduced 今月 with no reading, no meaning, and played the whole
 * sentence: the word on screen and nothing saying it means "this month".
 *
 * Every card type keeps its subject somewhere different, so this reads each in
 * turn rather than hoping one shape fits. The MEANING is the part that was
 * missing and the part that matters: `translation` on a cloze or word-order,
 * the answer itself where the answer IS the meaning.
 */
const intro = computed(() => {
  const p = current.value?.prompt ?? {}
  const str = (v: unknown) => (typeof v === 'string' ? v : '')
  const answer = str(current.value?.answer?.primary)

  // The thing being taught. On a cloze that is the word cut out of the
  // sentence, which lives in the answer rather than the prompt.
  // `introWord` first: a listening card withholds the word from its question on
  // purpose, so without it the subject fell through to the answer and announced
  // the English as the thing being learned.
  const subject = str(p.introWord) || str(p.character) || str(p.word) || str(p.component) || answer

  // `hint` is the reading on a cloze; on dictation it is the English, so that
  // one is deliberately excluded.
  // The reading, wherever this card type files it. On a card that ASKS for the
  // reading the answer is the reading, and without this fallback such a card
  // introduced itself as a bare glyph with nothing attached.
  const asksForReading = !answerIsEnglish.value && answer !== subject
  const reading = str(p.introReading) || str(p.reading)
    || (current.value?.templateCode === 'dictation' ? '' : str(p.hint))
    || (asksForReading ? answer : '')

  // The meaning. `translation` is the sentence's English on cloze and
  // word-order; otherwise the answer is the meaning only when the card asks
  // for English.
  // On a listening or dictation card the answer is the meaning or the reading,
  // and `introWord` now supplies the subject, so the answer is free to be what
  // it is rather than standing in for the word.
  const meaning = str(p.gloss) || str(p.translation)
    || (answerIsEnglish.value ? answer : '')
    || (current.value?.templateCode === 'dictation' ? str(p.hint) : '')

  // The sentence a cloze word was taken from, so the word is met in use rather
  // than as a flashcard with no context.
  const sentence = str(p.sentence)
  // The sentence's English, kept apart from the word's. A cloze carries both
  // and they answer different questions: the gloss says what 今年 means, the
  // translation shows the sentence it was cut from doing its job.
  const sentenceMeaning = str(p.translation)

  return {
    subject,
    // Never repeat the subject back as its own reading or meaning.
    reading: reading && reading !== subject ? reading : '',
    meaning: meaning && meaning !== subject ? meaning : '',
    sentence: sentence && sentence !== subject ? sentence : '',
    sentenceMeaning: sentence && sentenceMeaning !== meaning ? sentenceMeaning : ''
  }
})

/**
 * What a conjugation card is actually asking for, in words.
 *
 * The instruction said "Give the plain past (〜た)" and stopped. That is a term
 * from a grammar book handed to someone who has not read one — it names the
 * form without saying what it does, when you would use it, or what shape the
 * answer takes. Being told the answer afterwards does not fix that, because you
 * still do not know what was wanted.
 *
 * Each form gets a sentence and a worked example rather than an abbreviation,
 * from the descriptions the Verb forms game uses too (`VERB_FORM_INFO`).
 */
const FORM_HELP: Record<string, { what: string, example: string }> = VERB_FORM_INFO

const formHelp = computed(() => {
  if (current.value?.templateCode !== 'conjugation-drill')
    return null
  const form = String(current.value?.prompt?.targetForm ?? '')
  const help = FORM_HELP[form]
  if (!help)
    return null
  return {
    ...help,
    classNote: (VERB_CLASS_NOTE as Record<string, string>)[String(current.value?.prompt?.verbClass ?? '')] ?? ''
  }
})

const character = computed(() => String(
  current.value?.prompt?.character ?? current.value?.prompt?.word ?? current.value?.prompt?.component ?? ''
))
const subLabel = computed(() => String(current.value?.prompt?.reading ?? ''))
/**
 * What KIND of thing this card is about — kana, word, kanji, grammar.
 *
 * It used to prefer `prompt.script`, so a kana card announced "hiragana" and a
 * word card "word", and there was no single label you could rely on to tell
 * what you were being asked about. The kind is the stable answer to that; the
 * script is extra detail worth keeping when it says something the kind does
 * not.
 */
const kindLabel = computed(() => String(current.value?.kind ?? ''))
const scriptLabel = computed(() => {
  const script = String(current.value?.prompt?.script ?? '')
  const kind = kindLabel.value
  return script && script !== kind ? `${kind} · ${script}` : kind
})
const isChoice = computed(() => current.value?.inputMode === 'choice')
/**
 * How this card is answered: typed, or, with "Pick instead of typing" on, a
 * typed card picked from options or built from tiles. The card itself is drawn
 * as what it is; only the answer area changes.
 */
const answerMode = computed(() => answerModeFor(current.value))
const picksAnswer = computed(() => isChoice.value || answerMode.value === 'pick')

/** The facet a taught item is being asked in for the first time, in words. */
const FACET_WAYS: Record<string, string> = {
  meaning: 'its meaning',
  reading: 'its reading',
  production: 'saying it',
  listening: 'hearing it',
  writing: 'writing it'
}
const newWay = computed(() => {
  const c = current.value
  if (!c?.firstTime || c.isNew)
    return ''
  const way = FACET_WAYS[c.facet]
  return way ? `this ${c.kind === 'kanji' ? 'kanji' : 'word'}: ${way}` : ''
})

/**
 * Handwriting cards.
 *
 * The `writing` facet carries its reference strokes in the prompt's assets, so
 * a scheduled writing review grades on the device with no extra request — the
 * same path an offline review takes.
 */
const isCanvas = computed(() => current.value?.inputMode === 'canvas')
/** A writing card's romaji (kana) or meaning (kanji), and a kanji's readings. */
const writingLabel = computed(() => isCanvas.value ? String(current.value?.prompt?.label ?? '') : '')
const kanjiReadings = computed(() => {
  const readings = current.value?.prompt?.readings
  return current.value?.kind === 'kanji' && Array.isArray(readings) ? readings.map(String) : []
})

/**
 * How the rest of the card's Japanese reads: its pattern, options, answer and
 * explanation. None on a kana card, where the kana are what is being asked.
 */
const cardReadings = computed(() => current.value?.kind === 'kana' || current.value?.kind === 'kanji' ? undefined : current.value?.readings)
/** A pattern or phrase in the card's big slot; a word's reading waits for the answer if it is the question. */
const characterReadable = computed(() => cardReadings.value !== undefined && (revealed.value || current.value?.facet !== 'reading'))

/**
 * Cloze cards: a sentence with one word removed.
 *
 * Ruby on the context comes precomputed from the import — the same rule as
 * everywhere else. The blank itself never carries ruby, for the obvious reason.
 */
const isCloze = computed(() => current.value?.prompt?.kind === 'cloze')

/**
 * A word's other meanings, for after the answer: every sense the dictionary
 * lists, less the one the card asked. "softly" is also "gently, quietly".
 */
const alsoMeans = computed<string[]>(() => {
  const senses = current.value?.prompt?.senses
  if (!Array.isArray(senses))
    return []
  const asked = String(current.value?.answer?.primary ?? '').toLowerCase()
  return senses
    .map(String)
    .map((sense, i) => i === 0
      ? sense.split(', ').filter(g => g.toLowerCase() !== asked).join(', ')
      : sense)
    .filter(Boolean)
})

/**
 * Grammar cloze: a pre-blanked sentence rather than before/after halves.
 *
 * The blank is already in the string as ＿＿＿＿, so there is nothing to
 * assemble — but it is a THIRD prompt shape, and the view previously rendered
 * nothing at all for it.
 */
/**
 * The example sentence, shown whole.
 *
 * Empty on a cloze, because a cloze prompt carries BOTH the before/after halves
 * and the complete `sentence`. Rendering the complete one under the blank
 * printed the answer the card was asking for.
 */
const grammarSentence = computed(() => {
  if (isCloze.value)
    return ''
  const value = current.value?.prompt?.sentence
  return typeof value === 'string' ? value : ''
})
/** A grammar sentence's text either side of its blank. */
const grammarHalves = computed(() => {
  const s = grammarSentence.value
  return s.includes('＿')
    ? { before: s.slice(0, s.indexOf('＿')), after: s.slice(s.lastIndexOf('＿') + 1) }
    : { before: s, after: '' }
})
const grammarPoint = computed(() => {
  const value = current.value?.prompt?.point ?? current.value?.prompt?.pattern
  return typeof value === 'string' ? value : ''
})

/**
 * Whether to name the pattern before the answer is given.
 *
 * On a review card the pattern IS the answer, so showing it hands the card
 * over. On a card never seen there is nothing to hand over: the reader has not
 * been taught this pattern yet, and asking them to produce it is a guess, not
 * a test. A first exposure introduces; every one after it examines.
 */
const teaching = computed(() => Boolean(current.value?.isNew))

/**
 * The lesson for this card, when there is one.
 *
 * Present only on a grammar card at first exposure, and only when the reader
 * has not already read it from the Course — the backend decides both, because
 * `isNew` alone cannot tell the difference between "never taught" and "taught
 * on the Course page yesterday".
 */
const lesson = computed(() => current.value?.lesson ?? null)

/**
 * Show Hints: the pattern and how it attaches, never the answer.
 *
 * Reset per card. A hint is most wanted on the review three weeks later, which
 * is exactly when the lesson is long gone — so this rides on every grammar
 * card, not only new ones.
 */
const hintOpen = ref(false)
const hint = computed(() => current.value?.hint ?? null)

watch(current, () => {
  hintOpen.value = false
})

/**
 * Finish the lesson and start the questions.
 *
 * Recorded so it is not shown again on the next card for the same point, and
 * so the Course can mark it read. Deliberately not awaited — a failed record
 * costs one repeated explanation, and blocking the quiz on it would be worse.
 */
function lessonDone(): void {
  const id = current.value?.studyItemId
  if (id)
    void markLessonSeen(id).catch(() => {})
  introducing.value = false
}

/**
 * Dismissing the introduction for anything that is not a grammar lesson.
 *
 * The same record as `lessonDone`, and that is the point: the introduction is
 * an event in the life of an ITEM, not of the card that happened to carry it.
 * 仕事 is four cards, and until this was recorded each of them introduced the
 * word again — "I see card that introduces shigoto ... then I see introduction
 * card again".
 *
 * Fire-and-forget: failing to record costs one repeated explanation, and the
 * backend picks one introducer per item per response anyway, so a slow round
 * trip cannot produce a double.
 */
function introDone(): void {
  // A card met a new way was introduced long ago: nothing to record, just ask.
  if (!current.value?.isNew) {
    introducing.value = false
    return
  }
  lessonDone()
}
const grammarGloss = computed(() => {
  const value = current.value?.prompt?.gloss
  return typeof value === 'string' ? value : ''
})

/**
 * Word-order cards: rebuild a sentence from shuffled tiles.
 *
 * Tap to place, tap a placed tile to take it back. The arranged tiles are
 * joined with no separator, because that is how Japanese is written and it is
 * what the `sequence` grader compares against.
 */
const isOrdering = computed(() => current.value?.inputMode === 'ordering')
const buildsAnswer = computed(() => isOrdering.value || answerMode.value === 'tiles')

/**
 * Sound-series cards: which on-reading does this component predict?
 *
 * The examples are shown with the question, because the rule IS the pattern —
 * asking for 青's reading without 晴・清・静 in front of you is just a
 * vocabulary test with extra steps.
 */
const isSeries = computed(() => current.value?.prompt?.kind === 'sound-series')
/** The series itself, attached by the server: its kanji, parts, readings and words. */
const seriesView = computed(() => isSeries.value ? (current.value?.prompt?.series as PhoneticSeriesView | undefined) ?? null : null)
/** A series answer in the reader's script: きょう for キョウ in hiragana mode. */
function seriesChoice(option: string): string {
  const { main, sub } = seriesReading(option, furiganaMode.value)
  return sub ? `${main} · ${sub}` : main
}

/**
 * A scripted conversation.
 *
 * Unlike every other card this is not one question — it walks its own turns
 * and grades each learner turn as it reaches them, then reports a single
 * result. It therefore bypasses `gradeAnswer` entirely, the way handwriting
 * already does: the shared grader returns one boolean and one canonical
 * string, and a wrong reply has to carry the reason it is wrong.
 */
const isDialogue = computed(() => current.value?.prompt?.kind === 'dialogue')

/**
 * A Speak prompt missed in a session, back for review. Like a dialogue it owns
 * the whole card and grades itself — the learner's own "Got it" or "Not
 * quite" — so it bypasses `gradeAnswer` too.
 */
const speakPrompt = computed(() => {
  const prompt = current.value?.prompt
  return prompt?.kind === 'speak' ? prompt as unknown as SpeakPrompt : null
})
const isSpeak = computed(() => speakPrompt.value !== null)

const dialogueTurns = computed(() => {
  const turns = current.value?.prompt?.turns
  return Array.isArray(turns) ? turns as DialogueTurn[] : []
})
const seriesExamples = computed<string[]>(() => {
  const examples = current.value?.prompt?.examples
  return Array.isArray(examples) ? examples.map(String) : []
})
// Joined with an ideographic space (U+3000), written as an escape so the
// source has no invisible full-width character in it.
const seriesExampleText = computed(() => seriesExamples.value.join('\u3000'))
const seriesReliability = computed(() => {
  const value = current.value?.prompt?.reliability
  return typeof value === 'number' ? Math.round(value * 100) : null
})
const orderTiles = computed<string[]>(() => {
  const item = current.value
  if (answerMode.value === 'tiles' && item?.typedChoices?.kind === 'tiles')
    return item.typedChoices.tiles
  const tokens = item?.prompt?.tokens
  return Array.isArray(tokens) ? tokens.map(String) : []
})
/**
 * Per-tile furigana, keyed by the tile's own text.
 *
 * The tiles were bare strings, so a sentence containing 静か gave the reader
 * no way in — and unlike the cloze, there is no blank whose reading could be
 * hinted. Keyed by surface because the tiles arrive shuffled.
 */
const tileFurigana = computed<Record<string, FuriganaSegment[]>>(() => {
  const value = current.value?.prompt?.tokenFurigana
  return value && typeof value === 'object' ? value as Record<string, FuriganaSegment[]> : {}
})

/** Indices into orderTiles, in the order the reader placed them. */
const placed = ref<number[]>([])

function placeTile(index: number) {
  if (revealed.value || placed.value.includes(index))
    return
  placed.value.push(index)
  answer.value = placed.value.map(i => orderTiles.value[i]).join('')
}

function removeTile(position: number) {
  if (revealed.value)
    return
  placed.value.splice(position, 1)
  answer.value = placed.value.map(i => orderTiles.value[i]).join('')
}
/**
 * The cloze context, cut into tappable words.
 *
 * Only the sentence AROUND the blank. The word under test is deliberately not
 * glossable: on a reading or meaning card its meaning is the answer, so a tap
 * would hand the card over. The sentence it sits in is there to be understood.
 */
const clozeBeforeTokens = computed(() => (current.value?.prompt?.beforeTokens ?? []) as GlossedToken[])
const clozeAfterTokens = computed(() => (current.value?.prompt?.afterTokens ?? []) as GlossedToken[])

/** Which context word is open: which half, which token, and its meaning. */
const pickedWord = ref<{ half: 'before' | 'after', index: number, word: WordGloss } | null>(null)

function pickWord(half: 'before' | 'after', tokens: GlossedToken[], index: number | null) {
  const word = index === null ? null : tokens[index]?.w
  pickedWord.value = word && index !== null ? { half, index, word } : null
}

function selectedIn(half: 'before' | 'after'): number | null {
  return pickedWord.value?.half === half ? pickedWord.value.index : null
}

const clozeBefore = computed(() => (current.value?.prompt?.beforeFurigana ?? []) as FuriganaSegment[])
const clozeAfter = computed(() => (current.value?.prompt?.afterFurigana ?? []) as FuriganaSegment[])
const clozeTranslation = computed(() => {
  const value = current.value?.prompt?.translation
  return typeof value === 'string' ? value : ''
})

/**
 * The missing word's own meaning, shown with the sentence's English.
 *
 * The sentence's English alone can point at a different word: 仕事と家庭どっちが
 * 大切なの？ reads "your career or your family?", and 家族 (family) is the
 * natural answer to that. The card wants 家庭 (home, household), and only its
 * own meaning says so.
 */
const clozeGloss = computed(() => {
  const value = current.value?.prompt?.gloss
  return isCloze.value && typeof value === 'string' ? value : ''
})

/**
 * Other everyday words the same English fits (車 and 自動車 are both "car"),
 * and the sound that tells this card's word from them. Without it the
 * meaning alone could not say which word was wanted. Typing the other one
 * anyway is right, and the verdict says which word the sentence used.
 */
const clozeTwins = computed(() => {
  const value = current.value?.prompt?.twins
  return isCloze.value && Array.isArray(value) ? value as Twin[] : []
})
const clozeStart = computed(() => {
  const value = current.value?.prompt?.startsWith
  return clozeTwins.value.length && typeof value === 'string' ? value : ''
})
/** A twin typed: right, and this says which word the sentence used. */
const twinNote = ref('')

/**
 * When a wrong fill-in answer is a real word, what that word means, so the
 * reader sees why it is not the one wanted: "家族 (かぞく) means family". Looked
 * up after the verdict; offline, or for a typo, there is simply nothing to add.
 */
const otherWord = ref<{ headword: string, reading: string, gloss: string } | null>(null)

async function lookUpOtherWord(typed: string, wanted: string) {
  const card = current.value
  try {
    const { hits } = await search(typed, 5, lang.code)
    const hit = hits.find(h => h.kind === 'word' && h.score >= 1 && h.headword !== wanted && h.gloss)
    // Still the same card, still showing the verdict.
    if (hit && current.value === card && revealed.value && !wasCorrect.value)
      otherWord.value = { headword: hit.headword, reading: hit.reading && hit.reading !== hit.headword ? hit.reading : '', gloss: hit.gloss ?? '' }
  } catch {
    // Offline or the search failed: the verdict stands on its own.
  }
}

/**
 * "家族 (かぞく) means family. This sentence uses 家庭 (かてい): home."
 *
 * Built as a string: in the template, Vue renders each line break as a space,
 * which put one before the colon and the full stop.
 */
const otherWordLine = computed(() => {
  const other = otherWord.value
  if (!other)
    return ''
  const hint = current.value?.prompt?.hint
  const reading = typeof hint === 'string' && hint !== expected.value ? ` (${spell(hint)})` : ''
  const meaning = clozeGloss.value ? `: ${clozeGloss.value}` : ''
  const otherReading = other.reading ? ` (${spell(other.reading)})` : ''
  return `${other.headword}${otherReading} means ${other.gloss}. This sentence uses ${expected.value}${reading}${meaning}.`
})

/**
 * Whether to put furigana on the prompt.
 *
 * Never before the reveal on a reading card: the furigana IS the answer there,
 * so showing it would hand over exactly what the card is testing. After the
 * reveal it stops being a giveaway and starts being the lesson.
 */
const showFurigana = computed(() =>
  furiganaMode.value !== 'off' && (revealed.value || current.value?.facet !== 'reading'))
/** Held back while the reading is what the card asks, and, with readings off, until the answer. */
const showKanjiReadings = computed(() => !isCanvas.value && kanjiReadings.value.length > 0
  && (revealed.value || showFurigana.value))
/**
 * How big the card's word is drawn, from what is actually on screen. In
 * hiragana mode 文章 is shown as ぶんしょう — five characters, not two — and
 * sized for two it broke across lines.
 */
const characterSize = computed(() => {
  const shown = showFurigana.value && furiganaMode.value === 'kana' && subLabel.value
    ? subLabel.value
    : character.value
  return displaySize(shown)
})
const referenceStrokes = computed<ReferenceStroke[]>(() => {
  const strokes = current.value?.assets?.strokes
  return Array.isArray(strokes) ? strokes as ReferenceStroke[] : []
})
const canvas = ref<InstanceType<typeof WritingCanvas> | null>(null)
const canvasTools = ref<HTMLElement | null>(null)
// A writing card opens with its tools and Check on screen: the page scrolls
// only as far as it must, so the character and its romaji stay in view.
// Watches the row itself as well as the card: on the first card the row
// renders after the card arrives.
watch([current, canvasTools], async () => {
  if (!isCanvas.value)
    return
  await nextTick()
  requestAnimationFrame(() => canvasTools.value?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
})
const drawnStrokes = ref<Stroke[]>([])
const handwriting = ref<HandwritingGrade | null>(null)

/**
 * What the stroke grader would have chosen, highlighted as the default.
 *
 * Only ever set for handwriting; every other card type leaves it null and falls
 * back to Good, which is what Enter has always meant.
 */
const suggested = ref<1 | 2 | 3 | 4 | null>(null)
/**
 * The stroke guide, on unless it is turned off.
 *
 * It defaulted to off, which made writing a memory test before it was a writing
 * exercise — you had to already know the character to attempt it, and the one
 * thing the guide teaches (the order and direction of the strokes) is exactly
 * what cannot be recovered by staring at the finished glyph.
 *
 * Turning it off is still one tap for anyone who wants to test themselves, and
 * that choice now persists rather than resetting on every card.
 */
const showGuide = useLocalStorage('go-writing-guide', true)

const HANDWRITING_ISSUE_TEXT: Record<string, string> = {
  'too-few-strokes': 'Missing a stroke',
  'too-many-strokes': 'One stroke too many',
  'stroke-order': 'Written out of order',
  'stroke-direction': 'A stroke went the wrong way',
  'stroke-shape': 'A stroke is off shape'
}

/**
 * Options for a multiple-choice card, shuffled once per card.
 *
 * Shuffled on reveal-independent state so the correct answer isn't always in
 * the same position — otherwise you learn the position, not the word.
 */
const choices = ref<string[]>([])
// The setting switched from the gear mid-card: rebuild the answer area now,
// and drop anything half typed or half placed in the old one.
watch(answerMode, () => {
  if (revealed.value)
    return
  answer.value = ''
  placed.value = []
  buildChoices()
})
function buildChoices() {
  const item = current.value
  // A typed card's options arrive shuffled, stable per question.
  if (item && answerMode.value === 'pick' && item.typedChoices?.kind === 'pick') {
    choices.value = item.typedChoices.options
    return
  }
  if (!item || item.inputMode !== 'choice') {
    choices.value = []
    return
  }
  const options = [item.answer.primary, ...item.distractors.map(d => String(d))]
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[options[i], options[j]] = [options[j]!, options[i]!]
  }
  choices.value = options
}
/**
 * The card illustration, where one has been drawn.
 *
 * Only ~3% of vocabulary has one, so the layout must not reserve space for a
 * picture that usually is not there — an empty frame on most cards would look
 * broken rather than sparse.
 */
const imageSrc = computed(() => {
  const src = current.value?.assets?.image
  return typeof src === 'string' ? src : ''
})

/** The word's drawing, shown as a picture under the verdict once answered. */
const shownArt = computed(() => revealed.value && imageSrc.value ? imageSrc.value : '')

/**
 * What sits behind the card.
 *
 * The word's own drawing wins where there is one, because it is about this
 * exact card — except on cloze and ordering drills, where the picture would
 * hand over the sentence. Otherwise the deck's scene fills in, so every card in
 * "At a konbini" is quietly set in a convenience store.
 */
const cardArt = computed(() => {
  // Once the answer is on screen there is nothing left to give away, so every
  // word that HAS a drawing shows it — including the cards that must withhold
  // it while the question stands.
  //
  // Those exclusions are all about spoilers, not taste: on a meaning card the
  // drawing IS the answer, and on a cloze or an ordering drill it hands over
  // the sentence. Before the reveal that rules out roughly three cards in five;
  // after it, none. Nine hundred drawings were otherwise sitting unused on the
  // majority of the cards that reference them.
  // Once answered, the word's own drawing moves out from behind the card into
  // a picture of its own under the verdict (`shownArt`): at full strength
  // behind the answer box and the buttons, it read as something drawn over
  // them, not a backdrop.
  if (shownArt.value)
    return ''
  if (imageSrc.value && !isCloze.value && !isOrdering.value && !answerIsEnglish.value)
    return imageSrc.value
  return focused.value ? '' : (activeDeck.value?.imageUrl ?? '')
})

/** What opens full screen: the picture under the verdict, else the backdrop. */
const fullArt = computed(() => shownArt.value || cardArt.value)

/**
 * How strongly the backdrop reads: faint, so the prompt keeps the eye. Once
 * answered, the word's own drawing is a picture of its own (`shownArt`), not a
 * stronger backdrop.
 */
const cardArtOpacity = 'var(--card-art-opacity)'

/** Whether the illustration is open full screen. */
const artOpen = ref(false)

/**
 * Open the picture from anywhere on the card.
 *
 * The backdrop image is absolutely positioned under the content, so the only
 * part of it a tap could ever reach was the thin padding ring around the edge —
 * clicking "the card" did nothing. Listening on the card instead, and ignoring
 * taps that landed on a control, means the obvious gesture works without the
 * image swallowing clicks meant for the answer input or the rating buttons.
 */
function openArt(event: MouseEvent) {
  if (!fullArt.value)
    return
  // A second tap on a rating, made because the first seemed not to land, is
  // not a request to see the next card's picture.
  if (Date.now() - shownAt.value < 400)
    return
  const target = event.target as HTMLElement | null
  if (target?.closest('button, a, input, textarea, select, label, canvas'))
    return
  artOpen.value = true
}

/**
 * What the card wants, for the cue above the answer and the input's
 * placeholder. Decided from the grader and the accepted forms
 * (`answerScriptFor`), so it says what is actually checked: a fill-in that
 * only takes 車 says kanji, one that takes 車 or くるま says Japanese.
 */
const answerScript = computed<AnswerScript | null>(() => current.value ? scriptFor(answerScriptFor(current.value), answerMode.value) : null)
const inputHint = computed(() => (answerScript.value && ANSWER_SCRIPT_INFO[answerScript.value].placeholder) || 'Your answer')
const instruction = computed(() => {
  const value = current.value?.prompt?.instruction
  return typeof value === 'string' ? instructionFor(value, answerMode.value) : ''
})
/** Japanese answers get a Japanese keyboard hint; English and romaji do not. */
const inputLang = computed(() => answerScript.value === 'english' || answerScript.value === 'romaji' ? 'en' : 'ja')
/**
 * The kana romaji typed here will be read as. The grader already converts it;
 * this shows that it did, so typing "hiroba" on a kana card is not a leap of
 * faith.
 */
const romajiPreview = computed(() => {
  const typed = answer.value.trim()
  if (!answerScript.value || !takesRomaji(answerScript.value) || !typed || !looksLikeRomaji(typed))
    return ''
  return romajiToHiragana(typed)
})

/** The last card wanted something else: the cue pulses once. */
const { changed: scriptChanged } = useScriptChange(current, answerScript)

const audioSrc = computed(() => {
  const src = current.value?.assets?.audio
  return typeof src === 'string' ? src : ''
})

/**
 * Whether the clip can be offered yet.
 *
 * A cloze card's audio is the WHOLE sentence, missing word included, so playing
 * it before the answer is given would simply read out the answer. Held back
 * until the reveal, where it becomes the useful half of the exercise: knowing a
 * word fits the gap is not the same as knowing how the sentence sounds with it
 * in place.
 *
 * Every other card type is unaffected — dictation in particular NEEDS the clip
 * up front, since hearing it is the question.
 */
const canPlayAudio = computed(() =>
  Boolean(audioSrc.value) && (!isCloze.value || revealed.value || introducing.value))

/**
 * The word's own clip, where the card's main clip is something larger.
 *
 * A cloze teaching 今月 inside 今月いっぱいここにいます could play the sentence and
 * never the word alone — but they are different things and both are worth
 * hearing. Only set when the two actually differ, so a card whose audio IS the
 * word does not grow a second identical button.
 */
const wordAudioSrc = computed(() => {
  const src = current.value?.assets?.wordAudio
  return typeof src === 'string' && src !== audioSrc.value ? src : ''
})

function playWord() {
  playAudio(wordAudioSrc.value)
}
const finished = computed(() => !loading.value && !current.value)
const accuracy = computed(() =>
  sessionSeen.value === 0 ? 0 : Math.round((sessionCorrect.value / sessionSeen.value) * 100))
const minutes = computed(() => {
  const mins = Math.round((Date.now() - startedAt.value) / 60000)
  return mins < 1 ? 'under a minute' : `${mins} ${mins === 1 ? 'minute' : 'minutes'}`
})

function play() {
  // A missing clip should not break the session — the drill is the text.
  playAudio(audioSrc.value)
}

/**
 * The level to narrow the queue to. Not when reviewing what is due: the badge,
 * Today and the Review list count everything due at every level, so a session
 * filtered to the study level said "0 due" while they said 1 — a word saved
 * from a reading above that level was due and could not be reached.
 */
function queueLevel(): string {
  return focused.value && mode.value === 'due' ? '' : levelCode.value
}

/**
 * The next batch, fetched while the last few cards of this one are on screen,
 * so the end of a batch is not a wait on the network.
 *
 * It names the cards still held (`inFlight`): the server leaves them out of the
 * next batch and counts the new ones against today's limits as though already
 * answered, which keeps the day's new words exact across the join.
 */
let ahead: { key: string, result: Promise<StudyQueueResponse | null> } | null = null
/**
 * Which load is current. Loads overlap (a deck change while a batch is still
 * arriving), and only the latest may put its batch on screen.
 */
let loadGeneration = 0
/** Cards left on screen when the next batch is fetched. */
const FETCH_AHEAD_AT = 5

function fetchAhead() {
  if (ahead || items.value.length === 0 || items.value.length - index.value > FETCH_AHEAD_AT)
    return
  const { key, params } = queueRequest()
  // From the card before this one: its answer may still be on its way into
  // the outbox, so the flush below could miss it.
  const held = items.value.slice(Math.max(0, index.value - 1)).map(i => i.facetId).join(',')
  ahead = {
    key,
    result: settle()
      .catch(() => {})
      .then(() => getQueue({ ...params, inFlight: held }))
      .catch(() => null)
  }
}

/**
 * Give up a batch fetched ahead: the deck, level or mode changed. The server
 * recorded any stage celebration it carried as announced, so announce it.
 */
function dropAhead() {
  const dropped = ahead
  ahead = null
  void dropped?.result.then((queue) => {
    if (queue?.celebrate)
      stageUp.value = queue.celebrate
  })
}

/** The end of a batch: the one fetched ahead if it still fits, a fresh load otherwise. */
async function advance() {
  const pending = ahead
  const { key } = queueRequest()
  if (!pending || pending.key !== key) {
    await load()
    return
  }
  ahead = null
  const generation = ++loadGeneration
  loading.value = true
  const queue = await pending.result
  // Straight to the modal, whatever happens next: the server has already
  // recorded this one as announced, and no later load will bring it again.
  if (queue?.celebrate)
    stageUp.value = queue.celebrate
  // A deck, level or language change while it was arriving: that load wins.
  if (generation !== loadGeneration)
    return
  loading.value = false
  if (!queue || queue.items.length === 0) {
    // Nothing more, or no answer: a fresh load says why, with every answer in.
    await load()
    return
  }
  try {
    await showQueue(queue, key, { fetchedAhead: true })
  } catch {
    await load()
  }
}

/**
 * The deck's filter, read from its id (`kind:word`, `unit:konbini`, as
 * `getDecks` builds them) rather than from the loaded deck list, so the queue
 * need not wait for the decks to arrive.
 *
 * A focused session ignores the remembered deck. Applying both narrowed
 * "everything due" down to whatever deck was last picked — the page said 3 due
 * and handed over 0, because the deck filter was still on underneath a session
 * the reader had no way of knowing was filtered.
 */
function deckFilter(): Pick<StudyQueueQuery, 'kind' | 'unit'> {
  const split = deckId.value.indexOf(':')
  if (focused.value || split < 0)
    return {}
  const group = deckId.value.slice(0, split)
  const value = deckId.value.slice(split + 1)
  if (group === 'kind')
    return { kind: value }
  if (group === 'unit')
    return { unit: value }
  return {}
}

/** The queue this page is showing: its request, and the key its offline copy is kept under. */
function queueRequest(): { key: string, params: Partial<StudyQueueQuery> } {
  const deck = deckFilter()
  const level = queueLevel()
  return {
    key: `${lang.code}:${mode.value}:${level}:${deck.kind ?? ''}:${deck.unit ?? ''}`,
    params: {
      languageCode: lang.code,
      mode: mode.value,
      limit: 20,
      ...(level ? { level } : {}),
      ...deck,
      ...(readMoreNew(lang.code) ? { moreNew: readMoreNew(lang.code) } : {})
    }
  }
}

/** Put a batch on screen. One fetched ahead keeps today's counts that answers have since moved. */
async function showQueue(queue: StudyQueueResponse, key: string, { fetchedAhead = false } = {}) {
  items.value = queue.items
  sessionSize.value = Math.max(sessionSize.value, sessionSeen.value + Math.max(queue.items.length, sessionAhead(queue.counts)))
  counts.value = fetchedAhead
    ? { ...queue.counts, newToday: Math.max(queue.counts.newToday, counts.value.newToday), extrasToday: Math.max(queue.counts.extrasToday, counts.value.extrasToday) }
    : queue.counts
  progress.value = queue.progress
  queueCelebration.value = queue.celebrate ?? null
  gate.value = queue.gate
  lessonFirst.value = queue.lessonFirst ?? null
  index.value = 0
  // Keep the last good queue so a session survives losing signal mid-way.
  await cacheBundle(key, { items: queue.items, counts: queue.counts })
  await focusInput()
}

async function load() {
  dropAhead()
  const generation = ++loadGeneration
  loading.value = true
  errorMsg.value = ''
  // Before the request, not after: the old card's verdict must not survive
  // even the moment the new queue is in flight.
  resetCard()
  const { key, params } = queueRequest()
  try {
    // Answers first, then the next batch: the server counts today's new words
    // and extras from what has arrived, and an answer still in the outbox let
    // one more through the limit (41 of 40). Bounded, so offline never hangs.
    await settle().catch(() => {})
    const queue = await getQueue(params)
    if (generation === loadGeneration)
      await showQueue(queue, key)
  } catch {
    if (generation !== loadGeneration)
      return
    // Offline, or the server is unreachable: fall back to the cached bundle
    // rather than showing an error over a perfectly usable session.
    const cached = await readBundle(key)
    if (cached && cached.items.length > 0) {
      items.value = cached.items
      // A bundle cached before `dueCards` existed has no such field, and the
      // reader is offline — the worst moment to throw. Default it rather than
      // trusting the shape of something written by an older build.
      counts.value = { dueCards: 0, newToday: 0, newLimit: 0, extrasAvailable: 0, extrasToday: 0, extrasLimit: 0, ...cached.counts }
      index.value = 0
      // Say so when the cache is standing in while the network is fine. A
      // silent fallback masked a server error that made the whole curriculum
      // gate look like it had no effect — the page kept showing cards the
      // server had stopped returning, and nothing said why.
      errorMsg.value = navigator.onLine
        ? 'Showing your last saved queue. The server did not respond.'
        : ''
      await focusInput()
    } else {
      errorMsg.value = navigator.onLine
        ? 'Could not load your queue.'
        : "You're offline and this deck isn't cached yet."
    }
  } finally {
    if (generation === loadGeneration)
      loading.value = false
  }
}

/**
 * Whether focusing an input is free.
 *
 * On a desktop it is: the caret lands in the box and the whole session is
 * Enter, Enter, Enter without touching the mouse. On a phone it is not — focus
 * throws up the on-screen keyboard, which eats half the screen and covers the
 * card you are being asked to read, before you have decided to answer.
 *
 * `pointer: fine` is the honest test. It asks whether the pointing device is
 * precise — a mouse or trackpad — rather than sniffing the user agent, and a
 * tablet with a keyboard attached correctly reports fine.
 */
const canAutoFocus = typeof window !== 'undefined'
  && window.matchMedia('(pointer: fine)').matches

// On a phone, answering with the return key leaves the keyboard up over the
// answer card, so the rating buttons sat under it. Put it away once answered.
watch(revealed, (shown) => {
  if (!shown || canAutoFocus)
    return
  answerInput.value?.blur()
  // iOS Safari: once the keyboard has gone, anything fixed to the screen (the
  // answer card is) can be drawn in its new place but still take taps at its
  // old one until the page scrolls, so a tap on a rating went nowhere. Scroll
  // by a pixel and back.
  const viewport = window.visualViewport
  if (!viewport)
    return
  const settle = () => {
    viewport.removeEventListener('resize', settle)
    window.scrollTo({ top: window.scrollY + 1, behavior: 'instant' })
    window.scrollTo({ top: window.scrollY - 1, behavior: 'instant' })
  }
  viewport.addEventListener('resize', settle)
})

async function focusInput() {
  buildChoices()
  await nextTick()
  if (canAutoFocus && !picksAnswer.value && !isCanvas.value && !buildsAnswer.value)
    answerInput.value?.focus()
}

function choose(option: string) {
  if (revealed.value)
    return
  answer.value = option
  check()
}

function check() {
  const item = current.value
  if (!item || revealed.value)
    return

  // A dialogue grades itself as it goes — see onDialogueFinished. Nothing to
  // submit here, and falling through would grade the dialogue's code string
  // against an empty input.
  if (isDialogue.value || isSpeak.value)
    return

  // Handwriting has a real continuous score, so the grader proposes the rating
  // rather than leaving it blank — but it no longer decides it alone.
  //
  // It used to submit `ratingFromGrade` immediately, which is why this was the
  // one card type with no Hard/Good/Easy row: the reader was never asked. The
  // trouble is that the two things are not the same measure. Stroke accuracy
  // says how close the shape was; an FSRS rating says how hard it was to
  // recall — and you can draw a character perfectly after ten seconds of
  // hesitation, which is Hard by any honest reckoning and invisible to the
  // grader. The score sets the default, the reader can say otherwise.
  if (isCanvas.value) {
    if (drawnStrokes.value.length === 0)
      return
    const grade = gradeHandwriting(drawnStrokes.value, referenceStrokes.value.map(r => samplePath(r.path)))
    handwriting.value = grade
    wasCorrect.value = grade.passed
    expected.value = item.answer.primary
    revealed.value = true
    sessionSeen.value += 1
    // A pass waits for the learner's rating; the celebration waits with it.
    recordAnswer(grade.passed, { hold: true })
    noteAnswer(grade.passed)
    if (grade.passed)
      sessionCorrect.value += 1
    play()
    // A failed attempt is Again with nothing to weigh up, exactly as a wrong
    // typed answer is.
    if (!grade.passed) {
      void submitRating(1)
      return
    }
    suggested.value = ratingFromGrade(grade)
    return
  }

  // The other word the English fits (車 where the sentence has 自動車) is the
  // right word for the meaning, so it counts. The verdict says which word the
  // sentence used. `clozeTwins` is empty on any other card.
  const result = gradeWithTwins(item.graderCode, answer.value, item.answer, clozeTwins.value)
  const wantedReading = item.prompt?.hint
  const sentenceReading = typeof wantedReading === 'string' && wantedReading !== result.expected ? ` (${wantedReading})` : ''
  twinNote.value = result.twin
    ? `This sentence uses ${result.expected}${sentenceReading}. ${result.twin.form} (${result.twin.reading}) means the same, so it counts.`
    : ''
  wasCorrect.value = result.correct
  expected.value = result.expected
  if (!result.correct && isCloze.value && answer.value.trim())
    void lookUpOtherWord(answer.value.trim(), item.answer.primary)
  // Start the phone keyboard closing before the answer bar appears under it.
  if (!canAutoFocus)
    answerInput.value?.blur()
  revealed.value = true
  sessionSeen.value += 1
  recordAnswer(result.correct, { hold: true })
  noteAnswer(result.correct)
  if (result.correct)
    sessionCorrect.value += 1

  // Hearing it at the moment of feedback is when it sticks.
  play()

  // A miss is always Again — there is nothing to self-grade. A hit waits for
  // the rating, which defaults to Good on Enter.
  if (!result.correct)
    void submitRating(1)
}

/**
 * A finished conversation.
 *
 * The rating comes from how much of it went right, not from self-report: the
 * card already knows, and asking again would be asking someone to mark their
 * own paper when the marking has been done.
 */
function onDialogueFinished(result: { correct: number, total: number }) {
  const share = result.total === 0 ? 1 : result.correct / result.total
  wasCorrect.value = share >= 0.8
  expected.value = ''
  revealed.value = true
  sessionSeen.value += 1
  // No recordAnswer: the dialogue card counted each reply as it was chosen.
  noteAnswer(wasCorrect.value)
  if (wasCorrect.value)
    sessionCorrect.value += 1

  // Same bands the handwriting grade uses, for the same reason: a near-miss
  // and a shambles should not schedule identically.
  void submitRating(share >= 0.95 ? 4 : share >= 0.8 ? 3 : share >= 0.5 ? 2 : 1)
}

/** A Speak card, self-checked: Got it is Good, Not quite is Again. Then straight on. */
async function onSpeakFinished(gotIt: boolean) {
  wasCorrect.value = gotIt
  expected.value = ''
  revealed.value = true
  sessionSeen.value += 1
  recordAnswer(gotIt, { hold: true })
  noteAnswer(gotIt)
  if (gotIt)
    sessionCorrect.value += 1
  await submitRating(gotIt ? 3 : 1)
  await next()
}

async function submitRating(rating: 1 | 2 | 3 | 4) {
  const item = current.value
  if (!item || rated.value)
    return
  rated.value = true
  // Rated: a celebration this answer earned opens now, before the next question.
  void releaseCelebration()
  await send(item, rating, wasCorrect.value)
}

/**
 * Record an answer.
 *
 * Written to the local queue FIRST, always — durability before the network.
 * The flush is then fire-and-forget: online it lands in milliseconds, offline
 * it waits for the next reconnect or tab focus. Either way the session never
 * blocks on a request.
 */
async function send(item: StudyQueueItem, rating: 1 | 2 | 3 | 4, correct: boolean) {
  // Today's counters move as you answer, not only when the next batch loads:
  // a new word's first card counts as a word, any other first card as extra.
  if (item.firstTime && !countedToday.has(item.facetId)) {
    countedToday.add(item.facetId)
    if (item.isNew)
      counts.value.newToday += 1
    else
      counts.value.extrasToday += 1
  }
  try {
    await enqueueAnswer({
      id: uuidv7(),
      facetId: item.facetId,
      // Which prompt was answered, not just which facet. A facet can hold
      // several; without this the server cannot tell which question was asked,
      // and a question missed in a lesson could never be marked as recovered.
      promptId: item.promptId,
      rating,
      reviewedAt: new Date().toISOString(),
      durationMs: Math.max(0, Date.now() - shownAt.value),
      answerGiven: answer.value,
      isCorrect: correct,
      hintsUsed: 0,
      offline: !navigator.onLine
    })
    void flush()
  } catch {
    errorMsg.value = 'That answer could not be saved locally.'
  }
}

/**
 * Clear everything that belongs to the card on screen.
 *
 * Called from `next()` AND from `load()`. Only `next()` used to do it, so
 * changing deck or level after a wrong answer swapped in a new card while
 * leaving the old verdict and the old typed answer underneath it — "Not quite,
 * it's ああ" sitting under an entirely different character.
 */
function resetCard() {
  answer.value = ''
  revealed.value = false
  rated.value = false
  handwriting.value = null
  suggested.value = null
  drawnStrokes.value = []
  placed.value = []
  canvas.value?.clear()
  // A meaning left open would hang over the next card, describing a word that
  // is no longer on screen — the same class of bug as the verdict that used to
  // survive a deck change.
  pickedWord.value = null
  otherWord.value = null
  twinNote.value = ''
  shownAt.value = Date.now()
}

/** Whether there is an earlier card in this queue to go back to. */
const canGoBack = computed(() => index.value > 0)

/**
 * Step back to the card before this one.
 *
 * Bounded by the queue in memory, not by history: `next()` reloads at the end
 * of a queue and resets the index, so "back" cannot reach across that boundary
 * and there is nothing to go back TO once it happens.
 */
function back() {
  if (index.value === 0)
    return
  resetCard()
  index.value -= 1
  void focusInput()
}

/** The run of right answers, which warms the bar. */
function noteAnswer(correct: boolean) {
  answerRun.value = correct ? answerRun.value + 1 : 0
}

/**
 * How much a session has ahead of it, from the counts rather than the batch
 * on screen: what is due, plus (outside a due-only review) the new words
 * today still allows. Sized from that, the bar does not slide back each time
 * the next batch arrives.
 */
function sessionAhead(c: StudyQueueResponse['counts']): number {
  if (mode.value === 'due')
    return c.due
  return c.due + Math.min(c.newAvailable, Math.max(0, c.newLimit - c.newToday))
}

/** A fresh session: a new deck, mode or language starts the bar and the score from nothing. */
function resetSession() {
  sessionSeen.value = 0
  sessionCorrect.value = 0
  sessionSize.value = 0
  answerRun.value = 0
}

/**
 * Move on without answering.
 *
 * Deliberately NOT `next()`. That one banks a revealed-but-unrated correct
 * answer as Good so that hitting Enter never loses a review — which is right
 * for finishing a card and wrong for abandoning one. Skipping must record
 * nothing at all: no rating, no review log, no change to the card's schedule.
 *
 * The card is not removed from the queue either, so it comes back around on a
 * later session exactly as if it had never been shown.
 */
async function skip() {
  resetCard()
  index.value += 1
  if (index.value >= items.value.length) {
    await advance()
    return
  }
  fetchAhead()
  await focusInput()
}

async function next() {
  // A revealed-but-unrated correct answer still counts as Good, so skipping
  // ahead never silently loses a review. For handwriting the default is what
  // the stroke grader proposed rather than a flat Good — it has actually
  // measured something.
  if (revealed.value && wasCorrect.value && !rated.value)
    void submitRating(suggested.value ?? 3)
  resetCard()
  index.value += 1
  if (index.value >= items.value.length) {
    await advance()
    return
  }
  fetchAhead()
  await focusInput()
}

function onEnter() {
  if (revealed.value)
    void next()
  else check()
}

/**
 * Keyboard-first: the loop is Enter, Enter, Enter. 1/2/3 grade a correct
 * answer, and space replays the audio without leaving the field.
 */
function onKey(e: KeyboardEvent) {
  // A celebration or a sheet (the dictionary, the tour) is open on top: the key is theirs, not the card's.
  if (!revealed.value || celebrationOpen.value || sheetOpen.value)
    return
  const rating = RATINGS.find(r => r.key === e.key)
  if (rating && wasCorrect.value) {
    e.preventDefault()
    void submitRating(rating.value)
    void next()
    return
  }
  if (e.key === ' ' && audioSrc.value) {
    e.preventDefault()
    play()
  }
}

async function loadDecks() {
  try {
    const data = await getDecks(lang.code, levelCode.value || undefined)
    decks.value = data.decks
    // A remembered deck can vanish when content or the language changes.
    if (!data.decks.some(d => d.id === deckId.value))
      deckId.value = 'all'
  } catch {
    decks.value = []
  }
}

/**
 * Decks and queue together: the queue reads its filter from the deck id, not
 * the deck list. Only when the remembered deck has gone does the queue load
 * again, for the deck the page fell back to.
 */
async function loadDecksAndQueue() {
  const before = deckId.value
  await Promise.all([loadDecks(), load()])
  if (deckId.value !== before)
    await load()
}

async function selectDeck(id: string) {
  deckId.value = id || 'all'
  resetSession()
  startedAt.value = Date.now()
  await load()
}

onMounted(async () => {
  window.addEventListener('keydown', onKey)
  void requestPersistence()
  void loadKnownKanji(lang.code)
  void loadSettings()
  // The queue is filtered by level, so it waits for the stored one. On a fresh
  // device the cache is empty, which means every level, and an N5 learner was
  // served N1 words first. loadLevel never throws: offline it settles on the
  // cached value. A `?level=` from the course page already chose, so there
  // the queue need not wait.
  const levelReady = loadLevel()
  if (!(typeof route.query.level === 'string' && route.query.level))
    await levelReady
  await loadDecksAndQueue()
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
})
watch(() => lang.code, () => {
  resetSession()
  void loadDecksAndQueue()
})
</script>

<template>
  <AppShell immersive>
    <!-- The session's settings, as in a lesson: how Japanese is written,
         sound, celebrations, without leaving the review. -->
    <template #bar-center>
      <ProgressTrack v-if="sessionSize > 0" :progress="sessionProgress" />
    </template>
    <template #bar-end>
      <button
        type="button"
        class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-[var(--color-surface)]"
        aria-label="Session settings"
        @click="sessionSettingsOpen = true"
      >
        <SettingsIcon class="h-5 w-5" :stroke-width="1.8" />
      </button>
    </template>
    <SessionSettings :open="sessionSettingsOpen" @close="sessionSettingsOpen = false" />
    <div class="mx-auto max-w-xl px-5 pb-12 pt-2">
      <div class="mb-6 flex flex-wrap items-center gap-3">
        <!--
          In a focused session the deck picker is hidden on purpose. Leaving it
          there made a due review indistinguishable from an ordinary session:
          the same dropdown, the same "N new" in the counts, and one tap away
          from silently wandering back into everything.
        -->
        <template v-if="focused">
          <span class="inline-flex items-center gap-2 rounded-full border border-[var(--color-text)] px-3 py-1.5 text-sm">
            {{ focusLabel }}
            <button
              type="button"
              class="text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
              aria-label="Leave this session and study everything"
              @click="clearFocus"
            >
              &times;
            </button>
          </span>
          <span class="text-sm text-[var(--color-muted)]">
            <template v-if="mode === 'due'">
              {{ counts.due }} due
              <template v-if="counts.learning > 0">
                &middot; {{ counts.learning }} in progress<template v-if="stageInProgress">, {{ stageInProgress }} here</template>
              </template>
            </template>
            <template v-else>{{ counts.newAvailable }} new {{ counts.newAvailable === 1 ? 'word' : 'words' }}</template>
          </span>
        </template>

        <template v-else>
          <Dropdown
            :model-value="deckId"
            :options="deckOptions"
            :icon="deckIcon"
            header="What to study"
            placeholder="Choose a deck"
            width-class="w-60"
            @update:model-value="selectDeck"
          />
          <!-- Level sits beside the deck because they narrow the same queue in
               different directions: one by content type, one by difficulty. -->
          <Dropdown
            v-if="levelOptions.length > 1"
            :model-value="levelCode"
            :options="levelOptions"
            :icon="levelIcon"
            header="Level"
            placeholder="All levels"
            width-class="w-36"
            @update:model-value="selectLevel"
          />

          <!--
            All three now count the same way and over the same set: cards, and
            only those the pickers to the left admit. `due` and `learning` used
            to be language-wide while `new` respected the pickers, so the row
            silently mixed scopes and the numbers could not be compared.
          -->
          <Tooltip
            :content="`${counts.due} item${counts.due === 1 ? '' : 's'} ready to review (${counts.dueCards} card${counts.dueCards === 1 ? '' : 's'}, since one word is several) · ${counts.learning} of those still on the short learning steps · ${counts.newAvailable} never seen. Words, not cards, and the same number Progress, the due list and the reminder show. Counted within the filters shown.`"
            position="bottom"
          >
            <span class="text-sm text-[var(--color-muted)]">
              {{ counts.due }} due
              <template v-if="counts.learning > 0">
                &middot; {{ counts.learning }} in progress<template v-if="stageInProgress">, {{ stageInProgress }} here</template>
              </template>
              &middot; {{ counts.newAvailable }} new {{ counts.newAvailable === 1 ? 'word' : 'words' }}
            </span>
          </Tooltip>
        </template>

        <!-- Where you are in the course. New cards come from this stage only;
             the next opens once this one is mostly retained. -->
        <Tooltip
          v-if="stage"
          :content="`New cards are drawn from stage ${stage.stage} only. Stage ${stage.stage + 1} opens once most of this one has stuck. The fraction counts CARDS in this stage that have graduated, and every one of the ${stage.total} must graduate before stage ${stage.stage + 1} opens.`"
          position="bottom"
        >
          <span class="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <span>{{ stage.level }} &middot; stage {{ stage.stage }}/{{ stage.stages }}</span>
            <span class="h-1.5 w-16 overflow-hidden rounded-full bg-[var(--color-border)]">
              <span
                class="block h-full rounded-full bg-[var(--color-accent)]"
                :style="{ width: `${Math.round((stage.learned / Math.max(stage.total, 1)) * 100)}%` }"
              />
            </span>
            <!--
              Labelled, because a bare "0/50" next to "stage 2/60" reads as a
              second, contradictory stage count. It is neither: it is how much
              of THIS stage has stuck, and it resets each time a stage opens.
            -->
            <span>{{ stage.learned }}/{{ stage.total }} cards</span>
            <router-link :to="ROUTES.COURSE" class="underline underline-offset-4 hover:text-[var(--color-text)]">
              Map
            </router-link>
          </span>
        </Tooltip>
        <span v-if="sessionSeen > 0 || (mode === 'new' && counts.newLimit > 0)" class="ml-auto flex flex-col items-end text-sm text-[var(--color-muted)]">
          <span v-if="sessionSeen > 0">{{ sessionCorrect }}/{{ sessionSeen }} this session</span>
          <!-- Today's goal: new words, then extra practice once they are done. -->
          <span v-if="mode === 'new' && counts.newLimit > 0">
            <template v-if="!wordsDone">{{ counts.newToday }}/{{ counts.newLimit }} new words today</template>
            <template v-else-if="counts.extrasLimit > 0">{{ counts.extrasToday }}/{{ counts.extrasLimit }} extra cards, on top of today's {{ counts.newLimit }} new words</template>
          </span>
        </span>
        <span class="ml-auto">
          <PageTour page="study" />
        </span>
      </div>
      <StageWait v-if="stageWait && !finished" class="mb-6" :stage="stageWait" compact />
      <p v-else-if="focused" class="mb-6 text-sm text-[var(--color-muted)]">
        {{ focusHint }}
        <router-link v-if="mode === 'due'" :to="ROUTES.DUE" class="ml-1 underline underline-offset-4">
          See the list
        </router-link>
      </p>
      <p v-else-if="activeDeck?.description" class="mb-6 text-sm text-[var(--color-muted)]">
        {{ activeDeck.description }}
      </p>

      <p v-if="loading" class="text-center text-[var(--color-muted)]">
        Loading…
      </p>

      <!-- Lesson first, then words: the same step Today shows. -->
      <div v-else-if="lessonWaits && lessonFirst" class="rounded-xl border border-[var(--color-border)] p-8 text-center">
        <p class="text-xs uppercase tracking-wide text-[var(--color-muted)]">
          Today's lesson first · {{ lessonFirst.level }}
        </p>
        <p class="mt-2 text-xl font-semibold" style="font-family: var(--font-jp)">
          <JaText :text="lessonFirst.title" :segments="lessonFirst.titleFurigana" />
        </p>
        <p class="mx-auto mt-2 max-w-sm text-sm text-[var(--color-muted)]">
          A lesson shows how Japanese works, so today's words have somewhere to go. Your words open as soon as it is done.
        </p>
        <Button class="mt-5" variant="primary" :to="ROUTES.LESSON_DETAIL(lessonFirst.slug)">
          Start lesson
        </Button>
        <p class="mt-4">
          <button type="button" class="text-sm text-[var(--color-muted)] underline underline-offset-4" @click="learnWordsAnyway(lessonFirst)">
            Learn words anyway
          </button>
        </p>
      </div>

      <div v-else-if="finished" class="rounded-xl border border-[var(--color-border)] p-10 text-center">
        <!--
          Order matters: "you have started everything here" is the true reason
          this deck is empty whenever it applies, and the gate explanation is
          only right when the current stage is genuinely finished.
        -->
        <!--
          Reached only when the stage has nothing to give RIGHT NOW: every card
          introduced, and the unfinished ones not yet due back. That is a wait,
          not a dead end, and saying so is the difference between "the app is
          stuck" and "come back shortly".
        -->
        <template v-if="limitReached">
          <p class="text-2xl font-semibold">
            You've learned {{ counts.newToday }} new {{ counts.newToday === 1 ? 'word' : 'words' }} today.
          </p>
          <p class="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted)]">
            Letting them settle beats piling on more. They come back for review soon, and
            that is what makes them stick. Tomorrow brings the next ones.
          </p>
          <div class="mt-5 flex flex-wrap justify-center gap-3">
            <Button v-if="counts.due > 0" :to="ROUTES.REVIEW">
              Review {{ counts.due }} due
            </Button>
            <Button variant="ghost" @click="learnMore">
              Learn 5 more anyway
            </Button>
          </div>
          <!-- What the daily limit does not touch: practice with what you know. -->
          <p class="mt-6 text-sm text-[var(--color-muted)]">
            Or practise with what you know:
          </p>
          <div class="mt-2 flex flex-wrap justify-center gap-2">
            <router-link v-for="p in PRACTICE" :key="p.to" :to="p.to" class="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-sm transition hover:border-[var(--color-text)]">
              {{ p.label }}
            </router-link>
          </div>
        </template>
        <template v-else-if="stageInProgress">
          <p class="text-2xl font-semibold">
            Caught up for now.
          </p>
          <p class="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted)]">
            Every card in {{ stage?.level }} stage {{ stage?.stage }} has been introduced, and
            {{ stageInProgress }} {{ stageInProgress === 1 ? 'is' : 'are' }} still bedding in.
            They come back within the hour (that gap is what makes them stick), and
            stage {{ (stage?.stage ?? 0) + 1 }} opens once they have.
          </p>
        </template>
        <template v-else-if="gate">
          <p class="text-2xl font-semibold">
            Not yet: this comes later.
          </p>
          <p class="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted)]">
            {{ gateSentence }}
          </p>
        </template>
        <p v-else-if="!stageInProgress" class="text-2xl font-semibold">
          {{ mode === 'new' ? 'Nothing new right now.' : 'Nothing due right now.' }}
        </p>
        <!--
          Study only ever serves new material now, so running out of it is not
          the same as having nothing to do — and the reader has no way to tell
          unless the empty state says where the rest of the work went.
        -->
        <p v-if="mode === 'new' && !gate && !limitReached && counts.due > 0" class="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted)]">
          You have met everything available at this level for now.
          <router-link :to="`${ROUTES.STUDY}?mode=due`" class="underline">
            {{ counts.due }} {{ counts.due === 1 ? 'card is' : 'cards are' }} due for review.
          </router-link>
        </p>
        <p v-if="counts.learning > 0 && !gate" class="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted)]">
          {{ counts.learning }} {{ counts.learning === 1 ? 'card is' : 'cards are' }} still in learning.
          Those come back within the hour. That short gap is deliberate: seeing something
          again minutes later is what moves it out of short-term memory.
        </p>
        <template v-if="sessionSeen > 0">
          <p class="mt-3 text-[var(--color-muted)]">
            {{ sessionCorrect }} of {{ sessionSeen }} right &middot; {{ accuracy }}% &middot; {{ minutes }}
          </p>
          <p class="mt-2 text-[var(--color-muted)]">
            Come back when the next ones are scheduled.
          </p>
        </template>
        <p v-else-if="!gate && !limitReached" class="mt-3 text-[var(--color-muted)]">
          Everything you've learned is still resting. Check back later.
        </p>
        <Button v-if="!gate && !limitReached" class="mt-6" variant="ghost" @click="load">
          Refresh
        </Button>

        <div v-if="!focused && !limitReached && decksWithWork.length > 0" class="mt-8 border-t border-[var(--color-border)] pt-6">
          <p class="text-sm text-[var(--color-muted)]">
            Or study something else:
          </p>
          <div class="mt-3 flex flex-wrap justify-center gap-2">
            <button
              v-for="d in decksWithWork.slice(0, 6)"
              :key="d.id"
              type="button"
              class="rounded-full border border-[var(--color-border)] px-3 py-1.5 text-sm transition hover:border-[var(--color-text)]"
              @click="selectDeck(d.id)"
            >
              {{ d.label }}
              <span class="text-[var(--color-muted)]">
                {{ d.due > 0 ? `${d.due} due` : d.unseen > 0 ? `${d.unseen} new` : 'later' }}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        v-else-if="current"
        class="relative rounded-xl border border-[var(--color-border)] p-8"
        :class="cardArt ? 'cursor-zoom-in' : ''"
        @click="openArt"
      >
        <!--
          The illustration is the card's backdrop, not an inset thumbnail.
          `object-contain`, not cover: the drawings are square and the card is
          tall, so covering it crops out most of the picture and leaves a
          zoomed-in slice of whatever happened to be in the middle.
          `aria-hidden` because it is decoration: the drawing IS the answer on a
          meaning card, so announcing it would give the answer away. The tap to
          enlarge is handled on the card, not here — see openArt.
        -->
        <!-- The clip is on this wrapper, not the card: a clipping card would
             stop the answer bar inside it from staying on screen. -->
        <div v-if="cardArt" class="pointer-events-none absolute inset-0 overflow-hidden rounded-xl" aria-hidden="true">
          <img
            :src="cardArt"
            alt=""
            class="h-full w-full select-none object-contain p-6 transition-opacity duration-500"
            :style="{ opacity: cardArtOpacity }"
            loading="lazy"
          >
        </div>
        <div class="relative">
          <p class="text-center text-xs uppercase tracking-wide text-[var(--color-muted)]">
            {{ scriptLabel }}<span v-if="current.isNew"> &middot; new</span>
          </p>
          <!-- Something already taught, asked a new way for the first time: say
               so, or it reads as a quiz on something never shown. -->
          <p v-if="newWay" class="mt-1 text-center text-xs text-[var(--color-muted)]">
            A new way to practise {{ newWay }}. You've met it before.
          </p>

          <!--
            The introduction. Shown instead of the question, not beside it —
            reading the answer and answering are two different acts, and putting
            them on one screen turns the second into copying.
          -->
          <div v-if="introducing" class="py-8 text-center">
            <!--
              A grammar point gets the real lesson: what it means, how it
              attaches, examples you can hear and tap, and the mistake it
              invites. Everything else keeps the one-screen introduction, which
              is the right size for a word or a kanji.
            -->
            <GrammarLesson
              v-if="lesson"
              :lesson="lesson"
              @done="lessonDone"
            />
            <template v-else>
              <!-- A sound series teaches a pattern, not a word: its own layout. -->
              <SeriesCard v-if="seriesView" :series="seriesView" mode="teach" :script="furiganaMode" />
              <template v-else>
                <p class="text-sm text-[var(--color-muted)]">
                  {{ newWay ? 'Here it is again before you are asked.' : 'Something new: here it is first.' }}
                </p>
                <p v-if="intro.subject" class="mt-6 leading-tight" :class="displaySize(intro.subject)" style="font-family: var(--font-jp)">
                  <JaText v-if="cardReadings" :text="intro.subject" :readings="cardReadings" />
                  <template v-else>
                    {{ intro.subject }}
                  </template>
                </p>
                <WritingReadings v-if="kanjiReadings.length" class="mt-4" :readings="kanjiReadings" centered />
                <p v-else-if="intro.reading" class="mt-3 text-lg text-[var(--color-muted)]" style="font-family: var(--font-jp)">
                  {{ spell(intro.reading) }}
                </p>
                <p v-if="intro.meaning" class="mx-auto mt-4 max-w-sm text-xl">
                  <JaText :text="intro.meaning" :readings="cardReadings" />
                </p>
                <!-- Met in use, not as an isolated flashcard. -->
                <p
                  v-if="intro.sentence"
                  class="mx-auto mt-6 max-w-sm text-base leading-relaxed text-[var(--color-muted)]"
                  style="font-family: var(--font-jp)"
                >
                  <JaText :text="intro.sentence" :readings="cardReadings" />
                </p>
                <p v-if="intro.sentenceMeaning" class="mx-auto mt-1 max-w-sm text-sm text-[var(--color-muted)]">
                  {{ intro.sentenceMeaning }}
                </p>

                <!--
              What the card is about to ask for. A form named and not explained
              is a term from a grammar book handed to someone who has not read
              one.
            -->
                <div v-if="formHelp" class="mx-auto mt-6 max-w-sm rounded-lg border border-[var(--color-border)] p-4 text-left">
                  <p class="text-sm leading-relaxed">
                    {{ formHelp.what }}
                  </p>
                  <p v-if="formHelp.classNote" class="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {{ formHelp.classNote }}
                  </p>
                  <p class="mt-2 text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">
                    <JaText :text="formHelp.example" />
                  </p>
                </div>
                <div v-if="audioSrc || wordAudioSrc" class="mt-6 flex flex-wrap justify-center gap-2">
                  <button
                    v-if="wordAudioSrc"
                    type="button"
                    class="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                    @click="playWord"
                  >
                    Hear the word
                  </button>
                  <button
                    v-if="audioSrc"
                    type="button"
                    class="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                    @click="play"
                  >
                    {{ wordAudioSrc ? 'Hear the sentence' : 'Hear it' }}
                  </button>
                </div>
              </template>
              <div class="mt-8">
                <Button variant="primary" @click="introDone">
                  Got it, ask me
                </Button>
              </div>
            </template>
          </div>

          <template v-else>
            <!-- A conversation owns the whole card: the prompt, the choices and
               the verdict are one flow, not a question with an answer box. -->
            <SpeakCard
              v-if="speakPrompt"
              :prompt="speakPrompt"
              :mode="furiganaMode"
              :known-kanji="knownKanji"
              @finished="onSpeakFinished"
            />

            <DialogueCard
              v-else-if="isDialogue"
              :title="String(current.prompt?.title ?? '')"
              :situation="String(current.prompt?.situation ?? '')"
              :turns="dialogueTurns"
              :mode="furiganaMode"
              @finished="onDialogueFinished"
            />

            <ClozePrompt
              v-else-if="isCloze"
              :before="String(current.prompt?.before ?? '')"
              :after="String(current.prompt?.after ?? '')"
              :before-tokens="clozeBeforeTokens"
              :after-tokens="clozeAfterTokens"
              :before-segments="clozeBefore"
              :after-segments="clozeAfter"
              :answer="current.answer.primary"
              :readings="cardReadings"
              :revealed="revealed"
              :mode="furiganaMode"
              :known-kanji="knownKanji"
              :selected-before="selectedIn('before')"
              :selected-after="selectedIn('after')"
              @pick="(half, index) => pickWord(half, half === 'before' ? clozeBeforeTokens : clozeAfterTokens, index)"
            />
            <p v-if="isCloze && clozeTranslation" class="mt-4 text-center text-sm text-[var(--color-muted)]">
              {{ clozeTranslation }}
            </p>
            <p v-if="clozeGloss" class="mt-1 text-center text-sm text-[var(--color-muted)]">
              The missing word means "{{ clozeGloss }}"<template v-if="clozeStart && !revealed">
                (starts with <span style="font-family: var(--font-jp)">{{ clozeStart }}</span>)
              </template>
            </p>

            <p v-if="isOrdering && clozeTranslation" class="mt-6 text-center text-lg text-[var(--color-heading)]">
              {{ clozeTranslation }}
            </p>

            <SeriesCard
              v-if="seriesView"
              class="mt-4"
              :series="seriesView"
              mode="ask"
              :revealed="revealed"
              :script="furiganaMode"
            />
            <div v-else-if="isSeries" class="mt-4 text-center">
              <p class="text-2xl tracking-widest text-[var(--color-muted)]" style="font-family: var(--font-jp)">
                {{ seriesExampleText }}
              </p>
              <p v-if="seriesReliability !== null" class="mt-2 text-xs text-[var(--color-muted)]">
                Holds for {{ seriesReliability }}% of the characters that use it
              </p>
            </div>

            <template v-else-if="grammarSentence">
              <!-- Word by word, in the reader's furigana mode, like a vocabulary cloze. -->
              <ClozePrompt
                v-if="clozeBeforeTokens.length || clozeAfterTokens.length"
                :before="grammarHalves.before"
                :after="grammarHalves.after"
                :before-tokens="clozeBeforeTokens"
                :after-tokens="clozeAfterTokens"
                :before-segments="[]"
                :after-segments="[]"
                :answer="current.answer.primary"
                :revealed="revealed"
                :mode="furiganaMode"
                :known-kanji="knownKanji"
                :selected-before="selectedIn('before')"
                :selected-after="selectedIn('after')"
                @pick="(half, index) => pickWord(half, half === 'before' ? clozeBeforeTokens : clozeAfterTokens, index)"
              />
              <p v-else class="mt-8 text-center text-2xl leading-relaxed" style="font-family: var(--font-jp)">
                <JaText :text="grammarSentence" :readings="cardReadings" />
              </p>
              <!-- Only AFTER the reveal. For a cloze the point IS what goes in the
               blank, so showing it up front hands over the answer. -->
              <p v-if="grammarPoint && (revealed || teaching)" class="mt-3 text-center text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">
                <JaText :text="grammarPoint" :readings="cardReadings" />
              </p>
              <p v-if="grammarGloss" class="mt-1 text-center text-sm text-[var(--color-muted)]">
                <JaText :text="grammarGloss" :readings="cardReadings" />
              </p>
            </template>

            <p
              v-else-if="!isOrdering && character && !seriesView"
              class="text-center leading-none [word-break:keep-all]"
              :class="isCanvas ? 'mt-3 text-5xl' : ['mt-8', characterSize]"
              style="font-family: var(--font-jp)"
            >
              <FuriganaText
                v-if="showFurigana && subLabel"
                :text="character"
                :reading="subLabel"
                :mode="furiganaMode"
                :known-kanji="knownKanji"
              />
              <JaText v-else-if="characterReadable" :text="character" :readings="cardReadings" />
              <template v-else>
                {{ character }}
              </template>
            </p>
            <!-- A kanji's readings, on its meaning card and, once answered, on its reading card. -->
            <WritingReadings v-if="showKanjiReadings" class="mt-4" :readings="kanjiReadings" centered />

            <WordMeaning
              v-if="pickedWord"
              class="mt-4"
              :word="pickedWord.word"
              @close="pickedWord = null"
            />

            <p v-if="subLabel && revealed" class="mt-3 text-center text-lg text-[var(--color-muted)]" style="font-family: var(--font-jp)">
              {{ spell(subLabel) }}
            </p>
            <!-- What you are writing, said aloud: a kana's romaji, a kanji's
                 meaning and readings, as the Writing page shows them. Without
                 it you could copy に perfectly and never learn it is "ni". -->
            <div v-if="isCanvas && writingLabel" class="mt-2 flex flex-col items-center gap-2">
              <p class="text-center text-base" :class="kanjiReadings.length ? 'text-[var(--color-text)]' : 'text-lg text-[var(--color-muted)]'">
                {{ writingLabel }}
              </p>
              <WritingReadings :readings="kanjiReadings" centered />
            </div>
            <div :class="isCanvas ? 'mb-4' : 'mb-8'" />

            <!--
            The word on its own, beside the sentence. Held to the same reveal
            rule as the sentence on a cloze, since hearing the missing word read
            aloud gives the answer just as plainly.
          -->
            <!--
            Kept on the card, not only in the introduction: a form you were shown
            once a week ago is not a form you know, and hiding the explanation
            after the first meeting recreates the problem it was added to solve.
          -->
            <p v-if="formHelp" class="mx-auto mb-6 max-w-sm text-center text-sm leading-relaxed text-[var(--color-muted)]">
              {{ formHelp.what }}
              <span v-if="formHelp.classNote"> {{ formHelp.classNote }}</span>
              <span class="mt-1 block" style="font-family: var(--font-jp)"><JaText :text="formHelp.example" /></span>
            </p>

            <div v-if="wordAudioSrc && (!isCloze || revealed)" class="mb-4 flex justify-center">
              <button
                type="button"
                class="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                @click="playWord"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M11 5 6 9H2v6h4l5 4V5z" />
                </svg>
                Hear the word
              </button>
            </div>

            <div v-if="canPlayAudio" class="mb-8 flex justify-center">
              <button
                type="button"
                class="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                :aria-label="`Hear ${character}`"
                @click="play"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M11 5 6 9H2v6h4l5 4V5z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                </svg>
                Hear it
              </button>
            </div>

            <!--
              Show Hints, Bunpo's affordance and deliberately narrow: the
              pattern and how it attaches, never the answer. On every grammar
              card and not only new ones — a hint is wanted most on the review
              three weeks later, which is exactly when the lesson is gone.
            -->
            <div v-if="hint && !revealed" class="mt-6 text-center">
              <button
                v-if="!hintOpen"
                type="button"
                class="text-xs text-[var(--color-muted)] underline underline-offset-4 transition hover:text-[var(--color-text)]"
                @click="hintOpen = true"
              >
                Show hints
              </button>
              <div
                v-else
                class="mx-auto max-w-sm rounded-lg border border-[var(--color-border)] p-4 text-left"
              >
                <p class="text-sm" style="font-family: var(--font-jp)">
                  <JaText :text="hint.pattern" :readings="hint.readings" />
                </p>
                <ul v-if="hint.formations.length" class="mt-2 space-y-1">
                  <li
                    v-for="(f, i) in hint.formations"
                    :key="i"
                    class="text-sm text-[var(--color-muted)]"
                    style="font-family: var(--font-jp)"
                  >
                    <JaText :text="f.ruleTemplate" :readings="hint.readings" /><template v-if="f.example">
                      (<JaText :text="f.example" :readings="hint.readings" />)
                    </template>
                  </li>
                </ul>
                <RouterLink
                  :to="hint.href"
                  class="mt-3 inline-block text-xs text-[var(--color-muted)] underline underline-offset-4 transition hover:text-[var(--color-text)]"
                >
                  Read the full explanation
                </RouterLink>
              </div>
            </div>

            <form v-if="!isDialogue && !isSpeak" id="study-answer" class="flex flex-col gap-4" @submit.prevent="onEnter">
              <AnswerCue
                v-if="answerScript && !revealed && !isCanvas"
                :key="current.promptId + index"
                :script="answerScript"
                :instruction="instruction"
                :changed="scriptChanged"
              />
              <ChoiceInput
                v-if="picksAnswer"
                :options="choices"
                :label="seriesView ? seriesChoice : undefined"
                :readings="cardReadings"
                :correct="current.answer.primary"
                :chosen="answer"
                :revealed="revealed"
                @choose="choose"
              />

              <OrderInput
                v-else-if="buildsAnswer"
                :tiles="orderTiles"
                :tile-furigana="tileFurigana"
                :placed="placed"
                :revealed="revealed"
                :mode="furiganaMode"
                :known-kanji="knownKanji"
                @place="placeTile"
                @remove="removeTile"
              />

              <!-- Held to the screen's height so the tools and Check sit under
                   it without scrolling: on a phone the full-width square pushed
                   Check below the fold, and every card meant a scroll. 26rem is
                   what shares the screen with it (session bar and banner about
                   12rem, card label, character and romaji 8rem, tool row and
                   Skip 6rem); 15rem keeps it drawable on the smallest phones,
                   where the open card scrolls the tools into view instead. -->
              <div v-else-if="isCanvas" class="mx-auto flex w-full max-w-[max(15rem,min(100%,calc(100dvh-26rem)))] flex-col gap-3">
                <WritingCanvas
                  ref="canvas"
                  :reference="referenceStrokes"
                  :show-guide="showGuide"
                  :disabled="revealed"
                  @update:strokes="drawnStrokes = $event"
                />
                <div v-if="!revealed" ref="canvasTools" class="flex gap-2">
                  <button
                    type="button"
                    class="flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm transition hover:border-[var(--color-text)]"
                    :class="showGuide ? 'bg-washi text-[var(--color-text)]' : 'text-[var(--color-muted)]'"
                    :aria-pressed="showGuide"
                    @click="showGuide = !showGuide"
                  >
                    Guide
                  </button>
                  <button
                    type="button"
                    class="flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-muted)] transition hover:border-[var(--color-text)]"
                    @click="canvas?.undo()"
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    class="flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-muted)] transition hover:border-[var(--color-text)]"
                    @click="canvas?.clear()"
                  >
                    Clear
                  </button>
                  <button
                    type="submit"
                    class="flex-1 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-bg transition disabled:opacity-40"
                    :disabled="drawnStrokes.length === 0"
                  >
                    Check
                  </button>
                </div>
              </div>

              <input
                v-else
                ref="answerInput"
                v-model="answer"
                :readonly="revealed"
                class="w-full rounded-lg border border-[var(--color-border)] bg-transparent px-4 py-3 text-center text-xl outline-none focus:border-[var(--color-text)]"
                :placeholder="inputHint"
                :lang="inputLang"
                enterkeyhint="done"
                autocomplete="off"
                autocapitalize="off"
                autocorrect="off"
                spellcheck="false"
              >
              <p v-if="romajiPreview && !revealed" class="-mt-2 text-center text-sm text-[var(--color-muted)]" style="font-family: var(--font-jp)">
                → {{ romajiPreview }}
              </p>
              <Button
                v-if="!revealed && !picksAnswer && !isCanvas"
                type="submit"
                variant="primary"
                block
                :disabled="buildsAnswer && placed.length !== orderTiles.length"
              >
                Check
              </Button>

              <!--
              Move through the queue without answering. Quiet styling on
              purpose: this is an escape hatch from a card you do not want right
              now, not a third way to finish one.
            -->
              <div class="flex items-center justify-between pt-1">
                <button
                  type="button"
                  class="rounded-lg px-2 py-1 text-sm text-[var(--color-muted)] transition enabled:hover:text-[var(--color-text)] disabled:opacity-40"
                  :disabled="!canGoBack"
                  @click="back"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  class="rounded-lg px-2 py-1 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                  @click="skip"
                >
                  Skip &rarr;
                </button>
              </div>
            </form>

            <!-- Once answered, what moves on to the next card stays in view: the
                 ratings, or Next after a miss. Outside the form, in the card
                 itself, so it holds from the top of the card down; Next still
                 submits the form through form="study-answer". -->
            <FeedbackPanel
              v-if="!isDialogue && !isSpeak && revealed"
              :correct="wasCorrect"
              :enter-continues="false"
            >
              <div class="pb-1">
                <div v-if="handwriting" class="text-center">
                  <p class="font-semibold" :class="handwriting.passed ? 'text-[var(--color-correct)]' : 'text-[var(--color-incorrect)]'">
                    {{ Math.round(handwriting.score) }}% accuracy
                    <span class="ml-1 text-sm font-normal text-[var(--color-muted)]">
                      {{ handwriting.strokeCountDrawn }} of {{ handwriting.strokeCountExpected }} strokes
                    </span>
                  </p>
                  <ul v-if="handwriting.issues.length" class="mt-1 text-sm text-[var(--color-muted)]">
                    <li v-for="issue in handwriting.issues" :key="issue">
                      {{ HANDWRITING_ISSUE_TEXT[issue] ?? issue }}
                    </li>
                  </ul>
                  <!-- Which stroke number went wrong is the part that tells you what
                   to do differently next time. -->
                  <ol class="mt-2 flex flex-wrap justify-center gap-1.5">
                    <li
                      v-for="stroke in handwriting.strokes"
                      :key="stroke.referenceIndex"
                      class="rounded px-1.5 py-0.5 text-xs"
                      :class="stroke.attemptIndex !== null && stroke.score >= 70
                        ? 'bg-[var(--color-correct-soft)] text-[var(--color-correct)]'
                        : 'bg-[var(--color-incorrect-soft)] text-[var(--color-incorrect)]'"
                    >
                      {{ stroke.referenceIndex + 1 }}
                    </li>
                  </ol>
                </div>

                <div v-else class="text-center">
                  <p v-if="!wasCorrect" class="text-lg">
                    It's <strong style="font-family: var(--font-jp)"><JaText v-if="cardReadings" :text="expected" :readings="cardReadings" /><template v-else>{{ expected }}</template></strong>
                  </p>
                  <p v-if="wasCorrect && twinNote" class="mx-auto mt-2 max-w-sm text-sm text-[var(--color-muted)]">
                    <JaText :text="twinNote" :readings="cardReadings" />
                  </p>
                  <p v-if="otherWordLine" class="mx-auto mt-2 max-w-sm text-sm text-[var(--color-muted)]">
                    <JaText :text="otherWordLine" :readings="cardReadings" />
                  </p>
                  <!-- Once answered, the word's other meanings — the card asks one. -->
                  <div v-if="alsoMeans.length" class="mx-auto mt-3 max-w-sm text-left text-sm">
                    <p class="text-xs uppercase tracking-wide text-[var(--color-muted)]">
                      Also means
                    </p>
                    <ul class="mt-1 list-disc space-y-0.5 pl-5 text-[var(--color-muted)]">
                      <li v-for="m in alsoMeans" :key="m">
                        {{ m }}
                      </li>
                    </ul>
                  </div>
                </div>

                <!-- The word's drawing, once answered: its own picture, tap to enlarge. -->
                <button
                  v-if="shownArt"
                  type="button"
                  class="mx-auto block cursor-zoom-in"
                  aria-label="See the picture full size"
                  @click="artOpen = true"
                >
                  <img :src="shownArt" alt="" class="h-24 w-24 object-contain" loading="lazy">
                </button>
                <button
                  v-if="wordAudioSrc"
                  type="button"
                  class="mx-auto mt-3 flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-1.5 text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)]"
                  @click="playWord"
                >
                  <Volume2 class="h-4 w-4" />
                  Hear the word
                </button>
              </div>
              <template #actions>
                <!-- One glass track, as the tab bar is: the suggested rating
                     lit inside it, the others plain until tapped. -->
                <div v-if="wasCorrect" class="liquid-glass-track flex gap-1 rounded-full p-1.5">
                  <button
                    v-for="r in RATINGS"
                    :key="r.value"
                    type="button"
                    class="liquid-glass-option flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-3 font-semibold"
                    :class="r.value === (suggested ?? 3) ? 'liquid-glass-pill text-[var(--color-text)]' : 'liquid-glass-idle'"
                    @click="submitRating(r.value); next()"
                  >
                    {{ r.label }} <span v-if="canAutoFocus" class="opacity-70">{{ r.key }}</span>
                  </button>
                </div>
                <div v-else class="flex justify-center">
                  <button
                    type="submit"
                    form="study-answer"
                    class="btn btn-primary min-w-40 px-10"
                  >
                    Continue
                  </button>
                </div>
              </template>
              <!-- Keyboard shortcuts: no use on a phone, where they only take room. -->
              <template v-if="canAutoFocus && wasCorrect" #hint>
                <template v-if="suggested">
                  Enter for {{ RATINGS.find(r => r.value === suggested)?.label }}, from the stroke score
                </template>
                <template v-else>
                  Enter for Good
                </template>
                &middot; space to replay
              </template>
            </FeedbackPanel>
          </template>
        </div>
      </div>

      <StageUpModal :celebration="stageUp" :language-code="lang.code" @close="stageUp = null" />

      <!--
        The illustration, full size. VueFinalModal locks scrolling on the page
        behind it, so the card underneath cannot be scrolled away while the
        picture is open.
      -->
      <VueFinalModal
        v-model="artOpen"
        class="flex items-center justify-center"
        content-class="flex w-screen items-center justify-center"
        overlay-class="bg-black/80"
        :click-to-close="true"
        :esc-to-close="true"
      >
        <!--
          Full width of the viewport, not a boxed thumbnail. The height cap is
          the viewport's, so a square drawing on a wide desktop window still
          fits on screen instead of running off the bottom — on a phone, where
          the drawing is roughly as tall as it is wide, that cap never bites and
          the picture spans edge to edge.
        -->
        <img
          v-if="fullArt"
          :src="fullArt"
          alt=""
          class="max-h-[100dvh] w-screen cursor-zoom-out bg-white object-contain"
          @click="artOpen = false"
        >
      </VueFinalModal>

      <p v-if="errorMsg" class="mt-4 text-center text-sm text-[var(--color-danger)]">
        {{ errorMsg }}
      </p>
    </div>
  </AppShell>
</template>
