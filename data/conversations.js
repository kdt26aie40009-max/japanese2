/**
 * 会話練習のシナリオ。
 * place は将来の 3D 街歩きの「場所」と対応させるための ID。
 * steps: { speaker?, line?, en?, zh?, ko?, vi?, ne?, id?, situation?, choices: [{ text, ok, hint? }] }
 * subtitle: { en, zh, ko, vi, ne, id }
 */
IJC.registerData('conversations', [
  {
    id: 'konbini', place: 'konbini', icon: '🏪',
    title: 'コンビニ',
    subtitle: { en: 'At a convenience store', zh: '在便利店', ko: '편의점에서', vi: 'Ở cửa hàng tiện lợi', ne: 'सुविधा पसलमा', id: 'Di minimarket' },
    partner: '{店員|てんいん}',
    steps: [
      {
        line: 'お{弁当|べんとう}、{温|あたた}めますか。', en: 'Shall I heat up your bento?',
        zh: '便当需要加热吗？', ko: '도시락 데워 드릴까요?', vi: 'Tôi hâm nóng cơm hộp cho quý khách nhé?',
        ne: 'तपाईंको बेन्तो तताइदिऊँ?', id: 'Bentonya mau dihangatkan?',
        choices: [
          { text: 'はい、お{願|ねが}いします。', ok: true },
          { text: 'いただきます。', hint: '「いただきます」は{食|た}べる{前|まえ}に{言|い}う{言葉|ことば}です。' },
          { text: 'こんばんは。', hint: '{質問|しつもん}に{答|こた}えましょう。' }
        ]
      },
      {
        line: '{袋|ふくろ}はご{利用|りよう}ですか。', en: 'Would you like a bag?',
        zh: '需要袋子吗？', ko: '봉투 필요하세요?', vi: 'Quý khách có cần túi không?',
        ne: 'झोला चाहिन्छ?', id: 'Perlu kantong belanja?',
        choices: [
          { text: 'いいえ、{大丈夫|だいじょうぶ}です。', ok: true, hint: 'いらないときは「{大丈夫|だいじょうぶ}です」と{言|い}います。' },
          { text: 'はじめまして。', hint: '{初|はじ}めて{会|あ}った{人|ひと}へのあいさつです。' },
          { text: 'ごちそうさまでした。', hint: '{食|た}べたあとに{言|い}う{言葉|ことば}です。' }
        ]
      },
      {
        line: '{全部|ぜんぶ}で580{円|えん}です。', en: 'That will be 580 yen in total.',
        zh: '一共580日元。', ko: '전부 580엔입니다.', vi: 'Tổng cộng là 580 yên.',
        ne: 'जम्मा ५८० येन भयो।', id: 'Totalnya 580 yen.',
        choices: [
          { text: 'カードでお{願|ねが}いします。', ok: true },
          { text: 'おやすみなさい。', hint: '{寝|ね}る{前|まえ}のあいさつです。' },
          { text: '580{円|えん}をください。', hint: 'お{金|かね}を{払|はら}うのはあなたです。' }
        ]
      },
      {
        line: 'ありがとうございました。', en: 'Thank you very much.',
        zh: '谢谢惠顾。', ko: '감사합니다.', vi: 'Xin cảm ơn quý khách.',
        ne: 'धेरै धन्यवाद।', id: 'Terima kasih banyak.',
        choices: [
          { text: 'どうも。', ok: true, hint: '{軽|かる}くお{礼|れい}を{言|い}う{言葉|ことば}です。' },
          { text: 'いらっしゃいませ。', hint: 'これは{店員|てんいん}が{言|い}う{言葉|ことば}です。' },
          { text: '{温|あたた}めますか。', hint: 'これは{店員|てんいん}が{言|い}う{言葉|ことば}です。' }
        ]
      }
    ]
  },
  {
    id: 'restaurant', place: 'restaurant', icon: '🍽️',
    title: 'レストラン',
    subtitle: { en: 'At a restaurant', zh: '在餐厅', ko: '레스토랑에서', vi: 'Ở nhà hàng', ne: 'रेस्टुरेन्टमा', id: 'Di restoran' },
    partner: '{店員|てんいん}',
    steps: [
      {
        line: 'いらっしゃいませ。{何名様|なんめいさま}ですか。', en: 'Welcome. How many people?',
        zh: '欢迎光临。请问几位？', ko: '어서 오세요. 몇 분이세요?', vi: 'Xin chào quý khách. Quý khách đi mấy người ạ?',
        ne: 'स्वागत छ। कति जना हुनुहुन्छ?', id: 'Selamat datang. Berapa orang?',
        choices: [
          { text: '{二人|ふたり}です。', ok: true },
          { text: '{二|ふた}つです。', hint: '{人|ひと}は「ひとり・ふたり・さんにん」と{数|かぞ}えます。' },
          { text: '2{時|じ}です。', hint: '{時間|じかん}ではなく、{人数|にんずう}を{聞|き}いています。' }
        ]
      },
      {
        line: 'ご{注文|ちゅうもん}はお{決|き}まりですか。', en: 'Are you ready to order?',
        zh: '您决定好点什么了吗？', ko: '주문하시겠어요?', vi: 'Quý khách đã chọn món chưa ạ?',
        ne: 'अर्डर गर्न तयार हुनुहुन्छ?', id: 'Sudah siap memesan?',
        choices: [
          { text: '{天|てん}ぷらそばをください。', ok: true },
          { text: 'お{会計|かいけい}をお{願|ねが}いします。', hint: 'これは{食|た}べ{終|お}わってから{言|い}います。' },
          { text: 'いただきます。', hint: 'まだ{料理|りょうり}が{来|き}ていません。' }
        ]
      },
      {
        line: 'お{飲|の}み{物|もの}はいかがですか。', en: 'Would you like something to drink?',
        zh: '要喝点什么吗？', ko: '음료는 어떻게 하시겠어요?', vi: 'Quý khách có muốn uống gì không ạ?',
        ne: 'केही पिउनुहुन्छ?', id: 'Mau pesan minuman?',
        choices: [
          { text: 'お{茶|ちゃ}をください。', ok: true },
          { text: '{天|てん}ぷらです。', hint: '{飲|の}み{物|もの}を{聞|き}いています。' },
          { text: 'こんにちは。', hint: '{質問|しつもん}に{答|こた}えましょう。' }
        ]
      },
      {
        situation: '{食事|しょくじ}が{終|お}わりました。{店員|てんいん}を{呼|よ}びます。',
        choices: [
          { text: 'すみません、お{会計|かいけい}をお{願|ねが}いします。', ok: true },
          { text: 'いらっしゃいませ。', hint: 'これは{店員|てんいん}が{言|い}う{言葉|ことば}です。' },
          { text: '{何名様|なんめいさま}ですか。', hint: 'これは{店員|てんいん}が{言|い}う{言葉|ことば}です。' }
        ]
      }
    ]
  },
  {
    id: 'station', place: 'station', icon: '🚉',
    title: '{駅|えき}',
    subtitle: { en: 'At a train station', zh: '在车站', ko: '역에서', vi: 'Ở nhà ga', ne: 'रेल स्टेसनमा', id: 'Di stasiun kereta' },
    partner: '{駅員|えきいん}',
    steps: [
      {
        situation: '{駅|えき}で、{乗|の}る{電車|でんしゃ}がわかりません。{駅員|えきいん}さんに{聞|き}きます。',
        choices: [
          { text: 'すみません、{新宿|しんじゅく}{行|い}きはどのホームですか。', ok: true },
          { text: '{新宿|しんじゅく}です。', hint: '{聞|き}きたいことを{質問|しつもん}の{形|かたち}にしましょう。' },
          { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' }
        ]
      },
      {
        line: '3{番線|ばんせん}です。あちらの{階段|かいだん}を{上|あ}がってください。', en: 'Platform 3. Please go up those stairs.',
        zh: '在3号站台。请从那边的楼梯上去。', ko: '3번 승강장입니다. 저쪽 계단으로 올라가세요.', vi: 'Sân ga số 3. Hãy đi lên cầu thang đằng kia.',
        ne: 'प्लेटफर्म नम्बर ३ हो। त्यहाँको भर्याङ चढेर जानुहोस्।', id: 'Peron 3. Silakan naik tangga di sebelah sana.',
        choices: [
          { text: 'ありがとうございます。', ok: true },
          { text: 'ごめんなさい。', hint: '{教|おし}えてもらったら、お{礼|れい}を{言|い}いましょう。' },
          { text: '3{番|ばん}をください。', hint: 'ホームの{番号|ばんごう}は{買|か}うものではありません。' }
        ]
      },
      {
        line: '{次|つぎ}の{電車|でんしゃ}は、10{時|じ}5{分|ふん}に{出|で}ます。', en: 'The next train leaves at 10:05.',
        zh: '下一班电车10点05分发车。', ko: '다음 전철은 10시 5분에 출발합니다.', vi: 'Chuyến tàu tiếp theo khởi hành lúc 10 giờ 5 phút.',
        ne: 'अर्को रेल १० बजेर ५ मिनेटमा छुट्छ।', id: 'Kereta berikutnya berangkat pukul 10.05.',
        choices: [
          { text: '10{時|じ}5{分|ふん}ですね。わかりました。', ok: true },
          { text: '5{時|じ}10{分|ぷん}ですね。', hint: 'よく{聞|き}きましょう。「10{時|じ}5{分|ふん}」です。' },
          { text: '{新宿|しんじゅく}はどこですか。', hint: '{時間|じかん}を{確認|かくにん}しましょう。' }
        ]
      }
    ]
  },
  {
    id: 'hospital', place: 'hospital', icon: '🏥',
    title: '{病院|びょういん}',
    subtitle: { en: 'At a clinic', zh: '在诊所', ko: '병원에서', vi: 'Ở phòng khám', ne: 'क्लिनिकमा', id: 'Di klinik' },
    partner: '{医者|いしゃ}',
    steps: [
      {
        line: '{今日|きょう}はどうしましたか。', en: 'What seems to be the problem today?',
        zh: '今天哪里不舒服？', ko: '오늘은 어디가 불편하세요?', vi: 'Hôm nay bạn bị sao vậy?',
        ne: 'आज के समस्या छ?', id: 'Hari ini ada keluhan apa?',
        choices: [
          { text: '{頭|あたま}が{痛|いた}いです。', ok: true },
          { text: 'おなかがすきました。', hint: '{病院|びょういん}では、{体|からだ}のどこが{悪|わる}いかを{言|い}います。' },
          { text: 'いらっしゃいませ。', hint: 'これはお{店|みせ}の{人|ひと}が{言|い}う{言葉|ことば}です。' }
        ]
      },
      {
        line: 'いつからですか。', en: 'Since when?',
        zh: '从什么时候开始的？', ko: '언제부터요?', vi: 'Từ khi nào?',
        ne: 'कहिलेदेखि हो?', id: 'Sejak kapan?',
        choices: [
          { text: '{昨日|きのう}の{夜|よる}からです。', ok: true },
          { text: '{頭|あたま}からです。', hint: '「いつ」は{時間|じかん}の{質問|しつもん}です。' },
          { text: '{病院|びょういん}からです。', hint: '「いつ」は{時間|じかん}の{質問|しつもん}です。' }
        ]
      },
      {
        line: '{熱|ねつ}はありますか。', en: 'Do you have a fever?',
        zh: '发烧吗？', ko: '열이 있어요?', vi: 'Bạn có bị sốt không?',
        ne: 'ज्वरो छ?', id: 'Apakah Anda demam?',
        choices: [
          { text: 'はい、38{度|ど}あります。', ok: true },
          { text: 'はい、{薬|くすり}です。', hint: '{熱|ねつ}について{答|こた}えましょう。' },
          { text: 'いいえ、{病院|びょういん}です。', hint: '{熱|ねつ}について{答|こた}えましょう。' }
        ]
      },
      {
        line: 'お{薬|くすり}を{出|だ}しますね。お{大事|だいじ}に。', en: "I'll prescribe some medicine. Take care.",
        zh: '我给您开些药。请多保重。', ko: '약을 처방해 드릴게요. 몸조리 잘 하세요.', vi: 'Tôi sẽ kê thuốc cho bạn. Mau khỏe nhé.',
        ne: 'म औषधि दिन्छु। आफ्नो ख्याल राख्नुहोस्।', id: 'Saya beri obat, ya. Semoga lekas sembuh.',
        choices: [
          { text: 'ありがとうございました。', ok: true },
          { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' },
          { text: 'おめでとうございます。', hint: 'お{祝|いわ}いの{言葉|ことば}です。' }
        ]
      }
    ]
  },
  {
    id: 'hotel', place: 'hotel', icon: '🏨',
    title: 'ホテル',
    subtitle: { en: 'Checking in at a hotel', zh: '在酒店办理入住', ko: '호텔 체크인', vi: 'Nhận phòng khách sạn', ne: 'होटलमा चेक-इन', id: 'Check-in di hotel' },
    partner: 'フロントの{人|ひと}',
    steps: [
      {
        line: 'いらっしゃいませ。チェックインですか。', en: 'Welcome. Are you checking in?',
        zh: '欢迎光临。您是要办理入住吗？', ko: '어서 오세요. 체크인하시겠어요?', vi: 'Xin chào quý khách. Quý khách nhận phòng phải không ạ?',
        ne: 'स्वागत छ। चेक-इन गर्नुहुन्छ?', id: 'Selamat datang. Apakah Anda ingin check-in?',
        choices: [
          { text: 'はい、お{願|ねが}いします。', ok: true },
          { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' },
          { text: 'おやすみなさい。', hint: '{寝|ね}る{前|まえ}のあいさつです。' }
        ]
      },
      {
        line: 'ご{予約|よやく}はございますか。', en: 'Do you have a reservation?',
        zh: '您有预订吗？', ko: '예약하셨어요?', vi: 'Quý khách đã đặt phòng trước chưa ạ?',
        ne: 'तपाईंले बुकिङ गर्नुभएको छ?', id: 'Apakah Anda sudah reservasi?',
        choices: [
          { text: 'はい、{予約|よやく}しています。', ok: true, hint: '「ございますか」は「ありますか」のていねいな{言|い}い{方|かた}です。' },
          { text: 'はい、{二人|ふたり}です。', hint: '{人数|にんずう}ではなく、{予約|よやく}があるかどうかを{聞|き}いています。' },
          { text: 'ごちそうさまでした。', hint: '{食|た}べたあとに{言|い}う{言葉|ことば}です。' }
        ]
      },
      {
        line: 'お{部屋|へや}は305{号室|ごうしつ}です。こちらが{鍵|かぎ}です。', en: 'Your room is number 305. Here is your key.',
        zh: '您的房间是305号房。这是钥匙。', ko: '방은 305호입니다. 여기 열쇠입니다.', vi: 'Phòng của quý khách là phòng 305. Đây là chìa khóa ạ.',
        ne: 'तपाईंको कोठा नम्बर ३०५ हो। यो तपाईंको साँचो हो।', id: 'Kamar Anda nomor 305. Ini kuncinya.',
        choices: [
          { text: 'ありがとうございます。', ok: true },
          { text: '305{円|えん}ですね。', hint: '305は{部屋|へや}の{番号|ばんごう}です。' },
          { text: '{鍵|かぎ}をください。', hint: '{鍵|かぎ}はもうもらいました。お{礼|れい}を{言|い}いましょう。' }
        ]
      },
      {
        situation: '{朝|あさ}ごはんの{時間|じかん}を{知|し}りたいです。フロントの{人|ひと}に{聞|き}きます。',
        choices: [
          { text: 'すみません、{朝|あさ}ごはんは{何時|なんじ}からですか。', ok: true },
          { text: '{朝|あさ}ごはんです。', hint: '{聞|き}きたいことを{質問|しつもん}の{形|かたち}にしましょう。' },
          { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' }
        ]
      },
      {
        line: '{朝食|ちょうしょく}は7{時|じ}から9{時|じ}までです。', en: 'Breakfast is from 7:00 to 9:00.',
        zh: '早餐时间是7点到9点。', ko: '조식은 7시부터 9시까지입니다.', vi: 'Bữa sáng được phục vụ từ 7 giờ đến 9 giờ.',
        ne: 'बिहानको खाना ७ बजेदेखि ९ बजेसम्म हुन्छ।', id: 'Sarapan tersedia dari pukul 7 sampai pukul 9.',
        choices: [
          { text: '7{時|じ}から9{時|じ}までですね。わかりました。', ok: true, hint: '「{朝食|ちょうしょく}」は「{朝|あさ}ごはん」のことです。' },
          { text: '9{時|じ}から7{時|じ}までですね。', hint: 'よく{聞|き}きましょう。「7{時|じ}から9{時|じ}まで」です。' },
          { text: 'おやすみなさい。', hint: '{寝|ね}る{前|まえ}のあいさつです。' }
        ]
      },
      {
        line: 'ごゆっくりどうぞ。', en: 'Please enjoy your stay.',
        zh: '祝您入住愉快。', ko: '편히 쉬세요.', vi: 'Chúc quý khách nghỉ ngơi thoải mái.',
        ne: 'आरामसँग बस्नुहोस्।', id: 'Selamat beristirahat.',
        choices: [
          { text: 'ありがとうございます。', ok: true },
          { text: 'いらっしゃいませ。', hint: 'これはホテルの{人|ひと}が{言|い}う{言葉|ことば}です。' },
          { text: 'お{大事|だいじ}に。', hint: '{病気|びょうき}の{人|ひと}に{言|い}う{言葉|ことば}です。' }
        ]
      }
    ]
  }
]);
