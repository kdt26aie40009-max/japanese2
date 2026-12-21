/**
 * 番外編「日本のネット文化」年表のデータ。
 *
 * 1項目の形：
 *   id        'tl-' で始まる小文字英数字とハイフン。公開後は固定し、削除後も再利用しない
 *   category  platform / meme / flash / mad / video  / vocaloid / touhou / imas / gamejikkyo / utattemita / odottemita / safety / vtuber / sns
 *   article   解説記事（data/net-culture.js）の id。title・body を省くと記事の題名・説明・訳・出典を引き継ぐ
 *   origin    発祥年（最初に現れた年）。記事を引き継ぐ項目で省くと記事の period.from
 *   peak      流行年 { from, to }（to: null は現在まで）。出典で確認できないときは null（「確認中」と表示）
 *   event     true の項目は一度きりの出来事（発祥・流行ではなく「出来事 ○年」と表示）
 *   originNote 発祥年に諸説あるときの注記
 *   rights    著作権・権利の注意 / caution  閲覧上の注意
 *   sources   [{ title, url }]（https のみ） / checkedOn  出典を確認した日
 *   meaning   en/zh/ko/vi/ne/id ごとの title・body・originNote・rights・caution の訳
 *
 * 年は 2026-12-20 に出典で確認できたものだけを書いた。流行年は新語・流行語大賞、JC・JK流行語大賞、
 * 報道での利用者数・再生数などの記述にもとづく目安。作品の動画・音楽・画像・歌詞はのせない。
 */
IJC.registerData('netCultureTimeline', [
  // ---------- 掲示板・サイト ----------
  { id: 'tl-pasokon-tsushin', category: 'platform', article: 'net-pasokon-tsushin', peak: null },
  { id: 'tl-imode', category: 'platform', article: 'net-imode', peak: null },
  { id: 'tl-2channel', category: 'platform', article: 'net-2channel', peak: null },

  // ---------- 動画・配信 ----------
  {
    id: 'tl-nicovideo', category: 'video', article: 'net-danmaku', origin: 2006, peak: { from: 2007, to: 2007 },
    title: 'ニコニコ{動画|どうが}',
    body: '{動画|どうが}の{上|うえ}にコメントが{流|なが}れる{動画|どうが}サイトです。2006{年|ねん}12{月|がつ}に{実験|じっけん}サービスとして{始|はじ}まり、2007{年|ねん}11{月|がつ}には{登録|とうろく}IDが400{万|まん}を{超|こ}えました。ボカロ、{歌|うた}ってみた、{踊|おど}ってみたなどが{広|ひろ}がる{場所|ばしょ}になりました。',
    sources: [
      { title: 'INTERNET Watch「動画上にコメントが載せられる「ニコニコ動画」、ニワンゴがベータテスト」（2007-01-15）', url: 'https://internet.watch.impress.co.jp/cda/news/2007/01/15/14460.html' },
      { title: 'INTERNET Watch「「ニコニコ動画」が1周年、トップページリニューアル実施」（2007-12-12）', url: 'https://internet.watch.impress.co.jp/cda/news/2007/12/12/17851.html' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Niconico Douga', body: 'A video site where viewers\' comments scroll across the video. It started as a trial service in December 2006, and by November 2007 it had more than 4 million registered IDs. It became the place where Vocaloid songs, utattemita and odottemita spread.' },
      zh: { title: 'NICONICO动画', body: '评论会在视频画面上飘过的视频网站。2006年12月作为实验服务开始，2007年11月注册ID超过400万。它成了VOCALOID、翻唱、翻跳等文化传播的地方。' },
      ko: { title: '니코니코 동화', body: '동영상 위로 댓글이 흘러가는 동영상 사이트입니다. 2006년 12월에 실험 서비스로 시작했고, 2007년 11월에는 등록 ID가 400만을 넘었습니다. 보컬로이드, 우탓테미타, 오돗테미타 등이 퍼지는 곳이 되었습니다.' },
      vi: { title: 'Niconico Douga', body: 'Trang video nơi bình luận chạy ngang trên màn hình video. Trang bắt đầu dưới dạng dịch vụ thử nghiệm vào tháng 12 năm 2006, và đến tháng 11 năm 2007 đã có hơn 4 triệu ID đăng ký. Đây trở thành nơi lan truyền Vocaloid, utattemita và odottemita.' },
      ne: { title: 'निकोनिको दोउगा', body: 'भिडियोमाथि टिप्पणीहरू बगेर देखिने भिडियो साइट हो। सन् २००६ डिसेम्बरमा परीक्षण सेवाका रूपमा सुरु भयो, र सन् २००७ नोभेम्बरमा दर्ता भएका ID ४० लाख नाघे। भोकालोइड, उतात्तेमिता, ओदोत्तेमिता आदि फैलिने ठाउँ बन्यो।' },
      id: { title: 'Niconico Douga', body: 'Situs video tempat komentar penonton mengalir di atas video. Situs ini dimulai sebagai layanan uji coba pada Desember 2006, dan pada November 2007 ID terdaftarnya melebihi 4 juta. Situs ini menjadi tempat menyebarnya Vocaloid, utattemita, dan odottemita.' }
    }
  },
  { id: 'tl-danmaku', category: 'video', article: 'net-danmaku', peak: null },
  { id: 'tl-kirinuki', category: 'video', article: 'net-kirinuki', peak: null },

  // ---------- ネットミーム ----------
  { id: 'tl-orz', category: 'meme', article: 'net-orz', peak: null },
  { id: 'tl-nurupo', category: 'meme', article: 'net-nurupo', peak: null },
  {
    id: 'tl-densha-otoko', category: 'meme', article: 'net-densha-otoko', peak: { from: 2004, to: 2005 },
    sources: [
      { title: 'INTERNET Watch「1月25日：ネット掲示板から生まれた物語が書籍化された日」', url: 'https://internet.watch.impress.co.jp/docs/imreboot/today/1100864.html' },
      { title: '映画.com「電車男：作品情報」（劇場公開日 2005年6月4日）', url: 'https://eiga.com/movie/41347/' },
      { title: 'INTERNET Watch「2005年流行語大賞に「のまネコ」「萌え○○」など60語がノミネート」（2005-11-14）', url: 'https://internet.watch.impress.co.jp/cda/news/2005/11/14/9839.html' }
    ],
    checkedOn: '2026-12-20'
  },
  {
    id: 'tl-nomaneko', category: 'meme', event: true, origin: 2005,
    title: 'のまネコ{問題|もんだい}',
    body: '2005{年|ねん}、ネットで{広|ひろ}まった{動画|どうが}のキャラクターを{基|もと}にしたグッズが{発売|はつばい}されました。{掲示板|けいじばん}のAA（アスキーアート）に{似|に}ていると{批判|ひはん}が{集|あつ}まり、{販売|はんばい}の{一部|いちぶ}{中止|ちゅうし}と{商標|しょうひょう}{出願|しゅつがん}の{取|と}り{下|さ}げになりました。',
    rights: 'みんなで{育|そだ}てたネットのキャラクターを、{会社|かいしゃ}が{独占|どくせん}して{商品|しょうひん}にしてよいのかが{問題|もんだい}になった{例|れい}です。',
    sources: [
      { title: 'ITmedia NEWS「「のまネコ」は「モナー」？ネットで騒動に」（2005-09-09）', url: 'https://www.itmedia.co.jp/news/articles/0509/09/news088.html' },
      { title: 'INTERNET Watch「「のまネコ」グッズのロイヤリティは受け取らない～エイベックスが方針」（2005-10-13）', url: 'https://internet.watch.impress.co.jp/cda/news/2005/10/13/9462.html' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'The Nomaneko controversy', body: 'In 2005, goods were released based on a character from a video that had spread online. People criticized it for looking like an ASCII-art character from a message board, and part of the sales were stopped and the trademark application was withdrawn.', rights: 'An example of the question of whether a company may take a character that many people grew together online and sell it as its own product.' },
      zh: { title: '“NOMANEKO”事件', body: '2005年，以网上流行视频中的角色为原型的周边商品开始销售。因为与论坛上的AA（ASCII艺术）角色相似而遭到批评，部分商品停止销售，商标申请也被撤回。', rights: '这是一个关于公司能否把大家在网上共同培育的角色独占为商品的争议实例。' },
      ko: { title: '노마네코 문제', body: '2005년, 인터넷에서 퍼진 동영상의 캐릭터를 바탕으로 한 굿즈가 발매되었습니다. 게시판의 AA(아스키 아트)와 닮았다는 비판이 모여 일부 판매가 중지되고 상표 출원도 취하되었습니다.', rights: '모두가 인터넷에서 함께 키운 캐릭터를 회사가 독점해서 상품으로 만들어도 되는지가 문제가 된 사례입니다.' },
      vi: { title: 'Vụ việc Nomaneko', body: 'Năm 2005, hàng hóa dựa trên nhân vật trong một video lan truyền trên mạng được bán ra. Do bị chỉ trích là giống nhân vật AA (tranh ký tự ASCII) trên diễn đàn, một phần việc bán hàng bị dừng và đơn đăng ký nhãn hiệu bị rút lại.', rights: 'Đây là ví dụ về câu hỏi liệu một công ty có được độc quyền biến nhân vật mà mọi người cùng nuôi dưỡng trên mạng thành sản phẩm hay không.' },
      ne: { title: 'नोमानेको विवाद', body: 'सन् २००५ मा इन्टरनेटमा फैलिएको भिडियोको पात्रमा आधारित सामान बिक्रीमा आयो। बुलेटिन बोर्डको AA (अक्षरले बनाइएको चित्र) पात्रसँग मिल्दोजुल्दो भनेर आलोचना भयो, र केही बिक्री रोकियो तथा ट्रेडमार्कको आवेदन फिर्ता लिइयो।', rights: 'धेरै मानिसले इन्टरनेटमा मिलेर हुर्काएको पात्रलाई कम्पनीले एकलौटी रूपमा सामान बनाउन मिल्छ कि मिल्दैन भन्ने प्रश्न उठेको उदाहरण हो।' },
      id: { title: 'Kasus Nomaneko', body: 'Pada 2005, barang dagangan berdasarkan karakter dari video yang menyebar di internet mulai dijual. Karena dikritik mirip karakter AA (seni ASCII) di papan buletin, sebagian penjualan dihentikan dan permohonan merek dagangnya ditarik.', rights: 'Contoh perdebatan apakah perusahaan boleh memonopoli karakter yang dibesarkan bersama di internet untuk dijadikan produk.' }
    }
  },
  {
    id: 'tl-yukkuri', category: 'meme', origin: 2008, peak: null,
    originNote: '{始|はじ}まった{年|とし}には{諸説|しょせつ}あります（2008{年|ねん}ごろとする{説明|せつめい}が{多|おお}い）。',
    title: '「ゆっくり」と{合成|ごうせい}{音声|おんせい}の{解説|かいせつ}{動画|どうが}',
    body: '{掲示板|けいじばん}のAA（アスキーアート）から{生|う}まれたキャラクターです。{合成|ごうせい}{音声|おんせい}で{話|はな}す「ゆっくり{実況|じっきょう}」「ゆっくり{解説|かいせつ}」の{動画|どうが}として{広|ひろ}まりました。',
    rights: '2022{年|ねん}に「ゆっくり{茶番劇|ちゃばんげき}」という{言葉|ことば}が{第三者|だいさんしゃ}に{商標|しょうひょう}{登録|とうろく}され、{騒|さわ}ぎになりました。みんなが{使|つか}う{言葉|ことば}と{商標|しょうひょう}の{関係|かんけい}を{考|かんが}える{例|れい}です。',
    sources: [
      { title: 'ITmedia NEWS「商標登録で話題の「ゆっくり」ってそもそも何？浸透の経緯をゆっくり振り返る」（2022-05-17）', url: 'https://www.itmedia.co.jp/news/article/2205/17/1220517121/' },
      { title: 'GAME Watch「渦中の商標「ゆっくり茶番劇」、ドワンゴによる見解が発表」（2022-05-20）', url: 'https://game.watch.impress.co.jp/docs/news/1410892.html' },
      { title: 'ニコニコ大百科「ゆっくりしていってね!!!」（ファンが編集する百科。始まった年の説明に使用）', url: 'https://dic.nicovideo.jp/a/%E3%82%86%E3%81%A3%E3%81%8F%E3%82%8A%E3%81%97%E3%81%A6%E3%81%84%E3%81%A3%E3%81%A6%E3%81%AD!!!' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: '"Yukkuri" and synthetic-voice commentary videos', body: 'A character born from ASCII art (AA) on a message board. It spread through "yukkuri" gameplay and explanation videos in which a synthetic voice does the talking.', originNote: 'Accounts of when it began differ (many say around 2008).', rights: 'In 2022, the phrase "yukkuri chabangeki" was registered as a trademark by a third party, which caused an uproar. It is an example for thinking about words everyone uses and trademarks.' },
      zh: { title: '“油库里”与合成语音解说视频', body: '由论坛上的AA（ASCII艺术）诞生的角色。以合成语音讲话的“油库里实况”“油库里解说”视频而广为流传。', originNote: '关于起始年份有多种说法（多数说法为2008年前后）。', rights: '2022年，“油库里茶番剧”一词被第三方注册为商标，引起风波。这是思考大家共用的词语与商标关系的实例。' },
      ko: { title: '"육쿠리"와 합성 음성 해설 동영상', body: '게시판의 AA(아스키 아트)에서 태어난 캐릭터입니다. 합성 음성으로 말하는 "육쿠리 실황", "육쿠리 해설" 동영상으로 퍼졌습니다.', originNote: '시작된 해에는 여러 설이 있습니다(2008년 무렵이라는 설명이 많음).', rights: '2022년에 "육쿠리 차반극"이라는 말이 제삼자에게 상표 등록되어 소동이 일어났습니다. 모두가 쓰는 말과 상표의 관계를 생각해 볼 수 있는 사례입니다.' },
      vi: { title: '"Yukkuri" và video giải thích bằng giọng nói tổng hợp', body: 'Nhân vật ra đời từ AA (tranh ký tự ASCII) trên diễn đàn. Nhân vật này lan rộng qua các video "yukkuri jikkyō" (bình luận chơi game) và "yukkuri kaisetsu" (giải thích) dùng giọng nói tổng hợp.', originNote: 'Có nhiều thuyết về năm bắt đầu (nhiều nguồn nói khoảng năm 2008).', rights: 'Năm 2022, cụm từ "yukkuri chabangeki" bị bên thứ ba đăng ký nhãn hiệu, gây ra tranh cãi. Đây là ví dụ để suy nghĩ về quan hệ giữa từ ngữ mọi người cùng dùng và nhãn hiệu.' },
      ne: { title: '"युक्कुरी" र कृत्रिम आवाजका व्याख्या भिडियो', body: 'बुलेटिन बोर्डको AA (अक्षरले बनाइएको चित्र) बाट जन्मिएको पात्र हो। कृत्रिम आवाजले बोल्ने "युक्कुरी जिक्क्यो" र "युक्कुरी काइसेत्सु" भिडियोमार्फत फैलियो।', originNote: 'सुरु भएको वर्षबारे विभिन्न मत छन् (धेरैले सन् २००८ तिर भन्छन्)।', rights: 'सन् २०२२ मा "युक्कुरी चाबानगेकी" भन्ने शब्द तेस्रो पक्षले ट्रेडमार्कमा दर्ता गरेपछि विवाद भयो। सबैले प्रयोग गर्ने शब्द र ट्रेडमार्कको सम्बन्धबारे सोच्ने उदाहरण हो।' },
      id: { title: '"Yukkuri" dan video penjelasan bersuara sintetis', body: 'Karakter yang lahir dari AA (seni ASCII) di papan buletin. Karakter ini menyebar lewat video "yukkuri jikkyō" (komentar main game) dan "yukkuri kaisetsu" (penjelasan) yang memakai suara sintetis.', originNote: 'Ada beberapa pendapat tentang tahun mulainya (banyak yang menyebut sekitar 2008).', rights: 'Pada 2022, frasa "yukkuri chabangeki" didaftarkan sebagai merek dagang oleh pihak ketiga dan menimbulkan kehebohan. Ini contoh untuk memikirkan hubungan kata yang dipakai semua orang dengan merek dagang.' }
    }
  },
  {
    id: 'tl-ppap', category: 'meme', origin: 2016, peak: { from: 2016, to: 2016 },
    title: 'PPAP（ピコ{太郎|たろう}）',
    body: '2016{年|ねん}8{月|がつ}にYouTubeに{投稿|とうこう}された{約|やく}1{分|ぷん}の{歌|うた}の{動画|どうが}です。9{月|がつ}に{海外|かいがい}の{有名|ゆうめい}な{歌手|かしゅ}が{紹介|しょうかい}して{世界中|せかいじゅう}に{広|ひろ}まり、アメリカのヒットチャートにも{入|はい}りました。',
    sources: [{ title: 'J-CASTニュース「ピコ太郎が「世界ヒット」を分析「後から気づいたんですけど、歌詞が英語...」」（2016-10-28）', url: 'https://www.j-cast.com/2016/10/28282089.html' }],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'PPAP (Pikotaro)', body: 'A song video of about one minute posted on YouTube in August 2016. In September a famous overseas singer shared it, it spread around the world, and it even entered the US hit chart.' },
      zh: { title: 'PPAP（PIKO太郎）', body: '2016年8月上传到YouTube的约1分钟的歌曲视频。9月经海外知名歌手介绍后风靡全球，还进入了美国的流行榜单。' },
      ko: { title: 'PPAP(피코타로)', body: '2016년 8월에 유튜브에 올라온 약 1분짜리 노래 동영상입니다. 9월에 해외의 유명 가수가 소개하면서 전 세계로 퍼졌고, 미국 히트 차트에도 들어갔습니다.' },
      vi: { title: 'PPAP (Pikotaro)', body: 'Video bài hát dài khoảng 1 phút được đăng lên YouTube vào tháng 8 năm 2016. Tháng 9, một ca sĩ nổi tiếng nước ngoài giới thiệu nó, video lan ra khắp thế giới và còn lọt vào bảng xếp hạng ở Mỹ.' },
      ne: { title: 'PPAP (पिकोतारो)', body: 'सन् २०१६ अगस्टमा YouTube मा राखिएको करिब १ मिनेटको गीतको भिडियो हो। सेप्टेम्बरमा विदेशका एक प्रसिद्ध गायकले परिचय गराएपछि संसारभर फैलियो, र अमेरिकाको हिट चार्टमा पनि पर्‍यो।' },
      id: { title: 'PPAP (Pikotaro)', body: 'Video lagu berdurasi sekitar 1 menit yang diunggah ke YouTube pada Agustus 2016. Pada September, seorang penyanyi terkenal luar negeri membagikannya sehingga menyebar ke seluruh dunia dan bahkan masuk tangga lagu Amerika.' }
    }
  },
  // ---------- Flash ----------
  {
    id: 'tl-flash', category: 'flash', origin: 2002, peak: { from: 2002, to: 2005 },
    originNote: '{個人|こじん}のFlash{作品|さくひん}は2000{年代|ねんだい}のはじめから{作|つく}られていました。ここでは、{掲示板|けいじばん}にFlash{専用|せんよう}の{板|いた}ができた2002{年|ねん}を{目安|めやす}にしています。',
    title: 'Flash（フラッシュ）{作品|さくひん}の{流行|りゅうこう}',
    body: 'Flashというソフトで{作|つく}った{短|みじか}いアニメや{動|うご}く{作品|さくひん}が、{個人|こじん}の{手|て}で{多|おお}く{作|つく}られました。{掲示板|けいじばん}のAAなどを{題材|だいざい}にした{作品|さくひん}が{人気|にんき}で、2000{年代|ねんだい}{前半|ぜんはん}は「Flash{黄金期|おうごんき}」と{呼|よ}ばれます。',
    rights: '{当時|とうじ}の{作品|さくひん}には、{音楽|おんがく}や{他|た}の{作品|さくひん}を{許可|きょか}なく{使|つか}ったものもありました。この{年表|ねんぴょう}では{作品|さくひん}そのものはのせません。',
    sources: [
      { title: 'ねとらぼ「「Flash終了」までの20年とはなんだったのか？ネット文化からアニメへ至るFlashの歴史を振り返る」（2017-08-01）', url: 'https://nlab.itmedia.co.jp/cont/articles/3269746/' },
      { title: 'ねとらぼ「【座談会】Flash、今までありがとう――あのころ、僕らが夢中になった「Flashの時代」を振り返る（前編）」（2020-12-27）', url: 'https://nlab.itmedia.co.jp/cont/articles/3313850/' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'The Flash animation boom', body: 'Many short animations and moving works were made by individuals with software called Flash. Works based on things like message-board ASCII art were popular, and the early 2000s are called the "golden age of Flash".', originNote: 'Individuals made Flash works from the beginning of the 2000s. Here, 2002, the year a message-board section just for Flash opened, is used as a guide.', rights: 'Some works of that time used music or other works without permission. This timeline does not include the works themselves.' },
      zh: { title: 'Flash动画的流行', body: '许多人用名为Flash的软件个人制作短动画和动态作品。以论坛AA等为题材的作品很受欢迎，2000年代前半被称为“Flash黄金期”。', originNote: '个人Flash作品从2000年代初就已出现。这里以论坛开设Flash专门版块的2002年为大致标准。', rights: '当时的一些作品未经许可使用了音乐或其他作品。本年表不收录作品本身。' },
      ko: { title: '플래시 작품의 유행', body: '플래시라는 소프트웨어로 만든 짧은 애니메이션과 움직이는 작품이 개인들에 의해 많이 만들어졌습니다. 게시판의 AA 등을 소재로 한 작품이 인기를 끌었고, 2000년대 전반은 "플래시 황금기"라고 불립니다.', originNote: '개인의 플래시 작품은 2000년대 초부터 만들어졌습니다. 여기서는 게시판에 플래시 전용 게시판이 생긴 2002년을 기준으로 삼았습니다.', rights: '당시 작품 중에는 음악이나 다른 작품을 허락 없이 사용한 것도 있었습니다. 이 연표에는 작품 자체를 싣지 않습니다.' },
      vi: { title: 'Trào lưu tác phẩm Flash', body: 'Nhiều hoạt hình ngắn và tác phẩm chuyển động được các cá nhân làm bằng phần mềm Flash. Các tác phẩm lấy đề tài từ AA trên diễn đàn rất được yêu thích, và nửa đầu thập niên 2000 được gọi là "thời hoàng kim của Flash".', originNote: 'Các tác phẩm Flash cá nhân đã được làm từ đầu thập niên 2000. Ở đây lấy năm 2002, năm diễn đàn mở mục riêng cho Flash, làm mốc.', rights: 'Một số tác phẩm thời đó đã dùng nhạc hoặc tác phẩm khác mà không xin phép. Niên biểu này không đăng chính các tác phẩm.' },
      ne: { title: 'फ्ल्यास कृतिहरूको लोकप्रियता', body: 'फ्ल्यास नामको सफ्टवेयरले बनाइएका छोटा एनिमेसन र चल्ने कृतिहरू व्यक्तिहरूले धेरै बनाए। बुलेटिन बोर्डका AA आदिलाई विषय बनाएका कृतिहरू लोकप्रिय थिए, र २००० को दशकको पूर्वार्धलाई "फ्ल्यासको स्वर्णयुग" भनिन्छ।', originNote: 'व्यक्तिगत फ्ल्यास कृतिहरू २००० को दशकको सुरुदेखि बनिँदै थिए। यहाँ बुलेटिन बोर्डमा फ्ल्यासका लागि छुट्टै खण्ड खुलेको सन् २००२ लाई आधार मानिएको छ।', rights: 'त्यस बेलाका केही कृतिमा संगीत वा अरू कृति अनुमति बिना प्रयोग गरिएका थिए। यो समयरेखामा कृतिहरू आफैं राखिएका छैनन्।' },
      id: { title: 'Tren karya Flash', body: 'Banyak animasi pendek dan karya bergerak dibuat oleh perorangan dengan perangkat lunak bernama Flash. Karya yang mengangkat AA papan buletin dan sebagainya sangat populer, dan paruh pertama tahun 2000-an disebut "masa keemasan Flash".', originNote: 'Karya Flash perorangan sudah dibuat sejak awal tahun 2000-an. Di sini tahun 2002, saat papan buletin membuka bagian khusus Flash, dipakai sebagai patokan.', rights: 'Sebagian karya pada masa itu memakai musik atau karya lain tanpa izin. Lini masa ini tidak memuat karyanya.' }
    }
  },
  {
    id: 'tl-flash-eol', category: 'flash', event: true, origin: 2020,
    title: 'Flash Playerのサポート{終了|しゅうりょう}',
    body: '2020{年|ねん}12{月|がつ}31{日|にち}にAdobeがFlash Playerのサポートを{終|お}えました。2021{年|ねん}1{月|がつ}からはFlashの{作品|さくひん}がふつうのブラウザーで{動|うご}かなくなり、{当時|とうじ}の{作品|さくひん}をどう{残|のこ}すかが{話題|わだい}になりました。',
    sources: [
      { title: 'Adobe "Adobe Flash Player EOL General Information Page"', url: 'https://www.adobe.com/products/flashplayer/end-of-life.html' },
      { title: 'ねとらぼ「【座談会】Flash、今までありがとう――あのころ、僕らが夢中になった「Flashの時代」を振り返る（前編）」（2020-12-27）', url: 'https://nlab.itmedia.co.jp/cont/articles/3313850/' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'End of support for Flash Player', body: 'Adobe ended support for Flash Player on December 31, 2020. From January 2021, Flash works stopped running in ordinary browsers, and how to preserve the works of that time became a topic of discussion.' },
      zh: { title: 'Flash Player停止支持', body: 'Adobe于2020年12月31日停止了对Flash Player的支持。从2021年1月起，Flash作品无法在普通浏览器中运行，如何保存当时的作品成了话题。' },
      ko: { title: '플래시 플레이어 지원 종료', body: '2020년 12월 31일에 어도비가 플래시 플레이어 지원을 끝냈습니다. 2021년 1월부터 플래시 작품이 일반 브라우저에서 작동하지 않게 되어, 당시 작품을 어떻게 남길지가 화제가 되었습니다.' },
      vi: { title: 'Ngừng hỗ trợ Flash Player', body: 'Ngày 31 tháng 12 năm 2020, Adobe ngừng hỗ trợ Flash Player. Từ tháng 1 năm 2021, các tác phẩm Flash không còn chạy được trên trình duyệt thông thường, và việc lưu giữ các tác phẩm thời đó trở thành chủ đề được bàn luận.' },
      ne: { title: 'फ्ल्यास प्लेयरको सहयोग अन्त्य', body: 'सन् २०२० डिसेम्बर ३१ मा Adobe ले फ्ल्यास प्लेयरको सहयोग अन्त्य गर्‍यो। सन् २०२१ जनवरीदेखि फ्ल्यास कृतिहरू साधारण ब्राउजरमा चल्न छाडे, र त्यस बेलाका कृतिहरू कसरी जोगाउने भन्ने चर्चाको विषय बन्यो।' },
      id: { title: 'Berakhirnya dukungan Flash Player', body: 'Adobe mengakhiri dukungan Flash Player pada 31 Desember 2020. Sejak Januari 2021, karya Flash tidak bisa lagi berjalan di peramban biasa, dan cara melestarikan karya-karya masa itu menjadi bahan pembicaraan.' }
    }
  },

  // ---------- MAD動画 ----------
  {
    id: 'tl-mad', category: 'mad', article: 'net-mad', event: true, origin: 2008,
    originNote: 'MADの{始|はじ}まりには{諸説|しょせつ}があり、{年|とし}は{確認中|かくにんちゅう}です。ここでは、{動画|どうが}サイトでMADと{著作権|ちょさくけん}が{議論|ぎろん}された2008{年|ねん}の{記事|きじ}を{目安|めやす}にしています。',
    title: 'MAD{動画|どうが}と{著作権|ちょさくけん}の{議論|ぎろん}',
    body: 'MAD{動画|どうが}は、アニメや{映像|えいぞう}、{音楽|おんがく}を{編集|へんしゅう}・{加工|かこう}して{作|つく}る{動画|どうが}です。{動画|どうが}サイトで{多|おお}く{投稿|とうこう}されるようになり、2008{年|ねん}には{権利者|けんりしゃ}が{認|みと}める「{公認|こうにん}MAD」の{可能性|かのうせい}も{議論|ぎろん}されました。',
    rights: 'MADの{多|おお}くは{権利者|けんりしゃ}の{許可|きょか}を{得|え}ずに{素材|そざい}を{使|つか}っていて、{著作権|ちょさくけん}の{侵害|しんがい}になることがあります。{作|つく}る{前|まえ}に、{素材|そざい}の{利用|りよう}{条件|じょうけん}を{確|たし}かめましょう。',
    sources: [
      { title: 'コトバンク「マッド動画」（デジタル大辞泉）', url: 'https://kotobank.jp/word/%E3%81%BE%E3%81%A4%E3%81%A9%E5%8B%95%E7%94%BB-2877040' },
      { title: 'ITmedia NEWS「"公認MAD"は流行るのか 2次創作のこれから：座談会 UGCの可能性を考える（後編）」（2008-07-22）', url: 'https://www.itmedia.co.jp/news/article/0807/22/1080722031/' },
      { title: 'みずほ中央法律事務所「パロディー・替え歌・DJ-MIX・MADビデオ×著作権｜翻案権・同一性保持権」', url: 'https://www.mc-law.jp/kigyohomu/4997' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'MAD videos and the copyright debate', body: 'MAD videos are made by editing and reworking anime, other footage and music. They came to be posted in large numbers on video sites, and in 2008 the idea of "officially approved MADs" allowed by rights holders was also discussed.', originNote: 'Accounts of how MAD began differ, and the year is still being checked. Here a 2008 article in which MAD and copyright on video sites were discussed is used as a guide.', rights: 'Many MADs use material without the rights holders\' permission, which can infringe copyright. Before making one, check the terms of use for the material.' },
      zh: { title: 'MAD视频与著作权的讨论', body: 'MAD视频是剪辑、加工动画、影像和音乐制作而成的视频。它们开始大量出现在视频网站上，2008年还讨论了由权利人认可的“公认MAD”的可能性。', originNote: 'MAD的起源有多种说法，年份尚在确认中。这里以2008年讨论视频网站上MAD与著作权的报道为大致标准。', rights: '许多MAD未经权利人许可使用素材，可能构成侵犯著作权。制作前请先确认素材的使用条件。' },
      ko: { title: 'MAD 영상과 저작권 논의', body: 'MAD 영상은 애니메이션이나 영상, 음악을 편집·가공해서 만드는 동영상입니다. 동영상 사이트에 많이 올라오게 되었고, 2008년에는 권리자가 인정하는 "공인 MAD"의 가능성도 논의되었습니다.', originNote: 'MAD의 시작에는 여러 설이 있어 연도는 확인 중입니다. 여기서는 동영상 사이트의 MAD와 저작권이 논의된 2008년 기사를 기준으로 삼았습니다.', rights: 'MAD의 대부분은 권리자의 허락 없이 소재를 사용하며, 저작권 침해가 될 수 있습니다. 만들기 전에 소재의 이용 조건을 확인합시다.' },
      vi: { title: 'Video MAD và tranh luận về bản quyền', body: 'Video MAD là video được làm bằng cách biên tập, chỉnh sửa anime, hình ảnh và âm nhạc. Chúng được đăng nhiều trên các trang video, và năm 2008 người ta còn bàn về khả năng có "MAD được công nhận" do chủ sở hữu quyền cho phép.', originNote: 'Có nhiều thuyết về khởi nguồn của MAD và năm vẫn đang được kiểm tra. Ở đây lấy bài báo năm 2008 bàn về MAD và bản quyền trên trang video làm mốc.', rights: 'Nhiều video MAD dùng tư liệu mà không có sự cho phép của chủ sở hữu quyền, có thể vi phạm bản quyền. Trước khi làm, hãy kiểm tra điều kiện sử dụng tư liệu.' },
      ne: { title: 'MAD भिडियो र प्रतिलिपि अधिकारको बहस', body: 'MAD भिडियो एनिमे, दृश्य र संगीतलाई सम्पादन र परिमार्जन गरेर बनाइने भिडियो हो। भिडियो साइटहरूमा धेरै राखिन थाले, र सन् २००८ मा अधिकारवालाले मान्यता दिने "आधिकारिक MAD" को सम्भावनाबारे पनि बहस भयो।', originNote: 'MAD को सुरुवातबारे विभिन्न मत छन्, र वर्ष जाँच हुँदैछ। यहाँ भिडियो साइटमा MAD र प्रतिलिपि अधिकारबारे बहस भएको सन् २००८ को लेखलाई आधार मानिएको छ।', rights: 'धेरैजसो MAD ले अधिकारवालाको अनुमति बिना सामग्री प्रयोग गर्छन्, जसले प्रतिलिपि अधिकार उल्लङ्घन हुन सक्छ। बनाउनुअघि सामग्रीको प्रयोग सर्त जाँच गर्नुहोस्।' },
      id: { title: 'Video MAD dan perdebatan hak cipta', body: 'Video MAD adalah video yang dibuat dengan menyunting dan mengolah anime, rekaman, dan musik. Video ini banyak diunggah ke situs video, dan pada 2008 kemungkinan "MAD resmi" yang diizinkan pemegang hak juga dibahas.', originNote: 'Ada beberapa pendapat tentang awal MAD, dan tahunnya masih diperiksa. Di sini artikel tahun 2008 yang membahas MAD dan hak cipta di situs video dipakai sebagai patokan.', rights: 'Banyak MAD memakai bahan tanpa izin pemegang hak, sehingga bisa melanggar hak cipta. Sebelum membuat, periksa dulu syarat penggunaan bahannya.' }
    }
  },

  // ---------- ボカロ ----------
  {
    id: 'tl-vocaloid', category: 'vocaloid', article: 'net-vocaloid', event: true, origin: 2003,
    title: 'VOCALOID（ボーカロイド）の{発表|はっぴょう}',
    body: '{歌詞|かし}と{音符|おんぷ}を{入力|にゅうりょく}すると{歌声|うたごえ}を{作|つく}れる{技術|ぎじゅつ}を、ヤマハが2003{年|ねん}に{発表|はっぴょう}しました。2004{年|ねん}に{最初|さいしょ}の{製品|せいひん}が{出|で}て、{同|おな}じ{年|とし}の11{月|がつ}に{日本語|にほんご}で{歌|うた}える{最初|さいしょ}の{製品|せいひん}が{発売|はつばい}されました。',
    sources: [
      { title: 'PC Watch「ヤマハ、歌詞と音符から歌声を合成するソフト」（2003-02-27）', url: 'https://pc.watch.impress.co.jp/docs/2003/0227/yamaha.htm' },
      { title: 'VOCALOID公式サイト "VOCALOID HISTORY"', url: 'https://www.vocaloid.com/en/anniversary/history' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'VOCALOID is announced', body: 'In 2003, Yamaha announced a technology that creates a singing voice when you enter lyrics and notes. The first products came out in 2004, and in November of the same year the first product that could sing in Japanese was released.' },
      zh: { title: 'VOCALOID发布', body: '2003年，雅马哈发布了输入歌词和音符就能生成歌声的技术。2004年推出了首批产品，同年11月发售了首个能用日语唱歌的产品。' },
      ko: { title: '보컬로이드 발표', body: '가사와 음표를 입력하면 노랫소리를 만들 수 있는 기술을 야마하가 2003년에 발표했습니다. 2004년에 첫 제품이 나왔고, 같은 해 11월에 일본어로 노래할 수 있는 첫 제품이 발매되었습니다.' },
      vi: { title: 'Công bố VOCALOID', body: 'Năm 2003, Yamaha công bố công nghệ tạo ra giọng hát khi nhập lời và nốt nhạc. Sản phẩm đầu tiên ra mắt năm 2004, và tháng 11 cùng năm, sản phẩm đầu tiên có thể hát tiếng Nhật được phát hành.' },
      ne: { title: 'भोकालोइडको घोषणा', body: 'गीतका शब्द र स्वरलिपि हाल्दा गाउने आवाज बनाउन सकिने प्रविधि यामाहाले सन् २००३ मा घोषणा गर्‍यो। सन् २००४ मा पहिलो उत्पादन आयो, र सोही वर्षको नोभेम्बरमा जापानी भाषामा गाउन सक्ने पहिलो उत्पादन बिक्रीमा आयो।' },
      id: { title: 'VOCALOID diumumkan', body: 'Pada 2003, Yamaha mengumumkan teknologi yang bisa membuat suara nyanyian dengan memasukkan lirik dan not. Produk pertamanya keluar pada 2004, dan pada November tahun yang sama produk pertama yang bisa bernyanyi dalam bahasa Jepang dirilis.' }
    }
  },
  {
    id: 'tl-hatsune-miku', category: 'vocaloid', article: 'net-vocaloid', origin: 2007, peak: { from: 2007, to: 2007 },
    title: '{初音|はつね}ミク',
    body: '2007{年|ねん}8{月|がつ}31{日|にち}に{発売|はつばい}された{歌声|うたごえ}{合成|ごうせい}ソフトのキャラクターです。ニコニコ{動画|どうが}に{投稿|とうこう}された{曲|きょく}が{話題|わだい}になり、{発売|はつばい}してすぐに{異例|いれい}の{売|う}れ{行|ゆ}きになりました。ボカロ{曲|きょく}を{作|つく}る{人|ひと}は「ボカロP」と{呼|よ}ばれます。',
    rights: '{初音|はつね}ミクのイラストや{名前|なまえ}には{権利者|けんりしゃ}がいて、ファンの{作品|さくひん}にも{利用|りよう}の{決|き}まり（ガイドライン）があります。{使|つか}う{前|まえ}に{公式|こうしき}の{決|き}まりを{確|たし}かめましょう。',
    sources: [
      { title: 'AV Watch「「VOCALOID 2」を使ったバーチャル歌手「初音ミク」が発売」（2007-08-31）', url: 'https://av.watch.impress.co.jp/docs/20070831/crypton.htm' },
      { title: 'ITmedia NEWS「異例の売れ行き「初音ミク」 「ニコ動」で広がる音楽作りのすそ野」（2007-09-12）', url: 'https://www.itmedia.co.jp/news/article/0709/12/1070912035/' },
      { title: 'VOCALOID公式サイト "VOCALOID HISTORY"', url: 'https://www.vocaloid.com/en/anniversary/history' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Hatsune Miku', body: 'The character of a singing-voice synthesis software released on August 31, 2007. Songs posted on Niconico Douga became a hot topic, and it sold unusually well soon after release. People who make Vocaloid songs are called "Vocaloid-P" (Vocaloid producers).', rights: 'Hatsune Miku\'s illustrations and name have rights holders, and there are rules (guidelines) even for fan works. Check the official rules before using them.' },
      zh: { title: '初音未来', body: '2007年8月31日发售的歌声合成软件的角色。上传到NICONICO动画的歌曲成为话题，发售后不久就创下了罕见的销量。制作VOCALOID歌曲的人被称为“V家P主”（ボカロP）。', rights: '初音未来的插画和名字都有权利人，粉丝作品也有使用规定（指南）。使用前请确认官方规定。' },
      ko: { title: '하츠네 미쿠', body: '2007년 8월 31일에 발매된 음성 합성 소프트웨어의 캐릭터입니다. 니코니코 동화에 올라온 곡들이 화제가 되어 발매 직후 이례적인 판매량을 기록했습니다. 보컬로이드 곡을 만드는 사람은 "보카로P"라고 부릅니다.', rights: '하츠네 미쿠의 일러스트와 이름에는 권리자가 있고, 팬 작품에도 이용 규칙(가이드라인)이 있습니다. 사용하기 전에 공식 규칙을 확인합시다.' },
      vi: { title: 'Hatsune Miku', body: 'Nhân vật của phần mềm tổng hợp giọng hát phát hành ngày 31 tháng 8 năm 2007. Các bài hát đăng trên Niconico Douga trở thành đề tài nóng, và phần mềm bán chạy bất thường ngay sau khi ra mắt. Người sáng tác nhạc Vocaloid được gọi là "Vocalo-P".', rights: 'Hình minh họa và tên của Hatsune Miku có chủ sở hữu quyền, và tác phẩm của người hâm mộ cũng có quy định sử dụng (hướng dẫn). Hãy kiểm tra quy định chính thức trước khi dùng.' },
      ne: { title: 'हात्सुने मिकु', body: 'सन् २००७ अगस्ट ३१ मा बिक्रीमा आएको गाउने आवाज बनाउने सफ्टवेयरको पात्र हो। निकोनिको दोउगामा राखिएका गीतहरू चर्चामा आए, र बिक्रीमा आएलगत्तै असाधारण रूपमा बिक्री भयो। भोकालोइड गीत बनाउनेलाई "भोकालो P" भनिन्छ।', rights: 'हात्सुने मिकुको चित्र र नाममा अधिकारवाला छन्, र फ्यानका कृतिका लागि पनि प्रयोगका नियम (निर्देशिका) छन्। प्रयोग गर्नुअघि आधिकारिक नियम जाँच गर्नुहोस्।' },
      id: { title: 'Hatsune Miku', body: 'Karakter perangkat lunak sintesis suara nyanyian yang dirilis pada 31 Agustus 2007. Lagu-lagu yang diunggah ke Niconico Douga menjadi perbincangan, dan perangkat lunak ini laris secara luar biasa segera setelah dirilis. Orang yang membuat lagu Vocaloid disebut "Vocalo-P".', rights: 'Ilustrasi dan nama Hatsune Miku memiliki pemegang hak, dan karya penggemar pun punya aturan penggunaan (pedoman). Periksa aturan resminya sebelum memakai.' }
    }
  },
  {
    id: 'tl-vocalo-p', category: 'vocaloid', article: 'net-vocaloid', event: true, origin: 2012,
    title: 'ボカロPから{人気|にんき}アーティストへ',
    body: 'ボカロ{曲|きょく}を{作|つく}っていた{人|ひと}が、{自分|じぶん}で{歌|うた}うアーティストとして{活躍|かつやく}するようになりました。「ハチ」の{名前|なまえ}で{活動|かつどう}していた{米津玄師|よねづけんし}は2012{年|ねん}に{本名|ほんみょう}での{活動|かつどう}を{始|はじ}め、ボカロPのAyaseが{作|つく}ったYOASOBIの{曲|きょく}は2020{年|ねん}にチャート1{位|い}になりました。',
    sources: [
      { title: 'ソニーミュージックオフィシャルサイト「プロフィール | 米津玄師」', url: 'https://www.sonymusic.co.jp/artist/kenshiyonezu/profile/' },
      { title: 'KAI-YOU「Ayase とは？」', url: 'https://kai-you.net/word/Ayase' },
      { title: '現代ビジネス「2020年最大のヒット「YOASOBI」が"異例の大ブレイク"を果たすまで」（2020-12-10）', url: 'https://gendai.media/articles/-/78138' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'From Vocaloid producers to popular artists', body: 'People who made Vocaloid songs went on to succeed as artists. Kenshi Yonezu, who had been active under the name "Hachi", began working under his real name in 2012, and a song by YOASOBI, created by the Vocaloid producer Ayase, reached No. 1 on the chart in 2020.' },
      zh: { title: '从V家P主到人气艺人', body: '一些制作VOCALOID歌曲的人后来成为自己演唱的艺人。曾以“ハチ”名义活动的米津玄师于2012年开始以本名活动；由V家P主Ayase创作的YOASOBI歌曲在2020年登上排行榜第一。' },
      ko: { title: '보카로P에서 인기 아티스트로', body: '보컬로이드 곡을 만들던 사람이 직접 노래하는 아티스트로 활약하게 되었습니다. "하치"라는 이름으로 활동하던 요네즈 켄시는 2012년에 본명으로 활동을 시작했고, 보카로P인 Ayase가 만든 YOASOBI의 곡은 2020년에 차트 1위가 되었습니다.' },
      vi: { title: 'Từ Vocalo-P đến nghệ sĩ nổi tiếng', body: 'Những người từng sáng tác nhạc Vocaloid đã trở thành nghệ sĩ tự mình hát. Kenshi Yonezu, người từng hoạt động với tên "Hachi", bắt đầu hoạt động bằng tên thật vào năm 2012, và bài hát của YOASOBI do Vocalo-P Ayase sáng tác đã đứng hạng 1 bảng xếp hạng năm 2020.' },
      ne: { title: 'भोकालो P बाट लोकप्रिय कलाकारसम्म', body: 'भोकालोइड गीत बनाउने मानिसहरू आफैं गाउने कलाकारका रूपमा सफल हुन थाले। "हाची" नामले सक्रिय योनेजु केन्सीले सन् २०१२ मा आफ्नै नामले काम सुरु गरे, र भोकालो P Ayase ले बनाएको YOASOBI को गीत सन् २०२० मा चार्टमा पहिलो भयो।' },
      id: { title: 'Dari Vocalo-P menjadi artis populer', body: 'Orang-orang yang dulu membuat lagu Vocaloid kemudian sukses sebagai artis yang bernyanyi sendiri. Kenshi Yonezu, yang dulu aktif dengan nama "Hachi", mulai berkarya dengan nama aslinya pada 2012, dan lagu YOASOBI yang dibuat oleh Vocalo-P Ayase menduduki peringkat 1 tangga lagu pada 2020.' }
    }
  },

  // ---------- 歌ってみた ----------
  {
    id: 'tl-utattemita', category: 'utattemita', article: 'net-utattemita', origin: 2006, peak: { from: 2007, to: 2007 },
    sources: [{ title: 'マイナビニュース「動画で学ぶニコニコ文化史──"歌ってみた"の発展ぶりを振り返る - 前編」（2011-02-18）', url: 'https://news.mynavi.jp/article/20110218-nico_guide/' }],
    checkedOn: '2026-12-20'
  },
  {
    id: 'tl-utattemita-jasrac', category: 'utattemita', article: 'net-utattemita', event: true, origin: 2008,
    title: '{動画|どうが}サイトと{音楽|おんがく}の{著作権|ちょさくけん}{契約|けいやく}',
    body: '2008{年|ねん}、ニコニコ{動画|どうが}とYouTubeが、{音楽|おんがく}の{著作権|ちょさくけん}を{管理|かんり}する{団体|だんたい}（JASRACなど）と{契約|けいやく}を{結|むす}びました。これで、{管理|かんり}されている{曲|きょく}を{自分|じぶん}で{歌|うた}ったり{演奏|えんそう}したりした{動画|どうが}を、{決|き}まった{範囲|はんい}で{投稿|とうこう}できるようになりました。',
    rights: '{契約|けいやく}の{対象|たいしょう}は{曲|きょく}（{作詞|さくし}・{作曲|さっきょく}）です。CDや{配信|はいしん}の{音源|おんげん}をそのまま{使|つか}うには、レコード{会社|がいしゃ}などの{許可|きょか}が{別|べつ}に{必要|ひつよう}です。{歌|うた}ってみたでは、{自分|じぶん}で{作|つく}った{音源|おんげん}か、{使|つか}ってよいと{認|みと}められた{音源|おんげん}を{使|つか}います。',
    sources: [
      { title: 'INTERNET Watch「ニコニコ動画でJASRAC楽曲の利用が可能に、ニワンゴがJASRACと契約締結」（2008-04-01）', url: 'https://internet.watch.impress.co.jp/cda/news/2008/04/01/19032.html' },
      { title: 'INTERNET Watch「「YouTubeは著作権対策から収益化の段階へ」Google副社長」（2008-11-25）', url: 'https://internet.watch.impress.co.jp/cda/news/2008/11/25/21640.html' },
      { title: 'JASRAC「YouTubeなどの動画投稿（共有）サービスでの音楽利用」', url: 'https://www.jasrac.or.jp/info/network/pickup/movie.html' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Video sites sign music copyright agreements', body: 'In 2008, Niconico Douga and YouTube signed agreements with organizations that manage music copyrights (such as JASRAC). This made it possible, within set limits, to post videos of yourself singing or playing songs they manage.', rights: 'The agreements cover the songs themselves (lyrics and music). To use recordings from CDs or streaming as they are, you need separate permission from record companies and others. For utattemita, people use backing tracks they made themselves or ones they are allowed to use.' },
      zh: { title: '视频网站与音乐著作权签约', body: '2008年，NICONICO动画和YouTube与管理音乐著作权的团体（如JASRAC）签订了合同。由此，在规定范围内可以上传自己演唱或演奏这些受管理歌曲的视频。', rights: '合同的对象是歌曲本身（词曲）。若要直接使用CD或在线发行的音源，还需另外获得唱片公司等的许可。翻唱时要使用自己制作的音源或获准使用的音源。' },
      ko: { title: '동영상 사이트와 음악 저작권 계약', body: '2008년에 니코니코 동화와 유튜브가 음악 저작권을 관리하는 단체(JASRAC 등)와 계약을 맺었습니다. 이로써 관리되는 곡을 직접 노래하거나 연주한 동영상을 정해진 범위에서 올릴 수 있게 되었습니다.', rights: '계약 대상은 곡(작사·작곡)입니다. CD나 음원 서비스의 음원을 그대로 쓰려면 음반사 등의 허락이 따로 필요합니다. 우탓테미타에서는 직접 만든 음원이나 사용이 허락된 음원을 사용합니다.' },
      vi: { title: 'Các trang video ký hợp đồng bản quyền âm nhạc', body: 'Năm 2008, Niconico Douga và YouTube ký hợp đồng với các tổ chức quản lý bản quyền âm nhạc (như JASRAC). Nhờ đó, trong phạm vi quy định, người dùng có thể đăng video tự hát hoặc tự chơi những bài hát được quản lý.', rights: 'Đối tượng của hợp đồng là bài hát (lời và nhạc). Muốn dùng nguyên bản thu âm từ CD hoặc dịch vụ phát nhạc thì cần xin phép riêng hãng đĩa và các bên liên quan. Với utattemita, người ta dùng nhạc nền tự làm hoặc nhạc nền được phép sử dụng.' },
      ne: { title: 'भिडियो साइट र संगीतको प्रतिलिपि अधिकार सम्झौता', body: 'सन् २००८ मा निकोनिको दोउगा र YouTube ले संगीतको प्रतिलिपि अधिकार व्यवस्थापन गर्ने संस्थाहरू (JASRAC आदि) सँग सम्झौता गरे। यसले गर्दा व्यवस्थापन गरिएका गीत आफैं गाएर वा बजाएर बनाएका भिडियो तोकिएको दायराभित्र राख्न सकिने भयो।', rights: 'सम्झौताको विषय गीत (शब्द र संगीत) हो। CD वा स्ट्रिमिङको रेकर्डिङ जस्ताको तस्तै प्रयोग गर्न रेकर्ड कम्पनी आदिको छुट्टै अनुमति चाहिन्छ। उतात्तेमितामा आफैंले बनाएको वा प्रयोग गर्न अनुमति पाएको संगीत प्रयोग गरिन्छ।' },
      id: { title: 'Situs video menandatangani perjanjian hak cipta musik', body: 'Pada 2008, Niconico Douga dan YouTube membuat perjanjian dengan lembaga pengelola hak cipta musik (seperti JASRAC). Dengan itu, video saat menyanyikan atau memainkan sendiri lagu yang dikelola bisa diunggah dalam batas tertentu.', rights: 'Yang dicakup perjanjian adalah lagunya (lirik dan musik). Untuk memakai rekaman dari CD atau layanan streaming apa adanya, perlu izin terpisah dari perusahaan rekaman dan pihak lain. Untuk utattemita, orang memakai iringan buatan sendiri atau iringan yang diizinkan.' }
    }
  },

  // ---------- 踊ってみた ----------
  {
    id: 'tl-odottemita', category: 'odottemita', article: 'net-odottemita', origin: 2007, peak: { from: 2010, to: 2010 },
    title: '{踊|おど}ってみた',
    body: '{曲|きょく}に{合|あ}わせて{自分|じぶん}で{踊|おど}る{様子|ようす}を{撮|と}って{投稿|とうこう}する{動画|どうが}です。ニコニコ{動画|どうが}で2007{年|ねん}3{月|がつ}ごろから{現|あらわ}れ、2010{年|ねん}には{定番|ていばん}のジャンルと{紹介|しょうかい}されています。',
    rights: '{曲|きょく}を{流|なが}して{踊|おど}る{動画|どうが}にも{音楽|おんがく}の{著作権|ちょさくけん}があります。{投稿|とうこう}するサービスの{決|き}まりと、{使|つか}う{音源|おんげん}の{利用|りよう}{条件|じょうけん}を{確|たし}かめましょう。{学校|がっこう}の{制服|せいふく}や{家|いえ}の{周|まわ}りなど、{身元|みもと}がわかるものが{映|うつ}らないように{気|き}をつけましょう。',
    sources: [{ title: 'ライブドアニュース「『ニコニコ動画』で定番ジャンルとなった"踊ってみた"動画！ 何故踊る？その心理を聞いてみた」（2010-01-23）', url: 'https://news.livedoor.com/article/detail/4565356/' }],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Odottemita (dance covers)', body: 'Videos in which people film themselves dancing to a song and post it. They appeared on Niconico Douga from around March 2007, and by 2010 they were described as a standard genre.', rights: 'Dance videos with music playing also involve music copyright. Check the rules of the service you post to and the terms of use of the track. Be careful not to show things that reveal who you are, such as a school uniform or the area around your home.' },
      zh: { title: '翻跳（踊ってみた）', body: '配合歌曲拍下自己跳舞的样子并上传的视频。2007年3月前后开始出现在NICONICO动画上，到2010年已被介绍为固定的热门类别。', rights: '播放歌曲跳舞的视频也涉及音乐著作权。请确认上传平台的规定和所用音源的使用条件。注意不要拍到校服或家附近等能暴露身份的东西。' },
      ko: { title: '오돗테미타(커버 댄스)', body: '곡에 맞춰 직접 춤추는 모습을 찍어 올리는 동영상입니다. 니코니코 동화에서 2007년 3월 무렵부터 나타났고, 2010년에는 대표적인 장르로 소개되었습니다.', rights: '곡을 틀고 춤추는 동영상에도 음악 저작권이 있습니다. 올리는 서비스의 규칙과 사용하는 음원의 이용 조건을 확인합시다. 교복이나 집 주변처럼 신원을 알 수 있는 것이 찍히지 않도록 조심합시다.' },
      vi: { title: 'Odottemita (nhảy cover)', body: 'Video quay cảnh tự nhảy theo bài hát rồi đăng lên. Thể loại này xuất hiện trên Niconico Douga từ khoảng tháng 3 năm 2007, và đến năm 2010 đã được giới thiệu là một thể loại quen thuộc.', rights: 'Video nhảy có phát nhạc cũng liên quan đến bản quyền âm nhạc. Hãy kiểm tra quy định của dịch vụ đăng tải và điều kiện sử dụng bản nhạc. Cẩn thận đừng để lọt vào hình những thứ lộ danh tính như đồng phục trường hay khu vực quanh nhà.' },
      ne: { title: 'ओदोत्तेमिता (नृत्य कभर)', body: 'गीतसँगै आफैं नाचेको दृश्य खिचेर राखिने भिडियो हो। निकोनिको दोउगामा सन् २००७ मार्चतिरदेखि देखा पर्‍यो, र सन् २०१० मा यसलाई स्थापित विधाका रूपमा परिचय गराइएको छ।', rights: 'गीत बजाएर नाचेको भिडियोमा पनि संगीतको प्रतिलिपि अधिकार हुन्छ। राख्ने सेवाका नियम र प्रयोग गर्ने संगीतका सर्त जाँच गर्नुहोस्। विद्यालयको पोसाक वा घर वरपरको ठाउँ जस्ता आफ्नो पहिचान खुल्ने कुरा नदेखिने गरी ध्यान दिनुहोस्।' },
      id: { title: 'Odottemita (cover tari)', body: 'Video yang merekam diri sendiri menari mengikuti lagu lalu diunggah. Video ini muncul di Niconico Douga sejak sekitar Maret 2007, dan pada 2010 sudah disebut sebagai genre yang umum.', rights: 'Video menari dengan lagu yang diputar juga menyangkut hak cipta musik. Periksa aturan layanan tempat mengunggah dan syarat penggunaan lagunya. Hati-hati agar hal yang menunjukkan identitas, seperti seragam sekolah atau sekitar rumah, tidak ikut terekam.' }
    }
  },
  {
    id: 'tl-koi-dance', category: 'odottemita', article: 'net-odottemita', origin: 2016, peak: { from: 2016, to: 2016 },
    title: '{恋|こい}ダンス',
    body: '2016{年|ねん}10{月|がつ}から{放送|ほうそう}されたテレビドラマの{最後|さいご}に、{出演者|しゅつえんしゃ}が{主題歌|しゅだいか}に{合|あ}わせて{踊|おど}ったダンスです。{公式|こうしき}の{動画|どうが}が{公開|こうかい}{後|ご}1{日|にち}で100{万|まん}{回|かい}{再生|さいせい}され、12{月|がつ}には5000{万|まん}{回|かい}を{超|こ}えました。',
    sources: [
      { title: 'モデルプレス「新垣結衣×星野源「逃げ恥」"恋ダンス"、100万回再生を突破」（2016-10-14）', url: 'https://mdpr.jp/news/1624213' },
      { title: '週刊女性PRIME（2016-12-06）「恋ダンス」動画の再生数', url: 'https://www.jprime.jp/articles/print/8677' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Koi Dance', body: 'A dance the cast performed to the theme song at the end of a TV drama that began airing in October 2016. The official video was played 1 million times in the day after it was released, and passed 50 million views in December.' },
      zh: { title: '恋舞（恋ダンス）', body: '2016年10月开播的电视剧片尾，演员们配合主题曲跳的舞蹈。官方视频公开后1天播放量就达到100万次，12月超过了5000万次。' },
      ko: { title: '코이 댄스(사랑 댄스)', body: '2016년 10월부터 방송된 TV 드라마의 마지막에 출연자들이 주제가에 맞춰 춘 춤입니다. 공식 영상은 공개 하루 만에 100만 회 재생되었고, 12월에는 5천만 회를 넘었습니다.' },
      vi: { title: 'Koi Dance (điệu nhảy "Koi")', body: 'Điệu nhảy mà các diễn viên nhảy theo bài hát chủ đề ở cuối bộ phim truyền hình phát sóng từ tháng 10 năm 2016. Video chính thức đạt 1 triệu lượt xem chỉ trong 1 ngày sau khi công bố, và vượt 50 triệu lượt vào tháng 12.' },
      ne: { title: 'कोइ डान्स', body: 'सन् २०१६ अक्टोबरदेखि प्रसारित टिभी नाटकको अन्त्यमा कलाकारहरूले मुख्य गीतसँगै नाचेको नृत्य हो। आधिकारिक भिडियो सार्वजनिक भएको १ दिनमै १० लाख पटक हेरियो, र डिसेम्बरमा ५ करोड पटक नाघ्यो।' },
      id: { title: 'Koi Dance', body: 'Tarian yang dibawakan para pemeran mengikuti lagu tema di akhir drama TV yang mulai tayang Oktober 2016. Video resminya ditonton 1 juta kali dalam sehari setelah dirilis, dan melewati 50 juta kali pada bulan Desember.' }
    }
  },

  // ネット安全（講演年）
  {
    "id": "tl-digital-tattoo-talk",
    "category": "safety",
    "origin": 2013,
    "event": true,
    "article": "net-digital-tattoo",
    "body": "2013年のTED講演で、フアン・エンリケスさんは、ネットで共有した情報が長く残ることをタトゥーにたとえました。写真を投稿する前に、写っている人の許可を得ましょう。",
    "sources": [
      {
        "title": "TED2013 — Juan Enriquez: Your online life, permanent as a tattoo",
        "url": "https://www.ted.com/talks/juan_enriquez_your_online_life_permanent_as_a_tattoo"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "body": "In a 2013 TED talk, Juan Enriquez compared the lasting traces of online sharing to tattoos. Ask people before posting their photos."
      },
      "zh": {
        "body": "在2013年的TED演讲中，Juan Enriquez将网上分享留下的持久痕迹比作纹身。发布他人照片前请先征得同意。"
      },
      "ko": {
        "body": "2013년 TED 강연에서 Juan Enriquez는 온라인 공유의 흔적을 문신에 비유했습니다. 다른 사람의 사진을 올리기 전에 허락을 받으세요."
      },
      "vi": {
        "body": "Trong bài nói chuyện TED năm 2013, Juan Enriquez ví dấu vết lâu dài của việc chia sẻ trên mạng với hình xăm. Hãy xin phép trước khi đăng ảnh người khác."
      },
      "ne": {
        "body": "सन् २०१३ को TED वार्तामा Juan Enriquez ले अनलाइनमा साझा गरेको कुराको दीर्घकालीन छापलाई ट्याटुसँग तुलना गरे। अरूको फोटो राख्नुअघि अनुमति लिनुहोस्।"
      },
      "id": {
        "body": "Dalam ceramah TED tahun 2013, Juan Enriquez mengibaratkan jejak berbagi di internet seperti tato. Mintalah izin sebelum mengunggah foto orang lain."
      }
    }
  },

  // ---------- VTuber ----------
  {
    id: 'tl-kizuna-ai', category: 'vtuber', article: 'net-vtuber', origin: 2016, peak: { from: 2018, to: 2018 },
    title: 'キズナアイと「バーチャルYouTuber」',
    body: '2016{年|ねん}12{月|がつ}1{日|にち}にYouTubeで{活動|かつどう}を{始|はじ}めたCGのキャラクターで、{自分|じぶん}を「バーチャルYouTuber」と{名乗|なの}りました。2018{年|ねん}にチャンネル{登録者|とうろくしゃ}が100{万|まん}{人|にん}、200{万|まん}{人|にん}を{超|こ}えました。',
    sources: [
      { title: 'Kizuna AI official website "Biography"', url: 'https://kizunaai.com/en/biography' },
      { title: 'MoguLive「バーチャルYouTuber「キズナアイ」とは？魅力・おすすめ動画を紹介」（2017-09-03）', url: 'https://www.moguravr.com/?p=53484' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Kizuna AI and the "Virtual YouTuber"', body: 'A CG character who started activities on YouTube on December 1, 2016, and called herself a "Virtual YouTuber". In 2018 her channel passed 1 million and then 2 million subscribers.' },
      zh: { title: '绊爱与“虚拟YouTuber”', body: '2016年12月1日开始在YouTube上活动的CG角色，自称“虚拟YouTuber”。2018年频道订阅人数先后突破100万和200万。' },
      ko: { title: '키즈나 아이와 "버추얼 유튜버"', body: '2016년 12월 1일에 유튜브에서 활동을 시작한 CG 캐릭터로, 자신을 "버추얼 유튜버"라고 칭했습니다. 2018년에 채널 구독자가 100만 명, 200만 명을 넘었습니다.' },
      vi: { title: 'Kizuna AI và "Virtual YouTuber"', body: 'Nhân vật CG bắt đầu hoạt động trên YouTube từ ngày 1 tháng 12 năm 2016 và tự gọi mình là "Virtual YouTuber". Năm 2018, kênh của cô vượt 1 triệu rồi 2 triệu người đăng ký.' },
      ne: { title: 'किजुना आइ र "भर्चुअल YouTuber"', body: 'सन् २०१६ डिसेम्बर १ मा YouTube मा गतिविधि सुरु गरेको CG पात्र हो, जसले आफूलाई "भर्चुअल YouTuber" भनी परिचय दियो। सन् २०१८ मा च्यानलका सदस्य १० लाख र २० लाख नाघे।' },
      id: { title: 'Kizuna AI dan "Virtual YouTuber"', body: 'Karakter CG yang mulai aktif di YouTube pada 1 Desember 2016 dan menyebut dirinya "Virtual YouTuber". Pada 2018, pelanggan kanalnya melewati 1 juta lalu 2 juta.' }
    }
  },
  {
    id: 'tl-vtuber-boom', category: 'vtuber', article: 'net-vtuber', origin: 2017, peak: { from: 2018, to: 2018 },
    title: 'VTuberブーム',
    body: 'CGやイラストのキャラクターの{姿|すがた}で{動画|どうが}や{配信|はいしん}をする{人|ひと}が、2017{年|ねん}12{月|がつ}から{急|きゅう}に{増|ふ}え、2018{年|ねん}3{月|がつ}には1,000{人|にん}を{超|こ}えました。2018{年|ねん}にはVTuberのグループも{次々|つぎつぎ}に{生|う}まれました。',
    caution: '{中|なか}の{人|ひと}の{素顔|すがお}や{本名|ほんみょう}を{探|さが}したり、{広|ひろ}めたりするのはやめましょう。',
    sources: [
      { title: 'MoguLive「バーチャルYouTuberが2,000人を突破！」（2018-04-27）', url: 'https://www.moguravr.com/virtual-youtuber-2000/' },
      { title: 'MoguLive「バーチャルYouTuberになれるスマホアプリ、新たに公式で10名が活動開始」（2018-03-15）', url: 'https://www.moguravr.com/?p=69770' },
      { title: 'EDINET DB「カバー株式会社 沿革」', url: 'https://edinetdb.jp/company/E38478/history' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'The VTuber boom', body: 'The number of people making videos and streams in the form of a CG or illustrated character rose sharply from December 2017, passing 1,000 in March 2018. Many VTuber groups were also formed one after another in 2018.', caution: 'Do not search for or spread the real face or real name of the person behind a VTuber.' },
      zh: { title: 'VTuber热潮', body: '以CG或插画角色形象制作视频、进行直播的人从2017年12月开始急剧增加，2018年3月超过了1000人。2018年也接连出现了多个VTuber团体。', caution: '不要去搜寻或散布“中之人”的真实长相或真名。' },
      ko: { title: '버튜버 붐', body: 'CG나 일러스트 캐릭터의 모습으로 동영상이나 방송을 하는 사람이 2017년 12월부터 급증해, 2018년 3월에는 1,000명을 넘었습니다. 2018년에는 버튜버 그룹도 잇따라 생겼습니다.', caution: '캐릭터를 연기하는 사람의 실제 얼굴이나 본명을 찾거나 퍼뜨리지 맙시다.' },
      vi: { title: 'Cơn sốt VTuber', body: 'Số người làm video và phát trực tiếp dưới hình dạng nhân vật CG hoặc tranh vẽ tăng vọt từ tháng 12 năm 2017, vượt 1.000 người vào tháng 3 năm 2018. Năm 2018 cũng lần lượt xuất hiện nhiều nhóm VTuber.', caution: 'Đừng tìm kiếm hay lan truyền khuôn mặt thật hoặc tên thật của người đứng sau VTuber.' },
      ne: { title: 'VTuber लहर', body: 'CG वा चित्रका पात्रको रूपमा भिडियो र प्रसारण गर्ने मानिसहरू सन् २०१७ डिसेम्बरदेखि ह्वात्तै बढे, र सन् २०१८ मार्चमा १,००० नाघे। सन् २०१८ मा VTuber समूहहरू पनि एकपछि अर्को गर्दै बने।', caution: 'VTuber पछाडिको व्यक्तिको वास्तविक अनुहार वा वास्तविक नाम खोज्ने वा फैलाउने नगर्नुहोस्।' },
      id: { title: 'Demam VTuber', body: 'Jumlah orang yang membuat video dan siaran dalam wujud karakter CG atau ilustrasi melonjak sejak Desember 2017 dan melewati 1.000 orang pada Maret 2018. Pada 2018, banyak grup VTuber juga bermunculan satu demi satu.', caution: 'Jangan mencari atau menyebarkan wajah asli atau nama asli orang di balik VTuber.' }
    }
  },

  // ---------- SNS ----------
  {
    id: 'tl-mixi', category: 'sns', origin: 2004, peak: { from: 2006, to: 2006 },
    title: 'mixi（ミクシィ）',
    body: '2004{年|ねん}に{始|はじ}まった{日本|にほん}のSNSです。{招待|しょうたい}された{人|ひと}だけが{入|はい}れるしくみで、{日記|にっき}やコミュニティが{人気|にんき}になり、2006{年|ねん}には{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}のトップテンに{選|えら}ばれました。',
    sources: [
      { title: 'ねとらぼ「「mixi日記は黒歴史」なのか？」（2024-03-04）', url: 'https://nlab.itmedia.co.jp/nl/articles/2403/04/news035.html' },
      { title: '現代用語の基礎知識選 ユーキャン新語・流行語大賞 第23回 2006年（「mixi（ミクシィ）」トップテン）', url: 'https://www.jiyu.co.jp/singo/index.php?eid=00023' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'mixi', body: 'A Japanese social networking service that started in 2004. Only invited people could join, its diaries and communities became popular, and in 2006 it was chosen for the top ten of the Buzzword of the Year Awards.' },
      zh: { title: 'mixi', body: '2004年开始的日本社交网络服务。只有受邀请的人才能加入，日记和社群功能很受欢迎，2006年入选新语·流行语大奖前十。' },
      ko: { title: 'mixi(믹시)', body: '2004년에 시작된 일본의 SNS입니다. 초대받은 사람만 가입할 수 있는 구조였고, 일기와 커뮤니티가 인기를 끌어 2006년에는 신어·유행어 대상 톱10에 뽑혔습니다.' },
      vi: { title: 'mixi', body: 'Mạng xã hội của Nhật Bản bắt đầu từ năm 2004. Chỉ người được mời mới có thể tham gia; nhật ký và cộng đồng trở nên phổ biến, và năm 2006 mixi được chọn vào top 10 của Giải thưởng Từ mới - Từ thịnh hành.' },
      ne: { title: 'mixi (मिक्सी)', body: 'सन् २००४ मा सुरु भएको जापानी सामाजिक सञ्जाल हो। निम्तो पाएका मानिस मात्र सामेल हुन सक्थे; डायरी र समुदायहरू लोकप्रिय भए, र सन् २००६ मा नयाँ शब्द तथा लोकप्रिय शब्द पुरस्कारको शीर्ष दशमा छानियो।' },
      id: { title: 'mixi', body: 'Layanan media sosial Jepang yang dimulai pada 2004. Hanya orang yang diundang yang bisa bergabung; fitur buku harian dan komunitasnya populer, dan pada 2006 terpilih masuk sepuluh besar Penghargaan Kata Baru dan Kata Populer.' }
    }
  },
  {
    id: 'tl-twitter-ja', category: 'sns', article: 'net-nau', event: true, origin: 2008,
    title: 'Twitter{日本語版|にほんごばん}の{公開|こうかい}',
    body: '2008{年|ねん}4{月|がつ}に{短|みじか}い{文|ぶん}を{投稿|とうこう}するSNS「Twitter」の{日本語版|にほんごばん}が{公開|こうかい}されました。「〜なう」「{空|から}リプ」など、Twitterから{広|ひろ}まった{言葉|ことば}も{多|おお}くあります。',
    sources: [{ title: 'INTERNET Watch「「Twitter」日本語版公開、日本独自で広告配信も」（2008-04-23）', url: 'https://internet.watch.impress.co.jp/cda/news/2008/04/23/19338.html' }],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'The Japanese version of Twitter opens', body: 'In April 2008, a Japanese version of Twitter, a social network for posting short messages, was launched. Many words, such as "~nau" and "kara-ripu", spread from Twitter.' },
      zh: { title: 'Twitter日文版上线', body: '2008年4月，发布短文的社交网络“Twitter”推出了日文版。“〜なう”“空リプ”等很多词语都是从Twitter传开的。' },
      ko: { title: '트위터 일본어판 공개', body: '2008년 4월에 짧은 글을 올리는 SNS "트위터"의 일본어판이 공개되었습니다. "~나우", "가라리프" 등 트위터에서 퍼진 말도 많습니다.' },
      vi: { title: 'Ra mắt Twitter tiếng Nhật', body: 'Tháng 4 năm 2008, phiên bản tiếng Nhật của Twitter, mạng xã hội để đăng những câu ngắn, được ra mắt. Nhiều từ như "~nau" và "kara-ripu" đã lan ra từ Twitter.' },
      ne: { title: 'Twitter को जापानी संस्करण सार्वजनिक', body: 'सन् २००८ अप्रिलमा छोटा वाक्य राख्ने सामाजिक सञ्जाल "Twitter" को जापानी संस्करण सार्वजनिक भयो। "~नाउ", "कारा रिपु" जस्ता Twitter बाट फैलिएका शब्द पनि धेरै छन्।' },
      id: { title: 'Twitter versi bahasa Jepang dirilis', body: 'Pada April 2008, Twitter versi bahasa Jepang, media sosial untuk mengunggah tulisan pendek, dirilis. Banyak kata seperti "~nau" dan "kara-ripu" menyebar dari Twitter.' }
    }
  },
  {
    id: 'tl-line', category: 'sns', article: 'net-kidoku-suru', event: true, origin: 2011,
    title: 'LINEのサービス{開始|かいし}',
    body: '2011{年|ねん}6{月|がつ}23{日|にち}にメッセージアプリ「LINE」が{始|はじ}まりました。{東日本大震災|ひがしにほんだいしんさい}のときに{家族|かぞく}や{友|とも}だちと{連絡|れんらく}が{取|と}れなかった{経験|けいけん}がきっかけだと{説明|せつめい}されています。「{既読|きどく}スルー」などの{言葉|ことば}が{生|う}まれました。',
    sources: [{ title: 'LINEヤフー株式会社「沿革 - LINE株式会社」', url: 'https://www.lycorp.co.jp/ja/company/history/line/' }],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'LINE launches', body: 'The messaging app LINE started on June 23, 2011. The company explains that it was prompted by the experience of being unable to reach family and friends during the Great East Japan Earthquake. Words such as "kidoku surū" (leaving a message on read) were born from it.' },
      zh: { title: 'LINE开始服务', body: '通讯应用“LINE”于2011年6月23日开始服务。据说契机是东日本大地震时无法与家人和朋友取得联系的经历。由此产生了“已读不回”（既読スルー）等词语。' },
      ko: { title: 'LINE 서비스 시작', body: '2011년 6월 23일에 메시지 앱 "LINE"이 시작되었습니다. 동일본 대지진 때 가족이나 친구와 연락이 닿지 않았던 경험이 계기였다고 설명되어 있습니다. "읽씹(기도쿠 스루)" 같은 말이 생겼습니다.' },
      vi: { title: 'LINE ra đời', body: 'Ứng dụng nhắn tin LINE ra đời ngày 23 tháng 6 năm 2011. Công ty giải thích rằng động lực là trải nghiệm không thể liên lạc với gia đình và bạn bè khi xảy ra Đại động đất Đông Nhật Bản. Những từ như "kidoku surū" (đã xem mà không trả lời) đã ra đời.' },
      ne: { title: 'LINE सेवा सुरु', body: 'सन् २०११ जुन २३ मा सन्देश एप "LINE" सुरु भयो। पूर्वी जापान महाभूकम्पको बेला परिवार र साथीहरूसँग सम्पर्क गर्न नसकेको अनुभव यसको कारण भएको बताइएको छ। "कितोकु सुरु" (पढेर जवाफ नदिनु) जस्ता शब्द जन्मिए।' },
      id: { title: 'LINE diluncurkan', body: 'Aplikasi pesan LINE dimulai pada 23 Juni 2011. Perusahaannya menjelaskan bahwa pemicunya adalah pengalaman tidak bisa menghubungi keluarga dan teman saat Gempa Besar Jepang Timur. Kata-kata seperti "kidoku surū" (hanya membaca tanpa membalas) pun lahir.' }
    }
  },
  {
    id: 'tl-tiktok', category: 'sns', origin: 2017, peak: { from: 2018, to: 2018 },
    title: 'TikTokと{短|みじか}い{動画|どうが}',
    body: '{短|みじか}い{動画|どうが}を{投稿|とうこう}するアプリ「TikTok」が2017{年|ねん}に{日本|にほん}で{始|はじ}まりました。2018{年|ねん}ごろから10{代|だい}を{中心|ちゅうしん}に、{口|くち}パクやダンスの{動画|どうが}が{広|ひろ}まり、{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}の{候補|こうほ}にもなりました。',
    rights: 'アプリで{使|つか}える{曲|きょく}でも、{他|た}のサービスに{動画|どうが}を{持|も}ち{出|だ}すと{同|おな}じ{条件|じょうけん}で{使|つか}えるとは{限|かぎ}りません。',
    sources: [
      { title: '文春オンライン「女子中高生に大流行！インスタとは違う「TikTok」が流行った3つの理由」（2019-11-08）', url: 'https://bunshun.jp/articles/-/15335' },
      { title: 'Business Insider Japan「口パク動画「リップシンクアプリ」はインスタを超えるか :2018急上昇ワード」（2018-01-06）', url: 'https://www.businessinsider.jp/post-109087' },
      { title: '現代用語の基礎知識選 ユーキャン新語・流行語大賞 第35回 2018年（「TikTok」ノミネート）', url: 'https://www.jiyu.co.jp/singo/index.php?eid=00035' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'TikTok and short videos', body: 'TikTok, an app for posting short videos, started in Japan in 2017. From around 2018, lip-sync and dance videos spread, mainly among teenagers, and it was even nominated for the Buzzword of the Year Awards.', rights: 'Even if a song can be used inside the app, that does not mean it can be used on the same terms if you take the video to another service.' },
      zh: { title: 'TikTok与短视频', body: '发布短视频的应用“TikTok”于2017年在日本上线。从2018年前后起，对口型和舞蹈视频在以十几岁青少年为主的人群中流行，还入围了新语·流行语大奖候选。', rights: '即使是在应用内可以使用的歌曲，把视频搬到其他平台时也不一定能以同样的条件使用。' },
      ko: { title: '틱톡과 짧은 동영상', body: '짧은 동영상을 올리는 앱 "틱톡"이 2017년에 일본에서 시작되었습니다. 2018년 무렵부터 10대를 중심으로 립싱크와 댄스 동영상이 퍼졌고, 신어·유행어 대상 후보에도 올랐습니다.', rights: '앱 안에서 쓸 수 있는 곡이라도, 동영상을 다른 서비스로 가져가면 같은 조건으로 쓸 수 있다고는 할 수 없습니다.' },
      vi: { title: 'TikTok và video ngắn', body: 'Ứng dụng đăng video ngắn TikTok bắt đầu tại Nhật Bản vào năm 2017. Từ khoảng năm 2018, các video nhép miệng và nhảy lan rộng, chủ yếu trong giới tuổi teen, và TikTok còn được đề cử Giải thưởng Từ mới - Từ thịnh hành.', rights: 'Ngay cả bài hát dùng được trong ứng dụng, khi mang video sang dịch vụ khác cũng chưa chắc được dùng với cùng điều kiện.' },
      ne: { title: 'TikTok र छोटा भिडियो', body: 'छोटा भिडियो राख्ने एप "TikTok" सन् २०१७ मा जापानमा सुरु भयो। सन् २०१८ तिरदेखि किशोरकिशोरीमाझ ओठ मिलाएर गाउने र नाचका भिडियो फैलिए, र यो नयाँ शब्द तथा लोकप्रिय शब्द पुरस्कारको उम्मेदवार पनि बन्यो।', rights: 'एपभित्र प्रयोग गर्न मिल्ने गीत भए पनि भिडियो अर्को सेवामा लैजाँदा उही सर्तमा प्रयोग गर्न मिल्छ भन्ने छैन।' },
      id: { title: 'TikTok dan video pendek', body: 'Aplikasi video pendek TikTok dimulai di Jepang pada 2017. Sejak sekitar 2018, video lipsync dan tari menyebar terutama di kalangan remaja, dan TikTok bahkan menjadi nominasi Penghargaan Kata Baru dan Kata Populer.', rights: 'Meski sebuah lagu boleh dipakai di dalam aplikasi, belum tentu lagu itu boleh dipakai dengan syarat yang sama jika videonya dibawa ke layanan lain.' }
    }
  },
  {
    id: 'tl-x-rename', category: 'sns', event: true, origin: 2023,
    title: 'Twitterが「X」に',
    body: '2023{年|ねん}7{月|がつ}、Twitterの{名前|なまえ}とロゴが「X」に{変|か}わりました。{今|いま}も「ツイート」「ツイッター」という{言葉|ことば}を{使|つか}う{人|ひと}は{多|おお}くいます。',
    sources: [
      { title: 'Impress Watch「Twitter、「X」にブランド変更「全ての鳥たちにさよなら」」（2023-07-23）', url: 'https://www.watch.impress.co.jp/docs/news/1518307.html' },
      { title: '現代用語の基礎知識選 ユーキャン新語・流行語大賞 第40回 2023年（「X（エックス）」ノミネート）', url: 'https://www.jiyu.co.jp/singo/index.php?eid=00040' }
    ],
    checkedOn: '2026-12-20',
    meaning: {
      en: { title: 'Twitter becomes "X"', body: 'In July 2023, Twitter\'s name and logo changed to "X". Many people still use the words "tweet" and "Twitter".' },
      zh: { title: 'Twitter更名为“X”', body: '2023年7月，Twitter的名称和标志改为“X”。现在仍有很多人使用“推文”“推特”这些说法。' },
      ko: { title: '트위터가 "X"로', body: '2023년 7월에 트위터의 이름과 로고가 "X"로 바뀌었습니다. 지금도 "트윗", "트위터"라는 말을 쓰는 사람이 많습니다.' },
      vi: { title: 'Twitter đổi thành "X"', body: 'Tháng 7 năm 2023, tên và logo của Twitter được đổi thành "X". Hiện nay vẫn có nhiều người dùng các từ "tweet" và "Twitter".' },
      ne: { title: 'Twitter "X" बन्यो', body: 'सन् २०२३ जुलाईमा Twitter को नाम र लोगो "X" मा परिवर्तन भयो। अहिले पनि धेरै मानिसहरू "ट्विट" र "ट्विटर" भन्ने शब्द प्रयोग गर्छन्।' },
      id: { title: 'Twitter menjadi "X"', body: 'Pada Juli 2023, nama dan logo Twitter berubah menjadi "X". Sampai sekarang masih banyak orang yang memakai kata "tweet" dan "Twitter".' }
    }
  },

  // ---------- 文化史（ニコニコ御三家・東方Project・アイドルマスター・Flash・ミーム・ゲーム実況・動画）2026-12-21 ----------
  {
    "id": "tl-niconico-gosanke",
    "category": "platform",
    "event": true,
    "origin": 2009,
    "title": "「ニコニコ{御三家|ごさんけ}」",
    "body": "VOCALOID・{東方|とうほう}Project・アイドルマスターの3つは、ニコニコ{動画|どうが}でとても{人気|にんき}があり、「{御三家|ごさんけ}」と{呼|よ}ばれました。2009{年|ねん}10{月|がつ}の{新|あたら}しいニコニコ{動画|どうが}では、ランキングがこの3つにかたよらないように、3つを{別|べつ}の{枠|わく}にしました。",
    "sources": [
      {
        "title": "ITmedia NEWS「ニコ動（9）は「原点回帰」　アイマス、ボカロ、東方を“隔離”」（2009-10-28）",
        "url": "https://www.itmedia.co.jp/news/articles/0910/28/news101.html"
      },
      {
        "title": "ASCII.jp「「アイドルマスター」はニコニコ動画の遊び方を作った」（2013-09-26）",
        "url": "https://ascii.jp/elem/000/000/827/827599/"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The \"Big Three\" of Niconico",
        "body": "VOCALOID, Touhou Project and THE IDOLM@STER were very popular on Niconico Douga and were called the \"gosanke\" (Big Three). In the new version of Niconico Douga in October 2009, the three were put in a separate section so that the rankings would not be dominated by them."
      },
      "zh": {
        "title": "“NICONICO御三家”",
        "body": "VOCALOID、东方Project和偶像大师这三类在NICONICO动画上极受欢迎，被称为“御三家”。2009年10月推出的新版NICONICO动画中，为了不让排行榜被这三类占据，把它们单独划分到另外的栏目里。"
      },
      "ko": {
        "title": "\"니코니코 御三家(고산케)\"",
        "body": "VOCALOID, 동방 Project, 아이돌마스터 세 가지는 니코니코 동화에서 매우 인기가 많아 \"고산케(御三家)\"라고 불렸습니다. 2009년 10월의 새 니코니코 동화에서는 랭킹이 이 세 가지에 치우치지 않도록 세 장르를 별도의 틀로 나누었습니다."
      },
      "vi": {
        "title": "\"Ngự tam gia\" của Niconico",
        "body": "VOCALOID, Touhou Project và THE IDOLM@STER rất được yêu thích trên Niconico Douga và được gọi là \"gosanke\" (ngự tam gia). Trong phiên bản Niconico Douga mới vào tháng 10 năm 2009, ba thể loại này được tách sang một mục riêng để bảng xếp hạng không bị chúng chiếm hết."
      },
      "ne": {
        "title": "\"निकोनिको गोसान्के\" (तीन ठूला विधा)",
        "body": "VOCALOID, तोहो Project र आइडलमास्टर — यी तीन विधा निकोनिको डोउगामा धेरै लोकप्रिय थिए र तिनलाई \"गोसान्के\" (तीन ठूला) भनियो। सन् २००९ अक्टोबरको नयाँ निकोनिको डोउगामा र्याङ्किङ यी तीनमा मात्र नढल्कियोस् भनेर तिनलाई छुट्टै खण्डमा राखियो।"
      },
      "id": {
        "title": "\"Tiga Besar\" Niconico",
        "body": "VOCALOID, Touhou Project, dan THE IDOLM@STER sangat populer di Niconico Douga dan disebut \"gosanke\" (Tiga Besar). Pada versi baru Niconico Douga bulan Oktober 2009, ketiganya dipisahkan ke bagian tersendiri agar peringkat tidak dikuasai oleh ketiganya."
      }
    }
  },
  {
    "id": "tl-touhou",
    "category": "touhou",
    "origin": 1996,
    "peak": null,
    "originNote": "大学の学園祭での展示を1996年とする資料と、制作を1995年とする資料があります。ファン編集の資料も含むため、最初の公開時期は確認中です。",
    "title": "{東方|とうほう}Projectの{始|はじ}まり",
    "body": "ZUNさんが{作|つく}る{同人|どうじん}ゲームのシリーズで、{最初|さいしょ}の{作品|さくひん}「{東方|とうほう}{靈異伝|りょういでん}」はPC-98というパソコン{向|む}けでした。のちに「{上海|しゃんはい}アリス{幻樂団|げんがくだん}」の{名前|なまえ}で{新|あたら}しい{作品|さくひん}を{出|だ}し、ファンの{二次創作|にじそうさく}とともに{大|おお}きく{発展|はってん}しました。",
    "sources": [
      {
        "title": "4Gamer.net「―特集―　シューティングの方法論 第1回」（ZUN氏インタビュー）",
        "url": "https://www.4gamer.net/specials/shanghai_alice/zone_z.shtml"
      },
      {
        "title": "ニコニコ大百科「東方Project」（ファン編集の百科）",
        "url": "https://dic.nicovideo.jp/a/%E6%9D%B1%E6%96%B9project"
      },
      {
        "title": "PC Gamer \"The story of the Touhou sensation\" (2014-11-24)",
        "url": "https://www.pcgamer.com/the-story-behind-the-touhou-sensation"
      },
      {
        "title": "電ファミニコゲーマー「『東方Project』ゲーム原曲の3週連続サブスク配信が8月14日より開催。…動画配信に関するガイドラインも公開」（2021-07-09）",
        "url": "https://news.denfaminicogamer.jp/news/210708r"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The beginning of Touhou Project",
        "body": "A series of doujin (self-published) games made by ZUN. The first work, \"Touhou Reiiden\", was for a PC called the PC-98. Later, new works were released under the name \"Team Shanghai Alice\", and the series grew greatly together with fans' derivative works.",
        "originNote": "Some sources date the festival showing to 1996 and others date production to 1995. Sources include fan-edited material. The first public showing is unconfirmed."
      },
      "zh": {
        "title": "东方Project的起点",
        "body": "由ZUN制作的同人游戏系列，第一部作品《东方灵异传》是面向名为PC-98的电脑的游戏。之后以“上海爱丽丝幻乐团”的名义推出新作品，并与粉丝的二次创作一起发展壮大。",
        "originNote": "有资料称1996年在大学校园祭展出，也有资料称1995年制作。资料包括爱好者编辑的内容，首次公开时间待核实。"
      },
      "ko": {
        "title": "동방 Project의 시작",
        "body": "ZUN 씨가 만드는 동인 게임 시리즈로, 첫 작품 \"동방영이전\"은 PC-98이라는 컴퓨터용이었습니다. 이후 \"상하이 앨리스 환악단\"이라는 이름으로 새 작품을 냈고, 팬들의 2차 창작과 함께 크게 발전했습니다.",
        "originNote": "대학 축제 전시를 1996년으로, 제작을 1995년으로 보는 자료가 있습니다. 팬 편집 자료가 포함되어 최초 공개 시기는 확인 중입니다."
      },
      "vi": {
        "title": "Khởi đầu của Touhou Project",
        "body": "Đây là loạt game doujin (tự phát hành) do ZUN làm. Tác phẩm đầu tiên \"Touhou Reiiden\" dành cho máy tính PC-98. Về sau, các tác phẩm mới được phát hành dưới tên \"Team Shanghai Alice\", và loạt game phát triển mạnh cùng với sáng tác phái sinh của người hâm mộ.",
        "originNote": "Có nguồn ghi trưng bày tại lễ hội đại học năm 1996, nguồn khác ghi sản xuất năm 1995. Có cả tài liệu do người hâm mộ biên soạn. Thời điểm ra mắt chưa được xác nhận."
      },
      "ne": {
        "title": "तोहो Project को सुरुवात",
        "body": "ZUN ले बनाउने दोउजिन (आफैं प्रकाशित) गेमको शृङ्खला हो। पहिलो कृति \"तोहो रेइइदेन\" PC-98 नामको कम्प्युटरका लागि थियो। पछि \"सांघाई एलिस गेनगाकुदान\" नामबाट नयाँ कृतिहरू निकालियो, र फ्यानहरूको दोस्रो सिर्जनासँगै यो धेरै फैलियो।",
        "originNote": "केही स्रोतले विश्वविद्यालयको प्रदर्शन सन् १९९६ मा र केहीले निर्माण सन् १९९५ मा भएको बताउँछन्। प्रशंसकले सम्पादन गरेका स्रोत पनि भएकाले पहिलो सार्वजनिक प्रदर्शनको मिति पुष्टि भएको छैन।"
      },
      "id": {
        "title": "Awal Touhou Project",
        "body": "Seri game doujin (terbitan mandiri) buatan ZUN. Karya pertamanya, \"Touhou Reiiden\", dibuat untuk komputer bernama PC-98. Kemudian karya baru dirilis dengan nama \"Team Shanghai Alice\", dan seri ini berkembang pesat bersama karya turunan para penggemar.",
        "originNote": "Ada sumber yang menyebut pameran kampus pada 1996 dan pembuatan pada 1995. Sebagian sumber disunting penggemar. Waktu penayangan pertama belum dipastikan."
      }
    }
  },
  {
    "id": "tl-touhou-koumakyou",
    "category": "touhou",
    "event": true,
    "origin": 2002,
    "title": "「{東方|とうほう}{紅魔郷|こうまきょう}」",
    "body": "2002{年|ねん}、{上海|しゃんはい}アリス{幻樂団|げんがくだん}の「{東方|とうほう}{紅魔郷|こうまきょう}」がコミックマーケットで{頒布|はんぷ}され、{当時|とうじ}の{記事|きじ}では{会場|かいじょう}で{完売|かんばい}したと{書|か}かれています。Windows{向|む}けの{最初|さいしょ}の{東方|とうほう}で、たくさんの{弾|たま}をよける「{弾幕|だんまく}」のシューティングゲームです。",
    "sources": [
      {
        "title": "窓の杜「巫女や魔法使いの冒険を描くシューティングゲーム「東方紅魔郷 体験版」」（2002-08-29）",
        "url": "https://forest.watch.impress.co.jp/article/2002/08/29/touhoukoumakyou.html"
      },
      {
        "title": "Game*Spark「「東方Project」原作ゲームのエンディングは配信禁止。『東方紅魔郷：New Classic』リリース前に…ガイドラインを確認しておこう」（2026-09-04）",
        "url": "https://www.gamespark.jp/article/2026/09/04/171768.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "\"Touhou Koumakyou\" (Embodiment of Scarlet Devil)",
        "body": "In 2002, Team Shanghai Alice's \"Touhou Koumakyou\" was distributed at Comic Market, and an article at the time wrote that it sold out at the venue. It was the first Touhou game for Windows, a \"danmaku\" (bullet curtain) shooting game where you dodge many bullets."
      },
      "zh": {
        "title": "《东方红魔乡》",
        "body": "2002年，上海爱丽丝幻乐团的《东方红魔乡》在Comic Market（同人展）上发行，当时的报道写道它在会场全部售完。这是第一部面向Windows的东方作品，是躲避大量子弹的“弹幕”射击游戏。"
      },
      "ko": {
        "title": "\"동방홍마향\"",
        "body": "2002년, 상하이 앨리스 환악단의 \"동방홍마향\"이 코믹 마켓에서 배포되었고, 당시 기사에는 행사장에서 완판되었다고 쓰여 있습니다. Windows용 첫 동방 작품으로, 많은 탄을 피하는 \"탄막\" 슈팅 게임입니다."
      },
      "vi": {
        "title": "\"Touhou Koumakyou\"",
        "body": "Năm 2002, \"Touhou Koumakyou\" của Team Shanghai Alice được phát hành tại Comic Market, và bài báo thời đó viết rằng game đã bán hết tại hội chợ. Đây là game Touhou đầu tiên cho Windows, một game bắn súng \"danmaku\" (màn đạn) phải né rất nhiều viên đạn."
      },
      "ne": {
        "title": "\"तोहो कोउमाक्यो\"",
        "body": "सन् २००२ मा सांघाई एलिस गेनगाकुदानको \"तोहो कोउमाक्यो\" कमिक मार्केटमा वितरण गरियो, र त्यस बेलाको लेखमा कार्यक्रमस्थलमै सबै बिक्यो भनी लेखिएको छ। यो Windows का लागि पहिलो तोहो गेम हो, जसमा धेरै गोली छल्नुपर्ने \"दानमाकु\" (गोलीको पर्दा) शैलीको सुटिङ गेम हो।"
      },
      "id": {
        "title": "\"Touhou Koumakyou\"",
        "body": "Pada 2002, \"Touhou Koumakyou\" karya Team Shanghai Alice dibagikan di Comic Market, dan artikel saat itu menulis bahwa game ini habis terjual di lokasi acara. Ini adalah game Touhou pertama untuk Windows, sebuah game tembak-menembak \"danmaku\" (tirai peluru) tempat pemain menghindari banyak peluru."
      }
    }
  },
  {
    "id": "tl-touhou-guideline",
    "category": "touhou",
    "event": true,
    "origin": 2021,
    "title": "{東方|とうほう}Projectの{動画|どうが}{配信|はいしん}ガイドライン",
    "body": "2021{年|ねん}7{月|がつ}、{東方|とうほう}Projectの{公式|こうしき}の{二次創作|にじそうさく}ガイドラインに、{動画|どうが}{配信|はいしん}サービスへの{投稿|とうこう}のルールが{加|くわ}わりました。{個人|こじん}のファン{活動|かつどう}としての{配信|はいしん}は{基本的|きほんてき}に{認|みと}められています。2024{年|ねん}5{月|がつ}にも、クラウドファンディングなどについて{更新|こうしん}されました。",
    "rights": "{個人|こじん}のファン{活動|かつどう}としての{二次創作|にじそうさく}は、{常識|じょうしき}の{範囲|はんい}で{基本的|きほんてき}に{自由|じゆう}です。ただし、{公式|こうしき}と{間違|まちが}えられる{内容|ないよう}、{原作|げんさく}ゲームのエンディングの{公開|こうかい}、スクリーンショットとプレイ{動画|どうが}{以外|いがい}のゲーム{素材|そざい}の{公開|こうかい}は{禁止|きんし}です。{会社|かいしゃ}が{営利|えいり}{目的|もくてき}で{使|つか}うときは{問|と}い{合|あ}わせが{必要|ひつよう}です。{作|つく}る{前|まえ}に{最新|さいしん}のガイドラインを{確|たし}かめましょう。",
    "sources": [
      {
        "title": "東方Projectよもやまニュース「東方Projectの二次創作ガイドライン」",
        "url": "https://touhou-project.news/guideline/"
      },
      {
        "title": "電ファミニコゲーマー「『東方Project』ゲーム原曲の3週連続サブスク配信が8月14日より開催。…動画配信に関するガイドラインも公開」（2021-07-09）",
        "url": "https://news.denfaminicogamer.jp/news/210708r"
      },
      {
        "title": "AUTOMATON「東方Project二次創作ガイドライン更新、「クラウドファンディングは原則控えてほしい」とお願い。…」（2024-05-31）",
        "url": "https://automaton-media.com/articles/newsjp/20240531-295683/"
      },
      {
        "title": "Game*Spark「「東方Project」原作ゲームのエンディングは配信禁止。…ガイドラインを確認しておこう」（2026-09-04）",
        "url": "https://www.gamespark.jp/article/2026/09/04/171768.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "Touhou Project's video streaming guidelines",
        "body": "In July 2021, rules for posting to video streaming services were added to Touhou Project's official guidelines for derivative works. Streaming as an individual fan activity is basically allowed. The guidelines were also updated in May 2024 about crowdfunding and other topics.",
        "rights": "Derivative works made as an individual fan activity are basically free within common sense. However, content that could be mistaken for official content, showing the original game's ending, and publishing game materials other than screenshots and play videos are prohibited. Companies that want to use it for profit need to contact the rights holder. Check the latest guidelines before you make something."
      },
      "zh": {
        "title": "东方Project的视频发布指南",
        "body": "2021年7月，东方Project官方的二次创作指南中加入了向视频发布服务投稿的规则。作为个人粉丝活动的直播和发布基本上是被允许的。2024年5月，指南又就众筹等内容进行了更新。",
        "rights": "作为个人粉丝活动的二次创作，在常识范围内基本是自由的。但是，容易被误认为官方的内容、公开原作游戏的结局、公开截图和游玩视频以外的游戏素材都是被禁止的。公司以营利为目的使用时需要咨询。创作前请先确认最新的指南。"
      },
      "ko": {
        "title": "동방 Project의 동영상 배포 가이드라인",
        "body": "2021년 7월, 동방 Project 공식 2차 창작 가이드라인에 동영상 서비스 투고 규칙이 추가되었습니다. 개인 팬 활동으로서의 방송은 기본적으로 허용됩니다. 2024년 5월에도 크라우드 펀딩 등에 관해 갱신되었습니다.",
        "rights": "개인 팬 활동으로서의 2차 창작은 상식의 범위 안에서 기본적으로 자유입니다. 다만 공식으로 오해받을 수 있는 내용, 원작 게임 엔딩 공개, 스크린샷과 플레이 동영상 이외의 게임 소재 공개는 금지입니다. 회사가 영리 목적으로 사용할 때는 문의가 필요합니다. 만들기 전에 최신 가이드라인을 확인합시다."
      },
      "vi": {
        "title": "Hướng dẫn đăng video của Touhou Project",
        "body": "Tháng 7 năm 2021, quy định về việc đăng lên các dịch vụ video được thêm vào hướng dẫn sáng tác phái sinh chính thức của Touhou Project. Việc phát sóng như một hoạt động người hâm mộ cá nhân về cơ bản được cho phép. Tháng 5 năm 2024, hướng dẫn cũng được cập nhật về gây quỹ cộng đồng và các nội dung khác.",
        "rights": "Sáng tác phái sinh như hoạt động người hâm mộ cá nhân về cơ bản là tự do trong phạm vi thường thức. Tuy nhiên, nội dung dễ bị nhầm là chính thức, công khai đoạn kết của game gốc, và công khai tài nguyên game ngoài ảnh chụp màn hình và video chơi game đều bị cấm. Công ty muốn dùng vì mục đích lợi nhuận cần liên hệ hỏi trước. Hãy kiểm tra hướng dẫn mới nhất trước khi sáng tác."
      },
      "ne": {
        "title": "तोहो Project को भिडियो प्रसारण निर्देशिका",
        "body": "सन् २०२१ जुलाईमा तोहो Project को आधिकारिक दोस्रो सिर्जना निर्देशिकामा भिडियो सेवाहरूमा पोस्ट गर्ने नियम थपियो। व्यक्तिगत फ्यान गतिविधिका रूपमा गरिने प्रसारणलाई आधारभूत रूपमा अनुमति छ। सन् २०२४ मेमा क्राउडफन्डिङ आदिबारे पनि अद्यावधिक गरियो।",
        "rights": "व्यक्तिगत फ्यान गतिविधिका रूपमा गरिने दोस्रो सिर्जना सामान्य समझको दायराभित्र आधारभूत रूपमा स्वतन्त्र छ। तर आधिकारिक हो भनी भ्रम पार्ने सामग्री, मूल गेमको अन्त्य (एन्डिङ) सार्वजनिक गर्नु, र स्क्रिनसट तथा खेल भिडियोबाहेकका गेम सामग्री सार्वजनिक गर्नु निषेधित छ। कम्पनीले नाफाका लागि प्रयोग गर्दा सोधपुछ गर्नुपर्छ। बनाउनुअघि नयाँ निर्देशिका जाँच गरौं।"
      },
      "id": {
        "title": "Pedoman unggah video Touhou Project",
        "body": "Pada Juli 2021, aturan tentang mengunggah ke layanan video ditambahkan ke pedoman karya turunan resmi Touhou Project. Siaran sebagai kegiatan penggemar perorangan pada dasarnya diizinkan. Pada Mei 2024, pedoman juga diperbarui soal crowdfunding dan hal lain.",
        "rights": "Karya turunan sebagai kegiatan penggemar perorangan pada dasarnya bebas dalam batas akal sehat. Namun, konten yang bisa disangka resmi, membuka ending game aslinya, dan membagikan materi game selain tangkapan layar dan video permainan dilarang. Perusahaan yang ingin memakainya untuk mencari untung perlu bertanya terlebih dahulu. Periksa pedoman terbaru sebelum berkarya."
      }
    }
  },
  {
    "id": "tl-imas",
    "category": "imas",
    "origin": 2005,
    "peak": null,
    "title": "アイドルマスター",
    "body": "2005{年|ねん}7{月|がつ}26{日|にち}に、ナムコ（{今|いま}のバンダイナムコエンターテインメント）が{稼働|かどう}を{始|はじ}めたゲームセンター{向|む}けのゲームです。プレイヤーは{芸能|げいのう}{事務所|じむしょ}のプロデューサーになって、アイドルを{育|そだ}てます。のちにアニメや{新|あたら}しいゲームが{作|つく}られる{大|おお}きなシリーズになりました。",
    "sources": [
      {
        "title": "ファミ通.com「初代『アイマス』が稼動を開始した日。人気シリーズの原点はアーケード版から始まった。…【今日は何の日？】」（2025-07-26）",
        "url": "https://www.famitsu.com/article/202507/48205"
      },
      {
        "title": "ASCII.jp「「アイドルマスター」はニコニコ動画の遊び方を作った」（2013-09-26）",
        "url": "https://ascii.jp/elem/000/000/827/827599/"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "THE IDOLM@STER",
        "body": "An arcade game that Namco (now Bandai Namco Entertainment) started running on July 26, 2005. The player becomes a producer at a talent agency and raises idols. It later became a big series with anime and new games."
      },
      "zh": {
        "title": "偶像大师",
        "body": "2005年7月26日由南梦宫（现在的万代南梦宫娱乐）开始运营的街机游戏。玩家成为演艺事务所的制作人，培养偶像。之后发展成包括动画和新游戏在内的大型系列。"
      },
      "ko": {
        "title": "아이돌마스터",
        "body": "2005년 7월 26일에 남코(지금의 반다이남코 엔터테인먼트)가 가동을 시작한 오락실용 게임입니다. 플레이어는 연예 기획사의 프로듀서가 되어 아이돌을 키웁니다. 이후 애니메이션과 새 게임이 만들어지는 큰 시리즈가 되었습니다."
      },
      "vi": {
        "title": "THE IDOLM@STER",
        "body": "Game thùng (arcade) được Namco (nay là Bandai Namco Entertainment) bắt đầu vận hành vào ngày 26 tháng 7 năm 2005. Người chơi trở thành nhà sản xuất của một công ty giải trí và đào tạo thần tượng. Về sau, nó trở thành một loạt lớn có cả anime và các game mới."
      },
      "ne": {
        "title": "आइडलमास्टर",
        "body": "सन् २००५ जुलाई २६ मा नाम्को (अहिलेको बान्दाइ नाम्को इन्टरटेनमेन्ट) ले सञ्चालन सुरु गरेको गेम सेन्टरको गेम हो। खेलाडी मनोरञ्जन कम्पनीको प्रोड्युसर बनेर आइडलहरूलाई हुर्काउँछ। पछि एनिमे र नयाँ गेमहरू बनेको ठूलो शृङ्खला भयो।"
      },
      "id": {
        "title": "THE IDOLM@STER",
        "body": "Game arkade yang mulai dioperasikan Namco (sekarang Bandai Namco Entertainment) pada 26 Juli 2005. Pemain menjadi produser di agensi hiburan dan membina idola. Kemudian game ini menjadi seri besar dengan anime dan game-game baru."
      }
    }
  },
  {
    "id": "tl-imas-nico",
    "category": "imas",
    "article": "net-mad",
    "origin": 2007,
    "peak": null,
    "title": "ニコニコ{動画|どうが}のアイドルマスター{動画|どうが}（ニコマス）",
    "body": "2007{年|ねん}1{月|がつ}に{発売|はつばい}されたXbox 360{版|ばん}のライブの{場面|ばめん}を{編集|へんしゅう}した{動画|どうが}が、{同|おな}じころに{始|はじ}まったニコニコ{動画|どうが}にたくさん{投稿|とうこう}されました。{投稿者|とうこうしゃ}のコミュニティが{早|はや}くからでき、こうした{動画|どうが}は「ニコマス」とも{呼|よ}ばれます。VOCALOIDの{作者|さくしゃ}の「P」という{名前|なまえ}にも{影響|えいきょう}を{与|あた}えたとされます。",
    "rights": "ゲームの{映像|えいぞう}や{音楽|おんがく}には{権利|けんり}があります。バンダイナムコエンターテインメントは2022{年|ねん}に{共通|きょうつう}の「ゲーム{実況|じっきょう}ポリシー」を{公開|こうかい}し、アイドルマスターシリーズもこれに{変|か}わりました。{動画|どうが}を{作|つく}るときは、{最新|さいしん}のルールを{確|たし}かめましょう。",
    "sources": [
      {
        "title": "ファミ通.com「『アイドルマスター』がXbox 360で家庭用ゲームに初登場。…【今日は何の日？】」（2020-01-25）",
        "url": "https://www.famitsu.com/news/202001/25191176.html"
      },
      {
        "title": "ASCII.jp「「アイドルマスター」はニコニコ動画の遊び方を作った」（2013-09-26）",
        "url": "https://ascii.jp/elem/000/000/827/827599/"
      },
      {
        "title": "ニコニコ大百科「ニコマス」（ファン編集の百科）",
        "url": "https://dic.nicovideo.jp/a/%E3%83%8B%E3%82%B3%E3%83%9E%E3%82%B9"
      },
      {
        "title": "電ファミニコゲーマー「バンダイナムコエンターテインメントが共通の“ゲーム実況ポリシー”を新たに公開。…」（2022-01-27）",
        "url": "https://news.denfaminicogamer.jp/news/220126u"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "THE IDOLM@STER videos on Niconico (\"Nicomas\")",
        "body": "Many videos that edited the live-performance scenes of the Xbox 360 version, released in January 2007, were posted on Niconico Douga, which started around the same time. A community of creators formed early, and these videos are also called \"Nicomas\". They are said to have influenced the \"P\" names used by VOCALOID creators.",
        "rights": "Game footage and music have rights holders. In 2022, Bandai Namco Entertainment published a common \"game streaming policy\", and THE IDOLM@STER series switched to it. When you make videos, check the latest rules."
      },
      "zh": {
        "title": "NICONICO动画上的偶像大师视频（“NICO MAS”）",
        "body": "2007年1月发售的Xbox 360版中演唱会场景被剪辑成视频，大量投稿到差不多同一时期开始的NICONICO动画上。投稿者社区很早就形成了，这类视频也被称为“NICO MAS”。据说它们还影响了VOCALOID作者使用“P”这一称呼。",
        "rights": "游戏的画面和音乐都有版权。万代南梦宫娱乐在2022年公开了统一的“游戏实况政策”，偶像大师系列也改为适用这一政策。制作视频时请确认最新规则。"
      },
      "ko": {
        "title": "니코니코 동화의 아이돌마스터 동영상(\"니코마스\")",
        "body": "2007년 1월에 발매된 Xbox 360판의 라이브 장면을 편집한 동영상이, 비슷한 시기에 시작된 니코니코 동화에 많이 투고되었습니다. 투고자 커뮤니티가 일찍부터 생겨났고, 이런 동영상은 \"니코마스\"라고도 불립니다. VOCALOID 작자들의 \"P\"라는 이름에도 영향을 주었다고 합니다.",
        "rights": "게임 영상과 음악에는 권리가 있습니다. 반다이남코 엔터테인먼트는 2022년에 공통 \"게임 실황 정책\"을 공개했고, 아이돌마스터 시리즈도 이것으로 바뀌었습니다. 동영상을 만들 때는 최신 규칙을 확인합시다."
      },
      "vi": {
        "title": "Video THE IDOLM@STER trên Niconico (\"Nicomas\")",
        "body": "Nhiều video biên tập lại cảnh biểu diễn trong bản Xbox 360 phát hành tháng 1 năm 2007 đã được đăng lên Niconico Douga, dịch vụ bắt đầu vào khoảng cùng thời điểm. Cộng đồng người đăng video hình thành từ sớm, và những video này còn được gọi là \"Nicomas\". Người ta cho rằng chúng đã ảnh hưởng đến cách gọi tên \"P\" của các tác giả VOCALOID.",
        "rights": "Hình ảnh và âm nhạc của game có chủ sở hữu quyền. Năm 2022, Bandai Namco Entertainment công bố \"chính sách phát sóng game\" chung, và loạt THE IDOLM@STER cũng chuyển sang chính sách này. Khi làm video, hãy kiểm tra quy định mới nhất."
      },
      "ne": {
        "title": "निकोनिको डोउगामा आइडलमास्टर भिडियो (\"निकोमास\")",
        "body": "सन् २००७ जनवरीमा निस्केको Xbox 360 संस्करणका लाइभ दृश्य सम्पादन गरिएका धेरै भिडियो, लगभग त्यही समयमा सुरु भएको निकोनिको डोउगामा पोस्ट गरिए। पोस्ट गर्नेहरूको समुदाय छिट्टै बन्यो, र यस्ता भिडियोलाई \"निकोमास\" पनि भनिन्छ। VOCALOID सर्जकहरूको \"P\" नाममा पनि यसले प्रभाव पारेको भनिन्छ।",
        "rights": "गेमका दृश्य र संगीतमा अधिकार हुन्छ। बान्दाइ नाम्को इन्टरटेनमेन्टले सन् २०२२ मा साझा \"गेम लाइभ टिप्पणी नीति\" सार्वजनिक गर्‍यो, र आइडलमास्टर शृङ्खला पनि यसैमा बदलियो। भिडियो बनाउँदा नयाँ नियम जाँच गरौं।"
      },
      "id": {
        "title": "Video THE IDOLM@STER di Niconico (\"Nicomas\")",
        "body": "Banyak video yang menyunting adegan pertunjukan langsung dari versi Xbox 360, yang dirilis Januari 2007, diunggah ke Niconico Douga yang mulai pada waktu yang hampir sama. Komunitas pengunggah terbentuk sejak awal, dan video seperti ini juga disebut \"Nicomas\". Video ini disebut memengaruhi nama \"P\" yang dipakai para kreator VOCALOID.",
        "rights": "Rekaman dan musik game memiliki pemegang hak. Pada 2022, Bandai Namco Entertainment merilis \"kebijakan siaran game\" bersama, dan seri THE IDOLM@STER juga beralih ke kebijakan ini. Saat membuat video, periksa aturan terbaru."
      }
    }
  },
  {
    "id": "tl-flash-souko",
    "category": "flash",
    "article": "net-kojin-site",
    "event": true,
    "origin": 2004,
    "title": "「おもしろフラッシュ{倉庫|そうこ}」の{人気|にんき}",
    "body": "Flash{作品|さくひん}を{紹介|しょうかい}するサイトが{人気|にんき}を{集|あつ}め、{似|に}た{名前|なまえ}がいくつもあった「おもしろフラッシュ{倉庫|そうこ}」は、2004{年|ねん}から2007{年|ねん}までYahoo! JAPANの{年間|ねんかん}{検索|けんさく}ワードランキングに{入|はい}りました。2ちゃんねるのFLASH・{動画|どうが}{板|いた}では、「{紅白|こうはく}FLASH{合戦|がっせん}」「FLASH★BOMB」などのイベントも{盛|も}り{上|あ}がりました。",
    "sources": [
      {
        "title": "ねとらぼ「「Flash終了」までの20年とはなんだったのか？ネット文化からアニメへ至るFlashの歴史を振り返る」（2017-08-01）",
        "url": "https://nlab.itmedia.co.jp/cont/articles/3269746/"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The popularity of \"Omoshiro Flash Souko\"",
        "body": "Websites that introduced Flash works became popular, and \"Omoshiro Flash Souko\" (Funny Flash Warehouse), a name used by several similar sites, was in Yahoo! JAPAN's yearly search word ranking from 2004 to 2007. On 2channel's \"FLASH and video\" board, events such as \"Kouhaku FLASH Gassen\" and \"FLASH★BOMB\" were also very lively."
      },
      "zh": {
        "title": "“有趣Flash仓库”的人气",
        "body": "介绍Flash作品的网站很受欢迎，有好几个名字相似的“有趣Flash仓库”从2004年到2007年一直进入Yahoo! JAPAN的年度搜索词排行榜。在2ch的“FLASH・动画版”上，“红白FLASH合战”“FLASH★BOMB”等活动也非常热闹。"
      },
      "ko": {
        "title": "\"재미있는 플래시 창고\"의 인기",
        "body": "플래시 작품을 소개하는 사이트가 인기를 모았고, 비슷한 이름이 여럿 있었던 \"재미있는 플래시 창고(오모시로 플래시 소코)\"는 2004년부터 2007년까지 Yahoo! JAPAN의 연간 검색어 랭킹에 들었습니다. 2채널의 FLASH·동영상 게시판에서는 \"홍백 FLASH 합전\", \"FLASH★BOMB\" 같은 이벤트도 활기를 띠었습니다."
      },
      "vi": {
        "title": "Sự nổi tiếng của \"Omoshiro Flash Souko\"",
        "body": "Các trang web giới thiệu tác phẩm Flash trở nên phổ biến, và \"Omoshiro Flash Souko\" (Kho Flash vui nhộn), cái tên được nhiều trang tương tự sử dụng, đã lọt vào bảng xếp hạng từ khóa tìm kiếm hằng năm của Yahoo! JAPAN từ 2004 đến 2007. Trên mục \"FLASH và video\" của 2channel, các sự kiện như \"Kouhaku FLASH Gassen\" và \"FLASH★BOMB\" cũng rất sôi nổi."
      },
      "ne": {
        "title": "\"ओमोसिरो फ्ल्यास सोउको\" को लोकप्रियता",
        "body": "फ्ल्यास कृतिहरू परिचय गराउने वेबसाइटहरू लोकप्रिय भए, र मिल्दोजुल्दो नामका धेरै साइट भएको \"ओमोसिरो फ्ल्यास सोउको\" (रमाइला फ्ल्यासको गोदाम) सन् २००४ देखि २००७ सम्म Yahoo! JAPAN को वार्षिक खोज शब्द र्याङ्किङमा पर्‍यो। २ च्यानलको FLASH तथा भिडियो बोर्डमा \"कोहाकु FLASH गास्सेन\" र \"FLASH★BOMB\" जस्ता कार्यक्रम पनि रमाइला भए।"
      },
      "id": {
        "title": "Popularitas \"Omoshiro Flash Souko\"",
        "body": "Situs yang memperkenalkan karya Flash menjadi populer, dan \"Omoshiro Flash Souko\" (Gudang Flash Lucu), nama yang dipakai beberapa situs serupa, masuk peringkat kata pencarian tahunan Yahoo! JAPAN dari 2004 sampai 2007. Di papan \"FLASH dan video\" 2channel, acara seperti \"Kouhaku FLASH Gassen\" dan \"FLASH★BOMB\" juga sangat meriah."
      }
    }
  },
  {
    "id": "tl-monar",
    "category": "meme",
    "article": "net-aa",
    "origin": 1999,
    "peak": null,
    "originNote": "はっきりした{誕生|たんじょう}の{年|とし}は{確認|かくにん}できませんでした。ここでは2ちゃんねるができた1999{年|ねん}を{目安|めやす}にしています。",
    "title": "モナー・ギコ{猫|ねこ}などのAAキャラクター",
    "body": "モナーやギコ{猫|ねこ}は、{文字|もじ}を{組|く}み{合|あ}わせて{描|か}くAA（アスキーアート）のキャラクターで、2ちゃんねるなどの{掲示板|けいじばん}で{親|した}しまれました。2002{年|ねん}にタカラが「ギコ{猫|ねこ}」を{商標|しょうひょう}として{出願|しゅつがん}したときは、ネットの{利用者|りようしゃ}から{強|つよ}い{反発|はんぱつ}があり、{出願|しゅつがん}は{取|と}り{下|さ}げられました。",
    "rights": "みんなが{使|つか}ってきたネットのキャラクターを、{会社|かいしゃ}が{自分|じぶん}だけのものにしてよいのかが{問題|もんだい}になりました。",
    "sources": [
      {
        "title": "ITmedia NEWS「「のまネコ」は「モナー」？　ネットで騒動に」（2005-09-09）",
        "url": "https://www.itmedia.co.jp/news/articles/0509/09/news088.html"
      },
      {
        "title": "ねとらぼ「かーずSPのインターネット回顧録：モナー、ギコ猫、しぃ……　今となっては懐かしい、2ちゃんねるから生まれた「AA文化」をFlashで振り返る」（2017-10-14）",
        "url": "https://nlab.itmedia.co.jp/cont/articles/3272038/"
      },
      {
        "title": "INTERNET Watch「【2000年のINTERNET Watch】「IT革命」が流行語に、…「2ちゃんねる」に注目集まる」（2026-03-02）",
        "url": "https://internet.watch.impress.co.jp/docs/special/30th/2076355.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "ASCII-art characters such as Mona and Giko",
        "body": "Mona and Giko the cat are AA (ASCII art) characters drawn by combining text characters, and they were loved on message boards such as 2channel. When Takara applied to register \"Giko-neko\" as a trademark in 2002, internet users strongly objected, and the application was withdrawn.",
        "originNote": "The exact year they were born could not be confirmed. Here, 1999, the year 2channel opened, is used as a guide.",
        "rights": "It became a question of whether a company may take for itself an internet character that many people had been using."
      },
      "zh": {
        "title": "MONA、GIKO猫等AA角色",
        "body": "MONA和GIKO猫是用文字组合画出来的AA（ASCII艺术）角色，在2ch等论坛上很受喜爱。2002年TAKARA公司把“GIKO猫”申请为商标时，遭到网友的强烈反对，申请被撤回。",
        "originNote": "无法确认它们诞生的确切年份。这里以2ch开设的1999年为大致标准。",
        "rights": "这引发了公司能否把大家一直在用的网络角色据为己有的争议。"
      },
      "ko": {
        "title": "모나·기코 고양이 등 AA 캐릭터",
        "body": "모나와 기코 고양이는 문자를 조합해 그리는 AA(아스키 아트) 캐릭터로, 2채널 등의 게시판에서 사랑받았습니다. 2002년에 다카라가 \"기코 고양이\"를 상표로 출원했을 때 인터넷 이용자들의 강한 반발이 있었고, 출원은 취하되었습니다.",
        "originNote": "정확한 탄생 연도는 확인할 수 없었습니다. 여기서는 2채널이 생긴 1999년을 기준으로 삼았습니다.",
        "rights": "모두가 써 온 인터넷 캐릭터를 회사가 혼자만의 것으로 해도 되는지가 문제가 되었습니다."
      },
      "vi": {
        "title": "Các nhân vật AA như Mona và mèo Giko",
        "body": "Mona và mèo Giko là các nhân vật AA (tranh ký tự ASCII) được vẽ bằng cách ghép các ký tự chữ, và được yêu thích trên các diễn đàn như 2channel. Năm 2002, khi công ty Takara nộp đơn đăng ký \"mèo Giko\" làm nhãn hiệu, người dùng mạng phản đối mạnh mẽ và đơn đăng ký đã bị rút lại.",
        "originNote": "Không xác nhận được năm ra đời chính xác. Ở đây lấy năm 1999, năm 2channel ra đời, làm mốc.",
        "rights": "Vụ việc đặt ra câu hỏi liệu một công ty có được chiếm làm của riêng nhân vật mạng mà mọi người cùng sử dụng hay không."
      },
      "ne": {
        "title": "मोना र गिको बिरालो जस्ता AA पात्र",
        "body": "मोना र गिको बिरालो अक्षरहरू जोडेर बनाइने AA (ASCII कला) का पात्र हुन्, जसलाई २ च्यानल जस्ता बुलेटिन बोर्डमा मन पराइयो। सन् २००२ मा टाकारा कम्पनीले \"गिको बिरालो\" लाई ट्रेडमार्कका रूपमा आवेदन दिँदा इन्टरनेट प्रयोगकर्ताहरूले कडा विरोध गरे, र आवेदन फिर्ता लिइयो।",
        "originNote": "जन्मेको ठ्याक्कै वर्ष पुष्टि गर्न सकिएन। यहाँ २ च्यानल खुलेको सन् १९९९ लाई आधार मानिएको छ।",
        "rights": "सबैले प्रयोग गर्दै आएको इन्टरनेट पात्रलाई कम्पनीले आफ्नो मात्र बनाउन मिल्छ कि मिल्दैन भन्ने प्रश्न उठ्यो।"
      },
      "id": {
        "title": "Karakter AA seperti Mona dan kucing Giko",
        "body": "Mona dan kucing Giko adalah karakter AA (seni ASCII) yang digambar dengan menggabungkan huruf, dan disukai di papan buletin seperti 2channel. Ketika Takara mengajukan \"kucing Giko\" sebagai merek dagang pada 2002, pengguna internet sangat menentang, dan permohonan itu ditarik.",
        "originNote": "Tahun lahirnya yang pasti tidak dapat dipastikan. Di sini tahun 1999, saat 2channel dibuka, dipakai sebagai patokan.",
        "rights": "Muncul pertanyaan apakah perusahaan boleh memiliki sendiri karakter internet yang selama ini dipakai banyak orang."
      }
    }
  },
  {
    "id": "tl-neko-meme",
    "category": "meme",
    "origin": 2024,
    "peak": null,
    "title": "{猫|ねこ}ミーム",
    "body": "ネットで{広|ひろ}まった{猫|ねこ}のおもしろい{場面|ばめん}の{素材|そざい}を{切|き}り{貼|は}りして、{身|み}の{回|まわ}りの「あるある」などを{表|あらわ}す{動画|どうが}です。2024{年|ねん}にTikTokを{中心|ちゅうしん}に{大|おお}きく{流行|りゅうこう}し、{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}2024のノミネート{語|ご}に{選|えら}ばれました。",
    "rights": "{元|もと}の{猫|ねこ}の{動画|どうが}にも、{撮|と}った{人|ひと}の{権利|けんり}があります。{素材|そざい}を{使|つか}うときは、{使|つか}ってよいものか{確|たし}かめましょう。",
    "caution": "{自分|じぶん}や{友|とも}だちの{学校|がっこう}・{家|いえ}が{分|わ}かる{話|はなし}は、{動画|どうが}にしないようにしましょう。",
    "sources": [
      {
        "title": "新語・流行語大賞「第41回 2024年 ノミネート語」",
        "url": "https://www.jiyu.co.jp/singo/index.php?eid=00041"
      },
      {
        "title": "ITmedia ビジネスオンライン「なぜ「猫ミーム」は流行り続けているのか？　ネットの最強コンテンツを分析」（2024-04-26）",
        "url": "https://www.itmedia.co.jp/business/articles/2404/26/news040.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "Cat memes",
        "body": "Videos that cut and paste funny cat clips that spread online to show everyday \"relatable\" moments. They became hugely popular in 2024, mainly on TikTok, and were chosen as a nominee for the 2024 New Words and Buzzwords Award.",
        "rights": "The original cat videos also belong to the people who filmed them. When you use clips, check whether you are allowed to use them.",
        "caution": "Do not make videos about stories that reveal your or your friends' school or home."
      },
      "zh": {
        "title": "猫meme",
        "body": "把网上流传的猫咪搞笑片段素材剪辑拼接，用来表现身边“常有的事”等的视频。2024年以TikTok为中心大流行，并入选了2024年新语・流行语大奖的提名词。",
        "rights": "原本的猫咪视频也属于拍摄者。使用素材时，请确认是否可以使用。",
        "caution": "不要把能让人知道自己或朋友的学校、住处的事情做成视频。"
      },
      "ko": {
        "title": "고양이 밈",
        "body": "인터넷에서 퍼진 고양이의 재미있는 장면 소재를 잘라 붙여서 주변의 \"공감 가는 일\" 등을 표현하는 동영상입니다. 2024년에 틱톡을 중심으로 크게 유행했고, 신어·유행어 대상 2024의 후보어로 뽑혔습니다.",
        "rights": "원래의 고양이 동영상에도 찍은 사람의 권리가 있습니다. 소재를 쓸 때는 써도 되는 것인지 확인합시다.",
        "caution": "자신이나 친구의 학교·집을 알 수 있는 이야기는 동영상으로 만들지 맙시다."
      },
      "vi": {
        "title": "Meme mèo",
        "body": "Là các video cắt ghép những cảnh mèo hài hước lan truyền trên mạng để thể hiện những chuyện \"ai cũng gặp\" trong cuộc sống quanh mình. Năm 2024, chúng thịnh hành mạnh, chủ yếu trên TikTok, và được chọn vào danh sách đề cử của Giải từ mới và từ thịnh hành 2024.",
        "rights": "Video mèo gốc cũng thuộc quyền của người đã quay. Khi dùng tư liệu, hãy kiểm tra xem có được phép dùng không.",
        "caution": "Đừng làm video về những chuyện có thể làm lộ trường học hay nhà của bạn hoặc bạn bè."
      },
      "ne": {
        "title": "बिरालो मिम",
        "body": "इन्टरनेटमा फैलिएका बिरालाका रमाइला दृश्यहरू काटेर जोडी, आफ्नो वरपरका \"सबैलाई हुने कुरा\" आदि देखाउने भिडियो हो। सन् २०२४ मा TikTok मा केन्द्रित भएर निकै लोकप्रिय भयो, र नयाँ शब्द तथा चर्चित शब्द पुरस्कार २०२४ को मनोनीत शब्दमा छानियो।",
        "rights": "मूल बिरालाका भिडियोमा पनि खिच्ने मानिसको अधिकार हुन्छ। सामग्री प्रयोग गर्दा प्रयोग गर्न मिल्छ कि मिल्दैन जाँच गरौं।",
        "caution": "आफ्नो वा साथीको विद्यालय वा घर थाहा हुने कुरा भिडियो नबनाऔं।"
      },
      "id": {
        "title": "Meme kucing",
        "body": "Video yang memotong dan menempel adegan lucu kucing yang menyebar di internet untuk menggambarkan hal-hal \"yang sering terjadi\" di sekitar kita. Pada 2024, meme ini sangat populer, terutama di TikTok, dan terpilih sebagai nominasi Penghargaan Kata Baru dan Kata Populer 2024.",
        "rights": "Video kucing aslinya juga merupakan hak orang yang merekamnya. Saat memakai materi, periksa apakah boleh dipakai.",
        "caution": "Jangan membuat video tentang cerita yang bisa membuka sekolah atau rumahmu atau temanmu."
      }
    }
  },
  {
    "id": "tl-net-ryukougo",
    "category": "meme",
    "event": true,
    "origin": 2007,
    "title": "「ネット{流行語|りゅうこうご}{大賞|たいしょう}」の{始|はじ}まり",
    "body": "その{年|とし}にネットでいちばん{盛|も}り{上|あ}がった{言葉|ことば}を{選|えら}ぶWebイベントで、2007{年|ねん}に{始|はじ}まりました。{一般|いっぱん}の{人|ひと}も{投票|とうひょう}でき、2018{年|ねん}にはニュースサイト「ガジェット{通信|つうしん}」が{中心|ちゅうしん}になって{募集|ぼしゅう}や{選考|せんこう}をしていました。",
    "sources": [
      {
        "title": "ねとらぼ「平成最後の「ネット流行語大賞」一般投票スタート！　2018年もっともネットで盛り上がった言葉はどれ？」（2018-11-23）",
        "url": "https://nlab.itmedia.co.jp/cont/articles/3284950/"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The start of the \"Net Buzzword Award\"",
        "body": "A web event that chooses the words that were most talked about online that year. It started in 2007. The general public can vote, and in 2018 the news site \"Gadget Tsushin\" was mainly in charge of collecting entries and selecting the winners."
      },
      "zh": {
        "title": "“网络流行语大奖”的开始",
        "body": "评选当年网上最热门词语的网络活动，始于2007年。普通人也可以投票，2018年时由新闻网站“Gadget通信”主导征集和评选。"
      },
      "ko": {
        "title": "\"인터넷 유행어 대상\"의 시작",
        "body": "그해 인터넷에서 가장 화제가 된 말을 고르는 웹 이벤트로, 2007년에 시작되었습니다. 일반인도 투표할 수 있으며, 2018년에는 뉴스 사이트 \"가젯 통신\"이 중심이 되어 모집과 선정을 했습니다."
      },
      "vi": {
        "title": "Sự ra đời của \"Giải từ thịnh hành trên mạng\"",
        "body": "Một sự kiện trên web chọn ra những từ được bàn tán nhiều nhất trên mạng trong năm, bắt đầu từ năm 2007. Người bình thường cũng có thể bình chọn, và vào năm 2018, trang tin \"Gadget Tsushin\" là đơn vị chính phụ trách thu thập và tuyển chọn."
      },
      "ne": {
        "title": "\"नेट चर्चित शब्द पुरस्कार\" को सुरुवात",
        "body": "त्यो वर्ष इन्टरनेटमा सबैभन्दा बढी चर्चा भएका शब्द छान्ने वेब कार्यक्रम हो, जुन सन् २००७ मा सुरु भयो। आम मानिसले पनि मतदान गर्न सक्छन्, र सन् २०१८ मा समाचार साइट \"गजेट चुसिन\" ले मुख्य भूमिका लिएर सङ्कलन र छनोट गरेको थियो।"
      },
      "id": {
        "title": "Awal \"Penghargaan Kata Populer Internet\"",
        "body": "Acara web yang memilih kata-kata yang paling ramai dibicarakan di internet pada tahun itu, dimulai pada 2007. Masyarakat umum juga bisa memilih, dan pada 2018 situs berita \"Gadget Tsushin\" menjadi penyelenggara utama pengumpulan dan seleksi."
      }
    }
  },
  {
    "id": "tl-amabie",
    "category": "meme",
    "article": "net-hashtag",
    "event": true,
    "origin": 2020,
    "title": "アマビエと「#アマビエチャレンジ」",
    "body": "2020{年|ねん}、{新型|しんがた}コロナウイルスが{広|ひろ}がる{中|なか}で、{病気|びょうき}をおさめるといわれる{江戸|えど}{時代|じだい}の{妖怪|ようかい}「アマビエ」がSNSで{注目|ちゅうもく}されました。ハッシュタグをつけて{絵|え}を{投稿|とうこう}する{動|うご}きにプロの{漫画家|まんがか}なども{参加|さんか}し、{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}2020のトップテンに{選|えら}ばれました。",
    "sources": [
      {
        "title": "新語・流行語大賞「第37回 2020年 授賞語」",
        "url": "https://www.jiyu.co.jp/singo/index.php?eid=00037"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "Amabie and the \"#AmabieChallenge\"",
        "body": "In 2020, as the novel coronavirus spread, \"Amabie\", a yokai (spirit) from the Edo period said to calm epidemics, drew attention on social media. Professional manga artists and others joined in posting drawings with hashtags, and the word was chosen for the top ten of the 2020 New Words and Buzzwords Award."
      },
      "zh": {
        "title": "阿玛比埃与“#阿玛比埃挑战”",
        "body": "2020年，在新冠病毒扩散期间，据说能平息疫病的江户时代妖怪“阿玛比埃”在社交网络上受到关注。职业漫画家等也参与了加上话题标签投稿画作的活动，这个词入选了2020年新语・流行语大奖前十名。"
      },
      "ko": {
        "title": "아마비에와 \"#아마비에 챌린지\"",
        "body": "2020년, 코로나19가 퍼지는 가운데 역병을 잠재운다고 전해지는 에도 시대의 요괴 \"아마비에\"가 SNS에서 주목받았습니다. 해시태그를 붙여 그림을 올리는 움직임에 프로 만화가 등도 참여했고, 신어·유행어 대상 2020 톱10에 뽑혔습니다."
      },
      "vi": {
        "title": "Amabie và \"#AmabieChallenge\"",
        "body": "Năm 2020, khi virus corona chủng mới lan rộng, \"Amabie\", một yêu quái thời Edo được cho là có thể dẹp dịch bệnh, đã được chú ý trên mạng xã hội. Cả các họa sĩ truyện tranh chuyên nghiệp cũng tham gia phong trào đăng tranh vẽ kèm hashtag, và từ này được chọn vào top 10 Giải từ mới và từ thịnh hành 2020."
      },
      "ne": {
        "title": "आमाबिए र \"#आमाबिए च्यालेन्ज\"",
        "body": "सन् २०२० मा नयाँ कोरोना भाइरस फैलिरहेका बेला, महामारी शान्त पार्छ भनिने एदो कालको भूतप्रेत पात्र \"आमाबिए\" सामाजिक सञ्जालमा चर्चामा आयो। ह्यासट्याग राखेर चित्र पोस्ट गर्ने अभियानमा व्यावसायिक मङ्गा कलाकारहरू पनि सहभागी भए, र यो शब्द नयाँ शब्द तथा चर्चित शब्द पुरस्कार २०२० को शीर्ष दसमा छानियो।"
      },
      "id": {
        "title": "Amabie dan \"#AmabieChallenge\"",
        "body": "Pada 2020, saat virus korona baru menyebar, \"Amabie\", yokai (makhluk gaib) dari zaman Edo yang konon dapat meredakan wabah, menjadi perhatian di media sosial. Komikus profesional dan lainnya ikut serta dalam gerakan mengunggah gambar dengan tagar, dan kata ini terpilih dalam sepuluh besar Penghargaan Kata Baru dan Kata Populer 2020."
      }
    }
  },
  {
    "id": "tl-jikkyo-nico",
    "category": "gamejikkyo",
    "article": "net-jikkyou",
    "origin": 2007,
    "peak": {
      "from": 2008,
      "to": 2009
    },
    "title": "ニコニコ{動画|どうが}の「{実況|じっきょう}プレイ」",
    "body": "ゲームを{遊|あそ}びながら{話|はな}す{声|こえ}もいっしょに{入|い}れた「{実況|じっきょう}プレイ{動画|どうが}」は、ニコニコ{動画|どうが}の{初期|しょき}の2007{年|ねん}から{少|すこ}しずつ{投稿|とうこう}されていました。2008{年|ねん}ごろから{急|きゅう}に{増|ふ}え、2009{年|ねん}にはゲーム{動画|どうが}の{中|なか}での{割合|わりあい}がいちばん{大|おお}きくなりました。",
    "sources": [
      {
        "title": "ASCII.jp「再生数200億！ ニコニコ動画の半分は「ゲーム」タグでできている」（2015-06-25）",
        "url": "https://ascii.jp/elem/000/001/021/1021640/"
      },
      {
        "title": "AUTOMATON「ニコ動の実況プレイでゲーム売上が伸びたという実話」（2014-07-18）",
        "url": "https://automaton-media.com/articles/columnjp/niconico-sales-boosted/"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "\"Let's Play\" videos on Niconico",
        "body": "\"Jikkyou play\" videos, which include the player's voice talking while playing a game, were posted little by little from 2007, the early days of Niconico Douga. They increased rapidly from around 2008, and in 2009 their share among game videos was the largest."
      },
      "zh": {
        "title": "NICONICO动画的“实况游玩”",
        "body": "一边玩游戏一边把说话声音也录进去的“实况游玩视频”，从NICONICO动画初期的2007年起就有人陆续投稿。2008年前后数量急剧增加，2009年在游戏视频中所占的比例达到最大。"
      },
      "ko": {
        "title": "니코니코 동화의 \"실황 플레이\"",
        "body": "게임을 하면서 말하는 목소리도 함께 넣은 \"실황 플레이 동영상\"은 니코니코 동화 초기인 2007년부터 조금씩 투고되었습니다. 2008년 무렵부터 급격히 늘었고, 2009년에는 게임 동영상 중 차지하는 비율이 가장 커졌습니다."
      },
      "vi": {
        "title": "\"Jikkyou play\" (video vừa chơi vừa bình luận) trên Niconico",
        "body": "Các \"video jikkyou play\" ghi cả giọng người chơi nói chuyện trong lúc chơi game đã được đăng dần dần từ năm 2007, thời kỳ đầu của Niconico Douga. Số lượng tăng mạnh từ khoảng năm 2008, và đến năm 2009 thì tỷ lệ của chúng trong các video game là lớn nhất."
      },
      "ne": {
        "title": "निकोनिको डोउगाको \"जिक्क्यो प्ले\"",
        "body": "गेम खेल्दै बोलेको आवाज पनि सँगै राखिएका \"जिक्क्यो प्ले भिडियो\" निकोनिको डोउगाको सुरुआती समय सन् २००७ देखि थोरै थोरै पोस्ट हुँदै थिए। सन् २००८ तिरबाट यो एक्कासि बढ्यो, र सन् २००९ मा गेम भिडियोमध्ये यसको अनुपात सबैभन्दा ठूलो भयो।"
      },
      "id": {
        "title": "\"Jikkyou play\" di Niconico",
        "body": "Video \"jikkyou play\" yang juga merekam suara pemain berbicara sambil bermain game sudah diunggah sedikit demi sedikit sejak 2007, masa awal Niconico Douga. Jumlahnya meningkat tajam sejak sekitar 2008, dan pada 2009 porsinya di antara video game menjadi yang terbesar."
      }
    }
  },
  {
    "id": "tl-jikkyo-live",
    "category": "gamejikkyo",
    "article": "net-jikkyou",
    "event": true,
    "origin": 2018,
    "title": "ゲーム{会社|がいしゃ}の{実況|じっきょう}・{配信|はいしん}ガイドライン",
    "body": "2018{年|ねん}11{月|がつ}、{任天堂|にんてんどう}がゲームの{映像|えいぞう}を{使|つか}った{動画|どうが}や{配信|はいしん}のガイドラインを{公開|こうかい}し、{決|き}められたサービスでの{収益化|しゅうえきか}も{認|みと}めました。2022{年|ねん}にはバンダイナムコエンターテインメントも{共通|きょうつう}の「ゲーム{実況|じっきょう}ポリシー」を{公開|こうかい}するなど、ゲーム{実況|じっきょう}はルールのある{文化|ぶんか}として{広|ひろ}がりました。",
    "rights": "ゲームの{映像|えいぞう}や{音楽|おんがく}の{権利|けんり}は、ゲームを{作|つく}った{会社|かいしゃ}などにあります。{実況|じっきょう}や{配信|はいしん}をするときは、そのゲームの{会社|かいしゃ}のガイドラインを{読|よ}んで{守|まも}りましょう。{発売日|はつばいび}より{前|まえ}の{配信|はいしん}などは{認|みと}められていないことがあります。",
    "caution": "{配信|はいしん}では、{名前|なまえ}・{学校|がっこう}・{住|す}んでいる{場所|ばしょ}などの{個人|こじん}{情報|じょうほう}が{声|こえ}や{画面|がめん}で{出|で}ないように{気|き}をつけましょう。",
    "sources": [
      {
        "title": "ファミ通.com「任天堂がプレイ動画投稿などに関するガイドラインを公開。個人のYouTube、ニコニコなどでの収益化も認められることに」（2018-11-29）",
        "url": "https://www.famitsu.com/news/201811/29168366.html"
      },
      {
        "title": "電ファミニコゲーマー「バンダイナムコエンターテインメントが共通の“ゲーム実況ポリシー”を新たに公開。…」（2022-01-27）",
        "url": "https://news.denfaminicogamer.jp/news/220126u"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "Game companies' guidelines for Let's Plays and streaming",
        "body": "In November 2018, Nintendo published guidelines for videos and streams that use game footage, and also allowed monetization on designated services. In 2022, Bandai Namco Entertainment also published a common \"game streaming policy\", and game commentary spread as a culture with rules.",
        "rights": "The rights to game footage and music belong to the companies that made the games and others. When you do commentary or streaming, read and follow that game company's guidelines. Streaming before the release date and similar things may not be allowed.",
        "caution": "When streaming, be careful that personal information such as your name, school or where you live does not come out in your voice or on the screen."
      },
      "zh": {
        "title": "游戏公司的实况・直播指南",
        "body": "2018年11月，任天堂公开了使用游戏画面制作视频和直播的指南，并允许在指定服务上获得收益。2022年万代南梦宫娱乐也公开了统一的“游戏实况政策”等，游戏实况作为一种有规则的文化扩展开来。",
        "rights": "游戏画面和音乐的权利属于制作游戏的公司等。进行实况或直播时，请阅读并遵守该游戏公司的指南。在发售日之前直播等行为有时是不被允许的。",
        "caution": "直播时，注意不要通过声音或画面泄露姓名、学校、住处等个人信息。"
      },
      "ko": {
        "title": "게임 회사의 실황·방송 가이드라인",
        "body": "2018년 11월, 닌텐도가 게임 영상을 사용한 동영상과 방송에 관한 가이드라인을 공개하고, 지정된 서비스에서의 수익화도 인정했습니다. 2022년에는 반다이남코 엔터테인먼트도 공통 \"게임 실황 정책\"을 공개하는 등, 게임 실황은 규칙이 있는 문화로 퍼졌습니다.",
        "rights": "게임 영상과 음악의 권리는 게임을 만든 회사 등에 있습니다. 실황이나 방송을 할 때는 그 게임 회사의 가이드라인을 읽고 지킵시다. 발매일 전 방송 등은 허용되지 않는 경우가 있습니다.",
        "caution": "방송할 때는 이름·학교·사는 곳 같은 개인 정보가 목소리나 화면으로 나오지 않도록 조심합시다."
      },
      "vi": {
        "title": "Hướng dẫn về bình luận và phát sóng game của các công ty game",
        "body": "Tháng 11 năm 2018, Nintendo công bố hướng dẫn về video và phát sóng sử dụng hình ảnh game, đồng thời cho phép kiếm tiền trên các dịch vụ được chỉ định. Năm 2022, Bandai Namco Entertainment cũng công bố \"chính sách phát sóng game\" chung, và việc bình luận game lan rộng như một văn hóa có quy tắc.",
        "rights": "Quyền đối với hình ảnh và âm nhạc của game thuộc về công ty làm ra game và những bên liên quan. Khi bình luận hay phát sóng, hãy đọc và tuân thủ hướng dẫn của công ty game đó. Việc phát sóng trước ngày phát hành có thể không được phép.",
        "caution": "Khi phát sóng, hãy cẩn thận để thông tin cá nhân như tên, trường học, nơi ở không lộ ra qua giọng nói hay màn hình."
      },
      "ne": {
        "title": "गेम कम्पनीका लाइभ टिप्पणी र प्रसारण निर्देशिका",
        "body": "सन् २०१८ नोभेम्बरमा निन्टेन्डोले गेमका दृश्य प्रयोग गरिएका भिडियो र प्रसारणबारे निर्देशिका सार्वजनिक गर्‍यो, र तोकिएका सेवामा आम्दानी गर्न पनि अनुमति दियो। सन् २०२२ मा बान्दाइ नाम्को इन्टरटेनमेन्टले पनि साझा \"गेम लाइभ टिप्पणी नीति\" सार्वजनिक गर्‍यो, र गेम लाइभ टिप्पणी नियमसहितको संस्कृतिका रूपमा फैलियो।",
        "rights": "गेमका दृश्य र संगीतको अधिकार गेम बनाउने कम्पनी आदिमा हुन्छ। लाइभ टिप्पणी वा प्रसारण गर्दा त्यो गेम कम्पनीको निर्देशिका पढेर पालना गरौं। बिक्री मितिभन्दा अघिको प्रसारण आदिलाई अनुमति नहुन सक्छ।",
        "caution": "प्रसारण गर्दा नाम, विद्यालय, बस्ने ठाउँ जस्ता व्यक्तिगत जानकारी आवाज वा स्क्रिनमा नआओस् भनेर ध्यान दिऔं।"
      },
      "id": {
        "title": "Pedoman siaran dan komentar game dari perusahaan game",
        "body": "Pada November 2018, Nintendo merilis pedoman untuk video dan siaran yang memakai rekaman game, serta mengizinkan monetisasi di layanan yang ditentukan. Pada 2022, Bandai Namco Entertainment juga merilis \"kebijakan siaran game\" bersama, dan siaran komentar game menyebar sebagai budaya yang punya aturan.",
        "rights": "Hak atas rekaman dan musik game dimiliki perusahaan pembuat game dan pihak terkait. Saat melakukan komentar atau siaran, baca dan patuhi pedoman perusahaan game tersebut. Siaran sebelum tanggal rilis dan hal serupa mungkin tidak diizinkan.",
        "caution": "Saat siaran, berhati-hatilah agar informasi pribadi seperti nama, sekolah, atau tempat tinggal tidak terdengar atau terlihat di layar."
      }
    }
  },
  {
    "id": "tl-esports",
    "category": "gamejikkyo",
    "event": true,
    "origin": 2018,
    "title": "「eスポーツ」が{流行語|りゅうこうご}{大賞|たいしょう}のトップテンに",
    "body": "{対戦|たいせん}するゲームをスポーツの{競技|きょうぎ}としてとらえる「eスポーツ」が、2018{年|ねん}の{新語|しんご}・{流行語|りゅうこうご}{大賞|たいしょう}でノミネートされ、トップテンに{選|えら}ばれました。{受賞|じゅしょう}したのは{日本|にほん}eスポーツ{連合|れんごう}です。",
    "sources": [
      {
        "title": "新語・流行語大賞「第35回 2018年 授賞語」",
        "url": "https://www.jiyu.co.jp/singo/index.php?eid=00035"
      },
      {
        "title": "ユーキャン「『現代用語の基礎知識』選 2018ユーキャン新語・流行語大賞 ノミネート語発表！」（2018-11-07）",
        "url": "https://www.u-can.co.jp/company/news/1201193_3482.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "\"esports\" enters the Buzzword Award top ten",
        "body": "\"esports\", which treats competitive video games as a sport, was nominated for the 2018 New Words and Buzzwords Award and chosen for the top ten. The award went to the Japan esports Union."
      },
      "zh": {
        "title": "“电子竞技”入选流行语大奖前十",
        "body": "把对战类游戏视为体育竞技的“电子竞技（e-sports）”，在2018年新语・流行语大奖中获得提名，并入选前十名。获奖者是日本电子竞技联合会。"
      },
      "ko": {
        "title": "\"e스포츠\"가 유행어 대상 톱10에",
        "body": "대전 게임을 스포츠 경기로 보는 \"e스포츠\"가 2018년 신어·유행어 대상 후보에 올랐고 톱10에 뽑혔습니다. 수상자는 일본 e스포츠 연합입니다."
      },
      "vi": {
        "title": "\"Thể thao điện tử\" vào top 10 Giải từ thịnh hành",
        "body": "\"Thể thao điện tử\" (esports), cách xem các game đối kháng như một môn thi đấu thể thao, đã được đề cử tại Giải từ mới và từ thịnh hành năm 2018 và được chọn vào top 10. Đơn vị nhận giải là Liên đoàn esports Nhật Bản."
      },
      "ne": {
        "title": "\"इस्पोर्ट्स\" चर्चित शब्द पुरस्कारको शीर्ष दसमा",
        "body": "प्रतिस्पर्धात्मक गेमलाई खेलकुद प्रतियोगिताका रूपमा हेर्ने \"इस्पोर्ट्स\" सन् २०१८ को नयाँ शब्द तथा चर्चित शब्द पुरस्कारमा मनोनीत भयो र शीर्ष दसमा छानियो। पुरस्कार जापान इस्पोर्ट्स संघले पायो।"
      },
      "id": {
        "title": "\"esports\" masuk sepuluh besar Penghargaan Kata Populer",
        "body": "\"esports\", yang memandang game pertandingan sebagai cabang olahraga, dinominasikan dalam Penghargaan Kata Baru dan Kata Populer 2018 dan terpilih masuk sepuluh besar. Penerima penghargaannya adalah Japan esports Union."
      }
    }
  },
  {
    "id": "tl-youtube-ja",
    "category": "video",
    "event": true,
    "origin": 2007,
    "title": "YouTube{日本語|にほんご}{版|ばん}の{公開|こうかい}",
    "body": "2007{年|ねん}6{月|がつ}19{日|にち}、YouTubeの{日本語|にほんご}{版|ばん}が{始|はじ}まり、メニューやヘルプ、{投稿|とうこう}の{画面|がめん}などが{日本語|にほんご}になりました。それまでも、{日本語|にほんご}での{検索|けんさく}や{投稿|とうこう}はできました。",
    "sources": [
      {
        "title": "INTERNET Watch「YouTubeが日本語版サービスを開始、10カ国に対応」（2007-06-19）",
        "url": "https://internet.watch.impress.co.jp/cda/news/2007/06/19/16089.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The launch of YouTube's Japanese version",
        "body": "On June 19, 2007, the Japanese version of YouTube started, and menus, help pages and upload screens became available in Japanese. Even before that, searching and posting in Japanese were possible."
      },
      "zh": {
        "title": "YouTube日语版上线",
        "body": "2007年6月19日，YouTube日语版上线，菜单、帮助以及投稿页面等都变成了日语。在此之前，也已经可以用日语搜索和投稿。"
      },
      "ko": {
        "title": "유튜브 일본어판 공개",
        "body": "2007년 6월 19일, 유튜브 일본어판이 시작되어 메뉴와 도움말, 투고 화면 등이 일본어가 되었습니다. 그 전에도 일본어로 검색하거나 투고할 수는 있었습니다."
      },
      "vi": {
        "title": "Ra mắt phiên bản tiếng Nhật của YouTube",
        "body": "Ngày 19 tháng 6 năm 2007, phiên bản tiếng Nhật của YouTube bắt đầu, các menu, trang trợ giúp và màn hình đăng video đều được chuyển sang tiếng Nhật. Trước đó, người dùng cũng đã có thể tìm kiếm và đăng bằng tiếng Nhật."
      },
      "ne": {
        "title": "YouTube को जापानी संस्करण सार्वजनिक",
        "body": "सन् २००७ जुन १९ मा YouTube को जापानी संस्करण सुरु भयो, र मेनु, सहायता तथा पोस्ट गर्ने पृष्ठहरू जापानी भाषामा भए। त्यसअघि पनि जापानी भाषामा खोज्न र पोस्ट गर्न सकिन्थ्यो।"
      },
      "id": {
        "title": "Peluncuran YouTube versi bahasa Jepang",
        "body": "Pada 19 Juni 2007, YouTube versi bahasa Jepang dimulai, dan menu, halaman bantuan, serta layar unggah menjadi berbahasa Jepang. Sebelumnya pun, pencarian dan unggahan dalam bahasa Jepang sudah bisa dilakukan."
      }
    }
  },
  {
    "id": "tl-nico-live",
    "category": "video",
    "event": true,
    "origin": 2007,
    "title": "ニコニコ{生放送|なまほうそう}の{始|はじ}まり",
    "body": "2007{年|ねん}12{月|がつ}25{日|にち}、ニコニコ{動画|どうが}で「ニコニコ{生放送|なまほうそう}」の{実験|じっけん}が{行|おこな}われ、{見|み}ている{人|ひと}がリアルタイムでコメントを{送|おく}れました。2008{年|ねん}12{月|がつ}には、{利用者|りようしゃ}が{自分|じぶん}で{放送|ほうそう}できる「ユーザー{生放送|なまほうそう}」が{加|くわ}わりました。",
    "caution": "{生放送|なまほうそう}で{話|はな}したことや{映|うつ}ったものは、すぐに{多|おお}くの{人|ひと}に{届|とど}きます。{個人|こじん}{情報|じょうほう}を{出|だ}さないようにしましょう。",
    "sources": [
      {
        "title": "INTERNET Watch「「ニコニコ動画」で生放送実験、ひろゆき氏ら開発秘話語る」（2007-12-25）",
        "url": "https://internet.watch.impress.co.jp/cda/news/2007/12/25/17994.html"
      },
      {
        "title": "INTERNET Watch「ニコニコ動画が12月12日で2周年、「ββ」公開」（2008-12-12）",
        "url": "https://internet.watch.impress.co.jp/cda/news/2008/12/12/21856.html"
      }
    ],
    "checkedOn": "2026-12-21",
    "meaning": {
      "en": {
        "title": "The start of Niconico Live",
        "body": "On December 25, 2007, an experiment of \"Niconico Live\" (Niconico Namahousou) was held on Niconico Douga, and viewers could send comments in real time. In December 2008, \"user live broadcasts\", which let users broadcast by themselves, were added.",
        "caution": "What you say or show in a live broadcast reaches many people right away. Do not reveal personal information."
      },
      "zh": {
        "title": "NICONICO直播的开始",
        "body": "2007年12月25日，NICONICO动画进行了“NICONICO直播”的试验，观众可以实时发送评论。2008年12月，又增加了用户可以自己直播的“用户直播”。",
        "caution": "在直播中说的话和拍到的东西会马上传给很多人。请不要透露个人信息。"
      },
      "ko": {
        "title": "니코니코 생방송의 시작",
        "body": "2007년 12월 25일, 니코니코 동화에서 \"니코니코 생방송\" 실험이 진행되어 시청자가 실시간으로 댓글을 보낼 수 있었습니다. 2008년 12월에는 이용자가 직접 방송할 수 있는 \"유저 생방송\"이 추가되었습니다.",
        "caution": "생방송에서 말한 것이나 비친 것은 곧바로 많은 사람에게 전해집니다. 개인 정보를 드러내지 않도록 합시다."
      },
      "vi": {
        "title": "Sự ra đời của Niconico Live",
        "body": "Ngày 25 tháng 12 năm 2007, Niconico Douga thử nghiệm \"Niconico Live\" (Niconico Namahousou), người xem có thể gửi bình luận theo thời gian thực. Tháng 12 năm 2008, \"phát sóng trực tiếp của người dùng\", cho phép người dùng tự phát sóng, được bổ sung.",
        "caution": "Những gì bạn nói hoặc để lộ trên sóng trực tiếp sẽ đến với nhiều người ngay lập tức. Đừng để lộ thông tin cá nhân."
      },
      "ne": {
        "title": "निकोनिको लाइभ प्रसारणको सुरुवात",
        "body": "सन् २००७ डिसेम्बर २५ मा निकोनिको डोउगामा \"निकोनिको लाइभ\" (नामाहोसो) को परीक्षण गरियो, र हेर्नेहरूले तुरुन्तै टिप्पणी पठाउन सक्थे। सन् २००८ डिसेम्बरमा प्रयोगकर्ता आफैंले प्रसारण गर्न सक्ने \"युजर लाइभ प्रसारण\" थपियो।",
        "caution": "लाइभ प्रसारणमा बोलेको वा देखिएको कुरा तुरुन्तै धेरै मानिससम्म पुग्छ। व्यक्तिगत जानकारी नदेखाऔं।"
      },
      "id": {
        "title": "Awal Niconico Live",
        "body": "Pada 25 Desember 2007, uji coba \"Niconico Live\" (Niconico Namahousou) diadakan di Niconico Douga, dan penonton dapat mengirim komentar secara langsung. Pada Desember 2008, ditambahkan \"siaran langsung pengguna\" yang memungkinkan pengguna menyiarkan sendiri.",
        "caution": "Apa yang kamu ucapkan atau tampilkan dalam siaran langsung segera sampai ke banyak orang. Jangan membuka informasi pribadi."
      }
    }
  }
]);
