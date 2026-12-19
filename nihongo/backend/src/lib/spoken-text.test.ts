import { describe, expect, it, vi } from 'vitest'

import { VOICE_LEARNER, VOICE_OTHER } from './audio-key.js'
import { respelledVersion, spokenText } from './spoken-text.js'

// A fixed list, so these say how a listed line is treated rather than which
// lines happen to be listed.
vi.mock('./misread-lines.json', () => ({
  default: {
    'Otoya (Enhanced)': { '日本人です。': '日本じんです。', '明日は何時ですか。': '明日はなんじですか。' }
  }
}))

describe('spokenText', () => {
  it('spells 明日 as あした for either voice, wherever it falls', () => {
    expect(spokenText('明日買い物に行きます。', VOICE_OTHER)).toBe('あした買い物に行きます。')
    expect(spokenText('ではまた明日。', VOICE_LEARNER)).toBe('ではまたあした。')
  })

  it('spells out a line only for the voice that misreads it', () => {
    expect(spokenText('日本人です。', VOICE_LEARNER)).toBe('日本じんです。')
    expect(spokenText('日本人です。', VOICE_OTHER)).toBe('日本人です。')
  })

  it('applies both to a line that needs both', () => {
    expect(spokenText('明日は何時ですか。', VOICE_LEARNER)).toBe('あしたはなんじですか。')
  })

  it('leaves everything else exactly as written', () => {
    expect(spokenText('今日は月曜日です。', VOICE_LEARNER)).toBe('今日は月曜日です。')
    expect(spokenText('constructor', VOICE_LEARNER)).toBe('constructor')
  })
})

describe('respelledVersion', () => {
  it('marks only a respelled clip\'s address, so a cached old recording is not reused', () => {
    expect(respelledVersion('明日学校でね。', VOICE_OTHER)).toMatch(/^\?v=[0-9a-f]{8}$/)
    expect(respelledVersion('日本人です。', VOICE_LEARNER)).toMatch(/^\?v=[0-9a-f]{8}$/)
    expect(respelledVersion('日本人です。', VOICE_OTHER)).toBe('')
    expect(respelledVersion('学校でね。', VOICE_OTHER)).toBe('')
  })
})
