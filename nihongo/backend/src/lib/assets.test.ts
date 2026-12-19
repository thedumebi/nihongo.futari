import { describe, expect, it, vi } from 'vitest'

import { dialogueLineAudio, readingLineAudio, speakAnswerAudio, speakSay, withDialogueAudio } from './assets.js'
import { dialogueAudioPath, speakAudioPath, VOICE_LEARNER, VOICE_OTHER } from './audio-key.js'

vi.mock('@nihongo/shared/env', () => ({ default: { R2_PUBLIC_BASE_URL: 'https://media.test', NODE_ENV: 'test' } }))
vi.mock('./misread-lines.json', () => ({
  default: {
    'Kyoko (Enhanced)': { '何ですか。': 'なんですか。' },
    'Otoya (Enhanced)': { '日本人です。': '日本じんです。' }
  }
}))

describe('withDialogueAudio', () => {
  const card = {
    kind: 'dialogue',
    turns: [
      { index: 0, speaker: 'other', text: 'お国はどちらですか。', audio: '/audio/dialogues/dlg-x-t0.m4a', replies: [] },
      {
        index: 1,
        speaker: 'learner',
        text: '日本人です。',
        audio: '/audio/dialogues/dlg-x-t1.m4a',
        replies: [{ id: 'r0', text: '学生です。', audio: '/audio/dialogues/dlg-x-t1-r0.m4a' }]
      }
    ]
  }

  it('names each clip for its line and speaker, not the stored row id', () => {
    const turns = withDialogueAudio(card).turns as { audio: string, replies: { id: string, audio: string }[] }[]
    expect(turns[0]!.audio.endsWith(dialogueAudioPath('お国はどちらですか。', VOICE_OTHER))).toBe(true)
    expect(turns[1]!.replies[0]!.audio.endsWith(dialogueAudioPath('学生です。', VOICE_LEARNER))).toBe(true)
    expect(turns[1]!.replies[0]!.id).toBe('r0')
    expect(JSON.stringify(turns)).not.toContain('dlg-x')
  })

  it('marks a line spelled out for its voice, so the old recording is not replayed', () => {
    const turns = withDialogueAudio(card).turns as { audio: string }[]
    expect(turns[1]!.audio).toBe(dialogueLineAudio('日本人です。', 'learner'))
    expect(turns[1]!.audio).toMatch(/\.m4a\?v=[0-9a-f]{8}$/)
  })

  it('leaves any other prompt alone', () => {
    const cloze = { kind: 'cloze', text: '何ですか。' }
    expect(withDialogueAudio(cloze)).toBe(cloze)
  })
})

describe('readingLineAudio', () => {
  it('marks a misread line of a speech and leaves the rest plain', () => {
    expect(readingLineAudio('何ですか。')).toMatch(/^https:\/\/media\.test\/audio\/readings\/.+\.m4a\?v=[0-9a-f]{8}$/)
    expect(readingLineAudio('水です。')).toMatch(/\.m4a$/)
  })
})

describe('speak clips', () => {
  it('carry the mark in an answer and in the Japanese inside a teacher line alike', () => {
    expect(speakAnswerAudio('何ですか。')).toMatch(/\.m4a\?v=[0-9a-f]{8}$/)
    const japanese = speakSay('Say {何ですか。} now.', 1).find(s => s.lang === 'ja')
    expect(japanese?.audio).toBe(speakAnswerAudio('何ですか。'))
  })

  it('leave a line the voice reads correctly at its plain address', () => {
    expect(speakAnswerAudio('水です。').endsWith(speakAudioPath('水です。', VOICE_OTHER))).toBe(true)
  })
})
