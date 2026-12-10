import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'

import { useOutOfView } from './use-out-of-view'

/** The observers created, so a test can say what scrolled where. */
const observers: FakeObserver[] = []

class FakeObserver {
  observed: Element[] = []
  disconnected = false
  callback: IntersectionObserverCallback
  options: IntersectionObserverInit
  constructor(callback: IntersectionObserverCallback, options: IntersectionObserverInit = {}) {
    this.callback = callback
    this.options = options
    observers.push(this)
  }

  observe(el: Element) {
    this.observed.push(el)
  }

  disconnect() {
    this.disconnected = true
  }

  /** Report the target as in sight or not. */
  report(isIntersecting: boolean) {
    this.callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver)
  }
}

let outOfView: ReturnType<typeof useOutOfView>['outOfView']

const Page = defineComponent({
  props: { showCard: { type: Boolean, default: true } },
  setup(props) {
    const header = ref<HTMLElement | null>(null)
    const card = ref<HTMLElement | null>(null)
    outOfView = useOutOfView(card, header).outOfView
    return () => h('div', [
      h('header', { ref: header }),
      props.showCard ? h('a', { ref: card }) : null
    ])
  }
})

beforeEach(() => {
  observers.length = 0
  vi.stubGlobal('IntersectionObserver', FakeObserver)
  // jsdom lays nothing out, so give the pinned header a height to measure.
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(96)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('useOutOfView', () => {
  it('starts in view, so nothing flashes up before the first measurement', () => {
    mount(Page)
    expect(outOfView.value).toBe(false)
  })

  it('turns true once the target scrolls out of sight, and back when it returns', async () => {
    mount(Page)
    await nextTick()
    observers[0]!.report(false)
    expect(outOfView.value).toBe(true)
    observers[0]!.report(true)
    expect(outOfView.value).toBe(false)
  })

  it('treats the area under the pinned header as out of sight', async () => {
    mount(Page)
    await nextTick()
    expect(observers[0]!.options.rootMargin).toBe('-96px 0px 0px 0px')
  })

  it('waits for a target that renders later, and watches it once it does', async () => {
    const wrapper = mount(Page, { props: { showCard: false } })
    expect(observers).toHaveLength(0)
    await wrapper.setProps({ showCard: true })
    await nextTick()
    expect(observers).toHaveLength(1)
    expect(observers[0]!.observed).toHaveLength(1)
  })

  it('stops watching when the page goes', async () => {
    const wrapper = mount(Page)
    await nextTick()
    wrapper.unmount()
    expect(observers[0]!.disconnected).toBe(true)
  })
})
