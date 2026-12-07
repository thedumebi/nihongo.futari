<script setup lang="ts">
import { Flower2 } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed } from 'vue'

/**
 * This week, Sunday to Saturday as the leagues run, with a flower on every
 * day the streak covers and the days still to come left blank to fill in.
 *
 * Worked out from the streak itself: a streak of n days ending today (or
 * yesterday, before today's study) covers the n days before it, so the week
 * needs nothing fetched. Shared by the moment after a session and the
 * streak page, so the two weeks always agree.
 */
interface Props {
  streak: number
  /** The learner's study day, as the server reckons it; the device's date otherwise. */
  today?: string
  /** Whether today is already part of the streak. Before today's study it ends yesterday. */
  includesToday?: boolean
  /** Drawn on the dark streak card rather than the page. */
  inverse?: boolean
  /** The flower on today grows in, for the moment the streak was kept. */
  bloom?: boolean
}

const props = withDefaults(defineProps<Props>(), { today: undefined, includesToday: true, inverse: false, bloom: false })

// ============ Computed Properties ============
const week = computed(() => {
  const today = (props.today ? DateTime.fromISO(props.today) : DateTime.local()).startOf('day')
  // Luxon numbers Monday 1 to Sunday 7, so a Sunday steps back 0 days.
  const sunday = today.minus({ days: today.weekday % 7 })
  const first = props.includesToday ? 0 : 1
  return Array.from({ length: 7 }, (_, i) => {
    const d = sunday.plus({ days: i })
    const back = Math.round(today.diff(d, 'days').days)
    return {
      label: d.toFormat('ccccc'),
      kept: back >= first && back < props.streak + first,
      today: back === 0,
      future: back < 0
    }
  })
})
</script>

<template>
  <div class="flex justify-center gap-3">
    <div v-for="(d, i) in week" :key="i" class="flex flex-col items-center gap-1.5">
      <span
        class="text-xs font-semibold"
        :class="inverse
          ? (d.today ? 'text-[var(--btn-text)]' : 'text-[var(--btn-text)] opacity-60')
          : (d.today ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)]')"
      >{{ d.label }}</span>
      <span
        class="flex h-9 w-9 items-center justify-center rounded-full"
        :class="[
          d.today && !d.kept ? 'border-2 border-dashed' : '',
          inverse ? 'border-[var(--btn-text)]' : 'border-[var(--color-streak)]',
        ]"
      >
        <Flower2
          class="h-7 w-7"
          :class="[
            d.kept ? 'text-[var(--color-streak)]' : (inverse ? 'text-[var(--btn-text)] opacity-25' : 'text-[var(--color-border)]'),
            d.today && bloom ? 'bloom' : '',
          ]"
          :fill="d.kept ? 'color-mix(in srgb, var(--color-streak) 30%, transparent)' : 'none'"
          :stroke-width="2"
        />
      </span>
    </div>
  </div>
</template>

<style scoped>
.bloom {
  animation: bloom 700ms cubic-bezier(0.2, 1.4, 0.4, 1) 200ms both;
}

@keyframes bloom {
  from {
    transform: scale(0.3) rotate(-90deg);
    opacity: 0;
  }
  to {
    transform: scale(1) rotate(0);
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bloom {
    animation: none;
  }
}
</style>
