/** レベル10：ニュース・論理的な文章（書き言葉・接続表現・ニュース語彙・抽象語・N2/N1文法・意見文・グラフ・長文読解） */
(function () {
  'use strict';

  // 読解用の文章（オリジナル）
  const IKEN = '{最近|さいきん}、{紙|かみ}の{本|ほん}を{読|よ}む{人|ひと}が{減|へ}っている。{確|たし}かに、{電子書籍|でんししょせき}は{軽|かる}くて{便利|べんり}だ。しかし、{私|わたし}は{子|こ}どもにはまず{紙|かみ}の{本|ほん}を{与|あた}えるべきだと{考|かんが}える。なぜなら、{紙|かみ}の{本|ほん}はページをめくる{手|て}の{感覚|かんかく}とともに、{内容|ないよう}が{記憶|きおく}に{残|のこ}りやすいからだ。{実際|じっさい}、ある{調査|ちょうさ}では、{紙|かみ}で{読|よ}んだグループのほうが{内容|ないよう}をよく{覚|おぼ}えていたという。';

  const GRAPH = '【{市立|しりつ}{図書館|としょかん}の{年間|ねんかん}{利用者数|りようしゃすう}】 2019{年|ねん}：5{万人|まんにん} ／ 2020{年|ねん}：2{万人|まんにん} ／ 2021{年|ねん}：3{万人|まんにん} ／ 2022{年|ねん}：3{万人|まんにん}';

  const AKIYA = '{日本|にほん}では{空|あ}き{家|や}が{増|ふ}えている。{持|も}ち{主|ぬし}が{亡|な}くなった{後|あと}、{住|す}む{人|ひと}がいないまま{放置|ほうち}される{家|いえ}が{多|おお}いのだ。{一方|いっぽう}で、これを{地域|ちいき}の{資源|しげん}として{活用|かつよう}しようという{動|うご}きも{広|ひろ}がっている。';

  const CHOUBUN =
    '{近年|きんねん}、{地方|ちほう}の{小|ちい}さな{町|まち}で「{関係人口|かんけいじんこう}」という{言葉|ことば}が{注目|ちゅうもく}されている。{関係人口|かんけいじんこう}とは、その{町|まち}に{住|す}んではいないが、{祭|まつ}りの{手伝|てつだ}いや{特産品|とくさんひん}の{購入|こうにゅう}などを{通|つう}じて、{継続的|けいぞくてき}に{関|かか}わる{人々|ひとびと}のことである。\n' +
    '{人口|じんこう}{減少|げんしょう}が{進|すす}む{地域|ちいき}にとって、{移住者|いじゅうしゃ}を{増|ふ}やすことは{簡単|かんたん}ではない。{仕事|しごと}や{住|す}まいを{変|か}えるのは、{個人|こじん}にとって{大|おお}きな{決断|けつだん}だからだ。{一方|いっぽう}、{関係人口|かんけいじんこう}であれば、{住|す}む{場所|ばしょ}を{変|か}えずに{参加|さんか}できるため、{気軽|きがる}に{始|はじ}められる。\n' +
    'もちろん、{関係人口|かんけいじんこう}が{増|ふ}えるだけで{地域|ちいき}の{課題|かだい}がすべて{解決|かいけつ}するわけではない。しかし、{外|そと}からの{新|あたら}しい{視点|してん}は、{住民|じゅうみん}が{気|き}づかなかった{町|まち}の{魅力|みりょく}を{発見|はっけん}するきっかけになる。{地域|ちいき}の{未来|みらい}を{考|かんが}えるうえで、{関係人口|かんけいじんこう}を{育|そだ}てる{視点|してん}は{欠|か}かせないと{言|い}えるだろう。';

  IJC.registerLevel({
    id: 'L10',
    order: 10,
    jlpt: 'N2〜N1',
    title: 'ニュース・{論理的|ろんりてき}な{文章|ぶんしょう}',
    description: '{新聞|しんぶん}やニュース、{意見文|いけんぶん}など、かたい{文章|ぶんしょう}を{読|よ}む{力|ちから}をつけます。',
    summary: {
      en: 'Build the skills to read news, opinion pieces and other formal, logical writing.',
      zh: '培养阅读新闻、评论文章等正式、有逻辑的文章的能力。',
      ko: '뉴스, 의견문 등 딱딱하고 논리적인 글을 읽는 힘을 기릅니다.',
      vi: 'Rèn luyện khả năng đọc tin tức, bài nghị luận và các văn bản trang trọng, logic.',
      ne: 'समाचार, विचार-लेख र अन्य औपचारिक, तार्किक लेख पढ्ने क्षमता बढाउनुहोस्।',
      id: 'Melatih kemampuan membaca berita, tulisan opini, dan teks formal yang logis.'
    },
    topics: [
      '{書|か}き{言葉|ことば}（である{体|たい}）・{接続表現|せつぞくひょうげん}',
      'ニュースの{語彙|ごい}・{抽象的|ちゅうしょうてき}な{言葉|ことば}',
      '{文法|ぶんぽう}（N2・N1）',
      '{意見文|いけんぶん}・グラフの{説明|せつめい}',
      '{長文|ちょうぶん}{読解|どっかい}'
    ],
    stages: [
      // ------------------------------------------------------------ s1
      {
        id: 's1',
        title: '{書|か}き{言葉|ことば}（である{体|たい}）',
        subtitle: {
          en: 'Written style (the “de aru” form)',
          zh: '书面语（である体）',
          ko: '문어체 (である체)',
          vi: 'Văn viết (thể “de aru”)',
          ne: 'लेख्य शैली (“दे आरु” रूप)',
          id: 'Gaya tulisan (bentuk “de aru”)'
        },
        intro: [
          {
            text: '{新聞|しんぶん}や{論文|ろんぶん}、レポートは「だ・である{体|たい}」で{書|か}きます。',
            en: 'Newspapers, papers and reports are written in the plain “da / de aru” style.',
            zh: '报纸、论文、报告用「だ・である体」书写。',
            ko: '신문, 논문, 리포트는 “だ・である체”로 씁니다.',
            vi: 'Báo chí, luận văn, báo cáo được viết bằng thể “da / de aru”.',
            ne: 'पत्रिका, शोधपत्र र रिपोर्ट “दा / दे आरु” शैलीमा लेखिन्छन्।',
            id: 'Koran, makalah, dan laporan ditulis dengan gaya “da / de aru”.'
          },
          {
            text: '「です・ます」を「だ・である」に、{話|はな}し{言葉|ことば}を{書|か}き{言葉|ことば}に{変|か}えます。',
            en: 'Change “desu / masu” to “da / de aru”, and spoken words to written words.',
            zh: '把「です・ます」改成「だ・である」，把口语改成书面语。',
            ko: '“です・ます”를 “だ・である”로, 구어를 문어로 바꿉니다.',
            vi: 'Đổi “desu / masu” thành “da / de aru”, đổi văn nói thành văn viết.',
            ne: '“देस् / मास्” लाई “दा / दे आरु” मा, र बोलीचालीका शब्दलाई लेख्य शब्दमा बदल्नुहोस्।',
            id: 'Ubah “desu / masu” menjadi “da / de aru”, dan kata lisan menjadi kata tulisan.'
          },
          {
            text: '{例|れい}：「でも」→「しかし」、「だから」→「そのため」、「とても」→「{非常|ひじょう}に」',
            en: 'Examples: demo → shikashi, dakara → sono tame, totemo → hijō ni.',
            zh: '例：「でも」→「しかし」、「だから」→「そのため」、「とても」→「非常に」',
            ko: '예: “でも”→“しかし”, “だから”→“そのため”, “とても”→“非常に”',
            vi: 'Ví dụ: demo → shikashi, dakara → sono tame, totemo → hijō ni.',
            ne: 'उदाहरण: देमो → सिकासि, दाकारा → सोनो तामे, तोतेमो → हिजोउ नि।',
            id: 'Contoh: demo → shikashi, dakara → sono tame, totemo → hijō ni.'
          }
        ],
        items: [
          {
            jp: '〜である', reading: '~de aru',
            meaning: { en: 'is (written style of “da / desu”)', zh: '是（「だ・です」的书面形式）', ko: '~이다 (“だ・です”의 문어체)', vi: 'là (dạng văn viết của “da / desu”)', ne: 'हो (“दा / देस्” को लेख्य रूप)', id: 'adalah (bentuk tulisan dari “da / desu”)' },
            sentence: '{日本|にほん}は{島国|しまぐに}である。'
          },
          {
            jp: '〜ではない', reading: '~de wa nai',
            meaning: { en: 'is not (written style)', zh: '不是（书面）', ko: '~이 아니다 (문어체)', vi: 'không phải là (văn viết)', ne: 'होइन (लेख्य)', id: 'bukan (gaya tulisan)' },
            sentence: 'これは{簡単|かんたん}な{問題|もんだい}ではない。'
          },
          {
            jp: '〜ており', reading: '~te ori',
            meaning: { en: '“is doing, and…” (written form of “~te ite”)', zh: '正在……而且（「〜ていて」的书面形式）', ko: '~하고 있으며 (“~ていて”의 문어체)', vi: 'đang… và (dạng viết của “~te ite”)', ne: 'गर्दै छ र… (“~ते इते” को लेख्य रूप)', id: 'sedang… dan (bentuk tulisan dari “~te ite”)' },
            sentence: '{人口|じんこう}は{減|へ}っており、{働|はたら}き{手|て}も{不足|ふそく}している。'
          },
          {
            jp: '〜と{考|かんが}えられる', reading: '~to kangaerareru',
            meaning: { en: 'it is thought that ~', zh: '可以认为～', ko: '~라고 생각된다', vi: 'có thể cho rằng ~', ne: '~ भन्ने मानिन्छ', id: 'dapat dianggap bahwa ~' }
          },
          {
            jp: '〜のではないだろうか', reading: '~no de wa nai darō ka',
            meaning: { en: 'Isn’t it the case that ~? (soft claim)', zh: '难道不是～吗？（委婉主张）', ko: '~이 아닐까? (완곡한 주장)', vi: 'Chẳng phải là ~ sao? (khẳng định nhẹ nhàng)', ne: 'के ~ होइन र? (नरम दाबी)', id: 'Bukankah ~? (pendapat yang halus)' }
          },
          {
            jp: '〜なければならない', reading: '~nakereba naranai',
            meaning: { en: 'must ~', zh: '必须～', ko: '~해야 한다', vi: 'phải ~', ne: '~ गर्नैपर्छ', id: 'harus ~' },
            note: '{話|はな}し{言葉|ことば}の「〜なきゃ」「〜ないと」は{使|つか}いません'
          },
          {
            jp: '{非常|ひじょう}に', reading: 'hijō ni',
            meaning: { en: 'very; extremely (written)', zh: '非常', ko: '매우', vi: 'rất; vô cùng', ne: 'अत्यन्तै', id: 'sangat' },
            note: '＝とても'
          },
          {
            jp: '{最|もっと}も', reading: 'mottomo',
            meaning: { en: 'the most (written)', zh: '最', ko: '가장', vi: 'nhất', ne: 'सबैभन्दा', id: 'paling' },
            note: '＝いちばん'
          }
        ],
        practice: [
          { id: 'L10-s1-p1', type: 'choice', q: '「{学生|がくせい}です」を「である{体|たい}」にすると？', choices: ['{学生|がくせい}である', '{学生|がくせい}でございます', '{学生|がくせい}っす', '{学生|がくせい}なんです'], answer: '{学生|がくせい}である' },
          { id: 'L10-s1-p2', type: 'fill', q: '（{書|か}き{言葉|ことば}で）「とても{大切|たいせつ}だ」→「＿＿{重要|じゅうよう}である」', choices: ['{非常|ひじょう}に', 'すごく', 'めっちゃ', 'マジで'], answer: '{非常|ひじょう}に' },
          { id: 'L10-s1-p3', type: 'choice', q: '{書|か}き{言葉|ことば}として{最|もっと}も{適切|てきせつ}なのは？', choices: ['この{問題|もんだい}は{解決|かいけつ}しなければならない。', 'この{問題|もんだい}、{解決|かいけつ}しなきゃ。', 'この{問題|もんだい}は{解決|かいけつ}しないとね。', 'この{問題|もんだい}って{解決|かいけつ}しなくちゃだめじゃん。'], answer: 'この{問題|もんだい}は{解決|かいけつ}しなければならない。' }
        ],
        test: [
          { id: 'L10-s1-t1', type: 'fill', q: '（{書|か}き{言葉|ことば}で）{物価|ぶっか}が＿＿、{生活|せいかつ}が{苦|くる}しくなっている。', choices: ['{上|あ}がっており', '{上|あ}がっちゃって', '{上|あ}がってて', '{上|あ}がってるし'], answer: '{上|あ}がっており' },
          { id: 'L10-s1-t2', type: 'choice', q: '「だから」を{書|か}き{言葉|ことば}にすると？', choices: ['そのため', 'だって', 'じゃあ', 'ってことで'], answer: 'そのため' },
          { id: 'L10-s1-t3', type: 'choice', q: '「〜のではないだろうか」の{働|はたら}きは？', choices: ['{自分|じぶん}の{意見|いけん}を{控|ひか}えめに{述|の}べる', '{強|つよ}く{命令|めいれい}する', '{過去|かこ}のことを{話|はな}す', '{相手|あいて}を{誘|さそ}う'], answer: '{自分|じぶん}の{意見|いけん}を{控|ひか}えめに{述|の}べる' },
          { id: 'L10-s1-t4', type: 'fill', q: '（{書|か}き{言葉|ことば}で）{若者|わかもの}の{読書|どくしょ}{時間|じかん}は{減|へ}っていると＿＿。', choices: ['{考|かんが}えられる', '{考|かんが}えちゃう', '{思|おも}うんです', '{思|おも}っちゃった'], answer: '{考|かんが}えられる' },
          { id: 'L10-s1-t5', type: 'choice', q: 'である{体|たい}で{書|か}かれた{文|ぶん}は？', choices: ['{地球|ちきゅう}の{平均|へいきん}{気温|きおん}は{上昇|じょうしょう}している。', '{地球|ちきゅう}の{平均|へいきん}{気温|きおん}は{上昇|じょうしょう}しています。', '{地球|ちきゅう}の{気温|きおん}、{上|あ}がってるよね。', '{地球|ちきゅう}の{気温|きおん}が{上|あ}がってございます。'], answer: '{地球|ちきゅう}の{平均|へいきん}{気温|きおん}は{上昇|じょうしょう}している。' },
          { id: 'L10-s1-t6', type: 'fill', q: '（{書|か}き{言葉|ことば}で）この{町|まち}で＿＿{古|ふる}い{建物|たてもの}は、{駅前|えきまえ}の{寺|てら}である。', choices: ['{最|もっと}も', 'いちばんね', 'すっごく', 'めちゃ'], answer: '{最|もっと}も' },
          { id: 'L10-s1-t7', type: 'order', q: 'ならべて、{書|か}き{言葉|ことば}の{文|ぶん}を{作|つく}りましょう。', answer: ['この{問題|もんだい}は', 'すぐに', '{解決|かいけつ}しなければ', 'ならない'], alternatives: [['すぐに', 'この{問題|もんだい}は', '{解決|かいけつ}しなければ', 'ならない']] }
        ]
      },
      // ------------------------------------------------------------ s2
      {
        id: 's2',
        title: '{接続表現|せつぞくひょうげん}',
        subtitle: {
          en: 'Connecting expressions (however, therefore, on the other hand…)',
          zh: '接续表达（但是・因此・另一方面…）',
          ko: '접속 표현 (그러나・따라서・한편…)',
          vi: 'Từ nối (tuy nhiên, do đó, mặt khác…)',
          ne: 'जोड्ने अभिव्यक्ति (तर, त्यसैले, अर्कोतर्फ…)',
          id: 'Kata penghubung (namun, oleh karena itu, di sisi lain…)'
        },
        intro: [
          {
            text: '{接続表現|せつぞくひょうげん}は、{文|ぶん}と{文|ぶん}の{関係|かんけい}を{示|しめ}す{言葉|ことば}です。',
            en: 'Connecting expressions show the relationship between sentences.',
            zh: '接续表达是表示句与句之间关系的词语。',
            ko: '접속 표현은 문장과 문장의 관계를 나타내는 말입니다.',
            vi: 'Từ nối là từ thể hiện quan hệ giữa các câu.',
            ne: 'जोड्ने अभिव्यक्तिले वाक्यहरूबीचको सम्बन्ध देखाउँछ।',
            id: 'Kata penghubung menunjukkan hubungan antarkalimat.'
          },
          {
            text: '{逆接|ぎゃくせつ}（しかし）、{結果|けっか}（したがって）、{対比|たいひ}（{一方|いっぽう}）、{追加|ついか}（さらに）などがあります。',
            en: 'Types include contrast (shikashi), result (shitagatte), comparison (ippō) and addition (sarani).',
            zh: '有逆接（しかし）、结果（したがって）、对比（一方）、追加（さらに）等。',
            ko: '역접(しかし), 결과(したがって), 대비(一方), 추가(さらに) 등이 있습니다.',
            vi: 'Có các loại: đối lập (shikashi), kết quả (shitagatte), so sánh (ippō), bổ sung (sarani).',
            ne: 'विरोध (सिकासि), परिणाम (सितागात्ते), तुलना (इप्पोउ), थप (सारानि) आदि हुन्छन्।',
            id: 'Ada pertentangan (shikashi), akibat (shitagatte), perbandingan (ippō), dan tambahan (sarani).'
          },
          {
            text: '{接続表現|せつぞくひょうげん}に{注目|ちゅうもく}すると、{文章|ぶんしょう}の{流|なが}れがよく{分|わ}かります。',
            en: 'Paying attention to them helps you follow the flow of a text.',
            zh: '注意接续表达，就能更好地理解文章的脉络。',
            ko: '접속 표현에 주목하면 글의 흐름을 잘 알 수 있습니다.',
            vi: 'Chú ý đến từ nối sẽ giúp hiểu mạch văn tốt hơn.',
            ne: 'यिनमा ध्यान दिँदा लेखको प्रवाह राम्रोसँग बुझिन्छ।',
            id: 'Memperhatikannya membantu memahami alur tulisan.'
          }
        ],
        items: [
          {
            jp: 'しかし', reading: 'shikashi',
            meaning: { en: 'however', zh: '但是', ko: '그러나', vi: 'tuy nhiên', ne: 'तर', id: 'namun' },
            sentence: '{計画|けいかく}は{順調|じゅんちょう}だった。しかし、{予算|よさん}が{足|た}りなくなった。'
          },
          {
            jp: 'したがって', reading: 'shitagatte',
            meaning: { en: 'therefore', zh: '因此', ko: '따라서', vi: 'do đó', ne: 'त्यसैले', id: 'oleh karena itu' }
          },
          {
            jp: '{一方|いっぽう}', reading: 'ippō',
            meaning: { en: 'on the other hand; meanwhile', zh: '另一方面', ko: '한편', vi: 'mặt khác', ne: 'अर्कोतर्फ', id: 'di sisi lain' }
          },
          {
            jp: 'さらに', reading: 'sarani',
            meaning: { en: 'furthermore', zh: '而且、再者', ko: '게다가', vi: 'hơn nữa', ne: 'यसबाहेक', id: 'selain itu' }
          },
          {
            jp: 'つまり', reading: 'tsumari',
            meaning: { en: 'in other words', zh: '也就是说', ko: '즉', vi: 'tức là', ne: 'अर्थात्', id: 'dengan kata lain' }
          },
          {
            jp: 'ただし', reading: 'tadashi',
            meaning: { en: 'however (adds a condition or exception)', zh: '但是（补充条件或例外）', ko: '단 (조건・예외 추가)', vi: 'tuy nhiên (thêm điều kiện, ngoại lệ)', ne: 'तर (सर्त वा अपवाद थप्दा)', id: 'namun (menambah syarat/pengecualian)' }
          },
          {
            jp: 'なぜなら', reading: 'naze nara',
            meaning: { en: 'because (the reason follows)', zh: '因为（后接理由）', ko: '왜냐하면', vi: 'bởi vì', ne: 'किनभने', id: 'sebab' },
            note: '{文末|ぶんまつ}は「〜からだ」になります'
          },
          {
            jp: 'このように', reading: 'kono yō ni',
            meaning: { en: 'in this way (summarizing)', zh: '像这样（总结）', ko: '이와 같이', vi: 'như vậy (tóm lại)', ne: 'यसरी (सारांश)', id: 'demikianlah (merangkum)' }
          }
        ],
        practice: [
          { id: 'L10-s2-p1', type: 'fill', q: '（{長所|ちょうしょ}と{短所|たんしょ}を{対比|たいひ}する）{駅前|えきまえ}のマンションは{便利|べんり}だ。＿＿、{家賃|やちん}が{高|たか}い。', choices: ['しかし', 'したがって', 'つまり', 'なぜなら'], answer: 'しかし' },
          { id: 'L10-s2-p2', type: 'fill', q: '（{利点|りてん}を{追加|ついか}する）この{薬|くすり}は{効果|こうか}が{高|たか}い。＿＿、{副作用|ふくさよう}もほとんどない。', choices: ['さらに', 'しかし', 'なぜなら', 'ただし'], answer: 'さらに' },
          { id: 'L10-s2-p3', type: 'choice', q: '「したがって」と{同|おな}じ{働|はたら}きの{言葉|ことば}は？', choices: ['そのため', 'しかし', 'ただし', 'さらに'], answer: 'そのため' }
        ],
        test: [
          { id: 'L10-s2-t1', type: 'fill', q: '（{対比|たいひ}を{示|しめ}す）{都市部|としぶ}では{人口|じんこう}が{増|ふ}えている。＿＿、{地方|ちほう}では{減少|げんしょう}が{続|つづ}いている。', choices: ['{一方|いっぽう}', 'さらに', 'つまり', 'なぜなら'], answer: '{一方|いっぽう}' },
          { id: 'L10-s2-t2', type: 'fill', q: '{入場|にゅうじょう}は{無料|むりょう}である。＿＿、{小学生|しょうがくせい}は{保護者|ほごしゃ}と{一緒|いっしょ}に{来場|らいじょう}すること。', choices: ['ただし', 'したがって', 'つまり', 'このように'], answer: 'ただし' },
          { id: 'L10-s2-t3', type: 'fill', q: '{彼|かれ}は{毎朝|まいあさ}5{時|じ}に{起|お}きる。＿＿、{会社|かいしゃ}が{遠|とお}いからだ。', choices: ['なぜなら', 'したがって', 'ただし', '{一方|いっぽう}'], answer: 'なぜなら' },
          { id: 'L10-s2-t4', type: 'fill', q: '{彼女|かのじょ}は{私|わたし}の{父|ちち}の{姉|あね}の{娘|むすめ}だ。＿＿、{私|わたし}のいとこである。', choices: ['つまり', 'しかし', 'ただし', '{一方|いっぽう}'], answer: 'つまり' },
          { id: 'L10-s2-t5', type: 'fill', q: 'この{地域|ちいき}は{雨|あめ}が{少|すく}ない。＿＿、{水|みず}を{大切|たいせつ}に{使|つか}う{文化|ぶんか}が{育|そだ}った。', choices: ['したがって', 'しかし', 'ただし', 'なぜなら'], answer: 'したがって' },
          { id: 'L10-s2-t6', type: 'choice', q: '「このように」は、ふつう{文章|ぶんしょう}のどこで{使|つか}いますか。', choices: ['まとめの{部分|ぶぶん}', '{一番|いちばん}{最初|さいしょ}の{文|ぶん}', 'タイトル', '{例|れい}を{挙|あ}げる{前|まえ}'], answer: 'まとめの{部分|ぶぶん}' },
          { id: 'L10-s2-t7', type: 'order', q: 'ならべて、{文章|ぶんしょう}を{作|つく}りましょう。', answer: ['{人口|じんこう}が', '{減|へ}っている。', 'したがって、', '{税収|ぜいしゅう}も{減|へ}る。'] }
        ]
      },
      // ------------------------------------------------------------ s3
      {
        id: 's3',
        title: 'ニュースの{語彙|ごい}',
        subtitle: {
          en: 'News vocabulary: economy, politics, society',
          zh: '新闻词汇：经济・政治・社会',
          ko: '뉴스 어휘: 경제・정치・사회',
          vi: 'Từ vựng tin tức: kinh tế, chính trị, xã hội',
          ne: 'समाचारका शब्द: अर्थतन्त्र, राजनीति, समाज',
          id: 'Kosakata berita: ekonomi, politik, sosial'
        },
        intro: [
          {
            text: 'ニュースでは、{経済|けいざい}・{政治|せいじ}・{社会|しゃかい}の{漢字語|かんじご}がよく{使|つか}われます。',
            en: 'News uses many kanji words about the economy, politics and society.',
            zh: '新闻中经常使用经济、政治、社会方面的汉字词。',
            ko: '뉴스에서는 경제・정치・사회에 관한 한자어가 자주 쓰입니다.',
            vi: 'Tin tức thường dùng nhiều từ Hán về kinh tế, chính trị, xã hội.',
            ne: 'समाचारमा अर्थतन्त्र, राजनीति र समाजसम्बन्धी कान्जी शब्द धेरै प्रयोग हुन्छन्।',
            id: 'Berita banyak memakai kata kanji tentang ekonomi, politik, dan sosial.'
          },
          {
            text: '{一|ひと}つ{一|ひと}つの{漢字|かんじ}の{意味|いみ}から、{言葉|ことば}の{意味|いみ}を{推測|すいそく}できることが{多|おお}いです。',
            en: 'You can often guess a word’s meaning from each kanji.',
            zh: '很多时候可以从每个汉字的意思推测词义。',
            ko: '한자 하나하나의 뜻으로 단어의 뜻을 추측할 수 있는 경우가 많습니다.',
            vi: 'Thường có thể đoán nghĩa từ từ nghĩa của từng chữ Hán.',
            ne: 'प्रायः प्रत्येक कान्जीको अर्थबाट शब्दको अर्थ अनुमान गर्न सकिन्छ।',
            id: 'Arti kata sering bisa ditebak dari arti tiap kanji.'
          },
          {
            text: '{見出|みだ}しでは「〜へ」（〜する{予定|よてい}）のような{短|みじか}い{形|かたち}がよく{使|つか}われます。',
            en: 'Headlines often use short forms like “~e” (= is going to ~).',
            zh: '标题中常用「〜へ」（将要～）这样简短的形式。',
            ko: '헤드라인에서는 “~へ”(~할 예정) 같은 짧은 형태가 자주 쓰입니다.',
            vi: 'Tiêu đề hay dùng dạng ngắn như “~e” (= sắp ~).',
            ne: 'शीर्षकमा “~ए” (= ~ गर्ने तयारीमा) जस्ता छोटो रूप धेरै प्रयोग हुन्छन्।',
            id: 'Judul berita sering memakai bentuk pendek seperti “~e” (= akan ~).'
          }
        ],
        items: [
          {
            jp: '{景気|けいき}', reading: 'keiki',
            meaning: { en: 'business conditions; the economy', zh: '景气、经济状况', ko: '경기', vi: 'tình hình kinh tế', ne: 'आर्थिक अवस्था', id: 'kondisi ekonomi' },
            sentence: '{景気|けいき}が{回復|かいふく}している。'
          },
          {
            jp: '{物価|ぶっか}', reading: 'bukka',
            meaning: { en: 'prices (of goods)', zh: '物价', ko: '물가', vi: 'vật giá', ne: 'मूल्यस्तर', id: 'harga barang' }
          },
          {
            jp: '{円安|えんやす}', reading: 'en’yasu',
            meaning: { en: 'weak yen', zh: '日元贬值', ko: '엔저', vi: 'đồng yên yếu', ne: 'येनको मूल्य घट्नु', id: 'yen melemah' },
            note: '{反対|はんたい}は{円高|えんだか}'
          },
          {
            jp: '{失業率|しつぎょうりつ}', reading: 'shitsugyōritsu',
            meaning: { en: 'unemployment rate', zh: '失业率', ko: '실업률', vi: 'tỷ lệ thất nghiệp', ne: 'बेरोजगारी दर', id: 'tingkat pengangguran' }
          },
          {
            jp: '{政府|せいふ}', reading: 'seifu',
            meaning: { en: 'government', zh: '政府', ko: '정부', vi: 'chính phủ', ne: 'सरकार', id: 'pemerintah' }
          },
          {
            jp: '{選挙|せんきょ}', reading: 'senkyo',
            meaning: { en: 'election', zh: '选举', ko: '선거', vi: 'bầu cử', ne: 'निर्वाचन', id: 'pemilu' }
          },
          {
            jp: '{法案|ほうあん}', reading: 'hōan',
            meaning: { en: 'bill (proposed law)', zh: '法案', ko: '법안', vi: 'dự luật', ne: 'विधेयक', id: 'rancangan undang-undang' },
            sentence: '{国会|こっかい}で{法案|ほうあん}が{可決|かけつ}された。'
          },
          {
            jp: '{首相|しゅしょう}', reading: 'shushō',
            meaning: { en: 'prime minister', zh: '首相', ko: '총리', vi: 'thủ tướng', ne: 'प्रधानमन्त्री', id: 'perdana menteri' }
          },
          {
            jp: '{少子高齢化|しょうしこうれいか}', reading: 'shōshi kōreika',
            meaning: { en: 'falling birthrate and aging population', zh: '少子老龄化', ko: '저출산 고령화', vi: 'tỷ lệ sinh giảm và dân số già hóa', ne: 'घट्दो जन्मदर र बुढ्यौली जनसंख्या', id: 'penurunan angka kelahiran dan penuaan penduduk' }
          },
          {
            jp: '{消費税|しょうひぜい}', reading: 'shōhizei',
            meaning: { en: 'consumption tax', zh: '消费税', ko: '소비세', vi: 'thuế tiêu dùng', ne: 'उपभोग कर', id: 'pajak konsumsi' }
          }
        ],
        practice: [
          { id: 'L10-s3-p1', type: 'choice', q: '「物価」の{読|よ}み{方|かた}は？', choices: ['ぶっか', 'ものか', 'ぶつか', 'もつか'], answer: 'ぶっか' },
          { id: 'L10-s3-p2', type: 'fill', q: '{円|えん}の{価値|かち}が{下|さ}がることを＿＿と{言|い}う。', choices: ['{円安|えんやす}', '{円高|えんだか}', '{物価|ぶっか}', '{景気|けいき}'], answer: '{円安|えんやす}' },
          { id: 'L10-s3-p3', type: 'choice', q: '「{少子高齢化|しょうしこうれいか}」の{説明|せつめい}として{正|ただ}しいのは？', choices: ['{子|こ}どもが{減|へ}り、{高齢者|こうれいしゃ}の{割合|わりあい}が{増|ふ}えること', '{学校|がっこう}が{増|ふ}えること', '{若者|わかもの}の{数|かず}が{増|ふ}えること', '{物価|ぶっか}が{上|あ}がること'], answer: '{子|こ}どもが{減|へ}り、{高齢者|こうれいしゃ}の{割合|わりあい}が{増|ふ}えること' }
        ],
        test: [
          { id: 'L10-s3-t1', type: 'fill', q: '{来月|らいげつ}、{国会|こっかい}で{新|あたら}しい＿＿が{審議|しんぎ}される{予定|よてい}だ。', choices: ['{法案|ほうあん}', '{景気|けいき}', '{円安|えんやす}', '{失業率|しつぎょうりつ}'], answer: '{法案|ほうあん}' },
          { id: 'L10-s3-t2', type: 'fill', q: '{景気|けいき}が{悪化|あっか}し、{仕事|しごと}のない{人|ひと}の{割合|わりあい}、つまり＿＿が{上|あ}がった。', choices: ['{失業率|しつぎょうりつ}', '{消費税|しょうひぜい}', '{選挙|せんきょ}', '{物価|ぶっか}'], answer: '{失業率|しつぎょうりつ}' },
          { id: 'L10-s3-t3', type: 'choice', q: '{見出|みだ}し「{政府|せいふ}、{消費税|しょうひぜい}{引|ひ}き{上|あ}げへ」の{意味|いみ}は？', choices: ['{政府|せいふ}が{消費税|しょうひぜい}を{上|あ}げる{方向|ほうこう}で{動|うご}いている', '{政府|せいふ}が{消費税|しょうひぜい}をなくした', '{消費税|しょうひぜい}が{下|さ}がった', '{政府|せいふ}は{消費税|しょうひぜい}について{何|なに}も{決|き}めていない'], answer: '{政府|せいふ}が{消費税|しょうひぜい}を{上|あ}げる{方向|ほうこう}で{動|うご}いている' },
          { id: 'L10-s3-t4', type: 'fill', q: '{総理大臣|そうりだいじん}は、ニュースでは「＿＿」とも{言|い}う。', choices: ['{首相|しゅしょう}', '{知事|ちじ}', '{市長|しちょう}', '{議員|ぎいん}'], answer: '{首相|しゅしょう}' },
          { id: 'L10-s3-t5', type: 'choice', q: '「選挙」の{読|よ}み{方|かた}は？', choices: ['せんきょ', 'せんよ', 'えらきょ', 'せんこ'], answer: 'せんきょ' },
          { id: 'L10-s3-t6', type: 'choice', q: '「{景気|けいき}が{回復|かいふく}する」の{意味|いみ}は？', choices: ['{経済|けいざい}の{状態|じょうたい}がよくなる', '{天気|てんき}がよくなる', '{病気|びょうき}が{治|なお}る', '{物|もの}が{売|う}れなくなる'], answer: '{経済|けいざい}の{状態|じょうたい}がよくなる' }
        ]
      },
      // ------------------------------------------------------------ s4
      {
        id: 's4',
        title: '{抽象的|ちゅうしょうてき}な{言葉|ことば}',
        subtitle: {
          en: 'Abstract words (concept, trend, influence…)',
          zh: '抽象词汇（概念・倾向・影响…）',
          ko: '추상적인 말 (개념・경향・영향…)',
          vi: 'Từ trừu tượng (khái niệm, xu hướng, ảnh hưởng…)',
          ne: 'अमूर्त शब्द (अवधारणा, प्रवृत्ति, प्रभाव…)',
          id: 'Kata abstrak (konsep, kecenderungan, pengaruh…)'
        },
        intro: [
          {
            text: '{論理的|ろんりてき}な{文章|ぶんしょう}には、{目|め}に{見|み}えない{考|かんが}えを{表|あらわ}す{抽象的|ちゅうしょうてき}な{言葉|ことば}がよく{出|で}てきます。',
            en: 'Logical texts often use abstract words for ideas you cannot see.',
            zh: '逻辑性的文章中经常出现表示看不见的想法的抽象词汇。',
            ko: '논리적인 글에는 눈에 보이지 않는 생각을 나타내는 추상적인 말이 자주 나옵니다.',
            vi: 'Văn bản logic thường có những từ trừu tượng diễn tả ý tưởng vô hình.',
            ne: 'तार्किक लेखमा देख्न नसकिने विचार जनाउने अमूर्त शब्दहरू धेरै आउँछन्।',
            id: 'Teks logis sering memakai kata abstrak untuk gagasan yang tak terlihat.'
          },
          {
            text: '{具体例|ぐたいれい}といっしょに{覚|おぼ}えると、{意味|いみ}がつかみやすくなります。',
            en: 'Learning them with concrete examples makes them easier to grasp.',
            zh: '和具体例子一起记，更容易理解意思。',
            ko: '구체적인 예와 함께 외우면 뜻을 파악하기 쉬워집니다.',
            vi: 'Học cùng ví dụ cụ thể sẽ dễ nắm nghĩa hơn.',
            ne: 'ठोस उदाहरणसँगै सिक्दा अर्थ बुझ्न सजिलो हुन्छ।',
            id: 'Mempelajarinya bersama contoh konkret membuat artinya lebih mudah dipahami.'
          },
          {
            text: '「〜{性|せい}」「〜{化|か}」「〜{観|かん}」のような{接尾語|せつびご}にも{注目|ちゅうもく}しましょう。',
            en: 'Also notice suffixes like “-sei” (nature), “-ka” (-ization) and “-kan” (view).',
            zh: '也要注意「〜性」「〜化」「〜観」这样的后缀。',
            ko: '“~성”, “~화”, “~관” 같은 접미사에도 주목합시다.',
            vi: 'Hãy chú ý cả các hậu tố như “-sei” (tính), “-ka” (hóa), “-kan” (quan).',
            ne: '“-सेइ” (गुण), “-का” (करण), “-कान” (दृष्टिकोण) जस्ता प्रत्ययमा पनि ध्यान दिनुहोस्।',
            id: 'Perhatikan juga akhiran seperti “-sei” (sifat), “-ka” (-isasi), dan “-kan” (pandangan).'
          }
        ],
        items: [
          {
            jp: '{概念|がいねん}', reading: 'gainen',
            meaning: { en: 'concept', zh: '概念', ko: '개념', vi: 'khái niệm', ne: 'अवधारणा', id: 'konsep' },
            sentence: '「{時間|じかん}」という{概念|がいねん}は、{文化|ぶんか}によって{少|すこ}しずつ{違|ちが}う。'
          },
          {
            jp: '{傾向|けいこう}', reading: 'keikō',
            meaning: { en: 'tendency; trend', zh: '倾向', ko: '경향', vi: 'xu hướng', ne: 'प्रवृत्ति', id: 'kecenderungan' }
          },
          {
            jp: '{影響|えいきょう}', reading: 'eikyō',
            meaning: { en: 'influence; effect', zh: '影响', ko: '영향', vi: 'ảnh hưởng', ne: 'प्रभाव', id: 'pengaruh; dampak' }
          },
          {
            jp: '{要因|よういん}', reading: 'yōin',
            meaning: { en: 'factor; main cause', zh: '主要原因、因素', ko: '요인', vi: 'yếu tố; nguyên nhân chính', ne: 'कारक तत्त्व', id: 'faktor; penyebab utama' }
          },
          {
            jp: '{背景|はいけい}', reading: 'haikei',
            meaning: { en: 'background (circumstances behind something)', zh: '背景', ko: '배경', vi: 'bối cảnh', ne: 'पृष्ठभूमि', id: 'latar belakang' }
          },
          {
            jp: '{価値観|かちかん}', reading: 'kachikan',
            meaning: { en: 'values; sense of what matters', zh: '价值观', ko: '가치관', vi: 'giá trị quan', ne: 'मूल्य-मान्यता', id: 'nilai-nilai; pandangan hidup' }
          },
          {
            jp: '{可能性|かのうせい}', reading: 'kanōsei',
            meaning: { en: 'possibility', zh: '可能性', ko: '가능성', vi: 'khả năng', ne: 'सम्भावना', id: 'kemungkinan' }
          },
          {
            jp: '{多様化|たようか}', reading: 'tayōka',
            meaning: { en: 'diversification', zh: '多样化', ko: '다양화', vi: 'đa dạng hóa', ne: 'विविधीकरण', id: 'diversifikasi; semakin beragam' }
          },
          {
            jp: '{本質|ほんしつ}', reading: 'honshitsu',
            meaning: { en: 'essence; true nature', zh: '本质', ko: '본질', vi: 'bản chất', ne: 'सार; वास्तविक स्वरूप', id: 'hakikat; esensi' }
          },
          {
            jp: '{課題|かだい}', reading: 'kadai',
            meaning: { en: 'issue; challenge to be solved', zh: '课题、有待解决的问题', ko: '과제', vi: 'vấn đề cần giải quyết', ne: 'चुनौती; समाधान गर्नुपर्ने विषय', id: 'tantangan; masalah yang harus diatasi' }
          }
        ],
        practice: [
          { id: 'L10-s4-p1', type: 'fill', q: '{最近|さいきん}の{若者|わかもの}には、{車|くるま}を{買|か}わない＿＿がある。', choices: ['{傾向|けいこう}', '{概念|がいねん}', '{本質|ほんしつ}', '{課題|かだい}'], answer: '{傾向|けいこう}' },
          { id: 'L10-s4-p2', type: 'fill', q: '{台風|たいふう}の＿＿で、{多|おお}くの{電車|でんしゃ}が{止|と}まった。', choices: ['{影響|えいきょう}', '{傾向|けいこう}', '{価値観|かちかん}', '{概念|がいねん}'], answer: '{影響|えいきょう}' },
          { id: 'L10-s4-p3', type: 'choice', q: '「{価値観|かちかん}」の{意味|いみ}は？', choices: ['{何|なに}を{大切|たいせつ}だと{考|かんが}えるか', '{物|もの}の{値段|ねだん}', 'お{金|かね}の{計算|けいさん}', '{見|み}た{目|め}の{美|うつく}しさ'], answer: '{何|なに}を{大切|たいせつ}だと{考|かんが}えるか' }
        ],
        test: [
          { id: 'L10-s4-t1', type: 'fill', q: '{事故|じこ}の{主|おも}な＿＿は、{運転手|うんてんしゅ}の{疲|つか}れだと{考|かんが}えられる。', choices: ['{要因|よういん}', '{傾向|けいこう}', '{多様化|たようか}', '{価値観|かちかん}'], answer: '{要因|よういん}' },
          { id: 'L10-s4-t2', type: 'fill', q: '{働|はたら}き{方|かた}の＿＿が{進|すす}み、{在宅勤務|ざいたくきんむ}を{選|えら}ぶ{人|ひと}も{増|ふ}えた。', choices: ['{多様化|たようか}', '{本質|ほんしつ}', '{要因|よういん}', '{背景|はいけい}'], answer: '{多様化|たようか}' },
          { id: 'L10-s4-t3', type: 'fill', q: '{介護|かいご}{現場|げんば}の{問題|もんだい}の＿＿には、{長年|ながねん}の{人手不足|ひとでぶそく}がある。', choices: ['{背景|はいけい}', '{傾向|けいこう}', '{可能性|かのうせい}', '{価値観|かちかん}'], answer: '{背景|はいけい}' },
          { id: 'L10-s4-t4', type: 'fill', q: '{明日|あした}は{大雪|おおゆき}になる＿＿が{高|たか}い。', choices: ['{可能性|かのうせい}', '{概念|がいねん}', '{本質|ほんしつ}', '{課題|かだい}'], answer: '{可能性|かのうせい}' },
          { id: 'L10-s4-t5', type: 'choice', q: '「{本質|ほんしつ}」に{最|もっと}も{近|ちか}い{意味|いみ}は？', choices: ['ものごとの{一番|いちばん}{大切|たいせつ}な{性質|せいしつ}', 'ものごとの{表面|ひょうめん}', '{本|ほん}の{紙|かみ}の{質|しつ}', '{話|はなし}の{最初|さいしょ}の{部分|ぶぶん}'], answer: 'ものごとの{一番|いちばん}{大切|たいせつ}な{性質|せいしつ}' },
          { id: 'L10-s4-t6', type: 'fill', q: '{高齢化|こうれいか}への{対応|たいおう}は、この{町|まち}の{大|おお}きな＿＿だ。', choices: ['{課題|かだい}', '{概念|がいねん}', '{要因|よういん}', '{本質|ほんしつ}'], answer: '{課題|かだい}' },
          { id: 'L10-s4-t7', type: 'choice', q: '「{概念|がいねん}」の{意味|いみ}は？', choices: ['ものごとについての{大|おお}まかな{考|かんが}え・イメージ', '{昔|むかし}の{記念|きねん}の{品物|しなもの}', '{細|こま}かい{数字|すうじ}', '{気持|きも}ちの{強|つよ}さ'], answer: 'ものごとについての{大|おお}まかな{考|かんが}え・イメージ' }
        ]
      },
      // ------------------------------------------------------------ s5
      {
        id: 's5',
        title: '{文法|ぶんぽう} N2',
        subtitle: {
          en: 'N2 grammar (despite, over, along with…)',
          zh: 'N2 语法（尽管・围绕・伴随…）',
          ko: 'N2 문법 (~에도 불구하고・~을 둘러싸고・~에 따라…)',
          vi: 'Ngữ pháp N2 (mặc dù, xoay quanh, cùng với…)',
          ne: 'N2 व्याकरण (भए पनि, बारेमा विवाद, सँगसँगै…)',
          id: 'Tata bahasa N2 (meskipun, seputar, seiring…)'
        },
        intro: [
          {
            text: 'N2の{文法|ぶんぽう}は、ニュースや{説明文|せつめいぶん}によく{出|で}てきます。',
            en: 'N2 grammar appears often in news and explanatory texts.',
            zh: 'N2 语法经常出现在新闻和说明文中。',
            ko: 'N2 문법은 뉴스나 설명문에 자주 나옵니다.',
            vi: 'Ngữ pháp N2 thường xuất hiện trong tin tức và văn giải thích.',
            ne: 'N2 व्याकरण समाचार र व्याख्यात्मक लेखमा धेरै आउँछ।',
            id: 'Tata bahasa N2 sering muncul di berita dan teks penjelasan.'
          },
          {
            text: '「〜にもかかわらず」は{予想|よそう}と{反対|はんたい}の{結果|けっか}、「〜に{伴|ともな}い」は{一緒|いっしょ}に{起|お}こる{変化|へんか}を{表|あらわ}します。',
            en: '“~ni mo kakawarazu” shows an unexpected result; “~ni tomonai” shows a change that happens together.',
            zh: '「〜にもかかわらず」表示与预想相反的结果，「〜に伴い」表示同时发生的变化。',
            ko: '“~にもかかわらず”는 예상과 반대되는 결과, “~に伴い”는 함께 일어나는 변화를 나타냅니다.',
            vi: '“~ni mo kakawarazu” chỉ kết quả trái dự đoán; “~ni tomonai” chỉ thay đổi xảy ra cùng lúc.',
            ne: '“~नि मो काकावाराजु” ले अपेक्षाविपरीत परिणाम, “~नि तोमोनाइ” ले सँगै हुने परिवर्तन जनाउँछ।',
            id: '“~ni mo kakawarazu” menyatakan hasil yang tak terduga; “~ni tomonai” menyatakan perubahan yang terjadi bersamaan.'
          },
          {
            text: '「〜をめぐって」は、ある{問題|もんだい}について{意見|いけん}が{対立|たいりつ}するときに{使|つか}います。',
            en: '“~o megutte” is used when opinions clash over an issue.',
            zh: '「〜をめぐって」用于围绕某个问题意见对立的时候。',
            ko: '“~をめぐって”는 어떤 문제를 둘러싸고 의견이 대립할 때 씁니다.',
            vi: '“~o megutte” dùng khi các ý kiến đối lập xoay quanh một vấn đề.',
            ne: '“~ओ मेगुत्ते” कुनै विषयमा विचार बाझिँदा प्रयोग हुन्छ।',
            id: '“~o megutte” dipakai saat pendapat berbenturan seputar suatu masalah.'
          }
        ],
        items: [
          {
            jp: '〜にもかかわらず', reading: '~ni mo kakawarazu',
            meaning: { en: 'despite ~; even though ~', zh: '尽管～', ko: '~에도 불구하고', vi: 'mặc dù ~', ne: '~ भए तापनि', id: 'meskipun ~' },
            sentence: '{雨|あめ}にもかかわらず、{多|おお}くの{人|ひと}が{集|あつ}まった。'
          },
          {
            jp: '〜をめぐって', reading: '~o megutte',
            meaning: { en: 'over ~; concerning ~ (dispute)', zh: '围绕～', ko: '~을 둘러싸고', vi: 'xoay quanh ~', ne: '~ को विषयमा (विवाद)', id: 'seputar ~ (perselisihan)' },
            sentence: '{新|あたら}しい{道路|どうろ}の{建設|けんせつ}をめぐって、{住民|じゅうみん}の{意見|いけん}が{分|わ}かれている。'
          },
          {
            jp: '〜に{伴|ともな}い', reading: '~ni tomonai',
            meaning: { en: 'along with ~; as ~', zh: '伴随～', ko: '~에 따라', vi: 'cùng với ~', ne: '~ सँगसँगै', id: 'seiring dengan ~' },
            sentence: '{人口|じんこう}の{増加|ぞうか}に{伴|ともな}い、{住宅|じゅうたく}が{不足|ふそく}している。'
          },
          {
            jp: '〜に{基|もと}づいて', reading: '~ni motozuite',
            meaning: { en: 'based on ~', zh: '根据～', ko: '~에 근거하여', vi: 'dựa trên ~', ne: '~ को आधारमा', id: 'berdasarkan ~' }
          },
          {
            jp: '〜をきっかけに', reading: '~o kikkake ni',
            meaning: { en: 'triggered by ~; taking ~ as a chance', zh: '以～为契机', ko: '~을 계기로', vi: 'nhân dịp ~; nhờ ~ mà', ne: '~ लाई अवसर बनाएर', id: 'berawal dari ~' }
          },
          {
            jp: '〜につれて', reading: '~ni tsurete',
            meaning: { en: 'as ~ (gradual change)', zh: '随着～', ko: '~함에 따라', vi: 'càng ~ thì càng', ne: '~ हुँदै जाँदा', id: 'semakin ~' }
          },
          {
            jp: '〜に{限|かぎ}らず', reading: '~ni kagirazu',
            meaning: { en: 'not only ~', zh: '不仅限于～', ko: '~뿐만 아니라', vi: 'không chỉ ~', ne: '~ मात्र होइन', id: 'tidak hanya ~' }
          },
          {
            jp: '〜ものの', reading: '~mono no',
            meaning: { en: 'although ~', zh: '虽然～但是', ko: '~이긴 하지만', vi: 'tuy ~ nhưng', ne: '~ भए पनि', id: 'walaupun ~' }
          }
        ],
        practice: [
          { id: 'L10-s5-p1', type: 'fill', q: '{平日|へいじつ}＿＿、{店|みせ}は{大勢|おおぜい}の{客|きゃく}でにぎわっていた。', choices: ['にもかかわらず', 'に{伴|ともな}い', 'をめぐって', 'に{基|もと}づいて'], answer: 'にもかかわらず' },
          { id: 'L10-s5-p2', type: 'fill', q: '（{二|ふた}つの{変化|へんか}が{連動|れんどう}していることを{示|しめ}す）{気温|きおん}の{上昇|じょうしょう}＿＿、アイスクリームの{売|う}り{上|あ}げが{伸|の}びた。', choices: ['に{伴|ともな}い', 'にもかかわらず', 'に{限|かぎ}らず', 'をめぐって'], answer: 'に{伴|ともな}い' },
          { id: 'L10-s5-p3', type: 'fill', q: '{親|おや}の{遺産|いさん}＿＿、{兄弟|きょうだい}が{争|あらそ}っている。', choices: ['をめぐって', 'に{伴|ともな}い', 'につれて', 'ものの'], answer: 'をめぐって' }
        ],
        test: [
          { id: 'L10-s5-t1', type: 'fill', q: 'アンケートの{結果|けっか}＿＿、{新|あたら}しい{商品|しょうひん}を{開発|かいはつ}した。', choices: ['に{基|もと}づいて', 'をめぐって', 'にもかかわらず', 'につれて'], answer: 'に{基|もと}づいて' },
          { id: 'L10-s5-t2', type: 'fill', q: '{日本|にほん}への{旅行|りょこう}を＿＿、{日本語|にほんご}の{勉強|べんきょう}を{始|はじ}めた。', choices: ['きっかけに', 'めぐって', 'こめて', 'ものともせず'], answer: 'きっかけに' },
          { id: 'L10-s5-t3', type: 'fill', q: '{年|とし}をとる＿＿、{朝|あさ}{早|はや}く{目|め}が{覚|さ}めるようになった。', choices: ['につれて', 'にもかかわらず', 'をめぐって', 'に{限|かぎ}らず'], answer: 'につれて' },
          { id: 'L10-s5-t4', type: 'fill', q: 'この{祭|まつ}りは、{子|こ}ども＿＿{大人|おとな}にも{人気|にんき}がある。', choices: ['に{限|かぎ}らず', 'に{伴|ともな}い', 'に{基|もと}づいて', 'をめぐって'], answer: 'に{限|かぎ}らず' },
          { id: 'L10-s5-t5', type: 'fill', q: '{免許|めんきょ}は{取|と}った＿＿、{一度|いちど}も{運転|うんてん}したことがない。', choices: ['ものの', 'につれて', 'に{伴|ともな}い', 'に{限|かぎ}らず'], answer: 'ものの' },
          { id: 'L10-s5-t6', type: 'choice', q: '「{十分|じゅうぶん}に{準備|じゅんび}したにもかかわらず、{試合|しあい}に{負|ま}けた。」の{意味|いみ}に{近|ちか}いのは？', choices: ['{準備|じゅんび}したのに、{負|ま}けた', '{準備|じゅんび}したから、{負|ま}けた', '{準備|じゅんび}しなかったので、{負|ま}けた', '{準備|じゅんび}すれば{勝|か}てた'], answer: '{準備|じゅんび}したのに、{負|ま}けた' },
          { id: 'L10-s5-t7', type: 'order', q: 'ならべて、{文|ぶん}を{作|つく}りましょう。', answer: ['{会社|かいしゃ}の{移転|いてん}に', '{伴|ともな}い、', '{通勤|つうきん}{時間|じかん}が', '{長|なが}くなった'], alternatives: [['{通勤|つうきん}{時間|じかん}が', '{会社|かいしゃ}の{移転|いてん}に', '{伴|ともな}い、', '{長|なが}くなった']] }
        ]
      },
      // ------------------------------------------------------------ s6
      {
        id: 's6',
        title: '{文法|ぶんぽう} N1',
        subtitle: {
          en: 'N1 grammar (undaunted by, unique to…)',
          zh: 'N1 语法（不顾・独有的…）',
          ko: 'N1 문법 (~에도 굴하지 않고・~만의…)',
          vi: 'Ngữ pháp N1 (bất chấp, chỉ có ở…)',
          ne: 'N1 व्याकरण (नडराई, विशेष रूपमा मात्र…)',
          id: 'Tata bahasa N1 (tak gentar oleh, khas…)'
        },
        intro: [
          {
            text: 'N1の{文法|ぶんぽう}は、{新聞|しんぶん}の{社説|しゃせつ}や{評論|ひょうろん}など、かたい{文章|ぶんしょう}に{多|おお}く{見|み}られます。',
            en: 'N1 grammar is common in formal writing such as editorials and critiques.',
            zh: 'N1 语法多见于报纸社论、评论等正式文章。',
            ko: 'N1 문법은 신문 사설이나 평론 등 딱딱한 글에 많이 보입니다.',
            vi: 'Ngữ pháp N1 thường thấy trong văn bản trang trọng như xã luận, bình luận.',
            ne: 'N1 व्याकरण सम्पादकीय र समीक्षा जस्ता औपचारिक लेखमा धेरै देखिन्छ।',
            id: 'Tata bahasa N1 banyak dijumpai di tulisan formal seperti tajuk rencana dan ulasan.'
          },
          {
            text: '「〜をものともせず」は{困難|こんなん}に{負|ま}けない{様子|ようす}、「〜ならではの」はそれにしかない{良|よ}さを{表|あらわ}します。',
            en: '“~o mono tomo sezu” means not giving in to hardship; “~naradewa no” means a quality unique to something.',
            zh: '「〜をものともせず」表示不畏困难，「〜ならではの」表示只有它才有的优点。',
            ko: '“~をものともせず”는 어려움에 굴하지 않는 모습, “~ならではの”는 그것만의 장점을 나타냅니다.',
            vi: '“~o mono tomo sezu” là không chịu khuất phục khó khăn; “~naradewa no” là điểm hay chỉ có ở đó.',
            ne: '“~ओ मोनो तोमो सेजु” ले कठिनाइसँग नहार्ने, “~नारादेवा नो” ले त्यसमा मात्र हुने विशेषता जनाउँछ।',
            id: '“~o mono tomo sezu” berarti tidak gentar oleh kesulitan; “~naradewa no” berarti keunggulan yang khas.'
          },
          {
            text: '{自分|じぶん}で{使|つか}えなくても、{読|よ}んで{意味|いみ}が{分|わ}かることが{大切|たいせつ}です。',
            en: 'Even if you do not use them yourself, understanding them when reading is what matters.',
            zh: '即使自己不会用，读的时候能看懂才是关键。',
            ko: '직접 쓰지 못해도 읽고 뜻을 알 수 있는 것이 중요합니다.',
            vi: 'Dù không tự dùng được, điều quan trọng là đọc hiểu được nghĩa.',
            ne: 'आफैं प्रयोग गर्न नसके पनि पढ्दा अर्थ बुझ्नु महत्त्वपूर्ण छ।',
            id: 'Meskipun belum bisa memakainya sendiri, yang penting bisa memahaminya saat membaca.'
          }
        ],
        items: [
          {
            jp: '〜をものともせず', reading: '~o mono tomo sezu',
            meaning: { en: 'undaunted by ~; in defiance of ~', zh: '不顾～、不把～当回事', ko: '~에도 굴하지 않고', vi: 'bất chấp ~', ne: '~ को पर्वाह नगरी', id: 'tak gentar oleh ~' },
            sentence: '{彼|かれ}はけがをものともせず、{最後|さいご}まで{走|はし}り{抜|ぬ}いた。'
          },
          {
            jp: '〜ならではの', reading: '~naradewa no',
            meaning: { en: 'unique to ~; that only ~ can offer', zh: '～独有的', ko: '~만의; ~이 아니면 안 되는', vi: 'chỉ có ở ~', ne: '~ मा मात्र पाइने', id: 'khas ~' },
            sentence: 'これは{職人|しょくにん}ならではの{技術|ぎじゅつ}だ。'
          },
          {
            jp: '〜を{余儀|よぎ}なくされる', reading: '~o yogi naku sareru',
            meaning: { en: 'to be forced to ~', zh: '不得不～', ko: '~할 수밖에 없게 되다', vi: 'buộc phải ~', ne: '~ गर्न बाध्य हुनु', id: 'terpaksa ~' },
            sentence: '{大雨|おおあめ}のため、イベントは{中止|ちゅうし}を{余儀|よぎ}なくされた。'
          },
          {
            jp: '〜に{至|いた}るまで', reading: '~ni itaru made',
            meaning: { en: 'right down to ~; even ~', zh: '直至～', ko: '~에 이르기까지', vi: 'cho đến cả ~', ne: '~ सम्म पनि', id: 'sampai ke ~' }
          },
          {
            jp: '〜といえども', reading: '~to iedomo',
            meaning: { en: 'even though ~; even if ~', zh: '即使是～也', ko: '~라 할지라도', vi: 'dù là ~ đi nữa', ne: '~ भए तापनि', id: 'meskipun ~' }
          },
          {
            jp: '〜をよそに', reading: '~o yoso ni',
            meaning: { en: 'ignoring ~; despite (others’ concern)', zh: '不顾～', ko: '~을 아랑곳하지 않고', vi: 'mặc kệ ~', ne: '~ को वास्ता नगरी', id: 'tanpa menghiraukan ~' }
          },
          {
            jp: '〜を{皮切|かわき}りに', reading: '~o kawakiri ni',
            meaning: { en: 'starting with ~', zh: '以～为开端', ko: '~을 시작으로', vi: 'bắt đầu từ ~', ne: '~ बाट सुरु गरेर', id: 'diawali dengan ~' }
          },
          {
            jp: '〜まじき', reading: '~majiki',
            meaning: { en: 'should never ~ (unacceptable for)', zh: '不应有的～', ko: '~해서는 안 될', vi: 'không được phép ~', ne: '~ गर्न नहुने', id: 'tidak pantas ~' },
            sentence: 'それは{教師|きょうし}にあるまじき{行為|こうい}だ。'
          }
        ],
        practice: [
          { id: 'L10-s6-p1', type: 'fill', q: '{激|はげ}しい{雨|あめ}＿＿、{選手|せんしゅ}たちは{全力|ぜんりょく}で{戦|たたか}った。', choices: ['をものともせず', 'ならではの', 'に{至|いた}るまで', 'を{皮切|かわき}りに'], answer: 'をものともせず' },
          { id: 'L10-s6-p2', type: 'fill', q: '{京都|きょうと}＿＿{落|お}ち{着|つ}いた{町並|まちな}みを{楽|たの}しんだ。', choices: ['ならではの', 'をよそに', 'といえども', 'をものともせず'], answer: 'ならではの' },
          { id: 'L10-s6-p3', type: 'choice', q: '「{大雪|おおゆき}のため、{試合|しあい}は{中止|ちゅうし}を{余儀|よぎ}なくされた」の{意味|いみ}は？', choices: ['{大雪|おおゆき}のため、しかたなく{中止|ちゅうし}になった', '{大雪|おおゆき}でも{試合|しあい}を{行|おこな}った', '{選手|せんしゅ}たちが{喜|よろこ}んで{中止|ちゅうし}した', '{中止|ちゅうし}するかどうかまだ{分|わ}からない'], answer: '{大雪|おおゆき}のため、しかたなく{中止|ちゅうし}になった' }
        ],
        test: [
          { id: 'L10-s6-t1', type: 'fill', q: '{親|おや}の{心配|しんぱい}＿＿、{彼|かれ}は{一人|ひとり}で{海外|かいがい}へ{旅立|たびだ}った。', choices: ['をよそに', 'ならではの', 'に{至|いた}るまで', 'を{皮切|かわき}りに'], answer: 'をよそに' },
          { id: 'L10-s6-t2', type: 'fill', q: '{彼|かれ}はこだわりが{強|つよ}く、{食器|しょっき}の{色|いろ}＿＿{自分|じぶん}で{決|き}める。', choices: ['に{至|いた}るまで', 'をよそに', 'ならではの', 'をものともせず'], answer: 'に{至|いた}るまで' },
          { id: 'L10-s6-t3', type: 'fill', q: '{東京|とうきょう}{公演|こうえん}＿＿、{全国|ぜんこく}10{都市|とし}でコンサートが{行|おこな}われる。', choices: ['を{皮切|かわき}りに', 'をよそに', 'ならではの', 'といえども'], answer: 'を{皮切|かわき}りに' },
          { id: 'L10-s6-t4', type: 'fill', q: 'プロ＿＿、{緊張|きんちょう}してミスをすることはある。', choices: ['といえども', 'ならではの', 'をよそに', 'を{皮切|かわき}りに'], answer: 'といえども' },
          { id: 'L10-s6-t5', type: 'fill', q: '{患者|かんじゃ}の{情報|じょうほう}を{外部|がいぶ}に{漏|も}らすのは、{医者|いしゃ}にある＿＿{行為|こうい}だ。', choices: ['まじき', 'べき', 'ならでは', 'ものの'], answer: 'まじき' },
          { id: 'L10-s6-t6', type: 'choice', q: '「この{町|まち}ならではの{料理|りょうり}」の{意味|いみ}は？', choices: ['この{町|まち}にしかない{特別|とくべつ}な{料理|りょうり}', 'この{町|まち}では{食|た}べられない{料理|りょうり}', 'どこにでもある{料理|りょうり}', 'この{町|まち}で{一番|いちばん}{安|やす}い{料理|りょうり}'], answer: 'この{町|まち}にしかない{特別|とくべつ}な{料理|りょうり}' },
          { id: 'L10-s6-t7', type: 'order', q: 'ならべて、{文|ぶん}を{作|つく}りましょう。', answer: ['{彼女|かのじょ}は', '{足|あし}のけがを', 'ものともせず、', '{練習|れんしゅう}を{続|つづ}けた'], alternatives: [['{足|あし}のけがを', 'ものともせず、', '{彼女|かのじょ}は', '{練習|れんしゅう}を{続|つづ}けた']] }
        ]
      },
      // ------------------------------------------------------------ s7
      {
        id: 's7',
        title: '{意見文|いけんぶん}を{読|よ}む（{主張|しゅちょう}と{根拠|こんきょ}）',
        subtitle: {
          en: 'Reading opinion texts: claims and evidence',
          zh: '阅读议论文：主张与依据',
          ko: '의견문 읽기: 주장과 근거',
          vi: 'Đọc văn nghị luận: luận điểm và căn cứ',
          ne: 'विचार-लेख पढ्ने: दाबी र आधार',
          id: 'Membaca tulisan opini: klaim dan alasan'
        },
        intro: [
          {
            text: '{意見文|いけんぶん}には、{書|か}き{手|て}の「{主張|しゅちょう}」と、それを{支|ささ}える「{根拠|こんきょ}」があります。',
            en: 'An opinion text has the writer’s claim and the evidence that supports it.',
            zh: '议论文中有作者的“主张”和支撑主张的“依据”。',
            ko: '의견문에는 글쓴이의 “주장”과 그것을 뒷받침하는 “근거”가 있습니다.',
            vi: 'Văn nghị luận có “luận điểm” của người viết và “căn cứ” hỗ trợ nó.',
            ne: 'विचार-लेखमा लेखकको “दाबी” र त्यसलाई समर्थन गर्ने “आधार” हुन्छ।',
            id: 'Tulisan opini memuat klaim penulis dan alasan yang mendukungnya.'
          },
          {
            text: '「〜べきだ」「〜と{考|かんが}える」「〜のではないか」の{部分|ぶぶん}に、{主張|しゅちょう}があることが{多|おお}いです。',
            en: 'Claims often appear with “~beki da”, “~to kangaeru” or “~no de wa nai ka”.',
            zh: '主张常出现在「〜べきだ」「〜と考える」「〜のではないか」的部分。',
            ko: '주장은 “~べきだ”, “~と考える”, “~のではないか” 부분에 있는 경우가 많습니다.',
            vi: 'Luận điểm thường nằm ở phần “~beki da”, “~to kangaeru”, “~no de wa nai ka”.',
            ne: 'दाबी प्रायः “~बेकि दा”, “~तो कान्गाएरु”, “~नो दे वा नाइ का” भएको भागमा हुन्छ।',
            id: 'Klaim sering muncul pada “~beki da”, “~to kangaeru”, atau “~no de wa nai ka”.'
          },
          {
            text: '「{確|たし}かに〜。しかし…」は、{反対|はんたい}の{意見|いけん}を{一度|いちど}{認|みと}めてから{主張|しゅちょう}を{述|の}べる{形|かたち}です。',
            en: '“Tashika ni ~. Shikashi…” first concedes the opposing view, then states the claim.',
            zh: '「確かに〜。しかし…」是先承认反方意见，再陈述主张的形式。',
            ko: '“確かに~。しかし…”는 반대 의견을 한 번 인정한 뒤 주장을 말하는 형식입니다.',
            vi: '“Tashika ni ~. Shikashi…” là cách thừa nhận ý kiến trái chiều trước rồi nêu luận điểm.',
            ne: '“ताशिका नि ~। सिकासि…” ले पहिले विपक्षी विचार स्वीकारेर पछि दाबी राख्छ।',
            id: '“Tashika ni ~. Shikashi…” mengakui pendapat lawan dulu, lalu menyatakan klaim.'
          }
        ],
        items: [
          {
            jp: '{主張|しゅちょう}', reading: 'shuchō',
            meaning: { en: 'claim; main argument', zh: '主张', ko: '주장', vi: 'luận điểm; chủ trương', ne: 'दाबी; मुख्य तर्क', id: 'klaim; pendapat utama' }
          },
          {
            jp: '{根拠|こんきょ}', reading: 'konkyo',
            meaning: { en: 'grounds; evidence', zh: '依据、根据', ko: '근거', vi: 'căn cứ', ne: 'आधार; प्रमाण', id: 'dasar; bukti' }
          },
          {
            jp: '{反論|はんろん}', reading: 'hanron',
            meaning: { en: 'counterargument', zh: '反驳', ko: '반론', vi: 'phản biện', ne: 'प्रतिवाद', id: 'sanggahan' }
          },
          {
            jp: '{筆者|ひっしゃ}', reading: 'hissha',
            meaning: { en: 'the writer; the author', zh: '作者、笔者', ko: '필자', vi: 'tác giả; người viết', ne: 'लेखक', id: 'penulis' }
          },
          {
            jp: '{結論|けつろん}', reading: 'ketsuron',
            meaning: { en: 'conclusion', zh: '结论', ko: '결론', vi: 'kết luận', ne: 'निष्कर्ष', id: 'kesimpulan' }
          },
          {
            jp: '〜べきだ', reading: '~beki da',
            meaning: { en: 'should ~; ought to ~', zh: '应该～', ko: '~해야 한다', vi: 'nên ~; cần phải ~', ne: '~ गर्नुपर्छ', id: 'sebaiknya ~; seharusnya ~' },
            sentence: '{行政|ぎょうせい}はもっと{子育|こそだ}てを{支援|しえん}すべきだ。'
          },
          {
            jp: '{確|たし}かに〜。しかし、…', reading: 'tashika ni ~. shikashi, …',
            meaning: { en: 'Certainly ~. However, …', zh: '的确～。但是……', ko: '확실히 ~. 그러나…', vi: 'Đúng là ~. Tuy nhiên…', ne: 'पक्कै ~। तर…', id: 'Memang ~. Namun, …' }
          },
          {
            jp: '〜と{言|い}えるだろう', reading: '~to ieru darō',
            meaning: { en: 'it can probably be said that ~', zh: '可以说～吧', ko: '~라고 할 수 있을 것이다', vi: 'có thể nói rằng ~', ne: '~ भन्न सकिन्छ होला', id: 'dapat dikatakan bahwa ~' }
          }
        ],
        practice: [
          { id: 'L10-s7-p1', type: 'choice', q: '「{確|たし}かに{費用|ひよう}はかかる。しかし、{長|なが}い{目|め}で{見|み}れば{得|とく}になる。」{筆者|ひっしゃ}の{主張|しゅちょう}は？', choices: ['{長|なが}い{目|め}で{見|み}れば{得|とく}になる', '{費用|ひよう}がかかる', '{費用|ひよう}をかけてはいけない', '{得|とく}かどうか{分|わ}からない'], answer: '{長|なが}い{目|め}で{見|み}れば{得|とく}になる' },
          { id: 'L10-s7-p2', type: 'fill', q: '{意見|いけん}を{支|ささ}える{理由|りゆう}やデータを＿＿と{言|い}う。', choices: ['{根拠|こんきょ}', '{主張|しゅちょう}', '{反論|はんろん}', '{結論|けつろん}'], answer: '{根拠|こんきょ}' },
          { id: 'L10-s7-p3', type: 'choice', q: '{主張|しゅちょう}を{表|あらわ}すことが{多|おお}い{文末|ぶんまつ}は？', choices: ['〜べきだ', '〜した', '〜があった', '〜だそうだ'], answer: '〜べきだ' }
        ],
        test: [
          { id: 'L10-s7-t1', type: 'choice', passage: IKEN, q: '{筆者|ひっしゃ}の{主張|しゅちょう}は{何|なん}ですか。', choices: ['{子|こ}どもにはまず{紙|かみ}の{本|ほん}を{与|あた}えるべきだ', '{電子書籍|でんししょせき}は{便利|べんり}だ', '{大人|おとな}も{紙|かみ}の{本|ほん}だけを{読|よ}むべきだ', '{子|こ}どもに{本|ほん}は{必要|ひつよう}ない'], answer: '{子|こ}どもにはまず{紙|かみ}の{本|ほん}を{与|あた}えるべきだ' },
          { id: 'L10-s7-t2', type: 'choice', passage: IKEN, q: '{主張|しゅちょう}の{根拠|こんきょ}は{何|なん}ですか。', choices: ['{紙|かみ}の{本|ほん}は{内容|ないよう}が{記憶|きおく}に{残|のこ}りやすい', '{電子書籍|でんししょせき}は{軽|かる}い', '{紙|かみ}の{本|ほん}を{読|よ}む{人|ひと}が{減|へ}っている', '{紙|かみ}の{本|ほん}は{値段|ねだん}が{安|やす}い'], answer: '{紙|かみ}の{本|ほん}は{内容|ないよう}が{記憶|きおく}に{残|のこ}りやすい' },
          { id: 'L10-s7-t3', type: 'choice', passage: IKEN, q: '「{確|たし}かに、{電子書籍|でんししょせき}は{軽|かる}くて{便利|べんり}だ」の{役割|やくわり}は？', choices: ['{反対|はんたい}の{立場|たちば}の{意見|いけん}を{一度|いちど}{認|みと}めている', '{筆者|ひっしゃ}の{主張|しゅちょう}を{述|の}べている', '{調査|ちょうさ}の{結果|けっか}を{示|しめ}している', '{文章|ぶんしょう}をまとめている'], answer: '{反対|はんたい}の{立場|たちば}の{意見|いけん}を{一度|いちど}{認|みと}めている' },
          { id: 'L10-s7-t4', type: 'choice', passage: IKEN, q: '「{実際|じっさい}、」の{後|あと}に{書|か}かれているのは？', choices: ['{主張|しゅちょう}を{支|ささ}える{具体的|ぐたいてき}な{例|れい}', '{筆者|ひっしゃ}の{感想|かんそう}', '{筆者|ひっしゃ}への{反論|はんろん}', '{新|あたら}しい{話題|わだい}'], answer: '{主張|しゅちょう}を{支|ささ}える{具体的|ぐたいてき}な{例|れい}' },
          { id: 'L10-s7-t5', type: 'fill', q: '{文章|ぶんしょう}の{最後|さいご}に{筆者|ひっしゃ}がたどり{着|つ}く{考|かんが}えを＿＿と{言|い}う。', choices: ['{結論|けつろん}', '{根拠|こんきょ}', '{反論|はんろん}', '{背景|はいけい}'], answer: '{結論|けつろん}' },
          { id: 'L10-s7-t6', type: 'order', q: 'ならべて、{主張|しゅちょう}の{文|ぶん}を{作|つく}りましょう。', answer: ['{私|わたし}は、', '{今|いま}の{制度|せいど}を', '{見直|みなお}すべきだと', '{考|かんが}える'] }
        ]
      },
      // ------------------------------------------------------------ s8
      {
        id: 's8',
        title: 'グラフの{説明|せつめい}{表現|ひょうげん}',
        subtitle: {
          en: 'Describing graphs: increase, decrease, level off',
          zh: '描述图表：增加・减少・持平',
          ko: '그래프 설명 표현: 증가・감소・보합',
          vi: 'Mô tả biểu đồ: tăng, giảm, đi ngang',
          ne: 'ग्राफ वर्णन: वृद्धि, कमी, स्थिर',
          id: 'Menjelaskan grafik: naik, turun, stagnan'
        },
        intro: [
          {
            text: 'グラフを{説明|せつめい}するときは、「{何|なに}が」「どのように」「どのくらい」{変|か}わったかを{言|い}います。',
            en: 'When describing a graph, say what changed, how, and by how much.',
            zh: '描述图表时，要说明“什么”“怎样”“多大程度”地变化了。',
            ko: '그래프를 설명할 때는 “무엇이”, “어떻게”, “얼마나” 변했는지 말합니다.',
            vi: 'Khi mô tả biểu đồ, hãy nói “cái gì” thay đổi “như thế nào” và “bao nhiêu”.',
            ne: 'ग्राफ वर्णन गर्दा “के”, “कसरी” र “कति” परिवर्तन भयो भन्नुहोस्।',
            id: 'Saat menjelaskan grafik, sebutkan apa yang berubah, bagaimana, dan seberapa banyak.'
          },
          {
            text: '{増|ふ}える→{増加|ぞうか}する、{減|へ}る→{減少|げんしょう}する、{変|か}わらない→{横|よこ}ばい、のように{漢語|かんご}を{使|つか}います。',
            en: 'Use kanji words: fueru → zōka suru, heru → genshō suru, no change → yokobai.',
            zh: '使用汉语词：増える→増加する、減る→減少する、不变→横ばい。',
            ko: '한자어를 씁니다: 増える→増加する, 減る→減少する, 변하지 않음→横ばい.',
            vi: 'Dùng từ Hán: fueru → zōka suru, heru → genshō suru, không đổi → yokobai.',
            ne: 'कान्जी शब्द प्रयोग गर्नुहोस्: फुएरु → जोउका सुरु, हेरु → गेन्सोउ सुरु, नबदलिने → योकोबाइ।',
            id: 'Gunakan kata kanji: fueru → zōka suru, heru → genshō suru, tidak berubah → yokobai.'
          },
          {
            text: '「{急|きゅう}に」「ゆるやかに」「{大幅|おおはば}に」などで、{変化|へんか}の{大|おお}きさを{表|あらわ}します。',
            en: 'Words like “kyū ni”, “yuruyaka ni” and “ōhaba ni” show the size of a change.',
            zh: '用「急に」「ゆるやかに」「大幅に」等表示变化的大小。',
            ko: '“急に”, “ゆるやかに”, “大幅に” 등으로 변화의 크기를 나타냅니다.',
            vi: 'Dùng “kyū ni”, “yuruyaka ni”, “ōhaba ni” để thể hiện mức độ thay đổi.',
            ne: '“क्युउ नि”, “युरुयाका नि”, “ओउहाबा नि” ले परिवर्तनको मात्रा देखाउँछन्।',
            id: 'Kata seperti “kyū ni”, “yuruyaka ni”, dan “ōhaba ni” menunjukkan besar perubahan.'
          }
        ],
        items: [
          {
            jp: '{増加|ぞうか}', reading: 'zōka',
            meaning: { en: 'increase', zh: '增加', ko: '증가', vi: 'tăng', ne: 'वृद्धि', id: 'kenaikan' },
            sentence: '{外国人|がいこくじん}{観光客|かんこうきゃく}の{数|かず}は{増加|ぞうか}している。'
          },
          {
            jp: '{減少|げんしょう}', reading: 'genshō',
            meaning: { en: 'decrease', zh: '减少', ko: '감소', vi: 'giảm', ne: 'कमी', id: 'penurunan' }
          },
          {
            jp: '{横|よこ}ばい', reading: 'yokobai',
            meaning: { en: 'leveling off; flat', zh: '持平', ko: '보합; 제자리걸음', vi: 'đi ngang; không đổi', ne: 'स्थिर', id: 'stagnan; datar' },
            sentence: 'ここ3{年|ねん}、{売上|うりあげ}は{横|よこ}ばいだ。'
          },
          {
            jp: '{急増|きゅうぞう}', reading: 'kyūzō',
            meaning: { en: 'sharp increase', zh: '激增', ko: '급증', vi: 'tăng vọt', ne: 'तीव्र वृद्धि', id: 'kenaikan tajam' }
          },
          {
            jp: '{大幅|おおはば}に', reading: 'ōhaba ni',
            meaning: { en: 'significantly; by a large margin', zh: '大幅度地', ko: '큰 폭으로', vi: 'mạnh; đáng kể', ne: 'उल्लेखनीय रूपमा', id: 'secara signifikan' }
          },
          {
            jp: 'ゆるやかに', reading: 'yuruyaka ni',
            meaning: { en: 'gradually; gently', zh: '缓慢地', ko: '완만하게', vi: 'từ từ', ne: 'बिस्तारै', id: 'perlahan' }
          },
          {
            jp: 'ピークに{達|たっ}する', reading: 'pīku ni tassuru',
            meaning: { en: 'to reach a peak', zh: '达到顶峰', ko: '정점에 달하다', vi: 'đạt đỉnh', ne: 'उच्चतम बिन्दुमा पुग्नु', id: 'mencapai puncak' }
          },
          {
            jp: '{約|やく}{半数|はんすう}を{占|し}める', reading: 'yaku hansū o shimeru',
            meaning: { en: 'to account for about half', zh: '约占一半', ko: '약 절반을 차지하다', vi: 'chiếm khoảng một nửa', ne: 'झन्डै आधा ओगट्नु', id: 'mencakup sekitar separuh' }
          },
          {
            jp: '〜を{上回|うわまわ}る・〜を{下回|したまわ}る', reading: '~o uwamawaru / ~o shitamawaru',
            meaning: { en: 'to exceed ~ / to fall below ~', zh: '超过～・低于～', ko: '~을 웃돌다・~을 밑돌다', vi: 'vượt quá ~ / thấp hơn ~', ne: '~ भन्दा बढी हुनु / ~ भन्दा कम हुनु', id: 'melebihi ~ / di bawah ~' }
          }
        ],
        practice: [
          { id: 'L10-s8-p1', type: 'picture', image: '📈', imageLabel: 'rising line chart', q: 'このグラフは、どんな{変化|へんか}を{表|あらわ}していますか。', choices: ['{増加|ぞうか}', '{減少|げんしょう}', '{横|よこ}ばい', '{停止|ていし}'], answer: '{増加|ぞうか}' },
          { id: 'L10-s8-p2', type: 'picture', image: '📉', imageLabel: 'falling line chart', q: 'このグラフは、どんな{変化|へんか}を{表|あらわ}していますか。', choices: ['{減少|げんしょう}', '{増加|ぞうか}', '{横|よこ}ばい', '{急増|きゅうぞう}'], answer: '{減少|げんしょう}' },
          { id: 'L10-s8-p3', type: 'fill', q: '{売上|うりあげ}は3{年間|ねんかん}ほとんど{変|か}わらず、＿＿が{続|つづ}いている。', choices: ['{横|よこ}ばい', '{急増|きゅうぞう}', '{増加|ぞうか}', 'ピーク'], answer: '{横|よこ}ばい' }
        ],
        test: [
          { id: 'L10-s8-t1', type: 'fill', q: '{訪日|ほうにち}{外国人|がいこくじん}の{数|かず}は、{前年|ぜんねん}の2{倍|ばい}に＿＿した。', choices: ['{急増|きゅうぞう}', '{横|よこ}ばい', '{減少|げんしょう}', '{停滞|ていたい}'], answer: '{急増|きゅうぞう}' },
          { id: 'L10-s8-t2', type: 'fill', q: '「{満足|まんぞく}している」と{答|こた}えた{人|ひと}が、{回答者|かいとうしゃ}の{約|やく}{半数|はんすう}を＿＿。', choices: ['{占|し}めた', '{増加|ぞうか}した', '{達|たっ}した', '{減少|げんしょう}した'], answer: '{占|し}めた' },
          { id: 'L10-s8-t3', type: 'fill', q: '{今年|ことし}の{米|こめ}の{生産量|せいさんりょう}は{去年|きょねん}を＿＿、{過去|かこ}{最高|さいこう}となった。', choices: ['{上回|うわまわ}り', '{下回|したまわ}り', '{占|し}め', '{横|よこ}ばいで'], answer: '{上回|うわまわ}り' },
          { id: 'L10-s8-t4', type: 'choice', passage: GRAPH, q: 'この{表|ひょう}の{説明|せつめい}として{正|ただ}しいのは？', choices: ['2020{年|ねん}に{大幅|おおはば}に{減少|げんしょう}した{後|あと}、{少|すこ}し{回復|かいふく}し、その{後|ご}は{横|よこ}ばいである。', '4{年間|ねんかん}ずっと{増加|ぞうか}している。', '2022{年|ねん}にピークに{達|たっ}した。', '2021{年|ねん}に{急|きゅう}に{減少|げんしょう}した。'], answer: '2020{年|ねん}に{大幅|おおはば}に{減少|げんしょう}した{後|あと}、{少|すこ}し{回復|かいふく}し、その{後|ご}は{横|よこ}ばいである。' },
          { id: 'L10-s8-t5', type: 'choice', passage: GRAPH, q: '2022{年|ねん}の{利用者数|りようしゃすう}は、2019{年|ねん}と{比|くら}べてどうですか。', choices: ['2019{年|ねん}を{下回|したまわ}っている', '2019{年|ねん}を{上回|うわまわ}っている', '2019{年|ねん}と{同|おな}じである', '2019{年|ねん}の2{倍|ばい}である'], answer: '2019{年|ねん}を{下回|したまわ}っている' },
          { id: 'L10-s8-t6', type: 'fill', q: '{気温|きおん}は{午後|ごご}2{時|じ}ごろ＿＿に{達|たっ}し、その{後|ご}{下|さ}がっていった。', choices: ['ピーク', '{横|よこ}ばい', '{半数|はんすう}', '{減少|げんしょう}'], answer: 'ピーク' },
          { id: 'L10-s8-t7', type: 'fill', q: 'この{町|まち}の{人口|じんこう}は、{急|きゅう}にではなく＿＿{減|へ}っている。', choices: ['ゆるやかに', '{大幅|おおはば}で', '{急増|きゅうぞう}に', '{横|よこ}ばいに'], answer: 'ゆるやかに' }
        ]
      },
      // ------------------------------------------------------------ s9
      {
        id: 's9',
        title: '{長文|ちょうぶん}{読解|どっかい}',
        subtitle: {
          en: 'Reading longer texts',
          zh: '长篇阅读',
          ko: '장문 독해',
          vi: 'Đọc hiểu đoạn văn dài',
          ne: 'लामो लेख पढेर बुझ्ने',
          id: 'Membaca teks panjang'
        },
        intro: [
          {
            text: '{長|なが}い{文章|ぶんしょう}は、まず{段落|だんらく}ごとの{話題|わだい}をつかみます。',
            en: 'With a long text, first grasp the topic of each paragraph.',
            zh: '读长文章时，先把握每个段落的话题。',
            ko: '긴 글은 먼저 단락마다의 화제를 파악합니다.',
            vi: 'Với văn bản dài, trước tiên hãy nắm chủ đề của từng đoạn.',
            ne: 'लामो लेखमा पहिले प्रत्येक अनुच्छेदको विषय बुझ्नुहोस्।',
            id: 'Pada teks panjang, pahami dulu topik setiap paragraf.'
          },
          {
            text: '「これ」「その」などの{指示語|しじご}が{何|なに}を{指|さ}すかを、{前|まえ}の{文|ぶん}から{探|さが}します。',
            en: 'Look in the previous sentences to find what words like “kore” and “sono” refer to.',
            zh: '从前面的句子中找出「これ」「その」等指示词指的是什么。',
            ko: '“これ”, “その” 등의 지시어가 무엇을 가리키는지 앞 문장에서 찾습니다.',
            vi: 'Tìm trong câu trước xem các từ chỉ thị như “kore”, “sono” chỉ cái gì.',
            ne: '“कोरे”, “सोनो” जस्ता सूचक शब्दले केलाई जनाउँछन्, अघिल्लो वाक्यमा खोज्नुहोस्।',
            id: 'Cari di kalimat sebelumnya apa yang dirujuk oleh kata seperti “kore” dan “sono”.'
          },
          {
            text: '{質問|しつもん}を{先|さき}に{読|よ}んでから{本文|ほんぶん}を{読|よ}むと、{答|こた}えを{探|さが}しやすくなります。',
            en: 'Reading the questions before the text makes answers easier to find.',
            zh: '先看问题再读正文，更容易找到答案。',
            ko: '질문을 먼저 읽고 본문을 읽으면 답을 찾기 쉬워집니다.',
            vi: 'Đọc câu hỏi trước rồi mới đọc bài sẽ dễ tìm câu trả lời hơn.',
            ne: 'प्रश्न पहिले पढेर मात्र मूल लेख पढ्दा उत्तर खोज्न सजिलो हुन्छ।',
            id: 'Membaca pertanyaan sebelum teks membuat jawaban lebih mudah ditemukan.'
          }
        ],
        items: [
          {
            jp: '{段落|だんらく}', reading: 'danraku',
            meaning: { en: 'paragraph', zh: '段落', ko: '단락', vi: 'đoạn văn', ne: 'अनुच्छेद', id: 'paragraf' }
          },
          {
            jp: '{話題|わだい}', reading: 'wadai',
            meaning: { en: 'topic', zh: '话题', ko: '화제', vi: 'chủ đề', ne: 'विषय', id: 'topik' }
          },
          {
            jp: '{指示語|しじご}', reading: 'shijigo',
            meaning: { en: 'demonstrative word (kore, sore…)', zh: '指示词', ko: '지시어', vi: 'từ chỉ thị', ne: 'सूचक शब्द', id: 'kata penunjuk' }
          },
          {
            jp: '{要旨|ようし}', reading: 'yōshi',
            meaning: { en: 'main point; gist', zh: '要旨、主旨', ko: '요지', vi: 'ý chính', ne: 'मुख्य सार', id: 'inti; pokok pikiran' }
          },
          {
            jp: '{具体例|ぐたいれい}', reading: 'gutairei',
            meaning: { en: 'concrete example', zh: '具体例子', ko: '구체적인 예', vi: 'ví dụ cụ thể', ne: 'ठोस उदाहरण', id: 'contoh konkret' }
          },
          {
            jp: '{言|い}い{換|か}え', reading: 'iikae',
            meaning: { en: 'paraphrase; rewording', zh: '换句话说', ko: '바꿔 말하기', vi: 'cách nói khác', ne: 'अर्को शब्दमा भन्नु', id: 'parafrase' },
            note: '「つまり」「すなわち」の{後|あと}に{来|き}ます'
          },
          {
            jp: '〜わけではない', reading: '~wake de wa nai',
            meaning: { en: 'it does not mean that ~ (partial denial)', zh: '并不是说～', ko: '~인 것은 아니다', vi: 'không hẳn là ~', ne: '~ भन्ने होइन', id: 'bukan berarti ~' }
          }
        ],
        practice: [
          { id: 'L10-s9-p1', type: 'choice', passage: AKIYA, q: '「これ」は{何|なに}を{指|さ}していますか。', choices: ['{空|あ}き{家|や}', '{持|も}ち{主|ぬし}', '{地域|ちいき}', '{日本|にほん}'], answer: '{空|あ}き{家|や}' },
          { id: 'L10-s9-p2', type: 'choice', passage: AKIYA, q: '{空|あ}き{家|や}が{増|ふ}えている{理由|りゆう}は？', choices: ['{持|も}ち{主|ぬし}が{亡|な}くなった{後|あと}、{住|す}む{人|ひと}がいないから', '{家|いえ}の{値段|ねだん}が{高|たか}すぎるから', '{地域|ちいき}の{資源|しげん}だから', '{新|あたら}しい{家|いえ}が{建|た}たないから'], answer: '{持|も}ち{主|ぬし}が{亡|な}くなった{後|あと}、{住|す}む{人|ひと}がいないから' },
          { id: 'L10-s9-p3', type: 'choice', q: '「{要旨|ようし}」の{意味|いみ}は？', choices: ['{文章|ぶんしょう}の{中心|ちゅうしん}となる{内容|ないよう}', '{文章|ぶんしょう}の{題名|だいめい}', '{最初|さいしょ}の{一文|いちぶん}', '{難|むずか}しい{言葉|ことば}の{説明|せつめい}'], answer: '{文章|ぶんしょう}の{中心|ちゅうしん}となる{内容|ないよう}' }
        ],
        test: [
          { id: 'L10-s9-t1', type: 'choice', passage: CHOUBUN, q: '「{関係人口|かんけいじんこう}」とは、どんな{人|ひと}のことですか。', choices: ['{町|まち}に{住|す}んでいないが、{継続的|けいぞくてき}に{町|まち}と{関|かか}わる{人|ひと}', '{町|まち}に{移住|いじゅう}してきた{人|ひと}', '{一度|いちど}だけ{観光|かんこう}に{来|き}た{人|ひと}', '{町|まち}で{生|う}まれ{育|そだ}った{人|ひと}'], answer: '{町|まち}に{住|す}んでいないが、{継続的|けいぞくてき}に{町|まち}と{関|かか}わる{人|ひと}' },
          { id: 'L10-s9-t2', type: 'choice', passage: CHOUBUN, q: '{移住者|いじゅうしゃ}を{増|ふ}やすのが{簡単|かんたん}ではないのは、なぜですか。', choices: ['{仕事|しごと}や{住|す}まいを{変|か}えるのは{大|おお}きな{決断|けつだん}だから', '{町|まち}に{祭|まつ}りがないから', '{特産品|とくさんひん}の{値段|ねだん}が{高|たか}いから', '{関係人口|かんけいじんこう}が{多|おお}すぎるから'], answer: '{仕事|しごと}や{住|す}まいを{変|か}えるのは{大|おお}きな{決断|けつだん}だから' },
          { id: 'L10-s9-t3', type: 'choice', passage: CHOUBUN, q: '「{一方|いっぽう}、{関係人口|かんけいじんこう}であれば」の「{一方|いっぽう}」の{前後|ぜんご}で{比|くら}べられているのは？', choices: ['{移住|いじゅう}することと、{関係人口|かんけいじんこう}として{関|かか}わること', '{都市|とし}と{地方|ちほう}', '{祭|まつ}りと{特産品|とくさんひん}', '{過去|かこ}と{未来|みらい}'], answer: '{移住|いじゅう}することと、{関係人口|かんけいじんこう}として{関|かか}わること' },
          { id: 'L10-s9-t4', type: 'choice', passage: CHOUBUN, q: '「もちろん、〜わけではない」で{筆者|ひっしゃ}が{言|い}いたいことは？', choices: ['{関係人口|かんけいじんこう}だけで、すべての{課題|かだい}が{解決|かいけつ}するのではない', '{関係人口|かんけいじんこう}は{役|やく}に{立|た}たない', '{地域|ちいき}の{課題|かだい}はもう{解決|かいけつ}した', '{関係人口|かんけいじんこう}を{減|へ}らすべきだ'], answer: '{関係人口|かんけいじんこう}だけで、すべての{課題|かだい}が{解決|かいけつ}するのではない' },
          { id: 'L10-s9-t5', type: 'choice', passage: CHOUBUN, q: '{筆者|ひっしゃ}によると、{外|そと}からの{視点|してん}にはどんな{良|よ}さがありますか。', choices: ['{住民|じゅうみん}が{気|き}づかなかった{町|まち}の{魅力|みりょく}を{発見|はっけん}できる', '{人口|じんこう}がすぐに{増|ふ}える', '{住民|じゅうみん}の{仕事|しごと}が{減|へ}る', '{町|まち}の{祭|まつ}りがなくなる'], answer: '{住民|じゅうみん}が{気|き}づかなかった{町|まち}の{魅力|みりょく}を{発見|はっけん}できる' },
          { id: 'L10-s9-t6', type: 'choice', passage: CHOUBUN, q: 'この{文章|ぶんしょう}の{要旨|ようし}として{最|もっと}も{適切|てきせつ}なのは？', choices: ['{地域|ちいき}の{未来|みらい}のために、{関係人口|かんけいじんこう}を{育|そだ}てることが{大切|たいせつ}だ', '{地方|ちほう}への{移住者|いじゅうしゃ}を{必|かなら}ず{増|ふ}やすべきだ', '{特産品|とくさんひん}をもっと{安|やす}く{売|う}るべきだ', '{小|ちい}さな{町|まち}は{都市|とし}と{合併|がっぺい}すべきだ'], answer: '{地域|ちいき}の{未来|みらい}のために、{関係人口|かんけいじんこう}を{育|そだ}てることが{大切|たいせつ}だ' }
        ]
      }
    ]
  });
})();
