/**
 * 3D 日本観光の学習教材（カテゴリー：アニメの聖地）。状態：案（レビュー待ち）。担当：Claude 3
 * data/tourism.js のあとに読み込み、IJC.data.tourism に「アニメの聖地」のカテゴリーと観光地を足す。
 * 形は data/tourism.js のコメントと同じ。8 言語（ja, en, zh, ko, vi, ne, id, my）を直接書く
 * （ミャンマー語は i18n/my-data.js の自動の訳より、ここに書いた訳を使う）。
 *
 * 方針：
 * - 作品の絵・キャラクター・場面の画像・名前のロゴは使わない。作品名は「場所が知られている理由」の説明だけに使う。
 * - 聖地は人が住んでいる町。教材は「マナーを守って訪ねる」ことを中心にする（線路・車道・住宅への配慮）。
 * - 事実は公式サイト（江ノ島電鉄・神奈川県）で確認し、sources の id で出典をたどれるようにする。
 *   公式に書かれていないこと（市の警備・撮影場所の取り組みなど）は教材に書かない。
 * - 現在地（GPS）は使わない。ミッションはアプリ内の 3D / 2D ステージで完結する。
 * - 既存の id は保存データで使われる可能性があるので、公開後は変えないこと。
 */
(function () {
  const D = window.IJC && IJC.data && IJC.data.tourism;
  if (!D || !Array.isArray(D.spots)) return;
  /** 7 言語の意味 */
  const M = (en, zh, ko, vi, ne, id, my) => ({ en, zh, ko, vi, ne, id, my });
  /** 日本語 + 7 言語 */
  const T = (ja, en, zh, ko, vi, ne, id, my) => ({ ja, en, zh, ko, vi, ne, id, my });
  const CHECKED = '2026-12-27';

  if (!D.categories.some((c) => c.id === 'anime')) {
    D.categories.push({
      id: 'anime',
      name: T('アニメの{聖地|せいち}', 'Anime pilgrimage spots', '动漫圣地', '애니메이션 성지', 'Địa điểm hành hương anime', 'एनिमे तीर्थस्थल', 'Lokasi ziarah anime', 'အန်နီမေး သွားရောက်လည်ပတ်ရာ နေရာများ')
    });
  }

  D.sources.push(
    { id: 'enoden-history', title: '江ノ島電鉄 公式サイト「沿革｜企業情報」', url: 'https://www.enoden.co.jp/corporate/company/history/', checkedAt: CHECKED, note: '明治35年（1902）9月1日 藤沢〜片瀬（現江ノ島）間開業（日本で6番目の電気鉄道）' },
    { id: 'enoden-stations', title: '江ノ島電鉄 公式サイト「駅情報・時刻表｜電車」', url: 'https://www.enoden.co.jp/train/station/', checkedAt: CHECKED, note: '藤沢から鎌倉まで 15 駅（一覧の数を数えた。数はページに書かれていない）' },
    { id: 'enoden-kamakurakokomae', title: '江ノ島電鉄 公式サイト「鎌倉高校前｜駅情報・時刻表」', url: 'https://www.enoden.co.jp/train/station/kamakurakokomae/', checkedAt: CHECKED, note: '駅番号 EN08、鎌倉市腰越、無人駅' },
    { id: 'enoden-please', title: '江ノ島電鉄 公式サイト「江ノ電からのお願い｜電車」', url: 'https://www.enoden.co.jp/train/please/', checkedAt: CHECKED, note: '「線路内への立ち入りはおやめください。」「沿線の線路沿いでの撮影は、他のお客様や近隣の方のご迷惑とならないようお願いします。」「他のお客様や近隣の方が写りこむ場合は、撮影をご遠慮ください。」' },
    { id: 'pref-enoden', title: '神奈川県ホームページ「開業120周年江ノ電を探る」', url: 'https://www.pref.kanagawa.jp/docs/d2t/kanko/syokuingasyoukai/enoden.html', checkedAt: CHECKED, note: '「運行区間は藤沢から鎌倉間の約10キロ」' },
    { id: 'kanaloco-crossing', title: '神奈川新聞（カナロコ）「鎌倉高校前駅踏切 警備員増強も アニメ聖地で観光客殺到」', url: 'https://www.kanaloco.jp/news/government/article-988191.html', checkedAt: CHECKED, note: '報道（公式の情報ではない）。2026-12-27 は本文を開けず（HTTP 307）、検索結果の見出しだけ確認。教材では「アニメの聖地として観光客が多く訪れる踏切」という説明だけに使う' }
  );

  D.spots.push({
    id: 'kamakura-koko-mae', category: 'anime', icon: '🚃', jlpt: 'N4', difficulty: 2, status: 'draft',
    title: '{鎌倉高校前|かまくらこうこうまえ}',
    subtitle: M('Kamakura-Koko-mae (Enoden line)', '镰仓高校前（江之电）', '가마쿠라코코마에(에노덴)', 'Kamakura-Koko-mae (tuyến Enoden)', 'कामाकुरा-कोको-माए (एनोदेन लाइन)', 'Kamakura-Koko-mae (jalur Enoden)', 'ကာမာကူရာ-ကိုးကိုး-မာအဲ (အဲနိုဒဲန် ရထားလိုင်း)'),
    area: T('{神奈川県|かながわけん}{鎌倉市|かまくらし}', 'Kamakura City, Kanagawa Prefecture', '神奈川县镰仓市', '가나가와현 가마쿠라시', 'Thành phố Kamakura, tỉnh Kanagawa', 'कानागावा प्रिफेक्चर, कामाकुरा सहर', 'Kota Kamakura, Prefektur Kanagawa', 'ခါနာဂါဝါ ခရိုင်၊ ကာမာကူရာ မြို့'),
    summary: T(
      '{江ノ電|えのでん}の{鎌倉高校前駅|かまくらこうこうまええき}は、{海|うみ}のすぐ{近|ちか}くにある{駅|えき}です。{駅|えき}の{近|ちか}くの{踏切|ふみきり}は、{人気|にんき}のアニメに{出|で}てくる{場所|ばしょ}に{似|に}ていると{言|い}われ、{写真|しゃしん}を{撮|と}りに{来|く}る{人|ひと}がたくさんいます。{人|ひと}が{住|す}んでいる{町|まち}なので、マナーを{守|まも}って{歩|ある}きましょう。',
      'Kamakura-Koko-mae Station on the Enoden line is right by the sea. The railway crossing near the station is said to look like a place in a popular anime, and many people come to take photos. People live in this town, so walk around with good manners.',
      '江之电的镰仓高校前站就在海边。车站附近的道口据说很像一部人气动漫中的场景，很多人来这里拍照。这里是有居民生活的街区，请遵守礼仪参观。',
      '에노덴의 가마쿠라코코마에역은 바다 바로 옆에 있는 역입니다. 역 근처의 건널목은 인기 애니메이션에 나오는 장소와 닮았다고 하여, 사진을 찍으러 오는 사람이 많습니다. 사람이 사는 마을이니 매너를 지키며 걸어요.',
      'Ga Kamakura-Koko-mae của tuyến Enoden nằm ngay sát biển. Đường ngang gần ga được cho là giống một cảnh trong bộ anime nổi tiếng, nên có rất nhiều người đến chụp ảnh. Đây là khu phố có người sinh sống, hãy giữ phép lịch sự khi đi dạo.',
      'एनोदेनको कामाकुरा-कोको-माए स्टेसन समुद्रको एकदम नजिक छ। स्टेसन नजिकको रेल क्रसिङ एउटा लोकप्रिय एनिमेमा देखिने ठाउँजस्तै छ भनिन्छ, त्यसैले धेरै मानिस फोटो खिच्न आउँछन्। यहाँ मानिसहरू बस्ने सहर भएकाले शिष्टाचार पालना गरेर घुम्नुहोस्।',
      'Stasiun Kamakura-Koko-mae di jalur Enoden berada tepat di dekat laut. Perlintasan kereta di dekat stasiun disebut mirip dengan tempat dalam anime populer, sehingga banyak orang datang untuk berfoto. Kota ini dihuni warga, jadi berjalan-jalanlah dengan sopan.',
      'အဲနိုဒဲန်ရဲ့ ကာမာကူရာ-ကိုးကိုး-မာအဲ ဘူတာဟာ ပင်လယ်နဲ့ အရမ်းနီးတဲ့ ဘူတာ ဖြစ်ပါတယ်။ ဘူတာအနီးက ရထားလမ်းကူးဟာ လူကြိုက်များတဲ့ အန်နီမေးထဲက နေရာနဲ့ တူတယ်လို့ ပြောကြပြီး ဓာတ်ပုံရိုက်ဖို့ လူအများကြီး လာကြပါတယ်။ လူတွေ နေထိုင်တဲ့ မြို့ဖြစ်လို့ ယဉ်ကျေးမှုကို စောင့်ထိန်းပြီး လမ်းလျှောက်ပါ။'
    ),

    checkpoints: [
      {
        id: 'station', name: '{鎌倉高校前駅|かまくらこうこうまええき}',
        note: T('{海|うみ}の{近|ちか}くにある{江ノ電|えのでん}の{駅|えき}です。{駅員|えきいん}がいない{無人駅|むじんえき}です。', 'An Enoden station near the sea. It is an unstaffed station with no station staff.', '靠近大海的江之电车站。这是没有站务员的无人车站。', '바다 근처에 있는 에노덴의 역입니다. 역무원이 없는 무인역입니다.', 'Một ga của tuyến Enoden gần biển. Đây là ga không người, không có nhân viên nhà ga.', 'समुद्र नजिकको एनोदेनको स्टेसन। यहाँ स्टेसनका कर्मचारी नहुने स्टेसन (मुजिन-एकी) हो।', 'Stasiun Enoden di dekat laut. Ini stasiun tanpa petugas.', 'ပင်လယ်အနီးက အဲနိုဒဲန် ဘူတာပါ။ ဘူတာဝန်ထမ်း မရှိတဲ့ ဘူတာ (မုဂျင်းအဲကိ) ဖြစ်ပါတယ်။'),
        sources: ['enoden-kamakurakokomae']
      },
      {
        id: 'crossing', name: '{踏切|ふみきり}',
        note: T('アニメに{出|で}てくる{場所|ばしょ}に{似|に}ていると{言|い}われる{踏切|ふみきり}です。{車道|しゃどう}や{線路|せんろ}に{出|で}ないで、{写真|しゃしん}を{撮|と}りましょう。', 'A railway crossing said to look like a place in an anime. Take photos without stepping onto the road or the tracks.', '据说很像动漫中某个场景的道口。拍照时不要走到车道或铁轨上。', '애니메이션에 나오는 장소와 닮았다는 건널목입니다. 차도나 선로에 나가지 말고 사진을 찍어요.', 'Đường ngang được cho là giống một cảnh trong anime. Hãy chụp ảnh mà không bước ra lòng đường hay đường ray.', 'एनिमेमा देखिने ठाउँजस्तै भनिने रेल क्रसिङ। सडक वा रेलमार्गमा नगई फोटो खिच्नुहोस्।', 'Perlintasan kereta yang disebut mirip tempat dalam anime. Berfotolah tanpa turun ke jalan raya atau rel.', 'အန်နီမေးထဲက နေရာနဲ့ တူတယ်လို့ ပြောကြတဲ့ ရထားလမ်းကူးပါ။ ကားလမ်း ဒါမှမဟုတ် ရထားလမ်းပေါ် မထွက်ဘဲ ဓာတ်ပုံရိုက်ပါ။'),
        sources: ['kanaloco-crossing', 'enoden-please']
      },
      {
        id: 'slope', name: '{坂道|さかみち}',
        note: T('{踏切|ふみきり}から{山|やま}のほうへ{上|のぼ}る{坂道|さかみち}です。まわりは{人|ひと}が{住|す}んでいる{住宅街|じゅうたくがい}なので、{静|しず}かに{歩|ある}きましょう。', 'A slope that climbs from the crossing toward the hills. It is a residential area where people live, so walk quietly.', '从道口向山上延伸的坡道。周围是有居民的住宅区，请安静地走。', '건널목에서 산 쪽으로 올라가는 비탈길입니다. 주변은 사람이 사는 주택가이니 조용히 걸어요.', 'Con dốc đi lên từ đường ngang về phía đồi. Xung quanh là khu dân cư, hãy đi lại nhẹ nhàng, yên lặng.', 'रेल क्रसिङबाट पहाडतिर उक्लिने उकालो बाटो। वरिपरि मानिस बस्ने आवासीय क्षेत्र भएकाले चुपचाप हिँड्नुहोस्।', 'Jalan menanjak dari perlintasan ke arah bukit. Sekitarnya adalah permukiman warga, jadi berjalanlah dengan tenang.', 'ရထားလမ်းကူးကနေ တောင်ဘက်ကို တက်သွားတဲ့ ကုန်းဆင်းလမ်းပါ။ ပတ်ဝန်းကျင်က လူနေရပ်ကွက် ဖြစ်လို့ တိတ်တိတ်လေး လမ်းလျှောက်ပါ။'),
        sources: []
      },
      {
        id: 'beach', name: '{海岸|かいがん}',
        note: T('{道路|どうろ}を{横断歩道|おうだんほどう}で{渡|わた}り、{階段|かいだん}を{下|お}りると{砂浜|すなはま}です。', 'Cross the road at the crosswalk and go down the stairs to reach the sandy beach.', '走人行横道过马路，下楼梯就是沙滩。', '도로를 횡단보도로 건너 계단을 내려가면 모래사장입니다.', 'Băng qua đường ở vạch sang đường rồi đi xuống cầu thang là tới bãi cát.', 'जेब्रा क्रसिङबाट सडक पार गरेर भर्‍याङ झरेपछि बालुवाको किनार आउँछ।', 'Seberangi jalan di zebra cross, lalu turuni tangga untuk sampai di pantai berpasir.', 'လူကူးမျဉ်းကြားကနေ လမ်းကို ဖြတ်ကူးပြီး လှေကားဆင်းရင် သဲသောင်ပြင် ရောက်ပါတယ်။'),
        sources: []
      }
    ],

    culture: [
      {
        id: 'enoden', title: '{海|うみ}のそばを{走|はし}る{江ノ電|えのでん}',
        text: T(
          '{江ノ電|えのでん}（{江ノ島電鉄|えのしまでんてつ}）は、{藤沢|ふじさわ}と{鎌倉|かまくら}の{間|あいだ}、{約|やく}10キロを{走|はし}る{電車|でんしゃ}です。{駅|えき}は15あります。1902{年|ねん}に、{藤沢|ふじさわ}から{片瀬|かたせ}（{今|いま}の{江ノ島|えのしま}）までの{間|あいだ}で{走|はし}り{始|はじ}めました。',
          'The Enoden (Enoshima Electric Railway) runs about 10 km between Fujisawa and Kamakura. It has 15 stations. It began running in 1902 between Fujisawa and Katase (today\'s Enoshima).',
          '江之电（江之岛电铁）是在藤泽和镰仓之间行驶约10公里的电车，共有15个车站。1902年在藤泽到片濑（现在的江之岛）之间开始运行。',
          '에노덴(에노시마 전철)은 후지사와와 가마쿠라 사이 약 10km를 달리는 전철입니다. 역은 15개 있습니다. 1902년에 후지사와에서 가타세(지금의 에노시마)까지 달리기 시작했습니다.',
          'Enoden (Đường sắt điện Enoshima) chạy khoảng 10 km giữa Fujisawa và Kamakura, có 15 ga. Tàu bắt đầu chạy vào năm 1902 trên đoạn từ Fujisawa đến Katase (nay là Enoshima).',
          'एनोदेन (एनोसिमा इलेक्ट्रिक रेलवे) फुजिसावा र कामाकुराबीच करिब १० किलोमिटर चल्ने रेल हो। यसका १५ वटा स्टेसन छन्। सन् १९०२ मा फुजिसावादेखि कातासे (अहिलेको एनोसिमा) सम्म चल्न सुरु भएको थियो।',
          'Enoden (Kereta Listrik Enoshima) berjalan sekitar 10 km antara Fujisawa dan Kamakura, dengan 15 stasiun. Kereta ini mulai beroperasi pada tahun 1902 antara Fujisawa dan Katase (sekarang Enoshima).',
          'အဲနိုဒဲန် (အဲနိုရှီးမား လျှပ်စစ်ရထား) ဟာ ဖူဂျီဆာဝါနဲ့ ကာမာကူရာကြား ကီလိုမီတာ ၁၀ လောက် ပြေးတဲ့ ရထားပါ။ ဘူတာ ၁၅ ခု ရှိပါတယ်။ ၁၉၀၂ ခုနှစ်မှာ ဖူဂျီဆာဝါကနေ ခါတာဆေး (အခု အဲနိုရှီးမား) အထိ စတင် ပြေးဆွဲခဲ့ပါတယ်။'
        ),
        sources: ['pref-enoden', 'enoden-stations', 'enoden-history']
      },
      {
        id: 'fumikiri', title: '{踏切|ふみきり}の{渡|わた}り{方|かた}',
        text: T(
          '{踏切|ふみきり}の{警報機|けいほうき}が「カンカン」と{鳴|な}り、{遮断機|しゃだんき}が{下|お}り{始|はじ}めたら、{踏切|ふみきり}に{入|はい}ってはいけません。{電車|でんしゃ}はすぐには{止|と}まれません。{踏切|ふみきり}の{中|なか}で{立|た}ち{止|ど}まらないで、{渡|わた}り{終|お}わってから{写真|しゃしん}を{撮|と}りましょう。{線路|せんろ}の{中|なか}には{入|はい}りません。',
          'When the crossing alarm starts ringing "kan-kan" and the gates begin to come down, do not enter the crossing. A train cannot stop right away. Do not stop inside the crossing; take photos after you have crossed. Never walk onto the tracks.',
          '道口的警报器"当当"地响起、栏杆开始放下时，不能进入道口。电车无法马上停下。不要在道口里停留，过完道口后再拍照。不要进入铁轨内。',
          '건널목의 경보기가 "땡땡" 울리고 차단기가 내려오기 시작하면 건널목에 들어가면 안 됩니다. 전철은 바로 멈출 수 없습니다. 건널목 안에서 멈춰 서지 말고, 다 건넌 뒤에 사진을 찍어요. 선로 안에는 들어가지 않습니다.',
          'Khi chuông báo ở đường ngang kêu "keng keng" và thanh chắn bắt đầu hạ xuống, không được đi vào đường ngang. Tàu không thể dừng ngay. Đừng dừng lại giữa đường ngang, hãy chụp ảnh sau khi đã qua hết. Không đi vào trong đường ray.',
          'रेल क्रसिङको घण्टी "कान-कान" बज्न थालेपछि र बार झर्न थालेपछि क्रसिङभित्र पस्नु हुँदैन। रेल तुरुन्तै रोकिन सक्दैन। क्रसिङभित्र नरोकिनुहोस्, पार गरिसकेपछि मात्र फोटो खिच्नुहोस्। रेलमार्गभित्र नपस्नुहोस्।',
          'Saat alarm perlintasan berbunyi "teng-teng" dan palang mulai turun, jangan masuk ke perlintasan. Kereta tidak bisa langsung berhenti. Jangan berhenti di tengah perlintasan; berfotolah setelah selesai menyeberang. Jangan masuk ke area rel.',
          'ရထားလမ်းကူးရဲ့ သတိပေးခေါင်းလောင်း "ကန်ကန်" မြည်ပြီး တံခါးတန်း ဆင်းလာရင် လမ်းကူးထဲ မဝင်ရပါ။ ရထားဟာ ချက်ချင်း မရပ်နိုင်ပါဘူး။ လမ်းကူးထဲမှာ မရပ်ပါနဲ့၊ ဖြတ်ကူးပြီးမှ ဓာတ်ပုံရိုက်ပါ။ ရထားလမ်းထဲ မဝင်ပါနဲ့။'
        ),
        sources: ['enoden-please']
      },
      {
        id: 'seichi', title: '「{聖地巡礼|せいちじゅんれい}」とマナー',
        text: T(
          'アニメやドラマに{出|で}てきた{場所|ばしょ}を{訪|たず}ねることを「{聖地巡礼|せいちじゅんれい}」と{言|い}います。でも、そこはふつうの{町|まち}で、{住|す}んでいる{人|ひと}の{毎日|まいにち}の{生活|せいかつ}があります。{江ノ電|えのでん}は、{線路|せんろ}に{入|はい}らないこと、{近|ちか}くの{人|ひと}の{迷惑|めいわく}にならないように{撮影|さつえい}すること、ほかの{人|ひと}や{近|ちか}くの{人|ひと}が{写|うつ}るときは{撮影|さつえい}をやめることをお{願|ねが}いしています。',
          'Visiting places that appeared in anime or dramas is called "seichi junrei" (pilgrimage). But these are ordinary towns where people live their daily lives. Enoden asks visitors not to enter the tracks, to take photos without bothering people nearby, and not to take photos when other people or neighbors would be in them.',
          '探访动漫或电视剧中出现的地方叫做"圣地巡礼"。但那里是普通的街区，有居民的日常生活。江之电请求大家：不要进入铁轨；拍照时不要给附近的人添麻烦；会拍到其他人或附近居民时不要拍。',
          '애니메이션이나 드라마에 나온 장소를 찾아가는 것을 "성지순례"라고 합니다. 하지만 그곳은 평범한 마을이고, 사는 사람들의 일상이 있습니다. 에노덴은 선로에 들어가지 말 것, 근처 사람들에게 폐가 되지 않게 촬영할 것, 다른 사람이나 근처 주민이 찍힐 때는 촬영을 삼갈 것을 부탁하고 있습니다.',
          'Việc đến thăm những nơi xuất hiện trong anime hay phim truyền hình được gọi là "hành hương thánh địa" (seichi junrei). Nhưng đó là những khu phố bình thường, có cuộc sống hằng ngày của người dân. Enoden đề nghị du khách không đi vào đường ray, chụp ảnh sao cho không làm phiền người xung quanh, và không chụp khi có người khác hoặc cư dân gần đó lọt vào ảnh.',
          'एनिमे वा नाटकमा देखिएका ठाउँ घुम्न जानुलाई "सेइचि जुनरेइ" (तीर्थयात्रा) भनिन्छ। तर ती साधारण सहर हुन्, जहाँ मानिसहरूको दैनिक जीवन चल्छ। एनोदेनले रेलमार्गभित्र नपस्न, नजिकका मानिसलाई असुविधा नहुने गरी फोटो खिच्न, र अरू मानिस वा छिमेकी फोटोमा पर्ने भए फोटो नखिच्न अनुरोध गरेको छ।',
          'Mengunjungi tempat yang muncul dalam anime atau drama disebut "seichi junrei" (ziarah). Namun tempat itu adalah kota biasa tempat warga menjalani kehidupan sehari-hari. Enoden meminta pengunjung untuk tidak masuk ke rel, berfoto tanpa mengganggu orang di sekitar, dan tidak memotret jika orang lain atau warga sekitar ikut terfoto.',
          'အန်နီမေး ဒါမှမဟုတ် ဒရာမာထဲမှာ ပါခဲ့တဲ့ နေရာတွေကို သွားလည်တာကို "ဆေးချိ ဂျွန်ရေး" (သွားရောက်ဖူးမြော်ခြင်း) လို့ ခေါ်ပါတယ်။ ဒါပေမဲ့ အဲဒီနေရာတွေဟာ သာမန်မြို့တွေဖြစ်ပြီး နေထိုင်သူတွေရဲ့ နေ့စဉ်ဘဝ ရှိပါတယ်။ အဲနိုဒဲန်က ရထားလမ်းထဲ မဝင်ဖို့၊ အနီးက လူတွေကို အနှောင့်အယှက် မဖြစ်အောင် ဓာတ်ပုံရိုက်ဖို့၊ တခြားလူ ဒါမှမဟုတ် အိမ်နီးချင်းတွေ ပုံထဲပါမယ်ဆိုရင် မရိုက်ဖို့ မေတ္တာရပ်ခံထားပါတယ်။'
        ),
        sources: ['enoden-please']
      },
      {
        id: 'mujin', title: '{無人駅|むじんえき}',
        text: T(
          '{駅員|えきいん}がいない{駅|えき}を「{無人駅|むじんえき}」と{言|い}います。{鎌倉高校前駅|かまくらこうこうまええき}も{無人駅|むじんえき}です。{電車|でんしゃ}の{行|い}き{先|さき}がわからないときは、ホームにいる{人|ひと}に{聞|き}いてみましょう。',
          'A station with no staff is called a "mujin-eki" (unstaffed station). Kamakura-Koko-mae Station is also unstaffed. If you are not sure where a train is going, try asking someone on the platform.',
          '没有站务员的车站叫做"无人站"。镰仓高校前站也是无人站。不知道电车开往哪里时，可以问问站台上的人。',
          '역무원이 없는 역을 "무인역"이라고 합니다. 가마쿠라코코마에역도 무인역입니다. 전철의 행선지를 모를 때는 승강장에 있는 사람에게 물어봐요.',
          'Ga không có nhân viên được gọi là "mujin-eki" (ga không người). Ga Kamakura-Koko-mae cũng là ga không người. Khi không biết tàu đi đâu, hãy thử hỏi người đang ở trên sân ga.',
          'कर्मचारी नभएको स्टेसनलाई "मुजिन-एकी" भनिन्छ। कामाकुरा-कोको-माए स्टेसन पनि मुजिन-एकी हो। रेल कहाँ जाने हो थाहा नभए प्लेटफर्ममा भएका मानिसलाई सोध्नुहोस्।',
          'Stasiun tanpa petugas disebut "mujin-eki". Stasiun Kamakura-Koko-mae juga stasiun tanpa petugas. Kalau tidak tahu tujuan kereta, cobalah bertanya kepada orang di peron.',
          'ဝန်ထမ်းမရှိတဲ့ ဘူတာကို "မုဂျင်းအဲကိ" လို့ ခေါ်ပါတယ်။ ကာမာကူရာ-ကိုးကိုး-မာအဲ ဘူတာလည်း မုဂျင်းအဲကိ ဖြစ်ပါတယ်။ ရထား ဘယ်ကို သွားမလဲ မသိရင် ပလက်ဖောင်းပေါ်က လူကို မေးကြည့်ပါ။'
        ),
        sources: ['enoden-kamakurakokomae']
      }
    ],

    vocab: [
      { id: 'fumikiri', jp: '{踏切|ふみきり}', jlpt: '-', meaning: M('railway crossing', '道口', '건널목', 'đường ngang (đường sắt)', 'रेल क्रसिङ', 'perlintasan kereta', 'ရထားလမ်းကူး') },
      { id: 'densha', jp: '{電車|でんしゃ}', jlpt: 'N5', meaning: M('train', '电车', '전철', 'tàu điện', 'रेल', 'kereta listrik', 'ရထား') },
      { id: 'eki', jp: '{駅|えき}', jlpt: 'N5', meaning: M('station', '车站', '역', 'nhà ga', 'स्टेसन', 'stasiun', 'ဘူတာ') },
      { id: 'saka', jp: '{坂|さか}', jlpt: '-', meaning: M('slope, hill', '坡', '비탈길', 'con dốc', 'उकालो', 'tanjakan', 'ကုန်းစောင်း') },
      { id: 'umi', jp: '{海|うみ}', jlpt: 'N5', meaning: M('sea', '海', '바다', 'biển', 'समुद्र', 'laut', 'ပင်လယ်') },
      { id: 'senro', jp: '{線路|せんろ}', jlpt: '-', meaning: M('railway tracks', '铁轨', '선로', 'đường ray', 'रेलमार्ग', 'rel kereta', 'ရထားသံလမ်း') },
      { id: 'wataru', jp: '{渡|わた}る', jlpt: 'N4', meaning: M('to cross (a road, a bridge)', '过（马路、桥）', '건너다', 'băng qua, đi qua', 'पार गर्नु', 'menyeberang', 'ဖြတ်ကူးသည်') },
      { id: 'tomaru', jp: '{止|と}まる', jlpt: 'N4', meaning: M('to stop', '停', '멈추다', 'dừng lại', 'रोकिनु', 'berhenti', 'ရပ်သည်') },
      { id: 'matsu', jp: '{待|ま}つ', jlpt: 'N5', meaning: M('to wait', '等', '기다리다', 'chờ đợi', 'पर्खनु', 'menunggu', 'စောင့်သည်') },
      { id: 'abunai', jp: '{危|あぶ}ない', jlpt: 'N4', meaning: M('dangerous', '危险', '위험하다', 'nguy hiểm', 'खतरनाक', 'berbahaya', 'အန္တရာယ်ရှိသော') },
      { id: 'shashin', jp: '{写真|しゃしん}', jlpt: 'N5', meaning: M('photo', '照片', '사진', 'bức ảnh', 'फोटो', 'foto', 'ဓာတ်ပုံ') },
      { id: 'toru', jp: '{撮|と}る', jlpt: 'N4', meaning: M('to take (a photo)', '拍（照）', '(사진을) 찍다', 'chụp (ảnh)', '(फोटो) खिच्नु', 'memotret, mengambil (foto)', '(ဓာတ်ပုံ) ရိုက်သည်') },
      { id: 'jutakugai', jp: '{住宅街|じゅうたくがい}', jlpt: '-', meaning: M('residential area', '住宅区', '주택가', 'khu dân cư', 'आवासीय क्षेत्र', 'permukiman', 'လူနေရပ်ကွက်') },
      { id: 'seichi', jp: '{聖地|せいち}', jlpt: '-', meaning: M('sacred place; (fans) a place from a story', '圣地；（粉丝）作品中的地点', '성지; (팬) 작품 속 장소', 'thánh địa; (người hâm mộ) nơi xuất hiện trong tác phẩm', 'पवित्र स्थल; (फ्यान) कथामा देखिएको ठाउँ', 'tempat suci; (penggemar) lokasi dalam cerita', 'သန့်ရှင်းရာနေရာ၊ (ပရိသတ်) ဇာတ်လမ်းထဲက နေရာ') },
      { id: 'kaigan', jp: '{海岸|かいがん}', jlpt: '-', meaning: M('coast, seashore', '海岸', '해안', 'bờ biển', 'समुद्री किनार', 'pantai', 'ကမ်းခြေ') }
    ],

    conversations: [
      {
        id: 'kk-direction', place: 'kamakura-koko-mae', checkpoint: 'station', icon: '🚃',
        title: 'この{電車|でんしゃ}は{鎌倉|かまくら}に{行|い}きますか',
        subtitle: M('Does this train go to Kamakura?', '这趟电车去镰仓吗？', '이 전철은 가마쿠라에 가요?', 'Tàu này có đi Kamakura không?', 'यो रेल कामाकुरा जान्छ?', 'Apakah kereta ini ke Kamakura?', 'ဒီရထား ကာမာကူရာကို သွားလား။'),
        partner: 'ホームの{人|ひと}',
        steps: [
          {
            situation: '{電車|でんしゃ}が{来|き}ました。{鎌倉|かまくら}へ{行|い}きたいです。{駅員|えきいん}はいないので、ホームの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、この{電車|でんしゃ}は{鎌倉|かまくら}に{行|い}きますか。', ok: true, hint: '「〜に{行|い}きますか」で{行|い}き{先|さき}を{聞|き}きます。' },
              { text: 'この{電車|でんしゃ}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' },
              { text: '{鎌倉|かまくら}です。', hint: '{質問|しつもん}の{形|かたち}にしましょう。' }
            ]
          },
          {
            line: 'いいえ、これは{藤沢|ふじさわ}へ{行|い}く{電車|でんしゃ}です。{鎌倉|かまくら}へ{行|い}く{電車|でんしゃ}は、{次|つぎ}に{来|き}ますよ。', en: 'No, this train goes to Fujisawa. The train to Kamakura comes next.',
            zh: '不，这是开往藤泽的电车。去镰仓的电车下一趟就来。', ko: '아니요, 이건 후지사와로 가는 전철이에요. 가마쿠라로 가는 전철은 다음에 와요.', vi: 'Không, tàu này đi Fujisawa. Tàu đi Kamakura sẽ đến chuyến sau đấy.',
            ne: 'होइन, यो फुजिसावा जाने रेल हो। कामाकुरा जाने रेल अर्को आउँछ।', id: 'Bukan, kereta ini ke Fujisawa. Kereta ke Kamakura datang berikutnya.', my: 'မဟုတ်ပါဘူး၊ ဒါ ဖူဂျီဆာဝါကို သွားတဲ့ ရထားပါ။ ကာမာကူရာကို သွားတဲ့ ရထားက နောက်တစ်စီး လာပါလိမ့်မယ်။',
            choices: [
              { text: 'わかりました。{次|つぎ}の{電車|でんしゃ}を{待|ま}ちます。', ok: true },
              { text: 'じゃあ、この{電車|でんしゃ}に{乗|の}ります。', hint: 'この{電車|でんしゃ}は{藤沢|ふじさわ}へ{行|い}きます。' },
              { text: '{藤沢|ふじさわ}はどこですか。', hint: '「{次|つぎ}に{来|き}ます」と{言|い}っていました。{待|ま}つことを{伝|つた}えましょう。' }
            ]
          }
        ]
      },
      {
        id: 'kk-crossing', place: 'kamakura-koko-mae', checkpoint: 'crossing', icon: '🚧',
        title: 'ここで{写真|しゃしん}を{撮|と}ってもいいですか',
        subtitle: M('May I take a photo here?', '可以在这里拍照吗？', '여기서 사진을 찍어도 돼요?', 'Tôi chụp ảnh ở đây được không?', 'यहाँ फोटो खिच्न मिल्छ?', 'Boleh saya berfoto di sini?', 'ဒီမှာ ဓာတ်ပုံရိုက်လို့ ရလား။'),
        partner: '{近|ちか}くの{人|ひと}',
        steps: [
          {
            situation: '{踏切|ふみきり}の{前|まえ}にいます。{写真|しゃしん}を{撮|と}りたいです。{近|ちか}くの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、ここで{写真|しゃしん}を{撮|と}ってもいいですか。', ok: true, hint: '「〜てもいいですか」で、してもいいかを{聞|き}きます。' },
              { text: '{写真|しゃしん}を{撮|と}ってください。', hint: 'これは{頼|たの}む{言|い}い{方|かた}です。{撮|と}ってもいいかを{聞|き}きましょう。' },
              { text: '{写真|しゃしん}はどこですか。', hint: '{場所|ばしょ}ではなく、{撮|と}ってもいいかを{聞|き}きましょう。' }
            ]
          },
          {
            line: '{車道|しゃどう}に{出|で}なければ、いいですよ。あ、{警報機|けいほうき}が{鳴|な}っていますね。{電車|でんしゃ}が{来|き}ますから、{踏切|ふみきり}に{入|はい}らないでくださいね。', en: 'It is fine if you do not step onto the road. Oh, the alarm is ringing. A train is coming, so please do not go into the crossing.',
            zh: '只要不走到车道上就可以。啊，警报器响了。电车要来了，请不要进入道口。', ko: '차도에 나가지 않으면 괜찮아요. 아, 경보기가 울리네요. 전철이 오니까 건널목에 들어가지 마세요.', vi: 'Nếu không bước ra lòng đường thì được. À, chuông báo đang kêu kìa. Tàu sắp đến, nên đừng đi vào đường ngang nhé.',
            ne: 'सडकमा ननिस्किए हुन्छ। ए, घण्टी बजिरहेको छ। रेल आउँदैछ, त्यसैले क्रसिङभित्र नपस्नुहोला।', id: 'Boleh, asal tidak turun ke jalan raya. Oh, alarmnya berbunyi. Kereta akan datang, jadi jangan masuk ke perlintasan, ya.', my: 'ကားလမ်းပေါ် မထွက်ရင် ရပါတယ်။ အော်၊ သတိပေးခေါင်းလောင်း မြည်နေပြီ။ ရထား လာတော့မှာမို့ လမ်းကူးထဲ မဝင်ပါနဲ့နော်။',
            choices: [
              { text: 'はい、ここで{待|ま}ちます。', ok: true },
              { text: '{急|いそ}いで{渡|わた}ります。', hint: '{警報機|けいほうき}が{鳴|な}ったら、{踏切|ふみきり}に{入|はい}りません。' },
              { text: '{線路|せんろ}の{中|なか}で{撮|と}ります。', hint: '{線路|せんろ}の{中|なか}には{入|はい}りません。とても{危|あぶ}ないです。' }
            ]
          }
        ]
      },
      {
        id: 'kk-photo', place: 'kamakura-koko-mae', checkpoint: 'beach', icon: '📷',
        title: '{写真|しゃしん}を{撮|と}っていただけませんか',
        subtitle: M('Could you take a photo for me?', '能帮我拍张照吗？', '사진을 찍어 주시겠어요?', 'Anh/chị chụp ảnh giúp tôi được không?', 'मेरो फोटो खिचिदिनुहुन्छ?', 'Bisakah Anda memotret saya?', 'ကျွန်တော့်/ကျွန်မ ဓာတ်ပုံ ရိုက်ပေးနိုင်မလား။'),
        partner: '{浜|はま}にいる{人|ひと}',
        steps: [
          {
            situation: '{砂浜|すなはま}にいます。{海|うみ}と{一緒|いっしょ}に{自分|じぶん}の{写真|しゃしん}を{撮|と}ってほしいです。',
            choices: [
              { text: 'すみません、{写真|しゃしん}を{撮|と}っていただけませんか。', ok: true, hint: '「〜ていただけませんか」は、ていねいに{頼|たの}む{言|い}い{方|かた}です。' },
              { text: '{写真|しゃしん}を{撮|と}ってもいいですか。', hint: 'これは「{自分|じぶん}が{撮|と}ってもいいか」を{聞|き}く{言葉|ことば}です。' },
              { text: '{写真|しゃしん}が{好|す}きです。', hint: '{頼|たの}む{言葉|ことば}にしましょう。' }
            ]
          },
          {
            line: 'いいですよ。{海|うみ}が{入|はい}るように{撮|と}りましょうか。', en: 'Sure. Shall I take it so that the sea is in the picture?',
            zh: '好啊。我把大海也拍进去吧？', ko: '좋아요. 바다가 나오게 찍을까요?', vi: 'Được thôi. Tôi chụp sao cho có cả biển nhé?',
            ne: 'हुन्छ। समुद्र पनि देखिने गरी खिचूँ?', id: 'Boleh. Mau saya foto supaya lautnya ikut terlihat?', my: 'ရပါတယ်။ ပင်လယ်ပါအောင် ရိုက်ပေးရမလား။',
            choices: [
              { text: 'はい、お{願|ねが}いします。', ok: true },
              { text: 'いいえ、{撮|と}ってもいいです。', hint: '{相手|あいて}が{撮|と}ってくれます。「お{願|ねが}いします」と{言|い}いましょう。' },
              { text: '{海|うみ}はどこですか。', hint: '{海|うみ}は{目|め}の{前|まえ}にあります。' }
            ]
          }
        ]
      }
    ],

    quiz: [
      {
        id: 'kk-q1', q: '「踏切」の{読|よ}み{方|かた}はどれですか。',
        choices: ['ふみきり', 'ふみぎり', 'とうせつ'], answer: 0,
        explain: T('「{踏切|ふみきり}」と{読|よ}みます。{道|みち}と{線路|せんろ}が{交|まじ}わる{所|ところ}です。', 'It is read "fumikiri": a place where a road crosses railway tracks.', '读作"ふみきり"，是道路与铁轨交叉的地方。', '"ふみきり"라고 읽습니다. 길과 선로가 만나는 곳입니다.', 'Đọc là "fumikiri", nơi con đường cắt ngang đường ray.', '"फुमिकिरी" पढिन्छ। सडक र रेलमार्ग काटिने ठाउँ हो।', 'Dibaca "fumikiri": tempat jalan bersilangan dengan rel kereta.', '"ဖူမိခိရိ" လို့ ဖတ်ပါတယ်။ လမ်းနဲ့ ရထားလမ်း ဖြတ်တဲ့ နေရာပါ။')
      },
      {
        id: 'kk-q2', q: '「坂」の{読|よ}み{方|かた}はどれですか。',
        choices: ['さか', 'やま', 'みち'], answer: 0,
        explain: T('「{坂|さか}」と{読|よ}みます。「{坂道|さかみち}」は{坂|さか}になっている{道|みち}です。', 'It is read "saka" (slope). "Sakamichi" is a sloping road.', '读作"さか"（坡）。"坂道"是有坡度的路。', '"さか"(비탈)라고 읽습니다. "坂道"는 비탈진 길입니다.', 'Đọc là "saka" (dốc). "Sakamichi" là con đường dốc.', '"साका" (उकालो) पढिन्छ। "साकामिचि" उकालो बाटो हो।', 'Dibaca "saka" (tanjakan). "Sakamichi" adalah jalan menanjak.', '"ဆာခ" (ကုန်းစောင်း) လို့ ဖတ်ပါတယ်။ "ဆာခမိချိ" ဆိုတာ ကုန်းစောင်းလမ်းပါ။')
      },
      {
        id: 'kk-q3', q: '{踏切|ふみきり}の{警報機|けいほうき}が{鳴|な}り{始|はじ}めました。どうしますか。',
        choices: ['{急|いそ}いで{渡|わた}る', '{踏切|ふみきり}の{手前|てまえ}で{待|ま}つ', '{線路|せんろ}の{中|なか}で{写真|しゃしん}を{撮|と}る'], answer: 1,
        explain: T('{警報機|けいほうき}が{鳴|な}ったら、{踏切|ふみきり}に{入|はい}らないで{手前|てまえ}で{待|ま}ちます。{電車|でんしゃ}はすぐには{止|と}まれません。', 'When the alarm rings, do not enter the crossing; wait in front of it. A train cannot stop right away.', '警报器响了就不要进入道口，在前面等。电车无法马上停下。', '경보기가 울리면 건널목에 들어가지 말고 앞에서 기다립니다. 전철은 바로 멈출 수 없습니다.', 'Khi chuông báo kêu, không đi vào đường ngang mà chờ ở phía trước. Tàu không thể dừng ngay.', 'घण्टी बजेपछि क्रसिङभित्र नपसी अगाडि नै पर्खिनुहोस्। रेल तुरुन्तै रोकिन सक्दैन।', 'Saat alarm berbunyi, jangan masuk ke perlintasan; tunggulah di depannya. Kereta tidak bisa langsung berhenti.', 'ခေါင်းလောင်း မြည်ရင် လမ်းကူးထဲ မဝင်ဘဲ ရှေ့မှာ စောင့်ပါ။ ရထားဟာ ချက်ချင်း မရပ်နိုင်ပါဘူး။')
      },
      {
        id: 'kk-q4', q: '{江ノ電|えのでん}は、どこからどこまで{走|はし}っていますか。',
        choices: ['{藤沢|ふじさわ}から{鎌倉|かまくら}まで', '{東京|とうきょう}から{横浜|よこはま}まで', '{鎌倉|かまくら}から{大阪|おおさか}まで'], answer: 0,
        explain: T('{藤沢|ふじさわ}から{鎌倉|かまくら}までの{約|やく}10キロを{走|はし}っています。', 'It runs about 10 km from Fujisawa to Kamakura.', '从藤泽到镰仓，约10公里。', '후지사와에서 가마쿠라까지 약 10km를 달립니다.', 'Tàu chạy khoảng 10 km từ Fujisawa đến Kamakura.', 'फुजिसावादेखि कामाकुरासम्म करिब १० किलोमिटर चल्छ।', 'Kereta ini berjalan sekitar 10 km dari Fujisawa ke Kamakura.', 'ဖူဂျီဆာဝါကနေ ကာမာကူရာအထိ ကီလိုမီတာ ၁၀ လောက် ပြေးပါတယ်။')
      },
      {
        id: 'kk-q5', q: '{江ノ電|えのでん}が{走|はし}り{始|はじ}めたのは{何年|なんねん}ですか。',
        choices: ['1902{年|ねん}', '1953{年|ねん}', '2002{年|ねん}'], answer: 0,
        explain: T('1902{年|ねん}に、{藤沢|ふじさわ}から{片瀬|かたせ}（{今|いま}の{江ノ島|えのしま}）までの{間|あいだ}で{走|はし}り{始|はじ}めました。', 'It began running in 1902 between Fujisawa and Katase (today\'s Enoshima).', '1902年在藤泽到片濑（现在的江之岛）之间开始运行。', '1902년에 후지사와에서 가타세(지금의 에노시마)까지 달리기 시작했습니다.', 'Tàu bắt đầu chạy năm 1902 giữa Fujisawa và Katase (nay là Enoshima).', 'सन् १९०२ मा फुजिसावादेखि कातासे (अहिलेको एनोसिमा) सम्म चल्न थालेको थियो।', 'Mulai beroperasi pada tahun 1902 antara Fujisawa dan Katase (sekarang Enoshima).', '၁၉၀၂ ခုနှစ်မှာ ဖူဂျီဆာဝါကနေ ခါတာဆေး (အခု အဲနိုရှီးမား) အထိ စတင် ပြေးခဲ့ပါတယ်။')
      },
      {
        id: 'kk-q6', q: '{駅員|えきいん}がいない{駅|えき}を{何|なん}と{言|い}いますか。',
        choices: ['{無人駅|むじんえき}', '{始発駅|しはつえき}', '{終点|しゅうてん}'], answer: 0,
        explain: T('「{無人駅|むじんえき}」です。{鎌倉高校前駅|かまくらこうこうまええき}も{無人駅|むじんえき}です。', 'It is "mujin-eki" (unstaffed station). Kamakura-Koko-mae Station is one.', '叫"无人站"。镰仓高校前站也是无人站。', '"무인역"입니다. 가마쿠라코코마에역도 무인역입니다.', 'Là "mujin-eki" (ga không người). Ga Kamakura-Koko-mae cũng vậy.', '"मुजिन-एकी" हो। कामाकुरा-कोको-माए स्टेसन पनि मुजिन-एकी हो।', 'Namanya "mujin-eki". Stasiun Kamakura-Koko-mae juga termasuk.', '"မုဂျင်းအဲကိ" ပါ။ ကာမာကူရာ-ကိုးကိုး-မာအဲ ဘူတာလည်း မုဂျင်းအဲကိ ဖြစ်ပါတယ်။')
      },
      {
        id: 'kk-q7', q: '「ここで{写真|しゃしん}を{撮|と}ってもいいですか」は、{何|なに}をする{言葉|ことば}ですか。',
        choices: ['してもいいかを{聞|き}く', '{人|ひと}に{頼|たの}む', '{断|ことわ}る'], answer: 0,
        explain: T('「〜てもいいですか」は、してもいいかを{聞|き}く{言葉|ことば}です。{人|ひと}に{頼|たの}むときは「〜ていただけませんか」と{言|い}います。', '"...te mo ii desu ka" asks for permission. To ask someone to do something, say "...te itadakemasen ka."', '"〜てもいいですか"是询问是否可以做某事。请别人做事时说"〜ていただけませんか"。', '"~てもいいですか"는 해도 되는지 묻는 말입니다. 남에게 부탁할 때는 "~ていただけませんか"라고 합니다.', '"...te mo ii desu ka" là câu xin phép. Khi nhờ người khác làm gì, nói "...te itadakemasen ka".', '"...ते मो इइ देसु का" अनुमति माग्ने वाक्य हो। अरूलाई केही गरिदिन अनुरोध गर्दा "...ते इतादाकेमासेन का" भनिन्छ।', '"...te mo ii desu ka" adalah ungkapan meminta izin. Untuk meminta orang melakukan sesuatu, katakan "...te itadakemasen ka".', '"...တဲ မို အီး ဒက်စု ခ" ဟာ ခွင့်တောင်းတဲ့ စကားပါ။ တခြားသူကို တစ်ခုခု လုပ်ပေးဖို့ တောင်းဆိုရင် "...တဲ အိတာဒါခဲမာဆဲန် ခ" လို့ ပြောပါတယ်။')
      },
      {
        id: 'kk-q8', q: '{住宅街|じゅうたくがい}で{写真|しゃしん}を{撮|と}るとき、いいのはどれですか。',
        choices: ['{家|いえ}の{庭|にわ}に{入|はい}って{撮|と}る', '{近|ちか}くの{人|ひと}が{写|うつ}らないように{気|き}をつける', '{車道|しゃどう}の{真|ま}ん{中|なか}に{立|た}って{撮|と}る'], answer: 1,
        explain: T('{近|ちか}くの{人|ひと}やほかの{人|ひと}が{写|うつ}るときは、{撮影|さつえい}をやめます。{家|いえ}や{庭|にわ}、{車道|しゃどう}には{入|はい}りません。', 'When neighbors or other people would be in the photo, do not take it. Do not enter homes, gardens or the road.', '会拍到附近居民或其他人时就不要拍。不要进入住宅、院子或车道。', '근처 주민이나 다른 사람이 찍힐 때는 촬영하지 않습니다. 집이나 마당, 차도에는 들어가지 않습니다.', 'Khi người xung quanh hoặc người khác lọt vào ảnh thì không chụp. Không đi vào nhà, vườn hay lòng đường.', 'छिमेकी वा अरू मानिस फोटोमा पर्ने भए नखिच्नुहोस्। घर, बगैँचा वा सडकमा नपस्नुहोस्।', 'Jangan memotret jika warga sekitar atau orang lain ikut terfoto. Jangan masuk ke rumah, halaman, atau jalan raya.', 'အိမ်နီးချင်း ဒါမှမဟုတ် တခြားလူ ပုံထဲပါမယ်ဆိုရင် မရိုက်ပါနဲ့။ အိမ်၊ ခြံ၊ ကားလမ်းထဲ မဝင်ပါနဲ့။')
      }
    ],

    missions: [
      {
        id: 'kk-m1', order: 1, checkpoint: 'station', type: 'conversation', ref: 'kk-direction',
        title: '{行|い}き{先|さき}を{聞|き}こう',
        goal: T('「〜に{行|い}きますか」を{使|つか}って、{電車|でんしゃ}の{行|い}き{先|さき}を{聞|き}こう。', 'Ask where the train goes using "... ni ikimasu ka."', '用"〜に行きますか"询问电车开往哪里。', '"~に行きますか"를 써서 전철의 행선지를 물어보세요.', 'Dùng "... ni ikimasu ka" để hỏi tàu đi đâu.', '"... नि इकिमासु का" प्रयोग गरेर रेल कहाँ जान्छ सोध्नुहोस्।', 'Tanyakan tujuan kereta dengan "... ni ikimasu ka".', '"... နိ အိခိမာစု ခ" ကို သုံးပြီး ရထား ဘယ်သွားလဲ မေးကြည့်ပါ။')
      },
      {
        id: 'kk-m2', order: 2, checkpoint: 'station', type: 'quiz', ref: 'kk-q6',
        title: '{駅員|えきいん}のいない{駅|えき}',
        goal: T('{駅員|えきいん}がいない{駅|えき}の{名前|なまえ}を、クイズで{答|こた}えよう。', 'Answer in a quiz what a station without staff is called.', '通过测验回答没有站务员的车站叫什么。', '역무원이 없는 역을 뭐라고 하는지 퀴즈로 답해 보세요.', 'Trả lời qua câu đố: ga không có nhân viên gọi là gì.', 'कर्मचारी नभएको स्टेसनलाई के भनिन्छ, प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Jawab di kuis: apa sebutan stasiun tanpa petugas.', 'ဝန်ထမ်းမရှိတဲ့ ဘူတာကို ဘာခေါ်လဲ ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'kk-m3', order: 3, checkpoint: 'crossing', type: 'conversation', ref: 'kk-crossing',
        title: '{撮|と}ってもいいか{聞|き}こう',
        goal: T('「〜てもいいですか」を{使|つか}って、{写真|しゃしん}を{撮|と}ってもいいか{聞|き}こう。', 'Ask whether you may take a photo using "...te mo ii desu ka."', '用"〜てもいいですか"询问可不可以拍照。', '"~てもいいですか"를 써서 사진을 찍어도 되는지 물어보세요.', 'Dùng "...te mo ii desu ka" để hỏi có được chụp ảnh không.', '"...ते मो इइ देसु का" प्रयोग गरेर फोटो खिच्न मिल्छ कि सोध्नुहोस्।', 'Tanyakan apakah boleh berfoto dengan "...te mo ii desu ka".', '"...တဲ မို အီး ဒက်စု ခ" ကို သုံးပြီး ဓာတ်ပုံရိုက်လို့ ရလား မေးကြည့်ပါ။')
      },
      {
        id: 'kk-m4', order: 4, checkpoint: 'crossing', type: 'culture', ref: 'fumikiri',
        title: '{踏切|ふみきり}の{渡|わた}り{方|かた}',
        goal: T('{警報機|けいほうき}が{鳴|な}ったときにどうするか{読|よ}もう。', 'Read what to do when the crossing alarm rings.', '阅读警报器响起时应该怎么做。', '경보기가 울릴 때 어떻게 하는지 읽어 보세요.', 'Đọc xem phải làm gì khi chuông báo kêu.', 'घण्टी बज्दा के गर्ने भनेर पढ्नुहोस्।', 'Baca apa yang harus dilakukan saat alarm berbunyi.', 'ခေါင်းလောင်း မြည်တဲ့အခါ ဘာလုပ်ရမလဲ ဖတ်ပါ။')
      },
      {
        id: 'kk-m5', order: 5, checkpoint: 'slope', type: 'visit', ref: '',
        title: '{坂道|さかみち}を{上|のぼ}ろう',
        goal: T('{踏切|ふみきり}を{渡|わた}って、{坂道|さかみち}を{上|のぼ}ろう。', 'Cross the railway crossing and walk up the slope.', '过道口，走上坡道吧。', '건널목을 건너 비탈길을 올라가 보세요.', 'Băng qua đường ngang và đi lên con dốc.', 'रेल क्रसिङ पार गरेर उकालो चढ्नुहोस्।', 'Seberangi perlintasan dan naiki jalan menanjak.', 'ရထားလမ်းကူးကို ဖြတ်ပြီး ကုန်းစောင်းလမ်းကို တက်ပါ။')
      },
      {
        id: 'kk-m6', order: 6, checkpoint: 'beach', type: 'conversation', ref: 'kk-photo',
        title: '{写真|しゃしん}を{頼|たの}もう',
        goal: T('「〜ていただけませんか」を{使|つか}って、{写真|しゃしん}を{頼|たの}もう。', 'Ask someone to take your photo using "...te itadakemasen ka."', '用"〜ていただけませんか"请别人帮忙拍照。', '"~ていただけませんか"를 써서 사진을 부탁해 보세요.', 'Dùng "...te itadakemasen ka" để nhờ chụp ảnh.', '"...ते इतादाकेमासेन का" प्रयोग गरेर फोटो खिचिदिन अनुरोध गर्नुहोस्।', 'Mintalah difoto dengan "...te itadakemasen ka".', '"...တဲ အိတာဒါခဲမာဆဲန် ခ" ကို သုံးပြီး ဓာတ်ပုံရိုက်ပေးဖို့ တောင်းဆိုပါ။')
      }
    ],

    manners: [
      {
        id: 'tracks', sources: ['enoden-please'],
        text: T('{線路|せんろ}の{中|なか}には{入|はい}らない。{警報機|けいほうき}が{鳴|な}ったら{踏切|ふみきり}を{渡|わた}らない。', 'Never enter the tracks. Do not cross when the crossing alarm is ringing.', '不要进入铁轨。警报器响起时不要过道口。', '선로 안에 들어가지 않는다. 경보기가 울리면 건널목을 건너지 않는다.', 'Không đi vào đường ray. Không băng qua khi chuông báo đang kêu.', 'रेलमार्गभित्र नपस्ने। घण्टी बज्दा क्रसिङ पार नगर्ने।', 'Jangan masuk ke rel. Jangan menyeberang saat alarm berbunyi.', 'ရထားလမ်းထဲ မဝင်ရ။ ခေါင်းလောင်း မြည်နေရင် လမ်းကူးကို မဖြတ်ရ။')
      },
      {
        id: 'road', sources: [],
        text: T('{写真|しゃしん}を{撮|と}るときも、{車道|しゃどう}に{出|で}たり、{道|みち}の{真|ま}ん{中|なか}で{止|と}まったりしない。', 'Even when taking photos, do not step onto the road or stop in the middle of the street.', '拍照时也不要走到车道上，或停在路中间。', '사진을 찍을 때도 차도에 나가거나 길 한가운데에 멈추지 않는다.', 'Kể cả khi chụp ảnh, không bước ra lòng đường hay đứng lại giữa đường.', 'फोटो खिच्दा पनि सडकमा ननिस्कने र बाटोको बीचमा नरोकिने।', 'Saat berfoto pun, jangan turun ke jalan raya atau berhenti di tengah jalan.', 'ဓာတ်ပုံရိုက်တဲ့အခါမှာလည်း ကားလမ်းပေါ် မထွက်ရ၊ လမ်းအလယ်မှာ မရပ်ရ။')
      },
      {
        id: 'neighbors', sources: ['enoden-please'],
        text: T('{人|ひと}が{住|す}んでいる{町|まち}。{大|おお}きな{声|こえ}を{出|だ}さない。{家|いえ}や{庭|にわ}に{入|はい}らない。{近|ちか}くの{人|ひと}が{写|うつ}るときは{撮|と}らない。', 'People live here. Do not be loud. Do not enter homes or gardens. Do not take photos when neighbors would be in them.', '这里是居民生活的街区。不要大声喧哗，不要进入住宅或院子，会拍到附近居民时不要拍。', '사람이 사는 마을. 큰 소리를 내지 않는다. 집이나 마당에 들어가지 않는다. 근처 주민이 찍힐 때는 찍지 않는다.', 'Đây là nơi có người sinh sống. Không nói to. Không vào nhà hay vườn. Không chụp khi người xung quanh lọt vào ảnh.', 'यहाँ मानिसहरू बस्छन्। ठूलो स्वरले नबोल्ने। घर वा बगैँचामा नपस्ने। छिमेकी फोटोमा पर्ने भए नखिच्ने।', 'Kota ini dihuni warga. Jangan berisik. Jangan masuk ke rumah atau halaman. Jangan memotret jika warga ikut terfoto.', 'လူနေတဲ့ မြို့ပါ။ ကျယ်ကျယ် မအော်ရ။ အိမ် ဒါမှမဟုတ် ခြံထဲ မဝင်ရ။ အိမ်နီးချင်း ပုံထဲပါမယ်ဆိုရင် မရိုက်ရ။')
      },
      {
        id: 'share', sources: [],
        text: T('{混|こ}んでいるときは、{同|おな}じ{場所|ばしょ}に{長|なが}くいないで、ほかの{人|ひと}にゆずる。', 'When it is crowded, do not stay in one spot for long; make room for others.', '人多的时候，不要在同一个地方待太久，要让给别人。', '붐빌 때는 같은 자리에 오래 있지 말고 다른 사람에게 양보한다.', 'Khi đông người, đừng đứng lâu một chỗ, hãy nhường cho người khác.', 'भीड हुँदा एउटै ठाउँमा धेरै बेर नबस्ने, अरूलाई ठाउँ दिने।', 'Saat ramai, jangan berlama-lama di satu tempat; beri kesempatan orang lain.', 'လူများတဲ့အခါ နေရာတစ်ခုမှာ ကြာကြာ မနေဘဲ တခြားလူကို ဖယ်ပေးပါ။')
      }
    ],

    assets: {
      policy: '3D モデルは Blender でオリジナル制作（tools/blender/fields/kamakura_koko_mae.py）。テクスチャ・写真・音声は使わない。',
      avoid: [
        'アニメの画像・キャラクター・作品名のロゴ、作品の場面の構図をまねた演出',
        '江ノ島電鉄のロゴ・車両の番号・実際の車両デザインの正確な写し（色の帯だけの形にする）',
        '実在の学校（鎌倉高校）の建物・校章、実在の家・店・表札・看板',
        '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
        '線路に入る・車道で撮影する・警報機が鳴っているのに渡るなどを楽しい演出として見せること'
      ]
    },

    review: {
      status: '要レビュー',
      needs: [
        '日本語教師：会話（「〜に行きますか」「〜てもいいですか」「〜ていただけませんか」）と語彙の難易度。「〜ていただけませんか」は N4〜N3',
        '各言語の話者：7 言語の訳（とくにネパール語・ミャンマー語）',
        '踏切が「アニメに出てくる場所に似ている」ことの出典は報道の見出しだけ（kanaloco-crossing、本文は未確認）。公式の出典が見つかれば差し替える',
        '鎌倉市の警備員・撮影場所・マナーの条例などの取り組みは、公式の情報を確認できなかったので教材に書いていない（2026-12-27）',
        '駅のホームが 1 面であること・開業の年（日坂駅）などは公式の出典が見つからず、教材に書いていない',
        '3D の配置（駅・踏切・坂道・国道・浜の位置と大きさ）は学習用に縮めた例で、実際の地図ではない'
      ]
    }
  });
  D.sources.push(
    { id: 'suga-official-top', title: '須賀神社 公式サイト（トップページ）', url: 'https://sugajinjya.or.jp/', checkedAt: '2026-12-28', note: '掲載している文章・画像の無断使用・複製・再配布を禁止している。→ 神社の写真や文章を素材に使わない' },
    { id: 'suga-official-about', title: '須賀神社 公式サイト「須賀神社について」', url: 'https://sugajinjya.or.jp/about/', checkedAt: '2026-12-28', note: '元は赤坂一ツ木村の稲荷社。寛永11年（1634）江戸城外堀の工事で現在地へ。寛永20年（1643）須佐之男命を合祀し「四谷天王社」。明治元年（1868）須賀神社に改称。祭神は須佐之男命・宇迦能御魂命（稲荷大神）。四谷十八ヵ町の総鎮守' },
    { id: 'suga-official-access', title: '須賀神社 公式サイト「アクセス」', url: 'https://sugajinjya.or.jp/access/', checkedAt: '2026-12-28', note: '境内図：①大鳥居・石碑 ②神楽殿 ③神輿庫 ④慰霊碑 ⑤祖霊社 ⑥天白稲荷社 ⑦社殿（御内陣）⑧社務所。車のルート1・2は神社下の階段で行き止まり' },
    { id: 'suga-official-faq', title: '須賀神社 公式サイト「よくあるご質問」', url: 'https://sugajinjya.or.jp/faq/', checkedAt: '2026-12-28', note: '開門 6:00〜17:00（11〜2月は 6:30 開門）。授与所 10:00〜16:45。駐車場は関係者用 7 台' },
    { id: 'suga-official-manners', title: '須賀神社 公式サイト「参拝の作法」', url: 'https://sugajinjya.or.jp/manners_of_worship/', checkedAt: '2026-12-28', note: '鳥居の前で一礼 → 手水（右手で柄杓を持ち左手 → 右手 → 左の掌で口 → 左手 → 柄を流す）→ 賽銭の前で一礼 → 二拝二拍手一拝' },
    { id: 'suga-official-kasen', title: '須賀神社 公式サイト「三十六歌仙絵」', url: 'https://sugajinjya.or.jp/thirty_six_immortal_poets/', checkedAt: '2026-12-28', note: '天保7年（1836）の作。一人ずつ描いた額で、拝殿の中に掲げられている' },
    { id: 'suga-wiki', title: 'Wikipedia「須賀神社 (新宿区)」', url: 'https://ja.wikipedia.org/wiki/%E9%A0%88%E8%B3%80%E7%A5%9E%E7%A4%BE_(%E6%96%B0%E5%AE%BF%E5%8C%BA)', checkedAt: '2026-12-28', note: '公式でない百科事典。歴史の補足に使う（牛頭天王を祀った年を寛永14年〈1637〉としており、公式の 1643 年と違うので、教材には年を書かない）' },
    { id: 'suga-shinjuku-keikan', title: '新宿区「景観形成ガイドライン（四谷地域）」', url: 'https://www.city.shinjuku.lg.jp/shinjuku_keikanguidline/pageindices/index104.html', checkedAt: '2026-12-28', note: '「台地と谷・崖で高低差が大きい」「谷地を取り囲むように台地上に寺社」「江戸初期からの寺町のたたずまい」。須賀神社を地形が分かる眺望点に挙げる' },
    { id: 'suga-shinjuku-bunkazai', title: '新宿区 指定文化財一覧（PDF）', url: 'https://www.city.shinjuku.lg.jp/content/000360399.pdf', checkedAt: '2026-12-28', note: '検索結果の要約だけで確認（本文は未確認）。須賀神社の三十六歌仙絵は新宿区指定有形文化財（絵画）、昭和61年（1986）3月7日指定' },
    { id: 'suga-osm', title: 'OpenStreetMap（Overpass API、データ 2026-12-27）', url: 'https://www.openstreetmap.org/', checkedAt: '2026-12-28', note: '© OpenStreetMap contributors, ODbL。階段・女坂・境内・須賀公園・東福院坂（天王坂）と坂名の標柱・三十六歌仙の案内板の位置。階段の説明に「映画「君の名は」で出た階段」とある' },
    { id: 'suga-gsi', title: '国土地理院 標高API', url: 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php', checkedAt: '2026-12-28', note: '1m レーザ測量の標高。階段の下 21.9 m、上 29.4 m（差 約7.5 m）。地図データから計算した値' },
    { id: 'suga-pakutaso', title: 'PAKUTASO 写真説明（須賀神社の階段）', url: 'https://www.pakutaso.com/en/20191130326post-24340.html', checkedAt: '2026-12-28', note: '赤い金属の手すり、低層の建物が並ぶ谷の路地、両側の電柱。写真は使わず、説明文だけ参考にした' },
    { id: 'suga-tofugu', title: 'Tofugu「Your Name locations」', url: 'https://tofugu.com/japan/your-name-locations', checkedAt: '2026-12-28', note: '民間の記事。住宅地なので静かに、撮影のために停めてある自転車を動かさない、同じ場所を長く占有しない、神聖な場所であることを忘れない' },
    { id: 'suga-japantravel', title: 'Japan Travel「Suga Shrine」', url: 'https://en.japantravel.com/places/japan/suga-shrine/261', checkedAt: '2026-12-28', note: '民間の記事。周りは住宅地なので静かに見学する' },
    { id: 'suga-snowmonkey', title: 'Snow Monkey Resorts「Suga Shrine and the Your Name stairs」', url: 'https://www.snowmonkeyresorts.com/zh-hant/activities/suga-shrine-and-the-your-name-stairs/', checkedAt: '2026-12-28', note: '民間の記事。階段は撮影を待つ人で混むことがある' },
    { id: 'suga-aumo', title: 'aumo（須賀神社の記事）', url: 'https://aumo.jp/articles/63026', checkedAt: '2026-12-28', note: '検索結果の要約だけで確認（本文は未確認）。「急な階段を上ると…赤い鳥居」' },
    { id: 'suga-4travel', title: '4travel「東福院坂」（口コミ）', url: 'https://4travel.jp/dm_shisetsu/11348709', checkedAt: '2026-12-28', note: '検索結果の要約だけで確認（口コミ。標柱の本文は未確認）。坂の途中の東福院から名前がつき、天王社（今の須賀神社）があったので天王坂とも呼ばれた → 教材では「〜と言われています」と書く' }
  );

  D.spots.push({
    id: 'suga-jinja', category: 'anime', icon: '⛩️', jlpt: 'N4', difficulty: 2, status: 'draft',
    title: '{須賀神社|すがじんじゃ}と{男坂|おとこざか}の{階段|かいだん}',
    subtitle: M('Suga Shrine and its stone stairs (Yotsuya, Tokyo)', '须贺神社与男坂石阶（东京四谷）', '스가 신사와 오토코자카 계단(도쿄 요쓰야)', 'Đền Suga và bậc thang Otokozaka (Yotsuya, Tokyo)', 'सुगा श्राइन (सुगा जिन्जा) र ओतोकोजाकाको भर्‍याङ (योत्सुया, टोकियो)', 'Kuil Suga dan tangga Otokozaka (Yotsuya, Tokyo)', 'ဆူဂါ နတ်ကွန်းနဲ့ အိုတိုကိုဇာကာ လှေကား (ယိုဆုယ၊ တိုကျို)'),
    area: T('{東京都|とうきょうと}{新宿区|しんじゅくく}{須賀町|すがちょう}', 'Suga-cho, Shinjuku City, Tokyo', '东京都新宿区须贺町', '도쿄도 신주쿠구 스가초', 'Suga-cho, quận Shinjuku, Tokyo', 'सुगा-चो, सिन्जुकु सहर, टोकियो', 'Suga-cho, Kota Shinjuku, Tokyo', 'တိုကျို၊ ရှင်ဂျူကု မြို့၊ ဆူဂါချို'),
    summary: T(
      '{須賀神社|すがじんじゃ}は、{四谷|よつや}の{高|たか}い{土地|とち}にある{神社|じんじゃ}です。{神社|じんじゃ}の{下|した}の{石|いし}の{階段|かいだん}は、アニメ{映画|えいが}「{君|きみ}の{名|な}は。」に{出|で}てくる{階段|かいだん}に{似|に}ていると{言|い}われ、{写真|しゃしん}を{撮|と}りに{来|く}る{人|ひと}がたくさんいます。まわりは{人|ひと}が{住|す}んでいる{静|しず}かな{町|まち}なので、マナーを{守|まも}って{歩|ある}きましょう。',
      'Suga Shrine stands on high ground in Yotsuya. The stone stairs below the shrine are said to look like stairs in the anime film "Your Name.", and many people come to take photos. The area around it is a quiet town where people live, so walk around with good manners.',
      '须贺神社位于四谷的高地上。神社下方的石阶据说很像动画电影《你的名字。》中出现的台阶，很多人来这里拍照。周围是有居民生活的安静街区，请遵守礼仪参观。',
      '스가 신사는 요쓰야의 높은 땅에 있는 신사입니다. 신사 아래의 돌계단은 애니메이션 영화 〈너의 이름은.〉에 나오는 계단과 닮았다고 하여, 사진을 찍으러 오는 사람이 많습니다. 주변은 사람이 사는 조용한 동네이니 매너를 지키며 걸어요.',
      'Đền Suga nằm trên vùng đất cao ở Yotsuya. Bậc thang đá bên dưới đền được cho là giống cầu thang trong phim hoạt hình "Your Name – Tên cậu là gì?", nên có rất nhiều người đến chụp ảnh. Xung quanh là khu phố yên tĩnh có người sinh sống, hãy giữ phép lịch sự khi đi dạo.',
      'सुगा श्राइन योत्सुयाको अग्लो जमिनमा रहेको शिन्तो मन्दिर हो। मन्दिरमुनिको ढुङ्गाको भर्‍याङ एनिमे चलचित्र "Your Name." (किमी नो ना वा) मा देखिने भर्‍याङजस्तै छ भनिन्छ, त्यसैले धेरै मानिस फोटो खिच्न आउँछन्। वरिपरि मानिसहरू बस्ने शान्त टोल भएकाले शिष्टाचार पालना गरेर घुम्नुहोस्।',
      'Kuil Suga berdiri di dataran tinggi di Yotsuya. Tangga batu di bawah kuil disebut mirip dengan tangga dalam film anime "Your Name.", sehingga banyak orang datang untuk berfoto. Sekitarnya adalah lingkungan tenang yang dihuni warga, jadi berjalan-jalanlah dengan sopan.',
      'ဆူဂါ နတ်ကွန်းဟာ ယိုဆုယရဲ့ မြင့်တဲ့ မြေပေါ်မှာ ရှိတဲ့ ရှင်တိုး နတ်ကွန်း ဖြစ်ပါတယ်။ နတ်ကွန်းအောက်က ကျောက်လှေကားဟာ အန်နီမေး ရုပ်ရှင် "Your Name." (ကိမိ နို နာ ဝါ) ထဲက လှေကားနဲ့ တူတယ်လို့ ပြောကြပြီး ဓာတ်ပုံရိုက်ဖို့ လူအများကြီး လာကြပါတယ်။ ပတ်ဝန်းကျင်က လူတွေ နေထိုင်တဲ့ တိတ်ဆိတ်တဲ့ ရပ်ကွက် ဖြစ်လို့ ယဉ်ကျေးမှုကို စောင့်ထိန်းပြီး လမ်းလျှောက်ပါ။'
    ),

    checkpoints: [
      {
        id: 'otokozaka-top', name: '{男坂|おとこざか}の{上|うえ}',
        note: T('{階段|かいだん}を{上|のぼ}ったところに、{小|ちい}さい{公園|こうえん}があります。{上|うえ}から、{谷|たに}の{細|ほそ}い{道|みち}と{家|いえ}が{見|み}えます。',
          'At the top of the stairs there is a small park. From here you can look down on the narrow lane and houses in the valley.',
          '走上台阶后有一个小公园。从上面可以看到山谷里的窄路和房子。',
          '계단을 올라간 곳에 작은 공원이 있습니다. 위에서 골짜기의 좁은 길과 집들이 보입니다.',
          'Lên hết bậc thang có một công viên nhỏ. Từ trên cao có thể nhìn thấy con hẻm hẹp và những ngôi nhà dưới thung lũng.',
          'भर्‍याङ चढिसकेपछि एउटा सानो पार्क छ। माथिबाट उपत्यकाको साँघुरो गल्ली र घरहरू देखिन्छन्।',
          'Di ujung atas tangga ada taman kecil. Dari atas terlihat gang sempit dan rumah-rumah di lembah.',
          'လှေကားတက်ပြီးတဲ့နေရာမှာ ပန်းခြံလေး တစ်ခု ရှိပါတယ်။ အပေါ်ကနေ ချိုင့်ဝှမ်းထဲက လမ်းကြားကျဉ်းလေးနဲ့ အိမ်တွေကို မြင်ရပါတယ်။'),
        sources: ['suga-osm', 'suga-pakutaso', 'suga-shinjuku-keikan']
      },
      {
        id: 'torii', name: '{鳥居|とりい}と{手水舎|てみずや}',
        note: T('{境内|けいだい}の{東|ひがし}の{入|い}り{口|ぐち}にある{赤|あか}い{鳥居|とりい}です。{鳥居|とりい}の{前|まえ}で{一礼|いちれい}して、{手水舎|てみずや}で{手|て}と{口|くち}を{清|きよ}めます。',
          'The red torii gate at the east entrance of the shrine grounds. Bow once in front of the torii, then purify your hands and mouth at the water basin (temizuya).',
          '位于神社院内东侧入口的红色鸟居。在鸟居前行一礼，然后在手水舍洗净双手和口。',
          '경내 동쪽 입구에 있는 빨간 도리이입니다. 도리이 앞에서 한 번 인사하고, 데미즈야에서 손과 입을 깨끗이 합니다.',
          'Cổng torii màu đỏ ở lối vào phía đông của khuôn viên đền. Cúi chào một lần trước cổng torii, rồi rửa tay và súc miệng ở chỗ lấy nước (temizuya).',
          'मन्दिर परिसरको पूर्वी प्रवेशद्वारमा रहेको रातो तोरी (ढोका)। तोरीअगाडि एक पटक शिर झुकाउनुहोस्, अनि तेमिजुया (पानी राखिएको ठाउँ) मा हात र मुख सफा गर्नुहोस्।',
          'Gerbang torii merah di pintu masuk timur area kuil. Membungkuklah sekali di depan torii, lalu sucikan tangan dan mulut di tempat air (temizuya).',
          'နတ်ကွန်းဝင်းရဲ့ အရှေ့ဘက် ဝင်ပေါက်က အနီရောင် တိုရိအိ (မုခ်ဦး) ပါ။ တိုရိအိရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီး တဲမိဇုယ (ရေဇလုံ) မှာ လက်နဲ့ ပါးစပ်ကို သန့်စင်ပါ။'),
        sources: ['suga-official-access', 'suga-aumo', 'suga-official-manners']
      },
      {
        id: 'shaden', name: '{社殿|しゃでん}',
        note: T('{須佐之男命|すさのおのみこと}と{稲荷大神|いなりおおかみ}をまつる{社殿|しゃでん}です。{中|なか}に{三十六歌仙絵|さんじゅうろっかせんえ}がありますが、{外|そと}の{案内板|あんないばん}で{読|よ}みましょう。',
          'The shrine hall where Susanoo-no-Mikoto and Inari Okami are enshrined. The Thirty-Six Immortal Poets paintings are inside; read about them on the information board outside.',
          '供奉须佐之男命和稻荷大神的社殿。殿内有三十六歌仙绘，请在外面的说明牌上阅读介绍。',
          '스사노오노미코토와 이나리오카미를 모시는 사전입니다. 안에 삼십육가선 그림이 있지만, 밖에 있는 안내판에서 읽어요.',
          'Điện thờ thần Susanoo-no-Mikoto và Inari Okami. Bên trong có tranh Ba mươi sáu thi tiên (Sanjūrokkasen-e), hãy đọc giới thiệu trên bảng thông tin bên ngoài.',
          'सुसानोओ-नो-मिकोतो र इनारी ओकामीको पूजा गरिने मुख्य भवन (शाडेन)। भित्र छत्तीस प्रसिद्ध कविहरूको चित्र (सान्जुरोक्कासेन-ए) छ, तर बाहिरको सूचना पाटीमा पढ्नुहोस्।',
          'Bangunan utama kuil tempat Susanoo-no-Mikoto dan Inari Okami dipuja. Di dalamnya ada lukisan Tiga Puluh Enam Penyair Agung; bacalah penjelasannya di papan informasi di luar.',
          'ဆူဆာနိုအို-နို-မိကိုတိုနဲ့ အိနာရိ အိုခါမိကို ကိုးကွယ်တဲ့ နတ်ကွန်းဆောင် (ရှာဒဲန်) ပါ။ အထဲမှာ ကဗျာဆရာကြီး သုံးဆယ့်ခြောက်ယောက်ရဲ့ ပန်းချီကားတွေ ရှိပေမဲ့ အပြင်က သတင်းဆိုင်းဘုတ်မှာ ဖတ်ပါ။'),
        sources: ['suga-official-about', 'suga-official-kasen', 'suga-osm']
      },
      {
        id: 'otokozaka-bottom', name: '{男坂|おとこざか}の{下|した}',
        note: T('{谷|たに}の{細|ほそ}い{道|みち}です。{石|いし}の{階段|かいだん}の{両側|りょうがわ}に{赤|あか}い{手|て}すりがあります。{階段|かいだん}の{上|うえ}と{下|した}は、{高|たか}さが{約|やく}7.5メートル{違|ちが}います。',
          'A narrow lane in the valley. The stone stairs have red handrails on both sides. The top and bottom of the stairs differ in height by about 7.5 m.',
          '山谷里的窄路。石阶两侧有红色扶手。台阶上下的高度相差约7.5米。',
          '골짜기의 좁은 길입니다. 돌계단 양쪽에 빨간 난간이 있습니다. 계단 위와 아래는 높이가 약 7.5m 차이 납니다.',
          'Con hẻm hẹp dưới thung lũng. Hai bên bậc thang đá có tay vịn màu đỏ. Đỉnh và chân cầu thang chênh nhau khoảng 7,5 m.',
          'उपत्यकाको साँघुरो गल्ली। ढुङ्गाको भर्‍याङका दुवैतिर राता रेलिङ छन्। भर्‍याङको माथि र तलको उचाइमा करिब ७.५ मिटरको फरक छ।',
          'Gang sempit di lembah. Di kedua sisi tangga batu ada pegangan tangan berwarna merah. Ujung atas dan bawah tangga berbeda tinggi sekitar 7,5 m.',
          'ချိုင့်ဝှမ်းထဲက လမ်းကြားကျဉ်းလေးပါ။ ကျောက်လှေကားရဲ့ နှစ်ဖက်စလုံးမှာ အနီရောင် လက်ရန်းတွေ ရှိပါတယ်။ လှေကားရဲ့ အပေါ်နဲ့ အောက် အမြင့် ၇.၅ မီတာလောက် ကွာပါတယ်။'),
        sources: ['suga-gsi', 'suga-osm', 'suga-pakutaso']
      },
      {
        id: 'tofukuin-zaka', name: '{東福院坂|とうふくいんざか}',
        note: T('{坂|さか}の{名前|なまえ}を{書|か}いた{柱|はしら}があります。{坂|さか}の{途中|とちゅう}のお{寺|てら}「{東福院|とうふくいん}」から{名前|なまえ}がついたと{言|い}われています。「{天王坂|てんのうざか}」とも{呼|よ}ばれます。',
          'There is a post with the name of the slope. It is said the slope was named after Tofukuin, a temple along the way. It is also called "Tenno-zaka".',
          '这里有写着坡名的标柱。据说坡名来自坡道中途的寺院"东福院"。这条坡也叫"天王坂"。',
          '비탈길의 이름을 적은 기둥이 있습니다. 비탈 중간에 있는 절 "도후쿠인"에서 이름이 붙었다고 합니다. "덴노자카"라고도 불립니다.',
          'Ở đây có cột ghi tên con dốc. Người ta nói con dốc được đặt tên theo chùa Tofukuin nằm giữa dốc. Dốc này cũng được gọi là "Tenno-zaka".',
          'यहाँ उकालोको नाम लेखिएको खम्बा छ। उकालोको बीचमा रहेको तोफुकुइन नामक बौद्ध मन्दिरबाट यसको नाम राखिएको भनिन्छ। यसलाई "तेन्नो-जाका" पनि भनिन्छ।',
          'Ada tiang bertuliskan nama tanjakan ini. Konon namanya diambil dari kuil Buddha Tofukuin di tengah tanjakan. Tanjakan ini juga disebut "Tenno-zaka".',
          'ကုန်းစောင်းရဲ့ နာမည်ကို ရေးထားတဲ့ တိုင် ရှိပါတယ်။ ကုန်းစောင်းလမ်းတစ်ဝက်က တိုးဖူကုအင်း ဘုန်းကြီးကျောင်းကနေ နာမည်ပေးခဲ့တယ်လို့ ဆိုကြပါတယ်။ "တဲန်နိုး-ဇာကာ" လို့လည်း ခေါ်ပါတယ်။'),
        sources: ['suga-osm', 'suga-4travel']
      }
    ],

    culture: [
      {
        id: 'history', title: '{須賀神社|すがじんじゃ}の{歴史|れきし}',
        text: T(
          '{須賀神社|すがじんじゃ}は、もとは{赤坂|あかさか}にあった{稲荷|いなり}の{神社|じんじゃ}でした。1634{年|ねん}に、{江戸城|えどじょう}の{外堀|そとぼり}の{工事|こうじ}のため、{今|いま}の{場所|ばしょ}に{移|うつ}りました。そのあと{須佐之男命|すさのおのみこと}もまつり、「{四谷天王社|よつやてんのうしゃ}」と{呼|よ}ばれました。1868{年|ねん}に「{須賀神社|すがじんじゃ}」という{名前|なまえ}になりました。{四谷|よつや}の18の{町|まち}を{守|まも}る{神社|じんじゃ}として、{大切|たいせつ}にされてきました。',
          'Suga Shrine was originally an Inari shrine in Akasaka. In 1634 it moved to its present site because of construction work on the outer moat of Edo Castle. Later Susanoo-no-Mikoto was also enshrined, and it was called "Yotsuya Tenno-sha". In 1868 it took the name "Suga Shrine". It has been cherished as the shrine that protects the eighteen towns of Yotsuya.',
          '须贺神社原本是位于赤坂的稻荷神社。1634年因江户城外护城河的工程，迁到了现在的地方。之后又供奉了须佐之男命，被称为"四谷天王社"。1868年改名为"须贺神社"。它作为守护四谷十八町的神社，一直受到珍视。',
          '스가 신사는 원래 아카사카에 있던 이나리 신사였습니다. 1634년에 에도성 바깥 해자 공사 때문에 지금의 자리로 옮겼습니다. 그 뒤 스사노오노미코토도 모시게 되어 "요쓰야 덴노샤"라고 불렸습니다. 1868년에 "스가 신사"라는 이름이 되었습니다. 요쓰야의 18개 마을을 지키는 신사로 소중히 여겨져 왔습니다.',
          'Đền Suga vốn là một đền thờ Inari ở Akasaka. Năm 1634, do công trình đào hào ngoài của thành Edo, đền được dời đến vị trí hiện nay. Sau đó đền thờ thêm thần Susanoo-no-Mikoto và được gọi là "Yotsuya Tenno-sha". Năm 1868 đền mang tên "Đền Suga". Đền được trân trọng như ngôi đền bảo vệ 18 khu phố của Yotsuya.',
          'सुगा श्राइन सुरुमा आकासाकामा रहेको इनारी मन्दिर थियो। सन् १६३४ मा एदो महलको बाहिरी खाडलको निर्माण कामका कारण यो अहिलेको ठाउँमा सारियो। त्यसपछि सुसानोओ-नो-मिकोतोको पनि पूजा हुन थाल्यो र यसलाई "योत्सुया तेन्नो-शा" भनियो। सन् १८६८ मा यसको नाम "सुगा श्राइन" राखियो। योत्सुयाका १८ वटा टोलको रक्षा गर्ने मन्दिरका रूपमा यसलाई सम्मान गरिँदै आएको छ।',
          'Kuil Suga awalnya adalah kuil Inari di Akasaka. Pada tahun 1634 kuil ini dipindahkan ke lokasi sekarang karena pembangunan parit luar Kastel Edo. Kemudian Susanoo-no-Mikoto juga dipuja di sini, dan kuil ini disebut "Yotsuya Tenno-sha". Pada tahun 1868 namanya menjadi "Kuil Suga". Kuil ini dihargai sebagai pelindung 18 kampung di Yotsuya.',
          'ဆူဂါ နတ်ကွန်းဟာ မူလက အာခါဆာကာမှာ ရှိခဲ့တဲ့ အိနာရိ နတ်ကွန်း ဖြစ်ပါတယ်။ ၁၆၃၄ ခုနှစ်မှာ အဲဒိုရဲတိုက်ရဲ့ အပြင်ကျုံး တူးဖော်ရေးလုပ်ငန်းကြောင့် အခုနေရာကို ပြောင်းရွှေ့ခဲ့ပါတယ်။ နောက်ပိုင်းမှာ ဆူဆာနိုအို-နို-မိကိုတိုကိုပါ ကိုးကွယ်လာပြီး "ယိုဆုယ တဲန်နိုးရှ" လို့ ခေါ်ခဲ့ကြပါတယ်။ ၁၈၆၈ ခုနှစ်မှာ "ဆူဂါ နတ်ကွန်း" ဆိုတဲ့ နာမည် ဖြစ်လာပါတယ်။ ယိုဆုယရဲ့ ရပ်ကွက် ၁၈ ခုကို စောင့်ရှောက်တဲ့ နတ်ကွန်းအဖြစ် တန်ဖိုးထားခဲ့ကြပါတယ်။'
        ),
        sources: ['suga-official-about', 'suga-wiki']
      },
      {
        id: 'sanpai', title: '{神社|じんじゃ}のお{参|まい}りのしかた',
        text: T(
          '{須賀神社|すがじんじゃ}のホームページでは、お{参|まい}りのしかたをこう{説明|せつめい}しています。まず、{鳥居|とりい}の{前|まえ}で{一礼|いちれい}します。{次|つぎ}に{手水|てみず}です。{右手|みぎて}で{柄杓|ひしゃく}を{持|も}って{左手|ひだりて}を{清|きよ}め、{左手|ひだりて}に{持|も}ちかえて{右手|みぎて}を{清|きよ}めます。{左|ひだり}の{手|て}のひらに{水|みず}を{受|う}けて{口|くち}をすすぎ、もう{一度|いちど}{左手|ひだりて}を{清|きよ}めます。{最後|さいご}に{柄杓|ひしゃく}を{立|た}てて、{柄|え}を{水|みず}で{流|なが}します。お{賽銭|さいせん}の{前|まえ}で{一礼|いちれい}してから、「{二拝二拍手一拝|にはいにはくしゅいっぱい}」でお{参|まい}りします。',
          'The Suga Shrine website explains how to worship like this. First, bow once in front of the torii. Next is temizu: hold the ladle in your right hand and rinse your left hand, switch the ladle to your left hand and rinse your right hand. Pour water into your left palm and rinse your mouth, then rinse your left hand once more. Finally, tilt the ladle upright so the water runs down the handle. Bow once in front of the offering box, then worship with "two bows, two claps, one bow".',
          '须贺神社的官网是这样说明参拜方法的：首先在鸟居前行一礼。接着是手水：右手拿长柄勺洗净左手，换到左手拿勺洗净右手。用左手掌接水漱口，再洗一次左手。最后把勺子竖起来，用水冲洗勺柄。在香油钱箱前行一礼后，以"二拜二拍手一拜"参拜。',
          '스가 신사 홈페이지에서는 참배 방법을 이렇게 설명합니다. 먼저 도리이 앞에서 한 번 인사합니다. 다음은 데미즈입니다. 오른손으로 국자를 들고 왼손을 씻고, 왼손으로 바꿔 들고 오른손을 씻습니다. 왼손 바닥에 물을 받아 입을 헹구고, 한 번 더 왼손을 씻습니다. 마지막으로 국자를 세워 손잡이를 물로 흘려 씻습니다. 새전함 앞에서 한 번 인사한 뒤 "두 번 절, 두 번 박수, 한 번 절"로 참배합니다.',
          'Trang web của đền Suga giải thích cách viếng đền như sau. Trước tiên, cúi chào một lần trước cổng torii. Tiếp theo là temizu: cầm gáo bằng tay phải để rửa tay trái, đổi gáo sang tay trái để rửa tay phải. Hứng nước vào lòng bàn tay trái để súc miệng, rồi rửa tay trái thêm một lần. Cuối cùng dựng đứng gáo để nước chảy rửa cán gáo. Cúi chào một lần trước hòm công đức, rồi viếng theo cách "hai lần cúi, hai lần vỗ tay, một lần cúi".',
          'सुगा श्राइनको वेबसाइटले पूजा गर्ने तरिका यसरी बताएको छ। पहिले तोरीअगाडि एक पटक शिर झुकाउनुहोस्। त्यसपछि तेमिजु: दाहिने हातले डाडु समातेर देब्रे हात पखाल्नुहोस्, डाडु देब्रे हातमा सारेर दाहिने हात पखाल्नुहोस्। देब्रे हत्केलामा पानी लिएर मुख कुल्ला गर्नुहोस्, अनि फेरि एक पटक देब्रे हात पखाल्नुहोस्। अन्त्यमा डाडुलाई ठाडो पारेर यसको डाँठ पानीले पखाल्नुहोस्। दान पेटिकाअगाडि एक पटक शिर झुकाएपछि "दुई पटक झुक्ने, दुई पटक ताली, एक पटक झुक्ने" गरेर पूजा गर्नुहोस्।',
          'Situs web Kuil Suga menjelaskan cara beribadah seperti ini. Pertama, membungkuklah sekali di depan torii. Berikutnya temizu: pegang gayung dengan tangan kanan dan basuh tangan kiri, pindahkan gayung ke tangan kiri dan basuh tangan kanan. Tampung air di telapak tangan kiri untuk berkumur, lalu basuh tangan kiri sekali lagi. Terakhir, tegakkan gayung agar air membasuh gagangnya. Membungkuklah sekali di depan kotak persembahan, lalu beribadah dengan "dua kali membungkuk, dua kali tepuk tangan, sekali membungkuk".',
          'ဆူဂါ နတ်ကွန်းရဲ့ ဝက်ဘ်ဆိုက်မှာ ဝတ်ပြုနည်းကို ဒီလို ရှင်းပြထားပါတယ်။ ပထမ တိုရိအိရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပါ။ နောက်တစ်ဆင့်က တဲမိဇု ပါ။ ညာလက်နဲ့ ရေခပ်ယောက်မကို ကိုင်ပြီး ဘယ်လက်ကို ဆေးပါ၊ ဘယ်လက်ကို ပြောင်းကိုင်ပြီး ညာလက်ကို ဆေးပါ။ ဘယ်လက်ဖဝါးထဲ ရေခံပြီး ပါးစပ်ကို ပလုတ်ကျင်းပါ၊ ပြီးရင် ဘယ်လက်ကို နောက်တစ်ကြိမ် ဆေးပါ။ နောက်ဆုံးမှာ ယောက်မကို ထောင်ပြီး လက်ကိုင်ရိုးကို ရေနဲ့ စီးကျစေပါ။ အလှူပုံးရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီးမှ "နှစ်ကြိမ် ဦးညွှတ်၊ နှစ်ကြိမ် လက်ခုပ်တီး၊ တစ်ကြိမ် ဦးညွှတ်" ဆိုတဲ့နည်းနဲ့ ဝတ်ပြုပါ။'
        ),
        sources: ['suga-official-manners']
      },
      {
        id: 'kasen', title: '{三十六歌仙絵|さんじゅうろっかせんえ}',
        text: T(
          '「{三十六歌仙|さんじゅうろっかせん}」は、{和歌|わか}をよむ{有名|ゆうめい}な36{人|にん}の{人|ひと}のことです。{須賀神社|すがじんじゃ}には、1836{年|ねん}にかかれた{三十六歌仙|さんじゅうろっかせん}の{絵|え}があります。1{人|ひとり}ずつ{絵|え}にした{額|がく}で、{拝殿|はいでん}の{中|なか}にかけてあります。1986{年|ねん}に{新宿区|しんじゅくく}の{文化財|ぶんかざい}になりました。{社殿|しゃでん}の{外|そと}に{案内板|あんないばん}があります。',
          'The "Thirty-Six Immortal Poets" are thirty-six famous writers of waka poems. Suga Shrine has paintings of them made in 1836. Each poet is painted in a separate frame, and the frames hang inside the worship hall. In 1986 they became a cultural property of Shinjuku City. There is an information board outside the shrine hall.',
          '"三十六歌仙"是指36位著名的和歌诗人。须贺神社有1836年绘制的三十六歌仙画。每位诗人单独画成一幅装框的画，挂在拜殿里面。1986年被指定为新宿区的文化财。社殿外面有说明牌。',
          '"삼십육가선"은 와카를 짓는 유명한 시인 36명을 말합니다. 스가 신사에는 1836년에 그려진 삼십육가선 그림이 있습니다. 한 사람씩 그린 액자로, 배전 안에 걸려 있습니다. 1986년에 신주쿠구의 문화재가 되었습니다. 사전 밖에 안내판이 있습니다.',
          '"Ba mươi sáu thi tiên" là 36 nhà thơ nổi tiếng sáng tác thơ waka. Đền Suga có bộ tranh ba mươi sáu thi tiên được vẽ năm 1836. Mỗi nhà thơ được vẽ trong một khung riêng, treo bên trong bái điện. Năm 1986 bộ tranh trở thành di sản văn hóa của quận Shinjuku. Bên ngoài điện thờ có bảng thông tin.',
          '"सान्जुरोक्कासेन" (छत्तीस कवि) भनेको वाका कविता लेख्ने ३६ जना प्रसिद्ध कवि हुन्। सुगा श्राइनमा सन् १८३६ मा बनाइएका यी कविहरूका चित्र छन्। हरेक कविलाई छुट्टाछुट्टै फ्रेममा चित्रित गरिएको छ र ती पूजा भवनभित्र झुन्ड्याइएका छन्। सन् १९८६ मा यी चित्रहरू सिन्जुकु सहरको सांस्कृतिक सम्पदा बने। मुख्य भवनबाहिर सूचना पाटी छ।',
          '"Tiga Puluh Enam Penyair Agung" adalah 36 penyair terkenal yang menulis puisi waka. Kuil Suga memiliki lukisan mereka yang dibuat pada tahun 1836. Setiap penyair dilukis dalam bingkai tersendiri, dan bingkai-bingkai itu digantung di dalam aula ibadah. Pada tahun 1986 lukisan ini menjadi cagar budaya Kota Shinjuku. Di luar bangunan kuil ada papan informasi.',
          '"ဆန်ဂျူးရိုက်ကာဆဲန်" ဆိုတာ ဝါကာ ကဗျာ ရေးဖွဲ့တဲ့ နာမည်ကျော် ကဗျာဆရာ ၃၆ ယောက်ကို ဆိုလိုပါတယ်။ ဆူဂါ နတ်ကွန်းမှာ ၁၈၃၆ ခုနှစ်က ရေးဆွဲခဲ့တဲ့ သူတို့ရဲ့ ပန်းချီကားတွေ ရှိပါတယ်။ တစ်ယောက်ချင်းစီကို သီးခြား ဘောင်ထဲမှာ ရေးဆွဲထားပြီး ဝတ်ပြုဆောင်ထဲမှာ ချိတ်ဆွဲထားပါတယ်။ ၁၉၈၆ ခုနှစ်မှာ ရှင်ဂျူကု မြို့ရဲ့ ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာပါတယ်။ နတ်ကွန်းဆောင်ရဲ့ အပြင်ဘက်မှာ သတင်းဆိုင်းဘုတ် ရှိပါတယ်။'
        ),
        sources: ['suga-official-kasen', 'suga-shinjuku-bunkazai', 'suga-osm']
      },
      {
        id: 'yotsuya', title: '{坂|さか}とお{寺|てら}の{町|まち}、{四谷|よつや}',
        text: T(
          '{四谷|よつや}は、{高|たか}い{土地|とち}（{台地|だいち}）と{低|ひく}い{土地|とち}（{谷|たに}）があって、{高|たか}さの{違|ちが}いが{大|おお}きい{町|まち}です。{谷|たに}のまわりの{台地|だいち}の{上|うえ}に、{神社|じんじゃ}やお{寺|てら}がたくさんあります。{新宿区|しんじゅくく}は、この{辺|あた}りを{江戸時代|えどじだい}の{初|はじ}めからの「{寺町|てらまち}」の{様子|ようす}が{残|のこ}る{所|ところ}だと{説明|せつめい}しています。だから{坂|さか}や{階段|かいだん}が{多|おお}く、{坂|さか}には{名前|なまえ}がついています。{近|ちか}くの{東福院坂|とうふくいんざか}は、お{寺|てら}の{名前|なまえ}から{名前|なまえ}がついたと{言|い}われています。',
          'Yotsuya is a town with high ground (plateaus) and low ground (valleys), so the differences in height are large. Many shrines and temples stand on the plateaus around the valleys. Shinjuku City describes this area as a place that keeps the look of a "temple town" from the early Edo period. That is why there are many slopes and stairs, and the slopes have names. The nearby Tofukuin-zaka is said to be named after a temple.',
          '四谷有高地（台地）和低地（山谷），高低差很大。山谷周围的台地上有很多神社和寺院。新宿区介绍说，这一带保留着江户时代初期以来"寺町"的风貌。所以这里坡道和台阶很多，坡道都有名字。附近的东福院坂据说是以寺院的名字命名的。',
          '요쓰야는 높은 땅(대지)과 낮은 땅(골짜기)이 있어 높낮이 차이가 큰 동네입니다. 골짜기를 둘러싼 대지 위에 신사와 절이 많이 있습니다. 신주쿠구는 이 일대를 에도 시대 초기부터의 "절 마을(데라마치)" 모습이 남아 있는 곳이라고 설명합니다. 그래서 비탈길과 계단이 많고, 비탈길에는 이름이 붙어 있습니다. 근처의 도후쿠인자카는 절 이름에서 이름이 붙었다고 합니다.',
          'Yotsuya là khu phố có vùng đất cao (cao nguyên) và vùng đất thấp (thung lũng), nên độ chênh cao rất lớn. Trên các cao nguyên quanh thung lũng có rất nhiều đền và chùa. Quận Shinjuku giới thiệu khu vực này là nơi còn giữ dáng vẻ "phố chùa" từ đầu thời Edo. Vì thế ở đây có nhiều dốc và bậc thang, và các con dốc đều có tên. Dốc Tofukuin-zaka gần đây được cho là đặt theo tên một ngôi chùa.',
          'योत्सुयामा अग्लो जमिन (पठार) र होचो जमिन (उपत्यका) छन्, त्यसैले उचाइको फरक धेरै छ। उपत्यका वरिपरिका पठारमाथि धेरै शिन्तो मन्दिर र बौद्ध मन्दिर छन्। सिन्जुकु सहरले यस क्षेत्रलाई एदो कालको सुरुदेखिको "मन्दिर टोल" (तेरामाचि) को स्वरूप बाँकी रहेको ठाउँ भनेर वर्णन गरेको छ। त्यसैले यहाँ धेरै उकाला र भर्‍याङ छन्, र उकालाहरूका नाम छन्। नजिकैको तोफुकुइन-जाकाको नाम एउटा बौद्ध मन्दिरको नामबाट राखिएको भनिन्छ।',
          'Yotsuya memiliki dataran tinggi dan lembah, sehingga perbedaan tingginya besar. Banyak kuil Shinto dan kuil Buddha berdiri di dataran tinggi yang mengelilingi lembah. Kota Shinjuku menjelaskan daerah ini sebagai tempat yang masih menyimpan suasana "kota kuil" (teramachi) sejak awal zaman Edo. Karena itu ada banyak tanjakan dan tangga, dan tanjakan-tanjakan itu punya nama. Tofukuin-zaka di dekat sini konon dinamai dari nama sebuah kuil Buddha.',
          'ယိုဆုယမှာ မြင့်တဲ့မြေ (ကုန်းပြင်မြင့်) နဲ့ နိမ့်တဲ့မြေ (ချိုင့်ဝှမ်း) ရှိလို့ အမြင့်ကွာခြားချက် ကြီးပါတယ်။ ချိုင့်ဝှမ်းကို ဝိုင်းထားတဲ့ ကုန်းပြင်မြင့်ပေါ်မှာ နတ်ကွန်းတွေ၊ ဘုန်းကြီးကျောင်းတွေ အများကြီး ရှိပါတယ်။ ရှင်ဂျူကု မြို့က ဒီဒေသကို အဲဒိုခေတ် အစောပိုင်းကတည်းက "ဘုန်းကြီးကျောင်း ရပ်ကွက်" (တဲရာမချိ) ပုံစံ ကျန်ရှိနေတဲ့ နေရာလို့ ရှင်းပြထားပါတယ်။ ဒါကြောင့် ကုန်းစောင်းတွေ၊ လှေကားတွေ များပြီး ကုန်းစောင်းတွေမှာ နာမည်တွေ ရှိပါတယ်။ အနီးက တိုးဖူကုအင်း-ဇာကာဟာ ဘုန်းကြီးကျောင်း နာမည်ကနေ နာမည်ပေးခဲ့တယ်လို့ ဆိုကြပါတယ်။'
        ),
        sources: ['suga-shinjuku-keikan', 'suga-gsi', 'suga-4travel']
      },
      {
        id: 'seichi', title: '{階段|かいだん}が{有名|ゆうめい}になった{理由|りゆう}',
        text: T(
          '{須賀神社|すがじんじゃ}の{下|した}の{階段|かいだん}は、アニメ{映画|えいが}「{君|きみ}の{名|な}は。」に{出|で}てくる{階段|かいだん}に{似|に}ていると{言|い}われ、{写真|しゃしん}を{撮|と}りに{来|く}る{人|ひと}が{多|おお}くなりました。でも、ここは{神社|じんじゃ}の{参道|さんどう}で、{近|ちか}くに{住|す}む{人|ひと}が{毎日|まいにち}{使|つか}う{道|みち}です。{静|しず}かにして、{階段|かいだん}をふさがないで、{停|と}めてある{自転車|じてんしゃ}は{動|うご}かさないようにしましょう。',
          'The stairs below Suga Shrine are said to look like stairs in the anime film "Your Name.", and many people now come to take photos. But this is the approach to a shrine and a road that local people use every day. Be quiet, do not block the stairs, and do not move parked bicycles.',
          '须贺神社下方的台阶据说很像动画电影《你的名字。》中的台阶，于是很多人来这里拍照。但这里是神社的参道，也是附近居民每天走的路。请保持安静，不要堵住台阶，也不要移动停放的自行车。',
          '스가 신사 아래의 계단은 애니메이션 영화 〈너의 이름은.〉에 나오는 계단과 닮았다고 하여, 사진을 찍으러 오는 사람이 많아졌습니다. 하지만 이곳은 신사의 참배길이고, 근처 주민이 매일 쓰는 길입니다. 조용히 하고, 계단을 막지 말고, 세워 둔 자전거는 옮기지 않도록 해요.',
          'Bậc thang bên dưới đền Suga được cho là giống cầu thang trong phim hoạt hình "Your Name – Tên cậu là gì?", nên nay có nhiều người đến chụp ảnh. Nhưng đây là lối vào đền và là con đường người dân quanh đây đi lại mỗi ngày. Hãy giữ yên lặng, đừng chắn lối cầu thang và đừng di chuyển xe đạp đang đỗ.',
          'सुगा श्राइनमुनिको भर्‍याङ एनिमे चलचित्र "Your Name." मा देखिने भर्‍याङजस्तै छ भनिएपछि धेरै मानिस फोटो खिच्न आउन थालेका छन्। तर यो मन्दिर जाने बाटो हो, र नजिकै बस्ने मानिसहरूले हरेक दिन प्रयोग गर्ने बाटो पनि हो। चुपचाप रहनुहोस्, भर्‍याङ नछेक्नुहोस्, र पार्क गरिएका साइकल नसार्नुहोस्।',
          'Tangga di bawah Kuil Suga disebut mirip dengan tangga dalam film anime "Your Name.", sehingga kini banyak orang datang untuk berfoto. Namun ini adalah jalan masuk kuil dan jalan yang dipakai warga sekitar setiap hari. Jagalah ketenangan, jangan menghalangi tangga, dan jangan memindahkan sepeda yang diparkir.',
          'ဆူဂါ နတ်ကွန်းအောက်က လှေကားဟာ အန်နီမေး ရုပ်ရှင် "Your Name." ထဲက လှေကားနဲ့ တူတယ်လို့ ပြောကြတာကြောင့် ဓာတ်ပုံရိုက်ဖို့ လာတဲ့ လူတွေ များလာပါတယ်။ ဒါပေမဲ့ ဒီနေရာဟာ နတ်ကွန်းကို သွားတဲ့ လမ်းဖြစ်ပြီး အနီးမှာ နေထိုင်သူတွေ နေ့တိုင်း သုံးတဲ့ လမ်းလည်း ဖြစ်ပါတယ်။ တိတ်တိတ်နေပါ၊ လှေကားကို မပိတ်ပါနဲ့၊ ရပ်ထားတဲ့ စက်ဘီးတွေကို မရွှေ့ပါနဲ့။'
        ),
        sources: ['suga-osm', 'suga-tofugu', 'suga-japantravel', 'suga-snowmonkey']
      }
    ],

    vocab: [
      { id: 'kaidan', jp: '{階段|かいだん}', jlpt: 'N5', meaning: M('stairs', '楼梯，台阶', '계단', 'cầu thang, bậc thang', 'भर्‍याङ', 'tangga', 'လှေကား') },
      { id: 'saka', jp: '{坂|さか}', jlpt: '-', meaning: M('slope, hill', '坡', '비탈길', 'con dốc', 'उकालो', 'tanjakan', 'ကုန်းစောင်း') },
      { id: 'noboru', jp: '{上|のぼ}る', jlpt: 'N5', meaning: M('to go up, to climb', '上，登', '올라가다', 'đi lên, leo lên', 'चढ्नु', 'naik, mendaki', 'တက်သည်') },
      { id: 'oriru', jp: '{下|お}りる', jlpt: 'N5', meaning: M('to go down', '下（去）', '내려가다', 'đi xuống', 'झर्नु', 'turun', 'ဆင်းသည်') },
      { id: 'tesuri', jp: '{手|て}すり', jlpt: '-', meaning: M('handrail', '扶手', '난간', 'tay vịn', 'रेलिङ (समात्ने डन्डी)', 'pegangan tangan', 'လက်ရန်း') },
      { id: 'jinja', jp: '{神社|じんじゃ}', jlpt: 'N4', meaning: M('Shinto shrine', '神社', '신사', 'đền Thần đạo', 'शिन्तो मन्दिर (श्राइन)', 'kuil Shinto', 'ရှင်တိုး နတ်ကွန်း') },
      { id: 'otera', jp: 'お{寺|てら}', jlpt: 'N4', meaning: M('Buddhist temple', '寺院', '절', 'chùa', 'बौद्ध मन्दिर', 'kuil Buddha', 'ဘုန်းကြီးကျောင်း') },
      { id: 'torii', jp: '{鳥居|とりい}', jlpt: '-', meaning: M('torii (shrine gate)', '鸟居（神社的门）', '도리이(신사의 문)', 'cổng torii (cổng đền)', 'तोरी (मन्दिरको ढोका)', 'torii (gerbang kuil)', 'တိုရိအိ (နတ်ကွန်း မုခ်ဦး)') },
      { id: 'temizu', jp: '{手水|てみず}', jlpt: '-', meaning: M('purifying hands and mouth with water at a shrine', '（神社的）净手漱口', '데미즈(손과 입을 씻는 것)', 'rửa tay và súc miệng ở đền', 'मन्दिरमा पानीले हात र मुख सफा गर्नु', 'membasuh tangan dan mulut di kuil', 'နတ်ကွန်းမှာ လက်နဲ့ ပါးစပ် ရေနဲ့ သန့်စင်ခြင်း') },
      { id: 'ichirei', jp: '{一礼|いちれい}', jlpt: '-', meaning: M('one bow', '行一礼', '한 번 절함', 'cúi chào một lần', 'एक पटक शिर झुकाउनु', 'membungkuk sekali', 'တစ်ကြိမ် ဦးညွှတ်ခြင်း') },
      { id: 'saisen', jp: 'お{賽銭|さいせん}', jlpt: '-', meaning: M('money offering at a shrine or temple', '香油钱', '새전(참배 때 넣는 돈)', 'tiền công đức', 'मन्दिरमा चढाउने पैसा', 'uang persembahan', 'အလှူငွေ') },
      { id: 'jutakugai', jp: '{住宅街|じゅうたくがい}', jlpt: '-', meaning: M('residential area', '住宅区', '주택가', 'khu dân cư', 'आवासीय क्षेत्र', 'permukiman', 'လူနေရပ်ကွက်') },
      { id: 'shizuka', jp: '{静|しず}か', jlpt: 'N5', meaning: M('quiet', '安静', '조용하다', 'yên tĩnh', 'शान्त', 'tenang, sepi', 'တိတ်ဆိတ်သော') },
      { id: 'keshiki', jp: '{景色|けしき}', jlpt: 'N4', meaning: M('view, scenery', '景色', '경치', 'phong cảnh', 'दृश्य', 'pemandangan', 'ရှုခင်း') },
      { id: 'tani', jp: '{谷|たに}', jlpt: '-', meaning: M('valley', '山谷', '골짜기', 'thung lũng', 'उपत्यका', 'lembah', 'ချိုင့်ဝှမ်း') },
      { id: 'jitensha', jp: '{自転車|じてんしゃ}', jlpt: 'N5', meaning: M('bicycle', '自行车', '자전거', 'xe đạp', 'साइकल', 'sepeda', 'စက်ဘီး') }
    ],

    conversations: [
      {
        id: 'sg-way', place: 'suga-jinja', checkpoint: 'otokozaka-top', icon: '🧭',
        title: '{神社|じんじゃ}はどちらですか',
        subtitle: M('Which way is the shrine?', '神社在哪边？', '신사는 어느 쪽이에요?', 'Đền ở phía nào ạ?', 'मन्दिर कता छ?', 'Kuilnya ke arah mana?', 'နတ်ကွန်းက ဘယ်ဘက်မှာလဲ။'),
        partner: '{公園|こうえん}にいる{人|ひと}',
        steps: [
          {
            situation: '{階段|かいだん}を{上|のぼ}って、{上|うえ}の{公園|こうえん}に{着|つ}きました。{須賀神社|すがじんじゃ}に{行|い}きたいです。{公園|こうえん}にいる{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、{須賀神社|すがじんじゃ}はどちらですか。', ok: true, hint: '「どちらですか」は、{行|い}く{方向|ほうこう}をていねいに{聞|き}く{言葉|ことば}です。' },
              { text: '{須賀神社|すがじんじゃ}はいつですか。', hint: '「いつ」は{時間|じかん}を{聞|き}く{言葉|ことば}です。{場所|ばしょ}を{聞|き}きましょう。' },
              { text: '{須賀神社|すがじんじゃ}が{好|す}きです。', hint: '{質問|しつもん}の{形|かたち}にしましょう。' }
            ]
          },
          {
            line: 'この{細|ほそ}い{道|みち}をまっすぐ{行|い}くと、{鳥居|とりい}がありますよ。すぐ{近|ちか}くです。', en: 'Go straight along this narrow path and you will find the torii. It is very close.',
            zh: '沿着这条小路一直走，就有鸟居。很近的。', ko: '이 좁은 길을 똑바로 가면 도리이가 있어요. 바로 근처예요.', vi: 'Cứ đi thẳng con đường nhỏ này là thấy cổng torii. Gần lắm.',
            ne: 'यो साँघुरो बाटो सिधै जानुभयो भने तोरी आउँछ। एकदम नजिकै छ।', id: 'Kalau jalan lurus lewat jalan kecil ini, ada torii. Dekat sekali.', my: 'ဒီလမ်းကျဉ်းလေးအတိုင်း တည့်တည့် သွားရင် တိုရိအိ ရှိပါတယ်။ အရမ်းနီးပါတယ်။',
            choices: [
              { text: 'まっすぐですね。ありがとうございます。', ok: true },
              { text: 'じゃあ、{階段|かいだん}を{下|お}ります。', hint: '{神社|じんじゃ}は{階段|かいだん}の{下|した}ではありません。「まっすぐ」と{言|い}っていました。' },
              { text: '{鳥居|とりい}はいくらですか。', hint: '{道|みち}を{教|おし}えてもらいました。お{礼|れい}を{言|い}いましょう。' }
            ]
          }
        ]
      },
      {
        id: 'sg-temizu', place: 'suga-jinja', checkpoint: 'torii', icon: '🪣',
        title: '{手水|てみず}のしかたを{教|おし}えていただけませんか',
        subtitle: M('Could you show me how to do temizu?', '能教我怎么净手吗？', '데미즈 하는 방법을 가르쳐 주시겠어요?', 'Anh/chị chỉ giúp tôi cách làm temizu được không?', 'तेमिजु कसरी गर्ने सिकाइदिनुहुन्छ?', 'Bisakah Anda mengajari saya cara temizu?', 'တဲမိဇု လုပ်နည်းကို သင်ပေးနိုင်မလား။'),
        partner: '{神社|じんじゃ}の{人|ひと}',
        steps: [
          {
            situation: '{鳥居|とりい}の{前|まえ}で{一礼|いちれい}しました。{手水舎|てみずや}に{来|き}ましたが、しかたがわかりません。',
            choices: [
              { text: 'すみません、{手水|てみず}のしかたを{教|おし}えていただけませんか。', ok: true, hint: '「〜ていただけませんか」は、ていねいに{頼|たの}む{言|い}い{方|かた}です。' },
              { text: '{手水|てみず}をしてもいいですか。', hint: 'しかたがわからないので、{教|おし}えてほしいと{頼|たの}みましょう。' },
              { text: '{水|みず}を{飲|の}みます。', hint: '{手水|てみず}の{水|みず}は{飲|の}む{水|みず}ではありません。' }
            ]
          },
          {
            line: 'いいですよ。まず、{右手|みぎて}で{柄杓|ひしゃく}を{持|も}って、{左手|ひだりて}を{清|きよ}めます。それから、{左手|ひだりて}に{持|も}ちかえます。', en: 'Sure. First, hold the ladle in your right hand and rinse your left hand. Then switch it to your left hand.',
            zh: '好的。首先右手拿长柄勺，洗净左手。然后换到左手拿。', ko: '좋아요. 먼저 오른손으로 국자를 들고 왼손을 씻어요. 그다음에 왼손으로 바꿔 들어요.', vi: 'Được thôi. Trước tiên cầm gáo bằng tay phải và rửa tay trái. Sau đó đổi gáo sang tay trái.',
            ne: 'हुन्छ। पहिले दाहिने हातले डाडु समातेर देब्रे हात पखाल्नुहोस्। त्यसपछि डाडु देब्रे हातमा सार्नुहोस्।', id: 'Boleh. Pertama, pegang gayung dengan tangan kanan dan basuh tangan kiri. Lalu pindahkan ke tangan kiri.', my: 'ရပါတယ်။ ပထမ ညာလက်နဲ့ ယောက်မကို ကိုင်ပြီး ဘယ်လက်ကို ဆေးပါ။ ပြီးရင် ဘယ်လက်ကို ပြောင်းကိုင်ပါ။',
            choices: [
              { text: '{次|つぎ}は{右手|みぎて}を{清|きよ}めるんですね。', ok: true },
              { text: '{次|つぎ}は{柄杓|ひしゃく}で{水|みず}を{飲|の}むんですね。', hint: '{柄杓|ひしゃく}に{口|くち}をつけません。{口|くち}は{左|ひだり}の{手|て}のひらに{水|みず}を{受|う}けてすすぎます。' },
              { text: '{次|つぎ}は{二拝二拍手一拝|にはいにはくしゅいっぱい}ですね。', hint: 'それはお{賽銭|さいせん}の{前|まえ}でします。{手水|てみず}はまだ{終|お}わっていません。' }
            ]
          }
        ]
      },
      {
        id: 'sg-photo', place: 'suga-jinja', checkpoint: 'otokozaka-bottom', icon: '📷',
        title: '{次|つぎ}に{撮|と}ってもいいですか',
        subtitle: M('May I take my photo next?', '下一个可以让我拍吗？', '다음에 제가 찍어도 될까요?', 'Tiếp theo tôi chụp được không?', 'अब म फोटो खिच्न सक्छु?', 'Boleh saya memotret berikutnya?', 'နောက်တစ်ယောက် ကျွန်တော်/ကျွန်မ ရိုက်လို့ ရမလား။'),
        partner: '{写真|しゃしん}を{撮|と}っている{人|ひと}',
        steps: [
          {
            situation: '{階段|かいだん}の{下|した}に{着|つ}きました。{写真|しゃしん}を{撮|と}りたいですが、{前|まえ}の{人|ひと}が{撮|と}っています。',
            choices: [
              { text: 'すみません、{終|お}わったら、{次|つぎ}に{撮|と}ってもいいですか。', ok: true, hint: '「〜たら」と「〜てもいいですか」で、{順番|じゅんばん}を{待|ま}って{聞|き}きます。' },
              { text: '{早|はや}くどいてください。', hint: 'これは{失礼|しつれい}な{言|い}い{方|かた}です。{順番|じゅんばん}を{待|ま}ちましょう。' },
              { text: '{階段|かいだん}の{真|ま}ん{中|なか}で{待|ま}ちます。', hint: '{階段|かいだん}の{真|ま}ん{中|なか}にいると、{上|のぼ}る{人|ひと}や{下|お}りる{人|ひと}が{通|とお}れません。' }
            ]
          },
          {
            line: 'どうぞ。もう{終|お}わりました。そこに{自転車|じてんしゃ}がありますから、{気|き}をつけてくださいね。', en: 'Go ahead. I have finished. There is a bicycle there, so please be careful.',
            zh: '请吧，我已经拍完了。那里有自行车，请小心哦。', ko: '먼저 하세요. 저는 다 찍었어요. 거기 자전거가 있으니 조심하세요.', vi: 'Mời bạn. Tôi chụp xong rồi. Ở đó có xe đạp, nên cẩn thận nhé.',
            ne: 'खिच्नुहोस्। मेरो सकियो। त्यहाँ साइकल छ, ध्यान दिनुहोला।', id: 'Silakan. Saya sudah selesai. Di situ ada sepeda, jadi hati-hati, ya.', my: 'ရိုက်ပါ။ ကျွန်တော် ပြီးသွားပါပြီ။ အဲဒီမှာ စက်ဘီး ရှိလို့ သတိထားပါနော်။',
            choices: [
              { text: 'ありがとうございます。{自転車|じてんしゃ}は{動|うご}かさないで{撮|と}ります。', ok: true },
              { text: '{自転車|じてんしゃ}をあっちに{動|うご}かします。', hint: '{停|と}めてある{自転車|じてんしゃ}は、ほかの{人|ひと}のものです。{動|うご}かしません。' },
              { text: '1{時間|じかん}ぐらい{撮|と}ります。', hint: '{待|ま}っている{人|ひと}がいます。{短|みじか}く{撮|と}って、ゆずりましょう。' }
            ]
          }
        ]
      }
    ],

    quiz: [
      {
        id: 'sg-q1', q: '「階段」の{読|よ}み{方|かた}はどれですか。',
        choices: ['かいだん', 'かいたん', 'けいだん'], answer: 0,
        explain: T('「{階段|かいだん}」と{読|よ}みます。「{階段|かいだん}を{上|のぼ}る」「{階段|かいだん}を{下|お}りる」と{言|い}います。', 'It is read "kaidan" (stairs). You say "kaidan o noboru" (go up the stairs) and "kaidan o oriru" (go down the stairs).', '读作"かいだん"（楼梯）。说"階段を上る"（上楼梯）、"階段を下りる"（下楼梯）。', '"かいだん"(계단)이라고 읽습니다. "階段を上る"(계단을 오르다), "階段を下りる"(계단을 내려가다)라고 합니다.', 'Đọc là "kaidan" (cầu thang). Nói "kaidan o noboru" (đi lên cầu thang) và "kaidan o oriru" (đi xuống cầu thang).', '"काइदान" (भर्‍याङ) पढिन्छ। "काइदान ओ नोबोरु" (भर्‍याङ चढ्नु) र "काइदान ओ ओरिरु" (भर्‍याङ झर्नु) भनिन्छ।', 'Dibaca "kaidan" (tangga). Kita bilang "kaidan o noboru" (naik tangga) dan "kaidan o oriru" (turun tangga).', '"ခိုင်ဒန်" (လှေကား) လို့ ဖတ်ပါတယ်။ "ခိုင်ဒန် အို နိုဘိုရု" (လှေကား တက်သည်)၊ "ခိုင်ဒန် အို အိုရိရု" (လှေကား ဆင်းသည်) လို့ ပြောပါတယ်။')
      },
      {
        id: 'sg-q2', q: '「鳥居」の{読|よ}み{方|かた}はどれですか。',
        choices: ['とりい', 'ちょうきょ', 'とりきょ'], answer: 0,
        explain: T('「{鳥居|とりい}」と{読|よ}みます。{神社|じんじゃ}の{入|い}り{口|ぐち}にある{門|もん}です。{前|まえ}で{一礼|いちれい}してから{入|はい}ります。', 'It is read "torii": the gate at the entrance of a shrine. Bow once in front of it before you enter.', '读作"とりい"，是神社入口的门。在前面行一礼后再进去。', '"とりい"라고 읽습니다. 신사 입구에 있는 문입니다. 앞에서 한 번 인사하고 들어갑니다.', 'Đọc là "torii", cổng ở lối vào đền. Cúi chào một lần trước cổng rồi mới vào.', '"तोरी" पढिन्छ। यो मन्दिरको प्रवेशद्वारमा हुने ढोका हो। अगाडि एक पटक शिर झुकाएर मात्र भित्र पस्नुहोस्।', 'Dibaca "torii": gerbang di pintu masuk kuil. Membungkuklah sekali di depannya sebelum masuk.', '"တိုရိအိ" လို့ ဖတ်ပါတယ်။ နတ်ကွန်း ဝင်ပေါက်က မုခ်ဦးပါ။ ရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီးမှ ဝင်ပါ။')
      },
      {
        id: 'sg-q3', q: '{男坂|おとこざか}の{階段|かいだん}の{上|うえ}と{下|した}では、{高|たか}さがどのくらい{違|ちが}いますか。',
        choices: ['{約|やく}1メートル', '{約|やく}7.5メートル', '{約|やく}50メートル'], answer: 1,
        explain: T('{地図|ちず}のデータでは、{下|した}が{約|やく}21.9メートル、{上|うえ}が{約|やく}29.4メートルで、{約|やく}7.5メートル{違|ちが}います。{台地|だいち}と{谷|たに}の{間|あいだ}を{上|のぼ}る{階段|かいだん}です。', 'According to map data, the bottom is about 21.9 m and the top about 29.4 m above sea level, a difference of about 7.5 m. The stairs climb between the valley and the plateau.', '根据地图数据，下面海拔约21.9米，上面约29.4米，相差约7.5米。这是连接山谷和台地的台阶。', '지도 데이터로는 아래가 약 21.9m, 위가 약 29.4m로, 약 7.5m 차이 납니다. 골짜기와 대지 사이를 오르는 계단입니다.', 'Theo dữ liệu bản đồ, chân cầu thang cao khoảng 21,9 m và đỉnh khoảng 29,4 m so với mực nước biển, chênh nhau khoảng 7,5 m. Đây là cầu thang nối thung lũng với cao nguyên.', 'नक्साको तथ्याङ्कअनुसार तल करिब २१.९ मिटर र माथि करिब २९.४ मिटर उचाइ छ, अर्थात् करिब ७.५ मिटरको फरक। यो उपत्यकाबाट पठारसम्म चढ्ने भर्‍याङ हो।', 'Menurut data peta, ujung bawah sekitar 21,9 m dan ujung atas sekitar 29,4 m di atas permukaan laut, selisih sekitar 7,5 m. Tangga ini naik dari lembah ke dataran tinggi.', 'မြေပုံ ဒေတာအရ အောက်က ပင်လယ်ရေမျက်နှာပြင်အထက် ၂၁.၉ မီတာလောက်၊ အပေါ်က ၂၉.၄ မီတာလောက် ဖြစ်လို့ ၇.၅ မီတာလောက် ကွာပါတယ်။ ချိုင့်ဝှမ်းကနေ ကုန်းပြင်မြင့်ကို တက်တဲ့ လှေကားပါ။')
      },
      {
        id: 'sg-q4', q: '{須賀神社|すがじんじゃ}のお{参|まい}りのしかたは、どれですか。',
        choices: ['{二拝二拍手一拝|にはいにはくしゅいっぱい}', '{一拝一拍手|いっぱいいちはくしゅ}だけ', '{手|て}をたたかないで{三拝|さんぱい}'], answer: 0,
        explain: T('{須賀神社|すがじんじゃ}のホームページでは、お{賽銭|さいせん}の{前|まえ}で{一礼|いちれい}してから、「{二拝二拍手一拝|にはいにはくしゅいっぱい}」（2{回|かい}おじぎ、2{回|かい}{手|て}をたたく、1{回|かい}おじぎ）でお{参|まい}りすると{説明|せつめい}しています。', 'The Suga Shrine website says to bow once in front of the offering box, then worship with "two bows, two claps, one bow".', '须贺神社官网说明：在香油钱箱前行一礼后，以"二拜二拍手一拜"（鞠躬两次、拍手两次、鞠躬一次）参拜。', '스가 신사 홈페이지에서는 새전함 앞에서 한 번 인사한 뒤 "두 번 절, 두 번 박수, 한 번 절"로 참배한다고 설명합니다.', 'Trang web đền Suga hướng dẫn: cúi chào một lần trước hòm công đức, rồi viếng theo cách "hai lần cúi, hai lần vỗ tay, một lần cúi".', 'सुगा श्राइनको वेबसाइटअनुसार दान पेटिकाअगाडि एक पटक शिर झुकाएपछि "दुई पटक झुक्ने, दुई पटक ताली, एक पटक झुक्ने" गरेर पूजा गरिन्छ।', 'Situs web Kuil Suga menjelaskan: membungkuk sekali di depan kotak persembahan, lalu beribadah dengan "dua kali membungkuk, dua kali tepuk tangan, sekali membungkuk".', 'ဆူဂါ နတ်ကွန်း ဝက်ဘ်ဆိုက်မှာ အလှူပုံးရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီး "နှစ်ကြိမ် ဦးညွှတ်၊ နှစ်ကြိမ် လက်ခုပ်တီး၊ တစ်ကြိမ် ဦးညွှတ်" နဲ့ ဝတ်ပြုရတယ်လို့ ရှင်းပြထားပါတယ်။')
      },
      {
        id: 'sg-q5', q: '{手水|てみず}で、{最初|さいしょ}に{清|きよ}めるのはどこですか。',
        choices: ['{右手|みぎて}', '{左手|ひだりて}', '{口|くち}'], answer: 1,
        explain: T('{右手|みぎて}で{柄杓|ひしゃく}を{持|も}って、まず{左手|ひだりて}を{清|きよ}めます。{次|つぎ}に{右手|みぎて}、それから{口|くち}をすすぎます。', 'Hold the ladle in your right hand and rinse your left hand first. Next your right hand, then rinse your mouth.', '右手拿长柄勺，先洗净左手。接着洗右手，然后漱口。', '오른손으로 국자를 들고 먼저 왼손을 씻습니다. 다음에 오른손, 그다음에 입을 헹굽니다.', 'Cầm gáo bằng tay phải và rửa tay trái trước. Tiếp theo là tay phải, rồi súc miệng.', 'दाहिने हातले डाडु समातेर पहिले देब्रे हात पखालिन्छ। त्यसपछि दाहिने हात, अनि मुख कुल्ला गरिन्छ।', 'Pegang gayung dengan tangan kanan dan basuh tangan kiri lebih dulu. Lalu tangan kanan, kemudian berkumur.', 'ညာလက်နဲ့ ယောက်မကို ကိုင်ပြီး ပထမ ဘယ်လက်ကို ဆေးပါတယ်။ နောက် ညာလက်၊ ပြီးမှ ပါးစပ်ကို ပလုတ်ကျင်းပါတယ်။')
      },
      {
        id: 'sg-q6', q: '{須賀神社|すがじんじゃ}が{今|いま}の{場所|ばしょ}に{移|うつ}ったのは{何年|なんねん}ですか。',
        choices: ['1634{年|ねん}', '1868{年|ねん}', '1986{年|ねん}'], answer: 0,
        explain: T('1634{年|ねん}に、{江戸城|えどじょう}の{外堀|そとぼり}の{工事|こうじ}のため、{赤坂|あかさか}から{移|うつ}りました。1868{年|ねん}は「{須賀神社|すがじんじゃ}」という{名前|なまえ}になった{年|とし}です。', 'It moved from Akasaka in 1634 because of construction work on the outer moat of Edo Castle. 1868 is the year it took the name "Suga Shrine".', '1634年因江户城外护城河的工程从赤坂迁来。1868年是改名为"须贺神社"的年份。', '1634년에 에도성 바깥 해자 공사 때문에 아카사카에서 옮겨 왔습니다. 1868년은 "스가 신사"라는 이름이 된 해입니다.', 'Năm 1634, đền được dời từ Akasaka đến vì công trình hào ngoài của thành Edo. Năm 1868 là năm đền mang tên "Đền Suga".', 'सन् १६३४ मा एदो महलको बाहिरी खाडलको निर्माणका कारण यो आकासाकाबाट सारियो। सन् १८६८ चाहिँ "सुगा श्राइन" नाम राखिएको वर्ष हो।', 'Kuil ini pindah dari Akasaka pada tahun 1634 karena pembangunan parit luar Kastel Edo. Tahun 1868 adalah tahun kuil ini diberi nama "Kuil Suga".', '၁၆၃၄ ခုနှစ်မှာ အဲဒိုရဲတိုက်ရဲ့ အပြင်ကျုံး လုပ်ငန်းကြောင့် အာခါဆာကာကနေ ပြောင်းလာခဲ့ပါတယ်။ ၁၈၆၈ ခုနှစ်က "ဆူဂါ နတ်ကွန်း" ဆိုတဲ့ နာမည် ဖြစ်လာတဲ့ နှစ်ပါ။')
      },
      {
        id: 'sg-q7', q: '「{東福院坂|とうふくいんざか}」という{名前|なまえ}は、{何|なに}からついたと{言|い}われていますか。',
        choices: ['{坂|さか}の{途中|とちゅう}にあるお{寺|てら}の{名前|なまえ}', '{近|ちか}くの{川|かわ}の{名前|なまえ}', '{有名|ゆうめい}な{店|みせ}の{名前|なまえ}'], answer: 0,
        explain: T('{坂|さか}の{途中|とちゅう}にあるお{寺|てら}「{東福院|とうふくいん}」から{名前|なまえ}がついたと{言|い}われています。{天王社|てんのうしゃ}（{今|いま}の{須賀神社|すがじんじゃ}）があったので、「{天王坂|てんのうざか}」とも{呼|よ}ばれます。', 'It is said to be named after Tofukuin, a temple along the slope. Because Tenno-sha (today\'s Suga Shrine) was nearby, it is also called "Tenno-zaka".', '据说坡名来自坡道中途的寺院"东福院"。因为附近有天王社（现在的须贺神社），所以也叫"天王坂"。', '비탈 중간에 있는 절 "도후쿠인"에서 이름이 붙었다고 합니다. 덴노샤(지금의 스가 신사)가 있었기 때문에 "덴노자카"라고도 불립니다.', 'Người ta nói tên dốc lấy từ chùa Tofukuin nằm giữa dốc. Vì gần đó có Tenno-sha (nay là đền Suga), nên dốc cũng được gọi là "Tenno-zaka".', 'उकालोको बीचमा रहेको तोफुकुइन बौद्ध मन्दिरबाट यसको नाम राखिएको भनिन्छ। नजिकै तेन्नो-शा (अहिलेको सुगा श्राइन) भएकाले यसलाई "तेन्नो-जाका" पनि भनिन्छ।', 'Konon namanya diambil dari kuil Buddha Tofukuin di tengah tanjakan. Karena di dekatnya ada Tenno-sha (sekarang Kuil Suga), tanjakan ini juga disebut "Tenno-zaka".', 'ကုန်းစောင်းလမ်းတစ်ဝက်က တိုးဖူကုအင်း ဘုန်းကြီးကျောင်းကနေ နာမည်ပေးခဲ့တယ်လို့ ဆိုကြပါတယ်။ အနီးမှာ တဲန်နိုးရှ (အခု ဆူဂါ နတ်ကွန်း) ရှိခဲ့လို့ "တဲန်နိုး-ဇာကာ" လို့လည်း ခေါ်ပါတယ်။')
      },
      {
        id: 'sg-q8', q: '{階段|かいだん}で{写真|しゃしん}を{撮|と}る{人|ひと}が{多|おお}いとき、いいのはどれですか。',
        choices: ['{停|と}めてある{自転車|じてんしゃ}を{動|うご}かして{撮|と}る', '{短|みじか}く{撮|と}って、ほかの{人|ひと}にゆずる', '{階段|かいだん}の{真|ま}ん{中|なか}に{座|すわ}って{待|ま}つ'], answer: 1,
        explain: T('{同|おな}じ{場所|ばしょ}に{長|なが}くいないで、ほかの{人|ひと}にゆずります。{停|と}めてある{自転車|じてんしゃ}は{動|うご}かしません。{階段|かいだん}は{近|ちか}くの{人|ひと}も{使|つか}うので、ふさぎません。', 'Do not stay in the same spot for long; make room for others. Do not move parked bicycles. Local people use the stairs too, so do not block them.', '不要在同一个地方待太久，要让给别人。不要移动停放的自行车。附近居民也走这段台阶，所以不要堵住。', '같은 자리에 오래 있지 말고 다른 사람에게 양보합니다. 세워 둔 자전거는 옮기지 않습니다. 계단은 주민도 쓰니까 막지 않습니다.', 'Đừng đứng lâu một chỗ, hãy nhường cho người khác. Không di chuyển xe đạp đang đỗ. Người dân quanh đây cũng dùng cầu thang, nên đừng chắn lối.', 'एउटै ठाउँमा धेरै बेर नबसी अरूलाई ठाउँ दिनुहोस्। पार्क गरिएका साइकल नसार्नुहोस्। भर्‍याङ स्थानीय मानिसहरूले पनि प्रयोग गर्ने भएकाले नछेक्नुहोस्।', 'Jangan berlama-lama di satu tempat; beri kesempatan orang lain. Jangan memindahkan sepeda yang diparkir. Warga sekitar juga memakai tangga ini, jadi jangan menghalanginya.', 'နေရာတစ်ခုမှာ ကြာကြာ မနေဘဲ တခြားလူကို ဖယ်ပေးပါ။ ရပ်ထားတဲ့ စက်ဘီးတွေကို မရွှေ့ပါနဲ့။ အနီးက လူတွေလည်း လှေကားကို သုံးလို့ မပိတ်ပါနဲ့။')
      }
    ],

    missions: [
      {
        id: 'sg-m1', order: 1, checkpoint: 'otokozaka-top', type: 'visit', ref: '',
        title: '{上|うえ}から{町|まち}を{見|み}よう',
        goal: T('{男坂|おとこざか}の{上|うえ}に{立|た}って、{谷|たに}の{町|まち}の{景色|けしき}を{見|み}よう。', 'Stand at the top of the stairs and look at the view of the town in the valley.', '站在男坂上面，看看山谷里街道的景色吧。', '오토코자카 위에 서서 골짜기 동네의 경치를 보세요.', 'Đứng trên đỉnh Otokozaka và ngắm cảnh khu phố dưới thung lũng.', 'ओतोकोजाकाको माथि उभिएर उपत्यकाको टोलको दृश्य हेर्नुहोस्।', 'Berdirilah di atas Otokozaka dan lihat pemandangan kota di lembah.', 'အိုတိုကိုဇာကာရဲ့ အပေါ်မှာ ရပ်ပြီး ချိုင့်ဝှမ်းထဲက ရပ်ကွက်ရဲ့ ရှုခင်းကို ကြည့်ပါ။')
      },
      {
        id: 'sg-m2', order: 2, checkpoint: 'otokozaka-top', type: 'conversation', ref: 'sg-way',
        title: '{神社|じんじゃ}への{道|みち}を{聞|き}こう',
        goal: T('「どちらですか」を{使|つか}って、{神社|じんじゃ}への{道|みち}を{聞|き}こう。', 'Ask the way to the shrine using "dochira desu ka."', '用"どちらですか"问去神社的路。', '"どちらですか"를 써서 신사로 가는 길을 물어보세요.', 'Dùng "dochira desu ka" để hỏi đường đến đền.', '"दोचिरा देसु का" प्रयोग गरेर मन्दिर जाने बाटो सोध्नुहोस्।', 'Tanyakan jalan ke kuil dengan "dochira desu ka".', '"ဒိုချိရာ ဒက်စု ခ" ကို သုံးပြီး နတ်ကွန်းကို သွားတဲ့ လမ်း မေးကြည့်ပါ။')
      },
      {
        id: 'sg-m3', order: 3, checkpoint: 'torii', type: 'conversation', ref: 'sg-temizu',
        title: '{手水|てみず}のしかたを{教|おし}えてもらおう',
        goal: T('「〜ていただけませんか」を{使|つか}って、{手水|てみず}のしかたを{教|おし}えてもらおう。', 'Ask someone to show you how to do temizu using "...te itadakemasen ka."', '用"〜ていただけませんか"请别人教你怎么净手。', '"~ていただけませんか"를 써서 데미즈 하는 방법을 배워 보세요.', 'Dùng "...te itadakemasen ka" để nhờ người khác chỉ cách làm temizu.', '"...ते इतादाकेमासेन का" प्रयोग गरेर तेमिजु गर्ने तरिका सिकाइदिन अनुरोध गर्नुहोस्।', 'Mintalah diajari cara temizu dengan "...te itadakemasen ka".', '"...တဲ အိတာဒါခဲမာဆဲန် ခ" ကို သုံးပြီး တဲမိဇု လုပ်နည်းကို သင်ပေးဖို့ တောင်းဆိုပါ။')
      },
      {
        id: 'sg-m4', order: 4, checkpoint: 'shaden', type: 'quiz', ref: 'sg-q4',
        title: 'お{参|まい}りのしかた',
        goal: T('{社殿|しゃでん}の{前|まえ}でのお{参|まい}りのしかたを、クイズで{答|こた}えよう。', 'Answer in a quiz how to worship in front of the shrine hall.', '通过测验回答在社殿前怎样参拜。', '사전 앞에서 참배하는 방법을 퀴즈로 답해 보세요.', 'Trả lời qua câu đố: cách viếng trước điện thờ.', 'मुख्य भवनअगाडि कसरी पूजा गर्ने, प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Jawab di kuis: cara beribadah di depan bangunan kuil.', 'နတ်ကွန်းဆောင်ရှေ့မှာ ဘယ်လို ဝတ်ပြုရမလဲ ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'sg-m5', order: 5, checkpoint: 'otokozaka-bottom', type: 'conversation', ref: 'sg-photo',
        title: '{順番|じゅんばん}を{待|ま}って{撮|と}ろう',
        goal: T('「〜たら、〜てもいいですか」を{使|つか}って、{順番|じゅんばん}を{待|ま}って{写真|しゃしん}を{撮|と}ろう。', 'Wait your turn and ask to take a photo using "...tara, ...te mo ii desu ka."', '用"〜たら、〜てもいいですか"，排队等候再拍照。', '"~たら、~てもいいですか"를 써서 차례를 기다렸다가 사진을 찍어 보세요.', 'Dùng "...tara, ...te mo ii desu ka" để chờ đến lượt rồi chụp ảnh.', '"...तारा, ...ते मो इइ देसु का" प्रयोग गरेर पालो पर्खेर फोटो खिच्नुहोस्।', 'Tunggu giliran dan minta izin berfoto dengan "...tara, ...te mo ii desu ka".', '"...တာရ၊ ...တဲ မို အီး ဒက်စု ခ" ကို သုံးပြီး အလှည့်စောင့်ပြီးမှ ဓာတ်ပုံရိုက်ပါ။')
      },
      {
        id: 'sg-m6', order: 6, checkpoint: 'tofukuin-zaka', type: 'culture', ref: 'yotsuya',
        title: '{坂|さか}の{名前|なまえ}を{知|し}ろう',
        goal: T('{四谷|よつや}に{坂|さか}やお{寺|てら}が{多|おお}い{理由|りゆう}を{読|よ}もう。', 'Read why Yotsuya has so many slopes and temples.', '阅读为什么四谷有很多坡道和寺院。', '요쓰야에 비탈길과 절이 많은 이유를 읽어 보세요.', 'Đọc xem vì sao Yotsuya có nhiều dốc và chùa.', 'योत्सुयामा किन धेरै उकाला र मन्दिर छन् भनेर पढ्नुहोस्।', 'Baca mengapa di Yotsuya banyak tanjakan dan kuil.', 'ယိုဆုယမှာ ဘာကြောင့် ကုန်းစောင်းတွေ၊ ဘုန်းကြီးကျောင်းတွေ များလဲ ဖတ်ပါ။')
      }
    ],

    manners: [
      {
        id: 'quiet', sources: ['suga-japantravel', 'suga-tofugu'],
        text: T('{人|ひと}が{住|す}んでいる{静|しず}かな{町|まち}。{大|おお}きな{声|こえ}を{出|だ}さない。{家|いえ}の{前|まえ}や{駐車場|ちゅうしゃじょう}に{入|はい}らない。{近|ちか}くの{人|ひと}や{家|いえ}が{写|うつ}らないように{気|き}をつける。', 'A quiet town where people live. Do not be loud. Do not go onto the fronts of houses or into parking lots. Take care not to photograph local people or their homes.', '这里是居民生活的安静街区。不要大声喧哗。不要进入别人家门前或停车场。注意不要拍到附近居民或住宅。', '사람이 사는 조용한 동네. 큰 소리를 내지 않는다. 집 앞이나 주차장에 들어가지 않는다. 주민이나 집이 찍히지 않도록 조심한다.', 'Khu phố yên tĩnh có người sinh sống. Không nói to. Không đi vào trước cửa nhà hay bãi đỗ xe. Chú ý không chụp người dân hay nhà của họ.', 'मानिसहरू बस्ने शान्त टोल। ठूलो स्वरले नबोल्ने। घरअगाडि वा पार्किङभित्र नपस्ने। स्थानीय मानिस वा घर फोटोमा नपरून् भनेर ध्यान दिने।', 'Lingkungan tenang yang dihuni warga. Jangan berisik. Jangan masuk ke depan rumah atau tempat parkir. Hati-hati agar warga atau rumah mereka tidak ikut terfoto.', 'လူနေတဲ့ တိတ်ဆိတ်တဲ့ ရပ်ကွက်ပါ။ ကျယ်ကျယ် မအော်ရ။ အိမ်ရှေ့ ဒါမှမဟုတ် ကားပါကင်ထဲ မဝင်ရ။ အနီးက လူတွေ၊ အိမ်တွေ ပုံထဲ မပါအောင် သတိထားပါ။')
      },
      {
        id: 'stairs', sources: ['suga-tofugu', 'suga-snowmonkey'],
        text: T('{階段|かいだん}は{近|ちか}くの{人|ひと}も{使|つか}う{道|みち}。{階段|かいだん}の{上|うえ}や{真|ま}ん{中|なか}で{立|た}ち{止|ど}まらない。{混|こ}んでいるときは、{短|みじか}く{撮|と}って、ほかの{人|ひと}にゆずる。', 'The stairs are a path local people use too. Do not stop at the top or in the middle of the stairs. When it is crowded, take your photo quickly and make room for others.', '这段台阶也是附近居民走的路。不要在台阶上面或中间停下。人多的时候，快速拍完，让给别人。', '계단은 주민도 쓰는 길. 계단 위나 한가운데에서 멈춰 서지 않는다. 붐빌 때는 짧게 찍고 다른 사람에게 양보한다.', 'Cầu thang cũng là lối đi của người dân. Không đứng lại ở đầu hay giữa cầu thang. Khi đông người, chụp nhanh rồi nhường cho người khác.', 'भर्‍याङ स्थानीय मानिसहरूले पनि प्रयोग गर्ने बाटो हो। भर्‍याङको माथि वा बीचमा नरोकिने। भीड हुँदा छिटो फोटो खिचेर अरूलाई ठाउँ दिने।', 'Tangga ini juga jalan yang dipakai warga. Jangan berhenti di atas atau di tengah tangga. Saat ramai, berfotolah sebentar dan beri kesempatan orang lain.', 'လှေကားဟာ အနီးက လူတွေလည်း သုံးတဲ့ လမ်းပါ။ လှေကားရဲ့ အပေါ် ဒါမှမဟုတ် အလယ်မှာ မရပ်ရ။ လူများရင် မြန်မြန် ရိုက်ပြီး တခြားလူကို ဖယ်ပေးပါ။')
      },
      {
        id: 'bicycles', sources: ['suga-tofugu'],
        text: T('{写真|しゃしん}のために、{停|と}めてある{自転車|じてんしゃ}や{人|ひと}のものを{動|うご}かさない。', 'Do not move parked bicycles or other people\'s things for a photo.', '不要为了拍照而移动停放的自行车或别人的东西。', '사진을 위해 세워 둔 자전거나 남의 물건을 옮기지 않는다.', 'Không di chuyển xe đạp đang đỗ hay đồ của người khác để chụp ảnh.', 'फोटोका लागि पार्क गरिएका साइकल वा अरूका सामान नसार्ने।', 'Jangan memindahkan sepeda yang diparkir atau barang orang lain demi foto.', 'ဓာတ်ပုံအတွက် ရပ်ထားတဲ့ စက်ဘီး ဒါမှမဟုတ် သူများပစ္စည်းကို မရွှေ့ရ။')
      },
      {
        id: 'shrine', sources: ['suga-official-manners', 'suga-official-faq'],
        text: T('{神社|じんじゃ}は{神様|かみさま}をまつる{場所|ばしょ}。{鳥居|とりい}の{前|まえ}で{一礼|いちれい}し、{手水|てみず}で{手|て}と{口|くち}を{清|きよ}め、「{二拝二拍手一拝|にはいにはくしゅいっぱい}」でお{参|まい}りする。{門|もん}が{開|あ}いている{時間|じかん}（6:00〜17:00。11〜2{月|がつ}は6:30から）に{行|い}く。', 'A shrine is a place where deities are enshrined. Bow once at the torii, purify your hands and mouth at the water basin, and worship with "two bows, two claps, one bow". Visit while the gates are open (6:00–17:00; from 6:30 in November–February).', '神社是供奉神明的地方。在鸟居前行一礼，用手水洗净双手和口，以"二拜二拍手一拜"参拜。请在开门时间（6:00〜17:00，11〜2月6:30开门）前往。', '신사는 신을 모시는 곳. 도리이 앞에서 한 번 인사하고, 데미즈로 손과 입을 씻고, "두 번 절, 두 번 박수, 한 번 절"로 참배한다. 문이 열려 있는 시간(6:00~17:00, 11~2월은 6:30부터)에 간다.', 'Đền là nơi thờ thần. Cúi chào một lần ở cổng torii, rửa tay và súc miệng ở chỗ lấy nước, rồi viếng theo cách "hai lần cúi, hai lần vỗ tay, một lần cúi". Hãy đến trong giờ cổng mở (6:00–17:00; tháng 11–2 mở từ 6:30).', 'श्राइन देवताको पूजा गरिने ठाउँ हो। तोरीअगाडि एक पटक शिर झुकाउने, तेमिजुमा हात र मुख सफा गर्ने, र "दुई पटक झुक्ने, दुई पटक ताली, एक पटक झुक्ने" गरेर पूजा गर्ने। ढोका खुला हुने समय (६:०० देखि १७:०० सम्म; नोभेम्बरदेखि फेब्रुअरीसम्म ६:३० देखि) मा जाने।', 'Kuil adalah tempat dewa dipuja. Membungkuklah sekali di torii, sucikan tangan dan mulut di tempat air, lalu beribadah dengan "dua kali membungkuk, dua kali tepuk tangan, sekali membungkuk". Datanglah saat gerbang buka (6.00–17.00; November–Februari mulai 6.30).', 'နတ်ကွန်းဟာ နတ်ဘုရားကို ကိုးကွယ်တဲ့ နေရာပါ။ တိုရိအိရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်၊ တဲမိဇုမှာ လက်နဲ့ ပါးစပ် သန့်စင်ပြီး "နှစ်ကြိမ် ဦးညွှတ်၊ နှစ်ကြိမ် လက်ခုပ်တီး၊ တစ်ကြိမ် ဦးညွှတ်" နဲ့ ဝတ်ပြုပါ။ တံခါး ဖွင့်ထားတဲ့ အချိန် (၆:၀၀ မှ ၁၇:၀၀ အထိ၊ နိုဝင်ဘာမှ ဖေဖော်ဝါရီအထိ ၆:၃၀ ကစ) မှာ သွားပါ။')
      }
    ],

    assets: {
      policy: '3D モデルは Blender でオリジナル制作（tools/blender/fields/suga_jinja.py）。地形・道・建物の配置は OpenStreetMap と国土地理院の標高をもとにした。テクスチャ・写真・音声は使わない（須賀神社の公式サイトは文章・画像の無断使用を禁止している）。',
      avoid: [
        'アニメの画像・キャラクター・台詞・作品名のロゴ、作品の場面の構図をまねた演出',
        '須賀神社の公式サイトの写真・文章、授与品・神紋などのデザイン',
        '実在の家の外観の正確な写し、表札・車のナンバー・住人（家は汎用的なデザインにする）',
        '社殿の内部（拝殿の中の三十六歌仙絵）の再現。撮影・公開の条件を確認できていないので、外観と案内板までにする',
        '私有地・寺院の墓地の内部を歩ける場所にすること',
        '階段をふさぐ・自転車を動かす・大声を出すなどを楽しい演出として見せること'
      ]
    },

    review: {
      status: '要レビュー',
      needs: [
        '日本語教師：会話（「どちらですか」「〜ていただけませんか」「〜たら、〜てもいいですか」）と語彙の難易度。「〜ていただけませんか」は N4〜N3。手水・一礼・お賽銭などの神社の言葉は N4 の範囲外',
        '各言語の話者：7 言語の訳（とくにネパール語・ミャンマー語）。神社の言葉（鳥居・手水・二拝二拍手一拝）の訳し方',
        '階段の高低差 約7.5 m は国土地理院の標高から計算した値（公式の数字ではない）。段数・幅は情報源がないので書いていない',
        '「男坂」の名前は地図データ（OSM の「女坂」と対になる階段）から。公式の名前の出典が見つかれば確認する',
        '赤い鳥居は検索結果の要約（suga-aumo）だけで確認。赤い手すりは PAKUTASO の写真説明と民間記事から',
        '東福院坂・天王坂の名前の由来は口コミの検索要約だけ（suga-4travel）。標柱の本文を確認できたら「〜と言われています」を見直す',
        '三十六歌仙絵の区の文化財指定（1986）は区の PDF の検索要約だけで確認。絵師・書き手（大岡雲峰・千種有功）は教材に書いていない',
        '須佐之男命を祀った年は公式（1643）と Wikipedia（1637）で違うので、年を書いていない',
        '聖地巡礼について神社や新宿区が出した公式の注意書きは見つからなかった（2026-12-28）。マナーは公式の参拝作法と民間記事による'
      ]
    }
  });
  D.sources.push(
    { id: 'toyosato-about', title: '豊郷小学校旧校舎群（町公式サイト）「豊郷小学校旧校舎群について」', url: 'https://toyosato-elschool.net/toyosato/about/', checkedAt: '2026-12-28', note: '昭和12年（1937）5月30日竣工、ヴォーリズ設計、卒業生 古川鉄治郎の寄付。2004年に新校舎ができて旧校舎は使われなくなった。2009年に改修' },
    { id: 'toyosato-facilities', title: '豊郷小学校旧校舎群（町公式サイト）「施設案内」', url: 'https://toyosato-elschool.net/toyosato/facilities/', checkedAt: '2026-12-28', note: '「校舎のご見学も自由にしていただけます」。駐車場 約100台（無料）。開館時間の記載は 9:00〜17:00 のまま（2026-12-28）' },
    { id: 'toyosato-map', title: '豊郷小学校旧校舎群（町公式サイト）「豊郷小学校校舎マップ」', url: 'https://toyosato-elschool.net/toyosato/toyomap/', checkedAt: '2026-12-28', note: '平面図。噴水・古川鉄治郎氏胸像・階段・講堂・酬徳記念館の位置。画像は参考のみ（再配布しない）' },
    { id: 'toyosato-photos', title: '豊郷小学校旧校舎群（町公式サイト）「Before & After」', url: 'https://toyosato-elschool.net/toyosato/beforandafter/', checkedAt: '2026-12-28', note: '正門の写真：四角い門柱の上に丸い灯り、黒い鉄の門扉。写真は参考のみ' },
    { id: 'toyosato-rules', title: '豊郷町「豊郷小学校旧校舎群の管理運営に関する規則」（PDF）', url: 'https://toyosato-elschool.net/toyosato/wp-content/themes/toyosatosho/assets/pdf/%E8%B1%8A%E9%83%B7%E5%B0%8F%E5%AD%A6%E6%A0%A1%E6%97%A7%E6%A0%A1%E8%88%8E%E7%BE%A4%E3%81%AE%E7%AE%A1%E7%90%86%E9%81%8B%E5%96%B6%E3%81%AB%E9%96%A2%E3%81%99%E3%82%8B%E8%A6%8F%E5%89%87.pdf', checkedAt: '2026-12-28', note: '第2条：休館日は月曜日（祝日のときは翌日）と12月29日〜1月3日。町長が臨時に変えることがある' },
    { id: 'toyosato-kanko-info', title: '豊郷町観光協会「観光案内所」', url: 'https://toyosato-kanko.jp/information/', checkedAt: '2026-12-28', note: '酬徳記念館の中。10:00〜17:00、月曜・年末年始休み。地元の品・オリジナルグッズ、レンタサイクル、無料の休憩スペース' },
    { id: 'toyosato-kanko-hours', title: '豊郷町観光協会「開館時間変更のお知らせ」', url: 'https://toyosato-kanko.jp/news/news-3870/', checkedAt: '2026-12-28', note: '2026年4月1日から開館時間 10:00〜17:00（それまでは 9:00〜17:00）' },
    { id: 'toyosato-kanko-kashikan', title: '豊郷町観光協会「貸館・撮影について」', url: 'https://toyosato-kanko.jp/kashikan/', checkedAt: '2026-12-28', note: '「校舎内の飲食は禁止されております」「ゴミはお持ち帰りください」。個人の趣味の撮影は許可不要。教室内での撮影・更衣（コスプレを含む）は部屋の貸し出しが必要' },
    { id: 'toyosato-kanko-rental', title: '豊郷町観光協会「講堂の貸館日について」', url: 'https://toyosato-kanko.jp/news/kashikan20210304/', checkedAt: '2026-12-28', note: '講堂の貸し出しの日は講堂を見学できない。講堂だけの貸し出しなら校舎と観光案内所は開いている' },
    { id: 'toyosato-kanko-guide', title: '豊郷町観光協会「ボランティアガイド（特別見学ツアー）」', url: 'https://toyosato-kanko.jp/volunteer-guide/', checkedAt: '2026-12-28', note: '1人600円（ガイドブック付き、10人以上は500円）、約90分、1週間前までに予約、現金のみ、多言語対応なし。理科室・理科準備室・復元教室・貴賓室・屋上はツアーのときだけ' },
    { id: 'toyosato-kanko-top', title: '豊郷町観光協会 トップページ（お知らせ）', url: 'https://toyosato-kanko.jp/', checkedAt: '2026-12-28', note: '駐車場が満車のときは豊郷町役場の駐車場（歩いて約10分）を使うようにという案内' },
    { id: 'toyosato-bunka-school', title: '文化遺産オンライン「旧豊郷小学校校舎」', url: 'https://online.bunka.go.jp/heritages/detail/284309', checkedAt: '2026-12-28', note: '登録有形文化財。「旧中山道に面した校地の中央に西面して建つ」「中央部を三階建の塔屋として正面に車寄を出す」「モダニズムを基調とした左右対称」' },
    { id: 'toyosato-bunka-hall', title: '文化遺産オンライン「旧豊郷小学校講堂」', url: 'https://online.bunka.go.jp/heritages/detail/278040', checkedAt: '2026-12-28', note: '登録有形文化財。校舎の南側前方に建ち、渡り廊下で接続する' },
    { id: 'toyosato-bunka-library', title: '文化遺産オンライン「旧豊郷小学校酬徳記念図書館」', url: 'https://online.bunka.go.jp/heritages/detail/230581', checkedAt: '2026-12-28', note: '登録有形文化財。校舎の北側前方に建ち、渡り廊下で接続する。もとは図書館' },
    { id: 'toyosato-wiki', title: 'Wikipedia（日本語）「豊郷町立豊郷小学校」', url: 'https://ja.wikipedia.org/wiki/%E8%B1%8A%E9%83%B7%E7%94%BA%E7%AB%8B%E8%B1%8A%E9%83%B7%E5%B0%8F%E5%AD%A6%E6%A0%A1', checkedAt: '2026-12-28', note: '百科事典（公式ではない）。竣工1937年、「白亜の殿堂」、取り壊し計画と保存運動、2008〜2009年の改修、2013年3月29日に3棟が登録有形文化財。アニメの聖地として知られること' },
    { id: 'toyosato-gltjp', title: 'GLTJP「豊郷小学校旧校舎群」', url: 'https://www.gltjp.com/ja/article/item/20040/', checkedAt: '2026-12-28', note: '廊下は1階100m・2階88m、幅3m。階段の手すりに「うさぎとかめ」。講堂は「まるで礼拝堂のよう」。見学無料' },
    { id: 'toyosato-waraku', title: '和樂web「豊郷小学校旧校舎群」（2020-12-13）', url: 'https://intojapanwaraku.com/culture/132755/', checkedAt: '2026-12-28', note: 'うさぎとかめは戦争中に供出され、1951年（昭和26年）に復元。古川鉄治郎の子どものころの話。講堂の木の長いす・ゆるい坂の床・1928年のスタインウェイのピアノ' },
    { id: 'toyosato-osm', title: 'OpenStreetMap（© OpenStreetMap contributors, ODbL）', url: 'https://www.openstreetmap.org/', checkedAt: '2026-12-28', note: '建物・道・噴水・正門・駐車場の形と位置（Overpass API で取得）' },
    { id: 'toyosato-gsi', title: '国土地理院 地理院タイル（写真）・標高 API', url: 'https://maps.gsi.go.jp/', checkedAt: '2026-12-28', note: '航空写真で配置を確認。標高はどこも約103m で、ほぼ平ら' }
  );

  D.spots.push({
    id: 'toyosato-school', category: 'anime', icon: '🏫', jlpt: 'N4', difficulty: 2, status: 'draft',
    title: '{豊郷小学校旧校舎群|とよさとしょうがっこうきゅうこうしゃぐん}',
    subtitle: M('Old Toyosato Elementary School buildings', '丰乡小学旧校舍群', '도요사토 초등학교 옛 교사 건물군', 'Quần thể trường tiểu học Toyosato cũ', 'पुरानो तोयोसातो प्राथमिक विद्यालयका भवनहरू', 'Gedung-gedung lama SD Toyosato', 'တိုယိုဆာတို မူလတန်းကျောင်း အဆောက်အဦဟောင်းများ'),
    area: T('{滋賀県|しがけん}{犬上郡|いぬかみぐん}{豊郷町|とよさとちょう}', 'Toyosato Town, Inukami District, Shiga Prefecture', '滋贺县犬上郡丰乡町', '시가현 이누카미군 도요사토정', 'Thị trấn Toyosato, huyện Inukami, tỉnh Shiga', 'सिगा प्रिफेक्चर, इनुकामी जिल्ला, तोयोसातो नगर', 'Kota Toyosato, Distrik Inukami, Prefektur Shiga', 'ရှီဂ ခရိုင်၊ အီနုခါမိ နယ်၊ တိုယိုဆာတို မြို့'),
    summary: T(
      '{滋賀県|しがけん}の{豊郷町|とよさとちょう}にある、{古|ふる}い{小学校|しょうがっこう}の{建物|たてもの}です。1937{年|ねん}にできました。{設計|せっけい}したのはアメリカ{人|じん}の{建築家|けんちくか}ヴォーリズです。{白|しろ}くて{長|なが}い{校舎|こうしゃ}と、{講堂|こうどう}と、{図書館|としょかん}だった{建物|たてもの}があります。{人気|にんき}のアニメに{出|で}てくる{学校|がっこう}に{似|に}ていると{言|い}われ、ファンもたくさん{訪|おとず}れます。{見学|けんがく}のルールを{守|まも}って{歩|ある}きましょう。',
      'These are the buildings of an old elementary school in Toyosato, Shiga Prefecture. They were completed in 1937 and designed by the American architect Vories. There is a long white school building, an auditorium and a former library. The school is said to look like the school in a popular anime, so many fans visit too. Follow the visiting rules as you walk around.',
      '这是位于滋贺县丰乡町的一所老小学的建筑，1937年建成，由美国建筑师沃利斯设计。这里有白色的长校舍、礼堂，以及曾经是图书馆的建筑。据说这里很像一部人气动漫中的学校，因此也有很多粉丝来访。参观时请遵守规则。',
      '시가현 도요사토정에 있는 오래된 초등학교 건물입니다. 1937년에 완성되었습니다. 설계한 사람은 미국인 건축가 보리스입니다. 하얗고 긴 교사와 강당, 도서관이었던 건물이 있습니다. 인기 애니메이션에 나오는 학교와 닮았다고 하여 팬들도 많이 찾아옵니다. 견학 규칙을 지키며 걸어요.',
      'Đây là các tòa nhà của một trường tiểu học cũ ở thị trấn Toyosato, tỉnh Shiga, hoàn thành năm 1937. Người thiết kế là kiến trúc sư người Mỹ Vories. Ở đây có dãy nhà học dài màu trắng, hội trường và một tòa nhà từng là thư viện. Nơi này được cho là giống ngôi trường trong một bộ anime nổi tiếng, nên cũng có nhiều người hâm mộ đến thăm. Hãy tuân thủ quy định tham quan khi đi dạo.',
      'यो सिगा प्रिफेक्चरको तोयोसातो नगरमा रहेको पुरानो प्राथमिक विद्यालयको भवन हो। यो सन् १९३७ मा बनेको हो। यसको डिजाइन अमेरिकी वास्तुकार भोरिजले गरेका थिए। यहाँ सेतो र लामो विद्यालय भवन, सभाहल र पहिले पुस्तकालय भएको भवन छन्। यो एउटा लोकप्रिय एनिमेमा देखिने विद्यालयजस्तै छ भनिन्छ, त्यसैले धेरै फ्यानहरू पनि घुम्न आउँछन्। अवलोकनका नियम पालना गरेर घुम्नुहोस्।',
      'Ini adalah gedung-gedung sebuah SD lama di Kota Toyosato, Prefektur Shiga. Gedung ini selesai dibangun pada tahun 1937 dan dirancang oleh arsitek Amerika, Vories. Ada gedung sekolah panjang berwarna putih, aula, dan gedung bekas perpustakaan. Tempat ini disebut mirip sekolah dalam anime populer, sehingga banyak penggemar juga berkunjung. Patuhilah aturan kunjungan saat berjalan-jalan.',
      'ဒါဟာ ရှီဂ ခရိုင်၊ တိုယိုဆာတို မြို့မှာရှိတဲ့ မူလတန်းကျောင်းဟောင်းရဲ့ အဆောက်အဦတွေ ဖြစ်ပါတယ်။ ၁၉၃၇ ခုနှစ်မှာ ပြီးစီးခဲ့ပါတယ်။ ဒီဇိုင်းဆွဲခဲ့သူက အမေရိကန် ဗိသုကာပညာရှင် ဗိုရီးစ် ပါ။ အဖြူရောင် ရှည်လျားတဲ့ ကျောင်းဆောင်၊ ခန်းမ၊ စာကြည့်တိုက် ဖြစ်ခဲ့တဲ့ အဆောက်အဦ ရှိပါတယ်။ လူကြိုက်များတဲ့ အန်နီမေးထဲက ကျောင်းနဲ့ တူတယ်လို့ ပြောကြလို့ ပရိသတ်တွေလည်း အများကြီး လာလည်ကြပါတယ်။ လေ့လာကြည့်ရှုခြင်း စည်းကမ်းတွေကို လိုက်နာပြီး လမ်းလျှောက်ပါ။'
    ),

    checkpoints: [
      {
        id: 'gate', name: '{正門|せいもん}',
        note: T('{旧中山道|きゅうなかせんどう}に{面|めん}した{正門|せいもん}です。{石|いし}の{門柱|もんちゅう}の{上|うえ}に、{丸|まる}いランプがあります。{門|もん}からまっすぐ{歩|ある}くと{校舎|こうしゃ}です。', 'The main gate facing the old Nakasendo road. Round lamps sit on top of the stone gate pillars. Walk straight from the gate to reach the school building.', '面向旧中山道的正门。石门柱上有圆形的灯。从门口一直往前走就是校舍。', '옛 나카센도에 면한 정문입니다. 돌기둥 위에 둥근 램프가 있습니다. 문에서 똑바로 걸어가면 교사입니다.', 'Cổng chính hướng ra con đường Nakasendo cũ. Trên các trụ cổng bằng đá có những chiếc đèn tròn. Đi thẳng từ cổng là tới tòa nhà trường.', 'पुरानो नाकासेन्दो बाटोतिर फर्केको मूल ढोका। ढुङ्गाका खम्बामाथि गोलो बत्ती छन्। ढोकाबाट सिधा हिँड्दा विद्यालय भवन आउँछ।', 'Gerbang utama yang menghadap jalan lama Nakasendo. Di atas tiang gerbang dari batu ada lampu bulat. Berjalanlah lurus dari gerbang untuk sampai di gedung sekolah.', 'နာကာဆဲန်ဒို လမ်းဟောင်းဘက်ကို မျက်နှာမူထားတဲ့ ဂိတ်မကြီးပါ။ ကျောက်တိုင်တွေရဲ့ အပေါ်မှာ အလုံးဝိုင်း မီးအိမ်တွေ ရှိပါတယ်။ ဂိတ်ကနေ တည့်တည့် လျှောက်သွားရင် ကျောင်းဆောင် ရောက်ပါတယ်။'),
        sources: ['toyosato-bunka-school', 'toyosato-photos', 'toyosato-osm']
      },
      {
        id: 'fountain', name: '{噴水|ふんすい}と{前庭|まえにわ}',
        note: T('{校舎|こうしゃ}の{前|まえ}に{噴水|ふんすい}と{芝生|しばふ}の{庭|にわ}があります。{玄関|げんかん}の{近|ちか}くには、この{学校|がっこう}のためにお{金|かね}を{寄付|きふ}した{卒業生|そつぎょうせい}、{古川鉄治郎|ふるかわてつじろう}の{像|ぞう}があります。', 'In front of the school building is a fountain with lawns around it. Near the entrance stands a bust of Furukawa Tetsujiro, a former pupil who donated the money for this school.', '校舍前面有喷泉和草坪庭园。正门玄关附近有古川铁治郎的胸像，他是为这所学校捐款的毕业生。', '교사 앞에 분수와 잔디 정원이 있습니다. 현관 근처에는 이 학교를 위해 돈을 기부한 졸업생 후루카와 데쓰지로의 흉상이 있습니다.', 'Trước tòa nhà trường có đài phun nước và vườn cỏ. Gần lối vào có tượng bán thân của Furukawa Tetsujiro, một cựu học sinh đã quyên góp tiền xây trường này.', 'विद्यालय भवनअगाडि फोहोरा र घाँसे बगैँचा छ। मूल प्रवेशद्वार नजिक यो विद्यालयका लागि पैसा दान गर्ने पूर्व विद्यार्थी फुरुकावा तेत्सुजिरोको मूर्ति छ।', 'Di depan gedung sekolah ada air mancur dan taman berumput. Di dekat pintu masuk ada patung dada Furukawa Tetsujiro, alumni yang menyumbangkan uang untuk sekolah ini.', 'ကျောင်းဆောင်ရဲ့ ရှေ့မှာ ရေပန်းနဲ့ မြက်ခင်းဥယျာဉ် ရှိပါတယ်။ ဝင်ပေါက်အနီးမှာ ဒီကျောင်းအတွက် ငွေလှူဒါန်းခဲ့တဲ့ ကျောင်းသားဟောင်း ဖူရုခါဝါ တဲ့ဆုဂျီရို ရဲ့ ရုပ်တု ရှိပါတယ်။'),
        sources: ['toyosato-map', 'toyosato-osm', 'toyosato-about']
      },
      {
        id: 'staircase', name: 'うさぎとかめの{階段|かいだん}',
        note: T('{校舎|こうしゃ}の{中|なか}の{階段|かいだん}の{手|て}すりに、「うさぎとかめ」の{飾|かざ}りがあります。{階段|かいだん}を{上|のぼ}ると、{話|はなし}が{進|すす}みます。', 'On the handrail of the staircase inside the school building are ornaments of "The Hare and the Tortoise." As you climb the stairs, the story moves forward.', '校舍内楼梯的扶手上有"龟兔赛跑"的装饰。随着你上楼，故事也一步步展开。', '교사 안 계단의 난간에 "토끼와 거북이" 장식이 있습니다. 계단을 올라가면 이야기가 진행됩니다.', 'Trên tay vịn cầu thang trong tòa nhà trường có đồ trang trí "Thỏ và Rùa". Càng leo lên cầu thang, câu chuyện càng tiến triển.', 'विद्यालय भवनभित्रको भर्‍याङको रेलिङमा "खरायो र कछुवा" का सजावट छन्। भर्‍याङ चढ्दै जाँदा कथा अघि बढ्छ।', 'Pada pegangan tangga di dalam gedung sekolah ada hiasan "Kelinci dan Kura-kura". Saat Anda menaiki tangga, ceritanya pun berlanjut.', 'ကျောင်းဆောင်ထဲက လှေကားရဲ့ လက်ရန်းပေါ်မှာ "ယုန်နဲ့ လိပ်" အလှဆင်ရုပ်တွေ ရှိပါတယ်။ လှေကား တက်သွားရင် ပုံပြင်က ရှေ့ဆက်သွားပါတယ်။'),
        sources: ['toyosato-gltjp', 'toyosato-waraku']
      },
      {
        id: 'auditorium', name: '{講堂|こうどう}',
        note: T('{教会|きょうかい}のような{雰囲気|ふんいき}の{講堂|こうどう}です。{木|き}の{長|なが}いすが{並|なら}んでいます。{講堂|こうどう}を{貸|か}し{出|だ}している{日|ひ}は、{中|なか}に{入|はい}れません。', 'An auditorium that feels like a chapel. Wooden benches stand in rows. On days when the auditorium is rented out, you cannot go inside.', '这座礼堂的氛围像教堂一样，里面摆着一排排木制长椅。礼堂出租的日子不能进入。', '교회 같은 분위기의 강당입니다. 나무 긴 의자가 줄지어 있습니다. 강당을 대여하는 날에는 안에 들어갈 수 없습니다.', 'Hội trường mang không khí giống một nhà nguyện, có những hàng ghế dài bằng gỗ. Vào những ngày hội trường được cho thuê thì không thể vào bên trong.', 'चर्चजस्तो वातावरण भएको सभाहल। काठका लामा बेन्चहरू लहरै राखिएका छन्। सभाहल भाडामा दिएको दिन भित्र पस्न पाइँदैन।', 'Aula yang suasananya seperti kapel. Bangku-bangku kayu panjang berjajar di dalamnya. Pada hari aula disewakan, Anda tidak bisa masuk.', 'ဘုရားကျောင်းလို ခံစားရတဲ့ ခန်းမပါ။ သစ်သား ခုံရှည်တွေ တန်းစီထားပါတယ်။ ခန်းမကို ငှားထားတဲ့နေ့တွေမှာ အထဲ ဝင်လို့ မရပါ။'),
        sources: ['toyosato-gltjp', 'toyosato-waraku', 'toyosato-kanko-rental']
      },
      {
        id: 'memorial-hall', name: '{酬徳記念館|しゅうとくきねんかん}',
        note: T('{前|まえ}は{図書館|としょかん}だった{建物|たてもの}です。{今|いま}は{観光案内所|かんこうあんないじょ}で、お{土産|みやげ}を{買|か}ったり、{自転車|じてんしゃ}を{借|か}りたり、{休|やす}んだりできます。', 'A building that used to be a library. Today it is the tourist information office, where you can buy souvenirs, rent a bicycle and take a rest.', '这座建筑以前是图书馆，现在是游客咨询处，可以买特产、租自行车，也可以休息。', '예전에는 도서관이었던 건물입니다. 지금은 관광 안내소로, 기념품을 사거나 자전거를 빌리거나 쉴 수 있습니다.', 'Tòa nhà trước đây là thư viện. Bây giờ là văn phòng thông tin du lịch, nơi bạn có thể mua quà lưu niệm, thuê xe đạp và nghỉ ngơi.', 'पहिले पुस्तकालय भएको भवन। अहिले यो पर्यटक सूचना केन्द्र हो, जहाँ उपहार किन्न, साइकल भाडामा लिन र आराम गर्न सकिन्छ।', 'Gedung yang dulu merupakan perpustakaan. Sekarang menjadi pusat informasi wisata, tempat Anda bisa membeli oleh-oleh, menyewa sepeda, dan beristirahat.', 'အရင်က စာကြည့်တိုက် ဖြစ်ခဲ့တဲ့ အဆောက်အဦပါ။ အခု ခရီးသွား သတင်းအချက်အလက် ရုံး ဖြစ်ပြီး လက်ဆောင်ပစ္စည်း ဝယ်တာ၊ စက်ဘီး ငှားတာ၊ အနားယူတာ လုပ်လို့ ရပါတယ်။'),
        sources: ['toyosato-kanko-info', 'toyosato-bunka-library']
      }
    ],

    culture: [
      {
        id: 'vories', title: 'ヴォーリズと{古川鉄治郎|ふるかわてつじろう}',
        text: T(
          'この{校舎|こうしゃ}は1937{年|ねん}にできました。{設計|せっけい}したのは、{近江|おうみ}で{活躍|かつやく}したアメリカ{人|じん}の{建築家|けんちくか}ヴォーリズです。お{金|かね}を{寄付|きふ}したのは、この{学校|がっこう}の{卒業生|そつぎょうせい}で、{会社|かいしゃ}（{丸紅|まるべに}）の{専務|せんむ}だった{古川鉄治郎|ふるかわてつじろう}です。{左右|さゆう}が{同|おな}じ{形|かたち}の{白|しろ}い{校舎|こうしゃ}は、「{白亜|はくあ}の{殿堂|でんどう}」と{呼|よ}ばれました。{廊下|ろうか}にもお{湯|ゆ}を{使|つか}った{暖房|だんぼう}があり、{当時|とうじ}としてはとても{新|あたら}しい{学校|がっこう}でした。',
          'This school building was completed in 1937. It was designed by Vories, an American architect who worked in the Omi region. The money was donated by Furukawa Tetsujiro, a former pupil of this school who was a managing director of a company (Marubeni). The white, symmetrical building was called "the white palace (hakua no dendo)." Even the corridors had hot-water heating, which made it a very modern school for its time.',
          '这座校舍建成于1937年，由活跃在近江地区的美国建筑师沃利斯设计。出资捐赠的是这所学校的毕业生、曾任公司（丸红）专务董事的古川铁治郎。左右对称的白色校舍被称为"白垩殿堂"。连走廊都装有热水暖气，在当时是非常先进的学校。',
          '이 교사는 1937년에 완성되었습니다. 설계한 사람은 오미 지역에서 활약한 미국인 건축가 보리스입니다. 돈을 기부한 사람은 이 학교의 졸업생이자 회사(마루베니)의 전무였던 후루카와 데쓰지로입니다. 좌우가 같은 모양인 하얀 교사는 "백악의 전당"이라고 불렸습니다. 복도에도 온수 난방이 있어서, 당시로서는 아주 새로운 학교였습니다.',
          'Tòa nhà trường này hoàn thành năm 1937. Người thiết kế là Vories, kiến trúc sư người Mỹ hoạt động ở vùng Omi. Người quyên góp tiền là Furukawa Tetsujiro, cựu học sinh của trường và từng là giám đốc điều hành của một công ty (Marubeni). Tòa nhà màu trắng đối xứng hai bên được gọi là "cung điện trắng" (hakua no dendo). Ngay cả hành lang cũng có hệ thống sưởi bằng nước nóng, nên vào thời đó đây là một ngôi trường rất hiện đại.',
          'यो विद्यालय भवन सन् १९३७ मा बनेको हो। यसको डिजाइन ओउमी क्षेत्रमा काम गर्ने अमेरिकी वास्तुकार भोरिजले गरेका थिए। पैसा दान गर्ने व्यक्ति यही विद्यालयका पूर्व विद्यार्थी र एउटा कम्पनी (मारुबेनी) का प्रबन्ध निर्देशक फुरुकावा तेत्सुजिरो थिए। दायाँ-बायाँ उस्तै आकारको सेतो भवनलाई "सेतो महल" (हाकुआ नो देन्दो) भनिन्थ्यो। करिडोरमा समेत तातो पानीबाट चल्ने तापक्रम प्रणाली थियो, त्यसैले त्यो समयको लागि यो धेरै आधुनिक विद्यालय थियो।',
          'Gedung sekolah ini selesai dibangun pada tahun 1937. Perancangnya adalah Vories, arsitek Amerika yang berkarya di wilayah Omi. Yang menyumbangkan uangnya adalah Furukawa Tetsujiro, alumni sekolah ini yang menjabat direktur pelaksana sebuah perusahaan (Marubeni). Gedung putih yang simetris kiri-kanan ini dijuluki "istana putih" (hakua no dendo). Bahkan lorongnya pun memiliki pemanas air panas, sehingga sekolah ini sangat modern pada masanya.',
          'ဒီကျောင်းဆောင်ကို ၁၉၃၇ ခုနှစ်မှာ ဆောက်ပြီးခဲ့ပါတယ်။ ဒီဇိုင်းဆွဲခဲ့သူက အိုးမိ ဒေသမှာ လုပ်ကိုင်ခဲ့တဲ့ အမေရိကန် ဗိသုကာပညာရှင် ဗိုရီးစ် ပါ။ ငွေလှူဒါန်းခဲ့သူက ဒီကျောင်းရဲ့ ကျောင်းသားဟောင်းဖြစ်ပြီး ကုမ္ပဏီ (မာရုဘဲနိ) ရဲ့ အမှုဆောင်ဒါရိုက်တာ ဖြစ်ခဲ့တဲ့ ဖူရုခါဝါ တဲ့ဆုဂျီရို ပါ။ ဘယ်ညာ တူညီတဲ့ပုံစံရှိတဲ့ အဖြူရောင် ကျောင်းဆောင်ကို "အဖြူရောင် နန်းတော်" (ဟာခုအ နို ဒဲန်ဒို) လို့ ခေါ်ခဲ့ကြပါတယ်။ စင်္ကြံမှာတောင် ရေနွေးသုံး အပူပေးစနစ် ရှိလို့ အဲဒီခေတ်အတွက် အရမ်း ခေတ်မီတဲ့ ကျောင်း ဖြစ်ခဲ့ပါတယ်။'
        ),
        sources: ['toyosato-about', 'toyosato-wiki', 'toyosato-bunka-school', 'toyosato-gltjp']
      },
      {
        id: 'usagi-kame', title: '「うさぎとかめ」の{手|て}すり',
        text: T(
          '{階段|かいだん}の{手|て}すりには、「うさぎとかめ」の{話|はなし}の{飾|かざ}りがあります。{上|うえ}のほうでは、{寝|ね}ているうさぎより、かめがずっと{先|さき}にいます。{古川鉄治郎|ふるかわてつじろう}は{子|こ}どものころ、{何|なに}をするのも{遅|おそ}くて、いじめられていました。でも{先生|せんせい}に「{誰|だれ}も{見|み}ていなくても、がんばり{続|つづ}けなさい」と{言|い}われました。この{話|はなし}を{聞|き}いたヴォーリズが、{子|こ}どもたちに{伝|つた}えるためにこの{飾|かざ}りを{作|つく}ったと{言|い}われています。{最初|さいしょ}の{飾|かざ}りは{戦争|せんそう}のときに{持|も}っていかれ、{今|いま}のものは1951{年|ねん}に{作|つく}り{直|なお}されました。',
          'On the staircase handrail are ornaments from the story "The Hare and the Tortoise." Near the top, the tortoise is far ahead of the sleeping hare. As a child, Furukawa Tetsujiro was slow at everything and was bullied. But a teacher told him, "Keep trying, even when nobody is watching." It is said that Vories heard this story and made the ornaments to pass the lesson on to children. The original ornaments were taken away during the war; the ones you see now were remade in 1951.',
          '楼梯扶手上有"龟兔赛跑"故事的装饰。在靠上的地方，乌龟已经远远领先于正在睡觉的兔子。古川铁治郎小时候做什么都慢，常被欺负。但老师对他说："即使没有人看着，也要继续努力。"据说沃利斯听了这个故事后，为了把这份教诲传给孩子们而设计了这些装饰。最初的装饰在战争时被征收，现在的是1951年重新制作的。',
          '계단 난간에는 "토끼와 거북이" 이야기의 장식이 있습니다. 위쪽에서는 자고 있는 토끼보다 거북이가 훨씬 앞에 있습니다. 후루카와 데쓰지로는 어릴 때 무엇을 해도 느려서 괴롭힘을 당했습니다. 하지만 선생님께서 "아무도 보고 있지 않아도 계속 노력하거라"라고 말씀하셨습니다. 이 이야기를 들은 보리스가 아이들에게 전하기 위해 이 장식을 만들었다고 합니다. 처음 장식은 전쟁 때 가져가 버렸고, 지금 것은 1951년에 다시 만든 것입니다.',
          'Trên tay vịn cầu thang có đồ trang trí kể câu chuyện "Thỏ và Rùa". Ở phía trên, rùa đã vượt xa con thỏ đang ngủ. Hồi nhỏ, Furukawa Tetsujiro làm gì cũng chậm và bị bắt nạt. Nhưng thầy giáo đã nói với ông: "Dù không ai nhìn thấy, hãy tiếp tục cố gắng." Người ta kể rằng Vories nghe câu chuyện này và làm những đồ trang trí ấy để truyền lại bài học cho trẻ em. Đồ trang trí ban đầu đã bị lấy đi trong chiến tranh; cái hiện nay được làm lại vào năm 1951.',
          'भर्‍याङको रेलिङमा "खरायो र कछुवा" कथाका सजावट छन्। माथितिर, सुतिरहेको खरायोभन्दा कछुवा धेरै अगाडि पुगेको छ। फुरुकावा तेत्सुजिरो सानो छँदा जे गरे पनि ढिलो हुन्थे, र उनलाई हेप्ने गरिन्थ्यो। तर शिक्षकले उनलाई भने, "कसैले नहेरे पनि मेहनत गरिरहनू।" यो कुरा सुनेर भोरिजले बच्चाहरूलाई यो पाठ सिकाउन यी सजावट बनाएका हुन् भनिन्छ। पहिलेका सजावट युद्धको बेला लगिएका थिए; अहिलेका सन् १९५१ मा फेरि बनाइएका हुन्।',
          'Pada pegangan tangga ada hiasan dari cerita "Kelinci dan Kura-kura". Di bagian atas, kura-kura sudah jauh di depan kelinci yang sedang tidur. Waktu kecil, Furukawa Tetsujiro lambat dalam segala hal dan sering dirundung. Namun gurunya berkata, "Teruslah berusaha, walaupun tidak ada yang melihat." Konon Vories mendengar kisah ini lalu membuat hiasan tersebut untuk meneruskan pelajarannya kepada anak-anak. Hiasan aslinya diambil saat perang; yang sekarang dibuat ulang pada tahun 1951.',
          'လှေကား လက်ရန်းပေါ်မှာ "ယုန်နဲ့ လိပ်" ပုံပြင်ရဲ့ အလှဆင်ရုပ်တွေ ရှိပါတယ်။ အပေါ်ပိုင်းမှာ အိပ်နေတဲ့ ယုန်ထက် လိပ်က အများကြီး ရှေ့ရောက်နေပါတယ်။ ဖူရုခါဝါ တဲ့ဆုဂျီရို ဟာ ငယ်ငယ်က ဘာလုပ်လုပ် နှေးလို့ အနိုင်ကျင့်ခံခဲ့ရပါတယ်။ ဒါပေမဲ့ ဆရာက "ဘယ်သူမှ မကြည့်နေရင်တောင် ဆက်ကြိုးစားပါ" လို့ ပြောခဲ့ပါတယ်။ ဒီအကြောင်းကို ကြားခဲ့တဲ့ ဗိုရီးစ်က ကလေးတွေကို ဒီသင်ခန်းစာ လက်ဆင့်ကမ်းဖို့ ဒီအလှဆင်ရုပ်တွေကို လုပ်ခဲ့တယ်လို့ ဆိုကြပါတယ်။ မူလ အလှဆင်ရုပ်တွေကို စစ်ကာလမှာ ယူသွားခဲ့ပြီး အခုရှိတာတွေက ၁၉၅၁ ခုနှစ်မှာ ပြန်လုပ်ထားတာ ဖြစ်ပါတယ်။'
        ),
        sources: ['toyosato-waraku', 'toyosato-gltjp']
      },
      {
        id: 'kodo', title: '{礼拝堂|れいはいどう}のような{講堂|こうどう}',
        text: T(
          '{講堂|こうどう}は「{礼拝堂|れいはいどう}（{教会|きょうかい}）のよう」と{言|い}われます。{天井|てんじょう}が{高|たか}く、{大|おお}きな{窓|まど}があります。{床|ゆか}はゆるい{坂|さか}になっていて、{木|き}の{長|なが}いすが{並|なら}んでいます。1928{年|ねん}に{寄付|きふ}されたピアノ（スタインウェイ）は、{今|いま}も{弾|ひ}くことができます。{今|いま}も{卒業式|そつぎょうしき}や{演奏会|えんそうかい}などに{使|つか}われています。',
          'The auditorium is said to be "like a chapel." It has a high ceiling and large windows. The floor slopes gently, and wooden benches stand in rows. A Steinway piano donated in 1928 can still be played. The hall is still used for graduation ceremonies, concerts and other events.',
          '人们说这座礼堂"像礼拜堂（教堂）一样"。天花板很高，有很大的窗户。地面是缓坡，排列着木制长椅。1928年捐赠的施坦威钢琴至今仍可以弹奏。现在礼堂仍用于毕业典礼和音乐会等活动。',
          '강당은 "예배당(교회) 같다"는 말을 듣습니다. 천장이 높고 큰 창문이 있습니다. 바닥은 완만한 비탈로 되어 있고, 나무 긴 의자가 줄지어 있습니다. 1928년에 기부된 피아노(스타인웨이)는 지금도 칠 수 있습니다. 지금도 졸업식이나 연주회 등에 쓰이고 있습니다.',
          'Hội trường được nói là "giống như một nhà nguyện". Trần nhà cao, có những ô cửa sổ lớn. Sàn nhà dốc thoai thoải, với những hàng ghế dài bằng gỗ. Cây đàn piano Steinway được tặng năm 1928 đến nay vẫn chơi được. Hội trường đến nay vẫn được dùng cho lễ tốt nghiệp, buổi hòa nhạc và các sự kiện khác.',
          'यो सभाहललाई "प्रार्थनाघर (चर्च) जस्तो" भनिन्छ। यसको छत अग्लो छ र ठूला झ्यालहरू छन्। भुइँ बिस्तारै ओरालो परेको छ, र काठका लामा बेन्चहरू लहरै राखिएका छन्। सन् १९२८ मा दान गरिएको पियानो (स्टाइनवे) अहिले पनि बजाउन सकिन्छ। अहिले पनि यो दीक्षान्त समारोह र सङ्गीत कार्यक्रम आदिमा प्रयोग हुन्छ।',
          'Aula ini disebut "seperti kapel (gereja)". Langit-langitnya tinggi dan jendelanya besar. Lantainya landai, dan bangku-bangku kayu panjang berjajar. Piano Steinway yang disumbangkan pada tahun 1928 masih bisa dimainkan sampai sekarang. Aula ini masih digunakan untuk upacara kelulusan, konser, dan acara lainnya.',
          'ဒီခန်းမကို "ဝတ်ပြုဆောင် (ဘုရားကျောင်း) လို" လို့ ပြောကြပါတယ်။ မျက်နှာကြက် မြင့်ပြီး ပြတင်းပေါက်ကြီးတွေ ရှိပါတယ်။ ကြမ်းပြင်က တဖြည်းဖြည်း ဆင်းသွားတဲ့ ကုန်းစောင်းပုံ ဖြစ်ပြီး သစ်သား ခုံရှည်တွေ တန်းစီထားပါတယ်။ ၁၉၂၈ ခုနှစ်မှာ လှူဒါန်းခဲ့တဲ့ စတိန်းဝေး စန္ဒယားကို အခုထိ တီးလို့ ရပါသေးတယ်။ အခုထိ ဘွဲ့နှင်းသဘင်တွေ၊ ဂီတဖျော်ဖြေပွဲတွေ စတာတွေမှာ သုံးနေပါသေးတယ်။'
        ),
        sources: ['toyosato-gltjp', 'toyosato-waraku', 'toyosato-wiki', 'toyosato-bunka-hall']
      },
      {
        id: 'hozon', title: '{残|のこ}された{古|ふる}い{校舎|こうしゃ}',
        text: T(
          '2004{年|ねん}に{新|あたら}しい{校舎|こうしゃ}ができて、{古|ふる}い{校舎|こうしゃ}は{学校|がっこう}としては{使|つか}われなくなりました。{町|まち}は{古|ふる}い{校舎|こうしゃ}を{壊|こわ}して{建|た}て{直|なお}す{計画|けいかく}でしたが、{住民|じゅうみん}たちが「{残|のこ}してほしい」と{運動|うんどう}しました。2008{年|ねん}から2009{年|ねん}に{地震|じしん}に{強|つよ}くする{工事|こうじ}と{修理|しゅうり}をして、2013{年|ねん}には{校舎|こうしゃ}・{講堂|こうどう}・{図書館|としょかん}の3つが{国|くに}の{登録有形文化財|とうろくゆうけいぶんかざい}になりました。',
          'In 2004 a new school building was completed, and the old buildings stopped being used as a school. The town planned to tear them down and rebuild, but residents campaigned to keep them. From 2008 to 2009 the buildings were repaired and strengthened against earthquakes, and in 2013 the school building, the auditorium and the library — all three — became Registered Tangible Cultural Properties of Japan.',
          '2004年新校舍建成后，旧校舍就不再作为学校使用了。町里原本计划拆除旧校舍并重建，但居民们发起了"希望保留"的运动。2008年至2009年进行了抗震加固和修缮，2013年校舍、礼堂和图书馆这三座建筑被列为国家登录有形文化财产。',
          '2004년에 새 교사가 생기면서 옛 교사는 학교로 쓰이지 않게 되었습니다. 마을은 옛 교사를 허물고 다시 지을 계획이었지만, 주민들이 "남겨 달라"며 운동을 했습니다. 2008년부터 2009년에 걸쳐 내진 공사와 수리를 했고, 2013년에는 교사·강당·도서관 3동이 나라의 등록유형문화재가 되었습니다.',
          'Năm 2004, tòa nhà trường mới hoàn thành và các tòa nhà cũ không còn được dùng làm trường học nữa. Thị trấn đã có kế hoạch phá bỏ để xây lại, nhưng cư dân đã vận động "hãy giữ lại". Từ năm 2008 đến 2009, các tòa nhà được sửa chữa và gia cố chống động đất, và năm 2013 cả ba tòa nhà gồm nhà học, hội trường và thư viện đã trở thành Tài sản văn hóa hữu hình được đăng ký của Nhật Bản.',
          'सन् २००४ मा नयाँ विद्यालय भवन बनेपछि पुराना भवनहरू विद्यालयका रूपमा प्रयोग हुन छाडे। नगरले पुराना भवन भत्काएर फेरि बनाउने योजना गरेको थियो, तर स्थानीय बासिन्दाहरूले "जोगाइराख्नुहोस्" भन्दै अभियान चलाए। सन् २००८ देखि २००९ सम्म भूकम्पप्रतिरोधी बनाउने काम र मर्मत गरियो, र सन् २०१३ मा विद्यालय भवन, सभाहल र पुस्तकालय गरी तीनवटै भवन जापानको दर्ता गरिएको मूर्त सांस्कृतिक सम्पदा बने।',
          'Pada tahun 2004 gedung sekolah baru selesai dibangun, dan gedung-gedung lama tidak lagi dipakai sebagai sekolah. Kota berencana merobohkan dan membangunnya kembali, tetapi warga berkampanye agar gedung itu dipertahankan. Dari tahun 2008 sampai 2009 gedung diperbaiki dan diperkuat tahan gempa, dan pada tahun 2013 ketiga gedung, yaitu gedung sekolah, aula, dan perpustakaan, menjadi Properti Budaya Berwujud Terdaftar Jepang.',
          '၂၀၀၄ ခုနှစ်မှာ ကျောင်းဆောင်အသစ် ဆောက်ပြီးတဲ့အခါ အဆောက်အဦဟောင်းတွေကို ကျောင်းအဖြစ် မသုံးတော့ပါဘူး။ မြို့က အဆောက်အဦဟောင်းတွေကို ဖြိုပြီး ပြန်ဆောက်ဖို့ စီစဉ်ခဲ့ပေမဲ့ ဒေသခံတွေက "ထိန်းသိမ်းထားပေးပါ" ဆိုပြီး လှုပ်ရှားခဲ့ကြပါတယ်။ ၂၀၀၈ ခုနှစ်ကနေ ၂၀၀၉ ခုနှစ်အထိ ငလျင်ဒဏ်ခံနိုင်အောင် ပြုပြင်မွမ်းမံခဲ့ပြီး ၂၀၁၃ ခုနှစ်မှာ ကျောင်းဆောင်၊ ခန်းမ၊ စာကြည့်တိုက် ၃ ခုလုံး ဂျပန်နိုင်ငံရဲ့ မှတ်ပုံတင်ထားတဲ့ ရုပ်ဝတ္ထုယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာခဲ့ပါတယ်။'
        ),
        sources: ['toyosato-wiki', 'toyosato-about', 'toyosato-bunka-school', 'toyosato-bunka-hall', 'toyosato-bunka-library']
      },
      {
        id: 'kengaku', title: '{見学|けんがく}のしかた',
        text: T(
          '{見学|けんがく}は{無料|むりょう}で、{校舎|こうしゃ}の{廊下|ろうか}や{教室|きょうしつ}を{自由|じゆう}に{見|み}られます。{開館時間|かいかんじかん}は10{時|じ}から17{時|じ}までです。{月曜日|げつようび}（{祝日|しゅくじつ}のときは{次|つぎ}の{日|ひ}）と、12{月|がつ}29{日|にち}から1{月|がつ}3{日|か}までは{休|やす}みです。{理科室|りかしつ}や{屋上|おくじょう}などは、{予約|よやく}が{必要|ひつよう}なガイドツアー（{有料|ゆうりょう}・{約|やく}90{分|ぷん}・{日本語|にほんご}）のときだけ{入|はい}れます。{校舎|こうしゃ}の{中|なか}では{食|た}べたり{飲|の}んだりできません。',
          'Admission is free, and you can walk freely through the corridors and classrooms of the school building. Opening hours are 10:00 to 17:00. It is closed on Mondays (the next day if Monday is a public holiday) and from December 29 to January 3. Some places, such as the science room and the rooftop, can be entered only on the guided tour, which must be booked in advance (paid, about 90 minutes, in Japanese). Eating and drinking are not allowed inside the school building.',
          '参观免费，可以自由参观校舍的走廊和教室。开放时间为10点到17点。周一（遇节假日则为次日）以及12月29日至1月3日休馆。理科教室和屋顶等地方，只有参加需要预约的导览团（收费、约90分钟、日语讲解）时才能进入。校舍内禁止饮食。',
          '견학은 무료이며, 교사의 복도와 교실을 자유롭게 볼 수 있습니다. 개관 시간은 10시부터 17시까지입니다. 월요일(공휴일이면 다음 날)과 12월 29일부터 1월 3일까지는 휴관입니다. 과학실이나 옥상 등은 예약이 필요한 가이드 투어(유료·약 90분·일본어) 때만 들어갈 수 있습니다. 교사 안에서는 먹거나 마실 수 없습니다.',
          'Tham quan miễn phí, bạn có thể tự do đi xem hành lang và các lớp học trong tòa nhà trường. Giờ mở cửa từ 10:00 đến 17:00. Nghỉ vào thứ Hai (nếu thứ Hai là ngày lễ thì nghỉ ngày hôm sau) và từ 29/12 đến 3/1. Một số nơi như phòng khoa học và sân thượng chỉ được vào khi tham gia tour có hướng dẫn cần đặt trước (có phí, khoảng 90 phút, bằng tiếng Nhật). Không được ăn uống bên trong tòa nhà trường.',
          'अवलोकन निःशुल्क छ, र विद्यालय भवनका करिडोर र कक्षाकोठा स्वतन्त्र रूपमा हेर्न सकिन्छ। खुल्ने समय बिहान १० बजेदेखि साँझ ५ (१७) बजेसम्म हो। सोमबार (सोमबार सार्वजनिक बिदा परे अर्को दिन) र डिसेम्बर २९ देखि जनवरी ३ सम्म बन्द हुन्छ। विज्ञान कक्ष र छत जस्ता ठाउँमा पहिले बुकिङ गर्नुपर्ने गाइड टुर (सशुल्क, करिब ९० मिनेट, जापानी भाषामा) मा मात्र पस्न पाइन्छ। विद्यालय भवनभित्र खानपिन गर्न पाइँदैन।',
          'Kunjungan gratis, dan Anda bebas melihat lorong dan ruang kelas di gedung sekolah. Jam buka pukul 10.00 sampai 17.00. Tutup setiap Senin (jika Senin hari libur nasional, tutup keesokan harinya) dan dari 29 Desember sampai 3 Januari. Beberapa tempat seperti ruang sains dan atap hanya bisa dimasuki saat tur berpemandu yang harus dipesan lebih dulu (berbayar, sekitar 90 menit, berbahasa Jepang). Dilarang makan dan minum di dalam gedung sekolah.',
          'လေ့လာကြည့်ရှုတာ အခမဲ့ဖြစ်ပြီး ကျောင်းဆောင်ရဲ့ စင်္ကြံတွေနဲ့ စာသင်ခန်းတွေကို လွတ်လွတ်လပ်လပ် ကြည့်လို့ ရပါတယ်။ ဖွင့်ချိန်က နံနက် ၁၀ နာရီကနေ ညနေ ၅ (၁၇) နာရီအထိ ဖြစ်ပါတယ်။ တနင်္လာနေ့ (တနင်္လာနေ့က ရုံးပိတ်ရက်ဆိုရင် နောက်တစ်ရက်) နဲ့ ဒီဇင်ဘာ ၂၉ ရက်ကနေ ဇန်နဝါရီ ၃ ရက်အထိ ပိတ်ပါတယ်။ သိပ္ပံခန်း၊ ခေါင်မိုးထပ် စတဲ့နေရာတွေကို ကြိုတင်ဘွတ်ကင်လုပ်ရတဲ့ လမ်းညွှန်ခရီးစဉ် (ငွေကြေးပေးရ၊ မိနစ် ၉၀ ခန့်၊ ဂျပန်ဘာသာ) မှာပဲ ဝင်လို့ ရပါတယ်။ ကျောင်းဆောင်ထဲမှာ စားတာ သောက်တာ မလုပ်ရပါ။'
        ),
        sources: ['toyosato-facilities', 'toyosato-kanko-hours', 'toyosato-rules', 'toyosato-kanko-guide', 'toyosato-kanko-kashikan']
      }
    ],

    vocab: [
      { id: 'kousha', jp: '{校舎|こうしゃ}', jlpt: '-', meaning: M('school building', '校舍', '교사(학교 건물)', 'tòa nhà trường học', 'विद्यालय भवन', 'gedung sekolah', 'ကျောင်းဆောင်') },
      { id: 'kyoushitsu', jp: '{教室|きょうしつ}', jlpt: 'N5', meaning: M('classroom', '教室', '교실', 'lớp học, phòng học', 'कक्षाकोठा', 'ruang kelas', 'စာသင်ခန်း') },
      { id: 'rouka', jp: '{廊下|ろうか}', jlpt: 'N5', meaning: M('corridor, hallway', '走廊', '복도', 'hành lang', 'करिडोर', 'lorong', 'စင်္ကြံ') },
      { id: 'kaidan', jp: '{階段|かいだん}', jlpt: 'N5', meaning: M('stairs', '楼梯', '계단', 'cầu thang', 'भर्‍याङ', 'tangga', 'လှေကား') },
      { id: 'tesuri', jp: '{手|て}すり', jlpt: '-', meaning: M('handrail', '扶手', '난간', 'tay vịn', 'रेलिङ (समाउने डन्डी)', 'pegangan tangga', 'လက်ရန်း') },
      { id: 'koudou', jp: '{講堂|こうどう}', jlpt: '-', meaning: M('auditorium, assembly hall', '礼堂', '강당', 'hội trường', 'सभाहल', 'aula', 'ခန်းမ') },
      { id: 'funsui', jp: '{噴水|ふんすい}', jlpt: '-', meaning: M('fountain', '喷泉', '분수', 'đài phun nước', 'फोहोरा', 'air mancur', 'ရေပန်း') },
      { id: 'mon', jp: '{門|もん}', jlpt: '-', meaning: M('gate', '门', '문(대문)', 'cổng', 'ढोका (मूल ढोका)', 'gerbang', 'ဂိတ်') },
      { id: 'sotsugyousei', jp: '{卒業生|そつぎょうせい}', jlpt: '-', meaning: M('graduate, former pupil', '毕业生', '졸업생', 'người đã tốt nghiệp, cựu học sinh', 'पूर्व विद्यार्थी', 'lulusan, alumni', 'ကျောင်းဆင်း၊ ကျောင်းသားဟောင်း') },
      { id: 'kifu', jp: '{寄付|きふ}する', jlpt: '-', meaning: M('to donate', '捐赠', '기부하다', 'quyên góp', 'दान गर्नु', 'menyumbang', 'လှူဒါန်းသည်') },
      { id: 'tateru', jp: '{建|た}てる', jlpt: 'N4', meaning: M('to build', '建造', '짓다, 세우다', 'xây dựng', 'बनाउनु (भवन)', 'membangun', 'ဆောက်သည်') },
      { id: 'nokosu', jp: '{残|のこ}す', jlpt: 'N4', meaning: M('to keep, to leave (for the future)', '保留，留下', '남기다', 'giữ lại, để lại', 'जोगाएर राख्नु', 'mempertahankan, menyisakan', 'ချန်ထားသည်၊ ထိန်းသိမ်းထားသည်') },
      { id: 'kyuukanbi', jp: '{休館日|きゅうかんび}', jlpt: '-', meaning: M('closed day (of a facility)', '休馆日', '휴관일', 'ngày nghỉ (của cơ sở)', 'बन्द हुने दिन', 'hari tutup', 'ပိတ်ရက်') },
      { id: 'annaijo', jp: '{案内所|あんないじょ}', jlpt: '-', meaning: M('information office', '咨询处', '안내소', 'văn phòng thông tin', 'सूचना केन्द्र', 'pusat informasi', 'သတင်းအချက်အလက် ရုံး') },
      { id: 'mochikaeru', jp: '{持|も}ち{帰|かえ}る', jlpt: '-', meaning: M('to take home', '带回去', '가지고 돌아가다', 'mang về', 'घर लैजानु', 'membawa pulang', 'အိမ်ပြန်ယူသွားသည်') }
    ],

    conversations: [
      {
        id: 'ty-hours', place: 'toyosato-school', checkpoint: 'gate', icon: '🕙',
        title: '{何時|なんじ}まで{開|あ}いていますか',
        subtitle: M('Until what time is it open?', '开到几点？', '몇 시까지 열려 있어요?', 'Mở cửa đến mấy giờ?', 'कति बजेसम्म खुला हुन्छ?', 'Buka sampai jam berapa?', 'ဘယ်နှနာရီအထိ ဖွင့်ထားလဲ။'),
        partner: '{近|ちか}くの{人|ひと}',
        steps: [
          {
            situation: '{正門|せいもん}の{前|まえ}にいます。{校舎|こうしゃ}を{見|み}たいですが、{何時|なんじ}まで{見|み}られるかわかりません。{近|ちか}くの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、{校舎|こうしゃ}は{何時|なんじ}まで{開|あ}いていますか。', ok: true, hint: '「{何時|なんじ}まで〜ていますか」で、{終|お}わりの{時間|じかん}を{聞|き}きます。' },
              { text: '{校舎|こうしゃ}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。{時間|じかん}を{聞|き}きましょう。' },
              { text: '{今|いま}、{何時|なんじ}ですか。', hint: 'これは{今|いま}の{時間|じかん}を{聞|き}く{言葉|ことば}です。' }
            ]
          },
          {
            line: '10{時|じ}から5{時|じ}までですよ。{見学|けんがく}は{無料|むりょう}です。でも、{月曜日|げつようび}はお{休|やす}みなので{気|き}をつけてくださいね。', en: 'It is open from 10 to 5. Visiting is free. But it is closed on Mondays, so please be careful.',
            zh: '从10点开到5点。参观免费。不过周一休息，请注意哦。', ko: '10시부터 5시까지예요. 견학은 무료예요. 하지만 월요일은 쉬니까 주의하세요.', vi: 'Mở từ 10 giờ đến 5 giờ đấy. Tham quan miễn phí. Nhưng thứ Hai nghỉ, nên bạn chú ý nhé.',
            ne: '१० बजेदेखि ५ बजेसम्म हो। अवलोकन निःशुल्क छ। तर सोमबार बन्द हुन्छ, ध्यान दिनुहोला।', id: 'Buka dari jam 10 sampai jam 5. Kunjungannya gratis. Tapi hari Senin tutup, jadi hati-hati, ya.', my: '၁၀ နာရီကနေ ၅ နာရီအထိပါ။ ကြည့်ရှုတာ အခမဲ့ပါ။ ဒါပေမဲ့ တနင်္လာနေ့ ပိတ်လို့ သတိထားပါနော်။',
            choices: [
              { text: 'わかりました。ありがとうございます。', ok: true },
              { text: 'じゃあ、{月曜日|げつようび}に{来|き}ます。', hint: '{月曜日|げつようび}はお{休|やす}みです。' },
              { text: 'いくら{払|はら}いますか。', hint: '「{無料|むりょう}」は、お{金|かね}がいらないことです。' }
            ]
          }
        ]
      },
      {
        id: 'ty-room', place: 'toyosato-school', checkpoint: 'staircase', icon: '🚪',
        title: 'この{部屋|へや}に{入|はい}ってもいいですか',
        subtitle: M('May I go into this room?', '可以进这个房间吗？', '이 방에 들어가도 돼요?', 'Tôi vào phòng này được không?', 'यो कोठामा पस्न मिल्छ?', 'Boleh saya masuk ke ruangan ini?', 'ဒီအခန်းထဲ ဝင်လို့ ရလား။'),
        partner: '{案内|あんない}の{人|ひと}',
        steps: [
          {
            situation: '{階段|かいだん}を{上|のぼ}りました。{閉|し}まっている{部屋|へや}があります。{入|はい}ってもいいか、{案内|あんない}の{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、この{部屋|へや}に{入|はい}ってもいいですか。', ok: true, hint: '「〜てもいいですか」で、してもいいかを{聞|き}きます。' },
              { text: 'この{部屋|へや}に{入|はい}ります。', hint: '{聞|き}かないで{入|はい}らないようにしましょう。{質問|しつもん}の{形|かたち}にします。' },
              { text: 'この{部屋|へや}はきれいですね。', hint: '{入|はい}ってもいいかを{聞|き}きましょう。' }
            ]
          },
          {
            line: 'ごめんなさい、この{部屋|へや}はガイドツアーのときだけ{入|はい}れます。{廊下|ろうか}やほかの{教室|きょうしつ}は{自由|じゆう}に{見|み}られますよ。', en: 'Sorry, this room can be entered only on the guided tour. You can look around the corridors and the other classrooms freely.',
            zh: '不好意思，这个房间只有参加导览团时才能进。走廊和其他教室可以自由参观。', ko: '죄송해요, 이 방은 가이드 투어 때만 들어갈 수 있어요. 복도나 다른 교실은 자유롭게 볼 수 있어요.', vi: 'Xin lỗi, phòng này chỉ được vào khi đi tour có hướng dẫn. Hành lang và các lớp học khác thì bạn có thể tự do xem.',
            ne: 'माफ गर्नुहोस्, यो कोठामा गाइड टुरको बेला मात्र पस्न पाइन्छ। करिडोर र अरू कक्षाकोठा भने स्वतन्त्र रूपमा हेर्न सकिन्छ।', id: 'Maaf, ruangan ini hanya bisa dimasuki saat tur berpemandu. Lorong dan ruang kelas lainnya bisa dilihat dengan bebas.', my: 'တောင်းပန်ပါတယ်၊ ဒီအခန်းကို လမ်းညွှန်ခရီးစဉ်မှာပဲ ဝင်လို့ ရပါတယ်။ စင်္ကြံနဲ့ တခြား စာသင်ခန်းတွေကိုတော့ လွတ်လွတ်လပ်လပ် ကြည့်လို့ ရပါတယ်။',
            choices: [
              { text: 'そうですか。じゃあ、ほかの{教室|きょうしつ}を{見|み}ます。', ok: true },
              { text: 'ちょっとだけ{入|はい}ります。', hint: 'ツアーのときだけ{入|はい}れる{部屋|へや}です。{入|はい}りません。' },
              { text: '{廊下|ろうか}はどこですか。', hint: '{今|いま}、{廊下|ろうか}にいます。ほかの{教室|きょうしつ}を{見|み}ることを{伝|つた}えましょう。' }
            ]
          }
        ]
      },
      {
        id: 'ty-eat', place: 'toyosato-school', checkpoint: 'memorial-hall', icon: '🍙',
        title: 'どこで{食|た}べたらいいですか',
        subtitle: M('Where should I eat?', '我应该在哪里吃东西？', '어디에서 먹으면 돼요?', 'Tôi nên ăn ở đâu?', 'कहाँ खाँदा हुन्छ?', 'Sebaiknya saya makan di mana?', 'ဘယ်မှာ စားရင် ကောင်းမလဲ။'),
        partner: '{観光案内所|かんこうあんないじょ}の{人|ひと}',
        steps: [
          {
            situation: '{酬徳記念館|しゅうとくきねんかん}の{観光案内所|かんこうあんないじょ}にいます。お{弁当|べんとう}を{持|も}っています。どこで{食|た}べたらいいか{聞|き}きます。',
            choices: [
              { text: 'すみません、お{弁当|べんとう}はどこで{食|た}べたらいいですか。', ok: true, hint: '「どこで〜たらいいですか」で、いい{場所|ばしょ}を{聞|き}きます。' },
              { text: '{教室|きょうしつ}で{食|た}べます。', hint: '{校舎|こうしゃ}の{中|なか}では{食|た}べられません。{聞|き}いてみましょう。' },
              { text: 'お{弁当|べんとう}はいくらですか。', hint: 'お{弁当|べんとう}はもう{持|も}っています。{食|た}べる{場所|ばしょ}を{聞|き}きましょう。' }
            ]
          },
          {
            line: '{校舎|こうしゃ}の{中|なか}では{食|た}べたり{飲|の}んだりできません。{外|そと}か、この{案内所|あんないじょ}のまわりで{食|た}べてください。ゴミ{箱|ばこ}はないので、ゴミは{持|も}って{帰|かえ}ってくださいね。', en: 'You cannot eat or drink inside the school building. Please eat outside or around this information office. There are no rubbish bins, so please take your rubbish home.',
            zh: '校舍里面不能吃东西喝饮料。请在外面或这个咨询处周围吃。这里没有垃圾桶，请把垃圾带回去哦。', ko: '교사 안에서는 먹거나 마실 수 없어요. 밖이나 이 안내소 주변에서 드세요. 쓰레기통이 없으니 쓰레기는 가져가 주세요.', vi: 'Bên trong tòa nhà trường không được ăn uống. Bạn hãy ăn ở bên ngoài hoặc quanh văn phòng thông tin này. Ở đây không có thùng rác, nên hãy mang rác về nhé.',
            ne: 'विद्यालय भवनभित्र खानपिन गर्न पाइँदैन। बाहिर वा यो सूचना केन्द्र वरिपरि खानुहोस्। फोहोर फाल्ने भाँडो छैन, त्यसैले फोहोर घर लैजानुहोला।', id: 'Di dalam gedung sekolah tidak boleh makan dan minum. Silakan makan di luar atau di sekitar pusat informasi ini. Tidak ada tempat sampah, jadi tolong bawa pulang sampahnya, ya.', my: 'ကျောင်းဆောင်ထဲမှာ စားတာ သောက်တာ မလုပ်ရပါဘူး။ အပြင်မှာ ဒါမှမဟုတ် ဒီသတင်းအချက်အလက်ရုံး ပတ်ဝန်းကျင်မှာ စားပါ။ အမှိုက်ပုံး မရှိလို့ အမှိုက်ကို အိမ်ပြန်ယူသွားပေးပါနော်။',
            choices: [
              { text: 'わかりました。ゴミは{持|も}って{帰|かえ}ります。', ok: true },
              { text: 'ゴミはここに{置|お}いてもいいですか。', hint: 'ゴミ{箱|ばこ}はありません。ゴミは{持|も}って{帰|かえ}ります。' },
              { text: 'じゃあ、{講堂|こうどう}で{食|た}べます。', hint: '{外|そと}か、{案内所|あんないじょ}のまわりで{食|た}べましょう。' }
            ]
          }
        ]
      }
    ],

    quiz: [
      {
        id: 'ty-q1', q: '「階段」の{読|よ}み{方|かた}はどれですか。',
        choices: ['かいだん', 'かいでん', 'はしご'], answer: 0,
        explain: T('「{階段|かいだん}」と{読|よ}みます。{上|うえ}の{階|かい}や{下|した}の{階|かい}へ{行|い}くときに{使|つか}います。', 'It is read "kaidan" (stairs). You use them to go to an upper or lower floor.', '读作"かいだん"（楼梯），用于去楼上或楼下。', '"かいだん"(계단)이라고 읽습니다. 위층이나 아래층으로 갈 때 씁니다.', 'Đọc là "kaidan" (cầu thang), dùng để lên hoặc xuống tầng.', '"काइदान" (भर्‍याङ) पढिन्छ। माथिल्लो वा तल्लो तल्लामा जान प्रयोग गरिन्छ।', 'Dibaca "kaidan" (tangga), dipakai untuk naik atau turun lantai.', '"ခိုင်ဒန်း" (လှေကား) လို့ ဖတ်ပါတယ်။ အပေါ်ထပ် ဒါမှမဟုတ် အောက်ထပ်ကို သွားတဲ့အခါ သုံးပါတယ်။')
      },
      {
        id: 'ty-q2', q: '「廊下」の{読|よ}み{方|かた}はどれですか。',
        choices: ['ろうか', 'ろうげ', 'かいろう'], answer: 0,
        explain: T('「{廊下|ろうか}」と{読|よ}みます。この{校舎|こうしゃ}の1{階|かい}の{廊下|ろうか}は、{長|なが}さが100メートルもあります。', 'It is read "rouka" (corridor). The first-floor corridor of this building is as long as 100 meters.', '读作"ろうか"（走廊）。这座校舍一楼的走廊长达100米。', '"ろうか"(복도)라고 읽습니다. 이 교사의 1층 복도는 길이가 100미터나 됩니다.', 'Đọc là "rouka" (hành lang). Hành lang tầng 1 của tòa nhà này dài tới 100 mét.', '"रोउका" (करिडोर) पढिन्छ। यो भवनको पहिलो तल्लाको करिडोर १०० मिटरसम्म लामो छ।', 'Dibaca "rouka" (lorong). Lorong lantai 1 gedung ini panjangnya sampai 100 meter.', '"ရိုးခ" (စင်္ကြံ) လို့ ဖတ်ပါတယ်။ ဒီကျောင်းဆောင်ရဲ့ ပထမထပ် စင်္ကြံဟာ မီတာ ၁၀၀ တောင် ရှည်ပါတယ်။')
      },
      {
        id: 'ty-q3', q: 'この{校舎|こうしゃ}ができたのは{何年|なんねん}ですか。',
        choices: ['1937{年|ねん}', '1868{年|ねん}', '2004{年|ねん}'], answer: 0,
        explain: T('1937{年|ねん}にできました。2004{年|ねん}は、{後|うし}ろに{新|あたら}しい{校舎|こうしゃ}ができた{年|とし}です。', 'It was completed in 1937. 2004 is the year the new school building behind it was finished.', '建成于1937年。2004年是后面的新校舍建成的年份。', '1937년에 완성되었습니다. 2004년은 뒤쪽에 새 교사가 생긴 해입니다.', 'Hoàn thành năm 1937. Năm 2004 là năm tòa nhà trường mới phía sau được xây xong.', 'सन् १९३७ मा बनेको हो। सन् २००४ चाहिँ पछाडिको नयाँ विद्यालय भवन बनेको वर्ष हो।', 'Selesai dibangun pada tahun 1937. Tahun 2004 adalah tahun gedung sekolah baru di belakangnya selesai.', '၁၉၃၇ ခုနှစ်မှာ ပြီးစီးခဲ့ပါတယ်။ ၂၀၀၄ ခုနှစ်ကတော့ နောက်ဘက်က ကျောင်းဆောင်အသစ် ဆောက်ပြီးတဲ့ နှစ်ပါ။')
      },
      {
        id: 'ty-q4', q: 'この{学校|がっこう}を{建|た}てるお{金|かね}を{寄付|きふ}したのは{誰|だれ}ですか。',
        choices: ['{卒業生|そつぎょうせい}の{古川鉄治郎|ふるかわてつじろう}', 'アメリカの{会社|かいしゃ}', '{東京|とうきょう}の{大学|だいがく}'], answer: 0,
        explain: T('この{学校|がっこう}の{卒業生|そつぎょうせい}、{古川鉄治郎|ふるかわてつじろう}です。{玄関|げんかん}の{近|ちか}くに{像|ぞう}があります。{設計|せっけい}はアメリカ{人|じん}の{建築家|けんちくか}ヴォーリズです。', 'It was Furukawa Tetsujiro, a former pupil of this school. His bust stands near the entrance. The designer was the American architect Vories.', '是这所学校的毕业生古川铁治郎。正门玄关附近有他的胸像。设计者是美国建筑师沃利斯。', '이 학교의 졸업생 후루카와 데쓰지로입니다. 현관 근처에 흉상이 있습니다. 설계는 미국인 건축가 보리스입니다.', 'Đó là Furukawa Tetsujiro, cựu học sinh của trường. Tượng của ông ở gần lối vào. Người thiết kế là kiến trúc sư người Mỹ Vories.', 'यही विद्यालयका पूर्व विद्यार्थी फुरुकावा तेत्सुजिरो हुन्। प्रवेशद्वार नजिक उनको मूर्ति छ। डिजाइन चाहिँ अमेरिकी वास्तुकार भोरिजले गरेका हुन्।', 'Furukawa Tetsujiro, alumni sekolah ini. Patungnya ada di dekat pintu masuk. Perancangnya adalah arsitek Amerika, Vories.', 'ဒီကျောင်းရဲ့ ကျောင်းသားဟောင်း ဖူရုခါဝါ တဲ့ဆုဂျီရို ပါ။ ဝင်ပေါက်အနီးမှာ သူ့ရုပ်တု ရှိပါတယ်။ ဒီဇိုင်းဆွဲသူကတော့ အမေရိကန် ဗိသုကာပညာရှင် ဗိုရီးစ် ပါ။')
      },
      {
        id: 'ty-q5', q: '{階段|かいだん}の{手|て}すりにあるのは、どの{話|はなし}の{飾|かざ}りですか。',
        choices: ['うさぎとかめ', 'つるとかめ', 'いぬとさる'], answer: 0,
        explain: T('「うさぎとかめ」です。「{誰|だれ}も{見|み}ていなくても、がんばり{続|つづ}けよう」という{古川鉄治郎|ふるかわてつじろう}の{先生|せんせい}の{言葉|ことば}を{伝|つた}えていると{言|い}われます。', 'It is "The Hare and the Tortoise." It is said to pass on the words of Furukawa Tetsujiro\'s teacher: "Keep trying, even when nobody is watching."', '是"龟兔赛跑"。据说它传达了古川铁治郎的老师说过的话："即使没有人看着，也要继续努力。"', '"토끼와 거북이"입니다. "아무도 보고 있지 않아도 계속 노력하자"라는 후루카와 데쓰지로 선생님의 말을 전한다고 합니다.', 'Đó là "Thỏ và Rùa". Người ta nói nó truyền lại lời của thầy giáo Furukawa Tetsujiro: "Dù không ai nhìn thấy, hãy tiếp tục cố gắng."', 'यो "खरायो र कछुवा" हो। यसले फुरुकावा तेत्सुजिरोका शिक्षकको "कसैले नहेरे पनि मेहनत गरिरहनू" भन्ने कुरा सिकाउँछ भनिन्छ।', 'Itu "Kelinci dan Kura-kura". Konon hiasan ini meneruskan pesan guru Furukawa Tetsujiro: "Teruslah berusaha, walaupun tidak ada yang melihat."', '"ယုန်နဲ့ လိပ်" ပါ။ "ဘယ်သူမှ မကြည့်နေရင်တောင် ဆက်ကြိုးစားပါ" ဆိုတဲ့ ဖူရုခါဝါ တဲ့ဆုဂျီရို ရဲ့ ဆရာ့စကားကို လက်ဆင့်ကမ်းတယ်လို့ ဆိုကြပါတယ်။')
      },
      {
        id: 'ty-q6', q: '{校舎|こうしゃ}の1{階|かい}の{廊下|ろうか}の{長|なが}さは、どのぐらいですか。',
        choices: ['{約|やく}10メートル', '{約|やく}100メートル', '{約|やく}1000メートル'], answer: 1,
        explain: T('1{階|かい}の{廊下|ろうか}は{約|やく}100メートル、2{階|かい}は{約|やく}88メートルです。{廊下|ろうか}を{走|はし}らないで、{静|しず}かに{歩|ある}きましょう。', 'The first-floor corridor is about 100 meters long, and the second floor about 88 meters. Do not run in the corridor; walk quietly.', '一楼走廊约100米，二楼约88米。不要在走廊里奔跑，请安静地走。', '1층 복도는 약 100미터, 2층은 약 88미터입니다. 복도에서 뛰지 말고 조용히 걸어요.', 'Hành lang tầng 1 dài khoảng 100 mét, tầng 2 khoảng 88 mét. Đừng chạy trong hành lang, hãy đi nhẹ nhàng.', 'पहिलो तल्लाको करिडोर करिब १०० मिटर र दोस्रो तल्लाको करिब ८८ मिटर छ। करिडोरमा नदौडिनुहोस्, चुपचाप हिँड्नुहोस्।', 'Lorong lantai 1 panjangnya sekitar 100 meter, lantai 2 sekitar 88 meter. Jangan berlari di lorong; berjalanlah dengan tenang.', 'ပထမထပ် စင်္ကြံက မီတာ ၁၀၀ ခန့်၊ ဒုတိယထပ်က မီတာ ၈၈ ခန့် ရှည်ပါတယ်။ စင်္ကြံမှာ မပြေးဘဲ တိတ်တိတ်လေး လမ်းလျှောက်ပါ။')
      },
      {
        id: 'ty-q7', q: 'お{弁当|べんとう}を{持|も}ってきました。いいのはどれですか。',
        choices: ['{教室|きょうしつ}の{中|なか}で{食|た}べる', '{外|そと}で{食|た}べて、ゴミは{持|も}って{帰|かえ}る', '{食|た}べたあと、ゴミを{廊下|ろうか}に{置|お}いていく'], answer: 1,
        explain: T('{校舎|こうしゃ}の{中|なか}では{食|た}べたり{飲|の}んだりできません。ゴミ{箱|ばこ}もないので、ゴミは{持|も}って{帰|かえ}ります。', 'Eating and drinking are not allowed inside the school building. There are no rubbish bins either, so take your rubbish home.', '校舍内禁止饮食。也没有垃圾桶，所以要把垃圾带回去。', '교사 안에서는 먹거나 마실 수 없습니다. 쓰레기통도 없으니 쓰레기는 가져갑니다.', 'Không được ăn uống bên trong tòa nhà trường. Cũng không có thùng rác, nên hãy mang rác về.', 'विद्यालय भवनभित्र खानपिन गर्न पाइँदैन। फोहोर फाल्ने भाँडो पनि छैन, त्यसैले फोहोर घर लैजानुहोस्।', 'Di dalam gedung sekolah tidak boleh makan dan minum. Tempat sampah juga tidak ada, jadi bawa pulang sampah Anda.', 'ကျောင်းဆောင်ထဲမှာ စားတာ သောက်တာ မလုပ်ရပါ။ အမှိုက်ပုံးလည်း မရှိလို့ အမှိုက်ကို အိမ်ပြန်ယူသွားပါ။')
      },
      {
        id: 'ty-q8', q: '{豊郷小学校旧校舎群|とよさとしょうがっこうきゅうこうしゃぐん}が{休|やす}みなのは、{何曜日|なんようび}ですか。',
        choices: ['{日曜日|にちようび}', '{月曜日|げつようび}', '{休|やす}みの{日|ひ}はない'], answer: 1,
        explain: T('{月曜日|げつようび}です（{祝日|しゅくじつ}のときは{次|つぎ}の{日|ひ}）。12{月|がつ}29{日|にち}から1{月|がつ}3{日|か}までも{休|やす}みです。', 'It is Monday (the next day if Monday is a public holiday). It is also closed from December 29 to January 3.', '是周一（遇节假日则为次日）。12月29日至1月3日也休息。', '월요일입니다(공휴일이면 다음 날). 12월 29일부터 1월 3일까지도 쉽니다.', 'Là thứ Hai (nếu thứ Hai là ngày lễ thì nghỉ ngày hôm sau). Từ 29/12 đến 3/1 cũng nghỉ.', 'सोमबार हो (सोमबार सार्वजनिक बिदा परे अर्को दिन)। डिसेम्बर २९ देखि जनवरी ३ सम्म पनि बन्द हुन्छ।', 'Hari Senin (jika Senin hari libur nasional, keesokan harinya). Dari 29 Desember sampai 3 Januari juga tutup.', 'တနင်္လာနေ့ပါ (ရုံးပိတ်ရက်နဲ့ တိုက်ရင် နောက်တစ်ရက်)။ ဒီဇင်ဘာ ၂၉ ရက်ကနေ ဇန်နဝါရီ ၃ ရက်အထိလည်း ပိတ်ပါတယ်။')
      }
    ],

    missions: [
      {
        id: 'ty-m1', order: 1, checkpoint: 'gate', type: 'conversation', ref: 'ty-hours',
        title: '{開館時間|かいかんじかん}を{聞|き}こう',
        goal: T('「{何時|なんじ}まで{開|あ}いていますか」を{使|つか}って、{見学|けんがく}できる{時間|じかん}を{聞|き}こう。', 'Ask about visiting hours using "Nanji made aite imasu ka."', '用"何時まで開いていますか"询问参观时间。', '"何時まで開いていますか"를 써서 견학 시간을 물어보세요.', 'Dùng "Nanji made aite imasu ka" để hỏi giờ tham quan.', '"नान्जि मादे आइते इमासु का" प्रयोग गरेर अवलोकन गर्न मिल्ने समय सोध्नुहोस्।', 'Tanyakan jam kunjungan dengan "Nanji made aite imasu ka".', '"နန်ဂျိ မာဒဲ အိုင်တဲ အီမာစု ခ" ကို သုံးပြီး ကြည့်ရှုလို့ရတဲ့ အချိန်ကို မေးကြည့်ပါ။')
      },
      {
        id: 'ty-m2', order: 2, checkpoint: 'fountain', type: 'quiz', ref: 'ty-q4',
        title: '{学校|がっこう}を{建|た}てた{人|ひと}',
        goal: T('{胸像|きょうぞう}を{見|み}て、{学校|がっこう}のためにお{金|かね}を{寄付|きふ}した{人|ひと}をクイズで{答|こた}えよう。', 'Look at the bust and answer in a quiz who donated the money for the school.', '看看胸像，通过测验回答为学校捐款的人是谁。', '흉상을 보고, 학교를 위해 돈을 기부한 사람을 퀴즈로 답해 보세요.', 'Nhìn tượng bán thân và trả lời qua câu đố: ai đã quyên góp tiền cho trường.', 'मूर्ति हेरेर, विद्यालयका लागि पैसा दान गर्ने व्यक्ति को हुन्, प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Lihat patung dadanya, lalu jawab di kuis siapa yang menyumbangkan uang untuk sekolah.', 'ရုပ်တုကို ကြည့်ပြီး ကျောင်းအတွက် ငွေလှူခဲ့သူ ဘယ်သူလဲ ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'ty-m3', order: 3, checkpoint: 'staircase', type: 'culture', ref: 'usagi-kame',
        title: 'うさぎとかめの{話|はなし}',
        goal: T('{手|て}すりの「うさぎとかめ」に{込|こ}められた{話|はなし}を{読|よ}もう。', 'Read the story behind the "Hare and Tortoise" on the handrail.', '阅读扶手上"龟兔赛跑"装饰背后的故事。', '난간의 "토끼와 거북이"에 담긴 이야기를 읽어 보세요.', 'Đọc câu chuyện ẩn sau "Thỏ và Rùa" trên tay vịn.', 'रेलिङको "खरायो र कछुवा" पछाडिको कथा पढ्नुहोस्।', 'Baca kisah di balik "Kelinci dan Kura-kura" di pegangan tangga.', 'လက်ရန်းပေါ်က "ယုန်နဲ့ လိပ်" နောက်ကွယ်က ဇာတ်လမ်းကို ဖတ်ပါ။')
      },
      {
        id: 'ty-m4', order: 4, checkpoint: 'staircase', type: 'conversation', ref: 'ty-room',
        title: '{入|はい}ってもいいか{聞|き}こう',
        goal: T('「〜てもいいですか」を{使|つか}って、{部屋|へや}に{入|はい}ってもいいか{聞|き}こう。', 'Ask whether you may enter a room using "...te mo ii desu ka."', '用"〜てもいいですか"询问可不可以进房间。', '"~てもいいですか"를 써서 방에 들어가도 되는지 물어보세요.', 'Dùng "...te mo ii desu ka" để hỏi có được vào phòng không.', '"...ते मो इइ देसु का" प्रयोग गरेर कोठामा पस्न मिल्छ कि सोध्नुहोस्।', 'Tanyakan apakah boleh masuk ke ruangan dengan "...te mo ii desu ka".', '"...တဲ မို အီး ဒက်စု ခ" ကို သုံးပြီး အခန်းထဲ ဝင်လို့ ရလား မေးကြည့်ပါ။')
      },
      {
        id: 'ty-m5', order: 5, checkpoint: 'auditorium', type: 'culture', ref: 'kodo',
        title: '{講堂|こうどう}を{知|し}ろう',
        goal: T('{礼拝堂|れいはいどう}のような{講堂|こうどう}と、{古|ふる}いピアノについて{読|よ}もう。', 'Read about the chapel-like auditorium and its old piano.', '阅读关于像礼拜堂一样的礼堂和老钢琴的介绍。', '예배당 같은 강당과 오래된 피아노에 대해 읽어 보세요.', 'Đọc về hội trường giống nhà nguyện và cây đàn piano cổ.', 'प्रार्थनाघरजस्तो सभाहल र पुरानो पियानोबारे पढ्नुहोस्।', 'Baca tentang aula yang seperti kapel dan piano tuanya.', 'ဝတ်ပြုဆောင်လို ခန်းမနဲ့ စန္ဒယားဟောင်းအကြောင်း ဖတ်ပါ။')
      },
      {
        id: 'ty-m6', order: 6, checkpoint: 'memorial-hall', type: 'conversation', ref: 'ty-eat',
        title: '{食|た}べる{場所|ばしょ}を{聞|き}こう',
        goal: T('「どこで〜たらいいですか」を{使|つか}って、お{弁当|べんとう}を{食|た}べる{場所|ばしょ}を{聞|き}こう。', 'Ask where to eat your packed lunch using "Doko de ...tara ii desu ka."', '用"どこで〜たらいいですか"询问在哪里吃便当。', '"どこで~たらいいですか"를 써서 도시락을 먹을 장소를 물어보세요.', 'Dùng "Doko de ...tara ii desu ka" để hỏi nơi ăn cơm hộp.', '"दोको दे ...तारा इइ देसु का" प्रयोग गरेर खाजा खाने ठाउँ सोध्नुहोस्।', 'Tanyakan tempat makan bekal dengan "Doko de ...tara ii desu ka".', '"ဒိုခို ဒဲ ...တာရ အီး ဒက်စု ခ" ကို သုံးပြီး ထမင်းဘူး စားရမယ့်နေရာကို မေးကြည့်ပါ။')
      }
    ],

    manners: [
      {
        id: 'food', sources: ['toyosato-kanko-kashikan'],
        text: T('{校舎|こうしゃ}の{中|なか}で{食|た}べたり{飲|の}んだりしない。ゴミ{箱|ばこ}はないので、ゴミは{持|も}って{帰|かえ}る。', 'Do not eat or drink inside the school building. There are no rubbish bins, so take your rubbish home.', '不要在校舍内饮食。这里没有垃圾桶，请把垃圾带回去。', '교사 안에서 먹거나 마시지 않는다. 쓰레기통이 없으니 쓰레기는 가져간다.', 'Không ăn uống bên trong tòa nhà trường. Không có thùng rác, nên mang rác về.', 'विद्यालय भवनभित्र खानपिन नगर्ने। फोहोर फाल्ने भाँडो नभएकाले फोहोर घर लैजाने।', 'Jangan makan dan minum di dalam gedung sekolah. Tidak ada tempat sampah, jadi bawa pulang sampah Anda.', 'ကျောင်းဆောင်ထဲမှာ မစားရ၊ မသောက်ရ။ အမှိုက်ပုံး မရှိလို့ အမှိုက်ကို အိမ်ပြန်ယူသွားရ။')
      },
      {
        id: 'rooms', sources: ['toyosato-facilities', 'toyosato-kanko-guide'],
        text: T('{自由|じゆう}に{見|み}られる{所|ところ}と、ガイドツアー（{有料|ゆうりょう}・{予約|よやく}）のときだけ{入|はい}れる{部屋|へや}がある。{閉|し}まっている{部屋|へや}に{勝手|かって}に{入|はい}らない。', 'Some areas are free to look around, and some rooms can be entered only on the guided tour (paid, booking required). Do not enter closed rooms on your own.', '有可以自由参观的地方，也有只有参加导览团（收费、需预约）才能进的房间。不要擅自进入关着的房间。', '자유롭게 볼 수 있는 곳과 가이드 투어(유료·예약) 때만 들어갈 수 있는 방이 있다. 닫혀 있는 방에 마음대로 들어가지 않는다.', 'Có khu vực được tự do tham quan và có phòng chỉ vào được khi đi tour có hướng dẫn (có phí, cần đặt trước). Không tự ý vào phòng đang đóng.', 'स्वतन्त्र रूपमा हेर्न मिल्ने ठाउँ र गाइड टुर (सशुल्क, बुकिङ आवश्यक) मा मात्र पस्न मिल्ने कोठा छन्। बन्द कोठामा आफूखुसी नपस्ने।', 'Ada area yang bebas dilihat dan ada ruangan yang hanya bisa dimasuki saat tur berpemandu (berbayar, perlu reservasi). Jangan masuk ke ruangan yang tertutup sembarangan.', 'လွတ်လွတ်လပ်လပ် ကြည့်လို့ရတဲ့ နေရာတွေနဲ့ လမ်းညွှန်ခရီးစဉ် (ငွေကြေးပေးရ၊ ကြိုတင်ဘွတ်ကင်) မှာပဲ ဝင်လို့ရတဲ့ အခန်းတွေ ရှိတယ်။ ပိတ်ထားတဲ့ အခန်းထဲ စိတ်ထင်တိုင်း မဝင်ရ။')
      },
      {
        id: 'photo', sources: ['toyosato-kanko-kashikan'],
        text: T('{自分|じぶん}の{記念|きねん}の{写真|しゃしん}は{自由|じゆう}に{撮|と}れる。コスプレや{教室|きょうしつ}の{中|なか}での{撮影|さつえい}は、{部屋|へや}を{借|か}りる{必要|ひつよう}がある。', 'You may freely take personal souvenir photos. For cosplay or photo shoots inside a classroom, you need to rent a room.', '个人纪念照片可以自由拍摄。角色扮演或在教室内拍摄，需要租借房间。', '자신의 기념사진은 자유롭게 찍을 수 있다. 코스프레나 교실 안에서의 촬영은 방을 빌려야 한다.', 'Có thể tự do chụp ảnh kỷ niệm cá nhân. Cosplay hoặc chụp ảnh bên trong lớp học thì cần thuê phòng.', 'आफ्नो सम्झनाका फोटो स्वतन्त्र रूपमा खिच्न सकिन्छ। कस्प्ले वा कक्षाकोठाभित्र फोटो सुटका लागि कोठा भाडामा लिनुपर्छ।', 'Foto kenang-kenangan pribadi boleh diambil dengan bebas. Untuk cosplay atau pemotretan di dalam ruang kelas, Anda perlu menyewa ruangan.', 'ကိုယ်ပိုင် အမှတ်တရ ဓာတ်ပုံတွေကို လွတ်လွတ်လပ်လပ် ရိုက်လို့ရတယ်။ ကော့စပလေး ဒါမှမဟုတ် စာသင်ခန်းထဲမှာ ဓာတ်ပုံရိုက်ကူးဖို့ဆိုရင် အခန်း ငှားရမယ်။')
      },
      {
        id: 'school', sources: [],
        text: T('{後|うし}ろにある{今|いま}の{小学校|しょうがっこう}では、{子|こ}どもたちが{勉強|べんきょう}している。{見学|けんがく}の{場所|ばしょ}ではないので、{入|はい}らない。{大|おお}きな{声|こえ}を{出|だ}さない。', 'The current elementary school behind is where children study. It is not a place for visitors, so do not go in. Do not be loud.', '后面现在的小学有孩子们在上课。那里不是参观的地方，不要进入，也不要大声喧哗。', '뒤쪽에 있는 지금의 초등학교에서는 아이들이 공부하고 있다. 견학 장소가 아니므로 들어가지 않는다. 큰 소리를 내지 않는다.', 'Ở trường tiểu học hiện tại phía sau, các em nhỏ đang học. Đó không phải nơi tham quan, nên không đi vào. Không nói to.', 'पछाडिको अहिलेको प्राथमिक विद्यालयमा बच्चाहरू पढिरहेका हुन्छन्। त्यो अवलोकन गर्ने ठाउँ होइन, त्यसैले नपस्ने। ठूलो स्वरले नबोल्ने।', 'Di SD yang sekarang di bagian belakang, anak-anak sedang belajar. Itu bukan tempat kunjungan, jadi jangan masuk. Jangan berisik.', 'နောက်ဘက်က လက်ရှိ မူလတန်းကျောင်းမှာ ကလေးတွေ စာသင်နေကြတယ်။ လေ့လာကြည့်ရှုရာ နေရာ မဟုတ်လို့ မဝင်ရ။ ကျယ်ကျယ် မအော်ရ။')
      },
      {
        id: 'plan', sources: ['toyosato-rules', 'toyosato-kanko-rental', 'toyosato-kanko-top'],
        text: T('{月曜日|げつようび}と12{月|がつ}29{日|にち}〜1{月|がつ}3{日|か}は{休|やす}み。{講堂|こうどう}は{貸|か}し{出|だ}しの{日|ひ}は{入|はい}れない。{駐車場|ちゅうしゃじょう}がいっぱいのときは、{町役場|まちやくば}の{駐車場|ちゅうしゃじょう}を{使|つか}う。', 'Closed on Mondays and from December 29 to January 3. The auditorium cannot be entered on rental days. When the parking lot is full, use the town hall parking lot.', '周一和12月29日至1月3日休馆。礼堂出租的日子不能进入。停车场满了的时候，请使用町政府的停车场。', '월요일과 12월 29일~1월 3일은 휴관. 강당은 대여하는 날에는 들어갈 수 없다. 주차장이 꽉 찼을 때는 마을 사무소(정사무소) 주차장을 이용한다.', 'Nghỉ vào thứ Hai và từ 29/12 đến 3/1. Ngày hội trường cho thuê thì không vào được. Khi bãi đỗ xe đầy, hãy dùng bãi đỗ xe của trụ sở thị trấn.', 'सोमबार र डिसेम्बर २९ देखि जनवरी ३ सम्म बन्द। सभाहल भाडामा दिएको दिन भित्र पस्न पाइँदैन। पार्किङ भरिएको बेला नगरपालिका कार्यालयको पार्किङ प्रयोग गर्ने।', 'Tutup setiap Senin dan dari 29 Desember sampai 3 Januari. Aula tidak bisa dimasuki pada hari disewakan. Saat parkiran penuh, gunakan parkiran kantor kota.', 'တနင်္လာနေ့နဲ့ ဒီဇင်ဘာ ၂၉ ရက် ~ ဇန်နဝါရီ ၃ ရက် ပိတ်တယ်။ ခန်းမကို ငှားထားတဲ့နေ့မှာ မဝင်ရ။ ကားပါကင် ပြည့်နေရင် မြို့နယ်ရုံးရဲ့ ကားပါကင်ကို သုံးပါ။')
      }
    ],

    assets: {
      policy: '3D モデルは Blender でオリジナル制作（tools/blender/fields/toyosato_school.py）。配置は OpenStreetMap と地理院の航空写真で確認。テクスチャ・写真・音声は使わない。公式の平面図・写真は形の確認だけに使い、写したり配ったりしない。',
      avoid: [
        'アニメの画像・キャラクター・作品名のロゴ、作品の場面の構図をまねた演出',
        '町なかにあるキャラクターの飛び出し看板（ファンアート）。ふつうの飛び出し坊やの形にとどめる',
        'ファンが教室に置いていった作品ゆかりの小物（ティーセット・ケーキ・楽器など）',
        '公式サイトの平面図・写真や、他人が撮影した写真・動画をもとにしたトレース・3D スキャン',
        '今の豊郷小学校（新校舎・運動場）の子ども・校章・掲示物。新校舎は遠くの形だけにする',
        'ガイドツアーでしか入れない部屋（理科室・貴賓室・屋上など）に自由に入れるように見せること'
      ]
    },

    review: {
      status: '要レビュー',
      needs: [
        '日本語教師：会話（「何時まで開いていますか」「〜てもいいですか」「どこで〜たらいいですか」）と語彙の難易度',
        '各言語の話者：7 言語の訳（とくにネパール語・ミャンマー語）。ヴォーリズ・古川鉄治郎のカタカナ表記',
        '開館時間：観光協会のお知らせ（toyosato-kanko-hours）では 2026-04-01 から 10:00〜17:00。町の公式サイト（toyosato-facilities）はまだ 9:00〜17:00 のまま（2026-12-28）。教材は 10:00〜17:00 にした',
        'アニメの聖地として知られることの出典は Wikipedia（toyosato-wiki）だけ。公式の出典が見つかれば差し替える',
        '「満車時は町役場の駐車場」は観光協会のお知らせ。具体的なページの URL は未確認（トップページを出典にした）',
        '「後ろの今の小学校は見学の場所ではない」は推測（現役の学校のため）。公式の記載は見つかっていない（manners.school の sources は空）',
        'うさぎとかめの飾りがどの階段にあるか・いくつあるか、材質（ブロンズか真鍮か）は出典で確認できず、教材に書いていない',
        '靴・スリッパのルール、講堂の舞台の位置・席の数、酬徳記念館の部屋の配置、建物の高さは不明なので書いていない',
        '2027-01-27 の臨時休館などの一時的なお知らせは、時期が過ぎるので書いていない',
        '会話の「案内の人」「観光案内所の人」のせりふは練習用の創作'
      ]
    }
  });
  D.sources.push(
    { id: 'shimo-wiki-station', title: 'Wikipedia「下北沢駅」', url: 'https://ja.wikipedia.org/wiki/%E4%B8%8B%E5%8C%97%E6%B2%A2%E9%A7%85', checkedAt: '2026-12-28', note: '二次資料（公式ではない）。小田急線は2013年3月23日に地下化（複々線、緩行線ホームは地下1階・急行線ホームは地下2階）。京王井の頭線は高架駅・島式1面2線。東口などの開業日は資料により食い違いがあるため教材に書かない' },
    { id: 'shimo-keio-bridge', title: '京王電鉄 ニュースリリース「下北沢駅 小田急線交差部の橋りょう架け替え工事」（2018年1月30日）', url: 'https://www.keio.co.jp/news/update/news_release/news_release2017/nr180130_shimokitazawakouji.pdf', checkedAt: '2026-12-28', note: '小田急線の上をまたぐ井の頭線の橋（約37m）を2018年に架け替え（上り線2月・下り線5月）。超高強度繊維補強コンクリートの桁' },
    { id: 'shimo-viaduct-shops', title: 'Impress Watch「井の頭線 下北沢駅の高架下に商業施設」', url: 'https://www.watch.impress.co.jp/docs/news/1412656.html', checkedAt: '2026-12-28', note: '報道。井の頭線の高架下（駅の東）に商業施設、2022年に開業（区画により3月・7月）。高架沿いに歩行者優先の道' },
    { id: 'shimo-senrogai', title: '下北線路街 公式サイト「コンセプト」', url: 'https://senrogai.com/concept', checkedAt: '2026-12-28', note: '小田急線の地下化でできた線路跡、東北沢〜世田谷代田の約1.7km。「支援型開発」。緑の多い道、保育園・学生寮・長屋のような小さな店・温泉旅館などの施設' },
    { id: 'shimo-senrogai-open', title: 'Impress Watch「下北線路街 全面開業」', url: 'https://www.watch.impress.co.jp/docs/news/1401898.html', checkedAt: '2026-12-28', note: '報道。東北沢・下北沢・世田谷代田の3つの区間に13の施設。2022年5月28日に全面開業' },
    { id: 'shimo-gotokyo', title: 'GO TOKYO（東京の観光公式サイト）「下北沢」', url: 'https://www.gotokyo.org/jp/spot/110/index.html', checkedAt: '2026-12-28', note: '古着屋・レコード店・カフェ・安い居酒屋・ライブハウス・ジャズバーなどが集まる「東京随一のカルチャータウン」。周りは落ち着いた住宅街' },
    { id: 'shimo-santatsu', title: 'さんたつ by 散歩の達人「下北沢」', url: 'https://san-tatsu.jp/towns/510561/', checkedAt: '2026-12-28', note: '二次資料（雑誌のサイト）。入り組んだ路地に小さな店、再開発で新しい場所も増えた。商店街は6つ。2013年の地下化で「開かずの踏切」がなくなった' },
    { id: 'shimo-setagaya-tobacco', title: '世田谷区「世田谷区たばこルール」', url: 'https://www.city.setagaya.lg.jp/01101/4803.html', checkedAt: '2026-12-28', note: '道路・公園では指定喫煙場所以外で喫煙してはならない（罰則による規制ではない）。2026年7月1日から加熱式たばこも対象、吸い殻・空き缶などのポイ捨て禁止も追加。歩きたばこ・自転車に乗りながらの喫煙はしないよう努める' },
    { id: 'shimo-setagaya-smoking-spots', title: '世田谷区「指定喫煙場所（下北沢駅周辺）」', url: 'https://www.city.setagaya.lg.jp/01101/4805.html', checkedAt: '2026-12-28', note: '下北沢駅の近くに区が設置した喫煙所などがある（2026-10-05 更新）。場所・時間は変わることがあるので教材には書かない' },
    { id: 'shimo-setagaya-plaza', title: '世田谷区「下北沢駅周辺のまちづくり（駅前広場・補助第54号線）」', url: 'https://www.city.setagaya.lg.jp/01205/4565.html', checkedAt: '2026-12-28', note: '東口の駅前広場の整備（令和7年度末の完成予定と記載）。実際の完成は未確認のため教材に書かない' },
    { id: 'shimo-osm', title: 'OpenStreetMap（Overpass API で取得、ODbL）', url: 'https://www.openstreetmap.org/', checkedAt: '2026-12-28', note: '3D ステージの道・建物の配置。南口商店街の北の部分は建物と建物の間が約6m（OSM の輪郭から計算した目安）' },
    { id: 'shimo-gsi', title: '国土地理院 標高API（基盤地図情報 数値標高モデル）', url: 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php', checkedAt: '2026-12-28', note: '東口付近 約36m、京王線西口 約42m、茶沢通り 約31m、南口商店街を約260m南へ下ると約30m。土地が東と南へ下がるため、井の頭線は東へ行くほど地面から高くなる' }
  );

  D.spots.push({
    id: 'shimokitazawa', category: 'anime', icon: '🎸', jlpt: 'N4', difficulty: 2, status: 'draft',
    title: '{下北沢|しもきたざわ}',
    subtitle: M('Shimokitazawa (Setagaya, Tokyo)', '下北泽（东京·世田谷）', '시모키타자와(도쿄 세타가야)', 'Shimokitazawa (Setagaya, Tokyo)', 'शिमोकिताजावा (सेतागाया, टोकियो)', 'Shimokitazawa (Setagaya, Tokyo)', 'ရှီမိုခိတာဇာဝါ (ဆဲတာဂါယာ၊ တိုကျို)'),
    area: T('{東京都|とうきょうと}{世田谷区|せたがやく}', 'Setagaya City, Tokyo', '东京都世田谷区', '도쿄도 세타가야구', 'Quận Setagaya, Tokyo', 'सेतागाया सिटी, टोकियो', 'Kota Setagaya, Tokyo', 'တိုကျို၊ ဆဲတာဂါယာ ရပ်ကွက်'),
    summary: T(
      '{下北沢|しもきたざわ}は、{東京|とうきょう}の{世田谷区|せたがやく}にある{町|まち}です。{小田急線|おだきゅうせん}と{京王|けいおう}{井の頭線|いのかしらせん}の{駅|えき}があります。{古着|ふるぎ}の{店|みせ}やレコードの{店|みせ}、ライブハウスなどがあり、{人気|にんき}のアニメ「ぼっち・ざ・ろっく！」の{聖地|せいち}としても{知|し}られています。{道|みち}が{狭|せま}く、{人|ひと}が{住|す}んでいる{町|まち}なので、マナーを{守|まも}って{歩|ある}きましょう。',
      'Shimokitazawa is a town in Setagaya City, Tokyo. It has a station on the Odakyu line and the Keio Inokashira line. There are used-clothing shops, record shops and live music venues, and the town is also known as a pilgrimage spot for the popular anime "Bocchi the Rock!". The streets are narrow and people live here, so walk around with good manners.',
      '下北泽是位于东京世田谷区的街区，有小田急线和京王井之头线的车站。这里有古着店、唱片店和Live House等，也作为人气动漫《孤独摇滚！》的圣地而闻名。这里道路狭窄，也是有居民生活的街区，请遵守礼仪参观。',
      '시모키타자와는 도쿄 세타가야구에 있는 동네입니다. 오다큐선과 게이오 이노카시라선의 역이 있습니다. 구제 옷 가게와 레코드 가게, 라이브하우스 등이 있으며, 인기 애니메이션 "봇치 더 록!"의 성지로도 알려져 있습니다. 길이 좁고 사람이 사는 동네이니 매너를 지키며 걸어요.',
      'Shimokitazawa là một khu phố ở quận Setagaya, Tokyo, có ga của tuyến Odakyu và tuyến Keio Inokashira. Ở đây có cửa hàng quần áo cũ, cửa hàng đĩa nhạc, live house..., và nơi này cũng được biết đến là "thánh địa" của bộ anime nổi tiếng "Bocchi the Rock!". Đường phố hẹp và có người dân sinh sống, hãy giữ phép lịch sự khi đi dạo.',
      'शिमोकिताजावा टोकियोको सेतागाया सिटीमा रहेको एउटा सहर हो। यहाँ ओदाक्यु लाइन र केइओ इनोकासिरा लाइनको स्टेसन छ। यहाँ पुराना लुगा पसल, रेकर्ड पसल र लाइभ हाउस (सानो सङ्गीत हल) आदि छन्, र लोकप्रिय एनिमे "बोच्ची द रक!" को तीर्थस्थलका रूपमा पनि चिनिन्छ। बाटाहरू साँघुरा छन् र यहाँ मानिसहरू बस्छन्, त्यसैले शिष्टाचार पालना गरेर घुम्नुहोस्।',
      'Shimokitazawa adalah kawasan di Kota Setagaya, Tokyo. Di sini ada stasiun jalur Odakyu dan jalur Keio Inokashira. Ada toko pakaian bekas, toko piringan hitam, dan live house, dan kawasan ini juga dikenal sebagai lokasi ziarah anime populer "Bocchi the Rock!". Jalannya sempit dan dihuni warga, jadi berjalan-jalanlah dengan sopan.',
      'ရှီမိုခိတာဇာဝါဟာ တိုကျိုရဲ့ ဆဲတာဂါယာ ရပ်ကွက်ထဲက မြို့လေး ဖြစ်ပါတယ်။ အိုဒါကျူး ရထားလိုင်းနဲ့ ကဲအိုး အီနိုခါရှိရာ ရထားလိုင်းရဲ့ ဘူတာ ရှိပါတယ်။ အဟောင်းအဝတ်အစား ဆိုင်၊ ဓာတ်ပြားဆိုင်၊ လိုက်ဗ်ဟောက်စ် (တေးဂီတ ဖျော်ဖြေရာ နေရာငယ်) စတာတွေ ရှိပြီး လူကြိုက်များတဲ့ အန်နီမေး "ဘော့ချိ ဒ ရော့ခ်!" ရဲ့ သွားရောက်လည်ပတ်ရာ နေရာအဖြစ်လည်း လူသိများပါတယ်။ လမ်းတွေ ကျဉ်းပြီး လူတွေ နေထိုင်တဲ့ မြို့ဖြစ်လို့ ယဉ်ကျေးမှုကို စောင့်ထိန်းပြီး လမ်းလျှောက်ပါ။'
    ),

    checkpoints: [
      {
        id: 'east-exit', name: '{東口|ひがしぐち}の{駅前|えきまえ}{広場|ひろば}',
        note: T('{小田急線|おだきゅうせん}の{東口|ひがしぐち}の{改札|かいさつ}を{出|で}たところです。{小田急線|おだきゅうせん}は2013{年|ねん}から{地下|ちか}を{走|はし}っています。', 'Just outside the Odakyu line east-exit ticket gates. Since 2013 the Odakyu line has run underground.', '出了小田急线东口检票口的地方。小田急线从2013年起在地下行驶。', '오다큐선 동쪽 출구 개찰구를 나온 곳입니다. 오다큐선은 2013년부터 지하를 달리고 있습니다.', 'Ngay bên ngoài cửa soát vé lối ra phía đông của tuyến Odakyu. Từ năm 2013, tuyến Odakyu chạy dưới lòng đất.', 'ओदाक्यु लाइनको पूर्वी ढोकाको टिकट गेटबाट निस्केपछिको ठाउँ। ओदाक्यु लाइन सन् २०१३ देखि जमिनमुनि चल्छ।', 'Tepat di luar gerbang tiket pintu timur jalur Odakyu. Sejak 2013, jalur Odakyu berjalan di bawah tanah.', 'အိုဒါကျူး ရထားလိုင်းရဲ့ အရှေ့ဘက် လက်မှတ်ဂိတ်ကနေ ထွက်လာတဲ့ နေရာပါ။ အိုဒါကျူး ရထားလိုင်းဟာ ၂၀၁၃ ခုနှစ်ကစပြီး မြေအောက်မှာ ပြေးပါတယ်။'),
        sources: ['shimo-wiki-station']
      },
      {
        id: 'keio-viaduct', name: '{井の頭線|いのかしらせん}の{高架|こうか}',
        note: T('{京王|けいおう}{井の頭線|いのかしらせん}は、{駅|えき}の{東|ひがし}で{高架|こうか}の{上|うえ}を{走|はし}ります。{高架|こうか}の{下|した}には{店|みせ}や{歩|ある}く{道|みち}があります。', 'East of the station, the Keio Inokashira line runs on a viaduct. Under the viaduct there are shops and a walkway.', '京王井之头线在车站东边的高架上行驶。高架下面有商店和步道。', '게이오 이노카시라선은 역 동쪽에서 고가 위를 달립니다. 고가 아래에는 가게와 걷는 길이 있습니다.', 'Ở phía đông nhà ga, tuyến Keio Inokashira chạy trên cầu cạn. Dưới cầu cạn có cửa hàng và lối đi bộ.', 'स्टेसनको पूर्वतिर केइओ इनोकासिरा लाइन अग्लो पुल (भायाडक्ट) माथि चल्छ। पुलमुनि पसल र पैदल बाटो छन्।', 'Di sebelah timur stasiun, jalur Keio Inokashira berjalan di atas jalur layang. Di bawahnya ada toko dan jalan setapak.', 'ဘူတာရဲ့ အရှေ့ဘက်မှာ ကဲအိုး အီနိုခါရှိရာ ရထားလိုင်းဟာ မြင့်တဲ့ တံတား (ဗိုင်ယာဒက်) ပေါ်မှာ ပြေးပါတယ်။ တံတားအောက်မှာ ဆိုင်တွေနဲ့ လမ်းလျှောက်လမ်း ရှိပါတယ်။'),
        sources: ['shimo-viaduct-shops', 'shimo-keio-bridge']
      },
      {
        id: 'south-street', name: '{南口|みなみぐち}の{商店街|しょうてんがい}',
        note: T('{狭|せま}い{道|みち}に{古着|ふるぎ}の{店|みせ}などが{並|なら}ぶ{商店街|しょうてんがい}です。{南|みなみ}へ{行|い}くと、{少|すこ}しずつ{下|くだ}り{坂|ざか}になります。', 'A shopping street where used-clothing shops and others line a narrow road. Going south, it slowly becomes a downhill slope.', '狭窄的道路两旁排列着古着店等商店的商店街。往南走，道路会慢慢变成下坡。', '좁은 길에 구제 옷 가게 등이 늘어선 상점가입니다. 남쪽으로 가면 조금씩 내리막길이 됩니다.', 'Khu phố mua sắm với các cửa hàng quần áo cũ nằm dọc con đường hẹp. Đi về phía nam, đường dần dần dốc xuống.', 'साँघुरो बाटोमा पुराना लुगा पसल आदि लहरै भएको बजार सडक। दक्षिणतिर जाँदा बिस्तारै ओरालो हुँदै जान्छ।', 'Jalan pertokoan sempit yang dipenuhi toko pakaian bekas dan lainnya. Ke arah selatan, jalannya perlahan menurun.', 'လမ်းကျဉ်းမှာ အဟောင်းအဝတ်အစား ဆိုင် စတာတွေ တန်းစီနေတဲ့ ဈေးဆိုင်တန်း လမ်းပါ။ တောင်ဘက်ကို သွားရင် တဖြည်းဖြည်း ဆင်ခြေလျှော ဆင်းလာပါတယ်။'),
        sources: ['shimo-gotokyo', 'shimo-osm', 'shimo-gsi']
      },
      {
        id: 'live-house', name: 'ライブハウスの{階段|かいだん}',
        note: T('{地下|ちか}のライブハウスへ{下|お}りる{階段|かいだん}です。{中|なか}は{小|ちい}さい{会場|かいじょう}の{例|れい}です。{下北沢|しもきたざわ}には{音楽|おんがく}のライブができる{店|みせ}があります。{階段|かいだん}や{入口|いりぐち}をふさがないようにしましょう。', 'A staircase going down to a basement live music venue. The inside is an example of a small venue. Shimokitazawa has places for live music. Do not block the stairs or the entrance.', '通往地下Live House的楼梯。里面是小型会场的示例。下北泽有可以看现场演出的店。不要堵住楼梯和入口。', '지하 라이브하우스로 내려가는 계단입니다. 안쪽은 작은 공연장의 예입니다. 시모키타자와에는 라이브 음악을 할 수 있는 가게가 있습니다. 계단이나 입구를 막지 않도록 해요.', 'Cầu thang đi xuống một live house dưới tầng hầm. Bên trong là ví dụ về một hội trường nhỏ. Ở Shimokitazawa có những nơi biểu diễn nhạc sống. Đừng chắn cầu thang hay lối vào.', 'जमिनमुनिको लाइभ हाउसतिर झर्ने भर्‍याङ। भित्रको भाग सानो हलको उदाहरण हो। शिमोकिताजावामा प्रत्यक्ष सङ्गीत बजाउने ठाउँहरू छन्। भर्‍याङ वा प्रवेशद्वार नछेक्नुहोस्।', 'Tangga turun ke live house di ruang bawah tanah. Bagian dalamnya contoh ruang pertunjukan kecil. Di Shimokitazawa ada tempat pertunjukan musik langsung. Jangan menghalangi tangga atau pintu masuk.', 'မြေအောက်ထပ်က လိုက်ဗ်ဟောက်စ်ကို ဆင်းသွားတဲ့ လှေကားပါ။ အထဲကတော့ ဖျော်ဖြေခန်းငယ်တစ်ခုရဲ့ ဥပမာပါ။ ရှီမိုခိတာဇာဝါမှာ တိုက်ရိုက် တေးဂီတ ဖျော်ဖြေတဲ့ နေရာတွေ ရှိပါတယ်။ လှေကား ဒါမှမဟုတ် ဝင်ပေါက်ကို မပိတ်ပါနဲ့။'),
        sources: ['shimo-gotokyo']
      },
      {
        id: 'senrogai', name: '{下北線路街|しもきたせんろがい}',
        note: T('{小田急線|おだきゅうせん}の{線路|せんろ}の{跡|あと}につくられた、{緑|みどり}の{多|おお}い{道|みち}と{広場|ひろば}です。', 'A green walkway and plaza built on the former Odakyu railway tracks.', '在小田急线铁轨旧址上建成的、绿树很多的步道和广场。', '오다큐선 선로가 있던 자리에 만든, 녹지가 많은 길과 광장입니다.', 'Con đường và quảng trường nhiều cây xanh được xây trên nền đường ray cũ của tuyến Odakyu.', 'ओदाक्यु लाइनको पुरानो रेलमार्गको ठाउँमा बनाइएको हरियाली धेरै भएको बाटो र चौर।', 'Jalan dan alun-alun yang hijau, dibangun di bekas rel jalur Odakyu.', 'အိုဒါကျူး ရထားလိုင်းရဲ့ ရထားလမ်းဟောင်းနေရာမှာ ဆောက်ထားတဲ့ စိမ်းလန်းတဲ့ လမ်းနဲ့ ကွင်းပြင် ဖြစ်ပါတယ်။'),
        sources: ['shimo-senrogai', 'shimo-senrogai-open']
      }
    ],

    culture: [
      {
        id: 'chikaka', title: '{地下|ちか}になった{小田急線|おだきゅうせん}',
        text: T(
          '{下北沢駅|しもきたざわえき}では、{小田急線|おだきゅうせん}と{京王|けいおう}{井の頭線|いのかしらせん}が{交|まじ}わります。{小田急線|おだきゅうせん}は、{前|まえ}は{地上|ちじょう}を{走|はし}っていましたが、2013{年|ねん}に{地下|ちか}を{走|はし}るようになりました。そのとき、なかなか{開|あ}かない{踏切|ふみきり}がなくなりました。{今|いま}、{小田急線|おだきゅうせん}のホームは{地下|ちか}1{階|かい}と{地下|ちか}2{階|かい}にあります。',
          'At Shimokitazawa Station, the Odakyu line and the Keio Inokashira line meet. The Odakyu line used to run at ground level, but in 2013 it began running underground. At that time, railway crossings that hardly ever opened disappeared. Today the Odakyu platforms are on the first and second basement floors.',
          '在下北泽站，小田急线和京王井之头线交汇。小田急线以前在地面上行驶，2013年改为在地下行驶。那时，迟迟不开的道口消失了。现在小田急线的站台在地下1层和地下2层。',
          '시모키타자와역에서는 오다큐선과 게이오 이노카시라선이 만납니다. 오다큐선은 예전에는 지상을 달렸지만, 2013년에 지하를 달리게 되었습니다. 그때 좀처럼 열리지 않던 건널목이 없어졌습니다. 지금 오다큐선의 승강장은 지하 1층과 지하 2층에 있습니다.',
          'Tại ga Shimokitazawa, tuyến Odakyu và tuyến Keio Inokashira giao nhau. Tuyến Odakyu trước đây chạy trên mặt đất, nhưng từ năm 2013 đã chuyển xuống chạy dưới lòng đất. Khi đó, những đường ngang mãi không mở đã biến mất. Hiện nay sân ga tuyến Odakyu nằm ở tầng hầm 1 và tầng hầm 2.',
          'शिमोकिताजावा स्टेसनमा ओदाक्यु लाइन र केइओ इनोकासिरा लाइन भेटिन्छन्। ओदाक्यु लाइन पहिले जमिनमाथि चल्थ्यो, तर सन् २०१३ देखि जमिनमुनि चल्न थाल्यो। त्यसबेला लामो समयसम्म नखुल्ने रेल क्रसिङहरू हटे। अहिले ओदाक्यु लाइनका प्लेटफर्म भूमिगत पहिलो र दोस्रो तलामा छन्।',
          'Di Stasiun Shimokitazawa, jalur Odakyu dan jalur Keio Inokashira bertemu. Jalur Odakyu dulu berjalan di permukaan tanah, tetapi sejak 2013 berjalan di bawah tanah. Saat itu, perlintasan kereta yang jarang sekali terbuka pun hilang. Sekarang peron jalur Odakyu berada di lantai bawah tanah 1 dan 2.',
          'ရှီမိုခိတာဇာဝါ ဘူတာမှာ အိုဒါကျူး ရထားလိုင်းနဲ့ ကဲအိုး အီနိုခါရှိရာ ရထားလိုင်း ဆုံပါတယ်။ အိုဒါကျူး ရထားလိုင်းဟာ အရင်က မြေပြင်ပေါ်မှာ ပြေးခဲ့ပေမဲ့ ၂၀၁၃ ခုနှစ်မှာ မြေအောက်မှာ ပြေးလာပါတယ်။ အဲဒီအချိန်မှာ ကြာကြာ မဖွင့်တဲ့ ရထားလမ်းကူးတွေ ပျောက်သွားပါတယ်။ အခု အိုဒါကျူး ရထားလိုင်းရဲ့ ပလက်ဖောင်းတွေဟာ မြေအောက် ပထမထပ်နဲ့ ဒုတိယထပ်မှာ ရှိပါတယ်။'
        ),
        sources: ['shimo-wiki-station', 'shimo-santatsu']
      },
      {
        id: 'koka', title: '{坂|さか}と{高架|こうか}',
        text: T(
          '{下北沢|しもきたざわ}の{土地|とち}は、{駅|えき}から{東|ひがし}と{南|みなみ}へ{下|さ}がっています。{京王|けいおう}{井の頭線|いのかしらせん}は{東|ひがし}へ{行|い}くほど{地面|じめん}から{高|たか}くなり、{高架|こうか}になります。{小田急線|おだきゅうせん}の{上|うえ}を{渡|わた}る{約|やく}37メートルの{橋|はし}は、2018{年|ねん}に{新|あたら}しくなりました。2022{年|ねん}には、{高架|こうか}の{下|した}に{店|みせ}などができました。',
          'In Shimokitazawa the land slopes down from the station to the east and south. The further east the Keio Inokashira line goes, the higher it is above the ground, so it runs on a viaduct. The bridge of about 37 m that crosses over the Odakyu line was rebuilt in 2018. In 2022, shops and other facilities opened under the viaduct.',
          '下北泽的地势从车站向东、向南逐渐降低。京王井之头线越往东离地面越高，于是成了高架。跨越小田急线的约37米长的桥在2018年翻新。2022年，高架下开设了商店等设施。',
          '시모키타자와의 땅은 역에서 동쪽과 남쪽으로 낮아집니다. 게이오 이노카시라선은 동쪽으로 갈수록 땅에서 높아져 고가가 됩니다. 오다큐선 위를 건너는 약 37m의 다리는 2018년에 새로 바뀌었습니다. 2022년에는 고가 아래에 가게 등이 생겼습니다.',
          'Ở Shimokitazawa, địa hình thấp dần từ nhà ga về phía đông và phía nam. Tuyến Keio Inokashira càng đi về phía đông thì càng cao so với mặt đất, nên chạy trên cầu cạn. Cây cầu dài khoảng 37 m bắc qua tuyến Odakyu đã được làm mới vào năm 2018. Năm 2022, dưới cầu cạn đã có các cửa hàng và cơ sở khác.',
          'शिमोकिताजावाको जमिन स्टेसनबाट पूर्व र दक्षिणतिर होचो हुँदै जान्छ। केइओ इनोकासिरा लाइन पूर्वतिर जति गयो उति जमिनभन्दा अग्लो हुन्छ, त्यसैले अग्लो पुलमाथि चल्छ। ओदाक्यु लाइनमाथि पार गर्ने करिब ३७ मिटर लामो पुल सन् २०१८ मा नयाँ बनाइयो। सन् २०२२ मा पुलमुनि पसल आदि खुले।',
          'Di Shimokitazawa, tanahnya menurun dari stasiun ke arah timur dan selatan. Makin ke timur, jalur Keio Inokashira makin tinggi dari permukaan tanah, sehingga menjadi jalur layang. Jembatan sepanjang sekitar 37 m yang melintas di atas jalur Odakyu diperbarui pada tahun 2018. Pada tahun 2022, toko dan fasilitas lain dibuka di bawah jalur layang.',
          'ရှီမိုခိတာဇာဝါရဲ့ မြေဟာ ဘူတာကနေ အရှေ့နဲ့ တောင်ဘက်ကို နိမ့်ဆင်းသွားပါတယ်။ ကဲအိုး အီနိုခါရှိရာ ရထားလိုင်းဟာ အရှေ့ဘက် ရောက်လေ မြေပြင်ထက် မြင့်လာလေ ဖြစ်လို့ မြင့်တဲ့ တံတားပေါ်မှာ ပြေးပါတယ်။ အိုဒါကျူး ရထားလိုင်းရဲ့ အပေါ်ကို ဖြတ်တဲ့ မီတာ ၃၇ လောက်ရှည်တဲ့ တံတားကို ၂၀၁၈ ခုနှစ်မှာ အသစ်လဲခဲ့ပါတယ်။ ၂၀၂၂ ခုနှစ်မှာ တံတားအောက်မှာ ဆိုင် စတာတွေ ဖွင့်ခဲ့ပါတယ်။'
        ),
        sources: ['shimo-gsi', 'shimo-keio-bridge', 'shimo-viaduct-shops']
      },
      {
        id: 'culture-town', title: '{古着|ふるぎ}と{音楽|おんがく}の{町|まち}',
        text: T(
          '{下北沢|しもきたざわ}には、{古着|ふるぎ}の{店|みせ}、レコードの{店|みせ}、カフェ、ライブハウスなどがたくさんあります。{細|ほそ}い{道|みち}に{小|ちい}さな{店|みせ}が{並|なら}び、{商店街|しょうてんがい}は6つあります。{古|ふる}い{町|まち}と{新|あたら}しい{店|みせ}が{一緒|いっしょ}にある{町|まち}です。{少|すこ}し{歩|ある}くと、{静|しず}かな{住宅街|じゅうたくがい}になります。',
          'Shimokitazawa has many used-clothing shops, record shops, cafés and live music venues. Small shops line the narrow streets, and there are six shopping-street associations. Old streets and new shops exist side by side. Walk a little and you reach quiet residential areas.',
          '下北泽有很多古着店、唱片店、咖啡馆和Live House等。狭窄的小路上排列着小店，共有6个商店街。这是老街和新店并存的街区。稍微走一走，就是安静的住宅区。',
          '시모키타자와에는 구제 옷 가게, 레코드 가게, 카페, 라이브하우스 등이 많이 있습니다. 좁은 길에 작은 가게들이 늘어서 있고, 상점가는 6개 있습니다. 오래된 거리와 새로운 가게가 함께 있는 동네입니다. 조금 걸으면 조용한 주택가가 나옵니다.',
          'Shimokitazawa có rất nhiều cửa hàng quần áo cũ, cửa hàng đĩa nhạc, quán cà phê và live house. Những cửa hàng nhỏ nằm dọc các con đường hẹp, và có 6 hội phố mua sắm. Đây là khu phố nơi phố cũ và cửa hàng mới cùng tồn tại. Đi bộ một chút là tới khu dân cư yên tĩnh.',
          'शिमोकिताजावामा पुराना लुगा पसल, रेकर्ड पसल, क्याफे र लाइभ हाउस आदि धेरै छन्। साँघुरा बाटोमा साना पसलहरू लहरै छन्, र यहाँ ६ वटा बजार सडक (शोतेनगाइ) छन्। पुरानो सहर र नयाँ पसल सँगै भएको ठाउँ हो। अलिकति हिँडेपछि शान्त आवासीय क्षेत्र आउँछ।',
          'Shimokitazawa punya banyak toko pakaian bekas, toko piringan hitam, kafe, dan live house. Toko-toko kecil berjajar di jalan sempit, dan ada enam asosiasi jalan pertokoan. Di sini jalan lama dan toko baru berdampingan. Berjalan sedikit saja, Anda sampai di permukiman yang tenang.',
          'ရှီမိုခိတာဇာဝါမှာ အဟောင်းအဝတ်အစား ဆိုင်၊ ဓာတ်ပြားဆိုင်၊ ကော်ဖီဆိုင်၊ လိုက်ဗ်ဟောက်စ် စတာတွေ အများကြီး ရှိပါတယ်။ လမ်းကျဉ်းတွေမှာ ဆိုင်ငယ်လေးတွေ တန်းစီနေပြီး ဈေးဆိုင်တန်း ၆ ခု ရှိပါတယ်။ မြို့ဟောင်းနဲ့ ဆိုင်သစ်တွေ အတူတူ ရှိတဲ့ မြို့ပါ။ နည်းနည်း လမ်းလျှောက်ရင် တိတ်ဆိတ်တဲ့ လူနေရပ်ကွက် ရောက်ပါတယ်။'
        ),
        sources: ['shimo-gotokyo', 'shimo-santatsu']
      },
      {
        id: 'senrogai', title: '{線路|せんろ}の{跡|あと}にできた{町|まち}',
        text: T(
          '{小田急線|おだきゅうせん}が{地下|ちか}を{走|はし}るようになって、{地上|ちじょう}に{線路|せんろ}の{跡|あと}が{残|のこ}りました。そこにつくられたのが「{下北線路街|しもきたせんろがい}」です。{東北沢|ひがしきたざわ}から{世田谷代田|せたがやだいた}までの{約|やく}1.7キロで、{緑|みどり}の{多|おお}い{道|みち}や{広場|ひろば}、{小|ちい}さな{店|みせ}、{保育園|ほいくえん}、{学生|がくせい}の{寮|りょう}などがあります。2022{年|ねん}5{月|がつ}28{日|にち}に、ぜんぶ{開|ひら}きました。',
          'When the Odakyu line moved underground, the old track bed was left on the surface. "Shimokita Senrogai" was built there. It is about 1.7 km long, from Higashi-Kitazawa to Setagaya-Daita, with green paths and plazas, small shops, a nursery school, a student dormitory and more. It fully opened on May 28, 2022.',
          '小田急线改到地下后，地面上留下了铁轨旧址。在那里建成的就是"下北线路街"。从东北泽到世田谷代田约1.7公里，有绿树很多的道路和广场、小商店、保育园、学生宿舍等。2022年5月28日全面开放。',
          '오다큐선이 지하를 달리게 되면서 지상에 선로가 있던 자리가 남았습니다. 그곳에 만든 것이 "시모키타 센로가이"입니다. 히가시키타자와에서 세타가야다이타까지 약 1.7km로, 녹지가 많은 길과 광장, 작은 가게, 어린이집, 학생 기숙사 등이 있습니다. 2022년 5월 28일에 전부 문을 열었습니다.',
          'Khi tuyến Odakyu chuyển xuống chạy dưới lòng đất, nền đường ray cũ còn lại trên mặt đất. Nơi được xây dựng ở đó chính là "Shimokita Senrogai". Dài khoảng 1,7 km từ Higashi-Kitazawa đến Setagaya-Daita, ở đây có đường đi và quảng trường nhiều cây xanh, cửa hàng nhỏ, nhà trẻ, ký túc xá sinh viên... Toàn bộ khu vực mở cửa vào ngày 28 tháng 5 năm 2022.',
          'ओदाक्यु लाइन जमिनमुनि चल्न थालेपछि जमिनमाथि पुरानो रेलमार्गको ठाउँ बाँकी रह्यो। त्यहाँ बनाइएको ठाउँ "शिमोकिता सेन्रोगाइ" हो। यो हिगासी-किताजावादेखि सेतागाया-दाइतासम्म करिब १.७ किलोमिटर लामो छ, र यहाँ हरियाली भएका बाटा र चौर, साना पसल, शिशु स्याहार केन्द्र, विद्यार्थी छात्रावास आदि छन्। सन् २०२२ मे २८ मा पूरै खुल्यो।',
          'Setelah jalur Odakyu berjalan di bawah tanah, bekas jalur rel tersisa di permukaan. Di sanalah dibangun "Shimokita Senrogai". Panjangnya sekitar 1,7 km dari Higashi-Kitazawa ke Setagaya-Daita, dengan jalan dan alun-alun yang hijau, toko kecil, tempat penitipan anak, asrama mahasiswa, dan lainnya. Seluruhnya dibuka pada 28 Mei 2022.',
          'အိုဒါကျူး ရထားလိုင်း မြေအောက်ကို ရွှေ့သွားတော့ မြေပြင်ပေါ်မှာ ရထားလမ်းဟောင်းနေရာ ကျန်ခဲ့ပါတယ်။ အဲဒီမှာ ဆောက်ထားတာက "ရှီမိုခိတာ ဆဲန်ရိုဂိုင်း" ပါ။ ဟီဂါရှိခိတာဇာဝါကနေ ဆဲတာဂါယာဒိုင်တာအထိ ကီလိုမီတာ ၁.၇ လောက် ရှည်ပြီး စိမ်းလန်းတဲ့ လမ်းနဲ့ ကွင်းပြင်၊ ဆိုင်ငယ်၊ ကလေးထိန်းကျောင်း၊ ကျောင်းသားအဆောင် စတာတွေ ရှိပါတယ်။ ၂၀၂၂ ခုနှစ် မေလ ၂၈ ရက်မှာ အားလုံး ဖွင့်လှစ်ခဲ့ပါတယ်။'
        ),
        sources: ['shimo-senrogai', 'shimo-senrogai-open']
      },
      {
        id: 'tabako', title: '{世田谷区|せたがやく}のたばこのルール',
        text: T(
          '{世田谷区|せたがやく}では、{道路|どうろ}や{公園|こうえん}でたばこを{吸|す}ってはいけません。{吸|す}ってもいいのは、{決|き}められた{喫煙所|きつえんじょ}だけです。2026{年|ねん}7{月|がつ}1{日|にち}からは、{加熱式|かねつしき}たばこもルールに{入|はい}りました。たばこの{吸|す}い{殻|がら}や{空|あ}き{缶|かん}を{道|みち}に{捨|す}てることも{禁止|きんし}になりました。',
          'In Setagaya City you must not smoke on roads or in parks. You may smoke only at designated smoking areas. From July 1, 2026, heated tobacco products are also covered by the rule. Throwing cigarette butts or empty cans on the street was also banned.',
          '在世田谷区，不能在道路和公园吸烟。只能在指定的吸烟处吸烟。从2026年7月1日起，加热式香烟也纳入了规定。在路上乱扔烟头和空罐也被禁止了。',
          '세타가야구에서는 도로나 공원에서 담배를 피우면 안 됩니다. 피워도 되는 곳은 정해진 흡연 장소뿐입니다. 2026년 7월 1일부터는 가열식 담배도 규칙에 들어갔습니다. 담배꽁초나 빈 캔을 길에 버리는 것도 금지되었습니다.',
          'Ở quận Setagaya, không được hút thuốc trên đường hay trong công viên. Chỉ được hút ở khu vực hút thuốc được chỉ định. Từ ngày 1 tháng 7 năm 2026, thuốc lá làm nóng cũng nằm trong quy định. Việc vứt đầu lọc thuốc lá hay lon rỗng ra đường cũng bị cấm.',
          'सेतागाया सिटीमा सडक वा पार्कमा चुरोट खान पाइँदैन। तोकिएको धूम्रपान स्थलमा मात्र खान मिल्छ। सन् २०२६ जुलाई १ देखि हिट गरिने (हिटेड) चुरोट पनि यो नियममा परेको छ। चुरोटको ठुटो वा खाली क्यान बाटोमा फ्याँक्न पनि निषेध गरिएको छ।',
          'Di Kota Setagaya, dilarang merokok di jalan atau taman. Merokok hanya boleh di tempat merokok yang ditentukan. Sejak 1 Juli 2026, rokok yang dipanaskan juga termasuk dalam aturan ini. Membuang puntung rokok atau kaleng kosong di jalan juga dilarang.',
          'ဆဲတာဂါယာ ရပ်ကွက်မှာ လမ်းပေါ် ဒါမှမဟုတ် ပန်းခြံထဲမှာ ဆေးလိပ် မသောက်ရပါ။ သတ်မှတ်ထားတဲ့ ဆေးလိပ်သောက်ခွင့်ရှိရာ နေရာမှာပဲ သောက်လို့ ရပါတယ်။ ၂၀၂၆ ခုနှစ် ဇူလိုင်လ ၁ ရက်ကစပြီး အပူပေး ဆေးလိပ်လည်း ဒီစည်းမျဉ်းထဲ ပါလာပါတယ်။ ဆေးလိပ်တို ဒါမှမဟုတ် သံဗူးခွံကို လမ်းပေါ် ပစ်တာလည်း တားမြစ်ထားပါတယ်။'
        ),
        sources: ['shimo-setagaya-tobacco', 'shimo-setagaya-smoking-spots']
      }
    ],

    vocab: [
      { id: 'kaisatsu', jp: '{改札|かいさつ}', jlpt: '-', meaning: M('ticket gate', '检票口', '개찰구', 'cửa soát vé', 'टिकट गेट', 'gerbang tiket', 'လက်မှတ်ဂိတ်') },
      { id: 'higashiguchi', jp: '{東口|ひがしぐち}', jlpt: '-', meaning: M('east exit', '东口', '동쪽 출구', 'lối ra phía đông', 'पूर्वी ढोका', 'pintu timur', 'အရှေ့ဘက် ထွက်ပေါက်') },
      { id: 'chika', jp: '{地下|ちか}', jlpt: 'N4', meaning: M('underground, basement', '地下', '지하', 'dưới lòng đất, tầng hầm', 'जमिनमुनि, भूमिगत तला', 'bawah tanah', 'မြေအောက်') },
      { id: 'koka', jp: '{高架|こうか}', jlpt: '-', meaning: M('elevated track, viaduct', '高架', '고가', 'cầu cạn, đường trên cao', 'अग्लो पुल (भायाडक्ट)', 'jalur layang', 'မြင့်တဲ့ တံတား (ဗိုင်ယာဒက်)') },
      { id: 'hashi-bridge', jp: '{橋|はし}', jlpt: 'N5', meaning: M('bridge', '桥', '다리', 'cây cầu', 'पुल', 'jembatan', 'တံတား') },
      { id: 'kaidan', jp: '{階段|かいだん}', jlpt: 'N5', meaning: M('stairs', '楼梯', '계단', 'cầu thang', 'भर्‍याङ', 'tangga', 'လှေကား') },
      { id: 'shotengai', jp: '{商店街|しょうてんがい}', jlpt: '-', meaning: M('shopping street', '商店街', '상점가', 'phố mua sắm', 'बजार सडक', 'jalan pertokoan', 'ဈေးဆိုင်တန်း လမ်း') },
      { id: 'furugi', jp: '{古着|ふるぎ}', jlpt: '-', meaning: M('used clothes, vintage clothing', '古着，二手衣服', '구제 옷, 헌 옷', 'quần áo cũ', 'पुराना (सेकेन्ड ह्यान्ड) लुगा', 'pakaian bekas', 'အဟောင်း အဝတ်အစား') },
      { id: 'semai', jp: '{狭|せま}い', jlpt: 'N5', meaning: M('narrow, small', '狭窄', '좁다', 'hẹp', 'साँघुरो', 'sempit', 'ကျဉ်းသော') },
      { id: 'kudarizaka', jp: '{下|くだ}り{坂|ざか}', jlpt: '-', meaning: M('downhill slope', '下坡', '내리막길', 'dốc xuống', 'ओरालो', 'jalan menurun', 'ဆင်ခြေလျှော ဆင်းလမ်း') },
      { id: 'senro', jp: '{線路|せんろ}', jlpt: '-', meaning: M('railway tracks', '铁轨', '선로', 'đường ray', 'रेलमार्ग', 'rel kereta', 'ရထားသံလမ်း') },
      { id: 'ato', jp: '{跡|あと}', jlpt: '-', meaning: M('remains, former site', '遗迹，旧址', '자리, 흔적', 'dấu vết, nền cũ', 'पुरानो ठाउँ, अवशेष', 'bekas, sisa', 'နေရာဟောင်း၊ အရာရွတ်') },
      { id: 'hiroba', jp: '{広場|ひろば}', jlpt: '-', meaning: M('plaza, open square', '广场', '광장', 'quảng trường', 'चौर, खुला ठाउँ', 'alun-alun', 'ကွင်းပြင်') },
      { id: 'narabu', jp: '{並|なら}ぶ', jlpt: 'N5', meaning: M('to line up, to stand in line', '排队，排列', '줄을 서다, 늘어서다', 'xếp hàng', 'लाइनमा बस्नु', 'berbaris, mengantre', 'တန်းစီသည်') },
      { id: 'kiru', jp: '{着|き}る', jlpt: 'N5', meaning: M('to put on, to wear (clothes)', '穿（衣服）', '(옷을) 입다', 'mặc (quần áo)', '(लुगा) लगाउनु', 'memakai (baju)', '(အဝတ်) ဝတ်သည်') },
      { id: 'kitsuenjo', jp: '{喫煙所|きつえんじょ}', jlpt: '-', meaning: M('smoking area', '吸烟处', '흡연 장소', 'khu vực hút thuốc', 'धूम्रपान स्थल', 'tempat merokok', 'ဆေးလိပ်သောက်ခွင့်ရှိရာ နေရာ') }
    ],

    conversations: [
      {
        id: 'sk-direction', place: 'shimokitazawa', checkpoint: 'east-exit', icon: '🗺️',
        title: 'どう{行|い}けばいいですか',
        subtitle: M('How do I get there?', '怎么走才好？', '어떻게 가면 돼요?', 'Đi đến đó thế nào ạ?', 'त्यहाँ कसरी जाने?', 'Bagaimana cara ke sana?', 'ဘယ်လို သွားရမလဲ။'),
        partner: '{駅|えき}の{近|ちか}くの{人|ひと}',
        steps: [
          {
            situation: '{東口|ひがしぐち}の{改札|かいさつ}を{出|で}ました。{下北線路街|しもきたせんろがい}へ{行|い}きたいです。{近|ちか}くの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、{下北線路街|しもきたせんろがい}へはどう{行|い}けばいいですか。', ok: true, hint: '「どう{行|い}けばいいですか」で{行|い}き{方|かた}を{聞|き}きます。' },
              { text: '{下北線路街|しもきたせんろがい}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' },
              { text: '{下北線路街|しもきたせんろがい}へ{行|い}きました。', hint: 'これは{過去|かこ}の{形|かたち}です。{行|い}き{方|かた}を{聞|き}きましょう。' }
            ]
          },
          {
            line: '{線路|せんろ}の{跡|あと}につくった{道|みち}ですね。{駅|えき}のすぐ{近|ちか}くから{始|はじ}まっていますよ。{木|き}が{多|おお}い{道|みち}を{探|さが}してください。', en: 'That is the path built on the old railway tracks. It starts right near the station. Look for a path with lots of trees.',
            zh: '是建在铁轨旧址上的路吧。从车站附近就开始了。请找一条树很多的路。', ko: '선로가 있던 자리에 만든 길이죠. 역 바로 근처에서 시작돼요. 나무가 많은 길을 찾아보세요.', vi: 'À, con đường làm trên nền đường ray cũ phải không. Nó bắt đầu ngay gần nhà ga đấy. Hãy tìm con đường có nhiều cây nhé.',
            ne: 'पुरानो रेलमार्गको ठाउँमा बनाइएको बाटो होइन? स्टेसनको एकदम नजिकैबाट सुरु हुन्छ। धेरै रूख भएको बाटो खोज्नुहोस्।', id: 'Itu jalan yang dibangun di bekas rel, ya. Jalannya mulai dari dekat stasiun. Carilah jalan yang banyak pohonnya.', my: 'ရထားလမ်းဟောင်းနေရာမှာ လုပ်ထားတဲ့ လမ်းပေါ့။ ဘူတာနဲ့ အရမ်းနီးတဲ့ နေရာကနေ စပါတယ်။ သစ်ပင်များတဲ့ လမ်းကို ရှာကြည့်ပါ။',
            choices: [
              { text: 'わかりました。ありがとうございます。', ok: true },
              { text: 'いいえ、{結構|けっこう}です。', hint: '{教|おし}えてもらったので、お{礼|れい}を{言|い}いましょう。' },
              { text: '{電車|でんしゃ}に{乗|の}ります。', hint: '{駅|えき}の{近|ちか}くから{始|はじ}まっています。{歩|ある}いて{行|い}けます。' }
            ]
          }
        ]
      },
      {
        id: 'sk-furugi', place: 'shimokitazawa', checkpoint: 'south-street', icon: '👕',
        title: '{着|き}てみてもいいですか',
        subtitle: M('May I try it on?', '可以试穿吗？', '입어 봐도 돼요?', 'Tôi mặc thử được không?', 'लगाएर हेर्न मिल्छ?', 'Boleh saya coba pakai?', 'ဝတ်ကြည့်လို့ ရလား။'),
        partner: '{古着|ふるぎ}の{店|みせ}の{人|ひと}',
        steps: [
          {
            situation: '{古着|ふるぎ}の{店|みせ}で、いいシャツを{見|み}つけました。{買|か}う{前|まえ}に{着|き}てみたいです。',
            choices: [
              { text: 'すみません、これを{着|き}てみてもいいですか。', ok: true, hint: '「〜てみてもいいですか」で、ためしにしてもいいかを{聞|き}きます。' },
              { text: 'これを{着|き}てください。', hint: '{店|みせ}の{人|ひと}に{着|き}てもらう{言|い}い{方|かた}になります。' },
              { text: 'これは{何|なん}ですか。', hint: '{着|き}てみてもいいかを{聞|き}きましょう。' }
            ]
          },
          {
            line: 'はい、どうぞ。あちらで{着|き}てみてください。{古着|ふるぎ}なので、{同|おな}じものは{一|ひと}つだけです。', en: 'Yes, go ahead. Please try it on over there. It is used clothing, so there is only one of each.',
            zh: '好的，请。请到那边试穿。因为是古着，同样的只有一件。', ko: '네, 그러세요. 저쪽에서 입어 보세요. 구제 옷이라서 같은 건 하나뿐이에요.', vi: 'Vâng, mời anh/chị. Hãy mặc thử ở đằng kia. Vì là đồ cũ nên mỗi món chỉ có một chiếc thôi.',
            ne: 'हुन्छ, लगाएर हेर्नुहोस्। उता गएर लगाउनुहोस्। पुरानो लुगा भएकाले एउटै जस्तो एउटा मात्र छ।', id: 'Ya, silakan. Silakan coba di sebelah sana. Karena ini pakaian bekas, barang yang sama hanya ada satu.', my: 'ဟုတ်ကဲ့၊ ရပါတယ်။ ဟိုဘက်မှာ ဝတ်ကြည့်ပါ။ အဟောင်းအဝတ်ဖြစ်လို့ တူတာ တစ်ထည်ပဲ ရှိပါတယ်။',
            choices: [
              { text: 'ありがとうございます。じゃあ、{着|き}てみます。', ok: true },
              { text: '{同|おな}じものをもう{一|ひと}つください。', hint: '{古着|ふるぎ}なので、{同|おな}じものは{一|ひと}つだけです。' },
              { text: 'ここで{着|き}てもいいですか。', hint: '「あちらで」と{言|い}っていました。' }
            ]
          }
        ]
      },
      {
        id: 'sk-ticket', place: 'shimokitazawa', checkpoint: 'live-house', icon: '🎫',
        title: 'チケットはまだありますか',
        subtitle: M('Are there still tickets?', '还有票吗？', '티켓 아직 있어요?', 'Vẫn còn vé không ạ?', 'टिकट अझै छ?', 'Apakah tiketnya masih ada?', 'လက်မှတ် ရှိသေးလား။'),
        partner: 'ライブハウスの{人|ひと}',
        steps: [
          {
            situation: '{地下|ちか}のライブハウスの{前|まえ}にいます。{今日|きょう}のライブを{見|み}たいですが、チケットを{持|も}っていません。',
            choices: [
              { text: 'すみません、{今日|きょう}のチケットはまだありますか。', ok: true, hint: '「まだありますか」で、{残|のこ}っているかを{聞|き}きます。' },
              { text: 'チケットをあげます。', hint: 'チケットを{持|も}っていないので、あるかを{聞|き}きましょう。' },
              { text: '{今日|きょう}は{何曜日|なんようび}ですか。', hint: 'チケットがあるかを{聞|き}きましょう。' }
            ]
          },
          {
            line: 'はい、まだありますよ。{始|はじ}まるのは{夜|よる}7{時|じ}です。{階段|かいだん}は{狭|せま}いので、{外|そと}に{並|なら}んで{待|ま}ってくださいね。', en: 'Yes, there are still some. It starts at 7 p.m. The stairs are narrow, so please line up and wait outside.',
            zh: '有的，还有票。晚上7点开始。楼梯很窄，请在外面排队等候。', ko: '네, 아직 있어요. 시작은 저녁 7시예요. 계단이 좁으니까 밖에 줄을 서서 기다려 주세요.', vi: 'Vâng, vẫn còn ạ. Buổi diễn bắt đầu lúc 7 giờ tối. Cầu thang hẹp nên hãy xếp hàng chờ ở bên ngoài nhé.',
            ne: 'हो, अझै छ। साँझ ७ बजे सुरु हुन्छ। भर्‍याङ साँघुरो भएकाले बाहिर लाइनमा बसेर पर्खिनुहोला।', id: 'Ya, masih ada. Mulainya jam 7 malam. Tangganya sempit, jadi tolong antre dan tunggu di luar, ya.', my: 'ဟုတ်ကဲ့၊ ရှိသေးပါတယ်။ ညနေ ၇ နာရီမှာ စပါမယ်။ လှေကားက ကျဉ်းလို့ အပြင်မှာ တန်းစီပြီး စောင့်ပေးပါနော်။',
            choices: [
              { text: 'わかりました。{外|そと}で{並|なら}んで{待|ま}ちます。', ok: true },
              { text: '{階段|かいだん}に{座|すわ}って{待|ま}ちます。', hint: '{階段|かいだん}は{狭|せま}いです。{外|そと}で{並|なら}びましょう。' },
              { text: '{朝|あさ}7{時|じ}に{来|き}ます。', hint: '{夜|よる}7{時|じ}に{始|はじ}まります。' }
            ]
          }
        ]
      }
    ],

    quiz: [
      {
        id: 'sk-q1', q: '「高架」の{読|よ}み{方|かた}はどれですか。',
        choices: ['こうか', 'たかか', 'こうが'], answer: 0,
        explain: T('「{高架|こうか}」と{読|よ}みます。{地面|じめん}より{高|たか}いところを{走|はし}る{線路|せんろ}や{道路|どうろ}のことです。', 'It is read "kōka": railway tracks or roads that run high above the ground.', '读作"こうか"，指在比地面高的地方通过的铁路或道路。', '"こうか"라고 읽습니다. 땅보다 높은 곳을 지나는 선로나 도로를 말합니다.', 'Đọc là "kōka": đường ray hoặc đường đi chạy ở trên cao so với mặt đất.', '"कोउका" पढिन्छ। जमिनभन्दा माथि अग्लोमा चल्ने रेलमार्ग वा सडकलाई भनिन्छ।', 'Dibaca "kōka": rel atau jalan yang berada lebih tinggi dari permukaan tanah.', '"ကိုးခ" လို့ ဖတ်ပါတယ်။ မြေပြင်ထက် မြင့်တဲ့နေရာမှာ ဖြတ်သွားတဲ့ ရထားလမ်း ဒါမှမဟုတ် လမ်းကို ဆိုလိုပါတယ်။')
      },
      {
        id: 'sk-q2', q: '「古着」の{読|よ}み{方|かた}はどれですか。',
        choices: ['ふるぎ', 'ふるき', 'こちゃく'], answer: 0,
        explain: T('「{古着|ふるぎ}」と{読|よ}みます。だれかが{前|まえ}に{着|き}ていた{服|ふく}のことです。', 'It is read "furugi": clothes that someone wore before.', '读作"ふるぎ"，指别人以前穿过的衣服。', '"ふるぎ"라고 읽습니다. 누군가 전에 입던 옷을 말합니다.', 'Đọc là "furugi": quần áo mà ai đó đã mặc trước đây.', '"फुरुगी" पढिन्छ। कसैले पहिले लगाएको लुगालाई भनिन्छ।', 'Dibaca "furugi": pakaian yang dulu pernah dipakai orang lain.', '"ဖုရုဂိ" လို့ ဖတ်ပါတယ်။ တစ်ယောက်ယောက် အရင်က ဝတ်ခဲ့တဲ့ အဝတ်ကို ဆိုလိုပါတယ်။')
      },
      {
        id: 'sk-q3', q: '{下北沢|しもきたざわ}で{小田急線|おだきゅうせん}が{地下|ちか}を{走|はし}るようになったのは{何年|なんねん}ですか。',
        choices: ['2013{年|ねん}', '1993{年|ねん}', '2022{年|ねん}'], answer: 0,
        explain: T('2013{年|ねん}です。{地下|ちか}になって、なかなか{開|あ}かない{踏切|ふみきり}がなくなりました。', 'In 2013. When it went underground, the railway crossings that hardly ever opened disappeared.', '是2013年。改到地下后，迟迟不开的道口消失了。', '2013년입니다. 지하가 되면서 좀처럼 열리지 않던 건널목이 없어졌습니다.', 'Năm 2013. Khi chuyển xuống lòng đất, những đường ngang mãi không mở đã biến mất.', 'सन् २०१३ मा। जमिनमुनि गएपछि लामो समयसम्म नखुल्ने रेल क्रसिङहरू हटे।', 'Tahun 2013. Setelah pindah ke bawah tanah, perlintasan yang jarang terbuka pun hilang.', '၂၀၁၃ ခုနှစ်ပါ။ မြေအောက်ကို ရောက်သွားတော့ ကြာကြာ မဖွင့်တဲ့ ရထားလမ်းကူးတွေ ပျောက်သွားပါတယ်။')
      },
      {
        id: 'sk-q4', q: '「{下北線路街|しもきたせんろがい}」は、{何|なに}の{跡|あと}につくられましたか。',
        choices: ['{線路|せんろ}の{跡|あと}', 'お{城|しろ}の{跡|あと}', '{空港|くうこう}の{跡|あと}'], answer: 0,
        explain: T('{小田急線|おだきゅうせん}が{地下|ちか}を{走|はし}るようになって{残|のこ}った、{線路|せんろ}の{跡|あと}につくられました。', 'It was built on the old track bed that was left when the Odakyu line moved underground.', '建在小田急线改到地下后留下的铁轨旧址上。', '오다큐선이 지하를 달리게 되면서 남은, 선로가 있던 자리에 만들어졌습니다.', 'Được xây trên nền đường ray cũ còn lại sau khi tuyến Odakyu chuyển xuống chạy dưới lòng đất.', 'ओदाक्यु लाइन जमिनमुनि गएपछि बाँकी रहेको पुरानो रेलमार्गको ठाउँमा बनाइएको हो।', 'Dibangun di bekas rel yang tersisa setelah jalur Odakyu pindah ke bawah tanah.', 'အိုဒါကျူး ရထားလိုင်း မြေအောက်ကို ရွှေ့ပြီး ကျန်ခဲ့တဲ့ ရထားလမ်းဟောင်းနေရာမှာ ဆောက်ထားတာပါ။')
      },
      {
        id: 'sk-q5', q: '「{下北線路街|しもきたせんろがい}」の{長|なが}さは、どのぐらいですか。',
        choices: ['{約|やく}170メートル', '{約|やく}1.7キロ', '{約|やく}17キロ'], answer: 1,
        explain: T('{東北沢|ひがしきたざわ}から{世田谷代田|せたがやだいた}までの{約|やく}1.7キロです。2022{年|ねん}5{月|がつ}28{日|にち}に、ぜんぶ{開|ひら}きました。', 'About 1.7 km, from Higashi-Kitazawa to Setagaya-Daita. It fully opened on May 28, 2022.', '从东北泽到世田谷代田约1.7公里。2022年5月28日全面开放。', '히가시키타자와에서 세타가야다이타까지 약 1.7km입니다. 2022년 5월 28일에 전부 문을 열었습니다.', 'Khoảng 1,7 km, từ Higashi-Kitazawa đến Setagaya-Daita. Toàn bộ mở cửa ngày 28 tháng 5 năm 2022.', 'हिगासी-किताजावादेखि सेतागाया-दाइतासम्म करिब १.७ किलोमिटर। सन् २०२२ मे २८ मा पूरै खुल्यो।', 'Sekitar 1,7 km, dari Higashi-Kitazawa ke Setagaya-Daita. Seluruhnya dibuka pada 28 Mei 2022.', 'ဟီဂါရှိခိတာဇာဝါကနေ ဆဲတာဂါယာဒိုင်တာအထိ ကီလိုမီတာ ၁.၇ လောက်ပါ။ ၂၀၂၂ ခုနှစ် မေလ ၂၈ ရက်မှာ အားလုံး ဖွင့်ခဲ့ပါတယ်။')
      },
      {
        id: 'sk-q6', q: '{狭|せま}い{商店街|しょうてんがい}で{写真|しゃしん}を{撮|と}りたいです。いいのはどれですか。',
        choices: ['{道|みち}の{真|ま}ん{中|なか}で{止|と}まって{撮|と}る', '{道|みち}の{端|はし}に{寄|よ}って、{人|ひと}の{邪魔|じゃま}にならないように{撮|と}る', '{店|みせ}の{入口|いりぐち}の{前|まえ}に{長|なが}く{立|た}つ'], answer: 1,
        explain: T('{狭|せま}い{道|みち}では、{道|みち}の{端|はし}に{寄|よ}ります。{歩|ある}いている{人|ひと}や{店|みせ}の{邪魔|じゃま}にならないようにしましょう。', 'On a narrow street, move to the side. Try not to get in the way of people walking or of the shops.', '在狭窄的路上要靠边。不要妨碍行人和商店。', '좁은 길에서는 길 가장자리로 비켜섭니다. 걷는 사람이나 가게에 방해가 되지 않도록 해요.', 'Trên đường hẹp, hãy đứng sát lề. Đừng cản trở người đi bộ hay cửa hàng.', 'साँघुरो बाटोमा छेउतिर सर्नुहोस्। हिँडिरहेका मानिस वा पसललाई बाधा नपुर्‍याउनुहोस्।', 'Di jalan sempit, menepilah ke pinggir. Jangan menghalangi orang yang lewat atau toko.', 'လမ်းကျဉ်းမှာ လမ်းဘေးကို ကပ်ပါ။ လမ်းလျှောက်နေသူတွေ ဒါမှမဟုတ် ဆိုင်တွေကို အနှောင့်အယှက် မဖြစ်အောင် လုပ်ပါ။')
      },
      {
        id: 'sk-q7', q: '{世田谷区|せたがやく}の{道路|どうろ}で、たばこを{吸|す}ってもいいのはどこですか。',
        choices: ['{決|き}められた{喫煙所|きつえんじょ}だけ', '{歩|ある}きながらなら、どこでもいい', '{加熱式|かねつしき}たばこなら、どこでもいい'], answer: 0,
        explain: T('{道路|どうろ}や{公園|こうえん}では、{決|き}められた{喫煙所|きつえんじょ}でだけ{吸|す}えます。2026{年|ねん}7{月|がつ}1{日|にち}からは{加熱式|かねつしき}たばこも{同|おな}じです。', 'On roads and in parks, you may smoke only at designated smoking areas. From July 1, 2026, the same applies to heated tobacco.', '在道路和公园，只能在指定的吸烟处吸烟。从2026年7月1日起，加热式香烟也一样。', '도로나 공원에서는 정해진 흡연 장소에서만 피울 수 있습니다. 2026년 7월 1일부터는 가열식 담배도 마찬가지입니다.', 'Trên đường và trong công viên, chỉ được hút ở khu vực hút thuốc được chỉ định. Từ ngày 1 tháng 7 năm 2026, thuốc lá làm nóng cũng vậy.', 'सडक र पार्कमा तोकिएको धूम्रपान स्थलमा मात्र चुरोट खान मिल्छ। सन् २०२६ जुलाई १ देखि हिटेड चुरोटमा पनि यही नियम लागू हुन्छ।', 'Di jalan dan taman, merokok hanya boleh di tempat merokok yang ditentukan. Sejak 1 Juli 2026, rokok yang dipanaskan juga sama.', 'လမ်းပေါ်နဲ့ ပန်းခြံထဲမှာ သတ်မှတ်ထားတဲ့ ဆေးလိပ်သောက်ခွင့်ရှိရာ နေရာမှာပဲ သောက်လို့ ရပါတယ်။ ၂၀၂၆ ခုနှစ် ဇူလိုင်လ ၁ ရက်ကစပြီး အပူပေး ဆေးလိပ်လည်း အတူတူပါပဲ။')
      },
      {
        id: 'sk-q8', q: 'ライブハウスの{入口|いりぐち}の{階段|かいだん}で、いいのはどれですか。',
        choices: ['{階段|かいだん}に{座|すわ}って{友達|ともだち}と{話|はな}す', '{階段|かいだん}をふさがないで、{店|みせ}の{人|ひと}の{案内|あんない}を{聞|き}く', '{階段|かいだん}の{前|まえ}で{大|おお}きな{声|こえ}で{歌|うた}う'], answer: 1,
        explain: T('{階段|かいだん}は{狭|せま}いので、ふさがないようにします。{並|なら}ぶときは、{店|みせ}の{人|ひと}の{案内|あんない}に{従|したが}いましょう。{近|ちか}くには{住|す}んでいる{人|ひと}もいます。', 'The stairs are narrow, so do not block them. When lining up, follow the staff\'s directions. People also live nearby.', '楼梯很窄，不要堵住。排队时请听从工作人员的引导。附近也有居民。', '계단은 좁으니까 막지 않도록 합니다. 줄을 설 때는 가게 직원의 안내에 따라요. 근처에는 사는 사람도 있습니다.', 'Cầu thang hẹp nên đừng chắn lối. Khi xếp hàng, hãy làm theo hướng dẫn của nhân viên. Gần đó cũng có người dân sinh sống.', 'भर्‍याङ साँघुरो भएकाले नछेक्नुहोस्। लाइनमा बस्दा कर्मचारीको निर्देशन मान्नुहोस्। नजिकै मानिसहरू पनि बस्छन्।', 'Tangganya sempit, jadi jangan dihalangi. Saat mengantre, ikuti arahan petugas. Di sekitar juga ada warga yang tinggal.', 'လှေကားက ကျဉ်းလို့ မပိတ်ပါနဲ့။ တန်းစီတဲ့အခါ ဝန်ထမ်းရဲ့ လမ်းညွှန်ချက်ကို လိုက်နာပါ။ အနီးမှာ နေထိုင်သူတွေလည်း ရှိပါတယ်။')
      }
    ],

    missions: [
      {
        id: 'sk-m1', order: 1, checkpoint: 'east-exit', type: 'conversation', ref: 'sk-direction',
        title: '{行|い}き{方|かた}を{聞|き}こう',
        goal: T('「どう{行|い}けばいいですか」を{使|つか}って、{下北線路街|しもきたせんろがい}への{行|い}き{方|かた}を{聞|き}こう。', 'Ask how to get to Shimokita Senrogai using "dō ikeba ii desu ka."', '用"どう行けばいいですか"询问去下北线路街的走法。', '"どう行けばいいですか"를 써서 시모키타 센로가이에 가는 길을 물어보세요.', 'Dùng "dō ikeba ii desu ka" để hỏi đường đến Shimokita Senrogai.', '"दोउ इकेबा इइ देसु का" प्रयोग गरेर शिमोकिता सेन्रोगाइ जाने बाटो सोध्नुहोस्।', 'Tanyakan jalan ke Shimokita Senrogai dengan "dō ikeba ii desu ka".', '"ဒိုး အိခဲဘ အီး ဒက်စု ခ" ကို သုံးပြီး ရှီမိုခိတာ ဆဲန်ရိုဂိုင်းကို သွားတဲ့ လမ်း မေးကြည့်ပါ။')
      },
      {
        id: 'sk-m2', order: 2, checkpoint: 'east-exit', type: 'quiz', ref: 'sk-q3',
        title: '{地下|ちか}になった{年|とし}',
        goal: T('{小田急線|おだきゅうせん}が{地下|ちか}を{走|はし}るようになった{年|とし}を、クイズで{答|こた}えよう。', 'Answer in a quiz the year the Odakyu line began running underground.', '通过测验回答小田急线改到地下行驶的年份。', '오다큐선이 지하를 달리게 된 해를 퀴즈로 답해 보세요.', 'Trả lời qua câu đố: năm tuyến Odakyu bắt đầu chạy dưới lòng đất.', 'ओदाक्यु लाइन जमिनमुनि चल्न थालेको वर्ष प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Jawab di kuis: tahun jalur Odakyu mulai berjalan di bawah tanah.', 'အိုဒါကျူး ရထားလိုင်း မြေအောက်မှာ စပြေးတဲ့ နှစ်ကို ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'sk-m3', order: 3, checkpoint: 'keio-viaduct', type: 'culture', ref: 'koka',
        title: '{坂|さか}と{高架|こうか}',
        goal: T('{井の頭線|いのかしらせん}が{東|ひがし}へ{行|い}くほど{高|たか}くなるわけを{読|よ}もう。', 'Read why the Inokashira line gets higher the further east it goes.', '阅读井之头线为什么越往东越高。', '이노카시라선이 동쪽으로 갈수록 높아지는 이유를 읽어 보세요.', 'Đọc xem vì sao tuyến Inokashira càng đi về phía đông càng cao.', 'इनोकासिरा लाइन पूर्वतिर जति गयो उति किन अग्लो हुन्छ, पढ्नुहोस्।', 'Baca mengapa jalur Inokashira makin tinggi ke arah timur.', 'အီနိုခါရှိရာ ရထားလိုင်းဟာ အရှေ့ဘက် ရောက်လေ ဘာကြောင့် မြင့်လာလေ ဖြစ်လဲ ဖတ်ပါ။')
      },
      {
        id: 'sk-m4', order: 4, checkpoint: 'south-street', type: 'conversation', ref: 'sk-furugi',
        title: '{古着|ふるぎ}を{着|き}てみよう',
        goal: T('「〜てみてもいいですか」を{使|つか}って、{服|ふく}を{着|き}てみてもいいか{聞|き}こう。', 'Ask whether you may try on clothes using "...te mite mo ii desu ka."', '用"〜てみてもいいですか"询问可不可以试穿衣服。', '"~てみてもいいですか"를 써서 옷을 입어 봐도 되는지 물어보세요.', 'Dùng "...te mite mo ii desu ka" để hỏi có được mặc thử quần áo không.', '"...ते मिते मो इइ देसु का" प्रयोग गरेर लुगा लगाएर हेर्न मिल्छ कि सोध्नुहोस्।', 'Tanyakan apakah boleh mencoba pakaian dengan "...te mite mo ii desu ka".', '"...တဲ မိတဲ မို အီး ဒက်စု ခ" ကို သုံးပြီး အဝတ် ဝတ်ကြည့်လို့ ရလား မေးကြည့်ပါ။')
      },
      {
        id: 'sk-m5', order: 5, checkpoint: 'live-house', type: 'conversation', ref: 'sk-ticket',
        title: 'チケットを{聞|き}こう',
        goal: T('「まだありますか」を{使|つか}って、ライブのチケットがあるか{聞|き}こう。', 'Ask whether there are still tickets for a live show using "mada arimasu ka."', '用"まだありますか"询问还有没有演出的票。', '"まだありますか"를 써서 라이브 티켓이 있는지 물어보세요.', 'Dùng "mada arimasu ka" để hỏi xem còn vé xem biểu diễn không.', '"माडा आरिमासु का" प्रयोग गरेर लाइभ कार्यक्रमको टिकट अझै छ कि सोध्नुहोस्।', 'Tanyakan apakah tiket pertunjukan masih ada dengan "mada arimasu ka".', '"မဒ အာရိမာစု ခ" ကို သုံးပြီး ဖျော်ဖြေပွဲ လက်မှတ် ရှိသေးလား မေးကြည့်ပါ။')
      },
      {
        id: 'sk-m6', order: 6, checkpoint: 'senrogai', type: 'culture', ref: 'senrogai',
        title: '{線路|せんろ}の{跡|あと}を{歩|ある}こう',
        goal: T('{下北線路街|しもきたせんろがい}まで{歩|ある}いて、{線路|せんろ}の{跡|あと}にできた{町|まち}について{読|よ}もう。', 'Walk to Shimokita Senrogai and read about the town built on the old tracks.', '走到下北线路街，阅读关于在铁轨旧址上建成的街区的介绍。', '시모키타 센로가이까지 걸어가서 선로가 있던 자리에 생긴 거리에 대해 읽어 보세요.', 'Đi bộ đến Shimokita Senrogai và đọc về khu phố được xây trên nền đường ray cũ.', 'शिमोकिता सेन्रोगाइसम्म हिँडेर पुरानो रेलमार्गमा बनेको ठाउँबारे पढ्नुहोस्।', 'Berjalanlah ke Shimokita Senrogai dan baca tentang kawasan yang dibangun di bekas rel.', 'ရှီမိုခိတာ ဆဲန်ရိုဂိုင်းအထိ လမ်းလျှောက်ပြီး ရထားလမ်းဟောင်းနေရာမှာ ဖြစ်လာတဲ့ မြို့အကြောင်း ဖတ်ပါ။')
      }
    ],

    manners: [
      {
        id: 'narrow', sources: [],
        text: T('{狭|せま}い{道|みち}では{道|みち}の{端|はし}を{歩|ある}く。{道|みち}の{真|ま}ん{中|なか}で{立|た}ち{止|ど}まらない。', 'On narrow streets, walk at the side. Do not stop in the middle of the street.', '在狭窄的路上靠边走。不要在路中间停下来。', '좁은 길에서는 길 가장자리로 걷는다. 길 한가운데에서 멈춰 서지 않는다.', 'Trên đường hẹp, đi sát lề. Không dừng lại giữa đường.', 'साँघुरो बाटोमा छेउ लागेर हिँड्ने। बाटोको बीचमा नरोकिने।', 'Di jalan sempit, berjalanlah di pinggir. Jangan berhenti di tengah jalan.', 'လမ်းကျဉ်းမှာ လမ်းဘေးက လျှောက်ပါ။ လမ်းအလယ်မှာ မရပ်ပါနဲ့။')
      },
      {
        id: 'entrance', sources: [],
        text: T('ライブハウスの{階段|かいだん}や{店|みせ}の{入口|いりぐち}をふさがない。{並|なら}ぶときは{店|みせ}の{人|ひと}の{案内|あんない}に{従|したが}う。', 'Do not block live-house stairs or shop entrances. When lining up, follow the staff\'s directions.', '不要堵住Live House的楼梯或商店的入口。排队时听从工作人员的引导。', '라이브하우스 계단이나 가게 입구를 막지 않는다. 줄을 설 때는 직원의 안내에 따른다.', 'Không chắn cầu thang live house hay lối vào cửa hàng. Khi xếp hàng, làm theo hướng dẫn của nhân viên.', 'लाइभ हाउसको भर्‍याङ वा पसलको प्रवेशद्वार नछेक्ने। लाइनमा बस्दा कर्मचारीको निर्देशन मान्ने।', 'Jangan menghalangi tangga live house atau pintu masuk toko. Saat mengantre, ikuti arahan petugas.', 'လိုက်ဗ်ဟောက်စ်ရဲ့ လှေကား ဒါမှမဟုတ် ဆိုင်ဝင်ပေါက်ကို မပိတ်ပါနဲ့။ တန်းစီတဲ့အခါ ဝန်ထမ်းရဲ့ လမ်းညွှန်ချက်ကို လိုက်နာပါ။')
      },
      {
        id: 'photo', sources: [],
        text: T('{人|ひと}や{店|みせ}の{中|なか}を{撮|と}るときは、{先|さき}に{聞|き}く。だめと{言|い}われたら{撮|と}らない。', 'Ask first before photographing people or inside shops. If they say no, do not take the photo.', '拍人或店内之前要先问。被拒绝就不要拍。', '사람이나 가게 안을 찍을 때는 먼저 물어본다. 안 된다고 하면 찍지 않는다.', 'Hãy hỏi trước khi chụp người hoặc bên trong cửa hàng. Nếu họ từ chối thì không chụp.', 'मानिस वा पसलभित्रको फोटो खिच्नुअघि सोध्ने। हुँदैन भने नखिच्ने।', 'Tanyakan dulu sebelum memotret orang atau bagian dalam toko. Jika tidak boleh, jangan memotret.', 'လူ ဒါမှမဟုတ် ဆိုင်ထဲကို ဓာတ်ပုံရိုက်ခင် အရင်မေးပါ။ မရဘူးလို့ ပြောရင် မရိုက်ပါနဲ့။')
      },
      {
        id: 'night', sources: ['shimo-gotokyo'],
        text: T('{駅|えき}の{近|ちか}くにも{住宅街|じゅうたくがい}がある。{夜|よる}は{大|おお}きな{声|こえ}を{出|だ}さないで、{静|しず}かに{歩|ある}く。ごみは{持|も}ち{帰|かえ}る。', 'There are residential streets near the station too. At night, do not be loud; walk quietly. Take your rubbish home.', '车站附近也有住宅区。晚上不要大声喧哗，安静地走。垃圾要带回去。', '역 근처에도 주택가가 있다. 밤에는 큰 소리를 내지 말고 조용히 걷는다. 쓰레기는 가지고 돌아간다.', 'Gần nhà ga cũng có khu dân cư. Buổi tối đừng nói to, hãy đi lại yên lặng. Mang rác về nhà.', 'स्टेसन नजिकै पनि आवासीय क्षेत्र छ। राति ठूलो स्वरले नबोली चुपचाप हिँड्ने। फोहोर घर लैजाने।', 'Di dekat stasiun juga ada permukiman. Pada malam hari, jangan berisik dan berjalanlah dengan tenang. Bawa pulang sampah Anda.', 'ဘူတာအနီးမှာလည်း လူနေရပ်ကွက် ရှိပါတယ်။ ညဘက်မှာ ကျယ်ကျယ် မအော်ဘဲ တိတ်တိတ်လေး လမ်းလျှောက်ပါ။ အမှိုက်ကို ပြန်ယူသွားပါ။')
      },
      {
        id: 'tabako', sources: ['shimo-setagaya-tobacco', 'shimo-setagaya-smoking-spots'],
        text: T('{道路|どうろ}や{公園|こうえん}でたばこを{吸|す}わない（{加熱式|かねつしき}たばこも）。{吸|す}うときは{決|き}められた{喫煙所|きつえんじょ}で。{吸|す}い{殻|がら}や{缶|かん}を{捨|す}てない。', 'Do not smoke on roads or in parks (heated tobacco included). Smoke only at designated smoking areas. Do not throw away cigarette butts or cans.', '不要在道路和公园吸烟（加热式香烟也一样）。吸烟请到指定的吸烟处。不要乱扔烟头和罐子。', '도로나 공원에서 담배를 피우지 않는다(가열식 담배도). 피울 때는 정해진 흡연 장소에서. 꽁초나 캔을 버리지 않는다.', 'Không hút thuốc trên đường hay trong công viên (kể cả thuốc lá làm nóng). Chỉ hút ở khu vực hút thuốc được chỉ định. Không vứt đầu lọc hay lon.', 'सडक वा पार्कमा चुरोट नखाने (हिटेड चुरोट पनि)। खानुपरे तोकिएको धूम्रपान स्थलमा मात्र। चुरोटको ठुटो वा क्यान नफ्याँक्ने।', 'Jangan merokok di jalan atau taman (termasuk rokok yang dipanaskan). Merokoklah hanya di tempat merokok yang ditentukan. Jangan membuang puntung atau kaleng.', 'လမ်းပေါ် ဒါမှမဟုတ် ပန်းခြံထဲမှာ ဆေးလိပ် မသောက်ပါနဲ့ (အပူပေး ဆေးလိပ်လည်း)။ သောက်ရင် သတ်မှတ်ထားတဲ့ နေရာမှာပဲ သောက်ပါ။ ဆေးလိပ်တို ဒါမှမဟုတ် သံဗူးကို မပစ်ပါနဲ့။')
      }
    ],

    assets: {
      policy: '3D モデルは Blender でオリジナル制作（tools/blender/fields/shimokitazawa.py、元データ shimokitazawa.blend）。配置は OpenStreetMap と国土地理院の標高をもとにした例で、移動しやすいように縮めたところがある。テクスチャ・写真・音声は使わない。',
      avoid: [
        'アニメの画像・キャラクター・作品名のロゴ・音楽、作品の場面の構図をまねた演出',
        '実在の店・ライブハウス・劇場の名前、看板、ロゴ、店がまえの正確な写し（ライブハウスの階段は架空の例にする）',
        '小田急電鉄・京王電鉄のロゴ・車両の番号・実際の車両デザインの正確な写し',
        '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
        '狭い道の真ん中や階段で立ち止まる・路上で喫煙するなどを楽しい演出として見せること'
      ]
    },

    review: {
      status: '要レビュー',
      needs: [
        '日本語教師：会話（「どう行けばいいですか」「〜てみてもいいですか」「まだありますか」）と語彙の難易度',
        '各言語の話者：7 言語の訳（とくにネパール語・ミャンマー語）',
        '「ぼっち・ざ・ろっく！」の聖地として知られることは、公式の出典を確認していない（2026-12-28）。作品名は summary の説明だけに使い、場面の説明はしていない',
        '小田急線の地下化の年（2013）・ホームの階は Wikipedia（二次資料）による。小田急電鉄の公式ページで確認できれば差し替える',
        '「商店街は6つ」「開かずの踏切がなくなった」は雑誌のサイト（shimo-santatsu、二次資料）による',
        '東口の開業日（2018 年と 2019 年の食い違い）、駅前広場の完成時期（令和7年度末予定）、駅ビルの開業時期は確認できないため書いていない',
        '世田谷区の指定喫煙場所の場所と時間は変わることがあるので書いていない。たばこルールは罰則のない規制（教材では「〜てはいけません」と表現）',
        'ライブハウスの階段は架空の例。下北沢のライブハウスが地下にあるという出典はない（GO TOKYO はライブハウスがあることだけ）',
        '3D の配置は OSM・国土地理院の標高をもとにしたが、学習用に縮めたところがある'
      ]
    }
  });
  D.sources.push(
    { id: 'chichibu-pref-bridge', title: '埼玉県ホームページ「秩父橋（旧秩父橋）」', url: 'https://www.pref.saitama.lg.jp/a1001/doboku-sansaku/chichibubashi.html', checkedAt: '2026-12-28', note: '旧橋は昭和5年架設・翌年竣工、現在は遊歩道。竣工当時の優美なデザインが残る。左岸（西岸）の新橋の下の階段が映画のポスターに登場。荒川の河床に下りると3世代の秩父橋が見える。初代の親柱は左岸の公園に展示、「明治18年12月竣工」の石碑。秩父橋に駐車場・トイレはない' },
    { id: 'chichibu-wiki-bridge', title: 'ウィキペディア「秩父橋」', url: 'https://ja.wikipedia.org/wiki/%E7%A7%A9%E7%88%B6%E6%A9%8B', checkedAt: '2026-12-28', note: '二次資料。旧橋（2代目）：RC上路開腹アーチ、主アーチ3連（各35 m）、橋長134.6 m、河床から約21 m、1931年5月開通、1999年3月19日に初代の橋脚とあわせて埼玉県指定有形文化財、竣工当時の高欄・街灯に復元。初代：1885年、木鉄混合トラス、親柱2本と橋脚2基が残る。3代目：1985年12月開通の斜張橋、主塔は左岸に1本・高さ40 m、歩道は上流側だけ、土木学会田中賞、埼玉県初の斜張橋。「2026年度 選奨土木遺産」の記載は土木学会の資料で確認できないので使わない' },
    { id: 'chichibu-mlit-repair', title: '国土交通省 関東地方整備局「秩父橋修繕（修繕代行事業）」', url: 'https://www.ktr.mlit.go.jp/rd_mainte/rd_mainte_index020.html', checkedAt: '2026-12-28', note: '旧秩父橋（橋長135 m・幅員6.80 m）を国が修繕代行。2020年度着手、2023年3月に上部工完了、3月29日に秩父市へ引き渡し' },
    { id: 'chichibu-pref-fudasho', title: '埼玉県ホームページ 札所紹介（19番 龍石寺・20番 岩之上堂）', url: 'https://www.pref.saitama.lg.jp/b0112/kanko-tiiki-info/renta10.html', checkedAt: '2026-12-28', note: '龍石寺：本堂は荒川の浸食で露出した大きな岩盤の上に建つ、参道に六地蔵、大畑町。岩之上堂：観音堂は江戸初期の建立で秩父札所で最も古い建物といわれる、厨子の扉裏に彫刻、内田家が個人で維持管理、寺尾' },
    { id: 'chichibu-pref-suinan', title: '埼玉県 秩父県土整備事務所「水難事故」', url: 'https://www.pref.saitama.lg.jp/b1007/chichibukendo-suinanjiko.html', checkedAt: '2026-12-28', note: '荒川をはじめ秩父地域の河川では水難事故が多く、浅く見える場所でも死亡事故が起きている。増水時は川に入らない。増水の前兆や警報があればすぐ避難。川遊びではライフジャケットを着る' },
    { id: 'chichibu-pref-seichi', title: '埼玉県ホームページ アニメの聖地巡礼の記事（秩父市観光課への取材）', url: 'https://www.pref.saitama.lg.jp/b0112/kanko-tiiki-info/bus1.html', checkedAt: '2026-12-28', note: '秩父市観光課「ファン・市民・制作会社のトライアングルで聖地を続ける」。巡礼マップは西武秩父駅前の秩父観光情報館で入手できる。秩父市・秩父観光協会の公式な巡礼マナーのページは見つからなかった' },
    { id: 'chichibu-bunka-isan', title: '文化遺産オンライン「秩父祭の屋台行事と神楽」', url: 'https://online.bunka.go.jp/heritages/detail/203403', checkedAt: '2026-12-28', note: '秩父神社の例大祭（秩父夜祭）、毎年12月2・3日。笠鉾2基と屋台4基、屋台歌舞伎、神楽。2016年「山・鉾・屋台行事」の一つとしてユネスコ無形文化遺産に記載' },
    { id: 'chichibu-osm', title: 'OpenStreetMap（Overpass API で取得。© OpenStreetMap contributors, ODbL）', url: 'https://www.openstreetmap.org/way/138341605', checkedAt: '2026-12-28', note: '旧秩父橋（footway、start_date=1931）・秩父橋（start_date=1985）・荒川・札所の境内の位置。武甲山の山頂ノード（1,304 m）は旧秩父橋から約7.5 km、方位172°（ほぼ南）' },
    { id: 'chichibu-gsi', title: '国土地理院 標高API（1 m 航空レーザ測量）', url: 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php', checkedAt: '2026-12-28', note: '橋の下の水面 約170 m、両岸の取付道路 約192 m。峡谷の深さは約20 m 以上' }
  );

  D.spots.push({
    id: 'chichibu-bridge', category: 'anime', icon: '🌉', jlpt: 'N4', difficulty: 2, status: 'draft',
    title: '{秩父|ちちぶ}・{旧秩父橋|きゅうちちぶばし}',
    subtitle: M('Chichibu: the old Chichibu Bridge', '秩父·旧秩父桥', '지치부·구 지치부 다리', 'Chichibu: cầu Chichibu cũ', 'चिचिबु: पुरानो चिचिबु पुल', 'Chichibu: Jembatan Chichibu lama', 'ချိချိဘု - ချိချိဘု တံတားဟောင်း'),
    area: T('{埼玉県|さいたまけん}{秩父市|ちちぶし}', 'Chichibu City, Saitama Prefecture', '埼玉县秩父市', '사이타마현 지치부시', 'Thành phố Chichibu, tỉnh Saitama', 'साइतामा प्रिफेक्चर, चिचिबु सहर', 'Kota Chichibu, Prefektur Saitama', 'ဆိုက်တာမ ခရိုင်၊ ချိချိဘု မြို့'),
    summary: T(
      '{秩父|ちちぶ}の{荒川|あらかわ}には、1931{年|ねん}にできたコンクリートの{旧秩父橋|きゅうちちぶばし}と、1985{年|ねん}にできた{新|あたら}しい{秩父橋|ちちぶばし}があります。このあたりは、アニメ{映画|えいが}「あの{日|ひ}{見|み}た{花|はな}の{名前|なまえ}を{僕達|ぼくたち}はまだ{知|し}らない。」のポスターに{出|で}てきた{階段|かいだん}があることで{知|し}られています。{近|ちか}くには{古|ふる}いお{寺|てら}もあります。{人|ひと}が{住|す}んでいる{町|まち}なので、マナーを{守|まも}って{歩|ある}きましょう。',
      'On the Arakawa River in Chichibu there are two bridges: the concrete old Chichibu Bridge, built in 1931, and the new Chichibu Bridge, built in 1985. The area is known for the stairs that appeared on the poster of the anime film "Anohana: The Flower We Saw That Day". There are also old temples nearby. People live in this town, so walk around with good manners.',
      '秩父的荒川上有两座桥：1931年建成的混凝土旧秩父桥，和1985年建成的新秩父桥。这一带因动画电影《我们仍未知道那天所看见的花的名字。》海报上出现的楼梯而为人所知。附近还有古老的寺院。这里是有居民生活的街区，请遵守礼仪参观。',
      '지치부의 아라카와강에는 1931년에 생긴 콘크리트 구 지치부 다리와 1985년에 생긴 새 지치부 다리가 있습니다. 이 근처는 애니메이션 영화 「그날 본 꽃의 이름을 우리는 아직 모른다.」의 포스터에 나온 계단이 있는 곳으로 알려져 있습니다. 근처에는 오래된 절도 있습니다. 사람이 사는 마을이니 매너를 지키며 걸어요.',
      'Trên sông Arakawa ở Chichibu có cây cầu bê tông Chichibu cũ xây năm 1931 và cầu Chichibu mới xây năm 1985. Khu vực này được biết đến vì có cầu thang xuất hiện trên áp phích của bộ phim anime "Đóa hoa ngày ấy ta cùng ngắm" (Anohana). Gần đó còn có những ngôi chùa cổ. Đây là khu phố có người sinh sống, hãy giữ phép lịch sự khi đi dạo.',
      'चिचिबुको अराकावा नदीमा सन् १९३१ मा बनेको कंक्रिटको पुरानो चिचिबु पुल र सन् १९८५ मा बनेको नयाँ चिचिबु पुल छन्। यो क्षेत्र एनिमे फिल्म "आनोहाना" (त्यो दिन देखेको फूलको नाम हामीलाई अझै थाहा छैन) को पोस्टरमा देखिएको भर्‍याङ भएको ठाउँका रूपमा चिनिन्छ। नजिकै पुराना मन्दिरहरू पनि छन्। यहाँ मानिसहरू बस्ने सहर भएकाले शिष्टाचार पालना गरेर घुम्नुहोस्।',
      'Di Sungai Arakawa, Chichibu, ada Jembatan Chichibu lama dari beton yang dibangun tahun 1931 dan Jembatan Chichibu baru yang dibangun tahun 1985. Daerah ini dikenal karena tangga yang muncul di poster film anime "Anohana: The Flower We Saw That Day". Di dekatnya juga ada kuil-kuil tua. Kota ini dihuni warga, jadi berjalan-jalanlah dengan sopan.',
      'ချိချိဘုရဲ့ အာရာကာဝါ မြစ်ပေါ်မှာ ၁၉၃၁ ခုနှစ်က ဆောက်ခဲ့တဲ့ ကွန်ကရစ် ချိချိဘု တံတားဟောင်းနဲ့ ၁၉၈၅ ခုနှစ်က ဆောက်ခဲ့တဲ့ ချိချိဘု တံတားသစ် ရှိပါတယ်။ ဒီအရပ်ဟာ အန်နီမေး ရုပ်ရှင် "အာနိုဟာနာ" (အဲဒီနေ့က မြင်ခဲ့တဲ့ ပန်းရဲ့ နာမည်ကို ကျွန်တော်တို့ မသိသေးဘူး) ရဲ့ ပိုစတာမှာ ပါတဲ့ လှေကား ရှိတဲ့နေရာအဖြစ် လူသိများပါတယ်။ အနီးမှာ ရှေးဟောင်း ဘုရားကျောင်းတွေလည်း ရှိပါတယ်။ လူတွေ နေထိုင်တဲ့ မြို့ဖြစ်လို့ ယဉ်ကျေးမှုကို စောင့်ထိန်းပြီး လမ်းလျှောက်ပါ။'
    ),

    checkpoints: [
      {
        id: 'old-bridge', name: '{旧秩父橋|きゅうちちぶばし}',
        note: T('1931{年|ねん}にできたコンクリートの{橋|はし}です。{大|おお}きなアーチが3つあります。1999{年|ねん}に{埼玉県|さいたまけん}の{文化財|ぶんかざい}になりました。{今|いま}は{歩|ある}く{人|ひと}のための{橋|はし}で、{車|くるま}は{通|とお}りません。',
          'A concrete bridge built in 1931. It has three large arches. In 1999 it became a cultural property of Saitama Prefecture. Today it is a bridge for people on foot; cars do not cross it.',
          '1931年建成的混凝土桥，有三个大拱。1999年成为埼玉县的文化财产。现在是供行人走的桥，汽车不能通过。',
          '1931년에 생긴 콘크리트 다리입니다. 큰 아치가 3개 있습니다. 1999년에 사이타마현의 문화재가 되었습니다. 지금은 걷는 사람을 위한 다리로, 차는 다니지 않습니다.',
          'Cây cầu bê tông xây năm 1931, có ba vòm lớn. Năm 1999, cầu trở thành tài sản văn hóa của tỉnh Saitama. Bây giờ đây là cầu dành cho người đi bộ, ô tô không đi qua.',
          'सन् १९३१ मा बनेको कंक्रिटको पुल। यसमा तीनवटा ठूला आर्च (मेहराब) छन्। सन् १९९९ मा यो साइतामा प्रिफेक्चरको सांस्कृतिक सम्पदा बन्यो। अहिले यो पैदल हिँड्नेहरूका लागि मात्र हो, गाडी चल्दैनन्।',
          'Jembatan beton yang dibangun tahun 1931, dengan tiga lengkungan besar. Pada tahun 1999 jembatan ini menjadi cagar budaya Prefektur Saitama. Sekarang jembatan ini khusus pejalan kaki; mobil tidak lewat.',
          '၁၉၃၁ ခုနှစ်က ဆောက်ခဲ့တဲ့ ကွန်ကရစ် တံတားပါ။ ကြီးမားတဲ့ မုခ်ဦး (အာ့ခ်) ၃ ခု ရှိပါတယ်။ ၁၉၉၉ ခုနှစ်မှာ ဆိုက်တာမ ခရိုင်ရဲ့ ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာခဲ့ပါတယ်။ အခုတော့ လမ်းလျှောက်သူတွေအတွက် တံတားဖြစ်ပြီး ကားတွေ မဖြတ်ပါဘူး။'),
        sources: ['chichibu-wiki-bridge', 'chichibu-pref-bridge', 'chichibu-osm']
      },
      {
        id: 'buko-view', name: '{武甲山|ぶこうさん}が{見|み}える{場所|ばしょ}',
        note: T('{南|みなみ}のほうに{武甲山|ぶこうさん}（1,304メートル）が{見|み}えます。{秩父|ちちぶ}の{町|まち}では、{毎年|まいとし}12{月|がつ}2{日|ふつか}と3{日|みっか}に「{秩父夜祭|ちちぶよまつり}」があります。',
          'You can see Mt. Buko (1,304 m) to the south. Every year on December 2 and 3, the town of Chichibu holds the Chichibu Night Festival.',
          '向南可以看到武甲山（1,304米）。秩父每年12月2日和3日举行"秩父夜祭"。',
          '남쪽으로 부코산(1,304m)이 보입니다. 지치부 마을에서는 매년 12월 2일과 3일에 "지치부 요마쓰리(밤 축제)"가 열립니다.',
          'Nhìn về phía nam có thể thấy núi Buko (1.304 m). Hằng năm vào ngày 2 và 3 tháng 12, thành phố Chichibu tổ chức "Lễ hội đêm Chichibu".',
          'दक्षिणतिर बुको पर्वत (१,३०४ मिटर) देखिन्छ। चिचिबु सहरमा हरेक वर्ष डिसेम्बर २ र ३ गते "चिचिबु रात्रि उत्सव" (योमात्सुरी) हुन्छ।',
          'Di arah selatan terlihat Gunung Buko (1.304 m). Setiap tahun pada 2 dan 3 Desember, kota Chichibu mengadakan "Festival Malam Chichibu".',
          'တောင်ဘက်မှာ ဘူကိုး တောင် (မီတာ ၁,၃၀၄) ကို မြင်ရပါတယ်။ ချိချိဘု မြို့မှာ နှစ်စဉ် ဒီဇင်ဘာ ၂ ရက်နဲ့ ၃ ရက်မှာ "ချိချိဘု ညပွဲတော်" ကျင်းပပါတယ်။'),
        sources: ['chichibu-osm', 'chichibu-bunka-isan']
      },
      {
        id: 'riverbed', name: '{荒川|あらかわ}の{河原|かわら}',
        note: T('{橋|はし}の{下|した}の{河原|かわら}からは、1885{年|ねん}・1931{年|ねん}・1985{年|ねん}にできた3つの{秩父橋|ちちぶばし}を{見|み}ることができます。{川|かわ}の{水|みず}は{雨|あめ}で{急|きゅう}に{増|ふ}えることがあります。{川|かわ}には{入|はい}らないで、{見|み}るだけにしましょう。',
          'From the riverbank below the bridges, you can see three Chichibu Bridges, from 1885, 1931 and 1985. The river can rise suddenly after rain. Do not go into the water; just look.',
          '从桥下的河滩可以看到1885年、1931年、1985年建成的三代秩父桥。河水可能会因下雨而突然上涨。不要下河，只在岸上看吧。',
          '다리 아래 강가에서는 1885년, 1931년, 1985년에 생긴 세 개의 지치부 다리를 볼 수 있습니다. 강물은 비 때문에 갑자기 불어날 수 있습니다. 강에는 들어가지 말고 보기만 해요.',
          'Từ bãi sông dưới chân cầu, bạn có thể nhìn thấy ba cây cầu Chichibu xây vào các năm 1885, 1931 và 1985. Nước sông có thể dâng lên đột ngột khi trời mưa. Đừng xuống nước, chỉ đứng ngắm thôi nhé.',
          'पुलमुनिको नदी किनारबाट सन् १८८५, १९३१ र १९८५ मा बनेका तीनवटा चिचिबु पुल हेर्न सकिन्छ। वर्षापछि नदीको पानी अचानक बढ्न सक्छ। पानीमा नपसी हेर्ने मात्र गर्नुहोस्।',
          'Dari tepi sungai di bawah jembatan, Anda bisa melihat tiga Jembatan Chichibu dari tahun 1885, 1931, dan 1985. Air sungai bisa naik tiba-tiba karena hujan. Jangan masuk ke air; cukup melihat saja.',
          'တံတားအောက်က မြစ်ကမ်းသောင်ပြင်ကနေ ၁၈၈၅၊ ၁၉၃၁၊ ၁၉၈၅ ခုနှစ်တွေမှာ ဆောက်ခဲ့တဲ့ ချိချိဘု တံတား ၃ စင်းကို မြင်နိုင်ပါတယ်။ မိုးရွာရင် မြစ်ရေ ရုတ်တရက် တက်လာနိုင်ပါတယ်။ ရေထဲ မဆင်းဘဲ ကြည့်ရုံပဲ ကြည့်ပါ။'),
        sources: ['chichibu-pref-bridge', 'chichibu-pref-suinan']
      },
      {
        id: 'iwanoue-do', name: '{札所|ふだしょ}20{番|ばん} {岩之上堂|いわのうえどう}',
        note: T('{江戸時代|えどじだい}の{初|はじ}めに{建|た}てられたお{堂|どう}で、{秩父|ちちぶ}の{札所|ふだしょ}でいちばん{古|ふる}い{建物|たてもの}だと{言|い}われています。{地元|じもと}の{家族|かぞく}が{守|まも}っています。',
          'A temple hall built in the early Edo period. It is said to be the oldest building among the Chichibu pilgrimage temples. A local family looks after it.',
          '建于江户时代初期的佛堂，据说是秩父札所中最古老的建筑。由当地的一户人家守护。',
          '에도 시대 초기에 지어진 불당으로, 지치부 순례 사찰 중 가장 오래된 건물이라고 합니다. 지역의 한 가족이 지키고 있습니다.',
          'Đây là một điện thờ được xây vào đầu thời Edo, được cho là công trình cổ nhất trong các chùa hành hương ở Chichibu. Một gia đình địa phương đang trông nom nơi này.',
          'एदो कालको सुरुमा बनेको मन्दिरको भवन (दो), जसलाई चिचिबुका तीर्थ मन्दिरहरूमध्ये सबैभन्दा पुरानो भवन भनिन्छ। स्थानीय एउटा परिवारले यसको हेरचाह गर्छ।',
          'Aula kuil yang dibangun pada awal zaman Edo. Aula ini disebut sebagai bangunan tertua di antara kuil-kuil ziarah Chichibu. Sebuah keluarga setempat merawatnya.',
          'အဲဒို ခေတ်အစောပိုင်းမှာ ဆောက်ခဲ့တဲ့ ဘုရားဆောင်ဖြစ်ပြီး ချိချိဘုရဲ့ ဖူးမြော်ရာ ဘုရားကျောင်းတွေထဲမှာ အဟောင်းဆုံး အဆောက်အဦလို့ ဆိုကြပါတယ်။ ဒေသခံ မိသားစုတစ်စုက စောင့်ရှောက်ထားပါတယ်။'),
        sources: ['chichibu-pref-fudasho']
      },
      {
        id: 'ryusekiji', name: '{札所|ふだしょ}19{番|ばん} {龍石寺|りゅうせきじ}',
        note: T('{本堂|ほんどう}が{大|おお}きな{岩|いわ}の{上|うえ}に{建|た}っているお{寺|てら}です。{参道|さんどう}には{六地蔵|ろくじぞう}が{並|なら}んでいます。',
          'A temple whose main hall stands on a large rock. Six Jizo statues stand in a row along the approach.',
          '这座寺院的正殿建在一块巨大的岩石上。参道旁排列着六尊地藏。',
          '본당이 큰 바위 위에 서 있는 절입니다. 참배길에는 여섯 지장보살상이 늘어서 있습니다.',
          'Ngôi chùa có chánh điện được xây trên một tảng đá lớn. Dọc lối vào có sáu tượng Jizo xếp hàng.',
          'मुख्य भवन ठूलो चट्टानमाथि बनेको मन्दिर। मन्दिर जाने बाटोमा छवटा जिजो (बालबालिका र यात्रीका रक्षक) मूर्ति लहरै राखिएका छन्।',
          'Kuil yang aula utamanya berdiri di atas batu besar. Di sepanjang jalan masuk berjajar enam patung Jizo.',
          'ပင်မ ဘုရားဆောင်ဟာ ကျောက်တုံးကြီးပေါ်မှာ တည်ထားတဲ့ ဘုရားကျောင်းပါ။ ဝင်လမ်းတစ်လျှောက်မှာ ဂျိဇို ရုပ်တု ၆ ဆူ တန်းစီ ရှိပါတယ်။'),
        sources: ['chichibu-pref-fudasho']
      }
    ],

    culture: [
      {
        id: 'three-bridges', title: '3つの{秩父橋|ちちぶばし}',
        text: T(
          '{秩父橋|ちちぶばし}は、{今|いま}まで3{回|かい}{作|つく}られました。1{番目|ばんめ}は1885{年|ねん}にできた{木|き}と{鉄|てつ}の{橋|はし}で、{今|いま}は{柱|はしら}だけが{残|のこ}っています。2{番目|ばんめ}は1931{年|ねん}にできたコンクリートの{旧秩父橋|きゅうちちぶばし}です。{長|なが}さは{約|やく}135メートルで、{川|かわ}から{約|やく}21メートルの{高|たか}さにあります。3{番目|ばんめ}は1985{年|ねん}にできた{新|あたら}しい{秩父橋|ちちぶばし}で、{高|たか}さ40メートルの{塔|とう}からケーブルで{橋|はし}をつっています。{埼玉県|さいたまけん}で{初|はじ}めての{斜張橋|しゃちょうきょう}です。',
          'The Chichibu Bridge has been built three times. The first, from 1885, was made of wood and iron; today only its posts and piers remain. The second is the concrete old Chichibu Bridge from 1931. It is about 135 m long and stands about 21 m above the river. The third is the new Chichibu Bridge from 1985, which hangs from cables attached to a 40 m tower. It was the first cable-stayed bridge in Saitama Prefecture.',
          '秩父桥至今共建造过三次。第一代是1885年建成的木铁结构桥，现在只剩下柱子。第二代是1931年建成的混凝土旧秩父桥，长约135米，离河面约21米高。第三代是1985年建成的新秩父桥，用缆索从高40米的塔上吊起桥面，是埼玉县第一座斜拉桥。',
          '지치부 다리는 지금까지 세 번 만들어졌습니다. 첫 번째는 1885년에 생긴 나무와 쇠로 된 다리로, 지금은 기둥만 남아 있습니다. 두 번째는 1931년에 생긴 콘크리트 구 지치부 다리입니다. 길이는 약 135m이고, 강에서 약 21m 높이에 있습니다. 세 번째는 1985년에 생긴 새 지치부 다리로, 높이 40m의 탑에서 케이블로 다리를 매달고 있습니다. 사이타마현 최초의 사장교입니다.',
          'Cầu Chichibu đã được xây ba lần. Cây cầu đầu tiên xây năm 1885 bằng gỗ và sắt, nay chỉ còn lại các trụ. Cây cầu thứ hai là cầu bê tông Chichibu cũ xây năm 1931, dài khoảng 135 m và cao khoảng 21 m so với mặt sông. Cây cầu thứ ba là cầu Chichibu mới xây năm 1985, mặt cầu được treo bằng dây cáp từ một tháp cao 40 m. Đây là cầu dây văng đầu tiên của tỉnh Saitama.',
          'चिचिबु पुल अहिलेसम्म तीन पटक बनाइएको छ। पहिलो सन् १८८५ मा काठ र फलामले बनेको पुल थियो, अहिले यसका खम्बा मात्र बाँकी छन्। दोस्रो सन् १९३१ मा बनेको कंक्रिटको पुरानो चिचिबु पुल हो। यसको लम्बाइ करिब १३५ मिटर छ र नदीभन्दा करिब २१ मिटर माथि छ। तेस्रो सन् १९८५ मा बनेको नयाँ चिचिबु पुल हो, जसलाई ४० मिटर अग्लो टावरबाट केबलले झुन्ड्याइएको छ। यो साइतामा प्रिफेक्चरको पहिलो केबल-स्टे पुल हो।',
          'Jembatan Chichibu sudah dibangun tiga kali. Yang pertama, dari tahun 1885, terbuat dari kayu dan besi; sekarang hanya tiangnya yang tersisa. Yang kedua adalah Jembatan Chichibu lama dari beton tahun 1931, panjangnya sekitar 135 m dan tingginya sekitar 21 m di atas sungai. Yang ketiga adalah Jembatan Chichibu baru tahun 1985, yang digantung dengan kabel dari menara setinggi 40 m. Ini jembatan kabel (cable-stayed) pertama di Prefektur Saitama.',
          'ချိချိဘု တံတားကို အခုထိ ၃ ကြိမ် ဆောက်ခဲ့ပါတယ်။ ပထမ တံတားက ၁၈၈၅ ခုနှစ်က သစ်သားနဲ့ သံနဲ့ ဆောက်ခဲ့တာဖြစ်ပြီး အခု တိုင်တွေပဲ ကျန်ပါတော့တယ်။ ဒုတိယက ၁၉၃၁ ခုနှစ်က ဆောက်ခဲ့တဲ့ ကွန်ကရစ် ချိချိဘု တံတားဟောင်းပါ။ အလျား မီတာ ၁၃၅ လောက်ရှိပြီး မြစ်ပြင်ကနေ မီတာ ၂၁ လောက် မြင့်ပါတယ်။ တတိယက ၁၉၈၅ ခုနှစ်က ဆောက်ခဲ့တဲ့ ချိချိဘု တံတားသစ်ဖြစ်ပြီး မီတာ ၄၀ မြင့်တဲ့ မျှော်စင်ကနေ ကေဘယ်ကြိုးတွေနဲ့ တံတားကို ဆွဲထားပါတယ်။ ဆိုက်တာမ ခရိုင်ရဲ့ ပထမဆုံး ကြိုးဆွဲတံတား ဖြစ်ပါတယ်။'
        ),
        sources: ['chichibu-wiki-bridge', 'chichibu-pref-bridge', 'chichibu-mlit-repair']
      },
      {
        id: 'old-bridge-now', title: '{歩|ある}く{人|ひと}の{橋|はし}になった{旧秩父橋|きゅうちちぶばし}',
        text: T(
          '1985{年|ねん}に{新|あたら}しい{橋|はし}ができてから、{旧秩父橋|きゅうちちぶばし}は{歩|ある}く{人|ひと}のための{橋|はし}になりました。1999{年|ねん}には{埼玉県|さいたまけん}の{文化財|ぶんかざい}になりました。{戦争|せんそう}のときになくなった{鉄|てつ}の{手|て}すりと{街灯|がいとう}は、できたときの{形|かたち}に{戻|もど}されました。2023{年|ねん}には{国|くに}が{修理|しゅうり}を{終|お}えて、{秩父市|ちちぶし}に{返|かえ}しました。',
          'After the new bridge was built in 1985, the old Chichibu Bridge became a bridge for people on foot. In 1999 it became a cultural property of Saitama Prefecture. Its iron railings and street lamps, lost during the war, were restored to their original design. In 2023 the national government finished repairing it and handed it back to Chichibu City.',
          '1985年新桥建成后，旧秩父桥成为供行人使用的桥。1999年成为埼玉县的文化财产。战争时失去的铁栏杆和路灯，已按建成时的样子复原。2023年，国家完成修缮后把桥交还给了秩父市。',
          '1985년에 새 다리가 생긴 뒤, 구 지치부 다리는 걷는 사람을 위한 다리가 되었습니다. 1999년에는 사이타마현의 문화재가 되었습니다. 전쟁 때 없어진 쇠 난간과 가로등은 처음 생겼을 때의 모양으로 되돌려졌습니다. 2023년에는 나라가 수리를 마치고 지치부시에 돌려주었습니다.',
          'Sau khi cầu mới được xây năm 1985, cầu Chichibu cũ trở thành cầu dành cho người đi bộ. Năm 1999, cầu trở thành tài sản văn hóa của tỉnh Saitama. Lan can sắt và đèn đường bị mất trong thời chiến đã được phục dựng theo hình dáng ban đầu. Năm 2023, nhà nước hoàn tất việc sửa chữa và bàn giao lại cho thành phố Chichibu.',
          'सन् १९८५ मा नयाँ पुल बनेपछि पुरानो चिचिबु पुल पैदल हिँड्नेहरूका लागि पुल बन्यो। सन् १९९९ मा यो साइतामा प्रिफेक्चरको सांस्कृतिक सम्पदा बन्यो। युद्धको समयमा हराएका फलामका रेलिङ र सडक बत्तीहरूलाई सुरुमा जस्तो थियो त्यस्तै आकारमा फर्काइयो। सन् २०२३ मा राष्ट्रिय सरकारले मर्मत सकेर यसलाई चिचिबु सहरलाई फिर्ता दियो।',
          'Setelah jembatan baru dibangun tahun 1985, Jembatan Chichibu lama menjadi jembatan untuk pejalan kaki. Pada tahun 1999 jembatan ini menjadi cagar budaya Prefektur Saitama. Pagar besi dan lampu jalan yang hilang saat perang dikembalikan ke bentuk aslinya. Pada tahun 2023 pemerintah pusat selesai memperbaikinya dan menyerahkannya kembali kepada Kota Chichibu.',
          '၁၉၈၅ ခုနှစ်မှာ တံတားသစ် ပြီးသွားတဲ့နောက် ချိချိဘု တံတားဟောင်းဟာ လမ်းလျှောက်သူတွေအတွက် တံတား ဖြစ်လာပါတယ်။ ၁၉၉၉ ခုနှစ်မှာ ဆိုက်တာမ ခရိုင်ရဲ့ ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာခဲ့ပါတယ်။ စစ်ပွဲအတွင်း ပျောက်သွားခဲ့တဲ့ သံလက်ရန်းနဲ့ လမ်းမီးတိုင်တွေကို မူလ ပုံစံအတိုင်း ပြန်လုပ်ထားပါတယ်။ ၂၀၂၃ ခုနှစ်မှာ အစိုးရက ပြုပြင်မှု ပြီးဆုံးပြီး ချိချိဘု မြို့ကို ပြန်အပ်ခဲ့ပါတယ်။'
        ),
        sources: ['chichibu-wiki-bridge', 'chichibu-pref-bridge', 'chichibu-mlit-repair']
      },
      {
        id: 'fudasho', title: '{秩父|ちちぶ}の{札所|ふだしょ}めぐり',
        text: T(
          '{秩父|ちちぶ}には、{観音様|かんのんさま}をまつる{札所|ふだしょ}が34か{所|しょ}あります。{西国|さいごく}の33か{所|しょ}、{坂東|ばんどう}の33か{所|しょ}と{合|あ}わせて「{百観音|ひゃくかんのん}」と{言|い}います。{旧秩父橋|きゅうちちぶばし}の{近|ちか}くには、{札所|ふだしょ}19{番|ばん}の{龍石寺|りゅうせきじ}と20{番|ばん}の{岩之上堂|いわのうえどう}があります。{龍石寺|りゅうせきじ}の{本堂|ほんどう}は、{川|かわ}が{削|けず}って{出|で}てきた{大|おお}きな{岩|いわ}の{上|うえ}に{建|た}っています。{岩之上堂|いわのうえどう}は{江戸時代|えどじだい}の{初|はじ}めのお{堂|どう}で、{地元|じもと}の{家族|かぞく}が{大切|たいせつ}に{守|まも}っています。',
          'Chichibu has 34 pilgrimage temples (fudasho) dedicated to Kannon. Together with the 33 temples of Saigoku and the 33 of Bando, they are called the "Hundred Kannon". Near the old Chichibu Bridge are Temple No. 19, Ryusekiji, and Temple No. 20, Iwanoue-do. Ryusekiji\'s main hall stands on a large rock that the river exposed by wearing the land away. Iwanoue-do is a hall from the early Edo period, carefully looked after by a local family.',
          '秩父有34处供奉观音的札所。与西国33处、坂东33处合称"百观音"。旧秩父桥附近有第19番札所龙石寺和第20番札所岩之上堂。龙石寺的正殿建在被河水冲刷而露出的巨大岩石上。岩之上堂是江户时代初期的佛堂，由当地的一户人家精心守护。',
          '지치부에는 관음보살을 모시는 순례 사찰(후다쇼)이 34곳 있습니다. 사이고쿠 33곳, 반도 33곳과 합쳐서 "백관음"이라고 합니다. 구 지치부 다리 근처에는 19번 류세키지와 20번 이와노우에도가 있습니다. 류세키지의 본당은 강이 깎아 내어 드러난 큰 바위 위에 서 있습니다. 이와노우에도는 에도 시대 초기의 불당으로, 지역의 한 가족이 소중히 지키고 있습니다.',
          'Chichibu có 34 chùa hành hương (fudasho) thờ Quan Âm. Cùng với 33 chùa ở Saigoku và 33 chùa ở Bando, chúng được gọi chung là "Bách Quan Âm" (100 Quan Âm). Gần cầu Chichibu cũ có chùa số 19 Ryusekiji và chùa số 20 Iwanoue-do. Chánh điện của Ryusekiji được xây trên một tảng đá lớn lộ ra do dòng sông bào mòn. Iwanoue-do là điện thờ từ đầu thời Edo, được một gia đình địa phương trân trọng gìn giữ.',
          'चिचिबुमा कान्नोन (करुणाकी बोधिसत्त्व) को पूजा गरिने ३४ वटा तीर्थ मन्दिर (फुदाशो) छन्। साइगोकुका ३३ र बान्दोका ३३ वटासँग मिलाएर यिनलाई "सय कान्नोन" भनिन्छ। पुरानो चिचिबु पुल नजिकै १९ नम्बरको र्युसेकिजी र २० नम्बरको इवानोउए-दो छन्। र्युसेकिजीको मुख्य भवन नदीले जमिन खियाएर बाहिर निस्केको ठूलो चट्टानमाथि बनेको छ। इवानोउए-दो एदो कालको सुरुको भवन हो, जसलाई स्थानीय एउटा परिवारले जतनसाथ हेरचाह गर्छ।',
          'Chichibu memiliki 34 kuil ziarah (fudasho) untuk Kannon. Bersama 33 kuil Saigoku dan 33 kuil Bando, semuanya disebut "Seratus Kannon". Di dekat Jembatan Chichibu lama ada Kuil No. 19 Ryusekiji dan Kuil No. 20 Iwanoue-do. Aula utama Ryusekiji berdiri di atas batu besar yang muncul karena tanahnya terkikis sungai. Iwanoue-do adalah aula dari awal zaman Edo yang dirawat dengan baik oleh sebuah keluarga setempat.',
          'ချိချိဘုမှာ ကွမ်ယင်ကို ကိုးကွယ်တဲ့ ဖူးမြော်ရာ ဘုရားကျောင်း (ဖူဒါရှို) ၃၄ ခု ရှိပါတယ်။ ဆိုင်ဂိုခုရဲ့ ၃၃ ခု၊ ဘန်ဒိုးရဲ့ ၃၃ ခုနဲ့ ပေါင်းပြီး "ကွမ်ယင် တစ်ရာ" လို့ ခေါ်ပါတယ်။ ချိချိဘု တံတားဟောင်းအနီးမှာ အမှတ် ၁၉ ရျူးဆဲကိဂျိနဲ့ အမှတ် ၂၀ အီဝနိုအုဲ-ဒိုး ရှိပါတယ်။ ရျူးဆဲကိဂျိရဲ့ ပင်မ ဘုရားဆောင်ဟာ မြစ်ရေ တိုက်စားလို့ ပေါ်လာတဲ့ ကျောက်တုံးကြီးပေါ်မှာ တည်ထားပါတယ်။ အီဝနိုအုဲ-ဒိုးဟာ အဲဒို ခေတ်အစောပိုင်းက ဘုရားဆောင်ဖြစ်ပြီး ဒေသခံ မိသားစုတစ်စုက ဂရုတစိုက် စောင့်ရှောက်ထားပါတယ်။'
        ),
        sources: ['chichibu-pref-fudasho']
      },
      {
        id: 'yomatsuri', title: '{武甲山|ぶこうさん}と{秩父夜祭|ちちぶよまつり}',
        text: T(
          '{旧秩父橋|きゅうちちぶばし}から{南|みなみ}に{約|やく}7.5キロのところに、{高|たか}さ1,304メートルの{武甲山|ぶこうさん}があります。{秩父|ちちぶ}の{町|まち}では、{毎年|まいとし}12{月|がつ}2{日|ふつか}と3{日|みっか}に、{秩父神社|ちちぶじんじゃ}のお{祭|まつ}り「{秩父夜祭|ちちぶよまつり}」があります。{大|おお}きな{屋台|やたい}と{笠鉾|かさぼこ}が{町|まち}を{進|すす}みます。このお{祭|まつ}りは、2016{年|ねん}にユネスコの{無形文化遺産|むけいぶんかいさん}になりました。',
          'About 7.5 km south of the old Chichibu Bridge stands Mt. Buko, 1,304 m high. Every year on December 2 and 3, the town holds the Chichibu Night Festival, the festival of Chichibu Shrine. Large festival floats (yatai and kasaboko) move through the town. In 2016 the festival was inscribed on UNESCO\'s Intangible Cultural Heritage list.',
          '在旧秩父桥以南约7.5公里处，有高1,304米的武甲山。秩父每年12月2日和3日举行秩父神社的祭礼"秩父夜祭"。巨大的屋台和笠鉾在街上行进。这个祭典在2016年被列入联合国教科文组织非物质文化遗产。',
          '구 지치부 다리에서 남쪽으로 약 7.5km 떨어진 곳에 높이 1,304m의 부코산이 있습니다. 지치부 마을에서는 매년 12월 2일과 3일에 지치부 신사의 축제 "지치부 요마쓰리"가 열립니다. 커다란 수레(야타이와 가사보코)가 마을을 지나갑니다. 이 축제는 2016년에 유네스코 무형문화유산이 되었습니다.',
          'Cách cầu Chichibu cũ khoảng 7,5 km về phía nam là núi Buko cao 1.304 m. Hằng năm vào ngày 2 và 3 tháng 12, thành phố tổ chức "Lễ hội đêm Chichibu", lễ hội của đền Chichibu. Những cỗ xe hoa lớn (yatai và kasaboko) diễu hành qua phố. Năm 2016, lễ hội này được UNESCO công nhận là Di sản văn hóa phi vật thể.',
          'पुरानो चिचिबु पुलबाट करिब ७.५ किलोमिटर दक्षिणमा १,३०४ मिटर अग्लो बुको पर्वत छ। चिचिबु सहरमा हरेक वर्ष डिसेम्बर २ र ३ गते चिचिबु तीर्थस्थल (जिन्जा) को उत्सव "चिचिबु रात्रि उत्सव" हुन्छ। ठूला सजाइएका रथ (याताइ र कासाबोको) सहरभरि घुम्छन्। यो उत्सव सन् २०१६ मा युनेस्कोको अमूर्त सांस्कृतिक सम्पदामा सूचीकृत भयो।',
          'Sekitar 7,5 km di selatan Jembatan Chichibu lama berdiri Gunung Buko setinggi 1.304 m. Setiap tahun pada 2 dan 3 Desember, kota ini mengadakan "Festival Malam Chichibu", festival Kuil Chichibu. Kereta hias besar (yatai dan kasaboko) berarak melewati kota. Pada tahun 2016 festival ini menjadi Warisan Budaya Takbenda UNESCO.',
          'ချိချိဘု တံတားဟောင်းကနေ တောင်ဘက် ကီလိုမီတာ ၇.၅ လောက်မှာ မီတာ ၁,၃၀၄ မြင့်တဲ့ ဘူကိုး တောင် ရှိပါတယ်။ ချိချိဘု မြို့မှာ နှစ်စဉ် ဒီဇင်ဘာ ၂ ရက်နဲ့ ၃ ရက်မှာ ချိချိဘု နတ်ကွန်း (ဂျင်ဂျာ) ရဲ့ ပွဲတော် "ချိချိဘု ညပွဲတော်" ကျင်းပပါတယ်။ ကြီးမားတဲ့ ပွဲတော်ယာဉ် (ယာတိုင်းနဲ့ ခါဆာဘိုကို) တွေ မြို့ထဲ လှည့်လည်ပါတယ်။ ဒီပွဲတော်ဟာ ၂၀၁၆ ခုနှစ်မှာ ယူနက်စကို ရုပ်ဝတ္ထုမဟုတ်သော ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာခဲ့ပါတယ်။'
        ),
        sources: ['chichibu-osm', 'chichibu-bunka-isan']
      },
      {
        id: 'river-safety', title: '{川|かわ}の{安全|あんぜん}',
        text: T(
          '{荒川|あらかわ}など{秩父|ちちぶ}の{川|かわ}では、{水|みず}の{事故|じこ}がたくさん{起|お}きています。{浅|あさ}く{見|み}える{所|ところ}でも、{人|ひと}が{亡|な}くなった{事故|じこ}があります。{雨|あめ}で{水|みず}が{増|ふ}えているときは、{川|かわ}に{入|はい}ってはいけません。{水|みず}が{増|ふ}えそうなときや{警報|けいほう}が{出|で}たときは、すぐに{川|かわ}から{離|はな}れましょう。{川|かわ}で{遊|あそ}ぶときは、ライフジャケットを{着|き}ます。',
          'Many water accidents happen in the rivers of Chichibu, such as the Arakawa. People have died even in places that look shallow. When the water has risen because of rain, do not go into the river. If the water looks like it is rising or a warning is issued, leave the river right away. When playing in a river, wear a life jacket.',
          '荒川等秩父的河流经常发生溺水事故。即使在看起来很浅的地方，也发生过有人死亡的事故。下雨后河水上涨时，不能下河。河水好像要上涨或发布警报时，请马上离开河边。在河里玩耍时要穿救生衣。',
          '아라카와강 등 지치부의 강에서는 물놀이 사고가 많이 일어나고 있습니다. 얕아 보이는 곳에서도 사람이 목숨을 잃은 사고가 있습니다. 비로 물이 불어 있을 때는 강에 들어가면 안 됩니다. 물이 불어날 것 같을 때나 경보가 나왔을 때는 바로 강에서 떨어집시다. 강에서 놀 때는 구명조끼를 입습니다.',
          'Ở các con sông của Chichibu như sông Arakawa đã xảy ra nhiều tai nạn đuối nước. Ngay cả ở những chỗ trông có vẻ nông cũng từng có người tử vong. Khi nước sông dâng do mưa, không được xuống sông. Khi thấy nước có vẻ sắp dâng hoặc có cảnh báo, hãy rời khỏi sông ngay. Khi chơi ở sông, hãy mặc áo phao.',
          'अराकावा लगायत चिचिबुका नदीहरूमा धेरै डुबान दुर्घटना हुने गरेका छन्। कम गहिरो देखिने ठाउँमा पनि मानिसको मृत्यु भएका घटना छन्। वर्षाले पानी बढेको बेला नदीमा पस्नु हुँदैन। पानी बढ्ला जस्तो लागे वा चेतावनी जारी भए तुरुन्तै नदीबाट टाढा जानुहोस्। नदीमा खेल्दा लाइफ ज्याकेट लगाउनुहोस्।',
          'Di sungai-sungai Chichibu seperti Sungai Arakawa, sering terjadi kecelakaan air. Bahkan di tempat yang terlihat dangkal pun pernah ada orang yang meninggal. Saat air naik karena hujan, jangan masuk ke sungai. Jika air tampak akan naik atau ada peringatan, segera menjauh dari sungai. Saat bermain di sungai, pakailah pelampung (jaket pelampung).',
          'အာရာကာဝါ အပါအဝင် ချိချိဘုရဲ့ မြစ်တွေမှာ ရေနစ် မတော်တဆမှုတွေ အများကြီး ဖြစ်ပါတယ်။ ရေတိမ်ပုံရတဲ့ နေရာမှာတောင် လူသေဆုံးခဲ့တဲ့ မတော်တဆမှုတွေ ရှိပါတယ်။ မိုးကြောင့် ရေတက်နေတဲ့အခါ မြစ်ထဲ မဆင်းရပါ။ ရေတက်လာမယ့် ပုံပေါ်ရင် ဒါမှမဟုတ် သတိပေးချက် ထုတ်ပြန်ရင် မြစ်နားကနေ ချက်ချင်း ခွာပါ။ မြစ်မှာ ကစားတဲ့အခါ အသက်ကယ်အင်္ကျီ ဝတ်ပါ။'
        ),
        sources: ['chichibu-pref-suinan']
      },
      {
        id: 'seichi', title: '「{聖地巡礼|せいちじゅんれい}」とマナー',
        text: T(
          '{埼玉県|さいたまけん}のページによると、{新|あたら}しい{秩父橋|ちちぶばし}の{西|にし}の{岸|きし}の{下|した}にある{階段|かいだん}が、アニメ{映画|えいが}のポスターに{出|で}てきました。{秩父市|ちちぶし}は「ファンと{市民|しみん}と{作|つく}った{会社|かいしゃ}の3つで{聖地|せいち}を{続|つづ}けていく」と{話|はな}しています。{橋|はし}のまわりには{駐車場|ちゅうしゃじょう}もトイレもありません。{町|まち}の{人|ひと}の{生活|せいかつ}を{大切|たいせつ}にして{歩|ある}きましょう。',
          'According to a Saitama Prefecture page, the stairs under the west bank end of the new Chichibu Bridge appeared on the poster of an anime film. Chichibu City says it wants to keep the place going as a "seichi" through a triangle of fans, residents and the production company. There is no parking lot or toilet around the bridges. Walk with respect for the daily lives of local people.',
          '根据埼玉县的网页，新秩父桥西岸下方的楼梯曾出现在动画电影的海报上。秩父市表示，要靠"粉丝、市民和制作公司"三方一起把圣地延续下去。桥的周围没有停车场，也没有厕所。请尊重当地居民的生活，文明参观。',
          '사이타마현의 페이지에 따르면, 새 지치부 다리 서쪽 기슭 아래에 있는 계단이 애니메이션 영화 포스터에 나왔습니다. 지치부시는 "팬과 시민과 제작사, 이 셋이 함께 성지를 이어 가겠다"고 말합니다. 다리 주변에는 주차장도 화장실도 없습니다. 마을 사람들의 생활을 소중히 여기며 걸어요.',
          'Theo trang của tỉnh Saitama, cầu thang ở bên dưới phía bờ tây của cầu Chichibu mới đã xuất hiện trên áp phích của một bộ phim anime. Thành phố Chichibu cho biết muốn duy trì "thánh địa" nhờ sự gắn kết của ba bên: người hâm mộ, người dân và công ty sản xuất. Quanh cầu không có bãi đỗ xe cũng không có nhà vệ sinh. Hãy tôn trọng cuộc sống của người dân địa phương khi đi dạo.',
          'साइतामा प्रिफेक्चरको पृष्ठअनुसार, नयाँ चिचिबु पुलको पश्चिम किनारमुनि रहेको भर्‍याङ एउटा एनिमे फिल्मको पोस्टरमा देखिएको थियो। चिचिबु सहरले "फ्यान, सहरवासी र निर्माण कम्पनी गरी तीनै पक्ष मिलेर यो तीर्थस्थललाई निरन्तरता दिने" बताएको छ। पुल वरिपरि पार्किङ पनि छैन, शौचालय पनि छैन। स्थानीय मानिसको दैनिक जीवनको सम्मान गर्दै घुम्नुहोस्।',
          'Menurut halaman Prefektur Saitama, tangga di bawah sisi tepi barat Jembatan Chichibu baru muncul di poster sebuah film anime. Kota Chichibu menyatakan ingin menjaga "seichi" ini bersama tiga pihak: penggemar, warga, dan perusahaan pembuatnya. Di sekitar jembatan tidak ada tempat parkir maupun toilet. Berjalan-jalanlah dengan menghormati kehidupan warga setempat.',
          'ဆိုက်တာမ ခရိုင်ရဲ့ စာမျက်နှာအရ ချိချိဘု တံတားသစ်ရဲ့ အနောက်ဘက်ကမ်း အောက်က လှေကားဟာ အန်နီမေး ရုပ်ရှင်တစ်ကားရဲ့ ပိုစတာမှာ ပါခဲ့ပါတယ်။ ချိချိဘု မြို့က "ပရိသတ်၊ မြို့သူမြို့သားနဲ့ ထုတ်လုပ်တဲ့ ကုမ္ပဏီ သုံးဖက်ပေါင်းပြီး ဒီနေရာကို ဆက်ထိန်းသိမ်းသွားမယ်" လို့ ပြောထားပါတယ်။ တံတားပတ်ဝန်းကျင်မှာ ကားပါကင်လည်း မရှိ၊ အိမ်သာလည်း မရှိပါဘူး။ ဒေသခံတွေရဲ့ နေ့စဉ်ဘဝကို လေးစားပြီး လမ်းလျှောက်ပါ။'
        ),
        sources: ['chichibu-pref-bridge', 'chichibu-pref-seichi']
      }
    ],

    vocab: [
      { id: 'hashi', jp: '{橋|はし}', jlpt: 'N5', meaning: M('bridge', '桥', '다리', 'cây cầu', 'पुल', 'jembatan', 'တံတား') },
      { id: 'kawa', jp: '{川|かわ}', jlpt: 'N5', meaning: M('river', '河', '강', 'con sông', 'नदी', 'sungai', 'မြစ်') },
      { id: 'kawara', jp: '{河原|かわら}', jlpt: '-', meaning: M('riverbank, dry riverbed', '河滩', '강가, 강변', 'bãi sông', 'नदी किनारको बगर', 'tepi sungai berbatu', 'မြစ်ကမ်းသောင်ပြင်') },
      { id: 'kaidan', jp: '{階段|かいだん}', jlpt: 'N5', meaning: M('stairs', '楼梯', '계단', 'cầu thang', 'भर्‍याङ', 'tangga', 'လှေကား') },
      { id: 'aruku', jp: '{歩|ある}く', jlpt: 'N5', meaning: M('to walk', '走路，步行', '걷다', 'đi bộ', 'हिँड्नु', 'berjalan kaki', 'လမ်းလျှောက်သည်') },
      { id: 'otera', jp: 'お{寺|てら}', jlpt: 'N4', meaning: M('Buddhist temple', '寺院', '절', 'chùa', 'बौद्ध मन्दिर', 'kuil Buddha', 'ဘုရားကျောင်း') },
      { id: 'iwa', jp: '{岩|いわ}', jlpt: '-', meaning: M('rock, boulder', '岩石', '바위', 'tảng đá', 'चट्टान', 'batu besar', 'ကျောက်တုံး') },
      { id: 'furui', jp: '{古|ふる}い', jlpt: 'N5', meaning: M('old', '旧的，古老的', '오래되다, 낡다', 'cũ, cổ', 'पुरानो', 'tua, lama', 'ဟောင်းသော') },
      { id: 'tateru', jp: '{建|た}てる', jlpt: 'N4', meaning: M('to build', '建造', '짓다, 세우다', 'xây dựng', 'बनाउनु (भवन)', 'membangun', 'ဆောက်သည်') },
      { id: 'yama', jp: '{山|やま}', jlpt: 'N5', meaning: M('mountain', '山', '산', 'núi', 'पहाड', 'gunung', 'တောင်') },
      { id: 'omatsuri', jp: 'お{祭|まつ}り', jlpt: 'N4', meaning: M('festival', '祭典，节日', '축제', 'lễ hội', 'उत्सव, जात्रा', 'festival', 'ပွဲတော်') },
      { id: 'fueru', jp: '{増|ふ}える', jlpt: '-', meaning: M('to increase, to rise (water)', '增加，（水）上涨', '늘다, (물이) 불어나다', 'tăng lên, (nước) dâng lên', 'बढ्नु (पानी)', 'bertambah, (air) naik', 'တိုးလာသည်၊ (ရေ) တက်သည်') },
      { id: 'abunai', jp: '{危|あぶ}ない', jlpt: 'N4', meaning: M('dangerous', '危险', '위험하다', 'nguy hiểm', 'खतरनाक', 'berbahaya', 'အန္တရာယ်ရှိသော') },
      { id: 'kannon', jp: '{観音|かんのん}', jlpt: '-', meaning: M('Kannon (Buddhist deity of mercy)', '观音', '관음(관세음보살)', 'Quan Âm', 'कान्नोन (करुणाकी बोधिसत्त्व)', 'Kannon (Dewi Welas Asih)', 'ကွမ်ယင်') },
      { id: 'chushajo', jp: '{駐車場|ちゅうしゃじょう}', jlpt: 'N4', meaning: M('parking lot', '停车场', '주차장', 'bãi đỗ xe', 'पार्किङ स्थल', 'tempat parkir', 'ကားပါကင်') }
    ],

    conversations: [
      {
        id: 'cb-bridge', place: 'chichibu-bridge', checkpoint: 'old-bridge', icon: '🌉',
        title: 'この{橋|はし}はいつできましたか',
        subtitle: M('When was this bridge built?', '这座桥是什么时候建成的？', '이 다리는 언제 생겼어요?', 'Cây cầu này được xây khi nào?', 'यो पुल कहिले बनेको हो?', 'Kapan jembatan ini dibangun?', 'ဒီတံတား ဘယ်တုန်းက ဆောက်ခဲ့တာလဲ။'),
        partner: '{橋|はし}の{上|うえ}にいる{人|ひと}',
        steps: [
          {
            situation: '{古|ふる}いコンクリートの{橋|はし}の{上|うえ}にいます。いつできた{橋|はし}か{知|し}りたいです。{近|ちか}くを{歩|ある}いている{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、この{橋|はし}はいつできましたか。', ok: true, hint: '「いつ」で{時|とき}を{聞|き}きます。' },
              { text: 'この{橋|はし}はどこですか。', hint: '{橋|はし}の{上|うえ}にいます。{場所|ばしょ}ではなく、{時|とき}を{聞|き}きましょう。' },
              { text: 'この{橋|はし}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' }
            ]
          },
          {
            line: '1931{年|ねん}にできたそうですよ。{今|いま}は{歩|ある}く{人|ひと}のための{橋|はし}なので、{車|くるま}は{通|とお}れません。', en: 'I hear it was built in 1931. Now it is a bridge for people on foot, so cars cannot cross it.',
            zh: '听说是1931年建成的。现在是供行人走的桥，所以汽车不能通过。', ko: '1931년에 생겼대요. 지금은 걷는 사람을 위한 다리라서 차는 지나갈 수 없어요.', vi: 'Nghe nói cầu được xây năm 1931. Bây giờ là cầu cho người đi bộ nên ô tô không đi qua được.',
            ne: 'सन् १९३१ मा बनेको हो रे। अहिले यो पैदल हिँड्नेहरूको पुल भएकाले गाडी जान सक्दैनन्।', id: 'Katanya dibangun tahun 1931. Sekarang ini jembatan untuk pejalan kaki, jadi mobil tidak bisa lewat.', my: '၁၉၃၁ ခုနှစ်က ဆောက်ခဲ့တာလို့ ကြားတယ်။ အခုတော့ လမ်းလျှောက်သူတွေအတွက် တံတားမို့ ကားတွေ ဖြတ်လို့ မရပါဘူး။',
            choices: [
              { text: 'そうですか。じゃあ、ゆっくり{歩|ある}いて{渡|わた}ります。', ok: true },
              { text: 'じゃあ、{車|くるま}で{渡|わた}ります。', hint: '{車|くるま}は{通|とお}れません。' },
              { text: '1931{年|ねん}はどこですか。', hint: '「{年|ねん}」は{時|とき}です。{答|こた}えを{聞|き}いたら、お{礼|れい}や{次|つぎ}にすることを{言|い}いましょう。' }
            ]
          }
        ]
      },
      {
        id: 'cb-riverbed', place: 'chichibu-bridge', checkpoint: 'riverbed', icon: '🏞️',
        title: '{河原|かわら}へはどうやって{行|い}きますか',
        subtitle: M('How do I get to the riverbank?', '怎么去河滩？', '강가에는 어떻게 가요?', 'Làm sao để xuống bãi sông?', 'नदी किनारसम्म कसरी जाने?', 'Bagaimana cara ke tepi sungai?', 'မြစ်ကမ်းသောင်ပြင်ကို ဘယ်လို သွားရမလဲ။'),
        partner: '{近|ちか}くの{人|ひと}',
        steps: [
          {
            situation: '{河原|かわら}から3つの{橋|はし}を{見|み}たいです。{行|い}き{方|かた}がわかりません。{近|ちか}くの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、{河原|かわら}へはどうやって{行|い}きますか。', ok: true, hint: '「どうやって{行|い}きますか」で{行|い}き{方|かた}を{聞|き}きます。' },
              { text: '{河原|かわら}はいつですか。', hint: '「いつ」は{時|とき}を{聞|き}く{言葉|ことば}です。' },
              { text: '{河原|かわら}で{泳|およ}ぎます。', hint: '{行|い}き{方|かた}を{聞|き}きましょう。{川|かわ}で{泳|およ}ぐのは{危|あぶ}ないです。' }
            ]
          },
          {
            line: '{新|あたら}しい{橋|はし}の{下|した}に{階段|かいだん}がありますよ。でも、きのう{雨|あめ}が{降|ふ}ったので、{川|かわ}には{入|はい}らないほうがいいですよ。', en: 'There are stairs under the new bridge. But it rained yesterday, so you had better not go into the river.',
            zh: '新桥下面有楼梯。不过昨天下过雨，最好不要下河。', ko: '새 다리 아래에 계단이 있어요. 그런데 어제 비가 와서 강에는 들어가지 않는 게 좋아요.', vi: 'Có cầu thang ở dưới cầu mới đấy. Nhưng hôm qua trời mưa nên tốt nhất là đừng xuống sông nhé.',
            ne: 'नयाँ पुलमुनि भर्‍याङ छ नि। तर हिजो पानी परेकाले नदीमा नपस्नु नै राम्रो।', id: 'Ada tangga di bawah jembatan baru. Tapi kemarin hujan, jadi sebaiknya jangan masuk ke sungai.', my: 'တံတားသစ်အောက်မှာ လှေကား ရှိပါတယ်။ ဒါပေမဲ့ မနေ့က မိုးရွာထားလို့ မြစ်ထဲ မဆင်းတာ ကောင်းပါတယ်။',
            choices: [
              { text: 'わかりました。{川|かわ}には{入|はい}らないで、{見|み}るだけにします。', ok: true },
              { text: 'じゃあ、{川|かわ}で{泳|およ}ぎます。', hint: '{雨|あめ}のあとは{水|みず}が{増|ふ}えます。{川|かわ}に{入|はい}らないほうがいいです。' },
              { text: '{階段|かいだん}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。お{礼|れい}と、どうするかを{言|い}いましょう。' }
            ]
          }
        ]
      },
      {
        id: 'cb-temple', place: 'chichibu-bridge', checkpoint: 'ryusekiji', icon: '🙏',
        title: 'お{参|まい}りしたいんですが',
        subtitle: M('I would like to visit the temple...', '我想参拜一下……', '참배하고 싶은데요', 'Tôi muốn vào lễ chùa…', 'म मन्दिरमा दर्शन गर्न चाहन्छु…', 'Saya ingin berdoa di kuil…', 'ဘုရားဖူးချင်လို့ပါ…'),
        partner: 'お{寺|てら}の{近|ちか}くの{人|ひと}',
        steps: [
          {
            situation: '{龍石寺|りゅうせきじ}の{近|ちか}くに{来|き}ました。{本堂|ほんどう}でお{参|まい}りしたいです。{近|ちか}くの{人|ひと}に{聞|き}きます。',
            choices: [
              { text: 'すみません、{本堂|ほんどう}でお{参|まい}りしたいんですが、どこから{入|はい}ればいいですか。', ok: true, hint: '「〜たいんですが」と{言|い}ってから{質問|しつもん}すると、ていねいです。' },
              { text: '{本堂|ほんどう}に{入|はい}ります。', hint: '{聞|き}く{言葉|ことば}にしましょう。' },
              { text: '{本堂|ほんどう}はいつですか。', hint: '「いつ」ではなく、どこから{入|はい}ればいいかを{聞|き}きましょう。' }
            ]
          },
          {
            line: 'この{参道|さんどう}をまっすぐ{行|い}ってください。{六地蔵|ろくじぞう}が{並|なら}んでいますよ。{本堂|ほんどう}は{大|おお}きな{岩|いわ}の{上|うえ}に{建|た}っています。', en: 'Go straight along this approach path. Six Jizo statues stand in a row. The main hall stands on a big rock.',
            zh: '沿着这条参道一直走。路边排列着六尊地藏。正殿建在一块大岩石上。', ko: '이 참배길을 쭉 가세요. 여섯 지장보살상이 늘어서 있어요. 본당은 큰 바위 위에 서 있어요.', vi: 'Hãy đi thẳng theo lối vào này. Có sáu tượng Jizo xếp hàng đấy. Chánh điện được xây trên một tảng đá lớn.',
            ne: 'यो बाटो सीधा जानुहोस्। छवटा जिजो मूर्ति लहरै छन्। मुख्य भवन ठूलो चट्टानमाथि बनेको छ।', id: 'Silakan jalan lurus lewat jalan masuk ini. Ada enam patung Jizo berjajar. Aula utamanya berdiri di atas batu besar.', my: 'ဒီဝင်လမ်းအတိုင်း တည့်တည့် သွားပါ။ ဂျိဇို ရုပ်တု ၆ ဆူ တန်းစီ ရှိပါတယ်။ ပင်မ ဘုရားဆောင်က ကျောက်တုံးကြီးပေါ်မှာ ဆောက်ထားတာပါ။',
            choices: [
              { text: 'ありがとうございます。{静|しず}かにお{参|まい}りします。', ok: true },
              { text: '{岩|いわ}に{登|のぼ}って{写真|しゃしん}を{撮|と}ります。', hint: 'お{寺|てら}はお{参|まい}りする{場所|ばしょ}です。{静|しず}かにしましょう。' },
              { text: 'まっすぐはどこですか。', hint: '「まっすぐ」は{道|みち}の{進|すす}み{方|かた}です。お{礼|れい}を{言|い}いましょう。' }
            ]
          }
        ]
      }
    ],

    quiz: [
      {
        id: 'cb-q1', q: '「橋」の{読|よ}み{方|かた}はどれですか。',
        choices: ['はし', 'かわ', 'みち'], answer: 0,
        explain: T('「{橋|はし}」と{読|よ}みます。{川|かわ}などの{上|うえ}を{渡|わた}るための{道|みち}です。', 'It is read "hashi" (bridge): a way built to cross over a river and so on.', '读作"はし"（桥），是为了跨过河流等而建的通道。', '"はし"(다리)라고 읽습니다. 강 등의 위를 건너기 위한 길입니다.', 'Đọc là "hashi" (cầu), con đường để đi qua sông, v.v.', '"हाशि" (पुल) पढिन्छ। नदी आदि पार गर्न बनाइएको बाटो हो।', 'Dibaca "hashi" (jembatan): jalan untuk menyeberangi sungai dan sebagainya.', '"ဟာရှိ" (တံတား) လို့ ဖတ်ပါတယ်။ မြစ်စသည်တို့ကို ဖြတ်ကူးဖို့ လမ်းပါ။')
      },
      {
        id: 'cb-q2', q: '{旧秩父橋|きゅうちちぶばし}ができたのは{何年|なんねん}ですか。',
        choices: ['1885{年|ねん}', '1931{年|ねん}', '1985{年|ねん}'], answer: 1,
        explain: T('{旧秩父橋|きゅうちちぶばし}は1931{年|ねん}にできました。1885{年|ねん}は1{番目|ばんめ}の{橋|はし}、1985{年|ねん}は{新|あたら}しい{秩父橋|ちちぶばし}です。', 'The old Chichibu Bridge was built in 1931. 1885 is the first bridge, and 1985 is the new Chichibu Bridge.', '旧秩父桥建于1931年。1885年是第一代桥，1985年是新秩父桥。', '구 지치부 다리는 1931년에 생겼습니다. 1885년은 첫 번째 다리, 1985년은 새 지치부 다리입니다.', 'Cầu Chichibu cũ được xây năm 1931. Năm 1885 là cây cầu đầu tiên, năm 1985 là cầu Chichibu mới.', 'पुरानो चिचिबु पुल सन् १९३१ मा बनेको हो। १८८५ पहिलो पुल हो, १९८५ नयाँ चिचिबु पुल हो।', 'Jembatan Chichibu lama dibangun tahun 1931. Tahun 1885 adalah jembatan pertama, dan 1985 Jembatan Chichibu baru.', 'ချိချိဘု တံတားဟောင်းကို ၁၉၃၁ ခုနှစ်က ဆောက်ခဲ့ပါတယ်။ ၁၈၈၅ က ပထမ တံတား၊ ၁၉၈၅ က တံတားသစ်ပါ။')
      },
      {
        id: 'cb-q3', q: '「河原」の{読|よ}み{方|かた}はどれですか。',
        choices: ['かわら', 'かわはら', 'かはら'], answer: 0,
        explain: T('「{河原|かわら}」と{読|よ}みます。{川|かわ}のそばの、{石|いし}や{砂|すな}のある{所|ところ}です。', 'It is read "kawara": the stony or sandy ground beside a river.', '读作"かわら"，指河边有石头和沙子的地方。', '"かわら"라고 읽습니다. 강 옆의 돌이나 모래가 있는 곳입니다.', 'Đọc là "kawara": bãi đá, cát ở bên sông.', '"कावारा" पढिन्छ। नदीछेउको ढुङ्गा र बालुवा भएको ठाउँ (बगर) हो।', 'Dibaca "kawara": tanah berbatu atau berpasir di tepi sungai.', '"ခါဝါရ" လို့ ဖတ်ပါတယ်။ မြစ်ဘေးက ကျောက်စရစ်နဲ့ သဲ ရှိတဲ့ နေရာပါ။')
      },
      {
        id: 'cb-q4', q: '{雨|あめ}のあと、{川|かわ}の{水|みず}が{増|ふ}えています。どうしますか。',
        choices: ['{川|かわ}に{入|はい}って{遊|あそ}ぶ', '{川|かわ}に{入|はい}らないで、{離|はな}れる', '{浅|あさ}い{所|ところ}なら{入|はい}る'], answer: 1,
        explain: T('{水|みず}が{増|ふ}えているときは{川|かわ}に{入|はい}りません。{浅|あさ}く{見|み}える{所|ところ}でも{事故|じこ}が{起|お}きています。', 'When the water has risen, do not go into the river. Accidents happen even in places that look shallow.', '河水上涨时不要下河。即使看起来很浅的地方也发生过事故。', '물이 불어 있을 때는 강에 들어가지 않습니다. 얕아 보이는 곳에서도 사고가 일어납니다.', 'Khi nước dâng thì không xuống sông. Ngay cả chỗ trông có vẻ nông cũng đã xảy ra tai nạn.', 'पानी बढेको बेला नदीमा नपस्नुहोस्। कम गहिरो देखिने ठाउँमा पनि दुर्घटना भएका छन्।', 'Saat air naik, jangan masuk ke sungai. Kecelakaan terjadi bahkan di tempat yang tampak dangkal.', 'ရေတက်နေတဲ့အခါ မြစ်ထဲ မဆင်းပါနဲ့။ ရေတိမ်ပုံရတဲ့ နေရာမှာတောင် မတော်တဆမှု ဖြစ်ခဲ့ပါတယ်။')
      },
      {
        id: 'cb-q5', q: '{武甲山|ぶこうさん}の{高|たか}さはどれですか。',
        choices: ['1,304メートル', '3,776メートル', '634メートル'], answer: 0,
        explain: T('{武甲山|ぶこうさん}は1,304メートルです。3,776メートルは{富士山|ふじさん}の{高|たか}さです。', 'Mt. Buko is 1,304 m high. 3,776 m is the height of Mt. Fuji.', '武甲山高1,304米。3,776米是富士山的高度。', '부코산은 1,304m입니다. 3,776m는 후지산의 높이입니다.', 'Núi Buko cao 1.304 m. 3.776 m là độ cao của núi Phú Sĩ.', 'बुको पर्वत १,३०४ मिटर अग्लो छ। ३,७७६ मिटर फुजी पर्वतको उचाइ हो।', 'Gunung Buko tingginya 1.304 m. 3.776 m adalah tinggi Gunung Fuji.', 'ဘူကိုး တောင်က မီတာ ၁,၃၀၄ မြင့်ပါတယ်။ မီတာ ၃,၇၇၆ က ဖူဂျီ တောင်ရဲ့ အမြင့်ပါ။')
      },
      {
        id: 'cb-q6', q: '{秩父|ちちぶ}の{札所|ふだしょ}は{何|なん}か{所|しょ}ありますか。',
        choices: ['33か{所|しょ}', '34か{所|しょ}', '100か{所|しょ}'], answer: 1,
        explain: T('{秩父|ちちぶ}の{札所|ふだしょ}は34か{所|しょ}です。{西国|さいごく}33か{所|しょ}、{坂東|ばんどう}33か{所|しょ}と{合|あ}わせると100になります。', 'Chichibu has 34 pilgrimage temples. Together with the 33 of Saigoku and the 33 of Bando, they make 100.', '秩父的札所有34处。加上西国33处和坂东33处，一共100处。', '지치부의 순례 사찰은 34곳입니다. 사이고쿠 33곳, 반도 33곳과 합치면 100이 됩니다.', 'Chichibu có 34 chùa hành hương. Cộng với 33 chùa Saigoku và 33 chùa Bando là đủ 100.', 'चिचिबुमा ३४ वटा तीर्थ मन्दिर छन्। साइगोकुका ३३ र बान्दोका ३३ जोड्दा १०० हुन्छन्।', 'Chichibu memiliki 34 kuil ziarah. Ditambah 33 kuil Saigoku dan 33 kuil Bando, jumlahnya menjadi 100.', 'ချိချိဘုမှာ ဖူးမြော်ရာ ဘုရားကျောင်း ၃၄ ခု ရှိပါတယ်။ ဆိုင်ဂိုခု ၃၃ ခု၊ ဘန်ဒိုး ၃၃ ခုနဲ့ ပေါင်းရင် ၁၀၀ ဖြစ်ပါတယ်။')
      },
      {
        id: 'cb-q7', q: '「{秩父夜祭|ちちぶよまつり}」は{毎年|まいとし}いつですか。',
        choices: ['12{月|がつ}2{日|ふつか}と3{日|みっか}', '8{月|がつ}15{日|にち}', '1{月|がつ}1{日|ついたち}'], answer: 0,
        explain: T('{毎年|まいとし}12{月|がつ}2{日|ふつか}と3{日|みっか}です。2016{年|ねん}にユネスコの{無形文化遺産|むけいぶんかいさん}になりました。', 'It is held every year on December 2 and 3. In 2016 it became UNESCO Intangible Cultural Heritage.', '每年12月2日和3日举行。2016年被列入联合国教科文组织非物质文化遗产。', '매년 12월 2일과 3일입니다. 2016년에 유네스코 무형문화유산이 되었습니다.', 'Hằng năm vào ngày 2 và 3 tháng 12. Năm 2016 lễ hội trở thành Di sản văn hóa phi vật thể của UNESCO.', 'हरेक वर्ष डिसेम्बर २ र ३ गते हुन्छ। सन् २०१६ मा युनेस्कोको अमूर्त सांस्कृतिक सम्पदा बन्यो।', 'Setiap tahun pada 2 dan 3 Desember. Pada tahun 2016 festival ini menjadi Warisan Budaya Takbenda UNESCO.', 'နှစ်စဉ် ဒီဇင်ဘာ ၂ ရက်နဲ့ ၃ ရက်ပါ။ ၂၀၁၆ ခုနှစ်မှာ ယူနက်စကို ရုပ်ဝတ္ထုမဟုတ်သော ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်လာခဲ့ပါတယ်။')
      },
      {
        id: 'cb-q8', q: '{岩之上堂|いわのうえどう}は、どんな{建物|たてもの}だと{言|い}われていますか。',
        choices: ['{秩父|ちちぶ}の{札所|ふだしょ}でいちばん{古|ふる}い{建物|たてもの}', '{秩父|ちちぶ}でいちばん{新|あたら}しい{建物|たてもの}', '{日本|にほん}でいちばん{高|たか}い{建物|たてもの}'], answer: 0,
        explain: T('{江戸時代|えどじだい}の{初|はじ}めに{建|た}てられ、{秩父|ちちぶ}の{札所|ふだしょ}でいちばん{古|ふる}い{建物|たてもの}だと{言|い}われています。', 'It was built in the early Edo period and is said to be the oldest building among the Chichibu pilgrimage temples.', '建于江户时代初期，据说是秩父札所中最古老的建筑。', '에도 시대 초기에 지어졌으며, 지치부 순례 사찰 중 가장 오래된 건물이라고 합니다.', 'Được xây vào đầu thời Edo, được cho là công trình cổ nhất trong các chùa hành hương Chichibu.', 'एदो कालको सुरुमा बनेको यो भवनलाई चिचिबुका तीर्थ मन्दिरहरूमध्ये सबैभन्दा पुरानो भनिन्छ।', 'Dibangun pada awal zaman Edo dan disebut sebagai bangunan tertua di antara kuil ziarah Chichibu.', 'အဲဒို ခေတ်အစောပိုင်းမှာ ဆောက်ခဲ့ပြီး ချိချိဘုရဲ့ ဖူးမြော်ရာ ဘုရားကျောင်းတွေထဲမှာ အဟောင်းဆုံး အဆောက်အဦလို့ ဆိုကြပါတယ်။')
      }
    ],

    missions: [
      {
        id: 'cb-m1', order: 1, checkpoint: 'old-bridge', type: 'conversation', ref: 'cb-bridge',
        title: '{橋|はし}のことを{聞|き}こう',
        goal: T('「いつできましたか」を{使|つか}って、{旧秩父橋|きゅうちちぶばし}がいつできたか{聞|き}こう。', 'Ask when the old Chichibu Bridge was built using "itsu dekimashita ka."', '用"いつできましたか"询问旧秩父桥是什么时候建成的。', '"いつできましたか"를 써서 구 지치부 다리가 언제 생겼는지 물어보세요.', 'Dùng "itsu dekimashita ka" để hỏi cầu Chichibu cũ được xây khi nào.', '"इत्सु देकिमाशिता का" प्रयोग गरेर पुरानो चिचिबु पुल कहिले बनेको हो सोध्नुहोस्।', 'Tanyakan kapan Jembatan Chichibu lama dibangun dengan "itsu dekimashita ka".', '"အိစု ဒဲခိမာရှိတ ခ" ကို သုံးပြီး ချိချိဘု တံတားဟောင်း ဘယ်တုန်းက ဆောက်လဲ မေးကြည့်ပါ။')
      },
      {
        id: 'cb-m2', order: 2, checkpoint: 'buko-view', type: 'quiz', ref: 'cb-q5',
        title: '{武甲山|ぶこうさん}を{見|み}よう',
        goal: T('{南|みなみ}に{見|み}える{武甲山|ぶこうさん}の{高|たか}さを、クイズで{答|こた}えよう。', 'Answer in a quiz how high Mt. Buko, seen to the south, is.', '通过测验回答南边看到的武甲山有多高。', '남쪽에 보이는 부코산의 높이를 퀴즈로 답해 보세요.', 'Trả lời qua câu đố: núi Buko nhìn thấy ở phía nam cao bao nhiêu.', 'दक्षिणतिर देखिने बुको पर्वतको उचाइ प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Jawab di kuis: berapa tinggi Gunung Buko yang terlihat di selatan.', 'တောင်ဘက်မှာ မြင်ရတဲ့ ဘူကိုး တောင်ရဲ့ အမြင့်ကို ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'cb-m3', order: 3, checkpoint: 'riverbed', type: 'conversation', ref: 'cb-riverbed',
        title: '{河原|かわら}への{行|い}き{方|かた}を{聞|き}こう',
        goal: T('「どうやって{行|い}きますか」を{使|つか}って、{河原|かわら}への{行|い}き{方|かた}を{聞|き}こう。', 'Ask the way to the riverbank using "dou yatte ikimasu ka."', '用"どうやって行きますか"询问去河滩的路。', '"どうやって行きますか"를 써서 강가로 가는 길을 물어보세요.', 'Dùng "dou yatte ikimasu ka" để hỏi đường xuống bãi sông.', '"दो यात्ते इकिमासु का" प्रयोग गरेर नदी किनार जाने बाटो सोध्नुहोस्।', 'Tanyakan jalan ke tepi sungai dengan "dou yatte ikimasu ka".', '"ဒိုး ယတ်တဲ အိခိမာစု ခ" ကို သုံးပြီး မြစ်ကမ်းသောင်ပြင် သွားတဲ့ လမ်းကို မေးကြည့်ပါ။')
      },
      {
        id: 'cb-m4', order: 4, checkpoint: 'riverbed', type: 'culture', ref: 'river-safety',
        title: '{川|かわ}の{安全|あんぜん}',
        goal: T('{雨|あめ}のあとや{水|みず}が{増|ふ}えたときにどうするか{読|よ}もう。', 'Read what to do after rain or when the river rises.', '阅读下雨后或河水上涨时应该怎么做。', '비가 온 뒤나 물이 불어났을 때 어떻게 하는지 읽어 보세요.', 'Đọc xem phải làm gì sau khi mưa hoặc khi nước sông dâng.', 'वर्षापछि वा पानी बढेको बेला के गर्ने भनेर पढ्नुहोस्।', 'Baca apa yang harus dilakukan setelah hujan atau saat air sungai naik.', 'မိုးရွာပြီးနောက် ဒါမှမဟုတ် ရေတက်တဲ့အခါ ဘာလုပ်ရမလဲ ဖတ်ပါ။')
      },
      {
        id: 'cb-m5', order: 5, checkpoint: 'iwanoue-do', type: 'quiz', ref: 'cb-q8',
        title: 'いちばん{古|ふる}いお{堂|どう}',
        goal: T('{岩之上堂|いわのうえどう}がどんな{建物|たてもの}か、クイズで{答|こた}えよう。', 'Answer in a quiz what kind of building Iwanoue-do is.', '通过测验回答岩之上堂是什么样的建筑。', '이와노우에도가 어떤 건물인지 퀴즈로 답해 보세요.', 'Trả lời qua câu đố: Iwanoue-do là công trình như thế nào.', 'इवानोउए-दो कस्तो भवन हो, प्रश्नोत्तरमा जवाफ दिनुहोस्।', 'Jawab di kuis: bangunan seperti apa Iwanoue-do itu.', 'အီဝနိုအုဲ-ဒိုးဟာ ဘယ်လို အဆောက်အဦလဲ ပဟေဠိမှာ ဖြေပါ။')
      },
      {
        id: 'cb-m6', order: 6, checkpoint: 'ryusekiji', type: 'conversation', ref: 'cb-temple',
        title: 'お{寺|てら}でお{参|まい}りしよう',
        goal: T('「〜たいんですが」を{使|つか}って、どこから{入|はい}ればいいか{聞|き}こう。', 'Ask where to go in using "...tai n desu ga."', '用"〜たいんですが"询问应该从哪里进去。', '"~たいんですが"를 써서 어디로 들어가면 되는지 물어보세요.', 'Dùng "...tai n desu ga" để hỏi nên vào từ đâu.', '"...ताइ न् देसु गा" प्रयोग गरेर कहाँबाट भित्र जाने सोध्नुहोस्।', 'Tanyakan dari mana harus masuk dengan "...tai n desu ga".', '"...တိုင် န် ဒက်စု ဂ" ကို သုံးပြီး ဘယ်ကနေ ဝင်ရမလဲ မေးကြည့်ပါ။')
      }
    ],

    manners: [
      {
        id: 'bridge', sources: ['chichibu-pref-bridge', 'chichibu-wiki-bridge', 'chichibu-osm'],
        text: T('{旧秩父橋|きゅうちちぶばし}は{歩|ある}く{人|ひと}のための{橋|はし}。{新|あたら}しい{秩父橋|ちちぶばし}は{車|くるま}が{通|とお}る{橋|はし}で、{歩道|ほどう}は{片側|かたがわ}だけ。{写真|しゃしん}を{撮|と}るときも{車道|しゃどう}に{出|で}ない。', 'The old Chichibu Bridge is for people on foot. The new Chichibu Bridge carries cars and has a sidewalk on one side only. Even when taking photos, do not step onto the roadway.', '旧秩父桥是供行人走的桥。新秩父桥有汽车通行，人行道只在一侧。拍照时也不要走到车道上。', '구 지치부 다리는 걷는 사람을 위한 다리. 새 지치부 다리는 차가 다니는 다리이고 보도는 한쪽에만 있다. 사진을 찍을 때도 차도에 나가지 않는다.', 'Cầu Chichibu cũ dành cho người đi bộ. Cầu Chichibu mới có ô tô chạy và chỉ có vỉa hè ở một bên. Kể cả khi chụp ảnh, không bước ra lòng đường.', 'पुरानो चिचिबु पुल पैदल हिँड्नेहरूका लागि हो। नयाँ चिचिबु पुलमा गाडी चल्छन् र फुटपाथ एकातिर मात्र छ। फोटो खिच्दा पनि सडकमा ननिस्कने।', 'Jembatan Chichibu lama untuk pejalan kaki. Jembatan Chichibu baru dilalui mobil dan trotoarnya hanya di satu sisi. Saat berfoto pun, jangan turun ke jalan raya.', 'ချိချိဘု တံတားဟောင်းက လမ်းလျှောက်သူတွေအတွက်ပါ။ ချိချိဘု တံတားသစ်ကတော့ ကားသွားတဲ့ တံတားဖြစ်ပြီး လူသွားလမ်းက တစ်ဖက်မှာပဲ ရှိပါတယ်။ ဓာတ်ပုံရိုက်တဲ့အခါမှာလည်း ကားလမ်းပေါ် မထွက်ရ။')
      },
      {
        id: 'parking', sources: ['chichibu-pref-bridge'],
        text: T('{橋|はし}のまわりに{駐車場|ちゅうしゃじょう}とトイレはない。{道|みち}や{家|いえ}の{前|まえ}に{車|くるま}を{止|と}めない。ゴミは{持|も}って{帰|かえ}る。', 'There is no parking lot or toilet around the bridges. Do not park on the street or in front of houses. Take your trash home.', '桥的周围没有停车场和厕所。不要把车停在路上或住家门前。垃圾请带走。', '다리 주변에는 주차장과 화장실이 없다. 길이나 집 앞에 차를 세우지 않는다. 쓰레기는 가져간다.', 'Quanh cầu không có bãi đỗ xe và nhà vệ sinh. Không đỗ xe trên đường hay trước cửa nhà dân. Mang rác về nhà.', 'पुल वरिपरि पार्किङ र शौचालय छैनन्। सडकमा वा घरअगाडि गाडी नरोक्ने। फोहोर आफैँ फिर्ता लैजाने।', 'Di sekitar jembatan tidak ada tempat parkir dan toilet. Jangan memarkir mobil di jalan atau di depan rumah. Bawa pulang sampah Anda.', 'တံတားပတ်ဝန်းကျင်မှာ ကားပါကင်နဲ့ အိမ်သာ မရှိပါ။ လမ်းပေါ် ဒါမှမဟုတ် အိမ်ရှေ့မှာ ကား မရပ်ရ။ အမှိုက်ကို ပြန်ယူသွားပါ။')
      },
      {
        id: 'river', sources: ['chichibu-pref-suinan'],
        text: T('{浅|あさ}く{見|み}える{川|かわ}でも{危|あぶ}ない。{雨|あめ}のあとは{川|かわ}に{入|はい}らない。{水|みず}が{増|ふ}えそうなときは、すぐに{離|はな}れる。', 'Even a river that looks shallow is dangerous. Do not go into the river after rain. If the water seems to be rising, leave right away.', '即使看起来很浅的河也很危险。下雨后不要下河。河水好像要上涨时，马上离开。', '얕아 보이는 강도 위험하다. 비가 온 뒤에는 강에 들어가지 않는다. 물이 불어날 것 같으면 바로 떨어진다.', 'Ngay cả con sông trông có vẻ nông cũng nguy hiểm. Sau khi mưa không xuống sông. Khi thấy nước có vẻ sắp dâng, hãy rời đi ngay.', 'कम गहिरो देखिने नदी पनि खतरनाक हुन्छ। वर्षापछि नदीमा नपस्ने। पानी बढ्ला जस्तो लागे तुरुन्तै टाढा जाने।', 'Sungai yang tampak dangkal pun berbahaya. Jangan masuk ke sungai setelah hujan. Jika air tampak akan naik, segera menjauh.', 'ရေတိမ်ပုံရတဲ့ မြစ်လည်း အန္တရာယ်ရှိပါတယ်။ မိုးရွာပြီးရင် မြစ်ထဲ မဆင်းရ။ ရေတက်လာမယ့် ပုံပေါ်ရင် ချက်ချင်း ခွာပါ။')
      },
      {
        id: 'temple-town', sources: ['chichibu-pref-fudasho'],
        text: T('お{寺|てら}はお{参|まい}りする{場所|ばしょ}。{静|しず}かにする。{岩之上堂|いわのうえどう}は{地元|じもと}の{家族|かぞく}が{守|まも}っている。まわりは{人|ひと}が{住|す}んでいる{町|まち}なので、{大|おお}きな{声|こえ}を{出|だ}さない、{家|いえ}や{庭|にわ}に{入|はい}らない、{人|ひと}や{家|いえ}を{撮|と}らない。', 'Temples are places of worship, so be quiet. Iwanoue-do is looked after by a local family. People live all around, so do not be loud, do not enter homes or gardens, and do not take photos of people or houses.', '寺院是参拜的地方，请保持安静。岩之上堂由当地的一户人家守护。周围是居民生活的街区，不要大声喧哗，不要进入住宅或院子，不要拍别人或住家。', '절은 참배하는 곳. 조용히 한다. 이와노우에도는 지역의 한 가족이 지키고 있다. 주변은 사람이 사는 마을이니 큰 소리를 내지 않고, 집이나 마당에 들어가지 않고, 사람이나 집을 찍지 않는다.', 'Chùa là nơi lễ bái, hãy giữ yên lặng. Iwanoue-do do một gia đình địa phương trông nom. Xung quanh là khu dân cư, nên không nói to, không vào nhà hay vườn, không chụp ảnh người hay nhà dân.', 'मन्दिर पूजा गर्ने ठाउँ हो, चुपचाप बस्ने। इवानोउए-दोको हेरचाह स्थानीय एउटा परिवारले गर्छ। वरिपरि मानिस बस्ने सहर भएकाले ठूलो स्वरले नबोल्ने, घर वा बगैँचामा नपस्ने, मानिस वा घरको फोटो नखिच्ने।', 'Kuil adalah tempat beribadah, jadi tetaplah tenang. Iwanoue-do dirawat oleh sebuah keluarga setempat. Sekitarnya adalah permukiman, jadi jangan berisik, jangan masuk ke rumah atau halaman, dan jangan memotret orang atau rumah.', 'ဘုရားကျောင်းဟာ ဘုရားဖူးတဲ့ နေရာပါ၊ တိတ်တိတ်နေပါ။ အီဝနိုအုဲ-ဒိုးကို ဒေသခံ မိသားစုတစ်စုက စောင့်ရှောက်ထားပါတယ်။ ပတ်ဝန်းကျင်က လူနေတဲ့ မြို့ဖြစ်လို့ ကျယ်ကျယ် မအော်ရ၊ အိမ် ဒါမှမဟုတ် ခြံထဲ မဝင်ရ၊ လူ ဒါမှမဟုတ် အိမ်ကို ဓာတ်ပုံ မရိုက်ရ။')
      }
    ],

    assets: {
      policy: '3D モデルは Blender でオリジナル制作（tools/blender/fields/chichibu_bridge.py、元データ chichibu-bridge.blend）。配置は OpenStreetMap の線形と国土地理院の標高をもとにした例で、地図に家のない所は一般的な家を置いた見積もり。テクスチャ・写真・音声は使わない。',
      avoid: [
        'アニメの画像・キャラクター・作品名のロゴ・台詞・音楽、作品の場面やポスターの構図をまねた演出',
        '実在の家・店・表札・看板の正確な写し（住宅は一般的な 2 階建ての形にする）',
        '札所の本尊・堂内の彫刻・寺の名前の書かれた札の正確な写し',
        '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
        '川に入る・増水した川に近づく・車道で撮影するなどを楽しい演出として見せること'
      ]
    },

    review: {
      status: '要レビュー',
      needs: [
        '日本語教師：会話（「いつできましたか」「どうやって行きますか」「〜ないほうがいい」「〜たいんですが」）と語彙の難易度。「〜ないほうがいい」「〜たいんですが」は N4',
        '各言語の話者：7 言語の訳（とくにネパール語・ミャンマー語）。作品名は en・id は英語題名、zh・ko・vi は各地域の題名、ne・my は「アノハナ」と意味の訳',
        '「秩父34か所と西国・坂東で百観音」は調査メモの学習案にあるが、出典の文言は未確認（chichibu-pref-fudasho を仮の出典にしている）。札所の公式ページで確認する',
        '旧秩父橋の長さは資料で違う（134.6 m・135 m・134.4 m）。教材は「約135メートル」。高さ「約21メートル」と高欄・街灯の復元はウィキペディア（二次資料）だけ',
        '「1985年の新しい橋のあと歩く人の橋になった」は時期の目安。秩父市への移管は 1987 年（国の点検資料）',
        '書かなかったこと：2026年度 選奨土木遺産（土木学会で未確認）、札所めぐり約100 km（個人サイト）、大野原駅から徒歩9分（観光サイトのみ）、武甲山と秩父神社の関係、武甲山の石灰岩の採掘、札所の撮影ルール（公式に確認できず）',
        'マナー（静かにする・人や家を撮らない・ゴミを持ち帰る）は一般的なマナーとして書いた。秩父市・札所の公式ルールではない',
        '3D の配置（橋・河原・札所・武甲山の見える場所）は学習用に縮めた例で、距離は実際と違うことがある'
      ]
    }
  });

  // ---------------------------------------------------------------------------------------------
  // 第 5 期（Claude 2）：目的地・巡礼ルート・作品の場面の場所
  // - destinations：3D の地図・ナビの目的地（id は layout.map.dest と同じ）。name・note（8 言語）・sources
  // - culture の 'pilgrim-route'：このステージの巡礼ルートの説明（2D の「文化の解説」に出る）
  // - 作品の場面の画像は使わない・まねない。場所は出典のある記事・公式のページで確かめた所だけ。民間の記事は「紹介されている」と書く
  // - 店の名前は 3D の看板には書かない。ここでは場所の説明に出典どおりに使う
  // ---------------------------------------------------------------------------------------------
  const C5 = '2026-12-29';
  D.sources.push(
    { id: 'shimo-kaiyou-shelter', title: 'KAI-YOU「『ぼざろ』とモデル地 下北沢シェルターのコラボグッズが10月に発売」', url: 'https://kai-you.net/article/87830', checkedAt: C5, note: '報道。見出しで下北沢SHELTER を作品の「モデル地」と紹介（2023年のコラボグッズの記事）。本文の細部は未確認' },
    { id: 'shimo-mantan-shelter', title: 'MANTANWEB「ぼっち・ざ・ろっく！：“聖地”下北沢SHELTER コラボグッズ発売」', url: 'https://mantan-web.jp/article/20230927dog00m200050000c.html', checkedAt: C5, note: '報道。下北沢SHELTER を作品の“聖地”と紹介。下北沢SHELTER と小田急線下北沢駅の構内の店でグッズを先に売った（2023年10月）' },
    { id: 'shimo-ap-bocchi', title: 'anime-pilgrimage.com「『ぼっち・ざ・ろっく！』聖地巡礼」', url: 'https://anime-pilgrimage.com/bocchi-the-rock/', checkedAt: C5, note: '民間の巡礼記事。下北沢駅の小田急線の改札前（第4話）、劇場と同じ建物の店の前（第1話）、下北沢SHELTER（ライブハウス STARRY のモデル。北沢2-6-10 地下1階）、下北線路街 空き地（第5話）' },
    { id: 'shimo-jt-bocchi', title: 'japantourist.jp「ぼっち・ざ・ろっく！の聖地下北沢を巡る…主なスポットとマナー」', url: 'https://www.japantourist.jp/bocchi-the-rock-shimokitazawa-pilgrimage/', checkedAt: C5, note: '民間の記事（2026-11 時点の情報）。改札の前に長く立ち止まらない、営業しているライブハウスや近所の迷惑にならない、公園は静かに、駐車場の車の出入りをふさがない' },
    { id: 'shimo-os-bocchi', title: 'にじまち旅「『ぼっち・ざ・ろっく！』聖地巡礼マップ｜下北沢1日モデルコース」', url: 'https://osikatutravel.com/bocchisimokitamap/', checkedAt: C5, note: '民間の記事（2025-12）。下北沢南口商店街（第10話）。SHELTER の前は狭い、公式アカウントが近所への配慮を呼びかけている' },
    { id: 'shimo-osm-poi', title: 'OpenStreetMap（Overpass API、2026-12-29 取得。© OpenStreetMap contributors, ODbL）', url: 'https://www.openstreetmap.org/', checkedAt: C5, note: '下北沢SHELTER（music_venue）・本多劇場・下北線路街 空き地・信号（下北沢駅入口ほか）の位置。3D の目的地と信号の位置に使う' }
  );

  /** 目的地（地図に出す所） */
  const DEST = {
    'suga-jinja': [
      { id: 'otokozaka', kind: 'anime', name: '{男坂|おとこざか}の{階段|かいだん}', sources: ['suga-japantravel', 'suga-osm', 'suga-tofugu'],
        note: T('アニメ{映画|えいが}「{君|きみ}の{名|な}は。」の{大切|たいせつ}な{場面|ばめん}に{出|で}てくる{階段|かいだん}として{知|し}られています。{住|す}んでいる{人|ひと}も{使|つか}う{道|みち}なので、{端|はし}に{寄|よ}って、{短|みじか}い{時間|じかん}で{静|しず}かに{撮|と}りましょう。',
          'Known as the stairs in an important scene of the anime film "Your Name.". Local people use these stairs too, so step to the side and take photos quietly and quickly.',
          '作为动画电影《你的名字。》重要场景中出现的台阶而闻名。当地居民也会使用这条路，请靠边、安静并尽快拍照。',
          '애니메이션 영화 "너의 이름은."의 중요한 장면에 나오는 계단으로 알려져 있습니다. 주민도 다니는 길이니 옆으로 비켜서 조용히, 짧게 찍어요.',
          'Được biết đến là bậc thang trong một cảnh quan trọng của phim hoạt hình "Your Name.". Người dân cũng đi lại ở đây, nên hãy đứng sát mép và chụp ảnh nhanh, yên lặng.',
          'एनिमे फिल्म "योर नेम." को महत्त्वपूर्ण दृश्यमा देखिने सिँढीका रूपमा चिनिन्छ। स्थानीय मानिसहरू पनि यो बाटो प्रयोग गर्छन्, त्यसैले छेउमा बसेर छिटो र चुपचाप फोटो खिच्नुहोस्।',
          'Dikenal sebagai tangga dalam adegan penting film anime "Your Name.". Warga juga memakai jalan ini, jadi menepilah dan ambil foto dengan tenang dan singkat.',
          'အန်နီမေး ရုပ်ရှင် "Your Name." ရဲ့ အရေးကြီးတဲ့ အခန်းမှာ ပါတဲ့ လှေကားအဖြစ် လူသိများပါတယ်။ ဒေသခံတွေလည်း သုံးတဲ့ လမ်းဖြစ်လို့ ဘေးကို ကပ်ပြီး တိတ်တိတ်နဲ့ မြန်မြန် ဓာတ်ပုံရိုက်ပါ။') },
      { id: 'shaden', kind: 'shrine', name: '{須賀神社|すがじんじゃ}の{社殿|しゃでん}', sources: ['suga-official-manners'],
        note: T('お{参|まい}りする{所|ところ}です。お{賽銭|さいせん}の{前|まえ}で{一礼|いちれい}し、{二拝二拍手一拝|にはいにはくしゅいっぱい}でお{参|まい}りします。',
          'This is where people pray. Bow once in front of the offering box, then bow twice, clap twice and bow once.',
          '这里是参拜的地方。在香油钱箱前行一礼，然后按"二拜二拍手一拜"参拜。',
          '참배하는 곳입니다. 새전함 앞에서 한 번 인사하고, 두 번 절하고 두 번 손뼉 치고 한 번 절합니다.',
          'Đây là nơi cầu nguyện. Cúi chào một lần trước hòm công đức, rồi cúi hai lần, vỗ tay hai lần và cúi một lần.',
          'यो प्रार्थना गर्ने ठाउँ हो। दान पेटीको अगाडि एक पटक झुक्नुहोस्, त्यसपछि दुई पटक झुक्ने, दुई पटक ताली बजाउने र एक पटक झुक्ने गर्नुहोस्।',
          'Ini tempat berdoa. Membungkuk sekali di depan kotak persembahan, lalu membungkuk dua kali, bertepuk tangan dua kali, dan membungkuk sekali.',
          'ဆုတောင်းတဲ့ နေရာ ဖြစ်ပါတယ်။ အလှူငွေသေတ္တာရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီး နှစ်ကြိမ် ဦးညွှတ်၊ နှစ်ကြိမ် လက်ခုပ်တီး၊ တစ်ကြိမ် ဦးညွှတ်ပါ။') },
      { id: 'torii', kind: 'shrine', name: '{大鳥居|おおとりい}', sources: ['suga-official-manners'],
        note: T('{神社|じんじゃ}の{入口|いりぐち}です。{鳥居|とりい}の{前|まえ}で{一礼|いちれい}してから{入|はい}ります。',
          'The entrance of the shrine. Bow once in front of the torii gate before you go in.',
          '神社的入口。在鸟居前行一礼后再进入。',
          '신사의 입구입니다. 도리이 앞에서 한 번 인사하고 들어갑니다.',
          'Lối vào đền. Hãy cúi chào một lần trước cổng torii rồi mới đi vào.',
          'मन्दिरको प्रवेशद्वार हो। तोरीइ गेटको अगाडि एक पटक झुकेर मात्र भित्र जानुहोस्।',
          'Pintu masuk kuil. Membungkuklah sekali di depan gerbang torii sebelum masuk.',
          'နတ်ကွန်းရဲ့ ဝင်ပေါက် ဖြစ်ပါတယ်။ တိုရီအီ ဂိတ်ရှေ့မှာ တစ်ကြိမ် ဦးညွှတ်ပြီးမှ ဝင်ပါ။') },
      { id: 'tofukuin', kind: 'slope', name: '{東福院坂|とうふくいんざか}', sources: ['suga-osm'],
        note: T('{神社|じんじゃ}の{南|みなみ}にある{坂|さか}です。{坂|さか}の{名前|なまえ}を{書|か}いた{標柱|ひょうちゅう}があります。',
          'A slope south of the shrine. There is a post with the name of the slope.',
          '神社南边的坡道。有写着坡道名字的标柱。',
          '신사 남쪽에 있는 언덕길입니다. 언덕 이름을 쓴 표지 기둥이 있습니다.',
          'Con dốc ở phía nam đền. Có cột mốc ghi tên con dốc.',
          'मन्दिरको दक्षिणमा रहेको उकालो बाटो हो। उकालोको नाम लेखिएको खम्बा छ।',
          'Tanjakan di sebelah selatan kuil. Ada tiang bertuliskan nama tanjakan itu.',
          'နတ်ကွန်းရဲ့ တောင်ဘက်က ကုန်းဆင်းလမ်း ဖြစ်ပါတယ်။ လမ်းနာမည် ရေးထားတဲ့ တိုင် ရှိပါတယ်။') }
    ],
    'toyosato-school': [
      { id: 'school', kind: 'anime', name: '{旧校舎|きゅうこうしゃ}', sources: ['toyosato-about', 'toyosato-wiki'],
        note: T('1937{年|ねん}にできた{白|しろ}い{校舎|こうしゃ}です。{人気|にんき}のアニメの{学校|がっこう}のモデルとして{知|し}られています。',
          'The white school building completed in 1937. It is known as the model for the school in a popular anime.',
          '1937年建成的白色校舍。作为人气动漫中学校的原型而闻名。',
          '1937년에 지어진 하얀 교사입니다. 인기 애니메이션 속 학교의 모델로 알려져 있습니다.',
          'Tòa nhà trường màu trắng hoàn thành năm 1937. Nơi đây được biết đến là hình mẫu cho ngôi trường trong một bộ anime nổi tiếng.',
          'सन् १९३७ मा बनेको सेतो विद्यालय भवन हो। यो एउटा लोकप्रिय एनिमेको विद्यालयको नमुनाका रूपमा चिनिन्छ।',
          'Gedung sekolah putih yang selesai dibangun tahun 1937. Dikenal sebagai model sekolah dalam anime populer.',
          '၁၉၃၇ ခုနှစ်မှာ ပြီးခဲ့တဲ့ အဖြူရောင် ကျောင်းအဆောက်အအုံ ဖြစ်ပါတယ်။ လူကြိုက်များတဲ့ အန်နီမေးထဲက ကျောင်းရဲ့ မော်ဒယ်အဖြစ် လူသိများပါတယ်။') },
      { id: 'auditorium', kind: 'anime', name: '{講堂|こうどう}', sources: ['toyosato-wiki', 'toyosato-kanko-rental'],
        note: T('アニメでライブをする{場面|ばめん}の{舞台|ぶたい}のモデルと{言|い}われています。{貸|か}し{出|だ}しの{日|ひ}は{見学|けんがく}できないことがあります。',
          'It is said to be the model for the stage where a live performance takes place in the anime. On days when it is rented out, you may not be able to visit.',
          '据说是动漫中举行现场演出场景的舞台原型。出租的日子可能无法参观。',
          '애니메이션에서 라이브를 하는 장면의 무대 모델이라고 합니다. 대관하는 날에는 견학할 수 없을 때가 있습니다.',
          'Nơi đây được cho là hình mẫu của sân khấu trong cảnh biểu diễn trực tiếp của anime. Vào những ngày cho thuê, có thể không tham quan được.',
          'एनिमेमा लाइभ प्रस्तुति हुने दृश्यको मञ्चको नमुना यही हो भनिन्छ। भाडामा दिइएका दिन हेर्न नसकिन पनि सक्छ।',
          'Dikatakan sebagai model panggung tempat pertunjukan langsung dalam anime. Pada hari disewakan, kadang tidak bisa dikunjungi.',
          'အန်နီမေးထဲမှာ တိုက်ရိုက်ဖျော်ဖြေတဲ့ အခန်းရဲ့ စင်မြင့်မော်ဒယ်လို့ ဆိုကြပါတယ်။ ငှားရမ်းထားတဲ့ နေ့တွေမှာ ကြည့်ရှုလို့ မရတာ ရှိပါတယ်။') },
      { id: 'memorial', kind: 'info', name: '{酬徳記念館|しゅうとくきねんかん}', sources: ['toyosato-kanko-info'],
        note: T('{中|なか}に{観光案内所|かんこうあんないじょ}があります。わからないことは{案内|あんない}の{人|ひと}に{聞|き}きましょう。',
          'There is a tourist information office inside. If you are not sure about something, ask the staff.',
          '里面有旅游咨询处。有不明白的事情，请询问工作人员。',
          '안에 관광 안내소가 있습니다. 모르는 것은 안내하는 사람에게 물어봐요.',
          'Bên trong có quầy thông tin du lịch. Nếu có điều gì chưa rõ, hãy hỏi nhân viên.',
          'भित्र पर्यटक सूचना केन्द्र छ। थाहा नभएका कुरा कर्मचारीलाई सोध्नुहोस्।',
          'Di dalamnya ada pusat informasi wisata. Kalau ada yang tidak jelas, tanyakan kepada petugas.',
          'အထဲမှာ ခရီးသွား သတင်းအချက်အလက် ဌာန ရှိပါတယ်။ မသိတာရှိရင် ဝန်ထမ်းကို မေးပါ။') },
      { id: 'gate', kind: 'gate', name: '{正門|せいもん}', sources: ['toyosato-map'],
        note: T('{旧校舎群|きゅうこうしゃぐん}の{入口|いりぐち}です。ここから{見学|けんがく}を{始|はじ}めます。',
          'The entrance to the old school buildings. Your visit starts here.',
          '旧校舍群的入口。从这里开始参观。',
          '옛 교사 건물들의 입구입니다. 여기서부터 견학을 시작합니다.',
          'Lối vào khu trường cũ. Chuyến tham quan bắt đầu từ đây.',
          'पुराना विद्यालय भवनहरूको प्रवेशद्वार हो। यहाँबाट घुम्न सुरु गर्नुहोस्।',
          'Pintu masuk kompleks gedung sekolah lama. Kunjungan dimulai dari sini.',
          'ကျောင်းအဆောက်အအုံဟောင်းတွေရဲ့ ဝင်ပေါက် ဖြစ်ပါတယ်။ ဒီကနေ စကြည့်ပါ။') }
    ],
    'shimokitazawa': [
      { id: 'odakyu-east', kind: 'anime', name: '{小田急線|おだきゅうせん}の{東口|ひがしぐち}の{改札|かいさつ}', sources: ['shimo-ap-bocchi', 'shimo-jt-bocchi'],
        note: T('アニメ「ぼっち・ざ・ろっく！」の{第|だい}4{話|わ}で、みんなが{集|あつ}まる{場所|ばしょ}として{紹介|しょうかい}されています。{駅|えき}は{人|ひと}が{多|おお}いので、{改札|かいさつ}の{前|まえ}に{長|なが}く{立|た}ち{止|ど}まらないようにしましょう。',
          'Pilgrimage guides introduce it as the place where the band meets in episode 4 of the anime "Bocchi the Rock!". The station is busy, so do not stand in front of the ticket gates for long.',
          '巡礼介绍中说，这里是动画《孤独摇滚！》第4集大家集合的地方。车站人很多，请不要在检票口前长时间停留。',
          '애니메이션 "봇치 더 록!" 4화에서 모두가 모이는 장소로 소개되어 있습니다. 역은 사람이 많으니 개찰구 앞에 오래 서 있지 않도록 해요.',
          'Các bài giới thiệu hành hương cho biết đây là nơi cả nhóm tập trung trong tập 4 của anime "Bocchi the Rock!". Nhà ga rất đông, nên đừng đứng lâu trước cửa soát vé.',
          'तीर्थयात्रा गाइडहरूले यसलाई एनिमे "बोच्ची द रक!" को चौथो एपिसोडमा सबै भेला हुने ठाउँका रूपमा परिचय गराएका छन्। स्टेसनमा धेरै मानिस हुन्छन्, त्यसैले टिकट गेटअगाडि धेरै बेर नउभिनुहोस्।',
          'Panduan ziarah memperkenalkannya sebagai tempat berkumpul di episode 4 anime "Bocchi the Rock!". Stasiun ramai, jadi jangan berdiri lama di depan gerbang tiket.',
          'ဘုရားဖူးလမ်းညွှန်တွေမှာ "Bocchi the Rock!" အန်နီမေး အပိုင်း ၄ မှာ အားလုံး စုဝေးတဲ့ နေရာလို့ မိတ်ဆက်ထားပါတယ်။ ဘူတာမှာ လူများလို့ လက်မှတ်ဂိတ်ရှေ့မှာ ကြာကြာ ရပ်မနေပါနဲ့။') },
      { id: 'theater-corner', kind: 'anime', name: '{劇場|げきじょう}のある{建物|たてもの}の{前|まえ}', sources: ['shimo-ap-bocchi', 'shimo-osm-poi'],
        note: T('{第|だい}1{話|わ}で、2{人|ふたり}がライブハウスへ{向|む}かう{道|みち}として{紹介|しょうかい}されています。{劇場|げきじょう}と{店|みせ}が{入|はい}っている{建物|たてもの}です。',
          'Introduced as the street two characters walk along toward the live house in episode 1. The building has a theater and shops.',
          '介绍中说，这是第1集两人前往Live House时走过的路。这栋建筑里有剧场和商店。',
          '1화에서 두 사람이 라이브하우스로 향하는 길로 소개되어 있습니다. 극장과 가게가 들어 있는 건물입니다.',
          'Được giới thiệu là con đường hai nhân vật đi đến live house trong tập 1. Tòa nhà có nhà hát và cửa hàng.',
          'पहिलो एपिसोडमा दुई जना लाइभ हाउसतिर जाने बाटोका रूपमा परिचय गराइएको छ। यो भवनमा थिएटर र पसलहरू छन्।',
          'Diperkenalkan sebagai jalan yang dilalui dua tokoh menuju live house di episode 1. Gedung ini berisi teater dan toko.',
          'အပိုင်း ၁ မှာ နှစ်ယောက် လိုက်ဗ်ဟောက်စ်ဆီ သွားတဲ့ လမ်းအဖြစ် မိတ်ဆက်ထားပါတယ်။ ဇာတ်ရုံနဲ့ ဆိုင်တွေ ပါတဲ့ အဆောက်အအုံ ဖြစ်ပါတယ်။') },
      { id: 'starry-model', kind: 'anime', name: 'ライブハウス（{下北沢|しもきたざわ}SHELTER）', sources: ['shimo-kaiyou-shelter', 'shimo-mantan-shelter', 'shimo-ap-bocchi', 'shimo-os-bocchi'],
        note: T('{作品|さくひん}のライブハウス「STARRY」のモデルとして{報道|ほうどう}で{紹介|しょうかい}された、{地下|ちか}のライブハウスです。{今|いま}も{営業|えいぎょう}しています。{入口|いりぐち}の{前|まえ}は{狭|せま}いので、ふさがないようにしましょう。3Dの{入口|いりぐち}は{写真|しゃしん}を{参考|さんこう}にし、{中|なか}は{例|れい}です。',
          'A basement live music venue that news reports introduced as the model for the live house "STARRY" in the work. It is still open. The space in front of the entrance is narrow, so do not block it. The 3D entrance is based on photos; the inside is an example.',
          '这是一家地下Live House，被报道介绍为作品中Live House"STARRY"的原型。现在仍在营业。入口前很窄，请不要堵住。3D入口参考了照片，里面是示例。',
          '작품 속 라이브하우스 "STARRY"의 모델로 보도에서 소개된 지하 라이브하우스입니다. 지금도 영업하고 있습니다. 입구 앞이 좁으니 막지 않도록 해요. 3D 입구는 사진을 참고했고, 안쪽은 예입니다.',
          'Một live house dưới tầng hầm được báo chí giới thiệu là hình mẫu của live house "STARRY" trong tác phẩm. Nơi này vẫn đang hoạt động. Lối vào rất hẹp, đừng đứng chắn. Lối vào 3D dựa theo ảnh, còn bên trong là ví dụ.',
          'समाचारमा कृतिको लाइभ हाउस "STARRY" को नमुनाका रूपमा परिचय गराइएको भूमिगत लाइभ हाउस हो। यो अझै सञ्चालनमा छ। प्रवेशद्वारअगाडि साँघुरो छ, त्यसैले बाटो नछेक्नुहोस्। 3D प्रवेशद्वार तस्बिर हेरेर बनाइएको हो, भित्रको भाग उदाहरण हो।',
          'Live house di ruang bawah tanah yang diberitakan sebagai model live house "STARRY" dalam karya ini. Tempat ini masih buka. Depan pintu masuknya sempit, jadi jangan menghalangi. Pintu masuk 3D dibuat berdasarkan foto; bagian dalamnya contoh.',
          'သတင်းတွေမှာ ဇာတ်လမ်းထဲက လိုက်ဗ်ဟောက်စ် "STARRY" ရဲ့ မော်ဒယ်အဖြစ် မိတ်ဆက်ခဲ့တဲ့ မြေအောက် လိုက်ဗ်ဟောက်စ် ဖြစ်ပါတယ်။ အခုထိ ဖွင့်ထားပါတယ်။ ဝင်ပေါက်ရှေ့ ကျဉ်းလို့ မပိတ်ပါနဲ့။ 3D ဝင်ပေါက်က ဓာတ်ပုံကို ကိုးကားထားပြီး အထဲကတော့ ဥပမာပါ။') },
      { id: 'akichi', kind: 'anime', name: '{下北線路街|しもきたせんろがい} {空|あ}き{地|ち}', sources: ['shimo-ap-bocchi', 'shimo-jt-bocchi', 'shimo-senrogai'],
        note: T('{第|だい}5{話|わ}の{場面|ばめん}の{場所|ばしょ}として{紹介|しょうかい}されています。{線路|せんろ}の{跡|あと}にできた{広場|ひろば}で、イベントのある{日|ひ}もあります。',
          'Introduced as the place of a scene in episode 5. It is an open space built on the former railway tracks, and some days have events.',
          '被介绍为第5集场景的地点。这是在铁路旧址上建成的广场，有时会举办活动。',
          '5화 장면의 장소로 소개되어 있습니다. 선로가 있던 자리에 생긴 광장으로, 이벤트가 있는 날도 있습니다.',
          'Được giới thiệu là nơi diễn ra một cảnh trong tập 5. Đây là bãi đất trống xây trên nền đường ray cũ, có ngày tổ chức sự kiện.',
          'पाँचौँ एपिसोडको एउटा दृश्यको ठाउँका रूपमा परिचय गराइएको छ। यो पुरानो रेलमार्गको ठाउँमा बनेको खुला ठाउँ हो, कहिलेकाहीँ कार्यक्रम पनि हुन्छन्।',
          'Diperkenalkan sebagai lokasi adegan di episode 5. Ini lapangan terbuka di bekas jalur rel, dan kadang ada acara.',
          'အပိုင်း ၅ ရဲ့ အခန်းတစ်ခုရဲ့ နေရာအဖြစ် မိတ်ဆက်ထားပါတယ်။ ရထားလမ်းဟောင်းနေရာမှာ လုပ်ထားတဲ့ ကွင်းပြင်ဖြစ်ပြီး ပွဲတွေ ရှိတဲ့နေ့လည်း ရှိပါတယ်။') },
      { id: 'south-street', kind: 'anime', name: '{南口|みなみぐち}の{商店街|しょうてんがい}', sources: ['shimo-os-bocchi', 'shimo-gotokyo'],
        note: T('{第|だい}10{話|わ}で2{人|ふたり}が{話|はな}しながら{歩|ある}く{道|みち}として{紹介|しょうかい}されています。{店|みせ}の{前|まえ}で{撮|と}るときは、{店|みせ}の{人|ひと}や{お客|きゃく}さんの{じゃま|じゃま}にならないようにしましょう。',
          'Introduced as the street where two characters walk and talk in episode 10. When you take photos in front of shops, do not get in the way of staff or customers.',
          '被介绍为第10集两人边走边聊的路。在店前拍照时，请不要妨碍店员和顾客。',
          '10화에서 두 사람이 이야기하며 걷는 길로 소개되어 있습니다. 가게 앞에서 찍을 때는 가게 사람이나 손님에게 방해가 되지 않게 해요.',
          'Được giới thiệu là con đường hai nhân vật vừa đi vừa trò chuyện trong tập 10. Khi chụp ảnh trước cửa hàng, đừng làm phiền nhân viên và khách.',
          'दसौँ एपिसोडमा दुई जना कुरा गर्दै हिँड्ने बाटोका रूपमा परिचय गराइएको छ। पसलअगाडि फोटो खिच्दा कर्मचारी र ग्राहकलाई बाधा नपुर्‍याउनुहोस्।',
          'Diperkenalkan sebagai jalan tempat dua tokoh berjalan sambil mengobrol di episode 10. Saat memotret di depan toko, jangan mengganggu pegawai atau pembeli.',
          'အပိုင်း ၁၀ မှာ နှစ်ယောက် စကားပြောရင်း လမ်းလျှောက်တဲ့ လမ်းအဖြစ် မိတ်ဆက်ထားပါတယ်။ ဆိုင်ရှေ့မှာ ဓာတ်ပုံရိုက်ရင် ဝန်ထမ်းနဲ့ ဈေးဝယ်သူတွေကို မနှောင့်ယှက်ပါနဲ့။') },
      { id: 'keio-viaduct', kind: 'station', name: '{井の頭線|いのかしらせん}の{高架|こうか}', sources: ['shimo-viaduct-shops'],
        note: T('{高架|こうか}の{下|した}に{店|みせ}と{歩|ある}く{道|みち}があります。',
          'There are shops and a walkway under the viaduct.',
          '高架下有商店和步道。',
          '고가 아래에 가게와 걷는 길이 있습니다.',
          'Dưới cầu cạn có cửa hàng và lối đi bộ.',
          'अग्लो रेलमार्गमुनि पसल र हिँड्ने बाटो छन्।',
          'Di bawah jalur layang ada toko dan jalan setapak.',
          'မြင့်တဲ့ ရထားလမ်းအောက်မှာ ဆိုင်တွေနဲ့ လမ်းလျှောက်လမ်း ရှိပါတယ်။') },
      { id: 'senrogai', kind: 'park', name: '{下北線路街|しもきたせんろがい}', sources: ['shimo-senrogai'],
        note: T('{小田急線|おだきゅうせん}の{線路|せんろ}の{跡|あと}にできた、{緑|みどり}の{多|おお}い{道|みち}です。',
          'A green walkway built on the former Odakyu railway tracks.',
          '在小田急线铁路旧址上建成的绿树很多的道路。',
          '오다큐선 선로가 있던 자리에 생긴 녹지가 많은 길입니다.',
          'Con đường nhiều cây xanh được xây trên nền đường ray cũ của tuyến Odakyu.',
          'ओदाक्यु लाइनको पुरानो रेलमार्गमा बनेको हरियाली धेरै भएको बाटो हो।',
          'Jalan yang hijau di bekas jalur rel Odakyu.',
          'အိုဒါကျူး ရထားလမ်းဟောင်းပေါ်မှာ လုပ်ထားတဲ့ အစိမ်းရောင် များတဲ့ လမ်း ဖြစ်ပါတယ်။') }
    ],
    'chichibu-bridge': [
      { id: 'old-bridge', kind: 'anime', name: '{旧秩父橋|きゅうちちぶばし}', sources: ['chichibu-pref-bridge', 'chichibu-pref-seichi'],
        note: T('1931{年|ねん}にできたコンクリートの{橋|はし}で、{今|いま}は{歩|ある}く{人|ひと}のための{道|みち}です。アニメ{映画|えいが}「あの{日|ひ}{見|み}た{花|はな}の{名前|なまえ}を{僕達|ぼくたち}はまだ{知|し}らない。」の{聖地|せいち}の{一|ひと}つとして{紹介|しょうかい}されています。',
          'A concrete bridge completed in 1931, now a path for people on foot. It is introduced as one of the pilgrimage spots for the anime film "Anohana: The Flower We Saw That Day".',
          '1931年建成的混凝土桥，现在是供行人通行的道路。被介绍为动画电影《我们仍未知道那天所看见的花的名字。》的圣地之一。',
          '1931년에 지어진 콘크리트 다리로, 지금은 걷는 사람을 위한 길입니다. 애니메이션 영화 "그날 본 꽃의 이름을 우리는 아직 모른다."의 성지 중 하나로 소개되어 있습니다.',
          'Cây cầu bê tông hoàn thành năm 1931, nay là lối đi dành cho người đi bộ. Nơi đây được giới thiệu là một trong những "thánh địa" của phim hoạt hình "Anohana: The Flower We Saw That Day".',
          'सन् १९३१ मा बनेको कंक्रिटको पुल हो, अहिले पैदल हिँड्नेहरूका लागि बाटो हो। यसलाई एनिमे फिल्म "अनोहाना: द फ्लावर वी सअ दैट डे" को तीर्थस्थलमध्ये एकका रूपमा परिचय गराइएको छ।',
          'Jembatan beton yang selesai tahun 1931, kini menjadi jalan untuk pejalan kaki. Diperkenalkan sebagai salah satu lokasi ziarah film anime "Anohana: The Flower We Saw That Day".',
          '၁၉၃၁ ခုနှစ်မှာ ပြီးခဲ့တဲ့ ကွန်ကရစ်တံတားဖြစ်ပြီး အခု လမ်းလျှောက်သူတွေအတွက် လမ်း ဖြစ်ပါတယ်။ "Anohana: The Flower We Saw That Day" အန်နီမေး ရုပ်ရှင်ရဲ့ သွားရောက်လည်ပတ်ရာ နေရာတွေထဲက တစ်ခုအဖြစ် မိတ်ဆက်ထားပါတယ်။') },
      { id: 'riverbed', kind: 'anime', name: '{荒川|あらかわ}の{河原|かわら}', sources: ['chichibu-pref-bridge', 'chichibu-pref-suinan'],
        note: T('{埼玉県|さいたまけん}のページによると、{左岸|さがん}（{西|にし}の{岸|きし}）の{新|あたら}しい{橋|はし}の{下|した}の{階段|かいだん}が{映画|えいが}のポスターに{出|で}てきます。{河原|かわら}からは3つの{秩父橋|ちちぶばし}が{見|み}えます。{川|かわ}は{雨|あめ}で{急|きゅう}に{増|ふ}えるので、{水|みず}に{入|はい}らないようにしましょう。',
          'According to Saitama Prefecture, the stairs under the new bridge on the left (west) bank appear on the film poster. From the riverbank you can see three Chichibu Bridges. The river can rise suddenly after rain, so do not go into the water.',
          '据埼玉县的网页介绍，左岸（西岸）新桥下的台阶出现在电影海报上。从河滩可以看到3座秩父桥。河水会因下雨突然上涨，请不要下水。',
          '사이타마현 페이지에 따르면 좌안(서쪽 강가)의 새 다리 아래 계단이 영화 포스터에 나옵니다. 강가에서는 3개의 지치부 다리가 보입니다. 강물은 비가 오면 갑자기 불어나니 물에 들어가지 않도록 해요.',
          'Theo trang của tỉnh Saitama, bậc thang dưới cây cầu mới ở bờ trái (bờ tây) xuất hiện trên áp phích của phim. Từ bãi sông có thể thấy ba cây cầu Chichibu. Nước sông có thể dâng đột ngột khi mưa, nên đừng xuống nước.',
          'साइतामा प्रिफेक्चरको पृष्ठअनुसार, बायाँ किनार (पश्चिम किनार) को नयाँ पुलमुनिको सिँढी फिल्मको पोस्टरमा देखिन्छ। नदी किनारबाट तीनवटा चिचिबु पुल देखिन्छन्। पानी परेपछि नदी अचानक बढ्न सक्छ, त्यसैले पानीमा नपस्नुहोस्।',
          'Menurut halaman Prefektur Saitama, tangga di bawah jembatan baru di tepi kiri (tepi barat) muncul di poster film. Dari tepi sungai, tiga Jembatan Chichibu terlihat. Air sungai bisa naik tiba-tiba saat hujan, jadi jangan masuk ke air.',
          'ဆိုင်တာမား ခရိုင်ရဲ့ စာမျက်နှာအရ ဘယ်ဘက်ကမ်း (အနောက်ကမ်း) က တံတားအသစ်အောက်က လှေကားဟာ ရုပ်ရှင်ပိုစတာမှာ ပါပါတယ်။ မြစ်ကမ်းကနေ ချိချိဘု တံတား ၃ စင်း မြင်ရပါတယ်။ မိုးရွာရင် မြစ်ရေ ရုတ်တရက် တက်လာနိုင်လို့ ရေထဲ မဆင်းပါနဲ့။') },
      { id: 'buko', kind: 'view', name: '{武甲山|ぶこうさん}の{見|み}える{所|ところ}', sources: ['chichibu-osm'],
        note: T('{南|みなみ}の{空|そら}に{武甲山|ぶこうさん}が{見|み}える{道|みち}です。',
          'A road where Mt. Buko can be seen in the southern sky.',
          '从这条路可以看到南边天空下的武甲山。',
          '남쪽 하늘에 부코산이 보이는 길입니다.',
          'Con đường có thể nhìn thấy núi Buko ở bầu trời phía nam.',
          'दक्षिणतिरको आकाशमा बुको हिमाल देखिने बाटो हो।',
          'Jalan tempat Gunung Buko terlihat di langit selatan.',
          'တောင်ဘက် ကောင်းကင်မှာ ဗုကိုး တောင်ကို မြင်ရတဲ့ လမ်း ဖြစ်ပါတယ်။') },
      { id: 'iwanoue', kind: 'temple', name: '{札所|ふだしょ}20{番|ばん} {岩之上堂|いわのうえどう}', sources: ['chichibu-pref-fudasho'],
        note: T('{江戸時代|えどじだい}のはじめに{建|た}てられ、{秩父|ちちぶ}の{札所|ふだしょ}でいちばん{古|ふる}い{建物|たてもの}と{言|い}われています。{個人|こじん}の{家|いえ}が{守|まも}っているお{堂|どう}なので、{静|しず}かにお{参|まい}りしましょう。',
          'Built in the early Edo period, it is said to be the oldest building among the Chichibu pilgrimage temples. A private family looks after it, so visit quietly.',
          '建于江户时代初期，据说是秩父札所中最古老的建筑。这座佛堂由私人家庭维护，请安静参拜。',
          '에도 시대 초기에 지어졌으며, 지치부 순례 사찰 중 가장 오래된 건물이라고 합니다. 개인 집안이 지키는 불당이니 조용히 참배해요.',
          'Được xây vào đầu thời Edo, nơi này được cho là công trình cổ nhất trong các chùa hành hương ở Chichibu. Một gia đình tư nhân trông coi điện thờ, nên hãy viếng thăm thật yên lặng.',
          'एदो कालको सुरुमा बनेको यो भवनलाई चिचिबुका तीर्थ मन्दिरहरूमध्ये सबैभन्दा पुरानो भनिन्छ। एउटा परिवारले यसको हेरचाह गर्छ, त्यसैले चुपचाप दर्शन गर्नुहोस्।',
          'Dibangun pada awal zaman Edo, dikatakan sebagai bangunan tertua di antara kuil ziarah Chichibu. Bangunan ini dirawat oleh satu keluarga, jadi berkunjunglah dengan tenang.',
          'အဲဒိုခေတ် အစောပိုင်းမှာ ဆောက်ခဲ့ပြီး ချိချိဘု ဘုရားဖူးကျောင်းတွေထဲမှာ အဟောင်းဆုံး အဆောက်အအုံလို့ ဆိုကြပါတယ်။ မိသားစုတစ်စုက ထိန်းသိမ်းထားလို့ တိတ်တိတ်ဆိတ်ဆိတ် ဖူးမြော်ပါ။') },
      { id: 'ryusekiji', kind: 'temple', name: '{札所|ふだしょ}19{番|ばん} {龍石寺|りゅうせきじ}', sources: ['chichibu-pref-fudasho'],
        note: T('{荒川|あらかわ}に{削|けず}られて{出|で}てきた{大|おお}きな{岩|いわ}の{上|うえ}に{本堂|ほんどう}が{建|た}っています。',
          'The main hall stands on a large rock that was exposed as the Arakawa River wore the land away.',
          '正殿建在被荒川冲刷而露出的大岩石上。',
          '아라카와강에 깎여 드러난 큰 바위 위에 본당이 서 있습니다.',
          'Chính điện được dựng trên một tảng đá lớn lộ ra do sông Arakawa bào mòn.',
          'अराकावा नदीले जमिन खियाएर देखिएको ठूलो चट्टानमाथि मुख्य भवन छ।',
          'Aula utamanya berdiri di atas batu besar yang muncul karena tanahnya terkikis Sungai Arakawa.',
          'အာရာကာဝါ မြစ်က တိုက်စားလို့ ပေါ်လာတဲ့ ကျောက်တုံးကြီးပေါ်မှာ ဗိမာန်ကြီး ရှိပါတယ်။') }
    ],
    'kamakura-koko-mae': [
      { id: 'station', kind: 'station', name: '{鎌倉高校前駅|かまくらこうこうまええき}', sources: ['enoden-kamakurakokomae'],
        note: T('{江ノ電|えのでん}の{無人駅|むじんえき}です。ホームから{海|うみ}が{見|み}えます。',
          'An unstaffed station on the Enoden line. You can see the sea from the platform.',
          '江之电的无人车站。从站台可以看到大海。',
          '에노덴의 무인역입니다. 승강장에서 바다가 보입니다.',
          'Nhà ga không người trực của tuyến Enoden. Từ sân ga có thể nhìn thấy biển.',
          'एनोदेन लाइनको कर्मचारी नभएको स्टेसन हो। प्लेटफर्मबाट समुद्र देखिन्छ।',
          'Stasiun tanpa petugas di jalur Enoden. Laut terlihat dari peron.',
          'အဲနိုဒဲန် ရထားလိုင်းရဲ့ ဝန်ထမ်းမရှိတဲ့ ဘူတာ ဖြစ်ပါတယ်။ စင်္ကြံကနေ ပင်လယ်ကို မြင်ရပါတယ်။') },
      { id: 'crossing', kind: 'anime', name: '{鎌倉高校前|かまくらこうこうまえ}の{踏切|ふみきり}', sources: ['kanaloco-crossing', 'enoden-please'],
        note: T('{人気|にんき}のアニメの{聖地|せいち}として{観光客|かんこうきゃく}が{多|おお}く{訪|おとず}れる{踏切|ふみきり}です。{線路|せんろ}や{車道|しゃどう}に{入|はい}らず、{歩道|ほどう}から{撮|と}りましょう。{近|ちか}くの{人|ひと}が{写|うつ}るときは{撮|と}らないようにします。',
          'Many tourists visit this crossing because it is known as a pilgrimage spot for a popular anime. Do not step onto the tracks or the road; take photos from the sidewalk. Do not take photos when local people would be in them.',
          '这是作为人气动漫圣地、有很多游客来访的道口。不要进入铁轨和车道，请在人行道上拍照。会拍到附近的人时，请不要拍。',
          '인기 애니메이션의 성지로 관광객이 많이 찾는 건널목입니다. 선로나 차도에 들어가지 말고 인도에서 찍어요. 근처 사람이 찍힐 때는 찍지 않도록 합니다.',
          'Đây là đường ngang có nhiều khách du lịch đến vì được biết đến là "thánh địa" của một bộ anime nổi tiếng. Đừng bước vào đường ray hay lòng đường; hãy chụp từ vỉa hè. Đừng chụp khi người dân xung quanh lọt vào ảnh.',
          'लोकप्रिय एनिमेको तीर्थस्थलका रूपमा चिनिएकाले धेरै पर्यटक आउने रेल क्रसिङ हो। रेलमार्ग वा सडकमा नपस्नुहोस्; पैदलमार्गबाट फोटो खिच्नुहोस्। नजिकका मानिस फोटोमा आउने भए नखिच्नुहोस्।',
          'Perlintasan kereta yang banyak dikunjungi wisatawan karena dikenal sebagai lokasi ziarah anime populer. Jangan masuk ke rel atau jalan raya; memotretlah dari trotoar. Jangan memotret bila warga sekitar ikut terfoto.',
          'လူကြိုက်များတဲ့ အန်နီမေးရဲ့ သွားရောက်လည်ပတ်ရာ နေရာအဖြစ် လူသိများလို့ ခရီးသွားတွေ အများကြီး လာကြတဲ့ ရထားလမ်းကူး ဖြစ်ပါတယ်။ ရထားလမ်း ဒါမှမဟုတ် ကားလမ်းထဲ မဝင်ဘဲ လူသွားလမ်းကနေ ရိုက်ပါ။ အနီးက လူတွေ ပါသွားမယ်ဆိုရင် မရိုက်ပါနဲ့။') },
      { id: 'slope', kind: 'view', name: '{坂道|さかみち}', sources: ['enoden-please'],
        note: T('{踏切|ふみきり}と{海|うみ}が{見|み}える{坂|さか}です。{住|す}んでいる{人|ひと}の{車|くるま}も{通|とお}るので、{道|みち}の{端|はし}で{止|と}まりましょう。',
          'A slope where you can see the crossing and the sea. Local people\'s cars also pass, so stop at the edge of the road.',
          '可以看到道口和大海的坡道。居民的车也会经过，请在路边停下。',
          '건널목과 바다가 보이는 언덕길입니다. 주민의 차도 지나가니 길 가장자리에서 멈춰요.',
          'Con dốc có thể nhìn thấy đường ngang và biển. Xe của người dân cũng đi qua, nên hãy dừng lại ở mép đường.',
          'रेल क्रसिङ र समुद्र देखिने उकालो हो। स्थानीयका गाडी पनि गुड्छन्, त्यसैले बाटोको छेउमा रोकिनुहोस्।',
          'Tanjakan tempat perlintasan dan laut terlihat. Mobil warga juga lewat, jadi berhentilah di pinggir jalan.',
          'ရထားလမ်းကူးနဲ့ ပင်လယ်ကို မြင်ရတဲ့ ကုန်းဆင်းလမ်း ဖြစ်ပါတယ်။ ဒေသခံတွေရဲ့ ကားတွေလည်း ဖြတ်သွားလို့ လမ်းဘေးမှာ ရပ်ပါ။') },
      { id: 'beach', kind: 'beach', name: '{海岸|かいがん}', sources: [],
        note: T('{国道|こくどう}を{横断歩道|おうだんほどう}で{渡|わた}って、{階段|かいだん}で{砂浜|すなはま}へ{下|お}ります。',
          'Cross the national road at the crosswalk and go down the stairs to the beach.',
          '从人行横道穿过国道，走台阶下到沙滩。',
          '횡단보도로 국도를 건너 계단으로 모래사장에 내려갑니다.',
          'Băng qua quốc lộ ở vạch sang đường rồi đi xuống bậc thang ra bãi cát.',
          'जेब्रा क्रसिङबाट राष्ट्रिय सडक पार गरेर सिँढीबाट बालुवा तटमा झर्नुहोस्।',
          'Seberangi jalan nasional di zebra cross, lalu turun tangga ke pantai.',
          'လူကူးမျဉ်းကနေ အမြန်လမ်းမကို ဖြတ်ပြီး လှေကားနဲ့ သဲသောင်ပြင်ကို ဆင်းပါ။') }
    ]
  };

  /** 巡礼ルート（culture：2D の「文化の解説」にも出る）。距離は 3D の地図のルートの長さ */
  const ROUTE = {
    'suga-jinja': { m: 500, sources: ['suga-tofugu', 'suga-osm', 'suga-official-manners'],
      text: T('このステージの{巡礼|じゅんれい}ルートは{約|やく}500メートルです。{男坂|おとこざか}の{下|した}から{階段|かいだん}を{上|のぼ}り、{上|うえ}で{振|ふ}り{返|かえ}って{谷|たに}の{町|まち}を{見|み}ます。{足|あし}もとの{丸|まる}い{印|しるし}は{写真|しゃしん}を{撮|と}る{位置|いち}、{矢印|やじるし}は{向|む}きです。そのあと{鳥居|とりい}をくぐって{社殿|しゃでん}でお{参|まい}りし、{東福院坂|とうふくいんざか}まで{歩|ある}きます。',
        'The pilgrimage route on this stage is about 500 m. Climb the stairs from the bottom of Otokozaka and look back at the town in the valley from the top. The round mark at your feet shows where to take photos, and the arrow shows which way to face. Then pass through the torii, pray at the shrine and walk to Tofukuin-zaka.',
        '这个关卡的巡礼路线约500米。从男坂下面登上台阶，在上面回头眺望山谷里的街道。脚下的圆形标记是拍照的位置，箭头表示方向。之后穿过鸟居到社殿参拜，再走到东福院坂。',
        '이 스테이지의 순례 루트는 약 500m입니다. 오토코자카 아래에서 계단을 올라, 위에서 뒤돌아 골짜기의 동네를 봅니다. 발밑의 둥근 표시는 사진을 찍는 위치, 화살표는 방향입니다. 그다음 도리이를 지나 사전에서 참배하고 도후쿠인자카까지 걷습니다.',
        'Lộ trình hành hương ở màn này dài khoảng 500 m. Leo bậc thang từ chân Otokozaka, lên đến trên thì quay lại ngắm khu phố trong thung lũng. Dấu tròn dưới chân là vị trí chụp ảnh, mũi tên chỉ hướng. Sau đó đi qua cổng torii, cầu nguyện ở chính điện và đi bộ đến dốc Tofukuin.',
        'यो चरणको तीर्थयात्रा मार्ग करिब ५०० मिटर छ। ओतोकोजाकाको तलबाट सिँढी चढ्नुहोस्, माथि पुगेर फर्केर उपत्यकाको सहर हेर्नुहोस्। खुट्टामुनिको गोलो चिन्हले फोटो खिच्ने ठाउँ र तीरले दिशा देखाउँछ। त्यसपछि तोरीइ पार गरेर मन्दिरमा प्रार्थना गर्नुहोस् र तोफुकुइन उकालोसम्म हिँड्नुहोस्।',
        'Rute ziarah di tahap ini sekitar 500 m. Naiki tangga dari bawah Otokozaka, lalu dari atas menolehlah melihat kota di lembah. Tanda bulat di kaki Anda menunjukkan tempat memotret, dan panahnya menunjukkan arah. Lalu lewati torii, berdoa di aula kuil, dan berjalan ke Tofukuin-zaka.',
        'ဒီအဆင့်ရဲ့ ဘုရားဖူးလမ်းကြောင်းက မီတာ ၅၀၀ ခန့် ရှိပါတယ်။ အိုတိုကိုဇာကာ အောက်ကနေ လှေကားတက်ပြီး အပေါ်မှာ နောက်လှည့်ကာ ချိုင့်ဝှမ်းထဲက မြို့ကို ကြည့်ပါ။ ခြေထောက်အောက်က အဝိုင်းအမှတ်က ဓာတ်ပုံရိုက်ရမယ့်နေရာ၊ မြှားက ဦးတည်ရာ ဖြစ်ပါတယ်။ ပြီးရင် တိုရီအီကို ဖြတ်ပြီး နတ်ကွန်းမှာ ဆုတောင်းကာ တိုဖုကုအင်ဇာကာအထိ လမ်းလျှောက်ပါ။') },
    'toyosato-school': { m: 330, sources: ['toyosato-map', 'toyosato-kanko-info'],
      text: T('このステージの{巡礼|じゅんれい}ルートは{約|やく}330メートルです。{正門|せいもん}から{入|はい}り、{噴水|ふんすい}の{前|まえ}で{校舎|こうしゃ}の{正面|しょうめん}を{見|み}てから、{校舎|こうしゃ}の{階段|かいだん}、{講堂|こうどう}、{酬徳記念館|しゅうとくきねんかん}の{順|じゅん}に{回|まわ}ります。{観光案内所|かんこうあんないじょ}は{酬徳記念館|しゅうとくきねんかん}の{中|なか}にあります。',
        'The pilgrimage route on this stage is about 330 m. Enter from the main gate, look at the front of the school building from the fountain, then visit the staircase, the auditorium and the Shutoku Memorial Hall in that order. The tourist information office is inside the Shutoku Memorial Hall.',
        '这个关卡的巡礼路线约330米。从正门进入，在喷泉前看校舍正面，然后依次参观校舍楼梯、礼堂和酬德纪念馆。旅游咨询处在酬德纪念馆里。',
        '이 스테이지의 순례 루트는 약 330m입니다. 정문으로 들어가 분수 앞에서 교사 정면을 본 다음, 교사 계단, 강당, 슈토쿠 기념관 순서로 돕니다. 관광 안내소는 슈토쿠 기념관 안에 있습니다.',
        'Lộ trình hành hương ở màn này dài khoảng 330 m. Vào từ cổng chính, ngắm mặt tiền tòa nhà trường từ đài phun nước, rồi lần lượt tham quan cầu thang, giảng đường và Nhà tưởng niệm Shutoku. Quầy thông tin du lịch nằm trong Nhà tưởng niệm Shutoku.',
        'यो चरणको तीर्थयात्रा मार्ग करिब ३३० मिटर छ। मूल ढोकाबाट भित्र गएर फोहोराबाट विद्यालय भवनको अगाडिको भाग हेर्नुहोस्, त्यसपछि क्रमशः सिँढी, सभाहल र शुतोकु स्मारक भवन घुम्नुहोस्। पर्यटक सूचना केन्द्र शुतोकु स्मारक भवनभित्र छ।',
        'Rute ziarah di tahap ini sekitar 330 m. Masuk dari gerbang utama, lihat bagian depan gedung sekolah dari air mancur, lalu kunjungi tangga, aula, dan Gedung Peringatan Shutoku secara berurutan. Pusat informasi wisata ada di dalam Gedung Peringatan Shutoku.',
        'ဒီအဆင့်ရဲ့ ဘုရားဖူးလမ်းကြောင်းက မီတာ ၃၃၀ ခန့် ရှိပါတယ်။ ဂိတ်မကြီးကနေ ဝင်ပြီး ရေပန်းရှေ့ကနေ ကျောင်းအဆောက်အအုံရဲ့ ရှေ့မျက်နှာကို ကြည့်ပါ။ ပြီးရင် လှေကား၊ ခန်းမ၊ ရှူတိုကု အထိမ်းအမှတ်ခန်းမ အစဉ်လိုက် လည်ပါ။ ခရီးသွား သတင်းဌာနက ရှူတိုကု အထိမ်းအမှတ်ခန်းမထဲမှာ ရှိပါတယ်။') },
    'shimokitazawa': { m: 570, sources: ['shimo-ap-bocchi', 'shimo-jt-bocchi', 'shimo-os-bocchi', 'shimo-osm-poi'],
      text: T('このステージの{巡礼|じゅんれい}ルートは{約|やく}570メートルです。{小田急線|おだきゅうせん}の{東口|ひがしぐち}の{改札|かいさつ}から{南口|みなみぐち}の{商店街|しょうてんがい}、{井の頭線|いのかしらせん}の{高架|こうか}、{劇場|げきじょう}の{前|まえ}、{地下|ちか}のライブハウス、{下北線路街|しもきたせんろがい}の{空|あ}き{地|ち}の{順|じゅん}に{回|まわ}ります。アニメ「ぼっち・ざ・ろっく！」の{場面|ばめん}の{場所|ばしょ}として、{巡礼|じゅんれい}の{記事|きじ}で{紹介|しょうかい}されている{所|ところ}です。{足|あし}もとの{丸|まる}い{印|しるし}は{写真|しゃしん}を{撮|と}る{位置|いち}です。{店|みせ}や{住|す}んでいる{人|ひと}の{迷惑|めいわく}にならないように{歩|ある}きましょう。',
        'The pilgrimage route on this stage is about 570 m. From the Odakyu east-exit ticket gates, visit the south-exit shopping street, the Inokashira line viaduct, the front of the theater, the basement live house and the open space in Shimokita Senrogai, in that order. Pilgrimage articles introduce these as places from scenes in the anime "Bocchi the Rock!". The round mark at your feet shows where to take photos. Walk without bothering shops or residents.',
        '这个关卡的巡礼路线约570米。从小田急线东口检票口出发，依次去南口商店街、井之头线高架、剧场前、地下Live House和下北线路街的空地。这些地方在巡礼文章中被介绍为动画《孤独摇滚！》场景的地点。脚下的圆形标记是拍照的位置。请不要给商店和居民添麻烦。',
        '이 스테이지의 순례 루트는 약 570m입니다. 오다큐선 동쪽 출구 개찰구에서 남쪽 출구 상점가, 이노카시라선 고가, 극장 앞, 지하 라이브하우스, 시모키타 센로가이의 공터 순서로 돕니다. 애니메이션 "봇치 더 록!" 장면의 장소로 순례 기사에서 소개된 곳입니다. 발밑의 둥근 표시는 사진을 찍는 위치입니다. 가게나 주민에게 폐가 되지 않게 걸어요.',
        'Lộ trình hành hương ở màn này dài khoảng 570 m. Từ cửa soát vé phía đông tuyến Odakyu, lần lượt đến phố mua sắm cửa nam, cầu cạn tuyến Inokashira, trước nhà hát, live house dưới tầng hầm và bãi đất trống ở Shimokita Senrogai. Các bài viết hành hương giới thiệu đây là những nơi xuất hiện trong anime "Bocchi the Rock!". Dấu tròn dưới chân là vị trí chụp ảnh. Hãy đi lại mà không làm phiền cửa hàng hay người dân.',
        'यो चरणको तीर्थयात्रा मार्ग करिब ५७० मिटर छ। ओदाक्यु लाइनको पूर्वी निकासको टिकट गेटबाट क्रमशः दक्षिण निकासको बजार सडक, इनोकासिरा लाइनको अग्लो रेलमार्ग, थिएटरको अगाडि, भूमिगत लाइभ हाउस र शिमोकिता सेन्रोगाइको खुला ठाउँ जानुहोस्। तीर्थयात्राका लेखहरूले यी ठाउँलाई एनिमे "बोच्ची द रक!" का दृश्यका ठाउँका रूपमा परिचय गराएका छन्। खुट्टामुनिको गोलो चिन्ह फोटो खिच्ने ठाउँ हो। पसल र बासिन्दालाई बाधा नपुर्‍याई हिँड्नुहोस्।',
        'Rute ziarah di tahap ini sekitar 570 m. Dari gerbang tiket timur jalur Odakyu, kunjungi berurutan jalan pertokoan pintu selatan, jalur layang Inokashira, depan teater, live house di ruang bawah tanah, dan lapangan terbuka di Shimokita Senrogai. Artikel ziarah memperkenalkan tempat-tempat ini sebagai lokasi adegan anime "Bocchi the Rock!". Tanda bulat di kaki Anda adalah tempat memotret. Berjalanlah tanpa mengganggu toko atau warga.',
        'ဒီအဆင့်ရဲ့ ဘုရားဖူးလမ်းကြောင်းက မီတာ ၅၇၀ ခန့် ရှိပါတယ်။ အိုဒါကျူး ရထားလိုင်းရဲ့ အရှေ့ထွက်ပေါက် လက်မှတ်ဂိတ်ကနေ တောင်ဘက်ထွက်ပေါက် ဈေးလမ်း၊ အီနိုခါရှိရာ ရထားလမ်းမြင့်၊ ဇာတ်ရုံရှေ့၊ မြေအောက် လိုက်ဗ်ဟောက်စ်၊ ရှီမိုခိတာ ဆဲန်ရိုဂိုင်ရဲ့ ကွင်းပြင် ဆိုပြီး အစဉ်လိုက် သွားပါ။ ဘုရားဖူး ဆောင်းပါးတွေက ဒီနေရာတွေကို "Bocchi the Rock!" အန်နီမေးရဲ့ အခန်းတွေထဲက နေရာတွေအဖြစ် မိတ်ဆက်ထားပါတယ်။ ခြေထောက်အောက်က အဝိုင်းအမှတ်က ဓာတ်ပုံရိုက်ရမယ့် နေရာပါ။ ဆိုင်တွေနဲ့ နေထိုင်သူတွေကို အနှောင့်အယှက် မပေးဘဲ လျှောက်ပါ။') },
    'chichibu-bridge': { m: 2000, sources: ['chichibu-pref-bridge', 'chichibu-pref-fudasho', 'chichibu-pref-suinan'],
      text: T('このステージの{巡礼|じゅんれい}ルートは{札所|ふだしょ}までの{道|みち}を{入|い}れて{約|やく}2キロです。{旧秩父橋|きゅうちちぶばし}を{渡|わた}り、{河原|かわら}で3つの{秩父橋|ちちぶばし}を{見|み}てから、{武甲山|ぶこうさん}の{見|み}える{道|みち}、{札所|ふだしょ}20{番|ばん}の{岩之上堂|いわのうえどう}、19{番|ばん}の{龍石寺|りゅうせきじ}へ{行|い}きます。{旧秩父橋|きゅうちちぶばし}の{上|うえ}の{印|しるし}は{下流|かりゅう}（{北|きた}）を{向|む}いています。{秩父橋|ちちぶばし}には{駐車場|ちゅうしゃじょう}とトイレがありません。',
        'Including the roads to the pilgrimage temples, the route on this stage is about 2 km. Cross the old Chichibu Bridge, look at the three Chichibu Bridges from the riverbank, then go to the road with a view of Mt. Buko, Iwanoue-do (temple No. 20) and Ryusekiji (temple No. 19). The mark on the old bridge faces downstream (north). There is no parking or toilet at the Chichibu Bridge.',
        '包括去札所的路在内，这个关卡的路线约2公里。走过旧秩父桥，在河滩上看3座秩父桥，然后去能看到武甲山的路、20号札所岩之上堂和19号札所龙石寺。旧秩父桥上的标记朝向下游（北边）。秩父桥没有停车场和厕所。',
        '사찰까지 가는 길을 포함해 이 스테이지의 루트는 약 2km입니다. 구 지치부 다리를 건너 강가에서 3개의 지치부 다리를 본 다음, 부코산이 보이는 길, 20번 이와노우에도, 19번 류세키지로 갑니다. 구 지치부 다리 위의 표시는 하류(북쪽)를 향합니다. 지치부 다리에는 주차장과 화장실이 없습니다.',
        'Tính cả đường đến các chùa hành hương, lộ trình ở màn này dài khoảng 2 km. Đi qua cầu Chichibu cũ, ngắm ba cây cầu Chichibu từ bãi sông, rồi đến con đường nhìn thấy núi Buko, chùa Iwanoue-do (số 20) và chùa Ryusekiji (số 19). Dấu trên cầu cũ hướng về hạ lưu (phía bắc). Cầu Chichibu không có bãi đỗ xe và nhà vệ sinh.',
        'तीर्थ मन्दिरसम्मका बाटो समेत गरेर यो चरणको मार्ग करिब २ किलोमिटर छ। पुरानो चिचिबु पुल पार गर्नुहोस्, नदी किनारबाट तीनवटा चिचिबु पुल हेर्नुहोस्, त्यसपछि बुको हिमाल देखिने बाटो, २० नम्बरको इवानोउए-दो र १९ नम्बरको र्युसेकिजी जानुहोस्। पुरानो पुलमाथिको चिन्ह तल्लो धार (उत्तर) तिर फर्केको छ। चिचिबु पुलमा पार्किङ र शौचालय छैनन्।',
        'Termasuk jalan ke kuil ziarah, rute di tahap ini sekitar 2 km. Seberangi Jembatan Chichibu lama, lihat tiga Jembatan Chichibu dari tepi sungai, lalu pergi ke jalan dengan pemandangan Gunung Buko, Iwanoue-do (kuil No. 20), dan Ryusekiji (kuil No. 19). Tanda di jembatan lama menghadap ke hilir (utara). Di Jembatan Chichibu tidak ada tempat parkir dan toilet.',
        'ဘုရားဖူးကျောင်းတွေဆီ သွားတဲ့ လမ်းတွေ ပါအောင် ဒီအဆင့်ရဲ့ လမ်းကြောင်းက ၂ ကီလိုမီတာ ခန့် ရှိပါတယ်။ ချိချိဘု တံတားဟောင်းကို ဖြတ်ပြီး မြစ်ကမ်းကနေ ချိချိဘု တံတား ၃ စင်းကို ကြည့်ပါ။ ပြီးရင် ဗုကိုးတောင် မြင်ရတဲ့ လမ်း၊ အမှတ် ၂၀ အီဝါနိုဥအဲဒိုး၊ အမှတ် ၁၉ ရျူးဆဲကီဂျိ ကို သွားပါ။ တံတားဟောင်းပေါ်က အမှတ်က မြစ်အောက်ပိုင်း (မြောက်ဘက်) ကို မျက်နှာမူထားပါတယ်။ ချိချိဘု တံတားမှာ ကားရပ်နားရာနဲ့ အိမ်သာ မရှိပါ။') },
    'kamakura-koko-mae': { m: 280, sources: ['enoden-please', 'kanaloco-crossing'],
      text: T('このステージの{巡礼|じゅんれい}ルートは{約|やく}280メートルです。{駅|えき}のホームを{見|み}てから{線路|せんろ}{沿|ぞ}いの{道|みち}を{東|ひがし}へ{歩|ある}き、{踏切|ふみきり}の{手前|てまえ}から{坂道|さかみち}を{上|のぼ}ります。{坂|さか}の{歩道|ほどう}の{丸|まる}い{印|しるし}から、{踏切|ふみきり}と{海|うみ}の{方|ほう}を{見|み}ます。そのあと{踏切|ふみきり}と{横断歩道|おうだんほどう}を{渡|わた}り、{階段|かいだん}で{海岸|かいがん}へ{下|お}ります。{線路|せんろ}と{車道|しゃどう}には{入|はい}らないでください。',
        'The pilgrimage route on this stage is about 280 m. Look at the station platform, walk east along the road beside the tracks, and go up the slope just before the crossing. From the round mark on the slope\'s sidewalk, look toward the crossing and the sea. Then cross the railway crossing and the crosswalk, and go down the stairs to the beach. Do not step onto the tracks or the road.',
        '这个关卡的巡礼路线约280米。先看车站站台，然后沿铁路旁的路向东走，在道口前走上坡道。从坡道人行道上的圆形标记处，望向道口和大海。之后过道口和人行横道，走台阶下到海岸。请不要进入铁轨和车道。',
        '이 스테이지의 순례 루트는 약 280m입니다. 역 승강장을 본 다음 선로 옆길을 따라 동쪽으로 걷고, 건널목 앞에서 언덕길을 올라갑니다. 언덕 인도의 둥근 표시에서 건널목과 바다 쪽을 봅니다. 그다음 건널목과 횡단보도를 건너 계단으로 해안에 내려갑니다. 선로와 차도에는 들어가지 마세요.',
        'Lộ trình hành hương ở màn này dài khoảng 280 m. Ngắm sân ga, đi bộ về phía đông theo con đường cạnh đường ray, rồi leo con dốc ngay trước đường ngang. Từ dấu tròn trên vỉa hè của con dốc, hãy nhìn về phía đường ngang và biển. Sau đó băng qua đường ngang và vạch sang đường, rồi đi xuống bậc thang ra bờ biển. Đừng bước vào đường ray hay lòng đường.',
        'यो चरणको तीर्थयात्रा मार्ग करिब २८० मिटर छ। स्टेसनको प्लेटफर्म हेरेर रेलमार्गको छेउको बाटो हुँदै पूर्वतिर हिँड्नुहोस्, र रेल क्रसिङअघि उकालो चढ्नुहोस्। उकालोको पैदलमार्गमा रहेको गोलो चिन्हबाट रेल क्रसिङ र समुद्रतिर हेर्नुहोस्। त्यसपछि रेल क्रसिङ र जेब्रा क्रसिङ पार गरेर सिँढीबाट समुद्र तटमा झर्नुहोस्। रेलमार्ग र सडकमा नपस्नुहोस्।',
        'Rute ziarah di tahap ini sekitar 280 m. Lihat peron stasiun, berjalanlah ke timur di jalan samping rel, lalu naiki tanjakan tepat sebelum perlintasan. Dari tanda bulat di trotoar tanjakan, lihatlah ke arah perlintasan dan laut. Lalu seberangi perlintasan dan zebra cross, dan turuni tangga ke pantai. Jangan masuk ke rel atau jalan raya.',
        'ဒီအဆင့်ရဲ့ ဘုရားဖူးလမ်းကြောင်းက မီတာ ၂၈၀ ခန့် ရှိပါတယ်။ ဘူတာစင်္ကြံကို ကြည့်ပြီး ရထားလမ်းဘေးက လမ်းအတိုင်း အရှေ့ဘက်ကို လျှောက်ပါ၊ ရထားလမ်းကူးရှေ့ကနေ ကုန်းဆင်းလမ်းကို တက်ပါ။ ကုန်းလမ်းရဲ့ လူသွားလမ်းပေါ်က အဝိုင်းအမှတ်ကနေ ရထားလမ်းကူးနဲ့ ပင်လယ်ဘက်ကို ကြည့်ပါ။ ပြီးရင် ရထားလမ်းကူးနဲ့ လူကူးမျဉ်းကို ဖြတ်ပြီး လှေကားနဲ့ ကမ်းခြေကို ဆင်းပါ။ ရထားလမ်းနဲ့ ကားလမ်းထဲ မဝင်ပါနဲ့။') }
  };

  Object.keys(DEST).forEach((sid) => {
    const spot = D.spots.find((s) => s.id === sid);
    if (!spot) return;
    spot.destinations = DEST[sid];
    const r = ROUTE[sid];
    spot.route = { lengthM: r.m, dest: DEST[sid].map((d) => d.id) };
    spot.culture = (spot.culture || []).concat([{ id: 'pilgrim-route', title: '{巡礼|じゅんれい}ルート', text: r.text, sources: r.sources }]);
  });
})();
