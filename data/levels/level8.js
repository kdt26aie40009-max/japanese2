/** レベル8：生活で読む日本語（案内・お知らせ・書類を読む） */
(function () {
  // 何問かで使う「お知らせ」の文章
  const P = {
    train: '【3{番線|ばんせん}】{快速|かいそく}　{青葉台|あおばだい}{行|ゆ}き　10:15{発|はつ}',
    trainStop: '【お{知|し}らせ】{台風|たいふう}の{影響|えいきょう}で、{緑|みどり}{線|せん}は{全線|ぜんせん}で{運転|うんてん}を{見合|みあ}わせています。{再開|さいかい}の{時間|じかん}は{未定|みてい}です。{現在|げんざい}、{振替輸送|ふりかえゆそう}を{行|おこな}っています。{他|ほか}の{線|せん}をご{利用|りよう}ください。',
    trainLate: '{急行|きゅうこう}　{本町|ほんまち}{行|ゆ}き　8:42{発|はつ}　5{番線|ばんせん}　（{約|やく}10{分|ぷん}{遅|おく}れ）',
    gomi: '【ゴミの{出|だ}し{方|かた}】{燃|も}えるごみ（{生|なま}ごみなど）：{月|げつ}・{木|もく}　／　{燃|も}えないごみ：{第|だい}2・{第|だい}4{水曜日|すいようび}　／　{資源|しげん}ごみ（{缶|かん}・びん・ペットボトル）：{金曜日|きんようび}　※{収集日|しゅうしゅうび}の{朝|あさ}8{時|じ}までに、{市|し}の{指定|してい}の{袋|ふくろ}に{入|い}れて{出|だ}してください。{前|まえ}の{日|ひ}の{夜|よる}に{出|だ}さないでください。',
    sodai: '【{粗大|そだい}ごみについて】{家具|かぐ}や{自転車|じてんしゃ}など{大|おお}きいごみは、ふつうの{収集日|しゅうしゅうび}には{出|だ}せません。{粗大|そだい}ごみ{受付|うけつけ}センターに{電話|でんわ}で{申|もう}し{込|こ}んでください（{有料|ゆうりょう}）。',
    atm: 'ATMご{利用|りよう}{手数料|てすうりょう}　{平日|へいじつ}8:45〜18:00　0{円|えん}　／　それ{以外|いがい}の{時間|じかん}・{土日祝日|どにちしゅくじつ}　110{円|えん}',
    fuzai: 'ご{不在連絡票|ふざいれんらくひょう}　{山本|やまもと}{様|さま}　お{荷物|にもつ}をお{届|とど}けにまいりましたが、ご{不在|ふざい}でした。{保管期限|ほかんきげん}：6{月|がつ}12{日|にち}まで。{再配達|さいはいたつ}をご{希望|きぼう}の{方|かた}は、インターネットかお{電話|でんわ}でお{申|もう}し{込|こ}みください。{期限|きげん}を{過|す}ぎると、{差出人|さしだしにん}にお{返|かえ}しします。',
    kusuri: '【{飲|の}み{薬|ぐすり}】リン{様|さま}　{1日|いちにち}3{回|かい}　{毎食後|まいしょくご}　1{回|かい}2{錠|じょう}　5{日分|にちぶん}　※{眠|ねむ}くなることがあります。{飲|の}んだ{後|あと}は{車|くるま}の{運転|うんてん}をしないでください。',
    monshin: '【{問診票|もんしんひょう}】①どうしましたか。□{熱|ねつ}　□せき　□{頭痛|ずつう}　□{腹痛|ふくつう}　□その{他|た}（　　）　②いつからですか。（　　）　③{薬|くすり}や{食|た}べ{物|もの}のアレルギーはありますか。□ある（　　）□ない　④{今|いま}、{飲|の}んでいる{薬|くすり}はありますか。□ある　□ない',
    job: '【スタッフ{募集|ぼしゅう}】{弁当|べんとう}{工場|こうじょう}での{盛|も}り{付|つ}け　{時給|じきゅう}1,150{円|えん}（22{時|じ}{以降|いこう}は1,438{円|えん}）　{交通費支給|こうつうひしきゅう}　{勤務時間|きんむじかん}：①8:00〜13:00　②18:00〜23:00　{週|しゅう}{3日|みっか}{以上|いじょう}、{1日|いちにち}4{時間|じかん}からOK　{未経験者歓迎|みけいけんしゃかんげい}　{日本語|にほんご}：{日常会話|にちじょうかいわ}レベル　{応募|おうぼ}：まずはお{電話|でんわ}ください（000-0000-0000）。{面接|めんせつ}のときに{履歴書|りれきしょ}と{在留|ざいりゅう}カードをお{持|も}ちください。',
    juminhyo: '【{住民票|じゅうみんひょう}の{写|うつ}しの{請求|せいきゅう}】{受付|うけつけ}：{市民課|しみんか}2{番|ばん}{窓口|まどぐち}　{平日|へいじつ}8:30〜17:15　{手数料|てすうりょう}：1{通|つう}300{円|えん}　{必要|ひつよう}なもの：{本人確認書類|ほんにんかくにんしょるい}（{在留|ざいりゅう}カード・マイナンバーカードなど）　※{代理人|だいりにん}が{請求|せいきゅう}するときは、{委任状|いにんじょう}が{必要|ひつよう}です。　※コンビニでも{取|と}れます（マイナンバーカードが{必要|ひつよう}です）。',
    tenki: '{明日|あした}の{天気|てんき}：くもりのち{雨|あめ}　{最高気温|さいこうきおん}18℃　{最低気温|さいていきおん}11℃　{降水確率|こうすいかくりつ}：{午前|ごぜん}30％　{午後|ごご}80％　※{夜|よる}は{風|かぜ}が{強|つよ}くなるでしょう。',
    hinan: '【{避難情報|ひなんじょうほう}】{台風|たいふう}10{号|ごう}が{近|ちか}づいているため、{川沿|かわぞ}いの{地域|ちいき}に{避難指示|ひなんしじ}を{出|だ}しました。{危険|きけん}な{場所|ばしょ}にいる{人|ひと}は、{全員|ぜんいん}{避難|ひなん}してください。{避難所|ひなんじょ}：{緑|みどり}{小学校|しょうがっこう}{体育館|たいいくかん}。{外|そと}に{出|で}るのが{危|あぶ}ないときは、{家|いえ}の2{階|かい}{以上|いじょう}の{高|たか}いところに{移動|いどう}してください。',
    jishin: '【{地震情報|じしんじょうほう}】{午前|ごぜん}10{時|じ}5{分|ふん}ごろ、{地震|じしん}がありました。{震度|しんど}4：{青葉市|あおばし}　この{地震|じしん}による{津波|つなみ}の{心配|しんぱい}はありません。',
    heya: '【{物件情報|ぶっけんじょうほう}】1K・{駅|えき}から{徒歩|とほ}{8分|はっぷん}　{家賃|やちん}：52,000{円|えん}　{管理費|かんりひ}：3,000{円|えん}／{月|つき}　{敷金|しききん}：1か{月|げつ}　{礼金|れいきん}：なし　{契約期間|けいやくきかん}：2{年|ねん}（{更新料|こうしんりょう}：{家賃|やちん}の1か{月分|げつぶん}）　ペット{不可|ふか}・{楽器|がっき}{不可|ふか}',
    rule: '【{入居者|にゅうきょしゃ}の{皆様|みなさま}へ】・{夜|よる}10{時|じ}{以降|いこう}は、{大|おお}きな{音|おと}を{出|だ}さないでください。・ベランダでのたばこは{禁止|きんし}です。・{廊下|ろうか}に{自転車|じてんしゃ}や{荷物|にもつ}を{置|お}かないでください。・{退去|たいきょ}する{場合|ばあい}は、1か{月前|げつまえ}までに{管理会社|かんりがいしゃ}に{連絡|れんらく}してください。',
    seiso: '【{回覧|かいらん}】{町内|ちょうない}{一斉清掃|いっせいせいそう}のお{知|し}らせ　{日時|にちじ}：5{月|がつ}19{日|にち}（{日|にち}）{午前|ごぜん}8{時|じ}〜9{時|じ}　{集合|しゅうごう}：{東|ひがし}{公園|こうえん}　{持|も}ち{物|もの}：{軍手|ぐんて}・ごみ{袋|ぶくろ}　※{雨天中止|うてんちゅうし}　※{読|よ}んだら{次|つぎ}の{家|いえ}に{回|まわ}してください。　{東町|ひがしまち}{町内会|ちょうないかい}',
    ensoku: '{保護者|ほごしゃ}の{皆様|みなさま}へ　{遠足|えんそく}のお{知|し}らせ　{日時|にちじ}：10{月|がつ}{8日|ようか}（{水|すい}）　{行|い}き{先|さき}：{森|もり}の{動物園|どうぶつえん}　{持|も}ち{物|もの}：お{弁当|べんとう}・{水筒|すいとう}・{雨具|あまぐ}　{参加費|さんかひ}：800{円|えん}（10{月|がつ}{1日|ついたち}までに{封筒|ふうとう}に{入|い}れて{担任|たんにん}に{提出|ていしゅつ}してください）　※{雨|あめ}の{場合|ばあい}は{学校|がっこう}で{授業|じゅぎょう}をします。その{場合|ばあい}も、お{弁当|べんとう}は{必要|ひつよう}です。',
    mendan: '{個人面談|こじんめんだん}の{日程|にってい}について　{希望|きぼう}する{日|ひ}に○をつけて、6{月|がつ}{20日|はつか}までにお{子|こ}さんに{持|も}たせてください。　□6{月|がつ}25{日|にち}（{火|か}）　□6{月|がつ}26{日|にち}（{水|すい}）　□6{月|がつ}27{日|にち}（{木|もく}）'
  };

  IJC.registerLevel({
    id: 'L8',
    order: 8,
    jlpt: 'N3',
    title: '{生活|せいかつ}で{読|よ}む{日本語|にほんご}',
    description: '{駅|えき}の{案内|あんない}やお{知|し}らせ、{書類|しょるい}など、{生活|せいかつ}の{中|なか}の{日本語|にほんご}を{読|よ}みます。',
    summary: {
      en: 'Read real-life Japanese: station signs, notices, official forms, medical papers, job ads, disaster info, and letters from school or the neighborhood.',
      zh: '阅读生活中的日语：车站指示、通知、政府文件、医院资料、招聘广告、防灾信息，以及学校和町内会的通知。',
      ko: '생활 속 일본어 읽기: 역 안내, 공지, 관공서 서류, 병원 서류, 구인 광고, 방재 정보, 학교·자치회 안내문.',
      vi: 'Đọc tiếng Nhật trong đời sống: biển báo nhà ga, thông báo, giấy tờ hành chính, giấy tờ bệnh viện, tin tuyển dụng, thông tin thiên tai, thông báo của trường và khu phố.',
      ne: 'दैनिक जीवनको जापानी पढ्नुहोस्: स्टेसनका सूचना, सूचना-पाटी, सरकारी फारम, अस्पतालका कागज, जागिर विज्ञापन, विपद् जानकारी, विद्यालय र टोलका सूचना।',
      id: 'Membaca bahasa Jepang sehari-hari: papan stasiun, pengumuman, formulir resmi, kertas rumah sakit, lowongan kerja, info bencana, serta surat dari sekolah dan lingkungan.'
    },
    topics: [
      '{駅|えき}・{電車|でんしゃ}の{案内|あんない}',
      'ゴミ{出|だ}しのルール・お{知|し}らせ',
      '{銀行|ぎんこう}・{郵便局|ゆうびんきょく}・{病院|びょういん}・{役所|やくしょ}の{書類|しょるい}',
      'アルバイトの{求人|きゅうじん}・{部屋|へや}の{契約|けいやく}',
      '{天気予報|てんきよほう}・{防災情報|ぼうさいじょうほう}',
      '{町内会|ちょうないかい}・{学校|がっこう}からのお{知|し}らせ'
    ],
    stages: [
      {
        id: 's1',
        title: '{駅|えき}・{電車|でんしゃ}の{案内|あんない}',
        subtitle: {
          en: 'Station and train signs',
          zh: '车站和电车的指示',
          ko: '역·전철 안내',
          vi: 'Biển báo nhà ga và tàu điện',
          ne: 'स्टेसन र रेलका सूचना',
          id: 'Papan petunjuk stasiun dan kereta'
        },
        intro: [
          {
            text: '{駅|えき}には{案内|あんない}がたくさんあります。まず「{何番線|なんばんせん}」「どこ{行|ゆ}き」「{何時|なんじ}{発|はつ}」を{見|み}ましょう。',
            en: 'Stations have many signs. First check the track number, destination, and departure time.',
            zh: '车站有很多指示。先看"几号站台""开往哪里""几点出发"。',
            ko: '역에는 안내가 많습니다. 먼저 "몇 번 선", "어디행", "몇 시 출발"을 봅시다.',
            vi: 'Nhà ga có nhiều bảng chỉ dẫn. Trước tiên hãy xem số đường ray, nơi đến và giờ khởi hành.',
            ne: 'स्टेसनमा धेरै सूचना हुन्छन्। पहिले प्लेटफर्म नम्बर, गन्तव्य र छुट्ने समय हेर्नुहोस्।',
            id: 'Stasiun punya banyak papan petunjuk. Pertama, lihat nomor jalur, tujuan, dan jam berangkat.'
          },
          {
            text: '{電車|でんしゃ}の{種類|しゅるい}（{各駅停車|かくえきていしゃ}・{快速|かいそく}・{急行|きゅうこう}）によって、{止|と}まる{駅|えき}が{違|ちが}います。',
            en: 'Different train types (local, rapid, express) stop at different stations.',
            zh: '电车种类（各站停车、快速、急行）不同，停的站也不同。',
            ko: '전철 종류(각역정차·쾌속·급행)에 따라 서는 역이 다릅니다.',
            vi: 'Tùy loại tàu (dừng mọi ga, tàu nhanh, tốc hành) mà ga dừng khác nhau.',
            ne: 'रेलको प्रकार (हरेक स्टेसन, र्‍यापिड, एक्सप्रेस) अनुसार रोकिने स्टेसन फरक हुन्छ।',
            id: 'Jenis kereta (lokal, rapid, ekspres) berhenti di stasiun yang berbeda.'
          },
          {
            text: '{事故|じこ}や{遅|おく}れのお{知|し}らせ（{運転見合|うんてんみあ}わせ・{遅延|ちえん}）も{大切|たいせつ}です。',
            en: 'Notices about accidents and delays (service suspended, delay) are also important.',
            zh: '事故和延误的通知（暂停运行、延误）也很重要。',
            ko: '사고나 지연 안내(운행 보류·지연)도 중요합니다.',
            vi: 'Thông báo về sự cố và trễ tàu (tạm ngừng chạy, chậm trễ) cũng quan trọng.',
            ne: 'दुर्घटना र ढिलाइको सूचना (सेवा रोकिएको, ढिलाइ) पनि महत्त्वपूर्ण छ।',
            id: 'Pengumuman kecelakaan dan keterlambatan (operasi dihentikan, terlambat) juga penting.'
          }
        ],
        items: [
          { jp: '〜{番線|ばんせん}', reading: 'bansen', meaning: { en: 'track / platform number', zh: '～号站台', ko: '~번 선 (승강장)', vi: 'đường ray số ~', ne: 'प्लेटफर्म नम्बर', id: 'jalur nomor ~' }, sentence: '3{番線|ばんせん}に{電車|でんしゃ}がまいります。' },
          { jp: '〜{行|ゆ}き', reading: 'yuki', meaning: { en: 'bound for ~', zh: '开往～', ko: '~행', vi: 'đi ~ (điểm đến)', ne: '~ जाने', id: 'tujuan ~' }, sentence: 'この{電車|でんしゃ}は{本町|ほんまち}{行|ゆ}きです。' },
          { jp: '{各駅停車|かくえきていしゃ}', reading: 'kakueki teisha', meaning: { en: 'local train (stops at every station)', zh: '各站停车', ko: '각 역 정차 (완행)', vi: 'tàu dừng mọi ga', ne: 'हरेक स्टेसनमा रोकिने रेल', id: 'kereta lokal (berhenti di semua stasiun)' } },
          { jp: '{快速|かいそく}・{急行|きゅうこう}', reading: 'kaisoku / kyūkō', meaning: { en: 'rapid / express (skips some stations)', zh: '快速／急行（部分站不停）', ko: '쾌속 / 급행 (일부 역 통과)', vi: 'tàu nhanh / tốc hành (bỏ qua một số ga)', ne: 'र्‍यापिड / एक्सप्रेस (केही स्टेसनमा नरोकिने)', id: 'rapid / ekspres (tidak berhenti di beberapa stasiun)' } },
          { jp: '{乗|の}り{換|か}え', reading: 'norikae', meaning: { en: 'transfer (change trains)', zh: '换乘', ko: '환승', vi: 'chuyển tàu', ne: 'रेल फेर्नु', id: 'pindah kereta' } },
          { jp: '{運転見合|うんてんみあ}わせ', reading: 'unten miawase', meaning: { en: 'service suspended', zh: '暂停运行', ko: '운행 보류', vi: 'tạm ngừng chạy', ne: 'सेवा अस्थायी रूपमा रोकिएको', id: 'operasi dihentikan sementara' } },
          { jp: '{遅延|ちえん}', reading: 'chien', meaning: { en: 'delay', zh: '延误', ko: '지연', vi: 'trễ, chậm', ne: 'ढिलाइ', id: 'keterlambatan' } },
          { jp: '{振替輸送|ふりかえゆそう}', reading: 'furikae yusō', meaning: { en: 'alternative transport (another line with the same ticket)', zh: '替代运输（可用同一车票乘坐其他线路）', ko: '대체 수송 (같은 표로 다른 노선 이용)', vi: 'vận chuyển thay thế (đi tuyến khác bằng cùng vé)', ne: 'वैकल्पिक यातायात (एउटै टिकटले अर्को लाइन)', id: 'angkutan pengganti (jalur lain dengan tiket yang sama)' } }
        ],
        practice: [
          { id: 'L8-s1-p1', type: 'choice', passage: P.train, q: 'この{電車|でんしゃ}は{何時|なんじ}に{出|で}ますか。', choices: ['10{時|じ}15{分|ふん}', '3{時|じ}15{分|ふん}', '10{時|じ}5{分|ふん}', '15{時|じ}10{分|ぷん}'], answer: '10{時|じ}15{分|ふん}' },
          { id: 'L8-s1-p2', type: 'choice', passage: P.train, q: 'この{電車|でんしゃ}はどこへ{行|い}きますか。', choices: ['{青葉台|あおばだい}のほう', '{青葉台|あおばだい}と{反対|はんたい}のほう', '3{番|ばん}という{駅|えき}', '{快速|かいそく}という{駅|えき}'], answer: '{青葉台|あおばだい}のほう' },
          { id: 'L8-s1-p3', type: 'fill', q: '{次|つぎ}の{駅|えき}で、{地下鉄|ちかてつ}に＿＿ます。', choices: ['{乗|の}り{換|か}え', '{見合|みあ}わせ', '{遅延|ちえん}し', '{発|はつ}し'], answer: '{乗|の}り{換|か}え' },
          { id: 'L8-s1-p4', type: 'choice', q: '「{各駅停車|かくえきていしゃ}」はどんな{電車|でんしゃ}？', choices: ['すべての{駅|えき}に{止|と}まる', '{大|おお}きい{駅|えき}だけに{止|と}まる', 'どこにも{止|と}まらない', '{夜|よる}だけ{走|はし}る'], answer: 'すべての{駅|えき}に{止|と}まる' }
        ],
        test: [
          { id: 'L8-s1-t1', type: 'choice', passage: P.trainStop, q: '{緑|みどり}{線|せん}は{今|いま}どうなっていますか。', choices: ['{全部|ぜんぶ}{止|と}まっている', '{少|すこ}し{遅|おく}れている', 'いつもどおり{走|はし}っている', '{一部|いちぶ}の{駅|えき}だけ{止|と}まっている'], answer: '{全部|ぜんぶ}{止|と}まっている' },
          { id: 'L8-s1-t2', type: 'choice', passage: P.trainStop, q: 'いつ{動|うご}きますか。', choices: ['まだわからない', '{明日|あした}の{朝|あさ}', '1{時間後|じかんご}', '{今日|きょう}の{夕方|ゆうがた}'], answer: 'まだわからない' },
          { id: 'L8-s1-t3', type: 'choice', passage: P.trainStop, q: '{緑|みどり}{線|せん}の{切符|きっぷ}を{持|も}っている{人|ひと}は、どうすればいいですか。', choices: ['{他|ほか}の{線|せん}を{使|つか}って{行|い}く', '{新|あたら}しい{切符|きっぷ}を{買|か}う', '{駅|えき}で{再開|さいかい}を{待|ま}つしかない', '{家|いえ}に{帰|かえ}らなければならない'], answer: '{他|ほか}の{線|せん}を{使|つか}って{行|い}く' },
          { id: 'L8-s1-t4', type: 'choice', passage: P.trainLate, q: 'この{電車|でんしゃ}は{何時|なんじ}ごろ{出|で}ますか。', choices: ['8{時|じ}52{分|ふん}ごろ', '8{時|じ}32{分|ふん}ごろ', '8{時|じ}42{分|ふん}ちょうど', '10{時|じ}ごろ'], answer: '8{時|じ}52{分|ふん}ごろ' },
          { id: 'L8-s1-t5', type: 'choice', passage: P.trainLate, q: 'この{電車|でんしゃ}に{乗|の}るのは{何番線|なんばんせん}ですか。', choices: ['5{番線|ばんせん}', '8{番線|ばんせん}', '10{番線|ばんせん}', '42{番線|ばんせん}'], answer: '5{番線|ばんせん}' },
          { id: 'L8-s1-t6', type: 'order', q: 'ならべて{駅|えき}のアナウンスを{作|つく}りましょう。', answer: ['まもなく', '2{番線|ばんせん}に', '{電車|でんしゃ}が', 'まいります'], alternatives: [['まもなく', '{電車|でんしゃ}が', '2{番線|ばんせん}に', 'まいります'], ['2{番線|ばんせん}に', 'まもなく', '{電車|でんしゃ}が', 'まいります'], ['2{番線|ばんせん}に', '{電車|でんしゃ}が', 'まもなく', 'まいります'], ['{電車|でんしゃ}が', 'まもなく', '2{番線|ばんせん}に', 'まいります'], ['{電車|でんしゃ}が', '2{番線|ばんせん}に', 'まもなく', 'まいります']] }
        ]
      },
      {
        id: 's2',
        title: 'お{知|し}らせ・{掲示|けいじ}（ゴミ{出|だ}し）',
        subtitle: {
          en: 'Notices: garbage rules',
          zh: '通知与告示：倒垃圾的规则',
          ko: '공지·게시: 쓰레기 배출 규칙',
          vi: 'Thông báo: quy tắc đổ rác',
          ne: 'सूचना: फोहोर फाल्ने नियम',
          id: 'Pengumuman: aturan buang sampah'
        },
        intro: [
          {
            text: '{日本|にほん}では、ゴミを{種類|しゅるい}ごとに{分|わ}けて、{決|き}まった{曜日|ようび}に{出|だ}します。',
            en: 'In Japan, you sort garbage by type and put it out on set days.',
            zh: '在日本，垃圾要分类，并在规定的日子扔。',
            ko: '일본에서는 쓰레기를 종류별로 나누어 정해진 요일에 내놓습니다.',
            vi: 'Ở Nhật, rác được phân loại và bỏ vào ngày quy định.',
            ne: 'जापानमा फोहोरलाई प्रकार अनुसार छुट्याएर तोकिएको दिन फालिन्छ।',
            id: 'Di Jepang, sampah dipilah menurut jenis dan dibuang pada hari yang ditentukan.'
          },
          {
            text: '{掲示|けいじ}では「〜までに」「〜ないでください」「〜こと」など、ルールを{表|あらわ}す{言葉|ことば}に{注意|ちゅうい}しましょう。',
            en: 'On notices, watch for rule words like "by ~", "please don\'t ~", and "~ koto" (you must / must not).',
            zh: '告示中要注意「〜までに」「〜ないでください」「〜こと」等表示规则的词。',
            ko: '게시물에서는 「〜までに」「〜ないでください」「〜こと」 같은 규칙 표현에 주의합시다.',
            vi: 'Trên bảng thông báo, chú ý các từ chỉ quy tắc như 「〜までに」「〜ないでください」「〜こと」.',
            ne: 'सूचनामा 「〜までに」「〜ないでください」「〜こと」 जस्ता नियमका शब्दमा ध्यान दिनुहोस्।',
            id: 'Pada pengumuman, perhatikan kata aturan seperti 「〜までに」「〜ないでください」「〜こと」.'
          }
        ],
        items: [
          { jp: '{燃|も}えるごみ', reading: 'moeru gomi', meaning: { en: 'burnable garbage', zh: '可燃垃圾', ko: '타는 쓰레기', vi: 'rác cháy được', ne: 'जल्ने फोहोर', id: 'sampah yang bisa dibakar' }, note: '{生|なま}ごみ・{紙|かみ}くずなど' },
          { jp: '{燃|も}えないごみ', reading: 'moenai gomi', meaning: { en: 'non-burnable garbage', zh: '不可燃垃圾', ko: '타지 않는 쓰레기', vi: 'rác không cháy được', ne: 'नजल्ने फोहोर', id: 'sampah yang tidak bisa dibakar' }, note: 'ガラス・{金属|きんぞく}など' },
          { jp: '{資源|しげん}ごみ', reading: 'shigen gomi', meaning: { en: 'recyclables', zh: '资源垃圾（可回收物）', ko: '재활용 쓰레기', vi: 'rác tái chế', ne: 'पुनःप्रयोग हुने फोहोर', id: 'sampah daur ulang' }, note: '{缶|かん}・びん・ペットボトル・{古紙|こし}など' },
          { jp: '{粗大|そだい}ごみ', reading: 'sodai gomi', meaning: { en: 'oversized garbage (furniture etc.)', zh: '大件垃圾', ko: '대형 쓰레기', vi: 'rác cỡ lớn', ne: 'ठूला फोहोर (फर्निचर आदि)', id: 'sampah besar (perabot dll.)' }, note: '{前|まえ}もって{申|もう}し{込|こ}みが{必要|ひつよう}なことが{多|おお}いです。' },
          { jp: '{収集日|しゅうしゅうび}', reading: 'shūshūbi', meaning: { en: 'collection day', zh: '收集日', ko: '수거일', vi: 'ngày thu gom', ne: 'संकलन दिन', id: 'hari pengambilan sampah' } },
          { jp: '{朝|あさ}8{時|じ}までに{出|だ}してください', reading: 'asa hachiji made ni dashite kudasai', meaning: { en: 'please put it out by 8 a.m.', zh: '请在早上8点前扔', ko: '아침 8시까지 내놓아 주세요', vi: 'hãy bỏ rác trước 8 giờ sáng', ne: 'बिहान ८ बजेभित्र राख्नुहोस्', id: 'harap dibuang sebelum jam 8 pagi' } },
          { jp: '{前|まえ}の{日|ひ}の{夜|よる}に{出|だ}さないこと', reading: 'mae no hi no yoru ni dasanai koto', meaning: { en: 'do not put it out the night before', zh: '不要在前一天晚上扔', ko: '전날 밤에 내놓지 말 것', vi: 'không được bỏ vào tối hôm trước', ne: 'अघिल्लो रात नराख्नु', id: 'jangan dibuang malam sebelumnya' }, note: '「〜こと」は{規則|きそく}を{表|あらわ}します。' },
          { jp: '{指定|してい}の{袋|ふくろ}', reading: 'shitei no fukuro', meaning: { en: 'designated garbage bag', zh: '指定的垃圾袋', ko: '지정 봉투', vi: 'túi rác quy định', ne: 'तोकिएको झोला', id: 'kantong sampah resmi' } }
        ],
        practice: [
          { id: 'L8-s2-p1', type: 'choice', passage: P.gomi, q: '{燃|も}えるごみは{何曜日|なんようび}に{出|だ}しますか。', choices: ['{月曜日|げつようび}と{木曜日|もくようび}', '{水曜日|すいようび}', '{金曜日|きんようび}', '{毎日|まいにち}'], answer: '{月曜日|げつようび}と{木曜日|もくようび}' },
          { id: 'L8-s2-p2', type: 'choice', passage: P.gomi, q: 'ペットボトルはいつ{出|だ}しますか。', choices: ['{金曜日|きんようび}', '{月曜日|げつようび}', '{第|だい}2{水曜日|すいようび}', '{木曜日|もくようび}'], answer: '{金曜日|きんようび}' },
          { id: 'L8-s2-p3', type: 'picture', image: '🥫', imageLabel: 'can', q: 'これは{何|なん}のごみですか。', choices: ['{資源|しげん}ごみ', '{燃|も}えるごみ', '{粗大|そだい}ごみ', '{生|なま}ごみ'], answer: '{資源|しげん}ごみ' },
          { id: 'L8-s2-p4', type: 'fill', passage: P.gomi, q: 'ゴミは{朝|あさ}8{時|じ}＿＿{出|だ}してください。', choices: ['までに', 'まで', 'しか', 'より'], answer: 'までに' }
        ],
        test: [
          { id: 'L8-s2-t1', type: 'choice', passage: P.gomi, q: '{燃|も}えないごみを{出|だ}せる{日|ひ}は、1か{月|げつ}に{何回|なんかい}ありますか。', choices: ['2{回|かい}', '1{回|かい}', '4{回|かい}', '8{回|かい}'], answer: '2{回|かい}' },
          { id: 'L8-s2-t2', type: 'choice', passage: P.gomi, q: 'してはいけないことは？', choices: ['{前|まえ}の{日|ひ}の{夜|よる}にゴミを{出|だ}す', '{朝|あさ}7{時|じ}にゴミを{出|だ}す', '{指定|してい}の{袋|ふくろ}を{使|つか}う', '{金曜日|きんようび}に{缶|かん}を{出|だ}す'], answer: '{前|まえ}の{日|ひ}の{夜|よる}にゴミを{出|だ}す' },
          { id: 'L8-s2-t3', type: 'choice', passage: P.gomi, q: '{木曜日|もくようび}の{朝|あさ}に{出|だ}せるものは？', choices: ['{生|なま}ごみ', 'ガラスのコップ', '{空|あ}き{缶|かん}', '{古|ふる}いソファ'], answer: '{生|なま}ごみ' },
          { id: 'L8-s2-t4', type: 'choice', passage: P.sodai, q: '{古|ふる}い{机|つくえ}を{捨|す}てたいです。どうしますか。', choices: ['センターに{電話|でんわ}して{申|もう}し{込|こ}む', '{燃|も}えるごみの{日|ひ}に{出|だ}す', '{夜|よる}、{外|そと}に{置|お}いておく', '{資源|しげん}ごみの{日|ひ}に{出|だ}す'], answer: 'センターに{電話|でんわ}して{申|もう}し{込|こ}む' },
          { id: 'L8-s2-t5', type: 'choice', passage: P.sodai, q: '{粗大|そだい}ごみを{出|だ}すとき、お{金|かね}はかかりますか。', choices: ['かかる', 'かからない', '{自転車|じてんしゃ}だけかかる', '{家具|かぐ}だけかかる'], answer: 'かかる' },
          { id: 'L8-s2-t6', type: 'fill', passage: P.gomi, q: '{生|なま}ごみは＿＿ごみの{日|ひ}に{出|だ}します。', choices: ['{燃|も}える', '{燃|も}えない', '{資源|しげん}', '{粗大|そだい}'], answer: '{燃|も}える' }
        ]
      },
      {
        id: 's3',
        title: '{銀行|ぎんこう}・{郵便局|ゆうびんきょく}',
        subtitle: {
          en: 'Bank and post office',
          zh: '银行和邮局',
          ko: '은행·우체국',
          vi: 'Ngân hàng và bưu điện',
          ne: 'बैंक र हुलाक',
          id: 'Bank dan kantor pos'
        },
        intro: [
          {
            text: '{銀行|ぎんこう}のATMや{窓口|まどぐち}では、「お{引|ひ}き{出|だ}し」「お{預|あず}け{入|い}れ」「お{振込|ふりこみ}」などの{言葉|ことば}が{出|で}てきます。',
            en: 'At bank ATMs and counters you see words like withdrawal, deposit, and transfer.',
            zh: '在银行ATM和窗口会看到"取款""存款""汇款"等词。',
            ko: '은행 ATM이나 창구에서는 "출금", "입금", "송금" 같은 말이 나옵니다.',
            vi: 'Ở ATM và quầy ngân hàng có các từ như rút tiền, gửi tiền, chuyển khoản.',
            ne: 'बैंकको ATM र काउन्टरमा "पैसा निकाल्ने", "जम्मा गर्ने", "ट्रान्सफर" जस्ता शब्द आउँछन्।',
            id: 'Di ATM dan loket bank ada kata seperti penarikan, setoran, dan transfer.'
          },
          {
            text: '{郵便局|ゆうびんきょく}では{荷物|にもつ}を{送|おく}ります。{家|いえ}にいなかったときは、{不在票|ふざいひょう}を{見|み}て{再配達|さいはいたつ}を{頼|たの}みます。',
            en: 'You send packages at the post office. If you missed a delivery, use the notice to request redelivery.',
            zh: '在邮局寄包裹。不在家时，看未投递通知单申请再次投递。',
            ko: '우체국에서 짐을 보냅니다. 집에 없었을 때는 부재 통지표를 보고 재배달을 요청합니다.',
            vi: 'Ở bưu điện bạn gửi hàng. Khi vắng nhà, xem phiếu báo vắng nhà để yêu cầu giao lại.',
            ne: 'हुलाकबाट सामान पठाइन्छ। घरमा नभएको बेला आएको सूचना हेरेर फेरि डेलिभरी माग्नुहोस्।',
            id: 'Di kantor pos Anda mengirim paket. Jika tidak di rumah, minta antar ulang lewat kartu pemberitahuan.'
          }
        ],
        items: [
          { jp: 'お{引|ひ}き{出|だ}し', reading: 'ohikidashi', meaning: { en: 'withdrawal', zh: '取款', ko: '출금', vi: 'rút tiền', ne: 'पैसा निकाल्ने', id: 'penarikan' } },
          { jp: 'お{預|あず}け{入|い}れ', reading: 'oazukeire', meaning: { en: 'deposit', zh: '存款', ko: '입금', vi: 'gửi tiền', ne: 'पैसा जम्मा', id: 'setoran' } },
          { jp: 'お{振込|ふりこみ}', reading: 'ofurikomi', meaning: { en: 'bank transfer', zh: '汇款、转账', ko: '송금 (계좌 이체)', vi: 'chuyển khoản', ne: 'बैंक ट्रान्सफर', id: 'transfer' } },
          { jp: '{暗証番号|あんしょうばんごう}', reading: 'anshō bangō', meaning: { en: 'PIN number', zh: '密码', ko: '비밀번호', vi: 'mã PIN', ne: 'पिन नम्बर', id: 'nomor PIN' } },
          { jp: '{通帳|つうちょう}', reading: 'tsūchō', meaning: { en: 'bankbook', zh: '存折', ko: '통장', vi: 'sổ ngân hàng', ne: 'बैंक पासबुक', id: 'buku tabungan' } },
          { jp: '{手数料|てすうりょう}', reading: 'tesūryō', meaning: { en: 'fee / service charge', zh: '手续费', ko: '수수료', vi: 'phí dịch vụ', ne: 'सेवा शुल्क', id: 'biaya administrasi' } },
          { jp: '{不在票|ふざいひょう}', reading: 'fuzaihyō', meaning: { en: 'missed-delivery notice', zh: '未投递通知单', ko: '부재 통지표', vi: 'phiếu báo vắng nhà', ne: 'घरमा नहुँदा छोडिने सूचना', id: 'kartu pemberitahuan tidak di rumah' } },
          { jp: '{再配達|さいはいたつ}', reading: 'saihaitatsu', meaning: { en: 'redelivery', zh: '再次投递', ko: '재배달', vi: 'giao lại', ne: 'फेरि डेलिभरी', id: 'pengantaran ulang' } }
        ],
        practice: [
          { id: 'L8-s3-p1', type: 'choice', q: 'ATMでお{金|かね}を{出|だ}したいです。どのボタンを{押|お}しますか。', choices: ['お{引|ひ}き{出|だ}し', 'お{預|あず}け{入|い}れ', 'お{振込|ふりこみ}', '{通帳|つうちょう}{記入|きにゅう}'], answer: 'お{引|ひ}き{出|だ}し' },
          { id: 'L8-s3-p2', type: 'fill', q: 'カードを{入|い}れて、4けたの＿＿を{押|お}してください。', choices: ['{暗証番号|あんしょうばんごう}', '{通帳|つうちょう}', '{手数料|てすうりょう}', '{不在票|ふざいひょう}'], answer: '{暗証番号|あんしょうばんごう}' },
          { id: 'L8-s3-p3', type: 'choice', passage: P.atm, q: '{平日|へいじつ}の{午後|ごご}3{時|じ}に{使|つか}うと、{手数料|てすうりょう}はいくらですか。', choices: ['0{円|えん}', '110{円|えん}', '220{円|えん}', '845{円|えん}'], answer: '0{円|えん}' }
        ],
        test: [
          { id: 'L8-s3-t1', type: 'choice', passage: P.atm, q: '{日曜日|にちようび}の{朝|あさ}10{時|じ}に{使|つか}うと、{手数料|てすうりょう}はいくらですか。', choices: ['110{円|えん}', '0{円|えん}', '10{円|えん}', '{使|つか}えない'], answer: '110{円|えん}' },
          { id: 'L8-s3-t2', type: 'choice', passage: P.atm, q: '（{火曜日|かようび}と{水曜日|すいようび}は{祝日|しゅくじつ}ではありません。）{手数料|てすうりょう}がかからないのはいつですか。', choices: ['{水曜日|すいようび}の{午前|ごぜん}9{時|じ}', '{火曜日|かようび}の{午後|ごご}7{時|じ}', '{土曜日|どようび}の{午後|ごご}1{時|じ}', '{祝日|しゅくじつ}の{午前|ごぜん}10{時|じ}'], answer: '{水曜日|すいようび}の{午前|ごぜん}9{時|じ}' },
          { id: 'L8-s3-t3', type: 'choice', passage: P.fuzai, q: 'これは{何|なん}のお{知|し}らせですか。', choices: ['{荷物|にもつ}を{届|とど}けに{来|き}たが、{留守|るす}だった', '{荷物|にもつ}を{送|おく}ってください', '{郵便局|ゆうびんきょく}が{休|やす}みになる', '{荷物|にもつ}がこわれた'], answer: '{荷物|にもつ}を{届|とど}けに{来|き}たが、{留守|るす}だった' },
          { id: 'L8-s3-t4', type: 'choice', passage: P.fuzai, q: '{再配達|さいはいたつ}を{頼|たの}むには、どうしますか。', choices: ['インターネットか{電話|でんわ}で{申|もう}し{込|こ}む', '{郵便局|ゆうびんきょく}に{手紙|てがみ}を{書|か}く', '{何|なに}もしなくていい', '{差出人|さしだしにん}に{電話|でんわ}する'], answer: 'インターネットか{電話|でんわ}で{申|もう}し{込|こ}む' },
          { id: 'L8-s3-t5', type: 'choice', passage: P.fuzai, q: '6{月|がつ}12{日|にち}までに{申|もう}し{込|こ}まないと、どうなりますか。', choices: ['{荷物|にもつ}が{送|おく}った{人|ひと}に{戻|もど}る', '{荷物|にもつ}が{捨|す}てられる', 'お{金|かね}がかかる', 'もう{一度|いちど}{自動|じどう}で{届|とど}く'], answer: '{荷物|にもつ}が{送|おく}った{人|ひと}に{戻|もど}る' },
          { id: 'L8-s3-t6', type: 'fill', q: '{家賃|やちん}を{大家|おおや}さんの{口座|こうざ}に＿＿。', choices: ['{振|ふ}り{込|こ}みます', '{引|ひ}き{出|だ}します', '{預|あず}かります', '{再配達|さいはいたつ}します'], answer: '{振|ふ}り{込|こ}みます' }
        ]
      },
      {
        id: 's4',
        title: '{病院|びょういん}の{問診票|もんしんひょう}・{薬|くすり}の{説明|せつめい}',
        subtitle: {
          en: 'Medical questionnaires and medicine instructions',
          zh: '医院问诊表和药品说明',
          ko: '병원 문진표·약 설명',
          vi: 'Phiếu khám bệnh và hướng dẫn dùng thuốc',
          ne: 'अस्पतालको प्रश्नावली र औषधिको निर्देशन',
          id: 'Kuesioner medis dan petunjuk obat'
        },
        intro: [
          {
            text: '{病院|びょういん}では、{最初|さいしょ}に{問診票|もんしんひょう}を{書|か}きます。{症状|しょうじょう}やアレルギーなどに{答|こた}えます。',
            en: 'At a hospital, you first fill in a medical questionnaire about symptoms, allergies, etc.',
            zh: '在医院先填写问诊表，回答症状和过敏等问题。',
            ko: '병원에서는 먼저 문진표를 씁니다. 증상이나 알레르기 등에 답합니다.',
            vi: 'Ở bệnh viện, đầu tiên bạn điền phiếu hỏi bệnh: triệu chứng, dị ứng, v.v.',
            ne: 'अस्पतालमा पहिले प्रश्नावली भरिन्छ: लक्षण, एलर्जी आदि।',
            id: 'Di rumah sakit, pertama isi kuesioner medis tentang gejala, alergi, dll.'
          },
          {
            text: '{薬|くすり}の{袋|ふくろ}には、{飲|の}む{時|とき}（{食前|しょくぜん}・{食後|しょくご}・{食間|しょっかん}）と{量|りょう}が{書|か}いてあります。',
            en: 'The medicine bag shows when to take it (before, after, or between meals) and how much.',
            zh: '药袋上写着服用时间（饭前、饭后、两餐之间）和用量。',
            ko: '약 봉투에는 먹는 때(식전·식후·식간)와 양이 적혀 있습니다.',
            vi: 'Trên túi thuốc có ghi thời điểm uống (trước, sau, giữa bữa ăn) và liều lượng.',
            ne: 'औषधिको खोलमा खाने समय (खाना अघि, पछि, बीचमा) र मात्रा लेखिएको हुन्छ।',
            id: 'Di kantong obat tertulis waktu minum (sebelum, sesudah, di antara makan) dan dosisnya.'
          },
          {
            text: '「{食間|しょっかん}」は{食事|しょくじ}の{途中|とちゅう}ではありません。{食事|しょくじ}と{食事|しょくじ}の{間|あいだ}（{食後|しょくご}2{時間|じかん}ぐらい）です。',
            en: '"Shokkan" does not mean during a meal; it means between meals (about 2 hours after eating).',
            zh: '「食間」不是吃饭中途，而是两餐之间（饭后约2小时）。',
            ko: '「식간」은 식사 도중이 아니라 식사와 식사 사이(식후 2시간쯤)입니다.',
            vi: '「食間」 không phải đang ăn, mà là giữa hai bữa (khoảng 2 tiếng sau khi ăn).',
            ne: '「食間」 भनेको खाँदै गर्दा होइन, दुई खानाबीच (खाएको करिब २ घण्टापछि) हो।',
            id: '「食間」 bukan saat makan, tetapi di antara waktu makan (sekitar 2 jam setelah makan).'
          }
        ],
        items: [
          { jp: '{問診票|もんしんひょう}', reading: 'monshinhyō', meaning: { en: 'medical questionnaire', zh: '问诊表', ko: '문진표', vi: 'phiếu hỏi bệnh', ne: 'स्वास्थ्य प्रश्नावली', id: 'kuesioner medis' } },
          { jp: '{症状|しょうじょう}', reading: 'shōjō', meaning: { en: 'symptoms', zh: '症状', ko: '증상', vi: 'triệu chứng', ne: 'लक्षण', id: 'gejala' } },
          { jp: 'アレルギー', reading: 'arerugī', meaning: { en: 'allergy', zh: '过敏', ko: '알레르기', vi: 'dị ứng', ne: 'एलर्जी', id: 'alergi' } },
          { jp: '{保険証|ほけんしょう}', reading: 'hokenshō', meaning: { en: 'health insurance card', zh: '保险证', ko: '건강보험증', vi: 'thẻ bảo hiểm y tế', ne: 'स्वास्थ्य बीमा कार्ड', id: 'kartu asuransi kesehatan' } },
          { jp: '{食前|しょくぜん}', reading: 'shokuzen', meaning: { en: 'before meals', zh: '饭前', ko: '식전', vi: 'trước bữa ăn', ne: 'खाना अघि', id: 'sebelum makan' } },
          { jp: '{食後|しょくご}', reading: 'shokugo', meaning: { en: 'after meals', zh: '饭后', ko: '식후', vi: 'sau bữa ăn', ne: 'खाना खाएपछि', id: 'sesudah makan' } },
          { jp: '{食間|しょっかん}', reading: 'shokkan', meaning: { en: 'between meals', zh: '两餐之间', ko: '식간 (식사와 식사 사이)', vi: 'giữa các bữa ăn', ne: 'दुई खानाबीच', id: 'di antara waktu makan' } },
          { jp: '{1日|いちにち}3{回|かい}', reading: 'ichinichi sankai', meaning: { en: 'three times a day', zh: '一天三次', ko: '하루 세 번', vi: 'ngày 3 lần', ne: 'दिनको ३ पटक', id: 'tiga kali sehari' } },
          { jp: '{副作用|ふくさよう}', reading: 'fukusayō', meaning: { en: 'side effect', zh: '副作用', ko: '부작용', vi: 'tác dụng phụ', ne: 'औषधिको नराम्रो असर', id: 'efek samping' } },
          { jp: '{眠|ねむ}くなることがあります', reading: 'nemuku naru koto ga arimasu', meaning: { en: 'may cause drowsiness', zh: '可能会犯困', ko: '졸릴 수 있습니다', vi: 'có thể gây buồn ngủ', ne: 'निद्रा लाग्न सक्छ', id: 'dapat menyebabkan kantuk' } }
        ],
        practice: [
          { id: 'L8-s4-p1', type: 'choice', passage: P.kusuri, q: '1{回|かい}に{何錠|なんじょう}{飲|の}みますか。', choices: ['2{錠|じょう}', '3{錠|じょう}', '5{錠|じょう}', '1{錠|じょう}'], answer: '2{錠|じょう}' },
          { id: 'L8-s4-p2', type: 'choice', passage: P.kusuri, q: 'いつ{飲|の}みますか。', choices: ['{朝|あさ}・{昼|ひる}・{晩|ばん}ご{飯|はん}の{後|あと}', '{寝|ね}る{前|まえ}だけ', 'ご{飯|はん}を{食|た}べる{前|まえ}', '{痛|いた}いときだけ'], answer: '{朝|あさ}・{昼|ひる}・{晩|ばん}ご{飯|はん}の{後|あと}' },
          { id: 'L8-s4-p3', type: 'fill', q: '{食事|しょくじ}の30{分前|ぷんまえ}に{飲|の}む{薬|くすり}は「＿＿」です。', choices: ['{食前|しょくぜん}', '{食後|しょくご}', '{食間|しょっかん}', '{毎食後|まいしょくご}'], answer: '{食前|しょくぜん}' }
        ],
        test: [
          { id: 'L8-s4-t1', type: 'choice', passage: P.kusuri, q: 'この{薬|くすり}を{飲|の}んだ{後|あと}、してはいけないことは？', choices: ['{車|くるま}を{運転|うんてん}する', '{寝|ね}る', 'ご{飯|はん}を{食|た}べる', '{水|みず}を{飲|の}む'], answer: '{車|くるま}を{運転|うんてん}する' },
          { id: 'L8-s4-t2', type: 'choice', passage: P.kusuri, q: '{薬|くすり}は{全部|ぜんぶ}で{何錠|なんじょう}ありますか。', choices: ['30{錠|じょう}', '15{錠|じょう}', '10{錠|じょう}', '6{錠|じょう}'], answer: '30{錠|じょう}', explain: '1{回|かい}2{錠|じょう}×{1日|いちにち}3{回|かい}×{5日|いつか}＝30{錠|じょう}です。',
            explainTranslations: {
              en: "The label gives 2 tablets × 3 times a day × 5 days = 30 tablets.",
              zh: "按标签计算，2片 × 每天3次 × 5天＝30片。",
              ko: "표시된 수량은 2정 × 하루 3회 × 5일 = 30정이에요.",
              vi: "Theo nhãn, 2 viên × 3 lần mỗi ngày × 5 ngày = 30 viên.",
              ne: "लेबलअनुसार २ चक्की × दिनमा ३ पटक × ५ दिन = ३० चक्की।",
              id: "Sesuai label, 2 tablet × 3 kali sehari × 5 hari = 30 tablet."
            } },
          { id: 'L8-s4-t3', type: 'choice', passage: P.monshin, q: 'おなかが{痛|いた}いとき、①でどれにチェックしますか。', choices: ['{腹痛|ふくつう}', '{頭痛|ずつう}', '{熱|ねつ}', 'せき'], answer: '{腹痛|ふくつう}' },
          { id: 'L8-s4-t4', type: 'choice', passage: P.monshin, q: 'えびを{食|た}べると、{体|からだ}がかゆくなります。どこに{書|か}きますか。', choices: ['③のアレルギー', '②のいつから', '④の{飲|の}んでいる{薬|くすり}', '①の{熱|ねつ}'], answer: '③のアレルギー' },
          { id: 'L8-s4-t5', type: 'fill', q: '「{食間|しょっかん}」の{薬|くすり}は、＿＿に{飲|の}みます。', choices: ['{食事|しょくじ}の2{時間|じかん}ぐらい{後|あと}', '{食事|しょくじ}をしながら', '{食事|しょくじ}のすぐ{前|まえ}', '{食事|しょくじ}のすぐ{後|あと}'], answer: '{食事|しょくじ}の2{時間|じかん}ぐらい{後|あと}' },
          { id: 'L8-s4-t6', type: 'reply', speaker: '{受付|うけつけ}', context: '{保険証|ほけんしょう}をお{持|も}ちですか。', q: 'あなたの{返事|へんじ}は？', choices: ['はい、これです。', 'はい、{食後|しょくご}です。', '{1日|いちにち}3{回|かい}です。', '{副作用|ふくさよう}です。'], answer: 'はい、これです。' }
        ]
      },
      {
        id: 's5',
        title: 'アルバイトの{求人|きゅうじん}を{読|よ}む',
        subtitle: {
          en: 'Reading part-time job ads',
          zh: '阅读打工招聘广告',
          ko: '아르바이트 구인 광고 읽기',
          vi: 'Đọc tin tuyển dụng làm thêm',
          ne: 'पार्ट-टाइम जागिरको विज्ञापन पढ्ने',
          id: 'Membaca lowongan kerja paruh waktu'
        },
        intro: [
          {
            text: '{求人|きゅうじん}には、{時給|じきゅう}・{勤務時間|きんむじかん}・{仕事|しごと}の{内容|ないよう}・{応募|おうぼ}の{方法|ほうほう}が{書|か}いてあります。',
            en: 'Job ads show hourly pay, working hours, job content, and how to apply.',
            zh: '招聘广告上写着时薪、工作时间、工作内容和应聘方法。',
            ko: '구인 광고에는 시급, 근무 시간, 업무 내용, 지원 방법이 적혀 있습니다.',
            vi: 'Tin tuyển dụng ghi lương theo giờ, giờ làm, nội dung công việc và cách ứng tuyển.',
            ne: 'जागिर विज्ञापनमा प्रति घण्टा तलब, कामको समय, कामको विवरण र आवेदन विधि लेखिएको हुन्छ।',
            id: 'Lowongan kerja mencantumkan upah per jam, jam kerja, isi pekerjaan, dan cara melamar.'
          },
          {
            text: '{留学生|りゅうがくせい}がアルバイトをするには{資格外活動許可|しかくがいかつどうきょか}が{必要|ひつよう}で、{働|はたら}ける{時間|じかん}にも{決|き}まりがあります。{在留|ざいりゅう}カードの{裏|うら}を{確認|かくにん}しましょう。',
            en: 'International students need a permit for activities outside their status to work part-time, and work hours are limited. Check the back of your residence card.',
            zh: '留学生打工需要资格外活动许可，工作时间也有限制。请确认在留卡的背面。',
            ko: '유학생이 아르바이트를 하려면 자격외활동 허가가 필요하고, 일할 수 있는 시간에도 제한이 있습니다. 재류카드 뒷면을 확인합시다.',
            vi: 'Du học sinh muốn làm thêm cần giấy phép hoạt động ngoài tư cách lưu trú, và giờ làm có giới hạn. Hãy kiểm tra mặt sau thẻ lưu trú.',
            ne: 'अन्तर्राष्ट्रिय विद्यार्थीलाई पार्ट-टाइम काम गर्न अनुमति चाहिन्छ र कामको घण्टा सीमित हुन्छ। रेसिडेन्स कार्डको पछाडि हेर्नुहोस्।',
            id: 'Pelajar asing perlu izin kegiatan di luar status untuk kerja paruh waktu, dan jam kerjanya dibatasi. Periksa bagian belakang kartu izin tinggal.'
          }
        ],
        items: [
          { jp: '{時給|じきゅう}', reading: 'jikyū', meaning: { en: 'hourly wage', zh: '时薪', ko: '시급', vi: 'lương theo giờ', ne: 'प्रति घण्टा तलब', id: 'upah per jam' } },
          { jp: '{交通費支給|こうつうひしきゅう}', reading: 'kōtsūhi shikyū', meaning: { en: 'transport costs paid', zh: '提供交通费', ko: '교통비 지급', vi: 'có trả tiền đi lại', ne: 'यातायात खर्च दिइन्छ', id: 'biaya transportasi ditanggung' } },
          { jp: '{未経験者歓迎|みけいけんしゃかんげい}', reading: 'mikeikensha kangei', meaning: { en: 'no experience needed', zh: '欢迎无经验者', ko: '경험 없는 분 환영', vi: 'chào đón người chưa có kinh nghiệm', ne: 'अनुभव नभएकालाई स्वागत', id: 'terbuka untuk yang belum berpengalaman' } },
          { jp: '{週|しゅう}{3日|みっか}{以上|いじょう}', reading: 'shū mikka ijō', meaning: { en: '3 or more days a week', zh: '每周3天以上', ko: '주 3일 이상', vi: 'từ 3 ngày/tuần trở lên', ne: 'हप्तामा ३ दिन वा बढी', id: '3 hari atau lebih per minggu' } },
          { jp: '{勤務時間|きんむじかん}', reading: 'kinmu jikan', meaning: { en: 'working hours', zh: '工作时间', ko: '근무 시간', vi: 'giờ làm việc', ne: 'कामको समय', id: 'jam kerja' } },
          { jp: '{応募|おうぼ}', reading: 'ōbo', meaning: { en: 'application (for a job)', zh: '应聘', ko: '지원 (응모)', vi: 'ứng tuyển', ne: 'आवेदन', id: 'lamaran' } },
          { jp: '{履歴書|りれきしょ}', reading: 'rirekisho', meaning: { en: 'résumé / CV', zh: '简历', ko: '이력서', vi: 'sơ yếu lý lịch', ne: 'बायोडाटा', id: 'daftar riwayat hidup (CV)' } },
          { jp: '{面接|めんせつ}', reading: 'mensetsu', meaning: { en: 'interview', zh: '面试', ko: '면접', vi: 'phỏng vấn', ne: 'अन्तर्वार्ता', id: 'wawancara' } },
          { jp: '{資格外活動許可|しかくがいかつどうきょか}', reading: 'shikakugai katsudō kyoka', meaning: { en: 'permission to work outside your visa status', zh: '资格外活动许可', ko: '자격외활동 허가', vi: 'giấy phép hoạt động ngoài tư cách lưu trú', ne: 'भिसा स्थिति बाहिर काम गर्ने अनुमति', id: 'izin kegiatan di luar status tinggal' } }
        ],
        practice: [
          { id: 'L8-s5-p1', type: 'choice', passage: P.job, q: 'どんな{仕事|しごと}ですか。', choices: ['{弁当|べんとう}の{工場|こうじょう}で、{料理|りょうり}を{箱|はこ}に{入|い}れる', '{店|みせ}で{弁当|べんとう}を{売|う}る', '{弁当|べんとう}を{家|いえ}に{届|とど}ける', '{工場|こうじょう}を{掃除|そうじ}する'], answer: '{弁当|べんとう}の{工場|こうじょう}で、{料理|りょうり}を{箱|はこ}に{入|い}れる' },
          { id: 'L8-s5-p2', type: 'choice', passage: P.job, q: '{働|はたら}いたことがない{人|ひと}は{応募|おうぼ}できますか。', choices: ['できる', 'できない', '{経験|けいけん}が1{年|ねん}{以上|いじょう}{必要|ひつよう}', '{日本人|にほんじん}だけできる'], answer: 'できる' },
          { id: 'L8-s5-p3', type: 'fill', q: '{面接|めんせつ}には＿＿を{持|も}って{行|い}きます。', choices: ['{履歴書|りれきしょ}', '{時給|じきゅう}', '{交通費|こうつうひ}', '{勤務時間|きんむじかん}'], answer: '{履歴書|りれきしょ}' }
        ],
        test: [
          { id: 'L8-s5-t1', type: 'choice', passage: P.job, q: '{応募|おうぼ}するには、まず{何|なに}をしますか。', choices: ['{電話|でんわ}をかける', '{履歴書|りれきしょ}を{郵送|ゆうそう}する', '{工場|こうじょう}に{行|い}く', 'メールを{送|おく}る'], answer: '{電話|でんわ}をかける' },
          { id: 'L8-s5-t2', type: 'choice', passage: P.job, q: '②の{時間|じかん}に{働|はたら}くと、22{時|じ}からの{時給|じきゅう}はいくらですか。', choices: ['1,438{円|えん}', '1,150{円|えん}', '2,288{円|えん}', '{時給|じきゅう}はない'], answer: '1,438{円|えん}' },
          { id: 'L8-s5-t3', type: 'choice', passage: P.job, q: 'この{仕事|しごと}に{合|あ}う{人|ひと}は？', choices: ['{週|しゅう}に{4日|よっか}、{朝|あさ}{働|はたら}きたい{人|ひと}', '{週|しゅう}に{1日|いちにち}だけ{働|はたら}きたい{人|ひと}', '{夜中|よなか}の2{時|じ}まで{働|はたら}きたい{人|ひと}', '{1日|いちにち}2{時間|じかん}だけ{働|はたら}きたい{人|ひと}'], answer: '{週|しゅう}に{4日|よっか}、{朝|あさ}{働|はたら}きたい{人|ひと}' },
          { id: 'L8-s5-t4', type: 'choice', passage: P.job, q: '{面接|めんせつ}に{持|も}っていくものは？', choices: ['{履歴書|りれきしょ}と{在留|ざいりゅう}カード', '{弁当|べんとう}と{履歴書|りれきしょ}', 'パスポートだけ', '{何|なに}もいらない'], answer: '{履歴書|りれきしょ}と{在留|ざいりゅう}カード' },
          { id: 'L8-s5-t5', type: 'fill', q: '{留学生|りゅうがくせい}がアルバイトをするには、{資格外活動|しかくがいかつどう}＿＿が{必要|ひつよう}です。', choices: ['{許可|きょか}', '{面接|めんせつ}', '{時給|じきゅう}', '{応募|おうぼ}'], answer: '{許可|きょか}' },
          { id: 'L8-s5-t6', type: 'reply', speaker: '{店長|てんちょう}', context: 'お{電話|でんわ}ありがとうございます。{求人|きゅうじん}の{件|けん}ですか。', q: 'あなたの{返事|へんじ}は？', choices: ['はい、{求人|きゅうじん}を{見|み}てお{電話|でんわ}しました。', 'はい、{履歴書|りれきしょ}を{食|た}べました。', 'いいえ、{時給|じきゅう}です。', 'はい、{面接|めんせつ}でした。'], answer: 'はい、{求人|きゅうじん}を{見|み}てお{電話|でんわ}しました。' }
        ]
      },
      {
        id: 's6',
        title: '{役所|やくしょ}の{書類|しょるい}・{申請|しんせい}',
        subtitle: {
          en: 'City office forms and applications',
          zh: '政府机关的文件和申请',
          ko: '관공서 서류·신청',
          vi: 'Giấy tờ và thủ tục ở cơ quan hành chính',
          ne: 'सरकारी कार्यालयका फारम र आवेदन',
          id: 'Formulir dan pengajuan di kantor pemerintah'
        },
        intro: [
          {
            text: '{引|ひ}っ{越|こ}したら{14日|じゅうよっか}{以内|いない}に、{市役所|しやくしょ}や{区役所|くやくしょ}で{住所|じゅうしょ}の{届|とど}け{出|で}をします。',
            en: 'After moving, report your new address at the city or ward office within 14 days.',
            zh: '搬家后14天内，要到市政府或区政府办理住址登记。',
            ko: '이사하면 14일 이내에 시청이나 구청에서 주소 신고를 합니다.',
            vi: 'Sau khi chuyển nhà, trong vòng 14 ngày phải khai báo địa chỉ ở tòa thị chính hoặc văn phòng quận.',
            ne: 'घर सरेपछि १४ दिनभित्र सिटी वा वार्ड कार्यालयमा ठेगाना दर्ता गर्नुपर्छ।',
            id: 'Setelah pindah, laporkan alamat baru di kantor kota/distrik dalam 14 hari.'
          },
          {
            text: '{書類|しょるい}には「{氏名|しめい}」「{生年月日|せいねんがっぴ}」「{国籍|こくせき}」などを{書|か}きます。「{記入例|きにゅうれい}」を{見|み}ながら{書|か}くと{安心|あんしん}です。',
            en: 'Forms ask for full name, date of birth, nationality, etc. Following the filled-in sample makes it easier.',
            zh: '文件上要填写"姓名""出生日期""国籍"等。参考"填写示例"会更放心。',
            ko: '서류에는 "성명", "생년월일", "국적" 등을 씁니다. "기입 예"를 보면서 쓰면 안심입니다.',
            vi: 'Giấy tờ cần ghi họ tên, ngày sinh, quốc tịch... Viết theo "mẫu điền" sẽ yên tâm hơn.',
            ne: 'फारममा "पूरा नाम", "जन्म मिति", "राष्ट्रियता" आदि लेखिन्छ। "नमूना" हेरेर लेख्दा ढुक्क हुन्छ।',
            id: 'Formulir meminta nama lengkap, tanggal lahir, kewarganegaraan, dll. Lebih tenang jika mengikuti contoh pengisian.'
          },
          {
            text: '「{本人確認書類|ほんにんかくにんしょるい}」は、{在留|ざいりゅう}カードやパスポートなど、{自分|じぶん}だとわかるものです。',
            en: '"ID documents" are things that prove who you are, like a residence card or passport.',
            zh: '"本人确认文件"是能证明本人身份的东西，如在留卡、护照等。',
            ko: '"본인 확인 서류"는 재류카드나 여권 등 본인임을 알 수 있는 것입니다.',
            vi: '"Giấy tờ xác nhận danh tính" là thẻ lưu trú, hộ chiếu... chứng minh bạn là ai.',
            ne: '"परिचय पुष्टि कागज" भनेको रेसिडेन्स कार्ड वा राहदानी जस्ता आफू हुँ भनेर देखाउने कागज हो।',
            id: '"Dokumen identitas" adalah kartu izin tinggal, paspor, dll. yang membuktikan siapa Anda.'
          }
        ],
        items: [
          { jp: '{住民票|じゅうみんひょう}', reading: 'jūminhyō', meaning: { en: 'certificate of residence', zh: '住民票（居民登记证明）', ko: '주민표', vi: 'phiếu cư trú', ne: 'बसोबास प्रमाणपत्र', id: 'surat keterangan domisili' } },
          { jp: '{在留|ざいりゅう}カード', reading: 'zairyū kādo', meaning: { en: 'residence card', zh: '在留卡', ko: '재류카드', vi: 'thẻ lưu trú', ne: 'रेसिडेन्स कार्ड', id: 'kartu izin tinggal' } },
          { jp: '{転入届|てんにゅうとどけ}', reading: 'tennyū todoke', meaning: { en: 'moving-in notification', zh: '迁入申报', ko: '전입 신고', vi: 'khai báo chuyển đến', ne: 'सरेर आएको सूचना', id: 'laporan pindah masuk' } },
          { jp: '{転出届|てんしゅつとどけ}', reading: 'tenshutsu todoke', meaning: { en: 'moving-out notification', zh: '迁出申报', ko: '전출 신고', vi: 'khai báo chuyển đi', ne: 'सरेर जाने सूचना', id: 'laporan pindah keluar' } },
          { jp: '{氏名|しめい}', reading: 'shimei', meaning: { en: 'full name', zh: '姓名', ko: '성명', vi: 'họ tên', ne: 'पूरा नाम', id: 'nama lengkap' } },
          { jp: '{生年月日|せいねんがっぴ}', reading: 'seinen gappi', meaning: { en: 'date of birth', zh: '出生日期', ko: '생년월일', vi: 'ngày tháng năm sinh', ne: 'जन्म मिति', id: 'tanggal lahir' } },
          { jp: '{申請書|しんせいしょ}', reading: 'shinseisho', meaning: { en: 'application form', zh: '申请书', ko: '신청서', vi: 'đơn đăng ký', ne: 'आवेदन फारम', id: 'formulir permohonan' } },
          { jp: '{本人確認書類|ほんにんかくにんしょるい}', reading: 'honnin kakunin shorui', meaning: { en: 'identification documents', zh: '本人确认文件', ko: '본인 확인 서류', vi: 'giấy tờ tùy thân', ne: 'परिचय पुष्टि कागजात', id: 'dokumen identitas diri' } },
          { jp: '{窓口|まどぐち}', reading: 'madoguchi', meaning: { en: 'service counter', zh: '窗口', ko: '창구', vi: 'quầy tiếp nhận', ne: 'काउन्टर', id: 'loket' } },
          { jp: '{代理人|だいりにん}・{委任状|いにんじょう}', reading: 'dairinin / ininjō', meaning: { en: 'proxy / letter of authorization', zh: '代理人／委托书', ko: '대리인 / 위임장', vi: 'người đại diện / giấy ủy quyền', ne: 'प्रतिनिधि / अख्तियारनामा', id: 'kuasa / surat kuasa' } }
        ],
        practice: [
          { id: 'L8-s6-p1', type: 'fill', q: '{新|あたら}しい{町|まち}に{引|ひ}っ{越|こ}してきたら、その{町|まち}の{市役所|しやくしょ}に＿＿を{出|だ}します。', choices: ['{転入届|てんにゅうとどけ}', '{転出届|てんしゅつとどけ}', '{履歴書|りれきしょ}', '{問診票|もんしんひょう}'], answer: '{転入届|てんにゅうとどけ}' },
          { id: 'L8-s6-p2', type: 'choice', q: '「{生年月日|せいねんがっぴ}」の{欄|らん}に{書|か}くのは？', choices: ['{生|う}まれた{年|とし}・{月|つき}・{日|ひ}', '{今日|きょう}の{日付|ひづけ}', '{日本|にほん}に{来|き}た{日|ひ}', '{住所|じゅうしょ}'], answer: '{生|う}まれた{年|とし}・{月|つき}・{日|ひ}' },
          { id: 'L8-s6-p3', type: 'choice', passage: P.juminhyo, q: '{住民票|じゅうみんひょう}を2{通|つう}もらうと、いくらですか。', choices: ['600{円|えん}', '300{円|えん}', '200{円|えん}', '{無料|むりょう}'], answer: '600{円|えん}' }
        ],
        test: [
          { id: 'L8-s6-t1', type: 'choice', passage: P.juminhyo, q: 'この{案内|あんない}に、{本人確認書類|ほんにんかくにんしょるい}の{例|れい}として{書|か}かれているのはどれですか。', choices: ['{在留|ざいりゅう}カード', '{通帳|つうちょう}', '{履歴書|りれきしょ}', '{病院|びょういん}の{診察券|しんさつけん}'], answer: '{在留|ざいりゅう}カード' },
          { id: 'L8-s6-t2', type: 'choice', passage: P.juminhyo, q: '{友|とも}だちに{代|か}わりに{行|い}ってもらうとき、{必要|ひつよう}なものは？', choices: ['{委任状|いにんじょう}', '{住民票|じゅうみんひょう}', '{手紙|てがみ}', '{写真|しゃしん}'], answer: '{委任状|いにんじょう}' },
          { id: 'L8-s6-t3', type: 'choice', passage: P.juminhyo, q: '{土曜日|どようび}に{住民票|じゅうみんひょう}がほしいです。どうしますか。', choices: ['マイナンバーカードを{使|つか}って、コンビニで{取|と}る', '{市民課|しみんか}の{窓口|まどぐち}に{行|い}く', '{代理人|だいりにん}に{窓口|まどぐち}へ{行|い}ってもらう', '{取|と}ることはできない'], answer: 'マイナンバーカードを{使|つか}って、コンビニで{取|と}る' },
          { id: 'L8-s6-t4', type: 'choice', passage: P.juminhyo, q: '{受付|うけつけ}はどこですか。', choices: ['{市民課|しみんか}の2{番|ばん}{窓口|まどぐち}', '{市民課|しみんか}の8{番|ばん}{窓口|まどぐち}', 'コンビニのレジ', '{受付|うけつけ}はない'], answer: '{市民課|しみんか}の2{番|ばん}{窓口|まどぐち}' },
          { id: 'L8-s6-t5', type: 'fill', q: '{役所|やくしょ}の{書類|しょるい}は、「＿＿」を{見|み}ながら{書|か}くとわかりやすいです。', choices: ['{記入例|きにゅうれい}', '{委任状|いにんじょう}', '{手数料|てすうりょう}', '{転出届|てんしゅつとどけ}'], answer: '{記入例|きにゅうれい}' },
          { id: 'L8-s6-t6', type: 'choice', q: '「{本人確認書類|ほんにんかくにんしょるい}」として{使|つか}えるものは？', choices: ['パスポート', '{住民票|じゅうみんひょう}の{申請書|しんせいしょ}', '{薬|くすり}の{袋|ふくろ}', '{電車|でんしゃ}の{切符|きっぷ}'], answer: 'パスポート' }
        ]
      },
      {
        id: 's7',
        title: '{天気予報|てんきよほう}・{防災情報|ぼうさいじょうほう}',
        subtitle: {
          en: 'Weather forecasts and disaster information',
          zh: '天气预报和防灾信息',
          ko: '일기예보·방재 정보',
          vi: 'Dự báo thời tiết và thông tin phòng chống thiên tai',
          ne: 'मौसम पूर्वानुमान र विपद् जानकारी',
          id: 'Prakiraan cuaca dan informasi bencana'
        },
        intro: [
          {
            text: '{日本|にほん}は{地震|じしん}や{台風|たいふう}が{多|おお}い{国|くに}です。{防災情報|ぼうさいじょうほう}が{読|よ}めると、{自分|じぶん}と{家族|かぞく}を{守|まも}れます。',
            en: 'Japan has many earthquakes and typhoons. Reading disaster information helps you protect yourself and your family.',
            zh: '日本地震和台风很多。看懂防灾信息，就能保护自己和家人。',
            ko: '일본은 지진과 태풍이 많은 나라입니다. 방재 정보를 읽을 수 있으면 자신과 가족을 지킬 수 있습니다.',
            vi: 'Nhật Bản có nhiều động đất và bão. Đọc được thông tin phòng chống thiên tai giúp bảo vệ bản thân và gia đình.',
            ne: 'जापानमा भूकम्प र आँधी धेरै आउँछन्। विपद् जानकारी पढ्न सके आफू र परिवारलाई जोगाउन सकिन्छ।',
            id: 'Jepang sering mengalami gempa dan topan. Bisa membaca info bencana membantu melindungi diri dan keluarga.'
          },
          {
            text: '{注意報|ちゅういほう}より{警報|けいほう}、{警報|けいほう}より{特別警報|とくべつけいほう}のほうが{危険|きけん}です。',
            en: 'A warning is more serious than an advisory, and an emergency warning is the most serious.',
            zh: '警报比注意报危险，特别警报比警报更危险。',
            ko: '주의보보다 경보, 경보보다 특별경보가 더 위험합니다.',
            vi: 'Cảnh báo nguy hiểm hơn chú ý, cảnh báo đặc biệt là nguy hiểm nhất.',
            ne: 'सावधानी सूचनाभन्दा चेतावनी, र चेतावनीभन्दा विशेष चेतावनी बढी खतरनाक हो।',
            id: 'Peringatan lebih serius dari imbauan, dan peringatan khusus paling serius.'
          },
          {
            text: '「{避難指示|ひなんしじ}」が{出|で}たら、{危|あぶ}ない{場所|ばしょ}にいる{人|ひと}は{全員|ぜんいん}{避難|ひなん}します。',
            en: 'When an evacuation order is issued, everyone in a dangerous area must evacuate.',
            zh: '发布"避难指示"后，危险地区的所有人都要避难。',
            ko: '"피난 지시"가 나오면 위험한 곳에 있는 사람은 모두 피난합니다.',
            vi: 'Khi có "lệnh sơ tán", mọi người ở nơi nguy hiểm đều phải sơ tán.',
            ne: '"सुरक्षित स्थानमा सर्ने आदेश" आएपछि खतरनाक ठाउँमा भएका सबैले सर्नुपर्छ।',
            id: 'Jika ada "perintah evakuasi", semua orang di area berbahaya harus mengungsi.'
          }
        ],
        items: [
          { jp: '{晴|は}れのち{雨|あめ}', reading: 'hare nochi ame', meaning: { en: 'sunny, later rain', zh: '晴转雨', ko: '맑은 뒤 비', vi: 'nắng, sau đó mưa', ne: 'घमाइलो, पछि पानी', id: 'cerah, kemudian hujan' } },
          { jp: '{降水確率|こうすいかくりつ}', reading: 'kōsui kakuritsu', meaning: { en: 'chance of rain', zh: '降水概率', ko: '강수 확률', vi: 'xác suất mưa', ne: 'वर्षाको सम्भावना', id: 'peluang hujan' } },
          { jp: '{注意報|ちゅういほう}', reading: 'chūihō', meaning: { en: 'advisory', zh: '注意报', ko: '주의보', vi: 'thông báo chú ý', ne: 'सावधानी सूचना', id: 'imbauan' } },
          { jp: '{警報|けいほう}', reading: 'keihō', meaning: { en: 'warning', zh: '警报', ko: '경보', vi: 'cảnh báo', ne: 'चेतावनी', id: 'peringatan' } },
          { jp: '{震度|しんど}', reading: 'shindo', meaning: { en: 'seismic intensity (shaking level)', zh: '震度', ko: '진도', vi: 'cấp độ rung chấn', ne: 'भूकम्पको कम्पन स्तर', id: 'intensitas guncangan' } },
          { jp: '{津波|つなみ}', reading: 'tsunami', meaning: { en: 'tsunami', zh: '海啸', ko: '쓰나미 (해일)', vi: 'sóng thần', ne: 'सुनामी', id: 'tsunami' } },
          { jp: '{避難所|ひなんじょ}', reading: 'hinanjo', meaning: { en: 'evacuation shelter', zh: '避难所', ko: '대피소', vi: 'nơi lánh nạn', ne: 'आश्रय स्थल', id: 'tempat pengungsian' } },
          { jp: '{避難指示|ひなんしじ}', reading: 'hinan shiji', meaning: { en: 'evacuation order', zh: '避难指示', ko: '피난 지시', vi: 'lệnh sơ tán', ne: 'सुरक्षित स्थानमा सर्ने आदेश', id: 'perintah evakuasi' } },
          { jp: '{非常持|ひじょうも}ち{出|だ}し{袋|ぶくろ}', reading: 'hijō mochidashi bukuro', meaning: { en: 'emergency go-bag', zh: '应急包', ko: '비상 반출 가방', vi: 'túi đồ khẩn cấp', ne: 'आपतकालीन झोला', id: 'tas darurat' } }
        ],
        practice: [
          { id: 'L8-s7-p1', type: 'choice', passage: P.tenki, q: '{明日|あした}の{午後|ごご}、{出|で}かけるときに{必要|ひつよう}なものは？', choices: ['{傘|かさ}', '{水着|みずぎ}', 'サングラス', '{手袋|てぶくろ}'], answer: '{傘|かさ}' },
          { id: 'L8-s7-p2', type: 'choice', passage: P.tenki, q: '{明日|あした}はどんな{天気|てんき}ですか。', choices: ['{最初|さいしょ}はくもりで、{後|あと}で{雨|あめ}', '{一日中|いちにちじゅう}{晴|は}れ', '{最初|さいしょ}は{雨|あめ}で、{後|あと}でくもり', '{雪|ゆき}'], answer: '{最初|さいしょ}はくもりで、{後|あと}で{雨|あめ}' },
          { id: 'L8-s7-p3', type: 'choice', q: '{一番|いちばん}{危険|きけん}なのはどれ？', choices: ['{特別警報|とくべつけいほう}', '{警報|けいほう}', '{注意報|ちゅういほう}', '{天気予報|てんきよほう}'], answer: '{特別警報|とくべつけいほう}' }
        ],
        test: [
          { id: 'L8-s7-t1', type: 'choice', passage: P.hinan, q: 'このお{知|し}らせは、{何|なに}が{原因|げんいん}ですか。', choices: ['{台風|たいふう}', '{地震|じしん}', '{大雪|おおゆき}', '{火事|かじ}'], answer: '{台風|たいふう}' },
          { id: 'L8-s7-t2', type: 'choice', passage: P.hinan, q: '{川|かわ}の{近|ちか}くに{住|す}んでいる{人|ひと}はどうしますか。', choices: ['{避難所|ひなんじょ}に{避難|ひなん}する', '{川|かわ}を{見|み}に{行|い}く', '{次|つぎ}のお{知|し}らせまで{待|ま}つ', '{窓|まど}を{開|あ}けておく'], answer: '{避難所|ひなんじょ}に{避難|ひなん}する' },
          { id: 'L8-s7-t3', type: 'choice', passage: P.hinan, q: '{避難所|ひなんじょ}はどこですか。', choices: ['{緑|みどり}{小学校|しょうがっこう}の{体育館|たいいくかん}', '{市役所|しやくしょ}', '{川|かわ}の{近|ちか}くの{公園|こうえん}', '{家|いえ}の1{階|かい}'], answer: '{緑|みどり}{小学校|しょうがっこう}の{体育館|たいいくかん}' },
          { id: 'L8-s7-t4', type: 'choice', passage: P.hinan, q: '{外|そと}が{危|あぶ}なくて{出|で}られないときは、どうしますか。', choices: ['{家|いえ}の2{階|かい}{以上|いじょう}の{高|たか}いところに{行|い}く', '{家|いえ}の1{階|かい}で{寝|ね}る', '{車|くるま}で{川|かわ}のほうへ{行|い}く', '{外|そと}を{歩|ある}いて{避難所|ひなんじょ}に{行|い}く'], answer: '{家|いえ}の2{階|かい}{以上|いじょう}の{高|たか}いところに{行|い}く' },
          { id: 'L8-s7-t5', type: 'fill', q: '{地震|じしん}のときのために、{水|みず}や{食|た}べ{物|もの}を＿＿に{入|い}れておきます。', choices: ['{非常持|ひじょうも}ち{出|だ}し{袋|ぶくろ}', '{避難指示|ひなんしじ}', '{震度|しんど}', '{降水確率|こうすいかくりつ}'], answer: '{非常持|ひじょうも}ち{出|だ}し{袋|ぶくろ}' },
          { id: 'L8-s7-t6', type: 'choice', passage: P.jishin, q: '{正|ただ}しいのはどれですか。', choices: ['{津波|つなみ}の{心配|しんぱい}はない', '{津波|つなみ}が{来|く}るので{逃|に}げる', '{震度|しんど}は10だった', '{地震|じしん}は{午後|ごご}にあった'], answer: '{津波|つなみ}の{心配|しんぱい}はない' }
        ]
      },
      {
        id: 's8',
        title: '{契約|けいやく}・{家|いえ}のルール',
        subtitle: {
          en: 'Rental contracts and house rules',
          zh: '租房合同与住房规则',
          ko: '임대 계약·집 규칙',
          vi: 'Hợp đồng thuê nhà và nội quy',
          ne: 'घर भाडा सम्झौता र नियम',
          id: 'Kontrak sewa dan aturan rumah'
        },
        intro: [
          {
            text: '{部屋|へや}を{借|か}りるときは、{家賃|やちん}・{敷金|しききん}・{礼金|れいきん}・{管理費|かんりひ}などのお{金|かね}を{確認|かくにん}します。',
            en: 'When renting a room, check costs like rent, deposit, key money, and management fees.',
            zh: '租房时要确认房租、押金、礼金、管理费等费用。',
            ko: '방을 빌릴 때는 월세, 보증금, 사례금, 관리비 등을 확인합니다.',
            vi: 'Khi thuê phòng, hãy kiểm tra tiền nhà, tiền cọc, tiền lễ, phí quản lý.',
            ne: 'कोठा भाडामा लिँदा भाडा, धरौटी, घरधनीलाई दिने रकम, व्यवस्थापन शुल्क आदि जाँच्नुहोस्।',
            id: 'Saat menyewa kamar, periksa uang sewa, deposit, uang terima kasih (reikin), dan biaya pengelolaan.'
          },
          {
            text: '{契約書|けいやくしょ}やルールには「{禁止|きんし}」「{不可|ふか}」「〜の{場合|ばあい}は」などの{言葉|ことば}がよく{出|で}てきます。わからないときは、サインする{前|まえ}に{聞|き}きましょう。',
            en: 'Contracts and rules often use words like "prohibited", "not allowed", and "in the case of ~". If you don\'t understand, ask before you sign.',
            zh: '合同和规则中常出现"禁止""不可""〜的情况下"等词。不懂的话，签字前要问清楚。',
            ko: '계약서나 규칙에는 "금지", "불가", "~의 경우는" 같은 말이 자주 나옵니다. 모르면 서명하기 전에 물어봅시다.',
            vi: 'Hợp đồng và nội quy thường có từ "cấm", "không được", "trường hợp ~". Nếu không hiểu, hãy hỏi trước khi ký.',
            ne: 'सम्झौता र नियममा "निषेध", "अनुमति छैन", "~को अवस्थामा" जस्ता शब्द आउँछन्। नबुझे सही गर्नुअघि सोध्नुहोस्।',
            id: 'Kontrak dan aturan sering memakai kata "dilarang", "tidak boleh", "dalam hal ~". Tanyakan sebelum tanda tangan jika tidak paham.'
          }
        ],
        items: [
          { jp: '{家賃|やちん}', reading: 'yachin', meaning: { en: 'rent', zh: '房租', ko: '월세 (집세)', vi: 'tiền thuê nhà', ne: 'घर भाडा', id: 'uang sewa' } },
          { jp: '{敷金|しききん}', reading: 'shikikin', meaning: { en: 'security deposit', zh: '押金', ko: '보증금', vi: 'tiền đặt cọc', ne: 'धरौटी रकम', id: 'uang jaminan (deposit)' }, note: '{部屋|へや}を{出|で}るとき、{修理|しゅうり}の{費用|ひよう}を{引|ひ}いて{返|かえ}ってくることが{多|おお}いです。' },
          { jp: '{礼金|れいきん}', reading: 'reikin', meaning: { en: 'key money (non-refundable payment to the landlord)', zh: '礼金（给房东的，不退还）', ko: '사례금 (돌려받지 못함)', vi: 'tiền lễ (không hoàn lại)', ne: 'घरधनीलाई दिने रकम (फिर्ता नहुने)', id: 'uang terima kasih ke pemilik (tidak kembali)' } },
          { jp: '{管理費|かんりひ}', reading: 'kanrihi', meaning: { en: 'management fee', zh: '管理费', ko: '관리비', vi: 'phí quản lý', ne: 'व्यवस्थापन शुल्क', id: 'biaya pengelolaan' } },
          { jp: '{更新料|こうしんりょう}', reading: 'kōshinryō', meaning: { en: 'contract renewal fee', zh: '续约费', ko: '갱신료', vi: 'phí gia hạn hợp đồng', ne: 'सम्झौता नवीकरण शुल्क', id: 'biaya perpanjangan kontrak' } },
          { jp: 'ペット{不可|ふか}', reading: 'petto fuka', meaning: { en: 'no pets allowed', zh: '不可养宠物', ko: '반려동물 불가', vi: 'không được nuôi thú cưng', ne: 'घरपालुवा जनावर पाल्न नपाइने', id: 'tidak boleh memelihara hewan' } },
          { jp: '{楽器|がっき}{禁止|きんし}', reading: 'gakki kinshi', meaning: { en: 'musical instruments prohibited', zh: '禁止演奏乐器', ko: '악기 금지', vi: 'cấm chơi nhạc cụ', ne: 'बाजा बजाउन निषेध', id: 'dilarang memainkan alat musik' } },
          { jp: '{退去|たいきょ}', reading: 'taikyo', meaning: { en: 'moving out (leaving the apartment)', zh: '退房、搬出', ko: '퇴거', vi: 'trả phòng, dọn đi', ne: 'कोठा छोड्नु', id: 'keluar dari tempat sewa' }, sentence: '{退去|たいきょ}するときは、1か{月前|げつまえ}までに{連絡|れんらく}してください。' }
        ],
        practice: [
          { id: 'L8-s8-p1', type: 'choice', passage: P.heya, q: '{毎月|まいつき}{払|はら}うお{金|かね}は、{全部|ぜんぶ}でいくらですか。', choices: ['55,000{円|えん}', '52,000{円|えん}', '49,000{円|えん}', '104,000{円|えん}'], answer: '55,000{円|えん}' },
          { id: 'L8-s8-p2', type: 'choice', passage: P.heya, q: '{礼金|れいきん}はいくらですか。', choices: ['0{円|えん}', '52,000{円|えん}', '3,000{円|えん}', '104,000{円|えん}'], answer: '0{円|えん}' },
          { id: 'L8-s8-p3', type: 'choice', passage: P.heya, q: 'この{部屋|へや}でできないことは？', choices: ['{犬|いぬ}を{飼|か}う', '{料理|りょうり}をする', 'シャワーを{浴|あ}びる', '{駅|えき}まで{歩|ある}く'], answer: '{犬|いぬ}を{飼|か}う' }
        ],
        test: [
          { id: 'L8-s8-t1', type: 'choice', passage: P.heya, q: '{駅|えき}からどのくらいかかりますか。', choices: ['{歩|ある}いて{8分|はっぷん}', '{車|くるま}で{8分|はっぷん}', 'バスで{8分|はっぷん}', '{電車|でんしゃ}で{8分|はっぷん}'], answer: '{歩|ある}いて{8分|はっぷん}' },
          { id: 'L8-s8-t2', type: 'choice', passage: P.heya, q: '2{年|ねん}たった{後|あと}も{住|す}み{続|つづ}けたいとき、{払|はら}うお{金|かね}は？', choices: ['{更新料|こうしんりょう}52,000{円|えん}', '{礼金|れいきん}52,000{円|えん}', '{敷金|しききん}3,000{円|えん}', '{何|なに}も{払|はら}わない'], answer: '{更新料|こうしんりょう}52,000{円|えん}' },
          { id: 'L8-s8-t3', type: 'choice', passage: P.heya, q: 'ギターを{弾|ひ}きたい{人|ひと}は？', choices: ['この{部屋|へや}では{弾|ひ}けない', '{管理費|かんりひ}を{払|はら}えば{弾|ひ}ける', '{夜|よる}だけ{弾|ひ}ける', '{自由|じゆう}に{弾|ひ}ける'], answer: 'この{部屋|へや}では{弾|ひ}けない' },
          { id: 'L8-s8-t4', type: 'choice', passage: P.rule, q: 'このルールに{合|あ}っているのはどれですか。', choices: ['{夜|よる}11{時|じ}に{洗濯機|せんたくき}を{回|まわ}すのはよくない', 'ベランダでたばこを{吸|す}ってもいい', '{自転車|じてんしゃ}は{廊下|ろうか}に{置|お}く', '{引|ひ}っ{越|こ}す{日|ひ}に{連絡|れんらく}すればいい'], answer: '{夜|よる}11{時|じ}に{洗濯機|せんたくき}を{回|まわ}すのはよくない' },
          { id: 'L8-s8-t5', type: 'choice', passage: P.rule, q: '3{月|がつ}31{日|にち}に{引|ひ}っ{越|こ}します。いつまでに{連絡|れんらく}しますか。', choices: ['2{月|がつ}の{終|お}わりごろまでに', '3{月|がつ}31{日|にち}', '4{月|がつ}{1日|ついたち}', '{連絡|れんらく}しなくていい'], answer: '2{月|がつ}の{終|お}わりごろまでに' },
          { id: 'L8-s8-t6', type: 'fill', q: '{部屋|へや}を{出|で}るとき、{修理|しゅうり}の{費用|ひよう}を{引|ひ}いて{返|かえ}ってくるお{金|かね}は＿＿です。', choices: ['{敷金|しききん}', '{礼金|れいきん}', '{家賃|やちん}', '{更新料|こうしんりょう}'], answer: '{敷金|しききん}' }
        ]
      },
      {
        id: 's9',
        title: '{町内会|ちょうないかい}・{学校|がっこう}からのお{知|し}らせ',
        subtitle: {
          en: 'Notices from the neighborhood association and school',
          zh: '町内会和学校的通知',
          ko: '자치회·학교 안내문',
          vi: 'Thông báo từ hội khu phố và trường học',
          ne: 'टोल समिति र विद्यालयका सूचना',
          id: 'Pengumuman dari asosiasi warga dan sekolah'
        },
        intro: [
          {
            text: '{町内会|ちょうないかい}は、{地域|ちいき}の{住民|じゅうみん}の{集|あつ}まりです。{掃除|そうじ}や{祭|まつ}り、{防災訓練|ぼうさいくんれん}のお{知|し}らせが{回覧板|かいらんばん}で{回|まわ}ってきます。',
            en: 'A neighborhood association is a group of local residents. Notices about cleanups, festivals, and disaster drills come around on a circular board.',
            zh: '町内会是当地居民的组织。打扫、祭典、防灾演练等通知会通过传阅板传过来。',
            ko: '자치회(조나이카이)는 지역 주민 모임입니다. 청소, 축제, 방재 훈련 안내가 회람판으로 돌아옵니다.',
            vi: 'Hội khu phố là nhóm cư dân địa phương. Thông báo về dọn dẹp, lễ hội, diễn tập phòng chống thiên tai được chuyền qua bảng thông báo luân phiên.',
            ne: 'टोल समिति स्थानीय बासिन्दाको समूह हो। सरसफाइ, चाड, विपद् अभ्यासका सूचना घुम्ती सूचना-पाटीबाट आउँछन्।',
            id: 'Asosiasi warga adalah kelompok penduduk setempat. Pengumuman kerja bakti, festival, dan latihan bencana diedarkan lewat papan edaran.'
          },
          {
            text: '{学校|がっこう}のお{知|し}らせは、「{持|も}ち{物|もの}」「{提出|ていしゅつ}」「{締|し}め{切|き}り」「{保護者|ほごしゃ}」などに{注意|ちゅうい}して{読|よ}みましょう。',
            en: 'In school notices, pay attention to "things to bring", "submit", "deadline", and "parents/guardians".',
            zh: '阅读学校通知时，要注意"携带物品""提交""截止日期""家长"等词。',
            ko: '학교 안내문은 "준비물", "제출", "마감", "보호자" 등에 주의해서 읽읍시다.',
            vi: 'Khi đọc thông báo của trường, chú ý "đồ mang theo", "nộp", "hạn chót", "phụ huynh".',
            ne: 'विद्यालयको सूचनामा "ल्याउनुपर्ने सामान", "बुझाउने", "अन्तिम मिति", "अभिभावक" मा ध्यान दिनुहोस्।',
            id: 'Dalam pengumuman sekolah, perhatikan "barang bawaan", "serahkan", "batas waktu", dan "wali murid".'
          }
        ],
        items: [
          { jp: '{町内会|ちょうないかい}', reading: 'chōnaikai', meaning: { en: 'neighborhood association', zh: '町内会（社区居民会）', ko: '자치회 (동네 모임)', vi: 'hội khu phố', ne: 'टोल समिति', id: 'asosiasi warga (RT/RW)' } },
          { jp: '{回覧板|かいらんばん}', reading: 'kairanban', meaning: { en: 'circular board (passed between neighbors)', zh: '传阅板', ko: '회람판', vi: 'bảng thông báo luân phiên', ne: 'छिमेकीबीच घुम्ने सूचना-पाटी', id: 'papan edaran antartetangga' } },
          { jp: '{防災訓練|ぼうさいくんれん}', reading: 'bōsai kunren', meaning: { en: 'disaster drill', zh: '防灾演练', ko: '방재 훈련', vi: 'diễn tập phòng chống thiên tai', ne: 'विपद् अभ्यास', id: 'latihan tanggap bencana' } },
          { jp: '{雨天中止|うてんちゅうし}', reading: 'uten chūshi', meaning: { en: 'cancelled if it rains', zh: '雨天取消', ko: '우천 시 중지', vi: 'hủy nếu trời mưa', ne: 'पानी परे रद्द', id: 'batal jika hujan' } },
          { jp: '{持|も}ち{物|もの}', reading: 'mochimono', meaning: { en: 'things to bring', zh: '携带物品', ko: '준비물', vi: 'đồ cần mang', ne: 'ल्याउनुपर्ने सामान', id: 'barang bawaan' } },
          { jp: '{保護者|ほごしゃ}', reading: 'hogosha', meaning: { en: 'parent / guardian', zh: '家长、监护人', ko: '보호자', vi: 'phụ huynh', ne: 'अभिभावक', id: 'orang tua / wali' } },
          { jp: '{提出|ていしゅつ}', reading: 'teishutsu', meaning: { en: 'submission', zh: '提交', ko: '제출', vi: 'nộp', ne: 'बुझाउनु', id: 'penyerahan' } },
          { jp: '{締|し}め{切|き}り', reading: 'shimekiri', meaning: { en: 'deadline', zh: '截止日期', ko: '마감', vi: 'hạn chót', ne: 'अन्तिम मिति', id: 'batas waktu' } },
          { jp: '{個人面談|こじんめんだん}', reading: 'kojin mendan', meaning: { en: 'individual parent-teacher meeting', zh: '个别面谈（家长与老师）', ko: '개인 면담', vi: 'buổi gặp riêng phụ huynh và giáo viên', ne: 'अभिभावक-शिक्षक व्यक्तिगत भेट', id: 'pertemuan pribadi orang tua dan guru' } }
        ],
        practice: [
          { id: 'L8-s9-p1', type: 'choice', passage: P.seiso, q: '{何|なに}をしますか。', choices: ['みんなで{町|まち}を{掃除|そうじ}する', '{公園|こうえん}で{祭|まつ}りをする', '{防災訓練|ぼうさいくんれん}をする', 'ごみ{袋|ぶくろ}を{売|う}る'], answer: 'みんなで{町|まち}を{掃除|そうじ}する' },
          { id: 'L8-s9-p2', type: 'choice', passage: P.seiso, q: '{雨|あめ}が{降|ふ}ったら、どうなりますか。', choices: ['{掃除|そうじ}はない', '{午後|ごご}にする', '{次|つぎ}の{日|ひ}にする', '{雨|あめ}でもする'], answer: '{掃除|そうじ}はない' },
          { id: 'L8-s9-p3', type: 'choice', passage: P.seiso, q: 'この{紙|かみ}を{読|よ}んだら、どうしますか。', choices: ['{次|つぎ}の{家|いえ}に{回|まわ}す', '{捨|す}てる', '{町内会|ちょうないかい}に{返|かえ}す', '{自分|じぶん}の{家|いえ}に{貼|は}っておく'], answer: '{次|つぎ}の{家|いえ}に{回|まわ}す' }
        ],
        test: [
          { id: 'L8-s9-t1', type: 'choice', passage: P.ensoku, q: '{遠足|えんそく}はどこへ{行|い}きますか。', choices: ['{動物園|どうぶつえん}', '{山|やま}', '{海|うみ}', '{水族館|すいぞくかん}'], answer: '{動物園|どうぶつえん}' },
          { id: 'L8-s9-t2', type: 'choice', passage: P.ensoku, q: '{参加費|さんかひ}の{締|し}め{切|き}りはいつですか。', choices: ['10{月|がつ}{1日|ついたち}', '10{月|がつ}{8日|ようか}', '9{月|がつ}30{日|にち}', '{遠足|えんそく}の{当日|とうじつ}'], answer: '10{月|がつ}{1日|ついたち}' },
          { id: 'L8-s9-t3', type: 'choice', passage: P.ensoku, q: '{雨|あめ}の{日|ひ}も、{子|こ}どもに{持|も}たせるものは？', choices: ['お{弁当|べんとう}', '{何|なに}もいらない', '{水着|みずぎ}', '{動物|どうぶつ}のえさ'], answer: 'お{弁当|べんとう}' },
          { id: 'L8-s9-t4', type: 'choice', passage: P.ensoku, q: '{参加費|さんかひ}はどうやって{払|はら}いますか。', choices: ['{封筒|ふうとう}に{入|い}れて{担任|たんにん}の{先生|せんせい}に{渡|わた}す', '{銀行|ぎんこう}で{振|ふ}り{込|こ}む', '{動物園|どうぶつえん}で{払|はら}う', '{払|はら}わなくていい'], answer: '{封筒|ふうとう}に{入|い}れて{担任|たんにん}の{先生|せんせい}に{渡|わた}す' },
          { id: 'L8-s9-t5', type: 'fill', q: '{町内会|ちょうないかい}のお{知|し}らせは、＿＿で{近所|きんじょ}の{家|いえ}に{回|まわ}ります。', choices: ['{回覧板|かいらんばん}', '{保護者|ほごしゃ}', '{締|し}め{切|き}り', '{提出|ていしゅつ}'], answer: '{回覧板|かいらんばん}' },
          { id: 'L8-s9-t6', type: 'choice', passage: P.mendan, q: '{保護者|ほごしゃ}がすることは？', choices: ['{都合|つごう}のいい{日|ひ}に○をつけて、{子|こ}どもに{持|も}って{行|い}かせる', '6{月|がつ}{20日|はつか}に{学校|がっこう}へ{行|い}く', '{先生|せんせい}に{電話|でんわ}する', '{3日|みっか}とも{学校|がっこう}に{行|い}く'], answer: '{都合|つごう}のいい{日|ひ}に○をつけて、{子|こ}どもに{持|も}って{行|い}かせる' }
        ]
      }
    ]
  });
})();
