import { createRouter, createWebHistory } from 'vue-router'

import { ROUTES } from '@/constants'
import { useAuthStore } from '@/store/auth'
import { useOnboardingStore } from '@/store/onboarding'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(_to, _from, saved) {
    return saved ?? { top: 0 }
  },
  routes: [
    {
      path: ROUTES.HOME,
      name: 'home',
      component: () => import('@/views/home.vue')
    },
    {
      path: ROUTES.TODAY,
      name: 'today',
      component: () => import('@/views/today.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.WELCOME,
      name: 'welcome',
      component: () => import('@/views/welcome.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.STUDY,
      name: 'study',
      component: () => import('@/views/study.vue'),
      meta: { requiresAuth: true }
    },
    {
      // One sign-in for everyone. `admin` is a role on an ordinary account,
      // not a separate door — so there is deliberately no /admin/login.
      path: ROUTES.LOGIN,
      name: 'login',
      component: () => import('@/views/login.vue')
    },
    {
      path: ROUTES.SIGNUP,
      name: 'signup',
      component: () => import('@/views/signup.vue')
    },
    {
      path: ROUTES.CONVERSATIONS,
      name: 'conversations',
      component: () => import('@/views/conversations.vue'),
      meta: { requiresAuth: true }
    },
    {
      // Literal, for the reason spelled out on the kanji route below: the
      // builder encodes its argument, so ':code' becomes '%3Acode' and the
      // route matches nothing.
      path: '/conversations/:code',
      name: 'conversation-detail',
      component: () => import('@/views/conversation-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.READ,
      name: 'readings',
      component: () => import('@/views/readings.vue'),
      meta: { requiresAuth: true }
    },
    {
      // Literal, like the conversation route above: the builder would encode
      // ':code' and the route would match nothing.
      path: '/read/:code',
      name: 'reading-detail',
      component: () => import('@/views/reading-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.SPEAK,
      name: 'speak',
      component: () => import('@/views/speak.vue'),
      meta: { requiresAuth: true }
    },
    {
      // Literal for the same reason as the routes above.
      path: '/speak/:code',
      name: 'speak-session',
      component: () => import('@/views/speak-session.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.RECALL,
      name: 'recall',
      component: () => import('@/views/recall.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAMES,
      name: 'games',
      component: () => import('@/views/games.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAME_LISTENING,
      name: 'listening-game',
      component: () => import('@/views/listening-game.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAME_KANJI_BUILD,
      name: 'kanji-build',
      component: () => import('@/views/kanji-build.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAME_VERB_FORMS,
      name: 'verb-forms',
      component: () => import('@/views/verb-forms-game.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAME_PARTICLES,
      name: 'particles',
      component: () => import('@/views/particles-game.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GAME_GHOST_BOSS,
      name: 'ghost-boss',
      component: () => import('@/views/ghost-boss.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.CROSSWORD,
      name: 'crossword',
      component: () => import('@/views/crossword.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.COURSE,
      name: 'course',
      component: () => import('@/views/course.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.DUE,
      name: 'due',
      component: () => import('@/views/due.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.PROGRESS,
      name: 'progress',
      component: () => import('@/views/progress.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.FRIENDS,
      name: 'friends',
      component: () => import('@/views/friends.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.PRACTICE,
      name: 'practice',
      component: () => import('@/views/practice.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.LEAGUES,
      name: 'leagues',
      component: () => import('@/views/leagues.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.PROFILE,
      name: 'profile',
      component: () => import('@/views/profile.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.CHALLENGES,
      name: 'challenges',
      component: () => import('@/views/challenges.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.CHECKPOINT,
      name: 'checkpoint',
      component: () => import('@/views/checkpoint.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.STREAK,
      name: 'streak',
      component: () => import('@/views/streak.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.ACHIEVEMENTS,
      name: 'achievements',
      component: () => import('@/views/achievements.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.ADMIN,
      name: 'admin',
      component: () => import('@/views/admin/dashboard.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      path: ROUTES.ADMIN_EMAILS,
      name: 'admin-emails',
      component: () => import('@/views/admin/emails.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      path: ROUTES.ADMIN_EMAIL_EDIT(':id'),
      name: 'admin-email-edit',
      component: () => import('@/views/admin/email-editor.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      // Public: reached from an email, signed in or not.
      path: ROUTES.UNSUBSCRIBE,
      name: 'unsubscribe',
      component: () => import('@/views/unsubscribe.vue')
    },
    {
      path: ROUTES.ADMIN_CELEBRATIONS,
      name: 'admin-celebrations',
      component: () => import('@/views/admin/celebrations.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      path: ROUTES.ADMIN_INVITES,
      name: 'admin-invites',
      component: () => import('@/views/admin/invites.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      path: ROUTES.LESSONS,
      name: 'lessons',
      component: () => import('@/views/lessons.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.LESSON_DETAIL(':slug'),
      name: 'lesson-detail',
      component: () => import('@/views/lesson-session.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GRAMMAR,
      name: 'grammar',
      component: () => import('@/views/grammar.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.GRAMMAR_DETAIL(':slug'),
      name: 'grammar-detail',
      component: () => import('@/views/grammar-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.ADMIN_REVIEW_QUEUE,
      name: 'admin-review-queue',
      component: () => import('@/views/admin/review-queue.vue'),
      meta: { requiresAuth: true, isAdmin: true }
    },
    {
      path: ROUTES.SETTINGS,
      name: 'settings',
      component: () => import('@/views/settings.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.ATTRIBUTION,
      name: 'attribution',
      // Public: a licence notice nobody can read without an account is not a
      // licence notice.
      component: () => import('@/views/attribution.vue')
    },
    {
      path: ROUTES.PRIVACY,
      name: 'privacy',
      // Public: it has to be readable before anyone signs up.
      component: () => import('@/views/privacy.vue')
    },
    {
      path: ROUTES.DICTIONARY,
      name: 'dictionary',
      component: () => import('@/views/dictionary.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.WORD_DETAIL(':id'),
      name: 'word-detail',
      component: () => import('@/views/word-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      // Literal, NOT ROUTES.KANJI_DETAIL(':character'): that builder runs
      // encodeURIComponent, which turns ':character' into '%3Acharacter' and
      // registers a path nothing can ever match. The builder is for navigating
      // TO a page, where encoding 交 is exactly what you want.
      path: '/kanji/:character',
      name: 'kanji-detail',
      component: () => import('@/views/kanji-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.WRITING,
      name: 'writing',
      component: () => import('@/views/writing.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.SOUND_SERIES,
      name: 'sound-series',
      component: () => import('@/views/sound-series.vue'),
      meta: { requiresAuth: true }
    },
    {
      // Literal for the same reason as /kanji/:character above.
      path: '/sound-series/:component',
      name: 'sound-series-detail',
      component: () => import('@/views/sound-series-detail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: ROUTES.NOT_FOUND,
      name: 'not-found',
      component: () => import('@/views/not-found.vue')
    }
  ]
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Ask on EVERY route, public ones included. This used to return early for
  // anything without `requiresAuth`, which meant the landing page never found
  // out whether you were signed in: its call to action read "Sign in" and sent
  // an already-authenticated reader to the login form. The session cookie was
  // there the whole time — nothing had asked about it.
  //
  // Cheap after the first call: the store caches the answer for the page load.
  await auth.syncSession()

  // Nobody signed in needs the login or sign-up form. Landing on one is
  // either a stale bookmark or the browser restoring a tab, and showing a
  // sign-in box to someone already signed in reads as being logged out.
  //
  // The landing page is for people who are not yet in. Signed in — the
  // installed app opens at `/` — it is Today, the one screen that says what to
  // do next, instead of a sales page and then a choice of thirteen tabs.
  if (auth.isAuthenticated && (to.name === 'login' || to.name === 'signup' || to.name === 'home'))
    return { name: 'today' }

  if (!to.meta.requiresAuth && !to.meta.isAdmin)
    return true

  // The admin surface waits for the server: a role this device remembers is
  // not enough to draw it, and offline there is no answer to draw it from
  // (the API re-checks the role on every request regardless).
  const confirmed = to.meta.isAdmin ? await auth.confirmSession() : true

  if (!auth.isAuthenticated || !auth.user)
    return { name: 'login', query: { redirect: to.fullPath } }
  if (to.meta.isAdmin && (!confirmed || !auth.isAdmin))
    return { name: 'home' }

  // A new account starts with the welcome flow, once. Someone who skipped it,
  // finished it, or had an account before it existed is never sent there.
  if (to.name !== 'welcome' && !to.meta.isAdmin && await useOnboardingStore().isPending(auth.user.id))
    return { name: 'welcome' }

  return true
})

export default router
