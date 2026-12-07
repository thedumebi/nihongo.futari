<script setup lang="ts">
import { Flower2 } from 'lucide-vue-next'
import { DateTime } from 'luxon'
import { computed } from 'vue'

/**
 * The first thing done today, said: "You are on a 3-day streak", over the
 * week so far with a flower on every day that counted.
 *
 * Shown once a day, straight after the session that kept the streak, because
 * that is when it means something.
 */
interface Props {
  streak: number
}

const props = defineProps<Props>()

const emit = defineEmits<{ continue: [] }>()

// ============ Computed Properties ============
/**
 * The whole week, Sunday to Saturday as the leagues run: each day so far
 * marked if it falls inside the streak, the days still to come left blank to
 * fill in.
 */
const week = computed(() => {
  const today = DateTime.local().startOf('day')
  // Luxon numbers Monday 1 to Sunday 7, so a Sunday steps back 0 days.
  const sunday = today.minus({ days: today.weekday % 7 })
  return Array.from({ length: 7 }, (_, i) => {
    const d = sunday.plus({ days: i })
    const back = Math.round(today.diff(d, 'days').days)
    return { label: d.toFormat('ccccc'), kept: back >= 0 && back < props.streak, today: back === 0 }
  })
})
</script>

<template>
  <div class="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-xl flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
    <div class="flex flex-1 flex-col items-center justify-center text-center">
      <div class="flex gap-4">
        <div v-for="(d, i) in week" :key="i" class="flex flex-col items-center gap-2">
          <span class="text-sm font-semibold" :class="d.today ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)]'">{{ d.label }}</span>
          <Flower2
            class="h-8 w-8"
            :class="[d.kept ? 'text-[var(--color-streak)]' : 'text-[var(--color-border)]', d.today ? 'bloom' : '']"
            :fill="d.kept ? 'color-mix(in srgb, var(--color-streak) 25%, transparent)' : 'none'"
            :stroke-width="2"
          />
        </div>
      </div>
      <h1 class="mt-10 text-2xl font-bold">
        You are on a {{ streak }}-day streak
      </h1>
      <p class="mx-auto mt-4 max-w-sm text-[var(--color-muted)]">
        Extend your streak by studying every day: lessons, reviews, conversations and games all count.
      </p>
    </div>
    <button type="button" class="btn btn-primary w-full" @click="emit('continue')">
      Continue
    </button>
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
