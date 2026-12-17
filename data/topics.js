/**
 * 会話トピック（初級 N5〜N4 相当）。状態：案（レビュー待ち）。
 * 学習者が選んで話す練習に使う、オリジナルの話題と質問。
 *
 * topic: {
 *   id, icon, jlpt ('N5' | 'N4'), difficulty (1=やさしい 〜 3=むずかしい),
 *   title（日本語・ふりがな記法 {漢字|かんじ}）,
 *   subtitle: { en, zh, ko, vi, ne, id },
 *   description: { ja, en, zh, ko, vi, ne, id },   // トピックの説明
 *   care: { ja, en, zh, ko, vi, ne, id },          // 話すときの配慮（答えなくてよいこと）
 *   vocab: [{ jp, meaning: { en, zh, ko, vi, ne, id } }],  // 語彙の目安
 *   questions: [{ id, jp, optional: true, meaning: {...}, example: { jp, meaning: {...} } }],
 *   skip: SKIP_PHRASES,                            // 答えを断るときの言い方
 *   source: { type, checkedAt, license, note }
 * }
 *
 * 方針：
 * - 質問はすべて任意（optional: true）。答えたくないときは skip の表現で断れる。
 * - 住所・学校名・勤務先・連絡先・家族・国籍・宗教・政治・健康など、
 *   個人の特定やセンシティブな話題につながる質問は入れない。
 * - 外部の事実（統計・行事の日付など）は含めないため、外部出典は不要。
 * - 既存の id は保存データで使われる可能性があるので、公開後は変えないこと。
 */
(function () {
  /** 6言語の意味 */
  const M = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });
  /** 日本語 + 6言語の説明 */
  const T = (ja, en, zh, ko, vi, ne, id) => ({ ja, en, zh, ko, vi, ne, id });

  const SOURCE = {
    type: 'original',
    checkedAt: '2026-12-09',
    license: 'このプロジェクトのオリジナル教材（外部の文章・画像は使用していない）',
    note: '一般的な初級会話の表現のみで構成。外部調査が必要な事実は含まない。'
  };

  /** 答えを断るときの表現（全トピック共通） */
  const SKIP_PHRASES = [
    {
      jp: 'すみません、この{質問|しつもん}はパスします。',
      meaning: M(
        "Sorry, I'll pass on this question.",
        '不好意思，这个问题我跳过。',
        '죄송해요, 이 질문은 패스할게요.',
        'Xin lỗi, tôi xin bỏ qua câu hỏi này.',
        'माफ गर्नुहोस्, यो प्रश्न म छोड्छु।',
        'Maaf, saya lewati pertanyaan ini.'
      )
    },
    {
      jp: 'ちょっと{答|こた}えにくいです。',
      meaning: M(
        "That's a little hard for me to answer.",
        '这个有点不好回答。',
        '좀 대답하기 어려워요.',
        'Câu này hơi khó trả lời.',
        'यसको जवाफ दिन अलि गाह्रो छ।',
        'Agak sulit untuk saya jawab.'
      )
    },
    {
      jp: '{次|つぎ}の{質問|しつもん}をお{願|ねが}いします。',
      meaning: M(
        'Next question, please.',
        '请问下一个问题吧。',
        '다음 질문 부탁해요.',
        'Cho tôi câu hỏi tiếp theo nhé.',
        'कृपया अर्को प्रश्न सोध्नुहोस्।',
        'Pertanyaan berikutnya, ya.'
      )
    }
  ];

  IJC.registerData('topics', [
    // ===================== 1. 好きな食べ物（N5）=====================
    {
      id: 'topic-food-likes', icon: '🍜', jlpt: 'N5', difficulty: 1,
      title: '{好|す}きな{食|た}べ{物|もの}',
      subtitle: M(
        'Foods you like',
        '喜欢的食物',
        '좋아하는 음식',
        'Món ăn yêu thích',
        'मन पर्ने खाना',
        'Makanan favorit'
      ),
      description: T(
        '「〜が{好|す}きです」と「どちらが{好|す}きですか」を{使|つか}って、{好|す}きな{食|た}べ{物|もの}や{飲|の}み{物|もの}について{話|はな}します。',
        'Talk about foods and drinks you like, using "〜が好きです" (I like ~) and "どちらが好きですか" (Which do you like?).',
        '使用"〜が好きです"（我喜欢～）和"どちらが好きですか"（你喜欢哪个？），谈谈喜欢的食物和饮料。',
        '"〜が好きです"(~을/를 좋아해요)와 "どちらが好きですか"(어느 쪽을 좋아해요?)를 사용해서 좋아하는 음식과 음료에 대해 이야기합니다.',
        'Dùng "〜が好きです" (Tôi thích ~) và "どちらが好きですか" (Bạn thích cái nào hơn?) để nói về món ăn và đồ uống mình thích.',
        '"〜が好きです" (मलाई ~ मन पर्छ) र "どちらが好きですか" (कुन मन पर्छ?) प्रयोग गरेर मन पर्ने खाना र पेय पदार्थबारे कुरा गर्नुहोस्।',
        'Bicarakan makanan dan minuman yang kamu sukai dengan "〜が好きです" (Saya suka ~) dan "どちらが好きですか" (Kamu lebih suka yang mana?).'
      ),
      care: T(
        '{食|た}べない{物|もの}がある{理由|りゆう}は{言|い}わなくていいです。{答|こた}えたくない{質問|しつもん}はパスできます。',
        "You don't need to explain why you don't eat certain foods. You can skip any question you don't want to answer.",
        '不需要说明不吃某些食物的原因。不想回答的问题可以跳过。',
        '먹지 않는 음식이 있는 이유는 말하지 않아도 됩니다. 대답하고 싶지 않은 질문은 패스할 수 있습니다.',
        'Bạn không cần giải thích lý do không ăn món nào đó. Bạn có thể bỏ qua câu hỏi không muốn trả lời.',
        'कुनै खाना नखानुको कारण बताउनु पर्दैन। जवाफ दिन नचाहेको प्रश्न छोड्न सक्नुहुन्छ।',
        'Kamu tidak perlu menjelaskan alasan tidak makan makanan tertentu. Pertanyaan yang tidak ingin dijawab boleh dilewati.'
      ),
      vocab: [
        { jp: '{好|す}き', meaning: M('like; favorite', '喜欢', '좋아함', 'thích', 'मन पर्ने', 'suka') },
        { jp: '{食|た}べ{物|もの}', meaning: M('food', '食物', '음식', 'đồ ăn', 'खाना', 'makanan') },
        { jp: '{飲|の}み{物|もの}', meaning: M('drink', '饮料', '음료', 'đồ uống', 'पेय पदार्थ', 'minuman') },
        { jp: '{甘|あま}い', meaning: M('sweet', '甜的', '달다', 'ngọt', 'गुलियो', 'manis') },
        { jp: '{辛|から}い', meaning: M('spicy; hot', '辣的', '맵다', 'cay', 'पिरो', 'pedas') },
        { jp: 'おいしい', meaning: M('delicious', '好吃的', '맛있다', 'ngon', 'मीठो (स्वादिलो)', 'enak') },
        { jp: 'どちら', meaning: M('which (of two)', '哪个（两者之中）', '어느 쪽', 'cái nào (trong hai)', 'कुन (दुईमध्ये)', 'yang mana (dari dua)') }
      ],
      questions: [
        {
          id: 'q1', optional: true,
          jp: '{好|す}きな{食|た}べ{物|もの}は{何|なん}ですか。',
          meaning: M('What food do you like?', '你喜欢什么食物？', '좋아하는 음식은 뭐예요?', 'Bạn thích món ăn gì?', 'तपाईंलाई कुन खाना मन पर्छ?', 'Makanan apa yang kamu suka?'),
          example: {
            jp: 'ラーメンが{好|す}きです。',
            meaning: M('I like ramen.', '我喜欢拉面。', '라멘을 좋아해요.', 'Tôi thích mì ramen.', 'मलाई रामेन मन पर्छ।', 'Saya suka ramen.')
          }
        },
        {
          id: 'q2', optional: true,
          jp: '{甘|あま}いものと{辛|から}いもの、どちらが{好|す}きですか。',
          meaning: M('Which do you like better, sweet things or spicy things?', '甜的和辣的，你更喜欢哪个？', '단 것과 매운 것, 어느 쪽을 좋아해요?', 'Đồ ngọt và đồ cay, bạn thích cái nào hơn?', 'गुलियो र पिरो, तपाईंलाई कुन बढी मन पर्छ?', 'Makanan manis atau pedas, kamu lebih suka yang mana?'),
          example: {
            jp: '{甘|あま}いもののほうが{好|す}きです。',
            meaning: M('I like sweet things better.', '我更喜欢甜的。', '단 것을 더 좋아해요.', 'Tôi thích đồ ngọt hơn.', 'मलाई गुलियो कुरा बढी मन पर्छ।', 'Saya lebih suka yang manis.')
          }
        },
        {
          id: 'q3', optional: true,
          jp: '{好|す}きな{飲|の}み{物|もの}は{何|なん}ですか。',
          meaning: M('What drink do you like?', '你喜欢什么饮料？', '좋아하는 음료는 뭐예요?', 'Bạn thích đồ uống gì?', 'तपाईंलाई कुन पेय मन पर्छ?', 'Minuman apa yang kamu suka?'),
          example: {
            jp: 'お{茶|ちゃ}が{好|す}きです。',
            meaning: M('I like tea.', '我喜欢茶。', '차를 좋아해요.', 'Tôi thích trà.', 'मलाई चिया मन पर्छ।', 'Saya suka teh.')
          }
        }
      ],
      skip: SKIP_PHRASES,
      source: SOURCE
    },

    // ===================== 2. 天気と季節（N5）=====================
    {
      id: 'topic-seasons-weather', icon: '🌤️', jlpt: 'N5', difficulty: 1,
      title: '{天気|てんき}と{季節|きせつ}',
      subtitle: M(
        'Weather and seasons',
        '天气和季节',
        '날씨와 계절',
        'Thời tiết và mùa',
        'मौसम र ऋतु',
        'Cuaca dan musim'
      ),
      description: T(
        '「{暑|あつ}い・{寒|さむ}い」などの{形容詞|けいようし}と「どちらが{好|す}きですか」を{使|つか}って、{好|す}きな{季節|きせつ}や{天気|てんき}について{話|はな}します。',
        'Talk about seasons and weather you like, using adjectives such as "暑い" (hot) and "寒い" (cold) and the question "どちらが好きですか".',
        '使用"暑い"（热）、"寒い"（冷）等形容词和"どちらが好きですか"，谈谈喜欢的季节和天气。',
        '"暑い(덥다)·寒い(춥다)" 같은 형용사와 "どちらが好きですか"를 사용해서 좋아하는 계절과 날씨에 대해 이야기합니다.',
        'Dùng các tính từ như "暑い" (nóng), "寒い" (lạnh) và câu hỏi "どちらが好きですか" để nói về mùa và thời tiết mình thích.',
        '"暑い" (गर्मी), "寒い" (जाडो) जस्ता विशेषण र "どちらが好きですか" प्रयोग गरेर मन पर्ने ऋतु र मौसमबारे कुरा गर्नुहोस्।',
        'Bicarakan musim dan cuaca yang kamu sukai dengan kata sifat seperti "暑い" (panas), "寒い" (dingin), dan pertanyaan "どちらが好きですか".'
      ),
      care: T(
        '{季節|きせつ}は{場所|ばしょ}によってちがいます。{住|す}んでいる{場所|ばしょ}は{言|い}わなくていいです。{答|こた}えたくない{質問|しつもん}はパスできます。',
        "Seasons differ from place to place. You don't need to say where you live. You can skip any question you don't want to answer.",
        '季节因地方而不同。不需要说出你住在哪里。不想回答的问题可以跳过。',
        '계절은 장소에 따라 다릅니다. 사는 곳은 말하지 않아도 됩니다. 대답하고 싶지 않은 질문은 패스할 수 있습니다.',
        'Mùa ở mỗi nơi mỗi khác. Bạn không cần nói mình sống ở đâu. Bạn có thể bỏ qua câu hỏi không muốn trả lời.',
        'ठाउँअनुसार ऋतु फरक हुन्छ। तपाईं कहाँ बस्नुहुन्छ भनेर बताउनु पर्दैन। जवाफ दिन नचाहेको प्रश्न छोड्न सक्नुहुन्छ।',
        'Musim berbeda-beda di setiap tempat. Kamu tidak perlu menyebutkan tempat tinggalmu. Pertanyaan yang tidak ingin dijawab boleh dilewati.'
      ),
      vocab: [
        { jp: '{天気|てんき}', meaning: M('weather', '天气', '날씨', 'thời tiết', 'मौसम', 'cuaca') },
        { jp: '{季節|きせつ}', meaning: M('season', '季节', '계절', 'mùa', 'ऋतु', 'musim') },
        { jp: '{夏|なつ}', meaning: M('summer', '夏天', '여름', 'mùa hè', 'गर्मी ऋतु', 'musim panas') },
        { jp: '{冬|ふゆ}', meaning: M('winter', '冬天', '겨울', 'mùa đông', 'जाडो ऋतु', 'musim dingin') },
        { jp: '{暑|あつ}い', meaning: M('hot (weather)', '（天气）热', '덥다', 'nóng (thời tiết)', 'गर्मी (मौसम)', 'panas (cuaca)') },
        { jp: '{寒|さむ}い', meaning: M('cold (weather)', '（天气）冷', '춥다', 'lạnh (thời tiết)', 'जाडो (मौसम)', 'dingin (cuaca)') },
        { jp: '{雨|あめ}', meaning: M('rain', '雨', '비', 'mưa', 'वर्षा', 'hujan') }
      ],
      questions: [
        {
          id: 'q1', optional: true,
          jp: '{好|す}きな{季節|きせつ}はいつですか。',
          meaning: M('Which season do you like?', '你喜欢哪个季节？', '좋아하는 계절은 언제예요?', 'Bạn thích mùa nào?', 'तपाईंलाई कुन ऋतु मन पर्छ?', 'Musim apa yang kamu suka?'),
          example: {
            jp: '{春|はる}が{好|す}きです。{暖|あたた}かいですから。',
            meaning: M('I like spring, because it is warm.', '我喜欢春天，因为很暖和。', '봄을 좋아해요. 따뜻하니까요.', 'Tôi thích mùa xuân, vì trời ấm áp.', 'मलाई वसन्त मन पर्छ, किनभने न्यानो हुन्छ।', 'Saya suka musim semi, karena hangat.')
          }
        },
        {
          id: 'q2', optional: true,
          jp: '{夏|なつ}と{冬|ふゆ}、どちらが{好|す}きですか。',
          meaning: M('Which do you like better, summer or winter?', '夏天和冬天，你更喜欢哪个？', '여름과 겨울, 어느 쪽을 좋아해요?', 'Mùa hè và mùa đông, bạn thích mùa nào hơn?', 'गर्मी र जाडो, तपाईंलाई कुन बढी मन पर्छ?', 'Musim panas atau musim dingin, kamu lebih suka yang mana?'),
          example: {
            jp: '{冬|ふゆ}のほうが{好|す}きです。',
            meaning: M('I like winter better.', '我更喜欢冬天。', '겨울을 더 좋아해요.', 'Tôi thích mùa đông hơn.', 'मलाई जाडो बढी मन पर्छ।', 'Saya lebih suka musim dingin.')
          }
        },
        {
          id: 'q3', optional: true,
          jp: '{雨|あめ}の{日|ひ}は、{何|なに}をしますか。',
          meaning: M('What do you do on rainy days?', '下雨天你做什么？', '비 오는 날에는 뭘 해요?', 'Vào ngày mưa, bạn làm gì?', 'पानी परेको दिन तपाईं के गर्नुहुन्छ?', 'Apa yang kamu lakukan saat hari hujan?'),
          example: {
            jp: '{家|いえ}で{本|ほん}を{読|よ}みます。',
            meaning: M('I read books at home.', '我在家看书。', '집에서 책을 읽어요.', 'Tôi đọc sách ở nhà.', 'म घरमा किताब पढ्छु।', 'Saya membaca buku di rumah.')
          }
        }
      ],
      skip: SKIP_PHRASES,
      source: SOURCE
    },

    // ===================== 3. 休みの日の過ごし方（N4）=====================
    {
      id: 'topic-free-time', icon: '🎨', jlpt: 'N4', difficulty: 2,
      title: '{休|やす}みの{日|ひ}の{過|す}ごし{方|かた}',
      subtitle: M(
        'How you spend your days off',
        '休息日怎么过',
        '쉬는 날 보내는 방법',
        'Cách bạn dành ngày nghỉ',
        'बिदाको दिन कसरी बिताउनुहुन्छ',
        'Cara menghabiskan hari libur'
      ),
      description: T(
        '「〜たり〜たりします」と「〜てみたいです」を{使|つか}って、{休|やす}みの{日|ひ}にすることや、やってみたいことについて{話|はな}します。',
        'Talk about what you do on days off and what you would like to try, using "〜たり〜たりします" (do things like ~ and ~) and "〜てみたいです" (I want to try ~).',
        '使用"〜たり〜たりします"（做做～、做做～）和"〜てみたいです"（想试试～），谈谈休息日做的事和想尝试的事。',
        '"〜たり〜たりします"(~하거나 ~하거나 해요)와 "〜てみたいです"(~해 보고 싶어요)를 사용해서 쉬는 날 하는 일과 해 보고 싶은 일에 대해 이야기합니다.',
        'Dùng "〜たり〜たりします" (lúc thì ~, lúc thì ~) và "〜てみたいです" (muốn thử ~) để nói về việc làm trong ngày nghỉ và điều muốn thử.',
        '"〜たり〜たりします" (~ र ~ जस्ता काम गर्छु) र "〜てみたいです" (~ गरेर हेर्न चाहन्छु) प्रयोग गरेर बिदाको दिन गर्ने काम र गरेर हेर्न चाहेका कुराबारे कुरा गर्नुहोस्।',
        'Bicarakan kegiatan di hari libur dan hal yang ingin dicoba dengan "〜たり〜たりします" (melakukan ~ dan ~) dan "〜てみたいです" (ingin mencoba ~).'
      ),
      care: T(
        '{行|い}く{場所|ばしょ}や{時間|じかん}など、くわしいことは{言|い}わなくていいです。{答|こた}えたくない{質問|しつもん}はパスできます。',
        "You don't need to share details such as the places you go or the times you go there. You can skip any question you don't want to answer.",
        '不需要说出去的地方、时间等详细信息。不想回答的问题可以跳过。',
        '가는 장소나 시간 같은 자세한 내용은 말하지 않아도 됩니다. 대답하고 싶지 않은 질문은 패스할 수 있습니다.',
        'Bạn không cần nói chi tiết như nơi bạn đến hay thời gian bạn đi. Bạn có thể bỏ qua câu hỏi không muốn trả lời.',
        'तपाईं जाने ठाउँ वा समय जस्ता विस्तृत कुरा बताउनु पर्दैन। जवाफ दिन नचाहेको प्रश्न छोड्न सक्नुहुन्छ।',
        'Kamu tidak perlu menyebutkan detail seperti tempat yang kamu kunjungi atau waktunya. Pertanyaan yang tidak ingin dijawab boleh dilewati.'
      ),
      vocab: [
        { jp: '{休|やす}みの{日|ひ}', meaning: M('day off', '休息日', '쉬는 날', 'ngày nghỉ', 'बिदाको दिन', 'hari libur') },
        { jp: '{趣味|しゅみ}', meaning: M('hobby', '爱好', '취미', 'sở thích', 'सोख', 'hobi') },
        { jp: '{映画|えいが}', meaning: M('movie', '电影', '영화', 'phim', 'चलचित्र', 'film') },
        { jp: '{音楽|おんがく}', meaning: M('music', '音乐', '음악', 'âm nhạc', 'सङ्गीत', 'musik') },
        { jp: '{散歩|さんぽ}する', meaning: M('to take a walk', '散步', '산책하다', 'đi dạo', 'हिँड्न जानु', 'jalan-jalan santai') },
        { jp: '〜たり〜たりする', meaning: M('do things like ~ and ~', '做做～、做做～', '~하거나 ~하거나 하다', 'lúc thì ~, lúc thì ~', '~ र ~ जस्ता काम गर्नु', 'melakukan ~ dan ~') },
        { jp: '〜てみたい', meaning: M('want to try ~', '想试试～', '~해 보고 싶다', 'muốn thử ~', '~ गरेर हेर्न चाहनु', 'ingin mencoba ~') }
      ],
      questions: [
        {
          id: 'q1', optional: true,
          jp: '{休|やす}みの{日|ひ}は、よく{何|なに}をしますか。',
          meaning: M('What do you often do on your days off?', '休息日你常做什么？', '쉬는 날에는 보통 뭘 해요?', 'Vào ngày nghỉ, bạn thường làm gì?', 'बिदाको दिन तपाईं प्रायः के गर्नुहुन्छ?', 'Apa yang biasanya kamu lakukan di hari libur?'),
          example: {
            jp: '{本|ほん}を{読|よ}んだり、{散歩|さんぽ}したりします。',
            meaning: M('I do things like reading books and taking walks.', '看看书、散散步什么的。', '책을 읽거나 산책하거나 해요.', 'Lúc thì tôi đọc sách, lúc thì đi dạo.', 'म किताब पढ्ने, हिँड्न जाने जस्ता काम गर्छु।', 'Saya membaca buku dan jalan-jalan santai.')
          }
        },
        {
          id: 'q2', optional: true,
          jp: 'どんな{音楽|おんがく}や{映画|えいが}が{好|す}きですか。',
          meaning: M('What kind of music or movies do you like?', '你喜欢什么样的音乐或电影？', '어떤 음악이나 영화를 좋아해요?', 'Bạn thích loại nhạc hay phim nào?', 'तपाईंलाई कस्तो सङ्गीत वा चलचित्र मन पर्छ?', 'Kamu suka musik atau film seperti apa?'),
          example: {
            jp: '{明|あか}るい{音楽|おんがく}が{好|す}きです。',
            meaning: M('I like cheerful music.', '我喜欢欢快的音乐。', '밝은 음악을 좋아해요.', 'Tôi thích nhạc vui tươi.', 'मलाई रमाइलो सङ्गीत मन पर्छ।', 'Saya suka musik yang ceria.')
          }
        },
        {
          id: 'q3', optional: true,
          jp: 'これからやってみたいことはありますか。',
          meaning: M('Is there anything you would like to try from now on?', '今后有什么想尝试的事吗？', '앞으로 해 보고 싶은 것이 있어요?', 'Từ giờ trở đi, bạn có điều gì muốn thử không?', 'अबदेखि गरेर हेर्न चाहेको केही कुरा छ?', 'Ada hal yang ingin kamu coba ke depannya?'),
          example: {
            jp: '{料理|りょうり}を{習|なら}ってみたいです。',
            meaning: M('I would like to try learning to cook.', '我想试着学做菜。', '요리를 배워 보고 싶어요.', 'Tôi muốn thử học nấu ăn.', 'म खाना पकाउन सिकेर हेर्न चाहन्छु।', 'Saya ingin mencoba belajar memasak.')
          }
        }
      ],
      skip: SKIP_PHRASES,
      source: SOURCE
    }
  ]);
})();
