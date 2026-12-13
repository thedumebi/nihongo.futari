import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N3',
  number: 11,
  title: 'Reasoning it out',
  arc: 'You can\'t yet say "so that\'s why", "it\'s not that", or "I can\'t very well".',
  lessons: [
    {
      slug: 'wake',
      title: '〜わけだ',
      pattern: 'Plain form + わけだ',
      category: 'expression',
      meaningShort: '"So that is why": the penny drops.',
      explanation: `A colleague speaks beautiful Japanese, and you wonder how. Later someone tells you that he lived in Japan for ten years. Now it makes sense, and you want to say so out loud: no wonder.

You already know はず from N4. 彼は日本に十年いた。日本語が上手なはずだ says that, given ten years, you expect good Japanese. The はず looks ahead from the facts to a conclusion that you work out before you meet it. **わけ** does the reverse. It looks back from what you have just learnt, and says that the matter now fits together. 日本に十年いたんですか。日本語が上手なわけだ. "Ten years in Japan? No wonder his Japanese is good."

わけ is a noun, so it follows a plain form like any noun does, and a na-adjective or noun takes な: 上手なわけだ. It is spoken in the moment of understanding. The sentence often begins with なるほど or 道理で, and ends with an easy, satisfied だ.

Now you can say "so that is why", and you will hear it all the time. The next lessons take this one noun and turn it around.`,
      nuance: 'わけだ is for a conclusion you reach after the fact. はずだ is for a guess you make before the facts are in. The order of events decides which one fits. わけだ can also draw the conclusion itself, "so that means": 肉を食べない。きらいなわけだ. It is used in speech and in writing alike.',
      buildsOn: 'n4:hazu',
      bridge: 'はずだ expects before the facts are in. わけだ comes after: now it makes sense.',
      before: { t: '彼は日本に十年いた。日本語が上手なはずだ。', r: 'かれ わ にほん に じゅうねん いた。 にほんご が じょうず な はず だ。', e: 'He was in Japan for ten years. His Japanese should be good.' },
      after: { t: '日本に十年いたんですか。日本語が上手なわけだ。', r: 'にほん に じゅうねん いた ん です か。 にほんご が じょうず な わけ だ。', e: 'Ten years in Japan? No wonder his Japanese is good.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + わけだ', example: '上手になるわけだ' },
        { attachesTo: 'i-adj', rule: 'い-adjective + わけだ', example: '高いわけだ' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + わけだ', example: '上手なわけだ' },
        { attachesTo: 'noun', rule: 'Noun + な + わけだ', example: '医者なわけだ' }
      ],
      examples: [
        { t: 'マリアさんは医者なんですか。薬にくわしいわけですね。', r: 'マリア さん わ いしゃ な ん です か。 くすり に くわしい わけ です ね。', e: 'Maria is a doctor? No wonder she knows so much about medicine.' },
        { t: '朝から何も飲んでいない。のどがかわくわけだ。', r: 'あさ から なにも のんで いない。 のど が かわく わけ だ。', e: 'I have drunk nothing since morning. No wonder I am thirsty.' },
        { t: '肉を食べない。きらいなわけだ。', r: 'にく お たべない。 きらい な わけ だ。', e: 'He does not eat meat. So that means he dislikes it.' },
        { t: 'ケンさんは毎日走っているんですね。体が強いわけです。', r: 'ケン さん わ まいにち はしって いる ん です ね。 からだ が つよい わけ です。', e: 'Ken runs every day? No wonder he is so strong.' }
      ],
      mistakes: [
        { wrong: '彼は日本に十年いた。日本語が上手なわけだ。(you have not met him yet, and you are predicting his Japanese)', right: '彼は日本に十年いた。日本語が上手なはずだ。', why: 'はずだ looks ahead from the facts to what you expect. わけだ is for when the conclusion has already been confirmed.' }
      ],
      patterns: ['わけだ', 'わけです']
    },
    {
      slug: 'wake-dewa-nai',
      title: '〜わけではない',
      pattern: 'Plain form + わけではない',
      category: 'expression',
      meaningShort: '"It is not that…": denying the conclusion.',
      explanation: `A new friend learns that you do not eat meat and asks if you dislike it. You do not: it is for your health. You want to say so, gently.

You know わけだ, which draws a conclusion. 肉を食べない。きらいなわけだ would be "he does not eat meat, so that means he dislikes it". Now add ではない. The conclusion is not the right one to draw. **わけではない** says that the thing the listener might guess is not the case. 肉を食べないが、きらいなわけではない. "I do not eat meat, but it is not that I dislike it."

きらいではない says that you do not dislike the meat. きらいなわけではない says something finer: the reason for what you do is not dislike. Maybe it is for your health. The word before わけ has the same shape as in わけだ, and ではない can be じゃない in speech, or ではありません when polite.

To say "not necessarily", put **必ずしも** early, as a warning: 高い物が必ずしもいいわけではない. "Expensive things are not necessarily good." It tells the listener from the start that the claim holds sometimes and not always. 必ずしも always needs a negative ending.

Now you can correct a wrong guess before it takes hold. This is how many adult Japanese conversations stay kind.`,
      nuance: 'It denies an inference the listener might draw, not the fact. A good test: you can follow it with a reason, 体のためなんです, "it is for my health". If the sentence has no inference to deny, use plain ではない.',
      buildsOn: 'wake',
      bridge: 'わけだ draws the conclusion. わけではない says that is not quite the conclusion to draw.',
      before: { t: '肉を食べない。きらいなわけだ。', r: 'にく お たべない。 きらい な わけ だ。', e: 'He does not eat meat. So that means he dislikes it.' },
      after: { t: '肉を食べないが、きらいなわけではない。', r: 'にく お たべない が、 きらい な わけ で わ ない。', e: 'I do not eat meat, but it is not that I dislike it.' },
      formations: [
        { attachesTo: 'plain', rule: 'Plain form + わけではない', example: '行きたくないわけではない' },
        { attachesTo: 'na-adj', rule: 'na-adjective + な + わけではない', example: 'きらいなわけではない' },
        { attachesTo: 'polite', rule: 'わけではありません / わけじゃない', example: '怒っているわけではありません' },
        { attachesTo: 'adverb', rule: '必ずしも + plain form + わけではない', example: '必ずしもいいわけではない' }
      ],
      examples: [
        { t: '怒っているわけではありません。ただ、つかれているんです。', r: 'おこって いる わけ で わ ありません。 ただ、 つかれて いる ん です。', e: 'It is not that I am angry. I am just tired.' },
        { t: 'お酒が飲めないわけではない。', r: 'おさけ が のめない わけ で わ ない。', e: 'It is not that I can\'t drink.' },
        { t: 'ケンさんがきらいなわけではない。', r: 'ケン さん が きらい な わけ で わ ない。', e: 'It is not that I dislike Ken.' },
        { t: '日本人が必ずしも漢字をよく知っているわけではない。', r: 'にほんじん が かならずしも かんじ お よく しって いる わけ で わ ない。', e: 'Japanese people do not necessarily know their kanji well.' },
        { t: '有名な店が必ずしもおいしいわけではない。', r: 'ゆうめい な みせ が かならずしも おいしい わけ で わ ない。', e: 'Famous restaurants are not necessarily good.' }
      ],
      mistakes: [
        { wrong: '肉を食べないが、きらいなわけだ。(your friend guessed you dislike it, and you do not)', right: '肉を食べないが、きらいなわけではない。', why: 'わけだ confirms the conclusion. To deny the guess, the わけ needs ではない.' },
        { wrong: '肉がきらいのわけではない。', right: '肉がきらいなわけではない。', why: 'A na-adjective takes な before わけ.' },
        { wrong: '高い物が必ずしもいいです。', right: '高い物が必ずしもいいわけではない。', why: '必ずしも only warns that a "not" is coming. The sentence must still end on a negative, here わけではない.' }
      ],
      patterns: ['わけではない', 'わけじゃない', 'わけではありません', '必ずしも']
    },
    {
      slug: 'nai-koto-wa-nai',
      title: '〜ないことはない',
      pattern: 'Verb ない-form + ことはない',
      category: 'expression',
      meaningShort: '"It is not that I can\'t": a grudging yes.',
      explanation: `Someone offers you a drink and asks if you drink. You do, but only now and then, and you would rather not. A plain 飲みます would be too cheerful, and 飲みません would be untrue.

You know わけではない: お酒が飲めないわけではない. "It is not that I can't drink." The negative already sits inside it: 飲めない. Take a negative like that and put it in front of **ことはない**: お酒は飲めないことはない. Two negatives meet, and they come out as a yes that is not wholehearted. "I can drink, if I have to."

ことはない has the same job after any ない-form: 行かないことはない ("I might go, I suppose"), 分からないことはない ("I do understand, a bit"). The は is the contrast particle: you are setting "can" against "cannot" and pointing at the thin gap between them.

Now you can give a reluctant yes. The speaker is saying that it is possible, but there are doubts.`,
      nuance: 'You already know ことはない after a plain verb, "there is no need to": 行くことはない, "you need not go". Only ないことはない makes the grudging yes.',
      buildsOn: 'wake-dewa-nai',
      bridge: 'Two negatives make a grudging yes: "it is not that I can\'t".',
      before: { t: 'お酒が飲めないわけではない。', r: 'おさけ が のめない わけ で わ ない。', e: 'It is not that I can\'t drink.' },
      after: { t: 'お酒は飲めないことはない。', r: 'おさけ わ のめない こと わ ない。', e: 'I can drink, if I have to.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'ない-form + ことはない', example: '飲めないことはない' }
      ],
      examples: [
        { t: 'その仕事は、できないことはないと思う。', r: 'その しごと わ、 できない こと わ ない と おもう。', e: 'I think I could do that job, not that I am sure.' },
        { t: '行かないことはないが、あまりうれしくない。', r: 'いかない こと わ ない が、 あまり うれしく ない。', e: 'I might go, I suppose, but I am not happy about it.' },
        { t: '彼の気持ちが分からないことはない。', r: 'かれ の きもち が わからない こと わ ない。', e: 'I can understand how he feels, up to a point.' },
        { t: '遠くから見えないことはないけど、よく分からない。', r: 'とおく から みえない こと わ ない けど、 よく わからない。', e: 'I can just about see it from far away, but I cannot make it out.' }
      ],
      mistakes: [
        { wrong: 'お酒は飲めないことはない。(you love drinking and drink every day)', right: 'お酒はよく飲みます。', why: 'ないことはない is a hesitant yes. If you really do, say so plainly.' },
        { wrong: 'お酒は飲めないことはない。(you want to say you cannot drink at all)', right: 'お酒は飲めない。', why: 'The double negative cancels. To say you do not, use a single negative.' }
      ],
      patterns: ['ないことはない']
    },
    {
      slug: 'wake-ni-wa-ikanai',
      title: '〜わけにはいかない',
      pattern: 'Verb plain + わけにはいかない',
      category: 'expression',
      meaningShort: '"I can\'t very well": able, but it would not be right.',
      explanation: `You have a fever, but today you are giving a talk to the whole company, and everyone is waiting. You want to say that you are not going to stay at home, not because you cannot, but because it would not be right.

You know the potential from N4. 今日は休めない says that you are not able to rest. Maybe the door is locked, or you have no time. This sentence is about ability. What you want is about duty. Put the plain verb 休む in front of **わけにはいかない**: 今日は休むわけにはいかない. "I can't very well take today off."

わけ is the noun from the last lessons, and いかない is the negative of 行く, "go". Think of it as a road you could walk down, but should not. The thing is possible, but decency, duty or common sense closes it to you.

Now you can say no to yourself, politely. Between "cannot" and "will not", there is a space where adults keep their promises.`,
      nuance: 'わけにはいかない gives a reason the speaker feels in their bones, not a physical block. It also works as a polite refusal: 今日は帰るわけにはいきません, "I am afraid I cannot leave today". The polite form is わけにはいきません.',
      buildsOn: 'n4:potential-godan',
      bridge: '休めない: I am not able to. 休むわけにはいかない: I could, but it would not be right.',
      before: { t: '今日は休めない。', r: 'きょう わ やすめない。', e: 'I cannot take today off.' },
      after: { t: '今日は休むわけにはいかない。', r: 'きょう わ やすむ わけ に わ いかない。', e: 'I can\'t very well take today off.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + わけにはいかない', example: '休むわけにはいかない' },
        { attachesTo: 'polite', rule: 'わけにはいきません', example: '休むわけにはいきません' }
      ],
      examples: [
        { t: '大切な会議だから、遅れるわけにはいかない。', r: 'たいせつ な かいぎ だ から、 おくれる わけ に わ いかない。', e: 'It is an important meeting, so I can\'t very well be late.' },
        { t: 'みんながまだ働いているので、先に帰るわけにはいきません。', r: 'みんな が まだ はたらいて いる ので、 さき に かえる わけ に わ いきません。', e: 'Everyone is still working, so I can\'t very well go home first.' },
        { t: '会議に行くわけにはいかない。', r: 'かいぎ に いく わけ に わ いかない。', e: 'I can\'t very well go to the meeting.' },
        { t: 'お酒を飲んだから、運転するわけにはいかない。', r: 'おさけ お のんだ から、 うんてん する わけ に わ いかない。', e: 'I have had a drink, so I can\'t very well drive.' }
      ],
      mistakes: [
        { wrong: '今日は休めない。(you could rest, but you feel you must not)', right: '今日は休むわけにはいかない。', why: '休めない says you are not able. わけにはいかない says you are able, but it would not be right.' },
        { wrong: '今日は休めるわけにはいかない。', right: '今日は休むわけにはいかない。', why: 'わけにはいかない follows the plain verb, not the potential. The ability is already built in.' }
      ],
      patterns: ['わけにはいかない', 'わけにはいきません']
    },
    {
      slug: 'nai-wake-ni-wa-ikanai',
      title: '〜ないわけにはいかない',
      pattern: 'Verb ない-form + わけにはいかない',
      category: 'expression',
      meaningShort: '"I can\'t very well not": there is no way out of it.',
      explanation: `Your boss has called a meeting for tonight, and you would much rather go home. You cannot say that you will skip it. You want to say that going is something you have to do.

You know わけにはいかない: 会議に行くわけにはいかない would mean "I can't very well go". That is the opposite of what you want here. Put a ない-form in front instead. 会議に行かないわけにはいかない. "I can't very well not go." The closed road is now the road of not going, and what is left is going.

The two negatives make a positive, as they did in ないことはない, but with a different feeling. ないことはない is a hesitant yes. ないわけにはいかない is a firm "must", and it carries duty: promises, work, manners. It is a close cousin of なければならない from N5, though it sounds like a duty that you feel, not a rule that others set.

Now you can say what you must do, and say it with the weight of an adult obligation, as in 行かないわけにはいかない or 払わないわけにはいかない.`,
      nuance: 'It sounds heavier and more personal than なければならない. It speaks of a pressure that comes from the situation, such as manners or a promise, not from the law.',
      buildsOn: 'wake-ni-wa-ikanai',
      bridge: 'Put a negative verb in front and "I can\'t very well" becomes "I can\'t very well not".',
      before: { t: '会議に行くわけにはいかない。', r: 'かいぎ に いく わけ に わ いかない。', e: 'I can\'t very well go to the meeting.' },
      after: { t: '会議に行かないわけにはいかない。', r: 'かいぎ に いかない わけ に わ いかない。', e: 'I can\'t very well not go to the meeting.' },
      formations: [
        { attachesTo: 'verb-nai', rule: 'ない-form + わけにはいかない', example: '行かないわけにはいかない' }
      ],
      examples: [
        { t: '約束したので、行かないわけにはいきません。', r: 'やくそく した ので、 いかない わけ に わ いきません。', e: 'I promised, so I have to go.' },
        { t: '上司に言われたら、やらないわけにはいかない。', r: 'じょうし に いわれたら、 やらない わけ に わ いかない。', e: 'If my boss tells me, I have no choice but to do it.' },
        { t: 'お世話になったから、お礼をしないわけにはいかない。', r: 'おせわ に なった から、 おれい お しない わけ に わ いかない。', e: 'They have looked after me, so I have to thank them.' },
        { t: 'マリアさんの結婚式なので、出ないわけにはいかない。', r: 'マリア さん の けっこんしき な ので、 でない わけ に わ いかない。', e: 'It is Maria\'s wedding, so I have to attend.' }
      ],
      mistakes: [
        { wrong: '会議に行くわけにはいかない。(you have to go, whether you like it or not)', right: '会議に行かないわけにはいかない。', why: 'Without ない, the sentence says that you cannot go. The ない turns the closed road into "not going".' },
        { wrong: '会議に行かないことはない。(you have to go)', right: '会議に行かないわけにはいかない。', why: 'ないことはない is a hesitant "I might". The duty "I must" is ないわけにはいかない.' }
      ],
      patterns: ['ないわけにはいかない', 'ないわけにはいきません']
    },
    {
      slug: 'shika-nai-verb',
      title: '〜しかない (no choice but)',
      pattern: 'Verb plain + しかない',
      category: 'expression',
      meaningShort: '"There is nothing to do but…": the one way left.',
      explanation: `The last bus has gone, and your phone has no battery. There is only one thing left to do, and you want to say so: walk.

You know しか〜ない from N5. 方法は一つしかない says that there is one method and no more. しか with a negative leaves you with a single thing. So far it has followed a noun: 一つしかない, 私しか知らない.

しか can also stand after a whole verb. 待つしかない. The thing counted is now "the act of waiting", and it is the one act left. "There is nothing to do but wait." The verb is the plain dictionary form, and the ない stays at the end. Past: 待つしかなかった, "there was nothing to do but wait". Polite: 待つしかありません.

Now you can say that you are out of options, calmly. It is not despair. It is the sound of a person who has seen the road and decided to walk it.`,
      nuance: 'The mood is flat acceptance, not complaint. Compare わけにはいかない, which says you are not free to do something. しかない says you are not free to do anything else.',
      buildsOn: 'n5:shika-nai',
      bridge: 'しか〜ない left you with only one thing. After a verb it leaves you with only one thing to do.',
      before: { t: '方法は一つしかない。', r: 'ほうほう わ ひとつ しか ない。', e: 'There is only one method.' },
      after: { t: '待つしかない。', r: 'まつ しか ない。', e: 'There is nothing to do but wait.' },
      formations: [
        { attachesTo: 'verb-plain', rule: 'Plain verb + しかない', example: '待つしかない' },
        { attachesTo: 'verb-plain-past', rule: 'Plain verb + しかなかった', example: '歩くしかなかった' }
      ],
      examples: [
        { t: '終電が行ってしまったので、歩いて帰るしかない。', r: 'しゅうでん が いって しまった ので、 あるいて かえる しか ない。', e: 'The last train has gone, so there is nothing for it but to walk home.' },
        { t: 'お金がないので、アルバイトをするしかありません。', r: 'おかね が ない ので、 アルバイト お する しか ありません。', e: 'I have no money, so I have no choice but to take a part-time job.' },
        { t: '誰も手伝ってくれないから、自分でやるしかない。', r: 'だれ も てつだって くれない から、 じぶん で やる しか ない。', e: 'Nobody will help, so I have to do it myself.' },
        { t: 'アンナさんは、ここで待つしかなかった。', r: 'アンナ さん わ、 ここ で まつ しか なかった。', e: 'Anna had no choice but to wait here.' }
      ],
      mistakes: [
        { wrong: '終電がないので、歩いて帰るしかしない。(you mean you have no choice)', right: '終電がないので、歩いて帰るしかない。', why: 'しか goes straight onto ない. しかしない does not make "no choice but".' }
      ],
      patterns: ['るしかない', 'うしかない', 'くしかない', 'しかなかった']
    }
  ]
}

export default chapter
