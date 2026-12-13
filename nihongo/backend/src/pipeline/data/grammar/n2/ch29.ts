import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N2',
  number: 29,
  title: 'Service language',
  arc: 'You can be polite with お〜になる and お〜する. Shops, stations and business letters go one step further.',
  lessons: [
    {
      slug: 'te-oru',
      title: '〜ております',
      pattern: 'Verb て + おります',
      category: 'auxiliary',
      register: 'humble',
      meaningShort: '"I am doing": ています lowered, for yourself or your own side.',
      explanation: `You started a job at a company last week, and a client rings. She asks where the manager is. You know 部長は会議に出ています is correct, and it is not wrong. But in a call with a client, your own side should sound a step lower than hers.

You know **ている** from N5: the action is going on, or the state continues. 東京に住んでいます. **ております** says the same thing, with the verb いる lowered into **おる**. The meaning does not change. What changes is who you are putting where: when you speak of yourself or of your own side (your company, your family, your own boss to someone outside), you lower the verb. 東京に住んでおります. The politeness of ます stays at the end.

You use it for yourself, and for people on your own side when you speak to someone outside. Never for the person you are respecting. You will hear it in phone calls, shop announcements and at meetings: いつもお世話になっております, ただいま準備しております.

Now you can speak for your own side in the voice of work.`,
      nuance: 'おります is humble, so it only describes you and your side, never the other person. いる on its own becomes おる too: 部長はただいまおりません. ある has its own formal form, ございます. 〜ておりました is the past. Announcements also use it for plain facts, to sound careful: 雨が降っております.',
      buildsOn: 'n5:teiru',
      bridge: 'いる humbles itself to おる, so ています becomes ております when you speak of yourself or your own side.',
      before: { t: '東京に住んでいます。', r: 'とうきょう に すんで います。', e: 'I live in Tokyo.' },
      after: { t: '東京に住んでおります。', r: 'とうきょう に すんで おります。', e: 'I live in Tokyo. (humble)' },
      formations: [
        { attachesTo: 'verb-te', rule: 'Verb て + おります', example: '住んでおります' },
        { attachesTo: 'verb-te', rule: 'Verb て + おりました (past)', example: '待っておりました' },
        { attachesTo: 'verb-te', rule: 'Verb て + おりません (negative)', example: '聞いておりません' }
      ],
      examples: [
        { t: 'いつもお世話になっております。', r: 'いつも おせわ に なって おります。', e: 'Thank you, as always, for your help. (the standard opening of a business call or email)' },
        { t: 'すずきは、ただいま席を外しております。', r: 'すずき わ、 ただいま せき お はずして おります。', e: 'Suzuki has stepped away from the desk at the moment.' },
        { t: '私は、貿易会社で働いております。', r: 'わたし わ、 ぼうえき がいしゃ で はたらいて おります。', e: 'I work at a trading company.' },
        { t: 'ご注文の品は、ただいま準備しております。', r: 'ごちゅうもん の しな わ、 ただいま じゅんび して おります。', e: 'The items you ordered are being prepared now.' }
      ],
      mistakes: [
        { wrong: 'お客様は、ロビーで待っております。(speaking about the customer)', right: 'お客様は、ロビーでお待ちです。', why: 'おります lowers the subject. For the customer, whom you respect, do not lower the verb.' },
        { wrong: 'ごめん、今、電話しております。(to a friend, casual chat)', right: 'ごめん、今、電話してるところ。', why: 'ております belongs to formal, work talk. With a friend, say てる.' }
      ],
      patterns: ['ております', 'ておりました', 'ておりません']
    },
    {
      slug: 'o-itadaku',
      title: 'お〜いただく',
      pattern: 'お + Verb ます-stem + いただく (する-noun: ご + noun + いただく)',
      category: 'expression',
      register: 'humble',
      meaningShort: '"To have someone do it for me": a favour, with that person lifted up.',
      explanation: `You work at a hotel desk, and a guest has to wait while you check the room. 少し待ってもらった is what you might say about it to a colleague. To the guest's face, もらう treats the favour too lightly. You want to lift her up, and lower yourself.

You know **てもらう** from N4: someone does it for me. お客様に少し待ってもらった. **いただく** is the humble word for もらう, and **お〜いただく** says the same favour with respect. お客様に少しお待ちいただいた, "the guest kindly waited a little". The verb goes into お + ます-stem: お待ち, then いただく. For a する-noun, use ご: ご記入いただく, ご来店いただく.

The favour is done by the person you are lifting up, and received by you, so it is for the speaker's side. The common forms are お〜いただけますか, "would you kindly...", お〜いただきます, "I will ask you to...", and お〜いただき、ありがとうございます, "thank you for your kindness in doing...".

Now you can ask for a guest's help, and thank her for it, in the language of service.`,
      nuance: 'お〜いただく uses いただく in its humble job: you receive a favour. In a request, お〜いただけますか is polite and soft. お〜ください (お待ちください) is the request you know from N4. お〜いただけますか asks rather than tells, so it is softer. You will hear ご記入いただく and ご確認いただく at counters all the time.',
      buildsOn: 'n4:te-morau',
      bridge: 'てもらう: someone does it for me. お〜いただく says the same while lifting that person up.',
      before: { t: 'お客様に少し待ってもらった。', r: 'おきゃくさま に すこし まって もらった。', e: 'I had the guest wait a little.' },
      after: { t: 'お客様に少しお待ちいただいた。', r: 'おきゃくさま に すこし おまち いただいた。', e: 'The guest kindly waited a little.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + いただく', example: 'お待ちいただく' },
        { attachesTo: 'suru-noun', rule: 'ご + する-noun + いただく', example: 'ご記入いただく' },
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + いただけますか (request)', example: 'お待ちいただけますか' }
      ],
      examples: [
        { t: '恐れ入りますが、少々お待ちいただけますか。', r: 'おそれいります が、 しょうしょう おまち いただけます か。', e: 'I am sorry, but would you kindly wait a moment?' },
        { t: 'こちらの用紙に、ご記入いただきます。', r: 'こちら の ようし に、 ごきにゅう いただきます。', e: 'We will ask you to fill in this form.' },
        { t: '本日は、ご来店いただいて、ありがとうございます。', r: 'ほんじつ わ、 ごらいてん いただいて、 ありがとう ございます。', e: 'Thank you for visiting our shop today.' },
        { t: '会員の方に、お読みいただきたい書類がございます。', r: 'かいいん の かた に、 およみ いただきたい しょるい が ございます。', e: 'There is a document we would like members to read.' }
      ],
      mistakes: [
        { wrong: 'お客様、少しお待ちもらえますか。(speaking to a customer)', right: 'お客様、少しお待ちいただけますか。', why: 'お〜 goes with いただく. もらう is the plain word and does not take お〜.' },
        { wrong: 'ケンさんに、お待ちいただいた。(a friend, casual chat)', right: 'ケンさんに、待ってもらった。', why: 'お〜いただく is service language. With a friend, てもらう is the natural one.' }
      ],
      patterns: ['お待ちいただ', 'ご記入いただ', 'ご来店いただ', 'お読みいただ']
    },
    {
      slug: 'o-negau',
      title: 'お〜願います',
      pattern: 'お + Verb ます-stem + 願います (する-noun: ご + noun + 願います)',
      category: 'expression',
      register: 'formal',
      meaningShort: '"We ask that you": the request of an institution, in announcements.',
      explanation: `You are standing on a station platform. The announcement says that a train is coming and asks you to wait behind the line. Nobody says ください to you. The voice is not a person's. It is the station's.

You know **お〜ください** from N4: a polite request, from a person to a person. 白線の内側でお待ちください. **お〜願います** is the request of an institution: 白線の内側でお待ち願います, "we ask you to wait inside the white line". 願います is the polite form of 願う, "to ask", and the shape is the same: お + ます-stem + 願います. For する-nouns, it is ご: ご遠慮願います, "we ask you to refrain", ご協力願います, "we ask for your cooperation".

You will find it in announcements, on signs and in notices at stations, shops, offices and public buildings. A request from a clerk to the one customer in front of her is usually お〜ください. What an institution says to everyone is お〜願います.

Now you can read the sign at the station, and write one.`,
      nuance: 'お〜願います is stiff and public, a voice that speaks to everyone. To one person, お〜ください is warmer. You will see it mostly in print and in announcements. ご遠慮願います is the standard way to say "please do not".',
      buildsOn: 'n4:o-kudasai',
      bridge: 'お〜ください is a polite request from a person. お〜願います is the request of an institution: station and shop announcements.',
      before: { t: '白線の内側でお待ちください。', r: 'はくせん の うちがわ で おまち ください。', e: 'Please wait inside the white line.' },
      after: { t: '白線の内側でお待ち願います。', r: 'はくせん の うちがわ で おまち ねがいます。', e: 'We ask that you wait inside the white line.' },
      formations: [
        { attachesTo: 'verb-masu-stem', rule: 'お + ます-stem + 願います', example: 'お待ち願います' },
        { attachesTo: 'suru-noun', rule: 'ご + する-noun + 願います', example: 'ご協力願います' }
      ],
      examples: [
        { t: '危険ですので、ご注意願います。', r: 'きけん です ので、 ごちゅうい ねがいます。', e: 'It is dangerous, so we ask for your care.' },
        { t: '店内での撮影は、ご遠慮願います。', r: 'てんない で の さつえい わ、 ごえんりょ ねがいます。', e: 'We ask that you refrain from taking photographs inside the shop.' },
        { t: '商品は、レジでお支払い願います。', r: 'しょうひん わ、 レジ で おしはらい ねがいます。', e: 'We ask that you pay for the goods at the till.' },
        { t: '係員の指示に、ご協力願います。', r: 'かかりいん の しじ に、 ごきょうりょく ねがいます。', e: 'We ask for your cooperation with the staff\'s instructions.' }
      ],
      mistakes: [
        { wrong: 'お客様、こちらでお待ち願います。(a shop assistant speaking warmly to the one customer in front of her)', right: 'お客様、こちらでお待ちください。', why: 'To one person face to face, ください sounds warmer. 願います is the stiffer voice of notices and announcements.' },
        { wrong: '係員の指示に、お協力願います。', right: '係員の指示に、ご協力願います。', why: 'A する-noun from Chinese takes ご, not お.' }
      ],
      patterns: ['お待ち願います', 'ご遠慮願います', 'ご協力願います', 'ご注意願います', 'お支払い願います']
    },
    {
      slug: 'o-moushiageru',
      title: 'お〜申し上げます',
      pattern: 'お + noun / ます-stem + 申し上げます',
      category: 'expression',
      register: 'humble',
      meaningShort: '"I humbly say": thanks, apology and wishes, in a formal letter or speech.',
      explanation: `You are writing a letter to thank your customers at the end of a year. お願いします is polite, but it is the voice of a request at a counter. A letter that goes to everyone, signed with the name of a company, needs the highest voice you have.

You know **お〜する** from N4: it lowers your own action. 荷物をお持ちします, "I will carry your bag". Swap する for **申し上げる**, the humble word for "to say", and it fits a letter or a formal speech: 心からお願い申し上げます, "I ask you sincerely". The thing in front is nearly always a noun that is something you say: お願い, お礼, おわび, お祈り, ごあいさつ.

So 申し上げる is for words and feelings put into speech: thanks (お礼), apology (おわび), request (お願い), wishes (お祈り), congratulations (お祝い). It goes with ます as 申し上げます, and the noun after お or ご does not change. You find it in letters, notices, speeches and emails to people outside the company.

Now you can close a formal letter with the right line.`,
      nuance: '申し上げる is mostly used with words and feelings you express (お礼, おわび, お願い, お祝い), plus a few fixed lines of service such as お待ち申し上げております. With an everyday action like carrying a bag it sounds overdone: use お持ちします. The usual set phrases are お礼申し上げます, おわび申し上げます, お願い申し上げます, お祈り申し上げます and お祝い申し上げます.',
      buildsOn: 'n4:o-suru',
      bridge: 'お〜する humbles your action. Swap する for 申し上げる and it is fit for a formal letter or speech.',
      before: { t: '心からお願いします。', r: 'こころ から おねがい します。', e: 'I sincerely ask you.' },
      after: { t: '心からお願い申し上げます。', r: 'こころ から おねがい もうしあげます。', e: 'I humbly ask you, with all my heart.' },
      formations: [
        { attachesTo: 'noun', rule: 'お + noun + 申し上げます', example: 'お礼申し上げます' },
        { attachesTo: 'suru-noun', rule: 'ご + noun + 申し上げます', example: 'ご報告申し上げます' }
      ],
      examples: [
        { t: 'ご協力に、心よりお礼申し上げます。', r: 'ごきょうりょく に、 こころ より おれい もうしあげます。', e: 'We sincerely thank you for your cooperation.' },
        { t: 'ご連絡が遅れましたことを、深くおわび申し上げます。', r: 'ごれんらく が おくれました こと お、 ふかく おわび もうしあげます。', e: 'We deeply apologise for the delay in contacting you.' },
        { t: 'ご健康を、心からお祈り申し上げます。', r: 'ごけんこう お、 こころ から おいのり もうしあげます。', e: 'We sincerely pray for your good health.' },
        { t: 'ご結婚を、心からお祝い申し上げます。', r: 'ごけっこん お、 こころ から おいわい もうしあげます。', e: 'We sincerely congratulate you on your marriage.' }
      ],
      mistakes: [
        { wrong: 'お客様のお荷物を、お持ち申し上げます。(a clerk offering to carry a bag)', right: 'お客様のお荷物を、お持ちします。', why: '申し上げる is for formal words and a few set phrases. For an everyday action, お〜する is right.' },
        { wrong: 'ケン、手伝ってくれて、お礼申し上げます。(thanking a friend in a casual chat)', right: 'ケン、手伝ってくれて、ありがとう。', why: 'お礼申し上げます is for letters and formal speeches. To a friend, say ありがとう.' }
      ],
      patterns: ['申し上げます']
    }
  ]
}

export default chapter
