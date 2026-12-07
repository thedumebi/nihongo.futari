import type { Component } from 'vue'

import {
  Award,
  BookMarked,
  BookOpen,
  Brush,
  Check,
  CheckCheck,
  Crown,
  Flower2,
  Gem,
  GraduationCap,
  Grid3x3,
  Headphones,
  Library,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Mic,
  MicVocal,
  MountainSnow,
  PencilLine,
  PenTool,
  Puzzle,
  Scroll,
  ScrollText,
  Sparkles,
  Sprout,
  Target,
  TreeDeciduous,
  Trophy,
  Users
} from 'lucide-vue-next'

/**
 * The icon an achievement is drawn with, by the name the database stores
 * (`achievements.icon`). Every achievement has its own (seed 188), and an
 * icon the map does not know falls back to a plain award rather than to
 * nothing.
 */
export const ACHIEVEMENT_ICONS: Record<string, Component> = {
  'award': Award,
  'book-marked': BookMarked,
  'book-open': BookOpen,
  'brush': Brush,
  'check': Check,
  'check-check': CheckCheck,
  'crown': Crown,
  'flower-2': Flower2,
  'gem': Gem,
  'graduation-cap': GraduationCap,
  'grid-3x3': Grid3x3,
  'headphones': Headphones,
  'library': Library,
  'megaphone': Megaphone,
  'message-circle': MessageCircle,
  'messages-square': MessagesSquare,
  'mic': Mic,
  'mic-vocal': MicVocal,
  'mountain-snow': MountainSnow,
  'pen-tool': PenTool,
  'pencil-line': PencilLine,
  'puzzle': Puzzle,
  'scroll': Scroll,
  'scroll-text': ScrollText,
  'sparkles': Sparkles,
  'sprout': Sprout,
  'target': Target,
  'tree-deciduous': TreeDeciduous,
  'trophy': Trophy,
  'users': Users
}

/**
 * An earned badge's colours, by category: a family of achievements shares a
 * colour so it is recognised before its title is read. Theme tokens, so
 * dark mode has its own.
 */
export const ACHIEVEMENT_TINTS: Record<string, string> = {
  milestone: 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]',
  quality: 'bg-[var(--color-sun-soft)] text-[var(--color-sun)]',
  streak: 'bg-[var(--color-danger-soft)] text-[var(--color-streak)]',
  kanji: 'bg-[var(--color-cloud)] text-[var(--color-accent)]',
  lessons: 'bg-[var(--color-success-soft)] text-[var(--color-success)]',
  speaking: 'bg-[var(--color-cloud)] text-[var(--color-primary)]',
  reading: 'bg-[var(--color-cloud)] text-[var(--color-primary)]',
  games: 'bg-[var(--color-success-soft)] text-[var(--color-success)]'
}
