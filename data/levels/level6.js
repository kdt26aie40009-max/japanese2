/** レベル6：日常会話（交通・道案内・病院は「会話練習」でも練習できる） */
IJC.registerLevel({
  id: 'L6',
  order: 6,
  jlpt: 'N4',
  title: '{日常会話|にちじょうかいわ}',
  description: '{自己紹介|じこしょうかい}や{買|か}い{物|もの}など、{生活|せいかつ}で{使|つか}う{会話|かいわ}を{学|まな}びます。',
  summary: {
    en: 'Practice everyday conversations in Japan: shopping, directions, trains, hospitals, city hall, phone calls, and more.',
    zh: '练习在日本生活中的日常会话：购物、问路、电车、医院、政府机关、打电话等。',
    ko: '쇼핑, 길 묻기, 전철, 병원, 관공서, 전화 등 일본 생활의 일상 회화를 연습합니다.',
    vi: 'Luyện hội thoại hằng ngày ở Nhật: mua sắm, hỏi đường, tàu xe, bệnh viện, cơ quan hành chính, điện thoại…',
    ne: 'जापानको दैनिक कुराकानी अभ्यास गर्नुहोस्: किनमेल, बाटो सोध्ने, रेल, अस्पताल, सरकारी कार्यालय, फोन आदि।',
    id: 'Latih percakapan sehari-hari di Jepang: belanja, tanya jalan, kereta, rumah sakit, kantor pemerintah, telepon, dan lainnya.'
  },
  topics: [
    '{自己紹介|じこしょうかい}',
    '{買|か}い{物|もの}・レストラン',
    'お{礼|れい}・おわび・{天気|てんき}の{話|はなし}',
    '{道|みち}をたずねる・{電車|でんしゃ}・バス',
    '{誘|さそ}う・{断|ことわ}る・お{願|ねが}い',
    '{病院|びょういん}・{薬局|やっきょく}・{役所|やくしょ}・{銀行|ぎんこう}・{電話|でんわ}',
    '{交通機関|こうつうきかん}・{道案内|みちあんない}・{病院|びょういん}（{会話練習|かいわれんしゅう}）'
  ],
  stages: [
    {
      id: 's1',
      title: '{自己紹介|じこしょうかい}',
      subtitle: {
        en: 'Introducing yourself',
        zh: '自我介绍',
        ko: '자기소개',
        vi: 'Tự giới thiệu',
        ne: 'आफ्नो परिचय',
        id: 'Memperkenalkan diri'
      },
      intro: [
        { text: '{初|はじ}めて{会|あ}った{人|ひと}に、{自分|じぶん}のことを{話|はな}しましょう。', en: 'Introduce yourself to someone you meet for the first time.', zh: '向初次见面的人介绍自己吧。', ko: '처음 만난 사람에게 자신에 대해 말해 봅시다.', vi: 'Hãy giới thiệu bản thân với người lần đầu gặp.', ne: 'पहिलो पटक भेटेको मान्छेलाई आफ्नो बारेमा बताउनुहोस्।', id: 'Perkenalkan diri kepada orang yang baru pertama kali kamu temui.' },
        { text: '{名前|なまえ}・{国|くに}・{仕事|しごと}などを{短|みじか}く{言|い}います。', en: 'Briefly say your name, country, job, and so on.', zh: '简短地说出名字、国家、工作等。', ko: '이름, 나라, 직업 등을 짧게 말합니다.', vi: 'Nói ngắn gọn tên, quốc gia, công việc, v.v.', ne: 'नाम, देश, काम आदि छोटकरीमा भन्नुहोस्।', id: 'Sebutkan nama, negara, pekerjaan, dan lainnya secara singkat.' }
      ],
      items: [
        { jp: 'はじめまして。', meaning: { en: 'Nice to meet you. (first meeting)', zh: '初次见面。', ko: '처음 뵙겠습니다.', vi: 'Rất vui được gặp bạn. (lần đầu gặp)', ne: 'तपाईंलाई भेटेर खुसी लाग्यो। (पहिलो भेट)', id: 'Senang berkenalan. (pertemuan pertama)' } },
        { jp: 'わたしは マリアです。', meaning: { en: 'I am Maria.', zh: '我是玛丽亚。', ko: '저는 마리아입니다.', vi: 'Tôi là Maria.', ne: 'म मारिया हुँ।', id: 'Saya Maria.' } },
        { jp: 'ブラジルから{来|き}ました。', meaning: { en: 'I came from Brazil.', zh: '我来自巴西。', ko: '브라질에서 왔습니다.', vi: 'Tôi đến từ Brazil.', ne: 'म ब्राजिलबाट आएँ।', id: 'Saya datang dari Brasil.' } },
        { jp: '{学生|がくせい}です。', meaning: { en: 'I am a student.', zh: '我是学生。', ko: '학생입니다.', vi: 'Tôi là sinh viên.', ne: 'म विद्यार्थी हुँ।', id: 'Saya pelajar.' } },
        { jp: '{趣味|しゅみ}は{料理|りょうり}です。', meaning: { en: 'My hobby is cooking.', zh: '我的爱好是做饭。', ko: '취미는 요리입니다.', vi: 'Sở thích của tôi là nấu ăn.', ne: 'मेरो सोख खाना पकाउनु हो।', id: 'Hobi saya memasak.' } },
        { jp: 'よろしくお{願|ねが}いします。', meaning: { en: 'Nice to meet you. / I look forward to working with you.', zh: '请多关照。', ko: '잘 부탁드립니다.', vi: 'Rất mong được giúp đỡ.', ne: 'कृपया सहयोग गर्नुहोला।', id: 'Mohon bantuannya.' }, note: '{自己紹介|じこしょうかい}の{最後|さいご}に{言|い}います。' }
      ],
      practice: [
        { id: 'L6-s1-p1', type: 'reply', speaker: '{田中|たなか}さん', context: 'はじめまして。{田中|たなか}です。', q: 'あなたの{返事|へんじ}は？', choices: ['はじめまして。リーです。', 'ごちそうさまでした。', 'おやすみなさい。', 'いってきます。'], answer: 'はじめまして。リーです。' },
        { id: 'L6-s1-p2', type: 'fill', q: 'ベトナム＿＿{来|き}ました。', choices: ['から', 'など', 'を', 'で'], answer: 'から' },
        { id: 'L6-s1-p3', type: 'choice', q: '「よろしくお{願|ねが}いします」は、いつ{言|い}いますか。', choices: ['{自己紹介|じこしょうかい}の{最後|さいご}', '{食|た}べる{前|まえ}', '{寝|ね}る{前|まえ}', '{謝|あやま}るとき'], answer: '{自己紹介|じこしょうかい}の{最後|さいご}' }
      ],
      test: [
        { id: 'L6-s1-t1', type: 'reply', context: 'お{国|くに}はどちらですか。', q: 'あなたの{返事|へんじ}は？', choices: ['インドです。', '{学生|がくせい}です。', '{20歳|はたち}です。', '{料理|りょうり}です。'], answer: 'インドです。' },
        { id: 'L6-s1-t2', type: 'reply', context: 'お{仕事|しごと}は{何|なん}ですか。', q: 'あなたの{返事|へんじ}は？', choices: ['エンジニアです。', 'フランスから{来|き}ました。', 'はじめまして。', 'よろしくお{願|ねが}いします。'], answer: 'エンジニアです。' },
        { id: 'L6-s1-t3', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['アメリカ', 'から', '{来|き}ました'] },
        { id: 'L6-s1-t4', type: 'fill', q: '{趣味|しゅみ}＿＿{音楽|おんがく}です。', choices: ['は', 'を', 'に', 'で'], answer: 'は' },
        { id: 'L6-s1-t5', type: 'reply', context: 'よろしくお{願|ねが}いします。', q: 'あなたの{返事|へんじ}は？', choices: ['こちらこそ、よろしくお{願|ねが}いします。', 'いただきます。', 'すみません。', 'さようなら。'], answer: 'こちらこそ、よろしくお{願|ねが}いします。' }
      ]
    },
    {
      id: 's2',
      title: '{買|か}い{物|もの}・レストラン',
      subtitle: {
        en: 'Shopping and restaurants',
        zh: '购物和餐厅',
        ko: '쇼핑과 식당',
        vi: 'Mua sắm và nhà hàng',
        ne: 'किनमेल र रेस्टुरेन्ट',
        id: 'Belanja dan restoran'
      },
      intro: [
        { text: 'お{店|みせ}では「〜をください」がとても{便利|べんり}です。', en: '"... o kudasai" (… please) is very useful in shops.', zh: '在店里，「〜をください」（请给我……）非常有用。', ko: '가게에서는 「〜をください」(~ 주세요)가 아주 편리합니다.', vi: 'Ở cửa hàng,「〜をください」(cho tôi …) rất tiện.', ne: 'पसलमा 「〜をください」 (… दिनुहोस्) धेरै काम लाग्छ।', id: 'Di toko,「〜をください」(tolong beri saya …) sangat berguna.' },
        { text: '{値段|ねだん}は「いくらですか」と{聞|き}きます。', en: 'Ask the price with "ikura desu ka".', zh: '问价格时说「いくらですか」。', ko: '가격은 「いくらですか」라고 묻습니다.', vi: 'Hỏi giá bằng「いくらですか」.', ne: 'मूल्य सोध्दा 「いくらですか」 भन्नुहोस्।', id: 'Tanyakan harga dengan「いくらですか」.' }
      ],
      items: [
        { jp: 'これをください。', meaning: { en: 'This one, please.', zh: '请给我这个。', ko: '이거 주세요.', vi: 'Cho tôi cái này.', ne: 'यो दिनुहोस्।', id: 'Tolong, yang ini.' } },
        { jp: 'いくらですか。', meaning: { en: 'How much is it?', zh: '多少钱？', ko: '얼마예요?', vi: 'Bao nhiêu tiền?', ne: 'कति पर्छ?', id: 'Berapa harganya?' } },
        { jp: '{袋|ふくろ}はいりますか。', meaning: { en: 'Do you need a bag? (staff)', zh: '需要袋子吗？（店员）', ko: '봉투 필요하세요? (점원)', vi: 'Bạn có cần túi không? (nhân viên)', ne: 'झोला चाहिन्छ? (कर्मचारी)', id: 'Perlu kantong? (pegawai)' }, note: '「はい、お{願|ねが}いします」／「いいえ、{大丈夫|だいじょうぶ}です」' },
        { jp: '{温|あたた}めますか。', meaning: { en: 'Shall I heat it up? (convenience store)', zh: '要加热吗？（便利店）', ko: '데워 드릴까요? (편의점)', vi: 'Có cần hâm nóng không? (cửa hàng tiện lợi)', ne: 'तताइदिऊँ? (कन्भिनियन्स स्टोर)', id: 'Mau dipanaskan? (minimarket)' } },
        { jp: 'すみません、{注文|ちゅうもん}をお{願|ねが}いします。', meaning: { en: "Excuse me, I'd like to order.", zh: '不好意思，我要点餐。', ko: '저기요, 주문할게요.', vi: 'Xin lỗi, cho tôi gọi món.', ne: 'माफ गर्नुहोस्, म अर्डर गर्न चाहन्छु।', id: 'Permisi, saya mau pesan.' } },
        { jp: 'お{会計|かいけい}をお{願|ねが}いします。', meaning: { en: 'The check, please.', zh: '请结账。', ko: '계산해 주세요.', vi: 'Cho tôi thanh toán.', ne: 'बिल दिनुहोस्।', id: 'Minta bonnya.' } },
        { jp: 'カードで{払|はら}えますか。', meaning: { en: 'Can I pay by card?', zh: '可以刷卡吗？', ko: '카드로 계산할 수 있어요?', vi: 'Tôi trả bằng thẻ được không?', ne: 'कार्डले तिर्न मिल्छ?', id: 'Bisa bayar pakai kartu?' } }
      ],
      practice: [
        { id: 'L6-s2-p1', type: 'reply', speaker: '{店員|てんいん}', context: '{袋|ふくろ}はいりますか。', q: '{袋|ふくろ}は{必要|ひつよう}ありません。どう{断|ことわ}りますか。', choices: ['いいえ、{大丈夫|だいじょうぶ}です。', 'いただきます。', 'はじめまして。', '{水|みず}です。'], answer: 'いいえ、{大丈夫|だいじょうぶ}です。' },
        { id: 'L6-s2-p2', type: 'fill', q: 'これ＿＿ください。', choices: ['を', 'が', 'に', 'で'], answer: 'を' },
        { id: 'L6-s2-p3', type: 'choice', q: '{値段|ねだん}を{聞|き}くときは？', choices: ['いくらですか。', 'いくつですか。', 'どこですか。', 'だれですか。'], answer: 'いくらですか。' }
      ],
      test: [
        { id: 'L6-s2-t1', type: 'reply', speaker: '{店員|てんいん}', context: 'ご{注文|ちゅうもん}は？', q: 'あなたの{返事|へんじ}は？', choices: ['ラーメンをひとつください。', 'お{会計|かいけい}をお{願|ねが}いします。', '{袋|ふくろ}はいりません。', 'おやすみなさい。'], answer: 'ラーメンをひとつください。' },
        { id: 'L6-s2-t2', type: 'reply', speaker: '{店員|てんいん}', context: 'お{弁当|べんとう}、{温|あたた}めますか。', q: '{温|あたた}めてほしいとき、{何|なん}と{答|こた}えますか。', choices: ['はい、お{願|ねが}いします。', 'いくらですか。', 'はじめまして。', 'ごちそうさまでした。'], answer: 'はい、お{願|ねが}いします。' },
        { id: 'L6-s2-t3', type: 'reply', context: '{食事|しょくじ}が{終|お}わりました。お{金|かね}を{払|はら}いたいです。', q: '{何|なん}と{言|い}いますか。', choices: ['お{会計|かいけい}をお{願|ねが}いします。', 'いただきます。', '{注文|ちゅうもん}をお{願|ねが}いします。', '{温|あたた}めますか。'], answer: 'お{会計|かいけい}をお{願|ねが}いします。' },
        { id: 'L6-s2-t4', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['カード', 'で', '{払|はら}えますか'] },
        { id: 'L6-s2-t5', type: 'fill', q: 'すみません、お{水|みず}＿＿ください。', choices: ['を', 'が', 'で', 'に'], answer: 'を' }
      ]
    },
    {
      id: 's3',
      title: 'お{礼|れい}とおわび',
      subtitle: {
        en: 'Thanking and apologizing',
        zh: '道谢和道歉',
        ko: '감사와 사과',
        vi: 'Cảm ơn và xin lỗi',
        ne: 'धन्यवाद र माफी',
        id: 'Berterima kasih dan meminta maaf'
      },
      intro: [
        { text: 'お{礼|れい}は「ありがとうございます」、{謝|あやま}るときは「すみません」と{言|い}います。', en: 'Say "arigatou gozaimasu" to thank someone and "sumimasen" to apologize.', zh: '道谢说「ありがとうございます」，道歉说「すみません」。', ko: '감사할 때는 「ありがとうございます」, 사과할 때는 「すみません」이라고 합니다.', vi: 'Cảm ơn thì nói「ありがとうございます」, xin lỗi thì nói「すみません」.', ne: 'धन्यवाद दिँदा 「ありがとうございます」 र माफी माग्दा 「すみません」 भनिन्छ।', id: 'Untuk berterima kasih, katakan「ありがとうございます」; untuk minta maaf,「すみません」.' },
        { text: '「すみません」は、{人|ひと}を{呼|よ}ぶときや、{軽|かる}いお{礼|れい}にも{使|つか}えます。', en: '"Sumimasen" is also used to get attention or to say a light thank-you.', zh: '「すみません」也可以用来叫人或简单地道谢。', ko: '「すみません」은 사람을 부를 때나 가벼운 감사 인사에도 쓸 수 있습니다.', vi: '「すみません」còn dùng để gọi người khác hoặc cảm ơn nhẹ.', ne: '「すみません」 कसैलाई बोलाउँदा वा सानो धन्यवादमा पनि प्रयोग हुन्छ।', id: '「すみません」juga dipakai untuk memanggil orang atau berterima kasih ringan.' },
        { text: '{仕事|しごと}で{大|おお}きなミスをしたときは「{申|もう}し{訳|わけ}ありません」がていねいです。', en: 'For a serious mistake at work, "moushiwake arimasen" is more polite.', zh: '工作中犯了大错时，说「申し訳ありません」更礼貌。', ko: '직장에서 큰 실수를 했을 때는 「申し訳ありません」이 정중합니다.', vi: 'Khi mắc lỗi lớn trong công việc, nói「申し訳ありません」sẽ lịch sự hơn.', ne: 'काममा ठूलो गल्ती गर्दा 「申し訳ありません」 बढी विनम्र हुन्छ।', id: 'Untuk kesalahan besar di tempat kerja,「申し訳ありません」lebih sopan.' }
      ],
      items: [
        { jp: 'ありがとうございます。', meaning: { en: 'Thank you very much.', zh: '非常感谢。', ko: '감사합니다.', vi: 'Cảm ơn rất nhiều.', ne: 'धेरै धन्यवाद।', id: 'Terima kasih banyak.' } },
        { jp: 'この{前|まえ}は、ありがとうございました。', meaning: { en: 'Thank you for the other day.', zh: '上次谢谢你了。', ko: '지난번에는 감사했습니다.', vi: 'Cảm ơn bạn về hôm trước.', ne: 'त्यो दिनको लागि धन्यवाद।', id: 'Terima kasih untuk tempo hari.' } },
        { jp: 'いろいろお{世話|せわ}になりました。', meaning: { en: 'Thank you for all your help.', zh: '承蒙您多方关照。', ko: '그동안 여러모로 신세 많이 졌습니다.', vi: 'Cảm ơn vì đã giúp đỡ tôi nhiều.', ne: 'सबै सहयोगको लागि धन्यवाद।', id: 'Terima kasih atas semua bantuannya.' }, note: '{引|ひ}っ{越|こ}すときや、{仕事|しごと}をやめるときによく{言|い}います。' },
        { jp: 'いいえ、どういたしまして。', meaning: { en: "You're welcome.", zh: '不客气。', ko: '천만에요.', vi: 'Không có gì.', ne: 'केही छैन।', id: 'Sama-sama.' } },
        { jp: '{遅|おく}れて、すみません。', meaning: { en: "Sorry I'm late.", zh: '对不起，我迟到了。', ko: '늦어서 죄송합니다.', vi: 'Xin lỗi tôi đến muộn.', ne: 'ढिला भएकोमा माफ गर्नुहोस्।', id: 'Maaf, saya terlambat.' } },
        { jp: '{申|もう}し{訳|わけ}ありません。', meaning: { en: 'I am very sorry. (formal)', zh: '非常抱歉。（正式）', ko: '대단히 죄송합니다. (격식)', vi: 'Tôi thành thật xin lỗi. (trang trọng)', ne: 'म साँच्चै माफी चाहन्छु। (औपचारिक)', id: 'Mohon maaf sekali. (formal)' } },
        { jp: '{大丈夫|だいじょうぶ}ですよ。{気|き}にしないでください。', meaning: { en: "It's OK. Please don't worry about it.", zh: '没关系，请别在意。', ko: '괜찮아요. 신경 쓰지 마세요.', vi: 'Không sao đâu. Đừng bận tâm.', ne: 'ठिक छ। चिन्ता नगर्नुहोस्।', id: 'Tidak apa-apa. Jangan dipikirkan.' } }
      ],
      practice: [
        { id: 'L6-s3-p1', type: 'reply', speaker: '{同僚|どうりょう}', context: 'これ、おみやげです。どうぞ。', q: '{何|なん}と{答|こた}えますか。', choices: ['ありがとうございます。', 'どういたしまして。', '{申|もう}し{訳|わけ}ありません。', 'はじめまして。'], answer: 'ありがとうございます。' },
        { id: 'L6-s3-p2', type: 'reply', context: '{約束|やくそく}の{時間|じかん}に10{分|ぷん}{遅|おく}れました。', q: '{何|なん}と{言|い}いますか。', choices: ['{遅|おく}れて、すみません。', 'どういたしまして。', 'お{先|さき}に{失礼|しつれい}します。', 'いただきます。'], answer: '{遅|おく}れて、すみません。' },
        { id: 'L6-s3-p3', type: 'reply', speaker: '{友|とも}だち', context: '{昨日|きのう}は{手伝|てつだ}ってくれて、ありがとう。', q: '{何|なん}と{答|こた}えますか。', choices: ['ううん、どういたしまして。', 'ごめんなさい。', 'いってきます。', 'はじめまして。'], answer: 'ううん、どういたしまして。' }
      ],
      test: [
        { id: 'L6-s3-t1', type: 'reply', speaker: '{店長|てんちょう}', context: 'お{客|きゃく}さんの{注文|ちゅうもん}、まちがえていましたよ。', q: '{何|なん}と{答|こた}えますか。', choices: ['{申|もう}し{訳|わけ}ありません。すぐ{直|なお}します。', 'どういたしまして。', 'ありがとうございます。', '{大丈夫|だいじょうぶ}ですよ。'], answer: '{申|もう}し{訳|わけ}ありません。すぐ{直|なお}します。' },
        { id: 'L6-s3-t2', type: 'reply', speaker: '{電車|でんしゃ}で{隣|となり}の{人|ひと}', context: 'あ、{足|あし}を{踏|ふ}んでしまいました。すみません。', q: '{何|なん}と{答|こた}えますか。', choices: ['いえいえ、{大丈夫|だいじょうぶ}ですよ。', 'はい、どういたしまして。', 'いただきます。', 'よろしくお{願|ねが}いします。'], answer: 'いえいえ、{大丈夫|だいじょうぶ}ですよ。' },
        { id: 'L6-s3-t3', type: 'choice', q: '{会社|かいしゃ}をやめる{日|ひ}に、みんなに{言|い}うことばはどれですか。', choices: ['いろいろお{世話|せわ}になりました。', 'はじめまして。', 'いただきます。', 'おやすみなさい。'], answer: 'いろいろお{世話|せわ}になりました。' },
        { id: 'L6-s3-t4', type: 'reply', context: '{知|し}らない{人|ひと}が、あなたの{落|お}とした{財布|さいふ}を{拾|ひろ}ってくれました。', q: '{何|なん}と{言|い}いますか。', choices: ['ありがとうございます。', '{申|もう}し{訳|わけ}ありません。', 'どういたしまして。', '{遅|おく}れて、すみません。'], answer: 'ありがとうございます。' },
        { id: 'L6-s3-t5', type: 'fill', q: '{約束|やくそく}に{遅|おく}れて、＿＿。', choices: ['すみません', 'ありがとう', 'どういたしまして', 'いただきます'], answer: 'すみません' },
        { id: 'L6-s3-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['この{前|まえ}は', 'ありがとう', 'ございました'] }
      ]
    },
    {
      id: 's4',
      title: '{天気|てんき}と{季節|きせつ}の{話|はなし}',
      subtitle: {
        en: 'Small talk: weather and seasons',
        zh: '闲聊：天气和季节',
        ko: '잡담: 날씨와 계절',
        vi: 'Nói chuyện phiếm: thời tiết và mùa',
        ne: 'सामान्य कुराकानी: मौसम र ऋतु',
        id: 'Obrolan ringan: cuaca dan musim'
      },
      intro: [
        { text: '{日本|にほん}では、あいさつのあとに{天気|てんき}の{話|はなし}をよくします。', en: 'In Japan, people often talk about the weather after greeting.', zh: '在日本，打招呼后常常聊天气。', ko: '일본에서는 인사 후에 날씨 이야기를 자주 합니다.', vi: 'Ở Nhật, sau khi chào hỏi người ta hay nói về thời tiết.', ne: 'जापानमा अभिवादनपछि मौसमको कुरा धेरै गरिन्छ।', id: 'Di Jepang, orang sering membicarakan cuaca setelah menyapa.' },
        { text: '「{暑|あつ}いですね」のように「〜ですね」で{話|はな}しかけます。{答|こた}えは「そうですね」です。', en: 'Start with "~ desu ne", like "atsui desu ne". The reply is "sou desu ne".', zh: '用「〜ですね」搭话，比如「暑いですね」。回答说「そうですね」。', ko: '「暑いですね」처럼 「〜ですね」로 말을 겁니다. 대답은 「そうですね」입니다.', vi: 'Bắt chuyện bằng「〜ですね」như「暑いですね」. Trả lời là「そうですね」.', ne: '「暑いですね」 जस्तै 「〜ですね」 ले कुरा सुरु गरिन्छ। जवाफ 「そうですね」 हो।', id: 'Mulai obrolan dengan「〜ですね」, misalnya「暑いですね」. Jawabannya「そうですね」.' },
        { text: '{日本|にほん}には{春|はる}・{夏|なつ}・{秋|あき}・{冬|ふゆ}と、6{月|がつ}ごろの{梅雨|つゆ}があります。', en: 'Japan has spring, summer, autumn, winter, and a rainy season around June.', zh: '日本有春夏秋冬四季，还有六月前后的梅雨季。', ko: '일본에는 봄·여름·가을·겨울과 6월쯤의 장마가 있습니다.', vi: 'Nhật có xuân, hạ, thu, đông và mùa mưa khoảng tháng 6.', ne: 'जापानमा वसन्त, गर्मी, शरद, जाडो र जुनतिर वर्षा ऋतु हुन्छ।', id: 'Jepang punya musim semi, panas, gugur, dingin, dan musim hujan sekitar bulan Juni.' }
      ],
      items: [
        { jp: '{今日|きょう}はいい{天気|てんき}ですね。', meaning: { en: "It's nice weather today, isn't it?", zh: '今天天气真好啊。', ko: '오늘은 날씨가 좋네요.', vi: 'Hôm nay trời đẹp nhỉ.', ne: 'आज मौसम राम्रो छ, होइन?', id: 'Hari ini cuacanya bagus, ya.' } },
        { jp: '{暑|あつ}いですね。／{寒|さむ}いですね。', meaning: { en: "It's hot, isn't it? / It's cold, isn't it?", zh: '好热啊。／好冷啊。', ko: '덥네요. / 춥네요.', vi: 'Nóng nhỉ. / Lạnh nhỉ.', ne: 'गर्मी छ है। / जाडो छ है।', id: 'Panas, ya. / Dingin, ya.' } },
        { jp: 'そうですね。', meaning: { en: 'Yes, it is. / I agree.', zh: '是啊。', ko: '그렇네요.', vi: 'Đúng vậy nhỉ.', ne: 'हो नि।', id: 'Iya, ya.' } },
        { jp: '{明日|あした}は{雨|あめ}が{降|ふ}るそうですよ。', meaning: { en: "I hear it'll rain tomorrow.", zh: '听说明天会下雨。', ko: '내일은 비가 온대요.', vi: 'Nghe nói mai trời mưa đấy.', ne: 'भोलि पानी पर्छ रे।', id: 'Katanya besok akan hujan.' }, note: '「〜そうです」は、{聞|き}いたことを{伝|つた}えるときに{使|つか}います。' },
        { jp: 'もうすぐ{梅雨|つゆ}ですね。', meaning: { en: "The rainy season is coming soon, isn't it?", zh: '快到梅雨季了呢。', ko: '곧 장마네요.', vi: 'Sắp đến mùa mưa rồi nhỉ.', ne: 'चाँडै वर्षा ऋतु आउँदैछ है।', id: 'Sebentar lagi musim hujan, ya.' } },
        { jp: '{桜|さくら}がきれいですね。', meaning: { en: 'The cherry blossoms are beautiful.', zh: '樱花真美啊。', ko: '벚꽃이 예쁘네요.', vi: 'Hoa anh đào đẹp quá nhỉ.', ne: 'चेरीका फूल कति राम्रा!', id: 'Bunga sakuranya indah, ya.' } },
        { jp: '{風邪|かぜ}をひかないように、{気|き}をつけてください。', meaning: { en: 'Take care not to catch a cold.', zh: '小心别感冒了。', ko: '감기 걸리지 않게 조심하세요.', vi: 'Hãy cẩn thận đừng để bị cảm.', ne: 'रुघा नलागोस्, ख्याल गर्नुहोस्।', id: 'Hati-hati jangan sampai masuk angin.' } },
        { jp: '{台風|たいふう}が{来|く}るので、{気|き}をつけてください。', meaning: { en: 'A typhoon is coming, so please be careful.', zh: '台风要来了，请注意安全。', ko: '태풍이 오니까 조심하세요.', vi: 'Bão sắp đến, hãy cẩn thận.', ne: 'आँधी आउँदैछ, होसियार हुनुहोस्।', id: 'Topan akan datang, jadi hati-hati.' } }
      ],
      practice: [
        { id: 'L6-s4-p1', type: 'reply', speaker: '{近所|きんじょ}の{人|ひと}', context: 'おはようございます。{今日|きょう}は{暑|あつ}いですね。', q: '{何|なん}と{答|こた}えますか。', choices: ['そうですね。{本当|ほんとう}に{暑|あつ}いですね。', 'いいえ、{暑|あつ}いです。', 'はい、{寒|さむ}いです。', 'どういたしまして。'], answer: 'そうですね。{本当|ほんとう}に{暑|あつ}いですね。' },
        { id: 'L6-s4-p2', type: 'picture', image: '☔', imageLabel: 'rain', q: 'どんな{天気|てんき}ですか。', choices: ['{雨|あめ}', '{晴|は}れ', '{雪|ゆき}', '{曇|くも}り'], answer: '{雨|あめ}' },
        { id: 'L6-s4-p3', type: 'fill', q: '{日本|にほん}の{梅雨|つゆ}は、だいたい＿＿ごろです。', choices: ['6{月|がつ}', '1{月|がつ}', '10{月|がつ}', '12{月|がつ}'], answer: '6{月|がつ}' }
      ],
      test: [
        { id: 'L6-s4-t1', type: 'reply', speaker: '{同僚|どうりょう}', context: '{最近|さいきん}、{寒|さむ}くなりましたね。', q: '{何|なん}と{答|こた}えますか。', choices: ['そうですね。もう{冬|ふゆ}ですね。', 'いいえ、どういたしまして。', 'はい、{暑|あつ}いです。', '{寒|さむ}いをください。'], answer: 'そうですね。もう{冬|ふゆ}ですね。' },
        { id: 'L6-s4-t2', type: 'picture', image: '🌸', imageLabel: 'cherry blossoms', q: 'この{花|はな}が{咲|さ}くのは、どの{季節|きせつ}ですか。', choices: ['{春|はる}', '{夏|なつ}', '{秋|あき}', '{冬|ふゆ}'], answer: '{春|はる}' },
        { id: 'L6-s4-t3', type: 'fill', q: 'ニュースによると、{明日|あした}は{雪|ゆき}が{降|ふ}る＿＿ですよ。', choices: ['そう', 'まで', 'ほど', 'より'], answer: 'そう', explain: '{聞|き}いたことを{伝|つた}えるときは、{普通形|ふつうけい}に「そうです」をつけます。',
          explainTranslations: {
            en: "Use the plain form + そうです to report what you heard.",
            zh: "用普通形加「そうです」转述听来的消息。",
            ko: "들은 내용을 전할 때 보통형에 そうです를 붙여요.",
            vi: "Dùng thể thông thường + そうです để thuật lại điều đã nghe.",
            ne: "सुनेको कुरा बताउन सामान्य रूपपछि そうです थपिन्छ।",
            id: "Gunakan bentuk biasa + そうです untuk menyampaikan kabar yang didengar."
          } },
        { id: 'L6-s4-t4', type: 'reply', speaker: '{大家|おおや}さん', context: '{明日|あした}は{台風|たいふう}が{来|く}るそうですよ。', q: '{何|なん}と{答|こた}えますか。', choices: ['そうですか。{気|き}をつけます。', 'いいえ、{来|き}ません。', 'おめでとうございます。', 'いただきます。'], answer: 'そうですか。{気|き}をつけます。' },
        { id: 'L6-s4-t5', type: 'choice', passage: '{今日|きょう}は{朝|あさ}から{曇|くも}っています。{午後|ごご}は{雨|あめ}が{降|ふ}るそうです。{夜|よる}は{寒|さむ}くなります。', q: '{午後|ごご}の{天気|てんき}は？', choices: ['{雨|あめ}', '{晴|は}れ', '{雪|ゆき}', '{台風|たいふう}'], answer: '{雨|あめ}' },
        { id: 'L6-s4-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{今日|きょう}は', 'いい', '{天気|てんき}', 'ですね'] }
      ]
    },
    {
      id: 's5',
      title: '{道|みち}をたずねる',
      subtitle: {
        en: 'Asking for directions',
        zh: '问路',
        ko: '길 묻기',
        vi: 'Hỏi đường',
        ne: 'बाटो सोध्ने',
        id: 'Bertanya arah jalan'
      },
      intro: [
        { text: '{道|みち}を{聞|き}くときは「すみません、〜はどこですか」と{話|はな}しかけます。', en: 'To ask the way, start with "Sumimasen, ~ wa doko desu ka".', zh: '问路时先说「すみません、〜はどこですか」。', ko: '길을 물을 때는 「すみません、〜はどこですか」라고 말을 겁니다.', vi: 'Hỏi đường thì bắt đầu bằng「すみません、〜はどこですか」.', ne: 'बाटो सोध्दा 「すみません、〜はどこですか」 भनेर सुरु गर्नुहोस्।', id: 'Untuk bertanya jalan, mulai dengan「すみません、〜はどこですか」.' },
        { text: '「まっすぐ」「{右|みぎ}／{左|ひだり}に{曲|ま}がる」「{角|かど}」「{信号|しんごう}」などのことばを{覚|おぼ}えましょう。', en: 'Learn words like "massugu" (straight), "migi/hidari ni magaru" (turn right/left), "kado" (corner), and "shingou" (traffic light).', zh: '记住「まっすぐ」（直走）、「右／左に曲がる」（右转／左转）、「角」（拐角）、「信号」（红绿灯）等词。', ko: '「まっすぐ」(곧장), 「右／左に曲がる」(오른쪽/왼쪽으로 돌다), 「角」(모퉁이), 「信号」(신호등) 같은 말을 외웁시다.', vi: 'Hãy nhớ các từ như「まっすぐ」(đi thẳng),「右／左に曲がる」(rẽ phải/trái),「角」(góc đường),「信号」(đèn giao thông).', ne: '「まっすぐ」 (सिधा), 「右／左に曲がる」 (दायाँ/बायाँ मोड्नु), 「角」 (कुना), 「信号」 (ट्राफिक बत्ती) जस्ता शब्द सम्झनुहोस्।', id: 'Hafalkan kata seperti「まっすぐ」(lurus),「右／左に曲がる」(belok kanan/kiri),「角」(sudut jalan),「信号」(lampu lalu lintas).' },
        { text: 'わからなかったら「もう{一度|いちど}お{願|ねが}いします」と{言|い}いましょう。', en: 'If you don\'t understand, say "mou ichido onegaishimasu".', zh: '没听懂的话就说「もう一度お願いします」。', ko: '모르겠으면 「もう一度お願いします」라고 말합시다.', vi: 'Nếu không hiểu, hãy nói「もう一度お願いします」.', ne: 'बुझिएन भने 「もう一度お願いします」 भन्नुहोस्।', id: 'Kalau tidak mengerti, katakan「もう一度お願いします」.' }
      ],
      items: [
        { jp: 'すみません、{駅|えき}はどこですか。', meaning: { en: 'Excuse me, where is the station?', zh: '请问，车站在哪里？', ko: '실례합니다, 역은 어디예요?', vi: 'Xin lỗi, nhà ga ở đâu ạ?', ne: 'माफ गर्नुहोस्, स्टेशन कहाँ छ?', id: 'Permisi, stasiunnya di mana?' } },
        { jp: 'この{道|みち}をまっすぐ{行|い}ってください。', meaning: { en: 'Please go straight along this road.', zh: '请沿着这条路一直走。', ko: '이 길을 곧장 가세요.', vi: 'Hãy đi thẳng con đường này.', ne: 'यो बाटो सिधा जानुहोस्।', id: 'Silakan jalan lurus di jalan ini.' } },
        { jp: '2つ{目|め}の{信号|しんごう}を{右|みぎ}に{曲|ま}がってください。', meaning: { en: 'Turn right at the second traffic light.', zh: '请在第二个红绿灯右转。', ko: '두 번째 신호등에서 오른쪽으로 도세요.', vi: 'Hãy rẽ phải ở đèn giao thông thứ hai.', ne: 'दोस्रो ट्राफिक बत्तीमा दायाँ मोड्नुहोस्।', id: 'Belok kanan di lampu lalu lintas kedua.' } },
        { jp: 'コンビニの{角|かど}を{左|ひだり}です。', meaning: { en: 'Turn left at the convenience store corner.', zh: '在便利店的拐角左转。', ko: '편의점 모퉁이에서 왼쪽입니다.', vi: 'Rẽ trái ở góc cửa hàng tiện lợi.', ne: 'कन्भिनियन्स स्टोरको कुनाबाट बायाँ।', id: 'Belok kiri di sudut minimarket.' } },
        { jp: '{郵便局|ゆうびんきょく}の{前|まえ}にあります。', meaning: { en: "It's in front of the post office.", zh: '在邮局前面。', ko: '우체국 앞에 있습니다.', vi: 'Nó ở trước bưu điện.', ne: 'हुलाक कार्यालयको अगाडि छ।', id: 'Ada di depan kantor pos.' } },
        { jp: 'ここから{歩|ある}いて{何分|なんぷん}ぐらいですか。', meaning: { en: 'About how many minutes on foot from here?', zh: '从这里走路大概要几分钟？', ko: '여기서 걸어서 몇 분 정도예요?', vi: 'Từ đây đi bộ mất khoảng mấy phút?', ne: 'यहाँबाट हिँडेर कति मिनेट जति लाग्छ?', id: 'Dari sini jalan kaki kira-kira berapa menit?' } },
        { jp: 'もう{一度|いちど}お{願|ねが}いします。', meaning: { en: 'One more time, please.', zh: '请再说一遍。', ko: '한 번 더 부탁합니다.', vi: 'Làm ơn nói lại một lần nữa.', ne: 'फेरि एक पटक भन्नुहोस्।', id: 'Tolong sekali lagi.' } }
      ],
      practice: [
        { id: 'L6-s5-p1', type: 'reply', speaker: '{通行人|つうこうにん}', context: '{駅|えき}ですか。この{道|みち}をまっすぐ{行|い}ってください。', q: '{何|なん}と{答|こた}えますか。', choices: ['ありがとうございます。', 'いただきます。', 'はじめまして。', 'どういたしまして。'], answer: 'ありがとうございます。' },
        { id: 'L6-s5-p2', type: 'picture', image: '➡️', imageLabel: 'right arrow', q: 'どちらに{曲|ま}がりますか。', choices: ['{右|みぎ}', '{左|ひだり}', 'まっすぐ', '{後|うし}ろ'], answer: '{右|みぎ}' },
        { id: 'L6-s5-p3', type: 'fill', q: '{次|つぎ}の{信号|しんごう}＿＿{左|ひだり}に{曲|ま}がってください。', choices: ['を', 'が', 'から', 'の'], answer: 'を' },
        { id: 'L6-s5-p4', type: 'reply', context: '{道|みち}を{教|おし}えてもらいましたが、{速|はや}くてわかりませんでした。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、もう{一度|いちど}お{願|ねが}いします。', 'わかりました。ありがとうございます。', 'どういたしまして。', 'いってきます。'], answer: 'すみません、もう{一度|いちど}お{願|ねが}いします。' }
      ],
      test: [
        { id: 'L6-s5-t1', type: 'reply', context: '{郵便局|ゆうびんきょく}に{行|い}きたいです。{近|ちか}くの{人|ひと}に{聞|き}きます。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、{郵便局|ゆうびんきょく}はどこですか。', '{郵便局|ゆうびんきょく}をください。', '{郵便局|ゆうびんきょく}はいくらですか。', '{郵便局|ゆうびんきょく}、ありがとうございます。'], answer: 'すみません、{郵便局|ゆうびんきょく}はどこですか。' },
        { id: 'L6-s5-t2', type: 'picture', image: '🚥', imageLabel: 'traffic light', q: 'これは{何|なん}ですか。', choices: ['{信号|しんごう}', '{角|かど}', '{橋|はし}', '{交番|こうばん}'], answer: '{信号|しんごう}' },
        { id: 'L6-s5-t3', type: 'choice', passage: '{駅|えき}を{出|で}て、まっすぐ{行|い}きます。2つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がると、{左|ひだり}に{病院|びょういん}があります。', q: '{病院|びょういん}はどこにありますか。', choices: ['2つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がって、{左|ひだり}', '2つ{目|め}の{角|かど}を{左|ひだり}に{曲|ま}がって、{右|みぎ}', '{駅|えき}の{中|なか}', '1つ{目|め}の{角|かど}の{前|まえ}'], answer: '2つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がって、{左|ひだり}' },
        { id: 'L6-s5-t4', type: 'reply', speaker: '{通行人|つうこうにん}', context: '{図書館|としょかん}は、あの{銀行|ぎんこう}のとなりですよ。', q: '{何|なん}と{答|こた}えますか。', choices: ['あ、わかりました。ありがとうございます。', 'いいえ、{銀行|ぎんこう}です。', 'すみません、{図書館|としょかん}をください。', '{気|き}をつけてください。'], answer: 'あ、わかりました。ありがとうございます。' },
        { id: 'L6-s5-t5', type: 'fill', q: 'ここから{駅|えき}まで、{歩|ある}いて{何分|なんぷん}＿＿ですか。', choices: ['ぐらい', 'ごろ', 'まで', 'から'], answer: 'ぐらい', explain: '{時間|じかん}の{長|なが}さは「ぐらい」、{時刻|じこく}は「ごろ」です。',
          explainTranslations: {
            en: "Use ぐらい for approximate duration and ごろ for approximate clock time.",
            zh: "「ぐらい」表示大约多长时间，「ごろ」表示大约几点。",
            ko: "대략적인 소요 시간에는 ぐらい, 시각에는 ごろ를 써요.",
            vi: "ぐらい chỉ khoảng thời gian, ごろ chỉ thời điểm gần đúng.",
            ne: "अन्दाजी अवधि बताउन ぐらい र अन्दाजी समय बताउन ごろ प्रयोग हुन्छ।",
            id: "Gunakan ぐらい untuk perkiraan durasi dan ごろ untuk perkiraan waktu kejadian."
          } },
        { id: 'L6-s5-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['この{道|みち}を', 'まっすぐ', '{行|い}って', 'ください'], alternatives: [['まっすぐ', 'この{道|みち}を', '{行|い}って', 'ください']] }
      ]
    },
    {
      id: 's6',
      title: '{電車|でんしゃ}・バスに{乗|の}る',
      subtitle: {
        en: 'Taking trains and buses',
        zh: '乘坐电车和公交车',
        ko: '전철·버스 타기',
        vi: 'Đi tàu điện và xe buýt',
        ne: 'रेल र बस चढ्ने',
        id: 'Naik kereta dan bus'
      },
      intro: [
        { text: '{駅|えき}では「〜まで{行|い}きたいんですが」と{駅員|えきいん}さんに{聞|き}けます。', en: 'At the station, you can ask staff "~ made ikitai n desu ga" (I want to go to ~).', zh: '在车站可以对站务员说「〜まで行きたいんですが」（我想去……）。', ko: '역에서는 역무원에게 「〜まで行きたいんですが」(~까지 가고 싶은데요)라고 물을 수 있습니다.', vi: 'Ở ga, bạn có thể hỏi nhân viên「〜まで行きたいんですが」(tôi muốn đến …).', ne: 'स्टेशनमा कर्मचारीलाई 「〜まで行きたいんですが」 (… सम्म जान चाहन्छु) भनेर सोध्न सकिन्छ।', id: 'Di stasiun, kamu bisa bertanya ke petugas「〜まで行きたいんですが」(saya ingin ke …).' },
        { text: '「〜{行|ゆ}き」は{行|い}き{先|さき}です。「{各駅停車|かくえきていしゃ}」はすべての{駅|えき}に{止|と}まります。', en: '"~ yuki" means "bound for ~". A "kakueki teisha" (local train) stops at every station.', zh: '「〜行き」表示开往哪里。「各駅停車」每站都停。', ko: '「〜行き」는 행선지입니다. 「各駅停車」(완행)는 모든 역에 섭니다.', vi: '「〜行き」là điểm đến.「各駅停車」(tàu thường) dừng ở mọi ga.', ne: '「〜行き」 भनेको गन्तव्य हो। 「各駅停車」 हरेक स्टेशनमा रोकिन्छ।', id: '「〜行き」berarti tujuan.「各駅停車」(kereta lokal) berhenti di setiap stasiun.' },
        { text: '{乗|の}り{換|か}えのときは「〜で{乗|の}り{換|か}えてください」と{言|い}われます。', en: 'For transfers, you will hear "~ de norikaete kudasai" (please change at ~).', zh: '需要换乘时，会听到「〜で乗り換えてください」。', ko: '환승할 때는 「〜で乗り換えてください」(~에서 갈아타세요)라는 말을 듣습니다.', vi: 'Khi cần đổi tàu, bạn sẽ nghe「〜で乗り換えてください」.', ne: 'ट्रेन फेर्नुपर्दा 「〜で乗り換えてください」 भनिन्छ।', id: 'Saat harus transit, kamu akan mendengar「〜で乗り換えてください」.' }
      ],
      items: [
        { jp: 'この{電車|でんしゃ}は{新宿|しんじゅく}に{止|と}まりますか。', meaning: { en: 'Does this train stop at Shinjuku?', zh: '这趟电车在新宿停吗？', ko: '이 전철은 신주쿠에 섭니까?', vi: 'Tàu này có dừng ở Shinjuku không?', ne: 'यो रेल सिन्जुकुमा रोकिन्छ?', id: 'Apakah kereta ini berhenti di Shinjuku?' } },
        { jp: '{渋谷|しぶや}まで、いくらですか。', meaning: { en: 'How much is it to Shibuya?', zh: '到涩谷多少钱？', ko: '시부야까지 얼마예요?', vi: 'Đến Shibuya bao nhiêu tiền?', ne: 'सिबुयासम्म कति पर्छ?', id: 'Sampai Shibuya berapa?' } },
        { jp: '{何番線|なんばんせん}ですか。', meaning: { en: 'Which platform is it?', zh: '是几号站台？', ko: '몇 번 승강장이에요?', vi: 'Sân ga số mấy ạ?', ne: 'कुन प्लेटफर्म हो?', id: 'Peron nomor berapa?' } },
        { jp: '{次|つぎ}の{駅|えき}で{乗|の}り{換|か}えてください。', meaning: { en: 'Please transfer at the next station.', zh: '请在下一站换乘。', ko: '다음 역에서 갈아타세요.', vi: 'Hãy đổi tàu ở ga tiếp theo.', ne: 'अर्को स्टेशनमा ट्रेन फेर्नुहोस्।', id: 'Silakan transit di stasiun berikutnya.' } },
        { jp: 'このバスは{市役所|しやくしょ}に{行|い}きますか。', meaning: { en: 'Does this bus go to city hall?', zh: '这辆公交车去市政府吗？', ko: '이 버스는 시청에 갑니까?', vi: 'Xe buýt này có đi đến tòa thị chính không?', ne: 'यो बस नगरपालिका जान्छ?', id: 'Apakah bus ini pergi ke balai kota?' } },
        { jp: '{降|お}ります！', meaning: { en: "I'm getting off!", zh: '我要下车！', ko: '내릴게요!', vi: 'Tôi xuống!', ne: 'म ओर्लन्छु!', id: 'Saya turun!' }, note: 'バスでは、{降|お}りる{前|まえ}にボタンを{押|お}します。' },
        { jp: 'ICカードにチャージしたいんですが。', meaning: { en: "I'd like to top up my IC card.", zh: '我想给IC卡充值。', ko: 'IC카드를 충전하고 싶은데요.', vi: 'Tôi muốn nạp tiền vào thẻ IC.', ne: 'म IC कार्डमा पैसा हाल्न चाहन्छु।', id: 'Saya ingin mengisi saldo kartu IC.' } },
        { jp: '{電車|でんしゃ}が{遅|おく}れています。', meaning: { en: 'The train is delayed.', zh: '电车晚点了。', ko: '전철이 늦어지고 있습니다.', vi: 'Tàu đang bị trễ.', ne: 'रेल ढिला भइरहेको छ।', id: 'Keretanya terlambat.' } }
      ],
      practice: [
        { id: 'L6-s6-p1', type: 'reply', speaker: '{駅員|えきいん}', context: '{横浜|よこはま}ですか。3{番線|ばんせん}の{電車|でんしゃ}に{乗|の}ってください。', q: '{何|なん}と{答|こた}えますか。', choices: ['3{番線|ばんせん}ですね。ありがとうございます。', 'いいえ、{横浜|よこはま}です。', '{乗|の}りたくないです。', 'どういたしまして。'], answer: '3{番線|ばんせん}ですね。ありがとうございます。' },
        { id: 'L6-s6-p2', type: 'fill', q: 'この{電車|でんしゃ}は{東京駅|とうきょうえき}に＿＿か。', choices: ['{止|と}まります', '{止|と}めます', '{乗|の}ります', '{降|お}ります'], answer: '{止|と}まります' },
        { id: 'L6-s6-p3', type: 'picture', image: '🚌', imageLabel: 'bus', q: 'これは{何|なん}ですか。', choices: ['バス', '{電車|でんしゃ}', 'タクシー', '{自転車|じてんしゃ}'], answer: 'バス' }
      ],
      test: [
        { id: 'L6-s6-t1', type: 'choice', q: 'バスに{乗|の}っています。{次|つぎ}のバス{停|てい}で{降|お}りたいです。どうしますか。', choices: ['{降|お}りる{前|まえ}にボタンを{押|お}します。', '{運転手|うんてんしゅ}さんに「いただきます」と{言|い}います。', '{窓|まど}を{開|あ}けます。', '{次|つぎ}のバスに{乗|の}ります。'], answer: '{降|お}りる{前|まえ}にボタンを{押|お}します。' },
        { id: 'L6-s6-t2', type: 'reply', speaker: '{駅員|えきいん}', context: '{大阪|おおさか}へは、{京都|きょうと}で{乗|の}り{換|か}えてください。', q: '{何|なん}と{答|こた}えますか。', choices: ['{京都|きょうと}で{乗|の}り{換|か}えるんですね。', '{大阪|おおさか}で{降|お}りません。', '{京都|きょうと}は{好|す}きです。', 'いいえ、{乗|の}り{換|か}えです。'], answer: '{京都|きょうと}で{乗|の}り{換|か}えるんですね。' },
        { id: 'L6-s6-t3', type: 'fill', q: '{新宿|しんじゅく}＿＿、いくらですか。', choices: ['まで', 'を', 'が', 'で'], answer: 'まで' },
        { id: 'L6-s6-t4', type: 'choice', q: '「{各駅停車|かくえきていしゃ}」はどんな{電車|でんしゃ}ですか。', choices: ['すべての{駅|えき}に{止|と}まる{電車|でんしゃ}', '{大|おお}きい{駅|えき}だけに{止|と}まる{電車|でんしゃ}', '{夜|よる}だけ{走|はし}る{電車|でんしゃ}', '{駅|えき}に{止|と}まらない{電車|でんしゃ}'], answer: 'すべての{駅|えき}に{止|と}まる{電車|でんしゃ}' },
        { id: 'L6-s6-t5', type: 'choice', passage: '【お{知|し}らせ】{大雨|おおあめ}のため、{電車|でんしゃ}が30{分|ぷん}ぐらい{遅|おく}れています。', q: '{電車|でんしゃ}はどうなっていますか。', choices: ['{遅|おく}れています。', '{時間|じかん}どおりです。', 'いつもより{早|はや}く{来|き}ます。', '{今日|きょう}は{休|やす}みです。'], answer: '{遅|おく}れています。' },
        { id: 'L6-s6-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['この{電車|でんしゃ}は', '{新宿|しんじゅく}に', '{止|と}まりますか'], alternatives: [['{新宿|しんじゅく}に', 'この{電車|でんしゃ}は', '{止|と}まりますか']] }
      ]
    },
    {
      id: 's7',
      title: '{誘|さそ}う・{断|ことわ}る',
      subtitle: {
        en: 'Inviting and declining',
        zh: '邀请和拒绝',
        ko: '권유와 거절',
        vi: 'Mời và từ chối',
        ne: 'निम्तो दिने र अस्वीकार गर्ने',
        id: 'Mengajak dan menolak'
      },
      intro: [
        { text: '{誘|さそ}うときは「〜ませんか」「〜ましょう」を{使|つか}います。', en: 'Invite someone with "-masen ka" or "-mashou".', zh: '邀请时用「〜ませんか」「〜ましょう」。', ko: '권할 때는 「〜ませんか」「〜ましょう」를 씁니다.', vi: 'Khi mời, dùng「〜ませんか」「〜ましょう」.', ne: 'निम्तो दिँदा 「〜ませんか」 वा 「〜ましょう」 प्रयोग गर्नुहोस्।', id: 'Untuk mengajak, gunakan「〜ませんか」atau「〜ましょう」.' },
        { text: '{断|ことわ}るときは「いやです」と{言|い}わないで、「ちょっと…」と{理由|りゆう}を{言|い}います。', en: 'When declining, don\'t say "iya desu" (no way); say "chotto…" and give a reason.', zh: '拒绝时不要说「いやです」，而是说「ちょっと…」并说明理由。', ko: '거절할 때는 「いやです」라고 하지 말고 「ちょっと…」라며 이유를 말합니다.', vi: 'Khi từ chối, đừng nói「いやです」mà nói「ちょっと…」và nêu lý do.', ne: 'अस्वीकार गर्दा 「いやです」 नभनी 「ちょっと…」 भनेर कारण बताउनुहोस्।', id: 'Saat menolak, jangan bilang「いやです」; katakan「ちょっと…」dan beri alasan.' },
        { text: '「また{今度|こんど}お{願|ねが}いします」をつけると、やわらかくなります。', en: 'Adding "mata kondo onegaishimasu" (maybe next time) makes it softer.', zh: '加上「また今度お願いします」（下次再约）会更委婉。', ko: '「また今度お願いします」(다음에 또 부탁해요)를 붙이면 부드러워집니다.', vi: 'Thêm「また今度お願いします」(hẹn lần sau) sẽ nhẹ nhàng hơn.', ne: '「また今度お願いします」 (अर्को पटक) थप्दा नरम सुनिन्छ।', id: 'Menambahkan「また今度お願いします」(lain kali saja) membuatnya lebih halus.' }
      ],
      items: [
        { jp: 'いっしょに{昼|ひる}ごはんを{食|た}べませんか。', meaning: { en: 'Would you like to have lunch together?', zh: '一起吃午饭好吗？', ko: '같이 점심 먹지 않을래요?', vi: 'Cùng ăn trưa nhé?', ne: 'सँगै दिउँसोको खाना खाने हो?', id: 'Mau makan siang bersama?' } },
        { jp: 'いいですね。{行|い}きましょう。', meaning: { en: "Sounds good. Let's go.", zh: '好啊，走吧。', ko: '좋네요. 갑시다.', vi: 'Hay đấy. Đi thôi.', ne: 'राम्रो। जाऔँ।', id: 'Boleh juga. Ayo pergi.' } },
        { jp: '{土曜日|どようび}はちょっと…。', meaning: { en: 'Saturday is a bit…', zh: '星期六有点……', ko: '토요일은 좀….', vi: 'Thứ bảy thì hơi…', ne: 'शनिबार त अलि…', id: 'Hari Sabtu agak…' } },
        { jp: 'すみません、その{日|ひ}は{用事|ようじ}があって…。', meaning: { en: 'Sorry, I have something to do that day…', zh: '不好意思，那天我有事……', ko: '죄송해요, 그날은 볼일이 있어서….', vi: 'Xin lỗi, hôm đó tôi có việc…', ne: 'माफ गर्नुहोस्, त्यो दिन मलाई काम छ…', id: 'Maaf, hari itu saya ada urusan…' } },
        { jp: 'また{今度|こんど}お{願|ねが}いします。', meaning: { en: 'Maybe next time, please.', zh: '下次再约吧。', ko: '다음에 또 불러 주세요.', vi: 'Hẹn lần sau nhé.', ne: 'अर्को पटक है।', id: 'Lain kali saja, ya.' } },
        { jp: '{何時|なんじ}に、どこで{会|あ}いましょうか。', meaning: { en: 'What time and where shall we meet?', zh: '几点在哪里见面？', ko: '몇 시에 어디서 만날까요?', vi: 'Mấy giờ, gặp ở đâu nhỉ?', ne: 'कति बजे, कहाँ भेटौँ?', id: 'Jam berapa dan di mana kita bertemu?' } },
        { jp: '{駅|えき}の{改札|かいさつ}で6{時|じ}はどうですか。', meaning: { en: "How about six o'clock at the station ticket gate?", zh: '六点在车站检票口怎么样？', ko: '역 개찰구에서 6시는 어때요?', vi: '6 giờ ở cửa soát vé nhà ga thì sao?', ne: 'स्टेशनको टिकट गेटमा ६ बजे कस्तो होला?', id: 'Bagaimana kalau jam enam di gerbang tiket stasiun?' } }
      ],
      practice: [
        { id: 'L6-s7-p1', type: 'fill', q: '{週末|しゅうまつ}、いっしょに{映画|えいが}を{見|み}＿＿か。', choices: ['ません', 'ませ', 'まして', 'て'], answer: 'ません' },
        { id: 'L6-s7-p2', type: 'reply', speaker: '{同僚|どうりょう}', context: '{今晩|こんばん}、{飲|の}みに{行|い}きませんか。', q: '{相手|あいて}の{誘|さそ}いをやわらかく{断|ことわ}ります。{何|なん}と{答|こた}えますか。', choices: ['すみません、{今晩|こんばん}はちょっと…。', 'いいえ、{行|い}きません。いやです。', 'はい、{飲|の}みました。', 'どういたしまして。'], answer: 'すみません、{今晩|こんばん}はちょっと…。', explain: '{断|ことわ}るときは「ちょっと…」とやわらかく{言|い}います。',
          explainTranslations: {
            en: "ちょっと… softens a refusal.",
            zh: "「ちょっと…」可以委婉地拒绝。",
            ko: "ちょっと…라고 하면 부드럽게 거절할 수 있어요.",
            vi: "ちょっと… giúp từ chối nhẹ nhàng.",
            ne: "ちょっと… ले नम्रतापूर्वक अस्वीकार गर्न मद्दत गर्छ।",
            id: "ちょっと… memperhalus penolakan."
          } },
        { id: 'L6-s7-p3', type: 'reply', speaker: '{友|とも}だち', context: '{日曜日|にちようび}、お{花見|はなみ}に{行|い}かない？', q: 'いっしょに{行|い}きたいです。{何|なん}と{答|こた}えますか。', choices: ['いいね！{行|い}こう。', 'うん、{行|い}かない。', 'はじめまして。', 'ごちそうさま。'], answer: 'いいね！{行|い}こう。' }
      ],
      test: [
        { id: 'L6-s7-t1', type: 'reply', speaker: '{友|とも}だち', context: '{明日|あした}、カラオケに{行|い}きませんか。', q: '{何|なん}と{答|こた}えますか。', choices: ['いいですね。{何時|なんじ}にしますか。', 'カラオケをください。', 'カラオケに{行|い}ってはいけません。', 'いいえ、カラオケです。'], answer: 'いいですね。{何時|なんじ}にしますか。' },
        { id: 'L6-s7-t2', type: 'reply', context: '{同僚|どうりょう}に{食事|しょくじ}に{誘|さそ}われましたが、その{日|ひ}は{予定|よてい}があります。', q: '{予定|よてい}があるので、{丁寧|ていねい}に{断|ことわ}ります。{何|なん}と{言|い}いますか。', choices: ['すみません、その{日|ひ}は{用事|ようじ}があって…。また{今度|こんど}お{願|ねが}いします。', '{行|い}きたくないです。', '{予定|よてい}をください。', 'はい、{行|い}きましょう。'], answer: 'すみません、その{日|ひ}は{用事|ようじ}があって…。また{今度|こんど}お{願|ねが}いします。' },
        { id: 'L6-s7-t3', type: 'fill', q: 'じゃあ、{駅|えき}の{前|まえ}で6{時|じ}に＿＿。', choices: ['{会|あ}いましょう', '{会|あ}いませんでした', '{会|あ}ったことがあります', '{会|あ}いたくないです'], answer: '{会|あ}いましょう' },
        { id: 'L6-s7-t4', type: 'reply', speaker: '{友|とも}だち', context: 'じゃあ、{何時|なんじ}に{会|あ}う？', q: '{何|なん}と{答|こた}えますか。', choices: ['3{時|じ}はどう？', '{駅|えき}で{会|あ}った。', 'うん、{会|あ}わない。', '{会|あ}いたくない。'], answer: '3{時|じ}はどう？' },
        { id: 'L6-s7-t5', type: 'choice', q: '「{土曜日|どようび}はちょっと…」の{意味|いみ}は？', choices: ['{土曜日|どようび}は{都合|つごう}が{悪|わる}いです。', '{土曜日|どようび}は{少|すこ}し{時間|じかん}があります。', '{土曜日|どようび}がいいです。', '{土曜日|どようび}は{楽|たの}しみです。'], answer: '{土曜日|どようび}は{都合|つごう}が{悪|わる}いです。' },
        { id: 'L6-s7-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['いっしょに', '{昼|ひる}ごはんを', '{食|た}べ', 'ませんか'], alternatives: [['{昼|ひる}ごはんを', 'いっしょに', '{食|た}べ', 'ませんか']] }
      ]
    },
    {
      id: 's8',
      title: 'お{願|ねが}い・{許可|きょか}をもらう',
      subtitle: {
        en: 'Making requests and asking permission',
        zh: '请求和征得许可',
        ko: '부탁하기와 허락 받기',
        vi: 'Nhờ vả và xin phép',
        ne: 'अनुरोध गर्ने र अनुमति लिने',
        id: 'Meminta tolong dan meminta izin'
      },
      intro: [
        { text: 'ていねいにお{願|ねが}いするときは「〜てくださいませんか」「〜ていただけませんか」と{言|い}います。', en: 'Make polite requests with "-te kudasaimasen ka" or "-te itadakemasen ka".', zh: '礼貌地请求时说「〜てくださいませんか」「〜ていただけませんか」。', ko: '정중하게 부탁할 때는 「〜てくださいませんか」「〜ていただけませんか」라고 합니다.', vi: 'Nhờ vả lịch sự thì nói「〜てくださいませんか」「〜ていただけませんか」.', ne: 'विनम्र अनुरोध गर्दा 「〜てくださいませんか」 वा 「〜ていただけませんか」 भनिन्छ।', id: 'Untuk meminta dengan sopan, katakan「〜てくださいませんか」atau「〜ていただけませんか」.' },
        { text: '{許可|きょか}をもらうときは「〜てもいいですか」、もっとていねいに「〜てもよろしいですか」と{言|い}います。', en: 'Ask permission with "-te mo ii desu ka", or more politely "-te mo yoroshii desu ka".', zh: '征求许可时说「〜てもいいですか」，更礼貌的说法是「〜てもよろしいですか」。', ko: '허락을 받을 때는 「〜てもいいですか」, 더 정중하게는 「〜てもよろしいですか」라고 합니다.', vi: 'Xin phép thì nói「〜てもいいですか」, lịch sự hơn là「〜てもよろしいですか」.', ne: 'अनुमति माग्दा 「〜てもいいですか」, अझ विनम्र भएर 「〜てもよろしいですか」 भनिन्छ।', id: 'Untuk minta izin, katakan「〜てもいいですか」, lebih sopan lagi「〜てもよろしいですか」.' },
        { text: '{最初|さいしょ}に「すみません、ちょっといいですか」と{言|い}うと{自然|しぜん}です。', en: 'Starting with "Sumimasen, chotto ii desu ka" sounds natural.', zh: '先说「すみません、ちょっといいですか」会比较自然。', ko: '처음에 「すみません、ちょっといいですか」라고 하면 자연스럽습니다.', vi: 'Mở đầu bằng「すみません、ちょっといいですか」sẽ tự nhiên hơn.', ne: 'सुरुमा 「すみません、ちょっといいですか」 भन्दा स्वाभाविक हुन्छ।', id: 'Memulai dengan「すみません、ちょっといいですか」terdengar alami.' }
      ],
      items: [
        { jp: 'すみません、ちょっといいですか。', meaning: { en: 'Excuse me, do you have a moment?', zh: '不好意思，现在方便吗？', ko: '죄송한데, 잠깐 괜찮으세요?', vi: 'Xin lỗi, cho tôi hỏi chút được không?', ne: 'माफ गर्नुहोस्, एकछिन समय छ?', id: 'Permisi, ada waktu sebentar?' } },
        { jp: 'この{書類|しょるい}の{書|か}き{方|かた}を{教|おし}えていただけませんか。', meaning: { en: 'Could you show me how to fill in this form?', zh: '能告诉我这份文件怎么填吗？', ko: '이 서류 작성 방법을 가르쳐 주실 수 있을까요?', vi: 'Anh/chị chỉ giúp tôi cách điền giấy tờ này được không?', ne: 'यो कागज कसरी भर्ने भनेर सिकाइदिनुहुन्छ?', id: 'Bisakah Anda mengajari saya cara mengisi dokumen ini?' } },
        { jp: 'もう{少|すこ}しゆっくり{話|はな}してくださいませんか。', meaning: { en: 'Could you speak a little more slowly?', zh: '能说得再慢一点吗？', ko: '조금 더 천천히 말씀해 주시겠어요?', vi: 'Anh/chị nói chậm hơn một chút được không?', ne: 'अलि बिस्तारै बोलिदिनुहुन्छ?', id: 'Bisakah Anda bicara sedikit lebih pelan?' } },
        { jp: '{明日|あした}、お{休|やす}みをいただいてもよろしいですか。', meaning: { en: 'Would it be all right if I took tomorrow off?', zh: '明天可以请假吗？', ko: '내일 쉬어도 괜찮을까요?', vi: 'Ngày mai tôi xin nghỉ được không ạ?', ne: 'भोलि बिदा लिन मिल्छ?', id: 'Bolehkah saya izin libur besok?' } },
        { jp: '{窓|まど}を{閉|し}めてもいいですか。', meaning: { en: 'May I close the window?', zh: '可以关窗吗？', ko: '창문을 닫아도 될까요?', vi: 'Tôi đóng cửa sổ được không?', ne: 'झ्याल बन्द गर्न मिल्छ?', id: 'Bolehkah saya menutup jendela?' } },
        { jp: 'ええ、どうぞ。', meaning: { en: 'Yes, go ahead.', zh: '好的，请。', ko: '네, 그러세요.', vi: 'Vâng, xin mời.', ne: 'हुन्छ, गर्नुहोस्।', id: 'Ya, silakan.' } },
        { jp: 'すみません、それはちょっと…。', meaning: { en: "Sorry, that's a little difficult…", zh: '不好意思，那个有点……', ko: '죄송하지만, 그건 좀….', vi: 'Xin lỗi, việc đó thì hơi…', ne: 'माफ गर्नुहोस्, त्यो त अलि…', id: 'Maaf, itu agak…' } }
      ],
      practice: [
        { id: 'L6-s8-p1', type: 'fill', q: '（{丁寧|ていねい}にお{願|ねが}いする）すみません、ペンを{貸|か}して＿＿か。', choices: ['くださいません', 'ください', 'くれた', 'あげません'], answer: 'くださいません' },
        { id: 'L6-s8-p2', type: 'reply', speaker: '{上司|じょうし}', context: 'この{資料|しりょう}、コピーしてもらえますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['はい、わかりました。', 'いいえ、どういたしまして。', 'はい、コピーしてもいいです。', 'いただきます。'], answer: 'はい、わかりました。' },
        { id: 'L6-s8-p3', type: 'reply', speaker: '{同僚|どうりょう}', context: 'ここ、{座|すわ}ってもいいですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['ええ、どうぞ。', 'はい、{座|すわ}りました。', 'いいえ、どういたしまして。', 'ごちそうさまでした。'], answer: 'ええ、どうぞ。' }
      ],
      test: [
        { id: 'L6-s8-t1', type: 'reply', context: '{明日|あした}、{病院|びょういん}に{行|い}きたいので、{仕事|しごと}を{休|やす}みたいです。{上司|じょうし}に{言|い}います。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、{明日|あした}、お{休|やす}みをいただいてもよろしいですか。', '{明日|あした}、{休|やす}むね。じゃあね。', '{明日|あした}、{休|やす}んでください。', '{明日|あした}、{休|やす}みたくないです。'], answer: 'すみません、{明日|あした}、お{休|やす}みをいただいてもよろしいですか。' },
        { id: 'L6-s8-t2', type: 'fill', q: 'この{漢字|かんじ}の{読|よ}み{方|かた}を{教|おし}えて＿＿か。', choices: ['いただけません', 'いただきません', 'あげません', 'さしあげません'], answer: 'いただけません' },
        { id: 'L6-s8-t3', type: 'reply', speaker: '{同僚|どうりょう}', context: 'すみません、ちょっといいですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['はい、{何|なん}ですか。', 'いいえ、いいです。', 'はい、いただきます。', 'ちょっと{待|ま}ちました。'], answer: 'はい、{何|なん}ですか。' },
        { id: 'L6-s8-t4', type: 'choice', q: 'いちばんていねいなお{願|ねが}いはどれですか。', choices: ['{書|か}き{方|かた}を{教|おし}えていただけませんか。', '{書|か}き{方|かた}を{教|おし}えて。', '{書|か}き{方|かた}を{教|おし}えてよ。', '{書|か}き{方|かた}、{教|おし}えてくれる？'], answer: '{書|か}き{方|かた}を{教|おし}えていただけませんか。' },
        { id: 'L6-s8-t5', type: 'reply', context: '{同僚|どうりょう}に「{明日|あした}、{車|くるま}を{貸|か}してもらえませんか」と{言|い}われました。でも、{明日|あした}は{自分|じぶん}が{使|つか}います。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、{明日|あした}はちょっと…。', 'いいえ、{貸|か}しません。いやです。', 'どういたしまして。', 'ええ、どうぞ。'], answer: 'すみません、{明日|あした}はちょっと…。' },
        { id: 'L6-s8-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['もう{少|すこ}し', 'ゆっくり', '{話|はな}して', 'くださいませんか'] }
      ]
    },
    {
      id: 's9',
      title: '{病院|びょういん}・{薬局|やっきょく}',
      subtitle: {
        en: 'At the hospital and pharmacy',
        zh: '在医院和药店',
        ko: '병원·약국에서',
        vi: 'Ở bệnh viện và hiệu thuốc',
        ne: 'अस्पताल र औषधि पसलमा',
        id: 'Di rumah sakit dan apotek'
      },
      intro: [
        { text: '{病院|びょういん}の{受付|うけつけ}では{保険証|ほけんしょう}を{出|だ}します。{初|はじ}めてなら「{初|はじ}めてです」と{言|い}います。', en: 'At hospital reception, show your health insurance card. On a first visit, say "hajimete desu".', zh: '在医院前台出示保险证。第一次去就说「初めてです」。', ko: '병원 접수처에서는 보험증을 냅니다. 처음이면 「初めてです」라고 말합니다.', vi: 'Ở quầy tiếp tân bệnh viện, đưa thẻ bảo hiểm. Lần đầu đến thì nói「初めてです」.', ne: 'अस्पतालको रिसेप्सनमा स्वास्थ्य बीमा कार्ड दिनुहोस्। पहिलो पटक भए 「初めてです」 भन्नुहोस्।', id: 'Di resepsionis rumah sakit, tunjukkan kartu asuransi kesehatan. Jika pertama kali, katakan「初めてです」.' },
        { text: '{症状|しょうじょう}は「〜が{痛|いた}いです」「{熱|ねつ}があります」「〜から」などで{説明|せつめい}します。', en: 'Describe symptoms with "~ ga itai desu", "netsu ga arimasu", and "~ kara" (since ~).', zh: '用「〜が痛いです」「熱があります」「〜から」等说明症状。', ko: '증상은 「〜が痛いです」「熱があります」「〜から」 등으로 설명합니다.', vi: 'Mô tả triệu chứng bằng「〜が痛いです」「熱があります」「〜から」(từ khi …).', ne: 'लक्षण 「〜が痛いです」, 「熱があります」, 「〜から」 (… देखि) आदिले बताउनुहोस्।', id: 'Jelaskan gejala dengan「〜が痛いです」「熱があります」「〜から」(sejak …).' },
        { text: '{薬局|やっきょく}では{処方箋|しょほうせん}を{出|だ}して{薬|くすり}をもらいます。{飲|の}み{方|かた}をよく{聞|き}きましょう。', en: 'At the pharmacy, hand in your prescription and get your medicine. Listen carefully to how to take it.', zh: '在药店交处方领药。要仔细听服用方法。', ko: '약국에서는 처방전을 내고 약을 받습니다. 복용 방법을 잘 들읍시다.', vi: 'Ở hiệu thuốc, nộp đơn thuốc để nhận thuốc. Hãy nghe kỹ cách uống.', ne: 'औषधि पसलमा प्रेस्क्रिप्सन दिएर औषधि लिनुहोस्। खाने तरिका राम्ररी सुन्नुहोस्।', id: 'Di apotek, serahkan resep dan ambil obat. Dengarkan baik-baik cara minumnya.' }
      ],
      items: [
        { jp: '{保険証|ほけんしょう}をお{願|ねが}いします。', meaning: { en: 'Your health insurance card, please. (staff)', zh: '请出示保险证。（工作人员）', ko: '보험증 부탁드립니다. (직원)', vi: 'Vui lòng cho xem thẻ bảo hiểm. (nhân viên)', ne: 'स्वास्थ्य बीमा कार्ड दिनुहोस्। (कर्मचारी)', id: 'Kartu asuransinya, silakan. (petugas)' } },
        { jp: 'どうしましたか。', meaning: { en: 'What seems to be the problem? (doctor)', zh: '哪里不舒服？（医生）', ko: '어디가 불편하세요? (의사)', vi: 'Bạn bị sao vậy? (bác sĩ)', ne: 'के भयो? (डाक्टर)', id: 'Ada keluhan apa? (dokter)' } },
        { jp: '{頭|あたま}が{痛|いた}いです。', meaning: { en: 'I have a headache.', zh: '我头疼。', ko: '머리가 아파요.', vi: 'Tôi bị đau đầu.', ne: 'मेरो टाउको दुख्छ।', id: 'Kepala saya sakit.' } },
        { jp: '{昨日|きのう}から{熱|ねつ}があります。', meaning: { en: "I've had a fever since yesterday.", zh: '我从昨天开始发烧。', ko: '어제부터 열이 있어요.', vi: 'Tôi bị sốt từ hôm qua.', ne: 'हिजोदेखि ज्वरो छ।', id: 'Saya demam sejak kemarin.' } },
        { jp: 'のどが{痛|いた}くて、せきが{出|で}ます。', meaning: { en: 'I have a sore throat and a cough.', zh: '嗓子疼，还咳嗽。', ko: '목이 아프고 기침이 나요.', vi: 'Tôi bị đau họng và ho.', ne: 'घाँटी दुख्छ र खोकी लाग्छ।', id: 'Tenggorokan saya sakit dan batuk.' } },
        { jp: '{薬|くすり}のアレルギーはありますか。', meaning: { en: 'Do you have any drug allergies?', zh: '你对药物过敏吗？', ko: '약 알레르기가 있으세요?', vi: 'Bạn có dị ứng thuốc không?', ne: 'तपाईंलाई कुनै औषधिको एलर्जी छ?', id: 'Apakah Anda punya alergi obat?' } },
        { jp: '{1日|いちにち}3{回|かい}、{食後|しょくご}に{飲|の}んでください。', meaning: { en: 'Take it three times a day after meals.', zh: '一天三次，饭后服用。', ko: '하루 세 번, 식후에 드세요.', vi: 'Uống ngày 3 lần, sau bữa ăn.', ne: 'दिनको ३ पटक खाना खाएपछि खानुहोस्।', id: 'Minum tiga kali sehari setelah makan.' } },
        { jp: 'お{大事|だいじ}に。', meaning: { en: 'Take care. / Get well soon.', zh: '请多保重。', ko: '몸조리 잘 하세요.', vi: 'Chúc mau khỏe.', ne: 'आफ्नो ख्याल राख्नुहोस्।', id: 'Semoga lekas sembuh.' }, note: '{病院|びょういん}や{薬局|やっきょく}で、{帰|かえ}るときによく{言|い}われます。' }
      ],
      practice: [
        { id: 'L6-s9-p1', type: 'reply', speaker: '{医者|いしゃ}', context: '{今日|きょう}はどうしましたか。', q: '{何|なん}と{答|こた}えますか。', choices: ['{昨日|きのう}から{頭|あたま}が{痛|いた}いです。', 'はじめまして。', 'お{大事|だいじ}に。', '{頭|あたま}をください。'], answer: '{昨日|きのう}から{頭|あたま}が{痛|いた}いです。' },
        { id: 'L6-s9-p2', type: 'picture', image: '🤒', imageLabel: 'fever', q: 'この{人|ひと}はどうしましたか。', choices: ['{熱|ねつ}があります。', 'おなかがすきました。', 'とても{元気|げんき}です。', '{足|あし}が{痛|いた}いです。'], answer: '{熱|ねつ}があります。' },
        { id: 'L6-s9-p3', type: 'reply', speaker: '{受付|うけつけ}の{人|ひと}', context: '{保険証|ほけんしょう}はお{持|も}ちですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['はい、これです。', 'いいえ、{元気|げんき}です。', 'お{大事|だいじ}に。', '{熱|ねつ}です。'], answer: 'はい、これです。' },
        { id: 'L6-s9-p4', type: 'fill', q: '（{回数|かいすう}）この{薬|くすり}は{1日|いちにち}3＿＿{飲|の}んでください。', choices: ['{回|かい}', '{個|こ}', '{枚|まい}', '{本|ほん}'], answer: '{回|かい}' }
      ],
      test: [
        { id: 'L6-s9-t1', type: 'reply', speaker: '{薬剤師|やくざいし}', context: '{薬|くすり}のアレルギーはありますか。', q: '{何|なん}と{答|こた}えますか。', choices: ['いいえ、ありません。', 'はい、{元気|げんき}です。', 'いいえ、{飲|の}みません。', 'お{大事|だいじ}に。'], answer: 'いいえ、ありません。' },
        { id: 'L6-s9-t2', type: 'choice', q: '「{食後|しょくご}に{飲|の}んでください」。いつ{飲|の}みますか。', choices: ['ごはんを{食|た}べたあと', 'ごはんを{食|た}べる{前|まえ}', '{朝|あさ}{起|お}きてすぐ', '{寝|ね}る{前|まえ}だけ'], answer: 'ごはんを{食|た}べたあと' },
        { id: 'L6-s9-t3', type: 'fill', q: 'のどが＿＿、せきが{出|で}ます。', choices: ['{痛|いた}くて', '{痛|いた}い', '{痛|いた}いで', '{痛|いた}かった'], answer: '{痛|いた}くて' },
        { id: 'L6-s9-t4', type: 'reply', speaker: '{薬剤師|やくざいし}', context: 'では、お{大事|だいじ}に。', q: '{何|なん}と{答|こた}えますか。', choices: ['ありがとうございました。', 'どういたしまして。', 'いただきます。', 'はじめまして。'], answer: 'ありがとうございました。' },
        { id: 'L6-s9-t5', type: 'choice', passage: '【{薬|くすり}の{説明|せつめい}】{1日|いちにち}2{回|かい}、{朝|あさ}と{夜|よる}の{食後|しょくご}に、1{錠|じょう}ずつ{飲|の}んでください。', q: '{1日|いちにち}に{何錠|なんじょう}{飲|の}みますか。', choices: ['2{錠|じょう}', '1{錠|じょう}', '3{錠|じょう}', '4{錠|じょう}'], answer: '2{錠|じょう}' },
        { id: 'L6-s9-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{昨日|きのう}から', '{熱|ねつ}が', 'あります'], alternatives: [['{熱|ねつ}が', '{昨日|きのう}から', 'あります']] }
      ]
    },
    {
      id: 's10',
      title: '{役所|やくしょ}・{銀行|ぎんこう}・{電話|でんわ}',
      subtitle: {
        en: 'City hall, the bank, and phone calls',
        zh: '政府机关、银行和打电话',
        ko: '관공서·은행·전화',
        vi: 'Cơ quan hành chính, ngân hàng và điện thoại',
        ne: 'सरकारी कार्यालय, बैंक र फोन',
        id: 'Kantor pemerintah, bank, dan telepon'
      },
      intro: [
        { text: '{市役所|しやくしょ}や{区役所|くやくしょ}では、{住所|じゅうしょ}の{届|とど}けなどの{手続|てつづ}きをします。「〜の{手続|てつづ}きをしたいんですが」と{言|い}います。', en: 'At city or ward offices you do procedures such as registering your address. Say "~ no tetsuzuki o shitai n desu ga".', zh: '在市政府、区政府办理住址登记等手续。可以说「〜の手続きをしたいんですが」。', ko: '시청이나 구청에서는 주소 신고 등의 절차를 합니다. 「〜の手続きをしたいんですが」라고 말합니다.', vi: 'Ở ủy ban thành phố/quận, bạn làm thủ tục như đăng ký địa chỉ. Hãy nói「〜の手続きをしたいんですが」.', ne: 'नगर वा वडा कार्यालयमा ठेगाना दर्ता जस्ता प्रक्रिया गरिन्छ। 「〜の手続きをしたいんですが」 भन्नुहोस्।', id: 'Di kantor kota/distrik, kamu mengurus prosedur seperti lapor alamat. Katakan「〜の手続きをしたいんですが」.' },
        { text: '{銀行|ぎんこう}で{口座|こうざ}を{作|つく}るときは、{在留|ざいりゅう}カードや{印鑑|いんかん}が{必要|ひつよう}なことがあります。', en: 'To open a bank account, you may need your residence card and a personal seal (inkan).', zh: '在银行开户时，可能需要在留卡和印章。', ko: '은행에서 계좌를 만들 때는 재류카드나 도장이 필요할 수 있습니다.', vi: 'Khi mở tài khoản ngân hàng, có thể cần thẻ cư trú và con dấu.', ne: 'बैंकमा खाता खोल्दा निवास कार्ड र छाप (इन्कान) चाहिन सक्छ।', id: 'Untuk membuka rekening bank, mungkin perlu kartu izin tinggal dan stempel pribadi.' },
        { text: '{電話|でんわ}では「もしもし」「〜と{申|もう}します」と{言|い}って、{最後|さいご}は「{失礼|しつれい}します」です。', en: 'On the phone, say "moshimoshi" and "~ to moushimasu" (my name is ~), and end with "shitsurei shimasu".', zh: '打电话时说「もしもし」「〜と申します」，最后说「失礼します」。', ko: '전화에서는 「もしもし」「〜と申します」라고 하고, 끝에는 「失礼します」라고 합니다.', vi: 'Khi gọi điện, nói「もしもし」「〜と申します」, cuối cùng nói「失礼します」.', ne: 'फोनमा 「もしもし」 र 「〜と申します」 (मेरो नाम … हो) भन्नुहोस्, अन्त्यमा 「失礼します」।', id: 'Di telepon, katakan「もしもし」dan「〜と申します」(nama saya …), lalu akhiri dengan「失礼します」.' }
      ],
      items: [
        { jp: '{転入|てんにゅう}の{手続|てつづ}きをしたいんですが。', meaning: { en: "I'd like to register that I moved here.", zh: '我想办理迁入手续。', ko: '전입 신고를 하고 싶은데요.', vi: 'Tôi muốn làm thủ tục chuyển đến.', ne: 'म यहाँ सरेको दर्ता गर्न चाहन्छु।', id: 'Saya ingin mengurus lapor pindah masuk.' } },
        { jp: 'この{用紙|ようし}に{記入|きにゅう}してください。', meaning: { en: 'Please fill in this form.', zh: '请填写这张表。', ko: '이 용지에 기입해 주세요.', vi: 'Vui lòng điền vào tờ này.', ne: 'यो फारम भर्नुहोस्।', id: 'Silakan isi formulir ini.' } },
        { jp: '{番号札|ばんごうふだ}を{取|と}って、お{待|ま}ちください。', meaning: { en: 'Please take a number and wait.', zh: '请取号等候。', ko: '번호표를 뽑고 기다려 주세요.', vi: 'Vui lòng lấy số và chờ.', ne: 'नम्बर लिएर पर्खनुहोस्।', id: 'Silakan ambil nomor antrean dan tunggu.' } },
        { jp: '{口座|こうざ}を{作|つく}りたいんですが。', meaning: { en: "I'd like to open an account.", zh: '我想开个账户。', ko: '계좌를 만들고 싶은데요.', vi: 'Tôi muốn mở tài khoản.', ne: 'म खाता खोल्न चाहन्छु।', id: 'Saya ingin membuka rekening.' } },
        { jp: '{在留|ざいりゅう}カードをお{持|も}ちですか。', meaning: { en: 'Do you have your residence card?', zh: '您带在留卡了吗？', ko: '재류카드 가지고 계세요?', vi: 'Anh/chị có mang thẻ cư trú không?', ne: 'तपाईंसँग निवास कार्ड छ?', id: 'Apakah Anda membawa kartu izin tinggal?' } },
        { jp: 'もしもし、グエンと{申|もう}します。', meaning: { en: 'Hello, my name is Nguyen.', zh: '喂，我叫阮。', ko: '여보세요, 응우옌이라고 합니다.', vi: 'Alô, tôi tên là Nguyễn.', ne: 'हेलो, मेरो नाम न्गुयेन हो।', id: 'Halo, nama saya Nguyen.' } },
        { jp: '{山田|やまだ}さんはいらっしゃいますか。', meaning: { en: 'Is Mr./Ms. Yamada there?', zh: '山田先生/女士在吗？', ko: '야마다 씨 계십니까?', vi: 'Anh/chị Yamada có ở đó không ạ?', ne: 'यामादा जी हुनुहुन्छ?', id: 'Apakah Bapak/Ibu Yamada ada?' } },
        { jp: 'では、{失礼|しつれい}します。', meaning: { en: 'Well then, goodbye. (ending a call)', zh: '那么，我先挂了。', ko: '그럼, 실례하겠습니다. (전화 끊을 때)', vi: 'Vậy, tôi xin phép. (khi kết thúc cuộc gọi)', ne: 'त्यसो भए, नमस्ते। (फोन राख्दा)', id: 'Baiklah, permisi. (menutup telepon)' } }
      ],
      practice: [
        { id: 'L6-s10-p1', type: 'reply', speaker: '{銀行|ぎんこう}の{人|ひと}', context: '{今日|きょう}はどのようなご{用件|ようけん}ですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['{口座|こうざ}を{作|つく}りたいんですが。', '{口座|こうざ}をください。', 'はじめまして、{口座|こうざ}です。', 'お{大事|だいじ}に。'], answer: '{口座|こうざ}を{作|つく}りたいんですが。' },
        { id: 'L6-s10-p2', type: 'fill', q: 'もしもし、リー＿＿{申|もう}します。', choices: ['と', 'が', 'を', 'に'], answer: 'と' },
        { id: 'L6-s10-p3', type: 'reply', speaker: '{窓口|まどぐち}の{人|ひと}', context: 'では、この{用紙|ようし}に{記入|きにゅう}してください。', q: '{何|なん}と{答|こた}えますか。', choices: ['はい、わかりました。', 'いいえ、どういたしまして。', 'もしもし。', 'いただきます。'], answer: 'はい、わかりました。' },
        { id: 'L6-s10-p4', type: 'choice', q: '{電話|でんわ}を{切|き}るとき、{何|なん}と{言|い}いますか。', choices: ['では、{失礼|しつれい}します。', 'もしもし。', 'はじめまして。', 'いただきます。'], answer: 'では、{失礼|しつれい}します。' }
      ],
      test: [
        { id: 'L6-s10-t1', type: 'reply', speaker: '{窓口|まどぐち}の{人|ひと}', context: '{在留|ざいりゅう}カードをお{持|も}ちですか。', q: '{何|なん}と{答|こた}えますか。', choices: ['はい、これです。', 'いいえ、{在留|ざいりゅう}カードです。', 'はい、{持|も}ちません。', 'どういたしまして。'], answer: 'はい、これです。' },
        { id: 'L6-s10-t2', type: 'reply', speaker: '{会社|かいしゃ}の{人|ひと}', context: 'はい、さくら{商事|しょうじ}でございます。', q: '{何|なん}と{言|い}いますか。', choices: ['もしもし、マリアと{申|もう}します。{山田|やまだ}さんはいらっしゃいますか。', '{山田|やまだ}さん、いる？', 'はじめまして、{山田|やまだ}です。', 'お{大事|だいじ}に。'], answer: 'もしもし、マリアと{申|もう}します。{山田|やまだ}さんはいらっしゃいますか。' },
        { id: 'L6-s10-t3', type: 'reply', speaker: '{会社|かいしゃ}の{人|ひと}', context: '{申|もう}し{訳|わけ}ありません。{山田|やまだ}は{今|いま}、{席|せき}を{外|はず}しております。', q: '{何|なん}と{答|こた}えますか。', choices: ['では、また{後|あと}でお{電話|でんわ}します。', 'では、{山田|やまだ}さんをください。', 'おめでとうございます。', 'いいえ、{外|はず}しません。'], answer: 'では、また{後|あと}でお{電話|でんわ}します。' },
        { id: 'L6-s10-t4', type: 'reply', context: '{電話|でんわ}で、{相手|あいて}の{言|い}ったことがよく{聞|き}こえませんでした。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません、もう{一度|いちど}お{願|ねが}いします。', '{失礼|しつれい}します。', 'お{大事|だいじ}に。', 'はい、わかりました。'], answer: 'すみません、もう{一度|いちど}お{願|ねが}いします。' },
        { id: 'L6-s10-t5', type: 'choice', passage: '【{区役所|くやくしょ}からのお{知|し}らせ】{引|ひ}っ{越|こ}してきた{人|ひと}は、2{週間|しゅうかん}{以内|いない}に{転入|てんにゅう}の{手続|てつづ}きをしてください。{在留|ざいりゅう}カードを{持|も}ってきてください。', q: '{手続|てつづ}きのとき、{何|なに}を{持|も}っていきますか。', choices: ['{在留|ざいりゅう}カード', '{薬|くすり}', '{番号札|ばんごうふだ}', 'ICカード'], answer: '{在留|ざいりゅう}カード' },
        { id: 'L6-s10-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{口座|こうざ}を', '{作|つく}りたい', 'んですが'] }
      ]
    }
  ]
});
