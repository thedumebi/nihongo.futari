/**
 * API endpoint constants — single source of truth shared by backend routes,
 * the frontend API layer, and any external clients.
 *
 * - `ROUTE_BASE_PATHS`  : the mount prefix for each domain router.
 * - `*_ROUTES`          : RELATIVE paths (relative to the domain base) used by
 *                          the backend `createRoute` configs.
 * - `API_ENDPOINTS`     : fully-compiled client paths. Static routes are plain
 *                          strings; parameterised routes are substitution
 *                          functions.
 *
 * Domains are declared here ahead of their implementation phase so the shape
 * is settled once. See the plan's phase table for what actually ships when.
 */

export const ROUTE_BASE_PATHS = {
  AUTH: '/auth',
  USERS: '/users',
  ADMIN: '/admin',
  UPLOADS: '/uploads',
  LANGUAGES: '/languages',
  KANA: '/kana',
  KANJI: '/kanji',
  PHONETICS: '/sound-series',
  WRITING: '/writing',
  WORDS: '/words',
  GRAMMAR: '/grammar',
  LESSONS: '/lessons',
  SENTENCES: '/sentences',
  DIALOGUES: '/dialogues',
  READINGS: '/readings',
  SPEAK: '/speak',
  CROSSWORD: '/crossword',
  TODAY: '/today',
  ONBOARDING: '/onboarding',
  EMAIL_CAMPAIGNS: '/email-campaigns',
  UNSUBSCRIBE: '/unsubscribe',
  ACTIVITIES: '/activities',
  RECALL: '/recall',
  GAMES: '/games',
  FRIENDS: '/friends',
  /** This week's league: automatic, by XP. */
  LEAGUES: '/leagues',
  STUDY: '/study',
  SYNC: '/sync',
  PROGRESS: '/progress',
  DICTIONARY: '/dictionary',
  NOTIFICATIONS: '/notifications',
  REVIEW_QUEUE: '/review-queue',
  INVITES: '/invites',
  /** Admin: how much sentence and word audio is waiting to be recorded. */
  AUDIO: '/audio',
  ATTRIBUTION: '/attribution',
  /** Invented memory aids. Never etymology: a separate table, route and component. */
  MNEMONICS: '/mnemonics'
} as const

export const USER_ROLES = ['user', 'admin'] as const
export type UserRole = typeof USER_ROLES[number]

// ---------------------------------------------------------------------------
// Domain vocabularies. These are the discriminants the schema and the exercise
// engine key off, so they live beside the routes rather than in the schema
// files — the frontend needs them too.
// ---------------------------------------------------------------------------

/** Content kinds a `study_items` row can point at (one arc arm each). */
export const STUDY_ITEM_KINDS = ['kana', 'kanji', 'word', 'grammar', 'sentence', 'phonetic-series', 'dialogue', 'speak'] as const
export type StudyItemKind = typeof STUDY_ITEM_KINDS[number]

/** The SRS unit. One study item is drilled along several independent facets. */
export const STUDY_FACETS = ['meaning', 'production', 'reading', 'listening', 'writing', 'usage', 'pitch'] as const
export type StudyFacet = typeof STUDY_FACETS[number]

/** Exercise templates. `typed-cloze` is the default; `mcq` is first-exposure only. */
export const EXERCISE_TEMPLATE_CODES = [
  'typed-cloze',
  'mcq',
  'word-order',
  'dictation',
  'listening',
  'handwriting',
  'reading-input',
  'kana-romaji',
  'conjugation-drill',
  'sound-series-pick',
  'dialogue-reply'
] as const
export type ExerciseTemplateCode = typeof EXERCISE_TEMPLATE_CODES[number]

/**
 * What a card asks the learner to produce, as the answer cue names it. Typed
 * scripts first, then the cards answered some other way. Derived on the client
 * from the card's grader and accepted forms (`answerScriptFor`), never stored.
 */
export const ANSWER_SCRIPTS = ['romaji', 'kana', 'hiragana', 'katakana', 'kanji', 'japanese', 'english', 'write', 'choose', 'order', 'say'] as const
export type AnswerScript = typeof ANSWER_SCRIPTS[number]

/** FSRS ratings. */
export const REVIEW_RATINGS = { AGAIN: 1, HARD: 2, GOOD: 3, EASY: 4 } as const
export type ReviewRating = typeof REVIEW_RATINGS[keyof typeof REVIEW_RATINGS]

/**
 * How confident we are in a sourced explanation. `unknown` exists so the
 * enrichment pass has something honest to return when the grounding packet
 * doesn't support a claim — nothing at `unknown` is ever published.
 */
export const ETYMOLOGY_CONFIDENCE = [
  'attested',
  'well-supported',
  'plausible',
  'disputed',
  'folk-etymology',
  'unknown'
] as const
export type EtymologyConfidence = typeof ETYMOLOGY_CONFIDENCE[number]

/** What an explanation is explaining. */
export const ETYMOLOGY_ASPECTS = [
  'glyph-origin',
  'phonetic-series',
  'component-semantics',
  'word-formation',
  'loan-origin',
  'reading-layer',
  'rendaku',
  'sound-change',
  'historical-grammar',
  'semantic-drift'
] as const
export type EtymologyAspect = typeof ETYMOLOGY_ASPECTS[number]

/** Editorial lifecycle. AI output enters at `ai-drafted` and cannot skip review. */
export const CONTENT_STATUSES = ['draft', 'ai-drafted', 'in-review', 'published', 'rejected', 'needs-source'] as const
export type ContentStatus = typeof CONTENT_STATUSES[number]

/** What the admin review queue can hold — each kind shows different fields. */
export const REVIEW_KINDS = ['grammar', 'etymology', 'reading', 'speak', 'particles', 'correction', 'mnemonic'] as const
export type ReviewKind = typeof REVIEW_KINDS[number]

/** The table each review kind's queue rows point at. */
export const REVIEW_KIND_TABLES: Record<ReviewKind, string> = {
  grammar: 'grammar_points',
  etymology: 'etymology_entries',
  reading: 'readings',
  speak: 'speak_sessions',
  particles: 'particle_sets',
  correction: 'sentences',
  mnemonic: 'mnemonics'
}

/** How a mnemonic works: a little story, a keyword, a picture, or a sound it resembles. */
export const MNEMONIC_KINDS = ['story', 'keyword', 'visual', 'sound-alike'] as const
export type MnemonicKind = typeof MNEMONIC_KINDS[number]

/**
 * A correction to something already live — a sentence's readings, a
 * conversation line's reading — rather than new content to publish. Nothing
 * changes until it is approved. These are the tables one can point at.
 */
/**
 * Onboarding: where a new learner is starting from, what for, and how long a
 * day. The answers tailor their settings and a first-week guide.
 */
export const ONBOARDING_STARTS = ['new', 'some-kana', 'kana', 'studied'] as const
export type OnboardingStart = typeof ONBOARDING_STARTS[number]
export const ONBOARDING_GOALS = ['travel', 'media', 'work', 'family', 'exam', 'living'] as const
export type OnboardingGoal = typeof ONBOARDING_GOALS[number]
export const ONBOARDING_MINUTES = [5, 15, 30, 60] as const
export type OnboardingMinutes = typeof ONBOARDING_MINUTES[number]
/**
 * Where a learner is with onboarding. `pending`: a new account, sent to the
 * welcome flow. `offer`: an account from before onboarding existed, offered it
 * on Today. `done` and `skipped` are final; either can be re-run from Settings.
 */
export const ONBOARDING_STATUSES = ['pending', 'offer', 'done', 'skipped'] as const
export type OnboardingStatus = typeof ONBOARDING_STATUSES[number]
export const JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'] as const
/** Share of a course stage's cards that must be learned before the next stage opens. */
export const STAGE_PASS = 0.85
/** Items per course stage, by curriculum position (sort index). */
export const STAGE_SIZE = 50
export type JlptLevel = typeof JLPT_LEVELS[number]

/** Who an admin email goes to. Only those with product updates on, always. */
export const EMAIL_AUDIENCES = ['all', 'learners', 'admins'] as const
export type EmailAudience = typeof EMAIL_AUDIENCES[number]
export const EMAIL_CAMPAIGN_STATUSES = ['draft', 'sending', 'sent'] as const
export type EmailCampaignStatus = typeof EMAIL_CAMPAIGN_STATUSES[number]

export const CORRECTION_TABLES = ['sentences', 'dialogue_turns', 'dialogue_replies', 'grammar_furigana'] as const
export type CorrectionTable = typeof CORRECTION_TABLES[number]

/** Native / Sino-Japanese / loan / hybrid — drives the word-origin explanation. */
export const WORD_ORIGINS = ['wago', 'kango', 'gairaigo', 'konshugo', 'wasei-eigo'] as const
export type WordOrigin = typeof WORD_ORIGINS[number]

// 'romaji' shows the reading in latin letters instead of kana. It is for the
// first weeks, when the kana themselves are still being learned and furigana
// is one unknown script explaining another. 'kana' goes the other way: kanji
// are written out in their reading, so a whole line is hiragana practice.
export const FURIGANA_MODES = ['off', 'always', 'unknown-only', 'kana', 'romaji'] as const
export type FuriganaMode = typeof FURIGANA_MODES[number]
/** The streak goals a learner can commit to, in days. The column's CHECK, the API schema and the page all read this. */
export const STREAK_GOALS = [3, 7, 14] as const
// A new learner reads kanji spelled out in hiragana: readable from day one,
// and every line is kana practice. Romaji is a choice, never the default.
export const DEFAULT_FURIGANA_MODE: FuriganaMode = 'kana'

// ---------------------------------------------------------------------------
// Relative route paths.
// ---------------------------------------------------------------------------

export const USER_ROUTES = {
  ME: '/me',
  UPDATE_ME: '/me',
  SETTINGS: '/me/settings',
  UPDATE_SETTINGS: '/me/settings',
  /** Host cron: delete password sign-ups never confirmed. Secret-gated. */
  CLEANUP_UNCONFIRMED: '/cleanup-unconfirmed'
} as const

export const LANGUAGE_ROUTES = {
  LIST: '/',
  GET_BY_CODE: '/:code',
  LEVELS: '/:code/levels'
} as const

export const KANA_ROUTES = {
  LIST: '/',
  GET_BY_CHARACTER: '/:character'
} as const

export const KANJI_ROUTES = {
  LIST: '/',
  GET_BY_CHARACTER: '/:character',
  COMPONENTS: '/:character/components',
  WORDS: '/:character/words',
  PHONETIC_SERIES: '/:character/phonetic-series',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id'
} as const

export const ATTRIBUTION_ROUTES = {
  LIST: '/'
} as const

export const WRITING_ROUTES = {
  QUEUE: '/queue',
  GET_BY_CHARACTER: '/:character'
} as const

export const PHONETIC_ROUTES = {
  LIST: '/',
  GET_BY_COMPONENT: '/:component'
} as const

export const WORD_ROUTES = {
  LIST: '/',
  PITCH: '/pitch',
  GET_BY_ID: '/:id',
  SENTENCES: '/:id/sentences',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id'
} as const

export const LESSONS_ROUTES = {
  LIST: '/',
  GET: '/:slug',
  COMPLETE: '/:slug/complete'
} as const

export const GRAMMAR_ROUTES = {
  LIST: '/',
  GET_BY_SLUG: '/:slug',
  GET_BY_ID: '/by-id/:id',
  RELATED: '/:slug/related',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id',
  PUBLISH: '/:id/publish'
} as const

export const SENTENCE_ROUTES = {
  LIST: '/',
  GET_BY_ID: '/:id',
  CREATE: '/',
  UPDATE: '/:id',
  DELETE: '/:id'
} as const

export const DIALOGUE_ROUTES = {
  LIST: '/',
  GET_BY_CODE: '/:code'
} as const

export const READING_ROUTES = {
  LIST: '/',
  GET_BY_CODE: '/:code'
} as const

export const SPEAK_ROUTES = {
  LIST: '/',
  GET_BY_CODE: '/:code',
  COMPLETE: '/:code/complete',
  /** A prompt answered "Not quite": it goes into the learner's reviews. */
  MISS: '/:code/steps/:index/miss'
} as const

/**
 * What a learner did, besides answering reviews — each counts toward the
 * streak and earns XP (see `learning_activities`).
 */
export const ACTIVITY_KINDS = [
  'lesson',
  'kana-lesson',
  'speak',
  'speak-listen',
  'crossword',
  'conversation',
  'reading',
  'recall',
  'shadowing',
  'listening-game',
  'kanji-build',
  'ghost-boss',
  'story',
  'verb-forms',
  'particles',
  /** A chapter's checkpoint on the course path: its lessons' questions, mixed. */
  'checkpoint'
] as const
export type ActivityKind = typeof ACTIVITY_KINDS[number]

/** What an achievement counts — achievements.threshold_kind. */
export const ACHIEVEMENT_KINDS = [
  'reviews',
  'streak',
  'items-learned',
  'accuracy',
  'kanji-known',
  'handwriting',
  'lessons',
  'speak-sessions',
  'crosswords',
  'conversations',
  'readings',
  'recall'
] as const
export type AchievementKind = typeof ACHIEVEMENT_KINDS[number]

export const RECALL_ROUTES = {
  GET: '/'
} as const

export const FRIENDS_ROUTES = {
  LIST: '/',
  SETTINGS: '/settings',
  ROTATE_CODE: '/settings/rotate-code',
  REQUESTS: '/requests',
  ACCEPT: '/:id/accept',
  REMOVE: '/:id'
} as const

export const GAMES_ROUTES = {
  LISTENING: '/listening',
  KANJI_BUILD: '/kanji-build',
  GHOST_BOSS: '/ghost-boss',
  VERB_FORMS: '/verb-forms',
  PARTICLES: '/particles'
} as const

export const ACTIVITY_ROUTES = {
  RECORD: '/'
} as const

/**
 * How an SRS card came to exist. Only `queue` counts toward the daily
 * new-card limit — the rest are the learner's own choices.
 */
export const CARD_ORIGINS = ['queue', 'lesson', 'kana-lesson', 'saved', 'speak-miss'] as const
export type CardOrigin = typeof CARD_ORIGINS[number]

export const EMAIL_CAMPAIGN_ROUTES = {
  LIST: '/',
  CREATE: '/',
  /** Render a draft as it would arrive, without saving it. */
  PREVIEW: '/preview',
  GET: '/:id',
  UPDATE: '/:id',
  DELETE: '/:id',
  TEST: '/:id/test',
  SEND: '/:id/send'
} as const

export const UNSUBSCRIBE_ROUTES = {
  /** Public: the link in every product-update email, and the one-click header. */
  PRODUCT_UPDATES: '/product-updates'
} as const

export const ONBOARDING_ROUTES = {
  GET: '/',
  SUBMIT: '/',
  SKIP: '/skip',
  DISMISS_GUIDE: '/guide/dismiss',
  PLACEMENT: '/placement'
} as const

export const TODAY_ROUTES = {
  GET: '/'
} as const

export const LEAGUE_ROUTES = {
  GET: '/'
} as const

/**
 * The league tiers, lowest first. Everyone starts in the first; the top of a
 * group moves up a tier for the next week, the bottom drops one.
 */
export const LEAGUE_TIERS = [
  { name: 'Bamboo', colour: '#8fa394' },
  { name: 'Plum', colour: '#9a7f99' },
  { name: 'Camellia', colour: '#c4685a' },
  { name: 'Cherry', colour: '#d8a7a0' },
  { name: 'Wisteria', colour: '#7fa5c0' },
  { name: 'Chrysanthemum', colour: '#2f4858' }
] as const

/** The most learners in one league group. */
export const LEAGUE_GROUP_SIZE = 30
/** How many at the top of a group move up a tier. */
export const LEAGUE_PROMOTE = 7
/** How many at the bottom drop a tier, in a group big enough to have a bottom. */
export const LEAGUE_DEMOTE = 5
/** The smallest group that sends anyone down: below it, nobody drops. */
export const LEAGUE_DEMOTE_MIN_GROUP = 12

export const CROSSWORD_ROUTES = {
  GET: '/',
  RESULT: '/result'
} as const

/**
 * Where a crossword's words come from. `daily` is the level's words, the same
 * puzzle for everyone that day; the rest are the learner's choice for a new
 * puzzle — words they know, words they have not met, both, or loanwords
 * (a katakana puzzle).
 */
export const CROSSWORD_SOURCES = ['daily', 'known', 'new', 'mix', 'loanwords'] as const
export type CrosswordSource = typeof CROSSWORD_SOURCES[number]

export const CROSSWORD_DIRECTIONS = ['across', 'down'] as const
export type CrosswordDirection = typeof CROSSWORD_DIRECTIONS[number]

export const CROSSWORD_SCRIPTS = ['hiragana', 'katakana'] as const
export type CrosswordScript = typeof CROSSWORD_SCRIPTS[number]

/** A Speak step: the teacher explaining, or a prompt to answer aloud. */
export const SPEAK_STEP_KINDS = ['explain', 'prompt', 'narrate'] as const
export type SpeakStepKind = typeof SPEAK_STEP_KINDS[number]

/** course — the build-up method; story — a short tale, said and heard. */
export const SPEAK_SESSION_KINDS = ['course', 'story'] as const
export type SpeakSessionKind = typeof SPEAK_SESSION_KINDS[number]

export const STUDY_ROUTES = {
  COURSE: '/course',
  DUE: '/due',
  DECKS: '/decks',
  QUEUE: '/queue',
  LESSON_SEEN: '/lesson-seen',
  CELEBRATION_SEEN: '/celebration-seen',
  SAVE_WORD: '/save-word',
  WORD_STATUS: '/word-status/:wordId',
  /** Several words at once — a page of dictionary results. */
  WORD_STATUSES: '/word-statuses',
  BUNDLE: '/bundle',
  ANSWER: '/answer',
  UNDO: '/undo',
  SESSION_START: '/session',
  SESSION_END: '/session/:id/end'
} as const

export const SYNC_ROUTES = {
  MUTATIONS: '/mutations',
  STATE: '/state'
} as const

export const PROGRESS_ROUTES = {
  SUMMARY: '/',
  DAILY: '/daily',
  STREAK: '/streak',
  FORECAST: '/forecast',
  READINESS: '/readiness/:levelCode',
  KNOWN_KANJI: '/known-kanji',
  ACHIEVEMENTS: '/achievements',
  ACHIEVEMENTS_SEEN: '/achievements/seen'
} as const

export const DICTIONARY_ROUTES = {
  SEARCH: '/search'
} as const

export const NOTIFICATION_ROUTES = {
  /** The reader's IANA timezone, detected by the browser. */
  TIMEZONE: '/timezone',
  SUBSCRIBE: '/push',
  VAPID_KEY: '/push/vapid-key',
  /** This account's push devices; DEVICE removes one. */
  DEVICES: '/push/devices',
  DEVICE: '/push/devices/:id',
  /** A test notification to the asking learner's own devices. */
  TEST: '/push/test',
  PREFERENCES: '/preferences',
  RUN_REMINDERS: '/run-reminders'
} as const

export const REVIEW_QUEUE_ROUTES = {
  LIST: '/',
  GET_BY_ID: '/:id',
  CLAIM: '/:id/claim',
  APPROVE: '/:id/approve',
  BULK_APPROVE: '/bulk/approve',
  BULK_REJECT: '/bulk/reject',
  REJECT: '/:id/reject',
  /** Take one question out of a Particles set before approving the rest. */
  REMOVE_PARTICLE_QUESTION: '/particle-questions/:id'
} as const

export const MNEMONIC_ROUTES = {
  /** Admin: a new mnemonic, straight into the review queue. */
  CREATE: '/',
  FOR_KANJI: '/kanji/:character',
  FOR_WORD: '/words/:wordId'
} as const

export const AUDIO_ROUTES = {
  STATUS: '/status'
} as const

export const INVITE_ROUTES = {
  /** Public: tells the signup page whether a code is required. */
  SIGNUP_MODE: '/signup-mode',
  /** Public: claim a code for an email before creating the account. */
  RESERVE: '/reserve',
  LIST: '/',
  CREATE: '/',
  REVOKE: '/:id/revoke'
} as const

export const UPLOAD_ROUTES = {
  IMAGEKIT_AUTH: '/imagekit-auth'
} as const

export const ADMIN_ROUTES = {
  DASHBOARD: '/dashboard'
} as const

// better-auth mounts its own handler; the effective base is /api/auth.
export const AUTH_ROUTES = {
  HANDLER: '/api/auth'
} as const

/** better-auth's emailed-code endpoints, relative to its base. */
export const AUTH_EMAIL_CODE_ROUTES = {
  /** Sends a code of any type: sign-in, email-verification, forget-password. */
  SEND: '/email-otp/send-verification-otp',
  /** Signs in with a code; refused while EMAIL_CODE_SIGNIN is off. */
  SIGN_IN: '/sign-in/email-otp',
  /** Confirms an address with a code, and signs the account in. */
  VERIFY_EMAIL: '/email-otp/verify-email'
} as const

/**
 * better-auth's own endpoints (relative to its base) that make the app send an
 * email. Every one is guarded before better-auth sees it: rate-limited per
 * address and per caller, and Turnstile-checked when nobody is signed in.
 */
export const AUTH_EMAIL_SENDING_PATHS = [
  AUTH_EMAIL_CODE_ROUTES.SEND,
  '/email-otp/request-password-reset',
  '/email-otp/request-email-change',
  '/forget-password/email-otp',
  '/sign-up/email',
  '/send-verification-email',
  '/request-password-reset'
] as const

// ---------------------------------------------------------------------------
// Fully-compiled client endpoints. Static → string, parameterised → function.
// ---------------------------------------------------------------------------

export const API_ENDPOINTS = {
  USERS: {
    ME: `${ROUTE_BASE_PATHS.USERS}${USER_ROUTES.ME}`,
    UPDATE_ME: `${ROUTE_BASE_PATHS.USERS}${USER_ROUTES.UPDATE_ME}`,
    SETTINGS: `${ROUTE_BASE_PATHS.USERS}${USER_ROUTES.SETTINGS}`,
    UPDATE_SETTINGS: `${ROUTE_BASE_PATHS.USERS}${USER_ROUTES.UPDATE_SETTINGS}`,
    CLEANUP_UNCONFIRMED: `${ROUTE_BASE_PATHS.USERS}${USER_ROUTES.CLEANUP_UNCONFIRMED}`
  },

  LANGUAGES: {
    LIST: ROUTE_BASE_PATHS.LANGUAGES,
    GET_BY_CODE: (code: string) => `${ROUTE_BASE_PATHS.LANGUAGES}${LANGUAGE_ROUTES.GET_BY_CODE.replace(':code', code)}`,
    LEVELS: (code: string) => `${ROUTE_BASE_PATHS.LANGUAGES}${LANGUAGE_ROUTES.LEVELS.replace(':code', code)}`
  },

  KANA: {
    LIST: ROUTE_BASE_PATHS.KANA,
    GET_BY_CHARACTER: (character: string) =>
      `${ROUTE_BASE_PATHS.KANA}${KANA_ROUTES.GET_BY_CHARACTER.replace(':character', encodeURIComponent(character))}`
  },

  ATTRIBUTION: {
    LIST: ROUTE_BASE_PATHS.ATTRIBUTION
  },
  WRITING: {
    QUEUE: `${ROUTE_BASE_PATHS.WRITING}${WRITING_ROUTES.QUEUE}`,
    GET_BY_CHARACTER: (character: string) =>
      `${ROUTE_BASE_PATHS.WRITING}${WRITING_ROUTES.GET_BY_CHARACTER.replace(':character', encodeURIComponent(character))}`
  },
  KANJI: {
    LIST: ROUTE_BASE_PATHS.KANJI,
    CREATE: ROUTE_BASE_PATHS.KANJI,
    GET_BY_CHARACTER: (character: string) =>
      `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.GET_BY_CHARACTER.replace(':character', encodeURIComponent(character))}`,
    COMPONENTS: (character: string) =>
      `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.COMPONENTS.replace(':character', encodeURIComponent(character))}`,
    WORDS: (character: string) =>
      `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.WORDS.replace(':character', encodeURIComponent(character))}`,
    PHONETIC_SERIES: (character: string) =>
      `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.PHONETIC_SERIES.replace(':character', encodeURIComponent(character))}`,
    UPDATE: (id: string) => `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.UPDATE.replace(':id', id)}`,
    DELETE: (id: string) => `${ROUTE_BASE_PATHS.KANJI}${KANJI_ROUTES.DELETE.replace(':id', id)}`
  },

  PHONETICS: {
    LIST: ROUTE_BASE_PATHS.PHONETICS,
    GET_BY_COMPONENT: (component: string) =>
      `${ROUTE_BASE_PATHS.PHONETICS}${PHONETIC_ROUTES.GET_BY_COMPONENT.replace(':component', encodeURIComponent(component))}`
  },

  WORDS: {
    LIST: ROUTE_BASE_PATHS.WORDS,
    CREATE: ROUTE_BASE_PATHS.WORDS,
    PITCH: `${ROUTE_BASE_PATHS.WORDS}${WORD_ROUTES.PITCH}`,
    GET_BY_ID: (id: string) => `${ROUTE_BASE_PATHS.WORDS}${WORD_ROUTES.GET_BY_ID.replace(':id', id)}`,
    SENTENCES: (id: string) => `${ROUTE_BASE_PATHS.WORDS}${WORD_ROUTES.SENTENCES.replace(':id', id)}`,
    UPDATE: (id: string) => `${ROUTE_BASE_PATHS.WORDS}${WORD_ROUTES.UPDATE.replace(':id', id)}`,
    DELETE: (id: string) => `${ROUTE_BASE_PATHS.WORDS}${WORD_ROUTES.DELETE.replace(':id', id)}`
  },

  LESSONS: {
    LIST: ROUTE_BASE_PATHS.LESSONS,
    GET: (slug: string) => `${ROUTE_BASE_PATHS.LESSONS}/${slug}`,
    COMPLETE: (slug: string) => `${ROUTE_BASE_PATHS.LESSONS}/${slug}/complete`
  },

  GRAMMAR: {
    LIST: ROUTE_BASE_PATHS.GRAMMAR,
    CREATE: ROUTE_BASE_PATHS.GRAMMAR,
    GET_BY_SLUG: (slug: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.GET_BY_SLUG.replace(':slug', slug)}`,
    GET_BY_ID: (id: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.GET_BY_ID.replace(':id', id)}`,
    RELATED: (slug: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.RELATED.replace(':slug', slug)}`,
    UPDATE: (id: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.UPDATE.replace(':id', id)}`,
    DELETE: (id: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.DELETE.replace(':id', id)}`,
    PUBLISH: (id: string) => `${ROUTE_BASE_PATHS.GRAMMAR}${GRAMMAR_ROUTES.PUBLISH.replace(':id', id)}`
  },

  SENTENCES: {
    LIST: ROUTE_BASE_PATHS.SENTENCES,
    CREATE: ROUTE_BASE_PATHS.SENTENCES,
    GET_BY_ID: (id: string) => `${ROUTE_BASE_PATHS.SENTENCES}${SENTENCE_ROUTES.GET_BY_ID.replace(':id', id)}`,
    UPDATE: (id: string) => `${ROUTE_BASE_PATHS.SENTENCES}${SENTENCE_ROUTES.UPDATE.replace(':id', id)}`,
    DELETE: (id: string) => `${ROUTE_BASE_PATHS.SENTENCES}${SENTENCE_ROUTES.DELETE.replace(':id', id)}`
  },

  DIALOGUES: {
    LIST: ROUTE_BASE_PATHS.DIALOGUES,
    GET_BY_CODE: (code: string) => `${ROUTE_BASE_PATHS.DIALOGUES}/${encodeURIComponent(code)}`
  },
  READINGS: {
    LIST: ROUTE_BASE_PATHS.READINGS,
    GET_BY_CODE: (code: string) => `${ROUTE_BASE_PATHS.READINGS}/${encodeURIComponent(code)}`
  },
  RECALL: {
    GET: `${ROUTE_BASE_PATHS.RECALL}${RECALL_ROUTES.GET}`
  },
  FRIENDS: {
    LIST: ROUTE_BASE_PATHS.FRIENDS,
    SETTINGS: `${ROUTE_BASE_PATHS.FRIENDS}${FRIENDS_ROUTES.SETTINGS}`,
    ROTATE_CODE: `${ROUTE_BASE_PATHS.FRIENDS}${FRIENDS_ROUTES.ROTATE_CODE}`,
    REQUESTS: `${ROUTE_BASE_PATHS.FRIENDS}${FRIENDS_ROUTES.REQUESTS}`,
    ACCEPT: (id: string) => `${ROUTE_BASE_PATHS.FRIENDS}/${encodeURIComponent(id)}/accept`,
    REMOVE: (id: string) => `${ROUTE_BASE_PATHS.FRIENDS}/${encodeURIComponent(id)}`
  },
  GAMES: {
    LISTENING: `${ROUTE_BASE_PATHS.GAMES}${GAMES_ROUTES.LISTENING}`,
    KANJI_BUILD: `${ROUTE_BASE_PATHS.GAMES}${GAMES_ROUTES.KANJI_BUILD}`,
    GHOST_BOSS: `${ROUTE_BASE_PATHS.GAMES}${GAMES_ROUTES.GHOST_BOSS}`,
    VERB_FORMS: `${ROUTE_BASE_PATHS.GAMES}${GAMES_ROUTES.VERB_FORMS}`,
    PARTICLES: `${ROUTE_BASE_PATHS.GAMES}${GAMES_ROUTES.PARTICLES}`
  },
  ACTIVITIES: {
    RECORD: `${ROUTE_BASE_PATHS.ACTIVITIES}${ACTIVITY_ROUTES.RECORD}`
  },
  EMAIL_CAMPAIGNS: {
    LIST: `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.LIST}`,
    CREATE: `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.CREATE}`,
    PREVIEW: `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.PREVIEW}`,
    GET: (id: string) => `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.GET.replace(':id', id)}`,
    UPDATE: (id: string) => `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.UPDATE.replace(':id', id)}`,
    DELETE: (id: string) => `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.DELETE.replace(':id', id)}`,
    TEST: (id: string) => `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.TEST.replace(':id', id)}`,
    SEND: (id: string) => `${ROUTE_BASE_PATHS.EMAIL_CAMPAIGNS}${EMAIL_CAMPAIGN_ROUTES.SEND.replace(':id', id)}`
  },
  UNSUBSCRIBE: {
    PRODUCT_UPDATES: `${ROUTE_BASE_PATHS.UNSUBSCRIBE}${UNSUBSCRIBE_ROUTES.PRODUCT_UPDATES}`
  },
  ONBOARDING: {
    GET: `${ROUTE_BASE_PATHS.ONBOARDING}${ONBOARDING_ROUTES.GET}`,
    SUBMIT: `${ROUTE_BASE_PATHS.ONBOARDING}${ONBOARDING_ROUTES.SUBMIT}`,
    SKIP: `${ROUTE_BASE_PATHS.ONBOARDING}${ONBOARDING_ROUTES.SKIP}`,
    DISMISS_GUIDE: `${ROUTE_BASE_PATHS.ONBOARDING}${ONBOARDING_ROUTES.DISMISS_GUIDE}`,
    PLACEMENT: `${ROUTE_BASE_PATHS.ONBOARDING}${ONBOARDING_ROUTES.PLACEMENT}`
  },
  TODAY: {
    GET: `${ROUTE_BASE_PATHS.TODAY}${TODAY_ROUTES.GET}`
  },
  LEAGUES: {
    GET: `${ROUTE_BASE_PATHS.LEAGUES}${LEAGUE_ROUTES.GET}`
  },
  CROSSWORD: {
    GET: `${ROUTE_BASE_PATHS.CROSSWORD}${CROSSWORD_ROUTES.GET}`,
    RESULT: `${ROUTE_BASE_PATHS.CROSSWORD}${CROSSWORD_ROUTES.RESULT}`
  },
  SPEAK: {
    LIST: ROUTE_BASE_PATHS.SPEAK,
    GET_BY_CODE: (code: string) => `${ROUTE_BASE_PATHS.SPEAK}/${encodeURIComponent(code)}`,
    COMPLETE: (code: string) => `${ROUTE_BASE_PATHS.SPEAK}/${encodeURIComponent(code)}/complete`,
    MISS: (code: string, index: number) => `${ROUTE_BASE_PATHS.SPEAK}/${encodeURIComponent(code)}/steps/${index}/miss`
  },
  STUDY: {
    DECKS: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.DECKS}`,
    QUEUE: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.QUEUE}`,
    LESSON_SEEN: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.LESSON_SEEN}`,
    CELEBRATION_SEEN: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.CELEBRATION_SEEN}`,
    SAVE_WORD: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.SAVE_WORD}`,
    WORD_STATUSES: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.WORD_STATUSES}`,
    WORD_STATUS: (wordId: string) => `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.WORD_STATUS.replace(':wordId', encodeURIComponent(wordId))}`,
    DUE: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.DUE}`,
    COURSE: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.COURSE}`,
    BUNDLE: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.BUNDLE}`,
    ANSWER: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.ANSWER}`,
    UNDO: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.UNDO}`,
    SESSION_START: `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.SESSION_START}`,
    SESSION_END: (id: string) => `${ROUTE_BASE_PATHS.STUDY}${STUDY_ROUTES.SESSION_END.replace(':id', id)}`
  },

  SYNC: {
    MUTATIONS: `${ROUTE_BASE_PATHS.SYNC}${SYNC_ROUTES.MUTATIONS}`,
    STATE: `${ROUTE_BASE_PATHS.SYNC}${SYNC_ROUTES.STATE}`
  },

  PROGRESS: {
    SUMMARY: ROUTE_BASE_PATHS.PROGRESS,
    DAILY: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.DAILY}`,
    STREAK: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.STREAK}`,
    FORECAST: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.FORECAST}`,
    READINESS: (levelCode: string) =>
      `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.READINESS.replace(':levelCode', levelCode)}`,
    KNOWN_KANJI: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.KNOWN_KANJI}`,
    ACHIEVEMENTS: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.ACHIEVEMENTS}`,
    ACHIEVEMENTS_SEEN: `${ROUTE_BASE_PATHS.PROGRESS}${PROGRESS_ROUTES.ACHIEVEMENTS_SEEN}`
  },

  DICTIONARY: {
    SEARCH: `${ROUTE_BASE_PATHS.DICTIONARY}${DICTIONARY_ROUTES.SEARCH}`
  },

  NOTIFICATIONS: {
    SUBSCRIBE: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.SUBSCRIBE}`,
    VAPID_KEY: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.VAPID_KEY}`,
    PREFERENCES: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.PREFERENCES}`,
    RUN_REMINDERS: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.RUN_REMINDERS}`,
    TIMEZONE: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.TIMEZONE}`,
    DEVICES: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.DEVICES}`,
    DEVICE: (id: string) => `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.DEVICE.replace(':id', id)}`,
    TEST: `${ROUTE_BASE_PATHS.NOTIFICATIONS}${NOTIFICATION_ROUTES.TEST}`
  },

  MNEMONICS: {
    CREATE: ROUTE_BASE_PATHS.MNEMONICS,
    FOR_KANJI: (character: string) =>
      `${ROUTE_BASE_PATHS.MNEMONICS}${MNEMONIC_ROUTES.FOR_KANJI.replace(':character', encodeURIComponent(character))}`,
    FOR_WORD: (wordId: string) =>
      `${ROUTE_BASE_PATHS.MNEMONICS}${MNEMONIC_ROUTES.FOR_WORD.replace(':wordId', wordId)}`
  },

  REVIEW_QUEUE: {
    LIST: ROUTE_BASE_PATHS.REVIEW_QUEUE,
    GET_BY_ID: (id: string) => `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.GET_BY_ID.replace(':id', id)}`,
    CLAIM: (id: string) => `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.CLAIM.replace(':id', id)}`,
    BULK_APPROVE: `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.BULK_APPROVE}`,
    BULK_REJECT: `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.BULK_REJECT}`,
    APPROVE: (id: string) => `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.APPROVE.replace(':id', id)}`,
    REJECT: (id: string) => `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.REJECT.replace(':id', id)}`,
    REMOVE_PARTICLE_QUESTION: (id: string) => `${ROUTE_BASE_PATHS.REVIEW_QUEUE}${REVIEW_QUEUE_ROUTES.REMOVE_PARTICLE_QUESTION.replace(':id', id)}`
  },

  AUDIO: {
    STATUS: `${ROUTE_BASE_PATHS.AUDIO}${AUDIO_ROUTES.STATUS}`
  },

  INVITES: {
    SIGNUP_MODE: `${ROUTE_BASE_PATHS.INVITES}${INVITE_ROUTES.SIGNUP_MODE}`,
    RESERVE: `${ROUTE_BASE_PATHS.INVITES}${INVITE_ROUTES.RESERVE}`,
    LIST: ROUTE_BASE_PATHS.INVITES,
    CREATE: ROUTE_BASE_PATHS.INVITES,
    REVOKE: (id: string) => `${ROUTE_BASE_PATHS.INVITES}${INVITE_ROUTES.REVOKE.replace(':id', id)}`
  },

  UPLOADS: {
    IMAGEKIT_AUTH: `${ROUTE_BASE_PATHS.UPLOADS}${UPLOAD_ROUTES.IMAGEKIT_AUTH}`
  },

  ADMIN: {
    DASHBOARD: `${ROUTE_BASE_PATHS.ADMIN}${ADMIN_ROUTES.DASHBOARD}`
  }
} as const

/**
 * How a writing-system lesson's slug begins.
 *
 * Shared because both sides test for it: the service dispatches on it and the
 * list suppresses the "short" marker for it. Two copies of a magic string is
 * one copy too many.
 */
export const KANA_LESSON_PREFIX = 'kana-'
