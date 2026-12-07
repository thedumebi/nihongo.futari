import type { Component } from 'vue'

import { CircleUserRound, House, MessagesSquare, Shield, Sparkles } from 'lucide-vue-next'

import { ROUTES } from './index'

/**
 * The five places the app is organised around, in the tab bar's order.
 *
 * Every page belongs to one of them, by path prefix, so the tab stays lit on a
 * page inside it: a game is Practice, a lesson is Home, the streak is Profile.
 * A page that matches none (the dictionary from a word link, say) lights none.
 */
export const TABS: ReadonlyArray<{
  key: 'home' | 'practice' | 'dialogue' | 'leagues' | 'profile'
  label: string
  to: string
  icon: Component
  /** Paths that live inside this tab. The tab's own path is always one. */
  owns: readonly string[]
}> = [
  {
    key: 'home',
    label: 'Home',
    to: ROUTES.TODAY,
    icon: House,
    owns: ['/today', '/course', '/lessons', '/welcome', '/checkpoint', '/challenges']
  },
  {
    key: 'practice',
    label: 'Practice',
    to: ROUTES.PRACTICE,
    icon: Sparkles,
    owns: ['/practice', '/due', '/study', '/recall', '/speak', '/read', '/games', '/crossword', '/writing', '/grammar', '/dictionary', '/kanji', '/words', '/sound-series']
  },
  {
    key: 'dialogue',
    label: 'Dialogue',
    to: ROUTES.CONVERSATIONS,
    icon: MessagesSquare,
    owns: ['/conversations']
  },
  {
    key: 'leagues',
    label: 'Leagues',
    to: ROUTES.LEAGUES,
    icon: Shield,
    owns: ['/leagues', '/friends']
  },
  {
    key: 'profile',
    label: 'Profile',
    to: ROUTES.PROFILE,
    icon: CircleUserRound,
    owns: ['/profile', '/progress', '/streak', '/achievements', '/settings', '/admin', '/attribution', '/privacy']
  }
]

/** The tab a path belongs to, or null. */
export function tabFor(path: string) {
  return TABS.find(t => t.owns.some(p => path === p || path.startsWith(`${p}/`))) ?? null
}

/** A tab's own front page: no back arrow there, the tab bar is the way out. */
export function isTabRoot(path: string): boolean {
  return TABS.some(t => t.to === path)
}
