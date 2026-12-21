/** レベル9：仕事の日本語（面接・報連相・電話・メール・会議・接客・依頼と断り・指示の確認・職場の語彙） */
(function () {
  'use strict';

  // s8 の確認テストで使う短い文章
  const SHIJI = '{店長|てんちょう}：「グエンさん、{今日|きょう}は{先|さき}に{飲|の}み{物|もの}の{棚|たな}を{補充|ほじゅう}してください。それが{終|お}わったら、{入口|いりぐち}の{掃除|そうじ}をお{願|ねが}いします。3{時|じ}にお{弁当|べんとう}が{届|とど}くので、{掃除|そうじ}は3{時|じ}までに{終|お}わらせてくださいね。」';

  IJC.registerLevel({
    id: 'L9',
    order: 9,
    jlpt: 'N2',
    title: '{仕事|しごと}の{日本語|にほんご}',
    description: 'アルバイトの{面接|めんせつ}から、{電話|でんわ}・メール・{会議|かいぎ}・{接客|せっきゃく}まで、{職場|しょくば}で{使|つか}う{日本語|にほんご}を{学|まな}びます。',
    summary: {
      en: 'Japanese for the workplace: job interviews, phone calls, emails, meetings, customer service and more.',
      zh: '职场日语：打工面试、电话、商务邮件、会议、接待客人等。',
      ko: '직장 일본어: 아르바이트 면접, 전화, 비즈니스 메일, 회의, 접객 등.',
      vi: 'Tiếng Nhật nơi làm việc: phỏng vấn làm thêm, điện thoại, email, cuộc họp, tiếp khách và nhiều hơn nữa.',
      ne: 'कार्यस्थलको जापानी: अर्बाइटको अन्तर्वार्ता, फोन, इमेल, बैठक, ग्राहक सेवा आदि।',
      id: 'Bahasa Jepang di tempat kerja: wawancara kerja paruh waktu, telepon, email, rapat, melayani pelanggan, dan lainnya.'
    },
    topics: [
      'アルバイトの{面接|めんせつ}',
      '{職場|しょくば}のあいさつ・{報連相|ほうれんそう}',
      '{電話|でんわ}{応対|おうたい}・ビジネスメール',
      '{会議|かいぎ}の{表現|ひょうげん}',
      '{接客|せっきゃく}の{敬語|けいご}（クッション{言葉|ことば}）',
      '{依頼|いらい}と{断|ことわ}り・{指示|しじ}の{確認|かくにん}',
      '{職場|しょくば}の{漢字|かんじ}{語彙|ごい}'
    ],
    stages: [
      // ------------------------------------------------------------ s1
      {
        id: 's1',
        title: 'アルバイトの{面接|めんせつ}',
        subtitle: {
          en: 'Part-time job interviews',
          zh: '打工面试',
          ko: '아르바이트 면접',
          vi: 'Phỏng vấn làm thêm',
          ne: 'अर्बाइटको अन्तर्वार्ता',
          id: 'Wawancara kerja paruh waktu'
        },
        intro: [
          {
            text: '{面接|めんせつ}では、ていねいな{言葉|ことば}で、はっきり{話|はな}します。',
            en: 'In an interview, speak clearly using polite language.',
            zh: '面试时要用礼貌的语言，说话清楚。',
            ko: '면접에서는 정중한 말로 또박또박 말합니다.',
            vi: 'Khi phỏng vấn, hãy nói rõ ràng bằng lời lẽ lịch sự.',
            ne: 'अन्तर्वार्तामा विनम्र भाषामा स्पष्ट बोल्नुहोस्।',
            id: 'Saat wawancara, bicaralah dengan jelas dan sopan.'
          },
          {
            text: '{部屋|へや}に{入|はい}るときは「{失礼|しつれい}いたします」、{終|お}わったら「ありがとうございました」と{言|い}います。',
            en: 'Say “shitsurei itashimasu” when entering the room and “arigatou gozaimashita” at the end.',
            zh: '进房间时说「失礼いたします」，结束时说「ありがとうございました」。',
            ko: '방에 들어갈 때는 “失礼いたします”, 끝나면 “ありがとうございました”라고 말합니다.',
            vi: 'Khi vào phòng nói “shitsurei itashimasu”, khi kết thúc nói “arigatou gozaimashita”.',
            ne: 'कोठामा पस्दा “शित्सुरेइ इतासिमास्” र सकिएपछि “आरिगातो गोजाइमासिता” भन्नुहोस्।',
            id: 'Ucapkan “shitsurei itashimasu” saat masuk ruangan dan “arigatou gozaimashita” di akhir.'
          },
          {
            text: '{自分|じぶん}のことは「わたくし」と{言|い}うと、よりていねいです。',
            en: 'Calling yourself “watakushi” sounds even more polite.',
            zh: '称自己为「わたくし」会更礼貌。',
            ko: '자신을 “わたくし”라고 하면 더 정중합니다.',
            vi: 'Tự xưng là “watakushi” sẽ lịch sự hơn.',
            ne: 'आफूलाई “वाताकुसि” भन्दा अझ विनम्र हुन्छ।',
            id: 'Menyebut diri sendiri “watakushi” terdengar lebih sopan.'
          }
        ],
        items: [
          {
            jp: '{失礼|しつれい}いたします', reading: 'shitsurei itashimasu',
            meaning: { en: 'Excuse me (when entering)', zh: '打扰了（进门时）', ko: '실례하겠습니다 (들어갈 때)', vi: 'Xin phép (khi bước vào)', ne: 'माफ गर्नुहोस्, म भित्र आउँछु', id: 'Permisi (saat masuk)' },
            sentence: 'ノックを3{回|かい}して、「{失礼|しつれい}いたします」と{言|い}ってから{入|はい}ります。'
          },
          {
            jp: '{本日|ほんじつ}はよろしくお{願|ねが}いいたします', reading: 'honjitsu wa yoroshiku onegai itashimasu',
            meaning: { en: 'Thank you for your time today', zh: '今天请多关照', ko: '오늘 잘 부탁드립니다', vi: 'Hôm nay rất mong được giúp đỡ', ne: 'आज कृपया राम्रोसँग हेरिदिनुहोला', id: 'Mohon bimbingannya hari ini' },
            note: '{面接|めんせつ}の{始|はじ}めに{言|い}います'
          },
          {
            jp: '{志望動機|しぼうどうき}', reading: 'shibō dōki',
            meaning: { en: 'reason for applying', zh: '应聘动机', ko: '지원 동기', vi: 'lý do ứng tuyển', ne: 'आवेदन दिनुको कारण', id: 'alasan melamar' },
            sentence: '{志望動機|しぼうどうき}を{教|おし}えてください。'
          },
          {
            jp: '{接客|せっきゃく}の{経験|けいけん}があります', reading: 'sekkyaku no keiken ga arimasu',
            meaning: { en: 'I have customer service experience', zh: '我有接待客人的经验', ko: '접객 경험이 있습니다', vi: 'Tôi có kinh nghiệm tiếp khách', ne: 'मसँग ग्राहक सेवाको अनुभव छ', id: 'Saya punya pengalaman melayani pelanggan' }
          },
          {
            jp: '{週|しゅう}に{3日|みっか}{入|はい}れます', reading: 'shū ni mikka hairemasu',
            meaning: { en: 'I can work three days a week', zh: '我一周能上三天班', ko: '일주일에 3일 근무할 수 있습니다', vi: 'Tôi có thể làm 3 ngày một tuần', ne: 'म हप्तामा ३ दिन काम गर्न सक्छु', id: 'Saya bisa masuk kerja tiga hari seminggu' },
            note: 'シフトに「{入|はい}る」＝{働|はたら}く'
          },
          {
            jp: '{土日|どにち}も{勤務|きんむ}できます', reading: 'donichi mo kinmu dekimasu',
            meaning: { en: 'I can also work on weekends', zh: '周六周日也能上班', ko: '주말에도 근무할 수 있습니다', vi: 'Tôi có thể làm cả thứ Bảy, Chủ nhật', ne: 'म शनिबार र आइतबार पनि काम गर्न सक्छु', id: 'Saya juga bisa bekerja pada akhir pekan' }
          },
          {
            jp: '{長所|ちょうしょ}・{短所|たんしょ}', reading: 'chōsho / tansho',
            meaning: { en: 'strengths / weaknesses', zh: '优点・缺点', ko: '장점・단점', vi: 'điểm mạnh / điểm yếu', ne: 'राम्रो पक्ष / कमजोरी', id: 'kelebihan / kekurangan' },
            sentence: 'わたくしの{長所|ちょうしょ}は、{明|あか}るく{人|ひと}と{話|はな}せるところです。'
          },
          {
            jp: '{採用|さいよう}', reading: 'saiyō',
            meaning: { en: 'hiring; being hired', zh: '录用', ko: '채용', vi: 'tuyển dụng; được nhận', ne: 'नियुक्ति; काममा लिइनु', id: 'penerimaan kerja; diterima bekerja' },
            sentence: '{採用|さいよう}の{場合|ばあい}は、{来週|らいしゅう}お{電話|でんわ}でご{連絡|れんらく}します。'
          }
        ],
        practice: [
          { id: 'L9-s1-p1', type: 'choice', q: '{面接|めんせつ}の{部屋|へや}に{入|はい}るとき、{何|なん}と{言|い}いますか。', choices: ['{失礼|しつれい}いたします', 'お{疲|つか}れさまです', 'いただきます', 'お{先|さき}に{失礼|しつれい}します'], answer: '{失礼|しつれい}いたします' },
          { id: 'L9-s1-p2', type: 'reply', speaker: '{店長|てんちょう}', context: 'どうしてこの{店|みせ}で{働|はたら}きたいと{思|おも}ったんですか。', q: 'この{店|みせ}を{選|えら}んだ{理由|りゆう}を{具体的|ぐたいてき}に{伝|つた}えます。どう{答|こた}えますか。', choices: ['お{客様|きゃくさま}と{話|はな}すのが{好|す}きで、{接客|せっきゃく}を{学|まな}びたいと{思|おも}ったからです。', 'はい、そうです。', '{特|とく}にありません。', '{来週|らいしゅう}の{月曜日|げつようび}です。'], answer: 'お{客様|きゃくさま}と{話|はな}すのが{好|す}きで、{接客|せっきゃく}を{学|まな}びたいと{思|おも}ったからです。' },
          { id: 'L9-s1-p3', type: 'fill', q: '（{面接|めんせつ}で、これから{働|はたら}ける{日数|にっすう}を{伝|つた}える）{平日|へいじつ}の{夜|よる}なら、{週|しゅう}に{3日|みっか}ぐらい＿＿。', choices: ['{入|はい}れます', '{入|はい}らせます', '{入|はい}られます', '{入|はい}っています'], answer: '{入|はい}れます' },
          { id: 'L9-s1-p4', type: 'choice', q: '{面接|めんせつ}で、{自分|じぶん}のことを{言|い}うときに{最|もっと}もていねいな{言葉|ことば}は？', choices: ['わたくし', 'おれ', 'ぼく', 'うち'], answer: 'わたくし' }
        ],
        test: [
          { id: 'L9-s1-t1', type: 'choice', q: '「{志望動機|しぼうどうき}」とは{何|なん}ですか。', choices: ['その{仕事|しごと}をしたい{理由|りゆう}', '{前|まえ}の{仕事|しごと}をやめた{理由|りゆう}', 'ほしい{給料|きゅうりょう}の{金額|きんがく}', '{働|はたら}ける{時間|じかん}'], answer: 'その{仕事|しごと}をしたい{理由|りゆう}' },
          { id: 'L9-s1-t2', type: 'reply', speaker: '{面接官|めんせつかん}', context: '{土日|どにち}は{勤務|きんむ}できますか。', q: '{勤務|きんむ}できることを{伝|つた}えます。どう{答|こた}えますか。', choices: ['はい、{土日|どにち}も{勤務|きんむ}できます。', 'はい、{勤務|きんむ}してください。', 'いいえ、{勤務|きんむ}しましょう。', '{土日|どにち}がお{好|す}きですか。'], answer: 'はい、{土日|どにち}も{勤務|きんむ}できます。' },
          { id: 'L9-s1-t3', type: 'reply', speaker: '{面接官|めんせつかん}', context: '{接客|せっきゃく}の{経験|けいけん}はありますか。', q: 'どう{答|こた}えますか。', choices: ['はい、{以前|いぜん}コンビニで1{年|ねん}{働|はたら}いていました。', 'はい、{接客|せっきゃく}してください。', 'いいえ、{経験|けいけん}します。', 'コンビニはどこですか。'], answer: 'はい、{以前|いぜん}コンビニで1{年|ねん}{働|はたら}いていました。' },
          { id: 'L9-s1-t4', type: 'choice', q: '{面接|めんせつ}が{終|お}わって{部屋|へや}を{出|で}るとき、{最|もっと}も{適切|てきせつ}なのは？', choices: ['ありがとうございました。{失礼|しつれい}いたします。', 'じゃあ、また。', 'お{邪魔|じゃま}しました。バイバイ。', 'ごちそうさまでした。'], answer: 'ありがとうございました。{失礼|しつれい}いたします。' },
          { id: 'L9-s1-t5', type: 'choice', q: '「{採用|さいよう}されました」の{意味|いみ}は？', choices: ['{働|はたら}くことが{決|き}まった', '{面接|めんせつ}に{落|お}ちた', '{仕事|しごと}をやめた', '{給料|きゅうりょう}が{上|あ}がった'], answer: '{働|はたら}くことが{決|き}まった' },
          { id: 'L9-s1-t6', type: 'fill', q: 'わたくしの＿＿は、{時間|じかん}を{守|まも}るところです。', choices: ['{長所|ちょうしょ}', '{短所|たんしょ}', '{採用|さいよう}', '{勤務|きんむ}'], answer: '{長所|ちょうしょ}' },
          { id: 'L9-s1-t7', type: 'order', q: 'ならべて、{面接|めんせつ}の{最初|さいしょ}のあいさつを{作|つく}りましょう。', answer: ['{本日|ほんじつ}は', 'よろしく', 'お{願|ねが}い', 'いたします'] }
        ]
      },
      // ------------------------------------------------------------ s2
      {
        id: 's2',
        title: '{職場|しょくば}のあいさつ・{報連相|ほうれんそう}',
        subtitle: {
          en: 'Workplace greetings and “Hō-Ren-Sō” (report, inform, consult)',
          zh: '职场问候与“报连相”（报告・联络・商量）',
          ko: '직장 인사와 보고・연락・상담',
          vi: 'Chào hỏi nơi làm việc và “Hō-Ren-Sō” (báo cáo・liên lạc・trao đổi)',
          ne: 'कार्यस्थलको अभिवादन र होउरेन्सो (रिपोर्ट・सूचना・सल्लाह)',
          id: 'Salam di tempat kerja dan “Hō-Ren-Sō” (lapor・kabari・konsultasi)'
        },
        intro: [
          {
            text: '{職場|しょくば}には、{決|き}まったあいさつがあります。「お{疲|つか}れさまです」は{一日中|いちにちじゅう}{使|つか}えます。',
            en: 'Workplaces have set greetings. “Otsukaresama desu” can be used all day.',
            zh: '职场有固定的问候语。「お疲れさまです」一整天都可以用。',
            ko: '직장에는 정해진 인사가 있습니다. “お疲れさまです”는 하루 종일 쓸 수 있습니다.',
            vi: 'Nơi làm việc có những câu chào cố định. “Otsukaresama desu” dùng được cả ngày.',
            ne: 'कार्यस्थलमा निश्चित अभिवादनहरू हुन्छन्। “ओत्सुकारेसामा देस्” दिनभरि प्रयोग गर्न सकिन्छ।',
            id: 'Di tempat kerja ada salam yang tetap. “Otsukaresama desu” bisa dipakai sepanjang hari.'
          },
          {
            text: '「{報連相|ほうれんそう}」は{報告|ほうこく}・{連絡|れんらく}・{相談|そうだん}のことで、{仕事|しごと}の{基本|きほん}です。',
            en: '“Hō-Ren-Sō” means reporting, informing and consulting — the basics of work.',
            zh: '“报连相”指报告、联络、商量，是工作的基本。',
            ko: '“호렌소”는 보고・연락・상담을 말하며 업무의 기본입니다.',
            vi: '“Hō-Ren-Sō” là báo cáo, liên lạc, trao đổi — điều cơ bản trong công việc.',
            ne: '“होउरेन्सो” भनेको रिपोर्ट, सूचना र सल्लाह हो — कामको आधार।',
            id: '“Hō-Ren-Sō” berarti melapor, mengabari, dan berkonsultasi — dasar dalam bekerja.'
          },
          {
            text: '{忙|いそが}しそうな{上司|じょうし}には「{今|いま}、よろしいでしょうか」と{聞|き}いてから{話|はな}します。',
            en: 'If your boss looks busy, ask “Ima, yoroshii deshō ka” before talking.',
            zh: '上司看起来很忙时，先问「今、よろしいでしょうか」再说。',
            ko: '바빠 보이는 상사에게는 “今、よろしいでしょうか”라고 묻고 나서 말합니다.',
            vi: 'Nếu cấp trên có vẻ bận, hãy hỏi “Ima, yoroshii deshō ka” trước khi nói.',
            ne: 'हाकिम व्यस्त देखिए “इमा, योरोसिइ देसोउ का” भनेर सोधेर मात्र कुरा गर्नुहोस्।',
            id: 'Jika atasan tampak sibuk, tanyakan “Ima, yoroshii deshō ka” sebelum berbicara.'
          }
        ],
        items: [
          {
            jp: 'お{疲|つか}れさまです', reading: 'otsukaresama desu',
            meaning: { en: 'Hello / Thanks for your hard work (to coworkers)', zh: '辛苦了（同事间的问候）', ko: '수고하십니다 (동료 간 인사)', vi: 'Anh/chị vất vả rồi (chào đồng nghiệp)', ne: 'सहकर्मीलाई अभिवादन (मेहनतको कदर)', id: 'Salam untuk rekan kerja (terima kasih atas kerja kerasnya)' },
            note: '{目上|めうえ}の{人|ひと}に「ご{苦労|くろう}さま」は{使|つか}いません'
          },
          {
            jp: 'お{先|さき}に{失礼|しつれい}します', reading: 'osaki ni shitsurei shimasu',
            meaning: { en: 'Excuse me for leaving before you', zh: '我先走了', ko: '먼저 실례하겠습니다', vi: 'Tôi xin phép về trước', ne: 'म पहिले जान्छु, माफ गर्नुहोस्', id: 'Saya pulang duluan, permisi' }
          },
          {
            jp: '{報告|ほうこく}', reading: 'hōkoku',
            meaning: { en: 'report (on results or progress)', zh: '报告', ko: '보고', vi: 'báo cáo', ne: 'रिपोर्ट', id: 'laporan' },
            sentence: '{作業|さぎょう}が{終|お}わったら、{店長|てんちょう}に{報告|ほうこく}してください。'
          },
          {
            jp: '{連絡|れんらく}', reading: 'renraku',
            meaning: { en: 'contacting; letting someone know', zh: '联络、通知', ko: '연락', vi: 'liên lạc; thông báo', ne: 'सम्पर्क; जानकारी दिनु', id: 'menghubungi; mengabari' },
            sentence: '{遅|おく}れるときは、すぐに{連絡|れんらく}してください。'
          },
          {
            jp: '{相談|そうだん}', reading: 'sōdan',
            meaning: { en: 'consulting; asking for advice', zh: '商量', ko: '상담; 의논', vi: 'trao đổi; xin ý kiến', ne: 'सल्लाह', id: 'konsultasi; minta saran' },
            sentence: '{困|こま}ったときは、{一人|ひとり}で{悩|なや}まないで{相談|そうだん}してください。'
          },
          {
            jp: '{今|いま}、よろしいでしょうか', reading: 'ima, yoroshii deshō ka',
            meaning: { en: 'Do you have a moment now?', zh: '现在方便吗？', ko: '지금 괜찮으십니까?', vi: 'Bây giờ anh/chị có rảnh không ạ?', ne: 'अहिले एकछिन मिल्छ?', id: 'Apakah sekarang ada waktu?' }
          },
          {
            jp: 'ご{報告|ほうこく}があるのですが', reading: 'go-hōkoku ga aru no desu ga',
            meaning: { en: 'I have something to report', zh: '我有事要报告', ko: '보고드릴 것이 있는데요', vi: 'Tôi có việc cần báo cáo ạ', ne: 'मसँग रिपोर्ट गर्नुपर्ने कुरा छ', id: 'Ada yang ingin saya laporkan' }
          },
          {
            jp: '{申|もう}し{訳|わけ}ありません', reading: 'mōshiwake arimasen',
            meaning: { en: 'I am very sorry', zh: '非常抱歉', ko: '죄송합니다', vi: 'Tôi thành thật xin lỗi', ne: 'म साह्रै माफी चाहन्छु', id: 'Saya mohon maaf' },
            note: '「すみません」よりていねいな{謝|あやま}り{方|かた}'
          }
        ],
        practice: [
          { id: 'L9-s2-p1', type: 'choice', q: '{先|さき}に{帰|かえ}るとき、{職場|しょくば}の{人|ひと}に{何|なん}と{言|い}いますか。', choices: ['お{先|さき}に{失礼|しつれい}します', 'ご{苦労|くろう}さま', 'いってきます', 'お{邪魔|じゃま}します'], answer: 'お{先|さき}に{失礼|しつれい}します' },
          { id: 'L9-s2-p2', type: 'fill', q: '{電車|でんしゃ}が{遅|おく}れて、{遅刻|ちこく}しそうです。すぐ{店|みせ}に＿＿します。', choices: ['{連絡|れんらく}', '{欠席|けっせき}', '{会議|かいぎ}', '{休憩|きゅうけい}'], answer: '{連絡|れんらく}' },
          { id: 'L9-s2-p3', type: 'reply', speaker: '{上司|じょうし}', context: 'お{疲|つか}れさまです。', q: 'どう{返|かえ}しますか。', choices: ['お{疲|つか}れさまです。', 'ご{苦労|くろう}さまです。', 'いただきます。', 'おやすみなさい。'], answer: 'お{疲|つか}れさまです。', explain: '{上司|じょうし}には「ご{苦労|くろう}さま」を{避|さ}け、「お{疲|つか}れさまです」と{返|かえ}します。',
            explainTranslations: {
              en: "To a supervisor, say お疲れさまです. Avoid ご苦労さま in this situation.",
              zh: "对上司说「お疲れさまです」，这种场合避免用「ご苦労さま」。",
              ko: "상사에게는 ご苦労さま보다 お疲れさまです가 적절해요.",
              vi: "Với cấp trên, nên dùng お疲れさまです và tránh ご苦労さま trong tình huống này.",
              ne: "हाकिमलाई お疲れさまです भन्नुहोस्। यस अवस्थामा ご苦労さま नभन्नुहोस्।",
              id: "Kepada atasan, gunakan お疲れさまです. Hindari ご苦労さま dalam situasi ini."
            } }
        ],
        test: [
          { id: 'L9-s2-t1', type: 'choice', q: '「{報連相|ほうれんそう}」に{入|はい}らないのはどれ？', choices: ['{休憩|きゅうけい}', '{報告|ほうこく}', '{連絡|れんらく}', '{相談|そうだん}'], answer: '{休憩|きゅうけい}' },
          { id: 'L9-s2-t2', type: 'fill', q: 'どうすればいいか{分|わ}からないときは、{一人|ひとり}で{決|き}めないで、{上司|じょうし}に＿＿しましょう。', choices: ['{相談|そうだん}', '{出勤|しゅっきん}', '{遅刻|ちこく}', '{休憩|きゅうけい}'], answer: '{相談|そうだん}' },
          { id: 'L9-s2-t3', type: 'fill', q: '{頼|たの}まれた{仕事|しごと}が{終|お}わったので、{課長|かちょう}に＿＿します。', choices: ['{報告|ほうこく}', '{遠慮|えんりょ}', '{休憩|きゅうけい}', '{見学|けんがく}'], answer: '{報告|ほうこく}' },
          { id: 'L9-s2-t4', type: 'reply', speaker: '{上司|じょうし}', context: 'どうしましたか。', q: '{仕事|しごと}のミスを{伝|つた}えます。', choices: ['{申|もう}し{訳|わけ}ありません。{発注|はっちゅう}の{数|かず}を{間違|まちが}えてしまいました。', 'まあ、{大丈夫|だいじょうぶ}だと{思|おも}います。', 'ミスしたけど、{気|き}にしないでください。', '{後|あと}で{言|い}おうと{思|おも}っていました。'], answer: '{申|もう}し{訳|わけ}ありません。{発注|はっちゅう}の{数|かず}を{間違|まちが}えてしまいました。', explain: 'ミスはすぐに、{正直|しょうじき}に{報告|ほうこく}します。',
            explainTranslations: {
              en: "Report mistakes promptly and honestly.",
              zh: "犯了错要立即如实报告。",
              ko: "실수는 바로 솔직하게 보고해요.",
              vi: "Hãy báo cáo sai sót ngay và trung thực.",
              ne: "गल्ती भएमा तुरुन्तै इमानदारीपूर्वक जानकारी दिनुहोस्।",
              id: "Segera laporkan kesalahan dengan jujur."
            } },
          { id: 'L9-s2-t5', type: 'choice', q: '{上司|じょうし}が{忙|いそが}しそうです。{話|はな}しかけるとき、{最|もっと}もいいのは？', choices: ['お{忙|いそが}しいところすみません。{今|いま}、よろしいでしょうか。', 'ねえ、ちょっと{聞|き}いて。', '{今|いま}すぐ{来|き}てください。', '{暇|ひま}ですか。'], answer: 'お{忙|いそが}しいところすみません。{今|いま}、よろしいでしょうか。' },
          { id: 'L9-s2-t6', type: 'choice', q: '{仕事|しごと}が{終|お}わって{帰|かえ}る{同僚|どうりょう}に、{残|のこ}っている{人|ひと}が{言|い}う{言葉|ことば}は？', choices: ['お{疲|つか}れさまでした', 'いってらっしゃい', 'はじめまして', 'おはようございます'], answer: 'お{疲|つか}れさまでした' },
          { id: 'L9-s2-t7', type: 'order', q: 'ならべて、{上司|じょうし}に{話|はな}しかけましょう。', answer: ['ご{報告|ほうこく}が', 'あるのですが、', '{今|いま}、', 'よろしいでしょうか'], alternatives: [['{今|いま}、', 'ご{報告|ほうこく}が', 'あるのですが、', 'よろしいでしょうか']] }
        ]
      },
      // ------------------------------------------------------------ s3
      {
        id: 's3',
        title: '{電話|でんわ}{応対|おうたい}',
        subtitle: {
          en: 'Answering the phone at work',
          zh: '接听工作电话',
          ko: '전화 응대',
          vi: 'Nghe điện thoại ở công ty',
          ne: 'कार्यालयमा फोन उठाउने तरिका',
          id: 'Menerima telepon di kantor'
        },
        intro: [
          {
            text: '{会社|かいしゃ}の{電話|でんわ}は、「もしもし」ではなく{会社名|かいしゃめい}を{言|い}って{出|で}ます。',
            en: 'When answering a work phone, say the company name instead of “moshi moshi”.',
            zh: '接公司电话时，不说「もしもし」，而是说公司名称。',
            ko: '회사 전화는 “もしもし”가 아니라 회사 이름을 말하며 받습니다.',
            vi: 'Khi nghe điện thoại công ty, hãy nói tên công ty thay vì “moshi moshi”.',
            ne: 'कम्पनीको फोन उठाउँदा “मोसिमोसि” होइन, कम्पनीको नाम भन्नुहोस्।',
            id: 'Saat mengangkat telepon kantor, sebutkan nama perusahaan, bukan “moshi moshi”.'
          },
          {
            text: '{社外|しゃがい}の{人|ひと}に{自分|じぶん}の{会社|かいしゃ}の{人|ひと}のことを{話|はな}すときは、{上司|じょうし}でも「さん」をつけず、{敬語|けいご}も{使|つか}いません。',
            en: 'When talking to outsiders about people in your company, even your boss, drop “san” and do not use honorifics.',
            zh: '对公司外的人提到本公司的人时，即使是上司也不加「さん」，也不用尊敬语。',
            ko: '회사 밖 사람에게 자기 회사 사람을 말할 때는 상사라도 “さん”을 붙이지 않고 존경어도 쓰지 않습니다.',
            vi: 'Khi nói với người ngoài về người trong công ty mình, kể cả cấp trên, không thêm “san” và không dùng tôn kính ngữ.',
            ne: 'बाहिरका मानिससँग आफ्नै कम्पनीका मानिसबारे बोल्दा, हाकिम भए पनि “सान” नलगाउनुहोस् र आदरार्थी भाषा पनि प्रयोग नगर्नुहोस्।',
            id: 'Saat berbicara kepada orang luar tentang orang di perusahaan sendiri, bahkan atasan, jangan pakai “san” dan bahasa hormat.'
          },
          {
            text: '{相手|あいて}の{名前|なまえ}と{用件|ようけん}は、{必|かなら}ずメモして{確認|かくにん}します。',
            en: 'Always write down and confirm the caller’s name and the purpose of the call.',
            zh: '对方的名字和事由一定要记下来并确认。',
            ko: '상대방 이름과 용건은 반드시 메모하고 확인합니다.',
            vi: 'Luôn ghi lại và xác nhận tên người gọi và nội dung cuộc gọi.',
            ne: 'फोन गर्नेको नाम र कामको विषय सधैं टिपेर पुष्टि गर्नुहोस्।',
            id: 'Selalu catat dan pastikan nama penelepon serta keperluannya.'
          }
        ],
        items: [
          {
            jp: 'はい、{株式会社|かぶしきがいしゃ}ミドリ{商事|しょうじ}でございます', reading: 'hai, kabushiki-gaisha Midori Shōji de gozaimasu',
            meaning: { en: 'Hello, this is Midori Trading Co.', zh: '您好，这里是绿商事株式会社', ko: '네, 주식회사 미도리상사입니다', vi: 'Vâng, công ty Midori Shōji xin nghe', ne: 'नमस्ते, मिदोरी ट्रेडिङ कम्पनी बोल्दैछ', id: 'Halo, dengan PT Midori Shōji' }
          },
          {
            jp: 'いつもお{世話|せわ}になっております', reading: 'itsumo osewa ni natte orimasu',
            meaning: { en: 'Thank you for your continued support', zh: '一直承蒙关照', ko: '항상 신세 지고 있습니다', vi: 'Cảm ơn quý vị đã luôn giúp đỡ', ne: 'सधैंको सहयोगका लागि धन्यवाद', id: 'Terima kasih atas kerja samanya selama ini' }
          },
          {
            jp: '{少々|しょうしょう}お{待|ま}ちください', reading: 'shōshō omachi kudasai',
            meaning: { en: 'Please wait a moment', zh: '请稍等', ko: '잠시만 기다려 주십시오', vi: 'Xin vui lòng chờ một chút', ne: 'कृपया एकछिन पर्खनुहोस्', id: 'Mohon tunggu sebentar' }
          },
          {
            jp: 'ただいま{席|せき}を{外|はず}しております', reading: 'tadaima seki o hazushite orimasu',
            meaning: { en: 'He/She is away from the desk right now', zh: '他现在不在座位上', ko: '지금 자리를 비웠습니다', vi: 'Hiện người đó không có ở chỗ ngồi', ne: 'उहाँ अहिले आफ्नो सिटमा हुनुहुन्न', id: 'Beliau sedang tidak di tempat' }
          },
          {
            jp: '{折|お}り{返|かえ}しお{電話|でんわ}いたします', reading: 'orikaeshi odenwa itashimasu',
            meaning: { en: 'We will call you back', zh: '我们会给您回电话', ko: '다시 전화 드리겠습니다', vi: 'Chúng tôi sẽ gọi lại cho quý vị', ne: 'हामी तपाईंलाई फेरि फोन गर्नेछौं', id: 'Kami akan menelepon kembali' }
          },
          {
            jp: 'ご{伝言|でんごん}を{承|うけたまわ}りましょうか', reading: 'go-dengon o uketamawarimashō ka',
            meaning: { en: 'Shall I take a message?', zh: '需要我帮您转达留言吗？', ko: '메시지를 전해 드릴까요?', vi: 'Tôi có thể nhận lời nhắn không ạ?', ne: 'म सन्देश लिऊँ?', id: 'Apakah ada pesan yang ingin disampaikan?' }
          },
          {
            jp: '{恐|おそ}れ{入|い}りますが、もう{一度|いちど}お{願|ねが}いできますか', reading: 'osore irimasu ga, mō ichido onegai dekimasu ka',
            meaning: { en: 'Excuse me, could you say that once more?', zh: '不好意思，能再说一遍吗？', ko: '죄송하지만 한 번 더 말씀해 주시겠어요?', vi: 'Xin lỗi, anh/chị có thể nói lại một lần nữa không ạ?', ne: 'माफ गर्नुहोस्, फेरि एक पटक भनिदिनुहुन्छ?', id: 'Maaf, bisa diulangi sekali lagi?' }
          },
          {
            jp: '{佐藤|さとう}は{本日|ほんじつ}{休|やす}みをいただいております', reading: 'Satō wa honjitsu yasumi o itadaite orimasu',
            meaning: { en: 'Sato is off today', zh: '佐藤今天休息', ko: '사토는 오늘 휴무입니다', vi: 'Sato hôm nay nghỉ ạ', ne: 'सातो आज बिदामा हुनुहुन्छ', id: 'Sato hari ini sedang libur' },
            note: '{社外|しゃがい}の{人|ひと}には「{佐藤|さとう}さん」と{言|い}いません'
          }
        ],
        practice: [
          { id: 'L9-s3-p1', type: 'choice', q: '{会社|かいしゃ}の{電話|でんわ}に{出|で}るとき、{最初|さいしょ}に{言|い}うのは？', choices: ['はい、{株式会社|かぶしきがいしゃ}ミドリ{商事|しょうじ}でございます。', 'もしもし、だれですか。', 'はい、{佐藤|さとう}さんです。', 'ちょっと{待|ま}って。'], answer: 'はい、{株式会社|かぶしきがいしゃ}ミドリ{商事|しょうじ}でございます。' },
          { id: 'L9-s3-p2', type: 'fill', q: '{田中|たなか}はただいま{席|せき}を＿＿おります。', choices: ['{外|はず}して', '{並|なら}べて', '{出|だ}して', '{閉|し}めて'], answer: '{外|はず}して' },
          { id: 'L9-s3-p3', type: 'reply', speaker: '{電話|でんわ}の{相手|あいて}', context: '{営業部|えいぎょうぶ}の{山本|やまもと}さんはいらっしゃいますか。', q: '{山本|やまもと}さんは{会議中|かいぎちゅう}です。どう{答|こた}えますか。', choices: ['{申|もう}し{訳|わけ}ございません。{山本|やまもと}はただいま{会議中|かいぎちゅう}でございます。', '{山本|やまもと}さんは{会議|かいぎ}をしていらっしゃいます。', '{山本|やまもと}さんはいません。', 'あとでかけてください。'], answer: '{申|もう}し{訳|わけ}ございません。{山本|やまもと}はただいま{会議中|かいぎちゅう}でございます。' }
        ],
        test: [
          { id: 'L9-s3-t1', type: 'choice', q: '{社外|しゃがい}の{人|ひと}に、{自分|じぶん}の{会社|かいしゃ}の{部長|ぶちょう}「{木村|きむら}」のことを{話|はな}します。{正|ただ}しいのは？', choices: ['{木村|きむら}は{外出|がいしゅつ}しております。', '{木村|きむら}{部長|ぶちょう}は{外出|がいしゅつ}していらっしゃいます。', '{木村|きむら}さんは{外出|がいしゅつ}されています。', '{木村様|きむらさま}はお{出|で}かけになりました。'], answer: '{木村|きむら}は{外出|がいしゅつ}しております。' },
          { id: 'L9-s3-t2', type: 'fill', q: '{相手|あいて}の{声|こえ}がよく{聞|き}こえませんでした。「＿＿、もう{一度|いちど}お{願|ねが}いできますか。」', choices: ['{恐|おそ}れ{入|い}りますが', 'お{疲|つか}れさまですが', 'ありがとうございますが', 'いただきますが'], answer: '{恐|おそ}れ{入|い}りますが' },
          { id: 'L9-s3-t3', type: 'fill', q: '{担当者|たんとうしゃ}が{戻|もど}りましたら、＿＿お{電話|でんわ}いたします。', choices: ['{折|お}り{返|かえ}し', '{繰|く}り{返|かえ}し', '{思|おも}い{出|だ}し', '{引|ひ}き{出|だ}し'], answer: '{折|お}り{返|かえ}し' },
          { id: 'L9-s3-t4', type: 'reply', speaker: '{電話|でんわ}の{相手|あいて}', context: 'では、{伝言|でんごん}をお{願|ねが}いできますか。', q: 'どう{答|こた}えますか。', choices: ['はい、{承|うけたまわ}ります。', 'はい、{伝言|でんごん}してください。', 'はい、お{伝|つた}えになります。', 'いいえ、{結構|けっこう}です。'], answer: 'はい、{承|うけたまわ}ります。' },
          { id: 'L9-s3-t5', type: 'choice', q: '「いつもお{世話|せわ}になっております」は、いつ{使|つか}いますか。', choices: ['{取引先|とりひきさき}からの{電話|でんわ}に{出|で}たとき', '{初|はじ}めて{会|あ}った{友達|ともだち}と{話|はな}すとき', '{家族|かぞく}に{電話|でんわ}するとき', '{寝|ね}る{前|まえ}'], answer: '{取引先|とりひきさき}からの{電話|でんわ}に{出|で}たとき' },
          { id: 'L9-s3-t6', type: 'choice', q: '「{本日|ほんじつ}は{休|やす}みをいただいております」の{意味|いみ}は？', choices: ['{今日|きょう}は{休|やす}んでいる', '{今日|きょう}は{休憩中|きゅうけいちゅう}だ', '{今日|きょう}はプレゼントをもらった', '{今日|きょう}は{早|はや}く{来|き}た'], answer: '{今日|きょう}は{休|やす}んでいる' },
          { id: 'L9-s3-t7', type: 'order', q: 'ならべて、{電話|でんわ}の{表現|ひょうげん}を{作|つく}りましょう。', answer: ['{少々|しょうしょう}', 'お{待|ま}ち', 'いただけ', 'ますか'] }
        ]
      },
      // ------------------------------------------------------------ s4
      {
        id: 's4',
        title: 'ビジネスメール',
        subtitle: {
          en: 'Business emails',
          zh: '商务邮件',
          ko: '비즈니스 메일',
          vi: 'Email công việc',
          ne: 'व्यावसायिक इमेल',
          id: 'Email bisnis'
        },
        intro: [
          {
            text: 'ビジネスメールには{決|き}まった{形|かたち}があります。',
            en: 'Business emails follow a fixed format.',
            zh: '商务邮件有固定的格式。',
            ko: '비즈니스 메일에는 정해진 형식이 있습니다.',
            vi: 'Email công việc có hình thức cố định.',
            ne: 'व्यावसायिक इमेलको निश्चित ढाँचा हुन्छ।',
            id: 'Email bisnis memiliki format yang tetap.'
          },
          {
            text: '{宛名|あてな}→あいさつ→{名乗|なの}り→{本文|ほんぶん}→{結|むす}び→{署名|しょめい}の{順番|じゅんばん}で{書|か}きます。',
            en: 'Write in this order: addressee → greeting → your name → body → closing → signature.',
            zh: '按照收件人→问候→自我介绍→正文→结尾→署名的顺序写。',
            ko: '수신인→인사→자기소개→본문→맺음말→서명 순서로 씁니다.',
            vi: 'Viết theo thứ tự: người nhận → chào hỏi → xưng tên → nội dung → câu kết → chữ ký.',
            ne: 'यो क्रममा लेख्नुहोस्: प्रापक → अभिवादन → आफ्नो नाम → मुख्य भाग → अन्त्य → हस्ताक्षर।',
            id: 'Tulis dengan urutan: tujuan → salam → nama Anda → isi → penutup → tanda tangan.'
          },
          {
            text: '{件名|けんめい}は{短|みじか}く、{内容|ないよう}がすぐ{分|わ}かるように{書|か}きます。',
            en: 'Keep the subject line short so the content is clear at a glance.',
            zh: '标题要简短，让人一看就知道内容。',
            ko: '제목은 짧게, 내용을 바로 알 수 있게 씁니다.',
            vi: 'Tiêu đề nên ngắn gọn để biết ngay nội dung.',
            ne: 'विषय छोटो लेख्नुहोस्, ताकि विषयवस्तु तुरुन्तै बुझियोस्।',
            id: 'Buat subjek singkat agar isinya langsung dipahami.'
          }
        ],
        items: [
          {
            jp: '{件名|けんめい}', reading: 'kenmei',
            meaning: { en: 'subject (of an email)', zh: '邮件标题', ko: '제목', vi: 'tiêu đề email', ne: 'इमेलको विषय', id: 'subjek email' },
            sentence: '{件名|けんめい}：【ご{確認|かくにん}】{会議|かいぎ}の{日程|にってい}について'
          },
          {
            jp: '{株式会社|かぶしきがいしゃ}サクラ{電機|でんき} {営業部|えいぎょうぶ} {林様|はやしさま}', reading: 'kabushiki-gaisha Sakura Denki eigyōbu Hayashi-sama',
            meaning: { en: 'To Mr./Ms. Hayashi, Sales Dept., Sakura Electric', zh: '樱花电机株式会社 销售部 林先生/女士', ko: '주식회사 사쿠라전기 영업부 하야시 님', vi: 'Kính gửi ông/bà Hayashi, phòng kinh doanh, Sakura Denki', ne: 'साकुरा इलेक्ट्रिक, बिक्री विभाग, हायासी ज्यू', id: 'Kepada Bpk./Ibu Hayashi, Bagian Penjualan, Sakura Denki' },
            note: '{宛名|あてな}：{会社名|かいしゃめい}・{部署|ぶしょ}・{名前|なまえ}＋{様|さま}'
          },
          {
            jp: 'お{世話|せわ}になっております', reading: 'osewa ni natte orimasu',
            meaning: { en: 'Thank you for your continued support (opening line)', zh: '承蒙关照（开头问候）', ko: '신세 지고 있습니다 (첫인사)', vi: 'Cảm ơn sự giúp đỡ của quý vị (câu mở đầu)', ne: 'सधैंको सहयोगका लागि धन्यवाद (सुरुको अभिवादन)', id: 'Terima kasih atas kerja samanya (salam pembuka)' }
          },
          {
            jp: 'ハナ{物流|ぶつりゅう}のグエンです', reading: 'Hana Butsuryū no Guen desu',
            meaning: { en: 'This is Nguyen from Hana Logistics', zh: '我是花物流的阮', ko: '하나물류의 구엔입니다', vi: 'Tôi là Nguyễn của công ty Hana Logistics', ne: 'म हाना लजिस्टिक्सको न्गुयेन हुँ', id: 'Saya Nguyen dari Hana Logistics' },
            note: '{名乗|なの}り'
          },
          {
            jp: '{添付|てんぷ}ファイル', reading: 'tenpu fairu',
            meaning: { en: 'attached file', zh: '附件', ko: '첨부 파일', vi: 'tệp đính kèm', ne: 'संलग्न फाइल', id: 'file lampiran' },
            sentence: '{見積書|みつもりしょ}を{添付|てんぷ}いたしましたので、ご{確認|かくにん}ください。'
          },
          {
            jp: 'ご{確認|かくにん}のほど、よろしくお{願|ねが}いいたします', reading: 'go-kakunin no hodo, yoroshiku onegai itashimasu',
            meaning: { en: 'I would appreciate it if you could check it', zh: '烦请确认', ko: '확인 부탁드립니다', vi: 'Kính mong quý vị xác nhận', ne: 'कृपया जाँच गरिदिनुहोला', id: 'Mohon untuk diperiksa' }
          },
          {
            jp: '{取|と}り{急|いそ}ぎご{連絡|れんらく}まで', reading: 'toriisogi go-renraku made',
            meaning: { en: 'Just a quick note for now', zh: '先简单通知您', ko: '우선 급히 연락드립니다', vi: 'Tạm thời báo nhanh như vậy', ne: 'अहिलेलाई छिटो जानकारी मात्र', id: 'Sekadar kabar singkat dulu' }
          },
          {
            jp: '{何卒|なにとぞ}', reading: 'nanitozo',
            meaning: { en: 'kindly (very formal “please”)', zh: '务必、恳请', ko: '부디', vi: 'kính mong (rất trang trọng)', ne: 'कृपया (धेरै औपचारिक)', id: 'mohon dengan hormat' },
            sentence: '{何卒|なにとぞ}よろしくお{願|ねが}い{申|もう}し{上|あ}げます。'
          }
        ],
        practice: [
          { id: 'L9-s4-p1', type: 'choice', q: 'ビジネスメールの{最初|さいしょ}によく{書|か}くあいさつは？', choices: ['お{世話|せわ}になっております。', 'お{元気|げんき}ですか？', 'やあ！', 'おやすみなさい。'], answer: 'お{世話|せわ}になっております。' },
          { id: 'L9-s4-p2', type: 'fill', q: '{資料|しりょう}を＿＿いたしましたので、ご{確認|かくにん}ください。', choices: ['{添付|てんぷ}', '{返信|へんしん}', '{件名|けんめい}', '{署名|しょめい}'], answer: '{添付|てんぷ}' },
          { id: 'L9-s4-p3', type: 'order', q: 'ならべて、メールの{結|むす}びを{作|つく}りましょう。', answer: ['ご{確認|かくにん}の', 'ほど、', 'よろしく', 'お{願|ねが}いいたします'] }
        ],
        test: [
          { id: 'L9-s4-t1', type: 'choice', q: '{件名|けんめい}として{最|もっと}も{適切|てきせつ}なのは？', choices: ['【ご{確認|かくにん}】12{月|がつ}{納品分|のうひんぶん}のお{見積|みつ}もりについて', 'こんにちは', '{読|よ}んでください！！', 'グエンです'], answer: '【ご{確認|かくにん}】12{月|がつ}{納品分|のうひんぶん}のお{見積|みつ}もりについて' },
          { id: 'L9-s4-t2', type: 'fill', q: 'メールの{最後|さいご}に{書|か}く、{自分|じぶん}の{名前|なまえ}や{連絡先|れんらくさき}を＿＿と{言|い}います。', choices: ['{署名|しょめい}', '{宛名|あてな}', '{件名|けんめい}', '{本文|ほんぶん}'], answer: '{署名|しょめい}' },
          { id: 'L9-s4-t3', type: 'choice', q: 'メールの{順番|じゅんばん}として{正|ただ}しいのは？', choices: ['{宛名|あてな}→あいさつ→{本文|ほんぶん}→{署名|しょめい}', '{署名|しょめい}→{本文|ほんぶん}→{宛名|あてな}→あいさつ', '{本文|ほんぶん}→{宛名|あてな}→{署名|しょめい}→あいさつ', 'あいさつ→{署名|しょめい}→{宛名|あてな}→{本文|ほんぶん}'], answer: '{宛名|あてな}→あいさつ→{本文|ほんぶん}→{署名|しょめい}' },
          { id: 'L9-s4-t4', type: 'fill', q: '＿＿よろしくお{願|ねが}い{申|もう}し{上|あ}げます。', choices: ['{何卒|なにとぞ}', '{取|と}り{急|いそ}ぎ', '{少々|しょうしょう}', '{折|お}り{返|かえ}し'], answer: '{何卒|なにとぞ}' },
          { id: 'L9-s4-t5', type: 'choice', q: '「{取|と}り{急|いそ}ぎご{連絡|れんらく}まで」の{意味|いみ}に{近|ちか}いのは？', choices: ['まず{急|いそ}いでお{知|し}らせします', 'すぐに{電話|でんわ}してください', '{連絡|れんらく}はいりません', 'ゆっくり{返事|へんじ}してください'], answer: 'まず{急|いそ}いでお{知|し}らせします' },
          { id: 'L9-s4-t6', type: 'choice', q: '{取引先|とりひきさき}の{林|はやし}さんへのメールです。{宛名|あてな}として{正|ただ}しいのは？', choices: ['{林様|はやしさま}', '{林|はやし}くん', '{林|はやし}ちゃん', '{林|はやし}'], answer: '{林様|はやしさま}' }
        ]
      },
      // ------------------------------------------------------------ s5
      {
        id: 's5',
        title: '{会議|かいぎ}の{表現|ひょうげん}',
        subtitle: {
          en: 'Expressions for meetings',
          zh: '会议用语',
          ko: '회의 표현',
          vi: 'Cách nói trong cuộc họp',
          ne: 'बैठकका अभिव्यक्तिहरू',
          id: 'Ungkapan dalam rapat'
        },
        intro: [
          {
            text: '{会議|かいぎ}では、{自分|じぶん}の{意見|いけん}をていねいに、{分|わ}かりやすく{言|い}います。',
            en: 'In meetings, state your opinion politely and clearly.',
            zh: '开会时，要礼貌、清楚地表达自己的意见。',
            ko: '회의에서는 자신의 의견을 정중하고 알기 쉽게 말합니다.',
            vi: 'Trong cuộc họp, hãy nêu ý kiến một cách lịch sự và dễ hiểu.',
            ne: 'बैठकमा आफ्नो विचार विनम्र र स्पष्ट रूपमा भन्नुहोस्।',
            id: 'Dalam rapat, sampaikan pendapat dengan sopan dan jelas.'
          },
          {
            text: '{反対|はんたい}するときは、まず{相手|あいて}の{意見|いけん}を{認|みと}めてから{話|はな}すと、やわらかくなります。',
            en: 'When disagreeing, first acknowledge the other view — it sounds softer.',
            zh: '反对时，先认可对方的意见再说，语气会更柔和。',
            ko: '반대할 때는 먼저 상대 의견을 인정하고 말하면 부드러워집니다.',
            vi: 'Khi phản đối, hãy công nhận ý kiến của người khác trước thì sẽ nhẹ nhàng hơn.',
            ne: 'असहमत हुँदा पहिले अर्काको विचार स्वीकार गरेर बोल्दा नरम सुनिन्छ।',
            id: 'Saat tidak setuju, akui dulu pendapat orang lain agar terdengar lebih halus.'
          },
          {
            text: '{分|わ}からないことは「{確認|かくにん}ですが」と{言|い}ってから{質問|しつもん}します。',
            en: 'If something is unclear, say “Kakunin desu ga…” and ask.',
            zh: '不明白的地方，先说「確認ですが」再提问。',
            ko: '모르는 것은 “確認ですが”라고 말한 뒤 질문합니다.',
            vi: 'Nếu chưa rõ, hãy nói “Kakunin desu ga…” rồi hỏi.',
            ne: 'बुझिएन भने “काकुनिन देस् गा” भनेर प्रश्न सोध्नुहोस्।',
            id: 'Jika ada yang kurang jelas, katakan “Kakunin desu ga…” lalu bertanya.'
          }
        ],
        items: [
          {
            jp: '{議題|ぎだい}', reading: 'gidai',
            meaning: { en: 'agenda item; topic of discussion', zh: '议题', ko: '의제', vi: 'chủ đề cuộc họp', ne: 'छलफलको विषय', id: 'agenda; topik rapat' },
            sentence: '{本日|ほんじつ}の{議題|ぎだい}は、{新商品|しんしょうひん}の{販売|はんばい}{計画|けいかく}です。'
          },
          {
            jp: 'それでは、{会議|かいぎ}を{始|はじ}めさせていただきます', reading: 'sore de wa, kaigi o hajimesasete itadakimasu',
            meaning: { en: 'Well then, let us begin the meeting', zh: '那么，现在开始开会', ko: '그럼 회의를 시작하겠습니다', vi: 'Vậy, xin phép bắt đầu cuộc họp', ne: 'त्यसो भए, बैठक सुरु गरौं', id: 'Baiklah, rapat akan kami mulai' }
          },
          {
            jp: '{私|わたし}は、〜と{考|かんが}えます', reading: 'watashi wa, ~ to kangaemasu',
            meaning: { en: 'I think that ~', zh: '我认为～', ko: '저는 ~라고 생각합니다', vi: 'Tôi cho rằng ~', ne: 'मेरो विचारमा ~', id: 'Menurut saya ~' }
          },
          {
            jp: 'おっしゃることはよく{分|わ}かりますが', reading: 'ossharu koto wa yoku wakarimasu ga',
            meaning: { en: 'I understand your point, but…', zh: '您说的我很理解，但是……', ko: '말씀하시는 건 잘 알겠습니다만…', vi: 'Tôi hiểu ý anh/chị, nhưng…', ne: 'तपाईंको कुरा बुझें, तर…', id: 'Saya mengerti maksud Anda, tetapi…' }
          },
          {
            jp: '〜という{点|てん}はいかがでしょうか', reading: '~ to iu ten wa ikaga deshō ka',
            meaning: { en: 'What about the point that ~?', zh: '关于～这一点怎么样？', ko: '~라는 점은 어떻습니까?', vi: 'Còn điểm ~ thì sao ạ?', ne: '~ भन्ने कुरा कस्तो होला?', id: 'Bagaimana dengan hal ~?' }
          },
          {
            jp: '{賛成|さんせい}・{反対|はんたい}', reading: 'sansei / hantai',
            meaning: { en: 'agree / disagree', zh: '赞成・反对', ko: '찬성・반대', vi: 'tán thành / phản đối', ne: 'समर्थन / विरोध', id: 'setuju / tidak setuju' }
          },
          {
            jp: '{議事録|ぎじろく}', reading: 'gijiroku',
            meaning: { en: 'meeting minutes', zh: '会议记录', ko: '회의록', vi: 'biên bản cuộc họp', ne: 'बैठकको माइन्युट', id: 'notulen rapat' }
          },
          {
            jp: '{以上|いじょう}です', reading: 'ijō desu',
            meaning: { en: 'That is all (from me)', zh: '以上', ko: '이상입니다', vi: 'Tôi xin hết', ne: 'मेरो कुरा यति हो', id: 'Sekian dari saya' }
          }
        ],
        practice: [
          { id: 'L9-s5-p1', type: 'choice', q: '{会議|かいぎ}で{話|はな}し{合|あ}うテーマを{何|なん}と{言|い}いますか。', choices: ['{議題|ぎだい}', '{議事録|ぎじろく}', '{署名|しょめい}', '{出勤|しゅっきん}'], answer: '{議題|ぎだい}' },
          { id: 'L9-s5-p2', type: 'fill', q: '{会議|かいぎ}の{内容|ないよう}を{記録|きろく}したものを＿＿と{言|い}います。', choices: ['{議事録|ぎじろく}', '{議題|ぎだい}', '{件名|けんめい}', '{名刺|めいし}'], answer: '{議事録|ぎじろく}' },
          { id: 'L9-s5-p3', type: 'reply', speaker: '{司会|しかい}', context: 'この{案|あん}について、ご{意見|いけん}はありますか。', q: '{意見|いけん}を{言|い}います。', choices: ['{私|わたし}は、もう{少|すこ}し{費用|ひよう}を{下|さ}げるべきだと{考|かんが}えます。', 'べつに。', '{意見|いけん}です。', 'はい、ありました。'], answer: '{私|わたし}は、もう{少|すこ}し{費用|ひよう}を{下|さ}げるべきだと{考|かんが}えます。' }
        ],
        test: [
          { id: 'L9-s5-t1', type: 'choice', q: '{相手|あいて}の{意見|いけん}にやわらかく{反対|はんたい}するとき、{最|もっと}も{適切|てきせつ}なのは？', choices: ['おっしゃることはよく{分|わ}かりますが、{少|すこ}し{心配|しんぱい}な{点|てん}があります。', 'それは{間違|まちが}っています。', 'だめです。{反対|はんたい}です。', '{何|なに}を{言|い}っているか{分|わ}かりません。'], answer: 'おっしゃることはよく{分|わ}かりますが、{少|すこ}し{心配|しんぱい}な{点|てん}があります。' },
          { id: 'L9-s5-t2', type: 'fill', q: '＿＿ですが、{次回|じかい}の{会議|かいぎ}は{水曜日|すいようび}でよろしいでしょうか。', choices: ['{確認|かくにん}', '{賛成|さんせい}', '{議題|ぎだい}', '{以上|いじょう}'], answer: '{確認|かくにん}' },
          { id: 'L9-s5-t3', type: 'fill', q: '{発表|はっぴょう}の{最後|さいご}に：「{私|わたし}からは＿＿です。」', choices: ['{以上|いじょう}', '{以下|いか}', '{以外|いがい}', '{以前|いぜん}'], answer: '{以上|いじょう}' },
          { id: 'L9-s5-t4', type: 'reply', speaker: '{司会|しかい}', context: '{山田|やまだ}さんの{案|あん}に{賛成|さんせい}の{方|かた}はいますか。', q: '{賛成|さんせい}だと{伝|つた}えます。', choices: ['{私|わたし}も{山田|やまだ}さんの{案|あん}に{賛成|さんせい}です。', '{私|わたし}は{山田|やまだ}さんです。', '{賛成|さんせい}してください。', '{反対|はんたい}に{賛成|さんせい}です。'], answer: '{私|わたし}も{山田|やまだ}さんの{案|あん}に{賛成|さんせい}です。' },
          { id: 'L9-s5-t5', type: 'choice', q: '「〜という{点|てん}はいかがでしょうか」は、どんなときに{使|つか}いますか。', choices: ['{自分|じぶん}の{提案|ていあん}や{疑問|ぎもん}をていねいに{出|だ}すとき', '{会議|かいぎ}を{終|お}わらせるとき', '{遅刻|ちこく}を{謝|あやま}るとき', '{電話|でんわ}を{切|き}るとき'], answer: '{自分|じぶん}の{提案|ていあん}や{疑問|ぎもん}をていねいに{出|だ}すとき' },
          { id: 'L9-s5-t6', type: 'order', q: 'ならべて、{会議|かいぎ}を{始|はじ}めましょう。', answer: ['それでは、', '{会議|かいぎ}を', '{始|はじ}めさせて', 'いただきます'] }
        ]
      },
      // ------------------------------------------------------------ s6
      {
        id: 's6',
        title: '{接客|せっきゃく}の{敬語|けいご}（クッション{言葉|ことば}）',
        subtitle: {
          en: 'Customer-service keigo and “cushion words”',
          zh: '接待客人的敬语（缓冲用语）',
          ko: '접객 경어 (쿠션 언어)',
          vi: 'Kính ngữ khi tiếp khách (từ đệm)',
          ne: 'ग्राहक सेवाको आदरार्थी भाषा (नरम पार्ने शब्द)',
          id: 'Bahasa hormat untuk melayani pelanggan (kata pelembut)'
        },
        intro: [
          {
            text: 'クッション{言葉|ことば}は、お{願|ねが}いや{断|ことわ}りの{前|まえ}に{置|お}いて、{言葉|ことば}をやわらかくします。',
            en: 'Cushion words go before a request or refusal to soften it.',
            zh: '缓冲用语放在请求或拒绝之前，让语气更柔和。',
            ko: '쿠션 언어는 부탁이나 거절 앞에 붙여 말을 부드럽게 합니다.',
            vi: 'Từ đệm đặt trước lời nhờ vả hay từ chối để làm câu nói nhẹ nhàng hơn.',
            ne: 'नरम पार्ने शब्द अनुरोध वा अस्वीकार अघि राखेर बोली नरम बनाइन्छ।',
            id: 'Kata pelembut diletakkan sebelum permintaan atau penolakan agar terdengar halus.'
          },
          {
            text: '{接客|せっきゃく}では「〜でございます」「〜いたします」「かしこまりました」をよく{使|つか}います。',
            en: 'In customer service, “~de gozaimasu”, “~itashimasu” and “kashikomarimashita” are common.',
            zh: '接待客人时常用「〜でございます」「〜いたします」「かしこまりました」。',
            ko: '접객에서는 “~でございます”, “~いたします”, “かしこまりました”를 자주 씁니다.',
            vi: 'Khi tiếp khách thường dùng “~de gozaimasu”, “~itashimasu”, “kashikomarimashita”.',
            ne: 'ग्राहक सेवामा “~दे गोजाइमास्”, “~इतासिमास्”, “कासिकोमारिमासिता” धेरै प्रयोग हुन्छ।',
            id: 'Dalam melayani pelanggan sering dipakai “~de gozaimasu”, “~itashimasu”, dan “kashikomarimashita”.'
          },
          {
            text: '「{了解|りょうかい}です」はお{客様|きゃくさま}には{使|つか}わず、「かしこまりました」と{言|い}います。',
            en: 'Do not say “ryōkai desu” to customers; say “kashikomarimashita”.',
            zh: '对客人不说「了解です」，而说「かしこまりました」。',
            ko: '손님에게는 “了解です” 대신 “かしこまりました”라고 합니다.',
            vi: 'Không nói “ryōkai desu” với khách, hãy nói “kashikomarimashita”.',
            ne: 'ग्राहकलाई “र्योउकाइ देस्” होइन, “कासिकोमारिमासिता” भन्नुहोस्।',
            id: 'Jangan katakan “ryōkai desu” kepada pelanggan; katakan “kashikomarimashita”.'
          }
        ],
        items: [
          {
            jp: '{恐|おそ}れ{入|い}りますが', reading: 'osore irimasu ga',
            meaning: { en: 'I am sorry to trouble you, but…', zh: '不好意思，麻烦您……', ko: '송구하지만…', vi: 'Xin lỗi đã làm phiền, nhưng…', ne: 'दुःख दिएकोमा माफ गर्नुहोस्, तर…', id: 'Mohon maaf merepotkan, tetapi…' }
          },
          {
            jp: '{申|もう}し{訳|わけ}ございませんが', reading: 'mōshiwake gozaimasen ga',
            meaning: { en: 'I am very sorry, but…', zh: '非常抱歉，……', ko: '대단히 죄송합니다만…', vi: 'Thành thật xin lỗi, nhưng…', ne: 'साह्रै माफ गर्नुहोस्, तर…', id: 'Mohon maaf sekali, tetapi…' }
          },
          {
            jp: 'お{手数|てすう}ですが', reading: 'otesū desu ga',
            meaning: { en: 'Sorry for the trouble, but (please…)', zh: '麻烦您……', ko: '번거로우시겠지만…', vi: 'Phiền anh/chị một chút…', ne: 'झन्झट दिएकोमा माफ, तर…', id: 'Maaf merepotkan, mohon…' },
            sentence: 'お{手数|てすう}ですが、こちらにお{名前|なまえ}をご{記入|きにゅう}ください。'
          },
          {
            jp: 'よろしければ', reading: 'yoroshikereba',
            meaning: { en: 'If you like', zh: '如果您愿意的话', ko: '괜찮으시다면', vi: 'Nếu quý khách muốn', ne: 'तपाईंलाई ठीक लागे', id: 'Jika berkenan' },
            sentence: 'よろしければ、こちらもお{試|ため}しください。'
          },
          {
            jp: 'あいにく', reading: 'ainiku',
            meaning: { en: 'Unfortunately', zh: '不巧', ko: '공교롭게도', vi: 'Rất tiếc', ne: 'दुर्भाग्यवश', id: 'Sayangnya' },
            sentence: 'あいにく、その{商品|しょうひん}は{売|う}り{切|き}れでございます。'
          },
          {
            jp: '{差|さ}し{支|つか}えなければ', reading: 'sashitsukae nakereba',
            meaning: { en: 'If you do not mind', zh: '如果方便的话', ko: '지장이 없으시면', vi: 'Nếu không phiền', ne: 'यदि आपत्ति छैन भने', id: 'Jika tidak keberatan' }
          },
          {
            jp: 'かしこまりました', reading: 'kashikomarimashita',
            meaning: { en: 'Certainly; understood (to customers)', zh: '明白了、好的（对客人）', ko: '알겠습니다 (손님에게)', vi: 'Vâng, tôi hiểu rồi ạ (với khách)', ne: 'हुन्छ, बुझें (ग्राहकलाई)', id: 'Baik, saya mengerti (kepada pelanggan)' }
          },
          {
            jp: 'ご{注文|ちゅうもん}は{以上|いじょう}でよろしいでしょうか', reading: 'go-chūmon wa ijō de yoroshii deshō ka',
            meaning: { en: 'Will that be all for your order?', zh: '您点的就这些吗？', ko: '주문은 이상으로 괜찮으십니까?', vi: 'Quý khách gọi món như vậy là đủ chưa ạ?', ne: 'तपाईंको अर्डर यति नै हो?', id: 'Apakah pesanannya sudah cukup?' }
          }
        ],
        practice: [
          { id: 'L9-s6-p1', type: 'fill', q: '＿＿、この{商品|しょうひん}は{売|う}り{切|き}れでございます。', choices: ['あいにく', 'よろしければ', 'かしこまりました', 'お{疲|つか}れさま'], answer: 'あいにく' },
          { id: 'L9-s6-p2', type: 'reply', speaker: 'お{客様|きゃくさま}', context: 'コーヒーを{一|ひと}つお{願|ねが}いします。', q: 'どう{答|こた}えますか。', choices: ['かしこまりました。{少々|しょうしょう}お{待|ま}ちくださいませ。', '{了解|りょうかい}です。{待|ま}ってて。', 'はい、コーヒーね。いい？', 'わかった。'], answer: 'かしこまりました。{少々|しょうしょう}お{待|ま}ちくださいませ。' },
          { id: 'L9-s6-p3', type: 'choice', q: '「{差|さ}し{支|つか}えなければ」の{意味|いみ}は？', choices: ['{問題|もんだい}がなければ', '{急|いそ}いでいるので', '{残念|ざんねん}ですが', '{必|かなら}ず'], answer: '{問題|もんだい}がなければ' }
        ],
        test: [
          { id: 'L9-s6-t1', type: 'fill', q: 'お{手数|てすう}＿＿、こちらにお{名前|なまえ}をご{記入|きにゅう}ください。', choices: ['ですが', 'なので', 'だから', 'でしたら'], answer: 'ですが' },
          { id: 'L9-s6-t2', type: 'fill', q: '＿＿、お{電話番号|でんわばんごう}を{教|おし}えていただけますか。', choices: ['{差|さ}し{支|つか}えなければ', 'あいにく', 'かしこまりました', '{以上|いじょう}で'], answer: '{差|さ}し{支|つか}えなければ' },
          { id: 'L9-s6-t3', type: 'choice', q: 'お{客様|きゃくさま}に「わかりました」と{伝|つた}えるとき、{最|もっと}も{適切|てきせつ}なのは？', choices: ['かしこまりました', 'オッケーです', '{了解|りょうかい}っす', 'いいよ'], answer: 'かしこまりました' },
          { id: 'L9-s6-t4', type: 'reply', speaker: 'お{客様|きゃくさま}', context: 'すみません、トイレはどこですか。', q: 'どう{答|こた}えますか。', choices: ['お{手洗|てあら}いはあちらでございます。', 'トイレはあっちだよ。', 'お{手洗|てあら}いはあちらにいらっしゃいます。', 'さあ、{知|し}りません。'], answer: 'お{手洗|てあら}いはあちらでございます。' },
          { id: 'L9-s6-t5', type: 'choice', q: '{断|ことわ}るときによく{使|つか}うクッション{言葉|ことば}は？', choices: ['あいにく', 'よろしければ', 'ありがとうございます', 'いらっしゃいませ'], answer: 'あいにく' },
          { id: 'L9-s6-t6', type: 'fill', q: '（お{客様|きゃくさま}の{意向|いこう}を{尊重|そんちょう}してすすめる）＿＿、こちらの{新商品|しんしょうひん}もお{試|ため}しください。', choices: ['よろしければ', 'あいにく', '{申|もう}し{訳|わけ}ございませんが', 'お{待|ま}たせしましたが'], answer: 'よろしければ' },
          { id: 'L9-s6-t7', type: 'order', q: 'ならべて、ていねいにお{願|ねが}いしましょう。', answer: ['{恐|おそ}れ{入|い}りますが、', '{少々|しょうしょう}', 'お{待|ま}ち', 'くださいませ'] }
        ]
      },
      // ------------------------------------------------------------ s7
      {
        id: 's7',
        title: '{依頼|いらい}と{断|ことわ}り（ビジネス）',
        subtitle: {
          en: 'Making requests and declining at work',
          zh: '工作中的请求与拒绝',
          ko: '업무상 부탁과 거절',
          vi: 'Nhờ vả và từ chối trong công việc',
          ne: 'काममा अनुरोध गर्ने र अस्वीकार गर्ने',
          id: 'Meminta dan menolak dalam pekerjaan'
        },
        intro: [
          {
            text: '{仕事|しごと}で{頼|たの}むときは「〜ていただけますか」「〜ていただけないでしょうか」を{使|つか}います。',
            en: 'At work, make requests with “~te itadakemasu ka” or “~te itadakenai deshō ka”.',
            zh: '工作中请求别人时，用「〜ていただけますか」「〜ていただけないでしょうか」。',
            ko: '업무상 부탁할 때는 “~ていただけますか”, “~ていただけないでしょうか”를 씁니다.',
            vi: 'Khi nhờ trong công việc, dùng “~te itadakemasu ka” hoặc “~te itadakenai deshō ka”.',
            ne: 'काममा अनुरोध गर्दा “~ते इतादाकेमास् का” वा “~ते इतादाकेनाइ देसोउ का” प्रयोग गर्नुहोस्।',
            id: 'Untuk meminta di tempat kerja, gunakan “~te itadakemasu ka” atau “~te itadakenai deshō ka”.'
          },
          {
            text: '{断|ことわ}るときは、おわび→{理由|りゆう}→{代|か}わりの{案|あん}の{順|じゅん}で{言|い}うと、ていねいです。',
            en: 'When declining, apologize → give a reason → offer an alternative.',
            zh: '拒绝时，按照道歉→理由→替代方案的顺序说比较礼貌。',
            ko: '거절할 때는 사과→이유→대안 순서로 말하면 정중합니다.',
            vi: 'Khi từ chối, nói theo thứ tự: xin lỗi → lý do → đề xuất thay thế.',
            ne: 'अस्वीकार गर्दा माफी → कारण → विकल्प क्रममा भन्दा विनम्र हुन्छ।',
            id: 'Saat menolak, minta maaf → beri alasan → tawarkan alternatif.'
          },
          {
            text: '「できません」とはっきり{言|い}わず、「{難|むずか}しいです」「{見送|みおく}らせていただきます」などと{言|い}うことが{多|おお}いです。',
            en: 'People often avoid a flat “I can’t” and say “It’s difficult” or “We’ll pass this time”.',
            zh: '人们常常不直接说「できません」，而是说「難しいです」「見送らせていただきます」等。',
            ko: '“できません”이라고 딱 잘라 말하지 않고 “難しいです”, “見送らせていただきます” 등으로 말하는 경우가 많습니다.',
            vi: 'Người Nhật thường không nói thẳng “không làm được” mà nói “khó ạ” hoặc “lần này xin phép từ chối”.',
            ne: 'प्रायः सिधै “सक्दिनँ” नभनी “गाह्रो छ” वा “यस पटक छोड्छौं” भनिन्छ।',
            id: 'Orang sering tidak langsung berkata “tidak bisa”, melainkan “agak sulit” atau “kali ini kami lewatkan”.'
          }
        ],
        items: [
          {
            jp: '〜ていただけないでしょうか', reading: '~te itadakenai deshō ka',
            meaning: { en: 'Could you possibly ~?', zh: '能否请您～？', ko: '~해 주실 수 없을까요?', vi: 'Liệu anh/chị có thể ~ được không ạ?', ne: 'के तपाईं ~ गरिदिन सक्नुहुन्छ होला?', id: 'Bisakah Anda ~?' },
            sentence: 'この{資料|しりょう}を{明日|あした}までに{見|み}ていただけないでしょうか。'
          },
          {
            jp: 'お{願|ねが}いしたいことがあるのですが', reading: 'onegai shitai koto ga aru no desu ga',
            meaning: { en: 'There is something I would like to ask you', zh: '有件事想拜托您', ko: '부탁드리고 싶은 게 있는데요', vi: 'Tôi có việc muốn nhờ anh/chị', ne: 'तपाईंसँग एउटा अनुरोध गर्नु छ', id: 'Ada sesuatu yang ingin saya minta' }
          },
          {
            jp: '〜てもよろしいでしょうか', reading: '~te mo yoroshii deshō ka',
            meaning: { en: 'May I ~?', zh: '我可以～吗？', ko: '~해도 괜찮을까요?', vi: 'Tôi ~ có được không ạ?', ne: 'के म ~ गर्न सक्छु?', id: 'Bolehkah saya ~?' },
            sentence: '{明日|あした}、{午前中|ごぜんちゅう}にお{休|やす}みをいただいてもよろしいでしょうか。'
          },
          {
            jp: '{大変|たいへん}{恐縮|きょうしゅく}ですが', reading: 'taihen kyōshuku desu ga',
            meaning: { en: 'I am very sorry to ask, but…', zh: '实在不好意思，……', ko: '대단히 송구합니다만…', vi: 'Thật ngại quá, nhưng…', ne: 'साह्रै संकोचका साथ भन्छु…', id: 'Dengan sangat menyesal, …' }
          },
          {
            jp: 'その{日|ひ}は{都合|つごう}が{悪|わる}くて…', reading: 'sono hi wa tsugō ga warukute…',
            meaning: { en: 'That day does not work for me…', zh: '那天不太方便……', ko: '그날은 사정이 좀 안 좋아서…', vi: 'Hôm đó tôi không tiện…', ne: 'त्यो दिन मलाई मिल्दैन…', id: 'Hari itu saya kurang bisa…' }
          },
          {
            jp: '{今回|こんかい}は{見送|みおく}らせていただきます', reading: 'konkai wa miokurasete itadakimasu',
            meaning: { en: 'We will pass this time', zh: '这次就先不考虑了', ko: '이번에는 보류하겠습니다', vi: 'Lần này chúng tôi xin phép không tham gia', ne: 'यस पटक हामी छोड्छौं', id: 'Kali ini kami lewatkan dulu' }
          },
          {
            jp: '{検討|けんとう}させていただきます', reading: 'kentō sasete itadakimasu',
            meaning: { en: 'We will consider it', zh: '我们会考虑一下', ko: '검토해 보겠습니다', vi: 'Chúng tôi sẽ cân nhắc', ne: 'हामी विचार गर्नेछौं', id: 'Akan kami pertimbangkan' },
            note: '{実際|じっさい}には{断|ことわ}りの{意味|いみ}のこともあります'
          },
          {
            jp: '{来週|らいしゅう}でしたら{対応|たいおう}できます', reading: 'raishū deshitara taiō dekimasu',
            meaning: { en: 'I can handle it if it is next week', zh: '如果是下周的话可以处理', ko: '다음 주라면 대응할 수 있습니다', vi: 'Nếu là tuần sau thì tôi có thể làm', ne: 'अर्को हप्ता भए म गर्न सक्छु', id: 'Kalau minggu depan, saya bisa menanganinya' },
            note: '{代|か}わりの{案|あん}'
          }
        ],
        practice: [
          { id: 'L9-s7-p1', type: 'fill', q: 'すみません、この{書類|しょるい}をコピーして＿＿か。', choices: ['いただけます', 'いたします', 'さしあげます', 'まいります'], answer: 'いただけます' },
          { id: 'L9-s7-p2', type: 'reply', speaker: '{上司|じょうし}', context: '{今度|こんど}の{土曜日|どようび}、{出勤|しゅっきん}できる？', q: '{都合|つごう}が{悪|わる}いので、ていねいに{断|ことわ}ります。', choices: ['{申|もう}し{訳|わけ}ないのですが、{土曜日|どようび}は{用事|ようじ}がありまして…。{日曜日|にちようび}でしたら{出勤|しゅっきん}できます。', '{無理|むり}です。', 'いやです。{休|やす}みたいです。', '{土曜日|どようび}ですね。{知|し}りません。'], answer: '{申|もう}し{訳|わけ}ないのですが、{土曜日|どようび}は{用事|ようじ}がありまして…。{日曜日|にちようび}でしたら{出勤|しゅっきん}できます。' },
          { id: 'L9-s7-p3', type: 'choice', q: '「{検討|けんとう}させていただきます」の{意味|いみ}は？', choices: ['よく{考|かんが}えてから{決|き}めます', 'すぐにやります', 'もう{終|お}わりました', '{分|わ}かりません'], answer: 'よく{考|かんが}えてから{決|き}めます' }
        ],
        test: [
          { id: 'L9-s7-t1', type: 'choice', q: 'ていねいな{断|ことわ}り{方|かた}の{順番|じゅんばん}は？', choices: ['おわび→{理由|りゆう}→{代|か}わりの{案|あん}', '{理由|りゆう}→{代|か}わりの{案|あん}→おわび', '{代|か}わりの{案|あん}→おわび→{理由|りゆう}', '{理由|りゆう}→おわび→{代|か}わりの{案|あん}'], answer: 'おわび→{理由|りゆう}→{代|か}わりの{案|あん}' },
          { id: 'L9-s7-t2', type: 'fill', q: '{大変|たいへん}{恐縮|きょうしゅく}ですが、{締|し}め{切|き}りを{一日|いちにち}{延|の}ばして＿＿でしょうか。', choices: ['いただけない', 'さしあげない', 'いたさない', 'まいらない'], answer: 'いただけない' },
          { id: 'L9-s7-t3', type: 'fill', q: 'せっかくのお{誘|さそ}いですが、{今回|こんかい}は＿＿いただきます。', choices: ['{見送|みおく}らせて', '{見送|みおく}って', '{見送|みおく}られて', '{見送|みおく}りして'], answer: '{見送|みおく}らせて' },
          { id: 'L9-s7-t4', type: 'reply', speaker: '{同僚|どうりょう}', context: 'この{作業|さぎょう}、{手伝|てつだ}ってもらえませんか。', q: '{今|いま}は{忙|いそが}しいですが、30{分後|ぷんご}ならできます。', choices: ['すみません、{今|いま}{手|て}が{離|はな}せなくて…。30{分後|ぷんご}でしたら{大丈夫|だいじょうぶ}です。', 'できません。', '{今|いま}は{手伝|てつだ}います。', '30{分|ぷん}{手伝|てつだ}ってください。'], answer: 'すみません、{今|いま}{手|て}が{離|はな}せなくて…。30{分後|ぷんご}でしたら{大丈夫|だいじょうぶ}です。' },
          { id: 'L9-s7-t5', type: 'choice', q: '{上司|じょうし}に{早退|そうたい}したいと{伝|つた}えます。{最|もっと}も{適切|てきせつ}なのは？', choices: ['{体調|たいちょう}が{悪|わる}いので、{今日|きょう}は{早|はや}めに{帰|かえ}らせていただいてもよろしいでしょうか。', '{帰|かえ}ります。', '{早|はや}く{帰|かえ}ってもいい？', '{体調|たいちょう}が{悪|わる}いから{帰|かえ}らせて。'], answer: '{体調|たいちょう}が{悪|わる}いので、{今日|きょう}は{早|はや}めに{帰|かえ}らせていただいてもよろしいでしょうか。' },
          { id: 'L9-s7-t6', type: 'order', q: 'ならべて、ていねいに{頼|たの}みましょう。', answer: ['この{資料|しりょう}を', '{確認|かくにん}して', 'いただけない', 'でしょうか'] }
        ]
      },
      // ------------------------------------------------------------ s8
      {
        id: 's8',
        title: '{指示|しじ}を{聞|き}く・{確認|かくにん}する',
        subtitle: {
          en: 'Listening to and confirming instructions',
          zh: '听取并确认指示',
          ko: '지시를 듣고 확인하기',
          vi: 'Nghe và xác nhận chỉ thị',
          ne: 'निर्देशन सुन्ने र पुष्टि गर्ने',
          id: 'Mendengarkan dan memastikan instruksi'
        },
        intro: [
          {
            text: '{指示|しじ}を{受|う}けたら、{大事|だいじ}なところをメモして、{最後|さいご}に{確認|かくにん}します。',
            en: 'When you get instructions, note the key points and confirm them at the end.',
            zh: '接到指示后，要记下重点，最后再确认。',
            ko: '지시를 받으면 중요한 부분을 메모하고 마지막에 확인합니다.',
            vi: 'Khi nhận chỉ thị, hãy ghi lại điểm quan trọng và xác nhận ở cuối.',
            ne: 'निर्देशन पाएपछि मुख्य कुरा टिप्नुहोस् र अन्तमा पुष्टि गर्नुहोस्।',
            id: 'Saat menerima instruksi, catat poin penting dan pastikan di akhir.'
          },
          {
            text: '「いつまでに」「{何|なに}を」「どのくらい」をくり{返|かえ}して{確認|かくにん}すると、ミスが{減|へ}ります。',
            en: 'Repeating “by when”, “what” and “how much” reduces mistakes.',
            zh: '复述“什么时候之前”“做什么”“做多少”来确认，就能减少失误。',
            ko: '“언제까지”, “무엇을”, “얼마나”를 되풀이해 확인하면 실수가 줄어듭니다.',
            vi: 'Nhắc lại “đến khi nào”, “cái gì”, “bao nhiêu” để xác nhận sẽ giảm sai sót.',
            ne: '“कहिलेसम्म”, “के”, “कति” दोहोर्‍याएर पुष्टि गर्दा गल्ती कम हुन्छ।',
            id: 'Mengulang “sampai kapan”, “apa”, dan “berapa banyak” akan mengurangi kesalahan.'
          },
          {
            text: '{分|わ}からないときは、{分|わ}かったふりをしないで{聞|き}き{返|かえ}しましょう。',
            en: 'If you do not understand, do not pretend — ask again.',
            zh: '不明白的时候不要装懂，要再问一次。',
            ko: '모를 때는 아는 척하지 말고 다시 물어봅시다.',
            vi: 'Nếu không hiểu, đừng giả vờ hiểu mà hãy hỏi lại.',
            ne: 'बुझिएन भने बुझेको जस्तो नगरी फेरि सोध्नुहोस्।',
            id: 'Jika tidak paham, jangan pura-pura paham — tanyakan lagi.'
          }
        ],
        items: [
          {
            jp: '{承知|しょうち}しました', reading: 'shōchi shimashita',
            meaning: { en: 'Understood (formal)', zh: '明白了（正式）', ko: '잘 알겠습니다 (격식)', vi: 'Tôi đã rõ (trang trọng)', ne: 'बुझें (औपचारिक)', id: 'Baik, saya mengerti (formal)' }
          },
          {
            jp: '〜ということでよろしいでしょうか', reading: '~ to iu koto de yoroshii deshō ka',
            meaning: { en: 'Am I right in understanding that ~?', zh: '是～，对吗？', ko: '~라는 것으로 괜찮을까요?', vi: 'Tức là ~, có đúng không ạ?', ne: '~ भन्ने बुझाइ ठीक हो?', id: 'Apakah benar bahwa ~?' }
          },
          {
            jp: '{念|ねん}のため、もう{一度|いちど}{確認|かくにん}させてください', reading: 'nen no tame, mō ichido kakunin sasete kudasai',
            meaning: { en: 'Just to be sure, let me confirm once more', zh: '为了保险，请让我再确认一次', ko: '혹시 모르니 한 번 더 확인하겠습니다', vi: 'Để chắc chắn, cho tôi xác nhận lại một lần nữa', ne: 'निश्चित हुन फेरि एक पटक पुष्टि गर्न दिनुहोस्', id: 'Untuk memastikan, izinkan saya mengecek sekali lagi' }
          },
          {
            jp: '{具体的|ぐたいてき}には、どうすればよろしいでしょうか', reading: 'gutaiteki ni wa, dō sureba yoroshii deshō ka',
            meaning: { en: 'Specifically, what should I do?', zh: '具体来说，我该怎么做？', ko: '구체적으로는 어떻게 하면 될까요?', vi: 'Cụ thể thì tôi nên làm thế nào ạ?', ne: 'ठ्याक्कै भन्नुपर्दा म के गरूँ?', id: 'Secara spesifik, apa yang harus saya lakukan?' }
          },
          {
            jp: 'いつまでに{仕上|しあ}げればよろしいですか', reading: 'itsu made ni shiagereba yoroshii desu ka',
            meaning: { en: 'By when should I finish it?', zh: '什么时候之前完成比较好？', ko: '언제까지 끝내면 될까요?', vi: 'Tôi cần hoàn thành trước khi nào ạ?', ne: 'कहिलेसम्म सक्नुपर्छ?', id: 'Sampai kapan harus saya selesaikan?' }
          },
          {
            jp: '{優先順位|ゆうせんじゅんい}', reading: 'yūsen jun’i',
            meaning: { en: 'priority (order)', zh: '优先顺序', ko: '우선순위', vi: 'thứ tự ưu tiên', ne: 'प्राथमिकताको क्रम', id: 'urutan prioritas' }
          },
          {
            jp: '{手順|てじゅん}', reading: 'tejun',
            meaning: { en: 'procedure; steps', zh: '步骤、程序', ko: '순서; 절차', vi: 'trình tự; các bước', ne: 'प्रक्रिया; चरण', id: 'prosedur; langkah-langkah' },
            sentence: 'マニュアルの{手順|てじゅん}どおりに{作業|さぎょう}してください。'
          }
        ],
        practice: [
          { id: 'L9-s8-p1', type: 'reply', speaker: '{上司|じょうし}', context: 'この{書類|しょるい}、50{部|ぶ}コピーしておいてください。', q: '{確認|かくにん}しながら{答|こた}えます。', choices: ['{承知|しょうち}しました。50{部|ぶ}ですね。いつまでに{必要|ひつよう}でしょうか。', 'はい、たぶん。', 'え、なんで？', 'コピーはお{好|す}きですか。'], answer: '{承知|しょうち}しました。50{部|ぶ}ですね。いつまでに{必要|ひつよう}でしょうか。' },
          { id: 'L9-s8-p2', type: 'fill', q: '{念|ねん}の＿＿、もう{一度|いちど}{住所|じゅうしょ}を{確認|かくにん}させてください。', choices: ['ため', 'ほど', 'まま', 'よう'], answer: 'ため' },
          { id: 'L9-s8-p3', type: 'choice', q: '「{優先順位|ゆうせんじゅんい}」とは？', choices: ['どの{仕事|しごと}を{先|さき}にするかの{順番|じゅんばん}', '{社員|しゃいん}の{年齢|ねんれい}の{順番|じゅんばん}', '{給料|きゅうりょう}の{高|たか}さ', '{休|やす}みの{日|ひ}の{数|かず}'], answer: 'どの{仕事|しごと}を{先|さき}にするかの{順番|じゅんばん}' }
        ],
        test: [
          { id: 'L9-s8-t1', type: 'choice', passage: SHIJI, q: 'グエンさんが{最初|さいしょ}にする{仕事|しごと}は？', choices: ['{飲|の}み{物|もの}の{棚|たな}の{補充|ほじゅう}', '{入口|いりぐち}の{掃除|そうじ}', 'お{弁当|べんとう}の{受|う}け{取|と}り', 'レジの{仕事|しごと}'], answer: '{飲|の}み{物|もの}の{棚|たな}の{補充|ほじゅう}' },
          { id: 'L9-s8-t2', type: 'choice', passage: SHIJI, q: '{掃除|そうじ}はいつまでに{終|お}わらせますか。', choices: ['3{時|じ}まで', '3{時|じ}から', '{閉店|へいてん}まで', 'お{弁当|べんとう}が{届|とど}いた{後|あと}'], answer: '3{時|じ}まで' },
          { id: 'L9-s8-t3', type: 'reply', speaker: '{上司|じょうし}', context: '{会議室|かいぎしつ}の{予約|よやく}、{来週|らいしゅう}の{火曜|かよう}にお{願|ねが}いします。', q: '{確認|かくにん}します。', choices: ['{来週|らいしゅう}の{火曜日|かようび}ということでよろしいでしょうか。{何時|なんじ}からでしょうか。', '{火曜日|かようび}は{嫌|いや}です。', '{会議室|かいぎしつ}はどこにいらっしゃいますか。', 'もう{予約|よやく}しましたか。'], answer: '{来週|らいしゅう}の{火曜日|かようび}ということでよろしいでしょうか。{何時|なんじ}からでしょうか。' },
          { id: 'L9-s8-t4', type: 'fill', q: '{指示|しじ}がよく{分|わ}かりません。「＿＿には、どうすればよろしいでしょうか。」', choices: ['{具体的|ぐたいてき}', '{念|ねん}のため', '{承知|しょうち}', '{以上|いじょう}'], answer: '{具体的|ぐたいてき}' },
          { id: 'L9-s8-t5', type: 'choice', q: '{指示|しじ}が{分|わ}からないとき、{最|もっと}もよい{行動|こうどう}は？', choices: ['その{場|ば}で{聞|き}き{返|かえ}して{確認|かくにん}する', '{分|わ}かったふりをする', '{自分|じぶん}で{想像|そうぞう}してやる', '{何|なに}もしないで{待|ま}つ'], answer: 'その{場|ば}で{聞|き}き{返|かえ}して{確認|かくにん}する' },
          { id: 'L9-s8-t6', type: 'fill', q: 'マニュアルの＿＿どおりに{機械|きかい}を{動|うご}かしてください。', choices: ['{手順|てじゅん}', '{優先|ゆうせん}', '{承知|しょうち}', '{念|ねん}'], answer: '{手順|てじゅん}' },
          { id: 'L9-s8-t7', type: 'order', q: 'ならべて、{確認|かくにん}の{表現|ひょうげん}を{作|つく}りましょう。', answer: ['{念|ねん}のため、', 'もう{一度|いちど}', '{確認|かくにん}させて', 'ください'] }
        ]
      },
      // ------------------------------------------------------------ s9
      {
        id: 's9',
        title: '{職場|しょくば}の{漢字|かんじ}{語彙|ごい}',
        subtitle: {
          en: 'Kanji vocabulary at work',
          zh: '职场汉字词汇',
          ko: '직장의 한자 어휘',
          vi: 'Từ vựng Hán tự nơi làm việc',
          ne: 'कार्यस्थलका कान्जी शब्दहरू',
          id: 'Kosakata kanji di tempat kerja'
        },
        intro: [
          {
            text: '{職場|しょくば}の{掲示|けいじ}やメールには、{漢字|かんじ}の{言葉|ことば}がたくさん{出|で}てきます。',
            en: 'Workplace notices and emails are full of kanji words.',
            zh: '职场的公告和邮件里有很多汉字词。',
            ko: '직장 게시물이나 메일에는 한자어가 많이 나옵니다.',
            vi: 'Thông báo và email ở nơi làm việc có rất nhiều từ Hán tự.',
            ne: 'कार्यस्थलका सूचना र इमेलमा धेरै कान्जी शब्द आउँछन्।',
            id: 'Pengumuman dan email di tempat kerja penuh dengan kata kanji.'
          },
          {
            text: '{読|よ}み{方|かた}と{意味|いみ}をセットで{覚|おぼ}えましょう。',
            en: 'Learn the reading and meaning together.',
            zh: '把读音和意思一起记住吧。',
            ko: '읽는 법과 뜻을 함께 외웁시다.',
            vi: 'Hãy nhớ cách đọc và ý nghĩa cùng nhau.',
            ne: 'पढाइ र अर्थ सँगै सम्झनुहोस्।',
            id: 'Hafalkan cara baca dan artinya bersama-sama.'
          },
          {
            text: '{出勤|しゅっきん}↔{退勤|たいきん}のように、{反対|はんたい}の{意味|いみ}の{言葉|ことば}をペアで{覚|おぼ}えると{便利|べんり}です。',
            en: 'It helps to learn opposites in pairs, like shukkin ↔ taikin.',
            zh: '像「出勤↔退勤」这样，成对记住反义词很方便。',
            ko: '출근↔퇴근처럼 반대말을 짝으로 외우면 편리합니다.',
            vi: 'Học các cặp từ trái nghĩa như shukkin ↔ taikin sẽ rất tiện.',
            ne: 'शुक्किन ↔ ताइकिन जस्ता विपरीत शब्द जोडीमा सम्झनु उपयोगी हुन्छ।',
            id: 'Menghafal pasangan lawan kata seperti shukkin ↔ taikin sangat membantu.'
          }
        ],
        items: [
          {
            jp: '{締|し}め{切|き}り', reading: 'shimekiri',
            meaning: { en: 'deadline', zh: '截止日期', ko: '마감', vi: 'hạn chót', ne: 'अन्तिम मिति', id: 'tenggat waktu' },
            sentence: '{報告書|ほうこくしょ}の{締|し}め{切|き}りは{金曜日|きんようび}です。'
          },
          {
            jp: '{納品|のうひん}', reading: 'nōhin',
            meaning: { en: 'delivery of goods (to a client)', zh: '交货', ko: '납품', vi: 'giao hàng', ne: 'सामान बुझाउनु', id: 'pengiriman barang' },
            sentence: '{商品|しょうひん}は{来週|らいしゅう}の{月曜日|げつようび}に{納品|のうひん}します。'
          },
          {
            jp: '{出勤|しゅっきん}', reading: 'shukkin',
            meaning: { en: 'going to work; clocking in', zh: '上班', ko: '출근', vi: 'đi làm', ne: 'कामको लागि हाजिर हुनु', id: 'masuk kerja' }
          },
          {
            jp: '{退勤|たいきん}', reading: 'taikin',
            meaning: { en: 'leaving work; clocking out', zh: '下班', ko: '퇴근', vi: 'tan làm', ne: 'काम सकेर निस्कनु', id: 'pulang kerja' }
          },
          {
            jp: '{残業|ざんぎょう}', reading: 'zangyō',
            meaning: { en: 'overtime work', zh: '加班', ko: '잔업; 야근', vi: 'làm thêm giờ', ne: 'ओभरटाइम', id: 'lembur' }
          },
          {
            jp: '{早退|そうたい}', reading: 'sōtai',
            meaning: { en: 'leaving early', zh: '早退', ko: '조퇴', vi: 'về sớm', ne: 'चाँडै छुट्टी लिनु', id: 'pulang lebih awal' }
          },
          {
            jp: '{有給休暇|ゆうきゅうきゅうか}', reading: 'yūkyū kyūka',
            meaning: { en: 'paid leave', zh: '带薪休假', ko: '유급 휴가', vi: 'nghỉ phép có lương', ne: 'तलबी बिदा', id: 'cuti berbayar' }
          },
          {
            jp: '{在庫|ざいこ}', reading: 'zaiko',
            meaning: { en: 'stock; inventory', zh: '库存', ko: '재고', vi: 'hàng tồn kho', ne: 'मौज्दात', id: 'stok' }
          },
          {
            jp: '{発注|はっちゅう}', reading: 'hacchū',
            meaning: { en: 'placing an order (with a supplier)', zh: '订货', ko: '발주', vi: 'đặt hàng', ne: 'अर्डर गर्नु', id: 'memesan barang' }
          },
          {
            jp: '{担当者|たんとうしゃ}', reading: 'tantōsha',
            meaning: { en: 'person in charge', zh: '负责人', ko: '담당자', vi: 'người phụ trách', ne: 'जिम्मेवार व्यक्ति', id: 'penanggung jawab' }
          }
        ],
        practice: [
          { id: 'L9-s9-p1', type: 'choice', q: '「締め切り」の{読|よ}み{方|かた}は？', choices: ['しめきり', 'しめぎり', 'ていきり', 'しめせつ'], answer: 'しめきり' },
          { id: 'L9-s9-p2', type: 'choice', q: '「{出勤|しゅっきん}」の{反対|はんたい}の{意味|いみ}の{言葉|ことば}は？', choices: ['{退勤|たいきん}', '{残業|ざんぎょう}', '{在庫|ざいこ}', '{発注|はっちゅう}'], answer: '{退勤|たいきん}' },
          { id: 'L9-s9-p3', type: 'fill', q: '{商品|しょうひん}が{少|すく}なくなったので、メーカーに＿＿します。', choices: ['{発注|はっちゅう}', '{納品|のうひん}', '{退勤|たいきん}', '{早退|そうたい}'], answer: '{発注|はっちゅう}' }
        ],
        test: [
          { id: 'L9-s9-t1', type: 'fill', q: '{熱|ねつ}が{出|で}たので、{今日|きょう}は＿＿させていただきます。', choices: ['{早退|そうたい}', '{出勤|しゅっきん}', '{発注|はっちゅう}', '{納品|のうひん}'], answer: '{早退|そうたい}' },
          { id: 'L9-s9-t2', type: 'fill', q: '{倉庫|そうこ}に＿＿がないので、すぐにはお{送|おく}りできません。', choices: ['{在庫|ざいこ}', '{残業|ざんぎょう}', '{担当|たんとう}', '{締|し}め{切|き}り'], answer: '{在庫|ざいこ}' },
          { id: 'L9-s9-t3', type: 'choice', q: '「{有給休暇|ゆうきゅうきゅうか}」の{意味|いみ}は？', choices: ['{給料|きゅうりょう}が{出|で}る{休|やす}み', '{給料|きゅうりょう}が{出|で}ない{休|やす}み', '{仕事|しごと}の{後|あと}の{自由|じゆう}な{時間|じかん}', '{昼休|ひるやす}み'], answer: '{給料|きゅうりょう}が{出|で}る{休|やす}み' },
          { id: 'L9-s9-t4', type: 'fill', q: '{報告書|ほうこくしょ}の＿＿は{金曜日|きんようび}の17{時|じ}です。{遅|おく}れないでください。', choices: ['{締|し}め{切|き}り', '{在庫|ざいこ}', '{退勤|たいきん}', '{発注|はっちゅう}'], answer: '{締|し}め{切|き}り' },
          { id: 'L9-s9-t5', type: 'choice', q: '「納品」の{読|よ}み{方|かた}は？', choices: ['のうひん', 'なっぴん', 'のうしな', 'おさめひん'], answer: 'のうひん' },
          { id: 'L9-s9-t6', type: 'fill', q: '{今月|こんげつ}は{仕事|しごと}が{多|おお}くて、{毎日|まいにち}2{時間|じかん}＿＿しています。', choices: ['{残業|ざんぎょう}', '{早退|そうたい}', '{有給|ゆうきゅう}', '{在庫|ざいこ}'], answer: '{残業|ざんぎょう}' },
          { id: 'L9-s9-t7', type: 'fill', q: 'この{件|けん}についてのご{質問|しつもん}は、＿＿の{鈴木|すずき}までお{願|ねが}いします。', choices: ['{担当|たんとう}', '{納品|のうひん}', '{出勤|しゅっきん}', '{退勤|たいきん}'], answer: '{担当|たんとう}' }
        ]
      }
    ]
  });
})();
