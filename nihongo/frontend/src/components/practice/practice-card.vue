<script setup lang="ts">
import JaText from '@/components/ja/ja-text.vue'

/**
 * One way to practise, as a card: what it is, a line on what it does, and a
 * small drawing to the right, so a page of them can be scanned by picture.
 */
interface Props {
  to: string
  title: string
  text: string
  art: string
  /** A count or word in a pill beside the title: "12 due", "Today". */
  badge?: string
}

withDefaults(defineProps<Props>(), { badge: undefined })
</script>

<template>
  <router-link
    :to="to"
    class="flex min-h-[7rem] items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-[0_2px_0_var(--color-border)] transition hover:border-[var(--color-primary)] active:translate-y-px"
  >
    <span class="min-w-0 flex-1">
      <span class="flex flex-wrap items-center gap-2">
        <span class="font-semibold">{{ title }}</span>
        <span
          v-if="badge"
          class="rounded-full bg-[var(--color-primary)] px-2 py-0.5 text-xs font-semibold text-[var(--btn-text)]"
        >{{ badge }}</span>
      </span>
      <span class="mt-1 block text-sm leading-snug text-[var(--color-muted)]">
        <slot><JaText :text="text" /></slot>
      </span>
    </span>
    <img :src="art" alt="" class="h-16 w-16 shrink-0 rounded-xl">
  </router-link>
</template>
