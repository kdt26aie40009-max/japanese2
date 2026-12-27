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
})();
