import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 18,
  title: 'Even granting that',
  arc: 'ても handles "even if". You can\'t yet concede a point for the sake of argument, or cover both options at once.',
  lessons: [
    {
      slug: 'ni-shitemo',
      title: '〜にしても / 〜にしろ / 〜にせよ',
      pattern: 'Plain form / Noun + にしても',
      category: 'conjunction',
      meaningShort: '"Even granting that": accepts a situation, and still goes on to say otherwise.',
      explanation: `Your colleague did not call you all day. She says she was busy. You are willing to believe it, but you still think a short call would have been possible. You want to concede her point and then make your own, in one sentence.

You know **ても** from N4: 忙しくても、電話はできるはずだ. "Even if you are busy, you should be able to call." It says the result holds even under that condition. **にしても** first accepts the point, often one the other person has made, and then answers it. 忙しいにしても、電話はできるはずだ. "Granting that you were busy, you should still be able to call." The speaker lets the other person's point stand for the sake of argument, and then says that it is not enough.

It follows the plain form of a verb or an い-adjective. A noun or a な-adjective goes straight in front (冗談にしても, 下手にしても), or takes である in writing. What comes after pushes back: はずだ, べきだ, ても, 少しは.

In formal writing the same concession uses する in its stiff command forms: 忙しいにしろ, 忙しいにせよ. The meaning does not change; にせよ is the most written. いずれにせよ, "in any case", is a set phrase.

Now you can say "I accept that, but" without sounding as if you doubt the other person.`,
      nuance: 'にしても can introduce a real situation ("granting that it is so") or an imagined one. The second half often disagrees with what a listener might expect: それにしても at the start of a sentence means "even so". It is both spoken and written. にしろ and にせよ are interchangeable, and にせよ is the more written.',
      buildsOn: 'n4:temo',
      bridge: 'ても says the result holds even then. にしても grants the point first, then pushes back.',
      before: { t: '忙しくても、電話はできるはずだ。', r: 'いそがしくて も、 でんわ わ できる はず だ。', e: 'Even if you are busy, you should be able to phone.' },
      after: { t: '忙しいにしても、電話はできるはずだ。', r: 'いそがしい にしても、 でんわ わ できる はず だ。', e: 'Granting that you are busy, you should be able to phone.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + にしても', example: '失敗したにしても' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + にしても', example: '忙しいにしても' },
        { attachesTo: 'noun', rule: 'Noun / な-adjective (+ である) + にしても', example: '冗談にしても' },
        { attachesTo: 'verb-plain', rule: 'Plain form + にしろ / にせよ', example: '忙しいにせよ' }
      ],
      examples: [
        { t: 'いくら安いにしても、この品質ではだれも買わない。', r: 'いくら やすい にしても、 この ひんしつ で わ だれ も かわない。', e: 'However cheap it is, nobody will buy it at this quality.' },
        { t: '冗談にしても、言っていいことと悪いことがある。', r: 'じょうだん にしても、 いって いい こと と わるい こと が ある。', e: 'Even as a joke, there are things you may say and things you may not.' },
        { t: '理由は何にせよ、遅刻は遅刻だ。', r: 'りゆう わ なん に せよ、 ちこく わ ちこく だ。', e: 'Whatever the reason, being late is being late.' },
        { t: 'いずれにせよ、明日は会議がある。', r: 'いずれ に せよ、 あした わ かいぎ が ある。', e: 'In any case, there is a meeting tomorrow.' },
        { t: '行くにしろ、連絡はしてください。', r: 'いく に しろ、 れんらく わ して ください。', e: 'Even if you go, please let me know.' }
      ],
      mistakes: [
        { wrong: '雨が降っても、試合はあるでしょう。(she has told you it may rain, and you accept that)', right: '雨が降るにしても、試合はあるでしょう。', why: 'ても only says the result holds even then. To accept what you have been told and then answer it, use にしても.' },
        { wrong: '忙しいにしても、すぐに終わった。', right: '忙しいにしても、電話はできるはずだ。', why: 'にしても pushes back. The second half must say that the situation is not enough.' }
      ],
      patterns: ['にしても', 'にしろ', 'にせよ']
    },
    {
      slug: 'ni-shiro-ni-shiro',
      title: '〜にしろ〜にしろ / 〜にせよ〜にせよ',
      pattern: 'A + にしろ + B + にしろ',
      category: 'conjunction',
      register: 'formal',
      meaningShort: '"Whether A or B": the same holds either way.',
      explanation: `The meeting is tomorrow, and you do not yet know whether a colleague will go. It makes no difference to what you need from her: she must tell you. You do not want to list the cases one by one. You want a single phrase that covers both.

You know **にしろ** from the lesson on にしても: 行くにしろ、連絡はしてください. It grants one case. Say it twice, with two options, and it grants both. **にしろ〜にしろ**. 行くにしろ行かないにしろ、連絡はしてください. "Whether you go or you do not, please let me know." The two parts set out the options, and the second half holds in either of them.

The options can be opposites (行く, 行かない), two choices (電車, バス) or two different kinds of thing (大人, 子ども). にせよ〜にせよ works the same way. The second half is what is true in every case, often a duty, a rule or a fact.

Now you can say what holds whichever way things turn out, without spelling out each case.`,
      nuance: 'The two halves must be parallel: two verbs, two nouns or two adjectives. にしろ〜にしろ and にせよ〜にせよ are both formal. It is close to にかかわらず in meaning, but it lists its options, while にかかわらず names a range.',
      buildsOn: 'ni-shitemo',
      bridge: 'Say it twice with two options: whether A or B, the same holds.',
      before: { t: '行くにしろ、連絡はしてください。', r: 'いく に しろ、 れんらく わ して ください。', e: 'Even if you go, please let me know.' },
      after: { t: '行くにしろ行かないにしろ、連絡はしてください。', r: 'いく に しろ いかない に しろ、 れんらく わ して ください。', e: 'Whether you go or not, please let me know.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Verb + にしろ + verb (negative) + にしろ', example: '行くにしろ行かないにしろ' },
        { attachesTo: 'noun', rule: 'Noun + にしろ + noun + にしろ', example: '電車にしろバスにしろ' }
      ],
      examples: [
        { t: '賛成するにしろ反対するにしろ、まず意見を聞いてからだ。', r: 'さんせい する に しろ はんたい する に しろ、 まず いけん お きいて から だ。', e: 'Whether you agree or object, listen to the opinions first.' },
        { t: '電車にしろバスにしろ、駅までは三十分かかる。', r: 'でんしゃ に しろ バス に しろ、 えき まで わ さんじゅっぷん かかる。', e: 'Whether by train or by bus, it takes thirty minutes to the station.' },
        { t: '成功したにせよ失敗したにせよ、いい経験になった。', r: 'せいこう した に せよ しっぱい した に せよ、 いい けいけん に なった。', e: 'Whether it succeeded or failed, it was a good experience.' },
        { t: 'ケンは結婚するにしろしないにしろ、今の仕事を続けるつもりだ。', r: 'けん わ けっこん する に しろ しない に しろ、 いま の しごと お つづける つもり だ。', e: 'Whether he marries or not, Ken intends to keep his present job.' }
      ],
      mistakes: [
        { wrong: '行くにしろ、連絡はしてください。(whether they go or not)', right: '行くにしろ行かないにしろ、連絡はしてください。', why: 'One にしろ grants one case. To cover both, name both.' },
        { wrong: '電車にしろバスで行くにしろ、三十分かかる。', right: '電車にしろバスにしろ、駅までは三十分かかる。', why: 'The two options must be the same kind of word: two nouns, or two verbs.' }
      ],
      patterns: []
    },
    {
      slug: 'to-shitara',
      title: '〜としたら / 〜とすれば / 〜とすると',
      pattern: 'Plain form + としたら / とすれば / とすると',
      category: 'conjunction',
      meaningShort: '"Supposing that": a case taken as a premise.',
      explanation: `A friend asks what you would do if someone gave you a hundred million yen. Nobody is going to, and you do not want to talk as if they will. You want to take the idea as a premise, and then think about it as if it were so.

You know **としても** from N3: 一億円もらったとしても、仕事は続ける. "Even supposing I were given a hundred million yen, I would keep working." The も concedes the case and says it changes nothing. Swap も for a conditional and the supposition becomes a plain premise to reason from. 一億円もらったとしたら、何を買いますか. "Supposing you were given a hundred million yen, what would you buy?" と is still the quoting と, and したら is the たら conditional of する.

とすれば and とすると work the same way, with a conditional of their own: ば and と. とすれば often leads to a judgement. とすると is common for a conclusion drawn from new facts: ケンが来ないとすると、会議は始められない.

The second half has to change too: with としても nothing follows from the case, and with としたら something does.

Now you can start from "supposing that" and reason out what follows.`,
      nuance: 'としたら is the most common and the most flexible, and it takes a question or a plan after it. とすれば and とすると are a little more formal and lean towards a judgement. The premise may be a possibility, a guess or a case you hold only for argument.',
      buildsOn: 'n3:to-shitemo',
      bridge: 'としても: even supposing. Swap も for a conditional and it is a plain "supposing that".',
      before: { t: '一億円もらったとしても、仕事は続ける。', r: 'いちおくえん もらった と しても、 しごと わ つづける。', e: 'Even supposing I were given a hundred million yen, I would keep working.' },
      after: { t: '一億円もらったとしたら、何を買いますか。', r: 'いちおくえん もらった と したら、 なに お かいます か。', e: 'Supposing you were given a hundred million yen, what would you buy?' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + としたら / とすれば / とすると', example: '休めるとしたら' },
        { attachesTo: 'i-adj', rule: 'Plain い-adjective + としたら', example: '安いとしたら' },
        { attachesTo: 'noun', rule: 'Noun + だ + としたら', example: '一人だとしたら' }
      ],
      examples: [
        { t: 'もし一年間休めるとしたら、どこへ行きたいですか。', r: 'もし いちねんかん やすめる と したら、 どこ え いきたい です か。', e: 'If you could take a year off, where would you like to go?' },
        { t: 'この計画が失敗したとすれば、原因は準備不足だろう。', r: 'この けいかく が しっぱい した と すれば、 げんいん わ じゅんび ぶそく だろう。', e: 'If this plan has failed, the cause is probably poor preparation.' },
        { t: 'ケンが来ないとすると、会議は始められない。', r: 'けん が こない と すると、 かいぎ わ はじめられない。', e: 'If Ken is not coming, we cannot start the meeting.' },
        { t: '今から出るとすると、着くのは八時ごろだ。', r: 'いま から でる と すると、 つく の わ はちじ ごろ だ。', e: 'If we leave now, we will arrive at about eight.' }
      ],
      mistakes: [
        { wrong: '一億円もらったとしても、何を買いますか。(you want to ask them to think from the case)', right: '一億円もらったとしたら、何を買いますか。', why: 'としても concedes the case and says it changes nothing. To reason forward from a supposition, use としたら.' },
        { wrong: '明日は月曜日だとしたら、会社に行く。(you know it is Monday tomorrow)', right: '明日は月曜日だから、会社に行く。', why: 'としたら supposes. For a fact you know, give the reason with から.' }
      ],
      patterns: ['としたら', 'とすれば', 'とすると']
    }
  ]
}

export default chapter
