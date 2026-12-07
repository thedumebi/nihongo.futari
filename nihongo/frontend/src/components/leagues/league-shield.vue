<script setup lang="ts">
import { LEAGUE_TIERS } from '@nihongo/shared/constants'
import { Flower2, Lock, Shield } from 'lucide-vue-next'
import { computed } from 'vue'

/**
 * A league tier's badge: a shield in the tier's colour with a flower on it,
 * or a grey one with a lock for a tier not reached yet.
 */
interface Props {
  tier: number
  locked?: boolean
  /** Size in rem. */
  size?: number
}

const props = withDefaults(defineProps<Props>(), { locked: false, size: 3 })

// ============ Constants ============
/** A tier not reached yet: the theme's locked grey, so it follows dark mode. */
const LOCKED = 'var(--color-locked)'

// ============ Computed Properties ============
const colour = computed(() => props.locked ? LOCKED : LEAGUE_TIERS[props.tier]?.colour ?? LOCKED)
</script>

<template>
  <span
    class="relative inline-flex items-center justify-center"
    :style="{ width: `${size}rem`, height: `${size}rem` }"
    :aria-label="`${LEAGUE_TIERS[tier]?.name ?? ''} league${locked ? ', not reached yet' : ''}`"
  >
    <Shield class="absolute inset-0 h-full w-full" :fill="colour" :stroke="colour" :stroke-width="1.5" />
    <component
      :is="locked ? Lock : Flower2"
      class="relative text-white"
      :style="{ width: `${size * 0.38}rem`, height: `${size * 0.38}rem` }"
      :stroke-width="2.4"
    />
  </span>
</template>
