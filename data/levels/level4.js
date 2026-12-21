/** レベル4：小学校で習う基礎的な日本語（助詞・こそあど・疑問詞・形容詞・短い文章） */
(function () {
  // 翻訳オブジェクトを短く書くための関数
  const t = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });

  // 読解問題で使う短い文章
  const PASSAGE = 'わたしの{家|いえ}は、{駅|えき}の{近|ちか}くにあります。{毎朝|まいあさ}、{犬|いぬ}と{公園|こうえん}を{歩|ある}きます。{公園|こうえん}には、{大|おお}きい{木|き}があります。';
  const RECIPE = 'カップラーメンの{作|つく}り{方|かた}：まず、ふたを{半分|はんぶん}{開|あ}けます。つぎに、お{湯|ゆ}を{入|い}れます。それから、{三分|さんぷん}{待|ま}ちます。{最後|さいご}に、よく{混|ま}ぜて{食|た}べます。';
  const DIARY = '{日曜日|にちようび}、わたしは{友|とも}だちと{海|うみ}へ{行|い}きました。{電車|でんしゃ}で{一時間|いちじかん}かかりました。{海|うみ}はとてもきれいでした。{昼|ひる}ごはんにおにぎりを{食|た}べました。{夕方|ゆうがた}、{家|いえ}に{帰|かえ}りました。とても{楽|たの}しかったです。';
  const NOTICE = '【ごみの{日|ひ}のお{知|し}らせ】{燃|も}えるごみは、{月曜日|げつようび}と{木曜日|もくようび}です。{朝|あさ}{八時|はちじ}までに{出|だ}してください。びんとかんは{水曜日|すいようび}です。{日曜日|にちようび}は{出|だ}さないでください。';

  IJC.registerLevel({
    id: 'L4',
    order: 4,
    jlpt: 'N5〜N4',
    title: '{小学校|しょうがっこう}の{日本語|にほんご}',
    description: '{助詞|じょし}・{主語|しゅご}と{述語|じゅつご}・{短|みじか}い{文章|ぶんしょう}の{読解|どっかい}を{学|まな}びます。',
    summary: t(
      'Elementary-school Japanese: particles, sentence patterns and reading short texts.',
      '学习小学程度的日语：助词、句型和短文阅读。',
      '초등학교 수준의 일본어: 조사, 문형, 짧은 글 읽기를 배웁니다.',
      'Tiếng Nhật tiểu học: trợ từ, mẫu câu và đọc đoạn văn ngắn.',
      'प्राथमिक तहको जापानी: विभक्ति, वाक्य ढाँचा र छोटो पाठ पढाइ।',
      'Bahasa Jepang tingkat SD: partikel, pola kalimat, dan membaca teks pendek.'
    ),
    topics: [
      '{助詞|じょし}（は・が・を・に・へ・で・と・や・も・の）',
      'こそあど・{疑問詞|ぎもんし}',
      '{形容詞|けいようし}の{文|ぶん}',
      '{主語|しゅご}と{述語|じゅつご}・{順番|じゅんばん}を{表|あらわ}す{言葉|ことば}',
      '{短|みじか}い{文章|ぶんしょう}の{読解|どっかい}'
    ],
    stages: [
      // ---------------------------------------------------------------- s1
      {
        id: 's1',
        title: '{助詞|じょし}',
        subtitle: t('Particles', '助词', '조사', 'Trợ từ', 'विभक्ति (पार्टिकल)', 'Partikel'),
        intro: [
          { text: '{助詞|じょし}は、{言葉|ことば}と{言葉|ことば}をつなぐ{小|ちい}さな{言葉|ことば}です。', en: 'Particles are small words that link words together.', zh: '助词是连接词语的小词。', ko: '조사는 말과 말을 잇는 작은 말입니다.', vi: 'Trợ từ là những từ nhỏ nối các từ với nhau.', ne: 'विभक्ति शब्दहरू जोड्ने साना शब्द हुन्।', id: 'Partikel adalah kata kecil yang menghubungkan kata-kata.' },
          { text: '{助詞|じょし}の「は」は「わ」、「を」は「お」と{読|よ}みます。', en: 'As particles, は is read "wa" and を is read "o".', zh: '作助词时，"は"读作"wa"，"を"读作"o"。', ko: '조사일 때 は는 "wa", を는 "o"로 읽습니다.', vi: 'Khi là trợ từ, は đọc là "wa", を đọc là "o".', ne: 'विभक्तिको रूपमा は लाई "wa" र を लाई "o" पढिन्छ।', id: 'Sebagai partikel, は dibaca "wa" dan を dibaca "o".' }
        ],
        items: [
          { jp: 'は', reading: 'wa', meaning: t('topic marker', '主题标记', '주제를 나타냄', 'đánh dấu chủ đề', 'विषय जनाउने', 'penanda topik'), sentence: 'わたしは{学生|がくせい}です。', note: '{話|はなし}のテーマを{表|あらわ}します。' },
          { jp: 'が', reading: 'ga', meaning: t('subject marker', '主语标记', '주어를 나타냄', 'đánh dấu chủ ngữ', 'कर्ता जनाउने', 'penanda subjek'), sentence: '{犬|いぬ}が{好|す}きです。', note: '「{好|す}き」「あります」などの{前|まえ}でよく{使|つか}います。' },
          { jp: 'を', reading: 'o', meaning: t('object marker', '宾语标记', '목적어를 나타냄', 'đánh dấu tân ngữ', 'कर्म जनाउने', 'penanda objek'), sentence: '{水|みず}を{飲|の}みます。' },
          { jp: 'に', reading: 'ni', meaning: t('to / at (place, time)', '到；在（地点、时间）', '~에 (장소·시간)', 'đến / vào (nơi chốn, thời gian)', 'मा / तिर (स्थान, समय)', 'ke / pada (tempat, waktu)'), sentence: '{七時|しちじ}に{学校|がっこう}に{行|い}きます。' },
          { jp: 'で', reading: 'de', meaning: t('at (place of action) / by (means)', '在（动作场所）／用（手段）', '~에서 (장소) / ~로 (수단)', 'ở (nơi hành động) / bằng (phương tiện)', 'मा (काम हुने ठाउँ) / बाट (साधन)', 'di (tempat kegiatan) / dengan (sarana)'), sentence: '{公園|こうえん}で{遊|あそ}びます。バスで{行|い}きます。' },
          { jp: 'の', reading: 'no', meaning: t("of / 's (possession)", '的（所属）', '~의 (소유)', 'của (sở hữu)', 'को (स्वामित्व)', 'milik / dari (kepemilikan)'), sentence: 'これは、わたしの{本|ほん}です。' }
        ],
        practice: [
          { id: 'L4-s1-p1', type: 'fill', q: 'わたし＿＿{学生|がくせい}です。', choices: ['は', 'を', 'で', 'に'], answer: 'は' },
          { id: 'L4-s1-p2', type: 'fill', q: '{水|みず}＿＿{飲|の}みます。', choices: ['を', 'へ', 'に', 'で'], answer: 'を' },
          { id: 'L4-s1-p3', type: 'fill', q: '{公園|こうえん}＿＿{遊|あそ}びます。', choices: ['で', 'を', 'が', 'の'], answer: 'で', explain: '{何|なに}かをする{場所|ばしょ}には「で」を{使|つか}います。',
            explainTranslations: {
              en: "で marks where an action takes place.",
              zh: "「で」表示动作发生的地点。",
              ko: "で는 행동이 이루어지는 장소를 나타내요.",
              vi: "で chỉ nơi diễn ra hành động.",
              ne: "で ले काम हुने ठाउँ जनाउँछ।",
              id: "で menandai tempat berlangsungnya kegiatan."
            } }
        ],
        test: [
          { id: 'L4-s1-t1', type: 'fill', q: '{学校|がっこう}＿＿{行|い}きます。', choices: ['に', 'を', 'で', 'の'], answer: 'に' },
          { id: 'L4-s1-t2', type: 'fill', q: 'これは、わたし＿＿{本|ほん}です。', choices: ['の', 'を', 'で', 'に'], answer: 'の' },
          { id: 'L4-s1-t3', type: 'fill', q: 'バス＿＿{駅|えき}まで{行|い}きます。', choices: ['で', 'を', 'に', 'の'], answer: 'で', explain: '「バスで」の「で」は、{移動|いどう}の{手段|しゅだん}を{表|あらわ}します。',
            explainTranslations: {
              en: "で marks the means of travel, as in バスで (by bus).",
              zh: "「で」表示交通方式，如「バスで」（坐公交车）。",
              ko: "バスで(버스로)처럼 교통수단을 나타낼 때 で를 써요.",
              vi: "で chỉ phương tiện, như バスで (bằng xe buýt).",
              ne: "バスで (बसमा) जस्तै यातायातको साधन जनाउन で प्रयोग हुन्छ।",
              id: "で menandai sarana transportasi, seperti バスで (naik bus)."
            } },
          { id: 'L4-s1-t4', type: 'choice', q: '{助詞|じょし}の「を」の{読|よ}み{方|かた}は？', choices: ['o', 'wa', 'ha', 'no'], answer: 'o' },
          {
            id: 'L4-s1-t5', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。',
            answer: ['わたし', 'は', '{水|みず}', 'を', '{飲|の}みます'],
            alternatives: [['{水|みず}', 'を', 'わたし', 'は', '{飲|の}みます']]
          }
        ]
      },

      // ---------------------------------------------------------------- s3
      {
        id: 's3',
        title: '「は」と「が」',
        subtitle: t('wa and ga', '"は"和"が"', 'は와 が', '"wa" và "ga"', 'は र が', '"wa" dan "ga"'),
        intro: [
          { text: '「は」は{話|はなし}のテーマ（{何|なに}について{話|はな}すか）を{表|あらわ}します。', en: 'は marks the topic: what you are talking about.', zh: '"は"表示话题，即在谈论什么。', ko: 'は는 이야기의 주제(무엇에 대해 말하는지)를 나타냅니다.', vi: 'は đánh dấu chủ đề: điều mình đang nói đến.', ne: 'は ले कुराको विषय (केबारे बोल्दैछ) जनाउँछ।', id: 'は menandai topik: hal yang sedang dibicarakan.' },
          { text: '「が」は、{新|あたら}しい{情報|じょうほう}や「だれが・{何|なに}が」を{表|あらわ}します。', en: 'が marks new information, or "who / what" does something.', zh: '"が"表示新信息，或者"谁、什么"。', ko: 'が는 새로운 정보나 "누가·무엇이"를 나타냅니다.', vi: 'が đánh dấu thông tin mới hoặc "ai / cái gì".', ne: 'が ले नयाँ जानकारी वा "को / के" जनाउँछ।', id: 'が menandai informasi baru atau "siapa / apa".' },
          { text: '「{好|す}き・{上手|じょうず}・{分|わ}かる・ある・いる」の{前|まえ}は、ふつう「が」です。「だれ」「{何|なに}」の{後|あと}も「が」です。', en: 'Before suki, jouzu, wakaru, aru, iru we usually use が. Also after dare / nani.', zh: '"好き、上手、分かる、ある、いる"前面一般用"が"。"だれ""何"后面也用"が"。', ko: '好き·上手·分かる·ある·いる 앞에는 보통 が를 씁니다. だれ·何 뒤에도 が입니다.', vi: 'Trước suki, jouzu, wakaru, aru, iru thường dùng が. Sau dare, nani cũng dùng が.', ne: 'すき, じょうず, わかる, ある, いる अघि सामान्यतया が आउँछ। だれ, なに पछि पनि が।', id: 'Sebelum suki, jouzu, wakaru, aru, iru biasanya dipakai が. Setelah dare / nani juga が.' }
        ],
        items: [
          { jp: 'わたしは{学生|がくせい}です。', meaning: t('I am a student.', '我是学生。', '저는 학생입니다.', 'Tôi là sinh viên.', 'म विद्यार्थी हुँ।', 'Saya pelajar.'), note: '「わたし」が{話|はなし}のテーマです。' },
          { jp: 'だれが{来|き}ましたか。―{田中|たなか}さんが{来|き}ました。', meaning: t('Who came? — Mr./Ms. Tanaka came.', '谁来了？——田中来了。', '누가 왔습니까? — 다나카 씨가 왔습니다.', 'Ai đã đến? — Anh/chị Tanaka đã đến.', 'को आउनुभयो? — तानाकाजी आउनुभयो।', 'Siapa yang datang? — Tanaka yang datang.'), note: '「だれ」の{後|あと}と、その{答|こた}えは「が」です。' },
          { jp: 'わたしは{猫|ねこ}が{好|す}きです。', meaning: t('I like cats.', '我喜欢猫。', '저는 고양이를 좋아합니다.', 'Tôi thích mèo.', 'मलाई बिरालो मन पर्छ।', 'Saya suka kucing.'), note: '{好|す}きなもの＋「が」' },
          { jp: '{兄|あに}は{料理|りょうり}が{上手|じょうず}です。', meaning: t('My older brother is good at cooking.', '我哥哥很会做饭。', '형(오빠)은 요리를 잘합니다.', 'Anh trai tôi nấu ăn giỏi.', 'मेरो दाजु खाना पकाउन सिपालु हुनुहुन्छ।', 'Kakak laki-laki saya pandai memasak.') },
          { jp: '{机|つくえ}の{上|うえ}に{本|ほん}があります。', meaning: t('There is a book on the desk.', '桌子上有书。', '책상 위에 책이 있습니다.', 'Có quyển sách trên bàn.', 'टेबलमाथि किताब छ।', 'Ada buku di atas meja.') },
          { jp: '{雨|あめ}が{降|ふ}っています。', meaning: t('It is raining.', '正在下雨。', '비가 오고 있습니다.', 'Trời đang mưa.', 'पानी परिरहेको छ।', 'Sedang hujan.'), note: '{目|め}の{前|まえ}のことをそのまま{言|い}うときは「が」です。' },
          { jp: '{日本語|にほんご}が{少|すこ}し{分|わ}かります。', meaning: t('I understand a little Japanese.', '我懂一点日语。', '일본어를 조금 압니다.', 'Tôi hiểu một chút tiếng Nhật.', 'म अलिअलि जापानी बुझ्छु।', 'Saya sedikit mengerti bahasa Jepang.') }
        ],
        practice: [
          { id: 'L4-s3-p1', type: 'fill', q: 'わたし＿＿{猫|ねこ}が{好|す}きです。', choices: ['は', 'へ', 'を', 'で'], answer: 'は' },
          { id: 'L4-s3-p2', type: 'fill', q: 'わたしは{猫|ねこ}＿＿{好|す}きです。', choices: ['が', 'へ', 'で', 'に'], answer: 'が' },
          { id: 'L4-s3-p3', type: 'fill', q: 'だれ＿＿{来|き}ましたか。', choices: ['が', 'は', 'を', 'で'], answer: 'が' }
        ],
        test: [
          { id: 'L4-s3-t1', type: 'fill', q: '{机|つくえ}の{上|うえ}に{本|ほん}＿＿あります。', choices: ['が', 'を', 'で', 'へ'], answer: 'が' },
          { id: 'L4-s3-t2', type: 'fill', q: '{兄|あに}は{料理|りょうり}＿＿{上手|じょうず}です。', choices: ['が', 'を', 'に', 'で'], answer: 'が' },
          { id: 'L4-s3-t3', type: 'fill', q: 'これ＿＿わたしのかさです。', choices: ['は', 'を', 'に', 'で'], answer: 'は' },
          {
            id: 'L4-s3-t4', type: 'reply', context: '「だれが{窓|まど}を{開|あ}けましたか。」', q: '{何|なん}と{答|こた}えますか。',
            choices: ['わたしが{開|あ}けました。', 'わたしを{開|あ}けました。', 'わたしで{開|あ}けました。', 'わたしに{開|あ}けました。'],
            answer: 'わたしが{開|あ}けました。'
          },
          { id: 'L4-s3-t5', type: 'fill', q: '{雨|あめ}＿＿{降|ふ}っています。', choices: ['が', 'を', 'で', 'の'], answer: 'が' },
          {
            id: 'L4-s3-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。',
            answer: ['わたし', 'は', '{日本語|にほんご}', 'が', '{少|すこ}し', '{分|わ}かります'],
            alternatives: [['わたし', 'は', '{少|すこ}し', '{日本語|にほんご}', 'が', '{分|わ}かります']]
          }
        ]
      },

      // ---------------------------------------------------------------- s4
      {
        id: 's4',
        title: '「を・に・へ・で」',
        subtitle: t('Particles o, ni, e, de', '助词"を・に・へ・で"', '조사 を·に·へ·で', 'Trợ từ o, ni, e, de', 'विभक्ति を・に・へ・で', 'Partikel o, ni, e, de'),
        intro: [
          { text: '「を」は{動作|どうさ}の{対象|たいしょう}（{何|なに}を）です。「へ」は{行|い}く{方向|ほうこう}で、「え」と{読|よ}みます。', en: 'を marks the object (what). へ shows direction and is read "e".', zh: '"を"表示动作的对象。"へ"表示方向，读作"e"。', ko: 'を는 동작의 대상(무엇을)입니다. へ는 가는 방향이고 "e"로 읽습니다.', vi: 'を chỉ đối tượng của hành động. へ chỉ hướng đi và đọc là "e".', ne: 'を ले कर्म (के) जनाउँछ। へ ले दिशा जनाउँछ र "e" पढिन्छ।', id: 'を menandai objek (apa). へ menunjukkan arah dan dibaca "e".' },
          { text: '「に」は{時間|じかん}・{行|い}き{先|さき}・{物|もの}がある{場所|ばしょ}・{会|あ}う{相手|あいて}に{使|つか}います。', en: 'に is used for time, destination, where something is, and the person you meet.', zh: '"に"用于时间、目的地、存在的场所、见面的对象。', ko: 'に는 시간·목적지·사물이 있는 장소·만나는 상대에 씁니다.', vi: 'に dùng cho thời gian, nơi đến, nơi có vật, và người mình gặp.', ne: 'に समय, गन्तव्य, कुनै चीज भएको ठाउँ र भेट्ने व्यक्तिका लागि प्रयोग हुन्छ।', id: 'に dipakai untuk waktu, tujuan, tempat benda berada, dan orang yang ditemui.' },
          { text: '「で」は{動作|どうさ}をする{場所|ばしょ}と、{道具|どうぐ}・{方法|ほうほう}に{使|つか}います。', en: 'で is used for the place of an action and for tools or means.', zh: '"で"用于动作发生的场所，以及工具、方法。', ko: 'で는 동작을 하는 장소와 도구·방법에 씁니다.', vi: 'で dùng cho nơi diễn ra hành động và công cụ, phương tiện.', ne: 'で काम हुने ठाउँ र साधन वा तरिकाका लागि प्रयोग हुन्छ।', id: 'で dipakai untuk tempat kegiatan dan alat atau cara.' }
        ],
        items: [
          { jp: 'パンを{食|た}べます。', meaning: t('I eat bread.', '吃面包。', '빵을 먹습니다.', 'Tôi ăn bánh mì.', 'म पाउरोटी खान्छु।', 'Saya makan roti.'), note: '「を」＝{何|なに}を' },
          { jp: '{日曜日|にちようび}に{病院|びょういん}へ{行|い}きます。', meaning: t('I go to the hospital on Sunday.', '星期天去医院。', '일요일에 병원에 갑니다.', 'Chủ nhật tôi đi bệnh viện.', 'आइतबार म अस्पताल जान्छु।', 'Hari Minggu saya pergi ke rumah sakit.'), note: '「{病院|びょういん}に{行|い}きます」とも{言|い}えます。' },
          { jp: '{部屋|へや}に{猫|ねこ}がいます。', meaning: t('There is a cat in the room.', '房间里有猫。', '방에 고양이가 있습니다.', 'Có con mèo trong phòng.', 'कोठामा बिरालो छ।', 'Ada kucing di kamar.') },
          { jp: '{駅|えき}で{友|とも}だちに{会|あ}います。', meaning: t('I meet a friend at the station.', '在车站见朋友。', '역에서 친구를 만납니다.', 'Tôi gặp bạn ở nhà ga.', 'म स्टेसनमा साथीलाई भेट्छु।', 'Saya bertemu teman di stasiun.'), note: '{会|あ}う{相手|あいて}＝「に」、{会|あ}う{場所|ばしょ}＝「で」' },
          { jp: 'はしでごはんを{食|た}べます。', meaning: t('I eat rice with chopsticks.', '用筷子吃饭。', '젓가락으로 밥을 먹습니다.', 'Tôi ăn cơm bằng đũa.', 'म चपस्टिकले भात खान्छु।', 'Saya makan nasi dengan sumpit.') },
          { jp: '{図書館|としょかん}で{勉強|べんきょう}します。', meaning: t('I study at the library.', '在图书馆学习。', '도서관에서 공부합니다.', 'Tôi học ở thư viện.', 'म पुस्तकालयमा पढ्छु।', 'Saya belajar di perpustakaan.') },
          {
            jp: '「に」と「で」', meaning: t('ni vs de (place)', '"に"和"で"（场所）', 'に와 で (장소)', 'ni và de (nơi chốn)', 'に र で (स्थान)', 'ni dan de (tempat)'),
            compare: [
              { jp: '{部屋|へや}にいる', reading: 'heya ni iru', hint: t('where someone / something is', '存在的地方', '존재하는 장소', 'nơi tồn tại', 'कोही/केही रहेको ठाउँ', 'tempat berada') },
              { jp: '{部屋|へや}で{寝|ね}る', reading: 'heya de neru', hint: t('where an action happens', '动作发生的地方', '동작을 하는 장소', 'nơi diễn ra hành động', 'काम हुने ठाउँ', 'tempat kegiatan') }
            ]
          }
        ],
        practice: [
          { id: 'L4-s4-p1', type: 'fill', q: 'パン＿＿{食|た}べます。', choices: ['を', 'に', 'で', 'へ'], answer: 'を' },
          { id: 'L4-s4-p2', type: 'fill', q: '{図書館|としょかん}＿＿{勉強|べんきょう}します。', choices: ['で', 'に', 'を', 'へ'], answer: 'で' },
          { id: 'L4-s4-p3', type: 'choice', q: '「{東京|とうきょう}へ{行|い}きます」の「へ」の{読|よ}み{方|かた}は？', choices: ['e', 'he', 'o', 'ni'], answer: 'e' }
        ],
        test: [
          { id: 'L4-s4-t1', type: 'fill', q: '{部屋|へや}＿＿{猫|ねこ}がいます。', choices: ['に', 'で', 'を', 'へ'], answer: 'に' },
          { id: 'L4-s4-t2', type: 'fill', q: '{駅|えき}で{友|とも}だち＿＿{会|あ}います。', choices: ['に', 'を', 'で', 'へ'], answer: 'に' },
          { id: 'L4-s4-t3', type: 'fill', q: 'はし＿＿ごはんを{食|た}べます。', choices: ['で', 'に', 'を', 'へ'], answer: 'で' },
          { id: 'L4-s4-t4', type: 'fill', q: '{毎朝|まいあさ}{六時|ろくじ}＿＿{起|お}きます。', choices: ['に', 'で', 'を', 'へ'], answer: 'に' },
          { id: 'L4-s4-t5', type: 'fill', q: '{台所|だいどころ}＿＿{料理|りょうり}を{作|つく}ります。', choices: ['で', 'に', 'を', 'へ'], answer: 'で' },
          {
            id: 'L4-s4-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。',
            answer: ['{日曜日|にちようび}に', '{電車|でんしゃ}で', '{海|うみ}へ', '{行|い}きます'],
            alternatives: [
              ['{電車|でんしゃ}で', '{日曜日|にちようび}に', '{海|うみ}へ', '{行|い}きます'],
              ['{日曜日|にちようび}に', '{海|うみ}へ', '{電車|でんしゃ}で', '{行|い}きます'],
              ['{海|うみ}へ', '{日曜日|にちようび}に', '{電車|でんしゃ}で', '{行|い}きます'],
              ['{海|うみ}へ', '{電車|でんしゃ}で', '{日曜日|にちようび}に', '{行|い}きます'],
              ['{電車|でんしゃ}で', '{海|うみ}へ', '{日曜日|にちようび}に', '{行|い}きます']
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- s5
      {
        id: 's5',
        title: '「と・や・も・の」',
        subtitle: t('Particles to, ya, mo, no', '助词"と・や・も・の"', '조사 と·や·も·の', 'Trợ từ to, ya, mo, no', 'विभक्ति と・や・も・の', 'Partikel to, ya, mo, no'),
        intro: [
          { text: '「と」は{全部|ぜんぶ}を{並|なら}べるとき、「や」は{例|れい}をいくつか{挙|あ}げるときに{使|つか}います。', en: 'と lists all the items; や gives some examples (there are others).', zh: '"と"列举全部，"や"只列举其中几个例子。', ko: 'と는 전부를 나열할 때, や는 몇 가지 예를 들 때 씁니다.', vi: 'と liệt kê tất cả; や chỉ nêu vài ví dụ (còn thứ khác).', ne: 'と ले सबै कुरा गनाउँछ; や ले केही उदाहरण मात्र दिन्छ।', id: 'と menyebut semua; や menyebut beberapa contoh (masih ada yang lain).' },
          { text: '「と」は{一緒|いっしょ}に{何|なに}かをする{人|ひと}にも{使|つか}います（{友|とも}だちと{行|い}く）。', en: 'と also marks the person you do something with (go with a friend).', zh: '"と"还表示一起做事的人（和朋友去）。', ko: 'と는 함께 하는 사람에도 씁니다(친구와 가다).', vi: 'と còn chỉ người cùng làm việc gì đó (đi với bạn).', ne: 'と ले सँगै काम गर्ने मानिस पनि जनाउँछ (साथीसँग जानु)।', id: 'と juga menandai orang yang bersama kita (pergi dengan teman).' },
          { text: '「も」は「〜も{同|おな}じ」、「の」は{持|も}ち{主|ぬし}や{説明|せつめい}を{表|あらわ}します。', en: 'も means "also / too"; の shows the owner or describes a noun.', zh: '"も"表示"也"，"の"表示所属或说明。', ko: 'も는 "~도", の는 소유자나 설명을 나타냅니다.', vi: 'も nghĩa là "cũng"; の chỉ sở hữu hoặc bổ nghĩa cho danh từ.', ne: 'も को अर्थ "पनि"; の ले मालिक वा वर्णन जनाउँछ।', id: 'も berarti "juga"; の menunjukkan pemilik atau keterangan.' }
        ],
        items: [
          { jp: 'パンと{牛乳|ぎゅうにゅう}を{買|か}いました。', meaning: t('I bought bread and milk.', '买了面包和牛奶。', '빵과 우유를 샀습니다.', 'Tôi đã mua bánh mì và sữa.', 'मैले पाउरोटी र दूध किनें।', 'Saya membeli roti dan susu.'), note: '{買|か}ったものは、この{二|ふた}つだけです。' },
          { jp: 'パンや{牛乳|ぎゅうにゅう}を{買|か}いました。', meaning: t('I bought bread, milk, and other things.', '买了面包、牛奶等。', '빵이랑 우유 등을 샀습니다.', 'Tôi đã mua bánh mì, sữa, v.v.', 'मैले पाउरोटी, दूध आदि किनें।', 'Saya membeli roti, susu, dan lain-lain.'), note: 'ほかにも{買|か}ったものがあります。' },
          { jp: '{友|とも}だちと{映画|えいが}を{見|み}ました。', meaning: t('I watched a movie with a friend.', '和朋友看了电影。', '친구와 영화를 봤습니다.', 'Tôi đã xem phim với bạn.', 'मैले साथीसँग फिल्म हेरें।', 'Saya menonton film bersama teman.') },
          { jp: 'わたしも{学生|がくせい}です。', meaning: t('I am a student too.', '我也是学生。', '저도 학생입니다.', 'Tôi cũng là sinh viên.', 'म पनि विद्यार्थी हुँ।', 'Saya juga pelajar.') },
          { jp: '{日本|にほん}の{車|くるま}', meaning: t('a Japanese car', '日本的车', '일본 차', 'xe của Nhật', 'जापानको गाडी', 'mobil Jepang'), note: '「の」で{説明|せつめい}を{付|つ}けます。' },
          { jp: '{先生|せんせい}のかさ', meaning: t("the teacher's umbrella", '老师的伞', '선생님의 우산', 'cái ô của thầy/cô giáo', 'शिक्षकको छाता', 'payung guru'), note: '「の」＝{持|も}ち{主|ぬし}' }
        ],
        practice: [
          { id: 'L4-s5-p1', type: 'fill', q: '{田中|たなか}さんは{学生|がくせい}です。わたし＿＿{学生|がくせい}です。', choices: ['も', 'と', 'や', 'の'], answer: 'も' },
          { id: 'L4-s5-p2', type: 'fill', q: '{友|とも}だち＿＿{映画|えいが}を{見|み}ました。', choices: ['と', 'や', 'に', 'を'], answer: 'と' },
          { id: 'L4-s5-p3', type: 'fill', q: 'これは{先生|せんせい}＿＿かさです。', choices: ['の', 'と', 'や', 'も'], answer: 'の' }
        ],
        test: [
          { id: 'L4-s5-t1', type: 'fill', q: 'かばんに{財布|さいふ}＿＿かぎが{入|はい}っています。（この{二|ふた}つだけ）', choices: ['と', 'や', 'の', 'も'], answer: 'と' },
          { id: 'L4-s5-t2', type: 'fill', q: '{冷蔵庫|れいぞうこ}に{卵|たまご}＿＿{野菜|やさい}などがあります。', choices: ['や', 'の', 'を', 'で'], answer: 'や' },
          { id: 'L4-s5-t3', type: 'fill', q: 'これは{日本|にほん}＿＿お{茶|ちゃ}です。', choices: ['の', 'と', 'や', 'を'], answer: 'の' },
          {
            id: 'L4-s5-t4', type: 'choice', q: '「パンや{牛乳|ぎゅうにゅう}を{買|か}いました。」{正|ただ}しいのはどれですか。',
            choices: ['ほかにも{買|か}ったものがある。', 'パンと{牛乳|ぎゅうにゅう}だけ{買|か}った。', 'パンは{買|か}わなかった。', '{牛乳|ぎゅうにゅう}だけ{買|か}った。'],
            answer: 'ほかにも{買|か}ったものがある。'
          },
          {
            id: 'L4-s5-t5', type: 'reply', context: '{友|とも}だち：「わたしはコーヒーが{好|す}きです。」', q: 'あなたも{同|おな}じです。{何|なん}と{言|い}いますか。',
            choices: ['わたしも{好|す}きです。', 'わたしと{好|す}きです。', 'わたしの{好|す}きです。', 'わたしや{好|す}きです。'],
            answer: 'わたしも{好|す}きです。'
          },
          {
            id: 'L4-s5-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。',
            answer: ['{母|はは}', 'と', 'スーパー', 'へ', '{行|い}きました'],
            alternatives: [['スーパー', 'へ', '{母|はは}', 'と', '{行|い}きました']]
          }
        ]
      },

      // ---------------------------------------------------------------- s6
      {
        id: 's6',
        title: 'こそあど',
        subtitle: t('Ko-so-a-do words (this, that, which)', '指示词（这、那、哪）', '지시어 (이·그·저·어느)', 'Từ chỉ định ko-so-a-do (này, đó, kia, nào)', 'को-सो-आ-दो शब्द (यो, त्यो, कुन)', 'Kata tunjuk ko-so-a-do (ini, itu, mana)'),
        intro: [
          { text: '「こ」は{話|はな}す{人|ひと}の{近|ちか}く、「そ」は{聞|き}く{人|ひと}の{近|ちか}く、「あ」は{両方|りょうほう}から{遠|とお}い{所|ところ}です。', en: 'ko = near the speaker, so = near the listener, a = far from both.', zh: '"こ"靠近说话人，"そ"靠近听话人，"あ"离双方都远。', ko: 'こ는 말하는 사람 가까이, そ는 듣는 사람 가까이, あ는 둘 다에게서 먼 곳입니다.', vi: 'ko: gần người nói, so: gần người nghe, a: xa cả hai.', ne: 'こ बोल्नेको नजिक, そ सुन्नेको नजिक, あ दुवैबाट टाढा।', id: 'ko = dekat pembicara, so = dekat pendengar, a = jauh dari keduanya.' },
          { text: '「ど」は{質問|しつもん}するときに{使|つか}います（どれ・どこ・どの）。', en: 'do is used for questions (dore, doko, dono).', zh: '"ど"用于提问（どれ、どこ、どの）。', ko: 'ど는 질문할 때 씁니다(どれ·どこ·どの).', vi: 'do dùng khi hỏi (dore, doko, dono).', ne: 'ど प्रश्न सोध्दा प्रयोग हुन्छ (どれ, どこ, どの)।', id: 'do dipakai untuk bertanya (dore, doko, dono).' },
          { text: '「これ・それ・あれ」は{一人|ひとり}で{使|つか}えますが、「この・その・あの」の{後|あと}には{名詞|めいし}が{来|き}ます（この{本|ほん}）。', en: 'kore / sore / are stand alone; kono / sono / ano need a noun after them (kono hon).', zh: '"これ、それ、あれ"可以单独用；"この、その、あの"后面要接名词（この本）。', ko: 'これ·それ·あれ는 혼자 쓸 수 있지만, この·その·あの 뒤에는 명사가 옵니다(この本).', vi: 'kore / sore / are đứng một mình; sau kono / sono / ano phải có danh từ (kono hon).', ne: 'これ/それ/あれ एक्लै प्रयोग हुन्छन्; この/その/あの पछि नाम आउनुपर्छ (この本)।', id: 'kore / sore / are bisa berdiri sendiri; kono / sono / ano harus diikuti kata benda (kono hon).' }
        ],
        items: [
          { jp: 'これ・それ・あれ・どれ', reading: 'kore, sore, are, dore', meaning: t('this one / that one / that one over there / which one', '这个／那个／那个（远处）／哪个', '이것 / 그것 / 저것 / 어느 것', 'cái này / cái đó / cái kia / cái nào', 'यो / त्यो / ऊ त्यो / कुन', 'ini / itu / itu (jauh) / yang mana'), sentence: 'これは{何|なん}ですか。' },
          { jp: 'この・その・あの・どの', reading: 'kono, sono, ano, dono', meaning: t('this ~ / that ~ / that ~ over there / which ~', '这～／那～／那～（远处）／哪～', '이~ / 그~ / 저~ / 어느~', '~này / ~đó / ~kia / ~nào', 'यो~ / त्यो~ / ऊ त्यो~ / कुन~', '~ini / ~itu / ~itu (jauh) / ~yang mana'), sentence: 'この{電車|でんしゃ}は{新宿|しんじゅく}へ{行|い}きますか。' },
          { jp: 'ここ・そこ・あそこ・どこ', reading: 'koko, soko, asoko, doko', meaning: t('here / there / over there / where', '这里／那里／那边／哪里', '여기 / 거기 / 저기 / 어디', 'ở đây / ở đó / ở kia / ở đâu', 'यहाँ / त्यहाँ / उता / कहाँ', 'sini / situ / sana / mana'), sentence: 'トイレはどこですか。―あそこです。' },
          { jp: 'こちら・そちら・あちら・どちら', reading: 'kochira, sochira, achira, dochira', meaning: t('this way / that way / over there / which way (polite)', '这边／那边／那边（远处）／哪边（礼貌）', '이쪽 / 그쪽 / 저쪽 / 어느 쪽 (정중)', 'phía này / phía đó / phía kia / phía nào (lịch sự)', 'यता / उता / ऊ उता / कता (शिष्ट)', 'sebelah sini / situ / sana / mana (sopan)'), sentence: 'お{国|くに}はどちらですか。', note: '「ここ・どこ」の{丁寧|ていねい}な{言|い}い{方|かた}です。' },
          { jp: 'こんな・そんな・あんな・どんな', reading: 'konna, sonna, anna, donna', meaning: t('this kind of / that kind of / that kind of / what kind of', '这样的／那样的／那样的（远处）／什么样的', '이런 / 그런 / 저런 / 어떤', 'như thế này / như thế đó / như thế kia / như thế nào', 'यस्तो / त्यस्तो / उस्तो / कस्तो', 'seperti ini / seperti itu / seperti itu / seperti apa'), sentence: 'どんな{音楽|おんがく}が{好|す}きですか。' }
        ],
        practice: [
          {
            id: 'L4-s6-p1', type: 'reply', context: '（{相手|あいて}が{持|も}っているかばんを{見|み}て）', q: '{何|なん}と{聞|き}きますか。',
            choices: ['それはだれのかばんですか。', 'これはだれのかばんですか。', 'あれはだれのかばんですか。', 'どれはだれのかばんですか。'],
            answer: 'それはだれのかばんですか。'
          },
          { id: 'L4-s6-p2', type: 'fill', q: '＿＿{本|ほん}はわたしのです。（{自分|じぶん}の{近|ちか}く）', choices: ['この', 'これ', 'ここ', 'こちら'], answer: 'この' },
          { id: 'L4-s6-p3', type: 'fill', q: 'トイレは＿＿ですか。― あの{階段|かいだん}の{右|みぎ}です。', choices: ['どこ', 'どれ', 'どの', 'どんな'], answer: 'どこ' }
        ],
        test: [
          { id: 'L4-s6-t1', type: 'fill', q: '＿＿は{何|なん}ですか。（{自分|じぶん}の{手|て}の{中|なか}にある{物|もの}）', choices: ['これ', 'この', 'ここ', 'こんな'], answer: 'これ' },
          { id: 'L4-s6-t2', type: 'fill', q: '＿＿{電車|でんしゃ}が{新宿|しんじゅく}へ{行|い}きますか。', choices: ['どの', 'どれ', 'どこ', 'どう'], answer: 'どの' },
          { id: 'L4-s6-t3', type: 'fill', q: 'お{国|くに}は＿＿ですか。（{丁寧|ていねい}に）', choices: ['どちら', 'どれ', 'どの', 'どんな'], answer: 'どちら' },
          { id: 'L4-s6-t4', type: 'fill', q: '＿＿{音楽|おんがく}が{好|す}きですか。―{静|しず}かな{音楽|おんがく}が{好|す}きです。', choices: ['どんな', 'どれ', 'どこ', 'どちら'], answer: 'どんな' },
          {
            id: 'L4-s6-t5', type: 'reply', context: '（{遠|とお}くの{山|やま}を{指|ゆび}さして）', q: '{何|なん}と{言|い}いますか。',
            choices: ['あの{山|やま}は{富士山|ふじさん}です。', 'この{山|やま}は{富士山|ふじさん}です。', 'その{山|やま}は{富士山|ふじさん}です。', 'どの{山|やま}は{富士山|ふじさん}です。'],
            answer: 'あの{山|やま}は{富士山|ふじさん}です。'
          },
          { id: 'L4-s6-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['この', '{電車|でんしゃ}', 'は', '{新宿|しんじゅく}', 'に', '{止|と}まりますか'] }
        ]
      },

      // ---------------------------------------------------------------- s7
      {
        id: 's7',
        title: '{疑問詞|ぎもんし}',
        subtitle: t('Question words', '疑问词', '의문사', 'Từ để hỏi', 'प्रश्नवाचक शब्द', 'Kata tanya'),
        intro: [
          { text: '{疑問詞|ぎもんし}を{使|つか}うと、くわしいことを{聞|き}けます（だれ・{何|なに}・いつ・どこ・いくら・どうして）。', en: 'Question words let you ask for details: who, what, when, where, how much, why.', zh: '用疑问词可以问具体的事：谁、什么、什么时候、哪里、多少钱、为什么。', ko: '의문사를 쓰면 자세한 것을 물을 수 있습니다: 누구·무엇·언제·어디·얼마·왜.', vi: 'Từ để hỏi giúp hỏi chi tiết: ai, cái gì, khi nào, ở đâu, bao nhiêu tiền, tại sao.', ne: 'प्रश्नवाचक शब्दले विस्तृत कुरा सोध्न मिल्छ: को, के, कहिले, कहाँ, कति पैसा, किन।', id: 'Kata tanya dipakai untuk menanyakan detail: siapa, apa, kapan, di mana, berapa, mengapa.' },
          { text: '{文|ぶん}の{最後|さいご}に「か」を{付|つ}けます。{言葉|ことば}の{順番|じゅんばん}は{変|か}わりません。', en: 'Add ka at the end. The word order does not change.', zh: '在句末加"か"，语序不变。', ko: '문장 끝에 か를 붙입니다. 어순은 바뀌지 않습니다.', vi: 'Thêm "ka" vào cuối câu. Trật tự từ không đổi.', ne: 'वाक्यको अन्त्यमा か थप्नुहोस्। शब्दक्रम बदलिँदैन।', id: 'Tambahkan ka di akhir kalimat. Urutan kata tidak berubah.' },
          { text: '「{何|なに}」は「なん」と{読|よ}むこともあります（{何時|なんじ}・{何人|なんにん}）。', en: '何 is sometimes read "nan" (nanji, nannin).', zh: '"何"有时读作"なん"（何時、何人）。', ko: '何은 "なん"으로 읽기도 합니다(何時, 何人).', vi: '何 đôi khi đọc là "nan" (nanji, nannin).', ne: '何 कहिलेकाहीँ "なん" पढिन्छ (なんじ, なんにん)।', id: '何 kadang dibaca "nan" (nanji, nannin).' }
        ],
        items: [
          { jp: 'だれ', reading: 'dare', meaning: t('who', '谁', '누구', 'ai', 'को', 'siapa'), sentence: 'あの{人|ひと}はだれですか。', note: '「どなた」は{丁寧|ていねい}な{言|い}い{方|かた}です。' },
          { jp: '{何|なに}・{何|なん}', reading: 'nani / nan', meaning: t('what', '什么', '무엇', 'cái gì', 'के', 'apa'), sentence: '{何|なに}を{食|た}べますか。{今|いま}、{何時|なんじ}ですか。' },
          { jp: 'いつ', reading: 'itsu', meaning: t('when', '什么时候', '언제', 'khi nào', 'कहिले', 'kapan'), sentence: '{誕生日|たんじょうび}はいつですか。' },
          { jp: 'どこ', reading: 'doko', meaning: t('where', '哪里', '어디', 'ở đâu', 'कहाँ', 'di mana'), sentence: '{郵便局|ゆうびんきょく}はどこですか。' },
          { jp: 'いくら', reading: 'ikura', meaning: t('how much (price)', '多少钱', '얼마', 'bao nhiêu tiền', 'कति पैसा', 'berapa (harga)'), sentence: 'このりんごはいくらですか。' },
          { jp: 'いくつ', reading: 'ikutsu', meaning: t('how many', '几个', '몇 개', 'mấy cái', 'कतिवटा', 'berapa (buah)'), sentence: 'りんごをいくつ{買|か}いますか。' },
          { jp: 'どうして', reading: 'doushite', meaning: t('why', '为什么', '왜', 'tại sao', 'किन', 'mengapa'), sentence: 'どうして{遅|おく}れましたか。―{電車|でんしゃ}が{止|と}まったからです。', note: '{答|こた}えは「〜から」で{言|い}います。' }
        ],
        practice: [
          { id: 'L4-s7-p1', type: 'fill', q: '{誕生日|たんじょうび}は＿＿ですか。―{五月|ごがつ}{三日|みっか}です。', choices: ['いつ', 'どこ', 'だれ', 'いくら'], answer: 'いつ' },
          { id: 'L4-s7-p2', type: 'fill', q: 'このりんごは＿＿ですか。―{百円|ひゃくえん}です。', choices: ['いくら', 'いつ', 'どこ', 'だれ'], answer: 'いくら' },
          { id: 'L4-s7-p3', type: 'fill', q: 'あの{人|ひと}は＿＿ですか。―{田中|たなか}さんです。', choices: ['だれ', 'どこ', 'いつ', 'いくつ'], answer: 'だれ' }
        ],
        test: [
          { id: 'L4-s7-t1', type: 'fill', q: '{郵便局|ゆうびんきょく}は＿＿ですか。―{駅|えき}の{前|まえ}です。', choices: ['どこ', 'だれ', 'いつ', 'いくら'], answer: 'どこ' },
          { id: 'L4-s7-t2', type: 'fill', q: '＿＿{遅|おく}れましたか。―{電車|でんしゃ}が{止|と}まったからです。', choices: ['どうして', 'いつ', 'どこ', 'いくつ'], answer: 'どうして' },
          { id: 'L4-s7-t3', type: 'fill', q: 'りんごを＿＿{買|か}いますか。―{三|みっ}つです。', choices: ['いくつ', 'いくら', 'だれ', 'いつ'], answer: 'いくつ' },
          { id: 'L4-s7-t4', type: 'choice', q: '「何人」の{読|よ}み{方|かた}は？（{人|ひと}の{数|かず}）', choices: ['なんにん', 'なんひと', 'なにひと', 'なんじ'], answer: 'なんにん' },
          {
            id: 'L4-s7-t5', type: 'reply', context: '「{日曜日|にちようび}、どこへ{行|い}きましたか。」', q: '{何|なん}と{答|こた}えますか。',
            choices: ['{海|うみ}へ{行|い}きました。', '{友|とも}だちと{行|い}きました。', '{十時|じゅうじ}に{行|い}きました。', 'バスで{行|い}きました。'],
            answer: '{海|うみ}へ{行|い}きました。'
          },
          {
            id: 'L4-s7-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。',
            answer: ['{昨日|きのう}', 'だれ', 'と', '{映画|えいが}', 'を', '{見|み}ましたか'],
            alternatives: [
              ['{映画|えいが}', 'を', 'だれ', 'と', '{昨日|きのう}', '{見|み}ましたか'],
              ['{映画|えいが}', 'を', '{昨日|きのう}', 'だれ', 'と', '{見|み}ましたか'],
              ['だれ', 'と', '{映画|えいが}', 'を', '{昨日|きのう}', '{見|み}ましたか'],
              ['{昨日|きのう}', '{映画|えいが}', 'を', 'だれ', 'と', '{見|み}ましたか'],
              ['だれ', 'と', '{昨日|きのう}', '{映画|えいが}', 'を', '{見|み}ましたか']
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- s2
      {
        id: 's2',
        title: '{主語|しゅご}と{述語|じゅつご}・{短|みじか}い{文章|ぶんしょう}',
        subtitle: t('Subject, predicate, and a short reading', '主语、谓语和短文', '주어와 서술어·짧은 글', 'Chủ ngữ, vị ngữ và đoạn văn ngắn', 'कर्ता, विधेय र छोटो पाठ', 'Subjek, predikat, dan bacaan pendek'),
        intro: [
          { text: '「だれが」「{何|なに}が」を{主語|しゅご}と{言|い}います。', en: 'The "who / what" part is the subject.', zh: '"谁""什么"的部分叫主语。', ko: '"누가", "무엇이"를 주어라고 합니다.', vi: 'Phần "ai / cái gì" là chủ ngữ.', ne: '"को / के" भन्ने भाग कर्ता हो।', id: 'Bagian "siapa / apa" adalah subjek.' },
          { text: '「どうする」「どんなだ」「{何|なん}だ」を{述語|じゅつご}と{言|い}います。', en: 'The "does what / is like what / is what" part is the predicate.', zh: '"做什么""怎么样""是什么"的部分叫谓语。', ko: '"어떻게 하다", "어떠하다", "무엇이다"를 서술어라고 합니다.', vi: 'Phần "làm gì / như thế nào / là gì" là vị ngữ.', ne: '"के गर्छ / कस्तो छ / के हो" भन्ने भाग विधेय हो।', id: 'Bagian "melakukan apa / bagaimana / apa" adalah predikat.' },
          { text: '{日本語|にほんご}では、{述語|じゅつご}は{文|ぶん}の{最後|さいご}に{来|き}ます。', en: 'In Japanese, the predicate comes at the end of the sentence.', zh: '日语中，谓语在句末。', ko: '일본어에서 서술어는 문장 끝에 옵니다.', vi: 'Trong tiếng Nhật, vị ngữ đứng cuối câu.', ne: 'जापानीमा विधेय वाक्यको अन्त्यमा आउँछ।', id: 'Dalam bahasa Jepang, predikat ada di akhir kalimat.' }
        ],
        items: [
          { jp: '{鳥|とり}が{飛|と}ぶ。', meaning: t('A bird flies.', '鸟飞。', '새가 난다.', 'Con chim bay.', 'चरा उड्छ।', 'Burung terbang.'), note: '{主語|しゅご}：{鳥|とり}が ／ {述語|じゅつご}：{飛|と}ぶ（どうする）' },
          { jp: '{花|はな}がきれいだ。', meaning: t('The flower is pretty.', '花很美。', '꽃이 예쁘다.', 'Bông hoa đẹp.', 'फूल सुन्दर छ।', 'Bunganya indah.'), note: '{主語|しゅご}：{花|はな}が ／ {述語|じゅつご}：きれいだ（どんなだ）' },
          { jp: '{兄|あに}は{医者|いしゃ}だ。', meaning: t('My older brother is a doctor.', '我哥哥是医生。', '형(오빠)은 의사다.', 'Anh trai tôi là bác sĩ.', 'मेरो दाजु डाक्टर हुनुहुन्छ।', 'Kakak laki-laki saya dokter.'), note: '{主語|しゅご}：{兄|あに}は ／ {述語|じゅつご}：{医者|いしゃ}だ（{何|なん}だ）' },
          {
            jp: PASSAGE,
            meaning: t(
              'My house is near the station. Every morning I walk in the park with my dog. There is a big tree in the park.',
              '我家在车站附近。每天早上我和狗在公园散步。公园里有一棵大树。',
              '우리 집은 역 근처에 있습니다. 매일 아침 개와 공원을 걷습니다. 공원에는 큰 나무가 있습니다.',
              'Nhà tôi ở gần ga. Mỗi sáng tôi đi dạo trong công viên với con chó. Trong công viên có một cái cây lớn.',
              'मेरो घर स्टेसन नजिक छ। हरेक बिहान म कुकुरसँग पार्कमा हिँड्छु। पार्कमा ठूलो रूख छ।',
              'Rumah saya dekat stasiun. Setiap pagi saya berjalan di taman bersama anjing. Di taman ada pohon besar.'
            ),
            note: '{読|よ}んでから、テストに{答|こた}えましょう。'
          }
        ],
        practice: [
          { id: 'L4-s2-p1', type: 'choice', q: '「{鳥|とり}が{飛|と}ぶ。」の{主語|しゅご}は？', choices: ['{鳥|とり}が', '{飛|と}ぶ'], answer: '{鳥|とり}が' },
          { id: 'L4-s2-p2', type: 'choice', q: '「{花|はな}がきれいだ。」の{述語|じゅつご}は？', choices: ['きれいだ', '{花|はな}が'], answer: 'きれいだ' },
          {
            id: 'L4-s2-p3', type: 'choice', passage: PASSAGE, q: '{毎朝|まいあさ}、{何|なに}をしますか。',
            choices: ['{犬|いぬ}と{公園|こうえん}を{歩|ある}きます。', '{駅|えき}に{行|い}きます。', '{木|き}を{見|み}ます。', '{学校|がっこう}で{勉強|べんきょう}します。'],
            answer: '{犬|いぬ}と{公園|こうえん}を{歩|ある}きます。'
          }
        ],
        test: [
          { id: 'L4-s2-t1', type: 'choice', q: '「{兄|あに}は{医者|いしゃ}だ。」の{主語|しゅご}は？', choices: ['{兄|あに}は', '{医者|いしゃ}だ'], answer: '{兄|あに}は' },
          { id: 'L4-s2-t2', type: 'choice', q: '「{弟|おとうと}が{走|はし}る。」の{述語|じゅつご}は？', choices: ['{走|はし}る', '{弟|おとうと}が'], answer: '{走|はし}る' },
          {
            id: 'L4-s2-t3', type: 'choice', passage: PASSAGE, q: '{家|いえ}はどこにありますか。',
            choices: ['{駅|えき}の{近|ちか}く', '{公園|こうえん}の{中|なか}', '{学校|がっこう}の{前|まえ}', '{木|き}の{下|した}'],
            answer: '{駅|えき}の{近|ちか}く'
          },
          {
            id: 'L4-s2-t4', type: 'choice', passage: PASSAGE, q: '{公園|こうえん}には{何|なに}がありますか。',
            choices: ['{大|おお}きい{木|き}', '{大|おお}きい{家|いえ}', '{駅|えき}', '{学校|がっこう}'],
            answer: '{大|おお}きい{木|き}'
          },
          {
            id: 'L4-s2-t5', type: 'choice', q: '{日本語|にほんご}の{文|ぶん}で、{述語|じゅつご}はふつうどこに{来|き}ますか。',
            choices: ['{文|ぶん}の{最後|さいご}', '{文|ぶん}の{最初|さいしょ}', '{主語|しゅご}の{前|まえ}', 'どこでもよい'],
            answer: '{文|ぶん}の{最後|さいご}'
          }
        ]
      },

      // ---------------------------------------------------------------- s8
      {
        id: 's8',
        title: '{形容詞|けいようし}の{文|ぶん}',
        subtitle: t('Adjective sentences', '形容词句', '형용사 문장', 'Câu có tính từ', 'विशेषण भएका वाक्य', 'Kalimat kata sifat'),
        intro: [
          { text: '{形容詞|けいようし}には「い{形容詞|けいようし}」（{高|たか}い・{寒|さむ}い）と「な{形容詞|けいようし}」（{静|しず}か・きれい）があります。', en: 'There are i-adjectives (takai, samui) and na-adjectives (shizuka, kirei).', zh: '形容词分为"い形容词"（高い、寒い）和"な形容词"（静か、きれい）。', ko: '형용사에는 い형용사(高い·寒い)와 な형용사(静か·きれい)가 있습니다.', vi: 'Có tính từ đuôi i (takai, samui) và tính từ đuôi na (shizuka, kirei).', ne: 'い-विशेषण (たかい, さむい) र な-विशेषण (しずか, きれい) हुन्छन्।', id: 'Ada kata sifat-i (takai, samui) dan kata sifat-na (shizuka, kirei).' },
          { text: '{名詞|めいし}の{前|まえ}では、い{形容詞|けいようし}はそのまま、な{形容詞|けいようし}は「な」を{付|つ}けます（{高|たか}い{山|やま}・{静|しず}かな{町|まち}）。', en: 'Before a noun, i-adjectives stay the same; na-adjectives add na (takai yama, shizuka na machi).', zh: '在名词前，い形容词直接用，な形容词加"な"（高い山、静かな町）。', ko: '명사 앞에서 い형용사는 그대로, な형용사는 な를 붙입니다(高い山·静かな町).', vi: 'Trước danh từ, tính từ i giữ nguyên; tính từ na thêm "na" (takai yama, shizuka na machi).', ne: 'नामअघि い-विशेषण उस्तै रहन्छ; な-विशेषणमा な थपिन्छ (たかい やま, しずかな まち)।', id: 'Sebelum kata benda, kata sifat-i tetap; kata sifat-na ditambah na (takai yama, shizuka na machi).' },
          { text: '{否定|ひてい}：い{形容詞|けいようし}は「〜くないです」、な{形容詞|けいようし}は「〜じゃないです」。「いい」は「よくないです」になります。', en: 'Negative: i-adj → 〜kunai desu; na-adj → 〜ja nai desu. ii becomes yokunai desu.', zh: '否定：い形容词变成"〜くないです"，な形容词变成"〜じゃないです"。"いい"变成"よくないです"。', ko: '부정: い형용사는 "〜くないです", な형용사는 "〜じゃないです". いい는 よくないです가 됩니다.', vi: 'Phủ định: tính từ i → 〜kunai desu; tính từ na → 〜ja nai desu. ii thành yokunai desu.', ne: 'नकारात्मक: い-विशेषण → 〜くないです, な-विशेषण → 〜じゃないです। いい → よくないです।', id: 'Bentuk negatif: kata sifat-i → 〜kunai desu; kata sifat-na → 〜ja nai desu. ii menjadi yokunai desu.' }
        ],
        items: [
          { jp: '{今日|きょう}は{寒|さむ}いです。', meaning: t('It is cold today.', '今天很冷。', '오늘은 춥습니다.', 'Hôm nay trời lạnh.', 'आज जाडो छ।', 'Hari ini dingin.') },
          { jp: '{高|たか}い{山|やま}', meaning: t('a high mountain', '高山', '높은 산', 'ngọn núi cao', 'अग्लो पहाड', 'gunung yang tinggi'), note: 'い{形容詞|けいようし}＋{名詞|めいし}' },
          { jp: '{静|しず}かな{町|まち}', meaning: t('a quiet town', '安静的小镇', '조용한 마을', 'thị trấn yên tĩnh', 'शान्त सहर', 'kota yang tenang'), note: 'な{形容詞|けいようし}＋な＋{名詞|めいし}' },
          { jp: 'この{部屋|へや}は{広|ひろ}くないです。', meaning: t('This room is not spacious.', '这个房间不宽敞。', '이 방은 넓지 않습니다.', 'Căn phòng này không rộng.', 'यो कोठा फराकिलो छैन।', 'Kamar ini tidak luas.') },
          { jp: 'この{公園|こうえん}はきれいじゃないです。', meaning: t('This park is not clean.', '这个公园不干净。', '이 공원은 깨끗하지 않습니다.', 'Công viên này không sạch.', 'यो पार्क सफा छैन।', 'Taman ini tidak bersih.'), note: '「きれい」は「い」で{終|お}わりますが、な{形容詞|けいようし}です。' },
          { jp: '{天気|てんき}がよくないです。', meaning: t('The weather is not good.', '天气不好。', '날씨가 좋지 않습니다.', 'Thời tiết không tốt.', 'मौसम राम्रो छैन।', 'Cuacanya tidak bagus.') },
          { jp: '{昨日|きのう}は{暑|あつ}かったです。', meaning: t('It was hot yesterday.', '昨天很热。', '어제는 더웠습니다.', 'Hôm qua trời nóng.', 'हिजो गर्मी थियो।', 'Kemarin panas.'), note: '{過去|かこ}：い{形容詞|けいようし}は「〜かったです」、な{形容詞|けいようし}は「〜でした」' }
        ],
        practice: [
          { id: 'L4-s8-p1', type: 'fill', q: '{静|しず}か＿＿{町|まち}に{住|す}んでいます。', choices: ['な', 'い', 'の', 'く'], answer: 'な' },
          { id: 'L4-s8-p2', type: 'fill', q: 'この{部屋|へや}は{広|ひろ}＿＿ないです。', choices: ['く', 'い', 'な', 'じゃ'], answer: 'く' },
          { id: 'L4-s8-p3', type: 'choice', q: '「いいです」の{否定|ひてい}はどれですか。', choices: ['よくないです', 'いくないです', 'いいじゃないです', 'よいないです'], answer: 'よくないです' }
        ],
        test: [
          { id: 'L4-s8-t1', type: 'fill', q: 'この{公園|こうえん}はきれい＿＿ないです。', choices: ['じゃ', 'く', 'な', 'い'], answer: 'じゃ' },
          { id: 'L4-s8-t2', type: 'fill', q: '{高|たか}＿＿{山|やま}に{登|のぼ}りました。', choices: ['い', 'な', 'く', 'の'], answer: 'い' },
          { id: 'L4-s8-t3', type: 'choice', q: '「{暑|あつ}いです」の{過去|かこ}の{形|かたち}はどれですか。', choices: ['{暑|あつ}かったです', '{暑|あつ}いでした', '{暑|あつ}くないです', '{暑|あつ}だったです'], answer: '{暑|あつ}かったです' },
          { id: 'L4-s8-t4', type: 'picture', image: '🥶', imageLabel: 'cold', q: '{今日|きょう}は＿＿です。', choices: ['{寒|さむ}い', '{暑|あつ}い', '{高|たか}い', '{静|しず}か'], answer: '{寒|さむ}い' },
          { id: 'L4-s8-t5', type: 'choice', q: 'な{形容詞|けいようし}はどれですか。', choices: ['{元気|げんき}', '{大|おお}きい', '{寒|さむ}い', '{新|あたら}しい'], answer: '{元気|げんき}' },
          { id: 'L4-s8-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{東京|とうきょう}', 'は', 'にぎやかな', '{町|まち}', 'です'] }
        ]
      },

      // ---------------------------------------------------------------- s9
      {
        id: 's9',
        title: '{時間|じかん}の{順番|じゅんばん}',
        subtitle: t('Sequence words (first, next, finally)', '表示顺序的词（首先、然后、最后）', '순서를 나타내는 말 (먼저·다음에·마지막으로)', 'Từ chỉ thứ tự (trước tiên, tiếp theo, cuối cùng)', 'क्रम जनाउने शब्द (पहिले, त्यसपछि, अन्त्यमा)', 'Kata urutan (pertama, lalu, terakhir)'),
        intro: [
          { text: '{順番|じゅんばん}を{説明|せつめい}するときは、「まず」「つぎに」「それから」「{最後|さいご}に」を{使|つか}います。', en: 'To explain steps in order, use mazu, tsugi ni, sorekara, saigo ni.', zh: '说明顺序时用"まず""つぎに""それから""最後に"。', ko: '순서를 설명할 때는 "まず", "つぎに", "それから", "最後に"를 씁니다.', vi: 'Khi giải thích thứ tự, dùng mazu, tsugi ni, sorekara, saigo ni.', ne: 'क्रम बताउँदा まず, つぎに, それから, さいごに प्रयोग गरिन्छ।', id: 'Untuk menjelaskan urutan, gunakan mazu, tsugi ni, sorekara, saigo ni.' },
          { text: '「〜てから」は「〜の{後|あと}で」という{意味|いみ}です（{手|て}を{洗|あら}ってから{食|た}べます）。', en: '〜te kara means "after doing ~" (wash your hands, then eat).', zh: '"〜てから"意思是"做完〜之后"（洗完手再吃）。', ko: '"〜てから"는 "~한 후에"라는 뜻입니다(손을 씻고 나서 먹습니다).', vi: '〜te kara nghĩa là "sau khi làm ~" (rửa tay rồi mới ăn).', ne: '〜てから को अर्थ "~गरेपछि" हो (हात धोएपछि खान्छु)।', id: '〜te kara berarti "setelah ~" (cuci tangan dulu, lalu makan).' },
          { text: 'ごみの{出|だ}し{方|かた}や{料理|りょうり}の{作|つく}り{方|かた}など、{生活|せいかつ}の{説明|せつめい}でよく{使|つか}います。', en: 'You often see these in daily-life instructions, like trash rules or recipes.', zh: '在扔垃圾的方法、做菜的方法等生活说明中经常用到。', ko: '쓰레기 버리는 법이나 요리법 등 생활 안내에서 자주 씁니다.', vi: 'Thường dùng trong hướng dẫn sinh hoạt như cách đổ rác, cách nấu ăn.', ne: 'फोहोर फाल्ने तरिका, खाना बनाउने तरिका जस्ता दैनिक निर्देशनमा धेरै प्रयोग हुन्छ।', id: 'Sering dipakai dalam petunjuk sehari-hari, seperti cara membuang sampah atau resep.' }
        ],
        items: [
          { jp: 'まず', reading: 'mazu', meaning: t('first', '首先', '먼저', 'trước tiên', 'पहिले', 'pertama-tama'), sentence: 'まず、お{湯|ゆ}を{沸|わ}かします。' },
          { jp: 'つぎに', reading: 'tsugi ni', meaning: t('next', '接着；其次', '다음에', 'tiếp theo', 'त्यसपछि', 'berikutnya'), sentence: 'つぎに、めんを{入|い}れます。' },
          { jp: 'それから', reading: 'sorekara', meaning: t('and then', '然后', '그리고 나서', 'sau đó', 'अनि', 'lalu'), sentence: 'それから、{三分|さんぷん}{待|ま}ちます。' },
          { jp: '{最後|さいご}に', reading: 'saigo ni', meaning: t('finally; lastly', '最后', '마지막으로', 'cuối cùng', 'अन्त्यमा', 'terakhir'), sentence: '{最後|さいご}に、スープを{入|い}れます。' },
          { jp: '〜てから', reading: '~te kara', meaning: t('after doing ~', '做完～之后', '~하고 나서', 'sau khi ~', '~गरेपछि', 'setelah ~'), sentence: '{手|て}を{洗|あら}ってから、ごはんを{食|た}べます。' },
          { jp: '〜{前|まえ}に', reading: '~mae ni', meaning: t('before ~', '在～之前', '~하기 전에', 'trước khi ~', '~गर्नुअघि', 'sebelum ~'), sentence: '{寝|ね}る{前|まえ}に、{歯|は}をみがきます。' }
        ],
        practice: [
          { id: 'L4-s9-p1', type: 'fill', q: '{手|て}を{洗|あら}って＿＿、ごはんを{食|た}べます。', choices: ['から', 'まで', 'まえ', 'あと'], answer: 'から' },
          { id: 'L4-s9-p2', type: 'fill', q: '{寝|ね}る＿＿に、{歯|は}をみがきます。', choices: ['{前|まえ}', '{後|あと}', 'から', 'まず'], answer: '{前|まえ}' },
          {
            id: 'L4-s9-p3', type: 'choice', passage: RECIPE, q: 'お{湯|ゆ}を{入|い}れる{前|まえ}に、{何|なに}をしますか。',
            choices: ['ふたを{半分|はんぶん}{開|あ}けます。', '{三分|さんぷん}{待|ま}ちます。', 'よく{混|ま}ぜます。', '{食|た}べます。'],
            answer: 'ふたを{半分|はんぶん}{開|あ}けます。'
          }
        ],
        test: [
          {
            id: 'L4-s9-t1', type: 'choice', passage: RECIPE, q: 'お{湯|ゆ}を{入|い}れてから、{何分|なんぷん}{待|ま}ちますか。',
            choices: ['{三分|さんぷん}', '{五分|ごふん}', '{一分|いっぷん}', '{十分|じゅっぷん}'],
            answer: '{三分|さんぷん}'
          },
          {
            id: 'L4-s9-t2', type: 'choice', passage: RECIPE, q: '{最後|さいご}に{何|なに}をしますか。',
            choices: ['よく{混|ま}ぜて{食|た}べます。', 'ふたを{開|あ}けます。', 'お{湯|ゆ}を{入|い}れます。', '{三分|さんぷん}{待|ま}ちます。'],
            answer: 'よく{混|ま}ぜて{食|た}べます。'
          },
          {
            id: 'L4-s9-t3', type: 'order', q: '{順番|じゅんばん}を{表|あらわ}す{言葉|ことば}を、{正|ただ}しい{順番|じゅんばん}にならべましょう。',
            answer: ['まず', 'つぎに', 'それから', '{最後|さいご}に'],
            alternatives: [['まず', 'それから', 'つぎに', '{最後|さいご}に']]
          },
          { id: 'L4-s9-t4', type: 'fill', q: '（{最初|さいしょ}の{手順|てじゅん}）＿＿、ごみを{分|わ}けます。つぎに、{袋|ふくろ}に{入|い}れます。', choices: ['まず', '{最後|さいご}に', 'それから', 'つぎに'], answer: 'まず' },
          { id: 'L4-s9-t5', type: 'fill', q: 'シャワーを{浴|あ}び＿＿、{寝|ね}ます。', choices: ['てから', '{前|まえ}に', 'まず', 'まで'], answer: 'てから' },
          {
            id: 'L4-s9-t6', type: 'choice', q: '「{朝|あさ}ごはんを{食|た}べる{前|まえ}に、{散歩|さんぽ}します。」{先|さき}にすることはどれですか。',
            choices: ['{散歩|さんぽ}', '{朝|あさ}ごはん', '{両方|りょうほう}{同|おな}じ{時間|じかん}', 'どちらもしない'],
            answer: '{散歩|さんぽ}'
          }
        ]
      },

      // ---------------------------------------------------------------- s10
      {
        id: 's10',
        title: '{短|みじか}い{文章|ぶんしょう}を{読|よ}む',
        subtitle: t('Reading short texts', '阅读短文', '짧은 글 읽기', 'Đọc đoạn văn ngắn', 'छोटो पाठ पढ्ने', 'Membaca teks pendek'),
        intro: [
          { text: '{文章|ぶんしょう}を{読|よ}むときは、まず「いつ・どこで・だれが・{何|なに}をした」を{探|さが}しましょう。', en: 'When reading, first look for when, where, who, and what happened.', zh: '阅读文章时，先找"什么时候、在哪里、谁、做了什么"。', ko: '글을 읽을 때는 먼저 "언제·어디서·누가·무엇을 했는지"를 찾읍시다.', vi: 'Khi đọc, trước tiên hãy tìm "khi nào, ở đâu, ai, đã làm gì".', ne: 'पढ्दा पहिले "कहिले, कहाँ, कसले, के गर्‍यो" खोज्नुहोस्।', id: 'Saat membaca, cari dulu kapan, di mana, siapa, dan melakukan apa.' },
          { text: '{質問|しつもん}を{先|さき}に{読|よ}むと、{答|こた}えを{見|み}つけやすくなります。', en: 'Reading the question first makes the answer easier to find.', zh: '先看问题，更容易找到答案。', ko: '질문을 먼저 읽으면 답을 찾기 쉬워집니다.', vi: 'Đọc câu hỏi trước sẽ dễ tìm câu trả lời hơn.', ne: 'पहिले प्रश्न पढे उत्तर भेट्न सजिलो हुन्छ।', id: 'Membaca pertanyaan lebih dulu membuat jawaban lebih mudah ditemukan.' },
          { text: '{日記|にっき}やお{知|し}らせなど、{生活|せいかつ}の{中|なか}の{文章|ぶんしょう}を{読|よ}んでみましょう。', en: "Let's read everyday texts like a diary and a notice.", zh: '来读读日记、通知等生活中的文章吧。', ko: '일기나 안내문 등 생활 속 글을 읽어 봅시다.', vi: 'Hãy thử đọc các văn bản đời thường như nhật ký, thông báo.', ne: 'डायरी र सूचना जस्ता दैनिक जीवनका पाठ पढौँ।', id: 'Mari membaca teks sehari-hari seperti buku harian dan pengumuman.' }
        ],
        items: [
          {
            jp: DIARY,
            meaning: t(
              'On Sunday I went to the sea with a friend. It took one hour by train. The sea was very beautiful. We ate rice balls for lunch. In the evening I went home. It was a lot of fun.',
              '星期天，我和朋友去了海边。坐电车花了一个小时。大海非常漂亮。午饭吃了饭团。傍晚回到了家。非常开心。',
              '일요일에 저는 친구와 바다에 갔습니다. 전철로 한 시간 걸렸습니다. 바다는 아주 예뻤습니다. 점심으로 주먹밥을 먹었습니다. 저녁때 집에 돌아왔습니다. 아주 즐거웠습니다.',
              'Chủ nhật, tôi đi biển với bạn. Đi tàu điện mất một tiếng. Biển rất đẹp. Bữa trưa chúng tôi ăn cơm nắm. Chiều tối tôi về nhà. Rất vui.',
              'आइतबार म साथीसँग समुद्र गएँ। रेलमा एक घण्टा लाग्यो। समुद्र धेरै सुन्दर थियो। दिउँसोको खानामा ओनिगिरी खायौँ। साँझ घर फर्किएँ। धेरै रमाइलो भयो।',
              'Hari Minggu saya pergi ke laut bersama teman. Naik kereta memakan waktu satu jam. Lautnya sangat indah. Kami makan onigiri untuk makan siang. Sore hari saya pulang. Sangat menyenangkan.'
            ),
            note: '「いつ」「だれと」「どこへ」「{何|なに}で」を{探|さが}しましょう。'
          },
          {
            jp: NOTICE,
            meaning: t(
              'Notice about trash days: Burnable trash is on Mondays and Thursdays. Put it out by 8 a.m. Bottles and cans are on Wednesdays. Please do not put out trash on Sundays.',
              '【垃圾日通知】可燃垃圾在星期一和星期四。请在早上八点前扔出。瓶子和罐子在星期三。星期天请不要扔垃圾。',
              '[쓰레기 배출일 안내] 타는 쓰레기는 월요일과 목요일입니다. 아침 8시까지 내놓아 주세요. 병과 캔은 수요일입니다. 일요일에는 내놓지 마세요.',
              '[Thông báo ngày đổ rác] Rác cháy được vào thứ Hai và thứ Năm. Hãy bỏ ra trước 8 giờ sáng. Chai và lon vào thứ Tư. Chủ nhật xin đừng bỏ rác.',
              '[फोहोर फाल्ने दिनको सूचना] बल्ने फोहोर सोमबार र बिहीबार हो। बिहान ८ बजेभित्र निकाल्नुहोस्। बोतल र क्यान बुधबार हो। आइतबार फोहोर ननिकाल्नुहोस्।',
              '[Pengumuman hari sampah] Sampah yang bisa dibakar pada hari Senin dan Kamis. Keluarkan sebelum jam 8 pagi. Botol dan kaleng pada hari Rabu. Jangan mengeluarkan sampah pada hari Minggu.'
            )
          },
          { jp: '〜までに', reading: '~made ni', meaning: t('by (a deadline)', '在～之前（期限）', '~까지 (기한)', 'trước (hạn chót)', '~सम्ममा (समयसीमा)', 'paling lambat ~'), sentence: '{八時|はちじ}までに{出|だ}してください。', note: '「まで」は{続|つづ}く{時間|じかん}の{終|お}わり、「までに」は{締|し}め{切|き}りです。' },
          { jp: '〜ないでください', reading: '~naide kudasai', meaning: t('please don\'t ~', '请不要～', '~하지 마세요', 'xin đừng ~', 'कृपया ~नगर्नुहोस्', 'tolong jangan ~'), sentence: 'ここに{自転車|じてんしゃ}を{止|と}めないでください。' },
          { jp: '〜かかりました', reading: '~kakarimashita', meaning: t('it took (time / money)', '花了（时间／钱）', '(시간·돈이) 걸렸습니다', 'đã mất (thời gian / tiền)', '(समय / पैसा) लाग्यो', 'memakan (waktu / biaya)'), sentence: '{電車|でんしゃ}で{一時間|いちじかん}かかりました。' }
        ],
        practice: [
          { id: 'L4-s10-p1', type: 'choice', passage: DIARY, q: 'だれと{海|うみ}へ{行|い}きましたか。', choices: ['{友|とも}だち', '{家族|かぞく}', '{先生|せんせい}', '{会社|かいしゃ}の{人|ひと}'], answer: '{友|とも}だち' },
          { id: 'L4-s10-p2', type: 'choice', passage: DIARY, q: '{何|なに}で{海|うみ}へ{行|い}きましたか。', choices: ['{電車|でんしゃ}', 'バス', '{車|くるま}', '{自転車|じてんしゃ}'], answer: '{電車|でんしゃ}' },
          { id: 'L4-s10-p3', type: 'choice', passage: DIARY, q: '{昼|ひる}ごはんに{何|なに}を{食|た}べましたか。', choices: ['おにぎり', 'パン', 'ラーメン', 'すし'], answer: 'おにぎり' },
          { id: 'L4-s10-p4', type: 'fill', q: '（ごみを{出|だ}す{期限|きげん}）{朝|あさ}{八時|はちじ}＿＿ごみを{出|だ}してください。', choices: ['までに', 'まで', 'しか', 'で'], answer: 'までに' }
        ],
        test: [
          { id: 'L4-s10-t1', type: 'choice', passage: DIARY, q: '{海|うみ}はどうでしたか。', choices: ['とてもきれいでした。', '{人|ひと}が{多|おお}かったです。', '{寒|さむ}かったです。', 'きれいじゃなかったです。'], answer: 'とてもきれいでした。' },
          { id: 'L4-s10-t2', type: 'choice', passage: DIARY, q: '{電車|でんしゃ}で、どのくらいかかりましたか。', choices: ['{一時間|いちじかん}', '{二時間|にじかん}', '{三十分|さんじゅっぷん}', '{一日|いちにち}'], answer: '{一時間|いちじかん}' },
          { id: 'L4-s10-t3', type: 'choice', passage: NOTICE, q: '{燃|も}えるごみは{何曜日|なんようび}ですか。', choices: ['{月曜日|げつようび}と{木曜日|もくようび}', '{水曜日|すいようび}', '{日曜日|にちようび}', '{火曜日|かようび}と{金曜日|きんようび}'], answer: '{月曜日|げつようび}と{木曜日|もくようび}' },
          { id: 'L4-s10-t4', type: 'choice', passage: NOTICE, q: 'びんは、いつ{出|だ}しますか。', choices: ['{水曜日|すいようび}', '{月曜日|げつようび}', '{木曜日|もくようび}', '{日曜日|にちようび}'], answer: '{水曜日|すいようび}' },
          {
            id: 'L4-s10-t5', type: 'choice', passage: NOTICE, q: '{正|ただ}しいのはどれですか。',
            choices: ['ごみは{朝|あさ}{八時|はちじ}までに{出|だ}す。', '{日曜日|にちようび}にかんを{出|だ}す。', '{燃|も}えるごみは{夜|よる}に{出|だ}す。', 'びんとかんは{月曜日|げつようび}に{出|だ}す。'],
            answer: 'ごみは{朝|あさ}{八時|はちじ}までに{出|だ}す。'
          },
          { id: 'L4-s10-t6', type: 'choice', passage: NOTICE, q: '{木曜日|もくようび}の{朝|あさ}、{何|なに}を{出|だ}しますか。', choices: ['{燃|も}えるごみ', 'びん', 'かん', '{何|なに}も{出|だ}さない'], answer: '{燃|も}えるごみ' }
        ]
      }
    ]
  });
})();
