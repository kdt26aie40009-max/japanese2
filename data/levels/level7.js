/** レベル7：応用日本語（敬語・受身・使役・推量・ことわざ・慣用句・四字熟語） */
IJC.registerLevel({
  id: 'L7',
  order: 7,
  jlpt: 'N3',
  title: '{応用|おうよう}の{日本語|にほんご}',
  description: '{敬語|けいご}、{受身|うけみ}・{使役|しえき}、ことわざ・{慣用句|かんようく}・{四字熟語|よじじゅくご}を{学|まな}びます。',
  summary: {
    en: 'Applied Japanese: keigo forms, passive and causative, guessing expressions, idioms, proverbs, and four-character phrases.',
    zh: '应用日语：敬语形式、被动与使役、推测表达、惯用语、谚语和四字成语。',
    ko: '응용 일본어: 경어 형태, 수동·사역, 추측 표현, 관용구, 속담, 사자성어.',
    vi: 'Tiếng Nhật ứng dụng: các dạng kính ngữ, bị động và sai khiến, cách nói phỏng đoán, thành ngữ, tục ngữ, cụm bốn chữ Hán.',
    ne: 'प्रयोगात्मक जापानी: केइगोका रूप, कर्मवाच्य र प्रेरणार्थक, अनुमानका अभिव्यक्ति, टुक्का, उखान र चार-अक्षरे वाक्यांश।',
    id: 'Bahasa Jepang terapan: bentuk keigo, pasif dan kausatif, ungkapan dugaan, idiom, peribahasa, dan ungkapan empat huruf.'
  },
  topics: [
    '{敬語|けいご}（{丁寧語|ていねいご}・{尊敬語|そんけいご}・{謙譲語|けんじょうご}）',
    '{受身|うけみ}・{使役|しえき}',
    '〜そうだ・〜ようだ・〜らしい',
    'ことわざ・{慣用句|かんようく}',
    '{四字熟語|よじじゅくご}'
  ],
  stages: [
    {
      id: 's3',
      title: '{丁寧語|ていねいご}の{使|つか}い{分|わ}け',
      subtitle: {
        en: 'Choosing polite vs. casual speech',
        zh: '礼貌语与普通体的区分使用',
        ko: '정중어와 반말 구분',
        vi: 'Phân biệt thể lịch sự và thể thông thường',
        ne: 'नम्र र सामान्य बोली छुट्याउने',
        id: 'Memilih bahasa sopan atau santai'
      },
      intro: [
        {
          text: '{丁寧語|ていねいご}は「です・ます」で{話|はな}す{言葉|ことば}です。{初|はじ}めての{人|ひと}や{職場|しょくば}で{使|つか}います。',
          en: 'Teineigo is speech with desu/masu. Use it with new people and at work.',
          zh: '礼貌语是用「です・ます」说话。用于初次见面的人或职场。',
          ko: '정중어는 「です・ます」로 말하는 말입니다. 처음 만난 사람이나 직장에서 씁니다.',
          vi: 'Teineigo là cách nói dùng です・ます. Dùng với người mới gặp và ở nơi làm việc.',
          ne: 'तेइनेइगो です・ます प्रयोग गर्ने बोली हो। नयाँ मान्छे र कार्यस्थलमा प्रयोग गरिन्छ।',
          id: 'Teineigo adalah bahasa dengan desu/masu. Dipakai dengan orang baru dan di tempat kerja.'
        },
        {
          text: '{友|とも}だちや{家族|かぞく}には、「だ・{辞書形|じしょけい}」の{普通体|ふつうたい}で{話|はな}します。',
          en: 'With friends and family, use the plain form (da / dictionary form).',
          zh: '对朋友和家人用「だ・辞书形」的普通体说话。',
          ko: '친구나 가족에게는 「だ・사전형」의 보통체로 말합니다.',
          vi: 'Với bạn bè và gia đình, dùng thể thông thường (だ / thể từ điển).',
          ne: 'साथी र परिवारसँग सामान्य रूप (だ / शब्दकोश रूप) मा बोलिन्छ।',
          id: 'Dengan teman dan keluarga, pakai bentuk biasa (da / bentuk kamus).'
        },
        {
          text: 'もっと{丁寧|ていねい}な{言葉|ことば}もあります。「ある→ございます」「いい→よろしい」「だれ→どなた」。',
          en: 'There are even more polite words: aru → gozaimasu, ii → yoroshii, dare → donata.',
          zh: '还有更礼貌的说法：ある→ございます、いい→よろしい、だれ→どなた。',
          ko: '더 정중한 말도 있습니다: ある→ございます, いい→よろしい, だれ→どなた.',
          vi: 'Còn có từ lịch sự hơn: ある→ございます, いい→よろしい, だれ→どなた.',
          ne: 'अझ नम्र शब्दहरू पनि छन्: ある→ございます, いい→よろしい, だれ→どなた।',
          id: 'Ada kata yang lebih sopan lagi: ある→ございます, いい→よろしい, だれ→どなた.'
        }
      ],
      items: [
        { jp: '{行|い}く → {行|い}きます', reading: 'iku → ikimasu', meaning: { en: 'go (plain → polite)', zh: '去（普通→礼貌）', ko: '가다 (보통→정중)', vi: 'đi (thường → lịch sự)', ne: 'जानु (सामान्य → नम्र)', id: 'pergi (biasa → sopan)' }, sentence: '{明日|あした}、{病院|びょういん}に{行|い}きます。' },
        { jp: 'だ → です', reading: 'da → desu', meaning: { en: 'is (plain → polite)', zh: '是（普通→礼貌）', ko: '이다 (보통→정중)', vi: 'là (thường → lịch sự)', ne: 'हो (सामान्य → नम्र)', id: 'adalah (biasa → sopan)' }, sentence: '{今日|きょう}は{休|やす}みです。' },
        { jp: 'ある → ございます', reading: 'aru → gozaimasu', meaning: { en: 'there is (very polite)', zh: '有（郑重）', ko: '있다 (매우 정중)', vi: 'có (rất lịch sự)', ne: 'छ (धेरै नम्र)', id: 'ada (sangat sopan)' }, sentence: 'お{手洗|てあら}いは2{階|かい}にございます。' },
        { jp: 'いい → よろしい', reading: 'ii → yoroshii', meaning: { en: 'good / OK (very polite)', zh: '好、可以（郑重）', ko: '좋다 (매우 정중)', vi: 'được / tốt (rất lịch sự)', ne: 'ठीक / राम्रो (धेरै नम्र)', id: 'baik / boleh (sangat sopan)' }, sentence: 'こちらでよろしいですか。' },
        { jp: 'だれ → どなた', reading: 'dare → donata', meaning: { en: 'who (polite)', zh: '谁（礼貌）', ko: '누구 (정중)', vi: 'ai (lịch sự)', ne: 'को (नम्र)', id: 'siapa (sopan)' }, sentence: '{失礼|しつれい}ですが、どなたですか。' },
        { jp: 'どう → いかが', reading: 'dō → ikaga', meaning: { en: 'how (polite)', zh: '怎么样（礼貌）', ko: '어떻게 (정중)', vi: 'thế nào (lịch sự)', ne: 'कस्तो (नम्र)', id: 'bagaimana (sopan)' }, sentence: 'コーヒーはいかがですか。' },
        { jp: 'こっち → こちら', reading: 'kotchi → kochira', meaning: { en: 'this way / here (polite)', zh: '这边（礼貌）', ko: '이쪽 (정중)', vi: 'phía này (lịch sự)', ne: 'यता (नम्र)', id: 'sebelah sini (sopan)' }, sentence: 'こちらへどうぞ。' }
      ],
      practice: [
        { id: 'L7-s3-p1', type: 'choice', q: '{会社|かいしゃ}の{人|ひと}に{話|はな}すとき、{正|ただ}しいのは？', choices: ['{明日|あした}、{休|やす}みます。', '{明日|あした}、{休|やす}む。', '{明日|あした}、{休|やす}むよ。', '{明日|あした}、{休|やす}みだ。'], answer: '{明日|あした}、{休|やす}みます。' },
        { id: 'L7-s3-p2', type: 'fill', q: '（お{客様|きゃくさま}に{丁寧|ていねい}にすすめる）お{客様|きゃくさま}、お{飲|の}み{物|もの}は＿＿ですか。', choices: ['いかが', 'どう', 'なに', 'どれ'], answer: 'いかが' },
        { id: 'L7-s3-p3', type: 'choice', q: '「だれ」の{丁寧|ていねい}な{言|い}い{方|かた}は？', choices: ['どなた', 'どこ', 'いつ', 'どれ'], answer: 'どなた' },
        { id: 'L7-s3-p4', type: 'reply', speaker: '{友|とも}だち', context: '{今日|きょう}、ひま？', q: '{親|した}しい{友|とも}だちに、くだけた{言|い}い{方|かた}で{返事|へんじ}をします。どれが{自然|しぜん}ですか。', choices: ['うん、ひまだよ。', 'はい、{暇|ひま}でございます。', '{暇|ひま}でいらっしゃいます。', 'ひまと{申|もう}します。'], answer: 'うん、ひまだよ。' }
      ],
      test: [
        { id: 'L7-s3-t1', type: 'fill', q: 'もっと{丁寧|ていねい}に：「{受付|うけつけ}は1{階|かい}に＿＿。」', choices: ['ございます', 'いらっしゃいます', 'なさいます', '{申|もう}します'], answer: 'ございます' },
        { id: 'L7-s3-t2', type: 'choice', q: '「いいですか」をお{客様|きゃくさま}に{言|い}うとき、{一番|いちばん}{丁寧|ていねい}なのは？', choices: ['よろしいでしょうか', 'いいか', 'いい？', 'いいだろう'], answer: 'よろしいでしょうか' },
        { id: 'L7-s3-t3', type: 'choice', q: '{友|とも}だちに{話|はな}すとき、{一番|いちばん}{自然|しぜん}なのは？', choices: ['{昨日|きのう}、{映画|えいが}を{見|み}た。', '{昨日|きのう}、{映画|えいが}をご{覧|らん}になりました。', '{昨日|きのう}、{映画|えいが}を{拝見|はいけん}いたしました。', '{昨日|きのう}、{映画|えいが}を{見|み}ておりました。'], answer: '{昨日|きのう}、{映画|えいが}を{見|み}た。' },
        { id: 'L7-s3-t4', type: 'fill', q: '{失礼|しつれい}ですが、＿＿{様|さま}でしょうか。', choices: ['どちら', 'だれ', 'どれ', 'なに'], answer: 'どちら' },
        { id: 'L7-s3-t5', type: 'order', q: 'ならべて{丁寧|ていねい}な{文|ぶん}を{作|つく}りましょう。', answer: ['お{手洗|てあら}いは', 'あちらに', 'ございます'], alternatives: [['あちらに', 'お{手洗|てあら}いは', 'ございます']] },
        { id: 'L7-s3-t6', type: 'choice', q: '「どう？」をお{客様|きゃくさま}に{言|い}うと？', choices: ['いかがですか', 'どうだ', 'どうかな', 'どうする？'], answer: 'いかがですか' }
      ]
    },
    {
      id: 's1',
      title: '{敬語|けいご}',
      subtitle: {
        en: 'Honorific language (keigo): special verbs',
        zh: '敬语：特殊动词',
        ko: '경어: 특별한 동사',
        vi: 'Kính ngữ: các động từ đặc biệt',
        ne: 'आदरार्थी भाषा (केइगो): विशेष क्रियाहरू',
        id: 'Bahasa hormat (keigo): kata kerja khusus'
      },
      intro: [
        { text: '{敬語|けいご}は、{相手|あいて}を{大切|たいせつ}にする{気持|きも}ちを{表|あらわ}す{言葉|ことば}です。', en: 'Keigo shows respect for the other person.', zh: '敬语表示对对方的尊重。', ko: '경어는 상대방을 소중히 여기는 마음을 나타내는 말입니다.', vi: 'Kính ngữ thể hiện sự tôn trọng đối với người khác.', ne: 'केइगोले अर्को व्यक्तिप्रति सम्मान देखाउँछ।', id: 'Keigo menunjukkan rasa hormat kepada orang lain.' },
        { text: '{尊敬語|そんけいご}：{相手|あいて}の{動作|どうさ}を{高|たか}めます。', en: 'Sonkeigo (respectful): raises the other person\'s actions.', zh: '尊敬语：抬高对方的动作。', ko: '존경어: 상대방의 행동을 높입니다.', vi: 'Tôn kính ngữ: nâng cao hành động của người khác.', ne: 'सोन्केइगो (आदरार्थी): अर्को व्यक्तिको कामलाई उच्च बनाउँछ।', id: 'Sonkeigo (hormat): meninggikan tindakan orang lain.' },
        { text: '{謙譲語|けんじょうご}：{自分|じぶん}の{動作|どうさ}をへりくだって{言|い}います。', en: 'Kenjōgo (humble): lowers your own actions.', zh: '谦让语：谦虚地说自己的动作。', ko: '겸양어: 자신의 행동을 낮추어 말합니다.', vi: 'Khiêm nhường ngữ: nói khiêm tốn về hành động của mình.', ne: 'केन्जोगो (विनम्र): आफ्नो कामलाई नम्र भएर भन्छ।', id: 'Kenjōgo (merendah): merendahkan tindakan sendiri.' }
      ],
      items: [
        { jp: '{行|い}く・{来|く}る・いる → いらっしゃる', meaning: { en: 'go / come / be (respectful)', zh: '去／来／在（尊敬）', ko: '가다/오다/있다 (존경)', vi: 'đi / đến / ở (tôn kính)', ne: 'जानु / आउनु / हुनु (आदरार्थी)', id: 'pergi / datang / ada (hormat)' }, note: '{尊敬語|そんけいご}' },
        { jp: '{食|た}べる・{飲|の}む → {召|め}し{上|あ}がる', meaning: { en: 'eat / drink (respectful)', zh: '吃／喝（尊敬）', ko: '먹다/마시다 (존경)', vi: 'ăn / uống (tôn kính)', ne: 'खानु / पिउनु (आदरार्थी)', id: 'makan / minum (hormat)' }, note: '{尊敬語|そんけいご}' },
        { jp: '{言|い}う → おっしゃる', meaning: { en: 'say (respectful)', zh: '说（尊敬）', ko: '말하다 (존경)', vi: 'nói (tôn kính)', ne: 'भन्नु (आदरार्थी)', id: 'berkata (hormat)' }, note: '{尊敬語|そんけいご}' },
        { jp: '{見|み}る → ご{覧|らん}になる', meaning: { en: 'see (respectful)', zh: '看（尊敬）', ko: '보다 (존경)', vi: 'xem (tôn kính)', ne: 'हेर्नु (आदरार्थी)', id: 'melihat (hormat)' }, note: '{尊敬語|そんけいご}' },
        { jp: '{行|い}く・{来|く}る → {参|まい}る', meaning: { en: 'go / come (humble)', zh: '去／来（谦让）', ko: '가다/오다 (겸양)', vi: 'đi / đến (khiêm nhường)', ne: 'जानु / आउनु (विनम्र)', id: 'pergi / datang (merendah)' }, note: '{謙譲語|けんじょうご}' },
        { jp: '{言|い}う → {申|もう}す', meaning: { en: 'say (humble)', zh: '说（谦让）', ko: '말하다 (겸양)', vi: 'nói (khiêm nhường)', ne: 'भन्नु (विनम्र)', id: 'berkata (merendah)' }, note: '{謙譲語|けんじょうご}', sentence: '{田中|たなか}と{申|もう}します。' },
        { jp: '{食|た}べる・もらう → いただく', meaning: { en: 'eat / receive (humble)', zh: '吃／收到（谦让）', ko: '먹다/받다 (겸양)', vi: 'ăn / nhận (khiêm nhường)', ne: 'खानु / पाउनु (विनम्र)', id: 'makan / menerima (merendah)' }, note: '{謙譲語|けんじょうご}' },
        { jp: '{聞|き}く・{訪|たず}ねる → {伺|うかが}う', meaning: { en: 'ask / visit (humble)', zh: '问／拜访（谦让）', ko: '묻다/방문하다 (겸양)', vi: 'hỏi / thăm (khiêm nhường)', ne: 'सोध्नु / भेट्न जानु (विनम्र)', id: 'bertanya / berkunjung (merendah)' }, note: '{謙譲語|けんじょうご}' }
      ],
      practice: [
        { id: 'L7-s1-p1', type: 'choice', q: '「{食|た}べる」の{尊敬語|そんけいご}は？', choices: ['{召|め}し{上|あ}がる', 'いただく', '{参|まい}る', '{申|もう}す'], answer: '{召|め}し{上|あ}がる' },
        { id: 'L7-s1-p2', type: 'choice', q: '「{言|い}う」の{謙譲語|けんじょうご}は？', choices: ['{申|もう}す', 'おっしゃる', '{伺|うかが}う', 'いらっしゃる'], answer: '{申|もう}す' },
        { id: 'L7-s1-p3', type: 'fill', q: '{先生|せんせい}は、{明日|あした}{学校|がっこう}に＿＿。', choices: ['いらっしゃいます', '{参|まい}ります', '{伺|うかが}います', '{申|もう}します'], answer: 'いらっしゃいます', explain: '{先生|せんせい}の{動作|どうさ}なので{尊敬語|そんけいご}を{使|つか}います。',
          explainTranslations: {
            en: "Use respectful language here for the teacher’s action.",
            zh: "这里描述老师的动作用尊敬语。",
            ko: "여기서는 선생님의 행동에 존경어를 써요.",
            vi: "Ở đây dùng tôn kính ngữ cho hành động của giáo viên.",
            ne: "यहाँ शिक्षकको कामका लागि आदरार्थी भाषा प्रयोग हुन्छ।",
            id: "Di sini, gunakan bentuk hormat untuk tindakan guru."
          } }
      ],
      test: [
        { id: 'L7-s1-t1', type: 'fill', q: '（{部長|ぶちょう}の{発言|はつげん}を{尊敬語|そんけいご}で）{部長|ぶちょう}が＿＿とおり、{会議|かいぎ}は3{時|じ}からです。', choices: ['おっしゃった', '{申|もう}した', '{伺|うかが}った', 'いただいた'], answer: 'おっしゃった' },
        { id: 'L7-s1-t2', type: 'fill', q: 'わたしは{山田|やまだ}と＿＿。', choices: ['{申|もう}します', 'おっしゃいます', 'いらっしゃいます', '{召|め}し{上|あ}がります'], answer: '{申|もう}します' },
        { id: 'L7-s1-t3', type: 'fill', q: 'お{客様|きゃくさま}、どうぞ＿＿ください。', choices: ['{召|め}し{上|あ}がって', 'いただいて', '{参|まい}って', '{申|もう}して'], answer: '{召|め}し{上|あ}がって' },
        { id: 'L7-s1-t4', type: 'fill', q: '{明日|あした}、わたしがそちらに＿＿。', choices: ['{伺|うかが}います', 'いらっしゃいます', 'おっしゃいます', 'ご{覧|らん}になります'], answer: '{伺|うかが}います', explain: '{相手|あいて}のところへ{行|い}くので、{謙譲語|けんじょうご}の「{伺|うかが}います」を{使|つか}います。',
          explainTranslations: {
            en: "Use the humble form 伺います when visiting the person you are speaking to.",
            zh: "去拜访对方时用自谦语「伺います」。",
            ko: "상대방을 찾아갈 때 겸양어 伺います를 써요.",
            vi: "Khi đến thăm người nghe, dùng khiêm nhường ngữ 伺います.",
            ne: "आफूले कुरा गरिरहेको व्यक्तिलाई भेट्न जाँदा विनम्र रूप 伺います प्रयोग हुन्छ।",
            id: "Gunakan bentuk merendahkan diri 伺います saat mengunjungi lawan bicara."
          } },
        { id: 'L7-s1-t5', type: 'choice', q: '「ご{覧|らん}になる」は、どの{言葉|ことば}の{尊敬語|そんけいご}？', choices: ['{見|み}る', '{行|い}く', '{言|い}う', '{食|た}べる'], answer: '{見|み}る' }
      ]
    },
    {
      id: 's4',
      title: '{尊敬語|そんけいご}の{形|かたち}（お〜になる）',
      subtitle: {
        en: 'Respectful form: o- ... ni naru',
        zh: '尊敬语的形式：お〜になる',
        ko: '존경어 형태: お〜になる',
        vi: 'Dạng tôn kính: お〜になる',
        ne: 'आदरार्थी रूप: お〜になる',
        id: 'Bentuk hormat: お〜になる'
      },
      intro: [
        {
          text: '{特別|とくべつ}な{言葉|ことば}がない{動詞|どうし}は、「お＋ます{形|けい}＋になる」で{尊敬語|そんけいご}にします。',
          en: 'For verbs without a special word, make sonkeigo with "o + masu-stem + ni naru".',
          zh: '没有特殊说法的动词，用「お＋ます形词干＋になる」变成尊敬语。',
          ko: '특별한 말이 없는 동사는 「お＋ます형＋になる」로 존경어를 만듭니다.',
          vi: 'Động từ không có từ đặc biệt thì tạo tôn kính ngữ bằng 「お + gốc ます + になる」.',
          ne: 'विशेष शब्द नभएका क्रियालाई 「お + ます मूल + になる」 बनाएर आदरार्थी बनाइन्छ।',
          id: 'Untuk kata kerja tanpa kata khusus, buat sonkeigo dengan 「お + bentuk ます + になる」.'
        },
        {
          text: '{例|れい}：{待|ま}つ→お{待|ま}ちになる。{漢語|かんご}の{動詞|どうし}は「ご＋〜になる」です（ご{利用|りよう}になる）。',
          en: 'E.g. matsu → omachi ni naru. Kango verbs use "go + ... ni naru" (go-riyō ni naru).',
          zh: '例：待つ→お待ちになる。汉语词动词用「ご＋〜になる」（ご利用になる）。',
          ko: '예: 待つ→お待ちになる. 한자어 동사는 「ご＋〜になる」(ご利用になる)입니다.',
          vi: 'Ví dụ: 待つ→お待ちになる. Động từ gốc Hán dùng 「ご + 〜になる」 (ご利用になる).',
          ne: 'उदाहरण: 待つ→お待ちになる। चिनियाँ मूलका क्रियामा 「ご + 〜になる」 (ご利用になる)।',
          id: 'Contoh: 待つ→お待ちになる. Kata kerja kango memakai 「ご + 〜になる」 (ご利用になる).'
        },
        {
          text: 'お{願|ねが}いするときは「お〜ください」です。お{待|ま}ちください、ご{注意|ちゅうい}ください。',
          en: 'For requests, use "o ... kudasai": omachi kudasai, go-chūi kudasai.',
          zh: '请求时用「お〜ください」：お待ちください、ご注意ください。',
          ko: '부탁할 때는 「お〜ください」: お待ちください, ご注意ください.',
          vi: 'Khi nhờ, dùng 「お〜ください」: お待ちください, ご注意ください.',
          ne: 'अनुरोध गर्दा 「お〜ください」: お待ちください, ご注意ください।',
          id: 'Untuk meminta, pakai 「お〜ください」: お待ちください, ご注意ください.'
        }
      ],
      items: [
        { jp: 'お{待|ま}ちになる', reading: 'omachi ni naru', meaning: { en: 'wait (respectful)', zh: '等（尊敬）', ko: '기다리시다', vi: 'chờ (tôn kính)', ne: 'पर्खनुहुनु (आदरार्थी)', id: 'menunggu (hormat)' }, sentence: '{社長|しゃちょう}が{受付|うけつけ}でお{待|ま}ちになっています。' },
        { jp: 'お{帰|かえ}りになる', reading: 'okaeri ni naru', meaning: { en: 'go home (respectful)', zh: '回去（尊敬）', ko: '돌아가시다', vi: 'về (tôn kính)', ne: 'घर फर्कनुहुनु (आदरार्थी)', id: 'pulang (hormat)' }, sentence: '{先生|せんせい}はもうお{帰|かえ}りになりました。' },
        { jp: 'お{使|つか}いになる', reading: 'otsukai ni naru', meaning: { en: 'use (respectful)', zh: '使用（尊敬）', ko: '사용하시다', vi: 'sử dụng (tôn kính)', ne: 'प्रयोग गर्नुहुनु (आदरार्थी)', id: 'memakai (hormat)' }, sentence: 'このパソコンをお{使|つか}いになりますか。' },
        { jp: 'ご{利用|りよう}になる', reading: 'goriyō ni naru', meaning: { en: 'use a service (respectful)', zh: '利用（尊敬）', ko: '이용하시다', vi: 'sử dụng dịch vụ (tôn kính)', ne: 'सेवा प्रयोग गर्नुहुनु (आदरार्थी)', id: 'menggunakan layanan (hormat)' }, sentence: 'このカードは{全国|ぜんこく}の{駅|えき}でご{利用|りよう}になれます。' },
        { jp: 'お{待|ま}ちください', reading: 'omachi kudasai', meaning: { en: 'please wait', zh: '请稍等', ko: '기다려 주십시오', vi: 'xin vui lòng chờ', ne: 'कृपया पर्खनुहोस्', id: 'mohon tunggu' }, sentence: '{少々|しょうしょう}お{待|ま}ちください。' },
        { jp: 'ご{注意|ちゅうい}ください', reading: 'gochūi kudasai', meaning: { en: 'please be careful', zh: '请注意', ko: '주의해 주십시오', vi: 'xin hãy chú ý', ne: 'कृपया ध्यान दिनुहोस्', id: 'harap berhati-hati' }, sentence: '{足元|あしもと}にご{注意|ちゅうい}ください。' },
        { jp: '{読|よ}まれる（〜れる・られる）', reading: 'yomareru', meaning: { en: 'read (respectful, -reru form)', zh: '读（尊敬，〜れる形）', ko: '읽으시다 (〜れる형)', vi: 'đọc (tôn kính, dạng 〜れる)', ne: 'पढ्नुहुनु (〜れる रूप)', id: 'membaca (hormat, bentuk 〜れる)' }, note: '「〜れる・られる」も{尊敬語|そんけいご}になります。{少|すこ}し{軽|かる}い{言|い}い{方|かた}です。', sentence: '{部長|ぶちょう}は{毎朝|まいあさ}{新聞|しんぶん}を{読|よ}まれます。' }
      ],
      practice: [
        { id: 'L7-s4-p1', type: 'choice', q: '「{待|ま}つ」の{尊敬語|そんけいご}は？', choices: ['お{待|ま}ちになる', 'お{待|ま}ちする', '{待|ま}たせる', '{待|ま}っておる'], answer: 'お{待|ま}ちになる' },
        { id: 'L7-s4-p2', type: 'fill', q: '{先生|せんせい}は{何時|なんじ}ごろお{帰|かえ}りに＿＿か。', choices: ['なります', 'します', 'いたします', 'いただきます'], answer: 'なります' },
        { id: 'L7-s4-p3', type: 'fill', q: 'お{客様|きゃくさま}、こちらで{少々|しょうしょう}お{待|ま}ち＿＿。', choices: ['ください', 'します', 'いたします', 'もうします'], answer: 'ください' },
        { id: 'L7-s4-p4', type: 'choice', q: '「{利用|りよう}する」の{尊敬語|そんけいご}は？', choices: ['ご{利用|りよう}になる', 'お{利用|りよう}になる', 'ご{利用|りよう}する', '{利用|りよう}いたす'], answer: 'ご{利用|りよう}になる' }
      ],
      test: [
        { id: 'L7-s4-t1', type: 'fill', q: '{社長|しゃちょう}はもう＿＿になりました。', choices: ['お{帰|かえ}り', 'お{帰|かえ}る', 'ご{帰|かえ}り', '{帰|かえ}って'], answer: 'お{帰|かえ}り' },
        { id: 'L7-s4-t2', type: 'fill', q: '{電車|でんしゃ}が{来|き}ます。{足元|あしもと}にご＿＿ください。', choices: ['{注意|ちゅうい}', '{注意|ちゅうい}し', '{注意|ちゅうい}に', '{注意|ちゅうい}する'], answer: '{注意|ちゅうい}' },
        { id: 'L7-s4-t3', type: 'choice', q: '{尊敬語|そんけいご}として{正|ただ}しい{文|ぶん}は？', choices: ['{部長|ぶちょう}がこの{資料|しりょう}をお{読|よ}みになりました。', '{部長|ぶちょう}がこの{資料|しりょう}をお{読|よ}みしました。', '{部長|ぶちょう}がこの{資料|しりょう}を{拝見|はいけん}しました。', '{部長|ぶちょう}がこの{資料|しりょう}をお{読|よ}みいたしました。'], answer: '{部長|ぶちょう}がこの{資料|しりょう}をお{読|よ}みになりました。' },
        { id: 'L7-s4-t4', type: 'reply', speaker: '{駅員|えきいん}', context: 'この{切符|きっぷ}は{明日|あした}までお{使|つか}いになれます。', q: '{意味|いみ}は？', choices: ['{明日|あした}まで{使|つか}える', '{明日|あした}から{使|つか}える', '{今日|きょう}だけ{使|つか}える', 'もう{使|つか}えない'], answer: '{明日|あした}まで{使|つか}える' },
        { id: 'L7-s4-t5', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{先生|せんせい}は', '{何|なに}を', 'お{飲|の}みに', 'なりますか'], alternatives: [['{何|なに}を', '{先生|せんせい}は', 'お{飲|の}みに', 'なりますか']] },
        { id: 'L7-s4-t6', type: 'fill', q: '（{尊敬語|そんけいご}で）{課長|かちょう}は{毎朝|まいあさ}{新聞|しんぶん}を＿＿。', choices: ['{読|よ}まれます', '{読|よ}ませます', 'お{読|よ}みします', '{読|よ}みいたします'], answer: '{読|よ}まれます', explain: '「〜れる・られる」の{尊敬語|そんけいご}です。',
          explainTranslations: {
            en: "Here, 読まれます is the respectful form of 読みます.",
            zh: "这里「読まれます」是「読みます」的尊敬语。",
            ko: "여기서 読まれます는 読みます의 존경 표현이에요.",
            vi: "Ở đây, 読まれます là dạng tôn kính của 読みます.",
            ne: "यहाँ 読まれます भनेको 読みます को आदरार्थी रूप हो।",
            id: "Di sini, 読まれます adalah bentuk hormat dari 読みます."
          } }
      ]
    },
    {
      id: 's5',
      title: '{謙譲語|けんじょうご}の{形|かたち}（お〜する）',
      subtitle: {
        en: 'Humble form: o- ... suru',
        zh: '谦让语的形式：お〜する',
        ko: '겸양어 형태: お〜する',
        vi: 'Dạng khiêm nhường: お〜する',
        ne: 'विनम्र रूप: お〜する',
        id: 'Bentuk merendah: お〜する'
      },
      intro: [
        {
          text: '{自分|じぶん}が{相手|あいて}のために{何|なに}かするとき、「お＋ます{形|けい}＋する」を{使|つか}います。',
          en: 'When you do something for the other person, use "o + masu-stem + suru".',
          zh: '自己为对方做某事时，用「お＋ます形词干＋する」。',
          ko: '자신이 상대를 위해 무언가 할 때 「お＋ます형＋する」를 씁니다.',
          vi: 'Khi mình làm gì cho người khác, dùng 「お + gốc ます + する」.',
          ne: 'आफूले अर्काका लागि केही गर्दा 「お + ます मूल + する」 प्रयोग गरिन्छ।',
          id: 'Saat melakukan sesuatu untuk orang lain, pakai 「お + bentuk ます + する」.'
        },
        {
          text: '{例|れい}：{持|も}つ→お{持|も}ちする。{漢語|かんご}は「ご＋〜する」です（ご{案内|あんない}する、ご{連絡|れんらく}する）。',
          en: 'E.g. motsu → omochi suru. Kango verbs: go-annai suru, go-renraku suru.',
          zh: '例：持つ→お持ちする。汉语词用「ご＋〜する」（ご案内する、ご連絡する）。',
          ko: '예: 持つ→お持ちする. 한자어는 「ご＋〜する」(ご案内する, ご連絡する).',
          vi: 'Ví dụ: 持つ→お持ちする. Gốc Hán dùng 「ご + 〜する」 (ご案内する, ご連絡する).',
          ne: 'उदाहरण: 持つ→お持ちする। चिनियाँ मूलमा 「ご + 〜する」 (ご案内する, ご連絡する)।',
          id: 'Contoh: 持つ→お持ちする. Kango memakai 「ご + 〜する」 (ご案内する, ご連絡する).'
        },
        {
          text: 'もっと{丁寧|ていねい}にするときは「〜いたします」。「お〜になる」と{間違|まちが}えないようにしましょう。',
          en: 'Even more polite: "... itashimasu". Don\'t confuse it with "o ... ni naru".',
          zh: '更礼貌时用「〜いたします」。注意不要和「お〜になる」混淆。',
          ko: '더 정중하게는 「〜いたします」. 「お〜になる」와 혼동하지 맙시다.',
          vi: 'Lịch sự hơn nữa: 「〜いたします」. Đừng nhầm với 「お〜になる」.',
          ne: 'अझ नम्र बनाउन 「〜いたします」। 「お〜になる」सँग नझुक्किनुहोस्।',
          id: 'Lebih sopan lagi: 「〜いたします」. Jangan tertukar dengan 「お〜になる」.'
        }
      ],
      items: [
        { jp: 'お{持|も}ちする', reading: 'omochi suru', meaning: { en: 'carry (for you, humble)', zh: '（为您）拿（谦让）', ko: '들어 드리다', vi: 'mang giúp (khiêm nhường)', ne: 'बोकिदिनु (विनम्र)', id: 'membawakan (merendah)' }, sentence: 'お{荷物|にもつ}をお{持|も}ちします。' },
        { jp: 'お{送|おく}りする', reading: 'okuri suru', meaning: { en: 'send / see off (humble)', zh: '送（谦让）', ko: '보내 드리다 / 배웅하다', vi: 'gửi / tiễn (khiêm nhường)', ne: 'पठाइदिनु / पुर्याइदिनु (विनम्र)', id: 'mengirim / mengantar (merendah)' }, sentence: '{資料|しりょう}をメールでお{送|おく}りします。' },
        { jp: 'お{知|し}らせする', reading: 'oshirase suru', meaning: { en: 'inform (humble)', zh: '通知（谦让）', ko: '알려 드리다', vi: 'thông báo (khiêm nhường)', ne: 'जानकारी दिनु (विनम्र)', id: 'memberi tahu (merendah)' }, sentence: '{結果|けっか}は{後|あと}でお{知|し}らせします。' },
        { jp: 'ご{案内|あんない}する', reading: 'goannai suru', meaning: { en: 'guide / show the way (humble)', zh: '带路、介绍（谦让）', ko: '안내해 드리다', vi: 'hướng dẫn (khiêm nhường)', ne: 'बाटो देखाउनु (विनम्र)', id: 'memandu (merendah)' }, sentence: 'お{部屋|へや}へご{案内|あんない}します。' },
        { jp: 'ご{連絡|れんらく}する', reading: 'gorenraku suru', meaning: { en: 'contact (humble)', zh: '联系（谦让）', ko: '연락드리다', vi: 'liên lạc (khiêm nhường)', ne: 'सम्पर्क गर्नु (विनम्र)', id: 'menghubungi (merendah)' }, sentence: '{明日|あした}、お{電話|でんわ}でご{連絡|れんらく}します。' },
        { jp: 'お{待|ま}たせいたしました', reading: 'omatase itashimashita', meaning: { en: 'Sorry to keep you waiting.', zh: '让您久等了。', ko: '오래 기다리셨습니다.', vi: 'Xin lỗi đã để quý khách chờ.', ne: 'पर्खाएकोमा माफ गर्नुहोस्।', id: 'Maaf membuat Anda menunggu.' }, note: 'お{店|みせ}でよく{聞|き}きます。' },
        { jp: '{拝見|はいけん}する', reading: 'haiken suru', meaning: { en: 'see / look at (humble)', zh: '看、拜读（谦让）', ko: '보다 (겸양)', vi: 'xem (khiêm nhường)', ne: 'हेर्नु (विनम्र)', id: 'melihat (merendah)' }, note: '{特別|とくべつ}な{形|かたち}の{謙譲語|けんじょうご}です。', sentence: 'チケットを{拝見|はいけん}します。' }
      ],
      practice: [
        { id: 'L7-s5-p1', type: 'choice', q: '「{持|も}つ」の{謙譲語|けんじょうご}は？', choices: ['お{持|も}ちする', 'お{持|も}ちになる', '{持|も}たれる', 'お{持|も}ちください'], answer: 'お{持|も}ちする' },
        { id: 'L7-s5-p2', type: 'fill', q: '{会議|かいぎ}の{時間|じかん}は、{後|あと}でわたしがメールでお{知|し}らせ＿＿。', choices: ['します', 'になります', 'ください', 'なさいます'], answer: 'します' },
        { id: 'L7-s5-p3', type: 'fill', q: 'お{客様|きゃくさま}、お{席|せき}へ＿＿します。', choices: ['ご{案内|あんない}', 'お{案内|あんない}', 'ご{案内|あんない}に', '{案内|あんない}して'], answer: 'ご{案内|あんない}' }
      ],
      test: [
        { id: 'L7-s5-t1', type: 'choice', q: '{謙譲語|けんじょうご}として{正|ただ}しい{文|ぶん}は？', choices: ['わたしが{駅|えき}までお{送|おく}りします。', 'わたしが{駅|えき}までお{送|おく}りになります。', 'わたしが{駅|えき}まで{送|おく}られます。', 'わたしが{駅|えき}までお{送|おく}りください。'], answer: 'わたしが{駅|えき}までお{送|おく}りします。' },
        { id: 'L7-s5-t2', type: 'choice', q: '「{先生|せんせい}がお{書|か}きになった{本|ほん}」の「お{書|か}きになった」は？', choices: ['{尊敬語|そんけいご}', '{謙譲語|けんじょうご}', '{丁寧語|ていねいご}だけ', '{普通体|ふつうたい}'], answer: '{尊敬語|そんけいご}' },
        { id: 'L7-s5-t3', type: 'reply', context: '（レストランで、{店員|てんいん}が{料理|りょうり}を{持|も}ってきました）', q: '{店員|てんいん}は{何|なん}と{言|い}いますか。', choices: ['お{待|ま}たせいたしました。', 'お{待|ま}ちになりました。', 'お{待|ま}ちください。', '{待|ま}たれました。'], answer: 'お{待|ま}たせいたしました。' },
        { id: 'L7-s5-t4', type: 'fill', q: '{明日|あした}、こちらからご{連絡|れんらく}＿＿。', choices: ['いたします', 'になります', 'なさいます', 'いらっしゃいます'], answer: 'いたします' },
        { id: 'L7-s5-t5', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{重|おも}そうですね。', 'お{持|も}ち', 'しましょうか'] },
        { id: 'L7-s5-t6', type: 'fill', q: '（{駅員|えきいん}が{客|きゃく}に）{切符|きっぷ}を＿＿します。', choices: ['{拝見|はいけん}', 'ご{覧|らん}', 'お{見|み}', 'ご{見|み}'], answer: '{拝見|はいけん}' }
      ]
    },
    {
      id: 's6',
      title: '{受身|うけみ}',
      subtitle: {
        en: 'Passive voice',
        zh: '被动态',
        ko: '수동형',
        vi: 'Thể bị động',
        ne: 'कर्मवाच्य',
        id: 'Kalimat pasif'
      },
      intro: [
        {
          text: '{受身|うけみ}は、だれかに{何|なに}かを「される」ことを{表|あらわ}します。{書|か}く→{書|か}かれる、{食|た}べる→{食|た}べられる、する→される、{来|く}る→{来|こ}られる。',
          en: 'The passive shows that something is done to you. kaku→kakareru, taberu→taberareru, suru→sareru, kuru→korareru.',
          zh: '被动表示被别人做了某事。書く→書かれる、食べる→食べられる、する→される、来る→来られる。',
          ko: '수동형은 누군가에게 어떤 일을 "당하는" 것을 나타냅니다. 書く→書かれる, 食べる→食べられる, する→される, 来る→来られる.',
          vi: 'Bị động diễn tả việc bị/được ai đó làm gì. 書く→書かれる, 食べる→食べられる, する→される, 来る→来られる.',
          ne: 'कर्मवाच्यले कसैबाट केही गरिएको देखाउँछ। 書く→書かれる, 食べる→食べられる, する→される, 来る→来られる।',
          id: 'Pasif menunjukkan sesuatu dilakukan kepada kita. 書く→書かれる, 食べる→食べられる, する→される, 来る→来られる.'
        },
        {
          text: '「AはBに〜られる」のBが、{動作|どうさ}をする{人|ひと}です。{例|れい}：わたしは{先生|せんせい}にほめられました。',
          en: 'In "A wa B ni ...rareru", B is the doer. E.g. I was praised by the teacher.',
          zh: '「AはBに〜られる」中，B是动作的发出者。例：我被老师表扬了。',
          ko: '「AはBに〜られる」에서 B가 행동하는 사람입니다. 예: 나는 선생님께 칭찬받았습니다.',
          vi: 'Trong 「AはBに〜られる」, B là người thực hiện. Ví dụ: Tôi được thầy khen.',
          ne: '「AはBに〜られる」मा B काम गर्ने व्यक्ति हो। उदाहरण: मलाई शिक्षकले प्रशंसा गर्नुभयो।',
          id: 'Dalam 「AはBに〜られる」, B adalah pelaku. Contoh: Saya dipuji oleh guru.'
        },
        {
          text: '{困|こま}ったことにも{使|つか}います（{迷惑|めいわく}の{受身|うけみ}）。{例|れい}：{雨|あめ}に{降|ふ}られた。',
          en: 'It is also used for troubles (suffering passive). E.g. I got caught in the rain.',
          zh: '也用于表示受害（受害被动）。例：被雨淋了。',
          ko: '곤란한 일에도 씁니다(피해 수동). 예: 비를 맞았다.',
          vi: 'Cũng dùng cho việc phiền toái (bị động chịu thiệt). Ví dụ: bị mắc mưa.',
          ne: 'समस्या भएको बेला पनि प्रयोग हुन्छ। उदाहरण: पानीले भिजायो।',
          id: 'Juga dipakai untuk hal yang merepotkan. Contoh: kehujanan.'
        }
      ],
      items: [
        { jp: '{先生|せんせい}にほめられた', reading: 'sensei ni homerareta', meaning: { en: 'was praised by the teacher', zh: '被老师表扬了', ko: '선생님께 칭찬받았다', vi: 'được thầy khen', ne: 'शिक्षकबाट प्रशंसा पाएँ', id: 'dipuji oleh guru' } },
        { jp: '{母|はは}にしかられた', reading: 'haha ni shikarareta', meaning: { en: 'was scolded by my mother', zh: '被妈妈骂了', ko: '어머니께 혼났다', vi: 'bị mẹ mắng', ne: 'आमाले गाली गर्नुभयो', id: 'dimarahi ibu' } },
        { jp: '{電車|でんしゃ}で{足|あし}を{踏|ふ}まれた', reading: 'densha de ashi o fumareta', meaning: { en: 'got my foot stepped on in the train', zh: '在电车上被踩了脚', ko: '전철에서 발을 밟혔다', vi: 'bị giẫm chân trên tàu', ne: 'रेलमा कसैले खुट्टा कुल्चियो', id: 'kaki saya terinjak di kereta' } },
        { jp: '{財布|さいふ}を{盗|ぬす}まれた', reading: 'saifu o nusumareta', meaning: { en: 'had my wallet stolen', zh: '钱包被偷了', ko: '지갑을 도둑맞았다', vi: 'bị lấy cắp ví', ne: 'पर्स चोरियो', id: 'dompet saya dicuri' } },
        { jp: '{雨|あめ}に{降|ふ}られた', reading: 'ame ni furareta', meaning: { en: 'got caught in the rain', zh: '被雨淋了', ko: '비를 맞았다', vi: 'bị mắc mưa', ne: 'पानीले भिजायो', id: 'kehujanan' }, note: '{迷惑|めいわく}の{受身|うけみ}' },
        { jp: '{世界中|せかいじゅう}で{読|よ}まれている', reading: 'sekaijū de yomarete iru', meaning: { en: 'is read all over the world', zh: '在全世界被阅读', ko: '전 세계에서 읽히고 있다', vi: 'được đọc trên khắp thế giới', ne: 'संसारभर पढिन्छ', id: 'dibaca di seluruh dunia' }, sentence: 'この{本|ほん}は{世界中|せかいじゅう}で{読|よ}まれています。' }
      ],
      practice: [
        { id: 'L7-s6-p1', type: 'choice', q: '「{書|か}く」の{受身|うけみ}は？', choices: ['{書|か}かれる', '{書|か}かせる', '{書|か}ける', '{書|か}こう'], answer: '{書|か}かれる' },
        { id: 'L7-s6-p2', type: 'fill', q: 'わたしは{先生|せんせい}＿＿ほめられました。', choices: ['に', 'を', 'が', 'で'], answer: 'に' },
        { id: 'L7-s6-p3', type: 'fill', q: 'わたしは{電車|でんしゃ}の{中|なか}で、だれかに{財布|さいふ}を＿＿。', choices: ['{盗|ぬす}まれました', '{盗|ぬす}みました', '{盗|ぬす}ませました', '{盗|ぬす}めました'], answer: '{盗|ぬす}まれました' }
      ],
      test: [
        { id: 'L7-s6-t1', type: 'choice', q: '「する」の{受身|うけみ}は？', choices: ['される', 'させる', 'できる', 'しよう'], answer: 'される' },
        { id: 'L7-s6-t2', type: 'fill', q: '{弟|おとうと}にわたしのケーキを＿＿。{悲|かな}しい。', choices: ['{食|た}べられた', '{食|た}べた', '{食|た}べたい', '{食|た}べよう'], answer: '{食|た}べられた' },
        { id: 'L7-s6-t3', type: 'choice', q: '「{雨|あめ}に{降|ふ}られた」の{意味|いみ}は？', choices: ['{雨|あめ}にぬれて{困|こま}った', '{雨|あめ}が{好|す}きだ', '{雨|あめ}を{降|ふ}らせた', '{雨|あめ}が{止|や}んだ'], answer: '{雨|あめ}にぬれて{困|こま}った' },
        { id: 'L7-s6-t4', type: 'choice', q: '{正|ただ}しい{受身|うけみ}の{文|ぶん}は？', choices: ['{電車|でんしゃ}で{足|あし}を{踏|ふ}まれました。', '{電車|でんしゃ}で{足|あし}に{踏|ふ}まれました。', '{電車|でんしゃ}で{足|あし}が{踏|ふ}ませました。', '{電車|でんしゃ}で{足|あし}を{踏|ふ}みられました。'], answer: '{電車|でんしゃ}で{足|あし}を{踏|ふ}まれました。' },
        { id: 'L7-s6-t5', type: 'fill', q: 'この{歌|うた}は{多|おお}くの{人|ひと}に＿＿います。', choices: ['{歌|うた}われて', '{歌|うた}わせて', '{歌|うた}って', '{歌|うた}えて'], answer: '{歌|うた}われて' },
        { id: 'L7-s6-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['わたしは', '{部長|ぶちょう}に', '{仕事|しごと}を', '{頼|たの}まれました'], alternatives: [['わたしは', '{仕事|しごと}を', '{部長|ぶちょう}に', '{頼|たの}まれました'], ['{仕事|しごと}を', '{部長|ぶちょう}に', 'わたしは', '{頼|たの}まれました'], ['{仕事|しごと}を', 'わたしは', '{部長|ぶちょう}に', '{頼|たの}まれました'], ['{部長|ぶちょう}に', '{仕事|しごと}を', 'わたしは', '{頼|たの}まれました'], ['{部長|ぶちょう}に', 'わたしは', '{仕事|しごと}を', '{頼|たの}まれました']] }
      ]
    },
    {
      id: 's7',
      title: '{使役|しえき}',
      subtitle: {
        en: 'Causative (make / let someone do)',
        zh: '使役态（让、叫某人做）',
        ko: '사역형 (시키다 / 하게 하다)',
        vi: 'Thể sai khiến (bắt / cho ai làm)',
        ne: 'प्रेरणार्थक (गर्न लगाउनु / दिनु)',
        id: 'Kausatif (menyuruh / membiarkan)'
      },
      intro: [
        {
          text: '{使役|しえき}は「だれかに〜させる」ことです。{行|い}く→{行|い}かせる、{食|た}べる→{食|た}べさせる、する→させる、{来|く}る→{来|こ}させる。',
          en: 'The causative means "make/let someone do". iku→ikaseru, taberu→tabesaseru, suru→saseru, kuru→kosaseru.',
          zh: '使役表示"让某人做"。行く→行かせる、食べる→食べさせる、する→させる、来る→来させる。',
          ko: '사역은 "누군가에게 ~하게 하다"입니다. 行く→行かせる, 食べる→食べさせる, する→させる, 来る→来させる.',
          vi: 'Sai khiến nghĩa là "bắt/cho ai làm". 行く→行かせる, 食べる→食べさせる, する→させる, 来る→来させる.',
          ne: 'प्रेरणार्थक भनेको "कसैलाई गर्न लगाउनु/दिनु" हो। 行く→行かせる, 食べる→食べさせる, する→させる, 来る→来させる।',
          id: 'Kausatif berarti "menyuruh/membiarkan orang melakukan". 行く→行かせる, 食べる→食べさせる, する→させる, 来る→来させる.'
        },
        {
          text: '「〜させてください」は、{自分|じぶん}がしたいことを{丁寧|ていねい}にお{願|ねが}いする{言|い}い{方|かた}です。',
          en: '"...sasete kudasai" politely asks to be allowed to do something.',
          zh: '「〜させてください」是礼貌地请求让自己做某事。',
          ko: '「〜させてください」는 자신이 하고 싶은 일을 정중하게 부탁하는 표현입니다.',
          vi: '「〜させてください」là cách xin phép lịch sự để mình được làm gì.',
          ne: '「〜させてください」ले आफूलाई केही गर्न दिन नम्र अनुरोध गर्छ।',
          id: '「〜させてください」 meminta izin dengan sopan untuk melakukan sesuatu.'
        },
        {
          text: '「〜させられる」（{使役受身|しえきうけみ}）は、したくないのにさせられたことを{表|あらわ}します。',
          en: '"...saserareru" (causative-passive) means you were made to do something you didn\'t want to.',
          zh: '「〜させられる」（使役被动）表示被迫做不想做的事。',
          ko: '「〜させられる」(사역수동)는 하기 싫은데 억지로 하게 된 것을 나타냅니다.',
          vi: '「〜させられる」(bị động sai khiến) là bị bắt làm việc mình không muốn.',
          ne: '「〜させられる」ले मन नभएको काम गर्न बाध्य पारिएको देखाउँछ।',
          id: '「〜させられる」 (kausatif-pasif) berarti dipaksa melakukan hal yang tidak diinginkan.'
        }
      ],
      items: [
        { jp: '{子|こ}どもに{野菜|やさい}を{食|た}べさせる', reading: 'kodomo ni yasai o tabesaseru', meaning: { en: 'make the child eat vegetables', zh: '让孩子吃蔬菜', ko: '아이에게 채소를 먹게 하다', vi: 'bắt con ăn rau', ne: 'बच्चालाई तरकारी खुवाउनु', id: 'menyuruh anak makan sayur' } },
        { jp: '{部下|ぶか}を{出張|しゅっちょう}に{行|い}かせる', reading: 'buka o shutchō ni ikaseru', meaning: { en: 'send a subordinate on a business trip', zh: '让下属去出差', ko: '부하를 출장 보내다', vi: 'cử cấp dưới đi công tác', ne: 'मातहतलाई काजमा पठाउनु', id: 'menyuruh bawahan dinas ke luar kota' } },
        { jp: '{子|こ}どもを{自由|じゆう}に{遊|あそ}ばせる', reading: 'kodomo o jiyū ni asobaseru', meaning: { en: 'let the children play freely', zh: '让孩子自由地玩', ko: '아이를 자유롭게 놀게 하다', vi: 'cho trẻ chơi tự do', ne: 'बच्चालाई स्वतन्त्र खेल्न दिनु', id: 'membiarkan anak bermain bebas' } },
        { jp: '{休|やす}ませてください', reading: 'yasumasete kudasai', meaning: { en: 'please let me take a day off', zh: '请让我休息', ko: '쉬게 해 주세요', vi: 'xin cho tôi nghỉ', ne: 'मलाई बिदा दिनुहोस्', id: 'izinkan saya libur' }, sentence: '{熱|ねつ}があるので、{今日|きょう}は{休|やす}ませてください。' },
        { jp: '{説明|せつめい}させていただきます', reading: 'setsumei sasete itadakimasu', meaning: { en: 'allow me to explain', zh: '请允许我来说明', ko: '설명드리겠습니다', vi: 'xin phép tôi được giải thích', ne: 'अनुमति लिएर म व्याख्या गर्छु', id: 'izinkan saya menjelaskan' }, note: '{会議|かいぎ}などでよく{使|つか}う{丁寧|ていねい}な{表現|ひょうげん}です。' },
        { jp: '{残業|ざんぎょう}させられた', reading: 'zangyō saserareta', meaning: { en: 'was made to work overtime', zh: '被迫加班了', ko: '억지로 야근했다', vi: 'bị bắt làm thêm giờ', ne: 'ओभरटाइम गर्न लगाइयो', id: 'dipaksa lembur' } },
        { jp: '{待|ま}たされた', reading: 'matasareta', meaning: { en: 'was kept waiting', zh: '被迫等待了', ko: '(오래) 기다리게 됐다', vi: 'bị bắt chờ', ne: 'पर्खाइयो', id: 'dibuat menunggu' }, sentence: '{病院|びょういん}で2{時間|じかん}も{待|ま}たされました。' }
      ],
      practice: [
        { id: 'L7-s7-p1', type: 'choice', q: '「{行|い}く」の{使役|しえき}は？', choices: ['{行|い}かせる', '{行|い}かれる', '{行|い}ける', '{行|い}こう'], answer: '{行|い}かせる' },
        { id: 'L7-s7-p2', type: 'fill', q: '{母|はは}は{弟|おとうと}に{部屋|へや}を{掃除|そうじ}＿＿。', choices: ['させました', 'しました', 'できました', 'しましょう'], answer: 'させました' },
        { id: 'L7-s7-p3', type: 'reply', context: '（{熱|ねつ}があります。{店長|てんちょう}に{電話|でんわ}します）', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、{今日|きょう}は{休|やす}ませてください。', 'すみません、{今日|きょう}は{休|やす}まれてください。', 'すみません、{今日|きょう}は{休|やす}ませます。', 'すみません、{今日|きょう}は{休|やす}まさせられます。'], answer: 'すみません、{今日|きょう}は{休|やす}ませてください。' }
      ],
      test: [
        { id: 'L7-s7-t1', type: 'choice', q: '「{食|た}べる」の{使役|しえき}は？', choices: ['{食|た}べさせる', '{食|た}べられる', '{食|た}べれる', '{食|た}べよう'], answer: '{食|た}べさせる' },
        { id: 'L7-s7-t2', type: 'fill', q: '{先生|せんせい}は{学生|がくせい}に{作文|さくぶん}を＿＿。', choices: ['{書|か}かせました', '{書|か}けました', '{書|か}こう', '{書|か}きそう'], answer: '{書|か}かせました' },
        { id: 'L7-s7-t3', type: 'choice', q: '「{病院|びょういん}で{長|なが}い{時間|じかん}{待|ま}たされた」の{意味|いみ}は？', choices: ['{長|なが}く{待|ま}たなければならなかった', '{人|ひと}を{待|ま}たせた', '{待|ま}つのが{好|す}きだ', '{待|ま}たなくてよかった'], answer: '{長|なが}く{待|ま}たなければならなかった' },
        { id: 'L7-s7-t4', type: 'fill', q: '{新|あたら}しい{計画|けいかく}について、{説明|せつめい}させて＿＿。', choices: ['いただきます', 'くださいます', 'さしあげます', 'なります'], answer: 'いただきます' },
        { id: 'L7-s7-t5', type: 'choice', q: '「{子|こ}どもを{自由|じゆう}に{遊|あそ}ばせる」の{意味|いみ}は？', choices: ['{子|こ}どもが{好|す}きに{遊|あそ}ぶのを{許|ゆる}す', '{子|こ}どもと{一緒|いっしょ}に{遊|あそ}ぶ', '{子|こ}どもに{遊|あそ}ばれる', '{子|こ}どもが{遊|あそ}ばない'], answer: '{子|こ}どもが{好|す}きに{遊|あそ}ぶのを{許|ゆる}す' },
        { id: 'L7-s7-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{父|ちち}に', '{皿洗|さらあら}いを', 'させられました'], alternatives: [['{皿洗|さらあら}いを', '{父|ちち}に', 'させられました']] }
      ]
    },
    {
      id: 's8',
      title: '〜そうだ・〜ようだ・〜らしい',
      subtitle: {
        en: 'Looks like / seems / I hear',
        zh: '看起来、好像、听说',
        ko: '~할 것 같다 / ~인 듯하다 / ~라고 한다',
        vi: 'Trông có vẻ / hình như / nghe nói',
        ne: 'जस्तो देखिन्छ / जस्तो छ / रे',
        id: 'Kelihatannya / sepertinya / katanya'
      },
      intro: [
        {
          text: '「ます{形|けい}・{形容詞|けいようし}の{語幹|ごかん}＋そうだ」は、{見|み}た{感|かん}じです。{例|れい}：おいしそう、{雨|あめ}が{降|ふ}りそう。',
          en: 'masu-stem / adjective stem + sō da = how it looks. E.g. oishisō, ame ga furisō.',
          zh: '「ます形词干／形容词词干＋そうだ」表示看起来。例：おいしそう、雨が降りそう。',
          ko: '「ます형/형용사 어간＋そうだ」는 보기에 그렇다는 뜻입니다. 예: おいしそう, 雨が降りそう.',
          vi: '「gốc ます / gốc tính từ + そうだ」 là trông có vẻ. Ví dụ: おいしそう, 雨が降りそう.',
          ne: '「ます मूल / विशेषण मूल + そうだ」 भनेको देख्दा जस्तो। उदाहरण: おいしそう, 雨が降りそう।',
          id: '「bentuk ます / akar adjektiva + そうだ」 = kelihatannya. Contoh: おいしそう, 雨が降りそう.'
        },
        {
          text: '「{普通形|ふつうけい}＋そうだ」は{伝聞|でんぶん}（{聞|き}いた{話|はなし}）です。{例|れい}：{明日|あした}は{雨|あめ}だそうです。',
          en: 'Plain form + sō da = hearsay. E.g. I hear it will rain tomorrow.',
          zh: '「普通形＋そうだ」表示传闻。例：听说明天下雨。',
          ko: '「보통형＋そうだ」는 전문(들은 이야기)입니다. 예: 내일은 비가 온대요.',
          vi: '「thể thông thường + そうだ」 là nghe nói. Ví dụ: Nghe nói mai trời mưa.',
          ne: '「सामान्य रूप + そうだ」 सुनेको कुरा हो। उदाहरण: भोलि पानी पर्छ रे।',
          id: '「bentuk biasa + そうだ」 = katanya. Contoh: Katanya besok hujan.'
        },
        {
          text: '「〜ようだ」は{自分|じぶん}で{感|かん}じた{判断|はんだん}、「〜らしい」は{聞|き}いたり{見|み}たりした{情報|じょうほう}からの{判断|はんだん}です。',
          en: '"...yō da" is your own judgment; "...rashii" is a judgment based on information you heard or saw.',
          zh: '「〜ようだ」是自己感觉的判断，「〜らしい」是根据听到或看到的信息做的判断。',
          ko: '「〜ようだ」는 스스로 느낀 판단, 「〜らしい」는 듣거나 본 정보에 근거한 판단입니다.',
          vi: '「〜ようだ」 là phán đoán do mình cảm nhận, 「〜らしい」 là phán đoán dựa trên thông tin nghe/thấy.',
          ne: '「〜ようだ」 आफ्नै अनुभवको अनुमान हो, 「〜らしい」 सुनेको/देखेको जानकारीमा आधारित अनुमान हो।',
          id: '「〜ようだ」 adalah penilaian sendiri, 「〜らしい」 penilaian dari informasi yang didengar/dilihat.'
        }
      ],
      items: [
        { jp: 'おいしそうだ', reading: 'oishisō da', meaning: { en: 'looks delicious', zh: '看起来很好吃', ko: '맛있어 보인다', vi: 'trông ngon', ne: 'मीठो देखिन्छ', id: 'kelihatannya enak' } },
        { jp: '{雨|あめ}が{降|ふ}りそうだ', reading: 'ame ga furisō da', meaning: { en: 'it looks like it will rain', zh: '好像要下雨了', ko: '비가 올 것 같다', vi: 'trời có vẻ sắp mưa', ne: 'पानी पर्ला जस्तो छ', id: 'sepertinya akan hujan' } },
        { jp: '{雨|あめ}が{降|ふ}るそうだ', reading: 'ame ga furu sō da', meaning: { en: 'I hear it will rain', zh: '听说会下雨', ko: '비가 온다고 한다', vi: 'nghe nói trời sẽ mưa', ne: 'पानी पर्छ रे', id: 'katanya akan hujan' }, note: '「{降|ふ}りそう」と「{降|ふ}るそう」は{意味|いみ}が{違|ちが}います。' },
        { jp: '{風邪|かぜ}をひいたようだ', reading: 'kaze o hiita yō da', meaning: { en: 'I seem to have caught a cold', zh: '好像感冒了', ko: '감기에 걸린 것 같다', vi: 'hình như tôi bị cảm', ne: 'रुघा लागे जस्तो छ', id: 'sepertinya saya terkena pilek' } },
        { jp: '{夢|ゆめ}のようだ', reading: 'yume no yō da', meaning: { en: 'it\'s like a dream', zh: '像做梦一样', ko: '꿈 같다', vi: 'như một giấc mơ', ne: 'सपना जस्तै छ', id: 'seperti mimpi' }, note: '「〜のようだ」は{例|たと}えにも{使|つか}います。' },
        { jp: '{店|みせ}が{閉|し}まるらしい', reading: 'mise ga shimaru rashii', meaning: { en: 'apparently the shop will close', zh: '听说那家店要关门了', ko: '가게가 문을 닫는다고 한다', vi: 'nghe đâu cửa hàng sẽ đóng cửa', ne: 'पसल बन्द हुने रे', id: 'kabarnya toko itu akan tutup' } },
        { jp: '{春|はる}らしい', reading: 'haru rashii', meaning: { en: 'spring-like; typical of spring', zh: '有春天的气息', ko: '봄다운', vi: 'đúng chất mùa xuân', ne: 'वसन्त ऋतु जस्तो', id: 'khas musim semi' }, note: '「{名詞|めいし}＋らしい」は「その{特徴|とくちょう}がよく{出|で}ている」という{意味|いみ}もあります。', sentence: '{今日|きょう}は{春|はる}らしい{暖|あたた}かい{日|ひ}です。' }
      ],
      practice: [
        { id: 'L7-s8-p1', type: 'choice', q: '「{雨|あめ}が{降|ふ}りそうです」の{意味|いみ}は？', choices: ['もうすぐ{雨|あめ}が{降|ふ}る{様子|ようす}だ', '{天気予報|てんきよほう}で{雨|あめ}だと{聞|き}いた', '{今|いま}、{雨|あめ}が{降|ふ}っている', '{雨|あめ}は{降|ふ}らない'], answer: 'もうすぐ{雨|あめ}が{降|ふ}る{様子|ようす}だ' },
        { id: 'L7-s8-p2', type: 'fill', q: 'このケーキ、おいし＿＿ですね。', choices: ['そう', 'よう', 'らしい', 'みたい'], answer: 'そう' },
        { id: 'L7-s8-p3', type: 'fill', q: '（{聞|き}いた{話|はなし}をそのまま{伝|つた}える）ニュースによると、{明日|あした}は{台風|たいふう}が＿＿です。', choices: ['{来|く}るそう', '{来|き}そう', '{来|こ}られる', '{来|こ}よう'], answer: '{来|く}るそう', explain: '{伝聞|でんぶん}は「{来|く}るそうです」、{様子|ようす}からの{判断|はんだん}は「{来|き}そうです」です。',
          explainTranslations: {
            en: "For reported news, add そうです to the plain form 来る. 来そうです expresses an impression.",
            zh: "转述消息时，在普通形「来る」后加「そうです」。「来そうです」表示看起来要来。",
            ko: "소식을 전할 때는 보통형 来る에 そうです를 붙여요. 来そうです는 올 것 같다는 뜻이에요.",
            vi: "Để thuật lại tin, thêm そうです sau 来る. 来そうです nghĩa là có vẻ sắp đến.",
            ne: "सुनेको खबर बताउन 来る पछि そうです थपिन्छ। 来そうです को अर्थ आउला जस्तो देखिन्छ भन्ने हो।",
            id: "Untuk menyampaikan berita, tambahkan そうです setelah 来る. 来そうです berarti tampaknya akan datang."
          } },
        { id: 'L7-s8-p4', type: 'choice', q: '「{夢|ゆめ}のようだ」の{意味|いみ}は？', choices: ['{夢|ゆめ}みたいにすばらしい', '{夢|ゆめ}を{見|み}た', '{寝|ね}たい', '{夢|ゆめ}がない'], answer: '{夢|ゆめ}みたいにすばらしい' }
      ],
      test: [
        { id: 'L7-s8-t1', type: 'choice', q: '{伝聞|でんぶん}（{聞|き}いた{話|はなし}）の{文|ぶん}はどれ？', choices: ['{田中|たなか}さんは{結婚|けっこん}するそうです。', '{田中|たなか}さんはうれしそうです。', 'このかばんは{重|おも}そうです。', '{今|いま}にも{雨|あめ}が{降|ふ}りそうです。'], answer: '{田中|たなか}さんは{結婚|けっこん}するそうです。' },
        { id: 'L7-s8-t2', type: 'fill', q: '{熱|ねつ}もあるし、のども{痛|いた}い。{風邪|かぜ}をひいた＿＿だ。', choices: ['よう', 'そうな', 'らしく', 'みたく'], answer: 'よう' },
        { id: 'L7-s8-t3', type: 'choice', q: '「{今日|きょう}は{春|はる}らしい{天気|てんき}だ」の{意味|いみ}は？', choices: ['{春|はる}の{特徴|とくちょう}がよく{出|で}た{暖|あたた}かい{天気|てんき}', '{春|はる}だと{聞|き}いた', '{春|はる}ではない{天気|てんき}', '{春|はる}が{終|お}わった'], answer: '{春|はる}の{特徴|とくちょう}がよく{出|で}た{暖|あたた}かい{天気|てんき}' },
        { id: 'L7-s8-t4', type: 'reply', speaker: '{同僚|どうりょう}', context: '{駅前|えきまえ}のパン{屋|や}、{来月|らいげつ}{閉|し}まるらしいよ。', q: '{同僚|どうりょう}はどうして{知|し}っていますか。', choices: ['だれかに{聞|き}いたか、どこかで{見|み}た', '{自分|じぶん}が{店長|てんちょう}だ', '{今日|きょう}{店|みせ}が{閉|し}まった', '{閉|し}まってほしい'], answer: 'だれかに{聞|き}いたか、どこかで{見|み}た' },
        { id: 'L7-s8-t5', type: 'fill', q: 'あの{子|こ}は{今|いま}にも{泣|な}き＿＿な{顔|かお}をしている。', choices: ['そう', 'よう', 'らしい', 'みたい'], answer: 'そう' },
        { id: 'L7-s8-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{天気予報|てんきよほう}によると', '{明日|あした}は', '{雪|ゆき}が{降|ふ}る', 'そうです'], alternatives: [['{明日|あした}は', '{天気予報|てんきよほう}によると', '{雪|ゆき}が{降|ふ}る', 'そうです']] }
      ]
    },
    {
      id: 's9',
      title: '{慣用句|かんようく}（{体|からだ}の{言葉|ことば}）',
      subtitle: {
        en: 'Idioms with body parts',
        zh: '含身体部位的惯用语',
        ko: '신체 관용구',
        vi: 'Thành ngữ về bộ phận cơ thể',
        ne: 'शरीरका अङ्गसम्बन्धी टुक्का',
        id: 'Idiom dengan bagian tubuh'
      },
      intro: [
        {
          text: '{日本語|にほんご}には、{目|め}・{耳|みみ}・{口|くち}・{手|て}・{足|あし}・{頭|あたま}・{腹|はら}を{使|つか}った{慣用句|かんようく}がたくさんあります。',
          en: 'Japanese has many idioms using eyes, ears, mouth, hands, feet, head, and belly.',
          zh: '日语中有很多用眼、耳、口、手、脚、头、肚子的惯用语。',
          ko: '일본어에는 눈·귀·입·손·발·머리·배를 쓴 관용구가 많습니다.',
          vi: 'Tiếng Nhật có nhiều thành ngữ dùng mắt, tai, miệng, tay, chân, đầu, bụng.',
          ne: 'जापानीमा आँखा, कान, मुख, हात, खुट्टा, टाउको, पेटसम्बन्धी धेरै टुक्का छन्।',
          id: 'Bahasa Jepang punya banyak idiom dengan mata, telinga, mulut, tangan, kaki, kepala, dan perut.'
        },
        {
          text: '{言葉|ことば}どおりの{意味|いみ}ではなく、{気持|きも}ちや{様子|ようす}を{表|あらわ}します。',
          en: 'They describe feelings or situations, not the literal meaning.',
          zh: '它们表达的是心情或状态，不是字面意思。',
          ko: '글자 그대로가 아니라 기분이나 모습을 나타냅니다.',
          vi: 'Chúng diễn tả cảm xúc hay tình trạng, không theo nghĩa đen.',
          ne: 'यिनले शाब्दिक अर्थ होइन, भावना वा अवस्था देखाउँछन्।',
          id: 'Idiom ini menggambarkan perasaan atau keadaan, bukan arti harfiah.'
        }
      ],
      items: [
        { jp: '{目|め}がない', reading: 'me ga nai', meaning: { en: 'to love something very much', zh: '非常喜欢', ko: '매우 좋아하다', vi: 'rất mê, rất thích', ne: 'धेरै मन पर्नु', id: 'sangat suka' }, sentence: '{姉|あね}は{甘|あま}いものに{目|め}がない。' },
        { jp: '{耳|みみ}が{痛|いた}い', reading: 'mimi ga itai', meaning: { en: 'it hurts to hear (a true criticism)', zh: '（被说中）刺耳', ko: '(바른 지적이라) 듣기 괴롭다', vi: 'nghe mà chột dạ', ne: 'सही आलोचना सुन्दा नरमाइलो लाग्नु', id: 'merasa tersindir' }, sentence: '{先生|せんせい}の{話|はなし}は{耳|みみ}が{痛|いた}い。' },
        { jp: '{口|くち}が{堅|かた}い', reading: 'kuchi ga katai', meaning: { en: 'can keep a secret', zh: '嘴严', ko: '입이 무겁다', vi: 'kín miệng', ne: 'गोप्य कुरा राख्न सक्ने', id: 'bisa menjaga rahasia' } },
        { jp: '{手|て}が{足|た}りない', reading: 'te ga tarinai', meaning: { en: 'short of hands (not enough people)', zh: '人手不够', ko: '일손이 모자라다', vi: 'thiếu người làm', ne: 'काम गर्ने मान्छे नपुग्नु', id: 'kekurangan tenaga' } },
        { jp: '{足|あし}が{棒|ぼう}になる', reading: 'ashi ga bō ni naru', meaning: { en: 'legs get stiff from walking too much', zh: '腿走得发直（很累）', ko: '다리가 뻣뻣해지다 (많이 걸어서)', vi: 'mỏi nhừ chân', ne: 'धेरै हिँडेर खुट्टा थाक्नु', id: 'kaki pegal karena banyak berjalan' } },
        { jp: '{頭|あたま}にくる', reading: 'atama ni kuru', meaning: { en: 'to get angry', zh: '生气、火大', ko: '화가 나다', vi: 'nổi giận', ne: 'रिस उठ्नु', id: 'marah; jengkel' } },
        { jp: '{腹|はら}が{立|た}つ', reading: 'hara ga tatsu', meaning: { en: 'to be angry', zh: '生气', ko: '화가 나다', vi: 'tức giận', ne: 'रिस उठ्नु', id: 'merasa kesal' } },
        { jp: '{首|くび}を{長|なが}くする', reading: 'kubi o nagaku suru', meaning: { en: 'to wait eagerly', zh: '翘首以待', ko: '목이 빠지게 기다리다', vi: 'mong ngóng', ne: 'आतुर भएर पर्खनु', id: 'menunggu dengan tak sabar' } }
      ],
      practice: [
        { id: 'L7-s9-p1', type: 'choice', q: '「{口|くち}が{堅|かた}い」{人|ひと}は？', choices: ['{秘密|ひみつ}を{話|はな}さない{人|ひと}', 'よく{食|た}べる{人|ひと}', '{話|はな}すのが{上手|じょうず}な{人|ひと}', '{歯|は}が{強|つよ}い{人|ひと}'], answer: '{秘密|ひみつ}を{話|はな}さない{人|ひと}' },
        { id: 'L7-s9-p2', type: 'fill', q: '{一日中|いちにちじゅう}{歩|ある}いて、{足|あし}が＿＿になった。', choices: ['{棒|ぼう}', '{石|いし}', '{木|き}', '{山|やま}'], answer: '{棒|ぼう}' },
        { id: 'L7-s9-p3', type: 'fill', q: '{店|みせ}が{忙|いそが}しくて、{手|て}が＿＿。', choices: ['{足|た}りない', '{長|なが}い', '{広|ひろ}い', '{高|たか}い'], answer: '{足|た}りない' },
        { id: 'L7-s9-p4', type: 'choice', q: '「{目|め}がない」の{意味|いみ}は？', choices: ['とても{好|す}きだ', '{目|め}が{悪|わる}い', '{見|み}えない', '{興味|きょうみ}がない'], answer: 'とても{好|す}きだ' }
      ],
      test: [
        { id: 'L7-s9-t1', type: 'choice', q: '「{耳|みみ}が{痛|いた}い」のはどんなとき？', choices: ['{自分|じぶん}の{悪|わる}いところを{言|い}われたとき', '{音楽|おんがく}を{聞|き}いたとき', '{病院|びょういん}に{行|い}ったとき', '{静|しず}かなとき'], answer: '{自分|じぶん}の{悪|わる}いところを{言|い}われたとき' },
        { id: 'L7-s9-t2', type: 'fill', q: '{約束|やくそく}を{破|やぶ}られて、{腹|はら}が＿＿。', choices: ['{立|た}った', '{広|ひろ}かった', '{長|なが}かった', '{固|かた}かった'], answer: '{立|た}った' },
        { id: 'L7-s9-t3', type: 'fill', q: '{国|くに}の{家族|かぞく}が{来|く}る{日|ひ}を、{首|くび}を＿＿して{待|ま}っています。', choices: ['{長|なが}く', '{短|みじか}く', '{太|ふと}く', '{細|ほそ}く'], answer: '{長|なが}く' },
        { id: 'L7-s9-t4', type: 'choice', q: '「{頭|あたま}にくる」と{近|ちか}い{意味|いみ}は？', choices: ['{腹|はら}が{立|た}つ', '{目|め}がない', '{口|くち}が{堅|かた}い', '{手|て}が{足|た}りない'], answer: '{腹|はら}が{立|た}つ' },
        { id: 'L7-s9-t5', type: 'reply', speaker: '{友|とも}だち', context: 'この{話|はなし}、だれにも{言|い}わないでね。', q: 'あなたの{返事|へんじ}は？', choices: ['{大丈夫|だいじょうぶ}、わたしは{口|くち}が{堅|かた}いから。', '{大丈夫|だいじょうぶ}、わたしは{顔|かお}が{広|ひろ}いから。', '{大丈夫|だいじょうぶ}、わたしは{目|め}がないから。', '{大丈夫|だいじょうぶ}、わたしは{足|あし}が{棒|ぼう}だから。'], answer: '{大丈夫|だいじょうぶ}、わたしは{口|くち}が{堅|かた}いから。' },
        { id: 'L7-s9-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{兄|あに}は', 'ラーメンに', '{目|め}が', 'ない'], alternatives: [['ラーメンに', '{兄|あに}は', '{目|め}が', 'ない']] }
      ]
    },
    {
      id: 's2',
      title: 'ことわざ・{慣用句|かんようく}・{四字熟語|よじじゅくご}',
      subtitle: {
        en: 'Proverbs, idioms, and four-character phrases',
        zh: '谚语、惯用语和四字成语',
        ko: '속담·관용구·사자성어',
        vi: 'Tục ngữ, thành ngữ và cụm bốn chữ Hán',
        ne: 'उखान, टुक्का र चार-अक्षरे वाक्यांश',
        id: 'Peribahasa, idiom, dan ungkapan empat huruf'
      },
      intro: [
        { text: 'ことわざ・{慣用句|かんようく}・{四字熟語|よじじゅくご}は、{短|みじか}い{言葉|ことば}で{深|ふか}い{意味|いみ}を{表|あらわ}します。', en: 'Proverbs and idioms express deep meaning in a few words.', zh: '谚语、惯用语和四字成语用简短的话表达深刻的意思。', ko: '속담·관용구·사자성어는 짧은 말로 깊은 뜻을 나타냅니다.', vi: 'Tục ngữ, thành ngữ diễn tả ý nghĩa sâu sắc bằng vài từ.', ne: 'उखान र टुक्काले थोरै शब्दमा गहिरो अर्थ दिन्छन्।', id: 'Peribahasa dan idiom menyampaikan makna dalam dengan sedikit kata.' },
        { text: '{言葉|ことば}どおりの{意味|いみ}ではないことが{多|おお}いです。', en: 'The meaning is often not literal.', zh: '意思常常不是字面意思。', ko: '글자 그대로의 뜻이 아닌 경우가 많습니다.', vi: 'Ý nghĩa thường không theo nghĩa đen.', ne: 'अर्थ प्रायः शाब्दिक हुँदैन।', id: 'Maknanya sering tidak harfiah.' }
      ],
      items: [
        { jp: '{猿|さる}も{木|き}から{落|お}ちる', meaning: { en: 'Even experts make mistakes.', zh: '高手也会失手。', ko: '원숭이도 나무에서 떨어진다 (전문가도 실수한다).', vi: 'Ngay cả người giỏi cũng mắc lỗi.', ne: 'जानकारले पनि गल्ती गर्छ।', id: 'Ahli pun bisa salah.' }, note: 'ことわざ' },
        { jp: '{石|いし}の{上|うえ}にも{三年|さんねん}', meaning: { en: 'Patience and effort bring success.', zh: '坚持和努力会带来成功。', ko: '인내와 노력은 성공을 가져온다.', vi: 'Kiên nhẫn và nỗ lực sẽ mang lại thành công.', ne: 'धैर्य र मेहनतले सफलता ल्याउँछ।', id: 'Kesabaran dan usaha membawa keberhasilan.' }, note: 'ことわざ' },
        { jp: '{一石二鳥|いっせきにちょう}', meaning: { en: 'Kill two birds with one stone.', zh: '一石二鸟，一举两得。', ko: '일석이조.', vi: 'Một công đôi việc.', ne: 'एउटै ढुङ्गाले दुई चरा।', id: 'Sekali dayung, dua pulau terlampaui.' }, note: '{四字熟語|よじじゅくご}' },
        { jp: '{一期一会|いちごいちえ}', meaning: { en: 'Treasure each meeting; it may never happen again.', zh: '珍惜每一次相遇，因为可能不会再有。', ko: '모든 만남을 소중히, 다시 없을지도 모른다.', vi: 'Trân trọng mỗi cuộc gặp, vì có thể không lặp lại.', ne: 'हरेक भेटलाई मूल्यवान ठान्नु, फेरि नहुन सक्छ।', id: 'Hargai setiap pertemuan; mungkin tak terulang.' }, note: '{四字熟語|よじじゅくご}' },
        { jp: '{顔|かお}が{広|ひろ}い', meaning: { en: 'To know many people.', zh: '认识很多人。', ko: '발이 넓다 (아는 사람이 많다).', vi: 'Quen biết nhiều người.', ne: 'धेरै मानिससँग चिनजान हुनु।', id: 'Kenal banyak orang.' }, note: '{慣用句|かんようく}' },
        { jp: '{手|て}を{貸|か}す', meaning: { en: 'To help someone.', zh: '帮助别人。', ko: '도와주다.', vi: 'Giúp đỡ ai đó.', ne: 'कसैलाई मद्दत गर्नु।', id: 'Membantu seseorang.' }, note: '{慣用句|かんようく}' },
        { jp: '{気|き}が{合|あ}う', meaning: { en: 'To get along well.', zh: '合得来。', ko: '마음이 맞다.', vi: 'Hợp nhau.', ne: 'मन मिल्नु।', id: 'Cocok satu sama lain.' }, note: '{慣用句|かんようく}' }
      ],
      practice: [
        { id: 'L7-s2-p1', type: 'choice', q: '「{顔|かお}が{広|ひろ}い」の{意味|いみ}は？', choices: ['{知|し}り{合|あ}いが{多|おお}い', '{顔|かお}が{大|おお}きい', 'よく{笑|わら}う', '{目|め}が{大|おお}きい'], answer: '{知|し}り{合|あ}いが{多|おお}い' },
        { id: 'L7-s2-p2', type: 'choice', q: '「{一石二鳥|いっせきにちょう}」の{意味|いみ}は？', choices: ['{一|ひと}つのことで{二|ふた}つの{得|とく}がある', '{鳥|とり}が{好|す}き', '{石|いし}が{重|おも}い', '{一日|いちにち}に{二回|にかい}{食|た}べる'], answer: '{一|ひと}つのことで{二|ふた}つの{得|とく}がある' },
        { id: 'L7-s2-p3', type: 'fill', q: '{兄|あに}とは＿＿ので、よく{一緒|いっしょ}に{出|で}かけます。', choices: ['{気|き}が{合|あ}う', '{顔|かお}が{広|ひろ}い', '{手|て}を{貸|か}す', '{木|き}から{落|お}ちる'], answer: '{気|き}が{合|あ}う' }
      ],
      test: [
        { id: 'L7-s2-t1', type: 'choice', q: '「{猿|さる}も{木|き}から{落|お}ちる」の{意味|いみ}は？', choices: ['{上手|じょうず}な{人|ひと}も{失敗|しっぱい}する', '{猿|さる}は{木|き}が{好|す}き', '{木|き}に{登|のぼ}ると{危|あぶ}ない', '{早|はや}く{寝|ね}たほうがいい'], answer: '{上手|じょうず}な{人|ひと}も{失敗|しっぱい}する' },
        { id: 'L7-s2-t2', type: 'choice', q: '「{一期一会|いちごいちえ}」に{近|ちか}い{考|かんが}えは？', choices: ['{今日|きょう}の{出会|であ}いを{大切|たいせつ}にする', '{毎日|まいにち}{同|おな}じことをする', '{一人|ひとり}で{生|い}きる', '{一年|いちねん}に{一回|いっかい}{会|あ}う'], answer: '{今日|きょう}の{出会|であ}いを{大切|たいせつ}にする' },
        { id: 'L7-s2-t3', type: 'fill', q: '{重|おも}そうですね。＿＿ましょうか。', choices: ['{手|て}を{貸|か}し', '{気|き}が{合|あ}い', '{顔|かお}が{広|ひろ}がり', '{木|き}から{落|お}ち'], answer: '{手|て}を{貸|か}し' },
        { id: 'L7-s2-t4', type: 'choice', q: '「{石|いし}の{上|うえ}にも{三年|さんねん}」の{意味|いみ}は？', choices: ['がまんして{続|つづ}ければ{成功|せいこう}する', '{石|いし}の{上|うえ}は{冷|つめ}たい', '3{年|ねん}で{仕事|しごと}をやめる', '{三年|さんねん}は{長|なが}い'], answer: 'がまんして{続|つづ}ければ{成功|せいこう}する' },
        { id: 'L7-s2-t5', type: 'order', q: 'ならべて、ことわざを{完成|かんせい}させましょう。', answer: ['{猿|さる}も', '{木|き}から', '{落|お}ちる'] }
      ]
    },
    {
      id: 's10',
      title: 'ことわざ・{四字熟語|よじじゅくご} 2',
      subtitle: {
        en: 'More proverbs and four-character phrases',
        zh: '更多谚语和四字成语',
        ko: '속담·사자성어 2',
        vi: 'Thêm tục ngữ và cụm bốn chữ Hán',
        ne: 'थप उखान र चार-अक्षरे वाक्यांश',
        id: 'Peribahasa dan ungkapan empat huruf lainnya'
      },
      intro: [
        {
          text: 'ことわざは{昔|むかし}からの{生活|せいかつ}の{知恵|ちえ}です。{会話|かいわ}やニュースでもよく{使|つか}われます。',
          en: 'Proverbs are traditional wisdom for life, and are often used in conversation and the news.',
          zh: '谚语是自古以来的生活智慧，在会话和新闻中也常用。',
          ko: '속담은 옛날부터 내려온 생활의 지혜로, 대화나 뉴스에서도 자주 쓰입니다.',
          vi: 'Tục ngữ là trí tuệ sống từ xưa, thường dùng trong hội thoại và tin tức.',
          ne: 'उखान पुरानो जीवन-ज्ञान हो, कुराकानी र समाचारमा पनि प्रयोग हुन्छ।',
          id: 'Peribahasa adalah kearifan hidup sejak dulu, sering dipakai dalam percakapan dan berita.'
        },
        {
          text: '{四字熟語|よじじゅくご}は、{漢字|かんじ}4{文字|もじ}で{考|かんが}えや{様子|ようす}を{表|あらわ}します。{漢字|かんじ}の{意味|いみ}から{想像|そうぞう}してみましょう。',
          en: 'Four-character phrases express ideas in four kanji. Try guessing from the kanji meanings.',
          zh: '四字成语用四个汉字表达想法或状态。试着从汉字的意思来推测。',
          ko: '사자성어는 한자 4글자로 생각이나 모습을 나타냅니다. 한자 뜻으로 추측해 봅시다.',
          vi: 'Cụm bốn chữ Hán diễn đạt ý bằng 4 chữ Hán. Hãy đoán từ nghĩa của từng chữ.',
          ne: 'चार-अक्षरे वाक्यांशले चार कान्जीमा विचार देखाउँछ। कान्जीको अर्थबाट अनुमान गर्नुहोस्।',
          id: 'Ungkapan empat huruf menyatakan gagasan dengan 4 kanji. Coba tebak dari arti kanjinya.'
        }
      ],
      items: [
        { jp: '{急|いそ}がば{回|まわ}れ', reading: 'isogaba maware', meaning: { en: 'More haste, less speed.', zh: '欲速则不达。', ko: '급할수록 돌아가라.', vi: 'Dục tốc bất đạt.', ne: 'हतार गरे काम बिग्रन्छ; सुरक्षित बाटो रोज्नु।', id: 'Biar lambat asal selamat.' }, note: 'ことわざ' },
        { jp: '{七転|ななころ}び{八起|やお}き', reading: 'nanakorobi yaoki', meaning: { en: 'Fall seven times, get up eight.', zh: '百折不挠。', ko: '칠전팔기.', vi: 'Ngã bảy lần, đứng dậy tám lần.', ne: 'सात पटक लडे पनि आठ पटक उठ्नु।', id: 'Jatuh tujuh kali, bangkit delapan kali.' }, note: 'ことわざ' },
        { jp: '{塵|ちり}も{積|つ}もれば{山|やま}となる', reading: 'chiri mo tsumoreba yama to naru', meaning: { en: 'Small things add up to something big.', zh: '积少成多。', ko: '티끌 모아 태산.', vi: 'Góp gió thành bão.', ne: 'थोपा-थोपा मिलेर सागर बन्छ।', id: 'Sedikit demi sedikit, lama-lama menjadi bukit.' }, note: 'ことわざ' },
        { jp: '{百聞|ひゃくぶん}は{一見|いっけん}にしかず', reading: 'hyakubun wa ikken ni shikazu', meaning: { en: 'Seeing once is better than hearing a hundred times.', zh: '百闻不如一见。', ko: '백문이 불여일견.', vi: 'Trăm nghe không bằng một thấy.', ne: 'सय पटक सुन्नुभन्दा एक पटक देख्नु राम्रो।', id: 'Melihat sekali lebih baik daripada mendengar seratus kali.' }, note: 'ことわざ' },
        { jp: '{十人十色|じゅうにんといろ}', reading: 'jūnin toiro', meaning: { en: 'Everyone is different.', zh: '十人十色，人各不同。', ko: '십인십색 (사람마다 다르다).', vi: 'Mỗi người một vẻ.', ne: 'जति मान्छे, उति विचार।', id: 'Setiap orang berbeda.' }, note: '{四字熟語|よじじゅくご}' },
        { jp: '{一生懸命|いっしょうけんめい}', reading: 'isshōkenmei', meaning: { en: 'with all one\'s effort', zh: '拼命、全力以赴', ko: '열심히, 최선을 다해', vi: 'hết sức mình', ne: 'पूरा मेहनतले', id: 'dengan sepenuh tenaga' }, note: '{四字熟語|よじじゅくご}' },
        { jp: '{自業自得|じごうじとく}', reading: 'jigō jitoku', meaning: { en: 'You reap what you sow.', zh: '自作自受。', ko: '자업자득.', vi: 'Tự làm tự chịu.', ne: 'आफ्नो कर्मको फल आफैं भोग्नु।', id: 'Menuai apa yang ditabur.' }, note: '{四字熟語|よじじゅくご}' },
        { jp: '{半信半疑|はんしんはんぎ}', reading: 'hanshin hangi', meaning: { en: 'half believing, half doubting', zh: '半信半疑', ko: '반신반의', vi: 'bán tín bán nghi', ne: 'आधा विश्वास, आधा शङ्का', id: 'setengah percaya, setengah ragu' }, note: '{四字熟語|よじじゅくご}' }
      ],
      practice: [
        { id: 'L7-s10-p1', type: 'choice', q: '「{急|いそ}がば{回|まわ}れ」の{意味|いみ}は？', choices: ['{急|いそ}ぐときこそ、{安全|あんぜん}で{確|たし}かな{方法|ほうほう}を{選|えら}ぶ', '{急|いそ}いで{走|はし}ったほうがいい', '{道|みち}を{回|まわ}ると{遅|おそ}くなる', '{急|いそ}ぐ{人|ひと}は{失敗|しっぱい}しない'], answer: '{急|いそ}ぐときこそ、{安全|あんぜん}で{確|たし}かな{方法|ほうほう}を{選|えら}ぶ' },
        { id: 'L7-s10-p2', type: 'fill', q: '{好|す}きな{食|た}べ{物|もの}は{人|ひと}によって{違|ちが}う。まさに＿＿だ。', choices: ['{十人十色|じゅうにんといろ}', '{一石二鳥|いっせきにちょう}', '{自業自得|じごうじとく}', '{一期一会|いちごいちえ}'], answer: '{十人十色|じゅうにんといろ}' },
        { id: 'L7-s10-p3', type: 'choice', q: '「{塵|ちり}も{積|つ}もれば{山|やま}となる」に{合|あ}う{行動|こうどう}は？', choices: ['{毎日|まいにち}100{円|えん}ずつ{貯金|ちょきん}する', '{一度|いちど}に{全部|ぜんぶ}{使|つか}う', '{山|やま}に{登|のぼ}る', '{部屋|へや}を{掃除|そうじ}しない'], answer: '{毎日|まいにち}100{円|えん}ずつ{貯金|ちょきん}する' }
      ],
      test: [
        { id: 'L7-s10-t1', type: 'choice', q: '「{七転|ななころ}び{八起|やお}き」の{意味|いみ}は？', choices: ['{何度|なんど}{失敗|しっぱい}しても、あきらめずに{立|た}ち{上|あ}がる', '{七回|ななかい}{転|ころ}んだら{休|やす}む', '{朝|あさ}{早|はや}く{起|お}きる', '{失敗|しっぱい}しないように{注意|ちゅうい}する'], answer: '{何度|なんど}{失敗|しっぱい}しても、あきらめずに{立|た}ち{上|あ}がる' },
        { id: 'L7-s10-t2', type: 'fill', q: '{宿題|しゅくだい}をしないで{遊|あそ}んでいたら、テストで{悪|わる}い{点|てん}を{取|と}った。＿＿だ。', choices: ['{自業自得|じごうじとく}', '{十人十色|じゅうにんといろ}', '{一生懸命|いっしょうけんめい}', '{一期一会|いちごいちえ}'], answer: '{自業自得|じごうじとく}' },
        { id: 'L7-s10-t3', type: 'fill', q: '{写真|しゃしん}で{見|み}るより、{実際|じっさい}に{行|い}ってみたほうがいい。{百聞|ひゃくぶん}は＿＿にしかずだ。', choices: ['{一見|いっけん}', '{一石|いっせき}', '{一度|いちど}', '{一生|いっしょう}'], answer: '{一見|いっけん}' },
        { id: 'L7-s10-t4', type: 'choice', q: '「{半信半疑|はんしんはんぎ}」の{気持|きも}ちは？', choices: ['{本当|ほんとう}かどうか、よくわからない', '{全部|ぜんぶ}{信|しん}じている', 'とてもうれしい', '{全然|ぜんぜん}{興味|きょうみ}がない'], answer: '{本当|ほんとう}かどうか、よくわからない' },
        { id: 'L7-s10-t5', type: 'fill', q: '{合格|ごうかく}するために、{毎日|まいにち}＿＿{勉強|べんきょう}しています。', choices: ['{一生懸命|いっしょうけんめい}', '{半信半疑|はんしんはんぎ}', '{自業自得|じごうじとく}', '{十人十色|じゅうにんといろ}'], answer: '{一生懸命|いっしょうけんめい}' },
        { id: 'L7-s10-t6', type: 'order', q: 'ならべて、ことわざを{完成|かんせい}させましょう。', answer: ['{塵|ちり}も', '{積|つ}もれば', '{山|やま}と', 'なる'] }
      ]
    }
  ]
});
