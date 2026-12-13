import type { AuthoredChapter } from '../types.js'

const chapter: AuthoredChapter = {
  level: 'N1',
  number: 19,
  title: 'Speaking of people, and listing with attitude',
  arc: 'You can raise a topic with は and list with も and やら, but you can\'t yet raise one with a sigh, hold a person to their title, or list in a way that shows how you feel.',
  lessons: [
    {
      slug: 'to-kitara',
      title: '〜ときたら',
      pattern: 'Noun + ときたら',
      category: 'expression',
      register: 'casual',
      meaningShort: '"As for X, honestly": raising a topic with a sigh, before a complaint.',
      explanation: `Your dog has slept all day, again. You want to tell a friend about it, and you want the friend to hear that you have had enough. うちの犬は、寝てばかりいる is only a report. The sigh is missing.

You have **は** from N5, which raises a topic calmly: うちの犬は、寝てばかりいる. **ときたら** raises a topic with feeling. 来る is "to come", and ときたら is "when it comes to X". The speaker has had it with X: うちの犬ときたら、寝てばかりいる.

The noun is someone or something close to the speaker, such as a child, a pet, a colleague, the weather or a shop. What follows is a complaint, and sometimes an exasperated kind of affection. It is a spoken pattern. In writing you see it in columns and blog posts.

You can now start a grumble with the right sigh.`,
      nuance: 'ときたら is for complaints, and for a close subject. It can carry fond exasperation, but never plain praise. Use it about a stranger far away and it sounds odd. It is also never used about a person you must show respect to. There is also a set pairing, Xときたら Y, "when it comes to X, it has to be Y": 夏ときたら、冷たいビールだ. That use names the perfect match and carries no complaint. Do not mix the two.',
      buildsOn: 'n5:wa-particle',
      bridge: 'は raises a topic calmly. ときたら raises it with a sigh, about someone or something close to you, and a complaint follows.',
      before: { t: 'うちの犬は、寝てばかりいる。', r: 'うち の いぬ わ、 ねて ばかり いる。', e: 'Our dog does nothing but sleep.' },
      after: { t: 'うちの犬ときたら、寝てばかりいる。', r: 'うち の いぬ と きたら、 ねて ばかり いる。', e: 'Honestly, our dog does nothing but sleep.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + ときたら + complaint', example: 'うちの犬ときたら' }
      ],
      examples: [
        { t: 'うちの息子ときたら、休みの日は昼まで寝ている。', r: 'うち の むすこ と きたら、 やすみ の ひ わ ひる まで ねて いる。', e: 'Honestly, our son sleeps until noon on days off.' },
        { t: 'あの店の店員ときたら、客が来ても挨拶もしない。', r: 'あの みせ の てんいん と きたら、 きゃく が きて も あいさつ も しない。', e: 'Honestly, the clerks at that shop do not even greet a customer who comes in.' },
        { t: '最近の天気ときたら、毎日雨ばかりだ。', r: 'さいきん の てんき と きたら、 まいにち あめ ばかり だ。', e: 'Honestly, the weather lately is rain every single day.' },
        { t: 'ケンときたら、また宿題を忘れたらしい。', r: 'けん と きたら、 また しゅくだい お わすれた らしい。', e: 'Honestly, Ken seems to have forgotten his homework again.' }
      ],
      mistakes: [
        { wrong: '先生ときたら、いつも優しい人だ。(you admire the teacher)', right: '先生は、いつも優しい人だ。', why: 'ときたら brings a complaint. For a calm or kind remark, は is the topic marker.' }
      ],
      patterns: ['ときたら']
    },
    {
      slug: 'tomo-naru-to',
      title: '〜ともなると / 〜ともなれば',
      pattern: 'Noun + ともなると / ともなれば',
      category: 'expression',
      register: 'written',
      meaningShort: '"Once it gets to X": at a high point, things are naturally different.',
      explanation: `It is December. The shops are crowded, the office is full of deadlines, and everyone is busy in a way that they were not in November. You want to say that once the year reaches that point, things are naturally different.

You have **になると** from N4: "when it becomes", as in 十二月になると、忙しい. なる can also take と instead of に, a stiffer "become". Put **も** between と and なる and the point is marked as high: ともなると. A high point, a rank or a stage, and the result expected there: 十二月ともなると、みんな忙しい. When it gets to a level like that, things are different, and no one is surprised.

The noun is a high point, such as a month, a job rank, an age or a stage of life. The ば form, ともなれば, is the same and a little more written. What follows is the natural result: 忙しい, 違う, 責任が重い. It lives in essays and in talk about work and seasons.

You can now say what comes with a rank or a stage, as something to be expected.`,
      nuance: 'ともなると is about what is expected, so it describes a general truth and not a single event. For a plain "when it became", になると is the word. It also needs a noun that is a high point. A baby is not one.',
      buildsOn: 'n4:to-conditional',
      bridge: 'になると is "when it becomes". Swap に for と and put も inside, ともなると, and the point is marked as high: once you reach a level like that, things are naturally different.',
      before: { t: '十二月になると、忙しい。', r: 'じゅうにがつ に なる と、 いそがしい。', e: 'When December comes, I am busy.' },
      after: { t: '十二月ともなると、みんな忙しい。', r: 'じゅうにがつ と も なる と、 みんな いそがしい。', e: 'Once it is December, everyone is busy.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a high point) + ともなると', example: '社長ともなると' },
        { attachesTo: 'noun', rule: 'Noun + ともなれば', example: '十二月ともなれば' }
      ],
      examples: [
        { t: '社長ともなると、責任が重い。', r: 'しゃちょう と も なる と、 せきにん が おもい。', e: 'Once you are president, the responsibility is heavy.' },
        { t: '十二月ともなれば、町はクリスマスの飾りで明るくなる。', r: 'じゅうにがつ と も なれば、 まち わ くりすます の かざり で あかるく なる。', e: 'Once December comes, the town brightens with Christmas decorations.' },
        { t: '大学生ともなれば、自分のことは自分で決めるべきだ。', r: 'だいがくせい と も なれば、 じぶん の こと わ じぶん で きめる べき だ。', e: 'Once you are a university student, you should decide things for yourself.' },
        { t: 'プロの選手ともなると、毎日の練習量が普通の人とは違う。', r: 'ぷろ の せんしゅ と も なる と、 まいにち の れんしゅうりょう が ふつう の ひと と わ ちがう。', e: 'Once you are a professional player, your daily amount of practice is unlike an ordinary person\'s.' }
      ],
      mistakes: [
        { wrong: '十二月ともなると、お金がなくなった。(a single event that happened)', right: '十二月になると、お金がなくなった。', why: 'ともなると states what is naturally expected at a high point. For a plain "when it became", use になると.' },
        { wrong: '赤ちゃんともなると、よく泣く。', right: '赤ちゃんは、よく泣く。', why: 'ともなると needs a noun that is a high point or a rank. A baby is not one.' }
      ],
      patterns: ['ともなると', 'ともなれば']
    },
    {
      slug: 'tomo-arou',
      title: '〜ともあろう',
      pattern: 'Noun + ともあろう + Noun',
      category: 'expression',
      register: 'written',
      meaningShort: '"Someone as senior as X": shock when a person in a high position falls short.',
      explanation: `The president lied. Or the teacher misread a very simple word. These are people from whom you expect a great deal. You want to say that someone in that position should never have done it.

You have **ともなると** from the last lesson: once you reach a high position, things are naturally different, as in 社長ともなると、責任が重い. That sentence expects much of the position and is calm about it. **ともあろう** takes the same high position and is shocked. あろう is ある in its old guessing form, "would be", so ともあろう人 is "a person who would be no less than X". 社長ともあろう人が、うそをついた.

It always sits before a noun, usually 人, 者 or 方, and が marks the shocking act. The act comes after in a form of disbelief or blame: うそをついた, 間違えるとは, 情けない. It is a written, stiff pattern, and it is sometimes used about oneself with a bitter smile.

You can now voice the shock of a fall from a high standard.`,
      nuance: 'ともあろう needs a respected position or a big name. It cannot be used for a small and ordinary role. It criticises and cannot praise.',
      buildsOn: 'tomo-naru-to',
      bridge: 'ともなると expects much of a high position. ともあろう is shocked when the person in it falls short.',
      before: { t: '社長ともなると、責任が重い。', r: 'しゃちょう と も なる と、 せきにん が おもい。', e: 'Once you are president, the responsibility is heavy.' },
      after: { t: '社長ともあろう人が、うそをついた。', r: 'しゃちょう と も あろう ひと が、 うそ お ついた。', e: 'A man who is president, of all people, told a lie.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a high position) + ともあろう + 人 / 者 / 方 + が', example: '先生ともあろう方が' }
      ],
      examples: [
        { t: '教師ともあろう者が、生徒の前でうそをついた。', r: 'きょうし と も あろう もの が、 せいと の まえ で うそ お ついた。', e: 'A teacher, of all people, lied in front of his pupils.' },
        { t: '大臣ともあろう人が、そんな簡単な漢字も読めないとは驚いた。', r: 'だいじん と も あろう ひと が、 そんな かんたん な かんじ も よめない と わ おどろいた。', e: 'I was astonished that a minister of all people could not read such an easy kanji.' },
        { t: '弁護士ともあろう人が、法律を知らなかったのか。', r: 'べんごし と も あろう ひと が、 ほうりつ お しらなかった の か。', e: 'A lawyer, of all people: did he not know the law?' },
        { t: '先生ともあろう方が、約束の時間に遅れてきた。', r: 'せんせい と も あろう かた が、 やくそく の じかん に おくれて きた。', e: 'A teacher, of all people, turned up late for the appointed time.' }
      ],
      mistakes: [
        { wrong: '社長ともなる人が、うそをつくとは情けない。(you are shocked at a particular president)', right: '社長ともあろう人が、うそをつくとは情けない。', why: 'ともなる gives an expectation and is calm. For shock at someone who falls short of their position, ともあろう is the word.' }
      ],
      patterns: ['ともあろう']
    },
    {
      slug: 'taru-mono',
      title: '〜たるもの',
      pattern: 'Noun + たるもの',
      category: 'expression',
      register: 'written',
      meaningShort: '"Anyone who is X": the standard stated beforehand.',
      explanation: `A new president takes the post today. An old teacher wants to give the young one some advice before things go wrong. He does not scold. He states what any president must be.

You have **ともあろう** from the last lesson: the scolding that comes after the fact, as in 社長ともあろう人が、うそをついた. The act has happened. **たるもの** comes before. たる is an old "to be", と and ある run together. It does the job of である in a stiffer voice. もの is "person". 社長たるもの is "anyone who is a president". The standard follows, usually with a rule: 社長たるもの、うそをついてはならない.

The noun is a role with duties: 教師, 親, 医者, 政治家. The main clause says what such a person must or must not do, with べきだ or てはならない. It is a solemn pattern, at home in writing, in speeches and in mottoes.

You can now state what a role requires, and you do it before anyone has failed.`,
      nuance: 'たる is an old "to be" that survives only in this kind of phrase. たるもの names a role with a proud duty. It is rarely used for a role that has no standing, and it is almost never used for yourself.',
      buildsOn: 'tomo-arou',
      bridge: 'ともあろう scolds after the fact. たるもの states the standard beforehand: anyone who is X must behave so. たる is an old "to be".',
      before: { t: '社長ともあろう人が、うそをついた。', r: 'しゃちょう と も あろう ひと が、 うそ お ついた。', e: 'A man who is president, of all people, told a lie.' },
      after: { t: '社長たるもの、うそをついてはならない。', r: 'しゃちょう たる もの、 うそ お ついて わ ならない。', e: 'Anyone who is a president must not lie.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun (a role) + たるもの + duty', example: '教師たるもの' }
      ],
      examples: [
        { t: '教師たるもの、生徒に手本を示さなければならない。', r: 'きょうし たる もの、 せいと に てほん お しめさ なければ ならない。', e: 'A teacher must set an example for his pupils.' },
        { t: '親たるもの、子どもの話をよく聞くべきだ。', r: 'おや たる もの、 こども の はなし お よく きく べき だ。', e: 'A parent should listen well to what the children say.' },
        { t: '医者たるもの、患者の秘密を守る責任がある。', r: 'いしゃ たる もの、 かんじゃ の ひみつ お まもる せきにん が ある。', e: 'A doctor has a duty to keep a patient\'s secrets.' },
        { t: '政治家たるもの、国民の信頼を裏切ってはならない。', r: 'せいじか たる もの、 こくみん の しんらい お うらぎって わ ならない。', e: 'A politician must not betray the trust of the people.' }
      ],
      mistakes: [
        { wrong: '社長ともあろう人は、うそをついてはならない。(you state a rule beforehand)', right: '社長たるもの、うそをついてはならない。', why: 'ともあろう is shock at something that has happened. To state the standard for anyone in the role, use たるもの.' }
      ],
      patterns: ['たるもの']
    },
    {
      slug: 'dano',
      title: '〜だの〜だの',
      pattern: 'Noun / Plain form + だの + Noun / Plain form + だの',
      category: 'expression',
      register: 'casual',
      meaningShort: '"This and that and so on": what someone keeps saying, with a tired tone.',
      explanation: `A friend is moving house. All week you have heard that the rent is too high, the station is too far, the kitchen is too small. You are tired of it and want to say so, in the shape of the list.

You have **やら〜やら** from N2: a jumble of things, as in 宿題やら掃除やらで、忙しい. It says that there is a mix and that it is a lot. **だの〜だの** lists too, but the list is what someone keeps saying: ケンは宿題だの掃除だのと、文句ばかり言う. You hear it in the voice of someone who is tired of the repetition, and the speaker does not quite take it seriously.

Attach it to nouns or plain forms: 暑いだの寒いだの. A な-adjective and a noun drop だ and take だの directly. The list is usually followed by と and a verb of saying, or by a word like 文句 or 言い訳. It is spoken and casual.

You can now list someone's complaints and let them hear that you are tired of it.`,
      nuance: 'だの is a complaining list and never a neutral one. It needs two items or more. It is also a little mocking: the speaker does not take the reasons seriously. If the list is only a mix of things, やら is the word.',
      buildsOn: 'n2:yara',
      bridge: 'やら〜やら lists a jumble. だの〜だの lists what someone keeps saying, and shows you are tired of hearing it.',
      before: { t: '宿題やら掃除やらで、忙しい。', r: 'しゅくだい やら そうじ やら で、 いそがしい。', e: 'I am busy with homework and cleaning and so on.' },
      after: { t: 'ケンは宿題だの掃除だのと、文句ばかり言う。', r: 'けん わ しゅくだい だの そうじ だの と、 もんく ばかり いう。', e: 'Ken does nothing but complain about homework and cleaning and so on.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + だの + Noun + だの', example: '宿題だの掃除だの' },
        { attachesTo: 'verb-plain', rule: 'Plain form + だの + Plain form + だの', example: '暑いだの寒いだの' }
      ],
      examples: [
        { t: '暑いだの寒いだの、うちの父は文句が多い。', r: 'あつい だの さむい だの、 うち の ちち わ もんく が おおい。', e: 'It is too hot, it is too cold: my father complains a lot.' },
        { t: '痛いだの疲れただのと言って、ケンは学校を休んだ。', r: 'いたい だの つかれた だの と いって、 けん わ がっこう お やすんだ。', e: 'Saying it hurt, he was tired and so on, Ken stayed off school.' },
        { t: '金がないだの時間がないだの、言い訳ばかりしている。', r: 'かね が ない だの じかん が ない だの、 いいわけ ばかり して いる。', e: 'No money, no time, and so on: he only makes excuses.' },
        { t: '部屋が狭いだの日当たりが悪いだの、マリアは新しい家に不満ばかりだ。', r: 'へや が せまい だの ひあたり が わるい だの、 まりあ わ あたらしい いえ に ふまん ばかり だ。', e: 'The room is too small, there is no sun, and so on: Maria has nothing but complaints about her new house.' }
      ],
      mistakes: [
        { wrong: '朝は、パンだの卵だの食べた。(a neutral list of breakfast)', right: '朝は、パンや卵を食べた。', why: 'だの is a list of what someone keeps saying, with a tired tone. For a neutral list of things, use や.' },
        { wrong: '寒いだの、文句ばかり言う。', right: '暑いだの寒いだの、文句ばかり言う。', why: 'だの comes in a pair. A single だの leaves the list unfinished.' }
      ],
      patterns: ['だのと', 'だの、']
    },
    {
      slug: 'to-ii-to-ii',
      title: '〜といい〜といい',
      pattern: 'Noun + といい + Noun + といい',
      category: 'expression',
      register: 'written',
      meaningShort: '"Both A and B": two sides of one thing, then a judgement of the whole.',
      explanation: `You are looking at a coat in a shop. You like the colour and you like the cut. You want to say that this coat is good in both ways, and you want the listener to feel that this is the whole coat and not a list.

You have **も〜も** from N5: it counts two things in, as in この服は色もデザインもいい. **といい〜といい** holds up two sides of one thing, one after the other, and then judges the whole: この服は色といいデザインといい、すばらしい. This いい is not "good". It is いう, "to say", in its stem form, so the pattern is "if you speak of A, if you speak of B".

The two nouns are two aspects of the same subject, such as taste and price, or size and sunlight. The judgement after the comma can be good or bad: すばらしい, 文句のつけようがない, 申し分ない, ひどい. It lives in reviews, essays and talk.

You can now judge a thing in two respects, with one sentence.`,
      nuance: 'The two nouns must be two sides of one thing, and the clause after them judges the whole. A plain report of an action cannot follow. For a neutral list, も〜も or と is the word.',
      buildsOn: 'n5:mo-mo',
      bridge: 'も〜も counts two things in. といい〜といい holds up two sides of one thing and then judges the whole.',
      before: { t: 'この服は色もデザインもいい。', r: 'この ふく わ いろ も でざいん も いい。', e: 'This outfit is good in colour and in design.' },
      after: { t: 'この服は色といいデザインといい、すばらしい。', r: 'この ふく わ いろ と いい でざいん と いい、 すばらしい。', e: 'In colour and in design alike, this outfit is wonderful.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun A + といい + Noun B + といい + judgement', example: '色といいデザインといい' }
      ],
      examples: [
        { t: 'この店は、味といい値段といい、文句のつけようがない。', r: 'この みせ わ、 あじ と いい ねだん と いい、 もんく の つけよう が ない。', e: 'This shop is faultless in taste and in price.' },
        { t: 'ケンの部屋は、広さといい日当たりといい、申し分ない。', r: 'けん の へや わ、 ひろさ と いい ひあたり と いい、 もうしぶん ない。', e: 'Ken\'s room is perfect in size and in sunlight.' },
        { t: 'ケンの演奏は、技術といい表現といい、プロにも負けない。', r: 'けん の えんそう わ、 ぎじゅつ と いい ひょうげん と いい、 ぷろ に も まけない。', e: 'Ken\'s playing, in technique and in expression, is a match for the professionals.' },
        { t: '顔といい服といい、泥だらけだ。', r: 'かお と いい ふく と いい、 どろ だらけ だ。', e: 'Face and clothes alike, I am covered in mud.' }
      ],
      mistakes: [
        { wrong: '朝は、パンといい卵といい食べた。(a neutral list of breakfast)', right: '朝は、パンも卵も食べた。', why: 'といい〜といい judges one thing in two respects. To count items in, も〜も is enough.' }
      ],
      patterns: ['といい、']
    },
    {
      slug: 'to-iwazu-to-iwazu',
      title: '〜といわず〜といわず',
      pattern: 'Noun + といわず + Noun + といわず',
      category: 'expression',
      register: 'written',
      meaningShort: '"Not only A, not only B": two examples that stand for everything, everywhere.',
      explanation: `The children have been playing in the field. They are muddy. Not only on the face, and not only on the clothes: everywhere. You want one phrase that says that the two places you name are only examples, and that the whole body is the same.

You have **といい〜といい** from the last lesson: two sides held up, as in 顔といい服といい、泥だらけだ. Now put いう into the ず form you know from N3, いわず: **といわず**. "Not saying A, not saying B." The two nouns are not a choice and not a judgement. They are samples, and the sentence covers everything in the range: 顔といわず服といわず、泥だらけだ.

The two nouns mark the two ends of a range, such as 昼 and 夜, 顔 and 服, 国内 and 海外, or 部屋 and 廊下. What follows is a state that spreads everywhere. It is written, and it is often used with だらけ or with a state of mess.

You can now say "everywhere, without exception" with two quick examples.`,
      nuance: 'といわず needs two nouns that mark the range of a whole. It is not used for a judgement of two sides. For that, といい〜といい is the word. The set is usually a pair like 昼と夜, 顔と服, 国内と海外.',
      buildsOn: 'to-ii-to-ii',
      bridge: 'Put いう into the ず form, いわず: "not only A, not only B". The two examples stand for everything, everywhere.',
      before: { t: '顔といい服といい、泥だらけだ。', r: 'かお と いい ふく と いい、 どろ だらけ だ。', e: 'Face and clothes alike, I am covered in mud.' },
      after: { t: '顔といわず服といわず、泥だらけだ。', r: 'かお と いわず ふく と いわず、 どろ だらけ だ。', e: 'Not only the face, not only the clothes: everything is covered in mud.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun A + といわず + Noun B + といわず', example: '昼といわず夜といわず' }
      ],
      examples: [
        { t: '昼といわず夜といわず、工事の音が聞こえる。', r: 'ひる と いわず よる と いわず、 こうじ の おと が きこえる。', e: 'Day and night alike, the sound of construction can be heard.' },
        { t: '子どもたちは、手といわず顔といわず、絵の具だらけになった。', r: 'こども たち わ、 て と いわず かお と いわず、 えのぐ だらけ に なった。', e: 'The children, hands and face alike, ended up covered in paint.' },
        { t: 'マリアは、国内といわず海外といわず、世界中で講演している。', r: 'まりあ わ、 こくない と いわず かいがい と いわず、 せかいじゅう で こうえん して いる。', e: 'Maria gives talks all over the world, at home and abroad alike.' },
        { t: '部屋といわず廊下といわず、本が積んである。', r: 'へや と いわず ろうか と いわず、 ほん が つんで ある。', e: 'Books are piled up in the rooms and the corridors and everywhere.' }
      ],
      mistakes: [
        { wrong: 'この服は色といわずデザインといわず、すばらしい。(you judge two aspects of one coat)', right: 'この服は色といいデザインといい、すばらしい。', why: 'といわず spreads over a whole range, everywhere. To judge two sides of one thing, use といい〜といい.' },
        { wrong: '顔といわず、泥だらけだ。', right: '顔といわず服といわず、泥だらけだ。', why: 'といわず needs a pair of examples to stand for the whole.' }
      ],
      patterns: ['といわず']
    },
    {
      slug: 'nari-nari',
      title: '〜なり〜なり',
      pattern: 'Noun / Plain present verb + なり + Noun / Plain present verb + なり',
      category: 'expression',
      register: 'written',
      meaningShort: '"Either A or B, whichever suits": examples offered for the listener to choose.',
      explanation: `Someone asks you how to reach the office. You do not want to give a single way. You want to give two examples and let the person pick: call, or write, whichever is easier.

You have **か** from N5, which offers a choice: 電話か手紙で、連絡してください. It names two ways, and the listener picks one. **なり〜なり** offers examples. Each one is a sample of what will do, and the listener is free to pick either or something else: 電話なり手紙なりで、連絡してください. "By phone, by letter, whichever suits."

The items are nouns or plain present verbs: 先生なり友だちなり, 休むなり散歩するなり. What follows is usually advice or a request: てください, たほうがいい, といい. It is not used for a report of what happened. It lives in advice, notices and polite instruction.

You can now give advice that leaves the choice to the other person.`,
      nuance: 'なり〜なり is for advice, requests and orders, which are open. It is not used for a past report. The items need to be of one kind. For a plain choice between two, か is simpler.',
      buildsOn: 'n5:ka-or',
      bridge: 'か offers a choice. なり〜なり offers examples and leaves it to the listener: this, that, whichever suits. Used in advice.',
      before: { t: '電話か手紙で、連絡してください。', r: 'でんわ か てがみ で、 れんらく して ください。', e: 'Please get in touch by phone or by letter.' },
      after: { t: '電話なり手紙なりで、連絡してください。', r: 'でんわ なり てがみ なり で、 れんらく して ください。', e: 'Please get in touch by phone, by letter, whichever suits you.' },
      formations: [
        { attachesTo: 'noun', rule: 'Noun + なり + Noun + なり', example: '電話なり手紙なり' },
        { attachesTo: 'verb-plain', rule: 'Plain present verb + なり + verb + なり', example: '休むなり散歩するなり' }
      ],
      examples: [
        { t: 'わからないことがあれば、先生なり友だちなりに聞いてみるといい。', r: 'わからない こと が あれば、 せんせい なり ともだち なり に きいて みる と いい。', e: 'If there is something you do not understand, try asking the teacher or a friend.' },
        { t: '疲れたら、休むなり散歩するなりして、気分を変えるといい。', r: 'つかれたら、 やすむ なり さんぽ する なり して、 きぶん お かえる と いい。', e: 'When you are tired, rest or go for a walk, and give yourself a change.' },
        { t: '困っているなら、市役所なり警察なりに相談した方がいい。', r: 'こまって いる なら、 しやくしょ なり けいさつ なり に そうだん した ほう が いい。', e: 'If you are in trouble, you had better talk to the city office or the police.' },
        { t: '本なり新聞なりで、調べてから発表してください。', r: 'ほん なり しんぶん なり で、 しらべて から はっぴょう して ください。', e: 'Please look it up in books or newspapers before you present.' }
      ],
      mistakes: [
        { wrong: '昨日は、電話なり手紙なりで連絡した。(a report of what you did)', right: '昨日は、電話か手紙で連絡した。', why: 'なり〜なり offers open examples. It is for advice, not for reports of what happened.' }
      ],
      patterns: ['なりして']
    }
  ]
}

export default chapter
