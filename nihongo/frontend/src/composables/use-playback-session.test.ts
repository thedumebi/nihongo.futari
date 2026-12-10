import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'

import { usePlaybackSession } from './use-playback-session'

const Player = defineComponent({
  setup() {
    usePlaybackSession()
    return () => h('div')
  }
})

function withAudioSession(type: string) {
  const audioSession = { type }
  Object.defineProperty(navigator, 'audioSession', { value: audioSession, configurable: true })
  return audioSession
}

afterEach(() => {
  Reflect.deleteProperty(navigator, 'audioSession')
})

describe('usePlaybackSession', () => {
  it('asks for a playback session while mounted', () => {
    const audioSession = withAudioSession('auto')
    mount(Player)
    expect(audioSession.type).toBe('playback')
  })

  it('restores the earlier session type on unmount', () => {
    const audioSession = withAudioSession('ambient')
    const wrapper = mount(Player)
    wrapper.unmount()
    expect(audioSession.type).toBe('ambient')
  })

  it('mounts quietly where the browser has no audio session', () => {
    const wrapper = mount(Player)
    expect(wrapper.html()).toBe('<div></div>')
  })
})
