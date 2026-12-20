/**
 * 日本文化図鑑。
 * icon は種類・読み込み失敗時の予備（絵文字）。image は images/culture/ の WebP 写真（800×500）。
 * photo は写真の出典とライセンス（Wikimedia Commons、作者・ライセンス・元ページ）。表示と docs/culture-photo-credits.md を一致させること。
 * item.en は互換性のため名前は en のまま、6 言語（en, zh, ko, vi, ne, id）の要約を持つ。
 * お気に入りは item.id で保存されるので、既存の id は変えないこと。
 * item.sources は数字・年号など確かめられる事実の出典（下の sources の id）。
 * sources がない項目は、一般的な生活習慣の説明（人のレビューで確認する）。
 */
IJC.registerData('culture', {
  sources: [
    { id: 'bunka-whs', title: '文化庁「我が国の世界遺産一覧」', url: 'https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/', checkedAt: '2026-12-10', note: '姫路城 平成5年（1993）、富士山－信仰の対象と芸術の源泉－ 平成25年（2013）、いずれも文化遺産' },
    { id: 'gsi-fuji', title: '国土地理院「衛星測位を基盤とする三角点「富士山」の新しい標高」', url: 'https://www.gsi.go.jp/WNEW/PRESS-RELEASE/keikaku61003.html', checkedAt: '2026-12-10', note: '山頂（最高地点）の標高 3,776m は変わらない' },
    { id: 'maff-washoku', title: '農林水産省「「和食」がユネスコ無形文化遺産に登録されています」', url: 'https://www.maff.go.jp/j/keikaku/syokubunka/ich/', checkedAt: '2026-12-10', note: '2013年12月に登録決定' },
    { id: 'kyoto-city-history', title: '京都市「京都の歴史年表 都市のすがた」', url: 'https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/toshi_nenpyo.html', checkedAt: '2026-12-10', note: '延暦13年（794）の平安遷都から明治2年（1869）まで約1075年都' },
    { id: 'okinawa-pref-history', title: '沖縄県「歴史概要」', url: 'https://www.pref.okinawa.jp/kyoiku/kodomo/1002705/1002706.html', checkedAt: '2026-12-10', note: '1429年に琉球王国が成立、1879年に沖縄県設置' },
    { id: 'snowfes', title: 'さっぽろ雪まつりの歴史', url: 'https://www.snowfes.com/about/history/', checkedAt: '2026-12-10', note: '2024〜2026年はいずれも2月4日〜11日に開催' },
    { id: 'cas-ainu', title: '内閣官房「アイヌ政策の概要」', url: 'https://www.cas.go.jp/jp/seisakukaigi/ainusuishin/policy.html', checkedAt: '2026-12-10', note: 'アイヌ施策推進法で北海道の先住民族と明記' },
    { id: 'urasenke-history', title: '裏千家「茶の歴史」', url: 'https://www.urasenke.or.jp/textb/shiru/spirit/spirit3.html', checkedAt: '2026-12-10', note: '千利休（1522〜1591）が茶の湯を大成' },
    { id: 'npa-110', title: '警察庁 警察白書「事件・事故への即応」', url: 'https://www.npa.go.jp/hakusyo/r06/honbun/html/aa2232000.html', checkedAt: '2026-12-10', note: '事件・事故の緊急通報は110番、緊急でない相談は #9110' },
    { id: 'jma-sakura', title: '気象庁「さくらの開花日（2021〜2026年）」', url: 'https://www.data.jma.go.jp/sakura/data/sakura003_07.html', checkedAt: '2026-12-10', note: '平年値（1991〜2020）東京 3月24日、京都 3月26日に開花' }
  ],
  categories: [
    { id: 'food', icon: '🍱', color: '#fff3d6',
      name: { ja: '日本の食文化', en: 'Food Culture', zh: '日本饮食文化', ko: '일본의 음식 문화', vi: 'Ẩm thực Nhật Bản', ne: 'जापानी खानपान संस्कृति', id: 'Budaya Kuliner Jepang' } },
    { id: 'events', icon: '🎎', color: '#fbe4ea',
      name: { ja: '伝統行事・祭り', en: 'Festivals & Traditional Events', zh: '传统节日与祭典', ko: '전통 행사·축제', vi: 'Lễ hội & sự kiện truyền thống', ne: 'परम्परागत चाडपर्व र उत्सव', id: 'Festival & Acara Tradisional' } },
    { id: 'school', icon: '🏫', color: '#e6ecf6',
      name: { ja: '学校生活', en: 'School Life', zh: '学校生活', ko: '학교생활', vi: 'Đời sống học đường', ne: 'विद्यालय जीवन', id: 'Kehidupan Sekolah' } },
    { id: 'manners', icon: '🙇', color: '#e3f3ea',
      name: { ja: '日常生活のマナー', en: 'Everyday Manners', zh: '日常生活礼仪', ko: '일상생활 매너', vi: 'Phép lịch sự trong đời sống', ne: 'दैनिक जीवनको शिष्टाचार', id: 'Etika Sehari-hari' } },
    { id: 'transport', icon: '🚃', color: '#e2f1f8',
      name: { ja: '交通・公共施設', en: 'Transport & Public Facilities', zh: '交通与公共设施', ko: '교통·공공시설', vi: 'Giao thông & cơ sở công cộng', ne: 'यातायात र सार्वजनिक सेवा', id: 'Transportasi & Fasilitas Umum' } },
    { id: 'sightseeing', icon: '🗻', color: '#e9f6e0',
      name: { ja: '観光地', en: 'Places to Visit', zh: '旅游胜地', ko: '관광지', vi: 'Địa điểm du lịch', ne: 'पर्यटकीय स्थल', id: 'Tempat Wisata' } },
    { id: 'history', icon: '🏯', color: '#f1e8f7',
      name: { ja: '日本の歴史・伝統', en: 'History & Tradition', zh: '日本历史与传统', ko: '일본의 역사·전통', vi: 'Lịch sử & truyền thống Nhật Bản', ne: 'जापानको इतिहास र परम्परा', id: 'Sejarah & Tradisi Jepang' } },
    { id: 'modern', icon: '🎤', color: '#fdeede',
      name: { ja: '現代の日本文化', en: 'Modern Japanese Culture', zh: '现代日本文化', ko: '현대 일본 문화', vi: 'Văn hóa Nhật Bản hiện đại', ne: 'आधुनिक जापानी संस्कृति', id: 'Budaya Jepang Modern' } }
  ],
  items: [
    // ===================== 食文化 =====================
    {
      id: 'onigiri', category: 'food', icon: '🍙',
      image: 'images/culture/onigiri.webp',
      photo: { author: 'Pcs34560', license: 'Public domain', licenseUrl: '', source: 'https://commons.wikimedia.org/wiki/File:Onigiri.JPG', file: 'File:Onigiri.JPG', checkedAt: '2026-12-20' },
      title: 'おにぎり',
      description: [
        'ごはんを{三角|さんかく}や{丸|まる}の{形|かたち}にしたものです。',
        '{中|なか}に{梅干|うめぼ}しや{鮭|さけ}などを{入|い}れて、{海苔|のり}で{巻|ま}きます。',
        'お{弁当|べんとう}によく{入|はい}っています。コンビニでも{買|か}えます。'
      ],
      en: {
        en: 'Rice shaped into a triangle or ball, often with pickled plum or salmon inside and wrapped in seaweed. You can also buy them at convenience stores.',
        zh: '把米饭捏成三角形或圆形，里面常放梅干或三文鱼，外面包上海苔。便利店也能买到。',
        ko: '밥을 삼각형이나 둥근 모양으로 만든 것으로, 안에 우메보시나 연어를 넣고 김으로 쌉니다. 편의점에서도 살 수 있습니다.',
        vi: 'Cơm nắm hình tam giác hoặc tròn, thường có mơ muối hoặc cá hồi bên trong và bọc rong biển. Có bán cả ở cửa hàng tiện lợi.',
        ne: 'भातलाई त्रिकोण वा गोलो आकार दिएर बनाइन्छ, भित्र अचार गरिएको आलुबखडा वा साल्मन माछा राखी समुद्री झारले बेरिन्छ। सुविधा पसलमा पनि पाइन्छ।',
        id: 'Nasi yang dibentuk segitiga atau bulat, biasanya berisi acar plum atau salmon dan dibungkus rumput laut. Bisa juga dibeli di minimarket.'
      },
      expressions: [
        { jp: '{梅干|うめぼ}し', meaning: { en: 'pickled plum', zh: '梅干', ko: '우메보시(매실 절임)', vi: 'mơ muối', ne: 'अचार गरिएको आलुबखडा', id: 'acar plum' } },
        { jp: '{鮭|さけ}', meaning: { en: 'salmon', zh: '三文鱼', ko: '연어', vi: 'cá hồi', ne: 'साल्मन माछा', id: 'salmon' } },
        { jp: '{海苔|のり}', meaning: { en: 'dried seaweed (nori)', zh: '海苔', ko: '김', vi: 'rong biển khô (nori)', ne: 'सुकाइएको समुद्री झार (नोरी)', id: 'rumput laut kering (nori)' } },
        { jp: 'これをください。', meaning: { en: 'This one, please.', zh: '请给我这个。', ko: '이거 주세요.', vi: 'Cho tôi cái này.', ne: 'यो दिनुहोस्।', id: 'Saya mau yang ini.' } }
      ]
    },
    {
      id: 'ramen', category: 'food', icon: '🍜',
      image: 'images/culture/ramen.webp',
      photo: { author: 'Quercus acuta', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Shoyu_Ramen%EF%BC%88Tokyo_Ramen%EF%BC%89_-_01.jpg', file: 'File:Shoyu Ramen（Tokyo Ramen） - 01.jpg', checkedAt: '2026-12-20' },
      title: 'ラーメン',
      description: [
        'ラーメンは、{日本|にほん}でとても{人気|にんき}のある{料理|りょうり}です。',
        'しょうゆ・みそ・しお・とんこつなど、いろいろな{味|あじ}があります。',
        '{地域|ちいき}によって、{違|ちが}うラーメンがあります。',
        '{音|おと}を{立|た}てて{食|た}べても{大丈夫|だいじょうぶ}です。'
      ],
      en: {
        en: 'Ramen is a very popular noodle dish with many flavors such as soy sauce, miso, salt and pork bone. Each region has its own style, and slurping is OK.',
        zh: '拉面是非常受欢迎的面食，有酱油、味噌、盐、猪骨等多种口味，各地风味也不同。吃面时发出声音也没关系。',
        ko: '라멘은 매우 인기 있는 면 요리로, 간장·된장·소금·돈코츠 등 여러 맛이 있고 지역마다 다릅니다. 소리를 내며 먹어도 괜찮습니다.',
        vi: 'Ramen là món mì rất được yêu thích, có nhiều vị như xì dầu, miso, muối và xương heo, mỗi vùng một kiểu. Ăn mì phát ra tiếng cũng không sao.',
        ne: 'रामेन धेरै लोकप्रिय नूडल परिकार हो, जसमा सोया सस, मिसो, नुन र सुँगुरको हड्डीको झोल जस्ता धेरै स्वाद हुन्छन्। ठाउँअनुसार फरक हुन्छ, र आवाज निकालेर खाए पनि ठीक छ।',
        id: 'Ramen adalah hidangan mi yang sangat populer dengan banyak rasa seperti kecap asin, miso, garam, dan kaldu tulang babi. Tiap daerah punya gayanya sendiri, dan menyeruput mi itu tidak apa-apa.'
      },
      expressions: [
        { jp: '{大盛|おおも}り', meaning: { en: 'large serving', zh: '大份', ko: '곱빼기', vi: 'suất lớn', ne: 'ठूलो भाग', id: 'porsi besar' } },
        { jp: '{替|か}え{玉|だま}', meaning: { en: 'extra noodles', zh: '加面', ko: '면 추가(가에다마)', vi: 'thêm một phần mì', ne: 'थप नूडल', id: 'tambahan mi' } },
        { jp: 'おいしいです。', meaning: { en: "It's delicious.", zh: '很好吃。', ko: '맛있어요.', vi: 'Ngon quá.', ne: 'मिठो छ।', id: 'Enak.' } }
      ]
    },
    {
      id: 'washoku', category: 'food', icon: '🍚',
      image: 'images/culture/washoku.webp',
      photo: { author: 'サフィル', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Japanese_Home_Dinner_1Soup_and_Many_Dishes.jpg', file: 'File:Japanese Home Dinner 1Soup and Many Dishes.jpg', checkedAt: '2026-12-20' },
      sources: ['maff-washoku'],
      title: '{和食|わしょく}',
      description: [
        '{和食|わしょく}は、{日本|にほん}の{伝統的|でんとうてき}な{料理|りょうり}です。',
        'ごはん、みそ{汁|しる}、{魚|さかな}や{野菜|やさい}のおかずを{一緒|いっしょ}に{食|た}べます。',
        '{季節|きせつ}の{食|た}べ{物|もの}を{大切|たいせつ}にします。',
        '2013{年|ねん}に、ユネスコの{無形文化遺産|むけいぶんかいさん}になりました。'
      ],
      en: {
        en: 'Washoku is traditional Japanese food: rice, miso soup and side dishes of fish and vegetables, with care for seasonal ingredients. It became a UNESCO Intangible Cultural Heritage in 2013.',
        zh: '和食是日本的传统饮食，通常有米饭、味噌汤以及鱼和蔬菜做的菜，重视时令食材。2013年被列入联合国教科文组织非物质文化遗产。',
        ko: '와쇼쿠는 일본의 전통 요리로, 밥·된장국·생선과 채소 반찬을 함께 먹으며 제철 재료를 소중히 여깁니다. 2013년 유네스코 무형문화유산이 되었습니다.',
        vi: 'Washoku là ẩm thực truyền thống Nhật Bản gồm cơm, súp miso và các món cá, rau, coi trọng nguyên liệu theo mùa. Năm 2013, washoku được UNESCO công nhận là Di sản văn hóa phi vật thể.',
        ne: 'वाशोकु जापानको परम्परागत खाना हो, जसमा भात, मिसो सुप र माछा तथा तरकारीका परिकार हुन्छन् र मौसमी खानेकुरालाई महत्त्व दिइन्छ। सन् २०१३ मा यो युनेस्कोको अमूर्त सांस्कृतिक सम्पदा बन्यो।',
        id: 'Washoku adalah masakan tradisional Jepang: nasi, sup miso, serta lauk ikan dan sayur, dengan mengutamakan bahan musiman. Pada 2013, washoku menjadi Warisan Budaya Takbenda UNESCO.'
      },
      expressions: [
        { jp: 'みそ{汁|しる}', meaning: { en: 'miso soup', zh: '味噌汤', ko: '된장국', vi: 'súp miso', ne: 'मिसो सुप', id: 'sup miso' } },
        { jp: '{旬|しゅん}', meaning: { en: 'in season (the best time for a food)', zh: '当季，时令', ko: '제철', vi: 'đúng mùa (thời điểm ngon nhất)', ne: 'खानेकुराको उत्तम मौसम', id: 'musim terbaik (untuk bahan makanan)' } },
        { jp: '{定食|ていしょく}', meaning: { en: 'set meal', zh: '套餐', ko: '정식(세트 메뉴)', vi: 'suất ăn theo set', ne: 'सेट खाना', id: 'paket makanan (set)' } }
      ]
    },
    {
      id: 'sushi', category: 'food', icon: '🍣',
      image: 'images/culture/sushi.webp',
      photo: { author: 'Alberto Carrasco Casado', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Tokyo-Kaiten_sushi,_Japan_(2010).jpg', file: 'File:Tokyo-Kaiten sushi, Japan (2010).jpg', checkedAt: '2026-12-20' },
      title: '{寿司|すし}',
      description: [
        '{寿司|すし}は、{酢|す}を{混|ま}ぜたごはんに、{魚|さかな}などをのせた{料理|りょうり}です。',
        '{醤油|しょうゆ}をつけて{食|た}べます。わさびが{入|はい}っていることもあります。',
        '{回転寿司|かいてんずし}では、お{皿|さら}が{回|まわ}ってきます。',
        'お{皿|さら}の{色|いろ}で{値段|ねだん}が{違|ちが}う{店|みせ}もあります。'
      ],
      en: {
        en: 'Sushi is vinegared rice topped with fish or other ingredients, eaten with soy sauce. At conveyor-belt sushi restaurants, plates come around on a belt.',
        zh: '寿司是在拌了醋的米饭上放鱼等食材的料理，蘸酱油吃。在回转寿司店，盘子会在传送带上转过来。',
        ko: '스시는 식초를 섞은 밥 위에 생선 등을 올린 요리로, 간장을 찍어 먹습니다. 회전초밥 가게에서는 접시가 벨트를 타고 돌아옵니다.',
        vi: 'Sushi là cơm trộn giấm với cá hoặc nguyên liệu khác ở trên, ăn kèm xì dầu. Ở quán sushi băng chuyền, các đĩa sushi chạy vòng trên băng chuyền.',
        ne: 'सुसी सिरका मिसाएको भातमाथि माछा जस्ता चिज राखेर बनाइने परिकार हो, सोया ससमा चोपेर खाइन्छ। घुम्ने सुसी पसलमा प्लेटहरू बेल्टमा घुमेर आउँछन्।',
        id: 'Sushi adalah nasi bercuka dengan ikan atau bahan lain di atasnya, dimakan dengan kecap asin. Di restoran sushi ban berjalan, piring-piring datang berputar di atas ban.'
      },
      expressions: [
        { jp: '{回転寿司|かいてんずし}', meaning: { en: 'conveyor-belt sushi', zh: '回转寿司', ko: '회전초밥', vi: 'sushi băng chuyền', ne: 'घुम्ने बेल्टको सुसी', id: 'sushi ban berjalan' } },
        { jp: 'わさび', meaning: { en: 'wasabi (Japanese horseradish)', zh: '芥末（山葵）', ko: '와사비', vi: 'mù tạt wasabi', ne: 'वासाबी (पिरो हरियो मसला)', id: 'wasabi (lobak pedas Jepang)' } },
        { jp: 'さび{抜|ぬ}きでお{願|ねが}いします。', meaning: { en: 'Without wasabi, please.', zh: '请不要放芥末。', ko: '와사비 빼 주세요.', vi: 'Cho tôi loại không có wasabi.', ne: 'वासाबी नहालिदिनुहोस्।', id: 'Tolong tanpa wasabi.' } }
      ]
    },

    // ===================== 伝統行事・祭り =====================
    {
      id: 'shogatsu', category: 'events', icon: '🎍',
      image: 'images/culture/shogatsu.webp',
      photo: { author: 'Ocdp', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Osechi_001.jpg', file: 'File:Osechi 001.jpg', checkedAt: '2026-12-20' },
      title: 'お{正月|しょうがつ}',
      description: [
        '1{月|がつ}1{日|にち}は、{新|あたら}しい{年|とし}の{始|はじ}まりです。',
        '{家族|かぞく}で{集|あつ}まって、おせち{料理|りょうり}やお{雑煮|ぞうに}を{食|た}べます。',
        '{神社|じんじゃ}やお{寺|てら}に{初詣|はつもうで}に{行|い}く{人|ひと}も{多|おお}いです。',
        '{子|こ}どもはお{年玉|としだま}をもらいます。'
      ],
      en: {
        en: 'New Year is one of the biggest holidays. Families eat osechi and ozoni, many people visit shrines or temples, and children receive New Year money.',
        zh: '新年是日本最重要的节日之一。家人团聚吃年菜和年糕汤，很多人去神社或寺庙进行新年参拜，孩子们会收到压岁钱。',
        ko: '설(오쇼가쓰)은 가장 큰 명절 중 하나입니다. 가족이 모여 오세치 요리와 떡국(오조니)을 먹고, 많은 사람이 신사나 절에 참배하며, 아이들은 세뱃돈을 받습니다.',
        vi: 'Tết là một trong những ngày lễ lớn nhất. Gia đình quây quần ăn osechi và canh ozoni, nhiều người đi lễ đền chùa, trẻ em được nhận tiền mừng tuổi.',
        ne: 'नयाँ वर्ष सबैभन्दा ठूला चाडमध्ये एक हो। परिवार भेला भएर ओसेचि र ओजोनी खान्छन्, धेरै मानिस मन्दिर जान्छन् र बच्चाहरूले नयाँ वर्षको पैसा उपहार पाउँछन्।',
        id: 'Tahun Baru adalah salah satu hari libur terbesar. Keluarga berkumpul makan osechi dan ozoni, banyak orang berdoa ke kuil, dan anak-anak menerima uang Tahun Baru.'
      },
      expressions: [
        { jp: 'あけましておめでとうございます。', meaning: { en: 'Happy New Year!', zh: '新年快乐！', ko: '새해 복 많이 받으세요.', vi: 'Chúc mừng năm mới!', ne: 'नयाँ वर्षको शुभकामना!', id: 'Selamat Tahun Baru!' } },
        { jp: '{今年|ことし}もよろしくお{願|ねが}いします。', meaning: { en: 'I look forward to this year with you, too.', zh: '今年也请多多关照。', ko: '올해도 잘 부탁드립니다.', vi: 'Năm nay cũng mong được bạn giúp đỡ.', ne: 'यो वर्ष पनि साथ दिनुहोला।', id: 'Mohon bantuannya juga tahun ini.' } },
        { jp: 'お{年玉|としだま}', meaning: { en: 'New Year money gift for children', zh: '压岁钱', ko: '세뱃돈', vi: 'tiền mừng tuổi', ne: 'बच्चालाई दिइने नयाँ वर्षको पैसा', id: 'uang Tahun Baru untuk anak-anak' } },
        { jp: '{初詣|はつもうで}', meaning: { en: 'first shrine or temple visit of the year', zh: '新年第一次参拜', ko: '새해 첫 참배', vi: 'đi lễ đầu năm', ne: 'वर्षको पहिलो मन्दिर दर्शन', id: 'kunjungan pertama ke kuil di tahun baru' } }
      ]
    },
    {
      id: 'hanami', category: 'events', icon: '🌸',
      image: 'images/culture/hanami.webp',
      photo: { author: 'Nesnad', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Hikarigaokapark-hanami-April4-2015.jpg', file: 'File:Hikarigaokapark-hanami-April4-2015.jpg', checkedAt: '2026-12-20' },
      sources: ['jma-sakura'],
      title: 'お{花見|はなみ}',
      description: [
        '{春|はる}になると、{桜|さくら}の{花|はな}が{咲|さ}きます。',
        '{桜|さくら}の{木|き}の{下|した}で、{食|た}べたり{飲|の}んだりして{楽|たの}しみます。',
        '{多|おお}くの{場所|ばしょ}で、3{月|がつ}の{終|お}わりから4{月|がつ}ごろに{咲|さ}きます。',
        'ゴミは{持|も}って{帰|かえ}りましょう。'
      ],
      en: {
        en: 'In spring, people enjoy food and drinks under cherry blossom trees. In many places the blossoms open from late March to April.',
        zh: '春天，人们在樱花树下吃东西、喝饮料，享受赏花的乐趣。很多地方的樱花在3月底到4月开放。',
        ko: '봄이 되면 사람들은 벚나무 아래에서 먹고 마시며 꽃구경을 즐깁니다. 많은 곳에서 3월 말부터 4월쯤 벚꽃이 핍니다.',
        vi: 'Vào mùa xuân, mọi người ăn uống dưới gốc hoa anh đào để ngắm hoa. Ở nhiều nơi, hoa nở từ cuối tháng 3 đến tháng 4.',
        ne: 'वसन्तमा मानिसहरू चेरी फूलको रुखमुनि खाँदै पिउँदै रमाइलो गर्छन्। धेरै ठाउँमा मार्चको अन्त्यदेखि अप्रिलसम्म फूल फुल्छ।',
        id: 'Di musim semi, orang menikmati makanan dan minuman di bawah pohon sakura. Di banyak tempat, sakura mekar dari akhir Maret sampai April.'
      },
      expressions: [
        { jp: 'お{花見|はなみ}', meaning: { en: 'cherry blossom viewing', zh: '赏樱花', ko: '꽃구경(벚꽃놀이)', vi: 'ngắm hoa anh đào', ne: 'चेरी फूल हेर्ने रमाइलो', id: 'melihat bunga sakura' } },
        { jp: '{桜|さくら}がきれいですね。', meaning: { en: 'The cherry blossoms are beautiful.', zh: '樱花真美啊。', ko: '벚꽃이 예쁘네요.', vi: 'Hoa anh đào đẹp quá nhỉ.', ne: 'चेरी फूल कति राम्रो!', id: 'Sakuranya indah, ya.' } },
        { jp: '{満開|まんかい}', meaning: { en: 'full bloom', zh: '盛开', ko: '만개', vi: 'nở rộ', ne: 'पूरा फुलेको', id: 'mekar penuh' } }
      ]
    },
    {
      id: 'matsuri', category: 'events', icon: '🏮',
      image: 'images/culture/matsuri.webp',
      photo: { author: 'Eckhard Pecher', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/', source: 'https://commons.wikimedia.org/wiki/File:Asakusa_Sanja_Matsuri_May06.jpg', file: 'File:Asakusa Sanja Matsuri May06.jpg', checkedAt: '2026-12-20' },
      title: 'お{祭|まつ}り',
      description: [
        '{日本|にほん}では、{一年中|いちねんじゅう}いろいろな{場所|ばしょ}でお{祭|まつ}りがあります。',
        '{多|おお}くは、{神社|じんじゃ}やお{寺|てら}の{行事|ぎょうじ}です。',
        'お{神輿|みこし}を{担|かつ}いだり、{踊|おど}ったりします。',
        '{屋台|やたい}で、たこ{焼|や}きやかき{氷|ごおり}などを{買|か}って{食|た}べます。'
      ],
      en: {
        en: 'Festivals are held all over Japan throughout the year, many connected to shrines or temples. People carry portable shrines, dance, and eat food from street stalls.',
        zh: '日本全年各地都有祭典，很多与神社或寺庙有关。人们抬神轿、跳舞，还会在小摊上买章鱼烧、刨冰等来吃。',
        ko: '일본에서는 일 년 내내 여러 곳에서 마쓰리(축제)가 열리며, 대부분 신사나 절의 행사입니다. 사람들은 미코시를 메거나 춤을 추고, 노점에서 음식을 사 먹습니다.',
        vi: 'Ở Nhật, lễ hội được tổ chức khắp nơi quanh năm, nhiều lễ hội gắn với đền thờ hoặc chùa. Mọi người khiêng kiệu thần, nhảy múa và mua đồ ăn ở các quầy hàng.',
        ne: 'जापानमा वर्षभरि ठाउँठाउँमा चाडपर्व (मात्सुरी) हुन्छन्, धेरैजसो मन्दिरसँग सम्बन्धित। मानिसहरू बोकेर हिँडाइने सानो मन्दिर (मिकोसी) बोक्छन्, नाच्छन् र सडकका पसलबाट खाना किनेर खान्छन्।',
        id: 'Festival diadakan di seluruh Jepang sepanjang tahun, banyak yang berkaitan dengan kuil. Orang memikul tandu suci, menari, dan membeli makanan di kios-kios.'
      },
      expressions: [
        { jp: 'お{神輿|みこし}', meaning: { en: 'portable shrine', zh: '神轿', ko: '미코시(신을 모신 가마)', vi: 'kiệu thần', ne: 'बोकेर हिँडाइने सानो मन्दिर', id: 'tandu suci (mikoshi)' } },
        { jp: '{屋台|やたい}', meaning: { en: 'food stall', zh: '小摊', ko: '노점(포장마차)', vi: 'quầy hàng ăn', ne: 'सडकछेउको खाना पसल', id: 'kios makanan' } },
        { jp: '{浴衣|ゆかた}', meaning: { en: 'yukata (light summer kimono)', zh: '浴衣（夏季轻便和服）', ko: '유카타(여름용 기모노)', vi: 'yukata (kimono mỏng mùa hè)', ne: 'युकाता (गर्मीको हल्का किमोनो)', id: 'yukata (kimono musim panas)' } },
        { jp: '{花火|はなび}', meaning: { en: 'fireworks', zh: '烟花', ko: '불꽃놀이', vi: 'pháo hoa', ne: 'आतिशबाजी', id: 'kembang api' } }
      ]
    },
    {
      id: 'tanabata', category: 'events', icon: '🎋',
      image: 'images/culture/tanabata.webp',
      photo: { author: 'そらみみ', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Bamboo_in_front_of_Kyushu_University_Central_Library.jpg', file: 'File:Bamboo in front of Kyushu University Central Library.jpg', checkedAt: '2026-12-20' },
      title: '{七夕|たなばた}',
      description: [
        '{七夕|たなばた}は、7{月|がつ}7{日|か}の{行事|ぎょうじ}です。',
        '{短冊|たんざく}という{細長|ほそなが}い{紙|かみ}に{願|ねが}い{事|ごと}を{書|か}いて、{笹|ささ}に{飾|かざ}ります。',
        '{織姫|おりひめ}と{彦星|ひこぼし}が、{一年|いちねん}に{一度|いちど}だけ{会|あ}うという{話|はなし}があります。',
        '8{月|がつ}に{行|おこな}う{地域|ちいき}もあります。'
      ],
      en: {
        en: 'Tanabata is on July 7. People write wishes on strips of paper and hang them on bamboo, remembering the story of two stars who meet only once a year.',
        zh: '七夕在7月7日。人们把愿望写在细长的纸条上，挂在竹枝上。传说织女和牛郎每年只能相会一次。',
        ko: '다나바타(칠석)는 7월 7일입니다. 소원을 종이 띠에 써서 대나무에 장식하며, 직녀와 견우가 일 년에 한 번만 만난다는 이야기가 있습니다.',
        vi: 'Tanabata là ngày 7 tháng 7. Mọi người viết điều ước lên dải giấy và treo lên cành tre; có truyền thuyết về hai ngôi sao chỉ gặp nhau mỗi năm một lần.',
        ne: 'तानाबाता जुलाई ७ मा मनाइन्छ। मानिसहरू कागजको लामो टुक्रामा इच्छा लेखेर बाँसमा झुण्ड्याउँछन्। वर्षमा एक पटक मात्र भेट हुने दुई ताराको कथा प्रसिद्ध छ।',
        id: 'Tanabata jatuh pada 7 Juli. Orang menulis harapan di kertas panjang lalu menggantungnya di bambu; ada kisah dua bintang yang hanya bertemu setahun sekali.'
      },
      expressions: [
        { jp: '{願|ねが}い{事|ごと}', meaning: { en: 'wish', zh: '愿望', ko: '소원', vi: 'điều ước', ne: 'इच्छा', id: 'harapan, permohonan' } },
        { jp: '{短冊|たんざく}', meaning: { en: 'paper strip for writing wishes', zh: '写愿望的长纸条', ko: '소원을 적는 종이 띠', vi: 'dải giấy viết điều ước', ne: 'इच्छा लेख्ने कागजको टुक्रा', id: 'kertas panjang untuk menulis harapan' } },
        { jp: '{笹|ささ}', meaning: { en: 'bamboo branch (bamboo grass)', zh: '竹枝（小竹）', ko: '조릿대', vi: 'cành tre', ne: 'बाँसको हाँगा', id: 'ranting bambu' } },
        { jp: '{星|ほし}', meaning: { en: 'star', zh: '星星', ko: '별', vi: 'ngôi sao', ne: 'तारा', id: 'bintang' } }
      ]
    },
    {
      id: 'obon', category: 'events', icon: '🕯️',
      image: 'images/culture/obon.webp',
      photo: { author: 'Yasu', license: 'Public domain', licenseUrl: '', source: 'https://commons.wikimedia.org/wiki/File:Bon_odori_at_Hanazono_Shrine.jpg', file: 'File:Bon odori at Hanazono Shrine.jpg', checkedAt: '2026-12-20' },
      title: 'お{盆|ぼん}',
      description: [
        'お{盆|ぼん}は、{亡|な}くなった{家族|かぞく}や{先祖|せんぞ}をむかえる{行事|ぎょうじ}です。',
        '{多|おお}くの{地域|ちいき}では、8{月|がつ}13{日|にち}から16{日|にち}ごろです。',
        'この{時期|じき}は、{故郷|ふるさと}に{帰|かえ}る{人|ひと}が{多|おお}いです。',
        '{盆踊|ぼんおど}りを{踊|おど}る{地域|ちいき}もあります。'
      ],
      en: {
        en: 'Obon is a time to welcome the spirits of ancestors and family members who have died, in many areas around August 13–16. Many people return to their hometowns, and some areas hold Bon dances.',
        zh: '盂兰盆节是迎接已故亲人和祖先的节日，多数地区在8月13日至16日前后。很多人这时回老家，有的地方还会跳盂兰盆舞。',
        ko: '오봉은 돌아가신 가족과 조상의 영혼을 맞이하는 행사로, 많은 지역에서 8월 13일~16일쯤입니다. 이때 고향에 가는 사람이 많고, 봉오도리 춤을 추는 지역도 있습니다.',
        vi: 'Obon là dịp đón linh hồn tổ tiên và người thân đã mất, ở nhiều nơi khoảng ngày 13–16 tháng 8. Nhiều người về quê, và có nơi tổ chức múa Bon.',
        ne: 'ओबोन दिवंगत परिवार र पुर्खाको आत्मालाई स्वागत गर्ने पर्व हो, धेरै ठाउँमा अगस्ट १३ देखि १६ तिर मनाइन्छ। यस बेला धेरै मानिस आफ्नो गाउँघर फर्कन्छन्, र कतै बोन नाच पनि हुन्छ।',
        id: 'Obon adalah waktu untuk menyambut arwah leluhur dan keluarga yang telah meninggal, di banyak daerah sekitar 13–16 Agustus. Banyak orang pulang kampung, dan ada daerah yang mengadakan tarian Bon.'
      },
      expressions: [
        { jp: '{先祖|せんぞ}', meaning: { en: 'ancestors', zh: '祖先', ko: '조상', vi: 'tổ tiên', ne: 'पुर्खा', id: 'leluhur' } },
        { jp: '{盆踊|ぼんおど}り', meaning: { en: 'Bon dance', zh: '盂兰盆舞', ko: '봉오도리(오봉 춤)', vi: 'múa Bon', ne: 'बोन नाच', id: 'tarian Bon' } },
        { jp: '{帰省|きせい}', meaning: { en: 'returning to one\'s hometown', zh: '回老家', ko: '귀성(고향에 감)', vi: 'về quê', ne: 'गाउँघर फर्कनु', id: 'pulang kampung' } },
        { jp: 'お{墓参|はかまい}り', meaning: { en: 'visiting a family grave', zh: '扫墓', ko: '성묘', vi: 'đi viếng mộ', ne: 'चिहान दर्शन गर्न जानु', id: 'ziarah kubur' } }
      ]
    },

    // ===================== 学校生活 =====================
    {
      id: 'souji', category: 'school', icon: '🧹',
      image: 'images/culture/souji.webp',
      photo: { author: 'fo.ol', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Cleaning_the_gym_(5871943).jpg', file: 'File:Cleaning the gym (5871943).jpg', checkedAt: '2026-12-20' },
      title: '{掃除|そうじ}の{時間|じかん}',
      description: [
        '{日本|にほん}の{多|おお}くの{学校|がっこう}では、{生徒|せいと}が{自分|じぶん}たちで{教室|きょうしつ}を{掃除|そうじ}します。',
        '{廊下|ろうか}やトイレを{掃除|そうじ}することもあります。',
        '{物|もの}や{場所|ばしょ}を{大切|たいせつ}にする{気持|きも}ちを{学|まな}びます。'
      ],
      en: {
        en: 'In many Japanese schools, students clean their classrooms, hallways and sometimes toilets themselves, learning to take care of shared places.',
        zh: '在日本很多学校，学生自己打扫教室、走廊，有时还打扫厕所，从中学会爱护物品和场所。',
        ko: '일본의 많은 학교에서는 학생들이 직접 교실과 복도, 때로는 화장실까지 청소하며 물건과 장소를 소중히 여기는 마음을 배웁니다.',
        vi: 'Ở nhiều trường học Nhật Bản, học sinh tự dọn dẹp lớp học, hành lang và đôi khi cả nhà vệ sinh, qua đó học cách giữ gìn nơi chung.',
        ne: 'जापानका धेरै विद्यालयमा विद्यार्थी आफैँ कक्षाकोठा, करिडोर र कहिलेकाहीँ शौचालय सफा गर्छन्, जसबाट ठाउँको हेरचाह गर्न सिक्छन्।',
        id: 'Di banyak sekolah Jepang, siswa membersihkan kelas, lorong, dan kadang toilet sendiri, sehingga belajar menjaga tempat bersama.'
      },
      expressions: [
        { jp: '{掃除|そうじ}', meaning: { en: 'cleaning', zh: '打扫', ko: '청소', vi: 'dọn dẹp', ne: 'सरसफाइ', id: 'bersih-bersih' } },
        { jp: 'ほうき', meaning: { en: 'broom', zh: '扫帚', ko: '빗자루', vi: 'cái chổi', ne: 'कुचो', id: 'sapu' } },
        { jp: '{雑巾|ぞうきん}', meaning: { en: 'cleaning cloth', zh: '抹布', ko: '걸레', vi: 'giẻ lau', ne: 'पुछ्ने कपडा', id: 'kain lap' } }
      ]
    },
    {
      id: 'kyushoku', category: 'school', icon: '🥛',
      image: 'images/culture/kyushoku.webp',
      photo: { author: 'Douglas P Perkins', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Japanese_school_lunch.jpg', file: 'File:Japanese school lunch.jpg', checkedAt: '2026-12-20' },
      title: '{給食|きゅうしょく}',
      description: [
        '{多|おお}くの{小学校|しょうがっこう}や{中学校|ちゅうがっこう}では、{昼|ひる}ごはんに{給食|きゅうしょく}を{食|た}べます。',
        '{生徒|せいと}が{当番|とうばん}になって、{料理|りょうり}を{配|くば}ります。',
        '{栄養|えいよう}のバランスを{考|かんが}えたメニューで、{牛乳|ぎゅうにゅう}もよく{出|で}ます。',
        'みんなで「いただきます」と{言|い}ってから{食|た}べます。'
      ],
      en: {
        en: "Many elementary and junior high schools serve balanced school lunches, often with milk. Students take turns serving the food and say 'itadakimasu' together before eating.",
        zh: '很多小学和初中提供营养均衡的学校午餐，常配有牛奶。学生轮流值日分饭，大家一起说“我开动了”再吃。',
        ko: '많은 초등학교와 중학교에서 영양을 고려한 급식이 나오며, 우유도 자주 나옵니다. 학생들이 당번이 되어 배식하고, 다 함께 "잘 먹겠습니다"라고 말한 뒤 먹습니다.',
        vi: "Nhiều trường tiểu học và trung học cơ sở có bữa trưa cân bằng dinh dưỡng, thường kèm sữa. Học sinh thay phiên chia đồ ăn và cùng nói 'itadakimasu' trước khi ăn.",
        ne: "धेरै प्राथमिक र निम्न माध्यमिक विद्यालयमा पोषणयुक्त दिउँसोको खाना दिइन्छ, प्रायः दूध पनि हुन्छ। विद्यार्थीहरू पालैपालो खाना बाँड्छन् र सँगै 'इतादाकिमास' भनेर खान्छन्।",
        id: "Banyak SD dan SMP menyediakan makan siang sekolah bergizi seimbang, sering dengan susu. Siswa bergiliran membagikan makanan dan bersama-sama mengucapkan 'itadakimasu' sebelum makan."
      },
      expressions: [
        { jp: '{給食|きゅうしょく}', meaning: { en: 'school lunch', zh: '学校午餐', ko: '급식', vi: 'bữa trưa ở trường', ne: 'विद्यालयको खाना', id: 'makan siang sekolah' } },
        { jp: '{当番|とうばん}', meaning: { en: 'person on duty', zh: '值日生', ko: '당번', vi: 'người trực nhật', ne: 'पालो भएको व्यक्ति', id: 'petugas piket' } },
        { jp: 'おかわり', meaning: { en: 'second helping', zh: '再来一份', ko: '한 그릇 더', vi: 'ăn thêm suất nữa', ne: 'फेरि थप लिनु', id: 'tambah porsi' } }
      ]
    },
    {
      id: 'bukatsu', category: 'school', icon: '⚽',
      image: 'images/culture/bukatsu.webp',
      photo: { author: 'DX Broadrec', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:High_school_baseball_in_Yokohama_Stadium_Japan_2007-2.jpg', file: 'File:High school baseball in Yokohama Stadium Japan 2007-2.jpg', checkedAt: '2026-12-20' },
      title: '{部活動|ぶかつどう}',
      description: [
        '{授業|じゅぎょう}のあと、スポーツや{音楽|おんがく}などの{活動|かつどう}をします。',
        '{野球|やきゅう}、サッカー、{吹奏楽|すいそうがく}、{美術|びじゅつ}など、いろいろな{部|ぶ}があります。',
        '「{部活|ぶかつ}」とも{言|い}います。',
        '{先輩|せんぱい}と{後輩|こうはい}の{関係|かんけい}を{大切|たいせつ}にします。'
      ],
      en: {
        en: 'After classes, students join clubs such as baseball, soccer, brass band or art. Relationships between older and younger members are important.',
        zh: '放学后，学生参加棒球、足球、管乐、美术等社团活动，也很重视前辈和后辈之间的关系。',
        ko: '수업이 끝난 뒤 학생들은 야구, 축구, 취주악, 미술 등 동아리 활동을 하며, 선배와 후배의 관계를 중요하게 여깁니다.',
        vi: 'Sau giờ học, học sinh tham gia câu lạc bộ như bóng chày, bóng đá, kèn đồng hay mỹ thuật. Quan hệ giữa đàn anh và đàn em rất được coi trọng.',
        ne: 'कक्षापछि विद्यार्थीहरू बेसबल, फुटबल, ब्यान्ड बाजा, चित्रकला जस्ता क्लबमा भाग लिन्छन्। सिनियर र जुनियरबीचको सम्बन्धलाई महत्त्व दिइन्छ।',
        id: 'Setelah pelajaran, siswa ikut klub seperti bisbol, sepak bola, marching band, atau seni rupa. Hubungan antara senior dan junior dianggap penting.'
      },
      expressions: [
        { jp: '{部活|ぶかつ}', meaning: { en: 'school club activities', zh: '社团活动', ko: '동아리 활동(부활동)', vi: 'hoạt động câu lạc bộ', ne: 'विद्यालय क्लब गतिविधि', id: 'kegiatan klub sekolah' } },
        { jp: '{先輩|せんぱい}', meaning: { en: 'senior (older student)', zh: '前辈（学长、学姐）', ko: '선배', vi: 'đàn anh, đàn chị', ne: 'सिनियर (माथिल्लो कक्षाको विद्यार्थी)', id: 'senior (kakak kelas)' } },
        { jp: '{後輩|こうはい}', meaning: { en: 'junior (younger student)', zh: '后辈（学弟、学妹）', ko: '후배', vi: 'đàn em', ne: 'जुनियर (तल्लो कक्षाको विद्यार्थी)', id: 'junior (adik kelas)' } }
      ]
    },
    {
      id: 'undokai', category: 'school', icon: '🏃',
      image: 'images/culture/undokai.webp',
      photo: { author: '663highland', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5/', source: 'https://commons.wikimedia.org/wiki/File:130928_Takatsuki_City_Nampeidai_elementary_school_Osaka_pref_Japan02n.jpg', file: 'File:130928 Takatsuki City Nampeidai elementary school Osaka pref Japan02n.jpg', checkedAt: '2026-12-20' },
      title: '{運動会|うんどうかい}',
      description: [
        '{運動会|うんどうかい}は、{学校|がっこう}のスポーツの{行事|ぎょうじ}です。',
        'リレーや{玉入|たまい}れ、ダンスなどをします。',
        '{生徒|せいと}は{赤組|あかぐみ}と{白組|しろぐみ}などのチームに{分|わ}かれて{競|きそ}います。',
        '{家族|かぞく}も{応援|おうえん}に{来|き}ます。{秋|あき}や{春|はる}に{行|おこな}う{学校|がっこう}が{多|おお}いです。'
      ],
      en: {
        en: 'Undokai is a school sports day with relays, ball-toss games and dances. Students compete in teams such as red and white, and families come to cheer.',
        zh: '运动会是学校的体育活动，有接力赛、投球入筐、舞蹈等项目。学生分成红队和白队等队伍比赛，家人也会来加油。',
        ko: '운동회는 학교의 체육 행사로, 이어달리기·공 던져 넣기·댄스 등을 합니다. 학생들은 홍팀과 백팀 등으로 나뉘어 겨루고, 가족도 응원하러 옵니다.',
        vi: 'Undokai là ngày hội thể thao ở trường với chạy tiếp sức, ném bóng vào rổ và nhảy múa. Học sinh chia thành các đội như đội đỏ và đội trắng, gia đình cũng đến cổ vũ.',
        ne: 'उन्दोकाइ विद्यालयको खेलकुद दिवस हो, जसमा रिले दौड, टोकरीमा बल फ्याँक्ने खेल र नाच हुन्छ। विद्यार्थीहरू रातो र सेतो जस्ता टोलीमा बाँडिएर प्रतिस्पर्धा गर्छन्, परिवार पनि हौसला दिन आउँछन्।',
        id: 'Undokai adalah hari olahraga sekolah dengan lari estafet, lempar bola ke keranjang, dan tarian. Siswa bertanding dalam tim seperti tim merah dan tim putih, dan keluarga datang menyemangati.'
      },
      expressions: [
        { jp: '{応援|おうえん}', meaning: { en: 'cheering, support', zh: '加油，助威', ko: '응원', vi: 'cổ vũ', ne: 'हौसला दिनु', id: 'dukungan, menyemangati' } },
        { jp: 'リレー', meaning: { en: 'relay race', zh: '接力赛', ko: '이어달리기(릴레이)', vi: 'chạy tiếp sức', ne: 'रिले दौड', id: 'lari estafet' } },
        { jp: '{玉入|たまい}れ', meaning: { en: 'ball-toss game', zh: '投球入筐', ko: '공 던져 넣기', vi: 'trò ném bóng vào rổ', ne: 'टोकरीमा बल फ्याँक्ने खेल', id: 'lempar bola ke keranjang' } },
        { jp: 'がんばれ！', meaning: { en: 'Go for it!', zh: '加油！', ko: '힘내!', vi: 'Cố lên!', ne: 'आँट गर!', id: 'Ayo, semangat!' } }
      ]
    },

    // ===================== 日常生活のマナー =====================
    {
      id: 'ojigi', category: 'manners', icon: '🙇',
      image: 'images/culture/ojigi.webp',
      photo: { author: 'Maya-Anaïs Yataghène from Paris, France', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Japan_-_Tokyo_(9980668875).jpg', file: 'File:Japan - Tokyo (9980668875).jpg', checkedAt: '2026-12-20' },
      title: 'お{辞儀|じぎ}',
      description: [
        '{日本|にほん}では、あいさつのときにお{辞儀|じぎ}をします。',
        '{軽|かる}いお{辞儀|じぎ}は、{毎日|まいにち}のあいさつで{使|つか}います。',
        '{深|ふか}いお{辞儀|じぎ}は、{強|つよ}い{感謝|かんしゃ}やおわびの{気持|きも}ちを{表|あらわ}します。'
      ],
      en: {
        en: 'People in Japan bow when they greet. A light bow is for everyday greetings, and a deep bow shows strong thanks or apology.',
        zh: '在日本，打招呼时会鞠躬。轻轻鞠躬用于日常问候，深深鞠躬表示强烈的感谢或歉意。',
        ko: '일본에서는 인사할 때 허리를 굽혀 절을 합니다. 가벼운 인사는 일상에서 하고, 깊은 인사는 큰 감사나 사과의 마음을 나타냅니다.',
        vi: 'Ở Nhật, mọi người cúi chào khi chào hỏi. Cúi nhẹ dùng hằng ngày, còn cúi sâu thể hiện lòng biết ơn hoặc lời xin lỗi chân thành.',
        ne: 'जापानमा अभिवादन गर्दा निहुरिएर झुकिन्छ। हल्का झुकाइ दैनिक अभिवादनमा, गहिरो झुकाइ ठूलो धन्यवाद वा माफी देखाउन गरिन्छ।',
        id: 'Di Jepang, orang membungkuk saat memberi salam. Bungkuk ringan untuk salam sehari-hari, sedangkan bungkuk dalam menunjukkan terima kasih atau permintaan maaf yang tulus.'
      },
      expressions: [
        { jp: 'お{辞儀|じぎ}', meaning: { en: 'bow', zh: '鞠躬', ko: '절(고개 숙여 인사)', vi: 'cúi chào', ne: 'झुकेर अभिवादन', id: 'membungkuk (ojigi)' } },
        { jp: '{失礼|しつれい}します。', meaning: { en: 'Excuse me. (entering or leaving a room)', zh: '打扰了。（进出房间时）', ko: '실례합니다.(방에 들어가거나 나갈 때)', vi: 'Xin phép. (khi vào hoặc ra khỏi phòng)', ne: 'माफ गर्नुहोस्। (कोठामा पस्दा वा निस्कँदा)', id: 'Permisi. (saat masuk atau keluar ruangan)' } },
        { jp: 'よろしくお{願|ねが}いします。', meaning: { en: 'Nice to meet you. / Thank you in advance.', zh: '请多关照。', ko: '잘 부탁드립니다.', vi: 'Rất mong được giúp đỡ.', ne: 'कृपया सहयोग गर्नुहोला।', id: 'Mohon bantuannya.' } }
      ]
    },
    {
      id: 'hashi', category: 'manners', icon: '🥢',
      image: 'images/culture/hashi.webp',
      photo: { author: 'pelican from Tokyo, Japan', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Appetizer_(31062865971).jpg', file: 'File:Appetizer (31062865971).jpg', checkedAt: '2026-12-20' },
      title: 'お{箸|はし}のマナー',
      description: [
        '{日本|にほん}では、お{箸|はし}を{使|つか}って{食|た}べます。',
        'ごはんにお{箸|はし}を{立|た}てるのは、よくないマナーです。',
        'お{箸|はし}からお{箸|はし}へ{食|た}べ{物|もの}を{渡|わた}すのも、やめましょう。',
        '{食|た}べる{前|まえ}に「いただきます」、{食|た}べたあとに「ごちそうさまでした」と{言|い}います。'
      ],
      en: {
        en: 'People eat with chopsticks. Do not stand them upright in rice or pass food from chopsticks to chopsticks, because these actions are linked to funerals.',
        zh: '日本人用筷子吃饭。不要把筷子竖插在米饭里，也不要用筷子互相传递食物，因为这些动作与葬礼有关。',
        ko: '일본에서는 젓가락으로 먹습니다. 밥에 젓가락을 꽂아 세우거나 젓가락끼리 음식을 건네는 것은 장례식과 관련되어 피합니다.',
        vi: 'Người Nhật ăn bằng đũa. Không cắm đũa thẳng vào cơm và không chuyền thức ăn từ đũa sang đũa, vì những việc này liên quan đến tang lễ.',
        ne: 'जापानमा चपस्टिकले खाना खाइन्छ। भातमा चपस्टिक ठाडो गाड्ने वा चपस्टिकबाट चपस्टिकमा खाना सार्ने काम अन्त्येष्टिसँग जोडिएकाले गर्नु हुँदैन।',
        id: 'Orang Jepang makan dengan sumpit. Jangan menancapkan sumpit tegak di nasi atau mengoper makanan dari sumpit ke sumpit, karena itu berkaitan dengan upacara pemakaman.'
      },
      expressions: [
        { jp: 'お{箸|はし}', meaning: { en: 'chopsticks', zh: '筷子', ko: '젓가락', vi: 'đũa', ne: 'चपस्टिक', id: 'sumpit' } },
        { jp: 'いただきます。', meaning: { en: 'Said before eating', zh: '饭前说的话（我开动了）', ko: '잘 먹겠습니다.(먹기 전에 하는 말)', vi: 'Câu nói trước khi ăn', ne: 'खाना खानुअघि भनिने शब्द', id: 'Ucapan sebelum makan' } },
        { jp: 'ごちそうさまでした。', meaning: { en: 'Said after eating', zh: '饭后说的话（谢谢款待）', ko: '잘 먹었습니다.(먹은 뒤에 하는 말)', vi: 'Câu nói sau khi ăn', ne: 'खाना खाइसकेपछि भनिने शब्द', id: 'Ucapan setelah makan' } }
      ]
    },
    {
      id: 'kutsu', category: 'manners', icon: '👞',
      image: 'images/culture/kutsu.webp',
      photo: { author: 'm-louis .® from Osaka, Japan', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:%E3%81%AA%E3%81%8C%E3%82%89%E3%81%AE%E5%BA%A7%E3%83%BB%E5%BA%A7%E3%80%8C%E5%A4%A9%E5%8F%B0%E5%A3%B0%E6%98%8E_%E6%B8%85%E9%9B%85%E5%93%80%E6%B8%A9%E3%81%AE%E8%AA%BF%E3%81%B9%E3%80%8D_(14272804662).jpg', file: 'File:ながらの座・座「天台声明 清雅哀温の調べ」 (14272804662).jpg', checkedAt: '2026-12-20' },
      title: '{靴|くつ}を{脱|ぬ}ぐ',
      description: [
        '{家|いえ}に{入|はい}るとき、{玄関|げんかん}で{靴|くつ}を{脱|ぬ}ぎます。',
        '{脱|ぬ}いだ{靴|くつ}は、つま{先|さき}を{外|そと}に{向|む}けてそろえます。',
        '{学校|がっこう}では、{上履|うわば}きに{履|は}き{替|か}えます。'
      ],
      en: {
        en: 'Take off your shoes at the entrance of a home and line them up neatly, toes pointing out. At school, change into indoor shoes.',
        zh: '进屋时在玄关脱鞋，并把鞋子摆整齐、鞋尖朝外。在学校要换上室内鞋。',
        ko: '집에 들어갈 때 현관에서 신발을 벗고 앞코가 바깥을 향하게 가지런히 놓습니다. 학교에서는 실내화로 갈아 신습니다.',
        vi: 'Khi vào nhà, cởi giày ở lối vào và xếp gọn với mũi giày hướng ra ngoài. Ở trường, học sinh đổi sang giày đi trong nhà.',
        ne: 'घरभित्र पस्दा प्रवेशद्वार (गेन्कान) मा जुत्ता खोलेर, अगाडिको भाग बाहिरतिर फर्काई मिलाएर राखिन्छ। विद्यालयमा भित्र लगाउने जुत्ता फेरिन्छ।',
        id: 'Saat masuk rumah, lepas sepatu di pintu masuk dan rapikan dengan ujung menghadap ke luar. Di sekolah, ganti dengan sepatu dalam ruangan.'
      },
      expressions: [
        { jp: '{玄関|げんかん}', meaning: { en: 'entrance hall', zh: '玄关', ko: '현관', vi: 'lối vào nhà (genkan)', ne: 'घरको प्रवेशद्वार', id: 'pintu masuk (genkan)' } },
        { jp: 'お{邪魔|じゃま}します。', meaning: { en: "Excuse me. (entering someone's home)", zh: '打扰了。（进别人家时）', ko: '실례하겠습니다.(남의 집에 들어갈 때)', vi: 'Xin phép làm phiền. (khi vào nhà người khác)', ne: 'अरूको घरमा पस्दा भनिने शब्द', id: 'Permisi. (saat masuk rumah orang lain)' } },
        { jp: '{上履|うわば}き', meaning: { en: 'indoor shoes', zh: '室内鞋', ko: '실내화', vi: 'giày đi trong nhà', ne: 'भित्र लगाउने जुत्ता', id: 'sepatu dalam ruangan' } }
      ]
    },
    {
      id: 'gomi', category: 'manners', icon: '♻️',
      image: 'images/culture/gomi.webp',
      photo: { author: 'Connie', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Recycling_info_in_Tokyo_2008.jpg', file: 'File:Recycling info in Tokyo 2008.jpg', checkedAt: '2026-12-20' },
      title: 'ゴミの{分別|ぶんべつ}',
      description: [
        'ゴミは、{種類|しゅるい}ごとに{分|わ}けて{出|だ}します。',
        '{燃|も}えるゴミ、{燃|も}えないゴミ、{資源|しげん}ゴミなどに{分|わ}けます。',
        '{出|だ}す{曜日|ようび}や{分|わ}け{方|かた}は、{住|す}んでいる{町|まち}によって{違|ちが}います。',
        '{市役所|しやくしょ}のホームページやパンフレットで{確認|かくにん}しましょう。'
      ],
      en: {
        en: 'Trash is sorted into types such as burnable, non-burnable and recyclable. Rules and collection days depend on your town, so check your city office information.',
        zh: '垃圾要按种类分开扔，如可燃垃圾、不可燃垃圾、可回收垃圾等。扔垃圾的日子和分类方法因地区而异，请查看市政府的资料。',
        ko: '쓰레기는 타는 쓰레기, 타지 않는 쓰레기, 재활용 쓰레기 등 종류별로 나누어 버립니다. 버리는 요일과 분류 방법은 지역마다 다르므로 시청 안내를 확인하세요.',
        vi: 'Rác được phân loại như rác cháy được, rác không cháy được và rác tái chế. Ngày đổ rác và cách phân loại khác nhau tùy nơi, hãy xem thông tin của tòa thị chính.',
        ne: 'फोहोरलाई बल्ने, नबल्ने र पुनः प्रयोग हुने जस्ता प्रकारमा छुट्याएर फालिन्छ। फाल्ने दिन र नियम ठाउँअनुसार फरक हुन्छन्, त्यसैले नगरपालिकाको जानकारी हेर्नुहोस्।',
        id: 'Sampah dipilah menurut jenis, seperti sampah bakar, sampah tidak bakar, dan sampah daur ulang. Hari pembuangan dan aturannya berbeda di tiap kota, jadi periksa informasi dari balai kota.'
      },
      expressions: [
        { jp: '{燃|も}えるゴミ', meaning: { en: 'burnable trash', zh: '可燃垃圾', ko: '타는 쓰레기', vi: 'rác cháy được', ne: 'बल्ने फोहोर', id: 'sampah yang bisa dibakar' } },
        { jp: '{燃|も}えないゴミ', meaning: { en: 'non-burnable trash', zh: '不可燃垃圾', ko: '타지 않는 쓰레기', vi: 'rác không cháy được', ne: 'नबल्ने फोहोर', id: 'sampah yang tidak bisa dibakar' } },
        { jp: '{資源|しげん}ゴミ', meaning: { en: 'recyclables', zh: '可回收垃圾', ko: '재활용 쓰레기', vi: 'rác tái chế', ne: 'पुनः प्रयोग हुने फोहोर', id: 'sampah daur ulang' } },
        { jp: '{粗大|そだい}ゴミ', meaning: { en: 'oversized trash (furniture, etc.)', zh: '大件垃圾', ko: '대형 쓰레기', vi: 'rác cỡ lớn (đồ nội thất...)', ne: 'ठूला फोहोर (फर्निचर आदि)', id: 'sampah besar (perabot, dll.)' } }
      ]
    },
    {
      id: 'onsen', category: 'manners', icon: '♨️',
      image: 'images/culture/onsen.webp',
      photo: { author: 'R34SkylineGT-R V-SpecⅡNür', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Yufuin_Onsen_Rotenburo.JPG', file: 'File:Yufuin Onsen Rotenburo.JPG', checkedAt: '2026-12-20' },
      title: '{銭湯|せんとう}・{温泉|おんせん}のマナー',
      description: [
        '{銭湯|せんとう}や{温泉|おんせん}では、{服|ふく}を{全部|ぜんぶ}{脱|ぬ}いで{入|はい}ります。',
        'お{湯|ゆ}に{入|はい}る{前|まえ}に、{体|からだ}を{洗|あら}います。',
        'タオルはお{湯|ゆ}に{入|い}れないようにします。',
        'タトゥーがある{人|ひと}は{入|はい}れない{所|ところ}もあるので、{確認|かくにん}しましょう。'
      ],
      en: {
        en: 'At public baths and hot springs, you bathe without clothes and wash your body before entering the water. Keep your towel out of the bath, and note that some places do not allow tattoos.',
        zh: '在澡堂和温泉要脱光衣服入浴，进浴池前先把身体洗干净。毛巾不要放进浴池。有些地方不允许有纹身的人入浴，请事先确认。',
        ko: '대중목욕탕과 온천에서는 옷을 모두 벗고 들어가며, 탕에 들어가기 전에 몸을 씻습니다. 수건은 탕에 넣지 않으며, 문신이 있으면 입장할 수 없는 곳도 있으니 확인하세요.',
        vi: 'Ở nhà tắm công cộng và suối nước nóng, bạn cởi hết quần áo và tắm rửa trước khi vào bồn. Không cho khăn vào nước, và một số nơi không cho người có hình xăm vào.',
        ne: 'सार्वजनिक स्नानघर र तातोपानीमा सबै लुगा फुकालेर पसिन्छ र पानीमा पस्नुअघि शरीर धोइन्छ। तौलिया पानीमा नहाल्नुहोस्, र केही ठाउँमा ट्याटु भएकालाई प्रवेश दिइँदैन।',
        id: 'Di pemandian umum dan onsen, orang mandi tanpa pakaian dan mencuci badan sebelum masuk ke air. Jangan masukkan handuk ke air, dan beberapa tempat tidak mengizinkan orang bertato.'
      },
      expressions: [
        { jp: '{銭湯|せんとう}', meaning: { en: 'public bath', zh: '公共澡堂', ko: '대중목욕탕', vi: 'nhà tắm công cộng', ne: 'सार्वजनिक स्नानघर', id: 'pemandian umum' } },
        { jp: '{温泉|おんせん}', meaning: { en: 'hot spring', zh: '温泉', ko: '온천', vi: 'suối nước nóng', ne: 'तातोपानी कुण्ड', id: 'sumber air panas (onsen)' } },
        { jp: '{男湯|おとこゆ}・{女湯|おんなゆ}', meaning: { en: "men's bath / women's bath", zh: '男浴池・女浴池', ko: '남탕・여탕', vi: 'khu tắm nam / khu tắm nữ', ne: 'पुरुषको स्नानघर / महिलाको स्नानघर', id: 'pemandian pria / pemandian wanita' } }
      ]
    },

    // ===================== 交通・公共施設 =====================
    {
      id: 'densha', category: 'transport', icon: '🚃',
      image: 'images/culture/densha.webp',
      photo: { author: 'キャンター', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Abukuma_Express_AB900_Inside_(Green).jpg', file: 'File:Abukuma Express AB900 Inside (Green).jpg', checkedAt: '2026-12-20' },
      title: '{電車|でんしゃ}のマナー',
      description: [
        '{電車|でんしゃ}の{中|なか}では、{電話|でんわ}で{話|はな}さないようにします。',
        '{降|お}りる{人|ひと}が{先|さき}です。{乗|の}る{人|ひと}は、あとから{乗|の}ります。',
        '{優先席|ゆうせんせき}は、お{年寄|としよ}りや{体|からだ}の{不自由|ふじゆう}な{人|ひと}などのための{席|せき}です。',
        '{朝|あさ}の{電車|でんしゃ}はとても{混|こ}みます。'
      ],
      en: {
        en: "Don't talk on the phone on trains, and let people get off first. Priority seats are for elderly people, people with disabilities and others who need them.",
        zh: '在电车里不要打电话，要先下后上。优先座是为老人、残障人士等需要的人准备的。',
        ko: '전철 안에서는 통화하지 않고, 내리는 사람이 먼저 내린 뒤에 탑니다. 우선석은 노인이나 장애인 등을 위한 자리입니다.',
        vi: 'Không nói chuyện điện thoại trên tàu, và để người xuống trước rồi mới lên. Ghế ưu tiên dành cho người già, người khuyết tật và những người cần.',
        ne: 'रेलभित्र फोनमा कुरा नगर्नुहोस्, र ओर्लने मानिसलाई पहिले ओर्लन दिनुहोस्। प्राथमिकता सिट वृद्ध, अपाङ्गता भएका र आवश्यक मानिसका लागि हो।',
        id: 'Jangan menelepon di dalam kereta, dan biarkan penumpang turun lebih dulu. Kursi prioritas untuk lansia, penyandang disabilitas, dan orang lain yang membutuhkan.'
      },
      expressions: [
        { jp: '{優先席|ゆうせんせき}', meaning: { en: 'priority seat', zh: '优先座', ko: '우선석(노약자석)', vi: 'ghế ưu tiên', ne: 'प्राथमिकता सिट', id: 'kursi prioritas' } },
        { jp: 'すみません、{降|お}ります。', meaning: { en: "Excuse me, I'm getting off.", zh: '不好意思，我要下车。', ko: '죄송합니다, 내릴게요.', vi: 'Xin lỗi, tôi xuống ạ.', ne: 'माफ गर्नुहोस्, म ओर्लन्छु।', id: 'Permisi, saya mau turun.' } },
        { jp: '{次|つぎ}は{東京|とうきょう}です。', meaning: { en: 'The next stop is Tokyo.', zh: '下一站是东京。', ko: '다음은 도쿄입니다.', vi: 'Ga tiếp theo là Tokyo.', ne: 'अर्को स्टेसन टोकियो हो।', id: 'Pemberhentian berikutnya Tokyo.' } },
        { jp: '{満員電車|まんいんでんしゃ}', meaning: { en: 'packed train', zh: '满员电车', ko: '만원 전철', vi: 'tàu chật kín người', ne: 'खचाखच भरिएको रेल', id: 'kereta penuh sesak' } }
      ]
    },
    {
      id: 'iccard', category: 'transport', icon: '💳',
      image: 'images/culture/iccard.webp',
      photo: { author: 'タチヤマカムイ', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Suica_card_tap.jpg', file: 'File:Suica card tap.jpg', checkedAt: '2026-12-20' },
      title: 'ICカード',
      description: [
        'ICカードがあると、{電車|でんしゃ}やバスに{簡単|かんたん}に{乗|の}れます。',
        '{改札|かいさつ}でカードをタッチするだけです。',
        'お{金|かね}が{少|すく}なくなったら、{駅|えき}の{機械|きかい}でチャージします。',
        'コンビニの{買|か}い{物|もの}にも{使|つか}えます。「Suica」や「PASMO」などがあります。'
      ],
      en: {
        en: 'With an IC card such as Suica or PASMO, you just touch the card at the ticket gate to ride trains and buses. You can top it up at station machines and also use it at convenience stores.',
        zh: '有了Suica、PASMO等IC卡，只要在检票口刷一下就能乘坐电车和公交车。余额不足时可在车站的机器上充值，在便利店购物也能用。',
        ko: 'Suica나 PASMO 같은 IC 카드가 있으면 개찰구에 카드를 대기만 해도 전철과 버스를 탈 수 있습니다. 잔액이 부족하면 역의 기계에서 충전하고, 편의점에서도 쓸 수 있습니다.',
        vi: 'Với thẻ IC như Suica hay PASMO, bạn chỉ cần chạm thẻ ở cửa soát vé để đi tàu và xe buýt. Có thể nạp tiền ở máy tại ga và dùng để mua hàng ở cửa hàng tiện lợi.',
        ne: 'Suica वा PASMO जस्ता IC कार्ड भए टिकट गेटमा कार्ड छुवाएर मात्र रेल र बस चढ्न सकिन्छ। पैसा कम भए स्टेसनको मेसिनमा रिचार्ज गर्न सकिन्छ, र सुविधा पसलमा पनि प्रयोग गर्न सकिन्छ।',
        id: 'Dengan kartu IC seperti Suica atau PASMO, cukup tempelkan kartu di gerbang tiket untuk naik kereta dan bus. Saldo bisa diisi di mesin stasiun, dan kartu juga bisa dipakai di minimarket.'
      },
      expressions: [
        { jp: '{改札|かいさつ}', meaning: { en: 'ticket gate', zh: '检票口', ko: '개찰구', vi: 'cửa soát vé', ne: 'टिकट जाँच गर्ने गेट', id: 'gerbang tiket' } },
        { jp: 'チャージ', meaning: { en: 'top up (add money)', zh: '充值', ko: '충전', vi: 'nạp tiền', ne: 'रिचार्ज', id: 'isi ulang saldo' } },
        { jp: '{残高|ざんだか}', meaning: { en: 'balance', zh: '余额', ko: '잔액', vi: 'số dư', ne: 'बाँकी रकम', id: 'saldo' } },
        { jp: '{乗|の}り{換|か}え', meaning: { en: 'transfer (changing trains)', zh: '换乘', ko: '환승', vi: 'đổi tàu', ne: 'रेल फेर्नु', id: 'transit, ganti kereta' } }
      ]
    },
    {
      id: 'koban', category: 'transport', icon: '👮',
      image: 'images/culture/koban.webp',
      photo: { author: 'Hirho', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Ch%C5%AB%C5%8D_Police_Station_Kiyokawa_Police_Box_4-29_Kiyokawa-3-ch%C5%8Dme_Ch%C5%AB%C5%8D-ku_Fukuoka_City_20230711.jpg', file: 'File:Chūō Police Station Kiyokawa Police Box 4-29 Kiyokawa-3-chōme Chūō-ku Fukuoka City 20230711.jpg', checkedAt: '2026-12-20' },
      sources: ['npa-110'],
      title: '{交番|こうばん}',
      description: [
        '{交番|こうばん}は、{町|まち}の{中|なか}にある{小|ちい}さな{警察|けいさつ}の{建物|たてもの}です。',
        '{道|みち}がわからないとき、{警察官|けいさつかん}に{聞|き}くことができます。',
        '{物|もの}をなくしたときや、{拾|ひろ}ったときも{行|い}きます。',
        '{事件|じけん}や{事故|じこ}のときは、110{番|ばん}に{電話|でんわ}します。'
      ],
      en: {
        en: 'A koban is a small police box in town. You can ask the officers for directions, or go there when you lose or find something. For crimes or accidents, call 110.',
        zh: '交番是街上的小型警察岗亭。迷路时可以问警察，丢了东西或捡到东西时也可以去。遇到案件或事故时请拨打110。',
        ko: '고반은 동네에 있는 작은 경찰 초소입니다. 길을 모를 때 경찰관에게 물어볼 수 있고, 물건을 잃어버리거나 주웠을 때도 갑니다. 사건이나 사고가 나면 110번에 전화합니다.',
        vi: 'Koban là đồn cảnh sát nhỏ trong khu phố. Bạn có thể hỏi đường cảnh sát, hoặc đến khi làm mất hay nhặt được đồ. Khi có vụ việc hoặc tai nạn, hãy gọi 110.',
        ne: 'कोबान सहरभित्र रहेको सानो प्रहरी चौकी हो। बाटो थाहा नभए प्रहरीलाई सोध्न सकिन्छ, र सामान हराउँदा वा भेट्टाउँदा पनि त्यहाँ जानुहोस्। अपराध वा दुर्घटना भए ११० मा फोन गर्नुहोस्।',
        id: 'Koban adalah pos polisi kecil di kota. Anda bisa bertanya arah kepada polisi, atau datang saat kehilangan atau menemukan barang. Jika ada kejahatan atau kecelakaan, telepon 110.'
      },
      expressions: [
        { jp: '{道|みち}を{教|おし}えてください。', meaning: { en: 'Please tell me the way.', zh: '请告诉我怎么走。', ko: '길 좀 알려 주세요.', vi: 'Xin chỉ đường giúp tôi.', ne: 'कृपया बाटो देखाइदिनुहोस्।', id: 'Tolong tunjukkan jalannya.' } },
        { jp: '{落|お}とし{物|もの}', meaning: { en: 'lost item', zh: '失物', ko: '분실물', vi: 'đồ đánh rơi', ne: 'हराएको सामान', id: 'barang hilang' } },
        { jp: '{財布|さいふ}をなくしました。', meaning: { en: 'I lost my wallet.', zh: '我的钱包丢了。', ko: '지갑을 잃어버렸어요.', vi: 'Tôi bị mất ví.', ne: 'मेरो पर्स हरायो।', id: 'Dompet saya hilang.' } },
        { jp: '110{番|ばん}', meaning: { en: '110 (police emergency number)', zh: '110（报警电话）', ko: '110번(경찰 긴급 전화)', vi: 'số 110 (gọi cảnh sát)', ne: '११० (प्रहरीको आपत्कालीन नम्बर)', id: '110 (nomor darurat polisi)' } }
      ]
    },
    {
      id: 'shiyakusho', category: 'transport', icon: '🏢',
      image: 'images/culture/shiyakusho.webp',
      photo: { author: 'J o', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Sapporo-City-Hall-01.jpg', file: 'File:Sapporo-City-Hall-01.jpg', checkedAt: '2026-12-20' },
      title: '{市役所|しやくしょ}',
      description: [
        '{市役所|しやくしょ}は、{市|し}の{仕事|しごと}をする{所|ところ}です。',
        '{引|ひ}っ{越|こ}してきたら、{住所|じゅうしょ}の{届|とど}け{出|で}をします。',
        '{健康保険|けんこうほけん}やゴミの{出|だ}し{方|かた}などについても{相談|そうだん}できます。',
        '{町|まち}や{村|むら}では「{役場|やくば}」と{言|い}います。'
      ],
      en: {
        en: 'City hall handles local services. When you move in, you register your address there, and you can also ask about health insurance or trash rules.',
        zh: '市政府负责市里的各种事务。搬来后要在那里登记住址，也可以咨询健康保险、扔垃圾的方法等问题。',
        ko: '시청은 시의 행정 업무를 하는 곳입니다. 이사 오면 주소를 신고하고, 건강보험이나 쓰레기 버리는 방법 등도 상담할 수 있습니다.',
        vi: 'Tòa thị chính là nơi lo các công việc hành chính của thành phố. Khi chuyển đến, bạn đăng ký địa chỉ ở đây, và có thể hỏi về bảo hiểm y tế hoặc cách đổ rác.',
        ne: 'नगरपालिका कार्यालय सहरका सेवाहरू हेर्ने ठाउँ हो। सरेर आएपछि त्यहाँ ठेगाना दर्ता गरिन्छ, र स्वास्थ्य बीमा वा फोहोर फाल्ने नियमबारे पनि सोध्न सकिन्छ।',
        id: 'Balai kota mengurus layanan kota. Saat pindah, Anda mendaftarkan alamat di sana, dan bisa juga bertanya tentang asuransi kesehatan atau aturan sampah.'
      },
      expressions: [
        { jp: '{住民票|じゅうみんひょう}', meaning: { en: 'certificate of residence', zh: '居民证明（住民票）', ko: '주민표(주민등록 증명)', vi: 'giấy chứng nhận cư trú', ne: 'बसोबास प्रमाणपत्र', id: 'surat keterangan domisili' } },
        { jp: '{届|とど}け{出|で}', meaning: { en: 'notification, registration', zh: '申报，登记', ko: '신고', vi: 'thủ tục khai báo', ne: 'दर्ता, सूचना', id: 'pelaporan, pendaftaran' } },
        { jp: '{窓口|まどぐち}', meaning: { en: 'service counter', zh: '窗口', ko: '창구', vi: 'quầy tiếp nhận', ne: 'सेवा काउन्टर', id: 'loket' } },
        { jp: '{健康保険|けんこうほけん}', meaning: { en: 'health insurance', zh: '健康保险', ko: '건강보험', vi: 'bảo hiểm y tế', ne: 'स्वास्थ्य बीमा', id: 'asuransi kesehatan' } }
      ]
    },

    // ===================== 観光地 =====================
    {
      id: 'kyoto', category: 'sightseeing', icon: '⛩️',
      image: 'images/culture/kyoto.webp',
      photo: { author: 'Guilhem Vellut from Annecy, France', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Fushimi_Inari_Shrine_@_Kyoto_(13406174775).jpg', file: 'File:Fushimi Inari Shrine @ Kyoto (13406174775).jpg', checkedAt: '2026-12-20' },
      sources: ['kyoto-city-history'],
      title: '{京都|きょうと}',
      description: [
        '{京都|きょうと}は、1000{年|ねん}{以上|いじょう}、{日本|にほん}の{都|みやこ}でした。',
        '{古|ふる}いお{寺|てら}や{神社|じんじゃ}がたくさんあります。',
        '{金閣寺|きんかくじ}や{清水寺|きよみずでら}が{有名|ゆうめい}です。',
        '{毎年|まいとし}、{世界中|せかいじゅう}から{多|おお}くの{観光客|かんこうきゃく}が{来|き}ます。'
      ],
      en: {
        en: "Kyoto was Japan's capital for more than 1,000 years. It has many old temples and shrines, such as Kinkaku-ji and Kiyomizu-dera, and attracts visitors from around the world.",
        zh: '京都曾作为日本的首都长达一千多年，有很多古老的寺庙和神社，如金阁寺和清水寺，吸引着世界各地的游客。',
        ko: '교토는 천 년 넘게 일본의 수도였던 도시로, 금각사와 기요미즈데라 등 오래된 절과 신사가 많아 세계 각지에서 관광객이 찾아옵니다.',
        vi: 'Kyoto từng là kinh đô của Nhật Bản hơn 1.000 năm. Nơi đây có nhiều chùa và đền cổ như Kinkaku-ji và Kiyomizu-dera, thu hút du khách khắp thế giới.',
        ne: 'क्योतो एक हजार वर्षभन्दा बढी जापानको राजधानी थियो। यहाँ किन्काकुजी र कियोमिजुदेरा जस्ता धेरै पुराना मन्दिर छन्, र संसारभरबाट पर्यटक आउँछन्।',
        id: 'Kyoto pernah menjadi ibu kota Jepang selama lebih dari 1.000 tahun. Kota ini punya banyak kuil tua seperti Kinkaku-ji dan Kiyomizu-dera, dan dikunjungi wisatawan dari seluruh dunia.'
      },
      expressions: [
        { jp: '{観光客|かんこうきゃく}', meaning: { en: 'tourist', zh: '游客', ko: '관광객', vi: 'khách du lịch', ne: 'पर्यटक', id: 'wisatawan' } },
        { jp: 'お{寺|てら}', meaning: { en: 'Buddhist temple', zh: '寺庙', ko: '절', vi: 'chùa', ne: 'बौद्ध मन्दिर', id: 'kuil Buddha' } },
        { jp: '{神社|じんじゃ}', meaning: { en: 'Shinto shrine', zh: '神社', ko: '신사', vi: 'đền Thần đạo', ne: 'सिन्तो मन्दिर', id: 'kuil Shinto' } },
        { jp: '{写真|しゃしん}を{撮|と}ってもいいですか。', meaning: { en: 'May I take a photo?', zh: '可以拍照吗？', ko: '사진 찍어도 돼요?', vi: 'Tôi chụp ảnh được không?', ne: 'फोटो खिच्न मिल्छ?', id: 'Boleh saya ambil foto?' } }
      ]
    },
    {
      id: 'fujisan', category: 'sightseeing', icon: '🗻',
      image: 'images/culture/fujisan.webp',
      photo: { author: 'Michael Day', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Fuji-san_(2561261489).jpg', file: 'File:Fuji-san (2561261489).jpg', checkedAt: '2026-12-20' },
      sources: ['gsi-fuji', 'bunka-whs'],
      title: '{富士山|ふじさん}',
      description: [
        '{富士山|ふじさん}は、{日本|にほん}で{一番|いちばん}{高|たか}い{山|やま}です。',
        '{高|たか}さは3776メートルです。',
        '{静岡県|しずおかけん}と{山梨県|やまなしけん}の{間|あいだ}にあります。',
        '{夏|なつ}には{多|おお}くの{人|ひと}が{登|のぼ}ります。2013{年|ねん}に{世界文化遺産|せかいぶんかいさん}になりました。'
      ],
      en: {
        en: "Mount Fuji, 3,776 m high, is Japan's highest mountain, between Shizuoka and Yamanashi prefectures. Many people climb it in summer, and it became a World Cultural Heritage site in 2013.",
        zh: '富士山海拔3776米，是日本最高的山，位于静冈县和山梨县之间。夏天很多人去登山，2013年被列为世界文化遗产。',
        ko: '후지산은 높이 3,776m로 일본에서 가장 높은 산이며, 시즈오카현과 야마나시현 사이에 있습니다. 여름에 많은 사람이 오르며, 2013년 세계문화유산이 되었습니다.',
        vi: 'Núi Phú Sĩ cao 3.776 m, là ngọn núi cao nhất Nhật Bản, nằm giữa tỉnh Shizuoka và Yamanashi. Mùa hè có nhiều người leo núi, và năm 2013 núi trở thành Di sản văn hóa thế giới.',
        ne: 'फुजी पर्वत ३,७७६ मिटर अग्लो जापानकै सबैभन्दा अग्लो हिमाल हो, जुन शिजुओका र यामानाशी प्रिफेक्चरको बीचमा छ। गर्मीमा धेरै मानिस चढ्छन्, र सन् २०१३ मा यो विश्व सांस्कृतिक सम्पदा बन्यो।',
        id: 'Gunung Fuji setinggi 3.776 m adalah gunung tertinggi di Jepang, terletak di antara Prefektur Shizuoka dan Yamanashi. Banyak orang mendakinya di musim panas, dan pada 2013 menjadi Warisan Budaya Dunia.'
      },
      expressions: [
        { jp: '{山|やま}に{登|のぼ}る', meaning: { en: 'climb a mountain', zh: '爬山', ko: '산에 오르다', vi: 'leo núi', ne: 'हिमाल चढ्नु', id: 'mendaki gunung' } },
        { jp: '{頂上|ちょうじょう}', meaning: { en: 'summit', zh: '山顶', ko: '정상', vi: 'đỉnh núi', ne: 'चुचुरो', id: 'puncak' } },
        { jp: '{日|ひ}の{出|で}', meaning: { en: 'sunrise', zh: '日出', ko: '일출', vi: 'mặt trời mọc', ne: 'सूर्योदय', id: 'matahari terbit' } },
        { jp: '{世界遺産|せかいいさん}', meaning: { en: 'World Heritage site', zh: '世界遗产', ko: '세계유산', vi: 'di sản thế giới', ne: 'विश्व सम्पदा', id: 'Warisan Dunia' } }
      ]
    },
    {
      id: 'okinawa', category: 'sightseeing', icon: '🏝️',
      image: 'images/culture/okinawa.webp',
      photo: { author: 'ippei naoi', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Hidden_Beach_on_Ishigaki_(256415711).jpg', file: 'File:Hidden Beach on Ishigaki (256415711).jpg', checkedAt: '2026-12-20' },
      sources: ['okinawa-pref-history'],
      title: '{沖縄|おきなわ}',
      description: [
        '{沖縄|おきなわ}は、{日本|にほん}の{南|みなみ}にある{県|けん}で、たくさんの{島|しま}があります。',
        '{一年中|いちねんじゅう}{暖|あたた}かくて、{海|うみ}がとてもきれいです。',
        '{昔|むかし}は「{琉球王国|りゅうきゅうおうこく}」という{国|くに}でした。',
        '{首里城|しゅりじょう}や、{独特|どくとく}の{料理|りょうり}・{音楽|おんがく}が{有名|ゆうめい}です。'
      ],
      en: {
        en: 'Okinawa is a prefecture in the far south of Japan, made up of many islands with warm weather and beautiful seas. It was once the Ryukyu Kingdom and has its own food and music.',
        zh: '冲绳是位于日本南部的县，由许多岛屿组成，全年温暖，海水非常美丽。这里过去是琉球王国，有独特的饮食和音乐。',
        ko: '오키나와는 일본 남쪽에 있는 현으로 많은 섬으로 이루어져 있으며, 일 년 내내 따뜻하고 바다가 아름답습니다. 예전에는 류큐 왕국이었고, 독특한 음식과 음악이 있습니다.',
        vi: 'Okinawa là tỉnh ở phía nam Nhật Bản, gồm nhiều đảo, ấm áp quanh năm và biển rất đẹp. Nơi đây từng là Vương quốc Ryukyu, có ẩm thực và âm nhạc riêng.',
        ne: 'ओकिनावा जापानको दक्षिणमा रहेको धेरै टापु भएको प्रिफेक्चर हो। यहाँ वर्षभरि न्यानो हुन्छ र समुद्र धेरै सुन्दर छ। पहिले यो र्युक्यु राज्य थियो, र यसको आफ्नै खाना र सङ्गीत छ।',
        id: 'Okinawa adalah prefektur di selatan Jepang yang terdiri dari banyak pulau, hangat sepanjang tahun dengan laut yang indah. Dulu wilayah ini adalah Kerajaan Ryukyu dan memiliki makanan serta musik khas.'
      },
      expressions: [
        { jp: '{海|うみ}', meaning: { en: 'sea', zh: '海', ko: '바다', vi: 'biển', ne: 'समुद्र', id: 'laut' } },
        { jp: '{島|しま}', meaning: { en: 'island', zh: '岛', ko: '섬', vi: 'đảo', ne: 'टापु', id: 'pulau' } },
        { jp: 'めんそーれ', meaning: { en: 'Welcome! (Okinawan dialect)', zh: '欢迎！（冲绳方言）', ko: '어서 오세요!(오키나와 사투리)', vi: 'Chào mừng! (tiếng địa phương Okinawa)', ne: 'स्वागत छ! (ओकिनावाको स्थानीय बोली)', id: 'Selamat datang! (dialek Okinawa)' } },
        { jp: '{暖|あたた}かい', meaning: { en: 'warm', zh: '暖和', ko: '따뜻하다', vi: 'ấm áp', ne: 'न्यानो', id: 'hangat' } }
      ]
    },
    {
      id: 'hokkaido', category: 'sightseeing', icon: '❄️',
      image: 'images/culture/hokkaido.webp',
      photo: { author: 'Materialscientist', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:SapporoFestival8.JPG', file: 'File:SapporoFestival8.JPG', checkedAt: '2026-12-20' },
      sources: ['snowfes', 'cas-ainu'],
      title: '{北海道|ほっかいどう}',
      description: [
        '{北海道|ほっかいどう}は、{日本|にほん}の{一番|いちばん}{北|きた}にある{大|おお}きな{島|しま}です。',
        '{冬|ふゆ}はとても{寒|さむ}くて、{雪|ゆき}がたくさん{降|ふ}ります。',
        '2{月|がつ}の「さっぽろ{雪|ゆき}まつり」が{有名|ゆうめい}です。',
        '{魚|さかな}やカニ、{牛乳|ぎゅうにゅう}など、おいしい{食|た}べ{物|もの}がたくさんあります。',
        'アイヌの{人|ひと}たちの{文化|ぶんか}もあります。'
      ],
      en: {
        en: "Hokkaido is Japan's northernmost main island, with cold, snowy winters and the famous Sapporo Snow Festival in February. It is known for seafood and dairy, and is home to the culture of the Indigenous Ainu people.",
        zh: '北海道是日本最北的大岛，冬天寒冷多雪，2月的札幌冰雪节很有名。这里以海鲜和乳制品闻名，也是原住民阿伊努人文化的家园。',
        ko: '홋카이도는 일본 가장 북쪽의 큰 섬으로, 겨울에는 춥고 눈이 많이 오며 2월의 삿포로 눈축제가 유명합니다. 해산물과 유제품으로 유명하고, 선주민 아이누의 문화도 있습니다.',
        vi: 'Hokkaido là hòn đảo lớn ở cực bắc Nhật Bản, mùa đông lạnh và nhiều tuyết, nổi tiếng với Lễ hội tuyết Sapporo vào tháng 2. Nơi đây có nhiều hải sản, sữa ngon và là quê hương văn hóa của người Ainu bản địa.',
        ne: 'होक्काइदो जापानको सबैभन्दा उत्तरको ठूलो टापु हो, जहाँ जाडोमा धेरै चिसो र हिउँ हुन्छ र फेब्रुअरीको साप्पोरो हिउँ महोत्सव प्रसिद्ध छ। यो समुद्री खाना र दुग्ध पदार्थका लागि चिनिन्छ, र आदिवासी आइनु जातिको संस्कृतिको थलो पनि हो।',
        id: 'Hokkaido adalah pulau besar paling utara di Jepang, dengan musim dingin bersalju dan Festival Salju Sapporo yang terkenal pada bulan Februari. Daerah ini terkenal dengan makanan laut dan produk susu, serta merupakan tempat budaya masyarakat adat Ainu.'
      },
      expressions: [
        { jp: '{雪|ゆき}', meaning: { en: 'snow', zh: '雪', ko: '눈', vi: 'tuyết', ne: 'हिउँ', id: 'salju' } },
        { jp: '{寒|さむ}いですね。', meaning: { en: "It's cold, isn't it?", zh: '好冷啊。', ko: '춥네요.', vi: 'Lạnh quá nhỉ.', ne: 'जाडो छ, होइन?', id: 'Dingin, ya.' } },
        { jp: 'スキー', meaning: { en: 'skiing', zh: '滑雪', ko: '스키', vi: 'trượt tuyết', ne: 'स्की', id: 'ski' } },
        { jp: 'カニ', meaning: { en: 'crab', zh: '螃蟹', ko: '게', vi: 'cua', ne: 'गङ्गटो', id: 'kepiting' } }
      ]
    },

    // ===================== 歴史・伝統 =====================
    {
      id: 'shiro', category: 'history', icon: '🏯',
      image: 'images/culture/shiro.webp',
      photo: { author: 'Anagoria', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:20260429_Burg_Himeji_01,_Hy%C5%8Dgo,_Japan_anagoria.jpg', file: 'File:20260429 Burg Himeji 01, Hyōgo, Japan anagoria.jpg', checkedAt: '2026-12-20' },
      sources: ['bunka-whs'],
      title: 'お{城|しろ}',
      description: [
        '{日本|にほん}には、{昔|むかし}の{武士|ぶし}が{建|た}てたお{城|しろ}がたくさんあります。',
        '{高|たか}い{石垣|いしがき}と、{天守|てんしゅ}という{建物|たてもの}が{特徴|とくちょう}です。',
        '{姫路城|ひめじじょう}は、1993{年|ねん}に{世界遺産|せかいいさん}になりました。',
        '{大阪城|おおさかじょう}や{熊本城|くまもとじょう}も{有名|ゆうめい}です。'
      ],
      en: {
        en: 'Japan has many castles built by samurai lords, with high stone walls and a main tower called a tenshu. Himeji Castle became a World Heritage site in 1993, and Osaka and Kumamoto castles are also famous.',
        zh: '日本有很多古代武士建造的城堡，特点是高高的石墙和名为“天守”的主楼。姬路城于1993年成为世界遗产，大阪城和熊本城也很有名。',
        ko: '일본에는 옛 무사들이 지은 성이 많으며, 높은 돌담과 덴슈(천수)라는 건물이 특징입니다. 히메지성은 1993년 세계유산이 되었고, 오사카성과 구마모토성도 유명합니다.',
        vi: 'Nhật Bản có nhiều lâu đài do các lãnh chúa samurai xây dựng, với tường đá cao và tòa tháp chính gọi là tenshu. Lâu đài Himeji trở thành Di sản thế giới năm 1993; lâu đài Osaka và Kumamoto cũng rất nổi tiếng.',
        ne: 'जापानमा पुराना समुराई शासकहरूले बनाएका धेरै किल्ला छन्, जसमा अग्लो ढुङ्गाको पर्खाल र तेन्शु भनिने मुख्य धरहरा हुन्छ। हिमेजी किल्ला सन् १९९३ मा विश्व सम्पदा बन्यो; ओसाका र कुमामोतो किल्ला पनि प्रसिद्ध छन्।',
        id: 'Jepang memiliki banyak kastel yang dibangun para penguasa samurai, dengan dinding batu tinggi dan menara utama yang disebut tenshu. Kastel Himeji menjadi Warisan Dunia pada 1993; Kastel Osaka dan Kumamoto juga terkenal.'
      },
      expressions: [
        { jp: 'お{城|しろ}', meaning: { en: 'castle', zh: '城堡', ko: '성', vi: 'lâu đài', ne: 'किल्ला', id: 'kastel' } },
        { jp: '{天守|てんしゅ}', meaning: { en: 'main castle tower', zh: '天守（城堡主楼）', ko: '덴슈(성의 중심 누각)', vi: 'tháp chính của lâu đài', ne: 'किल्लाको मुख्य धरहरा', id: 'menara utama kastel' } },
        { jp: '{石垣|いしがき}', meaning: { en: 'stone wall', zh: '石墙', ko: '돌담(성벽)', vi: 'tường đá', ne: 'ढुङ्गाको पर्खाल', id: 'dinding batu' } }
      ]
    },
    {
      id: 'kimono', category: 'history', icon: '👘',
      image: 'images/culture/kimono.webp',
      photo: { author: 'H.Hmoderato', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:A_Japanese_lady_wearing_a_Furisode.jpg', file: 'File:A Japanese lady wearing a Furisode.jpg', checkedAt: '2026-12-20' },
      title: '{着物|きもの}',
      description: [
        '{着物|きもの}は、{日本|にほん}の{伝統的|でんとうてき}な{服|ふく}です。',
        '{今|いま}は、{結婚式|けっこんしき}や{成人式|せいじんしき}など、{特別|とくべつ}な{日|ひ}に{着|き}ることが{多|おお}いです。',
        '{帯|おび}を{腰|こし}に{巻|ま}いて{着|き}ます。',
        '{夏|なつ}のお{祭|まつ}りでは、{浴衣|ゆかた}という{軽|かる}い{着物|きもの}を{着|き}ます。'
      ],
      en: {
        en: "The kimono is Japan's traditional clothing. Today people often wear it on special days such as weddings and Coming-of-Age ceremonies, and a light kimono called yukata is worn at summer festivals.",
        zh: '和服是日本的传统服装。现在多在婚礼、成人礼等特别的日子穿，夏天的祭典上人们会穿一种轻便的和服——浴衣。',
        ko: '기모노는 일본의 전통 의상입니다. 요즘은 결혼식이나 성인식 같은 특별한 날에 주로 입으며, 여름 축제에서는 유카타라는 가벼운 기모노를 입습니다.',
        vi: 'Kimono là trang phục truyền thống của Nhật Bản. Ngày nay người ta thường mặc vào dịp đặc biệt như đám cưới hay lễ thành nhân, còn ở lễ hội mùa hè thì mặc yukata, một loại kimono nhẹ.',
        ne: 'किमोनो जापानको परम्परागत पोसाक हो। आजकल विवाह वा वयस्कता समारोह जस्ता विशेष दिनमा लगाइन्छ, र गर्मीका चाडमा युकाता भन्ने हल्का किमोनो लगाइन्छ।',
        id: 'Kimono adalah pakaian tradisional Jepang. Kini kimono sering dipakai pada hari istimewa seperti pernikahan dan upacara kedewasaan, sedangkan di festival musim panas orang memakai yukata, kimono yang ringan.'
      },
      expressions: [
        { jp: '{帯|おび}', meaning: { en: 'obi (kimono sash)', zh: '腰带', ko: '오비(기모노 허리띠)', vi: 'thắt lưng obi', ne: 'ओबी (किमोनोको पेटी)', id: 'obi (sabuk kimono)' } },
        { jp: '{成人式|せいじんしき}', meaning: { en: 'Coming-of-Age ceremony', zh: '成人礼', ko: '성인식', vi: 'lễ thành nhân', ne: 'वयस्कता समारोह', id: 'upacara kedewasaan' } },
        { jp: '{着物|きもの}を{着|き}る', meaning: { en: 'wear a kimono', zh: '穿和服', ko: '기모노를 입다', vi: 'mặc kimono', ne: 'किमोनो लगाउनु', id: 'memakai kimono' } },
        { jp: 'よく{似合|にあ}いますね。', meaning: { en: 'It suits you well.', zh: '很适合你。', ko: '잘 어울리네요.', vi: 'Hợp với bạn lắm.', ne: 'तपाईंलाई धेरै सुहाउँछ।', id: 'Cocok sekali untuk Anda.' } }
      ]
    },
    {
      id: 'sado', category: 'history', icon: '🍵',
      image: 'images/culture/sado.webp',
      photo: { author: 'Georges Seguin (Okki)', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', source: 'https://commons.wikimedia.org/wiki/File:Japanese_tea_ceremony_20100502_Japan_Matsuri_12.jpg', file: 'File:Japanese tea ceremony 20100502 Japan Matsuri 12.jpg', checkedAt: '2026-12-20' },
      sources: ['urasenke-history'],
      title: '{茶道|さどう}',
      description: [
        '{茶道|さどう}は、お{茶|ちゃ}をたてて、お{客|きゃく}さんをもてなす{伝統|でんとう}です。',
        '{抹茶|まっちゃ}という{緑|みどり}のお{茶|ちゃ}を{使|つか}います。',
        'お{茶|ちゃ}を{飲|の}む{前|まえ}に、{和菓子|わがし}を{食|た}べます。',
        '16{世紀|せいき}に、{千利休|せんのりきゅう}という{人|ひと}が{今|いま}の{形|かたち}を{作|つく}りました。'
      ],
      en: {
        en: 'The tea ceremony (sado) is a tradition of preparing matcha green tea to welcome guests. Guests eat a Japanese sweet before drinking, and Sen no Rikyu shaped its style in the 16th century.',
        zh: '茶道是沏抹茶款待客人的传统。客人在喝茶前先吃和果子。16世纪，千利休确立了茶道现在的形式。',
        ko: '다도는 말차를 타서 손님을 대접하는 전통입니다. 차를 마시기 전에 화과자를 먹으며, 16세기에 센노 리큐가 지금의 형식을 만들었습니다.',
        vi: 'Trà đạo là truyền thống pha trà xanh matcha để tiếp đãi khách. Khách ăn bánh ngọt Nhật trước khi uống trà; vào thế kỷ 16, Sen no Rikyu đã hoàn thiện hình thức này.',
        ne: 'चिया समारोह (सादो) माच्चा हरियो चिया बनाएर पाहुनाको स्वागत गर्ने परम्परा हो। चिया पिउनुअघि जापानी मिठाई खाइन्छ; १६ औँ शताब्दीमा सेन नो रिक्युले यसको स्वरूप तयार पारे।',
        id: 'Upacara minum teh (sado) adalah tradisi menyiapkan teh hijau matcha untuk menjamu tamu. Tamu makan kue Jepang sebelum minum, dan pada abad ke-16 Sen no Rikyu menyempurnakan bentuknya.'
      },
      expressions: [
        { jp: '{抹茶|まっちゃ}', meaning: { en: 'matcha (powdered green tea)', zh: '抹茶', ko: '말차', vi: 'trà matcha (bột trà xanh)', ne: 'माच्चा (धुलो हरियो चिया)', id: 'matcha (teh hijau bubuk)' } },
        { jp: '{和菓子|わがし}', meaning: { en: 'Japanese sweets', zh: '和果子（日式点心）', ko: '화과자', vi: 'bánh ngọt truyền thống Nhật', ne: 'जापानी मिठाई', id: 'kue tradisional Jepang' } },
        { jp: 'おもてなし', meaning: { en: 'hospitality', zh: '款待，热情好客', ko: '환대(정성스러운 대접)', vi: 'sự hiếu khách', ne: 'आतिथ्य', id: 'keramahtamahan' } }
      ]
    },
    {
      id: 'bushi', category: 'history', icon: '⚔️',
      image: 'images/culture/bushi.webp',
      photo: { author: 'Mikhail (Vokabre) Shcherbakov from Moscow, Russia', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:%22Samurai_Art_of_War%22_exibition_(%D0%92%D1%8B%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%B0_%22%D0%A1%D0%B0%D0%BC%D1%83%D1%80%D0%B0%D0%B8_Art_of_War%22)_(5912019016).jpg', file: 'File:"Samurai Art of War" exibition (Выставка "Самураи Art of War") (5912019016).jpg', checkedAt: '2026-12-20' },
      title: '{武士|ぶし}',
      description: [
        '{武士|ぶし}は、{昔|むかし}の{日本|にほん}で{戦|たたか}う{仕事|しごと}をした{人|ひと}たちです。「{侍|さむらい}」とも{言|い}います。',
        '{鎌倉時代|かまくらじだい}から{江戸時代|えどじだい}まで、{武士|ぶし}が{政治|せいじ}の{中心|ちゅうしん}でした。',
        '{刀|かたな}を{持|も}ち、{礼儀|れいぎ}や{名誉|めいよ}を{大切|たいせつ}にしました。',
        '{明治時代|めいじじだい}になって、{武士|ぶし}の{時代|じだい}は{終|お}わりました。'
      ],
      en: {
        en: 'Bushi, also called samurai, were warriors who led Japanese politics from the Kamakura period to the Edo period. They carried swords and valued manners and honor; their era ended in the Meiji period.',
        zh: '武士又称“侍”，是古代日本以作战为职业的人。从镰仓时代到江户时代，武士是政治的中心。他们佩刀，重视礼仪和名誉，到了明治时代，武士的时代结束了。',
        ko: '무사(사무라이)는 옛 일본에서 싸우는 일을 하던 사람들로, 가마쿠라 시대부터 에도 시대까지 정치의 중심이었습니다. 칼을 차고 예의와 명예를 중시했으며, 메이지 시대에 무사의 시대가 끝났습니다.',
        vi: 'Bushi, còn gọi là samurai, là tầng lớp chiến binh giữ vai trò trung tâm chính trị Nhật Bản từ thời Kamakura đến thời Edo. Họ mang kiếm, coi trọng lễ nghĩa và danh dự; thời đại của họ kết thúc vào thời Minh Trị.',
        ne: 'बुशी अर्थात् समुराई पुरानो जापानका योद्धा थिए, जो कामाकुरा कालदेखि एदो कालसम्म राजनीतिको केन्द्रमा थिए। उनीहरू तरबार बोक्थे र शिष्टाचार तथा सम्मानलाई महत्त्व दिन्थे; मेइजी कालमा उनीहरूको युग सकियो।',
        id: 'Bushi atau samurai adalah kaum pejuang yang menjadi pusat politik Jepang dari zaman Kamakura sampai zaman Edo. Mereka membawa pedang serta menjunjung tata krama dan kehormatan; era mereka berakhir pada zaman Meiji.'
      },
      expressions: [
        { jp: '{侍|さむらい}', meaning: { en: 'samurai', zh: '侍（武士）', ko: '사무라이', vi: 'samurai', ne: 'समुराई', id: 'samurai' } },
        { jp: '{刀|かたな}', meaning: { en: 'Japanese sword', zh: '日本刀', ko: '일본도(칼)', vi: 'kiếm Nhật', ne: 'जापानी तरबार', id: 'pedang Jepang' } },
        { jp: '{将軍|しょうぐん}', meaning: { en: 'shogun (military ruler)', zh: '将军（幕府首领）', ko: '쇼군(무사 정권의 우두머리)', vi: 'tướng quân (shogun)', ne: 'सोगुन (सैनिक शासक)', id: 'shogun (penguasa militer)' } },
        { jp: '{江戸時代|えどじだい}', meaning: { en: 'Edo period (1603–1868)', zh: '江户时代（1603–1868）', ko: '에도 시대(1603~1868)', vi: 'thời Edo (1603–1868)', ne: 'एदो काल (१६०३–१८६८)', id: 'zaman Edo (1603–1868)' } }
      ]
    },

    // ===================== 現代の文化 =====================
    {
      id: 'anime', category: 'modern', icon: '📺',
      image: 'images/culture/anime.webp',
      photo: { author: 'Phineyes', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Sotokanda,_Akihabara_Electric_Town_at_night_20231114.png', file: 'File:Sotokanda, Akihabara Electric Town at night 20231114.png', checkedAt: '2026-12-20' },
      title: 'アニメ・マンガ',
      description: [
        '{日本|にほん}のアニメとマンガは、{世界中|せかいじゅう}で{人気|にんき}があります。',
        '{子|こ}どもだけでなく、{大人|おとな}も{楽|たの}しみます。',
        '{日本|にほん}のマンガは、{右|みぎ}から{左|ひだり}へ{読|よ}みます。',
        'アニメに{出|で}てきた{場所|ばしょ}を{訪|おとず}れる「{聖地巡礼|せいちじゅんれい}」も{人気|にんき}です。'
      ],
      en: {
        en: 'Japanese anime and manga are popular worldwide with both children and adults. Manga is read from right to left, and visiting real places shown in anime is a popular hobby.',
        zh: '日本的动画和漫画在全世界都很受欢迎，不仅孩子，大人也喜欢。日本漫画是从右往左读的。去动画中出现的真实地点的“圣地巡礼”也很流行。',
        ko: '일본 애니메이션과 만화는 세계적으로 인기가 있으며, 아이뿐 아니라 어른도 즐깁니다. 일본 만화는 오른쪽에서 왼쪽으로 읽고, 애니메이션에 나온 장소를 찾아가는 성지 순례도 인기입니다.',
        vi: 'Anime và manga Nhật Bản được yêu thích trên toàn thế giới, cả trẻ em lẫn người lớn. Manga đọc từ phải sang trái, và việc đến thăm những địa điểm thật xuất hiện trong anime cũng rất phổ biến.',
        ne: 'जापानी एनिमे र मान्गा संसारभर बालबालिका र वयस्क दुवैमा लोकप्रिय छन्। मान्गा दायाँबाट बायाँ पढिन्छ, र एनिमेमा देखिएका वास्तविक ठाउँ घुम्न जानु पनि लोकप्रिय छ।',
        id: 'Anime dan manga Jepang populer di seluruh dunia, baik di kalangan anak-anak maupun orang dewasa. Manga dibaca dari kanan ke kiri, dan mengunjungi tempat nyata yang muncul di anime juga populer.'
      },
      expressions: [
        { jp: '{漫画|まんが}', meaning: { en: 'manga, comics', zh: '漫画', ko: '만화', vi: 'truyện tranh', ne: 'मान्गा (कमिक)', id: 'komik (manga)' } },
        { jp: '{声優|せいゆう}', meaning: { en: 'voice actor', zh: '声优（配音演员）', ko: '성우', vi: 'diễn viên lồng tiếng', ne: 'आवाज कलाकार', id: 'pengisi suara' } },
        { jp: '{聖地巡礼|せいちじゅんれい}', meaning: { en: 'visiting real places from anime', zh: '圣地巡礼（探访动画取景地）', ko: '성지 순례(작품 배경지 방문)', vi: 'đi thăm các địa điểm trong anime', ne: 'एनिमेमा देखिएका ठाउँ घुम्नु', id: 'mengunjungi lokasi dari anime' } },
        { jp: '{好|す}きなアニメは{何|なん}ですか。', meaning: { en: 'What anime do you like?', zh: '你喜欢什么动画？', ko: '좋아하는 애니메이션은 뭐예요?', vi: 'Bạn thích anime nào?', ne: 'तपाईंलाई कुन एनिमे मन पर्छ?', id: 'Anime apa yang kamu suka?' } }
      ]
    },
    {
      id: 'konbini', category: 'modern', icon: '🏪',
      image: 'images/culture/konbini.webp',
      photo: { author: 'Ocr7041r38', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Cvs_fresh.jpg', file: 'File:Cvs fresh.jpg', checkedAt: '2026-12-20' },
      title: 'コンビニ',
      description: [
        'コンビニは、24{時間|じかん}{開|あ}いている{店|みせ}が{多|おお}いです。',
        'お{弁当|べんとう}や{飲|の}み{物|もの}、{日用品|にちようひん}などを{売|う}っています。',
        '{公共料金|こうきょうりょうきん}を{払|はら}ったり、コピーをしたり、ATMでお{金|かね}を{下|お}ろしたりもできます。',
        '{荷物|にもつ}を{送|おく}ることもできます。'
      ],
      en: {
        en: 'Many convenience stores are open 24 hours. They sell bento, drinks and daily goods, and you can also pay bills, make copies, use ATMs and send packages.',
        zh: '很多便利店24小时营业，卖便当、饮料和日用品，还可以交水电费、复印、在ATM取钱、寄快递。',
        ko: '편의점은 24시간 여는 곳이 많고, 도시락·음료·생활용품을 팝니다. 공과금 납부, 복사, ATM 출금, 택배 발송도 할 수 있습니다.',
        vi: 'Nhiều cửa hàng tiện lợi mở cửa 24 giờ, bán cơm hộp, đồ uống và đồ dùng hằng ngày. Bạn còn có thể trả tiền điện nước, photocopy, rút tiền ATM và gửi hàng.',
        ne: 'धेरै सुविधा पसल २४ घण्टा खुला हुन्छन्, जहाँ बेन्तो, पेय र दैनिक सामान पाइन्छ। बिल तिर्न, फोटोकपी गर्न, ATM बाट पैसा झिक्न र पार्सल पठाउन पनि सकिन्छ।',
        id: 'Banyak minimarket buka 24 jam dan menjual bento, minuman, serta kebutuhan sehari-hari. Anda juga bisa membayar tagihan, memfotokopi, menarik uang di ATM, dan mengirim paket.'
      },
      expressions: [
        { jp: 'お{弁当|べんとう}', meaning: { en: 'boxed meal (bento)', zh: '便当', ko: '도시락', vi: 'cơm hộp (bento)', ne: 'बेन्तो (बाकसको खाना)', id: 'bento (nasi kotak)' } },
        { jp: '{温|あたた}めますか。', meaning: { en: 'Shall I heat it up?', zh: '需要加热吗？', ko: '데워 드릴까요?', vi: 'Có cần hâm nóng không ạ?', ne: 'तताइदिऊँ?', id: 'Mau dihangatkan?' } },
        { jp: 'レジ{袋|ぶくろ}', meaning: { en: 'plastic shopping bag', zh: '塑料购物袋', ko: '비닐봉투', vi: 'túi nilon', ne: 'प्लास्टिकको झोला', id: 'kantong plastik' } },
        { jp: '{袋|ふくろ}はいりません。', meaning: { en: "I don't need a bag.", zh: '不需要袋子。', ko: '봉투는 필요 없어요.', vi: 'Tôi không cần túi.', ne: 'झोला चाहिँदैन।', id: 'Saya tidak perlu kantong.' } }
      ]
    },
    {
      id: 'jihanki', category: 'modern', icon: '🥤',
      image: 'images/culture/jihanki.webp',
      photo: { author: 'the.Firebottle', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:%E4%BB%8A%E3%81%AA%E3%82%89%E6%8A%BD%E9%81%B8%E3%81%A7%E5%85%A8%E9%A1%8D%E3%82%AD%E3%83%A3%E3%83%83%E3%82%B7%E3%83%A5%E3%83%90%E3%83%83%E3%82%AF_(17447909236).jpg', file: 'File:今なら抽選で全額キャッシュバック (17447909236).jpg', checkedAt: '2026-12-20' },
      title: '{自動販売機|じどうはんばいき}',
      description: [
        '{日本|にほん}には、{自動販売機|じどうはんばいき}がとても{多|おお}いです。',
        '{町|まち}の{中|なか}や{駅|えき}、{山|やま}の{上|うえ}にもあります。',
        '{冬|ふゆ}は、{温|あたた}かい{飲|の}み{物|もの}も{買|か}えます。',
        'ICカードで{払|はら}える{機械|きかい}もあります。「{自販機|じはんき}」とも{言|い}います。'
      ],
      en: {
        en: 'Japan has a great many vending machines, on streets, at stations and even on mountains. In winter they also sell hot drinks, and some accept IC cards.',
        zh: '日本的自动售货机非常多，街上、车站甚至山上都有。冬天还能买到热饮，有的机器可以用IC卡付款。',
        ko: '일본에는 자동판매기가 매우 많아 길거리와 역, 산 위에도 있습니다. 겨울에는 따뜻한 음료도 살 수 있고, IC 카드로 결제할 수 있는 기계도 있습니다.',
        vi: 'Nhật Bản có rất nhiều máy bán hàng tự động, ở đường phố, nhà ga và cả trên núi. Mùa đông còn có đồ uống nóng, và một số máy nhận thanh toán bằng thẻ IC.',
        ne: 'जापानमा भेन्डिङ मेसिन (स्वचालित बिक्री मेसिन) धेरै छन्, सडक, स्टेसन र हिमालमा समेत। जाडोमा तातो पेय पनि पाइन्छ, र केही मेसिनमा IC कार्डले तिर्न सकिन्छ।',
        id: 'Jepang punya sangat banyak mesin penjual otomatis, di jalan, stasiun, bahkan di gunung. Di musim dingin ada juga minuman hangat, dan beberapa mesin menerima kartu IC.'
      },
      expressions: [
        { jp: '{自販機|じはんき}', meaning: { en: 'vending machine (short form)', zh: '自动售货机（简称）', ko: '자판기', vi: 'máy bán hàng tự động (gọi tắt)', ne: 'भेन्डिङ मेसिन (छोटो नाम)', id: 'mesin penjual otomatis (singkatan)' } },
        { jp: 'あったかい', meaning: { en: 'hot (drinks)', zh: '热的（饮料）', ko: '따뜻한(음료)', vi: 'nóng (đồ uống)', ne: 'तातो (पेय)', id: 'hangat (minuman)' } },
        { jp: 'つめたい', meaning: { en: 'cold (drinks)', zh: '冰的（饮料）', ko: '차가운(음료)', vi: 'lạnh (đồ uống)', ne: 'चिसो (पेय)', id: 'dingin (minuman)' } },
        { jp: '{売|う}り{切|き}れ', meaning: { en: 'sold out', zh: '售罄', ko: '품절', vi: 'hết hàng', ne: 'बिक्री सकियो', id: 'habis terjual' } }
      ]
    },
    {
      id: 'karaoke', category: 'modern', icon: '🎤',
      image: 'images/culture/karaoke.webp',
      photo: { author: '円周率３パーセント', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', source: 'https://commons.wikimedia.org/wiki/File:Naka_20210612-05.jpg', file: 'File:Naka 20210612-05.jpg', checkedAt: '2026-12-20' },
      title: 'カラオケ',
      description: [
        'カラオケは、{日本|にほん}で{生|う}まれた{遊|あそ}びです。',
        '{友|とも}だちや{会社|かいしゃ}の{人|ひと}と、{小|ちい}さな{部屋|へや}で{歌|うた}います。',
        '{時間|じかん}で{料金|りょうきん}を{払|はら}います。{飲|の}み{物|もの}や{食|た}べ{物|もの}も{注文|ちゅうもん}できます。',
        '{一人|ひとり}で{行|い}く「ヒトカラ」も{人気|にんき}です。'
      ],
      en: {
        en: 'Karaoke was born in Japan. People sing with friends or coworkers in small private rooms, pay by time, and can order food and drinks. Going alone is also popular.',
        zh: '卡拉OK起源于日本。人们和朋友或同事在小包间里唱歌，按时间付费，也可以点饮料和食物。一个人去唱的“一人卡拉OK”也很受欢迎。',
        ko: '가라오케(노래방)는 일본에서 생겨났습니다. 친구나 회사 사람들과 작은 방에서 노래하며, 시간 단위로 요금을 내고 음료와 음식도 주문할 수 있습니다. 혼자 가는 히토카라도 인기입니다.',
        vi: 'Karaoke ra đời ở Nhật Bản. Mọi người hát cùng bạn bè hoặc đồng nghiệp trong phòng riêng nhỏ, trả tiền theo giờ và có thể gọi đồ ăn uống. Đi hát một mình cũng rất phổ biến.',
        ne: 'कराओके जापानमा सुरु भएको मनोरञ्जन हो। साथी वा सहकर्मीसँग सानो कोठामा गीत गाइन्छ, समयअनुसार पैसा तिरिन्छ र खानेकुरा पनि अर्डर गर्न सकिन्छ। एक्लै जानु पनि लोकप्रिय छ।',
        id: 'Karaoke lahir di Jepang. Orang bernyanyi bersama teman atau rekan kerja di ruangan kecil, membayar per waktu, dan bisa memesan makanan serta minuman. Pergi sendirian juga populer.'
      },
      expressions: [
        { jp: '{歌|うた}を{歌|うた}う', meaning: { en: 'sing a song', zh: '唱歌', ko: '노래를 부르다', vi: 'hát', ne: 'गीत गाउनु', id: 'bernyanyi' } },
        { jp: '{延長|えんちょう}', meaning: { en: 'extension (of time)', zh: '延长时间', ko: '연장', vi: 'gia hạn thêm giờ', ne: 'समय थप्नु', id: 'perpanjangan waktu' } },
        { jp: '{一緒|いっしょ}に{歌|うた}いましょう。', meaning: { en: "Let's sing together.", zh: '一起唱吧。', ko: '같이 불러요.', vi: 'Cùng hát nhé.', ne: 'सँगै गाऔँ।', id: 'Ayo bernyanyi bersama.' } }
      ]
    }
  ]
});
