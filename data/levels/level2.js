/** レベル2：数字・基本表現 */
(function () {
  /** 6言語の意味（このファイルの中だけで使う） */
  const M = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });

  IJC.registerLevel({
    id: 'L2',
    order: 2,
    jlpt: 'N5',
    title: '{数字|すうじ}・{基本|きほん}の{表現|ひょうげん}',
    description: '{数字|すうじ}の{読|よ}み{方|かた}と、{毎日|まいにち}のあいさつを{学|まな}びます。',
    summary: M(
      'Read numbers, prices, times and dates, and learn greetings and a simple self-introduction.',
      '学习数字、价格、时间和日期的读法，以及问候语和简单的自我介绍。',
      '숫자·가격·시간·날짜 읽는 법과 인사, 간단한 자기소개를 배웁니다.',
      'Học cách đọc số, giá tiền, giờ và ngày tháng, cùng lời chào và cách tự giới thiệu đơn giản.',
      'अङ्क, मूल्य, समय र मिति पढ्न तथा अभिवादन र सरल आत्मपरिचय सिक्नुहोस्।',
      'Belajar membaca angka, harga, jam, dan tanggal, serta salam dan perkenalan diri sederhana.'
    ),
    topics: [
      '{数字|すうじ}の{読|よ}み{方|かた}（いち・ひとつ）',
      '{大|おお}きい{数字|すうじ}（{百|ひゃく}・{千|せん}・{万|まん}）',
      '{日付|ひづけ}・{曜日|ようび}・{時間|じかん}',
      '{人数|にんずう}・{値段|ねだん}・{個数|こすう}（{助数詞|じょすうし}）',
      'あいさつ・{自己紹介|じこしょうかい}'
    ],
    stages: [
      // ================= 数字 1〜10
      {
        id: 's1',
        title: '{数字|すうじ} 1〜10',
        subtitle: M('Numbers 1–10', '数字1～10', '숫자 1~10', 'Số 1–10', 'अङ्क १–१०', 'Angka 1–10'),
        intro: [
          { text: '{数字|すうじ}には、{読|よ}み{方|かた}が{二|ふた}つあります。', en: 'Numbers have two ways of reading.', zh: '数字有两种读法。', ko: '숫자에는 읽는 법이 두 가지 있습니다.', vi: 'Số có hai cách đọc.', ne: 'अङ्कलाई दुई तरिकाले पढिन्छ।', id: 'Angka punya dua cara baca.' },
          { text: '「いち、に、さん」は、{数|かず}を{言|い}うときに{使|つか}います。', en: '"ichi, ni, san" are used for numbers.', zh: '“いち、に、さん”用于说数字。', ko: '"いち, に, さん"은 숫자를 말할 때 씁니다.', vi: '"いち, に, さん" dùng khi nói con số.', ne: '"いち, に, さん" अङ्क भन्दा प्रयोग हुन्छ।', id: '"いち, に, さん" dipakai untuk menyebut angka.' },
          { text: '「ひとつ、ふたつ」は、{物|もの}を{数|かぞ}えるときに{使|つか}います。', en: '"hitotsu, futatsu" are used to count things.', zh: '“ひとつ、ふたつ”用于数东西。', ko: '"ひとつ, ふたつ"는 물건을 셀 때 씁니다.', vi: '"ひとつ, ふたつ" dùng khi đếm đồ vật.', ne: '"ひとつ, ふたつ" चीजहरू गन्दा प्रयोग हुन्छ।', id: '"ひとつ, ふたつ" dipakai untuk menghitung benda.' }
        ],
        items: [
          { jp: '一', reading: 'いち ／ ひとつ', speak: 'いち、ひとつ', meaning: M('one (1)', '一（1）', '일, 하나 (1)', 'một (1)', 'एक (१)', 'satu (1)') },
          { jp: '二', reading: 'に ／ ふたつ', speak: 'に、ふたつ', meaning: M('two (2)', '二（2）', '이, 둘 (2)', 'hai (2)', 'दुई (२)', 'dua (2)') },
          { jp: '三', reading: 'さん ／ みっつ', speak: 'さん、みっつ', meaning: M('three (3)', '三（3）', '삼, 셋 (3)', 'ba (3)', 'तीन (३)', 'tiga (3)') },
          { jp: '四', reading: 'よん・し ／ よっつ', speak: 'よん、し、よっつ', meaning: M('four (4)', '四（4）', '사, 넷 (4)', 'bốn (4)', 'चार (४)', 'empat (4)'), note: 'ふつうは「よん」と{読|よ}みます。' },
          { jp: '五', reading: 'ご ／ いつつ', speak: 'ご、いつつ', meaning: M('five (5)', '五（5）', '오, 다섯 (5)', 'năm (5)', 'पाँच (५)', 'lima (5)') },
          { jp: '六', reading: 'ろく ／ むっつ', speak: 'ろく、むっつ', meaning: M('six (6)', '六（6）', '육, 여섯 (6)', 'sáu (6)', 'छ (६)', 'enam (6)') },
          { jp: '七', reading: 'なな・しち ／ ななつ', speak: 'なな、しち、ななつ', meaning: M('seven (7)', '七（7）', '칠, 일곱 (7)', 'bảy (7)', 'सात (७)', 'tujuh (7)'), note: 'ふつうは「なな」と{読|よ}みます。' },
          { jp: '八', reading: 'はち ／ やっつ', speak: 'はち、やっつ', meaning: M('eight (8)', '八（8）', '팔, 여덟 (8)', 'tám (8)', 'आठ (८)', 'delapan (8)') },
          { jp: '九', reading: 'きゅう・く ／ ここのつ', speak: 'きゅう、く、ここのつ', meaning: M('nine (9)', '九（9）', '구, 아홉 (9)', 'chín (9)', 'नौ (९)', 'sembilan (9)'), note: '{時間|じかん}は「{九時|くじ}」と{読|よ}みます。' },
          { jp: '十', reading: 'じゅう ／ とお', speak: 'じゅう、とお', meaning: M('ten (10)', '十（10）', '십, 열 (10)', 'mười (10)', 'दस (१०)', 'sepuluh (10)') }
        ],
        practice: [
          { id: 'L2-s1-p1', type: 'choice', q: '「三」の{読|よ}み{方|かた}は？', choices: ['さん', 'し', 'ご', 'はち'], answer: 'さん' },
          { id: 'L2-s1-p2', type: 'choice', q: '「ふたつ」はいくつ？', speak: 'ふたつ', choices: ['1', '2', '3', '4'], answer: '2' },
          { id: 'L2-s1-p3', type: 'picture', image: '🍎🍎🍎', imageLabel: 'three apples', q: 'りんごはいくつですか。', choices: ['みっつ', 'ふたつ', 'よっつ', 'いつつ'], answer: 'みっつ' }
        ],
        test: [
          { id: 'L2-s1-t1', type: 'choice', q: '「七」の{読|よ}み{方|かた}は？', choices: ['なな', 'ろく', 'はち', 'きゅう'], answer: 'なな' },
          { id: 'L2-s1-t2', type: 'choice', q: '「8」はどれ？', choices: ['はち', 'ろく', 'なな', 'きゅう'], answer: 'はち' },
          { id: 'L2-s1-t3', type: 'picture', image: '🍙🍙🍙🍙🍙', imageLabel: 'five rice balls', q: 'おにぎりはいくつですか。', choices: ['いつつ', 'むっつ', 'よっつ', 'ななつ'], answer: 'いつつ' },
          { id: 'L2-s1-t4', type: 'fill', q: 'りんごを ＿＿ ください。（1こ）', choices: ['ひとつ', 'いち', 'ひとり', 'いっぽん'], answer: 'ひとつ', explain: 'ここでは、りんご1{個|こ}を「ひとつ」と{数|かぞ}えます。',
            explainTranslations: {
              en: "Here, use ひとつ for one apple.",
              zh: "这里用「ひとつ」数一个苹果。",
              ko: "여기서는 사과 한 개를 「ひとつ」라고 해요.",
              vi: "Ở đây, một quả táo được đếm là ひとつ.",
              ne: "यहाँ एउटा स्याउ गन्न ひとつ प्रयोग हुन्छ।",
              id: "Di sini, gunakan ひとつ untuk satu apel."
            } },
          { id: 'L2-s1-t5', type: 'choice', q: '「九」の{読|よ}み{方|かた}は？', choices: ['きゅう', 'きょう', 'じゅう', 'ちゅう'], answer: 'きゅう', explain: '「く」とも{読|よ}みます。（{九時|くじ}）',
            explainTranslations: {
              en: "九 can also be read く, as in 九時 (くじ).",
              zh: "「九」也可以读作「く」，如「九時（くじ）」。",
              ko: "九는 九時(くじ)처럼 く로도 읽어요.",
              vi: "九 cũng đọc là く như trong 九時 (くじ).",
              ne: "九 लाई 九時 (くじ) मा जस्तै く पनि पढिन्छ।",
              id: "九 juga dibaca く, seperti dalam 九時 (くじ)."
            } }
        ]
      },

      // ================= あいさつ
      {
        id: 's3',
        title: 'あいさつ',
        subtitle: M('Greetings', '问候语', '인사', 'Lời chào', 'अभिवादन', 'Salam'),
        intro: [
          { text: 'あいさつは、{毎日|まいにち}{使|つか}う{大切|たいせつ}な{言葉|ことば}です。', en: 'Greetings are important words used every day.', zh: '问候语是每天都要用的重要的话。', ko: '인사는 매일 쓰는 중요한 말입니다.', vi: 'Lời chào là những câu quan trọng dùng hằng ngày.', ne: 'अभिवादन हरेक दिन प्रयोग हुने महत्त्वपूर्ण शब्द हो।', id: 'Salam adalah kata penting yang dipakai setiap hari.' },
          { text: '{時間|じかん}や{場面|ばめん}で、{言葉|ことば}を{変|か}えます。', en: 'Choose the word by time and situation.', zh: '根据时间和场合选择用语。', ko: '시간과 상황에 따라 말을 바꿉니다.', vi: 'Chọn câu nói theo thời gian và tình huống.', ne: 'समय र परिस्थितिअनुसार शब्द फेरिन्छ।', id: 'Pilih kata sesuai waktu dan situasi.' }
        ],
        items: [
          { jp: 'おはようございます', reading: 'ohayō gozaimasu', meaning: M('Good morning', '早上好', '안녕하세요 (아침 인사)', 'Chào buổi sáng', 'शुभ प्रभात', 'Selamat pagi'), note: '{朝|あさ}に{使|つか}います。' },
          { jp: 'こんにちは', reading: 'konnichiwa', meaning: M('Hello (daytime)', '你好（白天）', '안녕하세요 (낮 인사)', 'Xin chào (ban ngày)', 'नमस्ते (दिउँसो)', 'Halo; selamat siang'), note: '{最後|さいご}の「は」は「わ」と{読|よ}みます。' },
          { jp: 'こんばんは', reading: 'konbanwa', meaning: M('Good evening', '晚上好', '안녕하세요 (저녁 인사)', 'Chào buổi tối', 'शुभ साँझ', 'Selamat malam') },
          { jp: 'ありがとうございます', reading: 'arigatō gozaimasu', meaning: M('Thank you very much', '非常感谢', '감사합니다', 'Cảm ơn rất nhiều', 'धेरै धन्यवाद', 'Terima kasih banyak') },
          { jp: 'すみません', reading: 'sumimasen', meaning: M("Excuse me / I'm sorry", '不好意思／对不起', '실례합니다 / 죄송합니다', 'Xin lỗi', 'माफ गर्नुहोस्', 'Permisi / Maaf') },
          { jp: 'いただきます', reading: 'itadakimasu', meaning: M('Said before eating', '吃饭前说的话', '식사 전에 하는 말', 'Câu nói trước khi ăn', 'खाना खानुअघि भनिने शब्द', 'Diucapkan sebelum makan'), note: '{食|た}べる{前|まえ}に{言|い}います。' },
          { jp: 'ごちそうさまでした', reading: 'gochisōsama deshita', meaning: M('Said after eating', '吃完饭后说的话', '식사 후에 하는 말', 'Câu nói sau khi ăn', 'खाना खाएपछि भनिने शब्द', 'Diucapkan setelah makan'), note: '{食|た}べたあとに{言|い}います。' },
          { jp: 'おやすみなさい', reading: 'oyasumi nasai', meaning: M('Good night', '晚安', '안녕히 주무세요', 'Chúc ngủ ngon', 'शुभ रात्रि', 'Selamat tidur'), note: '{寝|ね}る{前|まえ}に{言|い}います。' }
        ],
        practice: [
          { id: 'L2-s3-p1', type: 'reply', context: '{朝|あさ}、{先生|せんせい}に{会|あ}いました。', q: '{何|なん}と{言|い}いますか。', choices: ['おはようございます', 'こんばんは', 'おやすみなさい', 'ごちそうさまでした'], answer: 'おはようございます' },
          { id: 'L2-s3-p2', type: 'choice', q: '「ありがとうございます」の{意味|いみ}は？', speak: 'ありがとうございます', choiceLabels: {
              "Thank you very much": { zh: '非常感谢', ko: '정말 감사합니다', vi: 'Cảm ơn rất nhiều', ne: 'धेरै धन्यवाद', id: 'Terima kasih banyak' },
              "Good morning": { zh: '早上好', ko: '좋은 아침입니다', vi: 'Chào buổi sáng', ne: 'शुभ प्रभात', id: 'Selamat pagi' },
              "Excuse me": { zh: '打扰了', ko: '실례합니다', vi: 'Xin lỗi', ne: 'माफ गर्नुहोस्', id: 'Permisi' },
              "Good night": { zh: '晚安', ko: '안녕히 주무세요', vi: 'Chúc ngủ ngon', ne: 'शुभ रात्रि', id: 'Selamat tidur' }
            }, choices: ['Thank you very much', 'Good morning', 'Excuse me', 'Good night'], answer: 'Thank you very much' },
          { id: 'L2-s3-p3', type: 'reply', context: 'ごはんを{食|た}べる{前|まえ}です。', q: '{何|なん}と{言|い}いますか。', choices: ['いただきます', 'ごちそうさまでした', 'こんばんは', 'すみません'], answer: 'いただきます' }
        ],
        test: [
          { id: 'L2-s3-t1', type: 'reply', context: '{夜|よる}、{友|とも}だちに{会|あ}いました。', q: '{何|なん}と{言|い}いますか。', choices: ['こんばんは', 'おはようございます', 'いただきます', 'ごちそうさまでした'], answer: 'こんばんは' },
          { id: 'L2-s3-t2', type: 'reply', context: 'ごはんを{食|た}べ{終|お}わりました。', q: '{何|なん}と{言|い}いますか。', choices: ['ごちそうさまでした', 'いただきます', 'こんにちは', 'おはようございます'], answer: 'ごちそうさまでした' },
          { id: 'L2-s3-t3', type: 'reply', context: '{道|みち}で{人|ひと}にぶつかりました。', q: '{何|なん}と{言|い}いますか。', choices: ['すみません', 'ありがとうございます', 'いただきます', 'こんばんは'], answer: 'すみません' },
          { id: 'L2-s3-t4', type: 'choice', q: '「こんにちは」の{最後|さいご}の「は」の{読|よ}み{方|かた}は？', choices: ['わ', 'は', 'ほ', 'ば'], answer: 'わ' },
          { id: 'L2-s3-t5', type: 'order', q: 'ならべて、{朝|あさ}のあいさつにしましょう。', answer: ['おはよう', 'ございます'] }
        ]
      },

      // ================= 大きい数字
      {
        id: 's4',
        title: '{大|おお}きい{数字|すうじ}（{百|ひゃく}・{千|せん}・{万|まん}）',
        subtitle: M('Big numbers (100, 1,000, 10,000)', '大数字（百、千、万）', '큰 숫자 (백·천·만)', 'Số lớn (trăm, nghìn, vạn)', 'ठूला अङ्क (सय, हजार, दस हजार)', 'Angka besar (ratus, ribu, puluh ribu)'),
        intro: [
          { text: '11は「じゅういち」、20は「にじゅう」です。{十|じゅう}の{位|くらい}と{一|いち}の{位|くらい}を{合|あ}わせます。', en: '11 is "juu-ichi", 20 is "ni-juu". Put the tens and the ones together.', zh: '11读“じゅういち”，20读“にじゅう”。把十位和个位合起来读。', ko: '11은 "じゅういち", 20은 "にじゅう"입니다. 십의 자리와 일의 자리를 합칩니다.', vi: '11 là "じゅういち", 20 là "にじゅう". Ghép hàng chục và hàng đơn vị lại.', ne: '११ लाई "じゅういち", २० लाई "にじゅう" भनिन्छ। दहाई र एकाइ जोडेर पढिन्छ।', id: '11 dibaca "じゅういち", 20 dibaca "にじゅう". Gabungkan puluhan dan satuan.' },
          { text: '{百|ひゃく}（100）・{千|せん}（1,000）・{万|まん}（10,000）で{大|おお}きい{数字|すうじ}を{言|い}います。', en: 'Use 百 (100), 千 (1,000) and 万 (10,000) for big numbers.', zh: '用百（100）、千（1,000）、万（10,000）来说大数字。', ko: '百(100)・千(1,000)・万(10,000)으로 큰 숫자를 말합니다.', vi: 'Dùng 百 (100), 千 (1.000) và 万 (10.000) để nói số lớn.', ne: 'ठूला अङ्कका लागि 百 (१००), 千 (१,०००) र 万 (१०,०००) प्रयोग हुन्छ।', id: 'Gunakan 百 (100), 千 (1.000), dan 万 (10.000) untuk angka besar.' },
          { text: '300・600・800、3,000・8,000は{音|おと}が{変|か}わります。', en: 'The sound changes in 300, 600, 800, 3,000 and 8,000.', zh: '300、600、800和3,000、8,000的发音会变化。', ko: '300・600・800, 3,000・8,000은 소리가 바뀝니다.', vi: 'Âm đọc thay đổi ở 300, 600, 800, 3.000 và 8.000.', ne: '३००, ६००, ८०० र ३,०००, ८,००० मा ध्वनि बदलिन्छ।', id: 'Bunyinya berubah pada 300, 600, 800, 3.000, dan 8.000.' },
          { text: '10,000は「いちまん」です。「{一|いち}」を{忘|わす}れないでください。', en: '10,000 is "ichi-man". Do not forget the "ichi".', zh: '10,000读“いちまん”，不要忘了“いち”。', ko: '10,000은 "いちまん"입니다. "いち"를 빠뜨리지 마세요.', vi: '10.000 là "いちまん". Đừng quên "いち".', ne: '१०,००० लाई "いちまん" भनिन्छ। "いち" नबिर्सनुहोस्।', id: '10.000 dibaca "いちまん". Jangan lupa "いち".' }
        ],
        items: [
          { jp: '十一', reading: 'じゅういち', meaning: M('eleven (11)', '十一（11）', '십일 (11)', 'mười một (11)', 'एघार (११)', 'sebelas (11)') },
          { jp: '二十', reading: 'にじゅう', meaning: M('twenty (20)', '二十（20）', '이십 (20)', 'hai mươi (20)', 'बीस (२०)', 'dua puluh (20)') },
          { jp: '四十', reading: 'よんじゅう', meaning: M('forty (40)', '四十（40）', '사십 (40)', 'bốn mươi (40)', 'चालीस (४०)', 'empat puluh (40)'), note: '「よんじゅう」がふつうです。七十は「ななじゅう」、九十は「きゅうじゅう」です。' },
          {
            jp: '百', speak: 'ひゃく、さんびゃく、ろっぴゃく、はっぴゃく', meaning: M('hundred (100)', '百（100）', '백 (100)', 'trăm (100)', 'सय (१००)', 'seratus (100)'),
            readings: [{ label: '100', value: 'ひゃく' }, { label: '300', value: 'さんびゃく' }, { label: '600', value: 'ろっぴゃく' }, { label: '800', value: 'はっぴゃく' }]
          },
          {
            jp: '千', speak: 'せん、さんぜん、はっせん', meaning: M('thousand (1,000)', '千（1,000）', '천 (1,000)', 'nghìn (1.000)', 'हजार (१,०००)', 'seribu (1.000)'),
            readings: [{ label: '1,000', value: 'せん' }, { label: '3,000', value: 'さんぜん' }, { label: '8,000', value: 'はっせん' }],
            note: '1,000は「いっせん」ではなく「せん」です。'
          },
          {
            jp: '万', speak: 'いちまん、じゅうまん', meaning: M('ten thousand (10,000)', '万（10,000）', '만 (10,000)', 'mười nghìn (10.000)', 'दस हजार (१०,०००)', 'sepuluh ribu (10.000)'),
            readings: [{ label: '10,000', value: 'いちまん' }, { label: '100,000', value: 'じゅうまん' }]
          },
          { jp: '1,500', reading: 'せんごひゃく', speak: 'せんごひゃく', meaning: M('one thousand five hundred', '一千五百', '천오백', 'một nghìn năm trăm', 'एक हजार पाँच सय', 'seribu lima ratus') },
          { jp: '25,000', reading: 'にまんごせん', speak: 'にまんごせん', meaning: M('twenty-five thousand', '两万五千', '이만 오천', 'hai mươi lăm nghìn', 'पच्चीस हजार', 'dua puluh lima ribu'), note: '「{万|まん}」の{数|かず}を{先|さき}に{言|い}います。' }
        ],
        practice: [
          { id: 'L2-s4-p1', type: 'choice', q: '「100」の{読|よ}み{方|かた}は？', choices: ['ひゃく', 'びゃく', 'ぴゃく', 'はく'], answer: 'ひゃく' },
          { id: 'L2-s4-p2', type: 'choice', q: '「600」の{読|よ}み{方|かた}は？', choices: ['ろっぴゃく', 'ろくひゃく', 'ろくびゃく', 'ろっひゃく'], answer: 'ろっぴゃく' },
          { id: 'L2-s4-p3', type: 'choice', q: '「40」の{読|よ}み{方|かた}は？', choices: ['よんじゅう', 'よじゅう', 'よっじゅう', 'よんひゃく'], answer: 'よんじゅう' }
        ],
        test: [
          { id: 'L2-s4-t1', type: 'choice', q: '「3,000」の{読|よ}み{方|かた}は？', choices: ['さんぜん', 'さんせん', 'みっせん', 'さんまん'], answer: 'さんぜん' },
          { id: 'L2-s4-t2', type: 'choice', q: '「800」の{読|よ}み{方|かた}は？', choices: ['はっぴゃく', 'はちひゃく', 'はちびゃく', 'やっぴゃく'], answer: 'はっぴゃく' },
          { id: 'L2-s4-t3', type: 'choice', q: '「8,000」の{読|よ}み{方|かた}は？', choices: ['はっせん', 'はちぜん', 'はっぜん', 'やっせん'], answer: 'はっせん' },
          { id: 'L2-s4-t4', type: 'choice', q: '「10,000」の{読|よ}み{方|かた}は？', choices: ['いちまん', 'じゅうせん', 'ひゃくまん', 'いっせん'], answer: 'いちまん' },
          { id: 'L2-s4-t5', type: 'choice', q: '「じゅうまん」はどれ？', speak: 'じゅうまん', choices: ['100,000', '10,000', '1,000,000', '1,000'], answer: '100,000' },
          { id: 'L2-s4-t6', type: 'choice', q: '「1,500」の{読|よ}み{方|かた}は？', choices: ['せんごひゃく', 'いちせんごひゃく', 'せんごびゃく', 'ひゃくごじゅう'], answer: 'せんごひゃく' },
          { id: 'L2-s4-t7', type: 'order', q: 'ならべて「35,800」の{読|よ}み{方|かた}にしましょう。', answer: ['さんまん', 'ごせん', 'はっぴゃく'] }
        ]
      },

      // ================= 時間と曜日
      {
        id: 's5',
        title: '{時間|じかん}と{曜日|ようび}',
        subtitle: M('Time and days of the week', '时间和星期', '시간과 요일', 'Giờ và thứ trong tuần', 'समय र हप्ताका दिन', 'Jam dan hari dalam seminggu'),
        intro: [
          { text: '「〜{時|じ}」は{何時|なんじ}、「〜{分|ふん}」は{何分|なんぷん}です。', en: '"~ji" is the hour and "~fun" is the minutes.', zh: '“～時（じ）”表示几点，“～分（ふん）”表示几分。', ko: '"~時(じ)"는 시, "~分(ふん)"은 분입니다.', vi: '"~時 (じ)" là giờ, "~分 (ふん)" là phút.', ne: '"~時 (じ)" भनेको बजे, "~分 (ふん)" भनेको मिनेट हो।', id: '"~時 (じ)" adalah jam, "~分 (ふん)" adalah menit.' },
          { text: '4{時|じ}は「よじ」、7{時|じ}は「しちじ」、9{時|じ}は「くじ」です。', en: '4:00 is "yo-ji", 7:00 is "shichi-ji", 9:00 is "ku-ji".', zh: '4点读“よじ”，7点读“しちじ”，9点读“くじ”。', ko: '4시는 "よじ", 7시는 "しちじ", 9시는 "くじ"입니다.', vi: '4 giờ là "よじ", 7 giờ là "しちじ", 9 giờ là "くじ".', ne: '४ बजे "よじ", ७ बजे "しちじ", ९ बजे "くじ" हो।', id: 'Jam 4 dibaca "よじ", jam 7 "しちじ", jam 9 "くじ".' },
          { text: '「{分|ふん}」は「ふん」と「ぷん」があります。（いっぷん・さんぷん・じゅっぷん）', en: 'Minutes are read "fun" or "pun" (ippun, sanpun, juppun).', zh: '“分”有“ふん”和“ぷん”两种读法（いっぷん、さんぷん、じゅっぷん）。', ko: '"分"은 "ふん"과 "ぷん"이 있습니다 (いっぷん・さんぷん・じゅっぷん).', vi: '"分" có hai cách đọc "ふん" và "ぷん" (いっぷん, さんぷん, じゅっぷん).', ne: '"分" लाई "ふん" वा "ぷん" पढिन्छ (いっぷん, さんぷん, じゅっぷん)।', id: '"分" dibaca "ふん" atau "ぷん" (いっぷん, さんぷん, じゅっぷん).' },
          { text: '「{半|はん}」は30{分|ぷん}のことです。', en: '"han" (半) means half past (30 minutes).', zh: '“半（はん）”就是30分。', ko: '"半(はん)"은 30분입니다.', vi: '"半 (はん)" nghĩa là 30 phút (rưỡi).', ne: '"半 (はん)" भनेको ३० मिनेट (साढे) हो।', id: '"半 (はん)" berarti setengah (30 menit).' }
        ],
        items: [
          {
            jp: '{何時|なんじ}', speak: 'なんじ、よじ、しちじ、くじ', meaning: M('what time', '几点', '몇 시', 'mấy giờ', 'कति बजे', 'jam berapa'),
            readings: [{ label: '4{時|じ}', value: 'よじ' }, { label: '7{時|じ}', value: 'しちじ' }, { label: '9{時|じ}', value: 'くじ' }],
            sentence: '{今|いま}、{何時|なんじ}ですか。'
          },
          {
            jp: '{何分|なんぷん}', speak: 'いっぷん、にふん、さんぷん、よんぷん、ごふん、ろっぷん、ななふん、はっぷん、きゅうふん、じゅっぷん', meaning: M('how many minutes', '几分', '몇 분', 'mấy phút', 'कति मिनेट', 'berapa menit'),
            readings: [
              { label: '1', value: 'いっぷん' }, { label: '2', value: 'にふん' }, { label: '3', value: 'さんぷん' }, { label: '4', value: 'よんぷん' }, { label: '5', value: 'ごふん' },
              { label: '6', value: 'ろっぷん' }, { label: '7', value: 'ななふん' }, { label: '8', value: 'はっぷん' }, { label: '9', value: 'きゅうふん' }, { label: '10', value: 'じゅっぷん' }
            ]
          },
          { jp: '{半|はん}', reading: 'はん', meaning: M('half past (:30)', '半（30分）', '반 (30분)', 'rưỡi (30 phút)', 'साढे (३० मिनेट)', 'setengah (lewat 30 menit)'), sentence: '{今|いま}、3{時半|じはん}です。' },
          { jp: '{午前|ごぜん}', reading: 'ごぜん', meaning: M('a.m. (morning)', '上午', '오전', 'buổi sáng (sáng)', 'बिहान (a.m.)', 'pagi (a.m.)'), sentence: '{午前|ごぜん}9{時|じ}に{行|い}きます。' },
          { jp: '{午後|ごご}', reading: 'ごご', meaning: M('p.m. (afternoon)', '下午', '오후', 'buổi chiều (chiều)', 'दिउँसो (p.m.)', 'siang/sore (p.m.)'), sentence: '{午後|ごご}2{時|じ}に{会|あ}いましょう。' },
          {
            jp: '{曜日|ようび}', speak: 'げつようび、かようび、すいようび、もくようび、きんようび、どようび、にちようび', meaning: M('day of the week', '星期', '요일', 'thứ trong tuần', 'बार (हप्ताको दिन)', 'hari (dalam seminggu)'),
            readings: [
              { label: '{月|げつ}', value: 'げつようび' }, { label: '{火|か}', value: 'かようび' }, { label: '{水|すい}', value: 'すいようび' }, { label: '{木|もく}', value: 'もくようび' },
              { label: '{金|きん}', value: 'きんようび' }, { label: '{土|ど}', value: 'どようび' }, { label: '{日|にち}', value: 'にちようび' }
            ],
            note: '{月|げつ}→{火|か}→{水|すい}→{木|もく}→{金|きん}→{土|ど}→{日|にち}の{順番|じゅんばん}です。'
          },
          { jp: '{今日|きょう}', reading: 'きょう', meaning: M('today', '今天', '오늘', 'hôm nay', 'आज', 'hari ini'), sentence: '{今日|きょう}は{水曜日|すいようび}です。' },
          { jp: '{明日|あした}', reading: 'あした', meaning: M('tomorrow', '明天', '내일', 'ngày mai', 'भोलि', 'besok'), sentence: '{明日|あした}は{休|やす}みです。' },
          { jp: '{昨日|きのう}', reading: 'きのう', meaning: M('yesterday', '昨天', '어제', 'hôm qua', 'हिजो', 'kemarin') }
        ],
        practice: [
          { id: 'L2-s5-p1', type: 'choice', q: '「7時」の{読|よ}み{方|かた}は？', choices: ['しちじ', 'なのじ', 'しじ', 'ななつじ'], answer: 'しちじ' },
          { id: 'L2-s5-p2', type: 'choice', q: '「3分」の{読|よ}み{方|かた}は？', choices: ['さんぷん', 'さんふん', 'みっぷん', 'さんぶん'], answer: 'さんぷん' },
          { id: 'L2-s5-p3', type: 'reply', speaker: '{友|とも}だち', context: '{今|いま}、{何時|なんじ}ですか。', q: '🕗 8:00 です。{正|ただ}しい{答|こた}えは？', choices: ['はちじです。', 'やっつじです。', 'はっじです。', 'はちふんです。'], answer: 'はちじです。' },
          { id: 'L2-s5-p4', type: 'choice', q: '{土曜日|どようび}の{次|つぎ}は？', choices: ['{日曜日|にちようび}', '{月曜日|げつようび}', '{金曜日|きんようび}', '{木曜日|もくようび}'], answer: '{日曜日|にちようび}' }
        ],
        test: [
          { id: 'L2-s5-t1', type: 'choice', q: '「6分」の{読|よ}み{方|かた}は？', choices: ['ろっぷん', 'ろくふん', 'ろくぷん', 'むっぷん'], answer: 'ろっぷん' },
          { id: 'L2-s5-t2', type: 'choice', q: '「10分」の{読|よ}み{方|かた}は？', choices: ['じゅっぷん', 'じゅうふん', 'とおふん', 'じゅっふん'], answer: 'じゅっぷん' },
          { id: 'L2-s5-t3', type: 'choice', q: '「4時半」の{読|よ}み{方|かた}は？', choices: ['よじはん', 'よんじはん', 'しじはん', 'よっじはん'], answer: 'よじはん' },
          { id: 'L2-s5-t4', type: 'choice', q: '「午後」の{読|よ}み{方|かた}は？', choices: ['ごご', 'ごぜん', 'ごこ', 'ごうご'], answer: 'ごご' },
          { id: 'L2-s5-t5', type: 'choice', q: '{今日|きょう}は{月曜日|げつようび}です。{明日|あした}は{何曜日|なんようび}ですか。', choices: ['{火曜日|かようび}', '{水曜日|すいようび}', '{日曜日|にちようび}', '{木曜日|もくようび}'], answer: '{火曜日|かようび}' },
          { id: 'L2-s5-t6', type: 'fill', q: '{今|いま}、2{時|じ}＿＿です。（2:30）', choices: ['はん', 'ふん', 'ごぜん', 'ようび'], answer: 'はん' },
          { id: 'L2-s5-t7', type: 'choice', q: '「9分」の{読|よ}み{方|かた}は？', choices: ['きゅうふん', 'くふん', 'きゅうぷん', 'くぷん'], answer: 'きゅうふん' },
          { id: 'L2-s5-t8', type: 'order', q: 'ならべて「{午前|ごぜん}9{時|じ}5{分|ふん}」にしましょう。', answer: ['ごぜん', 'くじ', 'ごふん'] }
        ]
      },

      // ================= 日付・時間・人数・値段
      {
        id: 's2',
        title: '{日付|ひづけ}・{時間|じかん}・{人数|にんずう}・{値段|ねだん}',
        subtitle: M('Dates, time, people, and prices', '日期、时间、人数、价格', '날짜·시간·인원수·가격', 'Ngày tháng, giờ, số người và giá tiền', 'मिति, समय, मानिसको संख्या र मूल्य', 'Tanggal, jam, jumlah orang, dan harga'),
        intro: [
          { text: '{場面|ばめん}によって、{数字|すうじ}の{読|よ}み{方|かた}が{変|か}わります。', en: 'Number readings change by situation.', zh: '数字的读法会因场合而变化。', ko: '상황에 따라 숫자 읽는 법이 바뀝니다.', vi: 'Cách đọc số thay đổi theo tình huống.', ne: 'परिस्थितिअनुसार अङ्क पढ्ने तरिका फरक हुन्छ।', id: 'Cara baca angka berubah sesuai situasi.' },
          { text: '{日付|ひづけ}・{時間|じかん}・{人数|にんずう}には、{特別|とくべつ}な{読|よ}み{方|かた}があります。', en: 'Dates, times, and people counts have special readings.', zh: '日期、时间、人数有特殊的读法。', ko: '날짜·시간·인원수에는 특별한 읽는 법이 있습니다.', vi: 'Ngày, giờ và số người có cách đọc đặc biệt.', ne: 'मिति, समय र मानिसको संख्याका विशेष पढाइ छन्।', id: 'Tanggal, jam, dan jumlah orang punya cara baca khusus.' }
        ],
        items: [
          { jp: '{一日|ついたち}', reading: 'ついたち', meaning: M('the 1st (day of the month)', '一号（每月第一天）', '1일 (그달의 첫날)', 'ngày mùng 1', 'महिनाको पहिलो दिन (१ गते)', 'tanggal 1'), note: '「いちにち」は「1{日間|にちかん}（one day）」の{意味|いみ}です。' },
          { jp: '{二日|ふつか}', reading: 'ふつか', meaning: M('the 2nd', '二号', '2일', 'ngày mùng 2', '२ गते', 'tanggal 2') },
          { jp: '{八日|ようか}', reading: 'ようか', meaning: M('the 8th', '八号', '8일', 'ngày mùng 8', '८ गते', 'tanggal 8') },
          { jp: '{二十日|はつか}', reading: 'はつか', meaning: M('the 20th', '二十号', '20일', 'ngày 20', '२० गते', 'tanggal 20') },
          { jp: '{四時|よじ}', reading: 'よじ', meaning: M("4 o'clock", '四点', '4시', '4 giờ', '४ बजे', 'jam 4'), note: '「よんじ」ではありません。' },
          { jp: '{九時|くじ}', reading: 'くじ', meaning: M("9 o'clock", '九点', '9시', '9 giờ', '९ बजे', 'jam 9') },
          { jp: '{一人|ひとり}', reading: 'ひとり', meaning: M('one person', '一个人', '한 명', 'một người', 'एक जना', 'satu orang') },
          { jp: '{二人|ふたり}', reading: 'ふたり', meaning: M('two people', '两个人', '두 명', 'hai người', 'दुई जना', 'dua orang'), note: '3{人|にん}からは「さんにん」「よにん」です。' },
          { jp: '{三百円|さんびゃくえん}', reading: 'さんびゃくえん', meaning: M('300 yen', '300日元', '300엔', '300 yên', '३०० येन', '300 yen'), note: '{六百|ろっぴゃく}・{八百|はっぴゃく}も{音|おと}が{変|か}わります。' },
          { jp: '{月曜日|げつようび}', reading: 'げつようび', meaning: M('Monday', '星期一', '월요일', 'thứ Hai', 'सोमबार', 'Senin'), note: '{月|げつ}・{火|か}・{水|すい}・{木|もく}・{金|きん}・{土|ど}・{日|にち}' }
        ],
        practice: [
          { id: 'L2-s2-p1', type: 'choice', q: '「8日」の{読|よ}み{方|かた}は？', choices: ['ようか', 'はちにち', 'やっか', 'はつか'], answer: 'ようか' },
          { id: 'L2-s2-p2', type: 'choice', q: '「4時」の{読|よ}み{方|かた}は？', choices: ['よじ', 'よんじ', 'しじ', 'よっじ'], answer: 'よじ' },
          { id: 'L2-s2-p3', type: 'reply', speaker: '{店員|てんいん}', context: '{何名様|なんめいさま}ですか。', q: '2人です。{正|ただ}しい{答|こた}えは？', choices: ['ふたりです。', 'ににんです。', 'ふたつです。', 'にじです。'], answer: 'ふたりです。' }
        ],
        test: [
          { id: 'L2-s2-t1', type: 'choice', q: '{月|つき}の{最初|さいしょ}の{日|ひ}「1日」の{読|よ}み{方|かた}は？', choices: ['ついたち', 'いちにち', 'ひとひ', 'いちび'], answer: 'ついたち' },
          { id: 'L2-s2-t2', type: 'choice', q: '「20日」の{読|よ}み{方|かた}は？', choices: ['はつか', 'にじゅうにち', 'はたち', 'ふつか'], answer: 'はつか', explain: '「{20日|はつか}」は{日付|ひづけ}、「{20歳|はたち}」は{年齢|ねんれい}です。',
            explainTranslations: {
              en: "20日 is はつか. はたち means 20 years old.",
              zh: "「20日」读作「はつか」。「はたち」是20岁。",
              ko: "20일은 はつか, 스무 살은 はたち예요.",
              vi: "Ngày 20 đọc là はつか. はたち là 20 tuổi.",
              ne: "महिनाको २० गतेलाई はつか र २० वर्षको उमेरलाई はたち भनिन्छ।",
              id: "Tanggal 20 dibaca はつか. はたち berarti berusia 20 tahun."
            } },
          { id: 'L2-s2-t3', type: 'choice', q: '「300円」の{読|よ}み{方|かた}は？', choices: ['さんびゃくえん', 'さんひゃくえん', 'さんぴゃくえん', 'みっつえん'], answer: 'さんびゃくえん' },
          { id: 'L2-s2-t4', type: 'choice', q: '「9時」の{読|よ}み{方|かた}は？', choices: ['くじ', 'きゅうじ', 'ここのじ', 'くうじ'], answer: 'くじ' },
          { id: 'L2-s2-t5', type: 'choice', q: '{火曜日|かようび}の{次|つぎ}は？', choices: ['{水曜日|すいようび}', '{木曜日|もくようび}', '{月曜日|げつようび}', '{金曜日|きんようび}'], answer: '{水曜日|すいようび}' }
        ]
      },

      // ================= 助数詞
      {
        id: 's6',
        title: '{物|もの}の{数|かぞ}え{方|かた}（〜まい・〜ほん・〜こ・〜にん）',
        subtitle: M('Counters (mai, hon, ko, nin…)', '量词（枚、本、个、人…）', '조수사 (장·자루·개·명…)', 'Lượng từ (mai, hon, ko, nin…)', 'गन्ने शब्द (mai, hon, ko, nin…)', 'Kata bantu bilangan (mai, hon, ko, nin…)'),
        intro: [
          { text: '{物|もの}を{数|かぞ}えるとき、{数字|すうじ}のあとに「{助数詞|じょすうし}」をつけます。', en: 'When counting things, add a counter after the number.', zh: '数东西时，要在数字后面加上量词。', ko: '물건을 셀 때 숫자 뒤에 "조수사"를 붙입니다.', vi: 'Khi đếm đồ vật, thêm lượng từ sau con số.', ne: 'चीज गन्दा अङ्कपछि गन्ने शब्द (counter) जोडिन्छ।', id: 'Saat menghitung benda, tambahkan kata bantu bilangan setelah angka.' },
          { text: '{物|もの}の{形|かたち}や{種類|しゅるい}で、{助数詞|じょすうし}が{変|か}わります。', en: 'The counter changes with the shape or type of the thing.', zh: '量词会根据东西的形状和种类而变化。', ko: '물건의 모양이나 종류에 따라 조수사가 바뀝니다.', vi: 'Lượng từ thay đổi theo hình dạng hoặc loại đồ vật.', ne: 'चीजको आकार वा प्रकारअनुसार गन्ने शब्द फरक हुन्छ।', id: 'Kata bantu bilangan berubah sesuai bentuk atau jenis benda.' },
          { text: '1・3・6・8・10のとき、{音|おと}が{変|か}わることがあります。（いっぽん・さんぼん・ろっぽん）', en: 'With 1, 3, 6, 8 and 10, the sound often changes (ippon, sanbon, roppon).', zh: '1、3、6、8、10时，发音常会变化（いっぽん、さんぼん、ろっぽん）。', ko: '1・3・6・8・10일 때 소리가 바뀌기도 합니다 (いっぽん・さんぼん・ろっぽん).', vi: 'Với 1, 3, 6, 8, 10, âm đọc thường thay đổi (いっぽん, さんぼん, ろっぽん).', ne: '१, ३, ६, ८, १० मा ध्वनि प्रायः बदलिन्छ (いっぽん, さんぼん, ろっぽん)।', id: 'Pada 1, 3, 6, 8, dan 10, bunyinya sering berubah (いっぽん, さんぼん, ろっぽん).' }
        ],
        items: [
          {
            jp: '〜{枚|まい}', speak: 'いちまい、にまい、さんまい', meaning: M('counter for flat things (paper, tickets, shirts)', '平薄物品的量词（纸、票、衬衫）', '얇고 평평한 것 (종이·표·셔츠)', 'lượng từ cho vật mỏng, phẳng (giấy, vé, áo)', 'चेप्टा चीज गन्ने शब्द (कागज, टिकट, सर्ट)', 'untuk benda tipis dan datar (kertas, tiket, baju)'),
            readings: [{ label: '1{枚|まい}', value: 'いちまい' }, { label: '2{枚|まい}', value: 'にまい' }, { label: '3{枚|まい}', value: 'さんまい' }],
            sentence: 'きっぷを2{枚|まい}ください。'
          },
          {
            jp: '〜{本|ほん}', speak: 'いっぽん、にほん、さんぼん、ろっぽん、はっぽん、じゅっぽん', meaning: M('counter for long, thin things (pens, bottles, umbrellas)', '细长物品的量词（笔、瓶子、伞）', '가늘고 긴 것 (펜·병·우산)', 'lượng từ cho vật dài, mảnh (bút, chai, ô)', 'लामो र पातलो चीज गन्ने शब्द (कलम, बोतल, छाता)', 'untuk benda panjang dan ramping (pena, botol, payung)'),
            readings: [{ label: '1{本|ぽん}', value: 'いっぽん' }, { label: '2{本|ほん}', value: 'にほん' }, { label: '3{本|ぼん}', value: 'さんぼん' }, { label: '6{本|ぽん}', value: 'ろっぽん' }, { label: '8{本|ぽん}', value: 'はっぽん' }, { label: '10{本|ぽん}', value: 'じゅっぽん' }],
            sentence: 'ペンが3{本|ぼん}あります。'
          },
          {
            jp: '〜{個|こ}', speak: 'いっこ、にこ、さんこ、ろっこ、はっこ、じゅっこ', meaning: M('counter for small things (eggs, apples)', '小物品的量词（鸡蛋、苹果）', '작은 물건 (달걀·사과)', 'lượng từ cho vật nhỏ (trứng, táo)', 'साना चीज गन्ने शब्द (अण्डा, स्याउ)', 'untuk benda kecil (telur, apel)'),
            readings: [{ label: '1{個|こ}', value: 'いっこ' }, { label: '2{個|こ}', value: 'にこ' }, { label: '6{個|こ}', value: 'ろっこ' }, { label: '8{個|こ}', value: 'はっこ' }, { label: '10{個|こ}', value: 'じゅっこ' }],
            sentence: 'たまごを6{個|こ}{買|か}います。'
          },
          {
            jp: '〜{人|にん}', speak: 'ひとり、ふたり、さんにん、よにん、ななにん', meaning: M('counter for people', '人数的量词', '사람 수 (명)', 'lượng từ đếm người', 'मानिस गन्ने शब्द (जना)', 'untuk menghitung orang'),
            readings: [{ label: '{1人|ひとり}', value: 'ひとり' }, { label: '{2人|ふたり}', value: 'ふたり' }, { label: '3{人|にん}', value: 'さんにん' }, { label: '4{人|にん}', value: 'よにん' }, { label: '7{人|にん}', value: 'ななにん・しちにん' }]
          },
          {
            jp: '〜{杯|はい}', speak: 'いっぱい、にはい、さんばい', meaning: M('counter for cups, glasses and bowls', '杯、碗的量词', '잔·그릇', 'lượng từ cho cốc, chén, bát', 'कप, गिलास र कचौरा गन्ने शब्द', 'untuk cangkir, gelas, dan mangkuk'),
            readings: [{ label: '1{杯|ぱい}', value: 'いっぱい' }, { label: '2{杯|はい}', value: 'にはい' }, { label: '3{杯|ばい}', value: 'さんばい' }],
            sentence: 'コーヒーを1{杯|ぱい}ください。'
          },
          {
            jp: '〜{台|だい}', speak: 'いちだい、にだい', meaning: M('counter for machines and vehicles', '机器、车辆的量词', '기계·차 (대)', 'lượng từ cho máy móc, xe cộ', 'मेसिन र सवारी गन्ने शब्द', 'untuk mesin dan kendaraan'),
            readings: [{ label: '1{台|だい}', value: 'いちだい' }, { label: '2{台|だい}', value: 'にだい' }],
            sentence: 'くるまが2{台|だい}あります。'
          },
          {
            jp: '〜{冊|さつ}', speak: 'いっさつ、にさつ、さんさつ、はっさつ', meaning: M('counter for books and notebooks', '书、本子的量词', '책·공책 (권)', 'lượng từ cho sách, vở', 'किताब र कापी गन्ने शब्द', 'untuk buku dan buku tulis'),
            readings: [{ label: '1{冊|さつ}', value: 'いっさつ' }, { label: '3{冊|さつ}', value: 'さんさつ' }, { label: '8{冊|さつ}', value: 'はっさつ' }]
          },
          { jp: 'いくつ', reading: 'いくつ', meaning: M('how many (general)', '几个（通用）', '몇 개 (일반)', 'bao nhiêu cái (chung)', 'कति वटा (सामान्य)', 'berapa (umum)'), note: '{助数詞|じょすうし}がわからないときは「ひとつ、ふたつ…」が{便利|べんり}です。' }
        ],
        practice: [
          { id: 'L2-s6-p1', type: 'picture', image: '✏️✏️✏️', imageLabel: 'three pencils', q: 'えんぴつは{何本|なんぼん}ですか。', choices: ['さんぼん', 'さんほん', 'さんぽん', 'みっぽん'], answer: 'さんぼん' },
          { id: 'L2-s6-p2', type: 'picture', image: '🎫🎫', imageLabel: 'two tickets', q: 'きっぷは{何枚|なんまい}ですか。', choices: ['にまい', 'にほん', 'にこ', 'ふたり'], answer: 'にまい' },
          { id: 'L2-s6-p3', type: 'choice', q: '「1本」の{読|よ}み{方|かた}は？', choices: ['いっぽん', 'いちほん', 'いちぽん', 'いっほん'], answer: 'いっぽん' },
          { id: 'L2-s6-p4', type: 'picture', image: '🧑🧑🧑', imageLabel: 'three people', q: '{何人|なんにん}ですか。', choices: ['さんにん', 'みにん', 'さんり', 'みったり'], answer: 'さんにん' }
        ],
        test: [
          { id: 'L2-s6-t1', type: 'picture', image: '🥚🥚🥚🥚🥚🥚', imageLabel: 'six eggs', q: 'たまごは{何個|なんこ}ですか。', choices: ['ろっこ', 'ろくこ', 'むっこ', 'ろっぽん'], answer: 'ろっこ' },
          { id: 'L2-s6-t2', type: 'choice', q: '「8本」の{読|よ}み{方|かた}は？', choices: ['はっぽん', 'はちほん', 'はちぼん', 'やっぽん'], answer: 'はっぽん' },
          { id: 'L2-s6-t3', type: 'fill', q: 'Tシャツを ＿＿ {買|か}いました。（2）', choices: ['2{枚|まい}', '2{本|ほん}', '2{台|だい}', '2{冊|さつ}'], answer: '2{枚|まい}', explain: 'シャツは{薄|うす}い{物|もの}なので「{枚|まい}」です。',
            explainTranslations: {
              en: "Count shirts with 枚 (まい), the counter for flat items.",
              zh: "衬衫用表示薄而扁平物品的量词「枚（まい）」来数。",
              ko: "셔츠는 얇고 납작한 물건을 세는 枚(まい)로 세요.",
              vi: "Đếm áo sơ mi bằng 枚 (まい), lượng từ cho vật mỏng và phẳng.",
              ne: "सर्ट गन्न पातला र चेप्टा वस्तुका लागि प्रयोग हुने 枚 (まい) लगाइन्छ।",
              id: "Kemeja dihitung dengan 枚 (まい), kata bantu bilangan untuk benda tipis dan datar."
            } },
          { id: 'L2-s6-t4', type: 'fill', q: 'ほんを ＿＿ {読|よ}みました。（3）', choices: ['3{冊|さつ}', '3{枚|まい}', '3{本|ぼん}', '3{人|にん}'], answer: '3{冊|さつ}' },
          { id: 'L2-s6-t5', type: 'choice', q: '「{家族|かぞく}は4人です」の「4人」の{読|よ}み{方|かた}は？', choices: ['よにん', 'よにち', 'よんじん', 'よっにん'], answer: 'よにん' },
          { id: 'L2-s6-t6', type: 'reply', speaker: '{店員|てんいん}', context: 'ご{注文|ちゅうもん}は？', q: 'コーヒーを2つ{頼|たの}みます。{正|ただ}しい{答|こた}えは？', choices: ['コーヒーを2{杯|はい}ください。', 'コーヒーを2{枚|まい}ください。', 'コーヒーを{2人|ふたり}ください。', 'コーヒーを2{冊|さつ}ください。'], answer: 'コーヒーを2{杯|はい}ください。' },
          { id: 'L2-s6-t7', type: 'picture', image: '🚗🚗', imageLabel: 'two cars', q: 'くるまは{何台|なんだい}ですか。', choices: ['にだい', 'にまい', 'にほん', 'ふたり'], answer: 'にだい' },
          { id: 'L2-s6-t8', type: 'choice', q: '「3杯」の{読|よ}み{方|かた}は？', choices: ['さんばい', 'さんはい', 'さんぱい', 'みっぱい'], answer: 'さんばい' }
        ]
      },

      // ================= お金と買い物
      {
        id: 's7',
        title: 'お{金|かね}と{買|か}い{物|もの}の{数字|すうじ}',
        subtitle: M('Money and shopping', '钱和购物', '돈과 쇼핑', 'Tiền và mua sắm', 'पैसा र किनमेल', 'Uang dan belanja'),
        intro: [
          { text: '{値段|ねだん}は「〜{円|えん}」で{言|い}います。', en: 'Prices are said with "~en" (yen).', zh: '价格用“～円（えん）”来说。', ko: '가격은 "~円(えん)"으로 말합니다.', vi: 'Giá tiền nói bằng "~円 (えん)".', ne: 'मूल्य "~円 (えん)" (येन) मा भनिन्छ।', id: 'Harga disebut dengan "~円 (えん)" (yen).' },
          { text: '「いくらですか」で{値段|ねだん}を{聞|き}きます。', en: 'Ask the price with "ikura desu ka".', zh: '用“いくらですか”问价格。', ko: '"いくらですか"로 가격을 묻습니다.', vi: 'Hỏi giá bằng câu "いくらですか".', ne: '"いくらですか" भनेर मूल्य सोधिन्छ।', id: 'Tanyakan harga dengan "いくらですか".' },
          { text: '4{円|えん}は「よえん」と{読|よ}みます。', en: '4 yen is read “yo-en”.', zh: '4日元读作“よえん”。', ko: '4엔은 “よえん”이라고 읽습니다.', vi: '4 yên đọc là “yo-en”.', ne: '४ येनलाई “यो-एन” भनेर पढिन्छ।', id: '4 yen dibaca “yo-en”.' }
        ],
        items: [
          {
            jp: '{円|えん}', speak: 'いちえん、よえん、じゅうえん、ひゃくえん', meaning: M('yen (Japanese money)', '日元', '엔 (일본 돈)', 'yên (tiền Nhật)', 'येन (जापानी मुद्रा)', 'yen (uang Jepang)'),
            readings: [{ label: '1{円|えん}', value: 'いちえん' }, { label: '4{円|えん}', value: 'よえん' }, { label: '10{円|えん}', value: 'じゅうえん' }, { label: '100{円|えん}', value: 'ひゃくえん' }]
          },
          { jp: 'いくらですか', reading: 'ikura desu ka', meaning: M('How much is it?', '多少钱？', '얼마예요?', 'Bao nhiêu tiền?', 'कति हो?', 'Berapa harganya?'), sentence: 'このパンはいくらですか。' },
          { jp: '{五百円|ごひゃくえん}', reading: 'ごひゃくえん', meaning: M('500 yen', '500日元', '500엔', '500 yên', '५०० येन', '500 yen'), note: 'コインは1・5・10・50・100・500{円|えん}です。' },
          { jp: '{千円|せんえん}', reading: 'せんえん', meaning: M('1,000 yen', '1,000日元', '1,000엔', '1.000 yên', '१,००० येन', '1.000 yen'), note: 'お{札|さつ}は{千円|せんえん}・{五千円|ごせんえん}・{一万円|いちまんえん}がよく{使|つか}われます。' },
          { jp: '{一万円|いちまんえん}', reading: 'いちまんえん', meaning: M('10,000 yen', '10,000日元', '10,000엔', '10.000 yên', '१०,००० येन', '10.000 yen') },
          { jp: '{全部|ぜんぶ}で', reading: 'ぜんぶで', meaning: M('in total', '一共', '전부 해서', 'tổng cộng', 'जम्मा', 'semuanya; total'), sentence: '{全部|ぜんぶ}で1,280{円|えん}です。' },
          { jp: '{税込|ぜいこ}み', reading: 'ぜいこみ', meaning: M('tax included', '含税', '세금 포함', 'đã bao gồm thuế', 'कर समावेश', 'sudah termasuk pajak'), note: '{値段|ねだん}に{税金|ぜいきん}が{入|はい}っています。' },
          { jp: 'お{釣|つ}り', reading: 'おつり', meaning: M('change (money back)', '找的零钱', '거스름돈', 'tiền thừa (tiền thối)', 'फिर्ता पैसा', 'uang kembalian'), sentence: 'お{釣|つ}りは120{円|えん}です。' },
          { jp: 'レシート', reading: 'reshīto', meaning: M('receipt', '收据；小票', '영수증', 'hóa đơn', 'रसिद', 'struk') },
          { jp: 'これをください', reading: 'kore o kudasai', meaning: M("I'll take this, please.", '请给我这个。', '이거 주세요.', 'Cho tôi cái này.', 'यो दिनुहोस्।', 'Saya mau yang ini.') }
        ],
        practice: [
          { id: 'L2-s7-p1', type: 'choice', q: '「4円」の{読|よ}み{方|かた}は？', choices: ['よえん', 'よねん', 'しえん', 'よっえん'], answer: 'よえん' },
          { id: 'L2-s7-p2', type: 'choice', q: '「1,000円」の{読|よ}み{方|かた}は？', choices: ['せんえん', 'いっせんえん', 'ひゃくえん', 'いちまんえん'], answer: 'せんえん' },
          { id: 'L2-s7-p3', type: 'reply', context: 'お{店|みせ}で{値段|ねだん}を{聞|き}きたいです。', q: '{何|なん}と{言|い}いますか。', choices: ['いくらですか。', '{何時|なんじ}ですか。', 'いくつですか。', '{何人|なんにん}ですか。'], answer: 'いくらですか。' }
        ],
        test: [
          { id: 'L2-s7-t1', type: 'choice', q: '「680円」の{読|よ}み{方|かた}は？', choices: ['ろっぴゃくはちじゅうえん', 'ろくひゃくはちじゅうえん', 'ろくびゃくはちじゅうえん', 'ろっぴゃくやじゅうえん'], answer: 'ろっぴゃくはちじゅうえん' },
          { id: 'L2-s7-t2', type: 'choice', q: '「3,400円」の{読|よ}み{方|かた}は？', choices: ['さんぜんよんひゃくえん', 'さんせんよんひゃくえん', 'さんぜんよひゃくえん', 'さんぜんしひゃくえん'], answer: 'さんぜんよんひゃくえん' },
          { id: 'L2-s7-t3', type: 'choice', q: '「10,000円」の{読|よ}み{方|かた}は？', choices: ['いちまんえん', 'じゅうせんえん', 'ひゃくまんえん', 'いっせんえん'], answer: 'いちまんえん' },
          { id: 'L2-s7-t4', type: 'reply', speaker: '{店員|てんいん}', context: '{全部|ぜんぶ}で850{円|えん}です。', q: '1,000{円|えん}を{出|だ}しました。お{釣|つ}りはいくらですか。', choices: ['150{円|えん}', '250{円|えん}', '50{円|えん}', '1,850{円|えん}'], answer: '150{円|えん}' },
          { id: 'L2-s7-t5', type: 'reply', context: 'お{店|みせ}で{欲|ほ}しい{物|もの}を{見|み}つけました。', q: 'それを{買|か}います。{店員|てんいん}さんに{何|なん}と{言|い}いますか。', choices: ['これをください。', 'これはいくつですか。', 'いただきます。', 'ごちそうさまでした。'], answer: 'これをください。' },
          { id: 'L2-s7-t6', type: 'choice', q: '「{税込|ぜいこ}み」はどういう{意味|いみ}ですか。', choices: ['{税金|ぜいきん}が{入|はい}っている', '{税金|ぜいきん}が{入|はい}っていない', 'お{釣|つ}りがない', '{安|やす}くなっている'], answer: '{税金|ぜいきん}が{入|はい}っている' },
          { id: 'L2-s7-t7', type: 'order', q: 'ならべて「2,980{円|えん}」の{読|よ}み{方|かた}にしましょう。', answer: ['にせん', 'きゅうひゃく', 'はちじゅう', 'えん'] }
        ]
      },

      // ================= 日付の特別な読み方（復習）
      {
        id: 's8',
        title: '{日付|ひづけ}の{特別|とくべつ}な{読|よ}み{方|かた}',
        subtitle: M('Special date readings (review)', '日期的特殊读法（复习）', '날짜의 특별한 읽기 (복습)', 'Cách đọc ngày đặc biệt (ôn tập)', 'मितिका विशेष पढाइ (पुनरावृत्ति)', 'Cara baca tanggal khusus (ulasan)'),
        intro: [
          { text: '{日付|ひづけ}の1〜10は、{特別|とくべつ}な{読|よ}み{方|かた}です。（ついたち、ふつか……とおか）', en: 'Days 1–10 of the month have special readings (tsuitachi, futsuka … tooka).', zh: '日期的1号到10号有特殊读法（ついたち、ふつか……とおか）。', ko: '날짜 1일~10일은 특별하게 읽습니다 (ついたち, ふつか … とおか).', vi: 'Ngày 1 đến 10 trong tháng có cách đọc đặc biệt (ついたち, ふつか … とおか).', ne: 'महिनाको १ देखि १० गतेसम्मका विशेष पढाइ छन् (ついたち, ふつか … とおか)।', id: 'Tanggal 1–10 punya cara baca khusus (ついたち, ふつか … とおか).' },
          { text: '14・20・24も{特別|とくべつ}です。ほかは「〜にち」です。', en: 'The 14th, 20th and 24th are special too. Others are "~nichi".', zh: '14号、20号、24号也很特殊，其他的读“～にち”。', ko: '14일・20일・24일도 특별합니다. 나머지는 "~にち"입니다.', vi: 'Ngày 14, 20, 24 cũng đặc biệt. Các ngày khác đọc là "~にち".', ne: '१४, २० र २४ गते पनि विशेष छन्। अरू "~にち" हुन्।', id: 'Tanggal 14, 20, dan 24 juga khusus. Yang lain dibaca "~にち".' },
          { text: '4{月|がつ}は「しがつ」、7{月|がつ}は「しちがつ」、9{月|がつ}は「くがつ」です。', en: 'April is "shi-gatsu", July "shichi-gatsu", September "ku-gatsu".', zh: '4月读“しがつ”，7月读“しちがつ”，9月读“くがつ”。', ko: '4월은 "しがつ", 7월은 "しちがつ", 9월은 "くがつ"입니다.', vi: 'Tháng 4 là "しがつ", tháng 7 "しちがつ", tháng 9 "くがつ".', ne: 'अप्रिल "しがつ", जुलाई "しちがつ", सेप्टेम्बर "くがつ" हो।', id: 'April "しがつ", Juli "しちがつ", September "くがつ".' }
        ],
        items: [
          {
            jp: 'ついたち〜いつか', speak: 'ついたち、ふつか、みっか、よっか、いつか', meaning: M('the 1st – 5th', '1号～5号', '1일~5일', 'ngày 1 – 5', '१ – ५ गते', 'tanggal 1–5'),
            readings: [{ label: '1', value: 'ついたち' }, { label: '2', value: 'ふつか' }, { label: '3', value: 'みっか' }, { label: '4', value: 'よっか' }, { label: '5', value: 'いつか' }]
          },
          {
            jp: 'むいか〜とおか', speak: 'むいか、なのか、ようか、ここのか、とおか', meaning: M('the 6th – 10th', '6号～10号', '6일~10일', 'ngày 6 – 10', '६ – १० गते', 'tanggal 6–10'),
            readings: [{ label: '6', value: 'むいか' }, { label: '7', value: 'なのか' }, { label: '8', value: 'ようか' }, { label: '9', value: 'ここのか' }, { label: '10', value: 'とおか' }]
          },
          { jp: '{十一日|じゅういちにち}', reading: 'じゅういちにち', meaning: M('the 11th', '十一号', '11일', 'ngày 11', '११ गते', 'tanggal 11'), note: '11{日|にち}からは、ふつう「〜にち」です。' },
          { jp: '{十四日|じゅうよっか}', reading: 'じゅうよっか', meaning: M('the 14th', '十四号', '14일', 'ngày 14', '१४ गते', 'tanggal 14') },
          { jp: '{二十日|はつか}', reading: 'はつか', meaning: M('the 20th', '二十号', '20일', 'ngày 20', '२० गते', 'tanggal 20') },
          { jp: '{二十四日|にじゅうよっか}', reading: 'にじゅうよっか', meaning: M('the 24th', '二十四号', '24일', 'ngày 24', '२४ गते', 'tanggal 24') },
          { jp: '{四月|しがつ}', reading: 'しがつ', meaning: M('April', '四月', '4월', 'tháng Tư', 'अप्रिल (चौथो महिना)', 'April'), note: '「よんがつ」ではありません。' },
          { jp: '{七月|しちがつ}', reading: 'しちがつ', meaning: M('July', '七月', '7월', 'tháng Bảy', 'जुलाई (सातौँ महिना)', 'Juli') },
          { jp: '{九月|くがつ}', reading: 'くがつ', meaning: M('September', '九月', '9월', 'tháng Chín', 'सेप्टेम्बर (नवौँ महिना)', 'September') },
          { jp: '{何月何日|なんがつなんにち}', reading: 'なんがつなんにち', meaning: M('what date', '几月几号', '몇 월 며칠', 'ngày mấy tháng mấy', 'कुन महिनाको कति गते', 'tanggal berapa'), sentence: '{誕生日|たんじょうび}は{何月何日|なんがつなんにち}ですか。' }
        ],
        practice: [
          { id: 'L2-s8-p1', type: 'choice', q: '「3日」の{読|よ}み{方|かた}は？', choices: ['みっか', 'さんにち', 'みつか', 'みっにち'], answer: 'みっか' },
          { id: 'L2-s8-p2', type: 'choice', q: '「4月」の{読|よ}み{方|かた}は？', choices: ['しがつ', 'よんがつ', 'よがつ', 'よっかつ'], answer: 'しがつ' },
          { id: 'L2-s8-p3', type: 'choice', q: '「10日」の{読|よ}み{方|かた}は？', choices: ['とおか', 'じゅうにち', 'とおにち', 'じゅっか'], answer: 'とおか' }
        ],
        test: [
          { id: 'L2-s8-t1', type: 'choice', q: '「5日」の{読|よ}み{方|かた}は？', choices: ['いつか', 'ごにち', 'いつつか', 'ごか'], answer: 'いつか' },
          { id: 'L2-s8-t2', type: 'choice', q: '「6日」の{読|よ}み{方|かた}は？', choices: ['むいか', 'ろくにち', 'むっか', 'むいっか'], answer: 'むいか' },
          { id: 'L2-s8-t3', type: 'choice', q: '「9日」の{読|よ}み{方|かた}は？', choices: ['ここのか', 'きゅうにち', 'くにち', 'ここのつか'], answer: 'ここのか' },
          { id: 'L2-s8-t4', type: 'choice', q: '「14日」の{読|よ}み{方|かた}は？', choices: ['じゅうよっか', 'じゅうよんにち', 'じゅうしにち', 'じゅうよか'], answer: 'じゅうよっか' },
          { id: 'L2-s8-t5', type: 'choice', q: '「24日」の{読|よ}み{方|かた}は？', choices: ['にじゅうよっか', 'にじゅうよんにち', 'にじゅうしにち', 'にじゅうよか'], answer: 'にじゅうよっか' },
          { id: 'L2-s8-t6', type: 'choice', q: '「9月」の{読|よ}み{方|かた}は？', choices: ['くがつ', 'きゅうがつ', 'ここのがつ', 'くづき'], answer: 'くがつ' },
          { id: 'L2-s8-t7', type: 'reply', speaker: '{友|とも}だち', context: '{誕生日|たんじょうび}はいつですか。', q: '（4月1日）{正|ただ}しい{答|こた}えは？', choices: ['しがつ ついたちです。', 'よんがつ いちにちです。', 'しがつ いちにちです。', 'よんがつ ついたちです。'], answer: 'しがつ ついたちです。' },
          { id: 'L2-s8-t8', type: 'order', q: 'ならべて「{誕生日|たんじょうび}は 9{月|がつ}{8日|ようか}です」にしましょう。', answer: ['たんじょうびは', 'くがつ', 'ようか', 'です'] }
        ]
      },

      // ================= 自己紹介
      {
        id: 's9',
        title: '{自己紹介|じこしょうかい}の{基本|きほん}',
        subtitle: M('Basic self-introduction', '基本的自我介绍', '기본 자기소개', 'Tự giới thiệu cơ bản', 'आधारभूत आत्मपरिचय', 'Perkenalan diri dasar'),
        intro: [
          { text: '{自己紹介|じこしょうかい}は「はじめまして」から{始|はじ}めます。', en: 'Start a self-introduction with "hajimemashite".', zh: '自我介绍从“はじめまして”开始。', ko: '자기소개는 "はじめまして"로 시작합니다.', vi: 'Bắt đầu tự giới thiệu bằng "はじめまして".', ne: 'आत्मपरिचय "はじめまして" बाट सुरु गरिन्छ।', id: 'Mulai perkenalan diri dengan "はじめまして".' },
          { text: '「〜です」で{名前|なまえ}・{国|くに}・{仕事|しごと}を{言|い}います。', en: 'Use "~desu" to say your name, country and job.', zh: '用“～です”说名字、国家和工作。', ko: '"~です"로 이름·나라·직업을 말합니다.', vi: 'Dùng "~です" để nói tên, quốc gia và công việc.', ne: '"~です" प्रयोग गरेर नाम, देश र काम भनिन्छ।', id: 'Gunakan "~です" untuk menyebut nama, negara, dan pekerjaan.' },
          { text: '{年齢|ねんれい}は「〜{歳|さい}」です。1・8・10は「いっさい・はっさい・じゅっさい」、20は「はたち」です。', en: 'Age is "~sai". 1, 8, 10 are "issai, hassai, jussai"; 20 is "hatachi".', zh: '年龄用“～歳（さい）”。1、8、10岁读“いっさい、はっさい、じゅっさい”，20岁读“はたち”。', ko: '나이는 "~歳(さい)"입니다. 1・8・10은 "いっさい・はっさい・じゅっさい", 20은 "はたち"입니다.', vi: 'Tuổi nói là "~歳 (さい)". 1, 8, 10 là "いっさい, はっさい, じゅっさい"; 20 là "はたち".', ne: 'उमेर "~歳 (さい)" हो। १, ८, १० "いっさい, はっさい, じゅっさい" र २० "はたち" हो।', id: 'Usia disebut "~歳 (さい)". 1, 8, 10 dibaca "いっさい, はっさい, じゅっさい"; 20 dibaca "はたち".' },
          { text: '{最後|さいご}に「よろしくおねがいします」と{言|い}います。', en: 'Finish with "yoroshiku onegaishimasu".', zh: '最后说“よろしくおねがいします”。', ko: '마지막에 "よろしくおねがいします"라고 말합니다.', vi: 'Kết thúc bằng "よろしくおねがいします".', ne: 'अन्त्यमा "よろしくおねがいします" भनिन्छ।', id: 'Akhiri dengan "よろしくおねがいします".' }
        ],
        items: [
          { jp: 'はじめまして', reading: 'hajimemashite', meaning: M('Nice to meet you (first meeting)', '初次见面', '처음 뵙겠습니다', 'Rất vui được gặp bạn (lần đầu)', 'पहिलो पटक भेट्दा भनिने शब्द', 'Senang berkenalan (pertemuan pertama)') },
          { jp: 'わたしは 〜です', reading: 'watashi wa ~ desu', meaning: M('I am ~', '我是～', '저는 ~입니다', 'Tôi là ~', 'म ~ हुँ', 'Saya ~'), sentence: 'わたしは アンです。', note: '「は」は「わ」と{読|よ}みます。' },
          { jp: '〜から{来|き}ました', reading: '~ kara kimashita', meaning: M('I came from ~', '我来自～', '~에서 왔습니다', 'Tôi đến từ ~', 'म ~ बाट आएको हुँ', 'Saya datang dari ~'), sentence: 'ベトナムから{来|き}ました。' },
          { jp: '〜{人|じん}', reading: '~jin', meaning: M('~ (nationality)', '～人（国籍）', '~인 (국적)', 'người ~ (quốc tịch)', '~ नागरिक (राष्ट्रियता)', 'orang ~ (kewarganegaraan)'), sentence: 'わたしは ネパール{人|じん}です。' },
          {
            jp: '〜{歳|さい}', speak: 'いっさい、はっさい、じゅっさい、はたち、にじゅうごさい', meaning: M('~ years old', '～岁', '~살 (세)', '~ tuổi', '~ वर्ष (उमेर)', '~ tahun (usia)'),
            readings: [{ label: '1{歳|さい}', value: 'いっさい' }, { label: '8{歳|さい}', value: 'はっさい' }, { label: '10{歳|さい}', value: 'じゅっさい' }, { label: '{20歳|はたち}', value: 'はたち' }, { label: '25{歳|さい}', value: 'にじゅうごさい' }]
          },
          {
            jp: '{仕事|しごと}', reading: 'しごと', meaning: M('job; work', '工作', '일, 직업', 'công việc', 'काम', 'pekerjaan'),
            words: [
              { jp: '{学生|がくせい}', reading: 'gakusei', meaning: M('student', '学生', '학생', 'học sinh, sinh viên', 'विद्यार्थी', 'pelajar; mahasiswa') },
              { jp: '{会社員|かいしゃいん}', reading: 'kaishain', meaning: M('company employee', '公司职员', '회사원', 'nhân viên công ty', 'कम्पनी कर्मचारी', 'karyawan perusahaan') }
            ],
            sentence: '{仕事|しごと}は{会社員|かいしゃいん}です。'
          },
          { jp: '{趣味|しゅみ}', reading: 'しゅみ', meaning: M('hobby', '爱好', '취미', 'sở thích', 'सोख', 'hobi'), sentence: '{趣味|しゅみ}は{料理|りょうり}です。' },
          { jp: 'よろしくおねがいします', reading: 'yoroshiku onegaishimasu', meaning: M('Nice to meet you / I look forward to working with you', '请多关照', '잘 부탁드립니다', 'Rất mong được giúp đỡ', 'कृपया सहयोग गर्नुहोला', 'Mohon bantuannya') }
        ],
        practice: [
          { id: 'L2-s9-p1', type: 'reply', context: '{初|はじ}めて{会|あ}った{人|ひと}に{話|はな}します。', q: '{最初|さいしょ}に{何|なん}と{言|い}いますか。', choices: ['はじめまして。', 'おやすみなさい。', 'ごちそうさまでした。', 'いただきます。'], answer: 'はじめまして。' },
          { id: 'L2-s9-p2', type: 'choice', q: '「20歳」の{読|よ}み{方|かた}は？', choices: ['はたち', 'はつか', 'ふたつさい', 'にさい'], answer: 'はたち', explain: '「{20歳|はたち}」は「にじゅっさい」とも{読|よ}みます。「はつか」は{日付|ひづけ}の「{20日|はつか}」です。',
            explainTranslations: {
              en: "20歳 is はたち or にじゅっさい. はつか is the 20th of the month.",
              zh: "20岁读作「はたち」或「にじゅっさい」。「はつか」指每月20日。",
              ko: "스무 살은 はたち 또는 にじゅっさい예요. はつか는 매월 20일이에요.",
              vi: "20 tuổi đọc là はたち hoặc にじゅっさい. はつか là ngày 20.",
              ne: "२० वर्षको उमेरलाई はたち वा にじゅっさい भनिन्छ। はつか भनेको महिनाको २० गते हो।",
              id: "Usia 20 tahun dibaca はたち atau にじゅっさい. はつか berarti tanggal 20."
            } },
          { id: 'L2-s9-p3', type: 'fill', q: 'わたしは ベトナム＿＿ {来|き}ました。', choices: ['から', 'など', 'です', 'を'], answer: 'から' }
        ],
        test: [
          { id: 'L2-s9-t1', type: 'choice', q: '「8歳」の{読|よ}み{方|かた}は？', choices: ['はっさい', 'はちさい', 'やっさい', 'はっざい'], answer: 'はっさい' },
          { id: 'L2-s9-t2', type: 'choice', q: '「1歳」の{読|よ}み{方|かた}は？', choices: ['いっさい', 'いちさい', 'ひとさい', 'ひとつさい'], answer: 'いっさい' },
          { id: 'L2-s9-t3', type: 'fill', q: 'はじめまして。キム＿＿。', choices: ['です', 'ます', 'から', 'さい'], answer: 'です' },
          { id: 'L2-s9-t4', type: 'reply', context: '{自己紹介|じこしょうかい}の{最後|さいご}です。', q: '{何|なん}と{言|い}いますか。', choices: ['よろしくおねがいします。', 'はじめまして。', 'こんばんは。', 'すみません。'], answer: 'よろしくおねがいします。' },
          { id: 'L2-s9-t5', type: 'reply', speaker: '{先生|せんせい}', context: 'お{国|くに}はどちらですか。', q: '{正|ただ}しい{答|こた}えは？', choices: ['ネパールから{来|き}ました。', '{20歳|はたち}です。', '{学生|がくせい}です。', 'よろしくおねがいします。'], answer: 'ネパールから{来|き}ました。' },
          { id: 'L2-s9-t6', type: 'reply', speaker: '{友|とも}だち', context: '{何歳|なんさい}ですか。', q: '{正|ただ}しい{答|こた}えは？', choices: ['25{歳|さい}です。', 'インドネシアです。', '{会社員|かいしゃいん}です。', '{趣味|しゅみ}は{料理|りょうり}です。'], answer: '25{歳|さい}です。' },
          { id: 'L2-s9-t7', type: 'order', q: 'ならべて{自己紹介|じこしょうかい}の{文|ぶん}にしましょう。', answer: ['わたしは', 'インドネシアから', 'きました'], alternatives: [['インドネシアから', 'わたしは', 'きました']] }
        ]
      }
    ]
  });
})();
