import { useLocalStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { watch } from 'vue'

import { syncStatusBar } from '@/lib/status-bar'

export const useUiStore = defineStore('ui', () => {
  // Key bumped to -v3 so the new light "A.B.M" default applies even for visitors
  // who had an older value stored. Light is the default (dark is opt-in).
  const theme = useLocalStorage<'light' | 'dark'>('nihongo-theme-v3', 'light')

  // Allow ?theme=dark|light to force a theme (deep links + headless visual
  // verification against the Canva exports).
  if (typeof location !== 'undefined') {
    const param = new URLSearchParams(location.search).get('theme')
    if (param === 'dark' || param === 'light')
      theme.value = param
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  // On start, and on every switch. The status bar strip at the top of an
  // iPhone only picks up a switch if asked to look again (lib/status-bar.ts);
  // on start it is already sampling a page in the right theme.
  watch(theme, (value, previous) => {
    if (typeof document === 'undefined')
      return
    document.documentElement.dataset.theme = value
    const color = getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim()
    syncStatusBar(color, { resample: previous !== undefined })
  }, { immediate: true })

  return { theme, toggleTheme }
})
