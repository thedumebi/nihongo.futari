import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'

import ReviewShortcut from './review-shortcut.vue'

vi.mock('@/offline/sync', () => ({
  onSyncChange: () => () => {},
  syncNoticeShowing: () => false
}))

function shortcut(due: number) {
  return mount(ReviewShortcut, {
    props: { visible: true, to: '/review', due },
    global: { stubs: { RouterLink: { template: '<a><slot /></a>' } } }
  }).find('a')
}

describe('review shortcut', () => {
  it('shows how many reviews are waiting', () => {
    const link = shortcut(12)
    expect(link.text()).toBe('12')
    expect(link.attributes('aria-label')).toBe('Review, 12 waiting')
  })

  it('shows no number when nothing is waiting', () => {
    const link = shortcut(0)
    expect(link.text()).toBe('')
    expect(link.attributes('aria-label')).toBe('Review')
  })

  it('caps what it shows at 99+, and still says the exact number aloud', () => {
    expect(shortcut(99).text()).toBe('99')
    const link = shortcut(140)
    expect(link.text()).toBe('99+')
    expect(link.attributes('aria-label')).toBe('Review, 140 waiting')
  })
})
