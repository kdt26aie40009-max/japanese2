/** レベル5：文法・文章表現 */
IJC.registerLevel({
  id: 'L5',
  order: 5,
  jlpt: 'N4',
  title: '{文法|ぶんぽう}・{文章|ぶんしょう}の{表現|ひょうげん}',
  description: '{動詞|どうし}・{形容詞|けいようし}の{形|かたち}と、{文|ぶん}のつなぎ{方|かた}を{学|まな}びます。',
  summary: {
    en: 'Learn N4 grammar: verb forms such as the te-form, potential and conditionals, and how to connect sentences.',
    zh: '学习N4语法：て形、可能形、条件形等动词变化，以及句子的连接方法。',
    ko: 'て형, 가능형, 조건형 같은 N4 문법과 문장을 잇는 방법을 배웁니다.',
    vi: 'Học ngữ pháp N4: thể て, thể khả năng, câu điều kiện và cách nối câu.',
    ne: 'N4 व्याकरण सिक्नुहोस्: て रूप, सक्ने रूप, सर्त र वाक्य जोड्ने तरिका।',
    id: 'Pelajari tata bahasa N4: bentuk te, bentuk potensial, kalimat bersyarat, dan cara menyambung kalimat.'
  },
  topics: [
    '{動詞|どうし}の{丁寧|ていねい}な{形|かたち}（〜ます）',
    '{否定形|ひていけい}・{時制|じせい}（{過去|かこ}）',
    'い{形容詞|けいようし}・な{形容詞|けいようし}',
    '{接続詞|せつぞくし}（そして・でも・だから）',
    '{比較|ひかく}（より・いちばん）',
    'て{形|けい}・〜ています・〜てもいい／〜てはいけない',
    '{普通形|ふつうけい}と{丁寧形|ていねいけい}',
    '〜たい・〜たことがある・{可能形|かのうけい}',
    '{理由|りゆう}と{条件|じょうけん}（から・ので・たら・ば）'
  ],
  stages: [
    {
      id: 's1',
      title: '{動詞|どうし}：ます・ません・ました',
      subtitle: {
        en: 'Verbs: polite, negative, and past forms',
        zh: '动词：礼貌形、否定形和过去形',
        ko: '동사: 정중형·부정형·과거형',
        vi: 'Động từ: thể lịch sự, phủ định và quá khứ',
        ne: 'क्रियापद: विनम्र, नकारात्मक र भूत रूप',
        id: 'Kata kerja: bentuk sopan, negatif, dan lampau'
      },
      intro: [
        { text: '{丁寧|ていねい}に{話|はな}すときは「〜ます」を{使|つか}います。', en: 'Use "-masu" to speak politely.', zh: '礼貌地说话时用「〜ます」。', ko: '정중하게 말할 때는 「〜ます」를 씁니다.', vi: 'Khi nói lịch sự, dùng 「〜ます」.', ne: 'विनम्र भएर बोल्दा 「〜ます」 प्रयोग गर्नुहोस्।', id: 'Gunakan 「〜ます」 untuk berbicara dengan sopan.' },
        { text: '{否定|ひてい}は「〜ません」、{過去|かこ}は「〜ました」です。', en: 'Negative: "-masen". Past: "-mashita".', zh: '否定是「〜ません」，过去是「〜ました」。', ko: '부정은 「〜ません」, 과거는 「〜ました」입니다.', vi: 'Phủ định là 「〜ません」, quá khứ là 「〜ました」.', ne: 'नकारात्मक 「〜ません」 र भूतकाल 「〜ました」 हो।', id: 'Negatif: 「〜ません」. Lampau: 「〜ました」.' },
        { text: '{過去|かこ}の{否定|ひてい}は「〜ませんでした」です。', en: 'Past negative: "-masen deshita".', zh: '过去否定是「〜ませんでした」。', ko: '과거 부정은 「〜ませんでした」입니다.', vi: 'Phủ định quá khứ là 「〜ませんでした」.', ne: 'भूतकालको नकारात्मक 「〜ませんでした」 हो।', id: 'Negatif lampau: 「〜ませんでした」.' }
      ],
      items: [
        { jp: '{食|た}べます', meaning: { en: 'eat (polite)', zh: '吃（礼貌）', ko: '먹습니다', vi: 'ăn (lịch sự)', ne: 'खान्छु (विनम्र)', id: 'makan (sopan)' } },
        { jp: '{食|た}べません', meaning: { en: "don't eat", zh: '不吃', ko: '먹지 않습니다', vi: 'không ăn', ne: 'खाँदिनँ', id: 'tidak makan' } },
        { jp: '{食|た}べました', meaning: { en: 'ate', zh: '吃了', ko: '먹었습니다', vi: 'đã ăn', ne: 'खाएँ', id: 'sudah makan' } },
        { jp: '{食|た}べませんでした', meaning: { en: "didn't eat", zh: '没吃', ko: '먹지 않았습니다', vi: 'đã không ăn', ne: 'खाइनँ', id: 'tidak makan (lampau)' } },
        { jp: '{行|い}きます → {行|い}きました', meaning: { en: 'go → went', zh: '去 → 去了', ko: '갑니다 → 갔습니다', vi: 'đi → đã đi', ne: 'जान्छु → गएँ', id: 'pergi → sudah pergi' }, sentence: '{昨日|きのう}、{銀行|ぎんこう}に{行|い}きました。' },
        { jp: '{見|み}ます → {見|み}ません', meaning: { en: "watch → don't watch", zh: '看 → 不看', ko: '봅니다 → 보지 않습니다', vi: 'xem → không xem', ne: 'हेर्छु → हेर्दिनँ', id: 'menonton → tidak menonton' }, sentence: 'わたしはテレビを{見|み}ません。' },
        { jp: 'する → します', meaning: { en: 'do (plain → polite)', zh: '做（普通形 → 礼貌形）', ko: '하다 → 합니다', vi: 'làm (thể thường → lịch sự)', ne: 'गर्नु (साधारण → विनम्र)', id: 'melakukan (biasa → sopan)' }, sentence: '{毎日|まいにち}、{勉強|べんきょう}します。' }
      ],
      practice: [
        { id: 'L5-s1-p1', type: 'fill', q: '{昨日|きのう}、すしを＿＿。', choices: ['{食|た}べました', '{食|た}べます', '{食|た}べません', '{食|た}べる'], answer: '{食|た}べました', explain: '「{昨日|きのう}」は{過去|かこ}なので「〜ました」です。',
          explainTranslations: {
            en: "Use 〜ました for the action completed yesterday.",
            zh: "昨天做完的事用「〜ました」。",
            ko: "어제 한 일에는 〜ました를 써요.",
            vi: "Dùng 〜ました cho việc đã làm hôm qua.",
            ne: "हिजो गरेको कामका लागि 〜ました प्रयोग हुन्छ।",
            id: "Gunakan 〜ました untuk kegiatan yang selesai kemarin."
          } },
        { id: 'L5-s1-p2', type: 'fill', q: 'わたしはお{酒|さけ}を{飲|の}み＿＿。（{否定|ひてい}の{文|ぶん}）', choices: ['ません', 'ました', 'ます', 'でした'], answer: 'ません' },
        { id: 'L5-s1-p3', type: 'choice', q: '「{行|い}きました」の{意味|いみ}は？', choiceLabels: {
            "went": { zh: '去了', ko: '갔어요', vi: 'đã đi', ne: 'गएँ', id: 'sudah pergi' },
            "go": { zh: '去', ko: '가요', vi: 'đi', ne: 'जान्छु', id: 'pergi' },
            "don't go": { zh: '不去', ko: '가지 않아요', vi: 'không đi', ne: 'जान्नँ', id: 'tidak pergi' },
            "didn't go": { zh: '没去', ko: '가지 않았어요', vi: 'đã không đi', ne: 'गइनँ', id: 'tidak pergi waktu itu' }
          }, choices: ['went', 'go', "don't go", "didn't go"], answer: 'went' }
      ],
      test: [
        { id: 'L5-s1-t1', type: 'fill', q: '{明日|あした}、{東京|とうきょう}へ＿＿。', choices: ['{行|い}きます', '{行|い}きました', '{行|い}きませんでした', '{行|い}った'], answer: '{行|い}きます', explain: '「{明日|あした}」は{未来|みらい}なので「〜ます」です。',
          explainTranslations: {
            en: "Use 〜ます for tomorrow’s plan.",
            zh: "明天的计划用「〜ます」。",
            ko: "내일 할 일에는 〜ます를 써요.",
            vi: "Dùng 〜ます cho dự định ngày mai.",
            ne: "भोलिको योजनाका लागि 〜ます प्रयोग हुन्छ।",
            id: "Gunakan 〜ます untuk rencana besok."
          } },
        { id: 'L5-s1-t2', type: 'fill', q: '{昨日|きのう}は、テレビを＿＿。（{否定|ひてい}の{文|ぶん}）', choices: ['{見|み}ませんでした', '{見|み}ません', '{見|み}ます', '{見|み}ました'], answer: '{見|み}ませんでした' },
        { id: 'L5-s1-t3', type: 'choice', q: '「{食|た}べる」の{丁寧|ていねい}な{形|かたち}は？', choices: ['{食|た}べます', '{食|た}べた', '{食|た}べない', '{食|た}べて'], answer: '{食|た}べます' },
        { id: 'L5-s1-t4', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{本|ほん}', 'を', '{読|よ}み', 'ました'] },
        { id: 'L5-s1-t5', type: 'choice', q: '「{勉強|べんきょう}する」の{過去|かこ}の{丁寧|ていねい}な{形|かたち}は？', choices: ['{勉強|べんきょう}しました', '{勉強|べんきょう}します', '{勉強|べんきょう}しません', '{勉強|べんきょう}した'], answer: '{勉強|べんきょう}しました' }
      ]
    },
    {
      id: 's2',
      title: '{形容詞|けいようし}と{接続詞|せつぞくし}',
      subtitle: {
        en: 'Adjectives and conjunctions',
        zh: '形容词和接续词',
        ko: '형용사와 접속사',
        vi: 'Tính từ và liên từ',
        ne: 'विशेषण र संयोजक',
        id: 'Kata sifat dan kata sambung'
      },
      intro: [
        { text: '{形容詞|けいようし}には「い{形容詞|けいようし}」と「な{形容詞|けいようし}」があります。', en: 'There are two kinds of adjectives: i-adjectives and na-adjectives.', zh: '形容词有「い形容词」和「な形容词」两种。', ko: '형용사에는 い형용사와 な형용사가 있습니다.', vi: 'Có hai loại tính từ: tính từ い và tính từ な.', ne: 'विशेषण दुई प्रकारका छन्: い विशेषण र な विशेषण।', id: 'Ada dua jenis kata sifat: kata sifat-i dan kata sifat-na.' },
        { text: '{接続詞|せつぞくし}は、{文|ぶん}と{文|ぶん}をつなぎます。', en: 'Conjunctions connect sentences.', zh: '接续词用来连接句子。', ko: '접속사는 문장과 문장을 잇습니다.', vi: 'Liên từ dùng để nối các câu.', ne: 'संयोजकले वाक्य र वाक्यलाई जोड्छ।', id: 'Kata sambung menghubungkan kalimat.' }
      ],
      items: [
        { jp: '{高|たか}い → {高|たか}くない', meaning: { en: 'expensive / high → not expensive / not high', zh: '贵／高 → 不贵／不高', ko: '비싸다 / 높다 → 비싸지 않다 / 높지 않다', vi: 'đắt / cao → không đắt / không cao', ne: 'महँगो / अग्लो → महँगो छैन / अग्लो छैन', id: 'mahal / tinggi → tidak mahal / tidak tinggi' }, note: 'い{形容詞|けいようし}：「い」を「くない」にします。' },
        { jp: 'いい → よくない', meaning: { en: 'good → not good', zh: '好 → 不好', ko: '좋다 → 좋지 않다', vi: 'tốt → không tốt', ne: 'राम्रो → राम्रो छैन', id: 'bagus → tidak bagus' }, note: '「いい」は{特別|とくべつ}です。' },
        { jp: '{静|しず}かな{町|まち}', meaning: { en: 'a quiet town', zh: '安静的城镇', ko: '조용한 마을', vi: 'thị trấn yên tĩnh', ne: 'शान्त सहर', id: 'kota yang tenang' }, note: 'な{形容詞|けいようし}：{名詞|めいし}の{前|まえ}で「な」をつけます。' },
        { jp: '{静|しず}かじゃない', meaning: { en: 'not quiet', zh: '不安静', ko: '조용하지 않다', vi: 'không yên tĩnh', ne: 'शान्त छैन', id: 'tidak tenang' } },
        { jp: 'そして', meaning: { en: 'and (also)', zh: '而且；然后', ko: '그리고', vi: 'và; hơn nữa', ne: 'र', id: 'dan; lalu' }, sentence: 'この{部屋|へや}は{広|ひろ}いです。そして、{明|あか}るいです。' },
        { jp: 'でも', meaning: { en: 'but', zh: '但是', ko: '하지만', vi: 'nhưng', ne: 'तर', id: 'tetapi' }, sentence: 'このかばんはいいです。でも、{高|たか}いです。' },
        { jp: 'だから', meaning: { en: 'so; therefore', zh: '所以', ko: '그래서', vi: 'vì vậy', ne: 'त्यसैले', id: 'jadi; karena itu' }, sentence: '{雨|あめ}です。だから、{傘|かさ}を{持|も}っていきます。' }
      ],
      practice: [
        { id: 'L5-s2-p1', type: 'choice', q: '「{高|たか}い」の{否定|ひてい}は？', choices: ['{高|たか}くない', '{高|たか}いない', '{高|たか}じゃない', '{高|たか}いくない'], answer: '{高|たか}くない' },
        { id: 'L5-s2-p2', type: 'fill', q: '{静|しず}か＿＿{町|まち}です。', choices: ['な', 'い', 'の', 'を'], answer: 'な' },
        { id: 'L5-s2-p3', type: 'fill', q: '（{反対|はんたい}の{内容|ないよう}をつなぐ）このケーキはおいしいです。＿＿、{高|たか}くて{買|か}えません。', choices: ['でも', 'そして', 'だから'], answer: 'でも', explain: '{反対|はんたい}のことを{言|い}うときは「でも」です。',
          explainTranslations: {
            en: "でも introduces a contrast.",
            zh: "「でも」表示转折。",
            ko: "でも는 앞말과 대조되는 내용을 이어요.",
            vi: "でも nối hai ý tương phản.",
            ne: "でも ले विपरीत कुरा जोड्छ।",
            id: "でも menghubungkan dua gagasan yang bertentangan."
          } }
      ],
      test: [
        { id: 'L5-s2-t1', type: 'choice', q: '「いい」の{否定|ひてい}は？', choices: ['よくない', 'いくない', 'いいじゃない', 'よいない'], answer: 'よくない' },
        { id: 'L5-s2-t2', type: 'fill', q: '（{理由|りゆう}と{結果|けっか}をつなぐ）{雨|あめ}が{降|ふ}っています。＿＿、{傘|かさ}を{持|も}っていきます。', choices: ['だから', 'でも', 'そして'], answer: 'だから', explain: '{理由|りゆう}と{結果|けっか}をつなぐときは「だから」です。',
          explainTranslations: {
            en: "だから introduces the result of the reason just given.",
            zh: "「だから」承接前面的原因，引出结果。",
            ko: "だから는 앞의 이유에 따른 결과를 이어요.",
            vi: "だから nối nguyên nhân với kết quả.",
            ne: "だから ले कारणपछि परिणाम बताउँछ।",
            id: "だから menghubungkan sebab dengan akibat."
          } },
        { id: 'L5-s2-t3', type: 'fill', q: '（よいところをもう{一|ひと}つ{加|くわ}える）この{部屋|へや}は{広|ひろ}いです。＿＿、{明|あか}るいです。', choices: ['そして', 'でも', 'だから'], answer: 'そして' },
        { id: 'L5-s2-t4', type: 'choice', q: '「{静|しず}か」の{否定|ひてい}は？', choices: ['{静|しず}かじゃない', '{静|しず}かくない', '{静|しず}くない', '{静|しず}かない'], answer: '{静|しず}かじゃない' },
        { id: 'L5-s2-t5', type: 'choice', q: '「{有名|ゆうめい}」はどちらの{形容詞|けいようし}？', choices: ['な{形容詞|けいようし}', 'い{形容詞|けいようし}'], answer: 'な{形容詞|けいようし}', explain: '「{有名|ゆうめい}な{人|ひと}」と{言|い}います。',
          explainTranslations: {
            en: "有名 takes な before a noun, as in 有名な人.",
            zh: "「有名」修饰名词时加「な」，如「有名な人」。",
            ko: "有名な人처럼 명사 앞에서는 有名에 な를 붙여요.",
            vi: "Thêm な sau 有名 khi đứng trước danh từ, như 有名な人.",
            ne: "नामको अगाडि 有名 पछि な थपिन्छ, जस्तै 有名な人।",
            id: "Tambahkan な setelah 有名 sebelum kata benda, seperti 有名な人."
          } }
      ]
    },
    {
      id: 's3',
      title: '{比較|ひかく}：より・いちばん',
      subtitle: {
        en: 'Comparisons: "yori" and "ichiban"',
        zh: '比较：より・いちばん',
        ko: '비교: より·いちばん',
        vi: 'So sánh: より và いちばん',
        ne: 'तुलना: より र いちばん',
        id: 'Perbandingan: より dan いちばん'
      },
      intro: [
        { text: '「AはBより〜です」は、AとBをくらべて、Aのほうが〜という{意味|いみ}です。', en: '"A wa B yori ~ desu" means A is more ~ than B.', zh: '「AはBより〜です」表示A比B更〜。', ko: '「AはBより〜です」는 A가 B보다 더 〜하다는 뜻입니다.', vi: '「AはBより〜です」nghĩa là A ~ hơn B.', ne: '「AはBより〜です」 को अर्थ A, B भन्दा बढी 〜 छ भन्ने हो।', id: '「AはBより〜です」berarti A lebih ~ daripada B.' },
        { text: '2つをくらべるときは「AとBと、どちらが〜ですか」と{聞|き}きます。{答|こた}えは「Aのほうが〜です」。', en: 'To compare two things, ask "A to B to, dochira ga ~ desu ka". Answer: "A no hou ga ~ desu".', zh: '比较两样东西时问「AとBと、どちらが〜ですか」，回答「Aのほうが〜です」。', ko: '두 가지를 비교할 때는 「AとBと、どちらが〜ですか」라고 묻고, 「Aのほうが〜です」로 답합니다.', vi: 'So sánh hai thứ thì hỏi 「AとBと、どちらが〜ですか」, trả lời 「Aのほうが〜です」.', ne: 'दुई कुरा तुलना गर्दा 「AとBと、どちらが〜ですか」 भनेर सोध्नुहोस्। उत्तर: 「Aのほうが〜です」।', id: 'Untuk membandingkan dua hal, tanyakan 「AとBと、どちらが〜ですか」. Jawab: 「Aのほうが〜です」.' },
        { text: '3つ{以上|いじょう}の{中|なか}でいちばんを{言|い}うときは「〜の{中|なか}で、〜がいちばん〜です」。', en: 'For the most among three or more, use "~ no naka de, ~ ga ichiban ~ desu".', zh: '三个以上之中最〜时，用「〜の中で、〜がいちばん〜です」。', ko: '셋 이상 중에서 가장 〜한 것은 「〜の中で、〜がいちばん〜です」라고 합니다.', vi: 'Nói cái nhất trong ba thứ trở lên: 「〜の中で、〜がいちばん〜です」.', ne: 'तीन वा बढीमध्ये सबैभन्दा भन्न 「〜の中で、〜がいちばん〜です」 प्रयोग गर्नुहोस्।', id: 'Untuk yang paling ~ di antara tiga atau lebih: 「〜の中で、〜がいちばん〜です」.' }
      ],
      items: [
        { jp: '{東京|とうきょう}は{大阪|おおさか}より{大|おお}きいです。', meaning: { en: 'Tokyo is bigger than Osaka.', zh: '东京比大阪大。', ko: '도쿄는 오사카보다 큽니다.', vi: 'Tokyo lớn hơn Osaka.', ne: 'टोकियो ओसाका भन्दा ठूलो छ।', id: 'Tokyo lebih besar daripada Osaka.' } },
        { jp: 'バスと{電車|でんしゃ}と、どちらが{速|はや}いですか。', meaning: { en: 'Which is faster, the bus or the train?', zh: '公交车和电车，哪个快？', ko: '버스와 전철 중 어느 쪽이 빠릅니까?', vi: 'Xe buýt và tàu điện, cái nào nhanh hơn?', ne: 'बस र रेलमध्ये कुन छिटो छ?', id: 'Mana yang lebih cepat, bus atau kereta?' } },
        { jp: '{電車|でんしゃ}のほうが{速|はや}いです。', meaning: { en: 'The train is faster.', zh: '电车更快。', ko: '전철 쪽이 빠릅니다.', vi: 'Tàu điện nhanh hơn.', ne: 'रेल बढी छिटो छ।', id: 'Kereta lebih cepat.' } },
        { jp: '{果物|くだもの}の{中|なか}で、{何|なに}がいちばん{好|す}きですか。', meaning: { en: 'Which fruit do you like best?', zh: '水果中你最喜欢什么？', ko: '과일 중에서 무엇을 가장 좋아합니까?', vi: 'Trong các loại trái cây, bạn thích gì nhất?', ne: 'फलफूलमध्ये तपाईंलाई कुन सबैभन्दा मन पर्छ?', id: 'Di antara buah-buahan, apa yang paling kamu suka?' } },
        { jp: 'りんごがいちばん{好|す}きです。', meaning: { en: 'I like apples the best.', zh: '我最喜欢苹果。', ko: '사과를 가장 좋아합니다.', vi: 'Tôi thích táo nhất.', ne: 'मलाई स्याउ सबैभन्दा मन पर्छ।', id: 'Saya paling suka apel.' } },
        { jp: '{今日|きょう}は{昨日|きのう}ほど{寒|さむ}くないです。', meaning: { en: 'Today is not as cold as yesterday.', zh: '今天没有昨天那么冷。', ko: '오늘은 어제만큼 춥지 않습니다.', vi: 'Hôm nay không lạnh bằng hôm qua.', ne: 'आज हिजो जत्तिको जाडो छैन।', id: 'Hari ini tidak sedingin kemarin.' }, note: '「AはBほど〜ない」＝AはBと{同|おな}じぐらい〜ではない。' }
      ],
      practice: [
        { id: 'L5-s3-p1', type: 'fill', q: '{弟|おとうと}はわたし＿＿{背|せ}が{高|たか}いです。', choices: ['より', 'ほう', 'いちばん', 'も'], answer: 'より' },
        { id: 'L5-s3-p2', type: 'fill', q: 'コーヒーと{紅茶|こうちゃ}と、＿＿が{好|す}きですか。', choices: ['どちら', 'どれ', 'どこ', 'だれ'], answer: 'どちら', explain: '2つをくらべるときは「どちら」です。',
          explainTranslations: {
            en: "Use どちら to ask which of two options someone prefers.",
            zh: "询问两者中更喜欢哪一个时用「どちら」。",
            ko: "둘 중 어느 쪽을 더 좋아하는지 물을 때 どちら를 써요.",
            vi: "Dùng どちら để hỏi thích cái nào hơn trong hai lựa chọn.",
            ne: "दुईमध्ये कुन बढी मन पर्छ भनेर सोध्न どちら प्रयोग हुन्छ।",
            id: "Gunakan どちら untuk menanyakan pilihan di antara dua hal."
          } },
        { id: 'L5-s3-p3', type: 'reply', speaker: '{友|とも}だち', context: '{夏|なつ}と{冬|ふゆ}と、どちらが{好|す}きですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['{夏|なつ}のほうが{好|す}きです。', 'はい、{好|す}きです。', '{夏|なつ}より{好|す}きです。', 'いいえ、{夏|なつ}です。'], answer: '{夏|なつ}のほうが{好|す}きです。' },
        { id: 'L5-s3-p4', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{日本|にほん}で', '{富士山|ふじさん}が', 'いちばん', '{高|たか}いです'], alternatives: [['{富士山|ふじさん}が', '{日本|にほん}で', 'いちばん', '{高|たか}いです']] }
      ],
      test: [
        { id: 'L5-s3-t1', type: 'fill', q: '{新幹線|しんかんせん}はバス＿＿{速|はや}いです。', choices: ['より', 'ほど', 'から', 'で'], answer: 'より' },
        { id: 'L5-s3-t2', type: 'fill', q: 'クラスの{中|なか}＿＿、だれがいちばん{若|わか}いですか。', choices: ['で', 'に', 'を', 'が'], answer: 'で' },
        { id: 'L5-s3-t3', type: 'choice', q: '「{犬|いぬ}は{猫|ねこ}より{大|おお}きいです」。{大|おお}きいのはどちらですか。', choices: ['{犬|いぬ}', '{猫|ねこ}', '{同|おな}じ', 'わからない'], answer: '{犬|いぬ}' },
        { id: 'L5-s3-t4', type: 'reply', speaker: '{友|とも}だち', context: 'ラーメンとうどんと、どちらがいいですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['うどんのほうがいいです。', 'はい、いいです。', 'うどんより、です。', 'いいえ、うどんです。'], answer: 'うどんのほうがいいです。' },
        { id: 'L5-s3-t5', type: 'fill', q: '{今日|きょう}は{昨日|きのう}＿＿{暑|あつ}くないです。', choices: ['ほど', 'が', 'のほう', 'いちばん'], answer: 'ほど', explain: '「〜ほど〜ない」の{形|かたち}です。',
          explainTranslations: {
            en: "AはBほど〜ない means A is not as … as B.",
            zh: "「AはBほど〜ない」表示A没有B那么……。",
            ko: "今日は昨日ほど暑くない는 오늘은 어제만큼 덥지 않다는 뜻이에요.",
            vi: "AはBほど〜ない nghĩa là A không … bằng B.",
            ne: "今日は昨日ほど暑くない को अर्थ आज हिजोजति गर्मी छैन भन्ने हो।",
            id: "今日は昨日ほど暑くない berarti hari ini tidak sepanas kemarin."
          } },
        { id: 'L5-s3-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{電車|でんしゃ}', 'のほうが', '{安|やす}い', 'です'] }
      ]
    },
    {
      id: 's4',
      title: 'て{形|けい}のつくり{方|かた}',
      subtitle: {
        en: 'Making the te-form',
        zh: 'て形的变化方法',
        ko: 'て형 만들기',
        vi: 'Cách chia thể て',
        ne: 'て रूप बनाउने तरिका',
        id: 'Cara membuat bentuk te'
      },
      intro: [
        { text: 'て{形|けい}は、{動作|どうさ}をつなぐときや「〜てください」に{使|つか}います。', en: 'The te-form links actions and is used in "-te kudasai".', zh: 'て形用于连接动作，也用于「〜てください」。', ko: 'て형은 동작을 이을 때나 「〜てください」에 씁니다.', vi: 'Thể て dùng để nối các hành động và trong 「〜てください」.', ne: 'て रूप कामहरू जोड्न र 「〜てください」 मा प्रयोग हुन्छ।', id: 'Bentuk te dipakai untuk menyambung tindakan dan dalam 「〜てください」.' },
        { text: '{五段動詞|ごだんどうし}（グループ1）：う・つ・る → って、む・ぶ・ぬ → んで、く → いて、ぐ → いで、す → して。', en: 'Group 1 (godan) verbs: u/tsu/ru → tte, mu/bu/nu → nde, ku → ite, gu → ide, su → shite.', zh: '五段动词（第一类动词）：う・つ・る → って，む・ぶ・ぬ → んで，く → いて，ぐ → いで，す → して。', ko: '1그룹(5단) 동사: う·つ·る → って, む·ぶ·ぬ → んで, く → いて, ぐ → いで, す → して.', vi: 'Động từ nhóm 1 (ngũ đoạn): う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して.', ne: 'समूह १ का क्रिया (गोदान): う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して।', id: 'Kata kerja golongan 1 (godan): う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して.' },
        { text: '「{行|い}く」は「{行|い}って」です。「{食|た}べる」などは「る」を「て」にします。', en: '"Iku" becomes "itte". For verbs like "taberu", change "ru" to "te".', zh: '「行く」变成「行って」。「食べる」这类动词把「る」变成「て」。', ko: '「行く」는 「行って」입니다. 「食べる」 같은 동사는 「る」를 「て」로 바꿉니다.', vi: '「行く」thành「行って」. Động từ như「食べる」thì đổi「る」thành「て」.', ne: '「行く」 बाट 「行って」 हुन्छ। 「食べる」 जस्ता क्रियामा 「る」 लाई 「て」 बनाउनुहोस्।', id: '「行く」menjadi「行って」. Untuk kata kerja seperti「食べる」, ubah「る」menjadi「て」.' }
      ],
      items: [
        { jp: '{買|か}う → {買|か}って', meaning: { en: 'buy', zh: '买', ko: '사다', vi: 'mua', ne: 'किन्नु', id: 'membeli' } },
        { jp: '{飲|の}む → {飲|の}んで', meaning: { en: 'drink', zh: '喝', ko: '마시다', vi: 'uống', ne: 'पिउनु', id: 'minum' } },
        { jp: '{書|か}く → {書|か}いて', meaning: { en: 'write', zh: '写', ko: '쓰다', vi: 'viết', ne: 'लेख्नु', id: 'menulis' } },
        { jp: '{話|はな}す → {話|はな}して', meaning: { en: 'speak', zh: '说', ko: '말하다', vi: 'nói', ne: 'बोल्नु', id: 'berbicara' } },
        { jp: '{行|い}く → {行|い}って', meaning: { en: 'go (irregular)', zh: '去（特殊）', ko: '가다 (예외)', vi: 'đi (bất quy tắc)', ne: 'जानु (विशेष)', id: 'pergi (khusus)' }, note: '「く」で{終|お}わる{動詞|どうし}の{中|なか}で、「{行|い}く」だけ{特別|とくべつ}です。' },
        { jp: '{食|た}べる → {食|た}べて', meaning: { en: 'eat', zh: '吃', ko: '먹다', vi: 'ăn', ne: 'खानु', id: 'makan' }, sentence: '{朝|あさ}ごはんを{食|た}べて、{会社|かいしゃ}に{行|い}きます。' },
        { jp: 'する → して／{来|く}る → {来|き}て', meaning: { en: 'do / come', zh: '做／来', ko: '하다 / 오다', vi: 'làm / đến', ne: 'गर्नु / आउनु', id: 'melakukan / datang' } },
        { jp: 'ちょっと{待|ま}ってください。', meaning: { en: 'Please wait a moment.', zh: '请稍等。', ko: '잠깐 기다려 주세요.', vi: 'Vui lòng đợi một chút.', ne: 'एकछिन पर्खनुहोस्।', id: 'Tolong tunggu sebentar.' } }
      ],
      practice: [
        { id: 'L5-s4-p1', type: 'choice', q: '「{飲|の}む」のて{形|けい}は？', choices: ['{飲|の}んで', '{飲|の}みて', '{飲|の}って', '{飲|の}いて'], answer: '{飲|の}んで' },
        { id: 'L5-s4-p2', type: 'choice', q: '「{書|か}く」のて{形|けい}は？', choices: ['{書|か}いて', '{書|か}って', '{書|か}んで', '{書|か}きて'], answer: '{書|か}いて' },
        { id: 'L5-s4-p3', type: 'fill', q: 'ここに{名前|なまえ}を＿＿ください。', choices: ['{書|か}いて', '{書|か}く', '{書|か}きます', '{書|か}いた'], answer: '{書|か}いて' },
        { id: 'L5-s4-p4', type: 'fill', q: 'シャワーを＿＿、{寝|ね}ます。', choices: ['{浴|あ}びて', '{浴|あ}びる', '{浴|あ}びた', '{浴|あ}びます'], answer: '{浴|あ}びて' }
      ],
      test: [
        { id: 'L5-s4-t1', type: 'choice', q: '「{行|い}く」のて{形|けい}は？', choices: ['{行|い}って', '{行|い}いて', '{行|い}きて', '{行|い}んで'], answer: '{行|い}って', explain: '「{行|い}く」は{特別|とくべつ}で「{行|い}って」です。',
          explainTranslations: {
            en: "行く is an exception. Its て-form is 行って.",
            zh: "「行く」是例外，て形是「行って」。",
            ko: "行く는 예외로 て형이 行って예요.",
            vi: "行く là ngoại lệ. Thể て là 行って.",
            ne: "行く अपवाद हो। यसको て रूप 行って हो।",
            id: "行く adalah pengecualian. Bentuk て-nya ialah 行って."
          } },
        { id: 'L5-s4-t2', type: 'choice', q: '「{待|ま}つ」のて{形|けい}は？', choices: ['{待|ま}って', '{待|ま}ちて', '{待|ま}んで', '{待|ま}いて'], answer: '{待|ま}って' },
        { id: 'L5-s4-t3', type: 'choice', q: '「{泳|およ}ぐ」のて{形|けい}は？', choices: ['{泳|およ}いで', '{泳|およ}いて', '{泳|およ}って', '{泳|およ}んで'], answer: '{泳|およ}いで' },
        { id: 'L5-s4-t4', type: 'fill', q: 'スーパーで{野菜|やさい}を＿＿、{家|いえ}に{帰|かえ}りました。', choices: ['{買|か}って', '{買|か}いて', '{買|か}んで', '{買|か}う'], answer: '{買|か}って' },
        { id: 'L5-s4-t5', type: 'reply', context: '{相手|あいて}が{話|はな}すのが{速|はや}くて、よくわかりません。', q: '{何|なん}と{言|い}いますか。', choices: ['ゆっくり{話|はな}してください。', 'ゆっくり{話|はな}すください。', 'ゆっくり{話|はな}しください。', 'ゆっくり{話|はな}したください。'], answer: 'ゆっくり{話|はな}してください。' },
        { id: 'L5-s4-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{駅|えき}に', '{行|い}って', '{電車|でんしゃ}に', '{乗|の}ります'] }
      ]
    },
    {
      id: 's5',
      title: '〜ています',
      subtitle: {
        en: '"-te imasu": actions in progress and states',
        zh: '「〜ています」：正在进行和状态',
        ko: '「〜ています」: 진행과 상태',
        vi: '「〜ています」: hành động đang diễn ra và trạng thái',
        ne: '「〜ています」: चलिरहेको काम र अवस्था',
        id: '「〜ています」: tindakan yang sedang berlangsung dan keadaan'
      },
      intro: [
        { text: 'て{形|けい}＋「います」で、{今|いま}している{動作|どうさ}を{表|あらわ}します。', en: 'Te-form + "imasu" shows an action happening now.', zh: 'て形＋「います」表示现在正在做的动作。', ko: 'て형＋「います」는 지금 하고 있는 동작을 나타냅니다.', vi: 'Thể て + 「います」 diễn tả hành động đang diễn ra.', ne: 'て रूप + 「います」 ले अहिले भइरहेको काम देखाउँछ।', id: 'Bentuk te + 「います」 menunjukkan tindakan yang sedang dilakukan.' },
        { text: '「{住|す}んでいる」「{結婚|けっこん}している」など、{続|つづ}いている{状態|じょうたい}にも{使|つか}います。', en: 'It also shows a continuing state, such as living somewhere or being married.', zh: '也用于持续的状态，如「住んでいる」「結婚している」。', ko: '「住んでいる」「結婚している」처럼 계속되는 상태에도 씁니다.', vi: 'Cũng dùng cho trạng thái kéo dài như「住んでいる」「結婚している」.', ne: '「住んでいる」, 「結婚している」 जस्ता निरन्तर अवस्थामा पनि प्रयोग हुन्छ।', id: 'Juga untuk keadaan yang berlanjut, seperti「住んでいる」「結婚している」.' },
        { text: '{毎日|まいにち}の{習慣|しゅうかん}や{仕事|しごと}を{言|い}うときにも{使|つか}います。', en: 'It is also used for habits and jobs.', zh: '也用于说日常习惯和工作。', ko: '매일의 습관이나 직업을 말할 때도 씁니다.', vi: 'Cũng dùng để nói về thói quen và công việc.', ne: 'दैनिक बानी र कामबारे भन्दा पनि प्रयोग हुन्छ।', id: 'Juga dipakai untuk kebiasaan dan pekerjaan.' }
      ],
      items: [
        { jp: '{今|いま}、ごはんを{食|た}べています。', meaning: { en: 'I am eating now.', zh: '我现在正在吃饭。', ko: '지금 밥을 먹고 있습니다.', vi: 'Bây giờ tôi đang ăn cơm.', ne: 'म अहिले खाना खाँदैछु।', id: 'Saya sedang makan sekarang.' } },
        { jp: '{雨|あめ}が{降|ふ}っています。', meaning: { en: 'It is raining.', zh: '正在下雨。', ko: '비가 오고 있습니다.', vi: 'Trời đang mưa.', ne: 'पानी परिरहेको छ।', id: 'Sedang hujan.' } },
        { jp: '{大阪|おおさか}に{住|す}んでいます。', meaning: { en: 'I live in Osaka.', zh: '我住在大阪。', ko: '오사카에 살고 있습니다.', vi: 'Tôi sống ở Osaka.', ne: 'म ओसाकामा बस्छु।', id: 'Saya tinggal di Osaka.' } },
        { jp: '{姉|あね}は{結婚|けっこん}しています。', meaning: { en: 'My older sister is married.', zh: '我姐姐已经结婚了。', ko: '언니(누나)는 결혼했습니다.', vi: 'Chị gái tôi đã kết hôn.', ne: 'मेरी दिदी विवाहित हुनुहुन्छ।', id: 'Kakak perempuan saya sudah menikah.' } },
        { jp: '{工場|こうじょう}で{働|はたら}いています。', meaning: { en: 'I work at a factory.', zh: '我在工厂工作。', ko: '공장에서 일하고 있습니다.', vi: 'Tôi làm việc ở nhà máy.', ne: 'म कारखानामा काम गर्छु।', id: 'Saya bekerja di pabrik.' } },
        { jp: '{毎朝|まいあさ}、ジョギングをしています。', meaning: { en: 'I jog every morning.', zh: '我每天早上跑步。', ko: '매일 아침 조깅을 하고 있습니다.', vi: 'Sáng nào tôi cũng chạy bộ.', ne: 'म हरेक बिहान दौडन्छु।', id: 'Saya jogging setiap pagi.' } },
        { jp: 'その{人|ひと}を{知|し}っていますか。— いいえ、{知|し}りません。', meaning: { en: "Do you know that person? — No, I don't.", zh: '你认识那个人吗？——不，不认识。', ko: '그 사람을 압니까? — 아니요, 모릅니다.', vi: 'Bạn có biết người đó không? — Không, tôi không biết.', ne: 'तपाईं त्यो मान्छेलाई चिन्नुहुन्छ? — होइन, चिन्दिनँ।', id: 'Apakah kamu kenal orang itu? — Tidak, saya tidak kenal.' }, note: '「{知|し}っていません」とは{言|い}いません。' }
      ],
      practice: [
        { id: 'L5-s5-p1', type: 'fill', q: '{弟|おとうと}は{今|いま}、{部屋|へや}で{音楽|おんがく}を＿＿。', choices: ['{聞|き}いています', '{聞|き}いてください', '{聞|き}きませんか', '{聞|き}きましょう'], answer: '{聞|き}いています', explain: '「{今|いま}」しているので「〜ています」です。',
          explainTranslations: {
            en: "Use 〜ています for an action in progress now.",
            zh: "正在进行的动作用「〜ています」。",
            ko: "지금 하고 있는 동작에는 〜ています를 써요.",
            vi: "Dùng 〜ています cho hành động đang diễn ra.",
            ne: "अहिले भइरहेको कामका लागि 〜ています प्रयोग हुन्छ।",
            id: "Gunakan 〜ています untuk kegiatan yang sedang berlangsung."
          } },
        { id: 'L5-s5-p2', type: 'fill', q: '{兄|あに}は{東京|とうきょう}に＿＿。', choices: ['{住|す}んでいます', '{住|す}んでください', '{住|す}みましょう', '{住|す}んで'], answer: '{住|す}んでいます' },
        { id: 'L5-s5-p3', type: 'reply', speaker: '{友|とも}だち', context: '{今|いま}、{何|なに}をしていますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['{宿題|しゅくだい}をしています。', '{宿題|しゅくだい}をしてください。', '{宿題|しゅくだい}をしましょう。', '{宿題|しゅくだい}をしませんか。'], answer: '{宿題|しゅくだい}をしています。' }
      ],
      test: [
        { id: 'L5-s5-t1', type: 'fill', q: '{外|そと}は{雪|ゆき}が＿＿。', choices: ['{降|ふ}っています', '{降|ふ}ってください', '{降|ふ}りましょう', '{降|ふ}りたいです'], answer: '{降|ふ}っています' },
        { id: 'L5-s5-t2', type: 'reply', speaker: '{同僚|どうりょう}', context: '{山田|やまだ}さんの{電話番号|でんわばんごう}を{知|し}っていますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['いいえ、{知|し}りません。', 'いいえ、{知|し}っています。', 'いいえ、{知|し}ってください。', 'いいえ、{知|し}りましょう。'], answer: 'いいえ、{知|し}りません。', explain: '「{知|し}っていますか」と{聞|き}かれたときは、「いいえ、{知|し}りません」と{答|こた}えるのが{自然|しぜん}です。',
          explainTranslations: {
            en: "The usual negative reply to 知っていますか is 知りません.",
            zh: "回答「知っていますか」时，通常用「知りません」表示不知道。",
            ko: "知っていますか에 모른다고 답할 때는 보통 知りません이라고 해요.",
            vi: "Khi không biết, thường trả lời 知っていますか bằng 知りません.",
            ne: "知っていますか को नकारात्मक उत्तर प्रायः 知りません हुन्छ।",
            id: "Jawaban negatif yang lazim untuk 知っていますか ialah 知りません."
          } },
        { id: 'L5-s5-t3', type: 'choice', q: '「{姉|あね}は{結婚|けっこん}しています」の{意味|いみ}は？', choices: ['{姉|あね}は{今|いま}、{結婚|けっこん}している{状態|じょうたい}です。', '{姉|あね}は{今|いま}、{結婚式|けっこんしき}をしています。', '{姉|あね}は{明日|あした}、{結婚|けっこん}します。', '{姉|あね}は{結婚|けっこん}したくないです。'], answer: '{姉|あね}は{今|いま}、{結婚|けっこん}している{状態|じょうたい}です。' },
        { id: 'L5-s5-t4', type: 'fill', q: '{父|ちち}は{銀行|ぎんこう}で＿＿。', choices: ['{働|はたら}いています', '{働|はたら}いてください', '{働|はたら}きましょう', '{働|はたら}いて'], answer: '{働|はたら}いています' },
        { id: 'L5-s5-t5', type: 'choice', q: '{正|ただ}しい{文|ぶん}はどれですか。', choices: ['{今|いま}、{手紙|てがみ}を{書|か}いています。', '{今|いま}、{手紙|てがみ}を{書|か}いでいます。', '{今|いま}、{手紙|てがみ}を{書|か}きています。', '{今|いま}、{手紙|てがみ}を{書|か}っています。'], answer: '{今|いま}、{手紙|てがみ}を{書|か}いています。' },
        { id: 'L5-s5-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{子|こ}どもが', '{公園|こうえん}で', '{遊|あそ}んで', 'います'], alternatives: [['{公園|こうえん}で', '{子|こ}どもが', '{遊|あそ}んで', 'います']] }
      ]
    },
    {
      id: 's6',
      title: '〜てもいいです・〜てはいけません',
      subtitle: {
        en: 'Permission and prohibition',
        zh: '许可和禁止',
        ko: '허가와 금지',
        vi: 'Cho phép và cấm đoán',
        ne: 'अनुमति र निषेध',
        id: 'Izin dan larangan'
      },
      intro: [
        { text: '{許可|きょか}をもらいたいときは「〜てもいいですか」と{聞|き}きます。', en: 'Ask for permission with "-te mo ii desu ka".', zh: '想得到许可时问「〜てもいいですか」。', ko: '허락을 받고 싶을 때는 「〜てもいいですか」라고 묻습니다.', vi: 'Xin phép thì hỏi 「〜てもいいですか」.', ne: 'अनुमति माग्दा 「〜てもいいですか」 भनेर सोध्नुहोस्।', id: 'Untuk minta izin, tanyakan 「〜てもいいですか」.' },
        { text: '「〜てはいけません」は「してはだめ」という{意味|いみ}です。ルールや{注意|ちゅうい}でよく{使|つか}います。', en: '"-te wa ikemasen" means you must not do it. It is common in rules and warnings.', zh: '「〜てはいけません」表示"不可以做"，常用于规则和提醒。', ko: '「〜てはいけません」은 "하면 안 된다"는 뜻으로, 규칙이나 주의에 자주 씁니다.', vi: '「〜てはいけません」nghĩa là không được làm. Hay dùng trong quy định và nhắc nhở.', ne: '「〜てはいけません」 को अर्थ "गर्न हुँदैन" हो। नियम र चेतावनीमा धेरै प्रयोग हुन्छ।', id: '「〜てはいけません」berarti tidak boleh. Sering dipakai dalam aturan dan peringatan.' },
        { text: '{断|ことわ}るときは「すみません、ちょっと…」とやわらかく{言|い}います。', en: 'To refuse politely, say "Sumimasen, chotto…".', zh: '拒绝时委婉地说「すみません、ちょっと…」。', ko: '거절할 때는 「すみません、ちょっと…」라고 부드럽게 말합니다.', vi: 'Khi từ chối, nói nhẹ nhàng 「すみません、ちょっと…」.', ne: 'अस्वीकार गर्दा नरम भएर 「すみません、ちょっと…」 भन्नुहोस्।', id: 'Untuk menolak dengan halus, katakan 「すみません、ちょっと…」.' }
      ],
      items: [
        { jp: '{窓|まど}を{開|あ}けてもいいですか。', meaning: { en: 'May I open the window?', zh: '可以开窗吗？', ko: '창문을 열어도 됩니까?', vi: 'Tôi mở cửa sổ được không?', ne: 'के म झ्याल खोल्न सक्छु?', id: 'Bolehkah saya membuka jendela?' } },
        { jp: 'はい、いいですよ。／すみません、ちょっと…。', meaning: { en: "Yes, go ahead. / Sorry, that's a bit…", zh: '好的，可以。／不好意思，有点……', ko: '네, 괜찮아요. / 죄송하지만 좀….', vi: 'Vâng, được. / Xin lỗi, hơi…', ne: 'हुन्छ, गर्नुहोस्। / माफ गर्नुहोस्, अलि…', id: 'Ya, silakan. / Maaf, agak…' } },
        { jp: 'ここで{写真|しゃしん}を{撮|と}ってもいいです。', meaning: { en: 'You may take photos here.', zh: '这里可以拍照。', ko: '여기서 사진을 찍어도 됩니다.', vi: 'Ở đây được chụp ảnh.', ne: 'यहाँ फोटो खिच्न पाइन्छ।', id: 'Boleh memotret di sini.' } },
        { jp: 'ここでたばこを{吸|す}ってはいけません。', meaning: { en: 'You must not smoke here.', zh: '这里不可以吸烟。', ko: '여기서 담배를 피우면 안 됩니다.', vi: 'Không được hút thuốc ở đây.', ne: 'यहाँ चुरोट खान पाइँदैन।', id: 'Dilarang merokok di sini.' } },
        { jp: '{図書館|としょかん}で{大|おお}きい{声|こえ}で{話|はな}してはいけません。', meaning: { en: 'You must not talk loudly in the library.', zh: '在图书馆不可以大声说话。', ko: '도서관에서 큰 소리로 말하면 안 됩니다.', vi: 'Không được nói to trong thư viện.', ne: 'पुस्तकालयमा ठूलो स्वरले बोल्न पाइँदैन।', id: 'Tidak boleh berbicara keras di perpustakaan.' } },
        { jp: 'ごみは{夜|よる}に{出|だ}してはいけません。', meaning: { en: 'You must not put out garbage at night.', zh: '晚上不可以扔垃圾。', ko: '쓰레기는 밤에 내놓으면 안 됩니다.', vi: 'Không được bỏ rác vào ban đêm.', ne: 'राति फोहोर बाहिर राख्न पाइँदैन।', id: 'Sampah tidak boleh dibuang pada malam hari.' }, note: '{地域|ちいき}のごみのルールを{確認|かくにん}しましょう。' },
        { jp: '{鉛筆|えんぴつ}で{書|か}いてもいいですか。', meaning: { en: 'May I write in pencil?', zh: '可以用铅笔写吗？', ko: '연필로 써도 됩니까?', vi: 'Tôi viết bằng bút chì được không?', ne: 'के म पेन्सिलले लेख्न सक्छु?', id: 'Bolehkah saya menulis dengan pensil?' } }
      ],
      practice: [
        { id: 'L5-s6-p1', type: 'fill', q: 'トイレを＿＿もいいですか。', choices: ['{使|つか}って', '{使|つか}う', '{使|つか}い', '{使|つか}った'], answer: '{使|つか}って' },
        { id: 'L5-s6-p2', type: 'fill', q: 'ここに{車|くるま}を{止|と}めて＿＿いけません。', choices: ['は', 'の', 'が', 'を'], answer: 'は' },
        { id: 'L5-s6-p3', type: 'reply', speaker: '{友|とも}だち', context: 'この{本|ほん}、{借|か}りてもいい？', q: '{何|なん}と{答|こた}えますか。', choices: ['うん、いいよ。', 'うん、{借|か}りてはいけない。', 'いいえ、どういたしまして。', 'はい、{借|か}ります。'], answer: 'うん、いいよ。' },
        { id: 'L5-s6-p4', type: 'picture', image: '🚭', imageLabel: 'no smoking', q: 'このマークの{意味|いみ}は？', choices: ['たばこを{吸|す}ってはいけません。', 'たばこを{吸|す}ってもいいです。', 'たばこを{買|か}ってください。', 'たばこを{売|う}っています。'], answer: 'たばこを{吸|す}ってはいけません。' }
      ],
      test: [
        { id: 'L5-s6-t1', type: 'fill', q: '{試験|しけん}のとき、{辞書|じしょ}を{見|み}ては＿＿。', choices: ['いけません', 'いいです', 'ください', 'います'], answer: 'いけません' },
        { id: 'L5-s6-t2', type: 'reply', speaker: '{先生|せんせい}', context: 'じゃあ、{今日|きょう}はもう{帰|かえ}ってもいいですよ。', q: '{何|なん}と{答|こた}えますか。', choices: ['ありがとうございます。{失礼|しつれい}します。', 'はい、{帰|かえ}ってはいけません。', 'いいえ、{帰|かえ}ってもいいです。', 'いただきます。'], answer: 'ありがとうございます。{失礼|しつれい}します。' },
        { id: 'L5-s6-t3', type: 'choice', q: '「{病院|びょういん}の{中|なか}で{電話|でんわ}をかけてはいけません」。どうしますか。', choices: ['{電話|でんわ}をかけません。', '{電話|でんわ}をかけます。', '{大|おお}きい{声|こえ}で{話|はな}します。', '{電話|でんわ}を{買|か}います。'], answer: '{電話|でんわ}をかけません。' },
        { id: 'L5-s6-t4', type: 'fill', q: 'すみません、ここに{座|すわ}っても＿＿ですか。', choices: ['いい', 'よく', 'よくて', 'ください'], answer: 'いい' },
        { id: 'L5-s6-t5', type: 'picture', image: '📵', imageLabel: 'no phones', q: 'このマークの{意味|いみ}は？', choices: ['スマホを{使|つか}ってはいけません。', 'スマホを{使|つか}ってもいいです。', 'スマホを{充電|じゅうでん}できます。', 'スマホを{売|う}っています。'], answer: 'スマホを{使|つか}ってはいけません。' },
        { id: 'L5-s6-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['ここで', '{写真|しゃしん}を', '{撮|と}っても', 'いいですか'], alternatives: [['{写真|しゃしん}を', 'ここで', '{撮|と}っても', 'いいですか']] }
      ]
    },
    {
      id: 's7',
      title: '{普通形|ふつうけい}と{丁寧形|ていねいけい}',
      subtitle: {
        en: 'Plain form and polite form',
        zh: '普通形和礼貌形',
        ko: '보통형과 정중형',
        vi: 'Thể thường và thể lịch sự',
        ne: 'साधारण रूप र विनम्र रूप',
        id: 'Bentuk biasa dan bentuk sopan'
      },
      intro: [
        { text: '{友|とも}だちや{家族|かぞく}とは{普通形|ふつうけい}（{行|い}く・{行|い}かない・{行|い}った）で{話|はな}します。', en: 'With friends and family, people use the plain form (iku, ikanai, itta).', zh: '和朋友、家人说话时用普通形（行く・行かない・行った）。', ko: '친구나 가족과는 보통형(行く·行かない·行った)으로 말합니다.', vi: 'Với bạn bè và gia đình, dùng thể thường (行く・行かない・行った).', ne: 'साथी र परिवारसँग साधारण रूप (行く・行かない・行った) मा बोलिन्छ।', id: 'Dengan teman dan keluarga, orang memakai bentuk biasa (行く・行かない・行った).' },
        { text: '{初|はじ}めて{会|あ}う{人|ひと}・{目上|めうえ}の{人|ひと}・{仕事|しごと}では{丁寧形|ていねいけい}（〜ます・〜です）を{使|つか}います。', en: 'With new people, seniors, and at work, use the polite form (-masu, -desu).', zh: '对初次见面的人、长辈和在工作中用礼貌形（〜ます・〜です）。', ko: '처음 만나는 사람, 윗사람, 직장에서는 정중형(〜ます·〜です)을 씁니다.', vi: 'Với người mới gặp, người trên và ở nơi làm việc, dùng thể lịch sự (〜ます・〜です).', ne: 'पहिलो पटक भेटेको मान्छे, ठूला मान्छे र काममा विनम्र रूप (〜ます・〜です) प्रयोग गर्नुहोस्।', id: 'Dengan orang baru, atasan atau orang yang lebih tua, dan di tempat kerja, pakai bentuk sopan (〜ます・〜です).' },
        { text: 'ない{形|けい}：{行|い}く→{行|い}かない。た{形|けい}は、て{形|けい}の{最後|さいご}の「て」を「た」に、「で」を「だ」にします（{行|い}って→{行|い}った、{読|よ}んで→{読|よ}んだ）。', en: 'Negative: 行く → 行かない. To form the past, change the final て to た or で to だ (行って → 行った, 読んで → 読んだ).', zh: 'ない形：行く→行かない。变成た形时，把て形末尾的「て」换成「た」，「で」换成「だ」（行って→行った、読んで→読んだ）。', ko: 'ない형: 行く→行かない. た형은 て형 끝의 て를 た로, で를 だ로 바꿉니다(行って→行った, 読んで→読んだ).', vi: 'Thể ない: 行く → 行かない. Để tạo thể た, đổi て ở cuối thể て thành た hoặc で thành だ (行って → 行った, 読んで → 読んだ).', ne: 'ない रूप: 行く → 行かない। た रूप बनाउन て रूपको अन्तिम て लाई た र で लाई だ मा बदल्नुहोस् (行って → 行った, 読んで → 読んだ)।', id: 'Bentuk nai: 行く → 行かない. Untuk membuat bentuk ta, ubah akhiran て menjadi た atau で menjadi だ (行って → 行った, 読んで → 読んだ).' }
      ],
      items: [
        { jp: '{行|い}きます ＝ {行|い}く', meaning: { en: 'go', zh: '去', ko: '가다', vi: 'đi', ne: 'जानु', id: 'pergi' } },
        { jp: '{行|い}きません ＝ {行|い}かない', meaning: { en: "don't go", zh: '不去', ko: '가지 않다', vi: 'không đi', ne: 'नजानु', id: 'tidak pergi' } },
        { jp: '{行|い}きました ＝ {行|い}った', meaning: { en: 'went', zh: '去了', ko: '갔다', vi: 'đã đi', ne: 'गयो', id: 'sudah pergi' } },
        { jp: '{行|い}きませんでした ＝ {行|い}かなかった', meaning: { en: "didn't go", zh: '没去', ko: '가지 않았다', vi: 'đã không đi', ne: 'गएन', id: 'tidak pergi (lampau)' } },
        { jp: '{食|た}べません ＝ {食|た}べない', meaning: { en: "don't eat", zh: '不吃', ko: '먹지 않다', vi: 'không ăn', ne: 'नखानु', id: 'tidak makan' } },
        { jp: 'あります ＝ ある／ありません ＝ ない', meaning: { en: "there is / there isn't", zh: '有／没有', ko: '있다 / 없다', vi: 'có / không có', ne: 'छ / छैन', id: 'ada / tidak ada' }, note: '「あらない」とは{言|い}いません。' },
        { jp: '{学生|がくせい}です ＝ {学生|がくせい}だ', meaning: { en: 'am a student', zh: '是学生', ko: '학생이다', vi: 'là sinh viên', ne: 'विद्यार्थी हो', id: 'adalah pelajar' }, note: '{友|とも}だちとの{会話|かいわ}では「{学生|がくせい}だよ」「{学生|がくせい}」とも{言|い}います。' },
        { jp: '{明日|あした}、{来|く}る？ — うん、{行|い}く。', meaning: { en: "Are you coming tomorrow? — Yeah, I'll go.", zh: '明天来吗？——嗯，去。', ko: '내일 와? — 응, 갈게.', vi: 'Mai bạn đến không? — Ừ, mình đi.', ne: 'भोलि आउँछौ? — अँ, आउँछु।', id: 'Besok datang? — Iya, aku datang.' } }
      ],
      practice: [
        { id: 'L5-s7-p1', type: 'choice', q: '「{飲|の}みません」の{普通形|ふつうけい}は？', choices: ['{飲|の}まない', '{飲|の}みない', '{飲|の}むない', '{飲|の}まなかった'], answer: '{飲|の}まない' },
        { id: 'L5-s7-p2', type: 'choice', q: '「{書|か}きました」の{普通形|ふつうけい}は？', choices: ['{書|か}いた', '{書|か}きた', '{書|か}った', '{書|か}いだ'], answer: '{書|か}いた' },
        { id: 'L5-s7-p3', type: 'reply', speaker: '{友|とも}だち', context: '{昨日|きのう}の{映画|えいが}、{見|み}た？', q: '{映画|えいが}を{見|み}ました。{友|とも}だちに{普通形|ふつうけい}で{何|なん}と{答|こた}えますか。', choices: ['うん、{見|み}た。おもしろかったよ。', 'はい、{見|み}ませんでした。', 'うん、{見|み}ない。', 'いいえ、{見|み}ています。'], answer: 'うん、{見|み}た。おもしろかったよ。' },
        { id: 'L5-s7-p4', type: 'choice', q: '{会社|かいしゃ}の{上司|じょうし}に{話|はな}します。どれがいいですか。', choices: ['{明日|あした}、{休|やす}みます。', '{明日|あした}、{休|やす}む。', '{明日|あした}、{休|やす}むよ。', '{明日|あした}、{休|やす}むね。'], answer: '{明日|あした}、{休|やす}みます。', explain: '{上司|じょうし}には{丁寧形|ていねいけい}を{使|つか}います。',
          explainTranslations: {
            en: "Use polite forms when speaking to your supervisor.",
            zh: "对上司说话时用礼貌体。",
            ko: "상사에게는 정중체를 써요.",
            vi: "Dùng thể lịch sự khi nói với cấp trên.",
            ne: "हाकिमसँग बोल्दा विनम्र रूप प्रयोग गर्नुहोस्।",
            id: "Gunakan bentuk sopan saat berbicara dengan atasan."
          } }
      ],
      test: [
        { id: 'L5-s7-t1', type: 'choice', q: '「ありません」の{普通形|ふつうけい}は？', choices: ['ない', 'あらない', 'ありない', 'あるない'], answer: 'ない' },
        { id: 'L5-s7-t2', type: 'choice', q: '「{待|ま}ちました」の{普通形|ふつうけい}は？', choices: ['{待|ま}った', '{待|ま}ちた', '{待|ま}んだ', '{待|ま}いた'], answer: '{待|ま}った' },
        { id: 'L5-s7-t3', type: 'choice', q: '「{来|き}ません」の{普通形|ふつうけい}は？', choices: ['こない', 'きない', 'くない', 'くらない'], answer: 'こない' },
        { id: 'L5-s7-t4', type: 'choice', q: '「{行|い}かなかった」の{丁寧形|ていねいけい}は？', choices: ['{行|い}きませんでした', '{行|い}きません', '{行|い}きました', '{行|い}きます'], answer: '{行|い}きませんでした' },
        { id: 'L5-s7-t5', type: 'reply', speaker: '{友|とも}だち', context: 'ねえ、{日曜日|にちようび}、ひま？', q: '{日曜日|にちようび}は{予定|よてい}がありません。{何|なん}と{答|こた}えますか。', choices: ['うん、ひまだよ。', 'うん、ひまでした。', 'いいえ、ひまです。', 'うん、ひまじゃない。'], answer: 'うん、ひまだよ。' },
        { id: 'L5-s7-t6', type: 'choice', q: '{友|とも}だちとの{会話|かいわ}です。{正|ただ}しいのはどれですか。', choices: ['もう{晩|ばん}ごはん{食|た}べた？', 'もう{晩|ばん}ごはん{食|た}べるた？', 'もう{晩|ばん}ごはん{食|た}べないた？', 'もう{晩|ばん}ごはん{食|た}べった？'], answer: 'もう{晩|ばん}ごはん{食|た}べた？' }
      ]
    },
    {
      id: 's8',
      title: '〜たいです・〜たことがあります',
      subtitle: {
        en: 'Wants and experiences',
        zh: '愿望和经验',
        ko: '희망과 경험',
        vi: 'Mong muốn và kinh nghiệm',
        ne: 'इच्छा र अनुभव',
        id: 'Keinginan dan pengalaman'
      },
      intro: [
        { text: 'ます{形|けい}の「ます」を「たい」にすると、{自分|じぶん}のしたいことを{言|い}えます。', en: 'Change "masu" to "tai" to say what you want to do.', zh: '把ます形的「ます」换成「たい」，就能说自己想做的事。', ko: 'ます형의 「ます」를 「たい」로 바꾸면 하고 싶은 일을 말할 수 있습니다.', vi: 'Đổi「ます」thành「たい」để nói điều mình muốn làm.', ne: 'ます रूपको 「ます」 लाई 「たい」 बनाउँदा आफूले गर्न चाहेको कुरा भन्न सकिन्छ।', id: 'Ubah「ます」menjadi「たい」untuk mengatakan apa yang ingin kamu lakukan.' },
        { text: '「〜たい」の{否定|ひてい}は「〜たくないです」です。', en: 'The negative of "-tai" is "-takunai desu".', zh: '「〜たい」的否定是「〜たくないです」。', ko: '「〜たい」의 부정은 「〜たくないです」입니다.', vi: 'Phủ định của「〜たい」là「〜たくないです」.', ne: '「〜たい」 को नकारात्मक 「〜たくないです」 हो।', id: 'Bentuk negatif「〜たい」adalah「〜たくないです」.' },
        { text: 'た{形|けい}＋「ことがあります」で、{今|いま}までの{経験|けいけん}を{言|い}います。', en: 'Ta-form + "koto ga arimasu" talks about past experiences.', zh: 'た形＋「ことがあります」表示以前的经验。', ko: 'た형＋「ことがあります」로 지금까지의 경험을 말합니다.', vi: 'Thể た + 「ことがあります」 nói về kinh nghiệm đã từng.', ne: 'た रूप + 「ことがあります」 ले अहिलेसम्मको अनुभव बताउँछ।', id: 'Bentuk ta + 「ことがあります」 menyatakan pengalaman.' }
      ],
      items: [
        { jp: '{飲|の}みます → {飲|の}みたいです', meaning: { en: 'want to drink', zh: '想喝', ko: '마시고 싶습니다', vi: 'muốn uống', ne: 'पिउन चाहन्छु', id: 'ingin minum' } },
        { jp: '{日本|にほん}で{働|はたら}きたいです。', meaning: { en: 'I want to work in Japan.', zh: '我想在日本工作。', ko: '일본에서 일하고 싶습니다.', vi: 'Tôi muốn làm việc ở Nhật.', ne: 'म जापानमा काम गर्न चाहन्छु।', id: 'Saya ingin bekerja di Jepang.' } },
        { jp: '{今日|きょう}は{出|で}かけたくないです。', meaning: { en: "I don't want to go out today.", zh: '今天不想出门。', ko: '오늘은 외출하고 싶지 않습니다.', vi: 'Hôm nay tôi không muốn ra ngoài.', ne: 'आज बाहिर जान मन छैन।', id: 'Hari ini saya tidak ingin keluar.' } },
        { jp: '{何|なに}が{食|た}べたいですか。', meaning: { en: 'What do you want to eat?', zh: '你想吃什么？', ko: '무엇을 먹고 싶습니까?', vi: 'Bạn muốn ăn gì?', ne: 'तपाईं के खान चाहनुहुन्छ?', id: 'Kamu ingin makan apa?' }, note: '「〜が{食|た}べたい」も「〜を{食|た}べたい」も{使|つか}います。' },
        { jp: '{富士山|ふじさん}に{登|のぼ}ったことがあります。', meaning: { en: 'I have climbed Mt. Fuji.', zh: '我爬过富士山。', ko: '후지산에 올라간 적이 있습니다.', vi: 'Tôi đã từng leo núi Phú Sĩ.', ne: 'म फुजी हिमाल चढेको छु।', id: 'Saya pernah mendaki Gunung Fuji.' } },
        { jp: '{納豆|なっとう}を{食|た}べたことがありますか。', meaning: { en: 'Have you ever eaten natto?', zh: '你吃过纳豆吗？', ko: '낫토를 먹어 본 적이 있습니까?', vi: 'Bạn đã từng ăn natto chưa?', ne: 'तपाईंले कहिल्यै नात्तो खानुभएको छ?', id: 'Pernahkah kamu makan natto?' } },
        { jp: 'いいえ、{一度|いちど}もありません。', meaning: { en: 'No, never.', zh: '不，一次也没有。', ko: '아니요, 한 번도 없습니다.', vi: 'Không, chưa lần nào.', ne: 'होइन, एक पटक पनि छैन।', id: 'Tidak, belum pernah sekali pun.' } }
      ],
      practice: [
        { id: 'L5-s8-p1', type: 'fill', q: '{冷|つめ}たい{水|みず}が{飲|の}み＿＿です。', choices: ['たい', 'たく', 'て', 'ます'], answer: 'たい' },
        { id: 'L5-s8-p2', type: 'fill', q: '（{経験|けいけん}を{話|はな}す）{沖縄|おきなわ}に{行|い}った＿＿があります。', choices: ['こと', 'もの', 'ところ', 'とき'], answer: 'こと' },
        { id: 'L5-s8-p3', type: 'reply', speaker: '{同僚|どうりょう}', context: '{着物|きもの}を{着|き}たことがありますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['いいえ、まだありません。', 'いいえ、{着|き}たいじゃないです。', 'はい、{着|き}ます。', 'はい、{着|き}てください。'], answer: 'いいえ、まだありません。' },
        { id: 'L5-s8-p4', type: 'choice', q: '「{行|い}きたくないです」の{意味|いみ}に{近|ちか}いのはどれですか。', choices: ['{行|い}くのはいやです。', '{行|い}くのが{楽|たの}しみです。', 'もう{行|い}きました。', '{行|い}くことができます。'], answer: '{行|い}くのはいやです。' }
      ],
      test: [
        { id: 'L5-s8-t1', type: 'choice', q: '「{会|あ}います」を「〜たい」の{形|かたち}にすると？', choices: ['{会|あ}いたいです', '{会|あ}ったいです', '{会|あ}うたいです', '{会|あ}いてたいです'], answer: '{会|あ}いたいです' },
        { id: 'L5-s8-t2', type: 'fill', q: '（{経験|けいけん}を{聞|き}く）{日本|にほん}の{温泉|おんせん}に＿＿ことがありますか。', choices: ['{入|はい}った', '{入|はい}る', '{入|はい}って', '{入|はい}ります'], answer: '{入|はい}った', explain: '{経験|けいけん}は「た{形|けい}＋ことがあります」です。',
          explainTranslations: {
            en: "Use the た-form + ことがあります for past experience.",
            zh: "用た形加「ことがあります」表示过去的经历。",
            ko: "경험을 말할 때 た형에 ことがあります를 붙여요.",
            vi: "Dùng thể た + ことがあります để nói về trải nghiệm.",
            ne: "अनुभव बताउन た रूपपछि ことがあります राखिन्छ।",
            id: "Gunakan bentuk た + ことがあります untuk menyatakan pengalaman."
          } },
        { id: 'L5-s8-t3', type: 'fill', q: '{疲|つか}れたので、{今日|きょう}は{何|なに}も＿＿。', choices: ['したくないです', 'したいです', 'したことがあります', 'しています'], answer: 'したくないです' },
        { id: 'L5-s8-t4', type: 'reply', speaker: '{友|とも}だち', context: '{週末|しゅうまつ}、{何|なに}がしたい？', q: '{何|なん}と{答|こた}えますか。', choices: ['{海|うみ}に{行|い}きたいな。', '{海|うみ}に{行|い}ったことがある。', '{海|うみ}に{行|い}っている。', '{海|うみ}に{行|い}ってはいけない。'], answer: '{海|うみ}に{行|い}きたいな。' },
        { id: 'L5-s8-t5', type: 'choice', q: '「{新幹線|しんかんせん}に{乗|の}ったことがあります」の{意味|いみ}は？', choices: ['{前|まえ}に{乗|の}った{経験|けいけん}があります。', '{今|いま}、{乗|の}っています。', 'これから{乗|の}ります。', '{乗|の}りたいです。'], answer: '{前|まえ}に{乗|の}った{経験|けいけん}があります。' },
        { id: 'L5-s8-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{北海道|ほっかいどう}に', '{行|い}った', 'ことが', 'あります'] }
      ]
    },
    {
      id: 's9',
      title: '{可能形|かのうけい}：〜える・〜られる',
      subtitle: {
        en: 'Potential form: "can do"',
        zh: '可能形：能做',
        ko: '가능형: ~할 수 있다',
        vi: 'Thể khả năng: có thể làm',
        ne: 'सक्ने रूप: गर्न सक्नु',
        id: 'Bentuk potensial: bisa melakukan'
      },
      intro: [
        { text: '「できる」と{言|い}いたいときは{可能形|かのうけい}を{使|つか}います。', en: 'Use the potential form to say you can do something.', zh: '想说"能做"时用可能形。', ko: '"할 수 있다"고 말하고 싶을 때는 가능형을 씁니다.', vi: 'Muốn nói "có thể làm" thì dùng thể khả năng.', ne: '"गर्न सक्छु" भन्न सक्ने रूप प्रयोग गर्नुहोस्।', id: 'Gunakan bentuk potensial untuk mengatakan bisa melakukan sesuatu.' },
        { text: '{五段動詞|ごだんどうし}（グループ1）：{書|か}く→{書|か}ける、{話|はな}す→{話|はな}せる。{最後|さいご}の「う」の{音|おと}を「え」の{音|おと}にして「る」をつけます。', en: 'Group 1 (godan) verbs: Kaku → kakeru, hanasu → hanaseru: change the last u-sound to an e-sound and add "ru".', zh: '五段动词（第一类动词）：書く→書ける，話す→話せる：把最后的う段音变成え段音，再加「る」。', ko: '1그룹(5단) 동사: 書く→書ける, 話す→話せる: 마지막 う단 소리를 え단으로 바꾸고 「る」를 붙입니다.', vi: 'Động từ nhóm 1 (ngũ đoạn): 書く→書ける, 話す→話せる: đổi âm cuối hàng う sang hàng え rồi thêm「る」.', ne: 'समूह १ का क्रिया (गोदान): 書く→書ける, 話す→話せる: अन्तिम う ध्वनिलाई え ध्वनि बनाएर 「る」 थप्नुहोस्।', id: 'Kata kerja golongan 1 (godan): 書く→書ける, 話す→話せる: ubah bunyi akhir -u menjadi -e lalu tambah「る」.' },
        { text: '{食|た}べる→{食|た}べられる、{来|く}る→{来|こ}られる、する→できる。', en: 'Taberu → taberareru, kuru → korareru, suru → dekiru.', zh: '食べる→食べられる，来る→来られる，する→できる。', ko: '食べる→食べられる, 来る→来られる, する→できる.', vi: '食べる→食べられる, 来る→来られる, する→できる.', ne: '食べる→食べられる, 来る→来られる, する→できる।', id: '食べる→食べられる, 来る→来られる, する→できる.' },
        { text: '{可能形|かのうけい}の{前|まえ}では、「を」が「が」になることが{多|おお}いです。', en: 'Before a potential verb, "o" often changes to "ga".', zh: '可能形前面的「を」常常变成「が」。', ko: '가능형 앞에서는 「を」가 「が」로 바뀌는 경우가 많습니다.', vi: 'Trước thể khả năng, 「を」thường đổi thành「が」.', ne: 'सक्ने रूपअघि 「を」 प्रायः 「が」 हुन्छ।', id: 'Sebelum bentuk potensial,「を」sering berubah menjadi「が」.' }
      ],
      items: [
        { jp: '{話|はな}す → {話|はな}せる', meaning: { en: 'can speak', zh: '会说', ko: '말할 수 있다', vi: 'có thể nói', ne: 'बोल्न सक्नु', id: 'bisa berbicara' }, sentence: '{日本語|にほんご}が{少|すこ}し{話|はな}せます。' },
        { jp: '{読|よ}む → {読|よ}める', meaning: { en: 'can read', zh: '会读', ko: '읽을 수 있다', vi: 'có thể đọc', ne: 'पढ्न सक्नु', id: 'bisa membaca' }, sentence: 'ひらがなが{読|よ}めます。' },
        { jp: '{泳|およ}ぐ → {泳|およ}げる', meaning: { en: 'can swim', zh: '会游泳', ko: '헤엄칠 수 있다', vi: 'có thể bơi', ne: 'पौडन सक्नु', id: 'bisa berenang' } },
        { jp: '{見|み}る → {見|み}られる', meaning: { en: 'can see / watch', zh: '能看', ko: '볼 수 있다', vi: 'có thể xem', ne: 'हेर्न सक्नु', id: 'bisa melihat / menonton' } },
        { jp: '{来|く}る → {来|こ}られる', meaning: { en: 'can come', zh: '能来', ko: '올 수 있다', vi: 'có thể đến', ne: 'आउन सक्नु', id: 'bisa datang' }, sentence: '{明日|あした}、{来|こ}られますか。' },
        { jp: '{運転|うんてん}する → {運転|うんてん}できる', meaning: { en: 'can drive', zh: '会开车', ko: '운전할 수 있다', vi: 'có thể lái xe', ne: 'गाडी चलाउन सक्नु', id: 'bisa menyetir' } },
        { jp: '{漢字|かんじ}はまだ{書|か}けません。', meaning: { en: "I can't write kanji yet.", zh: '我还不会写汉字。', ko: '한자는 아직 못 씁니다.', vi: 'Tôi chưa viết được chữ Hán.', ne: 'म अझै खान्जी लेख्न सक्दिनँ।', id: 'Saya belum bisa menulis kanji.' } }
      ],
      practice: [
        { id: 'L5-s9-p1', type: 'choice', q: '「{書|か}く」の{可能形|かのうけい}は？', choices: ['{書|か}ける', '{書|か}かれる', '{書|か}きれる', '{書|か}けれる'], answer: '{書|か}ける' },
        { id: 'L5-s9-p2', type: 'fill', q: 'わたしは{車|くるま}の{運転|うんてん}が＿＿。', choices: ['できます', 'します', 'しています', 'しましょう'], answer: 'できます' },
        { id: 'L5-s9-p3', type: 'fill', q: 'カタカナ＿＿{読|よ}めます。', choices: ['が', 'で', 'に', 'へ'], answer: 'が' },
        { id: 'L5-s9-p4', type: 'reply', speaker: '{店長|てんちょう}', context: '{土曜日|どようび}、{働|はたら}けますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['すみません、{土曜日|どようび}は{働|はたら}けません。', 'すみません、{働|はたら}いてはいけません。', 'はい、{働|はたら}きたくないです。', 'はい、{働|はたら}きませんか。'], answer: 'すみません、{土曜日|どようび}は{働|はたら}けません。' }
      ],
      test: [
        { id: 'L5-s9-t1', type: 'choice', q: '「{飲|の}む」の{可能形|かのうけい}は？', choices: ['{飲|の}める', '{飲|の}まれる', '{飲|の}みれる', '{飲|の}むれる'], answer: '{飲|の}める' },
        { id: 'L5-s9-t2', type: 'choice', q: '「する」の{可能形|かのうけい}は？', choices: ['できる', 'すれる', 'される', 'しれる'], answer: 'できる' },
        { id: 'L5-s9-t3', type: 'choice', q: '「{起|お}きる」の{可能形|かのうけい}は？', choices: ['{起|お}きられる', '{起|お}きける', '{起|お}けれる', '{起|お}かれる'], answer: '{起|お}きられる' },
        { id: 'L5-s9-t4', type: 'fill', q: 'この{店|みせ}は、カード＿＿{使|つか}えます。', choices: ['が', 'で', 'へ', 'から'], answer: 'が' },
        { id: 'L5-s9-t5', type: 'reply', speaker: '{友|とも}だち', context: '{来週|らいしゅう}のパーティー、{来|こ}られる？', q: '{何|なん}と{答|こた}えますか。', choices: ['ごめん、{行|い}けないんだ。', 'うん、{来|き}たことがある。', 'うん、{行|い}きたくない。', 'ごめん、{行|い}ってもいい。'], answer: 'ごめん、{行|い}けないんだ。' },
        { id: 'L5-s9-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{日本語|にほんご}が', '{少|すこ}し', '{話|はな}せます'], alternatives: [['{少|すこ}し', '{日本語|にほんご}が', '{話|はな}せます']] }
      ]
    },
    {
      id: 's10',
      title: '{理由|りゆう}と{条件|じょうけん}：から・ので・たら・ば',
      subtitle: {
        en: 'Reasons and conditions',
        zh: '原因和条件',
        ko: '이유와 조건',
        vi: 'Lý do và điều kiện',
        ne: 'कारण र सर्त',
        id: 'Alasan dan syarat'
      },
      intro: [
        { text: '{理由|りゆう}は「〜から」「〜ので」で{言|い}います。「ので」のほうがていねいでやわらかいです。', en: 'Give reasons with "kara" or "node". "Node" sounds softer and more polite.', zh: '用「〜から」「〜ので」说原因。「ので」更礼貌、更委婉。', ko: '이유는 「〜から」「〜ので」로 말합니다. 「ので」가 더 정중하고 부드럽습니다.', vi: 'Nói lý do bằng「〜から」「〜ので」.「ので」lịch sự và nhẹ nhàng hơn.', ne: 'कारण 「〜から」 वा 「〜ので」 ले भनिन्छ। 「ので」 बढी विनम्र र नरम हुन्छ।', id: 'Alasan diungkapkan dengan「〜から」atau「〜ので」.「ので」lebih sopan dan halus.' },
        { text: '「〜たら」は「もし〜なら」や「〜したあとで」の{意味|いみ}です。た{形|けい}に「ら」をつけます。', en: '"-tara" means "if" or "after/when". Add "ra" to the ta-form.', zh: '「〜たら」表示"如果"或"……之后"。在た形后加「ら」。', ko: '「〜たら」는 "만약 ~하면" 또는 "~한 후에"라는 뜻입니다. た형에 「ら」를 붙입니다.', vi: '「〜たら」nghĩa là "nếu" hoặc "sau khi". Thêm「ら」vào thể た.', ne: '「〜たら」 को अर्थ "यदि" वा "…पछि" हो। た रूपमा 「ら」 थप्नुहोस्।', id: '「〜たら」berarti "jika" atau "setelah". Tambahkan「ら」pada bentuk ta.' },
        { text: '「〜ば」も{条件|じょうけん}です。{行|い}く→{行|い}けば、{安|やす}い→{安|やす}ければ。', en: '"-ba" also makes conditions: iku → ikeba, yasui → yasukereba.', zh: '「〜ば」也表示条件：行く→行けば，安い→安ければ。', ko: '「〜ば」도 조건입니다: 行く→行けば, 安い→安ければ.', vi: '「〜ば」cũng là điều kiện: 行く→行けば, 安い→安ければ.', ne: '「〜ば」 पनि सर्त हो: 行く→行けば, 安い→安ければ।', id: '「〜ば」juga menyatakan syarat: 行く→行けば, 安い→安ければ.' }
      ],
      items: [
        { jp: '{雨|あめ}だから、{出|で}かけません。', meaning: { en: "It's raining, so I won't go out.", zh: '因为下雨，所以不出门。', ko: '비가 오니까 외출하지 않습니다.', vi: 'Vì trời mưa nên tôi không ra ngoài.', ne: 'पानी परेकाले म बाहिर जाँदिनँ।', id: 'Karena hujan, saya tidak keluar.' } },
        { jp: '{電車|でんしゃ}が{遅|おく}れたので、{遅刻|ちこく}しました。', meaning: { en: 'The train was late, so I was late.', zh: '因为电车晚点，所以我迟到了。', ko: '전철이 늦어서 지각했습니다.', vi: 'Vì tàu bị trễ nên tôi đến muộn.', ne: 'रेल ढिला भएकाले म ढिला भएँ।', id: 'Karena keretanya terlambat, saya terlambat.' } },
        { jp: '{熱|ねつ}があるので、{休|やす}んでもいいですか。', meaning: { en: 'I have a fever, so may I take the day off?', zh: '我发烧了，可以请假吗？', ko: '열이 있어서 쉬어도 될까요?', vi: 'Tôi bị sốt, tôi nghỉ được không?', ne: 'मलाई ज्वरो आएकाले बिदा लिन सक्छु?', id: 'Saya demam, bolehkah saya istirahat?' } },
        { jp: '{雨|あめ}が{降|ふ}ったら、{家|いえ}にいます。', meaning: { en: 'If it rains, I will stay home.', zh: '如果下雨，我就待在家里。', ko: '비가 오면 집에 있겠습니다.', vi: 'Nếu trời mưa, tôi sẽ ở nhà.', ne: 'पानी पर्‍यो भने म घरमै बस्छु।', id: 'Kalau hujan, saya akan di rumah.' } },
        { jp: '{駅|えき}に{着|つ}いたら、{電話|でんわ}してください。', meaning: { en: 'When you get to the station, please call me.', zh: '到了车站请给我打电话。', ko: '역에 도착하면 전화해 주세요.', vi: 'Khi đến ga, hãy gọi điện cho tôi.', ne: 'स्टेशन पुगेपछि फोन गर्नुहोस्।', id: 'Kalau sudah sampai di stasiun, tolong telepon saya.' } },
        { jp: '{安|やす}ければ、{買|か}います。', meaning: { en: "If it's cheap, I'll buy it.", zh: '如果便宜，我就买。', ko: '싸면 사겠습니다.', vi: 'Nếu rẻ thì tôi sẽ mua.', ne: 'सस्तो भए म किन्छु।', id: 'Kalau murah, saya akan membelinya.' } },
        { jp: 'この{薬|くすり}を{飲|の}めば、よくなりますよ。', meaning: { en: 'If you take this medicine, you will get better.', zh: '吃了这个药就会好的。', ko: '이 약을 먹으면 나아질 거예요.', vi: 'Nếu uống thuốc này thì sẽ khỏe lại.', ne: 'यो औषधि खानुभयो भने निको हुनुहुन्छ।', id: 'Kalau minum obat ini, kamu akan sembuh.' } }
      ],
      practice: [
        { id: 'L5-s10-p1', type: 'fill', q: '{頭|あたま}が{痛|いた}い＿＿、{薬|くすり}を{飲|の}みます。', choices: ['ので', 'でも', 'のに', 'より'], answer: 'ので' },
        { id: 'L5-s10-p2', type: 'choice', q: '「{降|ふ}る」の「たら」の{形|かたち}は？', choices: ['{降|ふ}ったら', '{降|ふ}るたら', '{降|ふ}りたら', '{降|ふ}んだら'], answer: '{降|ふ}ったら' },
        { id: 'L5-s10-p3', type: 'reply', speaker: '{先生|せんせい}', context: 'どうして{遅|おく}れたんですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['すみません、バスが{来|こ}なかったので…。', 'すみません、バスが{来|こ}なかったら…。', 'バスが{来|き}ませんでしたけど、{遅|おく}れません。', 'はい、{遅|おく}れました。'], answer: 'すみません、バスが{来|こ}なかったので…。' },
        { id: 'L5-s10-p4', type: 'fill', q: '{仕事|しごと}が{終|お}わった＿＿、{飲|の}みに{行|い}きましょう。', choices: ['ら', 'ば', 'て', 'と'], answer: 'ら' }
      ],
      test: [
        { id: 'L5-s10-t1', type: 'fill', q: 'お{金|かね}がない＿＿、{旅行|りょこう}に{行|い}けません。', choices: ['から', 'でも', 'たら', 'より'], answer: 'から' },
        { id: 'L5-s10-t2', type: 'choice', q: '「{安|やす}い」の「ば」の{形|かたち}は？', choices: ['{安|やす}ければ', '{安|やす}いば', '{安|やす}くば', '{安|やす}かれば'], answer: '{安|やす}ければ' },
        { id: 'L5-s10-t3', type: 'choice', q: '「{行|い}く」の「ば」の{形|かたち}は？', choices: ['{行|い}けば', '{行|い}くば', '{行|い}かば', '{行|い}きば'], answer: '{行|い}けば' },
        { id: 'L5-s10-t4', type: 'fill', q: '{日本|にほん}に＿＿、{連絡|れんらく}してください。', choices: ['{来|き}たら', '{来|く}るたら', '{来|き}ば', '{来|き}たり'], answer: '{来|き}たら' },
        { id: 'L5-s10-t5', type: 'reply', speaker: '{同僚|どうりょう}', context: 'どうして{昨日|きのう}、{休|やす}んだんですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['{熱|ねつ}があったので、{休|やす}みました。', '{熱|ねつ}があったら、{休|やす}みます。', '{熱|ねつ}があれば、{休|やす}みました。', '{熱|ねつ}がないので、{休|やす}みました。'], answer: '{熱|ねつ}があったので、{休|やす}みました。' },
        { id: 'L5-s10-t6', type: 'choice', passage: '{明日|あした}は{雨|あめ}が{降|ふ}るので、ピクニックは{来週|らいしゅう}の{土曜日|どようび}にします。{晴|は}れたら、{公園|こうえん}でお{弁当|べんとう}を{食|た}べましょう。', q: 'ピクニックはいつですか。', choices: ['{来週|らいしゅう}の{土曜日|どようび}', '{明日|あした}', '{今日|きょう}', '{雨|あめ}の{日|ひ}'], answer: '{来週|らいしゅう}の{土曜日|どようび}' }
      ]
    }
  ]
});
