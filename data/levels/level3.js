/** レベル3：基本漢字・熟語（小学1・2年生で習う漢字を中心に） */
(function () {
  // 翻訳オブジェクトを短く書くための関数
  const t = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });
  // 音読み・訓読み
  const R = (on, kun) => {
    const r = [];
    if (on) r.push({ label: '{音読|おんよ}み', value: on });
    if (kun) r.push({ label: '{訓読|くんよ}み', value: kun });
    return r;
  };
  const LOOK_ALIKE = t('Look-alike kanji', '形近的汉字', '비슷하게 생긴 한자', 'Chữ Hán trông giống nhau', 'उस्तै देखिने खान्जी', 'Kanji yang mirip');

  IJC.registerLevel({
    id: 'L3',
    order: 3,
    jlpt: 'N5',
    title: '{基本|きほん}の{漢字|かんじ}・{熟語|じゅくご}',
    description: '{小学校|しょうがっこう}で{習|なら}う{漢字|かんじ}と、{身近|みぢか}な{熟語|じゅくご}を{学|まな}びます。',
    summary: t(
      'Learn basic kanji taught in elementary school and everyday compound words.',
      '学习小学阶段的基础汉字和日常熟语。',
      '초등학교에서 배우는 기본 한자와 생활 속 한자어를 배웁니다.',
      'Học chữ Hán cơ bản ở tiểu học và các từ ghép thường dùng.',
      'प्राथमिक विद्यालयमा सिकिने आधारभूत खान्जी र दैनिक संयुक्त शब्दहरू सिक्नुहोस्।',
      'Belajar kanji dasar sekolah dasar dan kata majemuk sehari-hari.'
    ),
    topics: [
      '{漢字|かんじ}の{読|よ}み{方|かた}（{音読|おんよ}み・{訓読|くんよ}み）',
      '{数字|すうじ}・{曜日|ようび}・{時間|じかん}の{漢字|かんじ}',
      '{人|ひと}・{体|からだ}・{方向|ほうこう}・{町|まち}の{漢字|かんじ}',
      '{動|うご}きと{様子|ようす}を{表|あらわ}す{漢字|かんじ}',
      '{二字熟語|にじじゅくご}'
    ],
    stages: [
      // ---------------------------------------------------------------- s1
      {
        id: 's1',
        title: '{曜日|ようび}の{漢字|かんじ}',
        subtitle: t('Kanji of the days of the week', '星期的汉字', '요일의 한자', 'Chữ Hán các ngày trong tuần', 'हप्ताका दिनका खान्जी', 'Kanji nama hari'),
        intro: [
          { text: '{漢字|かんじ}は、{意味|いみ}を{表|あらわ}す{文字|もじ}です。', en: 'Kanji are characters that carry meaning.', zh: '汉字是表示意思的文字。', ko: '한자는 뜻을 나타내는 글자입니다.', vi: 'Chữ Hán là loại chữ mang ý nghĩa.', ne: 'खान्जी अर्थ बोकेका अक्षर हुन्।', id: 'Kanji adalah huruf yang memiliki makna.' },
          { text: '{一|ひと}つの{漢字|かんじ}に、{読|よ}み{方|かた}がいくつかあります。', en: 'One kanji can have several readings.', zh: '一个汉字有好几种读法。', ko: '한 한자에 읽는 법이 여러 개 있습니다.', vi: 'Một chữ Hán có thể có nhiều cách đọc.', ne: 'एउटै खान्जीका धेरै उच्चारण हुन सक्छन्।', id: 'Satu kanji bisa punya beberapa cara baca.' },
          { text: '{音読|おんよ}み：{中国|ちゅうごく}から{来|き}た{読|よ}み{方|かた}。{訓読|くんよ}み：{日本|にほん}の{言葉|ことば}の{読|よ}み{方|かた}。', en: 'On-reading comes from Chinese. Kun-reading is the native Japanese reading.', zh: '音读是来自中国的读音，训读是日语固有的读音。', ko: '음독은 중국에서 온 읽기, 훈독은 일본 고유어 읽기입니다.', vi: 'Âm On đến từ tiếng Trung; âm Kun là cách đọc thuần Nhật.', ne: 'ओनयोमी चिनियाँबाट आएको उच्चारण हो, कुनयोमी जापानी मौलिक उच्चारण हो।', id: 'On-yomi berasal dari bahasa Tionghoa; kun-yomi adalah bacaan asli Jepang.' }
        ],
        items: [
          {
            jp: '日', speak: 'にち、ひ', meaning: t('sun; day', '太阳；日', '해; 날', 'mặt trời; ngày', 'सूर्य; दिन', 'matahari; hari'),
            readings: [{ label: '{音読|おんよ}み', value: 'ニチ・ジツ' }, { label: '{訓読|くんよ}み', value: 'ひ・か' }],
            words: [
              { jp: '{日本|にほん}', meaning: t('Japan', '日本', '일본', 'Nhật Bản', 'जापान', 'Jepang') },
              { jp: '{毎日|まいにち}', meaning: t('every day', '每天', '매일', 'mỗi ngày', 'हरेक दिन', 'setiap hari') }
            ],
            sentence: '{毎日|まいにち}、{日本語|にほんご}を{勉強|べんきょう}します。'
          },
          {
            jp: '月', speak: 'げつ、つき', meaning: t('moon; month', '月亮；月', '달; 월', 'mặt trăng; tháng', 'चन्द्रमा; महिना', 'bulan'),
            readings: [{ label: '{音読|おんよ}み', value: 'ゲツ・ガツ' }, { label: '{訓読|くんよ}み', value: 'つき' }],
            words: [
              { jp: '{月曜日|げつようび}', meaning: t('Monday', '星期一', '월요일', 'thứ Hai', 'सोमबार', 'Senin') },
              { jp: '{一月|いちがつ}', meaning: t('January', '一月', '1월', 'tháng Một', 'जनवरी', 'Januari') }
            ],
            sentence: '{今日|きょう}は{月|つき}がきれいです。'
          },
          {
            jp: '火', speak: 'か、ひ', meaning: t('fire', '火', '불', 'lửa', 'आगो', 'api'),
            readings: [{ label: '{音読|おんよ}み', value: 'カ' }, { label: '{訓読|くんよ}み', value: 'ひ' }],
            words: [
              { jp: '{火曜日|かようび}', meaning: t('Tuesday', '星期二', '화요일', 'thứ Ba', 'मङ्गलबार', 'Selasa') },
              { jp: '{火|ひ}', meaning: t('fire', '火', '불', 'lửa', 'आगो', 'api') }
            ],
            sentence: '{火|ひ}に{気|き}をつけてください。'
          },
          {
            jp: '水', speak: 'すい、みず', meaning: t('water', '水', '물', 'nước', 'पानी', 'air'),
            readings: [{ label: '{音読|おんよ}み', value: 'スイ' }, { label: '{訓読|くんよ}み', value: 'みず' }],
            words: [
              { jp: '{水曜日|すいようび}', meaning: t('Wednesday', '星期三', '수요일', 'thứ Tư', 'बुधबार', 'Rabu') },
              { jp: '{水|みず}', meaning: t('water', '水', '물', 'nước', 'पानी', 'air') }
            ],
            sentence: '{水|みず}を{飲|の}みます。'
          },
          {
            jp: '木', speak: 'もく、き', meaning: t('tree; wood', '树；木头', '나무', 'cây; gỗ', 'रूख; काठ', 'pohon; kayu'),
            readings: [{ label: '{音読|おんよ}み', value: 'モク・ボク' }, { label: '{訓読|くんよ}み', value: 'き' }],
            words: [
              { jp: '{木曜日|もくようび}', meaning: t('Thursday', '星期四', '목요일', 'thứ Năm', 'बिहीबार', 'Kamis') },
              { jp: '{木|き}', meaning: t('tree', '树', '나무', 'cây', 'रूख', 'pohon') }
            ],
            sentence: '{公園|こうえん}に{大|おお}きい{木|き}があります。'
          },
          {
            jp: '金', speak: 'きん、かね', meaning: t('gold; money', '金；钱', '금; 돈', 'vàng; tiền', 'सुन; पैसा', 'emas; uang'),
            readings: [{ label: '{音読|おんよ}み', value: 'キン・コン' }, { label: '{訓読|くんよ}み', value: 'かね' }],
            words: [
              { jp: '{金曜日|きんようび}', meaning: t('Friday', '星期五', '금요일', 'thứ Sáu', 'शुक्रबार', 'Jumat') },
              { jp: 'お{金|かね}', meaning: t('money', '钱', '돈', 'tiền', 'पैसा', 'uang') }
            ],
            sentence: 'お{金|かね}を{払|はら}います。'
          },
          {
            jp: '土', speak: 'ど、つち', meaning: t('soil; earth', '土；土地', '흙; 땅', 'đất', 'माटो; जमिन', 'tanah'),
            readings: [{ label: '{音読|おんよ}み', value: 'ド・ト' }, { label: '{訓読|くんよ}み', value: 'つち' }],
            words: [
              { jp: '{土曜日|どようび}', meaning: t('Saturday', '星期六', '토요일', 'thứ Bảy', 'शनिबार', 'Sabtu') },
              { jp: '{土|つち}', meaning: t('soil', '土', '흙', 'đất', 'माटो', 'tanah') }
            ],
            sentence: '{土曜日|どようび}は{休|やす}みです。'
          }
        ],
        practice: [
          { id: 'L3-s1-p1', type: 'choice', q: '「水」の{意味|いみ}は？', choiceLabels: {
              "water": { zh: '水', ko: '물', vi: 'nước', ne: 'पानी', id: 'air' },
              "fire": { zh: '火', ko: '불', vi: 'lửa', ne: 'आगो', id: 'api' },
              "tree": { zh: '树', ko: '나무', vi: 'cây', ne: 'रूख', id: 'pohon' },
              "gold": { zh: '黄金', ko: '금', vi: 'vàng', ne: 'सुन', id: 'emas' }
            }, choices: ['water', 'fire', 'tree', 'gold'], answer: 'water' },
          { id: 'L3-s1-p2', type: 'choice', q: '「月曜日」の{読|よ}み{方|かた}は？', choices: ['げつようび', 'がつようび', 'つきようび', 'にちようび'], answer: 'げつようび' },
          { id: 'L3-s1-p3', type: 'fill', q: '＿＿を{飲|の}みます。（みず）', choices: ['水', '火', '木', '土'], answer: '水' }
        ],
        test: [
          { id: 'L3-s1-t1', type: 'choice', q: '「火」の{訓読|くんよ}みは？', choices: ['ひ', 'か', 'き', 'みず'], answer: 'ひ' },
          { id: 'L3-s1-t2', type: 'choice', q: '「木曜日」の{読|よ}み{方|かた}は？', choices: ['もくようび', 'きようび', 'ぼくようび', 'きんようび'], answer: 'もくようび' },
          { id: 'L3-s1-t3', type: 'choice', q: '「お金」の{読|よ}み{方|かた}は？', choices: ['おかね', 'おきん', 'おこん', 'おつち'], answer: 'おかね' },
          { id: 'L3-s1-t4', type: 'choice', q: '「土曜日」の{意味|いみ}は？', choiceLabels: {
              "Saturday": { zh: '星期六', ko: '토요일', vi: 'thứ Bảy', ne: 'शनिबार', id: 'Sabtu' },
              "Sunday": { zh: '星期日', ko: '일요일', vi: 'Chủ nhật', ne: 'आइतबार', id: 'Minggu' },
              "Friday": { zh: '星期五', ko: '금요일', vi: 'thứ Sáu', ne: 'शुक्रबार', id: 'Jumat' },
              "Monday": { zh: '星期一', ko: '월요일', vi: 'thứ Hai', ne: 'सोमबार', id: 'Senin' }
            }, choices: ['Saturday', 'Sunday', 'Friday', 'Monday'], answer: 'Saturday' },
          { id: 'L3-s1-t5', type: 'choice', q: '「日本」の{読|よ}み{方|かた}は？', choices: ['にほん', 'ひほん', 'にちほん', 'じつほん'], answer: 'にほん' }
        ]
      },

      // ---------------------------------------------------------------- s3
      {
        id: 's3',
        title: '{数字|すうじ}の{漢字|かんじ}',
        subtitle: t('Kanji for numbers', '数字的汉字', '숫자 한자', 'Chữ Hán chỉ số', 'अङ्कका खान्जी', 'Kanji angka'),
        intro: [
          { text: '{数字|すうじ}も{漢字|かんじ}で{書|か}けます。{一|いち}・{二|に}・{三|さん}は、{線|せん}の{数|かず}と{同|おな}じです。', en: 'Numbers can be written in kanji too. 一, 二, 三 have as many lines as their value.', zh: '数字也可以用汉字写。一、二、三的横线数和数字相同。', ko: '숫자도 한자로 쓸 수 있습니다. 一·二·三은 선의 개수가 숫자와 같습니다.', vi: 'Số cũng viết được bằng chữ Hán. 一, 二, 三 có số nét bằng đúng con số đó.', ne: 'अङ्क पनि खान्जीमा लेख्न सकिन्छ। 一, 二, 三 मा अङ्क जति नै रेखा हुन्छन्।', id: 'Angka juga bisa ditulis dengan kanji. 一, 二, 三 punya garis sebanyak nilainya.' },
          { text: '{十|じゅう}・{百|ひゃく}・{千|せん}・{万|まん}を{組|く}み{合|あ}わせて、{大|おお}きい{数|かず}を{作|つく}ります。', en: 'Combine 十, 百, 千 and 万 to make big numbers.', zh: '组合十、百、千、万，就能表示大的数字。', ko: '十·百·千·万을 조합해서 큰 수를 만듭니다.', vi: 'Kết hợp 十, 百, 千, 万 để tạo số lớn.', ne: '十, 百, 千, 万 मिलाएर ठूला सङ्ख्या बनाइन्छ।', id: 'Gabungkan 十, 百, 千, 万 untuk membuat angka besar.' },
          { text: '{値段|ねだん}や{日付|ひづけ}で、よく{見|み}ます。', en: 'You often see them in prices and dates.', zh: '在价格和日期中经常看到。', ko: '가격이나 날짜에서 자주 봅니다.', vi: 'Bạn thường thấy chúng ở giá tiền và ngày tháng.', ne: 'मूल्य र मितिमा यी धेरै देखिन्छन्।', id: 'Sering terlihat pada harga dan tanggal.' }
        ],
        items: [
          {
            jp: '一', reading: 'ichi', meaning: t('one', '一', '하나 (일)', 'một', 'एक', 'satu'),
            readings: R('イチ', 'ひと（つ）'),
            words: [
              { jp: '{一人|ひとり}', reading: 'hitori', meaning: t('one person; alone', '一个人', '한 명; 혼자', 'một người', 'एक जना; एक्लै', 'satu orang; sendirian') },
              { jp: '{一|ひと}つ', reading: 'hitotsu', meaning: t('one (thing)', '一个', '하나', 'một cái', 'एउटा', 'satu (buah)') }
            ],
            sentence: 'りんごを{一|ひと}つください。'
          },
          {
            jp: '二', reading: 'ni', meaning: t('two', '二', '둘 (이)', 'hai', 'दुई', 'dua'),
            readings: R('ニ', 'ふた（つ）'),
            words: [
              { jp: '{二人|ふたり}', reading: 'futari', meaning: t('two people', '两个人', '두 명', 'hai người', 'दुई जना', 'dua orang') },
              { jp: '{二月|にがつ}', reading: 'nigatsu', meaning: t('February', '二月', '2월', 'tháng Hai', 'फेब्रुअरी', 'Februari') }
            ],
            sentence: '{二人|ふたり}で{映画|えいが}を{見|み}ます。',
            note: '「{一人|ひとり}」「{二人|ふたり}」は{特別|とくべつ}な{読|よ}み{方|かた}です。'
          },
          {
            jp: '三', reading: 'san', meaning: t('three', '三', '셋 (삼)', 'ba', 'तीन', 'tiga'),
            readings: R('サン', 'みっ（つ）'),
            words: [
              { jp: '{三|みっ}つ', reading: 'mittsu', meaning: t('three (things)', '三个', '세 개', 'ba cái', 'तीनवटा', 'tiga (buah)') },
              { jp: '{三月|さんがつ}', reading: 'sangatsu', meaning: t('March', '三月', '3월', 'tháng Ba', 'मार्च', 'Maret') }
            ],
            sentence: 'コップが{三|みっ}つあります。'
          },
          {
            jp: '十', reading: 'juu', meaning: t('ten', '十', '열 (십)', 'mười', 'दश', 'sepuluh'),
            readings: R('ジュウ・ジッ', 'とお'),
            words: [
              { jp: '{十日|とおか}', reading: 'tooka', meaning: t('the 10th (of the month)', '十号', '10일', 'ngày mùng 10', '१० तारिख', 'tanggal 10') },
              { jp: '{十分|じゅっぷん}', reading: 'juppun', meaning: t('ten minutes', '十分钟', '10분', 'mười phút', 'दश मिनेट', 'sepuluh menit') }
            ],
            sentence: '{十日|とおか}に{国|くに}へ{帰|かえ}ります。'
          },
          {
            jp: '百', reading: 'hyaku', meaning: t('hundred', '百', '백', 'trăm', 'सय', 'ratus'),
            readings: R('ヒャク', null),
            words: [
              { jp: '{百円|ひゃくえん}', reading: 'hyakuen', meaning: t('100 yen', '一百日元', '100엔', '100 yên', '१०० येन', '100 yen') },
              { jp: '{三百|さんびゃく}', reading: 'sanbyaku', meaning: t('three hundred', '三百', '삼백', 'ba trăm', 'तीन सय', 'tiga ratus') }
            ],
            sentence: 'このペンは{百円|ひゃくえん}です。',
            note: '「{三百|さんびゃく}」「{六百|ろっぴゃく}」「{八百|はっぴゃく}」は{音|おと}が{変|か}わります。'
          },
          {
            jp: '千', reading: 'sen', meaning: t('thousand', '千', '천', 'nghìn', 'हजार', 'ribu'),
            readings: R('セン', 'ち'),
            words: [
              { jp: '{千円|せんえん}', reading: 'sen-en', meaning: t('1,000 yen', '一千日元', '천 엔', '1.000 yên', '१,००० येन', '1.000 yen') },
              { jp: '{三千|さんぜん}', reading: 'sanzen', meaning: t('three thousand', '三千', '삼천', 'ba nghìn', 'तीन हजार', 'tiga ribu') }
            ],
            sentence: '{千円|せんえん}で{払|はら}います。'
          },
          {
            jp: '万', reading: 'man', meaning: t('ten thousand', '万', '만', 'mười nghìn (vạn)', 'दश हजार', 'sepuluh ribu'),
            readings: R('マン・バン', null),
            words: [
              { jp: '{一万円|いちまんえん}', reading: 'ichiman-en', meaning: t('10,000 yen', '一万日元', '만 엔', '10.000 yên', '१०,००० येन', '10.000 yen') },
              { jp: '{万年筆|まんねんひつ}', reading: 'mannenhitsu', meaning: t('fountain pen', '钢笔', '만년필', 'bút máy', 'फाउन्टेन पेन', 'pena tinta') }
            ],
            sentence: '{家賃|やちん}は{六万円|ろくまんえん}です。'
          },
          {
            jp: '{十|じゅう} と {千|せん}', meaning: LOOK_ALIKE,
            compare: [
              { jp: '十', reading: 'juu', hint: t('a simple cross', '简单的十字', '단순한 십자 모양', 'hình chữ thập đơn giản', 'साधारण क्रस आकार', 'tanda silang sederhana') },
              { jp: '千', reading: 'sen', hint: t('a slanted stroke on top', '上面有一撇', '위에 비스듬한 획이 있음', 'có nét phẩy ở trên', 'माथि तिरछा रेखा छ', 'ada goresan miring di atas') }
            ]
          }
        ],
        practice: [
          { id: 'L3-s3-p1', type: 'choice', q: '「三月」の{読|よ}み{方|かた}は？', choices: ['さんがつ', 'みつき', 'さんげつ', 'みがつ'], answer: 'さんがつ' },
          { id: 'L3-s3-p2', type: 'fill', q: 'このペンは＿＿{円|えん}です。（100）', choices: ['百', '千', '万', '十'], answer: '百' },
          { id: 'L3-s3-p3', type: 'picture', image: '👭', imageLabel: 'two people', q: '{何人|なんにん}いますか。', choices: ['{一人|ひとり}', '{二人|ふたり}', '{三人|さんにん}', '{十人|じゅうにん}'], answer: '{二人|ふたり}' },
          { id: 'L3-s3-p4', type: 'choice', q: '「千」はいくつですか。', choices: ['1000', '100', '10', '10000'], answer: '1000' }
        ],
        test: [
          { id: 'L3-s3-t1', type: 'choice', q: '「一人」の{読|よ}み{方|かた}は？', choices: ['ひとり', 'いちにん', 'いちじん', 'ひとにん'], answer: 'ひとり' },
          { id: 'L3-s3-t2', type: 'choice', q: '「三百」の{読|よ}み{方|かた}は？', choices: ['さんびゃく', 'さんひゃく', 'さんぴゃく', 'みひゃく'], answer: 'さんびゃく' },
          { id: 'L3-s3-t3', type: 'choice', q: '「十日」の{読|よ}み{方|かた}は？', choices: ['とおか', 'じゅうにち', 'とうか', 'じゅうか'], answer: 'とおか' },
          { id: 'L3-s3-t4', type: 'fill', q: '{家賃|やちん}は{六|ろく}＿＿{円|えん}です。（60,000）', choices: ['万', '千', '百', '十'], answer: '万' },
          { id: 'L3-s3-t5', type: 'choice', q: '2,000{円|えん}を{漢字|かんじ}で{書|か}くと？', choices: ['二千円', '二百円', '二万円', '千二円'], answer: '二千円' },
          { id: 'L3-s3-t6', type: 'order', q: '「3,500{円|えん}」を{漢字|かんじ}で{書|か}きましょう。', answer: ['三', '千', '五', '百', '円'] }
        ]
      },

      // ---------------------------------------------------------------- s2
      {
        id: 's2',
        title: '{身近|みぢか}な{漢字|かんじ}と{熟語|じゅくご}',
        subtitle: t('Everyday kanji and compound words', '常用汉字和熟语', '생활 한자와 한자어', 'Chữ Hán thông dụng và từ ghép', 'दैनिक खान्जी र संयुक्त शब्द', 'Kanji sehari-hari dan kata majemuk'),
        intro: [
          { text: '{漢字|かんじ}を{二|ふた}つ{合|あ}わせた{言葉|ことば}を「{熟語|じゅくご}」と{言|い}います。', en: 'Two kanji together make a compound word (jukugo).', zh: '两个汉字组合成的词叫"熟语"。', ko: '한자 두 개를 합친 말을 "숙어(한자어)"라고 합니다.', vi: 'Từ ghép bởi hai chữ Hán gọi là "jukugo".', ne: 'दुई खान्जी मिलेर बनेको शब्दलाई "जुकुगो" भनिन्छ।', id: 'Kata dari gabungan dua kanji disebut jukugo (kata majemuk).' },
          { text: '{熟語|じゅくご}は、{音読|おんよ}みで{読|よ}むことが{多|おお}いです。', en: 'Compounds are often read with on-readings.', zh: '熟语多用音读。', ko: '한자어는 음독으로 읽는 경우가 많습니다.', vi: 'Từ ghép thường đọc theo âm On.', ne: 'संयुक्त शब्द प्रायः ओनयोमीमा पढिन्छ।', id: 'Kata majemuk sering dibaca dengan on-yomi.' },
          { text: '「{大人|おとな}」のように、{特別|とくべつ}な{読|よ}み{方|かた}もあります。', en: 'Some have special readings, like otona (adult).', zh: '也有像"大人(おとな)"这样的特殊读法。', ko: '"大人(おとな)"처럼 특별한 읽기도 있습니다.', vi: 'Cũng có cách đọc đặc biệt như "otona" (người lớn).', ne: '"おとな" (वयस्क) जस्ता विशेष उच्चारण पनि छन्।', id: 'Ada juga bacaan khusus, seperti otona (orang dewasa).' }
        ],
        items: [
          {
            jp: '人', speak: 'じん、ひと', meaning: t('person', '人', '사람', 'người', 'मानिस', 'orang'),
            readings: [{ label: '{音読|おんよ}み', value: 'ジン・ニン' }, { label: '{訓読|くんよ}み', value: 'ひと' }],
            words: [
              { jp: '{日本人|にほんじん}', meaning: t('Japanese person', '日本人', '일본인', 'người Nhật', 'जापानी मानिस', 'orang Jepang') },
              { jp: '{三人|さんにん}', meaning: t('three people', '三个人', '세 사람', 'ba người', 'तीन जना', 'tiga orang') }
            ]
          },
          {
            jp: '口', speak: 'こう、くち', meaning: t('mouth; opening', '口；嘴', '입; 구멍', 'miệng; cửa', 'मुख; प्वाल', 'mulut; lubang'),
            readings: [{ label: '{音読|おんよ}み', value: 'コウ・ク' }, { label: '{訓読|くんよ}み', value: 'くち' }],
            words: [
              { jp: '{人口|じんこう}', meaning: t('population', '人口', '인구', 'dân số', 'जनसंख्या', 'populasi') },
              { jp: '{入口|いりぐち}', meaning: t('entrance', '入口', '입구', 'lối vào', 'प्रवेशद्वार', 'pintu masuk') },
              { jp: '{出口|でぐち}', meaning: t('exit', '出口', '출구', 'lối ra', 'निकास', 'pintu keluar') }
            ],
            note: '「{入口|いりぐち}」「{出口|でぐち}」では、「くち」が「ぐち」になります。'
          },
          {
            jp: '山', speak: 'さん、やま', meaning: t('mountain', '山', '산', 'núi', 'पहाड', 'gunung'),
            readings: [{ label: '{音読|おんよ}み', value: 'サン' }, { label: '{訓読|くんよ}み', value: 'やま' }],
            words: [
              { jp: '{富士山|ふじさん}', meaning: t('Mt. Fuji', '富士山', '후지산', 'núi Phú Sĩ', 'फुजी हिमाल', 'Gunung Fuji') },
              { jp: '{火山|かざん}', meaning: t('volcano', '火山', '화산', 'núi lửa', 'ज्वालामुखी', 'gunung berapi') }
            ],
            note: '「{火山|かざん}」では、「さん」が「ざん」になります。'
          },
          {
            jp: '川', speak: 'せん、かわ', meaning: t('river', '河', '강', 'sông', 'नदी', 'sungai'),
            readings: [{ label: '{音読|おんよ}み', value: 'セン' }, { label: '{訓読|くんよ}み', value: 'かわ' }],
            words: [
              { jp: '{川|かわ}', meaning: t('river', '河', '강', 'sông', 'नदी', 'sungai') },
              { jp: '{小川|おがわ}', meaning: t('stream; brook', '小河', '시내', 'suối nhỏ', 'खोला', 'sungai kecil') }
            ]
          },
          {
            jp: '大', speak: 'だい、おおきい', meaning: t('big', '大', '크다', 'to; lớn', 'ठूलो', 'besar'),
            readings: [{ label: '{音読|おんよ}み', value: 'ダイ・タイ' }, { label: '{訓読|くんよ}み', value: 'おお（きい）' }],
            words: [
              { jp: '{大学|だいがく}', meaning: t('university', '大学', '대학교', 'đại học', 'विश्वविद्यालय', 'universitas') },
              { jp: '{大切|たいせつ}', meaning: t('important', '重要', '소중함', 'quan trọng', 'महत्त्वपूर्ण', 'penting') },
              { jp: '{大人|おとな}', meaning: t('adult', '大人；成年人', '어른', 'người lớn', 'वयस्क', 'orang dewasa') }
            ],
            note: '「{大人|おとな}」は{特別|とくべつ}な{読|よ}み{方|かた}です。'
          },
          {
            jp: '小', speak: 'しょう、ちいさい', meaning: t('small', '小', '작다', 'nhỏ', 'सानो', 'kecil'),
            readings: [{ label: '{音読|おんよ}み', value: 'ショウ' }, { label: '{訓読|くんよ}み', value: 'ちい（さい）・こ・お' }],
            words: [
              { jp: '{小学校|しょうがっこう}', meaning: t('elementary school', '小学', '초등학교', 'trường tiểu học', 'प्राथमिक विद्यालय', 'sekolah dasar') },
              { jp: '{小|ちい}さい', meaning: t('small', '小的', '작다', 'nhỏ', 'सानो', 'kecil') }
            ]
          }
        ],
        practice: [
          { id: 'L3-s2-p1', type: 'choice', q: '「山」の{意味|いみ}は？', choiceLabels: {
              "mountain": { zh: '山', ko: '산', vi: 'núi', ne: 'पहाड', id: 'gunung' },
              "river": { zh: '河', ko: '강', vi: 'sông', ne: 'नदी', id: 'sungai' },
              "person": { zh: '人', ko: '사람', vi: 'người', ne: 'मानिस', id: 'orang' },
              "mouth": { zh: '嘴', ko: '입', vi: 'miệng', ne: 'मुख', id: 'mulut' }
            }, choices: ['mountain', 'river', 'person', 'mouth'], answer: 'mountain' },
          { id: 'L3-s2-p2', type: 'choice', q: '「出口」の{読|よ}み{方|かた}は？', choices: ['でぐち', 'でくち', 'しゅっこう', 'だしぐち'], answer: 'でぐち' },
          { id: 'L3-s2-p3', type: 'picture', image: '🌋', imageLabel: 'volcano', q: 'これは{何|なん}ですか。', choices: ['{火山|かざん}', '{富士山|ふじさん}', '{川|かわ}', '{大学|だいがく}'], answer: '{火山|かざん}' }
        ],
        test: [
          { id: 'L3-s2-t1', type: 'choice', q: '「大人と{子|こ}ども」の「大人」の{読|よ}み{方|かた}は？', choices: ['おとな', 'おおにん', 'だいひと', 'おとひと'], answer: 'おとな', explain: '「{大人|おとな}」は、{漢字|かんじ}2{字|じ}をまとめて「おとな」と{読|よ}みます。',
            explainTranslations: {
              en: "Read 大人 (adult) as a whole word, おとな.",
              zh: "「大人」表示成年人，整个词读作「おとな」。",
              ko: "어른이라는 뜻의 大人는 한 단어로 おとな라고 읽어요.",
              vi: "大人 nghĩa là người lớn. Đọc cả từ là おとな.",
              ne: "大人 को अर्थ वयस्क हो। पूरै शब्दलाई おとな पढिन्छ।",
              id: "大人 berarti orang dewasa. Kata ini dibaca utuh sebagai おとな."
            } },
          { id: 'L3-s2-t2', type: 'choice', q: '「日本人」の{読|よ}み{方|かた}は？', choices: ['にほんじん', 'にほんにん', 'にほんひと', 'にちほんじん'], answer: 'にほんじん' },
          { id: 'L3-s2-t3', type: 'choice', q: '「入口」の{意味|いみ}は？', choiceLabels: {
              "entrance": { zh: '入口', ko: '입구', vi: 'lối vào', ne: 'प्रवेशद्वार', id: 'pintu masuk' },
              "exit": { zh: '出口', ko: '출구', vi: 'lối ra', ne: 'निकास', id: 'pintu keluar' },
              "population": { zh: '人口', ko: '인구', vi: 'dân số', ne: 'जनसङ्ख्या', id: 'jumlah penduduk' },
              "mouth": { zh: '嘴', ko: '입', vi: 'miệng', ne: 'मुख', id: 'mulut' }
            }, choices: ['entrance', 'exit', 'population', 'mouth'], answer: 'entrance' },
          { id: 'L3-s2-t4', type: 'choice', q: '「小学校」の{読|よ}み{方|かた}は？', choices: ['しょうがっこう', 'しょうがくこう', 'こがっこう', 'ちいがっこう'], answer: 'しょうがっこう' },
          { id: 'L3-s2-t5', type: 'fill', q: '{日本|にほん}の＿＿は、{約|やく}1{億|おく}2{千万人|せんまんにん}です。', choices: ['人口', '入口', '出口', '大人'], answer: '人口', explain: '「{人口|じんこう}」は、その{地域|ちいき}に{住|す}む{人|ひと}の{数|かず}です。',
            explainTranslations: {
              en: "人口 means the number of people living in a place.",
              zh: "「人口」指居住在某地的人数。",
              ko: "人口는 한 지역에 사는 사람의 수예요.",
              vi: "人口 là số người sống ở một nơi.",
              ne: "人口 भनेको कुनै ठाउँमा बस्ने मानिसहरूको सङ्ख्या हो।",
              id: "人口 berarti jumlah penduduk suatu tempat."
            } }
        ]
      },

      // ---------------------------------------------------------------- s4
      {
        id: 's4',
        title: '{人|ひと}と{体|からだ}の{漢字|かんじ}',
        subtitle: t('Kanji for people and the body', '人和身体的汉字', '사람과 몸의 한자', 'Chữ Hán về người và cơ thể', 'मानिस र शरीरका खान्जी', 'Kanji tentang orang dan tubuh'),
        intro: [
          { text: '{漢字|かんじ}の{多|おお}くは、{物|もの}の{形|かたち}から{生|う}まれました。', en: 'Many kanji came from pictures of things.', zh: '很多汉字是从事物的形状演变来的。', ko: '많은 한자는 사물의 모양에서 생겨났습니다.', vi: 'Nhiều chữ Hán bắt nguồn từ hình dạng sự vật.', ne: 'धेरै खान्जी वस्तुहरूको आकारबाट बनेका हुन्।', id: 'Banyak kanji berasal dari bentuk benda.' },
          { text: '「{目|め}」は{目|め}の{形|かたち}、「{手|て}」は{手|て}の{形|かたち}です。{形|かたち}を{想像|そうぞう}すると{覚|おぼ}えやすいです。', en: '目 is the shape of an eye, 手 the shape of a hand. Imagining the shape helps you remember.', zh: '"目"是眼睛的形状，"手"是手的形状。想象形状就容易记住。', ko: '目은 눈의 모양, 手는 손의 모양입니다. 모양을 상상하면 외우기 쉽습니다.', vi: '目 là hình con mắt, 手 là hình bàn tay. Tưởng tượng hình dạng sẽ dễ nhớ hơn.', ne: '目 आँखाको आकार, 手 हातको आकार हो। आकार कल्पना गर्दा सम्झन सजिलो हुन्छ।', id: '目 berbentuk mata, 手 berbentuk tangan. Membayangkan bentuknya membantu mengingat.' },
          { text: '「{男|おとこ}」「{女|おんな}」は、トイレの{表示|ひょうじ}でもよく{見|み}ます。', en: 'You often see 男 and 女 on restroom signs.', zh: '"男""女"在厕所标志上也经常看到。', ko: '男·女는 화장실 표시에서도 자주 봅니다.', vi: '男 và 女 thường thấy trên biển nhà vệ sinh.', ne: '男 र 女 शौचालयका चिन्हमा पनि धेरै देखिन्छन्।', id: '男 dan 女 sering terlihat di tanda toilet.' }
        ],
        items: [
          {
            jp: '目', reading: 'me', meaning: t('eye', '眼睛', '눈', 'mắt', 'आँखा', 'mata'),
            readings: R('モク', 'め'),
            words: [
              { jp: '{目薬|めぐすり}', reading: 'megusuri', meaning: t('eye drops', '眼药水', '안약', 'thuốc nhỏ mắt', 'आँखाको औषधि', 'obat tetes mata') },
              { jp: '{二|ふた}つ{目|め}', reading: 'futatsume', meaning: t('the second one', '第二个', '두 번째', 'cái thứ hai', 'दोस्रो', 'yang kedua') }
            ],
            sentence: '{目|め}が{痛|いた}いです。'
          },
          {
            jp: '耳', reading: 'mimi', meaning: t('ear', '耳朵', '귀', 'tai', 'कान', 'telinga'),
            readings: R('ジ', 'みみ'),
            words: [
              { jp: '{耳鼻科|じびか}', reading: 'jibika', meaning: t('ear, nose and throat clinic', '耳鼻喉科', '이비인후과', 'khoa tai mũi họng', 'कान-नाक-घाँटी विभाग', 'klinik THT') },
              { jp: '{右耳|みぎみみ}', reading: 'migimimi', meaning: t('right ear', '右耳', '오른쪽 귀', 'tai phải', 'दायाँ कान', 'telinga kanan') }
            ],
            sentence: '{耳|みみ}がよく{聞|き}こえません。'
          },
          {
            jp: '手', reading: 'te', meaning: t('hand', '手', '손', 'tay', 'हात', 'tangan'),
            readings: R('シュ', 'て'),
            words: [
              { jp: '{上手|じょうず}', reading: 'jouzu', meaning: t('good at', '擅长', '잘함', 'giỏi', 'सिपालु', 'pandai') },
              { jp: '{切手|きって}', reading: 'kitte', meaning: t('postage stamp', '邮票', '우표', 'tem thư', 'हुलाक टिकट', 'perangko') }
            ],
            sentence: '{手|て}を{洗|あら}いましょう。'
          },
          {
            jp: '足', reading: 'ashi', meaning: t('foot; leg', '脚', '발; 다리', 'chân', 'खुट्टा', 'kaki'),
            readings: R('ソク', 'あし・た（りる）'),
            words: [
              { jp: '{一足|いっそく}', reading: 'issoku', meaning: t('one pair (of shoes)', '一双（鞋）', '한 켤레', 'một đôi (giày)', 'एक जोर (जुत्ता)', 'sepasang (sepatu)') },
              { jp: '{足|た}りる', reading: 'tariru', meaning: t('to be enough', '足够', '충분하다', 'đủ', 'पुग्नु', 'cukup') }
            ],
            sentence: '{足|あし}が{痛|いた}いです。'
          },
          {
            jp: '男', reading: 'otoko', meaning: t('man; male', '男', '남자', 'đàn ông; nam', 'पुरुष', 'laki-laki'),
            readings: R('ダン・ナン', 'おとこ'),
            words: [
              { jp: '{男|おとこ}の{人|ひと}', reading: 'otoko no hito', meaning: t('man', '男人', '남자', 'người đàn ông', 'पुरुष मानिस', 'pria') },
              { jp: '{男性|だんせい}', reading: 'dansei', meaning: t('male', '男性', '남성', 'nam giới', 'पुरुष', 'pria') }
            ],
            sentence: 'あの{男|おとこ}の{人|ひと}は{先生|せんせい}です。'
          },
          {
            jp: '女', reading: 'onna', meaning: t('woman; female', '女', '여자', 'phụ nữ; nữ', 'महिला', 'perempuan'),
            readings: R('ジョ', 'おんな'),
            words: [
              { jp: '{女|おんな}の{子|こ}', reading: 'onna no ko', meaning: t('girl', '女孩', '여자아이', 'bé gái', 'केटी', 'anak perempuan') },
              { jp: '{女性|じょせい}', reading: 'josei', meaning: t('female', '女性', '여성', 'nữ giới', 'महिला', 'wanita') }
            ],
            sentence: '{女|おんな}の{子|こ}が{三人|さんにん}います。'
          },
          {
            jp: '子', reading: 'ko', meaning: t('child', '孩子', '아이', 'trẻ em; con', 'बच्चा', 'anak'),
            readings: R('シ', 'こ'),
            words: [
              { jp: '{子|こ}ども', reading: 'kodomo', meaning: t('child; children', '孩子', '아이', 'trẻ em', 'बच्चा', 'anak-anak') },
              { jp: '{帽子|ぼうし}', reading: 'boushi', meaning: t('hat; cap', '帽子', '모자', 'mũ', 'टोपी', 'topi') }
            ],
            sentence: '{子|こ}どもと{公園|こうえん}へ{行|い}きます。'
          },
          {
            jp: '{人|ひと} と {入|はい}る', meaning: LOOK_ALIKE,
            compare: [
              { jp: '人', reading: 'hito', hint: t('person: the left stroke is longer', '人：左边的笔画长', '人(사람): 왼쪽 획이 더 김', '人 (người): nét trái dài hơn', '人 (मानिस): बायाँ रेखा लामो', '人 (orang): goresan kiri lebih panjang') },
              { jp: '入', reading: 'hairu', hint: t('enter: the right stroke is longer', '入：右边的笔画长', '入(들어가다): 오른쪽 획이 더 김', '入 (vào): nét phải dài hơn', '入 (पस्नु): दायाँ रेखा लामो', '入 (masuk): goresan kanan lebih panjang') }
            ]
          }
        ],
        practice: [
          { id: 'L3-s4-p1', type: 'choice', q: '「耳」はどれですか。', choices: ['👂', '👁️', '✋', '🦶'], answer: '👂' },
          { id: 'L3-s4-p2', type: 'choice', q: '「手」の{訓読|くんよ}みは？', choices: ['て', 'しゅ', 'め', 'あし'], answer: 'て' },
          { id: 'L3-s4-p3', type: 'picture', image: '👧', imageLabel: 'girl', q: 'これはだれですか。', choices: ['{女|おんな}の{子|こ}', '{男|おとこ}の{子|こ}', '{女|おんな}の{人|ひと}', '{男|おとこ}の{人|ひと}'], answer: '{女|おんな}の{子|こ}' }
        ],
        test: [
          { id: 'L3-s4-t1', type: 'choice', q: '「目」の{訓読|くんよ}みは？', choices: ['め', 'もく', 'みみ', 'て'], answer: 'め' },
          { id: 'L3-s4-t2', type: 'choice', q: '「{歌|うた}が上手です」の「上手」の{読|よ}み{方|かた}は？', choices: ['じょうず', 'うえて', 'じょうしゅ', 'うえしゅ'], answer: 'じょうず' },
          { id: 'L3-s4-t3', type: 'fill', q: '＿＿が{痛|いた}いです。（🦶）', choices: ['足', '手', '目', '耳'], answer: '足' },
          { id: 'L3-s4-t4', type: 'choice', q: '「女性」の{読|よ}み{方|かた}は？', choices: ['じょせい', 'おんなせい', 'にょせい', 'じょしょう'], answer: 'じょせい' },
          { id: 'L3-s4-t5', type: 'choice', q: '「{男|おとこ}」と{反対|はんたい}の{意味|いみ}の{漢字|かんじ}は？', choices: ['女', '子', '人', '目'], answer: '女' },
          { id: 'L3-s4-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{食|た}べる{前|まえ}に', '{手|て}', 'を', '{洗|あら}います'] }
        ]
      },

      // ---------------------------------------------------------------- s5
      {
        id: 's5',
        title: '{方向|ほうこう}・{位置|いち}の{漢字|かんじ}',
        subtitle: t('Kanji for directions and positions', '方向与位置的汉字', '방향과 위치의 한자', 'Chữ Hán chỉ phương hướng và vị trí', 'दिशा र स्थानका खान्जी', 'Kanji arah dan posisi'),
        intro: [
          { text: '「{上|うえ}・{下|した}・{右|みぎ}・{左|ひだり}・{前|まえ}・{後|うし}ろ・{中|なか}・{外|そと}」は、{場所|ばしょ}を{言|い}うときに{使|つか}います。', en: 'Up, down, right, left, front, back, inside, outside: used to say where something is.', zh: '上、下、右、左、前、后、中、外，用来说明位置。', ko: '위·아래·오른쪽·왼쪽·앞·뒤·안·밖은 위치를 말할 때 씁니다.', vi: 'Trên, dưới, phải, trái, trước, sau, trong, ngoài dùng để nói vị trí.', ne: 'माथि, तल, दायाँ, बायाँ, अगाडि, पछाडि, भित्र, बाहिर — स्थान बताउन प्रयोग हुन्छन्।', id: 'Atas, bawah, kanan, kiri, depan, belakang, dalam, luar dipakai untuk menyatakan posisi.' },
          { text: '「〇〇の{上|うえ}に」「〇〇の{前|まえ}で」のように{使|つか}います。', en: 'Use them like "X no ue ni" (on top of X) or "X no mae de" (in front of X).', zh: '用法如"〇〇の上に（在〇〇上面）""〇〇の前で（在〇〇前面）"。', ko: '"〇〇の上に(~위에)", "〇〇の前で(~앞에서)"처럼 씁니다.', vi: 'Dùng như "X no ue ni" (trên X), "X no mae de" (trước X).', ne: '"X の上に" (X माथि), "X の前で" (X अगाडि) जस्तै प्रयोग गरिन्छ।', id: 'Dipakai seperti "X no ue ni" (di atas X), "X no mae de" (di depan X).' },
          { text: '「{午前|ごぜん}・{午後|ごご}」のように、{時間|じかん}にも{使|つか}います。', en: 'Some are also used for time, like gozen (a.m.) and gogo (p.m.).', zh: '也用于时间，比如"午前（上午）""午後（下午）"。', ko: '"午前(오전)·午後(오후)"처럼 시간에도 씁니다.', vi: 'Cũng dùng cho thời gian, như gozen (sáng) và gogo (chiều).', ne: 'ごぜん (बिहान) र ごご (दिउँसो) जस्तै समयमा पनि प्रयोग हुन्छ।', id: 'Juga dipakai untuk waktu, seperti gozen (a.m.) dan gogo (p.m.).' }
        ],
        items: [
          {
            jp: '上', reading: 'ue', meaning: t('up; above', '上', '위', 'trên', 'माथि', 'atas'),
            readings: R('ジョウ', 'うえ・あ（がる）'),
            words: [
              { jp: '{屋上|おくじょう}', reading: 'okujou', meaning: t('rooftop', '屋顶', '옥상', 'sân thượng', 'छत', 'atap gedung') },
              { jp: '{上|あ}がる', reading: 'agaru', meaning: t('to go up', '上去；上升', '올라가다', 'đi lên', 'माथि जानु', 'naik') }
            ],
            sentence: 'テーブルの{上|うえ}に{本|ほん}があります。'
          },
          {
            jp: '下', reading: 'shita', meaning: t('down; below', '下', '아래', 'dưới', 'तल', 'bawah'),
            readings: R('カ・ゲ', 'した・さ（がる）'),
            words: [
              { jp: '{地下鉄|ちかてつ}', reading: 'chikatetsu', meaning: t('subway', '地铁', '지하철', 'tàu điện ngầm', 'भूमिगत रेल', 'kereta bawah tanah') },
              { jp: '{下着|したぎ}', reading: 'shitagi', meaning: t('underwear', '内衣', '속옷', 'đồ lót', 'भित्री लुगा', 'pakaian dalam') }
            ],
            sentence: 'いすの{下|した}に{猫|ねこ}がいます。'
          },
          {
            jp: '右', reading: 'migi', meaning: t('right', '右', '오른쪽', 'bên phải', 'दायाँ', 'kanan'),
            readings: R('ウ・ユウ', 'みぎ'),
            words: [
              { jp: '{右手|みぎて}', reading: 'migite', meaning: t('right hand', '右手', '오른손', 'tay phải', 'दायाँ हात', 'tangan kanan') },
              { jp: '{右側|みぎがわ}', reading: 'migigawa', meaning: t('right side', '右边', '오른쪽', 'phía bên phải', 'दायाँ तर्फ', 'sisi kanan') }
            ],
            sentence: '{次|つぎ}の{角|かど}を{右|みぎ}に{曲|ま}がってください。'
          },
          {
            jp: '左', reading: 'hidari', meaning: t('left', '左', '왼쪽', 'bên trái', 'बायाँ', 'kiri'),
            readings: R('サ', 'ひだり'),
            words: [
              { jp: '{左手|ひだりて}', reading: 'hidarite', meaning: t('left hand', '左手', '왼손', 'tay trái', 'बायाँ हात', 'tangan kiri') },
              { jp: '{左側|ひだりがわ}', reading: 'hidarigawa', meaning: t('left side', '左边', '왼쪽', 'phía bên trái', 'बायाँ तर्फ', 'sisi kiri') }
            ],
            sentence: '{銀行|ぎんこう}は{左側|ひだりがわ}にあります。'
          },
          {
            jp: '{右|みぎ} と {左|ひだり}', meaning: LOOK_ALIKE,
            compare: [
              { jp: '右', reading: 'migi', hint: t('right: 口 at the bottom', '右：下面是"口"', '右(오른쪽): 아래에 口', '右 (phải): bên dưới là 口', '右 (दायाँ): तल 口', '右 (kanan): di bawahnya 口') },
              { jp: '左', reading: 'hidari', hint: t('left: 工 at the bottom', '左：下面是"工"', '左(왼쪽): 아래에 工', '左 (trái): bên dưới là 工', '左 (बायाँ): तल 工', '左 (kiri): di bawahnya 工') }
            ]
          },
          {
            jp: '前', reading: 'mae', meaning: t('front; before', '前；之前', '앞; 전', 'trước', 'अगाडि; पहिले', 'depan; sebelum'),
            readings: R('ゼン', 'まえ'),
            words: [
              { jp: '{午前|ごぜん}', reading: 'gozen', meaning: t('a.m.; morning', '上午', '오전', 'buổi sáng (giờ sáng)', 'बिहान (a.m.)', 'pagi (a.m.)') },
              { jp: '{名前|なまえ}', reading: 'namae', meaning: t('name', '名字', '이름', 'tên', 'नाम', 'nama') }
            ],
            sentence: '{駅|えき}の{前|まえ}で{待|ま}っています。'
          },
          {
            jp: '後', reading: 'ushiro / ato', meaning: t('back; after', '后；之后', '뒤; 후', 'sau', 'पछाडि; पछि', 'belakang; sesudah'),
            readings: R('ゴ・コウ', 'うし（ろ）・あと'),
            words: [
              { jp: '{午後|ごご}', reading: 'gogo', meaning: t('p.m.; afternoon', '下午', '오후', 'buổi chiều (giờ chiều)', 'दिउँसो (p.m.)', 'siang/sore (p.m.)') },
              { jp: '{後|うし}ろ', reading: 'ushiro', meaning: t('behind', '后面', '뒤', 'phía sau', 'पछाडि', 'belakang') }
            ],
            sentence: '{食事|しょくじ}の{後|あと}で{薬|くすり}を{飲|の}みます。'
          },
          {
            jp: '中', reading: 'naka', meaning: t('middle; inside', '中；里面', '가운데; 안', 'giữa; bên trong', 'बीच; भित्र', 'tengah; dalam'),
            readings: R('チュウ', 'なか'),
            words: [
              { jp: '{中国|ちゅうごく}', reading: 'chuugoku', meaning: t('China', '中国', '중국', 'Trung Quốc', 'चीन', 'Tiongkok') },
              { jp: '{一日中|いちにちじゅう}', reading: 'ichinichijuu', meaning: t('all day long', '一整天', '하루 종일', 'cả ngày', 'दिनभरि', 'sepanjang hari') }
            ],
            sentence: 'かばんの{中|なか}に{財布|さいふ}があります。'
          },
          {
            jp: '外', reading: 'soto', meaning: t('outside', '外面', '밖', 'bên ngoài', 'बाहिर', 'luar'),
            readings: R('ガイ', 'そと'),
            words: [
              { jp: '{外国人|がいこくじん}', reading: 'gaikokujin', meaning: t('foreigner', '外国人', '외국인', 'người nước ngoài', 'विदेशी', 'orang asing') },
              { jp: '{海外|かいがい}', reading: 'kaigai', meaning: t('overseas', '海外', '해외', 'nước ngoài', 'विदेश', 'luar negeri') }
            ],
            sentence: '{外|そと}は{寒|さむ}いです。'
          }
        ],
        practice: [
          { id: 'L3-s5-p1', type: 'choice', q: '「上」の{反対|はんたい}は？', choices: ['下', '中', '右', '前'], answer: '下' },
          { id: 'L3-s5-p2', type: 'fill', q: 'いすの＿＿に{猫|ねこ}がいます。（⬇️）', choices: ['{下|した}', '{上|うえ}', '{前|まえ}', '{中|なか}'], answer: '{下|した}' },
          { id: 'L3-s5-p3', type: 'choice', q: '「午後」の{読|よ}み{方|かた}は？', choices: ['ごご', 'ごぜん', 'ごあと', 'うしご'], answer: 'ごご' }
        ],
        test: [
          { id: 'L3-s5-t1', type: 'choice', q: '「右」の{訓読|くんよ}みは？', choices: ['みぎ', 'ひだり', 'うえ', 'まえ'], answer: 'みぎ' },
          { id: 'L3-s5-t2', type: 'choice', q: '「外国人」の{読|よ}み{方|かた}は？', choices: ['がいこくじん', 'そとこくじん', 'がいこくにん', 'ほかこくじん'], answer: 'がいこくじん' },
          { id: 'L3-s5-t3', type: 'choice', q: '「地下鉄」の{読|よ}み{方|かた}は？', choices: ['ちかてつ', 'ちげてつ', 'じかてつ', 'ちしたてつ'], answer: 'ちかてつ' },
          { id: 'L3-s5-t4', type: 'fill', q: '{次|つぎ}の{角|かど}を＿＿に{曲|ま}がってください。（➡️）', choices: ['右', '左', '上', '下'], answer: '右' },
          { id: 'L3-s5-t5', type: 'fill', q: '＿＿{十時|じゅうじ}に{会|あ}いましょう。（{朝|あさ}の{十時|じゅうじ}）', choices: ['{午前|ごぜん}', '{午後|ごご}', '{前|まえ}', '{後|あと}'], answer: '{午前|ごぜん}' },
          { id: 'L3-s5-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['かばん', 'の', '{中|なか}', 'に', '{財布|さいふ}', 'があります'] }
        ]
      },

      // ---------------------------------------------------------------- s6
      {
        id: 's6',
        title: '{時間|じかん}の{漢字|かんじ}',
        subtitle: t('Kanji for time', '表示时间的汉字', '시간의 한자', 'Chữ Hán về thời gian', 'समयका खान्जी', 'Kanji waktu'),
        intro: [
          { text: '{時間|じかん}を{言|い}うときは、「〜{時|じ}」「〜{分|ふん}」を{使|つか}います。', en: 'To tell the time, use 〜ji (o\'clock) and 〜fun (minutes).', zh: '说时间时用"〜時（点）""〜分（分）"。', ko: '시간을 말할 때는 "〜時(시)", "〜分(분)"을 씁니다.', vi: 'Khi nói giờ, dùng "〜ji" (giờ) và "〜fun" (phút).', ne: 'समय भन्दा "〜時" (बजे) र "〜分" (मिनेट) प्रयोग गरिन्छ।', id: 'Untuk menyebut jam, gunakan "〜ji" (jam) dan "〜fun" (menit).' },
          { text: '「{分|ふん}」は、{前|まえ}の{数字|すうじ}によって「ぷん」になります（{一分|いっぷん}・{三分|さんぷん}・{十分|じゅっぷん}）。', en: '分 becomes "pun" after some numbers (ippun, sanpun, juppun).', zh: '"分"跟在某些数字后读作"ぷん"（一分、三分、十分）。', ko: '分은 앞 숫자에 따라 "ぷん"이 됩니다(一分, 三分, 十分).', vi: '分 đọc là "pun" sau một số con số (ippun, sanpun, juppun).', ne: 'केही अङ्कपछि 分 "ぷん" हुन्छ (いっぷん, さんぷん, じゅっぷん)।', id: '分 menjadi "pun" setelah angka tertentu (ippun, sanpun, juppun).' },
          { text: '「{年|ねん}・{週|しゅう}・{今|いま}・{毎|まい}」も、{予定|よてい}を{話|はな}すときによく{使|つか}います。', en: '年, 週, 今 and 毎 are also common when talking about plans.', zh: '"年、週、今、毎"在谈论计划时也很常用。', ko: '年·週·今·毎도 일정을 말할 때 자주 씁니다.', vi: '年, 週, 今, 毎 cũng hay dùng khi nói về kế hoạch.', ne: 'योजनाबारे कुरा गर्दा 年, 週, 今, 毎 पनि धेरै प्रयोग हुन्छन्।', id: '年, 週, 今, 毎 juga sering dipakai saat membicarakan rencana.' }
        ],
        items: [
          {
            jp: '時', reading: 'ji / toki', meaning: t('time; o\'clock', '时间；点钟', '시간; 시', 'thời gian; giờ', 'समय; बजे', 'waktu; jam'),
            readings: R('ジ', 'とき'),
            words: [
              { jp: '{時間|じかん}', reading: 'jikan', meaning: t('time; hour', '时间；小时', '시간', 'thời gian; tiếng', 'समय; घण्टा', 'waktu; jam') },
              { jp: '{三時|さんじ}', reading: 'sanji', meaning: t('three o\'clock', '三点', '세 시', 'ba giờ', 'तीन बजे', 'jam tiga') }
            ],
            sentence: '{毎朝|まいあさ}{七時|しちじ}に{起|お}きます。'
          },
          {
            jp: '分', reading: 'fun / wakaru', meaning: t('minute; to divide', '分钟；分', '분; 나누다', 'phút; chia', 'मिनेट; भाग', 'menit; membagi'),
            readings: R('フン・ブン', 'わ（かる）'),
            words: [
              { jp: '{五分|ごふん}', reading: 'gofun', meaning: t('five minutes', '五分钟', '5분', 'năm phút', 'पाँच मिनेट', 'lima menit') },
              { jp: '{分|わ}かる', reading: 'wakaru', meaning: t('to understand', '明白；懂', '알다', 'hiểu', 'बुझ्नु', 'mengerti') }
            ],
            sentence: '{駅|えき}まで{歩|ある}いて{十分|じゅっぷん}です。'
          },
          {
            jp: '半', reading: 'han', meaning: t('half', '半', '반', 'một nửa; rưỡi', 'आधा', 'setengah'),
            readings: R('ハン', 'なか（ば）'),
            words: [
              { jp: '{三時半|さんじはん}', reading: 'sanji han', meaning: t('half past three (3:30)', '三点半', '세 시 반', 'ba giờ rưỡi', 'साढे तीन बजे', 'pukul 3.30') },
              { jp: '{半分|はんぶん}', reading: 'hanbun', meaning: t('half', '一半', '절반', 'một nửa', 'आधा', 'setengah') }
            ],
            sentence: '{会議|かいぎ}は{二時半|にじはん}からです。'
          },
          {
            jp: '年', reading: 'nen / toshi', meaning: t('year', '年', '해; 년', 'năm', 'वर्ष', 'tahun'),
            readings: R('ネン', 'とし'),
            words: [
              { jp: '{今年|ことし}', reading: 'kotoshi', meaning: t('this year', '今年', '올해', 'năm nay', 'यो वर्ष', 'tahun ini') },
              { jp: '{毎年|まいとし}', reading: 'maitoshi', meaning: t('every year', '每年', '매년', 'hằng năm', 'हरेक वर्ष', 'setiap tahun') }
            ],
            sentence: '{日本|にほん}に{来|き}て、{二年|にねん}になります。'
          },
          {
            jp: '週', reading: 'shuu', meaning: t('week', '周；星期', '주', 'tuần', 'हप्ता', 'minggu (pekan)'),
            readings: R('シュウ', null),
            words: [
              { jp: '{今週|こんしゅう}', reading: 'konshuu', meaning: t('this week', '这周', '이번 주', 'tuần này', 'यो हप्ता', 'minggu ini') },
              { jp: '{来週|らいしゅう}', reading: 'raishuu', meaning: t('next week', '下周', '다음 주', 'tuần sau', 'अर्को हप्ता', 'minggu depan') }
            ],
            sentence: '{来週|らいしゅう}、{友|とも}だちに{会|あ}います。'
          },
          {
            jp: '今', reading: 'ima', meaning: t('now', '现在', '지금', 'bây giờ', 'अहिले', 'sekarang'),
            readings: R('コン', 'いま'),
            words: [
              { jp: '{今日|きょう}', reading: 'kyou', meaning: t('today', '今天', '오늘', 'hôm nay', 'आज', 'hari ini') },
              { jp: '{今朝|けさ}', reading: 'kesa', meaning: t('this morning', '今天早上', '오늘 아침', 'sáng nay', 'आज बिहान', 'tadi pagi') }
            ],
            sentence: '{今|いま}、{何時|なんじ}ですか。',
            note: '「{今日|きょう}」「{今朝|けさ}」は{特別|とくべつ}な{読|よ}み{方|かた}です。'
          },
          {
            jp: '毎', reading: 'mai', meaning: t('every', '每', '매~', 'mỗi', 'हरेक', 'setiap'),
            readings: R('マイ', null),
            words: [
              { jp: '{毎朝|まいあさ}', reading: 'maiasa', meaning: t('every morning', '每天早上', '매일 아침', 'mỗi sáng', 'हरेक बिहान', 'setiap pagi') },
              { jp: '{毎週|まいしゅう}', reading: 'maishuu', meaning: t('every week', '每周', '매주', 'mỗi tuần', 'हरेक हप्ता', 'setiap minggu') }
            ],
            sentence: '{毎週|まいしゅう}{日曜日|にちようび}に{買|か}い{物|もの}をします。'
          }
        ],
        practice: [
          { id: 'L3-s6-p1', type: 'choice', q: '「時間」の{読|よ}み{方|かた}は？', choices: ['じかん', 'ときかん', 'じけん', 'じま'], answer: 'じかん' },
          { id: 'L3-s6-p2', type: 'picture', image: '🕒', imageLabel: 'three o\'clock', q: '{何時|なんじ}ですか。', choices: ['{三時|さんじ}', '{三分|さんぷん}', '{三時半|さんじはん}', '{四時|よじ}'], answer: '{三時|さんじ}' },
          { id: 'L3-s6-p3', type: 'fill', q: '＿＿、{友|とも}だちに{会|あ}います。（{次|つぎ}の{週|しゅう}）', choices: ['来週', '今週', '毎週', '先週'], answer: '来週' }
        ],
        test: [
          { id: 'L3-s6-t1', type: 'choice', q: '「{昨日|きのう}、今日、{明日|あした}」の「今日」の{読|よ}み{方|かた}は？', choices: ['きょう', 'いまにち', 'いまび', 'こんひ'], answer: 'きょう' },
          { id: 'L3-s6-t2', type: 'choice', q: '「五分{待|ま}ちます」の「五分」の{読|よ}み{方|かた}は？', choices: ['ごふん', 'ごぷん', 'いつふん', 'ごっぷん'], answer: 'ごふん' },
          { id: 'L3-s6-t3', type: 'choice', q: '「今年」の{読|よ}み{方|かた}は？', choices: ['ことし', 'いまとし', 'こんねん', 'きょねん'], answer: 'ことし' },
          { id: 'L3-s6-t4', type: 'choice', q: '「半分」はどれですか。', choices: ['1/2', '2', '1/4', '1/3'], answer: '1/2' },
          { id: 'L3-s6-t5', type: 'fill', q: '2{時|じ}30{分|ぷん}は、2{時|じ}＿＿です。', choices: ['半', '分', '前', '後'], answer: '半' },
          { id: 'L3-s6-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['{毎朝|まいあさ}', '{七時|しちじ}', 'に', '{起|お}きます'], alternatives: [['{七時|しちじ}', 'に', '{毎朝|まいあさ}', '{起|お}きます']] }
        ]
      },

      // ---------------------------------------------------------------- s7
      {
        id: 's7',
        title: '{動|うご}きの{漢字|かんじ}',
        subtitle: t('Kanji for actions', '表示动作的汉字', '동작의 한자', 'Chữ Hán chỉ hành động', 'क्रियाका खान्जी', 'Kanji kata kerja'),
        intro: [
          { text: '{動|うご}きを{表|あらわ}す{漢字|かんじ}は、{後|うし}ろにひらがなが{付|つ}きます。これを「{送|おく}りがな」と{言|い}います。', en: 'Action kanji are followed by hiragana called okurigana.', zh: '表示动作的汉字后面接平假名，叫做"送假名"。', ko: '동작을 나타내는 한자 뒤에는 히라가나가 붙습니다. 이것을 "오쿠리가나"라고 합니다.', vi: 'Chữ Hán chỉ hành động có hiragana đi kèm phía sau, gọi là okurigana.', ne: 'क्रिया जनाउने खान्जीपछि हिरागाना जोडिन्छ, यसलाई ओकुरिगाना भनिन्छ।', id: 'Kanji kata kerja diikuti hiragana yang disebut okurigana.' },
          { text: '{例|れい}：{行|い}く・{行|い}きます。{送|おく}りがなが{変|か}わっても、{漢字|かんじ}は{同|おな}じです。', en: 'E.g. iku / ikimasu: the okurigana changes, but the kanji stays the same.', zh: '例：行く・行きます。送假名变了，汉字不变。', ko: '예: 行く·行きます. 오쿠리가나가 바뀌어도 한자는 같습니다.', vi: 'Ví dụ: iku / ikimasu. Okurigana thay đổi nhưng chữ Hán giữ nguyên.', ne: 'उदाहरण: いく / いきます। ओकुरिगाना बदलिए पनि खान्जी उही रहन्छ।', id: 'Contoh: iku / ikimasu. Okurigana berubah, tetapi kanjinya tetap.' },
          { text: '{熟語|じゅくご}では{音読|おんよ}みになることが{多|おお}いです（{食事|しょくじ}・{見学|けんがく}）。', en: 'In compounds they are often read with on-readings (shokuji, kengaku).', zh: '在熟语中多读音读（食事、見学）。', ko: '한자어에서는 음독으로 읽는 경우가 많습니다(食事, 見学).', vi: 'Trong từ ghép thường đọc âm On (shokuji, kengaku).', ne: 'संयुक्त शब्दमा प्रायः ओनयोमी हुन्छ (しょくじ, けんがく)।', id: 'Dalam kata majemuk sering dibaca on-yomi (shokuji, kengaku).' }
        ],
        items: [
          {
            jp: '行', reading: 'iku', meaning: t('to go', '去', '가다', 'đi', 'जानु', 'pergi'),
            readings: R('コウ・ギョウ', 'い（く）'),
            words: [
              { jp: '{銀行|ぎんこう}', reading: 'ginkou', meaning: t('bank', '银行', '은행', 'ngân hàng', 'बैंक', 'bank') },
              { jp: '{旅行|りょこう}', reading: 'ryokou', meaning: t('trip; travel', '旅行', '여행', 'du lịch', 'यात्रा', 'perjalanan') }
            ],
            sentence: '{明日|あした}、{病院|びょういん}へ{行|い}きます。'
          },
          {
            jp: '来', reading: 'kuru', meaning: t('to come', '来', '오다', 'đến', 'आउनु', 'datang'),
            readings: R('ライ', 'く（る）・き（ます）'),
            words: [
              { jp: '{来年|らいねん}', reading: 'rainen', meaning: t('next year', '明年', '내년', 'năm sau', 'अर्को वर्ष', 'tahun depan') },
              { jp: '{来日|らいにち}', reading: 'rainichi', meaning: t('coming to Japan', '来日本', '일본 방문', 'đến Nhật', 'जापान आगमन', 'datang ke Jepang') }
            ],
            sentence: '{友|とも}だちが{家|いえ}に{来|き}ます。'
          },
          {
            jp: '見', reading: 'miru', meaning: t('to see; to watch', '看', '보다', 'nhìn; xem', 'हेर्नु', 'melihat'),
            readings: R('ケン', 'み（る）'),
            words: [
              { jp: '{見学|けんがく}', reading: 'kengaku', meaning: t('study tour; visit', '参观', '견학', 'tham quan', 'अवलोकन भ्रमण', 'kunjungan belajar') },
              { jp: '{花見|はなみ}', reading: 'hanami', meaning: t('cherry-blossom viewing', '赏花', '꽃구경', 'ngắm hoa anh đào', 'फूल हेर्ने उत्सव', 'melihat bunga sakura') }
            ],
            sentence: 'テレビを{見|み}ます。'
          },
          {
            jp: '食', reading: 'taberu', meaning: t('to eat; food', '吃；食物', '먹다; 음식', 'ăn; đồ ăn', 'खानु; खाना', 'makan; makanan'),
            readings: R('ショク', 'た（べる）'),
            words: [
              { jp: '{食事|しょくじ}', reading: 'shokuji', meaning: t('meal', '吃饭；用餐', '식사', 'bữa ăn', 'भोजन', 'makan (hidangan)') },
              { jp: '{食|た}べ{物|もの}', reading: 'tabemono', meaning: t('food', '食物', '음식', 'đồ ăn', 'खानेकुरा', 'makanan') }
            ],
            sentence: '{朝|あさ}ごはんを{食|た}べます。'
          },
          {
            jp: '飲', reading: 'nomu', meaning: t('to drink', '喝', '마시다', 'uống', 'पिउनु', 'minum'),
            readings: R('イン', 'の（む）'),
            words: [
              { jp: '{飲|の}み{物|もの}', reading: 'nomimono', meaning: t('drink; beverage', '饮料', '음료', 'đồ uống', 'पेय पदार्थ', 'minuman') },
              { jp: '{飲食店|いんしょくてん}', reading: 'inshokuten', meaning: t('restaurant; eatery', '餐饮店', '음식점', 'quán ăn uống', 'भोजनालय', 'rumah makan') }
            ],
            sentence: '{毎日|まいにち}、{牛乳|ぎゅうにゅう}を{飲|の}みます。'
          },
          {
            jp: '聞', reading: 'kiku', meaning: t('to listen; to ask', '听；问', '듣다; 묻다', 'nghe; hỏi', 'सुन्नु; सोध्नु', 'mendengar; bertanya'),
            readings: R('ブン', 'き（く）'),
            words: [
              { jp: '{新聞|しんぶん}', reading: 'shinbun', meaning: t('newspaper', '报纸', '신문', 'báo', 'पत्रिका', 'koran') },
              { jp: '{聞|き}こえる', reading: 'kikoeru', meaning: t('can be heard', '听得见', '들리다', 'nghe thấy', 'सुनिनु', 'terdengar') }
            ],
            sentence: '{先生|せんせい}に{聞|き}いてください。'
          },
          {
            jp: '休', reading: 'yasumu', meaning: t('to rest', '休息', '쉬다', 'nghỉ', 'आराम गर्नु', 'istirahat'),
            readings: R('キュウ', 'やす（む）'),
            words: [
              { jp: '{休|やす}み', reading: 'yasumi', meaning: t('holiday; break', '休息；假日', '휴일; 휴식', 'ngày nghỉ; giờ nghỉ', 'बिदा; विश्राम', 'libur; istirahat') },
              { jp: '{休日|きゅうじつ}', reading: 'kyuujitsu', meaning: t('day off', '休息日', '휴일', 'ngày nghỉ', 'छुट्टीको दिन', 'hari libur') }
            ],
            sentence: '{熱|ねつ}があるので、{会社|かいしゃ}を{休|やす}みます。'
          },
          {
            jp: '{休|やす}む と {体|からだ}', meaning: LOOK_ALIKE,
            compare: [
              { jp: '休', reading: 'yasumu', hint: t('亻+ 木: a person resting by a tree', '亻＋木：人靠着树休息', '亻+木: 나무 옆에서 쉬는 사람', '亻+ 木: người nghỉ bên cây', '亻+ 木: रूखछेउ आराम गर्ने मानिस', '亻+ 木: orang beristirahat di dekat pohon') },
              { jp: '体', reading: 'karada', hint: t('亻+ 本: body', '亻＋本：身体', '亻+本: 몸', '亻+ 本: cơ thể', '亻+ 本: शरीर', '亻+ 本: tubuh') }
            ]
          }
        ],
        practice: [
          { id: 'L3-s7-p1', type: 'choice', q: '「食べる」の{読|よ}み{方|かた}は？', choices: ['たべる', 'のべる', 'みべる', 'しょくべる'], answer: 'たべる' },
          { id: 'L3-s7-p2', type: 'picture', image: '🥤', imageLabel: 'drinking', q: '{何|なに}をしますか。', choices: ['{飲|の}みます', '{食|た}べます', '{見|み}ます', '{聞|き}きます'], answer: '{飲|の}みます' },
          { id: 'L3-s7-p3', type: 'fill', q: '{明日|あした}、{病院|びょういん}へ＿＿きます。', choices: ['行', '見', '休', '聞'], answer: '行' }
        ],
        test: [
          { id: 'L3-s7-t1', type: 'choice', q: '「新聞」の{読|よ}み{方|かた}は？', choices: ['しんぶん', 'しんもん', 'あたらきく', 'しんきん'], answer: 'しんぶん' },
          { id: 'L3-s7-t2', type: 'choice', q: '「見学」の{読|よ}み{方|かた}は？', choices: ['けんがく', 'みがく', 'けんまな', 'みがっこう'], answer: 'けんがく' },
          { id: 'L3-s7-t3', type: 'choice', q: '「来年」の{読|よ}み{方|かた}は？', choices: ['らいねん', 'くるとし', 'きねん', 'らいとし'], answer: 'らいねん' },
          { id: 'L3-s7-t4', type: 'fill', q: 'テレビを＿＿ます。', choices: ['見', '聞', '飲', '食'], answer: '見' },
          { id: 'L3-s7-t5', type: 'fill', q: '{熱|ねつ}があるので、{会社|かいしゃ}を＿＿みます。', choices: ['休', '飲', '行', '読'], answer: '休' },
          {
            id: 'L3-s7-t6', type: 'reply', context: '{友|とも}だち：「{日曜日|にちようび}、うちに{来|き}ませんか。」', q: '{何|なん}と{答|こた}えますか。',
            choices: ['ありがとう。ぜひ{行|い}きます。', 'ありがとう。ぜひ{来|き}ます。', 'はい、{見|み}ます。', 'いいえ、{食|た}べます。'],
            answer: 'ありがとう。ぜひ{行|い}きます。',
            explain: '{相手|あいて}の{家|いえ}へは「{行|い}きます」と{言|い}います。',
              explainTranslations: {
                en: "Use 行きます when going to the other person’s home.",
                zh: "去对方家时说「行きます」。",
                ko: "상대방의 집에 갈 때는 行きます라고 해요.",
                vi: "Khi đến nhà người nghe, nói 行きます.",
                ne: "अर्को व्यक्तिको घर जाँदा 行きます भनिन्छ।",
                id: "Gunakan 行きます saat pergi ke rumah lawan bicara."
              }
          }
        ]
      },

      // ---------------------------------------------------------------- s8
      {
        id: 's8',
        title: '{様子|ようす}を{表|あらわ}す{漢字|かんじ}',
        subtitle: t('Kanji for describing things', '表示性质、状态的汉字', '상태를 나타내는 한자', 'Chữ Hán miêu tả tính chất', 'वर्णन गर्ने खान्जी', 'Kanji untuk menggambarkan sifat'),
        intro: [
          { text: '「{高|たか}い」「{新|あたら}しい」のように、{様子|ようす}を{表|あらわ}す{漢字|かんじ}にも{送|おく}りがなが{付|つ}きます。', en: 'Describing kanji like takai and atarashii also take okurigana.', zh: '像"高い""新しい"这样表示状态的汉字也带送假名。', ko: '"高い", "新しい"처럼 상태를 나타내는 한자에도 오쿠리가나가 붙습니다.', vi: 'Chữ Hán miêu tả như takai, atarashii cũng có okurigana.', ne: 'たかい, あたらしい जस्ता वर्णन गर्ने खान्जीमा पनि ओकुरिगाना हुन्छ।', id: 'Kanji sifat seperti takai dan atarashii juga memakai okurigana.' },
          { text: '{反対|はんたい}の{意味|いみ}の{漢字|かんじ}をペアで{覚|おぼ}えましょう（{高|たか}い⇔{安|やす}い、{新|あたら}しい⇔{古|ふる}い）。', en: 'Learn opposites in pairs (expensive ⇔ cheap, new ⇔ old).', zh: '把反义词成对记（贵⇔便宜，新⇔旧）。', ko: '반대말을 짝으로 외웁시다(비싸다⇔싸다, 새롭다⇔낡다).', vi: 'Hãy nhớ theo cặp trái nghĩa (đắt ⇔ rẻ, mới ⇔ cũ).', ne: 'विपरीत अर्थका जोडी बनाएर सम्झनुहोस् (महँगो ⇔ सस्तो, नयाँ ⇔ पुरानो)।', id: 'Hafalkan berpasangan dengan lawan katanya (mahal ⇔ murah, baru ⇔ lama).' },
          { text: '「{高|たか}い」は「{値段|ねだん}が{高|たか}い」と「{背|せ}が{高|たか}い」の{両方|りょうほう}に{使|つか}います。', en: 'takai is used both for high prices and for being tall.', zh: '"高い"既可以说价格贵，也可以说个子高。', ko: '"高い"는 "값이 비싸다"와 "키가 크다" 둘 다에 씁니다.', vi: 'takai dùng cho cả "giá đắt" và "cao (người)".', ne: 'たかい महँगो मूल्य र अग्लो उचाइ दुवैमा प्रयोग हुन्छ।', id: 'takai dipakai untuk harga mahal dan juga tinggi badan.' }
        ],
        items: [
          {
            jp: '高', reading: 'takai', meaning: t('high; tall; expensive', '高；贵', '높다; 비싸다', 'cao; đắt', 'अग्लो; महँगो', 'tinggi; mahal'),
            readings: R('コウ', 'たか（い）'),
            words: [
              { jp: '{高校|こうこう}', reading: 'koukou', meaning: t('high school', '高中', '고등학교', 'trường cấp ba', 'माध्यमिक विद्यालय', 'SMA') },
              { jp: '{最高|さいこう}', reading: 'saikou', meaning: t('the best', '最好', '최고', 'tuyệt nhất', 'सर्वोत्तम', 'terbaik') }
            ],
            sentence: 'このかばんは{高|たか}いです。'
          },
          {
            jp: '安', reading: 'yasui', meaning: t('cheap; peaceful', '便宜；安', '싸다; 편안하다', 'rẻ; yên ổn', 'सस्तो; शान्त', 'murah; tenang'),
            readings: R('アン', 'やす（い）'),
            words: [
              { jp: '{安心|あんしん}', reading: 'anshin', meaning: t('relief; peace of mind', '放心', '안심', 'yên tâm', 'ढुक्क', 'lega; tenang') },
              { jp: '{安全|あんぜん}', reading: 'anzen', meaning: t('safety; safe', '安全', '안전', 'an toàn', 'सुरक्षा', 'aman') }
            ],
            sentence: 'スーパーの{野菜|やさい}は{安|やす}いです。'
          },
          {
            jp: '新', reading: 'atarashii', meaning: t('new', '新', '새롭다', 'mới', 'नयाँ', 'baru'),
            readings: R('シン', 'あたら（しい）'),
            words: [
              { jp: '{新年|しんねん}', reading: 'shinnen', meaning: t('New Year', '新年', '새해', 'năm mới', 'नयाँ वर्ष', 'Tahun Baru') },
              { jp: '{新幹線|しんかんせん}', reading: 'shinkansen', meaning: t('bullet train', '新干线', '신칸센', 'tàu Shinkansen', 'बुलेट ट्रेन', 'kereta peluru') }
            ],
            sentence: '{新|あたら}しいくつを{買|か}いました。'
          },
          {
            jp: '古', reading: 'furui', meaning: t('old (things)', '旧；古老', '낡다; 오래되다', 'cũ', 'पुरानो', 'lama; tua'),
            readings: R('コ', 'ふる（い）'),
            words: [
              { jp: '{中古|ちゅうこ}', reading: 'chuuko', meaning: t('secondhand; used', '二手', '중고', 'đồ cũ (đã qua sử dụng)', 'प्रयोग गरिएको (सेकेन्डह्यान्ड)', 'bekas') },
              { jp: '{古本|ふるほん}', reading: 'furuhon', meaning: t('used book', '旧书', '헌책', 'sách cũ', 'पुरानो किताब', 'buku bekas') }
            ],
            sentence: 'この{寺|てら}はとても{古|ふる}いです。'
          },
          {
            jp: '長', reading: 'nagai', meaning: t('long; chief', '长；首长', '길다; 우두머리', 'dài; người đứng đầu', 'लामो; प्रमुख', 'panjang; kepala'),
            readings: R('チョウ', 'なが（い）'),
            words: [
              { jp: '{社長|しゃちょう}', reading: 'shachou', meaning: t('company president', '总经理；社长', '사장', 'giám đốc', 'कम्पनी अध्यक्ष', 'direktur') },
              { jp: '{長|なが}い', reading: 'nagai', meaning: t('long', '长', '길다', 'dài', 'लामो', 'panjang') }
            ],
            sentence: '{妹|いもうと}は{髪|かみ}が{長|なが}いです。'
          },
          {
            jp: '多', reading: 'ooi', meaning: t('many; a lot', '多', '많다', 'nhiều', 'धेरै', 'banyak'),
            readings: R('タ', 'おお（い）'),
            words: [
              { jp: '{多分|たぶん}', reading: 'tabun', meaning: t('probably', '大概', '아마', 'có lẽ', 'सायद', 'mungkin') },
              { jp: '{多|おお}い', reading: 'ooi', meaning: t('many', '多', '많다', 'nhiều', 'धेरै', 'banyak') }
            ],
            sentence: 'この{町|まち}は{外国人|がいこくじん}が{多|おお}いです。'
          },
          {
            jp: '少', reading: 'sukoshi', meaning: t('few; a little', '少；一点', '적다; 조금', 'ít; một chút', 'थोरै', 'sedikit'),
            readings: R('ショウ', 'すく（ない）・すこ（し）'),
            words: [
              { jp: '{少|すこ}し', reading: 'sukoshi', meaning: t('a little', '一点', '조금', 'một chút', 'अलिकति', 'sedikit') },
              { jp: '{少年|しょうねん}', reading: 'shounen', meaning: t('boy', '少年', '소년', 'thiếu niên (nam)', 'किशोर', 'anak laki-laki') }
            ],
            sentence: '{日本語|にほんご}が{少|すこ}し{分|わ}かります。'
          },
          {
            jp: '{小|ちい}さい と {少|すこ}し', meaning: LOOK_ALIKE,
            compare: [
              { jp: '小', reading: 'chiisai', hint: t('small (size); no stroke at the bottom', '小（大小）：下面没有撇', '小(크기): 아래 획 없음', '小 (kích thước): không có nét dưới', '小 (आकार): तल रेखा छैन', '小 (ukuran): tanpa goresan bawah') },
              { jp: '少', reading: 'sukoshi', hint: t('few (amount); a slanted stroke at the bottom', '少（数量）：下面有一撇', '少(양): 아래에 비스듬한 획', '少 (số lượng): có nét phẩy dưới', '少 (मात्रा): तल तिरछा रेखा', '少 (jumlah): ada goresan miring di bawah') }
            ]
          }
        ],
        practice: [
          { id: 'L3-s8-p1', type: 'choice', q: '{値段|ねだん}が「{高|たか}い」の{反対|はんたい}は？', choices: ['{安|やす}い', '{低|ひく}い', '{古|ふる}い', '{少|すく}ない'], answer: '{安|やす}い' },
          { id: 'L3-s8-p2', type: 'choice', q: '「新しい」の{読|よ}み{方|かた}は？', choices: ['あたらしい', 'あらたしい', 'しんしい', 'あたましい'], answer: 'あたらしい' },
          { id: 'L3-s8-p3', type: 'fill', q: 'この{町|まち}は{外国人|がいこくじん}が＿＿いです。（たくさん）', choices: ['多', '少', '長', '古'], answer: '多' }
        ],
        test: [
          { id: 'L3-s8-t1', type: 'choice', q: '「安心」の{読|よ}み{方|かた}は？', choices: ['あんしん', 'やすしん', 'あんこころ', 'あんじん'], answer: 'あんしん' },
          { id: 'L3-s8-t2', type: 'choice', q: '「中古」の{読|よ}み{方|かた}は？', choices: ['ちゅうこ', 'なかふる', 'ちゅうふる', 'なかこ'], answer: 'ちゅうこ' },
          { id: 'L3-s8-t3', type: 'choice', q: '「社長」の{読|よ}み{方|かた}は？', choices: ['しゃちょう', 'しゃなが', 'しゃちょ', 'やしろちょう'], answer: 'しゃちょう' },
          { id: 'L3-s8-t4', type: 'fill', q: '{日本語|にほんご}が＿＿し{分|わ}かります。', choices: ['少', '小', '多', '古'], answer: '少', explain: '「{少|すこ}し」は{量|りょう}が{多|おお}くないこと、「{小|ちい}さい」は{大|おお}きさのことです。',
            explainTranslations: {
              en: "少し describes a small amount. 小さい describes size.",
              zh: "「少し」表示数量少，「小さい」表示尺寸小。",
              ko: "少し는 적은 양을, 小さい는 작은 크기를 나타내요.",
              vi: "少し chỉ lượng ít, còn 小さい chỉ kích thước nhỏ.",
              ne: "少し ले थोरै मात्रा र 小さい ले सानो आकार जनाउँछ।",
              id: "少し menunjukkan jumlah yang sedikit. 小さい menunjukkan ukuran yang kecil."
            } },
          { id: 'L3-s8-t5', type: 'choice', q: '「{古|ふる}い」の{反対|はんたい}は？', choices: ['{新|あたら}しい', '{安|やす}い', '{長|なが}い', '{高|たか}い'], answer: '{新|あたら}しい' },
          { id: 'L3-s8-t6', type: 'order', q: 'ならべて{文|ぶん}を{作|つく}りましょう。', answer: ['この', 'かばん', 'は', '{安|やす}くて', '{新|あたら}しいです'] }
        ]
      },

      // ---------------------------------------------------------------- s9
      {
        id: 's9',
        title: '{町|まち}の{漢字|かんじ}',
        subtitle: t('Kanji around town', '城市里的汉字', '거리의 한자', 'Chữ Hán trong thành phố', 'सहरमा देखिने खान्जी', 'Kanji di sekitar kota'),
        intro: [
          { text: '{町|まち}には{漢字|かんじ}の{看板|かんばん}がたくさんあります。', en: 'There are many kanji signs in town.', zh: '街上有很多汉字招牌。', ko: '거리에는 한자 간판이 많이 있습니다.', vi: 'Trong thành phố có rất nhiều biển hiệu bằng chữ Hán.', ne: 'सहरमा खान्जीका धेरै साइनबोर्ड हुन्छन्।', id: 'Di kota ada banyak papan nama berhuruf kanji.' },
          { text: '「〜{駅|えき}」「〜{店|てん}」「〜{社|しゃ}」のように、{言葉|ことば}の{後|うし}ろに{付|つ}いて{場所|ばしょ}を{表|あらわ}す{漢字|かんじ}があります。', en: 'Some kanji go at the end of a word to show a place, like 〜eki, 〜ten, 〜sha.', zh: '有些汉字接在词后面表示场所，比如"〜駅""〜店""〜社"。', ko: '"〜駅", "〜店", "〜社"처럼 말 뒤에 붙어 장소를 나타내는 한자가 있습니다.', vi: 'Có chữ Hán đứng sau từ để chỉ nơi chốn, như 〜eki, 〜ten, 〜sha.', ne: '〜駅, 〜店, 〜社 जस्ता खान्जी शब्दको पछाडि जोडिएर स्थान जनाउँछन्।', id: 'Ada kanji yang ditaruh di akhir kata untuk menunjukkan tempat, seperti 〜eki, 〜ten, 〜sha.' },
          { text: 'これが{読|よ}めると、{一人|ひとり}で{出|で}かけるのが{楽|らく}になります。', en: 'Reading these makes going out alone much easier.', zh: '能读懂这些，一个人出门就轻松多了。', ko: '이것을 읽을 수 있으면 혼자 외출하기가 편해집니다.', vi: 'Đọc được những chữ này, bạn sẽ dễ dàng tự đi ra ngoài.', ne: 'यी पढ्न सके एक्लै बाहिर जान सजिलो हुन्छ।', id: 'Kalau bisa membacanya, bepergian sendiri jadi lebih mudah.' }
        ],
        items: [
          {
            jp: '駅', reading: 'eki', meaning: t('station', '车站', '역', 'nhà ga', 'स्टेसन', 'stasiun'),
            readings: R('エキ', null),
            words: [
              { jp: '{駅前|えきまえ}', reading: 'ekimae', meaning: t('in front of the station', '车站前', '역 앞', 'trước nhà ga', 'स्टेसन अगाडि', 'depan stasiun') },
              { jp: '{東京駅|とうきょうえき}', reading: 'toukyou-eki', meaning: t('Tokyo Station', '东京站', '도쿄역', 'ga Tokyo', 'टोकियो स्टेसन', 'Stasiun Tokyo') }
            ],
            sentence: '{駅|えき}で{電車|でんしゃ}を{待|ま}ちます。'
          },
          {
            jp: '店', reading: 'mise', meaning: t('shop; store', '店', '가게', 'cửa hàng', 'पसल', 'toko'),
            readings: R('テン', 'みせ'),
            words: [
              { jp: '{店員|てんいん}', reading: 'ten-in', meaning: t('shop clerk', '店员', '점원', 'nhân viên cửa hàng', 'पसलको कर्मचारी', 'pegawai toko') },
              { jp: '{喫茶店|きっさてん}', reading: 'kissaten', meaning: t('café; coffee shop', '咖啡馆', '찻집', 'quán cà phê', 'क्याफे', 'kafe') }
            ],
            sentence: 'この{店|みせ}は{十時|じゅうじ}に{開|あ}きます。'
          },
          {
            jp: '社', reading: 'sha', meaning: t('company; shrine', '公司；神社', '회사; 신사', 'công ty; đền', 'कम्पनी; मन्दिर', 'perusahaan; kuil'),
            readings: R('シャ', 'やしろ'),
            words: [
              { jp: '{会社|かいしゃ}', reading: 'kaisha', meaning: t('company', '公司', '회사', 'công ty', 'कम्पनी', 'perusahaan') },
              { jp: '{神社|じんじゃ}', reading: 'jinja', meaning: t('Shinto shrine', '神社', '신사', 'đền Thần đạo', 'शिन्तो मन्दिर', 'kuil Shinto') }
            ],
            sentence: '{父|ちち}は{会社|かいしゃ}で{働|はたら}いています。'
          },
          {
            jp: '校', reading: 'kou', meaning: t('school', '学校', '학교', 'trường học', 'विद्यालय', 'sekolah'),
            readings: R('コウ', null),
            words: [
              { jp: '{学校|がっこう}', reading: 'gakkou', meaning: t('school', '学校', '학교', 'trường học', 'विद्यालय', 'sekolah') },
              { jp: '{校長|こうちょう}', reading: 'kouchou', meaning: t('school principal', '校长', '교장', 'hiệu trưởng', 'प्रधानाध्यापक', 'kepala sekolah') }
            ],
            sentence: '{学校|がっこう}は{駅|えき}の{近|ちか}くです。'
          },
          {
            jp: '院', reading: 'in', meaning: t('institution (hospital etc.)', '院（医院等）', '원 (병원 등)', 'viện (bệnh viện…)', 'संस्था (अस्पताल आदि)', 'lembaga (rumah sakit dll.)'),
            readings: R('イン', null),
            words: [
              { jp: '{病院|びょういん}', reading: 'byouin', meaning: t('hospital', '医院', '병원', 'bệnh viện', 'अस्पताल', 'rumah sakit') },
              { jp: '{美容院|びよういん}', reading: 'biyouin', meaning: t('hair salon', '美容院', '미용실', 'tiệm làm tóc', 'ब्युटी पार्लर', 'salon') }
            ],
            sentence: '{病院|びょういん}は{九時|くじ}からです。',
            note: '「{病院|びょういん}」と「{美容院|びよういん}」は{音|おと}が{似|に}ているので{注意|ちゅうい}しましょう。'
          },
          {
            jp: '銀', reading: 'gin', meaning: t('silver', '银', '은', 'bạc', 'चाँदी', 'perak'),
            readings: R('ギン', null),
            words: [
              { jp: '{銀行|ぎんこう}', reading: 'ginkou', meaning: t('bank', '银行', '은행', 'ngân hàng', 'बैंक', 'bank') },
              { jp: '{銀色|ぎんいろ}', reading: 'gin-iro', meaning: t('silver (color)', '银色', '은색', 'màu bạc', 'चाँदी रङ', 'warna perak') }
            ],
            sentence: '{銀行|ぎんこう}でお{金|かね}を{下|お}ろします。'
          },
          {
            jp: '道', reading: 'michi', meaning: t('road; way', '路；道路', '길', 'con đường', 'बाटो', 'jalan'),
            readings: R('ドウ', 'みち'),
            words: [
              { jp: '{歩道|ほどう}', reading: 'hodou', meaning: t('sidewalk', '人行道', '인도', 'vỉa hè', 'पैदल मार्ग', 'trotoar') },
              { jp: '{北海道|ほっかいどう}', reading: 'hokkaidou', meaning: t('Hokkaido', '北海道', '홋카이도', 'Hokkaido', 'होक्काइदो', 'Hokkaido') }
            ],
            sentence: 'この{道|みち}をまっすぐ{行|い}ってください。'
          }
        ],
        practice: [
          { id: 'L3-s9-p1', type: 'choice', q: '「駅」の{読|よ}み{方|かた}は？', choices: ['えき', 'みせ', 'みち', 'しゃ'], answer: 'えき' },
          { id: 'L3-s9-p2', type: 'picture', image: '🏥', imageLabel: 'hospital', q: 'ここはどこですか。', choices: ['{病院|びょういん}', '{美容院|びよういん}', '{銀行|ぎんこう}', '{学校|がっこう}'], answer: '{病院|びょういん}' },
          { id: 'L3-s9-p3', type: 'choice', q: '「会社」の{読|よ}み{方|かた}は？', choices: ['かいしゃ', 'かいじゃ', 'あいしゃ', 'かいやしろ'], answer: 'かいしゃ' }
        ],
        test: [
          { id: 'L3-s9-t1', type: 'choice', q: '「店員」の{読|よ}み{方|かた}は？', choices: ['てんいん', 'みせいん', 'てんにん', 'みせびと'], answer: 'てんいん' },
          { id: 'L3-s9-t2', type: 'choice', q: '「神社」の{読|よ}み{方|かた}は？', choices: ['じんじゃ', 'かみしゃ', 'しんしゃ', 'じんしゃ'], answer: 'じんじゃ' },
          { id: 'L3-s9-t3', type: 'picture', image: '🏦', imageLabel: 'bank', q: 'ここはどこですか。', choices: ['銀行', '病院', '学校', '駅'], answer: '銀行' },
          { id: 'L3-s9-t4', type: 'fill', q: 'お{金|かね}を{下|お}ろしたいです。＿＿はどこですか。', choices: ['銀行', '美容院', '神社', '歩道'], answer: '銀行' },
          { id: 'L3-s9-t5', type: 'choice', q: '「北海道」の{読|よ}み{方|かた}は？', choices: ['ほっかいどう', 'きたかいどう', 'ほくかいみち', 'ほっかいみち'], answer: 'ほっかいどう' },
          {
            id: 'L3-s9-t6', type: 'reply', context: '{道|みち}で：「すみません、{駅|えき}はどこですか。」', q: '{何|なん}と{答|こた}えますか。',
            choices: ['この{道|みち}をまっすぐ{行|い}ってください。', '{駅|えき}で{電車|でんしゃ}に{乗|の}ります。', '{店|みせ}は{十時|じゅうじ}からです。', '{病院|びょういん}へ{行|い}きます。'],
            answer: 'この{道|みち}をまっすぐ{行|い}ってください。'
          }
        ]
      },

      // ---------------------------------------------------------------- s10
      {
        id: 's10',
        title: '{熟語|じゅくご}づくり',
        subtitle: t('Building compound words', '组合熟语', '한자어 만들기', 'Ghép từ chữ Hán', 'संयुक्त शब्द बनाउने', 'Membuat kata majemuk'),
        intro: [
          { text: '{知|し}っている{漢字|かんじ}を{組|く}み{合|あ}わせると、{新|あたら}しい{言葉|ことば}が{分|わ}かります。', en: 'Combining kanji you know helps you understand new words.', zh: '把认识的汉字组合起来，就能理解新词。', ko: '아는 한자를 조합하면 새로운 말을 이해할 수 있습니다.', vi: 'Ghép các chữ Hán đã biết, bạn sẽ hiểu được từ mới.', ne: 'थाहा भएका खान्जी जोडेर नयाँ शब्द बुझ्न सकिन्छ।', id: 'Dengan menggabungkan kanji yang dikenal, kamu bisa memahami kata baru.' },
          { text: '{例|れい}：{電|でん}（{電気|でんき}）＋{車|しゃ}（{車|くるま}）＝{電車|でんしゃ}。', en: 'E.g. 電 (electricity) + 車 (car) = densha (train).', zh: '例：電（电）＋車（车）＝電車（电车）。', ko: '예: 電(전기)+車(차)=電車(전철).', vi: 'Ví dụ: 電 (điện) + 車 (xe) = densha (tàu điện).', ne: 'उदाहरण: 電 (बिजुली) + 車 (गाडी) = でんしゃ (रेल)।', id: 'Contoh: 電 (listrik) + 車 (mobil) = densha (kereta listrik).' },
          { text: '{一|ひと}つの{漢字|かんじ}から、いろいろな{熟語|じゅくご}が{作|つく}れます（{学校|がっこう}・{学生|がくせい}・{大学|だいがく}）。', en: 'One kanji can form many compounds (gakkou, gakusei, daigaku).', zh: '一个汉字可以组成很多熟语（学校、学生、大学）。', ko: '한 한자로 여러 한자어를 만들 수 있습니다(学校, 学生, 大学).', vi: 'Một chữ Hán có thể tạo nhiều từ ghép (gakkou, gakusei, daigaku).', ne: 'एउटै खान्जीबाट धेरै संयुक्त शब्द बन्छन् (がっこう, がくせい, だいがく)।', id: 'Satu kanji bisa membentuk banyak kata majemuk (gakkou, gakusei, daigaku).' }
        ],
        items: [
          {
            jp: '学', reading: 'gaku', meaning: t('study; learning', '学习', '배우다; 학문', 'học', 'अध्ययन', 'belajar'),
            readings: R('ガク', 'まな（ぶ）'),
            words: [
              { jp: '{学生|がくせい}', reading: 'gakusei', meaning: t('student', '学生', '학생', 'học sinh; sinh viên', 'विद्यार्थी', 'pelajar; mahasiswa') },
              { jp: '{学校|がっこう}', reading: 'gakkou', meaning: t('school', '学校', '학교', 'trường học', 'विद्यालय', 'sekolah') },
              { jp: '{大学|だいがく}', reading: 'daigaku', meaning: t('university', '大学', '대학교', 'đại học', 'विश्वविद्यालय', 'universitas') }
            ],
            sentence: '{大学|だいがく}で{日本語|にほんご}を{学|まな}びます。',
            note: '「{学|がく}＋{校|こう}」は「がっこう」と{読|よ}みます（「く」が{小|ちい}さい「っ」になります）。'
          },
          {
            jp: '電', reading: 'den', meaning: t('electricity', '电', '전기', 'điện', 'बिजुली', 'listrik'),
            readings: R('デン', null),
            words: [
              { jp: '{電車|でんしゃ}', reading: 'densha', meaning: t('train', '电车', '전철', 'tàu điện', 'रेल', 'kereta listrik') },
              { jp: '{電話|でんわ}', reading: 'denwa', meaning: t('telephone', '电话', '전화', 'điện thoại', 'टेलिफोन', 'telepon') },
              { jp: '{電気|でんき}', reading: 'denki', meaning: t('electricity; light', '电；电灯', '전기; 불', 'điện; đèn', 'बिजुली; बत्ती', 'listrik; lampu') }
            ],
            sentence: '{電車|でんしゃ}で{会社|かいしゃ}へ{行|い}きます。'
          },
          {
            jp: '車', reading: 'kuruma', meaning: t('car; vehicle', '车', '차', 'xe', 'गाडी', 'mobil; kendaraan'),
            readings: R('シャ', 'くるま'),
            words: [
              { jp: '{自転車|じてんしゃ}', reading: 'jitensha', meaning: t('bicycle', '自行车', '자전거', 'xe đạp', 'साइकल', 'sepeda') },
              { jp: '{駐車場|ちゅうしゃじょう}', reading: 'chuushajou', meaning: t('parking lot', '停车场', '주차장', 'bãi đỗ xe', 'पार्किङ', 'tempat parkir') }
            ],
            sentence: '{車|くるま}で{買|か}い{物|もの}に{行|い}きます。'
          },
          {
            jp: '生', reading: 'sei', meaning: t('life; birth', '生；出生', '삶; 태어나다', 'sống; sinh ra', 'जीवन; जन्म', 'hidup; lahir'),
            readings: R('セイ・ショウ', 'い（きる）・う（まれる）'),
            words: [
              { jp: '{先生|せんせい}', reading: 'sensei', meaning: t('teacher', '老师', '선생님', 'giáo viên', 'शिक्षक', 'guru') },
              { jp: '{誕生日|たんじょうび}', reading: 'tanjoubi', meaning: t('birthday', '生日', '생일', 'sinh nhật', 'जन्मदिन', 'ulang tahun') }
            ],
            sentence: '{先生|せんせい}に{質問|しつもん}します。',
            note: '「{誕生日|たんじょうび}」では、「{生|せい}」が「じょう」になります。'
          },
          {
            jp: '気', reading: 'ki', meaning: t('spirit; air; feeling', '气；心情', '기운; 마음', 'khí; tinh thần', 'मन; हावा', 'semangat; perasaan'),
            readings: R('キ・ケ', null),
            words: [
              { jp: '{元気|げんき}', reading: 'genki', meaning: t('healthy; energetic', '精神；健康', '건강함; 활기참', 'khỏe mạnh', 'स्वस्थ; जोसिलो', 'sehat; bersemangat') },
              { jp: '{天気|てんき}', reading: 'tenki', meaning: t('weather', '天气', '날씨', 'thời tiết', 'मौसम', 'cuaca') }
            ],
            sentence: '{今日|きょう}はいい{天気|てんき}ですね。'
          },
          {
            jp: '国', reading: 'kuni', meaning: t('country', '国家', '나라', 'đất nước', 'देश', 'negara'),
            readings: R('コク', 'くに'),
            words: [
              { jp: '{外国|がいこく}', reading: 'gaikoku', meaning: t('foreign country', '外国', '외국', 'nước ngoài', 'विदेश', 'luar negeri') },
              { jp: '{韓国|かんこく}', reading: 'kankoku', meaning: t('South Korea', '韩国', '한국', 'Hàn Quốc', 'दक्षिण कोरिया', 'Korea Selatan') }
            ],
            sentence: 'お{国|くに}はどちらですか。'
          },
          {
            jp: '語', reading: 'go', meaning: t('language; word', '语言；词', '말; 언어', 'ngôn ngữ; từ', 'भाषा; शब्द', 'bahasa; kata'),
            readings: R('ゴ', 'かた（る）'),
            words: [
              { jp: '{日本語|にほんご}', reading: 'nihongo', meaning: t('Japanese language', '日语', '일본어', 'tiếng Nhật', 'जापानी भाषा', 'bahasa Jepang') },
              { jp: '{英語|えいご}', reading: 'eigo', meaning: t('English language', '英语', '영어', 'tiếng Anh', 'अङ्ग्रेजी भाषा', 'bahasa Inggris') }
            ],
            sentence: '{英語|えいご}と{日本語|にほんご}が{話|はな}せます。'
          }
        ],
        practice: [
          { id: 'L3-s10-p1', type: 'choice', q: '「電車」の{読|よ}み{方|かた}は？', choices: ['でんしゃ', 'でんくるま', 'でんじゃ', 'てんしゃ'], answer: 'でんしゃ' },
          { id: 'L3-s10-p2', type: 'fill', q: '「じてんしゃ」は「{自転|じてん}＿＿」と{書|か}きます。', choices: ['車', '電', '気', '生'], answer: '車' },
          { id: 'L3-s10-p3', type: 'picture', image: '☀️', imageLabel: 'sunny weather', q: '{今日|きょう}はいい＿＿ですね。', choices: ['{天気|てんき}', '{元気|げんき}', '{電気|でんき}', '{人気|にんき}'], answer: '{天気|てんき}' }
        ],
        test: [
          { id: 'L3-s10-t1', type: 'choice', q: '「先生」の{読|よ}み{方|かた}は？', choices: ['せんせい', 'さきせい', 'せんしょう', 'せんいき'], answer: 'せんせい' },
          { id: 'L3-s10-t2', type: 'choice', q: '「元気」の{読|よ}み{方|かた}は？', choices: ['げんき', 'もとき', 'がんき', 'げんけ'], answer: 'げんき' },
          { id: 'L3-s10-t3', type: 'choice', q: '「外国」の{読|よ}み{方|かた}は？', choices: ['がいこく', 'そとくに', 'がいごく', 'ほかこく'], answer: 'がいこく' },
          { id: 'L3-s10-t4', type: 'choice', q: '「学」を{使|つか}わない{言葉|ことば}はどれですか。', choices: ['電話', '学生', '大学', '学校'], answer: '電話' },
          { id: 'L3-s10-t5', type: 'fill', q: '「でんわ」を{漢字|かんじ}で{書|か}くと＿＿です。', choices: ['電話', '電気', '電車', '会話'], answer: '電話' },
          { id: 'L3-s10-t6', type: 'order', q: '「がいこくじん」を{漢字|かんじ}で{作|つく}りましょう。', answer: ['外', '国', '人'] }
        ]
      }
    ]
  });
})();
