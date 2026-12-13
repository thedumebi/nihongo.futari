import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 22,
  title: 'Feelings too strong to hold',
  arc: 'とても is as strong as you can go. You can\'t yet say a feeling is unbearable, or that you could not stop yourself.',
  lessons: [
    {
      slug: 'te-tamaranai',
      title: '〜てたまらない',
      pattern: 'Verb て / い-adjective くて / な-adjective で + たまらない',
      category: 'expression',
      meaningShort: '"Cannot bear it": a feeling or a state past what you can stand.',
      explanation: `It is the hottest day of the summer, and you are standing in a train with no air. 暑い is true, and とても暑い is truer, but neither says how it feels. You want to say that you can hardly stand it.

You have **とても** from N5: 今日はとても暑い turns the volume up. It measures the feeling and stays outside it. **てたまらない** goes inside. たまる is "to hold out", so たまらない says "cannot hold out": the feeling is past what you can bear. Take the て-form of the adjective or verb and add たまらない: 今日は暑くてたまらない. "I cannot bear how hot it is today."

An い-adjective drops い and takes くて: 眠くてたまらない. A な-adjective takes で: 心配でたまらない. A verb takes its て-form: 気になってたまらない. たい bends like an い-adjective: 会いたくてたまらない. It is about your own body and mind, and it suits states you cannot help: heat, sleep, hunger, longing.

Now you can say how strongly you feel, and that you are near the limit.`,
      nuance: 'It describes your own feeling. For someone else, add ようだ, そうだ or らしい: 彼は、うれしくてたまらないようだ. It is spoken and written alike. The next two lessons are close twins of it.',
      buildsOn: 'n5:totemo',
      bridge: 'とても turns the volume up. てたまらない says the feeling is past bearing.',
      before: { t: '今日はとても暑い。', r: 'きょう わ とても あつい。', e: 'It is very hot today.' },
      after: { t: '今日は暑くてたまらない。', r: 'きょう わ あつくて たまらない。', e: 'It is so hot today that I cannot bear it.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: くて + たまらない', example: '暑くてたまらない' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + で + たまらない', example: '心配でたまらない' },
        { attachesTo: 'verb-te', rule: 'Verb て + たまらない', example: '気になってたまらない' }
      ],
      examples: [
        { t: '昨夜あまり寝ていないので、眠くてたまらない。', r: 'ゆうべ あまり ねて いない ので、 ねむくて たまらない。', e: 'I did not sleep much last night, so I am unbearably sleepy.' },
        { t: '朝から何も食べていないので、おなかがすいてたまらない。', r: 'あさ から なにも たべて いない ので、 おなか が すいて たまらない。', e: 'I have eaten nothing since the morning, so I am terribly hungry.' },
        { t: '合格の知らせを待っているが、結果が気になってたまらない。', r: 'ごうかく の しらせ お まって いる が、 けっか が き に なって たまらない。', e: 'I am waiting for news of whether I passed, and I cannot stop wondering about the result.' },
        { t: '国の家族に会いたくてたまらない。', r: 'くに の かぞく に あいたくて たまらない。', e: 'I long unbearably to see my family back home.' }
      ],
      mistakes: [
        { wrong: '今日の試験はとても難しくてたまらない。(you only want to say the exam was very hard)', right: '今日の試験はとても難しい。', why: 'てたまらない describes a feeling you cannot bear. A fact about the world is とても.' },
        { wrong: '私は暑いたまらない。', right: '私は暑くてたまらない。', why: 'たまらない needs the て-form before it: 暑くて.' }
      ],
      patterns: ['てたまらない', 'でたまらない']
    },
    {
      slug: 'te-shikata-ga-nai',
      title: '〜てしかたがない / 〜てしょうがない',
      pattern: 'Verb て / い-adjective くて / な-adjective で + しかたがない',
      category: 'expression',
      meaningShort: '"Cannot help it": a feeling there is nothing to be done about.',
      explanation: `You have been away from home for a year. Your family is on your mind all day. You said 会いたくてたまらない to a friend, and she nodded. Now you want a word that says nothing can be done about it.

You have **てたまらない** from the last lesson: 国の家族に会いたくてたまらない, "I cannot bear how much I long to see my family". **てしかたがない** has the same shape and almost the same strength, but it points at another thing. しかた is 仕方, "a way of doing". しかたがない is "there is no way to do anything about it". 国の家族に会いたくてしかたがない. "I long to see my family, and I cannot help it."

たまらない says "I cannot endure it". しかたがない says "I cannot do anything about it". You will not feel much difference in a sentence. In speech, しょうがない is the common form: 欲しくてしょうがない.

Now you can say that a feeling is out of your hands, in the plain words of daily life.`,
      nuance: 'The strength is about the same as てたまらない. しかたがない alone is also a phrase that means "it cannot be helped": 雨だから、しかたがない. As part of てしかたがない it joins a feeling. In speech, しょうがない is more common than しかたがない.',
      buildsOn: 'te-tamaranai',
      bridge: 'たまらない: I cannot bear it. しかたがない: I cannot do anything about it. About the same strength. しょうがない in speech.',
      before: { t: '国の家族に会いたくてたまらない。', r: 'くに の かぞく に あいたくて たまらない。', e: 'I long unbearably to see my family back home.' },
      after: { t: '国の家族に会いたくてしかたがない。', r: 'くに の かぞく に あいたくて しかたがない。', e: 'I long to see my family back home, and I cannot help it.' },
      formations: [
        { attachesTo: 'i-adj', rule: 'い-adjective: くて + しかたがない', example: 'うれしくてしかたがない' },
        { attachesTo: 'na-adj', rule: 'な-adjective stem + で + しかたがない', example: '心配でしかたがない' },
        { attachesTo: 'verb-te', rule: 'Verb て + しかたがない / しょうがない', example: '気になってしょうがない' }
      ],
      examples: [
        { t: '来週の旅行が楽しみでしかたがない。', r: 'らいしゅう の りょこう が たのしみ で しかたがない。', e: 'I am looking forward to next week\'s trip so much that I cannot help it.' },
        { t: 'あの新しい車がほしくてしょうがない。', r: 'あの あたらしい くるま が ほしくて しょうがない。', e: 'I want that new car so much that I cannot help it.' },
        { t: '忘れ物をしたような気がして、気になってしかたがない。', r: 'わすれもの お した ような き が して、 き に なって しかたがない。', e: 'I feel as if I forgot something, and it bothers me and I cannot help it.' },
        { t: '犬がかわいくてしかたがないと、きむらさんは言っている。', r: 'いぬ が かわいくて しかたがない と、 きむら さん わ いって いる。', e: 'Mr Kimura says he finds his dog irresistibly sweet.' },
        { t: '試験の結果が心配でしかたがない。', r: 'しけん の けっか が しんぱい で しかたがない。', e: 'I am so worried about the exam result that I cannot help it.' }
      ],
      mistakes: [
        { wrong: '雨だから、たまらない。(you mean it cannot be helped)', right: '雨だから、しかたがない。', why: 'Alone, しかたがない means "it cannot be helped". たまらない alone never means that: it means "unbearable" or "irresistible".' },
        { wrong: '眠いしかたがない。', right: '眠くてしかたがない。', why: 'しかたがない needs the て-form before it: 眠くて.' }
      ],
      patterns: ['てしかたがない', 'でしかたがない', 'てしょうがない', 'でしょうがない']
    },
    {
      slug: 'te-naranai',
      title: '〜てならない',
      pattern: 'Verb て / い-adjective くて / な-adjective で + ならない',
      category: 'expression',
      register: 'written',
      meaningShort: '"Cannot help feeling": a feeling that rises by itself.',
      explanation: `You are writing in your diary the night before an exam. The worry will not leave you. You want to say that it rises without your asking. しかたがない would sound like a talk with a friend. A diary wants a quieter, more written word.

You have **てしかたがない** from the last lesson: 試験の結果が心配でしかたがない. Swap しかたがない for **ならない**, and you have the written version: 試験の結果が心配でならない. "I cannot help worrying about the result." ならない is the same "it will not do" you know from なければならない. Here it says the feeling will not be held down.

It is the natural word for feelings that rise by themselves: 心配だ, 残念だ, 気になる, 思える, 感じられる. Verbs of thinking often take the られる form here, the one that says a thought comes by itself: 父の言葉が思い出されてならない, "my father's words keep coming back to me". そう思えてならない, "I cannot help thinking so".

Now you can write about feelings that come on their own, in the voice of a diary or an essay.`,
      nuance: 'てならない is a little literary. It is most at home with feelings and thoughts that rise by themselves: 心配, 残念, 不思議, 気がする, 思える, 思い出される. For a plain physical want in speech, てたまらない is the usual choice: 早く食べたくてたまらない.',
      buildsOn: 'te-shikata-ga-nai',
      bridge: 'The written version, and the natural one for feelings that rise by themselves: 心配だ, 残念だ, 思える.',
      before: { t: '試験の結果が心配でしかたがない。', r: 'しけん の けっか が しんぱい で しかたがない。', e: 'I am so worried about the exam result that I cannot help it.' },
      after: { t: '試験の結果が心配でならない。', r: 'しけん の けっか が しんぱい で ならない。', e: 'I cannot help worrying about the exam result.' },
      formations: [
        { attachesTo: 'na-adj', rule: 'な-adjective stem + で + ならない', example: '心配でならない' },
        { attachesTo: 'i-adj', rule: 'い-adjective: くて + ならない', example: 'うれしくてならない' },
        { attachesTo: 'verb-te', rule: 'Verb て + ならない', example: '気になってならない' }
      ],
      examples: [
        { t: '一人で暮らす母のことが、気がかりでならない。', r: 'ひとり で くらす はは の こと が、 きがかり で ならない。', e: 'I cannot help being anxious about my mother living alone.' },
        { t: '友だちの成功が、うれしくてならない。', r: 'ともだち の せいこう が、 うれしくて ならない。', e: 'I cannot help being happy about my friend\'s success.' },
        { t: 'この計画は、うまくいかないような気がしてならない。', r: 'この けいかく わ、 うまく いかない よう な き が して ならない。', e: 'I cannot help feeling that this plan will not go well.' },
        { t: 'あの事故のことが、今でも残念でならない。', r: 'あの じこ の こと が、 いま でも ざんねん で ならない。', e: 'I still cannot help regretting that accident.' }
      ],
      mistakes: [
        { wrong: 'ケン、新しいゲームがほしくてならないんだ。(chatting with a friend)', right: 'ケン、新しいゲームがほしくてしょうがないんだ。', why: 'てならない is quiet and written. In a chat, use てしかたがない or てしょうがない.' }
      ],
      patterns: ['てならない', 'でならない']
    },
    {
      slug: 'zu-ni-wa-irarenai',
      title: '〜ずにはいられない',
      pattern: 'Verb ない-stem + ずにはいられない',
      category: 'expression',
      meaningShort: '"Cannot help but": you end up doing it, though you did not choose to.',
      explanation: `A friend shows you a photo you promised yourself you would not look at. You look. You did not choose to. You want to say that it was out of your control, and that the action came from you anyway.

You have **ずに** from N4: 彼女は、その写真を見ずに帰った, "she went home without looking at the photo". It says an action was left undone. Add **いられない**, "cannot stay", after it, and the sentence turns round: 見ずにはいられなかった. "She could not stay without looking." So she looked. は sets "without doing" apart, and いられない says that state cannot last.

The verb takes its ない-stem, the part before ない: 見, 泣か, 読ま. する is irregular and gives せずにはいられない. The verb is something you could not hold back: 見る, 泣く, 読む, 言う, 助ける. It is a compulsion, and the speaker did not plan it.

ずに has an everyday twin, ないで, and the pattern can use it: 見ないではいられなかった. It is a shade softer, and する needs no special form: しないではいられない. Both still belong to writing and careful speech.

Now you can say what you were driven to do, and make clear that it was not by design.`,
      nuance: 'ずにはいられない is a compulsion from the speaker. Compare 笑ってしまった, which is only a slip. It sits in both speech and writing, and the past form いられなかった is the most common. A story can say this of someone else outright, as the pair does. In conversation, add ようだ: 彼女は見ずにはいられないようだった.',
      buildsOn: 'n4:zuni',
      bridge: 'ずに: without doing. いられない: cannot stay. Together: I cannot stay without doing it, so I end up doing it.',
      before: { t: '彼女は、その写真を見ずに帰った。', r: 'かのじょ わ、 その しゃしん お みず に かえった。', e: 'She went home without looking at the photo.' },
      after: { t: '彼女は、その写真を見ずにはいられなかった。', r: 'かのじょ わ、 その しゃしん お みずにはいられなかった。', e: 'She could not help looking at the photo.' },
      formations: [
        { attachesTo: 'verb-nai-stem', rule: 'Verb ない-stem + ずにはいられない', example: '見ずにはいられない' },
        { attachesTo: 'verb-irregular', rule: 'する → せずにはいられない', example: '注意せずにはいられない' },
        { attachesTo: 'verb-nai', rule: 'Verb ない-form + ではいられない (softer)', example: '笑わないではいられない' }
      ],
      examples: [
        { t: '彼の話を聞いて、泣かないではいられなかった。', r: 'かれ の はなし お きいて、 なかない で わ いられなかった。', e: 'Hearing his story, I could not help crying.' },
        { t: 'この本は面白くて、最後まで読まずにはいられない。', r: 'この ほん わ おもしろくて、 さいご まで よまずにはいられない。', e: 'This book is so interesting that I cannot help reading it to the end.' },
        { t: '困っている人を見ると、助けずにはいられない。', r: 'こまって いる ひと お みる と、 たすけず に わ いられない。', e: 'When I see someone in trouble, I cannot help helping.' },
        { t: '友だちの失敗を見て、注意せずにはいられなかった。', r: 'ともだち の しっぱい お みて、 ちゅうい せず に わ いられなかった。', e: 'Seeing my friend\'s mistake, I could not help pointing it out.' },
        { t: '妹のことが心配で、電話しないではいられなかった。', r: 'いもうと の こと が しんぱい で、 でんわ しない で わ いられなかった。', e: 'I was so worried about my sister that I could not help calling her.' }
      ],
      mistakes: [
        { wrong: '写真が気になって、見ずに帰った。(you mean you could not stop yourself looking)', right: '写真が気になって、見ずにはいられなかった。', why: 'ずに alone says you did it without looking. To say you were driven to it, add はいられない.' },
        { wrong: '彼に会わずにはいられた。', right: '彼に会わずにはいられなかった。', why: 'The phrase is always negative: いられない, いられなかった.' },
        { wrong: '笑うではいられなかった。', right: '笑わないではいられなかった。', why: 'The verb takes ない before ではいられない. The phrase is negative twice: ない and いられない.' }
      ],
      patterns: ['ずにはいられない', 'ずにはいられなかった', 'ないではいられない', 'ないではいられなかった', 'ないではいられません']
    }
  ]
}

export default chapter
