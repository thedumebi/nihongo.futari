<script setup lang="ts">
import { Check } from 'lucide-vue-next'

import BottomSheet from '@/components/ui/bottom-sheet.vue'
import { useLanguageStore } from '@/store/language'

/**
 * Which language you are learning: its own sheet, opened from the language
 * at the top of Home. Choosing a course within a language is the course
 * sheet's job, so the two are never the same list.
 */
interface Props {
  open: boolean
}

defineProps<Props>()

const emit = defineEmits<{ close: [] }>()

// ============ Stores ============
const lang = useLanguageStore()

// ============ Methods ============
function choose(code: string) {
  lang.select(code)
  emit('close')
}
</script>

<template>
  <BottomSheet :open="open" label="Choose a language" @close="emit('close')">
    <template #header>
      <p class="text-center text-base font-semibold">
        Language
      </p>
    </template>

    <p class="mt-2 text-[var(--color-muted)]">
      The language you are learning.
    </p>
    <ul class="mt-3 divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)]">
      <li v-for="l in lang.languages" :key="l.code">
        <button
          type="button"
          class="flex w-full items-center gap-3 p-4 text-left disabled:opacity-50"
          :aria-pressed="l.code === lang.code"
          :disabled="l.itemCount === 0"
          @click="choose(l.code)"
        >
          <span class="min-w-0 flex-1">
            <span class="block text-lg font-semibold" :lang="l.code" style="font-family: var(--font-jp)">{{ l.nativeName }}</span>
            <span class="block text-sm text-[var(--color-muted)]">{{ l.itemCount === 0 ? `${l.name} · coming soon` : l.name }}</span>
          </span>
          <span
            class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2"
            :class="l.code === lang.code ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--btn-text)]' : 'border-[var(--color-border)]'"
          >
            <Check v-if="l.code === lang.code" class="h-4 w-4" :stroke-width="3" />
          </span>
        </button>
      </li>
    </ul>
    <p v-if="!lang.hasChoice" class="mt-4 text-sm text-[var(--color-muted)]">
      More languages are on the way.
    </p>
  </BottomSheet>
</template>
