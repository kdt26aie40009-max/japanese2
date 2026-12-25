/**
 * 番外編「日本のネット文化」の4択クイズ（学校向け）。通常学習の904問とは独立したデータで、問題IDの登録・学習記録・コインに接続しない。
 *
 * 1問の形：id（ncq- で始まる。公開後は固定）、type（meaning=意味 / usage=適切な使い方 / history=文化史）、
 *   ref（根拠にした辞典記事 net-* または年表項目 tl-*。事実はそこに書かれ出典確認済みの内容だけを使う）、
 *   q、choices（4つ。先頭が正解で、表示時に並べ替える）、explain、uncertain（由来・年に諸説があるときの注記）、
 *   meaning（en/zh/ko/vi/ne/id の訳。choices は同じ順番）。
 * 作品の歌詞・台詞・画像は使わない。人を見下す言葉は「相手に向けて使わない」ことだけを問う。
 * 作成 2026-12-21。人のレビュー前。
 */
IJC.registerData('netCultureQuiz', [
  {
    "id": "ncq-a-imode-history",
    "type": "history",
    "ref": "net-imode",
    "q": "{携帯|けいたい}{電話|でんわ}でメールやウェブを{見|み}られる「iモード」を、NTTドコモが{始|はじ}めたのは{何年|なんねん}ですか。",
    "choices": [
      "1999{年|ねん}",
      "1989{年|ねん}",
      "2007{年|ねん}",
      "2010{年|ねん}"
    ],
    "explain": "iモードは1999{年|ねん}にNTTドコモが{始|はじ}めたサービスです。2026{年|ねん}3{月|がつ}にサービスが{終|お}わりました。",
    "meaning": {
      "en": {
        "q": "In what year did NTT Docomo launch 'i-mode', a service for using email and the web on mobile phones?",
        "choices": [
          "1999",
          "1989",
          "2007",
          "2010"
        ],
        "explain": "NTT Docomo launched i-mode in 1999. The service ended in March 2026."
      },
      "zh": {
        "q": "NTT Docomo 推出可以用手机收发邮件、浏览网页的“i-mode”服务是在哪一年？",
        "choices": [
          "1999年",
          "1989年",
          "2007年",
          "2010年"
        ],
        "explain": "NTT Docomo 于1999年推出了 i-mode。这项服务已于2026年3月结束。"
      },
      "ko": {
        "q": "휴대전화로 메일과 웹을 이용할 수 있는 'i모드(i-mode)'를 NTT 도코모가 시작한 해는 언제입니까?",
        "choices": [
          "1999년",
          "1989년",
          "2007년",
          "2010년"
        ],
        "explain": "NTT 도코모는 1999년에 i모드를 시작했습니다. 이 서비스는 2026년 3월에 종료되었습니다."
      },
      "vi": {
        "q": "NTT Docomo bắt đầu dịch vụ 'i-mode' (dùng email và xem web trên điện thoại di động) vào năm nào?",
        "choices": [
          "Năm 1999",
          "Năm 1989",
          "Năm 2007",
          "Năm 2010"
        ],
        "explain": "NTT Docomo bắt đầu dịch vụ i-mode vào năm 1999. Dịch vụ này đã kết thúc vào tháng 3 năm 2026."
      },
      "ne": {
        "q": "मोबाइल फोनमा इमेल र वेब प्रयोग गर्न मिल्ने 'i-mode' सेवा NTT Docomo ले कुन वर्ष सुरु गरेको थियो?",
        "choices": [
          "सन् 1999",
          "सन् 1989",
          "सन् 2007",
          "सन् 2010"
        ],
        "explain": "NTT Docomo ले सन् 1999 मा i-mode सुरु गरेको थियो। यो सेवा मार्च 2026 मा बन्द भयो।"
      },
      "id": {
        "q": "Pada tahun berapa NTT Docomo memulai 'i-mode', layanan untuk memakai email dan web di ponsel?",
        "choices": [
          "Tahun 1999",
          "Tahun 1989",
          "Tahun 2007",
          "Tahun 2010"
        ],
        "explain": "NTT Docomo memulai i-mode pada tahun 1999. Layanan ini berakhir pada Maret 2026."
      }
    }
  },
  {
    "id": "ncq-a-repost-history",
    "type": "history",
    "ref": "net-repost",
    "q": "Twitterの{名前|なまえ}が「X」に{変|か}わり、「リツイート」が「リポスト」という{名前|なまえ}になったのは{何年|なんねん}ですか。",
    "choices": [
      "2023{年|ねん}",
      "2009{年|ねん}",
      "2017{年|ねん}",
      "2020{年|ねん}"
    ],
    "explain": "2023{年|ねん}にTwitterの{名前|なまえ}が「X」に{変|か}わったとき、「リポスト」という{名前|なまえ}になりました。{公式|こうしき}のリツイートボタンができたのは2009{年|ねん}です。",
    "meaning": {
      "en": {
        "q": "In what year was Twitter renamed 'X' and 'retweet' renamed 'repost'?",
        "choices": [
          "2023",
          "2009",
          "2017",
          "2020"
        ],
        "explain": "When Twitter was renamed 'X' in 2023, the feature became 'repost'. The official retweet button was added in 2009."
      },
      "zh": {
        "q": "Twitter 改名为“X”、“转推（retweet）”改名为“转帖（repost）”是在哪一年？",
        "choices": [
          "2023年",
          "2009年",
          "2017年",
          "2020年"
        ],
        "explain": "2023年 Twitter 改名为“X”时，这个功能改名为“repost”。官方的转推按钮是2009年推出的。"
      },
      "ko": {
        "q": "트위터(Twitter)의 이름이 'X'로 바뀌고 '리트윗'이 '리포스트'라는 이름이 된 해는 언제입니까?",
        "choices": [
          "2023년",
          "2009년",
          "2017년",
          "2020년"
        ],
        "explain": "2023년에 트위터의 이름이 'X'로 바뀌면서 '리포스트'라는 이름이 되었습니다. 공식 리트윗 버튼이 생긴 것은 2009년입니다."
      },
      "vi": {
        "q": "Twitter đổi tên thành 'X' và 'retweet' đổi tên thành 'repost' (riposuto) vào năm nào?",
        "choices": [
          "Năm 2023",
          "Năm 2009",
          "Năm 2017",
          "Năm 2020"
        ],
        "explain": "Năm 2023, khi Twitter đổi tên thành 'X', chức năng này được đổi tên thành 'repost'. Nút retweet chính thức có từ năm 2009."
      },
      "ne": {
        "q": "Twitter को नाम 'X' भएर 'retweet' को नाम 'repost' (riposuto) भएको कुन वर्ष हो?",
        "choices": [
          "सन् 2023",
          "सन् 2009",
          "सन् 2017",
          "सन् 2020"
        ],
        "explain": "सन् 2023 मा Twitter को नाम 'X' भएपछि यो सुविधाको नाम 'repost' भयो। आधिकारिक retweet बटन सन् 2009 मा आएको थियो।"
      },
      "id": {
        "q": "Pada tahun berapa Twitter berganti nama menjadi 'X' dan 'retweet' berganti nama menjadi 'repost' (riposuto)?",
        "choices": [
          "Tahun 2023",
          "Tahun 2009",
          "Tahun 2017",
          "Tahun 2020"
        ],
        "explain": "Saat Twitter berganti nama menjadi 'X' pada tahun 2023, fitur ini menjadi 'repost'. Tombol retweet resmi dibuat pada tahun 2009."
      }
    }
  },
  {
    "id": "ncq-a-kusa-meaning",
    "type": "meaning",
    "ref": "net-w-kusa",
    "q": "ネットで「それは{草|くさ}。」と{書|か}くとき、「{草|くさ}」はどんな{意味|いみ}ですか。",
    "choices": [
      "おもしろい・{笑|わら}える",
      "つまらない・{退屈|たいくつ}だ",
      "{悲|かな}しい・{泣|な}きたい",
      "{知|し}らない・{興味|きょうみ}がない"
    ],
    "explain": "「www」が{草|くさ}が{生|は}えているように{見|み}えることから、「{草|くさ}」は「おもしろい」という{意味|いみ}になりました。{親|した}しい{人|ひと}とのチャットだけで{使|つか}います。",
    "meaning": {
      "en": {
        "q": "Online, what does 'kusa' (literally 'grass') mean in 'Sore wa kusa.'?",
        "choices": [
          "Funny / it makes me laugh",
          "Boring / dull",
          "Sad / I want to cry",
          "I don't know / I don't care"
        ],
        "explain": "'www' looks like grass growing, so 'kusa' (grass) came to mean 'funny'. Use it only in chats with close friends."
      },
      "zh": {
        "q": "网上写“Sore wa kusa（それは草）”时，“kusa（草）”是什么意思？",
        "choices": [
          "有趣、好笑",
          "无聊、乏味",
          "难过、想哭",
          "不知道、没兴趣"
        ],
        "explain": "因为“www”看起来像长出来的草，所以“草”有了“好笑”的意思。只在和亲近的人聊天时使用。"
      },
      "ko": {
        "q": "인터넷에서 'Sore wa kusa(それは草)'라고 쓸 때 'kusa(草, 풀)'는 무슨 뜻입니까?",
        "choices": [
          "재미있다, 웃기다",
          "지루하다, 따분하다",
          "슬프다, 울고 싶다",
          "모르겠다, 관심 없다"
        ],
        "explain": "'www'가 풀이 자란 것처럼 보여서 'kusa(풀)'가 '웃기다'라는 뜻이 되었습니다. 친한 사람과의 채팅에서만 씁니다."
      },
      "vi": {
        "q": "Trên mạng, khi viết 'Sore wa kusa.', từ 'kusa' (nghĩa gốc là 'cỏ') có nghĩa là gì?",
        "choices": [
          "Buồn cười, thú vị",
          "Nhàm chán, tẻ nhạt",
          "Buồn, muốn khóc",
          "Không biết, không quan tâm"
        ],
        "explain": "Vì 'www' trông giống như cỏ mọc, nên 'kusa' (cỏ) mang nghĩa 'buồn cười'. Chỉ dùng khi nhắn tin với người thân thiết."
      },
      "ne": {
        "q": "अनलाइनमा 'Sore wa kusa.' लेख्दा 'kusa' (शाब्दिक अर्थ 'घाँस') को अर्थ के हो?",
        "choices": [
          "रमाइलो, हाँसो उठ्ने",
          "बोरिङ, नीरस",
          "दुःखी, रुन मन लाग्ने",
          "थाहा छैन, चासो छैन"
        ],
        "explain": "'www' घाँस उम्रेको जस्तो देखिने भएकाले 'kusa' (घाँस) को अर्थ 'रमाइलो' भयो। यो नजिकका मानिससँगको च्याटमा मात्र प्रयोग गरिन्छ।"
      },
      "id": {
        "q": "Di internet, apa arti 'kusa' (secara harfiah 'rumput') dalam 'Sore wa kusa.'?",
        "choices": [
          "Lucu, bikin tertawa",
          "Membosankan, garing",
          "Sedih, ingin menangis",
          "Tidak tahu, tidak tertarik"
        ],
        "explain": "Karena 'www' terlihat seperti rumput yang tumbuh, 'kusa' (rumput) menjadi berarti 'lucu'. Gunakan hanya dalam chat dengan orang dekat."
      }
    }
  },
  {
    "id": "ncq-a-kidoku-meaning",
    "type": "meaning",
    "ref": "net-kidoku-suru",
    "q": "「{既読|きどく}スルー」とはどういう{意味|いみ}ですか。",
    "choices": [
      "メッセージを{読|よ}んだのに{返事|へんじ}をしないこと",
      "メッセージを{開|ひら}かないまま{返事|へんじ}をしないこと",
      "メッセージを{読|よ}んですぐに{返事|へんじ}をすること",
      "メッセージを{送|おく}ったあとで{消|け}してしまうこと"
    ],
    "explain": "{相手|あいて}が{読|よ}むと「{既読|きどく}」と{表示|ひょうじ}される{機能|きのう}から{生|う}まれたことばです。{開|ひら}かないまま{返事|へんじ}をしないことは「{未読|みどく}スルー」と{言|い}います。",
    "meaning": {
      "en": {
        "q": "What does 'kidoku surū' mean?",
        "choices": [
          "Reading a message but not replying",
          "Not opening a message and not replying",
          "Reading a message and replying right away",
          "Deleting a message after sending it"
        ],
        "explain": "It comes from the app feature that shows 'kidoku' (read) when the other person reads your message. Not replying without even opening it is called 'midoku surū'."
      },
      "zh": {
        "q": "“kidoku surū（既読スルー）”是什么意思？",
        "choices": [
          "看了消息却不回复",
          "没打开消息也不回复",
          "看了消息马上回复",
          "发送消息后又删掉"
        ],
        "explain": "这个词来自聊天软件中对方读过后会显示“已读（既読）”的功能。没打开消息就不回复叫“midoku surū（未読スルー）”。"
      },
      "ko": {
        "q": "'kidoku surū(既読スルー)'는 무슨 뜻입니까?",
        "choices": [
          "메시지를 읽고도 답장을 하지 않는 것",
          "메시지를 열지 않고 답장도 하지 않는 것",
          "메시지를 읽고 바로 답장을 하는 것",
          "메시지를 보낸 뒤에 지워 버리는 것"
        ],
        "explain": "상대가 읽으면 '既読(읽음)'이라고 표시되는 기능에서 생긴 말입니다. 열어 보지도 않고 답장을 하지 않는 것은 'midoku surū(未読スルー)'라고 합니다."
      },
      "vi": {
        "q": "'Kidoku surū' có nghĩa là gì?",
        "choices": [
          "Đã đọc tin nhắn nhưng không trả lời",
          "Không mở tin nhắn và không trả lời",
          "Đọc tin nhắn và trả lời ngay",
          "Gửi tin nhắn rồi xóa đi"
        ],
        "explain": "Từ này xuất phát từ chức năng hiển thị 'kidoku' (đã đọc) khi người kia đọc tin nhắn. Không mở tin nhắn mà cũng không trả lời gọi là 'midoku surū'."
      },
      "ne": {
        "q": "'Kidoku surū' को अर्थ के हो?",
        "choices": [
          "सन्देश पढेर पनि जवाफ नदिनु",
          "सन्देश नखोली जवाफ नदिनु",
          "सन्देश पढेर तुरुन्तै जवाफ दिनु",
          "सन्देश पठाएपछि मेटाइदिनु"
        ],
        "explain": "अर्को व्यक्तिले पढेपछि 'kidoku' (पढिसकेको) देखाउने एपको सुविधाबाट यो शब्द बनेको हो। सन्देश नखोली जवाफ नदिनुलाई 'midoku surū' भनिन्छ।"
      },
      "id": {
        "q": "Apa arti 'kidoku surū'?",
        "choices": [
          "Membaca pesan tetapi tidak membalas",
          "Tidak membuka pesan dan tidak membalas",
          "Membaca pesan lalu langsung membalas",
          "Menghapus pesan setelah mengirimnya"
        ],
        "explain": "Kata ini berasal dari fitur aplikasi yang menampilkan 'kidoku' (sudah dibaca) saat lawan bicara membaca pesan. Tidak membalas tanpa membuka pesan disebut 'midoku surū'."
      }
    }
  },
  {
    "id": "ncq-a-pien-meaning",
    "type": "meaning",
    "ref": "net-pien",
    "q": "「ぴえん」はどんなときに{使|つか}うことばですか。",
    "choices": [
      "{少|すこ}し{悲|かな}しいときや{泣|な}きそうなとき",
      "とても{怒|おこ}っていて{許|ゆる}せないとき",
      "おなかがすいて{何|なに}か{食|た}べたいとき",
      "{眠|ねむ}くて{早|はや}く{寝|ね}たいとき"
    ],
    "explain": "ぴえんは{小|ちい}さくかわいく{泣|な}く{声|こえ}を{表|あらわ}すことばで、うれしくて{泣|な}きそうなときにも{使|つか}います。{本当|ほんとう}に{深刻|しんこく}な{悲|かな}しみには{使|つか}いません。",
    "meaning": {
      "en": {
        "q": "When do people use the word 'pien'?",
        "choices": [
          "When a bit sad or about to cry",
          "When very angry and unforgiving",
          "When hungry and wanting to eat",
          "When sleepy and wanting to go to bed"
        ],
        "explain": "'Pien' imitates a small, cute crying sound, and it is also used when you are about to cry from happiness. It is not used for truly serious sadness."
      },
      "zh": {
        "q": "“pien（ぴえん）”在什么时候使用？",
        "choices": [
          "有点难过或快要哭的时候",
          "非常生气、无法原谅的时候",
          "肚子饿了、想吃东西的时候",
          "很困、想早点睡觉的时候"
        ],
        "explain": "“ぴえん”是模仿小声可爱地哭的声音，高兴得快哭时也可以用。真正严重的悲伤不用这个词。"
      },
      "ko": {
        "q": "'pien(ぴえん)'은 어떤 때 쓰는 말입니까?",
        "choices": [
          "조금 슬플 때나 울 것 같을 때",
          "몹시 화가 나서 용서할 수 없을 때",
          "배가 고파서 뭔가 먹고 싶을 때",
          "졸려서 빨리 자고 싶을 때"
        ],
        "explain": "'ぴえん'은 작고 귀엽게 우는 소리를 나타내는 말로, 기뻐서 울 것 같을 때도 씁니다. 정말 심각한 슬픔에는 쓰지 않습니다."
      },
      "vi": {
        "q": "Từ 'pien' được dùng khi nào?",
        "choices": [
          "Khi hơi buồn hoặc sắp khóc",
          "Khi rất tức giận, không tha thứ được",
          "Khi đói bụng và muốn ăn gì đó",
          "Khi buồn ngủ và muốn đi ngủ sớm"
        ],
        "explain": "'Pien' mô phỏng tiếng khóc nhỏ và dễ thương, cũng dùng khi vui đến mức muốn khóc. Không dùng cho nỗi buồn thật sự nghiêm trọng."
      },
      "ne": {
        "q": "'Pien' शब्द कहिले प्रयोग गरिन्छ?",
        "choices": [
          "अलिकति दुःखी हुँदा वा रुन लाग्दा",
          "धेरै रिसाएर माफ गर्न नसक्दा",
          "भोक लागेर केही खान मन लाग्दा",
          "निद्रा लागेर चाँडै सुत्न मन लाग्दा"
        ],
        "explain": "'Pien' सानो र प्यारो रुने आवाज जनाउने शब्द हो, खुसीले रुन लाग्दा पनि प्रयोग गरिन्छ। साँच्चै गम्भीर दुःखमा यो प्रयोग गरिँदैन।"
      },
      "id": {
        "q": "Kapan kata 'pien' digunakan?",
        "choices": [
          "Saat agak sedih atau hampir menangis",
          "Saat sangat marah dan tidak memaafkan",
          "Saat lapar dan ingin makan sesuatu",
          "Saat mengantuk dan ingin cepat tidur"
        ],
        "explain": "'Pien' menirukan suara tangis yang kecil dan imut, dan juga dipakai saat hampir menangis karena senang. Kata ini tidak dipakai untuk kesedihan yang benar-benar serius."
      }
    }
  },
  {
    "id": "ncq-a-shikakatan-meaning",
    "type": "meaning",
    "ref": "net-shika-katan",
    "q": "「{冬|ふゆ}はこたつしか{勝|か}たん。」の「〜しか{勝|か}たん」はどんな{意味|いみ}ですか。",
    "choices": [
      "〜がいちばんだ・{最高|さいこう}だ",
      "〜には{絶対|ぜったい}に{負|ま}けない",
      "〜しか{持|も}っていない",
      "〜はあまり{好|す}きではない"
    ],
    "explain": "「{勝|か}たん」は「{勝|か}たない」のくだけた{形|かたち}で、「〜に{勝|か}てるものはない」、つまり「〜が{最高|さいこう}だ」という{意味|いみ}です。{目上|めうえ}の{人|ひと}には{使|つか}いません。",
    "meaning": {
      "en": {
        "q": "In 'Fuyu wa kotatsu shika katan.', what does '~shika katan' mean?",
        "choices": [
          "~ is the best / the greatest",
          "I will never lose to ~",
          "~ is the only thing I own",
          "I don't really like ~"
        ],
        "explain": "'Katan' is a casual form of 'katanai' (doesn't win), so it means 'nothing beats ~', that is, '~ is the best'. Don't use it with people above you."
      },
      "zh": {
        "q": "“Fuyu wa kotatsu shika katan.（冬はこたつしか勝たん）”中的“~shika katan”是什么意思？",
        "choices": [
          "~是最好的、最棒的",
          "绝对不会输给~",
          "只拥有~",
          "不太喜欢~"
        ],
        "explain": "“勝たん”是“勝たない（赢不了）”的随意说法，意思是“没有什么能赢过~”，也就是“~最棒”。不要对长辈或上级使用。"
      },
      "ko": {
        "q": "'Fuyu wa kotatsu shika katan(冬はこたつしか勝たん)'에서 '~shika katan'은 무슨 뜻입니까?",
        "choices": [
          "~가 최고다, 제일이다",
          "~에게는 절대 지지 않는다",
          "~밖에 가지고 있지 않다",
          "~는 별로 좋아하지 않는다"
        ],
        "explain": "'勝たん'은 '勝たない(이기지 않는다)'의 편한 형태로, '~를 이길 것은 없다', 즉 '~가 최고다'라는 뜻입니다. 윗사람에게는 쓰지 않습니다."
      },
      "vi": {
        "q": "Trong câu 'Fuyu wa kotatsu shika katan.', '~shika katan' có nghĩa là gì?",
        "choices": [
          "~ là nhất, là tuyệt nhất",
          "Nhất định không thua ~",
          "Chỉ có mỗi ~ mà thôi",
          "Không thích ~ lắm"
        ],
        "explain": "'Katan' là dạng thân mật của 'katanai' (không thắng), nghĩa là 'không gì thắng được ~', tức là '~ là tuyệt nhất'. Không dùng với người trên."
      },
      "ne": {
        "q": "'Fuyu wa kotatsu shika katan.' मा '~shika katan' को अर्थ के हो?",
        "choices": [
          "~ नै सबैभन्दा राम्रो हो",
          "~ सँग कहिल्यै हार्दिनँ",
          "मसँग ~ मात्र छ",
          "~ खासै मन पर्दैन"
        ],
        "explain": "'Katan' भनेको 'katanai' (जित्दैन) को अनौपचारिक रूप हो, त्यसैले यसको अर्थ '~ लाई कसैले जित्न सक्दैन', अर्थात् '~ नै उत्कृष्ट हो' हो। आफूभन्दा ठूला मानिससँग प्रयोग नगर्नुहोस्।"
      },
      "id": {
        "q": "Dalam 'Fuyu wa kotatsu shika katan.', apa arti '~shika katan'?",
        "choices": [
          "~ adalah yang terbaik",
          "Tidak akan pernah kalah dari ~",
          "Hanya punya ~ saja",
          "Kurang suka dengan ~"
        ],
        "explain": "'Katan' adalah bentuk santai dari 'katanai' (tidak menang), jadi artinya 'tidak ada yang bisa mengalahkan ~', yaitu '~ yang terbaik'. Jangan dipakai kepada orang yang lebih tinggi kedudukannya."
      }
    }
  },
  {
    "id": "ncq-a-emoi-meaning",
    "type": "meaning",
    "ref": "net-emoi",
    "q": "「この{夕焼|ゆうや}け、すごくエモい。」の「エモい」は、どんな{気持|きも}ちを{表|あらわ}しますか。",
    "choices": [
      "{心|こころ}が{動|うご}く、なつかしい、{切|せつ}ない",
      "{怖|こわ}くて、{早|はや}く{家|いえ}に{帰|かえ}りたい",
      "まぶしくて、{目|め}が{痛|いた}くなる",
      "{暑|あつ}くて、{気分|きぶん}が{悪|わる}くなる"
    ],
    "explain": "エモいは、{心|こころ}が{動|うご}く、なつかしい、{切|せつ}ないなど、ことばにしにくい{気持|きも}ちを{表|あらわ}します。{学校|がっこう}の{作文|さくぶん}や{仕事|しごと}では{具体的|ぐたいてき}なことばで{表|あらわ}しましょう。",
    "meaning": {
      "en": {
        "q": "In 'Kono yūyake, sugoku emoi.', what feeling does 'emoi' express?",
        "choices": [
          "Moved, nostalgic, bittersweet",
          "Scared, wanting to go home soon",
          "Dazzled, my eyes start to hurt",
          "Hot, starting to feel unwell"
        ],
        "explain": "'Emoi' expresses feelings that are hard to put into words, such as being moved, nostalgic or bittersweet. In school essays and at work, use more specific words."
      },
      "zh": {
        "q": "“Kono yūyake, sugoku emoi.（这片晚霞好emoi）”中的“emoi（エモい）”表示什么心情？",
        "choices": [
          "感动、怀念、伤感",
          "害怕、想早点回家",
          "刺眼、眼睛发疼",
          "很热、身体不舒服"
        ],
        "explain": "“エモい”表示感动、怀念、伤感等难以用语言表达的心情。在学校作文或工作中，要用更具体的词语表达。"
      },
      "ko": {
        "q": "'Kono yūyake, sugoku emoi.(이 노을, 엄청 emoi)'에서 'emoi(エモい)'는 어떤 기분을 나타냅니까?",
        "choices": [
          "마음이 움직이고, 그립고, 애틋하다",
          "무서워서 빨리 집에 가고 싶다",
          "눈이 부셔서 눈이 아파진다",
          "더워서 몸이 안 좋아진다"
        ],
        "explain": "'エモい'는 마음이 움직이거나 그립거나 애틋한 것처럼 말로 표현하기 어려운 기분을 나타냅니다. 학교 작문이나 일에서는 구체적인 말로 표현합시다."
      },
      "vi": {
        "q": "Trong câu 'Kono yūyake, sugoku emoi.', 'emoi' diễn tả cảm xúc gì?",
        "choices": [
          "Xúc động, hoài niệm, man mác buồn",
          "Sợ hãi, muốn mau về nhà",
          "Chói mắt, mắt bị đau",
          "Nóng nực, thấy khó chịu"
        ],
        "explain": "'Emoi' diễn tả những cảm xúc khó nói thành lời như xúc động, hoài niệm, man mác buồn. Trong bài văn ở trường hay công việc, hãy dùng từ ngữ cụ thể hơn."
      },
      "ne": {
        "q": "'Kono yūyake, sugoku emoi.' मा 'emoi' ले कस्तो भावना जनाउँछ?",
        "choices": [
          "मन छुने, पुरानो याद आउने, मीठो पीडा",
          "डर लागेर चाँडै घर जान मन लाग्ने",
          "चम्किलो भएर आँखा दुख्ने",
          "गर्मी भएर अस्वस्थ महसुस हुने"
        ],
        "explain": "'Emoi' ले मन छुने, पुरानो याद आउने, मीठो पीडा जस्ता शब्दमा भन्न गाह्रो भावना जनाउँछ। विद्यालयको निबन्ध वा कामको सन्दर्भमा अझ स्पष्ट शब्द प्रयोग गर्नुहोस्।"
      },
      "id": {
        "q": "Dalam 'Kono yūyake, sugoku emoi.', perasaan apa yang diungkapkan oleh 'emoi'?",
        "choices": [
          "Terharu, nostalgia, sendu",
          "Takut, ingin cepat pulang",
          "Silau, mata jadi sakit",
          "Panas, badan jadi tidak enak"
        ],
        "explain": "'Emoi' mengungkapkan perasaan yang sulit diucapkan, seperti terharu, nostalgia, atau sendu. Dalam karangan sekolah atau pekerjaan, gunakan kata yang lebih spesifik."
      }
    }
  },
  {
    "id": "ncq-a-numa-meaning",
    "type": "meaning",
    "ref": "net-numa",
    "q": "「このアニメ、{完全|かんぜん}に{沼|ぬま}った。」の「{沼|ぬま}る」はどんな{意味|いみ}ですか。",
    "choices": [
      "{深|ふか}くはまって{夢中|むちゅう}になる",
      "{見|み}るのが{嫌|いや}になってやめる",
      "{内容|ないよう}が{難|むずか}しくてわからない",
      "{友達|ともだち}に{強|つよ}くすすめられる"
    ],
    "explain": "{泥|どろ}に{足|あし}が{入|はい}ると{抜|ぬ}け{出|だ}しにくい「{沼|ぬま}」のイメージから、{趣味|しゅみ}などに{深|ふか}くはまることを{言|い}います。お{金|かね}や{時間|じかん}を{使|つか}いすぎないように{気|き}をつけましょう。",
    "meaning": {
      "en": {
        "q": "In 'Kono anime, kanzen ni numatta.', what does 'numaru' mean?",
        "choices": [
          "To get deeply hooked on something",
          "To get sick of watching and quit",
          "To find the story too hard to follow",
          "To be strongly recommended by a friend"
        ],
        "explain": "It comes from the image of a 'numa' (swamp) that is hard to get out of once your feet sink in, and means getting deeply into a hobby. Be careful not to spend too much money or time."
      },
      "zh": {
        "q": "“Kono anime, kanzen ni numatta.（这部动画我完全numatta了）”中的“numaru（沼る）”是什么意思？",
        "choices": [
          "深深着迷、沉迷其中",
          "看腻了、不想再看",
          "内容太难、看不懂",
          "被朋友强烈推荐"
        ],
        "explain": "这个词来自“沼泽（沼）”一旦陷进去就很难出来的印象，指深深迷上某种爱好等。注意不要花太多钱和时间。"
      },
      "ko": {
        "q": "'Kono anime, kanzen ni numatta.(이 애니, 완전히 numatta)'에서 'numaru(沼る)'는 무슨 뜻입니까?",
        "choices": [
          "깊이 빠져서 푹 몰두하다",
          "보기 싫어져서 그만두다",
          "내용이 어려워서 모르겠다",
          "친구에게 강하게 추천받다"
        ],
        "explain": "발이 빠지면 빠져나오기 어려운 '늪(沼)'의 이미지에서 생긴 말로, 취미 등에 깊이 빠지는 것을 말합니다. 돈이나 시간을 너무 많이 쓰지 않도록 조심합시다."
      },
      "vi": {
        "q": "Trong câu 'Kono anime, kanzen ni numatta.', 'numaru' có nghĩa là gì?",
        "choices": [
          "Mê mẩn, say mê sâu sắc",
          "Chán xem nên bỏ dở",
          "Nội dung khó, không hiểu",
          "Bị bạn bè giới thiệu nhiệt tình"
        ],
        "explain": "Từ này xuất phát từ hình ảnh 'numa' (đầm lầy) - đã sa chân vào thì khó thoát ra, chỉ việc say mê sâu vào một sở thích. Hãy cẩn thận đừng tiêu quá nhiều tiền và thời gian."
      },
      "ne": {
        "q": "'Kono anime, kanzen ni numatta.' मा 'numaru' को अर्थ के हो?",
        "choices": [
          "कुनै कुरामा गहिरो गरी लिप्त हुनु",
          "हेर्न मन नलागेर छोडिदिनु",
          "विषय गाह्रो भएर नबुझ्नु",
          "साथीले जोडदार सिफारिस गर्नु"
        ],
        "explain": "खुट्टा पसेपछि निस्कन गाह्रो हुने 'numa' (दलदल) को छविबाट यो शब्द बनेको हो, र कुनै शौकमा गहिरो गरी डुब्नुलाई जनाउँछ। धेरै पैसा वा समय खर्च नगर्न ध्यान दिनुहोस्।"
      },
      "id": {
        "q": "Dalam 'Kono anime, kanzen ni numatta.', apa arti 'numaru'?",
        "choices": [
          "Terjerumus dan sangat tergila-gila",
          "Bosan menonton lalu berhenti",
          "Isinya terlalu sulit dipahami",
          "Sangat direkomendasikan oleh teman"
        ],
        "explain": "Kata ini berasal dari gambaran 'numa' (rawa) yang sulit ditinggalkan begitu kaki masuk, dan berarti tenggelam dalam suatu hobi. Hati-hati agar tidak menghabiskan terlalu banyak uang atau waktu."
      }
    }
  },
  {
    "id": "ncq-a-madearu-meaning",
    "type": "meaning",
    "ref": "net-made-aru",
    "q": "「{全然|ぜんぜん}{勉強|べんきょう}してないから、{赤点|あかてん}まである。」の「〜まである」はどんな{意味|いみ}ですか。",
    "choices": [
      "〜になる{可能性|かのうせい}もある",
      "〜の{範囲|はんい}まで{終|お}わった",
      "〜はもう{持|も}っている",
      "〜には{絶対|ぜったい}にならない"
    ],
    "explain": "「そうなることも{十分|じゅうぶん}ありえる」という{意味|いみ}の、くだけた{言|い}い{方|かた}です。「ケーキまである」のような{普通|ふつう}の{使|つか}い{方|かた}とは{意味|いみ}がちがいます。",
    "meaning": {
      "en": {
        "q": "In 'Zenzen benkyō shitenai kara, akaten made aru.' (I haven't studied at all, so ~ a failing grade), what does '~made aru' mean?",
        "choices": [
          "~ could even happen",
          "I finished up to ~",
          "I already have ~",
          "~ will never happen"
        ],
        "explain": "It is a casual way of saying 'that could well happen'. It has a different meaning from the ordinary use, as in 'there is even cake'."
      },
      "zh": {
        "q": "“Zenzen benkyō shitenai kara, akaten made aru.（完全没复习，akaten made aru）”中的“~made aru”是什么意思？（akaten＝不及格）",
        "choices": [
          "甚至有可能会~",
          "已经学到~的范围",
          "已经拥有~",
          "绝对不会~"
        ],
        "explain": "这是“这种情况也完全有可能发生”的随意说法。和“连蛋糕都有（ケーキまである）”这种普通用法意思不同。"
      },
      "ko": {
        "q": "'Zenzen benkyō shitenai kara, akaten made aru.(공부를 전혀 안 해서 akaten made aru)'에서 '~made aru'는 무슨 뜻입니까? (akaten=낙제점)",
        "choices": [
          "~가 될 가능성도 있다",
          "~ 범위까지 끝냈다",
          "~는 이미 가지고 있다",
          "~는 절대 되지 않는다"
        ],
        "explain": "'그렇게 될 수도 충분히 있다'는 뜻의 편한 표현입니다. '케이크까지 있다(ケーキまである)' 같은 보통의 쓰임과는 뜻이 다릅니다."
      },
      "vi": {
        "q": "Trong câu 'Zenzen benkyō shitenai kara, akaten made aru.' (akaten = điểm trượt), '~made aru' có nghĩa là gì?",
        "choices": [
          "Thậm chí có thể ~",
          "Đã học xong đến phần ~",
          "Đã có sẵn ~ rồi",
          "Chắc chắn không bị ~"
        ],
        "explain": "Đây là cách nói thân mật với nghĩa 'chuyện đó hoàn toàn có thể xảy ra'. Nghĩa này khác với cách dùng thông thường như 'có cả bánh kem' (kēki made aru)."
      },
      "ne": {
        "q": "'Zenzen benkyō shitenai kara, akaten made aru.' (akaten = फेल हुने अङ्क) मा '~made aru' को अर्थ के हो?",
        "choices": [
          "~ हुन पनि सक्छ",
          "~ सम्मको भाग सकियो",
          "~ पहिले नै मसँग छ",
          "~ कहिल्यै हुँदैन"
        ],
        "explain": "यो 'त्यसो हुने पूरा सम्भावना छ' भन्ने अर्थको अनौपचारिक भनाइ हो। 'केक पनि छ' (kēki made aru) जस्तो सामान्य प्रयोगभन्दा यसको अर्थ फरक छ।"
      },
      "id": {
        "q": "Dalam 'Zenzen benkyō shitenai kara, akaten made aru.' (akaten = nilai merah), apa arti '~made aru'?",
        "choices": [
          "Bahkan bisa saja ~",
          "Sudah selesai sampai bagian ~",
          "Sudah punya ~",
          "Pasti tidak akan ~"
        ],
        "explain": "Ini cara bicara santai yang berarti 'hal itu sangat mungkin terjadi'. Artinya berbeda dengan pemakaian biasa seperti 'bahkan ada kue' (kēki made aru)."
      }
    }
  },
  {
    "id": "ncq-a-bazuru-meaning",
    "type": "meaning",
    "ref": "net-bazuru",
    "q": "「{昨日|きのう}{投稿|とうこう}した{猫|ねこ}の{写真|しゃしん}がバズった！」の「バズる」はどんな{意味|いみ}ですか。",
    "choices": [
      "{短|みじか}い{間|あいだ}にたくさんの{人|ひと}に{広|ひろ}まる",
      "たくさんの{人|ひと}から{批判|ひはん}が{集|あつ}まる",
      "{間違|まちが}えて{投稿|とうこう}を{消|け}してしまう",
      "{誰|だれ}にもまったく{見|み}てもらえない"
    ],
    "explain": "{英語|えいご}の「buzz」に「る」を{付|つ}けた{言葉|ことば}で、{投稿|とうこう}が{短|みじか}い{間|あいだ}に{広|ひろ}まり{注目|ちゅうもく}されることです。{悪|わる}い{話題|わだい}で{批判|ひはん}が{集|あつ}まるときは「{炎上|えんじょう}」と{言|い}うことが{多|おお}いです。",
    "meaning": {
      "en": {
        "q": "In 'Kinō tōkō shita neko no shashin ga bazutta!', what does 'bazuru' mean?",
        "choices": [
          "To spread to many people in a short time",
          "To receive a lot of criticism",
          "To delete a post by mistake",
          "To be seen by no one at all"
        ],
        "explain": "It is English 'buzz' plus '-ru', and means a post spreads quickly and gets attention. When criticism piles up over something bad, people usually say 'enjō' instead."
      },
      "zh": {
        "q": "“Kinō tōkō shita neko no shashin ga bazutta!（昨天发的猫咪照片bazutta了！）”中的“bazuru（バズる）”是什么意思？",
        "choices": [
          "在短时间内被很多人传播",
          "受到很多人的批评",
          "不小心把帖子删掉了",
          "完全没有任何人看"
        ],
        "explain": "这个词是英语“buzz”加上“る”，指帖子在短时间内传开、受到关注。因负面话题而招来批评时，一般说“炎上（enjō）”。"
      },
      "ko": {
        "q": "'Kinō tōkō shita neko no shashin ga bazutta!(어제 올린 고양이 사진이 bazutta!)'에서 'bazuru(バズる)'는 무슨 뜻입니까?",
        "choices": [
          "짧은 시간에 많은 사람에게 퍼지다",
          "많은 사람에게서 비판이 쏟아지다",
          "실수로 게시물을 지워 버리다",
          "아무도 전혀 봐 주지 않다"
        ],
        "explain": "영어 'buzz'에 'る'를 붙인 말로, 게시물이 짧은 시간에 퍼져 주목받는 것입니다. 나쁜 일로 비판이 몰릴 때는 보통 '炎上(enjō)'라고 합니다."
      },
      "vi": {
        "q": "Trong câu 'Kinō tōkō shita neko no shashin ga bazutta!', 'bazuru' có nghĩa là gì?",
        "choices": [
          "Lan truyền đến nhiều người trong thời gian ngắn",
          "Bị nhiều người chỉ trích",
          "Lỡ tay xóa mất bài đăng",
          "Hoàn toàn không ai xem"
        ],
        "explain": "Đây là từ tiếng Anh 'buzz' thêm '-ru', chỉ việc bài đăng lan nhanh và được chú ý. Khi bị chỉ trích dồn dập vì chuyện xấu, người ta thường nói 'enjō'."
      },
      "ne": {
        "q": "'Kinō tōkō shita neko no shashin ga bazutta!' मा 'bazuru' को अर्थ के हो?",
        "choices": [
          "छोटो समयमै धेरै मानिसमा फैलिनु",
          "धेरै मानिसबाट आलोचना आउनु",
          "गल्तीले पोस्ट मेटाइदिनु",
          "कसैले पनि नहेर्नु"
        ],
        "explain": "यो अङ्ग्रेजी 'buzz' मा '-ru' जोडेर बनेको शब्द हो, र पोस्ट छोटो समयमै फैलिएर चर्चामा आउनुलाई जनाउँछ। नराम्रो कुराले आलोचना थुप्रिँदा प्रायः 'enjō' भनिन्छ।"
      },
      "id": {
        "q": "Dalam 'Kinō tōkō shita neko no shashin ga bazutta!', apa arti 'bazuru'?",
        "choices": [
          "Tersebar ke banyak orang dalam waktu singkat",
          "Mendapat banyak kritik dari orang",
          "Tidak sengaja menghapus postingan",
          "Sama sekali tidak dilihat siapa pun"
        ],
        "explain": "Kata ini berasal dari bahasa Inggris 'buzz' ditambah '-ru', dan berarti postingan cepat menyebar dan menarik perhatian. Jika kritik menumpuk karena hal buruk, biasanya disebut 'enjō'."
      }
    }
  },
  {
    "id": "ncq-a-kiriban-meaning",
    "type": "meaning",
    "ref": "net-kiriban",
    "q": "{昔|むかし}の{個人|こじん}サイトで「キリ{番|ばん}を{踏|ふ}む」とは、どういうことですか。",
    "choices": [
      "{来|き}た{人|ひと}の{数|かず}のキリのいい{番号|ばんごう}に{当|あ}たる",
      "サイトの{管理人|かんりにん}として{登録|とうろく}してもらう",
      "{掲示板|けいじばん}にいちばん{最初|さいしょ}に{書|か}き{込|こ}む",
      "サイトのリンクを{間違|まちが}えて{押|お}してしまう"
    ],
    "explain": "アクセスカウンターが1000や7777のようなキリのいい{数字|すうじ}になったとき、それを{見|み}た{人|ひと}を{特別|とくべつ}に{扱|あつか}う{文化|ぶんか}がありました。",
    "meaning": {
      "en": {
        "q": "On old personal websites, what did 'kiriban o fumu' mean?",
        "choices": [
          "To hit a round number on the visitor counter",
          "To be registered as the site's administrator",
          "To be the very first to post on the message board",
          "To click a link on the site by mistake"
        ],
        "explain": "When the access counter reached a round number like 1000 or 7777, there was a custom of treating the visitor who saw it as special."
      },
      "zh": {
        "q": "在以前的个人网站上，“kiriban o fumu（キリ番を踏む）”是什么意思？",
        "choices": [
          "正好碰上访客人数的整数号码",
          "被登记为网站的管理员",
          "第一个在留言板上发帖",
          "不小心点错了网站链接"
        ],
        "explain": "当访问计数器变成1000或7777这样的整齐数字时，有特别对待看到这个数字的人的文化。"
      },
      "ko": {
        "q": "옛날 개인 사이트에서 'kiriban o fumu(キリ番を踏む)'란 어떤 것이었습니까?",
        "choices": [
          "방문자 수의 딱 떨어지는 번호에 당첨되는 것",
          "사이트 관리자로 등록되는 것",
          "게시판에 가장 먼저 글을 쓰는 것",
          "사이트 링크를 잘못 누르는 것"
        ],
        "explain": "방문자 카운터가 1000이나 7777처럼 딱 떨어지는 숫자가 되었을 때, 그것을 본 사람을 특별히 대하는 문화가 있었습니다."
      },
      "vi": {
        "q": "Trên các trang web cá nhân ngày xưa, 'kiriban o fumu' có nghĩa là gì?",
        "choices": [
          "Trúng con số tròn trên bộ đếm lượt truy cập",
          "Được đăng ký làm quản trị viên trang web",
          "Là người viết đầu tiên trên diễn đàn",
          "Lỡ bấm nhầm vào đường link của trang"
        ],
        "explain": "Khi bộ đếm truy cập đạt con số tròn như 1000 hay 7777, có văn hóa đối xử đặc biệt với người đã nhìn thấy con số đó."
      },
      "ne": {
        "q": "पुराना व्यक्तिगत वेबसाइटमा 'kiriban o fumu' को अर्थ के थियो?",
        "choices": [
          "आगन्तुक गन्तीको पूर्णाङ्क नम्बरमा पर्नु",
          "साइटको प्रशासकको रूपमा दर्ता हुनु",
          "सन्देश बोर्डमा सबैभन्दा पहिले लेख्नु",
          "साइटको लिङ्क गल्तीले थिच्नु"
        ],
        "explain": "पहुँच गन्ती 1000 वा 7777 जस्ता पूर्णाङ्क सङ्ख्यामा पुग्दा, त्यो देख्ने व्यक्तिलाई विशेष व्यवहार गर्ने संस्कृति थियो।"
      },
      "id": {
        "q": "Di situs pribadi zaman dulu, apa arti 'kiriban o fumu'?",
        "choices": [
          "Mendapat angka bulat pada penghitung pengunjung",
          "Didaftarkan sebagai pengelola situs",
          "Menjadi yang pertama menulis di papan pesan",
          "Tidak sengaja menekan tautan situs"
        ],
        "explain": "Saat penghitung akses mencapai angka bulat seperti 1000 atau 7777, ada budaya memperlakukan pengunjung yang melihatnya secara istimewa."
      }
    }
  },
  {
    "id": "ncq-a-guguru-usage",
    "type": "usage",
    "ref": "net-guguru",
    "q": "{学校|がっこう}のレポートに「ネットでググった」と{書|か}きたいとき、どう{書|か}くのが{適切|てきせつ}ですか。",
    "choices": [
      "インターネットで{検索|けんさく}した",
      "ネットでいっぱいググった",
      "とりあえずググってみた",
      "ネットでサクッとググった"
    ],
    "explain": "「ググる」は{少|すこ}しくだけた{言|い}い{方|かた}です。{仕事|しごと}の{文書|ぶんしょ}や{学校|がっこう}のレポートでは「{検索|けんさく}する」「{調|しら}べる」を{使|つか}いましょう。",
    "meaning": {
      "en": {
        "q": "You want to write 'I googled it (guguru)' in a school report. Which wording is appropriate?",
        "choices": [
          "Intānetto de kensaku shita (I searched on the internet)",
          "Netto de ippai gugutta (I googled a lot)",
          "Toriaezu gugutte mita (I just googled it)",
          "Netto de sakutto gugutta (I quickly googled it)"
        ],
        "explain": "'Guguru' is a somewhat casual word. In work documents and school reports, use 'kensaku suru' (search) or 'shiraberu' (look up)."
      },
      "zh": {
        "q": "想在学校的报告里写“在网上guguru（谷歌）了一下”时，怎么写比较合适？",
        "choices": [
          "在互联网上检索了（インターネットで検索した）",
          "在网上狂guguru了（いっぱいググった）",
          "先guguru了一下（とりあえずググってみた）",
          "在网上快速guguru了（サクッとググった）"
        ],
        "explain": "“ググる”是比较随意的说法。在工作文件或学校报告中，要用“検索する（检索）”“調べる（查）”。"
      },
      "ko": {
        "q": "학교 리포트에 '인터넷에서 guguru(구글링)했다'라고 쓰고 싶을 때, 어떻게 쓰는 것이 적절합니까?",
        "choices": [
          "인터넷에서 검색했다 (インターネットで検索した)",
          "인터넷에서 잔뜩 guguru했다 (いっぱいググった)",
          "일단 guguru해 봤다 (とりあえずググってみた)",
          "인터넷에서 휙 guguru했다 (サクッとググった)"
        ],
        "explain": "'ググる'는 조금 편한 표현입니다. 업무 문서나 학교 리포트에서는 '検索する(검색하다)', '調べる(조사하다)'를 씁시다."
      },
      "vi": {
        "q": "Khi muốn viết 'đã guguru (google) trên mạng' trong bài báo cáo ở trường, nên viết thế nào cho phù hợp?",
        "choices": [
          "Intānetto de kensaku shita (đã tìm kiếm trên Internet)",
          "Netto de ippai gugutta (đã google rất nhiều)",
          "Toriaezu gugutte mita (cứ thử google đã)",
          "Netto de sakutto gugutta (google nhanh một cái)"
        ],
        "explain": "'Guguru' là cách nói hơi thân mật. Trong văn bản công việc hay báo cáo ở trường, hãy dùng 'kensaku suru' (tìm kiếm) hoặc 'shiraberu' (tra cứu)."
      },
      "ne": {
        "q": "विद्यालयको रिपोर्टमा 'इन्टरनेटमा guguru (गुगल) गरेँ' लेख्न चाहँदा कसरी लेख्नु उपयुक्त हुन्छ?",
        "choices": [
          "Intānetto de kensaku shita (इन्टरनेटमा खोजेँ)",
          "Netto de ippai gugutta (धेरै गुगल गरेँ)",
          "Toriaezu gugutte mita (त्यसै गुगल गरेर हेरेँ)",
          "Netto de sakutto gugutta (फटाफट गुगल गरेँ)"
        ],
        "explain": "'Guguru' अलि अनौपचारिक शब्द हो। कामका कागजात वा विद्यालयको रिपोर्टमा 'kensaku suru' (खोज्नु) वा 'shiraberu' (पत्ता लगाउनु) प्रयोग गर्नुहोस्।"
      },
      "id": {
        "q": "Saat ingin menulis 'saya guguru (googling) di internet' dalam laporan sekolah, bagaimana penulisan yang tepat?",
        "choices": [
          "Intānetto de kensaku shita (saya mencari di internet)",
          "Netto de ippai gugutta (saya banyak googling)",
          "Toriaezu gugutte mita (saya coba googling saja)",
          "Netto de sakutto gugutta (saya googling sebentar)"
        ],
        "explain": "'Guguru' adalah cara bicara yang agak santai. Dalam dokumen kerja dan laporan sekolah, gunakan 'kensaku suru' (mencari) atau 'shiraberu' (memeriksa)."
      }
    }
  },
  {
    "id": "ncq-a-kakusan-usage",
    "type": "usage",
    "ref": "net-kakusan",
    "q": "SNSで、{本当|ほんとう}かどうかわからない{情報|じょうほう}を{見|み}つけました。{拡散|かくさん}する{前|まえ}に、どうするのがよいですか。",
    "choices": [
      "{情報|じょうほう}の{出|で}どころを{確|たし}かめる",
      "すぐにたくさんの{人|ひと}に{広|ひろ}める",
      "{内容|ないよう}を{少|すこ}し{変|か}えてから{広|ひろ}める",
      "おもしろければ{確|たし}かめずに{広|ひろ}める"
    ],
    "explain": "{本当|ほんとう}かどうかわからない{情報|じょうほう}を{拡散|かくさん}すると、うそが{広|ひろ}まって{誰|だれ}かを{困|こま}らせることがあります。{拡散|かくさん}する{前|まえ}に、{情報|じょうほう}の{出|で}どころを{確|たし}かめましょう。",
    "meaning": {
      "en": {
        "q": "On social media, you found information that may or may not be true. What should you do before 'kakusan' (spreading it)?",
        "choices": [
          "Check where the information came from",
          "Spread it to many people right away",
          "Change it a little, then spread it",
          "Spread it without checking if it is fun"
        ],
        "explain": "Spreading information that may not be true can spread lies and cause trouble for someone. Before sharing, check the source of the information."
      },
      "zh": {
        "q": "在社交网站上看到一条不知真假的信息。在“kakusan（拡散，转发扩散）”之前应该怎么做？",
        "choices": [
          "确认信息的出处",
          "马上传给很多人",
          "稍微改一下内容再传",
          "只要有趣就不确认直接传"
        ],
        "explain": "扩散不知真假的信息，可能会让谣言传开、给别人带来麻烦。扩散之前要先确认信息的出处。"
      },
      "ko": {
        "q": "SNS에서 사실인지 아닌지 모르는 정보를 발견했습니다. 'kakusan(拡散, 퍼뜨리기)'하기 전에 어떻게 하는 것이 좋습니까?",
        "choices": [
          "정보의 출처를 확인한다",
          "바로 많은 사람에게 퍼뜨린다",
          "내용을 조금 바꾼 다음 퍼뜨린다",
          "재미있으면 확인하지 않고 퍼뜨린다"
        ],
        "explain": "사실인지 모르는 정보를 퍼뜨리면 거짓이 퍼져서 누군가를 곤란하게 할 수 있습니다. 퍼뜨리기 전에 정보의 출처를 확인합시다."
      },
      "vi": {
        "q": "Bạn thấy trên mạng xã hội một thông tin không biết thật hay giả. Trước khi 'kakusan' (lan truyền), nên làm gì?",
        "choices": [
          "Kiểm tra nguồn gốc của thông tin",
          "Lan truyền ngay cho thật nhiều người",
          "Sửa nội dung một chút rồi lan truyền",
          "Nếu thú vị thì lan truyền luôn, không cần kiểm tra"
        ],
        "explain": "Lan truyền thông tin không rõ thật giả có thể làm tin sai lan rộng và gây phiền cho ai đó. Trước khi lan truyền, hãy kiểm tra nguồn gốc thông tin."
      },
      "ne": {
        "q": "सामाजिक सञ्जालमा साँचो हो कि होइन थाहा नभएको जानकारी भेट्नुभयो। 'kakusan' (फैलाउनु) अघि के गर्नु राम्रो हुन्छ?",
        "choices": [
          "जानकारीको स्रोत जाँच्ने",
          "तुरुन्तै धेरै मानिसमा फैलाउने",
          "विषयवस्तु अलिकति बदलेर फैलाउने",
          "रमाइलो छ भने नजाँची फैलाउने"
        ],
        "explain": "साँचो हो कि होइन थाहा नभएको जानकारी फैलाउँदा झूटो कुरा फैलिएर कसैलाई समस्या पर्न सक्छ। फैलाउनुअघि जानकारीको स्रोत जाँच्नुहोस्।"
      },
      "id": {
        "q": "Di media sosial, Anda menemukan informasi yang belum jelas benar atau tidak. Apa yang sebaiknya dilakukan sebelum 'kakusan' (menyebarkannya)?",
        "choices": [
          "Memeriksa sumber informasinya",
          "Langsung menyebarkannya ke banyak orang",
          "Mengubah isinya sedikit lalu menyebarkan",
          "Kalau menarik, sebarkan tanpa memeriksa"
        ],
        "explain": "Menyebarkan informasi yang belum jelas kebenarannya bisa menyebarkan kebohongan dan menyusahkan orang lain. Sebelum menyebarkan, periksa sumber informasinya."
      }
    }
  },
  {
    "id": "ncq-a-mute-usage",
    "type": "usage",
    "ref": "net-mute",
    "q": "SNSでしつこいメッセージが{来|き}て、いやな{思|おも}いをしています。どうするのがよいですか。",
    "choices": [
      "ブロックして、{信頼|しんらい}できる{大人|おとな}に{相談|そうだん}する",
      "{相手|あいて}に{悪|わる}いので、がまんして{返事|へんじ}を{続|つづ}ける",
      "{同|おな}じようなメッセージを{相手|あいて}に{送|おく}り{返|かえ}す",
      "{誰|だれ}にも{言|い}わずに、{一人|ひとり}で{悩|なや}みつづける"
    ],
    "explain": "ミュートやブロックは、いやな{思|おも}いをしたときに{自分|じぶん}を{守|まも}るための{機能|きのう}なので、{遠慮|えんりょ}せずに{使|つか}ってかまいません。{家族|かぞく}や{先生|せんせい}など{信頼|しんらい}できる{大人|おとな}にも{相談|そうだん}しましょう。",
    "meaning": {
      "en": {
        "q": "You keep getting persistent messages on social media and it upsets you. What should you do?",
        "choices": [
          "Use 'burokku' (block) and talk to an adult you trust",
          "Keep replying patiently so as not to be rude",
          "Send the same kind of messages back to them",
          "Tell no one and keep worrying on your own"
        ],
        "explain": "'Myūto' (mute) and 'burokku' (block) are features for protecting yourself when something upsets you, so feel free to use them. Also talk to family, teachers or other adults you trust."
      },
      "zh": {
        "q": "在社交网站上一直收到纠缠不休的消息，让你很不舒服。应该怎么做？",
        "choices": [
          "使用“burokku（屏蔽）”，并找信任的大人商量",
          "怕对不起对方，忍着继续回复",
          "给对方发回同样的消息",
          "不告诉任何人，一个人烦恼"
        ],
        "explain": "“静音（ミュート）”和“屏蔽（ブロック）”是遇到不愉快时保护自己的功能，可以放心使用。也要找家人、老师等信任的大人商量。"
      },
      "ko": {
        "q": "SNS에서 끈질긴 메시지가 와서 불쾌합니다. 어떻게 하는 것이 좋습니까?",
        "choices": [
          "'burokku(차단)'하고 믿을 수 있는 어른과 상담한다",
          "상대에게 미안하니까 참고 계속 답장한다",
          "비슷한 메시지를 상대에게 되돌려 보낸다",
          "아무에게도 말하지 않고 혼자 계속 고민한다"
        ],
        "explain": "'ミュート(뮤트)'와 'ブロック(차단)'은 불쾌한 일을 겪었을 때 자신을 지키기 위한 기능이므로 망설이지 말고 써도 됩니다. 가족이나 선생님 등 믿을 수 있는 어른과도 상담합시다."
      },
      "vi": {
        "q": "Bạn liên tục nhận tin nhắn quấy rầy trên mạng xã hội và thấy khó chịu. Nên làm gì?",
        "choices": [
          "'Burokku' (chặn) và hỏi ý kiến người lớn đáng tin cậy",
          "Ngại người ta nên cố chịu và tiếp tục trả lời",
          "Gửi lại cho người đó những tin nhắn tương tự",
          "Không nói với ai, một mình tiếp tục lo lắng"
        ],
        "explain": "'Myūto' (tắt tiếng) và 'burokku' (chặn) là chức năng để tự bảo vệ khi gặp chuyện khó chịu, nên cứ dùng mà không cần ngại. Hãy hỏi ý kiến gia đình, thầy cô hoặc người lớn đáng tin cậy."
      },
      "ne": {
        "q": "सामाजिक सञ्जालमा बारम्बार झर्को लाग्ने सन्देश आएर तपाईंलाई नराम्रो लागिरहेको छ। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "'burokku' (ब्लक) गरेर भरोसायोग्य वयस्कसँग सल्लाह गर्ने",
          "अर्कोलाई नराम्रो लाग्ला भनेर सहेर जवाफ दिइरहने",
          "उस्तै खालका सन्देश उसलाई फर्काएर पठाउने",
          "कसैलाई नभनी एक्लै चिन्ता गरिरहने"
        ],
        "explain": "'Myūto' (म्युट) र 'burokku' (ब्लक) नराम्रो अनुभव हुँदा आफूलाई जोगाउने सुविधा हुन्, त्यसैले नहिचकिचाई प्रयोग गर्न सकिन्छ। परिवार वा शिक्षकजस्ता भरोसायोग्य वयस्कसँग पनि सल्लाह गर्नुहोस्।"
      },
      "id": {
        "q": "Anda terus menerima pesan yang mengganggu di media sosial dan merasa tidak nyaman. Apa yang sebaiknya dilakukan?",
        "choices": [
          "'Burokku' (blokir) dan bicara dengan orang dewasa yang dipercaya",
          "Sungkan, jadi tetap sabar membalas pesannya",
          "Mengirim balik pesan yang serupa kepadanya",
          "Tidak bercerita kepada siapa pun dan terus cemas sendiri"
        ],
        "explain": "'Myūto' (bisukan) dan 'burokku' (blokir) adalah fitur untuk melindungi diri saat merasa tidak nyaman, jadi gunakan saja tanpa sungkan. Bicarakan juga dengan keluarga, guru, atau orang dewasa yang dipercaya."
      }
    }
  },
  {
    "id": "ncq-a-nau-usage",
    "type": "usage",
    "ref": "net-nau",
    "q": "{学校|がっこう}の{先生|せんせい}に「{今|いま}、{駅|えき}にいる」と{連絡|れんらく}します。どう{書|か}くのが{適切|てきせつ}ですか。",
    "choices": [
      "{今|いま}、{駅|えき}にいます。",
      "{駅|えき}なう。",
      "{駅|えき}わず。",
      "{先生|せんせい}、{駅|えき}なう！"
    ],
    "explain": "「〜なう」は「{今|いま}〜にいる」という{意味|いみ}のくだけた{言|い}い{方|かた}です。{職場|しょくば}や{学校|がっこう}への{連絡|れんらく}では、「{今|いま}、{駅|えき}にいます」のように{書|か}きましょう。",
    "meaning": {
      "en": {
        "q": "You are telling your teacher 'I'm at the station now'. Which is the appropriate way to write it?",
        "choices": [
          "Ima, eki ni imasu.",
          "Eki nau.",
          "Eki wazu.",
          "Sensei, eki nau!"
        ],
        "explain": "'~nau' is a casual way of saying 'I'm at ~ now'. When contacting your school or workplace, write it like 'Ima, eki ni imasu.'"
      },
      "zh": {
        "q": "要告诉学校老师“我现在在车站”。怎么写比较合适？",
        "choices": [
          "Ima, eki ni imasu.（今、駅にいます。）",
          "Eki nau.（駅なう。）",
          "Eki wazu.（駅わず。）",
          "Sensei, eki nau!（先生、駅なう！）"
        ],
        "explain": "“~なう（nau）”是“现在在~”的随意说法。给学校或工作单位联系时，要写成“今、駅にいます”这样。"
      },
      "ko": {
        "q": "학교 선생님께 '지금 역에 있다'고 연락합니다. 어떻게 쓰는 것이 적절합니까?",
        "choices": [
          "Ima, eki ni imasu.(今、駅にいます。)",
          "Eki nau.(駅なう。)",
          "Eki wazu.(駅わず。)",
          "Sensei, eki nau!(先生、駅なう！)"
        ],
        "explain": "'~なう(nau)'는 '지금 ~에 있다'는 뜻의 편한 표현입니다. 직장이나 학교에 연락할 때는 '今、駅にいます'처럼 씁시다."
      },
      "vi": {
        "q": "Bạn nhắn cho thầy cô ở trường rằng 'bây giờ em đang ở nhà ga'. Viết thế nào là phù hợp?",
        "choices": [
          "Ima, eki ni imasu.",
          "Eki nau.",
          "Eki wazu.",
          "Sensei, eki nau!"
        ],
        "explain": "'~nau' là cách nói thân mật với nghĩa 'bây giờ đang ở ~'. Khi liên lạc với trường học hay nơi làm việc, hãy viết như 'Ima, eki ni imasu.'"
      },
      "ne": {
        "q": "विद्यालयका शिक्षकलाई 'अहिले स्टेसनमा छु' भनेर खबर गर्दै हुनुहुन्छ। कसरी लेख्नु उपयुक्त हुन्छ?",
        "choices": [
          "Ima, eki ni imasu.",
          "Eki nau.",
          "Eki wazu.",
          "Sensei, eki nau!"
        ],
        "explain": "'~nau' भनेको 'अहिले ~ मा छु' भन्ने अनौपचारिक भनाइ हो। कार्यालय वा विद्यालयलाई खबर गर्दा 'Ima, eki ni imasu.' जस्तै लेख्नुहोस्।"
      },
      "id": {
        "q": "Anda memberi tahu guru di sekolah bahwa 'saya sedang di stasiun'. Bagaimana cara menulis yang tepat?",
        "choices": [
          "Ima, eki ni imasu.",
          "Eki nau.",
          "Eki wazu.",
          "Sensei, eki nau!"
        ],
        "explain": "'~nau' adalah cara santai untuk mengatakan 'sekarang sedang di ~'. Saat menghubungi sekolah atau tempat kerja, tulislah seperti 'Ima, eki ni imasu.'"
      }
    }
  },
  {
    "id": "ncq-a-mi-usage",
    "type": "usage",
    "ref": "net-mi",
    "q": "{先生|せんせい}の{話|はなし}を{聞|き}いて「わかりみが{深|ふか}い」と{思|おも}いました。{先生|せんせい}にはどう{言|い}うのが{適切|てきせつ}ですか。",
    "choices": [
      "よくわかります。",
      "わかりみが{深|ふか}いです。",
      "わかりみしかないです。",
      "まじでわかりみです。"
    ],
    "explain": "「〜み」は{友達|ともだち}どうしのSNSや{会話|かいわ}で{使|つか}うくだけた{言|い}い{方|かた}です。{目上|めうえ}の{人|ひと}や{仕事|しごと}では「よくわかります」と{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "Listening to your teacher, you thought 'wakarimi ga fukai' (I totally get it). What is the appropriate thing to say to the teacher?",
        "choices": [
          "Yoku wakarimasu.",
          "Wakarimi ga fukai desu.",
          "Wakarimi shika nai desu.",
          "Maji de wakarimi desu."
        ],
        "explain": "'~mi' is a casual style used on social media and in conversation between friends. With people above you or at work, say 'Yoku wakarimasu.'"
      },
      "zh": {
        "q": "听了老师的话，你觉得“wakarimi ga fukai（太懂了）”。对老师怎么说比较合适？",
        "choices": [
          "Yoku wakarimasu.（よくわかります。）",
          "Wakarimi ga fukai desu.（わかりみが深いです。）",
          "Wakarimi shika nai desu.（わかりみしかないです。）",
          "Maji de wakarimi desu.（まじでわかりみです。）"
        ],
        "explain": "“~み（mi）”是朋友之间在社交网站或聊天中用的随意说法。对长辈、上级或在工作中，要说“よくわかります”。"
      },
      "ko": {
        "q": "선생님 말씀을 듣고 'wakarimi ga fukai(완전 공감)'라고 생각했습니다. 선생님께는 어떻게 말하는 것이 적절합니까?",
        "choices": [
          "Yoku wakarimasu.(よくわかります。)",
          "Wakarimi ga fukai desu.(わかりみが深いです。)",
          "Wakarimi shika nai desu.(わかりみしかないです。)",
          "Maji de wakarimi desu.(まじでわかりみです。)"
        ],
        "explain": "'~み(mi)'는 친구끼리 SNS나 대화에서 쓰는 편한 표현입니다. 윗사람이나 업무에서는 'よくわかります'라고 말합시다."
      },
      "vi": {
        "q": "Nghe thầy cô nói, bạn nghĩ 'wakarimi ga fukai' (quá hiểu luôn). Nên nói với thầy cô thế nào cho phù hợp?",
        "choices": [
          "Yoku wakarimasu.",
          "Wakarimi ga fukai desu.",
          "Wakarimi shika nai desu.",
          "Maji de wakarimi desu."
        ],
        "explain": "'~mi' là cách nói thân mật dùng giữa bạn bè trên mạng xã hội hay khi trò chuyện. Với người trên hoặc trong công việc, hãy nói 'Yoku wakarimasu.'"
      },
      "ne": {
        "q": "शिक्षकको कुरा सुनेर तपाईंलाई 'wakarimi ga fukai' (एकदमै बुझेँ) लाग्यो। शिक्षकलाई कसरी भन्नु उपयुक्त हुन्छ?",
        "choices": [
          "Yoku wakarimasu.",
          "Wakarimi ga fukai desu.",
          "Wakarimi shika nai desu.",
          "Maji de wakarimi desu."
        ],
        "explain": "'~mi' साथीहरूबीच सामाजिक सञ्जाल वा कुराकानीमा प्रयोग गरिने अनौपचारिक भनाइ हो। आफूभन्दा ठूला मानिस वा काममा 'Yoku wakarimasu.' भन्नुहोस्।"
      },
      "id": {
        "q": "Mendengar penjelasan guru, Anda berpikir 'wakarimi ga fukai' (paham banget). Apa yang tepat diucapkan kepada guru?",
        "choices": [
          "Yoku wakarimasu.",
          "Wakarimi ga fukai desu.",
          "Wakarimi shika nai desu.",
          "Maji de wakarimi desu."
        ],
        "explain": "'~mi' adalah cara bicara santai di media sosial atau percakapan antarteman. Kepada orang yang lebih tinggi kedudukannya atau di tempat kerja, katakan 'Yoku wakarimasu.'"
      }
    }
  },
  {
    "id": "ncq-a-jidori-usage",
    "type": "usage",
    "ref": "net-jidori",
    "q": "{友達|ともだち}といっしょに{撮|と}った{自撮|じど}りをSNSに{載|の}せたいです。{載|の}せる{前|まえ}にすることとして、よいものはどれですか。",
    "choices": [
      "{写|うつ}っている{人|ひと}に{許可|きょか}をもらう",
      "{自分|じぶん}の{家|いえ}の{住所|じゅうしょ}を{書|か}き{足|た}す",
      "{学校|がっこう}の{名前|なまえ}をはっきり{書|か}く",
      "{何|なに}も{確|たし}かめずにすぐ{載|の}せる"
    ],
    "explain": "SNSに{載|の}せるときは、{一緒|いっしょ}に{写|うつ}った{人|ひと}に{許可|きょか}をもらいましょう。{背景|はいけい}から{住|す}んでいる{場所|ばしょ}がわからないかも{確|たし}かめます。",
    "meaning": {
      "en": {
        "q": "You want to post a 'jidori' (selfie) you took with friends on social media. What is a good thing to do before posting?",
        "choices": [
          "Get permission from the people in the photo",
          "Add your home address to the post",
          "Clearly write the name of your school",
          "Post it right away without checking anything"
        ],
        "explain": "When posting on social media, get permission from the people in the photo with you. Also check that the background doesn't reveal where you live."
      },
      "zh": {
        "q": "想把和朋友一起拍的“jidori（自拍）”发到社交网站上。发之前应该做的事是哪一个？",
        "choices": [
          "征得照片里的人的同意",
          "加上自己家的住址",
          "清楚写上学校的名字",
          "什么都不确认马上发"
        ],
        "explain": "发到社交网站时，要征得一起入镜的人的同意。还要确认从背景能不能看出你住在哪里。"
      },
      "ko": {
        "q": "친구와 함께 찍은 'jidori(셀카)'를 SNS에 올리고 싶습니다. 올리기 전에 할 일로 좋은 것은 무엇입니까?",
        "choices": [
          "사진에 찍힌 사람에게 허락을 받는다",
          "자기 집 주소를 덧붙여 쓴다",
          "학교 이름을 분명히 쓴다",
          "아무것도 확인하지 않고 바로 올린다"
        ],
        "explain": "SNS에 올릴 때는 함께 찍힌 사람에게 허락을 받읍시다. 배경으로 사는 곳을 알 수 있지 않은지도 확인합니다."
      },
      "vi": {
        "q": "Bạn muốn đăng ảnh 'jidori' (tự sướng) chụp cùng bạn bè lên mạng xã hội. Việc nên làm trước khi đăng là gì?",
        "choices": [
          "Xin phép những người có trong ảnh",
          "Ghi thêm địa chỉ nhà mình",
          "Ghi rõ tên trường của mình",
          "Đăng ngay mà không kiểm tra gì"
        ],
        "explain": "Khi đăng lên mạng xã hội, hãy xin phép những người chụp cùng. Cũng hãy kiểm tra xem phông nền có làm lộ nơi bạn sống không."
      },
      "ne": {
        "q": "साथीहरूसँग खिचेको 'jidori' (सेल्फी) सामाजिक सञ्जालमा राख्न चाहनुहुन्छ। राख्नुअघि गर्नुपर्ने राम्रो काम कुन हो?",
        "choices": [
          "फोटोमा भएका मानिसको अनुमति लिने",
          "आफ्नो घरको ठेगाना थप्ने",
          "विद्यालयको नाम स्पष्ट लेख्ने",
          "केही नजाँची तुरुन्तै राख्ने"
        ],
        "explain": "सामाजिक सञ्जालमा राख्दा सँगै फोटोमा भएका मानिसको अनुमति लिनुहोस्। पृष्ठभूमिबाट तपाईं बस्ने ठाउँ थाहा हुन्छ कि हुँदैन भनेर पनि जाँच्नुहोस्।"
      },
      "id": {
        "q": "Anda ingin mengunggah 'jidori' (swafoto) bersama teman ke media sosial. Apa yang baik dilakukan sebelum mengunggahnya?",
        "choices": [
          "Meminta izin orang yang ada di foto",
          "Menambahkan alamat rumah sendiri",
          "Menulis nama sekolah dengan jelas",
          "Langsung mengunggah tanpa memeriksa apa pun"
        ],
        "explain": "Saat mengunggah ke media sosial, mintalah izin orang yang ikut di foto. Periksa juga apakah latar belakangnya memperlihatkan tempat tinggal Anda."
      }
    }
  },
  {
    "id": "ncq-a-hashtag-usage",
    "type": "usage",
    "ref": "net-hashtag",
    "q": "{写真|しゃしん}を{投稿|とうこう}するときのハッシュタグの{付|つ}け{方|かた}として、よいものはどれですか。",
    "choices": [
      "{内容|ないよう}に{関係|かんけい}のあるものを{付|つ}ける",
      "{関係|かんけい}のないものもたくさん{付|つ}ける",
      "{自分|じぶん}の{学校|がっこう}の{名前|なまえ}を{必|かなら}ず{付|つ}ける",
      "{住|す}んでいる{町|まち}の{名前|なまえ}を{必|かなら}ず{付|つ}ける"
    ],
    "explain": "{関係|かんけい}のないハッシュタグをたくさん{付|つ}けると、{見|み}る{人|ひと}の{迷惑|めいわく}になります。{学校|がっこう}の{名前|なまえ}や{住|す}んでいる{場所|ばしょ}がわかるハッシュタグは、{個人|こじん}{情報|じょうほう}が{知|し}られる{原因|げんいん}になります。",
    "meaning": {
      "en": {
        "q": "When posting a photo, which is a good way to use 'hasshutagu' (hashtags)?",
        "choices": [
          "Add ones related to the content",
          "Add lots of unrelated ones too",
          "Always add your school's name",
          "Always add the name of your town"
        ],
        "explain": "Adding many unrelated hashtags bothers people who see them. Hashtags that reveal your school or where you live can expose your personal information."
      },
      "zh": {
        "q": "发照片时，“hasshutagu（话题标签）”怎么加比较好？",
        "choices": [
          "加和内容有关的标签",
          "也加很多无关的标签",
          "一定加上自己学校的名字",
          "一定加上住的城镇的名字"
        ],
        "explain": "加很多无关的话题标签会给看的人添麻烦。能看出学校名字或住处的话题标签，可能会导致个人信息泄露。"
      },
      "ko": {
        "q": "사진을 올릴 때 'hasshutagu(해시태그)'를 붙이는 방법으로 좋은 것은 무엇입니까?",
        "choices": [
          "내용과 관계있는 것을 붙인다",
          "관계없는 것도 잔뜩 붙인다",
          "자기 학교 이름을 꼭 붙인다",
          "사는 동네 이름을 꼭 붙인다"
        ],
        "explain": "관계없는 해시태그를 많이 붙이면 보는 사람에게 폐가 됩니다. 학교 이름이나 사는 곳을 알 수 있는 해시태그는 개인 정보가 알려지는 원인이 됩니다."
      },
      "vi": {
        "q": "Khi đăng ảnh, cách gắn 'hasshutagu' (hashtag) nào là tốt?",
        "choices": [
          "Gắn những tag liên quan đến nội dung",
          "Gắn thật nhiều tag kể cả không liên quan",
          "Luôn gắn tên trường của mình",
          "Luôn gắn tên khu phố mình sống"
        ],
        "explain": "Gắn nhiều hashtag không liên quan sẽ gây phiền cho người xem. Hashtag làm lộ tên trường hay nơi bạn sống có thể khiến thông tin cá nhân bị lộ."
      },
      "ne": {
        "q": "फोटो पोस्ट गर्दा 'hasshutagu' (ह्यासट्याग) राख्ने राम्रो तरिका कुन हो?",
        "choices": [
          "विषयसँग सम्बन्धित ट्याग राख्ने",
          "असम्बन्धित ट्याग पनि धेरै राख्ने",
          "आफ्नो विद्यालयको नाम अनिवार्य राख्ने",
          "आफू बस्ने सहरको नाम अनिवार्य राख्ने"
        ],
        "explain": "असम्बन्धित ह्यासट्याग धेरै राख्दा हेर्नेलाई असुविधा हुन्छ। विद्यालयको नाम वा बस्ने ठाउँ थाहा हुने ह्यासट्यागले व्यक्तिगत जानकारी चुहिने कारण बन्न सक्छ।"
      },
      "id": {
        "q": "Saat mengunggah foto, bagaimana cara memakai 'hasshutagu' (tagar) yang baik?",
        "choices": [
          "Memasang tagar yang berkaitan dengan isi",
          "Memasang banyak tagar yang tidak berkaitan",
          "Selalu memasang nama sekolah sendiri",
          "Selalu memasang nama kota tempat tinggal"
        ],
        "explain": "Memasang banyak tagar yang tidak berkaitan mengganggu orang yang melihat. Tagar yang memperlihatkan nama sekolah atau tempat tinggal bisa membuat informasi pribadi diketahui orang."
      }
    }
  },
  {
    "id": "ncq-a-naken-usage",
    "type": "usage",
    "ref": "net-na-ken",
    "q": "{仕事|しごと}のメールの{件名|けんめい}として、{適切|てきせつ}なものはどれですか。",
    "choices": [
      "{会議|かいぎ}の{日程|にってい}の{件|けん}",
      "{会議|かいぎ}がまた{延期|えんき}な{件|けん}",
      "{会議|かいぎ}の{日程|にってい}がヤバい{件|けん}",
      "{気|き}づいたら{会議|かいぎ}だった{件|けん}"
    ],
    "explain": "{仕事|しごと}のメールの「〜の{件|けん}」は{普通|ふつう}の{言|い}い{方|かた}です。「〜な{件|けん}」はおもしろく{伝|つた}えるためのふざけた{言|い}い{方|かた}なので、{仕事|しごと}では{使|つか}いません。",
    "meaning": {
      "en": {
        "q": "Which is an appropriate subject line for a work email? (Note the difference between '~no ken' and '~na ken'.)",
        "choices": [
          "Kaigi no nittei no ken (Re: meeting schedule)",
          "Kaigi ga mata enki na ken (The meeting got postponed AGAIN)",
          "Kaigi no nittei ga yabai ken (The meeting schedule is crazy)",
          "Kizuitara kaigi datta ken (Suddenly it was meeting time)"
        ],
        "explain": "'~no ken' in a work email is an ordinary expression. '~na ken' is a joking style for telling something in a funny way, so it is not used at work."
      },
      "zh": {
        "q": "作为工作邮件的标题，哪一个是合适的？（注意“~no ken”和“~na ken”的区别）",
        "choices": [
          "会议日程之事（会議の日程の件）",
          "会议又延期了的事（会議がまた延期な件）",
          "会议日程超离谱的事（会議の日程がヤバい件）",
          "回过神来已经开会了的事（気づいたら会議だった件）"
        ],
        "explain": "工作邮件中的“~の件（no ken）”是普通的说法。“~な件（na ken）”是为了说得有趣的玩笑说法，工作中不使用。"
      },
      "ko": {
        "q": "업무 메일의 제목으로 적절한 것은 무엇입니까? ('~no ken'과 '~na ken'의 차이에 주의)",
        "choices": [
          "회의 일정 건 (会議の日程の件)",
          "회의가 또 연기된 건 (会議がまた延期な件)",
          "회의 일정이 장난 아닌 건 (会議の日程がヤバい件)",
          "정신 차려 보니 회의였던 건 (気づいたら会議だった件)"
        ],
        "explain": "업무 메일의 '~の件(no ken)'은 보통의 표현입니다. '~な件(na ken)'은 재미있게 전하기 위한 장난스러운 표현이라 업무에서는 쓰지 않습니다."
      },
      "vi": {
        "q": "Tiêu đề nào phù hợp cho email công việc? (Chú ý sự khác nhau giữa '~no ken' và '~na ken'.)",
        "choices": [
          "Kaigi no nittei no ken (Về lịch họp)",
          "Kaigi ga mata enki na ken (Vụ cuộc họp lại bị hoãn)",
          "Kaigi no nittei ga yabai ken (Vụ lịch họp căng quá)",
          "Kizuitara kaigi datta ken (Vụ tỉnh ra đã đến giờ họp)"
        ],
        "explain": "'~no ken' trong email công việc là cách nói bình thường. '~na ken' là cách nói đùa để kể chuyện cho vui, nên không dùng trong công việc."
      },
      "ne": {
        "q": "कामको इमेलको विषय (subject) का रूपमा कुन उपयुक्त हो? ('~no ken' र '~na ken' को फरकमा ध्यान दिनुहोस्।)",
        "choices": [
          "Kaigi no nittei no ken (बैठकको तालिकाबारे)",
          "Kaigi ga mata enki na ken (बैठक फेरि सरेको कुरा)",
          "Kaigi no nittei ga yabai ken (बैठकको तालिका डरलाग्दो भएको कुरा)",
          "Kizuitara kaigi datta ken (थाहा नपाई बैठकको समय भएको कुरा)"
        ],
        "explain": "कामको इमेलमा '~no ken' सामान्य भनाइ हो। '~na ken' रमाइलो गरी भन्ने ठट्टाको भनाइ भएकाले काममा प्रयोग गरिँदैन।"
      },
      "id": {
        "q": "Manakah judul (subjek) email kerja yang tepat? (Perhatikan perbedaan '~no ken' dan '~na ken'.)",
        "choices": [
          "Kaigi no nittei no ken (Perihal jadwal rapat)",
          "Kaigi ga mata enki na ken (Soal rapat ditunda LAGI)",
          "Kaigi no nittei ga yabai ken (Soal jadwal rapat yang gawat)",
          "Kizuitara kaigi datta ken (Soal tahu-tahu sudah rapat)"
        ],
        "explain": "'~no ken' dalam email kerja adalah ungkapan biasa. '~na ken' adalah gaya bercanda untuk bercerita dengan lucu, jadi tidak dipakai di tempat kerja."
      }
    }
  },
  {
    "id": "ncq-a-kakkowarai-usage",
    "type": "usage",
    "ref": "net-kakko-warai",
    "q": "「（{笑|わら}）」の{使|つか}い{方|かた}として、{適切|てきせつ}なものはどれですか。",
    "choices": [
      "{友達|ともだち}へのメッセージで{自分|じぶん}の{失敗|しっぱい}に{付|つ}ける",
      "{先生|せんせい}へのメールで{文|ぶん}の{最後|さいご}に{付|つ}ける",
      "{仕事|しごと}の{相手|あいて}への{報告|ほうこく}の{文|ぶん}に{付|つ}ける",
      "{相手|あいて}が{書|か}いた{言葉|ことば}を{引用|いんよう}して{付|つ}ける"
    ],
    "explain": "{相手|あいて}の{言葉|ことば}に「（{笑|わら}）」を{付|つ}けると、ばかにしているように{感|かん}じられることがあります。{仕事|しごと}のメールや{目上|めうえ}の{人|ひと}への{文|ぶん}では{使|つか}わないほうがよいです。",
    "meaning": {
      "en": {
        "q": "Which is an appropriate way to use '(warai)' (laughing)?",
        "choices": [
          "Adding it to your own blunder in a message to a friend",
          "Adding it at the end of a sentence in an email to a teacher",
          "Adding it to a report sent to a business contact",
          "Adding it after quoting what the other person wrote"
        ],
        "explain": "Adding '(warai)' to someone else's words can feel like you are mocking them. It is better not to use it in work emails or writing to people above you."
      },
      "zh": {
        "q": "下面哪一种是“（笑）（warai）”的合适用法？",
        "choices": [
          "在给朋友的消息里用在自己的失误后面",
          "在给老师的邮件里加在句子最后",
          "加在给工作伙伴的报告句子里",
          "引用对方写的话后加上"
        ],
        "explain": "在对方的话后面加“（笑）”，可能会让人觉得你在嘲笑对方。工作邮件或写给长辈、上级的文字中最好不要用。"
      },
      "ko": {
        "q": "'(笑)(warai)'의 사용법으로 적절한 것은 무엇입니까?",
        "choices": [
          "친구에게 보내는 메시지에서 자기 실수에 붙인다",
          "선생님께 보내는 메일에서 문장 끝에 붙인다",
          "업무 상대에게 보내는 보고 문장에 붙인다",
          "상대가 쓴 말을 인용하고 거기에 붙인다"
        ],
        "explain": "상대의 말에 '(笑)'를 붙이면 비웃는 것처럼 느껴질 수 있습니다. 업무 메일이나 윗사람에게 쓰는 글에서는 쓰지 않는 편이 좋습니다."
      },
      "vi": {
        "q": "Cách dùng '(warai)' (cười) nào là phù hợp?",
        "choices": [
          "Thêm vào sau lỗi của mình khi nhắn tin cho bạn bè",
          "Thêm vào cuối câu trong email gửi thầy cô",
          "Thêm vào câu báo cáo gửi đối tác công việc",
          "Trích lời người kia viết rồi thêm vào sau"
        ],
        "explain": "Thêm '(warai)' vào lời của người khác có thể khiến họ cảm thấy bị chế giễu. Không nên dùng trong email công việc hay khi viết cho người trên."
      },
      "ne": {
        "q": "'(warai)' (हाँसो) को उपयुक्त प्रयोग कुन हो?",
        "choices": [
          "साथीलाई पठाउने सन्देशमा आफ्नै गल्तीपछि राख्ने",
          "शिक्षकलाई पठाउने इमेलमा वाक्यको अन्त्यमा राख्ने",
          "कामको साझेदारलाई पठाउने रिपोर्टको वाक्यमा राख्ने",
          "अर्कोले लेखेको कुरा उद्धृत गरेर त्यसपछि राख्ने"
        ],
        "explain": "अर्काको कुरामा '(warai)' राख्दा गिज्याएको जस्तो लाग्न सक्छ। कामको इमेल वा आफूभन्दा ठूला मानिसलाई लेख्दा प्रयोग नगर्नु राम्रो हुन्छ।"
      },
      "id": {
        "q": "Manakah cara memakai '(warai)' (tertawa) yang tepat?",
        "choices": [
          "Ditambahkan pada kesalahan sendiri dalam pesan ke teman",
          "Ditambahkan di akhir kalimat dalam email ke guru",
          "Ditambahkan pada kalimat laporan ke rekan kerja",
          "Ditambahkan setelah mengutip tulisan lawan bicara"
        ],
        "explain": "Menambahkan '(warai)' pada kata-kata orang lain bisa terasa seperti mengejek. Sebaiknya tidak dipakai dalam email kerja atau tulisan kepada orang yang lebih tinggi kedudukannya."
      }
    }
  },
  {
    "id": "ncq-b-orz-meaning",
    "type": "meaning",
    "ref": "net-orz",
    "q": "ネットの「orz」は、どんな{気持|きも}ちを{表|あらわ}しますか。",
    "choices": [
      "がっかりして{落|お}ち{込|こ}んだ{気持|きも}ち",
      "うれしくてわくわくする{気持|きも}ち",
      "{相手|あいて}に{強|つよ}く{同意|どうい}する{気持|きも}ち",
      "{相手|あいて}をほめて{祝|いわ}う{気持|きも}ち"
    ],
    "explain": "「orz」は、ひざと{手|て}をついてがっかりしている{人|ひと}の{形|かたち}に{見|み}える{文字|もじ}の{並|なら}びです。{学校|がっこう}や{仕事|しごと}で{謝|あやま}るときには{使|つか}えません。",
    "meaning": {
      "en": {
        "q": "What feeling does 'orz' express online?",
        "choices": [
          "Feeling disappointed and down",
          "Feeling happy and excited",
          "Strongly agreeing with someone",
          "Praising and celebrating someone"
        ],
        "explain": "'orz' is a row of letters that looks like a person down on their hands and knees in disappointment. Do not use it when apologizing at school or work."
      },
      "zh": {
        "q": "网络用语“orz”表达什么心情？",
        "choices": [
          "失望、沮丧的心情",
          "高兴、兴奋的心情",
          "强烈赞同对方的心情",
          "称赞、祝贺对方的心情"
        ],
        "explain": "“orz”这几个字母看起来像一个人双膝和双手着地、垂头丧气的样子。在学校或工作中道歉时不能使用。"
      },
      "ko": {
        "q": "인터넷 용어 'orz'는 어떤 기분을 나타내나요?",
        "choices": [
          "실망해서 풀이 죽은 기분",
          "기뻐서 두근거리는 기분",
          "상대에게 강하게 동의하는 기분",
          "상대를 칭찬하고 축하하는 기분"
        ],
        "explain": "'orz'는 무릎과 손을 짚고 실망한 사람의 모습처럼 보이는 문자 배열입니다. 학교나 직장에서 사과할 때는 쓸 수 없습니다."
      },
      "vi": {
        "q": "Trên mạng, 'orz' thể hiện cảm xúc gì?",
        "choices": [
          "Thất vọng và chán nản",
          "Vui mừng và háo hức",
          "Đồng ý mạnh mẽ với người khác",
          "Khen ngợi và chúc mừng người khác"
        ],
        "explain": "'orz' là dãy chữ trông giống một người quỳ gối, chống tay vì thất vọng. Không dùng khi xin lỗi ở trường hoặc nơi làm việc."
      },
      "ne": {
        "q": "अनलाइनमा 'orz' ले कस्तो भावना जनाउँछ?",
        "choices": [
          "निराश भएर मन खिन्न भएको भावना",
          "खुसी भएर उत्साहित भएको भावना",
          "अर्को व्यक्तिसँग पूर्ण सहमति भएको भावना",
          "अर्को व्यक्तिको प्रशंसा गरी बधाई दिने भावना"
        ],
        "explain": "'orz' घुँडा र हात टेकेर निराश भएको मान्छेजस्तो देखिने अक्षरहरूको क्रम हो। विद्यालय वा काममा माफी माग्दा यो प्रयोग गर्न मिल्दैन।"
      },
      "id": {
        "q": "Perasaan apa yang diungkapkan oleh 'orz' di internet?",
        "choices": [
          "Perasaan kecewa dan sedih",
          "Perasaan senang dan bersemangat",
          "Perasaan sangat setuju dengan orang lain",
          "Perasaan memuji dan memberi selamat"
        ],
        "explain": "'orz' adalah deretan huruf yang tampak seperti orang berlutut dan bertumpu pada tangan karena kecewa. Jangan dipakai saat meminta maaf di sekolah atau tempat kerja."
      }
    }
  },
  {
    "id": "ncq-b-danmaku-meaning",
    "type": "meaning",
    "ref": "net-danmaku",
    "q": "{動画|どうが}の「{弾幕|だんまく}」とは、どんな{様子|ようす}のことですか。",
    "choices": [
      "{流|なが}れるコメントが{画面|がめん}をうめるほど{多|おお}い{様子|ようす}",
      "{動画|どうが}の{一部|いちぶ}だけを{短|みじか}く{編集|へんしゅう}した{様子|ようす}",
      "{配信者|はいしんしゃ}にお{金|かね}を{送|おく}って{応援|おうえん}する{様子|ようす}",
      "コメントを{書|か}かずに{動画|どうが}を{見|み}るだけの{様子|ようす}"
    ],
    "explain": "「{弾幕|だんまく}」は、{動画|どうが}の{上|うえ}を{流|なが}れるコメントがとても{多|おお}く{出|で}ることで、みんなで{楽|たの}しむ{一体感|いったいかん}があります。{出演者|しゅつえんしゃ}やほかの{人|ひと}を{傷|きず}つける{書|か}き{込|こ}みはやめましょう。",
    "meaning": {
      "en": {
        "q": "In videos, what does 'danmaku' (bullet curtain) describe?",
        "choices": [
          "So many scrolling comments that they fill the screen",
          "Only part of a video edited into a short clip",
          "Viewers sending money to support a streamer",
          "Just watching a video without writing comments"
        ],
        "explain": "'Danmaku' means a huge number of comments flowing across a video, giving a shared sense of enjoying it together. Do not write comments that hurt the performers or other viewers."
      },
      "zh": {
        "q": "视频中的“弾幕（danmaku，弹幕）”指的是什么样的情况？",
        "choices": [
          "滚动的评论多到铺满整个画面",
          "只把视频的一部分剪成短片",
          "观众给主播送钱表示支持",
          "不写评论，只是观看视频"
        ],
        "explain": "“弾幕”是指视频上飘过的评论非常多，大家一起观看会有一种整体感。不要发表伤害出演者或其他观众的评论。"
      },
      "ko": {
        "q": "동영상의 '弾幕(danmaku, 탄막)'은 어떤 상태를 말하나요?",
        "choices": [
          "흐르는 댓글이 화면을 메울 만큼 많은 상태",
          "동영상의 일부만 짧게 편집한 상태",
          "방송인에게 돈을 보내 응원하는 상태",
          "댓글을 쓰지 않고 동영상만 보는 상태"
        ],
        "explain": "'탄막'은 동영상 위로 흐르는 댓글이 아주 많이 나오는 것으로, 다 함께 즐기는 일체감이 있습니다. 출연자나 다른 사람에게 상처를 주는 댓글은 쓰지 맙시다."
      },
      "vi": {
        "q": "Trong video, 'danmaku' (màn đạn) chỉ tình trạng nào?",
        "choices": [
          "Bình luận chạy qua nhiều đến mức phủ kín màn hình",
          "Chỉ cắt một phần video thành đoạn ngắn",
          "Người xem gửi tiền để ủng hộ người phát sóng",
          "Chỉ xem video mà không viết bình luận"
        ],
        "explain": "'Danmaku' là khi có rất nhiều bình luận chạy trên video, tạo cảm giác cùng nhau thưởng thức. Đừng viết bình luận làm tổn thương người xuất hiện trong video hay người xem khác."
      },
      "ne": {
        "q": "भिडियोमा 'danmaku' (गोलीको पर्दा) ले कस्तो अवस्था जनाउँछ?",
        "choices": [
          "बग्ने कमेन्टहरू स्क्रिन ढाक्ने गरी धेरै भएको अवस्था",
          "भिडियोको केही भाग मात्र छोटो बनाएर सम्पादन गरेको अवस्था",
          "दर्शकले स्ट्रिमरलाई पैसा पठाएर समर्थन गरेको अवस्था",
          "कमेन्ट नलेखी भिडियो मात्र हेरेको अवस्था"
        ],
        "explain": "'Danmaku' भनेको भिडियोमाथि धेरै कमेन्टहरू बग्नु हो, जसले सबै मिलेर रमाइलो गरेको अनुभूति दिन्छ। कलाकार वा अरू दर्शकलाई चोट पुर्‍याउने कमेन्ट नलेखौँ।"
      },
      "id": {
        "q": "Dalam video, 'danmaku' (tirai peluru) menggambarkan keadaan apa?",
        "choices": [
          "Komentar yang mengalir begitu banyak hingga memenuhi layar",
          "Hanya sebagian video yang diedit menjadi klip pendek",
          "Penonton mengirim uang untuk mendukung streamer",
          "Hanya menonton video tanpa menulis komentar"
        ],
        "explain": "'Danmaku' berarti sangat banyak komentar mengalir di atas video, sehingga terasa seperti menikmatinya bersama-sama. Jangan menulis komentar yang menyakiti pemeran atau penonton lain."
      }
    }
  },
  {
    "id": "ncq-b-kirinuki-meaning",
    "type": "meaning",
    "ref": "net-kirinuki",
    "q": "{動画|どうが}の「{切|き}り{抜|ぬ}き」とは、どんなものですか。",
    "choices": [
      "{長|なが}い{配信|はいしん}のおもしろい{部分|ぶぶん}を{短|みじか}くした{動画|どうが}",
      "{有名|ゆうめい}な{曲|きょく}を{自分|じぶん}で{歌|うた}って{投稿|とうこう}した{動画|どうが}",
      "キャラクターの{姿|すがた}で{話|はな}しながら{配信|はいしん}する{動画|どうが}",
      "ゲームを{遊|あそ}びながら{説明|せつめい}する{生|なま}の{配信|はいしん}"
    ],
    "explain": "「{切|き}り{抜|ぬ}き」は、{長|なが}い{配信|はいしん}や{動画|どうが}のおもしろい{部分|ぶぶん}だけを{短|みじか}く{編集|へんしゅう}した{動画|どうが}です。{作|つく}るときは、{元|もと}の{動画|どうが}を{作|つく}った{人|ひと}の{許可|きょか}とルールを{確|たし}かめましょう。",
    "meaning": {
      "en": {
        "q": "What is a video 'kirinuki' (clip)?",
        "choices": [
          "A short video of the fun parts of a long stream",
          "A video of someone singing a famous song themselves",
          "A video streamed while talking as a character avatar",
          "A live stream explaining a game while playing it"
        ],
        "explain": "A 'kirinuki' is a video that edits only the fun parts of a long stream or video into a short clip. When making one, check the original creator's permission and rules."
      },
      "zh": {
        "q": "视频的“切り抜き（kirinuki，切片）”是什么？",
        "choices": [
          "把长直播中有趣的部分剪短的视频",
          "自己演唱著名歌曲后上传的视频",
          "以虚拟角色形象边说边直播的视频",
          "边玩游戏边解说的现场直播"
        ],
        "explain": "“切り抜き”是把长直播或长视频中有趣的部分剪辑成短片的视频。制作时要确认原视频作者的许可和规则。"
      },
      "ko": {
        "q": "동영상의 '切り抜き(kirinuki, 클립)'란 무엇인가요?",
        "choices": [
          "긴 방송의 재미있는 부분을 짧게 만든 동영상",
          "유명한 노래를 직접 불러서 올린 동영상",
          "캐릭터의 모습으로 이야기하며 방송하는 동영상",
          "게임을 하면서 설명하는 생방송"
        ],
        "explain": "'키리누키'는 긴 방송이나 동영상에서 재미있는 부분만 짧게 편집한 동영상입니다. 만들 때는 원래 동영상을 만든 사람의 허락과 규칙을 확인합시다."
      },
      "vi": {
        "q": "'Kirinuki' (đoạn cắt) của video là gì?",
        "choices": [
          "Video ngắn gồm phần thú vị của một buổi phát sóng dài",
          "Video tự hát một bài hát nổi tiếng rồi đăng lên",
          "Video phát sóng vừa nói chuyện dưới hình nhân vật",
          "Buổi phát trực tiếp vừa chơi game vừa giải thích"
        ],
        "explain": "'Kirinuki' là video chỉ biên tập những phần thú vị của một buổi phát sóng hoặc video dài thành đoạn ngắn. Khi làm, hãy kiểm tra sự cho phép và quy định của người làm video gốc."
      },
      "ne": {
        "q": "भिडियोको 'kirinuki' (क्लिप) भनेको के हो?",
        "choices": [
          "लामो स्ट्रिमको रमाइलो भाग छोटो बनाएको भिडियो",
          "प्रख्यात गीत आफैँ गाएर पोस्ट गरेको भिडियो",
          "पात्रको रूपमा कुरा गर्दै स्ट्रिम गर्ने भिडियो",
          "गेम खेल्दै व्याख्या गर्ने प्रत्यक्ष प्रसारण"
        ],
        "explain": "'Kirinuki' लामो स्ट्रिम वा भिडियोको रमाइलो भाग मात्र छोटो बनाएर सम्पादन गरेको भिडियो हो। बनाउँदा मूल भिडियो बनाउने व्यक्तिको अनुमति र नियम जाँचौँ।"
      },
      "id": {
        "q": "Apa itu 'kirinuki' (klip) dalam video?",
        "choices": [
          "Video pendek berisi bagian seru dari siaran yang panjang",
          "Video menyanyikan lagu terkenal sendiri lalu diunggah",
          "Video siaran sambil berbicara dalam wujud karakter",
          "Siaran langsung yang menjelaskan game sambil memainkannya"
        ],
        "explain": "'Kirinuki' adalah video yang hanya menyunting bagian seru dari siaran atau video panjang menjadi pendek. Saat membuatnya, periksa izin dan aturan dari pembuat video aslinya."
      }
    }
  },
  {
    "id": "ncq-b-romsen-meaning",
    "type": "meaning",
    "ref": "net-romsen",
    "q": "「ROM{専|せん}」とは、どんな{人|ひと}のことですか。",
    "choices": [
      "{読|よ}むだけで{自分|じぶん}では{書|か}き{込|こ}まない{人|ひと}",
      "{毎日|まいにち}たくさんの{投稿|とうこう}をする{人|ひと}",
      "{許可|きょか}した{人|ひと}だけに{投稿|とうこう}を{見|み}せる{人|ひと}",
      "ほかの{人|ひと}の{投稿|とうこう}にすぐ{返信|へんしん}する{人|ひと}"
    ],
    "explain": "「ROM{専|せん}」はSNSや{掲示板|けいじばん}を{読|よ}むだけの{人|ひと}で、「{見|み}る{専|せん}」とも{言|い}います。ふつうは{悪|わる}い{意味|いみ}ではなく、{自分|じぶん}のことを{言|い}うときによく{使|つか}います。",
    "meaning": {
      "en": {
        "q": "What kind of person is a 'ROM-sen'?",
        "choices": [
          "Someone who only reads and never posts",
          "Someone who posts a lot every day",
          "Someone who shows posts only to approved people",
          "Someone who quickly replies to others' posts"
        ],
        "explain": "A 'ROM-sen' only reads social media or message boards; it is also called 'miru-sen'. It is usually not negative and is often used to describe oneself."
      },
      "zh": {
        "q": "“ROM専（ROM-sen）”指的是什么样的人？",
        "choices": [
          "只看不发言的人",
          "每天发很多帖子的人",
          "只让允许的人看帖子的人",
          "马上回复别人帖子的人"
        ],
        "explain": "“ROM専”是指在社交网络或论坛上只看不写的人，也叫“見る専”。一般没有贬义，常用来说自己。"
      },
      "ko": {
        "q": "'ROM専(ROM-sen)'은 어떤 사람을 말하나요?",
        "choices": [
          "읽기만 하고 직접 글은 쓰지 않는 사람",
          "매일 글을 많이 올리는 사람",
          "허락한 사람에게만 글을 보여 주는 사람",
          "다른 사람의 글에 바로 답글을 다는 사람"
        ],
        "explain": "'ROM専'은 SNS나 게시판을 읽기만 하는 사람으로, '見る専'이라고도 합니다. 보통 나쁜 뜻이 아니며 자기 자신을 말할 때 자주 씁니다."
      },
      "vi": {
        "q": "'ROM-sen' là người như thế nào?",
        "choices": [
          "Người chỉ đọc mà không tự viết bài",
          "Người đăng rất nhiều bài mỗi ngày",
          "Người chỉ cho người được phép xem bài đăng",
          "Người trả lời ngay bài đăng của người khác"
        ],
        "explain": "'ROM-sen' là người chỉ đọc trên mạng xã hội hoặc diễn đàn, còn gọi là 'miru-sen'. Thường không mang nghĩa xấu và hay được dùng để nói về bản thân."
      },
      "ne": {
        "q": "'ROM-sen' भनेको कस्तो व्यक्ति हो?",
        "choices": [
          "पढ्ने मात्र, आफैँ केही नलेख्ने व्यक्ति",
          "हरेक दिन धेरै पोस्ट गर्ने व्यक्ति",
          "अनुमति दिएका मान्छेलाई मात्र पोस्ट देखाउने व्यक्ति",
          "अरूको पोस्टमा तुरुन्तै जवाफ दिने व्यक्ति"
        ],
        "explain": "'ROM-sen' भनेको SNS वा बुलेटिन बोर्ड पढ्ने मात्र व्यक्ति हो, जसलाई 'miru-sen' पनि भनिन्छ। यो प्रायः नराम्रो अर्थमा होइन, आफ्नो बारेमा भन्दा धेरै प्रयोग हुन्छ।"
      },
      "id": {
        "q": "Orang seperti apa yang disebut 'ROM-sen'?",
        "choices": [
          "Orang yang hanya membaca dan tidak menulis",
          "Orang yang mengunggah banyak postingan setiap hari",
          "Orang yang hanya menampilkan postingan ke orang yang diizinkan",
          "Orang yang langsung membalas postingan orang lain"
        ],
        "explain": "'ROM-sen' adalah orang yang hanya membaca media sosial atau forum, juga disebut 'miru-sen'. Biasanya tidak bermakna buruk dan sering dipakai untuk diri sendiri."
      }
    }
  },
  {
    "id": "ncq-b-kwsk-meaning",
    "type": "meaning",
    "ref": "net-kwsk",
    "q": "チャットの「kwsk」は、どんな{意味|いみ}ですか。",
    "choices": [
      "{詳|くわ}しく{教|おし}えて",
      "わかった、{了解|りょうかい}",
      "{楽|たの}しみにしている",
      "{来|き}た、うれしい"
    ],
    "explain": "「kwsk」は「くわしく」をローマ{字|じ}で{書|か}いて、{母音|ぼいん}を{抜|ぬ}いた{形|かたち}です。{目上|めうえ}の{人|ひと}には「{詳|くわ}しく{教|おし}えていただけますか」と{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "What does 'kwsk' mean in chats?",
        "choices": [
          "Tell me in detail",
          "Got it, understood",
          "I'm looking forward to it",
          "It's here, I'm happy"
        ],
        "explain": "'kwsk' is 'kuwashiku' (in detail) written in romaji with the vowels removed. To superiors, say 'Kuwashiku oshiete itadakemasu ka' (Could you tell me in detail?)."
      },
      "zh": {
        "q": "聊天中的“kwsk”是什么意思？",
        "choices": [
          "请详细告诉我",
          "知道了，明白",
          "很期待",
          "来了，好开心"
        ],
        "explain": "“kwsk”是把“くわしく（kuwashiku，详细）”用罗马字写出后去掉元音的形式。对长辈或上级要说“詳しく教えていただけますか（能详细告诉我吗）”。"
      },
      "ko": {
        "q": "채팅에서 'kwsk'는 무슨 뜻인가요?",
        "choices": [
          "자세히 알려 줘",
          "알았어, 오케이",
          "기대하고 있어",
          "왔다, 신난다"
        ],
        "explain": "'kwsk'는 'くわしく(kuwashiku, 자세히)'를 로마자로 쓰고 모음을 뺀 형태입니다. 윗사람에게는 '詳しく教えていただけますか(자세히 알려 주실 수 있을까요)'라고 말합시다."
      },
      "vi": {
        "q": "Trong chat, 'kwsk' có nghĩa là gì?",
        "choices": [
          "Kể chi tiết cho mình nghe",
          "Biết rồi, hiểu rồi",
          "Đang rất mong chờ",
          "Đến rồi, vui quá"
        ],
        "explain": "'kwsk' là 'kuwashiku' (chi tiết) viết bằng chữ La-tinh rồi bỏ nguyên âm. Với người trên, hãy nói 'Kuwashiku oshiete itadakemasu ka' (Anh/chị có thể cho biết chi tiết không ạ?)."
      },
      "ne": {
        "q": "च्याटमा 'kwsk' को अर्थ के हो?",
        "choices": [
          "विस्तारमा भन न",
          "बुझेँ, हुन्छ",
          "पर्खिरहेको छु",
          "आयो, खुसी लाग्यो"
        ],
        "explain": "'kwsk' भनेको 'kuwashiku' (विस्तारमा) लाई रोमन अक्षरमा लेखेर स्वर हटाएको रूप हो। ठूलाबडालाई 'Kuwashiku oshiete itadakemasu ka' (विस्तारमा बताइदिनुहुन्छ?) भनौँ।"
      },
      "id": {
        "q": "Apa arti 'kwsk' dalam obrolan?",
        "choices": [
          "Ceritakan lebih rinci",
          "Oke, mengerti",
          "Aku menantikannya",
          "Sudah datang, senang"
        ],
        "explain": "'kwsk' adalah 'kuwashiku' (secara rinci) yang ditulis dalam huruf Latin lalu huruf vokalnya dihilangkan. Kepada orang yang lebih tua atau atasan, katakan 'Kuwashiku oshiete itadakemasu ka' (Bisakah Anda menjelaskan lebih rinci?)."
      }
    }
  },
  {
    "id": "ncq-b-upotsu-meaning",
    "type": "meaning",
    "ref": "net-upotsu",
    "q": "{動画|どうが}のコメントの「うぽつ」は、だれに{何|なに}を{伝|つた}える{言葉|ことば}ですか。",
    "choices": [
      "{投稿者|とうこうしゃ}に「アップロードおつかれさま」と{伝|つた}える",
      "{視聴者|しちょうしゃ}に「もうすぐ{始|はじ}まる」と{伝|つた}える",
      "{投稿者|とうこうしゃ}に「{音|おと}が{聞|き}こえない」と{伝|つた}える",
      "{視聴者|しちょうしゃ}に「{内容|ないよう}に{注意|ちゅうい}して」と{伝|つた}える"
    ],
    "explain": "「うぽつ」は「うp{乙|おつ}」が{短|みじか}くなった{言葉|ことば}で、{動画|どうが}を{投稿|とうこう}した{人|ひと}へのお{礼|れい}のあいさつです。{目上|めうえ}の{人|ひと}には「{動画|どうが}の{公開|こうかい}、お{疲|つか}れさまでした」のように{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "In video comments, what does 'upotsu' say, and to whom?",
        "choices": [
          "Tells the uploader 'thanks for uploading'",
          "Tells viewers 'it's about to start'",
          "Tells the uploader 'I can't hear the sound'",
          "Tells viewers 'be careful about the content'"
        ],
        "explain": "'Upotsu' is a shortened form of 'up-otsu', a thank-you greeting to the person who posted the video. To superiors, say something like 'Dōga no kōkai, otsukaresama deshita'."
      },
      "zh": {
        "q": "视频评论里的“うぽつ（upotsu）”是对谁表达什么？",
        "choices": [
          "对投稿者说“上传辛苦了”",
          "对观众说“马上就要开始了”",
          "对投稿者说“听不到声音”",
          "对观众说“请注意内容”"
        ],
        "explain": "“うぽつ”是“うp乙（上传辛苦了）”的缩略，是对上传视频的人表示感谢的问候。对长辈或上级要说“動画の公開、お疲れさまでした（视频发布辛苦了）”。"
      },
      "ko": {
        "q": "동영상 댓글의 'うぽつ(upotsu)'는 누구에게 무엇을 전하는 말인가요?",
        "choices": [
          "올린 사람에게 '업로드 수고했어요'라고 전한다",
          "시청자에게 '곧 시작한다'고 전한다",
          "올린 사람에게 '소리가 안 들린다'고 전한다",
          "시청자에게 '내용에 주의하라'고 전한다"
        ],
        "explain": "'うぽつ'는 'うp乙(업로드 수고)'가 짧아진 말로, 동영상을 올린 사람에게 하는 감사 인사입니다. 윗사람에게는 '動画の公開、お疲れさまでした(동영상 공개 수고하셨습니다)'처럼 말합시다."
      },
      "vi": {
        "q": "Trong bình luận video, 'upotsu' là lời nói với ai, nói điều gì?",
        "choices": [
          "Nói với người đăng 'cảm ơn đã đăng video'",
          "Nói với người xem 'sắp bắt đầu rồi'",
          "Nói với người đăng 'không nghe thấy tiếng'",
          "Nói với người xem 'hãy chú ý nội dung'"
        ],
        "explain": "'Upotsu' là dạng rút gọn của 'up-otsu', lời chào cảm ơn gửi người đã đăng video. Với người trên, hãy nói như 'Dōga no kōkai, otsukaresama deshita'."
      },
      "ne": {
        "q": "भिडियो कमेन्टमा 'upotsu' ले कसलाई के भन्छ?",
        "choices": [
          "पोस्ट गर्नेलाई 'अपलोड गर्नुभएकोमा धन्यवाद' भन्छ",
          "दर्शकलाई 'चाँडै सुरु हुँदैछ' भन्छ",
          "पोस्ट गर्नेलाई 'आवाज सुनिँदैन' भन्छ",
          "दर्शकलाई 'सामग्रीमा ध्यान देऊ' भन्छ"
        ],
        "explain": "'Upotsu' भनेको 'up-otsu' को छोटो रूप हो, भिडियो पोस्ट गर्नेलाई धन्यवाद दिने अभिवादन। ठूलाबडालाई 'Dōga no kōkai, otsukaresama deshita' जस्तो भनौँ।"
      },
      "id": {
        "q": "Dalam komentar video, 'upotsu' menyampaikan apa dan kepada siapa?",
        "choices": [
          "Mengatakan 'terima kasih sudah mengunggah' kepada pengunggah",
          "Mengatakan 'sebentar lagi mulai' kepada penonton",
          "Mengatakan 'suaranya tidak terdengar' kepada pengunggah",
          "Mengatakan 'hati-hati dengan isinya' kepada penonton"
        ],
        "explain": "'Upotsu' adalah bentuk singkat dari 'up-otsu', salam terima kasih kepada orang yang mengunggah video. Kepada atasan, katakan misalnya 'Dōga no kōkai, otsukaresama deshita'."
      }
    }
  },
  {
    "id": "ncq-b-sarasu-usage",
    "type": "usage",
    "ref": "net-sarasu",
    "q": "{自分|じぶん}の{写真|しゃしん}を、{誰|だれ}かに{勝手|かって}にネットで{晒|さら}されました。どうするのがよいですか。",
    "choices": [
      "{画面|がめん}を{記録|きろく}して、{信頼|しんらい}できる{大人|おとな}や{窓口|まどぐち}に{相談|そうだん}する",
      "{相手|あいて}の{個人情報|こじんじょうほう}を{調|しら}べて、{同|おな}じように{晒|さら}し{返|かえ}す",
      "{誰|だれ}にも{言|い}わずに、{消|き}えるまで{一人|ひとり}でがまんする",
      "{相手|あいて}に{強|つよ}い{言葉|ことば}で{何度|なんど}もメッセージを{送|おく}る"
    ],
    "explain": "{晒|さら}されたときは、{画面|がめん}を{記録|きろく}して、{家族|かぞく}や{先生|せんせい}、{警察|けいさつ}・{法務局|ほうむきょく}などの{相談|そうだん}{窓口|まどぐち}に{相談|そうだん}しましょう。{他人|たにん}の{個人情報|こじんじょうほう}を{勝手|かって}に{載|の}せるのは、{法律|ほうりつ}の{問題|もんだい}になることもあります。",
    "meaning": {
      "en": {
        "q": "Someone posted your photo online without permission ('sarasu'). What should you do?",
        "choices": [
          "Record the screen and talk to a trusted adult or help desk",
          "Find the person's private information and expose them back",
          "Tell no one and put up with it alone until it disappears",
          "Send the person harsh messages again and again"
        ],
        "explain": "If you are exposed ('sarasareta'), record the screen and consult family, teachers, or help desks such as the police or the Legal Affairs Bureau. Posting other people's personal information without permission can also be a legal problem."
      },
      "zh": {
        "q": "你的照片被人擅自“晒（sarasu）”到了网上。应该怎么做？",
        "choices": [
          "截图记录下来，找信赖的大人或咨询窗口商量",
          "查出对方的个人信息，用同样的方式晒回去",
          "不告诉任何人，一个人忍到照片消失",
          "用很重的话反复给对方发消息"
        ],
        "explain": "被晒时，要截图记录，并找家人、老师或警察、法务局等咨询窗口商量。擅自公开他人的个人信息，也可能成为法律问题。"
      },
      "ko": {
        "q": "누군가 내 사진을 허락 없이 인터넷에 '晒す(sarasu, 공개 망신)'했습니다. 어떻게 하는 것이 좋을까요?",
        "choices": [
          "화면을 기록하고 믿을 수 있는 어른이나 상담 창구에 상담한다",
          "상대의 개인 정보를 찾아내 똑같이 공개해 버린다",
          "아무에게도 말하지 않고 없어질 때까지 혼자 참는다",
          "상대에게 거친 말로 몇 번이고 메시지를 보낸다"
        ],
        "explain": "공개 망신을 당했을 때는 화면을 기록하고 가족, 선생님, 경찰·법무국 등의 상담 창구에 상담합시다. 다른 사람의 개인 정보를 마음대로 올리는 것은 법적인 문제가 될 수도 있습니다."
      },
      "vi": {
        "q": "Ai đó tự ý đăng ảnh của bạn lên mạng ('sarasu'). Bạn nên làm gì?",
        "choices": [
          "Ghi lại màn hình và hỏi ý kiến người lớn tin cậy hoặc nơi tư vấn",
          "Tìm thông tin cá nhân của người đó rồi đăng lại để trả đũa",
          "Không nói với ai, một mình chịu đựng cho đến khi ảnh biến mất",
          "Gửi tin nhắn với lời lẽ gay gắt cho người đó nhiều lần"
        ],
        "explain": "Khi bị 'sarasu', hãy ghi lại màn hình và hỏi ý kiến gia đình, thầy cô hoặc các nơi tư vấn như cảnh sát, Cục Pháp vụ. Tự ý đăng thông tin cá nhân của người khác cũng có thể trở thành vấn đề pháp luật."
      },
      "ne": {
        "q": "कसैले तपाईंको फोटो अनुमतिविना अनलाइनमा 'sarasu' (सार्वजनिक) गर्‍यो। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "स्क्रिन रेकर्ड गरेर भरोसायोग्य वयस्क वा परामर्श केन्द्रसँग सल्लाह लिने",
          "त्यस व्यक्तिको व्यक्तिगत जानकारी खोजेर बदलामा सार्वजनिक गर्ने",
          "कसैलाई नभनी हराउँदासम्म एक्लै सहने",
          "त्यस व्यक्तिलाई कडा शब्दमा बारम्बार म्यासेज पठाउने"
        ],
        "explain": "सार्वजनिक गरिँदा स्क्रिन रेकर्ड गरी परिवार, शिक्षक वा प्रहरी, कानुन मामिला कार्यालय जस्ता परामर्श केन्द्रसँग सल्लाह लिनुहोस्। अरूको व्यक्तिगत जानकारी अनुमतिविना राख्नु कानुनी समस्या पनि बन्न सक्छ।"
      },
      "id": {
        "q": "Seseorang menyebarkan fotomu di internet tanpa izin ('sarasu'). Apa yang sebaiknya kamu lakukan?",
        "choices": [
          "Merekam layar dan berkonsultasi dengan orang dewasa tepercaya atau layanan pengaduan",
          "Mencari informasi pribadi orang itu lalu menyebarkannya sebagai balasan",
          "Tidak memberi tahu siapa pun dan menahannya sendiri sampai hilang",
          "Mengirim pesan dengan kata-kata kasar kepada orang itu berulang kali"
        ],
        "explain": "Jika kamu menjadi korban 'sarasu', rekam layar dan berkonsultasilah dengan keluarga, guru, atau layanan pengaduan seperti polisi atau Biro Urusan Hukum. Menyebarkan informasi pribadi orang lain tanpa izin juga bisa menjadi masalah hukum."
      }
    }
  },
  {
    "id": "ncq-b-nettomo-usage",
    "type": "usage",
    "ref": "net-nettomo",
    "q": "{中学生|ちゅうがくせい}のあなたが、ネッ{友|とも}から「{今度|こんど}{会|あ}おう」と{言|い}われました。どうするのがよいですか。",
    "choices": [
      "{一人|ひとり}で{決|き}めずに、{必|かなら}ず{保護者|ほごしゃ}に{相談|そうだん}する",
      "{仲|なか}がいいので、{誰|だれ}にも{言|い}わずに{会|あ}いに{行|い}く",
      "{会|あ}う{前|まえ}に、{本名|ほんみょう}と{住所|じゅうしょ}を{教|おし}えておく",
      "{相手|あいて}が{同|おな}じ{年|とし}だと{言|い}えば、{安心|あんしん}して{会|あ}う"
    ],
    "explain": "ネットでは{年齢|ねんれい}や{性別|せいべつ}についてうそをつく{人|ひと}もいて、ネットだけで{知|し}り{合|あ}った{人|ひと}に{一人|ひとり}で{会|あ}うのは{危険|きけん}です。{未成年|みせいねん}の{人|ひと}は、{会|あ}おうと{言|い}われたら{必|かなら}ず{保護者|ほごしゃ}に{相談|そうだん}しましょう。",
    "meaning": {
      "en": {
        "q": "You are a junior high student, and a 'netto-tomo' (online friend) says, 'Let's meet sometime.' What should you do?",
        "choices": [
          "Don't decide alone; always talk to your parent or guardian",
          "You get along well, so go meet them without telling anyone",
          "Tell them your real name and address before meeting",
          "If they say they are the same age, meet them without worry"
        ],
        "explain": "Online, some people lie about their age or gender, and meeting someone you only know online by yourself is dangerous. If you are a minor and someone asks to meet, always talk to your parent or guardian."
      },
      "zh": {
        "q": "你是初中生，“ネッ友（netto-tomo，网友）”对你说“下次见个面吧”。应该怎么做？",
        "choices": [
          "不要自己决定，一定要和监护人商量",
          "因为关系好，不告诉任何人就去见面",
          "见面前先把真实姓名和住址告诉对方",
          "对方说和自己同岁的话，就放心去见面"
        ],
        "explain": "网上也有人在年龄和性别上说谎，一个人去见只在网上认识的人是很危险的。未成年人被约见面时，一定要和监护人商量。"
      },
      "ko": {
        "q": "중학생인 당신에게 'ネッ友(netto-tomo, 인터넷 친구)'가 '다음에 만나자'고 했습니다. 어떻게 하는 것이 좋을까요?",
        "choices": [
          "혼자 정하지 말고 반드시 보호자와 상의한다",
          "친하니까 아무에게도 말하지 않고 만나러 간다",
          "만나기 전에 본명과 주소를 알려 준다",
          "상대가 같은 나이라고 하면 안심하고 만난다"
        ],
        "explain": "인터넷에서는 나이나 성별을 속이는 사람도 있어서, 인터넷으로만 알게 된 사람을 혼자 만나는 것은 위험합니다. 미성년자는 만나자는 말을 들으면 반드시 보호자와 상의합시다."
      },
      "vi": {
        "q": "Bạn là học sinh THCS, và một 'netto-tomo' (bạn trên mạng) nói 'Lần tới gặp nhau nhé'. Bạn nên làm gì?",
        "choices": [
          "Không tự quyết định một mình, nhất định hỏi ý kiến phụ huynh",
          "Vì thân nhau nên đi gặp mà không nói với ai",
          "Trước khi gặp, cho biết tên thật và địa chỉ",
          "Nếu người đó nói cùng tuổi thì yên tâm đi gặp"
        ],
        "explain": "Trên mạng có người nói dối về tuổi hoặc giới tính, và một mình đi gặp người chỉ quen qua mạng là nguy hiểm. Nếu là người chưa thành niên, khi được rủ gặp mặt, hãy luôn hỏi ý kiến phụ huynh."
      },
      "ne": {
        "q": "तपाईं निम्न माध्यमिक विद्यार्थी हुनुहुन्छ, र एक 'netto-tomo' (अनलाइन साथी) ले 'अर्को पटक भेटौँ' भन्यो। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "एक्लै निर्णय नगरी अनिवार्य रूपमा अभिभावकसँग सल्लाह लिने",
          "राम्रो सम्बन्ध भएकाले कसैलाई नभनी भेट्न जाने",
          "भेट्नुअघि आफ्नो वास्तविक नाम र ठेगाना बताउने",
          "उसले आफू उस्तै उमेरको हो भने ढुक्क भएर भेट्ने"
        ],
        "explain": "अनलाइनमा उमेर वा लिङ्गबारे झूट बोल्ने मान्छे पनि हुन्छन्, र अनलाइनमा मात्र चिनेको व्यक्तिलाई एक्लै भेट्नु खतरनाक हुन्छ। नाबालकलाई भेट्न भनिएमा अनिवार्य रूपमा अभिभावकसँग सल्लाह लिनुहोस्।"
      },
      "id": {
        "q": "Kamu siswa SMP, dan seorang 'netto-tomo' (teman online) berkata, 'Lain kali kita bertemu, yuk.' Apa yang sebaiknya kamu lakukan?",
        "choices": [
          "Jangan memutuskan sendiri, selalu bicarakan dengan orang tua atau wali",
          "Karena sudah akrab, pergi menemuinya tanpa memberi tahu siapa pun",
          "Memberi tahu nama asli dan alamat sebelum bertemu",
          "Jika dia bilang seumuran, bertemu saja tanpa khawatir"
        ],
        "explain": "Di internet ada orang yang berbohong tentang usia atau jenis kelamin, dan bertemu sendirian dengan orang yang hanya dikenal lewat internet itu berbahaya. Jika masih di bawah umur dan diajak bertemu, selalu bicarakan dengan orang tua atau wali."
      }
    }
  },
  {
    "id": "ncq-b-dema-usage",
    "type": "usage",
    "ref": "net-dema",
    "q": "{地震|じしん}のあと、SNSで{驚|おどろ}くような{情報|じょうほう}が{回|まわ}ってきました。どうするのがよいですか。",
    "choices": [
      "{国|くに}や{自治体|じちたい}などの{情報|じょうほう}を{確|たし}かめてからシェアする",
      "みんなに{早|はや}く{知|し}らせるため、すぐにシェアする",
      "{多|おお}くの{人|ひと}がシェアしているので、{本当|ほんとう}だと{信|しん}じる",
      "{内容|ないよう}を{少|すこ}し{大|おお}げさにして、{注意|ちゅうい}をうながす"
    ],
    "explain": "{確|たし}かめていない{情報|じょうほう}を{拡散|かくさん}すると、デマを{広|ひろ}めて{人|ひと}を{混乱|こんらん}させることがあります。{国|くに}や{自治体|じちたい}、{報道機関|ほうどうきかん}などの{情報|じょうほう}を{確|たし}かめてからシェアしましょう。",
    "meaning": {
      "en": {
        "q": "After an earthquake, surprising information is going around on social media. What should you do? (related word: 'dema', false rumor)",
        "choices": [
          "Check information from the government or local authorities before sharing",
          "Share it right away to let everyone know quickly",
          "Believe it is true because many people are sharing it",
          "Exaggerate it a little to make people more careful"
        ],
        "explain": "Spreading unchecked information can spread 'dema' (false rumors) and confuse people. Check information from the national government, local authorities, or news organizations before sharing."
      },
      "zh": {
        "q": "地震后，社交网络上流传着令人吃惊的信息。应该怎么做？（相关词：“デマ（dema，谣言）”）",
        "choices": [
          "先核实国家或地方政府等的信息再分享",
          "为了让大家尽快知道，马上分享",
          "因为很多人在分享，所以相信是真的",
          "把内容稍微夸大一点，提醒大家注意"
        ],
        "explain": "转发未经核实的信息，可能会传播谣言，使人们陷入混乱。要先核实国家、地方政府、新闻机构等的信息再分享。"
      },
      "ko": {
        "q": "지진 후 SNS에 놀라운 정보가 돌고 있습니다. 어떻게 하는 것이 좋을까요? (관련어: 'デマ(dema, 헛소문)')",
        "choices": [
          "국가나 지자체 등의 정보를 확인한 후 공유한다",
          "모두에게 빨리 알리기 위해 바로 공유한다",
          "많은 사람이 공유하고 있으니 사실이라고 믿는다",
          "내용을 조금 과장해서 주의를 환기한다"
        ],
        "explain": "확인하지 않은 정보를 퍼뜨리면 헛소문을 퍼뜨려 사람들을 혼란스럽게 할 수 있습니다. 국가, 지자체, 언론 기관 등의 정보를 확인한 후 공유합시다."
      },
      "vi": {
        "q": "Sau trận động đất, một thông tin gây sốc đang lan truyền trên mạng xã hội. Bạn nên làm gì? (từ liên quan: 'dema', tin đồn sai)",
        "choices": [
          "Kiểm tra thông tin của nhà nước hoặc chính quyền địa phương rồi mới chia sẻ",
          "Chia sẻ ngay để mọi người biết sớm",
          "Tin là thật vì nhiều người đang chia sẻ",
          "Phóng đại nội dung một chút để nhắc mọi người chú ý"
        ],
        "explain": "Lan truyền thông tin chưa kiểm chứng có thể làm lan 'dema' (tin đồn sai) và gây hỗn loạn. Hãy kiểm tra thông tin của nhà nước, chính quyền địa phương, cơ quan báo chí rồi mới chia sẻ."
      },
      "ne": {
        "q": "भूकम्पपछि SNS मा अचम्मको जानकारी फैलिरहेको छ। के गर्नु राम्रो हुन्छ? (सम्बन्धित शब्द: 'dema', झूटो हल्ला)",
        "choices": [
          "सरकार वा स्थानीय निकायको जानकारी जाँचेर मात्र सेयर गर्ने",
          "सबैलाई छिटो थाहा दिन तुरुन्तै सेयर गर्ने",
          "धेरैले सेयर गरेकाले सत्य हो भनेर विश्वास गर्ने",
          "सबैलाई सचेत गराउन सामग्री अलि बढाइचढाइ गर्ने"
        ],
        "explain": "नजाँचेको जानकारी फैलाउँदा 'dema' (झूटो हल्ला) फैलिएर मान्छेहरू अलमलमा पर्न सक्छन्। सरकार, स्थानीय निकाय वा समाचार संस्थाको जानकारी जाँचेर मात्र सेयर गरौँ।"
      },
      "id": {
        "q": "Setelah gempa, informasi yang mengejutkan beredar di media sosial. Apa yang sebaiknya kamu lakukan? (kata terkait: 'dema', hoaks)",
        "choices": [
          "Memeriksa informasi dari pemerintah pusat atau daerah sebelum membagikannya",
          "Langsung membagikannya agar semua orang cepat tahu",
          "Percaya itu benar karena banyak orang membagikannya",
          "Melebih-lebihkan isinya sedikit agar orang lebih waspada"
        ],
        "explain": "Menyebarkan informasi yang belum diperiksa bisa menyebarkan 'dema' (hoaks) dan membuat orang bingung. Periksa informasi dari pemerintah pusat, pemerintah daerah, atau media berita sebelum membagikannya."
      }
    }
  },
  {
    "id": "ncq-b-narisumashi-usage",
    "type": "usage",
    "ref": "net-narisumashi",
    "q": "{友|とも}だちを{名乗|なの}るアカウントから、「{認証|にんしょう}コードを{教|おし}えて」とメッセージが{来|き}ました。どうするのがよいですか。",
    "choices": [
      "なりすましかもしれないので、コードは{誰|だれ}にも{教|おし}えない",
      "{友|とも}だちの{名前|なまえ}なので、すぐにコードを{教|おし}える",
      "コードの{代|か}わりに、パスワードを{教|おし}える",
      "{急|いそ}いでいるようなので、{半分|はんぶん}だけ{教|おし}える"
    ],
    "explain": "パスワードや{認証|にんしょう}コードは、{誰|だれ}にも{教|おし}えてはいけません。なりすましの{被害|ひがい}にあったら、サービスの{運営会社|うんえいがいしゃ}に{連絡|れんらく}し、{信頼|しんらい}できる{大人|おとな}や{警察|けいさつ}の{相談|そうだん}{窓口|まどぐち}に{相談|そうだん}しましょう。",
    "meaning": {
      "en": {
        "q": "An account using your friend's name messages you: 'Tell me your verification code.' What should you do?",
        "choices": [
          "It may be 'narisumashi' (impersonation), so never tell anyone the code",
          "It's your friend's name, so tell them the code right away",
          "Tell them your password instead of the code",
          "They seem to be in a hurry, so tell them half of it"
        ],
        "explain": "Never tell anyone your password or verification code. If you are harmed by impersonation, contact the service's operating company and talk to a trusted adult or a police help desk."
      },
      "zh": {
        "q": "一个自称是你朋友的账号发消息说“把验证码告诉我”。应该怎么做？",
        "choices": [
          "可能是“なりすまし（narisumashi，冒充）”，验证码不告诉任何人",
          "因为是朋友的名字，马上告诉对方验证码",
          "不告诉验证码，改为告诉对方密码",
          "对方好像很着急，只告诉一半"
        ],
        "explain": "密码和验证码绝对不能告诉任何人。如果遭受冒充的损害，要联系该服务的运营公司，并找信赖的大人或警察的咨询窗口商量。"
      },
      "ko": {
        "q": "친구라고 하는 계정에서 '인증 코드를 알려 줘'라는 메시지가 왔습니다. 어떻게 하는 것이 좋을까요?",
        "choices": [
          "'なりすまし(narisumashi, 사칭)'일 수 있으니 코드는 누구에게도 알려 주지 않는다",
          "친구 이름이니까 바로 코드를 알려 준다",
          "코드 대신 비밀번호를 알려 준다",
          "급해 보이니까 절반만 알려 준다"
        ],
        "explain": "비밀번호나 인증 코드는 누구에게도 알려 주면 안 됩니다. 사칭 피해를 당했다면 서비스 운영 회사에 연락하고, 믿을 수 있는 어른이나 경찰 상담 창구에 상담합시다."
      },
      "vi": {
        "q": "Một tài khoản xưng là bạn của bạn nhắn tin: 'Cho mình mã xác thực'. Bạn nên làm gì?",
        "choices": [
          "Có thể là 'narisumashi' (mạo danh), nên không cho ai biết mã",
          "Vì là tên bạn mình nên cho mã ngay",
          "Thay vì mã, cho biết mật khẩu",
          "Có vẻ đang vội nên chỉ cho biết một nửa"
        ],
        "explain": "Tuyệt đối không cho ai biết mật khẩu hay mã xác thực. Nếu bị mạo danh, hãy liên hệ công ty vận hành dịch vụ và hỏi ý kiến người lớn tin cậy hoặc nơi tư vấn của cảnh sát."
      },
      "ne": {
        "q": "तपाईंको साथी भएको दाबी गर्ने खाताबाट 'प्रमाणीकरण कोड भन' भन्ने म्यासेज आयो। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "'narisumashi' (नक्कली पहिचान) हुन सक्ने भएकाले कोड कसैलाई नभन्ने",
          "साथीको नाम भएकाले तुरुन्तै कोड बताउने",
          "कोडको सट्टा पासवर्ड बताउने",
          "हतारमा जस्तो देखिएकाले आधा मात्र बताउने"
        ],
        "explain": "पासवर्ड वा प्रमाणीकरण कोड कसैलाई पनि भन्नु हुँदैन। नक्कली पहिचानबाट हानि भएमा सेवा सञ्चालन गर्ने कम्पनीलाई सम्पर्क गरी भरोसायोग्य वयस्क वा प्रहरीको परामर्श केन्द्रसँग सल्लाह लिनुहोस्।"
      },
      "id": {
        "q": "Akun yang mengaku sebagai temanmu mengirim pesan: 'Beri tahu aku kode verifikasimu.' Apa yang sebaiknya kamu lakukan?",
        "choices": [
          "Mungkin itu 'narisumashi' (penyamaran), jadi jangan beri tahu kode kepada siapa pun",
          "Karena namanya nama temanmu, langsung beri tahu kodenya",
          "Beri tahu kata sandi sebagai ganti kode",
          "Sepertinya dia terburu-buru, jadi beri tahu setengahnya saja"
        ],
        "explain": "Jangan pernah memberi tahu kata sandi atau kode verifikasi kepada siapa pun. Jika menjadi korban penyamaran, hubungi perusahaan pengelola layanan dan berkonsultasilah dengan orang dewasa tepercaya atau layanan pengaduan polisi."
      }
    }
  },
  {
    "id": "ncq-b-kagiaka-usage",
    "type": "usage",
    "ref": "net-kagiaka",
    "q": "{鍵垢|かぎあか}に{投稿|とうこう}するときの{考|かんが}え{方|かた}として、{正|ただ}しいものはどれですか。",
    "choices": [
      "{見|み}た{人|ひと}が{画面|がめん}を{撮|と}って{広|ひろ}めることもあると{考|かんが}える",
      "{鍵垢|かぎあか}なら、{何|なに}を{書|か}いても{絶対|ぜったい}に{広|ひろ}まらない",
      "{鍵垢|かぎあか}なら、{友|とも}だちの{写真|しゃしん}を{聞|き}かずにのせてよい",
      "{鍵垢|かぎあか}なら、{職場|しょくば}の{秘密|ひみつ}を{書|か}いてもよい"
    ],
    "explain": "{鍵垢|かぎあか}でも、{見|み}た{人|ひと}が{画面|がめん}を{撮影|さつえい}して{広|ひろ}めることがあるので、{絶対|ぜったい}に{安全|あんぜん}だと{思|おも}わないようにしましょう。{友|とも}だちが{写|うつ}った{写真|しゃしん}は、{本人|ほんにん}に{聞|き}いてからのせましょう。",
    "meaning": {
      "en": {
        "q": "Which is the right way to think when posting on a 'kagi-aka' (locked account)?",
        "choices": [
          "Remember that a viewer might take a screenshot and spread it",
          "On a locked account, nothing you write will ever spread",
          "On a locked account, you may post friends' photos without asking",
          "On a locked account, you may write about workplace secrets"
        ],
        "explain": "Even on a locked account, viewers may capture the screen and spread it, so never think it is completely safe. Ask your friends before posting photos that show them."
      },
      "zh": {
        "q": "在“鍵垢（kagi-aka，私密账号）”上发帖时，以下哪种想法是正确的？",
        "choices": [
          "要想到看到的人可能会截图并传播出去",
          "只要是私密账号，写什么都绝对不会传出去",
          "只要是私密账号，不问朋友也可以发他们的照片",
          "只要是私密账号，写工作单位的秘密也没关系"
        ],
        "explain": "即使是私密账号，看到的人也可能截图传播，所以不要认为绝对安全。有朋友出现的照片，要先问过本人再发。"
      },
      "ko": {
        "q": "'鍵垢(kagi-aka, 비공개 계정)'에 글을 올릴 때의 생각으로 올바른 것은 무엇인가요?",
        "choices": [
          "본 사람이 화면을 찍어 퍼뜨릴 수도 있다고 생각한다",
          "비공개 계정이라면 무엇을 써도 절대 퍼지지 않는다",
          "비공개 계정이라면 친구 사진을 묻지 않고 올려도 된다",
          "비공개 계정이라면 직장의 비밀을 써도 된다"
        ],
        "explain": "비공개 계정이라도 본 사람이 화면을 찍어 퍼뜨릴 수 있으므로 절대 안전하다고 생각하지 맙시다. 친구가 찍힌 사진은 본인에게 물어보고 올립시다."
      },
      "vi": {
        "q": "Khi đăng bài trên 'kagi-aka' (tài khoản khóa), cách nghĩ nào là đúng?",
        "choices": [
          "Nghĩ rằng người xem có thể chụp màn hình và lan truyền",
          "Tài khoản khóa thì viết gì cũng tuyệt đối không bị lan ra",
          "Tài khoản khóa thì có thể đăng ảnh bạn bè mà không cần hỏi",
          "Tài khoản khóa thì có thể viết bí mật nơi làm việc"
        ],
        "explain": "Dù là tài khoản khóa, người xem vẫn có thể chụp màn hình và lan truyền, nên đừng nghĩ là tuyệt đối an toàn. Ảnh có bạn bè thì hãy hỏi chính người đó trước khi đăng."
      },
      "ne": {
        "q": "'kagi-aka' (लक गरिएको खाता) मा पोस्ट गर्दा कुन सोचाइ सही हो?",
        "choices": [
          "हेर्ने व्यक्तिले स्क्रिनसट लिएर फैलाउन सक्छ भनेर सोच्ने",
          "लक खाता भए जे लेखे पनि कहिल्यै फैलिँदैन",
          "लक खाता भए साथीको फोटो नसोधी राख्न मिल्छ",
          "लक खाता भए कार्यस्थलको गोप्य कुरा लेख्न मिल्छ"
        ],
        "explain": "लक खाता भए पनि हेर्ने व्यक्तिले स्क्रिन खिचेर फैलाउन सक्छ, त्यसैले पूर्ण सुरक्षित छ भनेर नसोचौँ। साथी देखिएको फोटो उसैलाई सोधेर मात्र राखौँ।"
      },
      "id": {
        "q": "Cara berpikir mana yang benar saat mengunggah di 'kagi-aka' (akun terkunci)?",
        "choices": [
          "Ingat bahwa orang yang melihat bisa mengambil tangkapan layar dan menyebarkannya",
          "Di akun terkunci, apa pun yang ditulis pasti tidak akan tersebar",
          "Di akun terkunci, boleh mengunggah foto teman tanpa bertanya",
          "Di akun terkunci, boleh menulis rahasia tempat kerja"
        ],
        "explain": "Meskipun akun terkunci, orang yang melihat bisa memotret layar dan menyebarkannya, jadi jangan menganggapnya benar-benar aman. Tanyakan dulu kepada teman sebelum mengunggah foto yang memperlihatkan mereka."
      }
    }
  },
  {
    "id": "ncq-b-dopagaki-usage",
    "type": "usage",
    "ref": "net-dopagaki",
    "q": "「ドパガキ」という{言葉|ことば}の{使|つか}い{方|かた}として、{適切|てきせつ}なものはどれですか。",
    "choices": [
      "{人|ひと}を{見下|みくだ}す{言葉|ことば}なので、{相手|あいて}に{向|む}けて{使|つか}わない",
      "{動画|どうが}をよく{見|み}る{友|とも}だちに、{親|した}しみをこめて{言|い}う",
      "{先生|せんせい}や{目上|めうえ}の{人|ひと}に、ていねいな{言葉|ことば}として{使|つか}う",
      "{知|し}らない{人|ひと}の{投稿|とうこう}に、{注意|ちゅうい}のつもりで{書|か}き{込|こ}む"
    ],
    "explain": "「ドパガキ」は「ガキ」が{入|はい}っていて、{人|ひと}を{見下|みくだ}す{言葉|ことば}です。{言|い}われて{嫌|いや}な{思|おも}いをしたら、その{人|ひと}から{距離|きょり}を{置|お}いたり、{信頼|しんらい}できる{人|ひと}に{相談|そうだん}したりしましょう。",
    "meaning": {
      "en": {
        "q": "Which is an appropriate way to handle the word 'dopagaki'?",
        "choices": [
          "It looks down on people, so don't use it toward others",
          "Say it affectionately to a friend who watches a lot of videos",
          "Use it as a polite word with teachers and superiors",
          "Write it on a stranger's post as a warning"
        ],
        "explain": "'Dopagaki' contains 'gaki' (brat) and looks down on people. If someone says it to you and it hurts, keep your distance from that person or talk to someone you trust."
      },
      "zh": {
        "q": "关于“ドパガキ（dopagaki）”这个词的用法，哪一项是恰当的？",
        "choices": [
          "这是看不起人的词，不要对别人使用",
          "对常看视频的朋友，带着亲切感这样说",
          "对老师或长辈，作为礼貌用语使用",
          "在陌生人的帖子下，出于提醒写上这个词"
        ],
        "explain": "“ドパガキ”里含有“ガキ（小屁孩）”，是看不起人的词。如果被这样说而感到不舒服，可以和那个人保持距离，或找信赖的人商量。"
      },
      "ko": {
        "q": "'ドパガキ(dopagaki)'라는 말의 사용법으로 적절한 것은 무엇인가요?",
        "choices": [
          "남을 깔보는 말이므로 상대에게 쓰지 않는다",
          "동영상을 자주 보는 친구에게 친근하게 말한다",
          "선생님이나 윗사람에게 정중한 말로 쓴다",
          "모르는 사람의 글에 주의를 줄 생각으로 쓴다"
        ],
        "explain": "'ドパガキ'에는 'ガキ(꼬맹이)'가 들어 있어서 남을 깔보는 말입니다. 이런 말을 듣고 기분이 나빴다면 그 사람과 거리를 두거나 믿을 수 있는 사람과 상의합시다."
      },
      "vi": {
        "q": "Cách dùng nào là phù hợp với từ 'dopagaki'?",
        "choices": [
          "Đây là từ coi thường người khác, nên không dùng với người khác",
          "Nói một cách thân mật với bạn hay xem video",
          "Dùng như từ lịch sự với thầy cô và người trên",
          "Viết vào bài đăng của người lạ để nhắc nhở"
        ],
        "explain": "'Dopagaki' có chứa 'gaki' (đứa nhóc) và là từ coi thường người khác. Nếu bị nói như vậy và thấy khó chịu, hãy giữ khoảng cách với người đó hoặc hỏi ý kiến người mình tin tưởng."
      },
      "ne": {
        "q": "'dopagaki' शब्दको प्रयोगबारे कुन कुरा उचित हो?",
        "choices": [
          "मान्छेलाई होच्याउने शब्द भएकाले अरूलाई लक्षित गरी प्रयोग नगर्ने",
          "धेरै भिडियो हेर्ने साथीलाई माया गरेर भन्ने",
          "शिक्षक वा ठूलाबडालाई विनम्र शब्दको रूपमा प्रयोग गर्ने",
          "अपरिचितको पोस्टमा सचेत गराउन लेख्ने"
        ],
        "explain": "'Dopagaki' मा 'gaki' (केटाकेटी, होच्याउने शब्द) भएकाले यो मान्छेलाई होच्याउने शब्द हो। यसो भनिँदा नराम्रो लागेमा त्यस व्यक्तिबाट टाढा रहनुहोस् वा भरोसायोग्य व्यक्तिसँग सल्लाह लिनुहोस्।"
      },
      "id": {
        "q": "Manakah cara yang tepat dalam menggunakan kata 'dopagaki'?",
        "choices": [
          "Kata ini merendahkan orang, jadi jangan ditujukan kepada orang lain",
          "Mengatakannya dengan akrab kepada teman yang sering menonton video",
          "Memakainya sebagai kata sopan kepada guru dan atasan",
          "Menuliskannya di postingan orang asing sebagai peringatan"
        ],
        "explain": "'Dopagaki' mengandung kata 'gaki' (bocah) dan merendahkan orang. Jika kamu merasa tidak nyaman disebut begitu, jaga jarak dari orang itu atau berkonsultasilah dengan orang yang kamu percaya."
      }
    }
  },
  {
    "id": "ncq-b-nico-gosanke",
    "type": "history",
    "ref": "tl-niconico-gosanke",
    "q": "ニコニコ{動画|どうが}で「{御三家|ごさんけ}」と{呼|よ}ばれた3つは、どれですか。",
    "choices": [
      "VOCALOID・{東方|とうほう}Project・アイドルマスター",
      "{歌|うた}ってみた・{踊|おど}ってみた・ゲーム{実況|じっきょう}",
      "Flash・AA・MAD{動画|どうが}",
      "VTuber・{猫|ねこ}ミーム・{恋|こい}ダンス"
    ],
    "explain": "VOCALOID・{東方|とうほう}Project・アイドルマスターはニコニコ{動画|どうが}でとても{人気|にんき}があり、「{御三家|ごさんけ}」と{呼|よ}ばれました。2009{年|ねん}10{月|がつ}には、ランキングがこの3つにかたよらないように{別|べつ}の{枠|わく}が{作|つく}られました。",
    "meaning": {
      "en": {
        "q": "Which three were called the 'Gosanke' (Big Three) on Niconico Douga?",
        "choices": [
          "VOCALOID, Touhou Project, THE IDOLM@STER",
          "Utattemita, Odottemita, game commentary",
          "Flash, AA (ASCII art), MAD videos",
          "VTubers, cat memes, Koi Dance"
        ],
        "explain": "VOCALOID, Touhou Project, and THE IDOLM@STER were very popular on Niconico Douga and were called the 'Gosanke'. In October 2009, separate categories were made for the three so the rankings would not be dominated by them."
      },
      "zh": {
        "q": "在Niconico动画（ニコニコ動画）上被称为“御三家（gosanke）”的三者是哪一组？",
        "choices": [
          "VOCALOID・东方Project・偶像大师",
          "歌ってみた（翻唱）・踊ってみた（翻跳）・游戏实况",
          "Flash・AA（字符画）・MAD视频",
          "VTuber・猫meme・恋舞（恋ダンス）"
        ],
        "explain": "VOCALOID、东方Project、偶像大师在Niconico动画上非常受欢迎，被称为“御三家”。2009年10月，为了不让排行榜偏向这三者，为它们另设了栏目。"
      },
      "ko": {
        "q": "니코니코 동화에서 '御三家(gosanke, 3대장)'라고 불린 세 가지는 무엇인가요?",
        "choices": [
          "VOCALOID・동방 Project・아이돌마스터",
          "우타테미타・오돗테미타・게임 실황",
          "Flash・AA(아스키 아트)・MAD 동영상",
          "VTuber・고양이 밈・사랑의 춤(恋ダンス)"
        ],
        "explain": "VOCALOID, 동방 Project, 아이돌마스터는 니코니코 동화에서 아주 인기가 있어 '御三家'라고 불렸습니다. 2009년 10월에는 랭킹이 이 세 가지에 치우치지 않도록 별도의 카테고리를 만들었습니다."
      },
      "vi": {
        "q": "Trên Niconico Douga, ba thứ được gọi là 'Gosanke' (Bộ ba lớn) là gì?",
        "choices": [
          "VOCALOID, Touhou Project, THE IDOLM@STER",
          "Utattemita, Odottemita, bình luận game",
          "Flash, AA (tranh ký tự), video MAD",
          "VTuber, meme mèo, Koi Dance"
        ],
        "explain": "VOCALOID, Touhou Project và THE IDOLM@STER rất được yêu thích trên Niconico Douga và được gọi là 'Gosanke'. Tháng 10 năm 2009, ba thể loại này được tách thành mục riêng để bảng xếp hạng không bị nghiêng về chúng."
      },
      "ne": {
        "q": "Niconico Douga मा 'Gosanke' (ठूला तीन) भनिएका तीन कुन हुन्?",
        "choices": [
          "VOCALOID, Touhou Project, THE IDOLM@STER",
          "Utattemita, Odottemita, गेम कमेन्टरी",
          "Flash, AA (अक्षर चित्र), MAD भिडियो",
          "VTuber, बिरालो मिम, Koi Dance"
        ],
        "explain": "VOCALOID, Touhou Project र THE IDOLM@STER Niconico Douga मा निकै लोकप्रिय थिए र 'Gosanke' भनिन्थे। सन् 2009 को अक्टोबरमा र्‍याङ्किङ यी तीनतिर मात्र नढल्कियोस् भनेर तिनलाई छुट्टै वर्गमा राखियो।"
      },
      "id": {
        "q": "Tiga hal apa yang disebut 'Gosanke' (Tiga Besar) di Niconico Douga?",
        "choices": [
          "VOCALOID, Touhou Project, THE IDOLM@STER",
          "Utattemita, Odottemita, komentar game",
          "Flash, AA (seni ASCII), video MAD",
          "VTuber, meme kucing, Koi Dance"
        ],
        "explain": "VOCALOID, Touhou Project, dan THE IDOLM@STER sangat populer di Niconico Douga dan disebut 'Gosanke'. Pada Oktober 2009, ketiganya dibuatkan kategori terpisah agar peringkat tidak didominasi oleh mereka."
      }
    }
  },
  {
    "id": "ncq-b-koumakyou",
    "type": "history",
    "ref": "tl-touhou-koumakyou",
    "q": "2002{年|ねん}にコミックマーケットで{頒布|はんぷ}された「{東方紅魔郷|とうほうこうまきょう}」は、どんなゲームですか。",
    "choices": [
      "たくさんの{弾|たま}をよける「{弾幕|だんまく}」のシューティングゲーム",
      "アイドルを{育|そだ}てるゲームセンター{向|む}けのゲーム",
      "{歌詞|かし}と{音符|おんぷ}で{歌声|うたごえ}を{作|つく}る{音楽|おんがく}ソフト",
      "{対戦|たいせん}をスポーツの{競技|きょうぎ}として{楽|たの}しむゲーム"
    ],
    "explain": "「{東方紅魔郷|とうほうこうまきょう}」はWindows{向|む}けの{最初|さいしょ}の{東方|とうほう}で、たくさんの{弾|たま}をよける{弾幕|だんまく}のシューティングゲームです。{当時|とうじ}の{記事|きじ}では、{会場|かいじょう}で{完売|かんばい}したと{書|か}かれています。",
    "meaning": {
      "en": {
        "q": "What kind of game is 'Touhou Koumakyou' (The Embodiment of Scarlet Devil), distributed at Comic Market in 2002?",
        "choices": [
          "A 'danmaku' shooting game where you dodge many bullets",
          "An arcade game where you raise idols",
          "Music software that makes singing voices from lyrics and notes",
          "A game where battles are enjoyed as a sports competition"
        ],
        "explain": "'Touhou Koumakyou' was the first Touhou game for Windows, a danmaku shooting game where you dodge many bullets. An article at the time said it sold out at the venue."
      },
      "zh": {
        "q": "2002年在Comic Market（同人展）发行的《东方红魔乡（Touhou Koumakyou）》是什么样的游戏？",
        "choices": [
          "躲避大量子弹的“弹幕”射击游戏",
          "培养偶像的街机游戏",
          "用歌词和音符制作歌声的音乐软件",
          "把对战当作体育竞技来玩的游戏"
        ],
        "explain": "《东方红魔乡》是第一部面向Windows的东方作品，是躲避大量子弹的弹幕射击游戏。当时的报道称它在会场售罄。"
      },
      "ko": {
        "q": "2002년 코믹마켓에서 배포된 '동방홍마향(Touhou Koumakyou)'은 어떤 게임인가요?",
        "choices": [
          "많은 탄을 피하는 '탄막' 슈팅 게임",
          "아이돌을 키우는 오락실용 게임",
          "가사와 음표로 노랫소리를 만드는 음악 소프트웨어",
          "대전을 스포츠 경기로 즐기는 게임"
        ],
        "explain": "'동방홍마향'은 Windows용 최초의 동방 작품으로, 많은 탄을 피하는 탄막 슈팅 게임입니다. 당시 기사에는 행사장에서 완판되었다고 쓰여 있습니다."
      },
      "vi": {
        "q": "'Touhou Koumakyou' (The Embodiment of Scarlet Devil), được phát hành tại Comic Market năm 2002, là trò chơi như thế nào?",
        "choices": [
          "Game bắn súng 'danmaku' né rất nhiều viên đạn",
          "Game thùng ở khu trò chơi để nuôi dưỡng thần tượng",
          "Phần mềm âm nhạc tạo giọng hát từ lời và nốt nhạc",
          "Game coi việc đối kháng như một môn thể thao thi đấu"
        ],
        "explain": "'Touhou Koumakyou' là tựa Touhou đầu tiên dành cho Windows, một game bắn súng danmaku né rất nhiều viên đạn. Bài báo thời đó viết rằng game đã bán hết tại hội trường."
      },
      "ne": {
        "q": "सन् 2002 मा Comic Market मा वितरण गरिएको 'Touhou Koumakyou' कस्तो गेम हो?",
        "choices": [
          "धेरै गोली छल्ने 'danmaku' शुटिङ गेम",
          "आइडल हुर्काउने गेम सेन्टरको गेम",
          "गीतका शब्द र स्वरलिपिबाट गायन आवाज बनाउने संगीत सफ्टवेयर",
          "भिडन्तलाई खेलकुद प्रतियोगिताको रूपमा रमाइलो गर्ने गेम"
        ],
        "explain": "'Touhou Koumakyou' Windows का लागि पहिलो Touhou गेम हो, जुन धेरै गोली छल्ने danmaku शुटिङ गेम हो। त्यस बेलाको लेखमा यो कार्यक्रमस्थलमै सबै बिक्यो भनेर लेखिएको छ।"
      },
      "id": {
        "q": "Game seperti apa 'Touhou Koumakyou' (The Embodiment of Scarlet Devil) yang dibagikan di Comic Market tahun 2002?",
        "choices": [
          "Game tembak-menembak 'danmaku' yang menghindari banyak peluru",
          "Game arkade untuk membesarkan idola",
          "Perangkat lunak musik yang membuat suara nyanyian dari lirik dan not",
          "Game yang menikmati pertandingan sebagai kompetisi olahraga"
        ],
        "explain": "'Touhou Koumakyou' adalah game Touhou pertama untuk Windows, game tembak-menembak danmaku yang menghindari banyak peluru. Artikel saat itu menyebutkan game ini habis terjual di lokasi acara."
      }
    }
  },
  {
    "id": "ncq-b-nicomas",
    "type": "history",
    "ref": "tl-imas-nico",
    "q": "ニコニコ{動画|どうが}で「ニコマス」と{呼|よ}ばれた{動画|どうが}は、どんな{動画|どうが}ですか。",
    "choices": [
      "アイドルマスターのライブの{場面|ばめん}を{編集|へんしゅう}した{動画|どうが}",
      "{初音|はつね}ミクの{曲|きょく}を{自分|じぶん}で{歌|うた}って{投稿|とうこう}した{動画|どうが}",
      "{東方|とうほう}Projectのゲームを{遊|あそ}びながら{話|はな}す{動画|どうが}",
      "{猫|ねこ}の{素材|そざい}を{切|き}り{貼|は}りして「あるある」を{表|あらわ}す{動画|どうが}"
    ],
    "explain": "2007{年|ねん}1{月|がつ}に{発売|はつばい}されたXbox 360{版|ばん}アイドルマスターのライブの{場面|ばめん}を{編集|へんしゅう}した{動画|どうが}が、ニコニコ{動画|どうが}にたくさん{投稿|とうこう}されました。ゲームの{映像|えいぞう}や{音楽|おんがく}には{権利|けんり}があるので、{動画|どうが}を{作|つく}るときは{最新|さいしん}のルールを{確|たし}かめましょう。",
    "meaning": {
      "en": {
        "q": "On Niconico Douga, what kind of videos were called 'Nicomas'?",
        "choices": [
          "Videos editing live-performance scenes from THE IDOLM@STER",
          "Videos of people singing Hatsune Miku songs themselves",
          "Videos talking while playing Touhou Project games",
          "Videos cutting and pasting cat clips to show everyday 'relatable' moments"
        ],
        "explain": "Many videos editing the live-performance scenes of the Xbox 360 version of THE IDOLM@STER, released in January 2007, were posted on Niconico Douga. Game footage and music have rights holders, so check the latest rules when making videos."
      },
      "zh": {
        "q": "在Niconico动画上被称为“ニコマス（Nicomas）”的是什么样的视频？",
        "choices": [
          "剪辑《偶像大师》演唱会场景的视频",
          "自己演唱初音未来歌曲后上传的视频",
          "边玩东方Project游戏边说话的视频",
          "剪贴猫咪素材来表现“日常共鸣”的视频"
        ],
        "explain": "2007年1月发售的Xbox 360版《偶像大师》中，剪辑其演唱会场景的视频大量上传到了Niconico动画。游戏画面和音乐都有版权，制作视频时要确认最新的规则。"
      },
      "ko": {
        "q": "니코니코 동화에서 '니코마스(Nicomas)'라고 불린 동영상은 어떤 동영상인가요?",
        "choices": [
          "아이돌마스터의 라이브 장면을 편집한 동영상",
          "하츠네 미쿠의 노래를 직접 불러 올린 동영상",
          "동방 Project 게임을 하면서 이야기하는 동영상",
          "고양이 소재를 이어 붙여 '공감 포인트'를 표현한 동영상"
        ],
        "explain": "2007년 1월에 발매된 Xbox 360판 아이돌마스터의 라이브 장면을 편집한 동영상이 니코니코 동화에 많이 올라왔습니다. 게임 영상과 음악에는 권리가 있으므로 동영상을 만들 때는 최신 규칙을 확인합시다."
      },
      "vi": {
        "q": "Trên Niconico Douga, video được gọi là 'Nicomas' là loại video nào?",
        "choices": [
          "Video biên tập các cảnh biểu diễn live trong THE IDOLM@STER",
          "Video tự hát bài của Hatsune Miku rồi đăng lên",
          "Video vừa chơi game Touhou Project vừa nói chuyện",
          "Video cắt ghép cảnh mèo để thể hiện những điều 'ai cũng gặp'"
        ],
        "explain": "Rất nhiều video biên tập cảnh biểu diễn live của THE IDOLM@STER bản Xbox 360, phát hành tháng 1 năm 2007, đã được đăng lên Niconico Douga. Hình ảnh và âm nhạc trong game đều có quyền sở hữu, nên khi làm video hãy kiểm tra quy định mới nhất."
      },
      "ne": {
        "q": "Niconico Douga मा 'Nicomas' भनिएका भिडियो कस्ता थिए?",
        "choices": [
          "THE IDOLM@STER को लाइभ दृश्य सम्पादन गरेका भिडियो",
          "Hatsune Miku का गीत आफैँ गाएर पोस्ट गरेका भिडियो",
          "Touhou Project गेम खेल्दै कुरा गर्ने भिडियो",
          "बिरालोका क्लिप जोडेर दैनिक 'सबैलाई हुने कुरा' देखाउने भिडियो"
        ],
        "explain": "जनवरी 2007 मा बिक्रीमा आएको Xbox 360 संस्करणको THE IDOLM@STER का लाइभ दृश्य सम्पादन गरेका धेरै भिडियो Niconico Douga मा पोस्ट गरिए। गेमका दृश्य र संगीतमा अधिकार हुने भएकाले भिडियो बनाउँदा नयाँ नियम जाँचौँ।"
      },
      "id": {
        "q": "Di Niconico Douga, video seperti apa yang disebut 'Nicomas'?",
        "choices": [
          "Video yang menyunting adegan konser dari THE IDOLM@STER",
          "Video menyanyikan lagu Hatsune Miku sendiri lalu diunggah",
          "Video berbicara sambil memainkan game Touhou Project",
          "Video potongan klip kucing untuk menggambarkan hal 'sehari-hari yang relate'"
        ],
        "explain": "Banyak video yang menyunting adegan konser THE IDOLM@STER versi Xbox 360, yang dirilis Januari 2007, diunggah ke Niconico Douga. Gambar dan musik game memiliki pemegang hak, jadi periksa aturan terbaru saat membuat video."
      }
    }
  },
  {
    "id": "ncq-b-miku-year",
    "type": "history",
    "ref": "tl-hatsune-miku",
    "q": "{歌声|うたごえ}{合成|ごうせい}ソフトのキャラクター「{初音|はつね}ミク」が{発売|はつばい}されたのは、{何年|なんねん}ですか。",
    "choices": [
      "2007{年|ねん}",
      "2003{年|ねん}",
      "2011{年|ねん}",
      "2016{年|ねん}"
    ],
    "explain": "{初音|はつね}ミクは2007{年|ねん}8{月|がつ}31{日|にち}に{発売|はつばい}され、ニコニコ{動画|どうが}に{投稿|とうこう}された{曲|きょく}が{話題|わだい}になりました。イラストや{名前|なまえ}を{使|つか}うときは、{公式|こうしき}の{決|き}まり（ガイドライン）を{確|たし}かめましょう。",
    "meaning": {
      "en": {
        "q": "In what year was 'Hatsune Miku', the character of a singing-voice synthesis software, released?",
        "choices": [
          "2007",
          "2003",
          "2011",
          "2016"
        ],
        "explain": "Hatsune Miku was released on August 31, 2007, and songs posted on Niconico Douga became a hot topic. When using her illustrations or name, check the official rules (guidelines)."
      },
      "zh": {
        "q": "歌声合成软件的角色“初音未来（Hatsune Miku）”是哪一年发售的？",
        "choices": [
          "2007年",
          "2003年",
          "2011年",
          "2016年"
        ],
        "explain": "初音未来于2007年8月31日发售，上传到Niconico动画的歌曲引起了热议。使用她的插画或名字时，要确认官方的规定（指南）。"
      },
      "ko": {
        "q": "노래 합성 소프트웨어의 캐릭터 '하츠네 미쿠(Hatsune Miku)'가 발매된 것은 몇 년인가요?",
        "choices": [
          "2007년",
          "2003년",
          "2011년",
          "2016년"
        ],
        "explain": "하츠네 미쿠는 2007년 8월 31일에 발매되었고, 니코니코 동화에 올라온 곡들이 화제가 되었습니다. 일러스트나 이름을 사용할 때는 공식 규칙(가이드라인)을 확인합시다."
      },
      "vi": {
        "q": "'Hatsune Miku', nhân vật của phần mềm tổng hợp giọng hát, được phát hành vào năm nào?",
        "choices": [
          "2007",
          "2003",
          "2011",
          "2016"
        ],
        "explain": "Hatsune Miku được phát hành ngày 31 tháng 8 năm 2007, và các bài hát đăng trên Niconico Douga đã gây chú ý. Khi dùng hình minh họa hoặc tên của Miku, hãy kiểm tra quy định chính thức (hướng dẫn)."
      },
      "ne": {
        "q": "गायन आवाज संश्लेषण सफ्टवेयरको पात्र 'Hatsune Miku' कुन वर्ष बिक्रीमा आयो?",
        "choices": [
          "2007",
          "2003",
          "2011",
          "2016"
        ],
        "explain": "Hatsune Miku अगस्ट 31, 2007 मा बिक्रीमा आयो, र Niconico Douga मा पोस्ट गरिएका गीतहरू चर्चामा आए। उसको चित्र वा नाम प्रयोग गर्दा आधिकारिक नियम (दिशानिर्देश) जाँचौँ।"
      },
      "id": {
        "q": "Pada tahun berapa 'Hatsune Miku', karakter perangkat lunak sintesis suara nyanyian, dirilis?",
        "choices": [
          "2007",
          "2003",
          "2011",
          "2016"
        ],
        "explain": "Hatsune Miku dirilis pada 31 Agustus 2007, dan lagu-lagu yang diunggah ke Niconico Douga menjadi perbincangan. Saat memakai ilustrasi atau namanya, periksa aturan resmi (pedoman)."
      }
    }
  },
  {
    "id": "ncq-b-flash-eol",
    "type": "history",
    "ref": "tl-flash-eol",
    "q": "2020{年|ねん}12{月|がつ}31{日|にち}に、Flashについて{何|なに}が{起|お}きましたか。",
    "choices": [
      "AdobeがFlash Playerのサポートを{終|お}えた",
      "{掲示板|けいじばん}にFlash{専用|せんよう}の{板|いた}ができた",
      "Flash{作品|さくひん}を{紹介|しょうかい}するサイトが{始|はじ}まった",
      "Flashで{作|つく}った{作品|さくひん}が{初|はじ}めて{発表|はっぴょう}された"
    ],
    "explain": "2020{年|ねん}12{月|がつ}31{日|にち}にAdobeがFlash Playerのサポートを{終|お}え、2021{年|ねん}1{月|がつ}からFlashの{作品|さくひん}はふつうのブラウザーで{動|うご}かなくなりました。そのため、{当時|とうじ}の{作品|さくひん}をどう{残|のこ}すかが{話題|わだい}になりました。",
    "meaning": {
      "en": {
        "q": "What happened to Flash on December 31, 2020?",
        "choices": [
          "Adobe ended support for Flash Player",
          "A board just for Flash opened on a message board site",
          "A website introducing Flash works was launched",
          "A work made with Flash was presented for the first time"
        ],
        "explain": "Adobe ended support for Flash Player on December 31, 2020, and from January 2021 Flash works no longer ran in ordinary browsers. How to preserve works from that era became a topic of discussion."
      },
      "zh": {
        "q": "2020年12月31日，关于Flash发生了什么？",
        "choices": [
          "Adobe结束了对Flash Player的支持",
          "论坛上开设了Flash专用的版块",
          "介绍Flash作品的网站开始运营",
          "用Flash制作的作品首次发布"
        ],
        "explain": "2020年12月31日，Adobe结束了对Flash Player的支持，从2021年1月起，Flash作品无法在普通浏览器中运行。因此，如何保存当时的作品成了话题。"
      },
      "ko": {
        "q": "2020년 12월 31일에 Flash와 관련해 무슨 일이 있었나요?",
        "choices": [
          "Adobe가 Flash Player 지원을 종료했다",
          "게시판에 Flash 전용 게시판이 생겼다",
          "Flash 작품을 소개하는 사이트가 시작되었다",
          "Flash로 만든 작품이 처음 발표되었다"
        ],
        "explain": "2020년 12월 31일에 Adobe가 Flash Player 지원을 종료하여, 2021년 1월부터 Flash 작품은 일반 브라우저에서 작동하지 않게 되었습니다. 그래서 당시 작품을 어떻게 남길지가 화제가 되었습니다."
      },
      "vi": {
        "q": "Ngày 31 tháng 12 năm 2020, điều gì đã xảy ra với Flash?",
        "choices": [
          "Adobe ngừng hỗ trợ Flash Player",
          "Diễn đàn mở chuyên mục riêng cho Flash",
          "Trang web giới thiệu tác phẩm Flash ra đời",
          "Tác phẩm làm bằng Flash lần đầu được công bố"
        ],
        "explain": "Ngày 31 tháng 12 năm 2020, Adobe ngừng hỗ trợ Flash Player, và từ tháng 1 năm 2021 các tác phẩm Flash không còn chạy trên trình duyệt thông thường. Vì vậy, việc lưu giữ các tác phẩm thời đó đã trở thành chủ đề được bàn luận."
      },
      "ne": {
        "q": "डिसेम्बर 31, 2020 मा Flash सम्बन्धी के भयो?",
        "choices": [
          "Adobe ले Flash Player को सपोर्ट अन्त्य गर्‍यो",
          "बुलेटिन बोर्डमा Flash का लागि छुट्टै बोर्ड खुल्यो",
          "Flash का रचनाहरू परिचय गराउने साइट सुरु भयो",
          "Flash बाट बनेको रचना पहिलो पटक सार्वजनिक भयो"
        ],
        "explain": "डिसेम्बर 31, 2020 मा Adobe ले Flash Player को सपोर्ट अन्त्य गर्‍यो, र जनवरी 2021 देखि Flash रचनाहरू सामान्य ब्राउजरमा चल्न छाडे। त्यसैले त्यस समयका रचनाहरू कसरी जोगाउने भन्ने कुरा चर्चामा आयो।"
      },
      "id": {
        "q": "Apa yang terjadi pada Flash tanggal 31 Desember 2020?",
        "choices": [
          "Adobe mengakhiri dukungan untuk Flash Player",
          "Forum khusus Flash dibuka di situs papan diskusi",
          "Situs yang memperkenalkan karya Flash diluncurkan",
          "Karya buatan Flash dipublikasikan untuk pertama kali"
        ],
        "explain": "Pada 31 Desember 2020, Adobe mengakhiri dukungan untuk Flash Player, dan sejak Januari 2021 karya Flash tidak lagi berjalan di peramban biasa. Karena itu, cara melestarikan karya-karya masa itu menjadi bahan pembicaraan."
      }
    }
  },
  {
    "id": "ncq-b-nico-start",
    "type": "history",
    "ref": "tl-nicovideo",
    "q": "ニコニコ{動画|どうが}が{実験|じっけん}サービスとして{始|はじ}まったのは、いつですか。",
    "choices": [
      "2006{年|ねん}12{月|がつ}",
      "2003{年|ねん}4{月|がつ}",
      "2011{年|ねん}6{月|がつ}",
      "2016{年|ねん}8{月|がつ}"
    ],
    "explain": "ニコニコ{動画|どうが}は、{動画|どうが}の{上|うえ}にコメントが{流|なが}れる{動画|どうが}サイトとして2006{年|ねん}12{月|がつ}に{始|はじ}まり、2007{年|ねん}11{月|がつ}には{登録|とうろく}IDが400{万|まん}を{超|こ}えました。",
    "meaning": {
      "en": {
        "q": "When did Niconico Douga start as an experimental service?",
        "choices": [
          "December 2006",
          "April 2003",
          "June 2011",
          "August 2016"
        ],
        "explain": "Niconico Douga started in December 2006 as a video site where comments flow over the video, and by November 2007 it had over 4 million registered IDs."
      },
      "zh": {
        "q": "Niconico动画（ニコニコ動画）作为实验性服务开始于什么时候？",
        "choices": [
          "2006年12月",
          "2003年4月",
          "2011年6月",
          "2016年8月"
        ],
        "explain": "Niconico动画是一个评论在视频上飘过的视频网站，于2006年12月开始，到2007年11月注册ID已超过400万。"
      },
      "ko": {
        "q": "니코니코 동화가 실험 서비스로 시작된 것은 언제인가요?",
        "choices": [
          "2006년 12월",
          "2003년 4월",
          "2011년 6월",
          "2016년 8월"
        ],
        "explain": "니코니코 동화는 동영상 위로 댓글이 흐르는 동영상 사이트로 2006년 12월에 시작되었고, 2007년 11월에는 등록 ID가 400만을 넘었습니다."
      },
      "vi": {
        "q": "Niconico Douga bắt đầu dưới dạng dịch vụ thử nghiệm vào khi nào?",
        "choices": [
          "Tháng 12 năm 2006",
          "Tháng 4 năm 2003",
          "Tháng 6 năm 2011",
          "Tháng 8 năm 2016"
        ],
        "explain": "Niconico Douga bắt đầu vào tháng 12 năm 2006 như một trang video có bình luận chạy trên video, và đến tháng 11 năm 2007 đã có hơn 4 triệu ID đăng ký."
      },
      "ne": {
        "q": "Niconico Douga प्रयोगात्मक सेवाको रूपमा कहिले सुरु भयो?",
        "choices": [
          "डिसेम्बर 2006",
          "अप्रिल 2003",
          "जुन 2011",
          "अगस्ट 2016"
        ],
        "explain": "Niconico Douga भिडियोमाथि कमेन्ट बग्ने भिडियो साइटको रूपमा डिसेम्बर 2006 मा सुरु भयो, र नोभेम्बर 2007 सम्म दर्ता गरिएका ID 40 लाख नाघे।"
      },
      "id": {
        "q": "Kapan Niconico Douga dimulai sebagai layanan uji coba?",
        "choices": [
          "Desember 2006",
          "April 2003",
          "Juni 2011",
          "Agustus 2016"
        ],
        "explain": "Niconico Douga dimulai pada Desember 2006 sebagai situs video dengan komentar yang mengalir di atas video, dan pada November 2007 ID terdaftarnya sudah lebih dari 4 juta."
      }
    }
  },
  {
    "id": "ncq-b-jasrac-contract",
    "type": "history",
    "ref": "tl-utattemita-jasrac",
    "q": "2008{年|ねん}に{動画|どうが}サイトが{音楽|おんがく}の{著作権|ちょさくけん}を{管理|かんり}する{団体|だんたい}と{契約|けいやく}したあとも、{別|べつ}に{許可|きょか}が{必要|ひつよう}なのはどれですか。",
    "choices": [
      "CDや{配信|はいしん}の{音源|おんげん}をそのまま{使|つか}うこと",
      "{管理|かんり}されている{曲|きょく}を{自分|じぶん}で{歌|うた}うこと",
      "{管理|かんり}されている{曲|きょく}を{自分|じぶん}で{演奏|えんそう}すること",
      "{自分|じぶん}で{作|つく}った{音源|おんげん}に{合|あ}わせて{歌|うた}うこと"
    ],
    "explain": "この{契約|けいやく}の{対象|たいしょう}は{曲|きょく}（{作詞|さくし}・{作曲|さっきょく}）で、{管理|かんり}されている{曲|きょく}を{自分|じぶん}で{歌|うた}ったり{演奏|えんそう}したりした{動画|どうが}は、{決|き}まった{範囲|はんい}で{投稿|とうこう}できるようになりました。CDや{配信|はいしん}の{音源|おんげん}をそのまま{使|つか}うには、レコード{会社|がいしゃ}などの{許可|きょか}が{別|べつ}に{必要|ひつよう}です。",
    "meaning": {
      "en": {
        "q": "In 2008, video sites signed contracts with music copyright management groups (such as JASRAC). Even after that, which still needs separate permission?",
        "choices": [
          "Using CD or streaming recordings as they are",
          "Singing a managed song yourself",
          "Playing a managed song yourself",
          "Singing along to a recording you made yourself"
        ],
        "explain": "The contracts covered the songs themselves (lyrics and composition), so videos of people singing or playing managed songs themselves could be posted within set limits. Using CD or streaming recordings as they are needs separate permission from record companies and others."
      },
      "zh": {
        "q": "2008年视频网站与音乐著作权管理团体（JASRAC等）签约后，仍然需要另外取得许可的是哪一项？",
        "choices": [
          "直接使用CD或在线音乐的音源",
          "自己演唱受管理的歌曲",
          "自己演奏受管理的歌曲",
          "配合自己制作的音源演唱"
        ],
        "explain": "该合约的对象是歌曲本身（作词・作曲），因此自己演唱或演奏受管理歌曲的视频可以在规定范围内上传。直接使用CD或在线音乐的音源，需要另外取得唱片公司等的许可。"
      },
      "ko": {
        "q": "2008년 동영상 사이트가 음악 저작권 관리 단체(JASRAC 등)와 계약한 뒤에도 별도 허락이 필요한 것은 무엇인가요?",
        "choices": [
          "CD나 스트리밍 음원을 그대로 사용하는 것",
          "관리되는 곡을 직접 부르는 것",
          "관리되는 곡을 직접 연주하는 것",
          "직접 만든 음원에 맞춰 부르는 것"
        ],
        "explain": "이 계약의 대상은 곡(작사・작곡)이어서, 관리되는 곡을 직접 부르거나 연주한 동영상은 정해진 범위에서 올릴 수 있게 되었습니다. CD나 스트리밍 음원을 그대로 쓰려면 음반 회사 등의 허락이 별도로 필요합니다."
      },
      "vi": {
        "q": "Năm 2008, các trang video đã ký hợp đồng với tổ chức quản lý bản quyền âm nhạc (như JASRAC). Sau đó, việc nào vẫn cần xin phép riêng?",
        "choices": [
          "Dùng nguyên bản ghi âm từ CD hoặc dịch vụ nghe nhạc",
          "Tự hát một bài hát được quản lý",
          "Tự chơi nhạc một bài hát được quản lý",
          "Hát theo bản nhạc nền do mình tự làm"
        ],
        "explain": "Hợp đồng này áp dụng cho bài hát (lời và nhạc), nên video tự hát hoặc tự chơi bài hát được quản lý có thể đăng trong phạm vi quy định. Muốn dùng nguyên bản ghi âm từ CD hay dịch vụ nghe nhạc thì cần xin phép riêng từ công ty thu âm và các bên liên quan."
      },
      "ne": {
        "q": "सन् 2008 मा भिडियो साइटहरूले संगीत प्रतिलिपि अधिकार व्यवस्थापन गर्ने संस्था (JASRAC आदि) सँग सम्झौता गरे। त्यसपछि पनि कुन कामका लागि छुट्टै अनुमति चाहिन्छ?",
        "choices": [
          "CD वा स्ट्रिमिङको रेकर्डिङ जस्ताको तस्तै प्रयोग गर्नु",
          "व्यवस्थित गरिएको गीत आफैँ गाउनु",
          "व्यवस्थित गरिएको गीत आफैँ बजाउनु",
          "आफैँ बनाएको रेकर्डिङसँगै गाउनु"
        ],
        "explain": "यो सम्झौता गीत (शब्द र संगीत) मा लागू हुन्छ, त्यसैले व्यवस्थित गीत आफैँ गाएको वा बजाएको भिडियो तोकिएको दायरामा पोस्ट गर्न मिल्ने भयो। CD वा स्ट्रिमिङको रेकर्डिङ जस्ताको तस्तै प्रयोग गर्न रेकर्ड कम्पनी आदिको छुट्टै अनुमति चाहिन्छ।"
      },
      "id": {
        "q": "Pada 2008, situs video menandatangani kontrak dengan lembaga pengelola hak cipta musik (seperti JASRAC). Setelah itu pun, mana yang tetap memerlukan izin terpisah?",
        "choices": [
          "Memakai rekaman dari CD atau layanan streaming apa adanya",
          "Menyanyikan sendiri lagu yang dikelola",
          "Memainkan sendiri lagu yang dikelola",
          "Bernyanyi mengikuti rekaman buatan sendiri"
        ],
        "explain": "Kontrak ini mencakup lagunya (lirik dan komposisi), sehingga video menyanyikan atau memainkan sendiri lagu yang dikelola dapat diunggah dalam batas tertentu. Untuk memakai rekaman CD atau streaming apa adanya, diperlukan izin terpisah dari perusahaan rekaman dan pihak lain."
      }
    }
  },
  {
    "id": "ncq-b-game-guideline",
    "type": "history",
    "ref": "tl-jikkyo-live",
    "q": "2018{年|ねん}11{月|がつ}に{任天堂|にんてんどう}が{公開|こうかい}したものは、どれですか。",
    "choices": [
      "ゲームの{映像|えいぞう}を{使|つか}う{動画|どうが}や{配信|はいしん}のガイドライン",
      "{音楽|おんがく}の{著作権|ちょさくけん}を{管理|かんり}する{団体|だんたい}との{契約|けいやく}",
      "ゲームセンター{向|む}けのアイドルを{育|そだ}てるゲーム",
      "{動画|どうが}の{上|うえ}にコメントが{流|なが}れる{動画|どうが}サイト"
    ],
    "explain": "{任天堂|にんてんどう}は2018{年|ねん}11{月|がつ}に、ゲームの{映像|えいぞう}を{使|つか}った{動画|どうが}や{配信|はいしん}のガイドラインを{公開|こうかい}し、{決|き}められたサービスでの{収益化|しゅうえきか}も{認|みと}めました。{実況|じっきょう}や{配信|はいしん}をするときは、そのゲームの{会社|かいしゃ}のガイドラインを{読|よ}んで{守|まも}りましょう。",
    "meaning": {
      "en": {
        "q": "What did Nintendo publish in November 2018?",
        "choices": [
          "Guidelines for videos and streams that use game footage",
          "A contract with a music copyright management group",
          "An arcade game where you raise idols",
          "A video site where comments flow over the video"
        ],
        "explain": "In November 2018, Nintendo published guidelines for videos and streams using its game footage, and also allowed monetization on designated services. When doing game commentary ('jikkyō') or streaming, read and follow that game company's guidelines."
      },
      "zh": {
        "q": "2018年11月，任天堂公开了什么？",
        "choices": [
          "使用游戏画面的视频和直播的指南",
          "与音乐著作权管理团体的合约",
          "在街机上培养偶像的游戏",
          "评论在视频上飘过的视频网站"
        ],
        "explain": "2018年11月，任天堂公开了使用其游戏画面的视频和直播的指南，并允许在指定服务上获得收益。进行游戏实况（実況）或直播时，要阅读并遵守该游戏公司的指南。"
      },
      "ko": {
        "q": "2018년 11월에 닌텐도가 공개한 것은 무엇인가요?",
        "choices": [
          "게임 영상을 사용하는 동영상과 방송의 가이드라인",
          "음악 저작권 관리 단체와의 계약",
          "오락실용 아이돌 육성 게임",
          "동영상 위로 댓글이 흐르는 동영상 사이트"
        ],
        "explain": "닌텐도는 2018년 11월에 게임 영상을 사용한 동영상과 방송의 가이드라인을 공개하고, 지정된 서비스에서의 수익화도 허용했습니다. 실황(実況)이나 방송을 할 때는 그 게임 회사의 가이드라인을 읽고 지킵시다."
      },
      "vi": {
        "q": "Tháng 11 năm 2018, Nintendo đã công bố điều gì?",
        "choices": [
          "Hướng dẫn cho video và phát sóng có dùng hình ảnh game",
          "Hợp đồng với tổ chức quản lý bản quyền âm nhạc",
          "Game thùng ở khu trò chơi để nuôi dưỡng thần tượng",
          "Trang video có bình luận chạy trên video"
        ],
        "explain": "Tháng 11 năm 2018, Nintendo công bố hướng dẫn cho video và phát sóng có dùng hình ảnh game của hãng, đồng thời cho phép kiếm tiền trên các dịch vụ được chỉ định. Khi bình luận game ('jikkyō') hoặc phát sóng, hãy đọc và tuân thủ hướng dẫn của công ty làm game đó."
      },
      "ne": {
        "q": "नोभेम्बर 2018 मा Nintendo ले के सार्वजनिक गर्‍यो?",
        "choices": [
          "गेमको दृश्य प्रयोग गर्ने भिडियो र स्ट्रिमका दिशानिर्देश",
          "संगीत प्रतिलिपि अधिकार व्यवस्थापन संस्थासँगको सम्झौता",
          "गेम सेन्टरमा आइडल हुर्काउने गेम",
          "भिडियोमाथि कमेन्ट बग्ने भिडियो साइट"
        ],
        "explain": "नोभेम्बर 2018 मा Nintendo ले आफ्ना गेमका दृश्य प्रयोग गर्ने भिडियो र स्ट्रिमका दिशानिर्देश सार्वजनिक गर्‍यो, र तोकिएका सेवामा आम्दानी गर्न पनि अनुमति दियो। गेम कमेन्टरी ('jikkyō') वा स्ट्रिम गर्दा त्यस गेम कम्पनीको दिशानिर्देश पढेर पालना गरौँ।"
      },
      "id": {
        "q": "Apa yang dipublikasikan Nintendo pada November 2018?",
        "choices": [
          "Pedoman untuk video dan siaran yang memakai cuplikan game",
          "Kontrak dengan lembaga pengelola hak cipta musik",
          "Game arkade untuk membesarkan idola",
          "Situs video dengan komentar yang mengalir di atas video"
        ],
        "explain": "Pada November 2018, Nintendo memublikasikan pedoman untuk video dan siaran yang memakai cuplikan gamenya, dan juga mengizinkan monetisasi di layanan yang ditentukan. Saat membuat komentar game ('jikkyō') atau siaran, baca dan patuhi pedoman perusahaan game tersebut."
      }
    }
  },
  {
    "id": "ncq-c-touhou-series",
    "type": "history",
    "ref": "tl-touhou",
    "q": "「{東方|とうほう}Project」は、どんなシリーズですか。",
    "choices": [
      "ZUNさんが{作|つく}る{同人|どうじん}ゲームのシリーズ",
      "ゲーム{会社|がいしゃ}が{作|つく}るアイドルのゲーム",
      "{歌詞|かし}と{音符|おんぷ}で{歌声|うたごえ}を{作|つく}るソフト",
      "{携帯電話|けいたいでんわ}で{読|よ}む{小説|しょうせつ}のシリーズ"
    ],
    "explain": "{東方|とうほう}Projectは、ZUNさんが{作|つく}る{同人|どうじん}ゲームのシリーズです。ファンの{二次創作|にじそうさく}とともに{大|おお}きく{発展|はってん}し、ニコニコ{動画|どうが}でも{人気|にんき}のジャンルになりました。",
    "uncertain": "{最初|さいしょ}の{作品|さくひん}を{出|だ}した{年|とし}は、1996{年|ねん}とする{資料|しりょう}と1995{年|ねん}とする{資料|しりょう}があります。",
    "meaning": {
      "en": {
        "q": "What kind of series is Touhou Project?",
        "choices": [
          "A series of doujin (self-published) games made by ZUN",
          "An idol game made by a game company",
          "Software that creates a singing voice from lyrics and notes",
          "A series of novels read on mobile phones"
        ],
        "explain": "Touhou Project is a series of doujin games made by ZUN. It grew greatly together with fans' derivative works and became a popular genre on Niconico Douga too.",
        "uncertain": "Some sources say the first game came out in 1996, and others say 1995."
      },
      "zh": {
        "q": "“东方Project”是什么样的系列？",
        "choices": [
          "由ZUN制作的同人游戏系列",
          "游戏公司制作的偶像游戏",
          "用歌词和音符生成歌声的软件",
          "在手机上阅读的小说系列"
        ],
        "explain": "东方Project是由ZUN制作的同人游戏系列。它与粉丝的二次创作一起发展壮大，也成为NICONICO动画上的人气类别。",
        "uncertain": "关于第一部作品推出的年份，有资料说是1996年，也有资料说是1995年。"
      },
      "ko": {
        "q": "\"동방 프로젝트\"는 어떤 시리즈입니까?",
        "choices": [
          "ZUN이 만드는 동인 게임 시리즈",
          "게임 회사가 만드는 아이돌 게임",
          "가사와 음표로 노랫소리를 만드는 소프트웨어",
          "휴대전화로 읽는 소설 시리즈"
        ],
        "explain": "동방 프로젝트는 ZUN이 만드는 동인 게임 시리즈입니다. 팬들의 2차 창작과 함께 크게 발전했고, 니코니코 동화에서도 인기 장르가 되었습니다.",
        "uncertain": "첫 작품을 낸 해는 1996년이라는 자료와 1995년이라는 자료가 있습니다."
      },
      "vi": {
        "q": "Touhou Project là loạt tác phẩm như thế nào?",
        "choices": [
          "Loạt game doujin (tự phát hành) do ZUN làm",
          "Game thần tượng do công ty game làm",
          "Phần mềm tạo giọng hát từ lời và nốt nhạc",
          "Loạt tiểu thuyết đọc trên điện thoại di động"
        ],
        "explain": "Touhou Project là loạt game doujin do ZUN làm. Loạt game phát triển mạnh cùng với các tác phẩm phái sinh của người hâm mộ, và cũng trở thành thể loại được yêu thích trên Niconico Douga.",
        "uncertain": "Có tài liệu nói tác phẩm đầu tiên ra năm 1996, cũng có tài liệu nói năm 1995."
      },
      "ne": {
        "q": "\"तोहो प्रोजेक्ट\" कस्तो शृङ्खला हो?",
        "choices": [
          "ZUN ले बनाउने दोउजिन (आफैं प्रकाशित) गेमको शृङ्खला",
          "गेम कम्पनीले बनाउने आइडल गेम",
          "गीतका शब्द र स्वरलिपिबाट गाउने आवाज बनाउने सफ्टवेयर",
          "मोबाइल फोनमा पढिने उपन्यासको शृङ्खला"
        ],
        "explain": "तोहो प्रोजेक्ट ZUN ले बनाउने दोउजिन गेमको शृङ्खला हो। फ्यानहरूको दोस्रो सिर्जनासँगै यो धेरै विकसित भयो, र निकोनिको दोउगामा पनि लोकप्रिय विधा बन्यो।",
        "uncertain": "पहिलो कृति सार्वजनिक भएको वर्ष सन् १९९६ भन्ने स्रोत पनि छ, सन् १९९५ भन्ने स्रोत पनि छ।"
      },
      "id": {
        "q": "Seri seperti apakah \"Touhou Project\"?",
        "choices": [
          "Seri game doujin (terbitan sendiri) buatan ZUN",
          "Game idola buatan perusahaan game",
          "Perangkat lunak pembuat suara nyanyian dari lirik dan not",
          "Seri novel yang dibaca di ponsel"
        ],
        "explain": "Touhou Project adalah seri game doujin buatan ZUN. Seri ini berkembang pesat bersama karya turunan para penggemar dan juga menjadi genre populer di Niconico Douga.",
        "uncertain": "Ada sumber yang menyebut karya pertamanya keluar pada 1996, dan ada juga yang menyebut 1995."
      }
    }
  },
  {
    "id": "ncq-c-yaruo-thread",
    "type": "history",
    "ref": "tl-yaruo",
    "q": "{掲示板|けいじばん}の「やる{夫|お}スレ」とは、どんな{作品|さくひん}ですか。",
    "choices": [
      "AAと{文章|ぶんしょう}で{物語|ものがたり}を{進|すす}める{作品|さくひん}",
      "{短|みじか}い{動画|どうが}を{切|き}り{貼|は}りした{作品|さくひん}",
      "{歌声|うたごえ}{合成|ごうせい}ソフトで{作|つく}った{曲|きょく}",
      "{携帯電話|けいたいでんわ}で{書|か}かれた{小説|しょうせつ}"
    ],
    "explain": "やる{夫|お}スレは、AA（アスキーアート）のキャラクターと{文章|ぶんしょう}で{物語|ものがたり}を{進|すす}める{掲示板|けいじばん}の{作品|さくひん}です。{仕事|しごと}や{歴史|れきし}を{説明|せつめい}する{作品|さくひん}もあり、{本|ほん}にもなりました。",
    "uncertain": "やる{夫|お}というキャラクターが{生|う}まれた{年|とし}は、{確認|かくにん}できていません。",
    "meaning": {
      "en": {
        "q": "What kind of work is a \"Yaruo thread\" on a message board?",
        "choices": [
          "A work that tells a story with AA and text",
          "A work made by cutting and pasting short videos",
          "A song made with singing-voice synthesis software",
          "A novel written on a mobile phone"
        ],
        "explain": "A Yaruo thread is a message-board work that tells a story with AA (ASCII art) characters and text. Some works explain jobs or history, and some were published as books.",
        "uncertain": "The year the Yaruo character was born has not been confirmed."
      },
      "zh": {
        "q": "论坛上的“雅鲁欧串”（やる夫スレ）是什么样的作品？",
        "choices": [
          "用AA和文字推进故事的作品",
          "把短视频剪切拼贴而成的作品",
          "用歌声合成软件制作的歌曲",
          "在手机上写成的小说"
        ],
        "explain": "やる夫スレ是用AA（ASCII艺术）角色和文字推进故事的论坛作品。其中也有讲解工作或历史的作品，还出版成了书。",
        "uncertain": "やる夫这个角色诞生的年份尚未得到确认。"
      },
      "ko": {
        "q": "게시판의 \"야루오 스레\"는 어떤 작품입니까?",
        "choices": [
          "AA와 글로 이야기를 진행하는 작품",
          "짧은 동영상을 잘라 붙인 작품",
          "음성 합성 소프트웨어로 만든 곡",
          "휴대전화로 쓴 소설"
        ],
        "explain": "야루오 스레는 AA(아스키 아트) 캐릭터와 글로 이야기를 진행하는 게시판 작품입니다. 일이나 역사를 설명하는 작품도 있었고, 책으로도 나왔습니다.",
        "uncertain": "야루오라는 캐릭터가 생긴 해는 확인되지 않았습니다."
      },
      "vi": {
        "q": "\"Yaruo thread\" trên diễn đàn là tác phẩm như thế nào?",
        "choices": [
          "Tác phẩm kể chuyện bằng AA và chữ",
          "Tác phẩm ghép từ các đoạn video ngắn",
          "Bài hát làm bằng phần mềm tổng hợp giọng hát",
          "Tiểu thuyết viết trên điện thoại di động"
        ],
        "explain": "Yaruo thread là tác phẩm trên diễn đàn kể chuyện bằng nhân vật AA (tranh ký tự ASCII) và chữ. Có những tác phẩm giải thích về công việc hay lịch sử, và một số đã được xuất bản thành sách.",
        "uncertain": "Năm nhân vật Yaruo ra đời vẫn chưa được xác nhận."
      },
      "ne": {
        "q": "बुलेटिन बोर्डको \"यारुओ थ्रेड\" कस्तो कृति हो?",
        "choices": [
          "AA र लेखबाट कथा अघि बढाउने कृति",
          "छोटा भिडियो काटेर जोडेको कृति",
          "गाउने आवाज बनाउने सफ्टवेयरले बनाएको गीत",
          "मोबाइल फोनमा लेखिएको उपन्यास"
        ],
        "explain": "यारुओ थ्रेड AA (अक्षरले बनाइएको चित्र) पात्र र लेखबाट कथा अघि बढाउने बुलेटिन बोर्डको कृति हो। काम वा इतिहास बुझाउने कृतिहरू पनि थिए, र किताब पनि बने।",
        "uncertain": "यारुओ पात्र जन्मिएको वर्ष पुष्टि भएको छैन।"
      },
      "id": {
        "q": "Karya seperti apakah \"Yaruo thread\" di papan buletin?",
        "choices": [
          "Karya yang menjalankan cerita dengan AA dan teks",
          "Karya dari potongan-potongan video pendek",
          "Lagu yang dibuat dengan perangkat lunak sintesis suara",
          "Novel yang ditulis di ponsel"
        ],
        "explain": "Yaruo thread adalah karya papan buletin yang menjalankan cerita dengan karakter AA (seni ASCII) dan teks. Ada karya yang menjelaskan pekerjaan atau sejarah, dan sebagian diterbitkan menjadi buku.",
        "uncertain": "Tahun lahirnya karakter Yaruo belum dapat dipastikan."
      }
    }
  },
  {
    "id": "ncq-c-otomad",
    "type": "history",
    "ref": "tl-otomad",
    "q": "「{音|おと}MAD」とは、どんな{動画|どうが}ですか。",
    "choices": [
      "{音楽|おんがく}のリズムに{合|あ}わせて{素材|そざい}を{編集|へんしゅう}した{動画|どうが}",
      "ゲームを{遊|あそ}びながら{話|はな}して{説明|せつめい}する{動画|どうが}",
      "{自分|じぶん}で{踊|おど}る{様子|ようす}を{撮|と}って{投稿|とうこう}した{動画|どうが}",
      "{長|なが}い{配信|はいしん}の{一部|いちぶ}を{短|みじか}くまとめた{動画|どうが}"
    ],
    "explain": "{音|おと}MADは、{音楽|おんがく}のリズムに{合|あ}わせて{映像|えいぞう}や{声|こえ}の{素材|そざい}を{編集|へんしゅう}するMAD{動画|どうが}です。{元|もと}の{素材|そざい}には{著作権|ちょさくけん}があるので、{公式|こうしき}が{決|き}めたルールがあるときはそれに{従|したが}います。",
    "uncertain": "{始|はじ}まりの{年|とし}には{諸説|しょせつ}があり、この{説明|せつめい}はファンが{編集|へんしゅう}する{百科|ひゃっか}にもとづいています。",
    "meaning": {
      "en": {
        "q": "What kind of video is an \"oto-MAD\"?",
        "choices": [
          "A video that edits material to match the rhythm of music",
          "A video of someone talking and explaining while playing a game",
          "A video of yourself dancing that you film and post",
          "A video that sums up part of a long stream in a short form"
        ],
        "explain": "An oto-MAD is a MAD video that edits footage and voice material to match the rhythm of music. The original material is protected by copyright, so if the official side has set rules, follow them.",
        "uncertain": "Accounts of when it began differ, and this explanation is based on a fan-edited encyclopedia."
      },
      "zh": {
        "q": "“音MAD”是什么样的视频？",
        "choices": [
          "配合音乐节奏剪辑素材的视频",
          "一边玩游戏一边讲解的视频",
          "拍下自己跳舞并上传的视频",
          "把长直播的一部分剪短的视频"
        ],
        "explain": "音MAD是配合音乐节奏剪辑影像和声音素材的MAD视频。原素材有著作权，如果官方定了规则，就要遵守。",
        "uncertain": "关于起源的年份有多种说法，这个说明依据的是粉丝编辑的百科。"
      },
      "ko": {
        "q": "\"오토 MAD(음MAD)\"는 어떤 동영상입니까?",
        "choices": [
          "음악 리듬에 맞춰 소재를 편집한 동영상",
          "게임을 하면서 이야기하고 설명하는 동영상",
          "자기가 춤추는 모습을 찍어 올린 동영상",
          "긴 방송의 일부를 짧게 정리한 동영상"
        ],
        "explain": "오토 MAD는 음악 리듬에 맞춰 영상이나 목소리 소재를 편집하는 MAD 동영상입니다. 원래 소재에는 저작권이 있으므로, 공식이 정한 규칙이 있으면 그것을 따릅니다.",
        "uncertain": "시작된 해에는 여러 설이 있으며, 이 설명은 팬이 편집하는 백과에 근거합니다."
      },
      "vi": {
        "q": "\"Oto-MAD\" là video như thế nào?",
        "choices": [
          "Video biên tập tư liệu theo nhịp điệu âm nhạc",
          "Video vừa chơi game vừa nói chuyện giải thích",
          "Video tự quay cảnh mình nhảy rồi đăng lên",
          "Video tóm tắt ngắn một phần của buổi phát dài"
        ],
        "explain": "Oto-MAD là video MAD biên tập hình ảnh và giọng nói theo nhịp điệu âm nhạc. Tư liệu gốc có bản quyền, vì vậy nếu phía chính thức đặt ra quy định thì hãy tuân theo.",
        "uncertain": "Có nhiều thuyết về năm bắt đầu, và lời giải thích này dựa trên bách khoa do người hâm mộ biên tập."
      },
      "ne": {
        "q": "\"ओतो MAD\" कस्तो भिडियो हो?",
        "choices": [
          "संगीतको तालअनुसार सामग्री सम्पादन गरिएको भिडियो",
          "गेम खेल्दै कुरा गरेर बुझाउने भिडियो",
          "आफैं नाचेको दृश्य खिचेर राखिएको भिडियो",
          "लामो प्रसारणको एक भाग छोटो बनाइएको भिडियो"
        ],
        "explain": "ओतो MAD संगीतको तालअनुसार दृश्य र आवाजका सामग्री सम्पादन गरिने MAD भिडियो हो। मूल सामग्रीमा प्रतिलिपि अधिकार हुन्छ, त्यसैले आधिकारिक पक्षले नियम बनाएको छ भने त्यसै अनुसार गर्नुहोस्।",
        "uncertain": "सुरु भएको वर्षबारे विभिन्न मत छन्, र यो व्याख्या फ्यानहरूले सम्पादन गर्ने विश्वकोशमा आधारित छ।"
      },
      "id": {
        "q": "Video seperti apakah \"oto-MAD\"?",
        "choices": [
          "Video yang menyunting bahan mengikuti irama musik",
          "Video yang menjelaskan sambil bermain game",
          "Video diri sendiri menari yang direkam dan diunggah",
          "Video yang meringkas sebagian siaran panjang"
        ],
        "explain": "Oto-MAD adalah video MAD yang menyunting rekaman dan bahan suara mengikuti irama musik. Bahan aslinya memiliki hak cipta, jadi jika pihak resmi membuat aturan, ikuti aturan itu.",
        "uncertain": "Ada beberapa pendapat tentang tahun awalnya, dan penjelasan ini berdasarkan ensiklopedia yang disunting penggemar."
      }
    }
  },
  {
    "id": "ncq-d-kotehan-meaning",
    "type": "meaning",
    "ref": "net-kotehan",
    "q": "{掲示板|けいじばん}の「コテハン」とは、どんなものですか。",
    "choices": [
      "いつも{同|おな}じ{名前|なまえ}を{使|つか}って{書|か}き{込|こ}むこと、またはその{名前|なまえ}",
      "{名前|なまえ}を{書|か}かずに{書|か}き{込|こ}むこと",
      "{書|か}き{込|こ}みを{消|け}してもらうための{手続|てつづ}き",
      "{掲示板|けいじばん}を{管理|かんり}する{人|ひと}の{呼|よ}び{名|な}"
    ],
    "explain": "コテハンは「{固定|こてい}ハンドルネーム」を{短|みじか}くした{言|い}い{方|かた}です。コテハンに{本名|ほんみょう}や{学校|がっこう}の{名前|なまえ}を{使|つか}うと、だれなのかがわかってしまうので{危険|きけん}です。",
    "meaning": {
      "en": {
        "q": "On a message board, what is a 'kotehan'?",
        "choices": [
          "Always posting under the same name, or that name itself",
          "Posting without writing any name",
          "A procedure for getting a post deleted",
          "A name for the person who manages the board"
        ],
        "explain": "'Kotehan' is short for 'kotei handoru nēmu' (fixed handle name). Using your real name or your school's name as a kotehan is dangerous because people can find out who you are."
      },
      "zh": {
        "q": "在网络论坛上，“コテハン”（kotehan）指的是什么？",
        "choices": [
          "总是用同一个名字发帖，或者指那个名字",
          "不写名字直接发帖",
          "请求删除帖子的手续",
          "对论坛管理员的称呼"
        ],
        "explain": "“コテハン”是“固定ハンドルネーム”（固定网名）的简称。用真名或学校名称当作固定网名很危险，别人可能会知道你是谁。"
      },
      "ko": {
        "q": "게시판에서 '코테한(コテハン)'은 무엇입니까?",
        "choices": [
          "항상 같은 이름으로 글을 쓰는 것, 또는 그 이름",
          "이름을 쓰지 않고 글을 쓰는 것",
          "글을 지워 달라고 요청하는 절차",
          "게시판을 관리하는 사람을 부르는 말"
        ],
        "explain": "'코테한'은 '고정 핸들 네임'을 줄인 말입니다. 코테한으로 본명이나 학교 이름을 쓰면 누구인지 알려질 수 있어 위험합니다."
      },
      "vi": {
        "q": "Trên diễn đàn, 'kotehan' là gì?",
        "choices": [
          "Luôn đăng bài bằng cùng một tên, hoặc chính cái tên đó",
          "Đăng bài mà không ghi tên",
          "Thủ tục yêu cầu xóa bài đăng",
          "Cách gọi người quản lý diễn đàn"
        ],
        "explain": "'Kotehan' là cách nói tắt của 'kotei handoru nēmu' (tên hiệu cố định). Dùng tên thật hoặc tên trường làm kotehan rất nguy hiểm vì người khác có thể biết bạn là ai."
      },
      "ne": {
        "q": "अनलाइन फोरममा 'कोतेहान' भनेको के हो?",
        "choices": [
          "सधैं एउटै नामबाट पोस्ट गर्नु, वा त्यो नाम आफैं",
          "कुनै नाम नलेखी पोस्ट गर्नु",
          "पोस्ट मेटाउन अनुरोध गर्ने प्रक्रिया",
          "फोरम सञ्चालन गर्ने व्यक्तिलाई बोलाइने नाम"
        ],
        "explain": "'कोतेहान' 'कोतेइ हान्डोरु नेमु' (स्थिर उपनाम) को छोटो रूप हो। आफ्नो वास्तविक नाम वा विद्यालयको नाम कोतेहानका रूपमा प्रयोग गर्नु खतरनाक हुन्छ, किनभने तपाईं को हो भन्ने थाहा हुन सक्छ।"
      },
      "id": {
        "q": "Di forum online, apa itu 'kotehan'?",
        "choices": [
          "Selalu memposting dengan nama yang sama, atau nama itu sendiri",
          "Memposting tanpa menulis nama",
          "Prosedur meminta agar postingan dihapus",
          "Sebutan untuk orang yang mengelola forum"
        ],
        "explain": "'Kotehan' adalah singkatan dari 'kotei handoru nēmu' (nama samaran tetap). Memakai nama asli atau nama sekolah sebagai kotehan berbahaya karena orang bisa tahu siapa Anda."
      }
    }
  },
  {
    "id": "ncq-d-anka-meaning",
    "type": "meaning",
    "ref": "net-anka",
    "q": "{掲示板|けいじばん}で「>>5」のように{書|か}くしるし（「{安価|あんか}」）は、{何|なに}を{表|あらわ}していますか。",
    "choices": [
      "5{番|ばん}の{書|か}き{込|こ}みを{指|さ}していること",
      "5{人|にん}が{見|み}ていること",
      "5{円|えん}で{買|か}えること",
      "5{回目|かいめ}の{書|か}き{込|こ}みであること"
    ],
    "explain": "「アンカー」を{漢字|かんじ}に{変換|へんかん}して「{安価|あんか}」と{書|か}いたのが{始|はじ}まりと{言|い}われています。ふつうの{会話|かいわ}の「{安価|あんか}」は「{値段|ねだん}が{安|やす}いこと」なので、ネットの{外|そと}では{通|つう}じません。",
    "meaning": {
      "en": {
        "q": "On a message board, what does a mark like '>>5' (called 'anka') show?",
        "choices": [
          "It points to post number 5",
          "Five people are reading",
          "You can buy it for 5 yen",
          "It is your fifth post"
        ],
        "explain": "It is said to have started when 'ankā' (anchor) was converted into the kanji '安価' (anka). In everyday Japanese, '安価' means 'cheap', so this usage is not understood outside the internet."
      },
      "zh": {
        "q": "在论坛上像“>>5”这样的标记（称为“安価”）表示什么？",
        "choices": [
          "指向第5号帖子",
          "有5个人在看",
          "可以用5日元买到",
          "这是第5次发帖"
        ],
        "explain": "据说是把“アンカー”（锚点）转换成汉字写成“安価”而开始的。日常会话中的“安価”是“价格便宜”的意思，所以在网络以外说不通。"
      },
      "ko": {
        "q": "게시판에서 '>>5'처럼 쓰는 표시('안카(安価)')는 무엇을 나타냅니까?",
        "choices": [
          "5번 글을 가리킨다는 것",
          "5명이 보고 있다는 것",
          "5엔에 살 수 있다는 것",
          "자신의 다섯 번째 글이라는 것"
        ],
        "explain": "'앵커(アンカー)'를 한자로 변환해서 '安価'라고 쓴 것이 시작이라고 합니다. 일상 대화에서 '安価'는 '값이 싸다'는 뜻이라 인터넷 밖에서는 통하지 않습니다."
      },
      "vi": {
        "q": "Trên diễn đàn, ký hiệu như '>>5' (gọi là 'anka') thể hiện điều gì?",
        "choices": [
          "Chỉ đến bài đăng số 5",
          "Có 5 người đang xem",
          "Có thể mua với giá 5 yên",
          "Đây là bài đăng thứ 5 của mình"
        ],
        "explain": "Người ta nói rằng nó bắt đầu khi 'ankā' (anchor) được chuyển thành chữ Hán '安価' (anka). Trong hội thoại thường ngày, '安価' nghĩa là 'giá rẻ', nên ngoài mạng sẽ không hiểu."
      },
      "ne": {
        "q": "अनलाइन फोरममा '>>5' जस्तो लेखिने चिन्ह ('आन्का') ले के जनाउँछ?",
        "choices": [
          "५ नम्बरको पोस्टलाई देखाउँछ",
          "५ जनाले हेरिरहेका छन्",
          "५ येनमा किन्न सकिन्छ",
          "यो आफ्नो पाँचौं पोस्ट हो"
        ],
        "explain": "'आन्कर' (anchor) लाई कान्जीमा रूपान्तरण गर्दा '安価' (आन्का) लेखिएबाट यो सुरु भएको भनिन्छ। सामान्य कुराकानीमा '安価' को अर्थ 'सस्तो' हो, त्यसैले इन्टरनेटबाहिर यो बुझिँदैन।"
      },
      "id": {
        "q": "Di forum, apa arti tanda seperti '>>5' (disebut 'anka')?",
        "choices": [
          "Menunjuk ke postingan nomor 5",
          "Ada 5 orang yang sedang melihat",
          "Bisa dibeli seharga 5 yen",
          "Ini postingan kelima Anda"
        ],
        "explain": "Konon ini berawal ketika 'ankā' (anchor) dikonversi menjadi kanji '安価' (anka). Dalam percakapan biasa, '安価' berarti 'murah', jadi tidak dipahami di luar internet."
      }
    }
  },
  {
    "id": "ncq-d-kigasu-meaning",
    "type": "meaning",
    "ref": "net-kigasu",
    "q": "「{明日|あした}は{雨|あめ}が{降|ふ}る{希|き}ガス」の「{希|き}ガス」は、どんな{意味|いみ}ですか。",
    "choices": [
      "{気|き}がする",
      "{絶対|ぜったい}にそうなる",
      "そうなってほしくない",
      "{理科|りか}で{習|なら}う{気体|きたい}の{仲間|なかま}"
    ],
    "explain": "「きがす（る）」の{音|おと}が、{理科|りか}のことば「{希|き}ガス」と{同|おな}じことから{生|う}まれた{言葉|ことば}{遊|あそ}びです。{古|ふる}いネットのことばなので、{作文|さくぶん}やテストでは{使|つか}わないでください。",
    "meaning": {
      "en": {
        "q": "In 'Ashita wa ame ga furu kigasu', what does 'kigasu' mean?",
        "choices": [
          "I have a feeling / it seems",
          "It will definitely happen",
          "I hope it does not happen",
          "A group of gases you learn about in science"
        ],
        "explain": "It is wordplay: 'ki ga su(ru)' (I feel) sounds the same as the science term 'kigasu' (noble gas). It is old internet slang, so do not use it in essays or tests."
      },
      "zh": {
        "q": "“明日は雨が降る希ガス”中的“希ガス”（kigasu）是什么意思？",
        "choices": [
          "我觉得、好像",
          "一定会这样",
          "不希望这样",
          "理科课上学的一类气体"
        ],
        "explain": "这是文字游戏：“気がする”（觉得）的发音和理科用语“希ガス”（稀有气体）相同。这是旧的网络用语，作文和考试中不要使用。"
      },
      "ko": {
        "q": "'내일은 비가 올 키가스(希ガス)'에서 '키가스'는 무슨 뜻입니까?",
        "choices": [
          "~인 것 같다 (그런 느낌이 든다)",
          "반드시 그렇게 된다",
          "그렇게 되지 않았으면 좋겠다",
          "과학 시간에 배우는 기체의 한 종류"
        ],
        "explain": "'키가 스(루)(気がする, ~인 것 같다)'의 소리가 과학 용어 '希ガス(희가스)'와 같은 데서 나온 말장난입니다. 오래된 인터넷 용어이므로 작문이나 시험에서는 쓰지 마세요."
      },
      "vi": {
        "q": "Trong câu 'Ashita wa ame ga furu kigasu', 'kigasu' nghĩa là gì?",
        "choices": [
          "Tôi có cảm giác là / hình như",
          "Chắc chắn sẽ như vậy",
          "Mong là không như vậy",
          "Một nhóm chất khí học trong môn khoa học"
        ],
        "explain": "Đây là chơi chữ: 'ki ga su(ru)' (có cảm giác) có âm giống thuật ngữ khoa học 'kigasu' (khí hiếm). Đây là từ lóng mạng cũ, đừng dùng trong bài văn hay bài kiểm tra."
      },
      "ne": {
        "q": "'आशिता वा आमे गा फुरु किगासु' मा 'किगासु' को अर्थ के हो?",
        "choices": [
          "जस्तो लाग्छ / होला जस्तो छ",
          "पक्कै पनि त्यस्तै हुन्छ",
          "त्यस्तो नहोस् भन्ने चाहना",
          "विज्ञानमा पढिने ग्यासहरूको एउटा समूह"
        ],
        "explain": "यो शब्दखेल हो: 'कि गा सु(रु)' (जस्तो लाग्छ) को आवाज विज्ञानको शब्द 'किगासु' (निष्क्रिय ग्यास) सँग मिल्छ। यो पुरानो इन्टरनेट भाषा हो, त्यसैले निबन्ध वा परीक्षामा प्रयोग नगर्नुहोस्।"
      },
      "id": {
        "q": "Dalam 'Ashita wa ame ga furu kigasu', apa arti 'kigasu'?",
        "choices": [
          "Sepertinya / saya merasa begitu",
          "Pasti akan terjadi",
          "Saya harap tidak terjadi",
          "Kelompok gas yang dipelajari di pelajaran IPA"
        ],
        "explain": "Ini permainan kata: 'ki ga su(ru)' (merasa) terdengar sama dengan istilah IPA 'kigasu' (gas mulia). Ini bahasa gaul internet lama, jadi jangan dipakai dalam karangan atau ujian."
      }
    }
  },
  {
    "id": "ncq-d-noshi-meaning",
    "type": "meaning",
    "ref": "net-noshi",
    "q": "チャットの{最後|さいご}に「ノシ」と{書|か}くのは、どんな{意味|いみ}ですか。",
    "choices": [
      "じゃあね・またね（{手|て}を{振|ふ}るあいさつ）",
      "ありがとう（お{礼|れい}のあいさつ）",
      "ごめんなさい（{謝|あやま}るあいさつ）",
      "はじめまして（{初|はじ}めてのあいさつ）"
    ],
    "explain": "カタカナの「ノシ」の{形|かたち}が、{手|て}を{振|ふ}る{腕|うで}に{見|み}えることから{生|う}まれました。{目上|めうえ}の{人|ひと}へのメールでは、「{失礼|しつれい}します」などのふつうのあいさつを{使|つか}いましょう。",
    "meaning": {
      "en": {
        "q": "What does it mean to write 'ノシ' (noshi) at the end of a chat?",
        "choices": [
          "Bye / see you (a hand-waving greeting)",
          "Thank you (a greeting of thanks)",
          "Sorry (an apology)",
          "Nice to meet you (a first greeting)"
        ],
        "explain": "The shape of the katakana 'ノシ' looks like an arm waving a hand. In emails to teachers or older people, use ordinary greetings such as 'Shitsurei shimasu'."
      },
      "zh": {
        "q": "在聊天的最后写“ノシ”是什么意思？",
        "choices": [
          "再见、回头见（挥手的问候）",
          "谢谢（道谢的问候）",
          "对不起（道歉的问候）",
          "初次见面（第一次的问候）"
        ],
        "explain": "片假名“ノシ”的形状看起来像挥手的手臂，因此产生了这个用法。给长辈或老师的邮件中，请使用“失礼します”等普通的问候语。"
      },
      "ko": {
        "q": "채팅 마지막에 '노시(ノシ)'라고 쓰는 것은 무슨 뜻입니까?",
        "choices": [
          "잘 가, 또 봐 (손을 흔드는 인사)",
          "고마워 (감사 인사)",
          "미안해 (사과 인사)",
          "처음 뵙겠습니다 (처음 하는 인사)"
        ],
        "explain": "가타카나 'ノシ'의 모양이 손을 흔드는 팔처럼 보여서 생겼습니다. 윗사람에게 보내는 메일에서는 '실례하겠습니다(失礼します)' 같은 보통 인사를 쓰세요."
      },
      "vi": {
        "q": "Viết 'ノシ' (noshi) ở cuối đoạn chat có nghĩa là gì?",
        "choices": [
          "Tạm biệt / hẹn gặp lại (lời chào vẫy tay)",
          "Cảm ơn (lời cảm ơn)",
          "Xin lỗi (lời xin lỗi)",
          "Rất vui được gặp (lời chào lần đầu)"
        ],
        "explain": "Hình dạng chữ katakana 'ノシ' trông giống cánh tay đang vẫy. Trong email gửi thầy cô hoặc người lớn tuổi, hãy dùng lời chào thông thường như 'Shitsurei shimasu'."
      },
      "ne": {
        "q": "च्याटको अन्त्यमा 'ノシ' (नोशी) लेख्नुको अर्थ के हो?",
        "choices": [
          "बाइ / फेरि भेटौंला (हात हल्लाउने अभिवादन)",
          "धन्यवाद (आभार व्यक्त गर्ने अभिवादन)",
          "माफ गर्नुहोस् (माफी माग्ने अभिवादन)",
          "तपाईंलाई भेटेर खुसी लाग्यो (पहिलो भेटको अभिवादन)"
        ],
        "explain": "काताकाना 'ノシ' को आकार हात हल्लाइरहेको पाखुरा जस्तो देखिन्छ। शिक्षक वा ठूला मान्छेलाई पठाउने इमेलमा 'शित्सुरेइ शिमासु' जस्ता सामान्य अभिवादन प्रयोग गर्नुहोस्।"
      },
      "id": {
        "q": "Apa arti menulis 'ノシ' (noshi) di akhir obrolan?",
        "choices": [
          "Dah / sampai jumpa (salam melambaikan tangan)",
          "Terima kasih (ucapan terima kasih)",
          "Maaf (permintaan maaf)",
          "Salam kenal (salam pertama kali)"
        ],
        "explain": "Bentuk katakana 'ノシ' terlihat seperti lengan yang melambaikan tangan. Dalam email kepada guru atau orang yang lebih tua, gunakan salam biasa seperti 'Shitsurei shimasu'."
      }
    }
  },
  {
    "id": "ncq-d-bireson-meaning",
    "type": "meaning",
    "ref": "net-bireson",
    "q": "「{微|び}レ{存|ぞん}」は、どんな{意味|いみ}ですか。",
    "choices": [
      "{可能性|かのうせい}はとても{小|ちい}さいが、ゼロではない",
      "{可能性|かのうせい}はまったくない",
      "{必|かなら}ずそうなる",
      "とても{古|ふる}くて、{今|いま}は{使|つか}われない"
    ],
    "explain": "「{微粒子|びりゅうし}レベルで{存在|そんざい}する」を{短|みじか}くした{言葉|ことば}です。2014{年|ねん}には{中高生|ちゅうこうせい}の{流行語|りゅうこうご}ランキングにも{選|えら}ばれました。{学校|がっこう}の{発表|はっぴょう}では「{可能性|かのうせい}は{低|ひく}い」と{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "What does 'bireson' mean?",
        "choices": [
          "The chance is very small, but not zero",
          "There is no chance at all",
          "It will certainly happen",
          "It is very old and no longer used"
        ],
        "explain": "It is short for 'biryūshi reberu de sonzai suru' (it exists at the level of fine particles). In 2014 it was chosen in a ranking of buzzwords among junior and senior high school students. In school presentations, say 'kanōsei wa hikui' (the chance is low)."
      },
      "zh": {
        "q": "“微レ存”（bireson）是什么意思？",
        "choices": [
          "可能性非常小，但不是零",
          "完全没有可能",
          "一定会这样",
          "非常古老，现在已经不用了"
        ],
        "explain": "这是“微粒子レベルで存在する”（以微粒子级别存在）的简称。2014年还入选了初高中生流行语排行榜。在学校发表时，请说“可能性很低”。"
      },
      "ko": {
        "q": "'비레존(微レ存)'은 무슨 뜻입니까?",
        "choices": [
          "가능성은 아주 작지만 0은 아니다",
          "가능성이 전혀 없다",
          "반드시 그렇게 된다",
          "아주 오래되어 지금은 쓰이지 않는다"
        ],
        "explain": "'미립자 레벨로 존재한다(微粒子レベルで存在する)'를 줄인 말입니다. 2014년에는 중고등학생 유행어 순위에도 뽑혔습니다. 학교 발표에서는 '가능성이 낮다'고 말하세요."
      },
      "vi": {
        "q": "'Bireson' có nghĩa là gì?",
        "choices": [
          "Khả năng rất nhỏ nhưng không phải bằng không",
          "Hoàn toàn không có khả năng",
          "Chắc chắn sẽ xảy ra",
          "Rất cũ, bây giờ không còn dùng"
        ],
        "explain": "Đây là cách nói tắt của 'biryūshi reberu de sonzai suru' (tồn tại ở cấp độ hạt vi mô). Năm 2014, từ này còn được chọn vào bảng xếp hạng từ thịnh hành của học sinh trung học. Khi thuyết trình ở trường, hãy nói 'khả năng thấp'."
      },
      "ne": {
        "q": "'बिरेसोन' को अर्थ के हो?",
        "choices": [
          "सम्भावना धेरै सानो छ, तर शून्य होइन",
          "कुनै सम्भावना छैन",
          "पक्कै पनि त्यस्तै हुन्छ",
          "धेरै पुरानो भएकाले अहिले प्रयोग हुँदैन"
        ],
        "explain": "यो 'बिर्युशी रेबेरु दे सोन्जाइ सुरु' (सूक्ष्म कणको स्तरमा अस्तित्वमा छ) को छोटो रूप हो। सन् 2014 मा यो माध्यमिक विद्यालयका विद्यार्थीहरूको लोकप्रिय शब्द सूचीमा पनि छानिएको थियो। विद्यालयको प्रस्तुतिमा 'सम्भावना कम छ' भन्नुहोस्।"
      },
      "id": {
        "q": "Apa arti 'bireson'?",
        "choices": [
          "Kemungkinannya sangat kecil, tetapi bukan nol",
          "Sama sekali tidak ada kemungkinan",
          "Pasti akan terjadi",
          "Sangat kuno dan sekarang tidak dipakai lagi"
        ],
        "explain": "Ini singkatan dari 'biryūshi reberu de sonzai suru' (ada pada tingkat partikel halus). Pada 2014, kata ini juga masuk peringkat kata populer di kalangan siswa SMP dan SMA. Dalam presentasi di sekolah, katakan 'kemungkinannya rendah'."
      }
    }
  },
  {
    "id": "ncq-d-toki-sushi-meaning",
    "type": "meaning",
    "ref": "net-toki-sushi",
    "q": "「{時|とき}すでにお{寿司|すし}」は、どんな{意味|いみ}ですか。",
    "choices": [
      "もう{手遅|ておく}れだ",
      "お{寿司|すし}を{食|た}べる{時間|じかん}だ",
      "まだ{間|ま}に{合|あ}う",
      "{今日|きょう}はとても{運|うん}がいい"
    ],
    "explain": "「{時|とき}すでに{遅|おそ}し」の「{遅|おそ}し」と「お{寿司|すし}」の{音|おと}が{似|に}ていることを{使|つか}ったしゃれです。{本当|ほんとう}に{困|こま}っている{人|ひと}の{前|まえ}や、{謝|あやま}るときには{使|つか}いません。",
    "meaning": {
      "en": {
        "q": "What does 'Toki sude ni osushi' mean?",
        "choices": [
          "It's already too late",
          "It's time to eat sushi",
          "There is still time",
          "Today I'm very lucky"
        ],
        "explain": "It is a pun on 'toki sude ni ososhi' (it's already too late), using the similar sound of 'ososhi' (late) and 'osushi' (sushi). Do not use it in front of someone who is really in trouble, or when apologizing."
      },
      "zh": {
        "q": "“時すでにお寿司”是什么意思？",
        "choices": [
          "已经来不及了",
          "到了吃寿司的时间",
          "还来得及",
          "今天运气非常好"
        ],
        "explain": "这是利用“時すでに遅し”（为时已晚）中“遅し”（ososhi）和“お寿司”（osushi）发音相近的谐音梗。不要在真正遇到困难的人面前或道歉时使用。"
      },
      "ko": {
        "q": "'도키 스데니 오스시(時すでにお寿司)'는 무슨 뜻입니까?",
        "choices": [
          "이미 늦었다",
          "초밥을 먹을 시간이다",
          "아직 늦지 않았다",
          "오늘은 운이 아주 좋다"
        ],
        "explain": "'이미 늦었다(時すでに遅し, 오소시)'의 '오소시'와 '초밥(お寿司, 오스시)'의 소리가 비슷한 것을 이용한 말장난입니다. 정말 곤란한 사람 앞이나 사과할 때는 쓰지 않습니다."
      },
      "vi": {
        "q": "'Toki sude ni osushi' có nghĩa là gì?",
        "choices": [
          "Đã quá muộn rồi",
          "Đến giờ ăn sushi rồi",
          "Vẫn còn kịp",
          "Hôm nay rất may mắn"
        ],
        "explain": "Đây là cách chơi chữ từ 'toki sude ni ososhi' (đã quá muộn), dựa trên âm gần giống nhau của 'ososhi' (muộn) và 'osushi' (sushi). Đừng dùng trước mặt người đang thật sự gặp khó khăn hoặc khi xin lỗi."
      },
      "ne": {
        "q": "'तोकि सुदे नि ओसुशी' को अर्थ के हो?",
        "choices": [
          "अब धेरै ढिलो भइसक्यो",
          "सुशी खाने समय भयो",
          "अझै भ्याइन्छ",
          "आज भाग्य धेरै राम्रो छ"
        ],
        "explain": "यो 'तोकि सुदे नि ओसोशी' (अब ढिलो भइसक्यो) मा 'ओसोशी' (ढिलो) र 'ओसुशी' (सुशी) को आवाज मिल्ने कुरा प्रयोग गरेको शब्दखेल हो। साँच्चै समस्यामा परेको मान्छेको अगाडि वा माफी माग्दा यो प्रयोग गर्दैनौं।"
      },
      "id": {
        "q": "Apa arti 'Toki sude ni osushi'?",
        "choices": [
          "Sudah terlambat",
          "Sudah waktunya makan sushi",
          "Masih sempat",
          "Hari ini sangat beruntung"
        ],
        "explain": "Ini plesetan dari 'toki sude ni ososhi' (sudah terlambat), memakai bunyi 'ososhi' (terlambat) yang mirip dengan 'osushi' (sushi). Jangan dipakai di depan orang yang sedang benar-benar kesulitan atau saat meminta maaf."
      }
    }
  },
  {
    "id": "ncq-d-fujo-meaning",
    "type": "meaning",
    "ref": "net-fujo",
    "q": "SNSで「しばらく{低浮上|ていふじょう}です」と{書|か}くのは、どんな{意味|いみ}ですか。",
    "choices": [
      "しばらくSNSにあまり{来|こ}られない",
      "しばらくSNSにたくさん{投稿|とうこう}する",
      "アカウントを{消|け}すことにした",
      "{新|あたら}しいアカウントを{作|つく}った"
    ],
    "explain": "SNSに{来|き}て{投稿|とうこう}や{返信|へんしん}をすることを「{浮上|ふじょう}」、あまり{来|こ}ない{状態|じょうたい}を「{低浮上|ていふじょう}」と{言|い}います。{返信|へんしん}が{遅|おそ}い{人|ひと}を{責|せ}めるのはやめましょう。",
    "meaning": {
      "en": {
        "q": "On social media, what does it mean to write 'Shibaraku tei-fujō desu'?",
        "choices": [
          "I won't be on social media much for a while",
          "I'll post a lot on social media for a while",
          "I've decided to delete my account",
          "I've made a new account"
        ],
        "explain": "Coming to social media to post or reply is called 'fujō' (surfacing), and rarely coming is called 'tei-fujō' (low surfacing). Don't blame people for replying slowly."
      },
      "zh": {
        "q": "在社交媒体上写“しばらく低浮上です”是什么意思？",
        "choices": [
          "接下来一段时间不太能上社交媒体",
          "接下来一段时间会在社交媒体上大量发帖",
          "决定删除账号了",
          "新建了一个账号"
        ],
        "explain": "上社交媒体发帖或回复叫“浮上”，不太上线的状态叫“低浮上”。请不要责怪回复慢的人。"
      },
      "ko": {
        "q": "SNS에 '당분간 저부상(低浮上)입니다'라고 쓰는 것은 무슨 뜻입니까?",
        "choices": [
          "당분간 SNS에 자주 오지 못한다",
          "당분간 SNS에 글을 많이 올린다",
          "계정을 지우기로 했다",
          "새 계정을 만들었다"
        ],
        "explain": "SNS에 와서 글이나 답글을 쓰는 것을 '부상(浮上)', 별로 오지 않는 상태를 '저부상(低浮上)'이라고 합니다. 답장이 늦는 사람을 탓하지 맙시다."
      },
      "vi": {
        "q": "Trên mạng xã hội, viết 'Shibaraku tei-fujō desu' có nghĩa là gì?",
        "choices": [
          "Một thời gian tới sẽ ít lên mạng xã hội",
          "Một thời gian tới sẽ đăng bài thật nhiều",
          "Đã quyết định xóa tài khoản",
          "Đã tạo tài khoản mới"
        ],
        "explain": "Việc lên mạng xã hội để đăng bài hay trả lời gọi là 'fujō' (nổi lên), còn trạng thái ít lên mạng gọi là 'tei-fujō'. Đừng trách người trả lời chậm."
      },
      "ne": {
        "q": "सामाजिक सञ्जालमा 'शिबाराकु तेइ-फुजो देसु' लेख्नुको अर्थ के हो?",
        "choices": [
          "केही समय सामाजिक सञ्जालमा धेरै आउन सकिँदैन",
          "केही समय सामाजिक सञ्जालमा धेरै पोस्ट गर्छु",
          "खाता मेटाउने निर्णय गरें",
          "नयाँ खाता बनाएँ"
        ],
        "explain": "सामाजिक सञ्जालमा आएर पोस्ट वा जवाफ लेख्नुलाई 'फुजो' (सतहमा आउनु) र कमै आउने अवस्थालाई 'तेइ-फुजो' भनिन्छ। ढिलो जवाफ दिने मान्छेलाई दोष नदिऔं।"
      },
      "id": {
        "q": "Di media sosial, apa arti menulis 'Shibaraku tei-fujō desu'?",
        "choices": [
          "Untuk sementara jarang membuka media sosial",
          "Untuk sementara akan banyak memposting",
          "Sudah memutuskan menghapus akun",
          "Sudah membuat akun baru"
        ],
        "explain": "Datang ke media sosial untuk memposting atau membalas disebut 'fujō' (muncul ke permukaan), dan keadaan jarang muncul disebut 'tei-fujō'. Jangan menyalahkan orang yang lambat membalas."
      }
    }
  },
  {
    "id": "ncq-d-egosa-meaning",
    "type": "meaning",
    "ref": "net-egosa",
    "q": "「エゴサ」とは、どんなことですか。",
    "choices": [
      "{自分|じぶん}の{名前|なまえ}や{作|つく}ったものをネットで{検索|けんさく}して、{評判|ひょうばん}を{調|しら}べること",
      "{有名人|ゆうめいじん}の{名前|なまえ}をネットで{検索|けんさく}すること",
      "{自分|じぶん}のアカウントを{消|け}すこと",
      "{知|し}らない{人|ひと}のアカウントをフォローすること"
    ],
    "explain": "「エゴサーチ」を{短|みじか}くした{和製英語|わせいえいご}です。ひどい{書|か}き{込|こ}みを{見|み}つけたら、ひとりで{悩|なや}まずに{家族|かぞく}や{先生|せんせい}など{信頼|しんらい}できる{大人|おとな}に{相談|そうだん}しましょう。",
    "meaning": {
      "en": {
        "q": "What is 'egosa'?",
        "choices": [
          "Searching online for your own name or works to see what people say",
          "Searching online for a celebrity's name",
          "Deleting your own account",
          "Following a stranger's account"
        ],
        "explain": "It is short for 'ego search', a Japanese-made English term. If you find cruel posts, don't worry alone; talk to a trusted adult such as a family member or teacher."
      },
      "zh": {
        "q": "“エゴサ”（egosa）是指什么？",
        "choices": [
          "在网上搜索自己的名字或作品，了解别人的评价",
          "在网上搜索名人的名字",
          "删除自己的账号",
          "关注陌生人的账号"
        ],
        "explain": "这是“エゴサーチ”（ego search）的简称，是日本自造的英语词。如果看到很过分的留言，不要一个人烦恼，请找家人或老师等可以信赖的大人商量。"
      },
      "ko": {
        "q": "'에고사(エゴサ)'란 무엇입니까?",
        "choices": [
          "자기 이름이나 자기가 만든 것을 인터넷에서 검색해 평판을 알아보는 것",
          "유명인의 이름을 인터넷에서 검색하는 것",
          "자기 계정을 지우는 것",
          "모르는 사람의 계정을 팔로우하는 것"
        ],
        "explain": "'에고서치'를 줄인 일본식 영어입니다. 심한 글을 발견하면 혼자 고민하지 말고 가족이나 선생님 등 믿을 수 있는 어른과 상담하세요."
      },
      "vi": {
        "q": "'Egosa' là gì?",
        "choices": [
          "Tìm kiếm tên mình hoặc thứ mình làm ra trên mạng để xem người khác đánh giá thế nào",
          "Tìm kiếm tên người nổi tiếng trên mạng",
          "Xóa tài khoản của mình",
          "Theo dõi tài khoản của người lạ"
        ],
        "explain": "Đây là cách nói tắt của 'ego search', một từ tiếng Anh do người Nhật tạo ra. Nếu thấy bình luận ác ý, đừng buồn phiền một mình mà hãy nói chuyện với người lớn đáng tin cậy như gia đình hoặc thầy cô."
      },
      "ne": {
        "q": "'एगोसा' भनेको के हो?",
        "choices": [
          "आफ्नो नाम वा आफूले बनाएको कुरा इन्टरनेटमा खोजेर मानिसहरूले के भन्छन् हेर्नु",
          "प्रसिद्ध व्यक्तिको नाम इन्टरनेटमा खोज्नु",
          "आफ्नो खाता मेटाउनु",
          "अपरिचित व्यक्तिको खाता फलो गर्नु"
        ],
        "explain": "यो 'इगो सर्च' को छोटो रूप हो, जापानमा बनेको अंग्रेजी शब्द। नराम्रा टिप्पणी देख्नुभयो भने एक्लै चिन्ता नगरी परिवार वा शिक्षक जस्ता भरपर्दो वयस्कसँग सल्लाह लिनुहोस्।"
      },
      "id": {
        "q": "Apa itu 'egosa'?",
        "choices": [
          "Mencari nama sendiri atau karya sendiri di internet untuk melihat pendapat orang",
          "Mencari nama selebritas di internet",
          "Menghapus akun sendiri",
          "Mengikuti akun orang yang tidak dikenal"
        ],
        "explain": "Ini singkatan dari 'ego search', istilah bahasa Inggris buatan Jepang. Jika menemukan tulisan yang kejam, jangan memendamnya sendiri; bicaralah dengan orang dewasa yang dipercaya seperti keluarga atau guru."
      }
    }
  },
  {
    "id": "ncq-d-dosetsu-meaning",
    "type": "meaning",
    "ref": "net-dosetsu",
    "q": "ライブ{配信|はいしん}で「{同接|どうせつ}が100{人|にん}を{超|こ}えた」と{言|い}うときの「{同接|どうせつ}」は、どんな{意味|いみ}ですか。",
    "choices": [
      "{同|おな}じ{時間|じかん}に{配信|はいしん}を{見|み}に{来|き}ている{人|ひと}の{数|かず}",
      "その{配信|はいしん}についたコメントの{合計|ごうけい}",
      "チャンネルを{登録|とうろく}している{人|ひと}の{数|かず}",
      "{配信|はいしん}をしている{時間|じかん}の{長|なが}さ"
    ],
    "explain": "「{同時|どうじ}{接続|せつぞく}{数|すう}」の{略|りゃく}です。{見|み}ている{人|ひと}が{少|すく}ない{配信|はいしん}を「{同接|どうせつ}が{少|すく}ない」と{笑|わら}うのは{失礼|しつれい}です。",
    "meaning": {
      "en": {
        "q": "In a live stream, when people say 'dōsetsu went over 100', what does 'dōsetsu' mean?",
        "choices": [
          "The number of people watching the stream at the same time",
          "The total number of comments on the stream",
          "The number of channel subscribers",
          "How long the stream has been running"
        ],
        "explain": "It is short for 'dōji setsuzoku-sū' (number of concurrent connections). Laughing at a stream with few viewers for having 'low dōsetsu' is rude."
      },
      "zh": {
        "q": "直播中说“同接超过了100人”时，“同接”是什么意思？",
        "choices": [
          "同一时间来看直播的人数",
          "这场直播的评论总数",
          "订阅频道的人数",
          "直播进行的时长"
        ],
        "explain": "这是“同時接続数”（同时在线人数）的简称。嘲笑观众少的直播“同接很少”是不礼貌的。"
      },
      "ko": {
        "q": "라이브 방송에서 '동접(同接)이 100명을 넘었다'고 할 때 '동접'은 무슨 뜻입니까?",
        "choices": [
          "같은 시간에 방송을 보러 와 있는 사람 수",
          "그 방송에 달린 댓글의 합계",
          "채널을 구독한 사람 수",
          "방송을 하고 있는 시간의 길이"
        ],
        "explain": "'동시 접속자 수'의 줄임말입니다. 보는 사람이 적은 방송을 '동접이 적다'고 비웃는 것은 실례입니다."
      },
      "vi": {
        "q": "Khi nói 'dōsetsu vượt quá 100 người' trong buổi phát trực tiếp, 'dōsetsu' nghĩa là gì?",
        "choices": [
          "Số người đang xem buổi phát cùng một lúc",
          "Tổng số bình luận của buổi phát",
          "Số người đăng ký kênh",
          "Thời lượng của buổi phát"
        ],
        "explain": "Đây là cách nói tắt của 'dōji setsuzoku-sū' (số kết nối đồng thời). Chê cười buổi phát ít người xem là 'dōsetsu thấp' là bất lịch sự."
      },
      "ne": {
        "q": "लाइभ स्ट्रिममा 'दोसेत्सु १०० नाघ्यो' भन्दा 'दोसेत्सु' को अर्थ के हो?",
        "choices": [
          "एकै समयमा स्ट्रिम हेरिरहेका मानिसहरूको संख्या",
          "त्यो स्ट्रिममा आएका टिप्पणीहरूको जम्मा संख्या",
          "च्यानल सब्स्क्राइब गर्नेहरूको संख्या",
          "स्ट्रिम चलिरहेको समयको लम्बाइ"
        ],
        "explain": "यो 'दोजी सेत्सुजोकु-सु' (एकैसाथ जोडिएको संख्या) को छोटो रूप हो। कम दर्शक भएको स्ट्रिमलाई 'दोसेत्सु कम छ' भनेर हाँस्नु असभ्य हो।"
      },
      "id": {
        "q": "Dalam siaran langsung, saat orang berkata 'dōsetsu sudah lebih dari 100', apa arti 'dōsetsu'?",
        "choices": [
          "Jumlah orang yang menonton siaran pada waktu yang sama",
          "Jumlah total komentar di siaran itu",
          "Jumlah pelanggan kanal",
          "Lamanya siaran berlangsung"
        ],
        "explain": "Ini singkatan dari 'dōji setsuzoku-sū' (jumlah koneksi bersamaan). Menertawakan siaran yang sedikit penontonnya karena 'dōsetsu-nya sedikit' itu tidak sopan."
      }
    }
  },
  {
    "id": "ncq-d-sashu-meaning",
    "type": "meaning",
    "ref": "net-sashu",
    "q": "「このゲーム、{来月|らいげつ}サ{終|しゅう}するらしい」の「サ{終|しゅう}」は、どんな{意味|いみ}ですか。",
    "choices": [
      "サービスが{終|お}わって{遊|あそ}べなくなること",
      "ゲームの{最後|さいご}のステージをクリアすること",
      "{大|おお}きなアップデートがあること",
      "ゲームの{値段|ねだん}が{安|やす}くなること"
    ],
    "explain": "「サービス{終了|しゅうりょう}」の{略|りゃく}です。サ{終|しゅう}すると、{買|か}ったアイテムやデータが{使|つか}えなくなることが{多|おお}いです。{正式|せいしき}な{文章|ぶんしょう}では「サービス{終了|しゅうりょう}」と{書|か}きましょう。",
    "meaning": {
      "en": {
        "q": "In 'Kono gēmu, raigetsu sashū suru rashii', what does 'sashū' mean?",
        "choices": [
          "The service ends and you can no longer play",
          "Clearing the game's final stage",
          "A big update is coming",
          "The price of the game goes down"
        ],
        "explain": "It is short for 'sābisu shūryō' (end of service). When a game's service ends, items and data you bought often become unusable. In formal writing, write 'sābisu shūryō'."
      },
      "zh": {
        "q": "“这款游戏好像下个月要サ終”中的“サ終”是什么意思？",
        "choices": [
          "服务结束，再也不能玩了",
          "通关游戏的最后一关",
          "会有大型更新",
          "游戏价格变便宜"
        ],
        "explain": "这是“サービス終了”（服务终止）的简称。服务终止后，购买的道具和数据往往都不能再用了。正式文章中请写“サービス終了”。"
      },
      "ko": {
        "q": "'이 게임, 다음 달에 사슈(サ終)한대'에서 '사슈'는 무슨 뜻입니까?",
        "choices": [
          "서비스가 끝나서 더 이상 할 수 없게 되는 것",
          "게임의 마지막 스테이지를 클리어하는 것",
          "큰 업데이트가 있는 것",
          "게임 가격이 싸지는 것"
        ],
        "explain": "'서비스 종료'의 줄임말입니다. 서비스가 종료되면 구입한 아이템이나 데이터를 쓸 수 없게 되는 경우가 많습니다. 정식 문장에서는 '서비스 종료'라고 쓰세요."
      },
      "vi": {
        "q": "Trong câu 'Trò chơi này hình như tháng sau sẽ sashū', 'sashū' nghĩa là gì?",
        "choices": [
          "Dịch vụ kết thúc và không thể chơi được nữa",
          "Vượt qua màn cuối cùng của trò chơi",
          "Sắp có bản cập nhật lớn",
          "Giá trò chơi giảm xuống"
        ],
        "explain": "Đây là cách nói tắt của 'sābisu shūryō' (kết thúc dịch vụ). Khi dịch vụ kết thúc, vật phẩm và dữ liệu đã mua thường không dùng được nữa. Trong văn bản trang trọng, hãy viết 'sābisu shūryō'."
      },
      "ne": {
        "q": "'यो गेम अर्को महिना साशु हुन्छ रे' मा 'साशु' को अर्थ के हो?",
        "choices": [
          "सेवा बन्द भएर खेल्न नमिल्ने हुनु",
          "गेमको अन्तिम चरण पार गर्नु",
          "ठूलो अपडेट आउनु",
          "गेमको मूल्य सस्तो हुनु"
        ],
        "explain": "यो 'साबिसु शुर्यो' (सेवा समाप्ति) को छोटो रूप हो। सेवा बन्द भएपछि किनेका वस्तु र डाटा प्रायः प्रयोग गर्न मिल्दैन। औपचारिक लेखनमा 'साबिसु शुर्यो' लेख्नुहोस्।"
      },
      "id": {
        "q": "Dalam 'Game ini katanya bulan depan sashū', apa arti 'sashū'?",
        "choices": [
          "Layanannya berakhir dan tidak bisa dimainkan lagi",
          "Menamatkan tahap terakhir game",
          "Akan ada pembaruan besar",
          "Harga game menjadi lebih murah"
        ],
        "explain": "Ini singkatan dari 'sābisu shūryō' (layanan berakhir). Setelah layanan berakhir, item dan data yang dibeli sering tidak bisa dipakai lagi. Dalam tulisan resmi, tulislah 'sābisu shūryō'."
      }
    }
  },
  {
    "id": "ncq-d-gobaku-usage",
    "type": "usage",
    "ref": "net-gobaku",
    "q": "{家族|かぞく}に{送|おく}るはずのメッセージを、クラスのグループに{誤爆|ごばく}してしまいました。どうするのがよいですか。",
    "choices": [
      "すぐに{消|け}して、グループのみんなに{謝|あやま}る",
      "{気|き}づかなかったふりをして、そのままにする",
      "{見|み}た{人|ひと}を{探|さが}して{責|せ}める",
      "ほかのメッセージをたくさん{送|おく}って、{流|なが}してしまう"
    ],
    "explain": "{誤爆|ごばく}したら、すぐに{消|け}して{謝|あやま}るのがよいです。ただし、{一度|いちど}{見|み}られたものは{消|け}しても{残|のこ}ることがあります。{送|おく}る{前|まえ}に、{相手|あいて}と{内容|ないよう}をもう{一度|いちど}{確|たし}かめましょう。",
    "meaning": {
      "en": {
        "q": "You accidentally sent a message meant for your family to your class group ('gobaku'). What should you do?",
        "choices": [
          "Delete it right away and apologize to the group",
          "Pretend you did not notice and leave it",
          "Find the people who saw it and blame them",
          "Send lots of other messages to bury it"
        ],
        "explain": "If you send something to the wrong place, delete it quickly and apologize. But once someone has seen it, it may remain even after you delete it. Check the recipient and content again before sending."
      },
      "zh": {
        "q": "你把本来要发给家人的消息误发（“誤爆”）到了班级群里。该怎么做比较好？",
        "choices": [
          "马上删除，并向群里的大家道歉",
          "假装没发现，就这样放着",
          "找出看到的人并责怪他们",
          "发很多别的消息把它刷下去"
        ],
        "explain": "误发后，最好马上删除并道歉。不过，一旦被人看到，即使删除也可能留下记录。发送前请再确认一次对象和内容。"
      },
      "ko": {
        "q": "가족에게 보내려던 메시지를 반 단체방에 잘못 보냈습니다('고바쿠(誤爆)'). 어떻게 하는 것이 좋습니까?",
        "choices": [
          "바로 지우고 단체방 사람들에게 사과한다",
          "모른 척하고 그대로 둔다",
          "본 사람을 찾아서 탓한다",
          "다른 메시지를 많이 보내서 묻어 버린다"
        ],
        "explain": "잘못 보냈다면 바로 지우고 사과하는 것이 좋습니다. 다만 한번 본 것은 지워도 남을 수 있습니다. 보내기 전에 상대와 내용을 다시 한번 확인하세요."
      },
      "vi": {
        "q": "Bạn lỡ gửi tin nhắn dành cho gia đình vào nhóm lớp ('gobaku'). Nên làm gì?",
        "choices": [
          "Xóa ngay và xin lỗi mọi người trong nhóm",
          "Giả vờ không biết và để nguyên",
          "Tìm người đã xem và trách họ",
          "Gửi thật nhiều tin nhắn khác để đẩy nó trôi đi"
        ],
        "explain": "Nếu gửi nhầm, tốt nhất là xóa ngay và xin lỗi. Tuy nhiên, thứ đã bị xem rồi có thể vẫn còn lại dù đã xóa. Hãy kiểm tra lại người nhận và nội dung trước khi gửi."
      },
      "ne": {
        "q": "परिवारलाई पठाउनुपर्ने सन्देश गल्तीले कक्षाको समूहमा पठाउनुभयो ('गोबाकु')। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "तुरुन्तै मेटाएर समूहका सबैसँग माफी माग्ने",
          "थाहा नपाएझैं गरेर त्यत्तिकै छोड्ने",
          "हेर्ने मान्छे खोजेर उनीहरूलाई दोष दिने",
          "अरू धेरै सन्देश पठाएर त्यसलाई तल पुर्‍याउने"
        ],
        "explain": "गल्तीले पठाएमा तुरुन्तै मेटाएर माफी माग्नु राम्रो हुन्छ। तर एक पटक कसैले देखिसकेको कुरा मेटाए पनि बाँकी रहन सक्छ। पठाउनुअघि प्रापक र सामग्री फेरि जाँच गर्नुहोस्।"
      },
      "id": {
        "q": "Anda tidak sengaja mengirim pesan untuk keluarga ke grup kelas ('gobaku'). Apa yang sebaiknya dilakukan?",
        "choices": [
          "Segera hapus dan minta maaf kepada anggota grup",
          "Pura-pura tidak sadar dan biarkan saja",
          "Cari orang yang melihatnya lalu salahkan mereka",
          "Kirim banyak pesan lain agar pesan itu tenggelam"
        ],
        "explain": "Jika salah kirim, sebaiknya segera hapus dan minta maaf. Namun, sesuatu yang sudah dilihat orang bisa tetap tersisa meskipun dihapus. Periksa lagi penerima dan isinya sebelum mengirim."
      }
    }
  },
  {
    "id": "ncq-d-kaiji-usage",
    "type": "usage",
    "ref": "net-kaiji",
    "q": "ネットの「{開示|かいじ}（{開示|かいじ}{請求|せいきゅう}）」について、{正|ただ}しい{説明|せつめい}はどれですか。",
    "choices": [
      "{名前|なまえ}を{出|だ}さずに{書|か}いた{悪口|わるぐち}でも、{書|か}いた{人|ひと}が{分|わ}かることがある",
      "{名前|なまえ}を{出|だ}さなければ、どんな{悪口|わるぐち}を{書|か}いても{分|わ}からない",
      "ネットだけの{冗談|じょうだん}で、{本当|ほんとう}の{手続|てつづ}きではない",
      "{人|ひと}を{怖|こわ}がらせたいときは「{開示|かいじ}するぞ」と{書|か}くとよい"
    ],
    "explain": "{開示|かいじ}{請求|せいきゅう}は、{法律|ほうりつ}にもとづく{本当|ほんとう}の{手続|てつづ}きです。{書|か}いた{人|ひと}が{分|わ}かり、{損害|そんがい}{賠償|ばいしょう}などを{求|もと}められることもあります。ネットで{困|こま}ったときは、{家族|かぞく}や{先生|せんせい}、{公的|こうてき}な{相談|そうだん}{窓口|まどぐち}に{相談|そうだん}しましょう。",
    "meaning": {
      "en": {
        "q": "Which statement about online 'kaiji' (disclosure requests) is correct?",
        "choices": [
          "Even insults written without your name can be traced to the writer",
          "If you do not give your name, no insult you write can be traced",
          "It is only an online joke, not a real procedure",
          "When you want to scare someone, it's good to write 'I'll get you disclosed'"
        ],
        "explain": "A disclosure request is a real legal procedure. The writer can be identified and may be asked to pay damages. If you have trouble online, talk to family, teachers, or a public help desk."
      },
      "zh": {
        "q": "关于网络上的“開示”（信息披露请求），哪个说法是正确的？",
        "choices": [
          "即使是不写名字的恶语，也可能查出是谁写的",
          "只要不写名字，写什么恶语都查不出来",
          "这只是网络上的玩笑，不是真正的手续",
          "想吓唬别人时，写“我要申请开示”比较好"
        ],
        "explain": "信息披露请求是基于法律的真实手续。写的人可能被查出，还可能被要求赔偿损失等。在网上遇到困难时，请找家人、老师或公共咨询窗口商量。"
      },
      "ko": {
        "q": "인터넷의 '가이지(開示, 발신자 정보 공개 청구)'에 대한 올바른 설명은 어느 것입니까?",
        "choices": [
          "이름을 밝히지 않고 쓴 욕이라도 쓴 사람이 밝혀질 수 있다",
          "이름만 밝히지 않으면 어떤 욕을 써도 알 수 없다",
          "인터넷에서만 하는 농담이고 실제 절차가 아니다",
          "남을 겁주고 싶을 때는 '공개 청구한다'고 쓰면 좋다"
        ],
        "explain": "공개 청구는 법률에 따른 실제 절차입니다. 쓴 사람이 밝혀지고 손해배상 등을 요구받을 수도 있습니다. 인터넷에서 곤란할 때는 가족이나 선생님, 공적인 상담 창구와 상담하세요."
      },
      "vi": {
        "q": "Về 'kaiji' (yêu cầu công khai thông tin người đăng) trên mạng, câu nào đúng?",
        "choices": [
          "Dù viết lời xúc phạm không ghi tên, vẫn có thể bị tìm ra người viết",
          "Chỉ cần không ghi tên thì viết lời xúc phạm nào cũng không bị phát hiện",
          "Đó chỉ là trò đùa trên mạng, không phải thủ tục thật",
          "Khi muốn dọa ai đó thì nên viết 'Tôi sẽ yêu cầu công khai'"
        ],
        "explain": "Yêu cầu công khai thông tin là thủ tục thật dựa trên pháp luật. Người viết có thể bị xác định và bị yêu cầu bồi thường thiệt hại. Khi gặp rắc rối trên mạng, hãy nói chuyện với gia đình, thầy cô hoặc nơi tư vấn công cộng."
      },
      "ne": {
        "q": "इन्टरनेटको 'काइजी' (लेखकको जानकारी खुलासा माग) बारे कुन कुरा सही हो?",
        "choices": [
          "नाम नखुलाई लेखिएको अपमान पनि कसले लेख्यो भनेर पत्ता लाग्न सक्छ",
          "नाम नखुलाए जस्तोसुकै अपमान लेखे पनि पत्ता लाग्दैन",
          "यो इन्टरनेटको ठट्टा मात्र हो, वास्तविक प्रक्रिया होइन",
          "कसैलाई डराउन मन लागे 'खुलासा माग्छु' लेख्नु राम्रो हो"
        ],
        "explain": "खुलासा माग कानुनमा आधारित वास्तविक प्रक्रिया हो। लेख्ने व्यक्ति पत्ता लाग्न सक्छ र क्षतिपूर्ति माग गरिन सक्छ। इन्टरनेटमा समस्या परेमा परिवार, शिक्षक वा सार्वजनिक परामर्श केन्द्रसँग सल्लाह लिनुहोस्।"
      },
      "id": {
        "q": "Pernyataan mana yang benar tentang 'kaiji' (permintaan pengungkapan identitas) di internet?",
        "choices": [
          "Hinaan yang ditulis tanpa nama pun bisa dilacak penulisnya",
          "Asal tidak memakai nama, hinaan apa pun tidak bisa dilacak",
          "Itu hanya lelucon internet, bukan prosedur sungguhan",
          "Jika ingin menakut-nakuti orang, sebaiknya tulis 'Akan kuminta pengungkapan'"
        ],
        "explain": "Permintaan pengungkapan adalah prosedur hukum yang nyata. Penulisnya bisa diketahui dan bisa dituntut ganti rugi. Jika mengalami masalah di internet, bicaralah dengan keluarga, guru, atau layanan konsultasi publik."
      }
    }
  },
  {
    "id": "ncq-d-baito-tero-usage",
    "type": "usage",
    "ref": "net-baito-tero",
    "q": "アルバイト{先|さき}の{友|とも}だちが、お{店|みせ}で{悪|わる}ふざけをする{動画|どうが}をSNSに{投稿|とうこう}しようとしています。どうするのがよいですか。",
    "choices": [
      "お{店|みせ}に{大|おお}きな{迷惑|めいわく}がかかるので、やめるように{言|い}う",
      "おもしろいので、たくさんの{人|ひと}に{広|ひろ}める",
      "{鍵|かぎ}アカウントなら{広|ひろ}まらないので、{投稿|とうこう}してよい",
      "すぐに{消|け}せば{問題|もんだい}ないので、{投稿|とうこう}してよい"
    ],
    "explain": "こうした{投稿|とうこう}は「バイトテロ」と{呼|よ}ばれます。お{店|みせ}が{休業|きゅうぎょう}したり、{投稿|とうこう}した{人|ひと}が{損害|そんがい}{賠償|ばいしょう}を{求|もと}められたりすることがあります。{一度|いちど}ネットに{出|で}た{動画|どうが}は、{消|け}しても{広|ひろ}がり{続|つづ}けることがあります。",
    "meaning": {
      "en": {
        "q": "A friend at your part-time job is about to post a video of themselves fooling around in the shop. What should you do?",
        "choices": [
          "Tell them to stop, because it would cause big trouble for the shop",
          "Spread it to lots of people because it's funny",
          "It's fine to post on a private (locked) account because it won't spread",
          "It's fine to post if they delete it right away"
        ],
        "explain": "Such posts are called 'baito tero' (part-timer terrorism). The shop may have to close temporarily, and the poster may be asked to pay damages. A video that has gone online once can keep spreading even after it is deleted."
      },
      "zh": {
        "q": "打工地方的朋友正要把在店里恶作剧的视频发到社交媒体上。该怎么做比较好？",
        "choices": [
          "会给店里造成很大麻烦，所以劝他不要发",
          "因为很有趣，所以帮忙传给很多人",
          "设成私密账号就不会传开，可以发",
          "马上删除就没问题，可以发"
        ],
        "explain": "这样的投稿被称为“バイトテロ”（打工恐怖）。店铺可能因此停业，发帖人也可能被要求赔偿损失。视频一旦上网，即使删除也可能继续扩散。"
      },
      "ko": {
        "q": "아르바이트하는 곳의 친구가 가게에서 장난치는 영상을 SNS에 올리려고 합니다. 어떻게 하는 것이 좋습니까?",
        "choices": [
          "가게에 큰 피해가 가니까 그만두라고 말한다",
          "재미있으니까 많은 사람에게 퍼뜨린다",
          "비공개 계정이면 퍼지지 않으니 올려도 된다",
          "바로 지우면 문제없으니 올려도 된다"
        ],
        "explain": "이런 게시물은 '바이토테로(バイトテロ)'라고 불립니다. 가게가 휴업하거나 올린 사람이 손해배상을 요구받기도 합니다. 한번 인터넷에 나온 영상은 지워도 계속 퍼질 수 있습니다."
      },
      "vi": {
        "q": "Một người bạn cùng chỗ làm thêm sắp đăng lên mạng xã hội video làm trò nghịch ngợm trong cửa hàng. Nên làm gì?",
        "choices": [
          "Bảo bạn dừng lại vì sẽ gây rắc rối lớn cho cửa hàng",
          "Lan truyền cho nhiều người vì nó buồn cười",
          "Đăng ở tài khoản khóa thì không lan ra nên được",
          "Xóa ngay thì không sao nên được đăng"
        ],
        "explain": "Những bài đăng như vậy được gọi là 'baito tero'. Cửa hàng có thể phải tạm đóng cửa, người đăng có thể bị yêu cầu bồi thường thiệt hại. Video đã lên mạng một lần có thể tiếp tục lan truyền dù đã bị xóa."
      },
      "ne": {
        "q": "पार्ट-टाइम काम गर्ने ठाउँको साथीले पसलमा जिस्काउने भिडियो सामाजिक सञ्जालमा पोस्ट गर्न लागेका छन्। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "पसललाई ठूलो समस्या पर्ने भएकाले नगर्न भन्ने",
          "रमाइलो भएकाले धेरै मान्छेमा फैलाउने",
          "लक गरिएको खातामा भए नफैलिने भएकाले पोस्ट गरे हुन्छ",
          "तुरुन्तै मेटाए समस्या नहुने भएकाले पोस्ट गरे हुन्छ"
        ],
        "explain": "यस्ता पोस्टलाई 'बाइतो तेरो' भनिन्छ। पसल अस्थायी रूपमा बन्द हुन सक्छ र पोस्ट गर्नेलाई क्षतिपूर्ति माग गरिन सक्छ। एक पटक इन्टरनेटमा पुगेको भिडियो मेटाए पनि फैलिरहन सक्छ।"
      },
      "id": {
        "q": "Teman di tempat kerja paruh waktu akan memposting video dirinya bercanda kelewatan di toko ke media sosial. Apa yang sebaiknya dilakukan?",
        "choices": [
          "Minta dia berhenti karena akan merugikan toko secara besar",
          "Sebarkan ke banyak orang karena lucu",
          "Boleh diposting di akun terkunci karena tidak akan menyebar",
          "Boleh diposting asal segera dihapus"
        ],
        "explain": "Postingan seperti ini disebut 'baito tero'. Toko bisa terpaksa tutup sementara, dan pemosting bisa dituntut ganti rugi. Video yang sudah sekali beredar di internet bisa terus menyebar meskipun dihapus."
      }
    }
  },
  {
    "id": "ncq-d-resuba-usage",
    "type": "usage",
    "ref": "net-resuba",
    "q": "SNSで{知|し}らない{人|ひと}とレスバ（{言|い}い{争|あらそ}い）になりそうです。どうするのがよいですか。",
    "choices": [
      "{返信|へんしん}をやめていったん{離|はな}れ、ミュートやブロックを{使|つか}う",
      "{勝|か}つまで{何度|なんど}でも{返信|へんしん}を{続|つづ}ける",
      "{相手|あいて}よりも{強|つよ}い{悪口|わるぐち}を{書|か}いて{黙|だま}らせる",
      "{友|とも}だちを{呼|よ}んで、みんなで{相手|あいて}に{返信|へんしん}する"
    ],
    "explain": "レスバは{感情的|かんじょうてき}になりやすく、{勝|か}ち{負|ま}けもつきにくいです。{熱|あつ}くなったら{返信|へんしん}せずに、いったんスマートフォンから{離|はな}れましょう。{言|い}い{争|あらそ}いの{中|なか}で{悪口|わるぐち}を{書|か}くと、{大|おお}きなトラブルになることがあります。",
    "meaning": {
      "en": {
        "q": "You are about to get into a 'resuba' (an argument through replies) with a stranger on social media. What should you do?",
        "choices": [
          "Stop replying, step away for a while, and use mute or block",
          "Keep replying as many times as it takes until you win",
          "Write harsher insults than theirs to silence them",
          "Call your friends and all reply to the person together"
        ],
        "explain": "A 'resuba' easily becomes emotional, and there is rarely a clear winner. If you get heated, don't reply; step away from your phone for a while. Writing insults during an argument can lead to serious trouble."
      },
      "zh": {
        "q": "在社交媒体上，你快要和陌生人陷入“レスバ”（用回复互相争吵）了。该怎么做比较好？",
        "choices": [
          "停止回复，暂时离开，并使用静音或屏蔽功能",
          "一直回复到赢为止",
          "写比对方更狠的恶语让对方闭嘴",
          "叫上朋友，大家一起回复对方"
        ],
        "explain": "“レスバ”容易变得情绪化，也很难分出胜负。情绪激动时不要回复，先暂时离开手机。在争吵中写恶语，可能会引发大麻烦。"
      },
      "ko": {
        "q": "SNS에서 모르는 사람과 '레스바(レスバ, 댓글 싸움)'가 벌어질 것 같습니다. 어떻게 하는 것이 좋습니까?",
        "choices": [
          "답글을 멈추고 잠시 떨어져서 뮤트나 차단을 사용한다",
          "이길 때까지 몇 번이고 답글을 계속 단다",
          "상대보다 더 심한 욕을 써서 입을 다물게 한다",
          "친구들을 불러서 다 같이 상대에게 답글을 단다"
        ],
        "explain": "레스바는 감정적으로 되기 쉽고 승패도 잘 나지 않습니다. 흥분했다면 답하지 말고 잠시 스마트폰에서 떨어지세요. 말싸움 중에 욕을 쓰면 큰 문제가 될 수 있습니다."
      },
      "vi": {
        "q": "Bạn sắp rơi vào 'resuba' (cãi nhau bằng các bình luận trả lời) với người lạ trên mạng xã hội. Nên làm gì?",
        "choices": [
          "Ngừng trả lời, tạm rời đi và dùng chức năng tắt tiếng hoặc chặn",
          "Tiếp tục trả lời bao nhiêu lần cũng được cho đến khi thắng",
          "Viết lời xúc phạm nặng hơn để khiến đối phương im lặng",
          "Gọi bạn bè đến để cùng nhau trả lời đối phương"
        ],
        "explain": "'Resuba' dễ trở nên cảm tính và khó phân thắng thua. Khi thấy nóng giận, đừng trả lời mà hãy tạm rời xa điện thoại. Viết lời xúc phạm trong lúc cãi nhau có thể dẫn đến rắc rối lớn."
      },
      "ne": {
        "q": "सामाजिक सञ्जालमा अपरिचितसँग 'रेसुबा' (जवाफमार्फत झगडा) हुन लागेको छ। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "जवाफ दिन रोकेर केही समय टाढा बस्ने, र म्युट वा ब्लक प्रयोग गर्ने",
          "नजितुन्जेल जति पटक पनि जवाफ दिइरहने",
          "उनीभन्दा कडा अपमान लेखेर चुप लगाउने",
          "साथीहरू बोलाएर सबै मिलेर जवाफ दिने"
        ],
        "explain": "'रेसुबा' मा सजिलै भावुक भइन्छ र हारजित पनि छुट्टिँदैन। रिस उठेमा जवाफ नदिई केही समय स्मार्टफोनबाट टाढा बस्नुहोस्। झगडाका बेला अपमानजनक कुरा लेख्दा ठूलो समस्या हुन सक्छ।"
      },
      "id": {
        "q": "Anda hampir terlibat 'resuba' (adu balasan) dengan orang asing di media sosial. Apa yang sebaiknya dilakukan?",
        "choices": [
          "Berhenti membalas, menjauh sebentar, dan gunakan fitur bisukan atau blokir",
          "Terus membalas berapa kali pun sampai menang",
          "Tulis hinaan yang lebih kasar agar dia diam",
          "Panggil teman-teman agar membalas dia bersama-sama"
        ],
        "explain": "'Resuba' mudah menjadi emosional dan jarang ada pemenang yang jelas. Kalau mulai panas, jangan membalas; jauhkan diri dari ponsel sebentar. Menulis hinaan saat bertengkar bisa menimbulkan masalah besar."
      }
    }
  },
  {
    "id": "ncq-d-kakin-usage",
    "type": "usage",
    "ref": "net-kakin",
    "q": "スマートフォンのゲームで、アイテムを{買|か}うために{課金|かきん}したくなりました。{未成年|みせいねん}のあなたは、どうするのがよいですか。",
    "choices": [
      "{課金|かきん}する{前|まえ}に、かならず{保護者|ほごしゃ}に{相談|そうだん}する",
      "{保護者|ほごしゃ}のスマートフォンで、{黙|だま}って{課金|かきん}する",
      "{少|すこ}しの{金額|きんがく}なら、{誰|だれ}にも{言|い}わずに{課金|かきん}する",
      "{友|とも}だちに{頼|たの}んで、{代|か}わりに{課金|かきん}してもらう"
    ],
    "explain": "{保護者|ほごしゃ}のスマートフォンなどで{勝手|かって}に{課金|かきん}して、{高|たか}い{請求|せいきゅう}が{来|く}るトラブルがたくさん{報告|ほうこく}されています。{使|つか}ってよいお{金|かね}の{上限|じょうげん}を{家族|かぞく}で{決|き}めておきましょう。",
    "meaning": {
      "en": {
        "q": "You want to pay ('kakin') to buy an item in a smartphone game. As a minor, what should you do?",
        "choices": [
          "Always talk to your parent or guardian before paying",
          "Pay secretly using your parent's smartphone",
          "Pay without telling anyone if it is only a small amount",
          "Ask a friend to pay for you"
        ],
        "explain": "Many cases have been reported of children paying without permission on a parent's smartphone and receiving large bills. Decide with your family on a limit for how much money you can spend."
      },
      "zh": {
        "q": "你想在手机游戏里“課金”（付费）购买道具。作为未成年人，你该怎么做？",
        "choices": [
          "付费前一定先和监护人商量",
          "用监护人的手机偷偷付费",
          "金额不多的话，不告诉任何人就付费",
          "拜托朋友帮你付费"
        ],
        "explain": "有很多报告称，孩子擅自用监护人的手机等付费，结果收到高额账单。请和家人一起定好可以花多少钱的上限。"
      },
      "ko": {
        "q": "스마트폰 게임에서 아이템을 사려고 '과금(課金)'하고 싶어졌습니다. 미성년자인 당신은 어떻게 하는 것이 좋습니까?",
        "choices": [
          "과금하기 전에 반드시 보호자와 상의한다",
          "보호자의 스마트폰으로 몰래 과금한다",
          "적은 금액이면 아무에게도 말하지 않고 과금한다",
          "친구에게 부탁해서 대신 과금해 달라고 한다"
        ],
        "explain": "보호자의 스마트폰 등으로 마음대로 과금해서 비싼 청구서가 날아오는 문제가 많이 보고되고 있습니다. 써도 되는 돈의 상한을 가족과 함께 정해 두세요."
      },
      "vi": {
        "q": "Bạn muốn nạp tiền ('kakin') để mua vật phẩm trong trò chơi trên điện thoại. Là người chưa thành niên, bạn nên làm gì?",
        "choices": [
          "Nhất định phải hỏi ý kiến phụ huynh trước khi nạp tiền",
          "Lén nạp tiền bằng điện thoại của phụ huynh",
          "Nếu số tiền nhỏ thì nạp mà không nói với ai",
          "Nhờ bạn bè nạp tiền giúp"
        ],
        "explain": "Đã có rất nhiều trường hợp trẻ em tự ý nạp tiền bằng điện thoại của phụ huynh và nhận hóa đơn rất cao. Hãy cùng gia đình đặt ra giới hạn số tiền được phép tiêu."
      },
      "ne": {
        "q": "स्मार्टफोन गेममा वस्तु किन्न पैसा तिर्न ('काकिन') मन लाग्यो। नाबालक भएकाले तपाईंले के गर्नु राम्रो हुन्छ?",
        "choices": [
          "पैसा तिर्नुअघि अनिवार्य रूपमा अभिभावकसँग सल्लाह गर्ने",
          "अभिभावकको स्मार्टफोनबाट चुपचाप तिर्ने",
          "थोरै रकम भए कसैलाई नभनी तिर्ने",
          "साथीलाई आफ्नो सट्टा तिर्न लगाउने"
        ],
        "explain": "अभिभावकको स्मार्टफोन आदिबाट अनुमति बिना पैसा तिरेर ठूलो बिल आउने धेरै घटना रिपोर्ट भएका छन्। खर्च गर्न मिल्ने रकमको सीमा परिवारसँग मिलेर तय गर्नुहोस्।"
      },
      "id": {
        "q": "Anda ingin membayar ('kakin') untuk membeli item di game ponsel. Sebagai anak di bawah umur, apa yang sebaiknya dilakukan?",
        "choices": [
          "Selalu bicarakan dengan orang tua atau wali sebelum membayar",
          "Diam-diam membayar memakai ponsel orang tua",
          "Kalau jumlahnya kecil, bayar tanpa memberi tahu siapa pun",
          "Minta teman untuk membayarkannya"
        ],
        "explain": "Banyak kasus dilaporkan anak membayar tanpa izin memakai ponsel orang tua lalu menerima tagihan besar. Tentukan bersama keluarga batas uang yang boleh dipakai."
      }
    }
  },
  {
    "id": "ncq-d-ff-gai-usage",
    "type": "usage",
    "ref": "net-ff-gai",
    "q": "SNSで「FF{外|がい}から{失礼|しつれい}します」と{書|か}くのは、どんなときですか。",
    "choices": [
      "フォローしておらず、フォローもされていない{人|ひと}に{初|はじ}めて{返信|へんしん}するとき",
      "{仲|なか}のよい{友|とも}だちに{毎日|まいにち}{返信|へんしん}するとき",
      "{相手|あいて}のフォローを{外|はず}すとき",
      "{自分|じぶん}のアカウントを{消|け}すとき"
    ],
    "explain": "「FF」はフォローとフォロワーの{頭文字|かしらもじ}です。SNSの{公式|こうしき}のルールではないので、{書|か}かなかった{人|ひと}を{責|せ}めるのはやめましょう。{知|し}らない{人|ひと}とのやりとりでは、{個人情報|こじんじょうほう}を{教|おし}えないようにしましょう。",
    "meaning": {
      "en": {
        "q": "On social media, when do people write 'FF-gai kara shitsurei shimasu' (excuse me for replying from outside your follows)?",
        "choices": [
          "When replying for the first time to someone you don't follow and who doesn't follow you",
          "When replying every day to a close friend",
          "When unfollowing someone",
          "When deleting your own account"
        ],
        "explain": "'FF' comes from the initials of 'follow' and 'follower'. It is not an official rule of social media, so don't blame people who don't write it. When talking with strangers, don't share your personal information."
      },
      "zh": {
        "q": "在社交媒体上，什么时候会写“FF外から失礼します”（冒昧从关注圈外打扰）？",
        "choices": [
          "第一次回复既没有互相关注、也没有被对方关注的人时",
          "每天回复关系好的朋友时",
          "取消关注对方时",
          "删除自己的账号时"
        ],
        "explain": "“FF”取自 follow（关注）和 follower（粉丝）的首字母。这不是社交媒体的官方规则，所以不要责怪没写的人。和陌生人交流时，不要透露个人信息。"
      },
      "ko": {
        "q": "SNS에서 'FF외에서 실례합니다(FF外から失礼します)'라고 쓰는 것은 어떤 때입니까?",
        "choices": [
          "내가 팔로우하지 않고 상대도 나를 팔로우하지 않는 사람에게 처음 답글을 달 때",
          "친한 친구에게 매일 답글을 달 때",
          "상대의 팔로우를 끊을 때",
          "내 계정을 지울 때"
        ],
        "explain": "'FF'는 팔로우와 팔로워의 머리글자입니다. SNS의 공식 규칙이 아니므로 쓰지 않은 사람을 탓하지 맙시다. 모르는 사람과 대화할 때는 개인정보를 알려 주지 마세요."
      },
      "vi": {
        "q": "Trên mạng xã hội, khi nào người ta viết 'FF-gai kara shitsurei shimasu' (xin phép vì làm phiền từ ngoài danh sách theo dõi)?",
        "choices": [
          "Khi lần đầu trả lời người mà mình không theo dõi và họ cũng không theo dõi mình",
          "Khi ngày nào cũng trả lời bạn thân",
          "Khi bỏ theo dõi ai đó",
          "Khi xóa tài khoản của mình"
        ],
        "explain": "'FF' lấy từ chữ cái đầu của 'follow' và 'follower'. Đây không phải quy định chính thức của mạng xã hội, nên đừng trách người không viết câu này. Khi trò chuyện với người lạ, đừng cho biết thông tin cá nhân."
      },
      "ne": {
        "q": "सामाजिक सञ्जालमा 'FF-गाइ कारा शित्सुरेइ शिमासु' (फलो बाहिरबाट माफ गर्नुहोस्) कहिले लेखिन्छ?",
        "choices": [
          "आफूले फलो नगरेको र आफूलाई पनि फलो नगरेको मान्छेलाई पहिलो पटक जवाफ दिँदा",
          "मिल्ने साथीलाई दिनहुँ जवाफ दिँदा",
          "कसैको फलो हटाउँदा",
          "आफ्नो खाता मेटाउँदा"
        ],
        "explain": "'FF' फलो र फलोअरको पहिलो अक्षरबाट आएको हो। यो सामाजिक सञ्जालको आधिकारिक नियम होइन, त्यसैले नलेख्ने मान्छेलाई दोष नदिऔं। अपरिचितसँग कुरा गर्दा व्यक्तिगत जानकारी नदिनुहोस्।"
      },
      "id": {
        "q": "Di media sosial, kapan orang menulis 'FF-gai kara shitsurei shimasu' (permisi menyapa dari luar daftar ikuti)?",
        "choices": [
          "Saat pertama kali membalas orang yang tidak Anda ikuti dan tidak mengikuti Anda",
          "Saat setiap hari membalas teman akrab",
          "Saat berhenti mengikuti seseorang",
          "Saat menghapus akun sendiri"
        ],
        "explain": "'FF' berasal dari huruf awal 'follow' dan 'follower'. Ini bukan aturan resmi media sosial, jadi jangan menyalahkan orang yang tidak menulisnya. Saat berinteraksi dengan orang asing, jangan memberikan informasi pribadi."
      }
    }
  },
  {
    "id": "ncq-d-aka-ban-usage",
    "type": "usage",
    "ref": "net-aka-ban",
    "q": "「{垢|あか}BAN」（{運営|うんえい}にアカウントを{止|と}められること）にならないために、{大切|たいせつ}なことはどれですか。",
    "choices": [
      "{利用|りよう}{規約|きやく}や{年齢|ねんれい}{制限|せいげん}を{守|まも}る",
      "アカウントをたくさん{作|つく}っておく",
      "ほかの{人|ひと}のアカウントを{借|か}りて{使|つか}う",
      "{運営|うんえい}からの{注意|ちゅうい}は{気|き}にしない"
    ],
    "explain": "{垢|あか}BANは、{規約|きやく}{違反|いはん}や{迷惑|めいわく}な{行動|こうどう}が{理由|りゆう}で{起|お}こり、データが{戻|もど}らないこともあります。{誰|だれ}かを{困|こま}らせるために「みんなで{通報|つうほう}してBANさせよう」と{呼|よ}びかけるのもやめましょう。",
    "meaning": {
      "en": {
        "q": "What is important so that you don't get 'aka-BAN' (your account suspended by the service)?",
        "choices": [
          "Follow the terms of use and age limits",
          "Make lots of accounts in advance",
          "Borrow and use someone else's account",
          "Ignore warnings from the service's operators"
        ],
        "explain": "Accounts are banned because of rule violations or disruptive behavior, and your data may not come back. Also, don't call on others to 'all report someone and get them banned' just to cause them trouble."
      },
      "zh": {
        "q": "为了不被“垢BAN”（账号被运营方封禁），重要的是哪一项？",
        "choices": [
          "遵守使用条款和年龄限制",
          "事先多注册几个账号",
          "借用别人的账号",
          "不理会运营方的警告"
        ],
        "explain": "封号是因为违反规定或有扰人行为而发生的，数据也可能无法恢复。也不要为了让别人为难，号召“大家一起举报把他封掉”。"
      },
      "ko": {
        "q": "'아카BAN(垢BAN, 운영자가 계정을 정지하는 것)'을 당하지 않기 위해 중요한 것은 어느 것입니까?",
        "choices": [
          "이용 약관과 연령 제한을 지킨다",
          "계정을 미리 많이 만들어 둔다",
          "다른 사람의 계정을 빌려서 쓴다",
          "운영자의 경고는 신경 쓰지 않는다"
        ],
        "explain": "계정 정지는 규약 위반이나 민폐 행동 때문에 일어나며, 데이터가 돌아오지 않을 수도 있습니다. 누군가를 곤란하게 하려고 '다 같이 신고해서 정지시키자'고 부추기는 것도 하지 맙시다."
      },
      "vi": {
        "q": "Điều gì quan trọng để không bị 'aka-BAN' (bị nhà vận hành khóa tài khoản)?",
        "choices": [
          "Tuân thủ điều khoản sử dụng và giới hạn độ tuổi",
          "Tạo sẵn thật nhiều tài khoản",
          "Mượn tài khoản của người khác để dùng",
          "Không để ý đến cảnh báo của nhà vận hành"
        ],
        "explain": "Tài khoản bị khóa vì vi phạm quy định hoặc hành vi gây phiền toái, và dữ liệu có thể không lấy lại được. Cũng đừng kêu gọi 'mọi người cùng báo cáo để khóa tài khoản người đó' nhằm làm khó ai."
      },
      "ne": {
        "q": "'आका-BAN' (सेवा सञ्चालकले खाता रोक्नु) नहोस् भन्नका लागि के महत्त्वपूर्ण छ?",
        "choices": [
          "प्रयोगका सर्तहरू र उमेर सीमा पालना गर्ने",
          "पहिल्यै धेरै खाता बनाएर राख्ने",
          "अरूको खाता मागेर प्रयोग गर्ने",
          "सञ्चालकको चेतावनीलाई वास्ता नगर्ने"
        ],
        "explain": "खाता नियम उल्लङ्घन वा अरूलाई दुःख दिने व्यवहारका कारण रोकिन्छ, र डाटा फिर्ता नआउन पनि सक्छ। कसैलाई दुःख दिन 'सबै मिलेर रिपोर्ट गरेर BAN गराऔं' भनेर आह्वान पनि नगरौं।"
      },
      "id": {
        "q": "Apa yang penting agar tidak terkena 'aka-BAN' (akun diblokir oleh pengelola layanan)?",
        "choices": [
          "Mematuhi ketentuan penggunaan dan batas usia",
          "Membuat banyak akun sebelumnya",
          "Meminjam dan memakai akun orang lain",
          "Mengabaikan peringatan dari pengelola"
        ],
        "explain": "Akun diblokir karena melanggar aturan atau berperilaku mengganggu, dan datanya mungkin tidak bisa kembali. Jangan juga mengajak orang lain 'ramai-ramai melaporkan agar dia diblokir' hanya untuk menyusahkan seseorang."
      }
    }
  },
  {
    "id": "ncq-d-anka-usage",
    "type": "usage",
    "ref": "net-anka",
    "q": "{安価|あんか}スレで、「{自分|じぶん}の{学校|がっこう}の{名前|なまえ}を{書|か}け」という{指示|しじ}が{出|で}ました。どうするのがよいですか。",
    "choices": [
      "{個人情報|こじんじょうほう}にかかわる{指示|しじ}なので、{絶対|ぜったい}に{従|したが}わない",
      "{安価|あんか}スレのルールなので、{必|かなら}ず{従|したが}う",
      "{自分|じぶん}の{学校|がっこう}ではなく、{友|とも}だちの{学校|がっこう}の{名前|なまえ}を{書|か}く",
      "{学校|がっこう}の{名前|なまえ}だけなら、{書|か}いてもよい"
    ],
    "explain": "{知|し}らない{人|ひと}の{指示|しじ}どおりに{動|うご}くのは{危険|きけん}です。{現実|げんじつ}の{行動|こうどう}や{個人情報|こじんじょうほう}にかかわる{指示|しじ}には、{絶対|ぜったい}に{従|したが}わないでください。",
    "meaning": {
      "en": {
        "q": "In an 'anka thread' (where posts decide what happens next), you are told to 'write the name of your school'. What should you do?",
        "choices": [
          "Never follow it, because it involves personal information",
          "Always follow it, because those are the rules of the thread",
          "Write your friend's school name instead of your own",
          "It's OK to write it if it's only the school name"
        ],
        "explain": "Doing what strangers tell you is dangerous. Never follow instructions that involve real-life actions or personal information."
      },
      "zh": {
        "q": "在“安価スレ”（按指定帖子的内容推进的帖子）里，有人指示“写出你学校的名字”。该怎么做比较好？",
        "choices": [
          "这涉及个人信息，绝对不要照做",
          "这是安価帖的规则，一定要照做",
          "不写自己的学校，写朋友的学校名字",
          "只是学校名字的话，写也没关系"
        ],
        "explain": "照着陌生人的指示行动是很危险的。涉及现实行动或个人信息的指示，绝对不要照做。"
      },
      "ko": {
        "q": "'안카 스레(安価スレ, 지정된 글대로 진행하는 스레드)'에서 '네 학교 이름을 써라'라는 지시가 나왔습니다. 어떻게 하는 것이 좋습니까?",
        "choices": [
          "개인정보와 관련된 지시이므로 절대로 따르지 않는다",
          "안카 스레의 규칙이므로 반드시 따른다",
          "내 학교가 아니라 친구 학교 이름을 쓴다",
          "학교 이름만이라면 써도 된다"
        ],
        "explain": "모르는 사람의 지시대로 움직이는 것은 위험합니다. 현실의 행동이나 개인정보와 관련된 지시는 절대로 따르지 마세요."
      },
      "vi": {
        "q": "Trong một 'anka thread' (chủ đề tiến triển theo nội dung của bài được chỉ định), có lời yêu cầu 'Hãy viết tên trường của bạn'. Nên làm gì?",
        "choices": [
          "Tuyệt đối không làm theo vì liên quan đến thông tin cá nhân",
          "Nhất định làm theo vì đó là luật của chủ đề",
          "Viết tên trường của bạn mình thay vì trường mình",
          "Nếu chỉ là tên trường thì viết cũng được"
        ],
        "explain": "Làm theo chỉ thị của người lạ là nguy hiểm. Tuyệt đối không làm theo những chỉ thị liên quan đến hành động ngoài đời thật hoặc thông tin cá nhân."
      },
      "ne": {
        "q": "'आन्का थ्रेड' (तोकिएको पोस्ट अनुसार अघि बढ्ने थ्रेड) मा 'आफ्नो विद्यालयको नाम लेख' भन्ने निर्देशन आयो। के गर्नु राम्रो हुन्छ?",
        "choices": [
          "व्यक्तिगत जानकारीसँग सम्बन्धित भएकाले कदापि नमान्ने",
          "थ्रेडको नियम भएकाले अनिवार्य रूपमा मान्ने",
          "आफ्नो होइन, साथीको विद्यालयको नाम लेख्ने",
          "विद्यालयको नाम मात्र भए लेखे हुन्छ"
        ],
        "explain": "अपरिचितको निर्देशन अनुसार चल्नु खतरनाक हुन्छ। वास्तविक जीवनको काम वा व्यक्तिगत जानकारीसँग सम्बन्धित निर्देशन कहिल्यै नमान्नुहोस्।"
      },
      "id": {
        "q": "Di 'anka thread' (utas yang berjalan sesuai isi postingan yang ditunjuk), muncul perintah 'Tulis nama sekolahmu'. Apa yang sebaiknya dilakukan?",
        "choices": [
          "Jangan pernah mengikutinya karena menyangkut informasi pribadi",
          "Harus diikuti karena itu aturan utasnya",
          "Tulis nama sekolah teman, bukan sekolah sendiri",
          "Kalau hanya nama sekolah, boleh ditulis"
        ],
        "explain": "Bertindak sesuai perintah orang tak dikenal itu berbahaya. Jangan pernah mengikuti perintah yang menyangkut tindakan di dunia nyata atau informasi pribadi."
      }
    }
  },
  {
    "id": "ncq-d-sangatsu-usage",
    "type": "usage",
    "ref": "net-sangatsu",
    "q": "{先生|せんせい}にノートを{貸|か}してもらいました。お{礼|れい}の{言|い}い{方|かた}として、ふさわしいのはどれですか。",
    "choices": [
      "ありがとうございます",
      "サンガツ！",
      "おつあり！",
      "ノート{貸|か}してクレメンス、サンガツ！"
    ],
    "explain": "「サンガツ」は「ありがとう」、「クレメンス」は「〜してくれ」という{意味|いみ}ですが、{仲間|なかま}うちのノリが{強|つよ}い、とてもくだけた{言葉|ことば}です。{先生|せんせい}や{目上|めうえ}の{人|ひと}には「ありがとうございます」と{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "A teacher lent you a notebook. Which is an appropriate way to say thank you?",
        "choices": [
          "Arigatō gozaimasu (Thank you very much)",
          "Sangatsu! (thx!)",
          "Otsuari! (thx for the hard work!)",
          "Nōto kashite kuremensu, sangatsu! (lend me notes pls, thx!)"
        ],
        "explain": "'Sangatsu' means 'thanks' and 'kuremensu' means 'please do ~', but they are very casual words with a strong in-group feel. To teachers and older people, say 'Arigatō gozaimasu'."
      },
      "zh": {
        "q": "老师借给你笔记本。下面哪种道谢方式比较合适？",
        "choices": [
          "ありがとうございます（非常感谢）",
          "サンガツ！（谢啦！）",
          "おつあり！（辛苦了谢谢！）",
          "ノート貸してクレメンス、サンガツ！（借我本子嘛，谢啦！）"
        ],
        "explain": "“サンガツ”是“谢谢”，“クレメンス”是“给我～”的意思，但它们都是圈内气氛很重、非常随便的说法。对老师和长辈请说“ありがとうございます”。"
      },
      "ko": {
        "q": "선생님이 노트를 빌려주셨습니다. 감사 인사로 알맞은 것은 어느 것입니까?",
        "choices": [
          "아리가토 고자이마스 (감사합니다)",
          "산가츠! (땡큐!)",
          "오츠아리! (수고+고마워!)",
          "노트 빌려줘 쿠레멘스, 산가츠! (노트 줘라, 땡큐!)"
        ],
        "explain": "'산가츠'는 '고마워', '쿠레멘스'는 '~해 줘'라는 뜻이지만, 끼리끼리의 분위기가 강한 아주 가벼운 말입니다. 선생님이나 윗사람에게는 '아리가토 고자이마스'라고 말하세요."
      },
      "vi": {
        "q": "Thầy cô cho bạn mượn vở. Cách cảm ơn nào phù hợp?",
        "choices": [
          "Arigatō gozaimasu (Em cảm ơn ạ)",
          "Sangatsu! (Thanks nha!)",
          "Otsuari! (Vất vả rồi, cảm ơn!)",
          "Nōto kashite kuremensu, sangatsu! (Cho mượn vở đi, thanks!)"
        ],
        "explain": "'Sangatsu' nghĩa là 'cảm ơn', 'kuremensu' nghĩa là 'hãy ~ cho tôi', nhưng đây là những từ rất suồng sã mang tính nội bộ nhóm. Với thầy cô hoặc người lớn tuổi, hãy nói 'Arigatō gozaimasu'."
      },
      "ne": {
        "q": "शिक्षकले तपाईंलाई कापी सापट दिनुभयो। धन्यवाद भन्ने उपयुक्त तरिका कुन हो?",
        "choices": [
          "आरिगातो गोजाइमासु (धेरै धन्यवाद)",
          "सान्गात्सु! (थ्याङ्क्स!)",
          "ओत्सुआरि! (मेहनत र धन्यवाद!)",
          "नोतो काशिते कुरेमेन्सु, सान्गात्सु! (कापी देऊ न, थ्याङ्क्स!)"
        ],
        "explain": "'सान्गात्सु' को अर्थ 'धन्यवाद' र 'कुरेमेन्सु' को अर्थ '~ गरिदेऊ' हो, तर यी आफ्नै समूहभित्र बोलिने धेरै अनौपचारिक शब्द हुन्। शिक्षक वा ठूला मान्छेलाई 'आरिगातो गोजाइमासु' भन्नुहोस्।"
      },
      "id": {
        "q": "Guru meminjamkan buku catatan kepada Anda. Ucapan terima kasih mana yang pantas?",
        "choices": [
          "Arigatō gozaimasu (Terima kasih banyak)",
          "Sangatsu! (Makasih!)",
          "Otsuari! (Makasih, capek ya!)",
          "Nōto kashite kuremensu, sangatsu! (Pinjemin catatan dong, makasih!)"
        ],
        "explain": "'Sangatsu' berarti 'terima kasih' dan 'kuremensu' berarti 'tolong ~', tetapi keduanya kata yang sangat santai dengan nuansa kelompok yang kuat. Kepada guru atau orang yang lebih tua, ucapkan 'Arigatō gozaimasu'."
      }
    }
  },
  {
    "id": "ncq-d-res-usage",
    "type": "usage",
    "ref": "net-res",
    "q": "{先生|せんせい}からのメールへの{返事|へんじ}が{遅|おそ}くなりました。{返事|へんじ}の{書|か}き{出|だ}しとして、ふさわしいのはどれですか。",
    "choices": [
      "お{返事|へんじ}が{遅|おそ}くなってすみません。",
      "{亀|かめ}レスでごめん。",
      "{遅|おそ}レスすまん。",
      "{遅|おそ}レスだけど{許|ゆる}して～"
    ],
    "explain": "「{即|そく}レス」「{遅|おそ}レス」「{亀|かめ}レス」は、{友|とも}だちどうしで{使|つか}うくだけた{言|い}い{方|かた}です。{先生|せんせい}や{目上|めうえ}の{人|ひと}には「お{返事|へんじ}が{遅|おそ}くなってすみません」と{言|い}いましょう。",
    "meaning": {
      "en": {
        "q": "Your reply to a teacher's email is late. Which is an appropriate way to begin your reply?",
        "choices": [
          "O-henji ga osoku natte sumimasen. (I am sorry for my late reply.)",
          "Kame-resu de gomen. (Sorry for the turtle reply.)",
          "Oso-resu suman. (My bad, late reply.)",
          "Oso-resu dakedo yurushite~ (Late reply but forgive me~)"
        ],
        "explain": "'Soku-resu' (instant reply), 'oso-resu' (late reply), and 'kame-resu' (turtle reply) are casual expressions used between friends. To teachers and older people, say 'O-henji ga osoku natte sumimasen'."
      },
      "zh": {
        "q": "你回复老师邮件晚了。回信的开头，哪一句比较合适？",
        "choices": [
          "お返事が遅くなってすみません。（抱歉回复晚了。）",
          "亀レスでごめん。（乌龟回复，抱歉啦。）",
          "遅レスすまん。（回晚了，对不住。）",
          "遅レスだけど許して～（回晚了，原谅我嘛～）"
        ],
        "explain": "“即レス”（秒回）“遅レス”（晚回）“亀レス”（乌龟回）是朋友之间使用的随便说法。对老师和长辈，请说“お返事が遅くなってすみません”。"
      },
      "ko": {
        "q": "선생님 메일에 대한 답장이 늦어졌습니다. 답장의 첫머리로 알맞은 것은 어느 것입니까?",
        "choices": [
          "오헨지가 오소쿠낫테 스미마센. (답장이 늦어서 죄송합니다.)",
          "가메레스데 고멘. (거북이 답장이라 미안.)",
          "오소레스 스만. (늦은 답장, 미안.)",
          "오소레스다케도 유루시테~ (늦었지만 봐줘~)"
        ],
        "explain": "'소쿠레스(즉답)', '오소레스(늦은 답)', '가메레스(거북이 답)'는 친구끼리 쓰는 가벼운 말입니다. 선생님이나 윗사람에게는 '답장이 늦어서 죄송합니다(お返事が遅くなってすみません)'라고 하세요."
      },
      "vi": {
        "q": "Bạn trả lời email của thầy cô bị muộn. Câu mở đầu nào phù hợp?",
        "choices": [
          "O-henji ga osoku natte sumimasen. (Em xin lỗi vì trả lời muộn.)",
          "Kame-resu de gomen. (Xin lỗi, trả lời chậm như rùa.)",
          "Oso-resu suman. (Trả lời muộn, sorry nha.)",
          "Oso-resu dakedo yurushite~ (Trả lời muộn nhưng tha cho tớ nha~)"
        ],
        "explain": "'Soku-resu' (trả lời ngay), 'oso-resu' (trả lời muộn), 'kame-resu' (trả lời chậm như rùa) là cách nói suồng sã giữa bạn bè. Với thầy cô và người lớn tuổi, hãy nói 'O-henji ga osoku natte sumimasen'."
      },
      "ne": {
        "q": "शिक्षकको इमेलको जवाफ ढिलो भयो। जवाफको सुरुवात कुन उपयुक्त हुन्छ?",
        "choices": [
          "ओहेन्जी गा ओसोकु नात्ते सुमिमासेन। (जवाफ ढिलो भएकोमा माफ गर्नुहोस्।)",
          "कामे-रेसु दे गोमेन। (कछुवा जवाफ, सरी।)",
          "ओसो-रेसु सुमान। (ढिलो जवाफ, सरी है।)",
          "ओसो-रेसु दाकेदो युरुशिते~ (ढिलो भयो, माफ गरिदेऊ न~)"
        ],
        "explain": "'सोकु-रेसु' (तुरुन्त जवाफ), 'ओसो-रेसु' (ढिलो जवाफ), 'कामे-रेसु' (कछुवा जवाफ) साथीहरूबीच प्रयोग हुने अनौपचारिक भाषा हो। शिक्षक वा ठूला मान्छेलाई 'ओहेन्जी गा ओसोकु नात्ते सुमिमासेन' भन्नुहोस्।"
      },
      "id": {
        "q": "Balasan Anda untuk email guru terlambat. Kalimat pembuka mana yang pantas?",
        "choices": [
          "O-henji ga osoku natte sumimasen. (Mohon maaf atas balasan yang terlambat.)",
          "Kame-resu de gomen. (Maaf, balasan selambat kura-kura.)",
          "Oso-resu suman. (Sori, balasnya telat.)",
          "Oso-resu dakedo yurushite~ (Telat balas, maafin ya~)"
        ],
        "explain": "'Soku-resu' (balasan kilat), 'oso-resu' (balasan telat), dan 'kame-resu' (balasan kura-kura) adalah ungkapan santai antarteman. Kepada guru dan orang yang lebih tua, ucapkan 'O-henji ga osoku natte sumimasen'."
      }
    }
  },
  {
    "id": "ncq-d-taifu-korokke-history",
    "type": "history",
    "ref": "tl-taifu-korokke",
    "q": "2001{年|ねん}の2ちゃんねるの{書|か}き{込|こ}みから{生|う}まれた、{台風|たいふう}が{近|ちか}づくと{食|た}べるというネットの{風習|ふうしゅう}の{食|た}べ{物|もの}は{何|なん}ですか。",
    "choices": [
      "コロッケ",
      "カレーライス",
      "おにぎり",
      "ラーメン"
    ],
    "explain": "{台風|たいふう}を{実況|じっきょう}するスレッドへの{書|か}き{込|こ}みがおもしろがられ、「{台風|たいふう}コロッケ」という{風習|ふうしゅう}になりました。{台風|たいふう}が{来|き}ているときに{外|そと}へ{出|で}るのは{危|あぶ}ないので、{買|か}い{物|もの}は{台風|たいふう}が{来|く}る{前|まえ}にすませましょう。",
    "meaning": {
      "en": {
        "q": "An internet custom born from a 2001 post on 2channel says to eat a certain food when a typhoon is approaching. What is the food?",
        "choices": [
          "Croquettes (korokke)",
          "Curry and rice",
          "Rice balls (onigiri)",
          "Ramen"
        ],
        "explain": "A post in a thread giving live commentary on a typhoon amused people and became the custom of 'typhoon croquettes'. Going outside during a typhoon is dangerous, so finish your shopping before it arrives."
      },
      "zh": {
        "q": "源自2001年2channel的一条帖子，台风接近时就要吃某种食物的网络习俗。这种食物是什么？",
        "choices": [
          "可乐饼",
          "咖喱饭",
          "饭团",
          "拉面"
        ],
        "explain": "在实时讨论台风的帖子里，有一条留言被大家觉得很有趣，于是形成了“台风可乐饼”的习俗。台风来时外出很危险，请在台风到来前买好东西。"
      },
      "ko": {
        "q": "2001년 2channel의 글에서 생겨난, 태풍이 다가오면 먹는다는 인터넷 풍습의 음식은 무엇입니까?",
        "choices": [
          "고로케",
          "카레라이스",
          "주먹밥",
          "라멘"
        ],
        "explain": "태풍을 실황 중계하는 스레드의 글이 재미있다는 반응을 얻어 '태풍 고로케'라는 풍습이 되었습니다. 태풍이 오고 있을 때 밖에 나가는 것은 위험하니 장보기는 태풍이 오기 전에 끝내세요."
      },
      "vi": {
        "q": "Một phong tục trên mạng bắt nguồn từ bài đăng năm 2001 trên 2channel nói rằng khi bão đến gần thì ăn một món nhất định. Đó là món gì?",
        "choices": [
          "Korokke (bánh khoai chiên)",
          "Cơm cà ri",
          "Cơm nắm (onigiri)",
          "Mì ramen"
        ],
        "explain": "Một bài đăng trong chủ đề tường thuật trực tiếp về bão khiến mọi người thấy thú vị, và trở thành phong tục 'korokke ngày bão'. Ra ngoài khi bão đang đến rất nguy hiểm, nên hãy mua sắm xong trước khi bão tới."
      },
      "ne": {
        "q": "सन् 2001 मा 2channel को एउटा पोस्टबाट जन्मिएको, आँधी नजिकिँदा कुनै खाना खाने इन्टरनेट चलनको खाना के हो?",
        "choices": [
          "कोरोक्के (क्रोकेट)",
          "करी र भात",
          "ओनिगिरी (भातको डल्लो)",
          "रामेन"
        ],
        "explain": "आँधीको प्रत्यक्ष वर्णन गर्ने थ्रेडमा लेखिएको एउटा पोस्ट रमाइलो लागेर 'आँधी कोरोक्के' भन्ने चलन बन्यो। आँधी आइरहेको बेला बाहिर निस्कनु खतरनाक हुन्छ, त्यसैले किनमेल आँधी आउनुअघि नै सक्नुहोस्।"
      },
      "id": {
        "q": "Sebuah kebiasaan internet yang lahir dari postingan di 2channel tahun 2001 menyebut makanan tertentu dimakan saat topan mendekat. Apa makanannya?",
        "choices": [
          "Korokke (kroket)",
          "Nasi kari",
          "Onigiri (nasi kepal)",
          "Ramen"
        ],
        "explain": "Sebuah postingan di utas yang melaporkan topan secara langsung dianggap lucu dan menjadi kebiasaan 'kroket topan'. Keluar rumah saat topan datang itu berbahaya, jadi selesaikan belanja sebelum topan tiba."
      }
    }
  },
  {
    "id": "ncq-d-ehho-history",
    "type": "history",
    "ref": "tl-ehho-ehho",
    "q": "2025{年|ねん}2{月|がつ}ごろ、Xで「エッホエッホ」という{言葉|ことば}といっしょに{大|おお}きな{話題|わだい}になったのは、どんな{写真|しゃしん}ですか。",
    "choices": [
      "{草|くさ}の{上|うえ}を{走|はし}るメンフクロウのヒナ",
      "{雪|ゆき}の{上|うえ}を{歩|ある}くペンギンの{親子|おやこ}",
      "{木|き}に{登|のぼ}る{子|こ}ねこ",
      "{川|かわ}で{泳|およ}ぐ{子犬|こいぬ}"
    ],
    "explain": "もとの{写真|しゃしん}は、オランダの{写真家|しゃしんか}が2021{年|ねん}に{撮|と}ったもので、{著作権|ちょさくけん}は{写真家|しゃしんか}にあります。{写真|しゃしん}を{使|つか}うときは、{撮|と}った{人|ひと}の{権利|けんり}と{気持|きも}ちを{大切|たいせつ}にしましょう。",
    "meaning": {
      "en": {
        "q": "Around February 2025, what photo became a big topic on X together with the words 'Ehho Ehho'?",
        "choices": [
          "A barn owl chick running on the grass",
          "Penguin parent and chick walking on snow",
          "A kitten climbing a tree",
          "A puppy swimming in a river"
        ],
        "explain": "The original photo was taken in 2021 by a Dutch photographer, who holds the copyright. When you use a photo, respect the rights and feelings of the person who took it."
      },
      "zh": {
        "q": "2025年2月前后，在X上和“エッホエッホ”（嘿哟嘿哟）一起成为热门话题的是什么照片？",
        "choices": [
          "在草地上奔跑的仓鸮雏鸟",
          "在雪地上行走的企鹅亲子",
          "爬树的小猫",
          "在河里游泳的小狗"
        ],
        "explain": "原照片是一位荷兰摄影师在2021年拍摄的，著作权属于摄影师。使用照片时，请尊重拍摄者的权利和心情。"
      },
      "ko": {
        "q": "2025년 2월쯤 X에서 '엣호엣호(エッホエッホ)'라는 말과 함께 큰 화제가 된 것은 어떤 사진입니까?",
        "choices": [
          "풀 위를 달리는 원숭이올빼미 새끼",
          "눈 위를 걷는 펭귄 부모와 새끼",
          "나무에 오르는 아기 고양이",
          "강에서 헤엄치는 강아지"
        ],
        "explain": "원래 사진은 네덜란드 사진가가 2021년에 찍은 것으로, 저작권은 사진가에게 있습니다. 사진을 사용할 때는 찍은 사람의 권리와 마음을 소중히 하세요."
      },
      "vi": {
        "q": "Khoảng tháng 2 năm 2025, bức ảnh nào đã trở thành chủ đề nóng trên X cùng với cụm từ 'Ehho Ehho'?",
        "choices": [
          "Chim cú lợn con đang chạy trên bãi cỏ",
          "Chim cánh cụt bố mẹ và con đi trên tuyết",
          "Mèo con trèo cây",
          "Chó con bơi dưới sông"
        ],
        "explain": "Bức ảnh gốc do một nhiếp ảnh gia người Hà Lan chụp năm 2021, và bản quyền thuộc về nhiếp ảnh gia. Khi sử dụng ảnh, hãy tôn trọng quyền và cảm xúc của người chụp."
      },
      "ne": {
        "q": "सन् 2025 को फेब्रुअरीतिर X मा 'एहो एहो' भन्ने शब्दसँगै ठूलो चर्चामा आएको फोटो कस्तो थियो?",
        "choices": [
          "घाँसमाथि दौडिरहेको बार्न उल्लुको बच्चा",
          "हिउँमाथि हिँडिरहेका पेंगुइन आमाबाबु र बच्चा",
          "रुखमा चढिरहेको बिरालोको बच्चा",
          "खोलामा पौडिरहेको कुकुरको बच्चा"
        ],
        "explain": "मूल फोटो नेदरल्यान्ड्सका एक फोटोग्राफरले सन् 2021 मा खिचेका हुन्, र प्रतिलिपि अधिकार फोटोग्राफरसँग छ। फोटो प्रयोग गर्दा खिच्ने व्यक्तिको अधिकार र भावनाको सम्मान गर्नुहोस्।"
      },
      "id": {
        "q": "Sekitar Februari 2025, foto apa yang menjadi perbincangan besar di X bersama kata 'Ehho Ehho'?",
        "choices": [
          "Anak burung serak jawa (barn owl) berlari di atas rumput",
          "Induk dan anak penguin berjalan di atas salju",
          "Anak kucing memanjat pohon",
          "Anak anjing berenang di sungai"
        ],
        "explain": "Foto aslinya diambil pada 2021 oleh seorang fotografer Belanda, dan hak ciptanya milik fotografer tersebut. Saat memakai foto, hormati hak dan perasaan orang yang memotretnya."
      }
    }
  },
  {
    "id": "ncq-d-jinriki-history",
    "type": "history",
    "ref": "tl-jinriki-vocaloid",
    "q": "「{人力|じんりき}VOCALOID」とは、どんな{作品|さくひん}ですか。",
    "choices": [
      "{実在|じつざい}の{人|ひと}などの{声|こえ}を{手作業|てさぎょう}で{切|き}り{貼|は}りして、{別|べつ}の{歌|うた}を{歌|うた}わせる{作品|さくひん}",
      "{自分|じぶん}で{歌|うた}った{歌|うた}を、そのまま{録音|ろくおん}して{投稿|とうこう}する{作品|さくひん}",
      "{人|ひと}の{力|ちから}だけで{動|うご}くロボットを{作|つく}る{作品|さくひん}",
      "VOCALOIDの{曲|きょく}に{合|あ}わせて{踊|おど}る{作品|さくひん}"
    ],
    "explain": "2011{年|ねん}1{月|がつ}、{有名|ゆうめい}な{歌手|かしゅ}の{歌声|うたごえ}で{作|つく}られた{作品|さくひん}がニコニコ{動画|どうが}で{話題|わだい}になりました。{本人|ほんにん}の{許可|きょか}なく{声|こえ}を{使|つか}うと、{本人|ほんにん}をいやな{気持|きも}ちにさせたり、{権利|けんり}の{侵害|しんがい}になったりすることがあります。",
    "uncertain": "{人力|じんりき}VOCALOIDが{始|はじ}まった{年|とし}は{確認|かくにん}できませんでした。2011{年|ねん}より{前|まえ}から{作|つく}られていたと{言|い}われます。",
    "meaning": {
      "en": {
        "q": "What kind of work is a 'jinriki VOCALOID' (human-powered VOCALOID)?",
        "choices": [
          "A work that cuts and pastes a real person's voice by hand to make it sing a different song",
          "A work where you record yourself singing and post it as is",
          "A work that builds a robot powered only by human strength",
          "A work of dancing to a VOCALOID song"
        ],
        "explain": "In January 2011, a work made from a famous singer's voice became a topic on Niconico Douga. Using someone's voice without permission can upset the person and can infringe rights.",
        "uncertain": "The year jinriki VOCALOID began could not be confirmed. It is said such works were made before 2011."
      },
      "zh": {
        "q": "“人力VOCALOID”是什么样的作品？",
        "choices": [
          "用手工剪辑拼接真实人物等的声音，让其唱另一首歌的作品",
          "把自己唱的歌直接录下来上传的作品",
          "制作只靠人力驱动的机器人的作品",
          "配合VOCALOID歌曲跳舞的作品"
        ],
        "explain": "2011年1月，用一位著名歌手的歌声制作的作品在Niconico动画上引起话题。未经本人许可使用其声音，可能让本人感到不快，也可能构成侵权。",
        "uncertain": "无法确认人力VOCALOID开始于哪一年。据说在2011年以前就已经有人制作了。"
      },
      "ko": {
        "q": "'인력 VOCALOID(人力VOCALOID)'란 어떤 작품입니까?",
        "choices": [
          "실존 인물 등의 목소리를 손으로 잘라 붙여서 다른 노래를 부르게 하는 작품",
          "자기가 부른 노래를 그대로 녹음해서 올리는 작품",
          "사람의 힘만으로 움직이는 로봇을 만드는 작품",
          "VOCALOID 곡에 맞춰 춤추는 작품"
        ],
        "explain": "2011년 1월, 유명 가수의 노랫소리로 만든 작품이 니코니코 동화에서 화제가 되었습니다. 본인의 허락 없이 목소리를 쓰면 본인을 불쾌하게 하거나 권리 침해가 될 수 있습니다.",
        "uncertain": "인력 VOCALOID가 시작된 해는 확인할 수 없었습니다. 2011년 이전부터 만들어졌다고 합니다."
      },
      "vi": {
        "q": "'Jinriki VOCALOID' (VOCALOID thủ công) là loại tác phẩm như thế nào?",
        "choices": [
          "Tác phẩm cắt ghép thủ công giọng của người thật để khiến giọng đó hát một bài khác",
          "Tác phẩm tự mình hát rồi thu âm và đăng nguyên như vậy",
          "Tác phẩm chế tạo robot chỉ chạy bằng sức người",
          "Tác phẩm nhảy theo bài hát VOCALOID"
        ],
        "explain": "Tháng 1 năm 2011, một tác phẩm làm từ giọng hát của một ca sĩ nổi tiếng đã gây chú ý trên Niconico Douga. Dùng giọng của người khác mà không xin phép có thể khiến họ khó chịu và có thể xâm phạm quyền.",
        "uncertain": "Không xác nhận được năm jinriki VOCALOID bắt đầu. Người ta nói rằng những tác phẩm như vậy đã được làm từ trước năm 2011."
      },
      "ne": {
        "q": "'जिन्रिकि VOCALOID' (मानव-निर्मित VOCALOID) कस्तो रचना हो?",
        "choices": [
          "वास्तविक व्यक्ति आदिको आवाज हातैले काटेर जोडी अर्को गीत गाउन लगाउने रचना",
          "आफैंले गाएको गीत जस्ताको तस्तै रेकर्ड गरेर पोस्ट गर्ने रचना",
          "मानिसको बलले मात्र चल्ने रोबोट बनाउने रचना",
          "VOCALOID गीतमा नाच्ने रचना"
        ],
        "explain": "सन् 2011 को जनवरीमा एक प्रसिद्ध गायकको स्वरबाट बनाइएको रचना निकोनिको डोगामा चर्चामा आयो। व्यक्तिको अनुमति बिना उसको आवाज प्रयोग गर्दा उसलाई नराम्रो लाग्न सक्छ र अधिकार उल्लङ्घन पनि हुन सक्छ।",
        "uncertain": "जिन्रिकि VOCALOID कुन वर्ष सुरु भयो भनेर पुष्टि गर्न सकिएन। सन् 2011 भन्दा अघिदेखि नै बनाइन्थ्यो भनिन्छ।"
      },
      "id": {
        "q": "Karya seperti apa 'jinriki VOCALOID' (VOCALOID tenaga manusia)?",
        "choices": [
          "Karya yang memotong dan menyambung suara orang sungguhan secara manual agar menyanyikan lagu lain",
          "Karya merekam nyanyian sendiri lalu mengunggahnya apa adanya",
          "Karya membuat robot yang bergerak hanya dengan tenaga manusia",
          "Karya menari mengikuti lagu VOCALOID"
        ],
        "explain": "Pada Januari 2011, sebuah karya yang dibuat dari suara penyanyi terkenal menjadi perbincangan di Niconico Douga. Memakai suara seseorang tanpa izin bisa membuatnya tidak nyaman dan bisa melanggar hak.",
        "uncertain": "Tahun dimulainya jinriki VOCALOID tidak dapat dipastikan. Konon karya seperti ini sudah dibuat sebelum 2011."
      }
    }
  },
  {
    "id": "ncq-d-shio-taio-history",
    "type": "history",
    "ref": "net-shio-taio",
    "q": "2014{年|ねん}の{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}の{候補|こうほ}に{選|えら}ばれた、{人|ひと}に{冷|つめ}たく、そっけなく{接|せっ}することを{表|あらわ}す{言葉|ことば}はどれですか。",
    "choices": [
      "{塩対応|しおたいおう}",
      "{神対応|かみたいおう}",
      "{神|かみ}ゲー",
      "{誰得|だれとく}"
    ],
    "explain": "「{塩対応|しおたいおう}」は、アイドルのファンへの{態度|たいど}を{表|あらわ}すことばとして{話題|わだい}になりました。{反対|はんたい}の{意味|いみ}は「{神対応|かみたいおう}」です。{本人|ほんにん}に「{塩対応|しおたいおう}だね」と{言|い}うと、{悪口|わるぐち}のように{聞|き}こえて{傷|きず}つけることがあります。",
    "meaning": {
      "en": {
        "q": "Which word, nominated for the 2014 Buzzword of the Year award in Japan, describes treating people coldly and curtly?",
        "choices": [
          "Shio-taiō ('salty' treatment)",
          "Kami-taiō ('godly' treatment)",
          "Kami-gē ('godly' game)",
          "Daretoku ('who benefits?')"
        ],
        "explain": "'Shio-taiō' became a topic as a word describing idols' attitudes toward fans. Its opposite is 'kami-taiō'. Telling someone 'you're so shio-taiō' can sound like an insult and hurt them."
      },
      "zh": {
        "q": "入围2014年“新语·流行语大奖”候选、表示对人冷淡敷衍的词是哪一个？",
        "choices": [
          "塩対応（冷淡应对）",
          "神対応（超暖心应对）",
          "神ゲー（神作游戏）",
          "誰得（谁会受益？）"
        ],
        "explain": "“塩対応”作为形容偶像对粉丝态度的词语而成为话题。它的反义词是“神対応”。当面对别人说“你好冷淡（塩対応）”，听起来像是说坏话，可能会伤害对方。"
      },
      "ko": {
        "q": "2014년 '신어·유행어 대상' 후보에 오른, 사람을 차갑고 무뚝뚝하게 대하는 것을 나타내는 말은 어느 것입니까?",
        "choices": [
          "시오타이오(塩対応, 소금 대응)",
          "가미타이오(神対応, 신 대응)",
          "가미게(神ゲー, 신 게임)",
          "다레토쿠(誰得, 누가 이득?)"
        ],
        "explain": "'시오타이오'는 아이돌이 팬을 대하는 태도를 나타내는 말로 화제가 되었습니다. 반대말은 '가미타이오'입니다. 본인에게 '시오타이오네'라고 말하면 험담처럼 들려 상처를 줄 수 있습니다."
      },
      "vi": {
        "q": "Từ nào được đề cử giải 'Từ mới - Từ thịnh hành' năm 2014 tại Nhật, chỉ việc đối xử với người khác lạnh nhạt, hờ hững?",
        "choices": [
          "Shio-taiō (đối xử 'mặn')",
          "Kami-taiō (đối xử 'thần thánh')",
          "Kami-gē (trò chơi 'thần thánh')",
          "Daretoku ('ai được lợi?')"
        ],
        "explain": "'Shio-taiō' trở thành chủ đề bàn tán như một từ miêu tả thái độ của thần tượng với người hâm mộ. Từ trái nghĩa là 'kami-taiō'. Nói thẳng với ai đó 'cậu shio-taiō quá' có thể nghe như lời nói xấu và làm họ tổn thương."
      },
      "ne": {
        "q": "सन् 2014 को जापानको 'नयाँ शब्द तथा लोकप्रिय शब्द पुरस्कार' का लागि मनोनीत, मानिससँग चिसो र रूखो व्यवहार गर्नुलाई जनाउने शब्द कुन हो?",
        "choices": [
          "शिओ-ताइओ ('नुनिलो' व्यवहार)",
          "कामि-ताइओ ('देवतुल्य' व्यवहार)",
          "कामि-गे ('देवतुल्य' गेम)",
          "दारेतोकु ('कसलाई फाइदा?')"
        ],
        "explain": "'शिओ-ताइओ' आइडलले फ्यानहरूसँग गर्ने व्यवहार जनाउने शब्दका रूपमा चर्चामा आयो। यसको उल्टो 'कामि-ताइओ' हो। कसैलाई सिधै 'तिमी त शिओ-ताइओ' भन्दा गाली जस्तो सुनिएर चोट पुग्न सक्छ।"
      },
      "id": {
        "q": "Kata mana, yang dinominasikan untuk penghargaan Kata Baru dan Kata Populer 2014 di Jepang, menggambarkan sikap dingin dan ketus kepada orang lain?",
        "choices": [
          "Shio-taiō (layanan 'asin')",
          "Kami-taiō (layanan 'dewa')",
          "Kami-gē (game 'dewa')",
          "Daretoku ('siapa yang untung?')"
        ],
        "explain": "'Shio-taiō' menjadi perbincangan sebagai kata untuk sikap idola terhadap penggemar. Lawan katanya adalah 'kami-taiō'. Mengatakan langsung 'kamu shio-taiō banget' bisa terdengar seperti ejekan dan menyakiti orang itu."
      }
    }
  }
]);
