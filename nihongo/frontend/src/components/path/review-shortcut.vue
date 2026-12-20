<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

import { RotateCcw } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { onSyncChange, syncNoticeShowing } from '@/offline/sync'

/**
 * A round pane of glass floating just above the tab bar, on Home: the way into
 * Review once the Review card at the top has scrolled out of sight.
 *
 * The same icon the card carries, with how many reviews are waiting in a pill on
 * its corner, so it reads as that card come along. Nothing waiting, no pill. It
 * goes where the card goes. On the right, under the thumb. The sync
 * notice (offline, or answers refused) appears in the same corner, so while it
 * shows the shortcut moves up above it.
 *
 * The look (plain glass, the icon with a solid copy of itself in the checkpoint's sand
 * behind it) is `.review-shortcut` in style.css.
 */
interface Props {
  /** Whether to show it: the Review card is out of sight. */
  visible: boolean
  /** Where the Review card goes. */
  to: RouteLocationRaw
  /** Reviews waiting: the number on the corner, and in the label a screen reader gives it. */
  due: number
}

defineProps<Props>()

// ============ Reactive State ============
/** The sync notice is on screen, in the corner this sits in. */
const noticeShowing = ref(false)
let stopWatchingSync: (() => void) | undefined

// ============ Lifecycle Hooks ============
onMounted(() => {
  stopWatchingSync = onSyncChange((state) => {
    noticeShowing.value = syncNoticeShowing(state)
  })
})

onBeforeUnmount(() => stopWatchingSync?.())
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="translate-y-2 scale-90 opacity-0"
    leave-active-class="transition duration-150 ease-in"
    leave-to-class="translate-y-2 scale-90 opacity-0"
  >
    <router-link
      v-if="visible"
      :to="to"
      class="liquid-glass review-shortcut fixed right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full transition-[bottom] duration-200 active:scale-95"
      :style="{
        // Just clear of the tab bar; with no tab bar (a wide screen), off the
        // bottom edge. Higher while the sync notice sits in this corner.
        bottom: noticeShowing
          ? 'calc(var(--tab-bar-height) + 2rem)'
          : 'max(1.5rem, calc(var(--tab-bar-height) - 0.125rem))',
      }"
      :aria-label="due > 0 ? `Review, ${due} waiting` : 'Review'"
    >
      <RotateCcw class="h-6 w-6" :stroke-width="2.6" />
      <!-- The link's own label says the exact number, so this is only for the eye. -->
      <span
        v-if="due > 0"
        class="absolute -right-2 -top-2 min-w-5 rounded-full bg-[var(--color-primary)] px-1.5 text-center text-xs font-semibold leading-5 tabular-nums text-[var(--btn-text)] ring-2 ring-[var(--color-bg)]"
        aria-hidden="true"
      >{{ due > 99 ? '99+' : due }}</span>
    </router-link>
  </Transition>
</template>
