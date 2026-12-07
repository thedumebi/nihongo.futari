<script setup lang="ts">
/**
 * A settings row with a switch on the right: a title, a line of explanation,
 * and an on/off a thumb can reach. The whole row toggles.
 */
interface Props {
  title: string
  text?: string
  disabled?: boolean
}

withDefaults(defineProps<Props>(), { text: '', disabled: false })

const on = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="flex cursor-pointer items-center gap-4 p-4" :class="disabled ? 'cursor-not-allowed opacity-60' : ''">
    <span class="min-w-0 flex-1">
      <span class="block font-semibold">{{ title }}</span>
      <span v-if="text" class="mt-0.5 block text-sm text-[var(--color-muted)]">{{ text }}</span>
    </span>
    <input
      v-model="on"
      type="checkbox"
      role="switch"
      class="peer sr-only"
      :disabled="disabled"
    >
    <span
      class="relative h-7 w-12 shrink-0 rounded-full transition peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-primary)]"
      :class="on ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]'"
      aria-hidden="true"
    >
      <span
        class="absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-[var(--color-card)] shadow transition-transform"
        :class="on ? 'translate-x-5' : ''"
      />
    </span>
  </label>
</template>
