<script setup lang="ts">
import { ChevronLeft, X } from 'lucide-vue-next'
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { markAchievementsSeen } from '@/api/progress'
import SyncStatus from '@/components/layout/sync-status.vue'
import ThemeToggle from '@/components/ui/theme-toggle.vue'
import { useToast } from '@/composables/use-toast'
import { ROUTES } from '@/constants'
import { SITE_MARK, SITE_NAME } from '@/constants/site'
import { isTabRoot, tabFor, TABS } from '@/constants/tabs'
import { applyBadge } from '@/offline/push-message'
import { useAuthStore } from '@/store/auth'
import { useLanguageStore } from '@/store/language'
import { useTodayStore } from '@/store/today'

/**
 * The frame every page sits in.
 *
 * Five tabs, as a study app on a phone is laid out: Home (the course path),
 * Practice, Dialogue, Leagues and Profile. On a phone they are a bar along the
 * bottom, under the thumb; from `lg` up they are a sidebar on the left.
 *
 * A tab's own front page has no header: the tab bar is the way around. A page
 * inside a tab gets a slim bar with a back arrow. A session (a lesson, a
 * review, a game) is `immersive`: no tab bar, just a close button, so nothing
 * competes with the question.
 */
interface Props {
  /** A session: no tabs, a close button instead of back. */
  immersive?: boolean
  /** Where back (or close) goes when there is no history to go back through. */
  backTo?: string
  /** A title for the slim bar on an inner page. */
  title?: string
  /** No top bar at all: the page draws its own. */
  bare?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  immersive: false,
  backTo: undefined,
  title: undefined,
  bare: false
})

// ============ Stores ============
const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const lang = useLanguageStore()
const todayStore = useTodayStore()
const toast = useToast()

// ============ Computed Properties ============
const activeTab = computed(() => tabFor(route.path))
const showTabs = computed(() => auth.isAuthenticated && !props.immersive)
const showTopBar = computed(() => auth.isAuthenticated && !props.bare && !isTabRoot(route.path))
/** Reviews waiting, as a dot on Practice where they are done; friend requests on Profile, where Friends is. */
const due = computed(() => todayStore.today?.due ?? 0)
const friendRequests = computed(() => todayStore.today?.friendRequests ?? 0)
/**
 * What the app icon should show: the same number as the dot on Practice.
 * Undefined until Today has answered, where 0 would wrongly clear a badge a
 * reminder set. Signing out clears it (store/auth.ts).
 */
const iconBadge = computed(() => (auth.isAuthenticated ? todayStore.today?.due : undefined))

function badgeFor(key: string): number {
  if (key === 'practice')
    return due.value
  if (key === 'profile')
    return friendRequests.value
  return 0
}

// ============ Watchers ============
/**
 * An achievement unlocked since last time: said once, wherever the learner
 * happens to be, then marked seen so it is never said again.
 */
watch(() => todayStore.today?.unseenAchievements, (unseen) => {
  if (!unseen || unseen.length === 0)
    return
  const [first, ...rest] = unseen
  toast.success(rest.length === 0
    ? `Achievement unlocked: ${first!.title}. ${first!.description}`
    : `${unseen.length} achievements unlocked: ${unseen.map(a => a.title).join(', ')}`, 6000)
  void markAchievementsSeen(unseen.map(a => a.code)).catch(() => {})
  todayStore.today!.unseenAchievements = []
})

/** Keep the app icon in step, so a badge a reminder set does not linger after the reviews are done. */
watch(iconBadge, (count) => {
  if (count !== undefined)
    void applyBadge(navigator, count)
}, { immediate: true })

watch(() => route.fullPath, () => {
  // The WINDOW scrolls, not <main>, so a new page starts at the top only if
  // the window is told to.
  window.scrollTo({ top: 0 })
  // Coming back from a session should move the badge and the streak.
  if (auth.isAuthenticated)
    void todayStore.refresh(lang.code)
})

// ============ Lifecycle Hooks ============
onMounted(() => {
  void lang.load()
  if (auth.isAuthenticated)
    void todayStore.refresh(lang.code)
})

// ============ Methods ============
/** Back through history when there is some, otherwise up to the tab. */
function goBack() {
  const fallback = props.backTo ?? activeTab.value?.to ?? ROUTES.TODAY
  if (window.history.state?.back)
    router.back()
  else
    void router.push(fallback)
}
</script>

<template>
  <div
    class="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]"
    :class="showTabs ? 'tabbed lg:pl-60' : ''"
  >
    <!-- Desktop: the tabs as a sidebar. -->
    <aside
      v-if="showTabs"
      class="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-6 lg:flex"
    >
      <router-link :to="ROUTES.TODAY" class="mb-8 flex items-baseline gap-1.5 px-3 text-2xl font-bold">
        <span class="text-[var(--color-primary)]" style="font-family: var(--font-jp)">{{ SITE_MARK }}</span>
        <span>{{ SITE_NAME }}</span>
      </router-link>
      <nav class="flex flex-col gap-1" aria-label="Main">
        <router-link
          v-for="tab in TABS"
          :key="tab.key"
          :to="tab.to"
          class="flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition"
          :class="activeTab?.key === tab.key
            ? 'bg-[var(--color-cloud)] text-[var(--color-primary)]'
            : 'text-[var(--color-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]'"
        >
          <component :is="tab.icon" class="h-5 w-5" :stroke-width="activeTab?.key === tab.key ? 2.4 : 1.8" />
          {{ tab.label }}
          <span
            v-if="badgeFor(tab.key) > 0"
            class="ml-auto rounded-full bg-[var(--color-primary)] px-1.5 text-xs font-semibold leading-5 text-[var(--btn-text)]"
          >{{ badgeFor(tab.key) }}</span>
        </router-link>
      </nav>
      <div class="mt-auto flex items-center justify-between px-3">
        <SyncStatus />
        <ThemeToggle />
      </div>
    </aside>

    <!-- An inner page: back (or close, in a session), and a title. -->
    <header
      v-if="showTopBar"
      class="sticky top-0 z-20 bg-[var(--color-bg)]/95 backdrop-blur-sm"
    >
      <div class="mx-auto flex h-14 max-w-3xl items-center gap-2 px-2">
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-text)] transition hover:bg-[var(--color-surface)]"
          :aria-label="immersive ? 'Close' : 'Back'"
          @click="goBack"
        >
          <component :is="immersive ? X : ChevronLeft" class="h-6 w-6" :stroke-width="1.8" />
        </button>
        <p v-if="title" class="flex-1 truncate pr-12 text-center text-base font-semibold">
          {{ title }}
        </p>
        <!-- A session can put its progress here, between close and its own controls. -->
        <div v-else class="flex min-w-0 flex-1 items-center px-1">
          <slot name="bar-center" />
        </div>
        <slot name="bar-end" />
        <SyncStatus v-if="!showTabs" />
      </div>
    </header>

    <!-- Signed out: the name, and a way in. -->
    <header v-if="!auth.isAuthenticated" class="border-b border-[var(--color-border)]">
      <div class="mx-auto flex max-w-5xl items-center px-6 py-4">
        <router-link :to="ROUTES.HOME" class="flex items-baseline gap-1.5 text-xl font-bold">
          <span class="text-[var(--color-primary)]" style="font-family: var(--font-jp)">{{ SITE_MARK }}</span>
          <span>{{ SITE_NAME }}</span>
        </router-link>
        <router-link :to="ROUTES.LOGIN" class="btn btn-primary ml-auto">
          Sign in
        </router-link>
      </div>
    </header>

    <main class="flex-1 pb-[var(--tab-bar-height)]">
      <slot />
    </main>

    <!-- Signed out: the attribution the data licences ask for. Signed in, it
         lives under Profile → Settings. -->
    <footer v-if="!auth.isAuthenticated" class="border-t border-[var(--color-border)]">
      <div class="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-2 px-6 py-6 text-sm text-[var(--color-muted)]">
        <router-link :to="ROUTES.ATTRIBUTION" class="underline underline-offset-4">
          Data sources &amp; licences
        </router-link>
        <router-link :to="ROUTES.PRIVACY" class="underline underline-offset-4">
          About &amp; privacy
        </router-link>
      </div>
    </footer>

    <!-- Phone: offline, or answers the server refused. The pill draws nothing
         while all is well, and has no header to sit in on a tab's front page,
         so it floats just above the tab bar. -->
    <div
      v-if="showTabs"
      class="pointer-events-none fixed right-6 bottom-[var(--tab-bar-height)] z-30 lg:hidden"
    >
      <div class="pointer-events-auto rounded-full bg-[var(--color-bg)]">
        <SyncStatus />
      </div>
    </div>

    <!-- Phone: the tabs along the bottom, under the thumb, as a pane of glass
         floating over the page rather than a shelf across it. The page scrolls
         on underneath and shows through, blurred. -->
    <nav
      v-if="showTabs"
      class="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:hidden"
      aria-label="Main"
    >
      <div class="liquid-glass pointer-events-auto mx-auto flex max-w-xl gap-1 rounded-full p-1.5">
        <router-link
          v-for="tab in TABS"
          :key="tab.key"
          :to="tab.to"
          class="relative flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[0.625rem] leading-tight transition-colors duration-200"
          :class="activeTab?.key === tab.key ? 'liquid-glass-pill font-semibold text-[var(--color-text)]' : 'liquid-glass-idle'"
          :aria-current="activeTab?.key === tab.key ? 'page' : undefined"
        >
          <component :is="tab.icon" class="h-5 w-5" :stroke-width="activeTab?.key === tab.key ? 2.4 : 1.6" />
          {{ tab.label }}
          <template v-if="badgeFor(tab.key) > 0">
            <span
              class="absolute left-1/2 top-1 ml-2 h-2.5 w-2.5 rounded-full bg-[var(--color-primary)] ring-2 ring-[var(--color-bg)]"
              aria-hidden="true"
            />
            <span class="sr-only">, {{ badgeFor(tab.key) }} waiting</span>
          </template>
        </router-link>
      </div>
    </nav>
  </div>
</template>
