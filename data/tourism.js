/**
 * 3D 日本観光の学習教材（カテゴリー：日本の有名観光地）。状態：案（レビュー待ち）。
 * 最初の試作ステージは伏見稲荷大社。アニメの聖地巡礼はまだ扱わない。
 *
 * tourism: {
 *   categories: [{ id, name: { ja, en, zh, ko, vi, ne, id } }],
 *   sources: [{ id, title, url, checkedAt, note }],     // 事実の出典（確認日つき）
 *   spots: [{
 *     id, category, icon, jlpt, difficulty (1〜3), status,
 *     title（ふりがな記法 {漢字|かんじ}）, subtitle: { en, ... },
 *     area: { ja, en, ... },
 *     summary: { ja, en, ... },
 *     checkpoints: [{ id, name, note: { ja, ... }, sources }],   // 3D ステージの立ち寄り地点
 *     culture: [{ id, title, text: { ja, ... }, sources }],      // 文化解説
 *     vocab: [{ id, jp, jlpt, meaning: { en, ... } }],
 *     conversations: [ conversations.js と同じ形 ],              // 会話練習（talk 画面の形式）
 *     quiz: [{ id, q, choices, answer, explain: { ja, ... } }],  // answer は choices の番号
 *     missions: [{ id, order, checkpoint, type, ref, title, goal: { ja, ... } }],
 *     manners: [{ id, text: { ja, ... }, sources }],
 *     assets: { policy, avoid },                                  // 3D 素材の注意（実装は担当外）
 *     review: { status, needs }
 *   }]
 * }
 *
 * 方針：
 * - 事実は公式サイトで確認し、sources の id で出典をたどれるようにする。数字は変わることがあるので確認日を残す。
 * - 会話は練習用の創作。金額などは「例」であり、実際の料金ではない。
 * - クイズの答えになる言葉には、問題文でふりがなを付けない（読み方を問う問題で答えが見えないように）。
 * - 現在地（GPS）は使わない。ミッションはアプリ内の 3D / 2D ステージで完結する。
 * - コインの報酬額はゲーム担当（Claude 3）が決めるので、ここには書かない。
 * - 既存の id は保存データで使われる可能性があるので、公開後は変えないこと。
 */
(function () {
  /** 6言語の意味 */
  const M = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });
  /** 日本語 + 6言語 */
  const T = (ja, en, zh, ko, vi, ne, id) => ({ ja, en, zh, ko, vi, ne, id });

  const CHECKED = '2026-12-10';
  /** 2026-12-11 の再調査で確認した出典（C2-TOURISM-CONTENT-QA-003） */
  const RECHECKED = '2026-12-11';
  /** 2026-12-13 に公式ページの題名・記載内容を照合した出典（C2-TOURISM-SOURCES-004） */
  const VERIFIED = '2026-12-13';

  IJC.registerData('tourism', {
    categories: [
      { id: 'famous', name: T('{日本|にほん}の{有名|ゆうめい}な{観光地|かんこうち}', 'Famous places in Japan', '日本著名景点', '일본의 유명 관광지', 'Địa điểm du lịch nổi tiếng của Nhật Bản', 'जापानका प्रसिद्ध पर्यटकीय स्थल', 'Tempat wisata terkenal di Jepang') }
    ],

    sources: [
      { id: 'inari-about', title: '伏見稲荷大社 公式サイト「伏見稲荷大社とは」', url: 'https://inari.jp/about/', checkedAt: CHECKED, note: '全国の稲荷社の総本宮、和銅4年（711）2月初午の日に稲荷山へ鎮座' },
      { id: 'inari-faq', title: '伏見稲荷大社 公式サイト「よくあるご質問」', url: 'https://inari.jp/about/faq/', checkedAt: CHECKED, note: '狐はお使い（眷族）で稲荷大神は狐ではない、鳥居奉納は江戸時代以降・約1万基、朱色、稲荷社は約3万社' },
      { id: 'inari-senbon', title: '伏見稲荷大社 公式サイト「千本鳥居」', url: 'https://inari.jp/sp/map/spot_07/', checkedAt: CHECKED, note: '稲荷塗（朱）、鳥居奉納の信仰は江戸時代に興る' },
      { id: 'inari-okusha', title: '伏見稲荷大社 公式サイト「奥社奉拝所」', url: 'https://inari.jp/sp/map/spot_08/', checkedAt: CHECKED, note: '千本鳥居をぬけたところ、おもかる石' },
      { id: 'inari-map', title: '伏見稲荷大社 公式サイト「大社マップ」', url: 'https://inari.jp/trip/map01/', checkedAt: CHECKED, note: '楼門（天正17年・1589）、本殿、一ノ峰（標高233m）' },
      { id: 'inari-request', title: '伏見稲荷大社 公式サイト「ご参拝の皆様へ」', url: 'https://inari.jp/request/', checkedAt: CHECKED, note: '指定の休憩所以外での飲食、ドローン、営業目的の撮影、狭い参道での通行妨害、野生動物への餌やりなどを禁止' },
      { id: 'inari-access', title: '伏見稲荷大社 公式サイト「交通アクセス」', url: 'https://inari.jp/access/', checkedAt: CHECKED, note: 'JR奈良線 稲荷駅下車すぐ、京阪本線 伏見稲荷駅から徒歩5分' },
      { id: 'jinja-sanpai', title: '神社本庁「参拝方法」「手水舎について」', url: 'https://www.jinjahoncho.or.jp/omairi/sanpai/', checkedAt: VERIFIED, note: '2026-12-10・12-11・12-13 とも HTTP 503 で開けなかった（未確認・教材の根拠には使わない）。参拝作法は meiji-sanpai（明治神宮公式）で確認した' },
      { id: 'meiji-sanpai', title: '明治神宮 公式サイト「ご参拝の方へ」（参拝の作法）', url: 'https://www.meijijingu.or.jp/sanpai/2.php', checkedAt: CHECKED, note: '参拝の作法「二拝二拍手一拝」（2回お辞儀、胸の前で2回拍手、1回深いお辞儀）。手水：最初に両手を清める → 両手に水をためて口をすすぐ → 再度両手を清める。左右の細かい順番は本文にない' },
      { id: 'senso-about', title: '浅草寺 公式サイト「浅草寺を知る」（縁起）', url: 'https://www.senso-ji.jp/about/', checkedAt: CHECKED, note: '推古天皇36年（628）3月18日、檜前浜成・竹成兄弟が宮戸川（今の隅田川）で網にかかった観音像を見つけたと伝わる' },
      { id: 'senso-kaminarimon', title: '浅草寺 公式サイト「雷門」', url: 'https://www.senso-ji.jp/guide/guide01.html', checkedAt: CHECKED, note: '正式名称は風雷神門、左右に風神・雷神、大提灯は高さ3.9m・幅3.3m・約700kg' },
      { id: 'senso-nakamise', title: '浅草寺 公式サイト「仲見世」', url: 'https://www.senso-ji.jp/guide/guide02.html', checkedAt: CHECKED, note: '雷門から宝蔵門まで約250m、貞享2年（1685）頃が発祥といわれる' },
      { id: 'senso-faq', title: '浅草寺 公式サイト「よくあるご質問」', url: 'https://www.senso-ji.jp/faq/', checkedAt: VERIFIED, note: '本尊は聖観世音菩薩（秘仏）。合掌して「南無観世音菩薩」と唱える。おみくじは観音百籤で凶が多いといわれ、凶は境内の所定の場所に結ぶ（2026-12-13 再確認。具体的な場所の名前はない）。食べ歩きについての記載はない' },
      { id: 'senso-howto', title: '浅草寺 公式サイト「お水舎での作法」', url: 'https://www.senso-ji.jp/visit/howto.html', checkedAt: CHECKED, note: '右手で柄杓 → 左手を清める → 右手 → 左手に水を受けて口をすすぐ。柄杓に口を付けない' },
      { id: 'nara-pref-deer', title: '奈良県 奈良公園クイックガイド「奈良公園の鹿」', url: 'https://www.pref.nara.lg.jp/site/park/1003.html', checkedAt: CHECKED, note: '国の天然記念物の野生動物。鹿せんべい以外を与えない。春日大社の神（武甕槌命）が白いシカに乗って来た伝説。1,687頭（令和8年7月の調査）' },
      { id: 'naradeer-keihatsu', title: '奈良の鹿愛護会「広報啓発」', url: 'https://naradeer.com/about/keihatsu.html', checkedAt: CHECKED, note: 'かむ・たたく・突く・突進に注意。じらさずすばやく与える。6月は出産前後のメス、11月は発情期のオスが気性が荒い。ゴミは持ち帰る' },
      { id: 'naradeer-ecology', title: '奈良の鹿愛護会「行動・生態」', url: 'https://naradeer.com/learning/ecology.html', checkedAt: CHECKED, note: '主食は公園に自生するノシバ。鹿せんべいはおやつで、砂糖や香辛料は入っていない' },
      { id: 'todaiji-kids', title: '東大寺 公式サイト「東大寺KID\'S 大仏さまについて」', url: 'https://www.todaiji.or.jp/kids/kids2-1.html', checkedAt: VERIFIED, note: '2026-12-10・12-11・12-13 とも本文が文字化けし（12-13 は HTTP 200）、数字（745・752・15）しか読めない。教材の根拠には使わず、todaiji-history・todaiji-daibutsuden-ja を使う（745年は「造立開始」ではなく「再開」）' },
      { id: 'todaiji-history', title: '東大寺 公式サイト「奈良時代 創建」', url: 'https://www.todaiji.or.jp/history/narajidai/', checkedAt: CHECKED, note: '天平15年（743）紫香楽宮で聖武天皇が盧舎那大仏造顕の詔。天平17年（745）の平城還都以来、造立を再開。天平勝宝4年（752）4月に開眼供養会' },
      { id: 'todaiji-daibutsuden-ja', title: '東大寺 公式サイト「大仏殿」', url: 'https://www.todaiji.or.jp/information/daibutsuden/', checkedAt: CHECKED, note: '盧舎那仏 像高14.98m。752年に開眼供養会' },
      { id: 'todaiji-faq', title: '東大寺 公式サイト「よくある質問」', url: 'https://www.todaiji.or.jp/faq/', checkedAt: CHECKED, note: '天平勝宝4年（752）4月9日に開眼供養会' },
      { id: 'todaiji-daibutsuden', title: '東大寺 公式サイト「Daibutsu-den」（英語）', url: 'https://www.todaiji.or.jp/en/information/daibutsuden/', checkedAt: CHECKED, note: '高さ48.742m。現在の建物は江戸時代のもの' },
      { id: 'bunka-whs', title: '文化庁「我が国の世界遺産一覧」', url: 'https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/', checkedAt: CHECKED, note: '古都奈良の文化財 平成10年（1998）記載・文化遺産。富士山‐信仰の対象と芸術の源泉‐ 平成25年（2013）記載・文化遺産・山梨県・静岡県' },
      { id: 'himeji-whs', title: '姫路市「世界遺産姫路城」', url: 'https://www.city.himeji.lg.jp/kanko/0000001645.html', checkedAt: CHECKED, note: '「白鷺城（はくろじょう、しらさぎじょう）」の愛称。平成5年（1993）12月11日、法隆寺地域の仏教建造物とともに日本初の世界遺産。82棟が17世紀初期の配置と状態をほぼ保つ' },
      { id: 'himeji-tenshu', title: '姫路市「姫路城大天守」', url: 'https://www.city.himeji.lg.jp/kanko/0000001674.html', checkedAt: CHECKED, note: '5重6階地下1階、千鳥破風・唐破風、白漆喰総塗籠造の白壁' },
      { id: 'himeji-history', title: '姫路城公式サイト「姫路城の歴史」', url: 'https://www.city.himeji.lg.jp/castle/0000007750.html', checkedAt: CHECKED, note: '1346年赤松貞範が築城、1580年羽柴秀吉が3層の天守、1601〜1609年池田輝政が大改築、1617年本多忠政が三の丸・西の丸などを増築' },
      { id: 'himeji-enjoy', title: '姫路城公式サイト「城の楽しみ方」', url: 'https://www.city.himeji.lg.jp/castle/0000007738.html', checkedAt: CHECKED, note: '菱の門：冠木に木彫りの菱の紋、城内で最も大きな門' },
      { id: 'himeji-faq', title: '姫路城便覧「よくあるご質問」', url: 'https://www.himejicastle.jp/faq.html', checkedAt: CHECKED, note: '天守群の見学は約1時間、混雑時は1時間程度の待ち時間。階段は非常に急で狭い。建物内で一脚・三脚・自撮り棒は禁止。ゴミ箱はなく持ち帰り。令和8年3月1日から有料区域はペット不可' },
      { id: 'himeji-shoes', title: '姫路城公式サイト「見学にあたってのお願い（靴袋をご持参ください）」', url: 'https://www.city.himeji.lg.jp/castle/0000022811.html', checkedAt: CHECKED, note: '大天守の建物内は土足禁止で入口で靴を脱ぐ。靴袋の持参を案内（袋の配布方法は変わることがあるため教材では扱わない）' },
      { id: 'dotonbori-about', title: '道頓堀商店会 公式サイト「道頓堀について」', url: 'https://www.dotonbori.or.jp/ja/about/index.html', checkedAt: VERIFIED, note: '（2026-12-13 照合：題名「道頓堀について | 道頓堀商店会」、名前は「安井道頓」で統一）1612年に安井道頓が私財をなげうち南堀河の開削に着手。大坂夏の陣で道頓は戦死し、従弟の道卜が工事を引き継ぎ1615年に完成、「道頓堀」と名付けた。1626年頃に芝居小屋が移り芝居町に。「大阪は『食い倒れ』といわれます」。串カツ店の「二度付けあかん」の看板' },
      { id: 'dotonbori-chrono', title: '道頓堀商店会 公式サイト「道頓堀年表」', url: 'https://www.dotonbori.or.jp/ja/chronological/index.html', checkedAt: VERIFIED, note: '（2026-12-13 照合：題名「道頓堀年表 | 道頓堀商店会」）1612年（慶長17）成安道頓らが南堀河（道頓堀）の開削着工。1615年 大坂夏の陣で道頓戦死、松平忠明が開発の継続を指示（「道頓堀について」は従弟の道卜が引き継いだと書く）。1626年頃 芝居小屋が移転。1925年 鉄筋コンクリートの戎橋が完成。2005年 とんぼりリバーウォークが戎橋から太左衛門橋まで開通' },
      { id: 'osaka-info-dotonbori', title: '大阪観光局 OSAKA-INFO「道頓堀 観光ガイド｜巨大看板とグルメを満喫！大阪ミナミの人気スポット」', url: 'https://osaka-info.jp/spot/dotonbori/', checkedAt: VERIFIED, note: '（2026-12-13 照合：名前は「安井道頓（やすい・どうとん）」）大阪市中央区。慶長17年（1612）に私財をなげうって川を開削した安井道頓。食とライブエンターテインメントの街。川面の遊歩道・とんぼりリバーウオーク。戎橋近くに劇場（松竹座）' },
      { id: 'mlit-dotonbori', title: '観光庁 地域観光資源の多言語解説文データベース「道頓堀」', url: 'https://www.mlit.go.jp/tagengo-db/en/R4-00636.html', checkedAt: CHECKED, note: '大阪名物として、鉄板で焼きたてにマヨネーズと青のりをかけるたこ焼き・お好み焼き、串カツなど。1703年に竹本座で「曽根崎心中」初演。串カツ店の看板にソースは一度だけ浸けるよう客に伝える描写。名前は道頓にちなむとみられる' },
      { id: 'yamanashi-fuji-whs', title: '山梨県「世界遺産『富士山-信仰の対象と芸術の源泉』」', url: 'https://www.pref.yamanashi.jp/miryoku/fujisan/heritage.html', checkedAt: CHECKED, note: '標高3,776m、日本一の高さ。平成25年6月、第37回世界遺産委員会で登録決定。噴火を繰り返す富士山を神が宿る山として畏れ、噴火を鎮めるため麓に浅間神社を建立。葛飾北斎『冨嶽三十六景』、歌川広重などが様々な場所から見た富士山を描いた' },
      { id: 'shizuoka-fuji-whs', title: '静岡県「世界遺産富士山について」', url: 'https://www.pref.shizuoka.jp/kankosports/kanko/mtfuji/1002809/1002802/1019031.html', checkedAt: CHECKED, note: '平成25年6月、第37回世界遺産委員会で文化遺産に登録。噴火を鎮めるための浅間神社。詩歌・絵画・小説などの主題' },
      { id: 'shizuoka-fuji-assets', title: '静岡県「構成資産の紹介」', url: 'https://www.pref.shizuoka.jp/kankosports/kanko/mtfuji/1002809/1002802/1020132.html', checkedAt: CHECKED, note: '所在地：静岡県・山梨県。構成資産に山中湖・河口湖・忍野八海・三保松原・富士山本宮浅間大社・北口本宮冨士浅間神社など。富士山本宮浅間大社は浅間神社の総本宮' },
      { id: 'fujisan-climb-know', title: '富士登山オフィシャルサイト「登山前に知っておくべきこと」', url: 'https://www.fujisan-climb.jp/things-to-know-before-climbing', checkedAt: CHECKED, note: '標高3,776m。山頂は夏でも真冬並みの気温、日の出前は0度近く。五合目などの山麓と山頂では天候・気温に大きな差があり、急変は日常茶飯事。登山靴・雨具（上下セパレート）・防寒着の携行は必須。トップページは「2026年登山シーズンは終了」' },
      { id: 'yamanashi-tozan-r8', title: '山梨県「令和8年度の富士登山について」', url: 'https://www.pref.yamanashi.jp/fujisan/annzenn/documents/r8fujitozan.html', checkedAt: CHECKED, note: '令和8年度の吉田ルート：登山シーズン7月1日〜9月10日、通行料4,000円、14時〜翌3時ゲート閉鎖、1日4,000人まで（山小屋宿泊者除く）。高山病（低圧・低酸素で吐き気・頭痛・めまい）。年度ごとに変わるため教材に日付・金額は書かない' },
      { id: 'kotobank-yasui-doton', title: 'コトバンク「安井道頓(ヤスイドウトン)とは？ 意味や使い方」（日本大百科全書・日本人名大辞典+Plus ほか）', url: 'https://kotobank.jp/word/%E5%AE%89%E4%BA%95%E9%81%93%E9%A0%93', checkedAt: VERIFIED, note: '（2026-12-13 照合）見出しはどの事典も「安井道頓」。日本大百科全書（岡本良一）は通説を安井姓としつつ「近時、…成安道頓が正しいとする説が有力」。日本人名大辞典+Plus は「名は成安。一説に姓が成安とも」。成安の読みの記載はない。どちらが正しいかは確定していないので、教材は通称の「安井道頓」を使い「名前には別の説もある」とだけ書く' },
      { id: 'gsi-mountains', title: '国土地理院「日本の主な山岳標高（１００３山）」', url: 'https://www.gsi.go.jp/kihonjohochousa/kihonjohochousa41139.html', checkedAt: VERIFIED, note: '（2026-12-13 照合：題名と「2026年3月31日版」を確認。富士山の値は 2026-12-11 に CSV で確認）2026年3月31日版の一覧（CSV：https://www.gsi.go.jp/KOKUJYOHO/MOUNTAIN/1003zan20260331.csv）で富士山は 3776（m、整数表記）。小数の値は一覧にない。CSV は文字化けし、山頂名の欄は読めなかった' },
      { id: 'osaka-city-waterfront', title: '大阪市「道頓堀川の水辺整備」', url: 'https://www.city.osaka.lg.jp/kensetsu/page/0000010881.html', checkedAt: VERIFIED, note: '（2026-12-13 照合：題名「大阪市：道頓堀川の水辺整備」、「平成16年12月に…完成」）とんぼりリバーウォークは戎橋〜太左衛門橋の区間が平成16年（2004）12月に完成、片側約8m幅の上下2段。太左衛門橋付近に船着き場。商店会の年表（dotonbori-chrono）は2005年としていて年が食い違うため、教材には年を書かない' },
      { id: 'osaka-city-dotonbori-safety', title: '大阪市「道頓堀川への飛び込みや戎橋などの橋上での飛び跳ねはやめましょう」', url: 'https://www.city.osaka.lg.jp/kensetsu/page/0000449103.html', checkedAt: VERIFIED, note: '（2026-12-13 照合：題名を確認、掲載日 2026年11月11日）橋や水辺遊歩道から川へ飛び込むのは非常に危険としてやめるよう呼びかけ、過去に死傷者が出ていると記載。戎橋付近の水深は約3.5m、冬は水温10℃未満、船の往来が多い。橋の上の飛び跳ねも通行の妨げで危険。条例・法律の名前は挙げていない（「禁止」とは書かない）' }
    ],

    spots: [
      {
        id: 'fushimi-inari', category: 'famous', icon: '⛩️', jlpt: 'N5', difficulty: 1, status: 'draft',
        title: '{伏見稲荷大社|ふしみいなりたいしゃ}',
        subtitle: M('Fushimi Inari Taisha', '伏见稻荷大社', '후시미이나리 신사', 'Đền Fushimi Inari', 'फुसिमी इनारी तइशा', 'Kuil Fushimi Inari'),
        area: T('{京都府|きょうとふ}{京都市|きょうとし}', 'Kyoto City, Kyoto Prefecture', '京都府京都市', '교토부 교토시', 'Thành phố Kyoto, tỉnh Kyoto', 'क्योटो सहर, क्योटो प्रिफेक्चर', 'Kota Kyoto, Prefektur Kyoto'),
        summary: T(
          '{伏見稲荷大社|ふしみいなりたいしゃ}は{京都|きょうと}にある{神社|じんじゃ}です。{赤|あか}い{鳥居|とりい}がたくさん{並|なら}ぶ「{千本鳥居|せんぼんとりい}」が{有名|ゆうめい}です。',
          'Fushimi Inari Taisha is a Shinto shrine in Kyoto. It is famous for "Senbon Torii," paths lined with many red torii gates.',
          '伏见稻荷大社是位于京都的神社，以排列着众多红色鸟居的"千本鸟居"而闻名。',
          '후시미이나리 신사는 교토에 있는 신사입니다. 붉은 도리이가 줄지어 늘어선 "센본도리이"로 유명합니다.',
          'Fushimi Inari Taisha là một đền Thần đạo ở Kyoto. Nơi đây nổi tiếng với "Senbon Torii" – con đường có rất nhiều cổng torii màu đỏ.',
          'फुसिमी इनारी तइशा क्योटोमा रहेको एउटा सिन्तो मन्दिर हो। धेरै रातो तोरी ढोकाहरू लहरै रहेको "सेन्बोन तोरी" का लागि यो प्रसिद्ध छ।',
          'Fushimi Inari Taisha adalah kuil Shinto di Kyoto. Kuil ini terkenal dengan "Senbon Torii", jalan yang dipenuhi banyak gerbang torii merah.'
        ),

        // 3D ステージの立ち寄り地点（順番どおりに歩く一本道を想定。位置は 3D 担当が自由に配置）
        checkpoints: [
          {
            id: 'romon', name: '{楼門|ろうもん}',
            note: T('{神社|じんじゃ}の{入|い}り{口|ぐち}にある{大|おお}きな{門|もん}です。', 'A large gate at the entrance of the shrine.', '神社入口处的大门。', '신사 입구에 있는 큰 문입니다.', 'Cổng lớn ở lối vào của đền.', 'मन्दिरको प्रवेशद्वारमा रहेको ठूलो ढोका।', 'Gerbang besar di pintu masuk kuil.'),
            sources: ['inari-map']
          },
          {
            id: 'temizuya', name: '{手水舎|ちょうずや}',
            note: T('お{参|まい}りの{前|まえ}に{手|て}と{口|くち}を{清|きよ}める{場所|ばしょ}です。', 'A place to purify your hands and mouth before praying.', '参拜前洗手漱口、净化身心的地方。', '참배 전에 손과 입을 깨끗이 하는 곳입니다.', 'Nơi rửa tay và súc miệng để thanh tẩy trước khi viếng đền.', 'पूजा गर्नुअघि हात र मुख शुद्ध गर्ने ठाउँ।', 'Tempat menyucikan tangan dan mulut sebelum berdoa.'),
            sources: ['meiji-sanpai', 'jinja-sanpai']
          },
          {
            id: 'honden', name: '{本殿|ほんでん}',
            note: T('{神様|かみさま}がまつられている{中心|ちゅうしん}の{建物|たてもの}です。{前|まえ}でお{参|まい}りします。', 'The main hall where the deity is enshrined. You pray in front of it.', '供奉神明的主殿，在殿前参拜。', '신을 모신 중심 건물입니다. 앞에서 참배합니다.', 'Chính điện, nơi thờ vị thần. Mọi người cầu nguyện ở phía trước.', 'देवता राखिएको मुख्य भवन। यसको अगाडि पूजा गरिन्छ।', 'Bangunan utama tempat dewa dipuja. Orang berdoa di depannya.'),
            sources: ['inari-map']
          },
          {
            id: 'senbon-torii', name: '{千本鳥居|せんぼんとりい}',
            note: T('{朱色|しゅいろ}の{鳥居|とりい}がトンネルのように{続|つづ}く{道|みち}です。', 'A path where vermilion torii gates continue like a tunnel.', '朱红色鸟居像隧道一样连绵不断的小路。', '주홍색 도리이가 터널처럼 이어지는 길입니다.', 'Con đường với những cổng torii màu đỏ son nối tiếp nhau như một đường hầm.', 'सिन्दुरे रङका तोरी ढोकाहरू सुरुङजस्तै लगातार रहेको बाटो।', 'Jalan dengan gerbang torii merah terang yang berderet seperti terowongan.'),
            sources: ['inari-senbon', 'inari-faq']
          },
          {
            id: 'okusha', name: '{奥社奉拝所|おくしゃほうはいしょ}',
            note: T('{千本鳥居|せんぼんとりい}をぬけたところにあります。「おもかる{石|いし}」があります。', 'Located at the end of Senbon Torii. The "Omokaru stone" is here.', '位于千本鸟居的尽头，那里有"轻重石"。', '센본도리이를 지나면 있습니다. "오모카루 돌"이 있습니다.', 'Nằm ở cuối Senbon Torii. Ở đây có "hòn đá Omokaru".', 'सेन्बोन तोरी पार गरेपछि आउँछ। यहाँ "ओमोकारु ढुङ्गा" छ।', 'Terletak di ujung Senbon Torii. Di sini ada "batu Omokaru".'),
            sources: ['inari-okusha']
          },
          {
            id: 'juyosho', name: '{授与所|じゅよしょ}',
            note: T('お{守|まも}りやおみくじを{受|う}ける{場所|ばしょ}です。（{一般的|いっぱんてき}な{説明|せつめい}。{場所|ばしょ}は 3D {上|じょう}の{例|れい}）', 'Where you receive amulets and fortune slips. (General description; the location is an example in 3D.)', '求取护身符和神签的地方。（一般性说明，3D中的位置为示例）', '부적과 오미쿠지를 받는 곳입니다. (일반적인 설명이며, 3D상의 위치는 예시)', 'Nơi nhận bùa hộ mệnh và quẻ omikuji. (Mô tả chung; vị trí trong 3D chỉ là ví dụ.)', 'ताबिज र ओमिकुजी लिने ठाउँ। (सामान्य विवरण; 3D मा स्थान उदाहरण मात्र हो।)', 'Tempat menerima jimat dan kertas ramalan. (Penjelasan umum; lokasi di 3D hanya contoh.)'),
            sources: []
          }
        ],

        culture: [
          {
            id: 'sohonsha', title: 'お{稲荷|いなり}さんの{総本宮|そうほんぐう}',
            text: T(
              '{日本|にほん}には「お{稲荷|いなり}さん」とよばれる{神社|じんじゃ}が{約|やく}3{万|まん}あるといわれます。{伏見稲荷大社|ふしみいなりたいしゃ}は、その{中心|ちゅうしん}の「{総本宮|そうほんぐう}」です。711{年|ねん}に{稲荷山|いなりやま}にまつられたと{伝|つた}えられています。',
              'There are said to be about 30,000 Inari shrines in Japan. Fushimi Inari Taisha is their head shrine. According to tradition, the deity was enshrined on Mt. Inari in 711.',
              '据说日本约有3万座被称为"稻荷"的神社，伏见稻荷大社是它们的总本宫。相传于711年供奉于稻荷山。',
              '일본에는 "오이나리상"이라 불리는 신사가 약 3만 곳 있다고 합니다. 후시미이나리 신사는 그 중심인 "총본궁"입니다. 711년에 이나리산에 모셔졌다고 전해집니다.',
              'Người ta nói Nhật Bản có khoảng 30.000 đền Inari. Fushimi Inari Taisha là đền chính của tất cả các đền đó. Theo truyền thuyết, vị thần được thờ trên núi Inari vào năm 711.',
              'जापानमा "ओइनारी-सान" भनिने करिब ३०,००० मन्दिर छन् भनिन्छ। फुसिमी इनारी तइशा ती सबैको मुख्य मन्दिर हो। परम्पराअनुसार ७११ सालमा इनारी पहाडमा देवता स्थापना गरिएको थियो।',
              'Konon ada sekitar 30.000 kuil Inari di Jepang. Fushimi Inari Taisha adalah kuil induknya. Menurut tradisi, dewanya mulai dipuja di Gunung Inari pada tahun 711.'
            ),
            sources: ['inari-about', 'inari-faq']
          },
          {
            id: 'torii', title: '{千本鳥居|せんぼんとりい}と{朱色|しゅいろ}',
            text: T(
              '{願|ねが}いがかなったお{礼|れい}に{鳥居|とりい}を{奉納|ほうのう}する{習慣|しゅうかん}が、{江戸時代|えどじだい}から{広|ひろ}がりました。{今|いま}は{山|やま}の{参道|さんどう}に{約|やく}1{万|まん}の{鳥居|とりい}があります。{朱色|しゅいろ}は{明|あか}るい{希望|きぼう}や{命|いのち}の{力|ちから}を{表|あらわ}す{色|いろ}とされています。',
              'From the Edo period, people began offering torii gates to give thanks when their wishes came true. Today there are about 10,000 torii along the mountain paths. The vermilion color is said to express bright hope and the power of life.',
              '从江户时代起，人们为了答谢愿望实现而供奉鸟居的习俗逐渐普及。如今山上的参道上约有1万座鸟居。朱红色被认为象征光明的希望和生命的力量。',
              '소원이 이루어진 것에 감사하며 도리이를 봉납하는 풍습이 에도 시대부터 퍼졌습니다. 지금은 산의 참배길에 약 1만 개의 도리이가 있습니다. 주홍색은 밝은 희망과 생명의 힘을 나타내는 색이라고 합니다.',
              'Từ thời Edo, tục dâng cổng torii để tạ ơn khi điều ước thành hiện thực đã trở nên phổ biến. Ngày nay có khoảng 10.000 cổng torii dọc các con đường trên núi. Màu đỏ son được cho là tượng trưng cho hy vọng tươi sáng và sức sống.',
              'इच्छा पूरा भएपछि धन्यवादस्वरूप तोरी चढाउने चलन एदो कालदेखि फैलियो। अहिले पहाडका बाटोहरूमा करिब १०,००० तोरी छन्। सिन्दुरे रङले उज्यालो आशा र जीवनको शक्ति जनाउँछ भनिन्छ।',
              'Sejak zaman Edo, kebiasaan mempersembahkan torii sebagai ucapan terima kasih saat keinginan terkabul mulai menyebar. Kini ada sekitar 10.000 torii di sepanjang jalan gunung. Warna merah terang dianggap melambangkan harapan yang cerah dan kekuatan hidup.'
            ),
            sources: ['inari-faq', 'inari-senbon']
          },
          {
            id: 'kitsune', title: '{狐|きつね}は{神様|かみさま}のお{使|つか}い',
            text: T(
              '{境内|けいだい}には{狐|きつね}の{像|ぞう}がたくさんあります。{狐|きつね}は{稲荷|いなり}の{神様|かみさま}の「お{使|つか}い」とされていて、{神様|かみさま}そのものではありません。{目|め}に{見|み}えない{白|しろ}い{狐|きつね}だと{考|かんが}えられています。',
              'There are many fox statues on the shrine grounds. The fox is regarded as a messenger of the Inari deity, not the deity itself. It is thought of as an invisible white fox.',
              '神社内有很多狐狸像。狐狸被视为稻荷神的"使者"，而不是神本身。人们认为它是肉眼看不见的白狐。',
              '경내에는 여우 석상이 많이 있습니다. 여우는 이나리 신의 "심부름꾼"으로 여겨지며, 신 그 자체는 아닙니다. 눈에 보이지 않는 흰 여우라고 생각됩니다.',
              'Trong khuôn viên đền có rất nhiều tượng cáo. Cáo được xem là "sứ giả" của thần Inari, chứ không phải là chính vị thần. Người ta tin rằng đó là một con cáo trắng vô hình.',
              'मन्दिर परिसरमा धेरै फ्याउराका मूर्ति छन्। फ्याउरोलाई इनारी देवताको "दूत" मानिन्छ, देवता आफैँ होइन। यसलाई आँखाले देख्न नसकिने सेतो फ्याउरो भनेर मानिन्छ।',
              'Di area kuil ada banyak patung rubah. Rubah dianggap sebagai "utusan" dewa Inari, bukan dewa itu sendiri. Rubah ini dipercaya sebagai rubah putih yang tidak terlihat.'
            ),
            sources: ['inari-faq']
          },
          {
            id: 'sanpai', title: '{神社|じんじゃ}のお{参|まい}りのしかた',
            text: T(
              '{神社|じんじゃ}では、まず{手水舎|ちょうずや}で{手|て}と{口|くち}を{清|きよ}めます。お{参|まい}りは「{二礼二拍手一礼|にれいにはくしゅいちれい}」（2{回|かい}おじぎ、2{回|かい}{手|て}をたたく、1{回|かい}おじぎ）が{基本|きほん}です。{神社|じんじゃ}によって{作法|さほう}がちがうこともあります。',
              'At a shrine, first purify your hands and mouth at the temizuya. The basic way to pray is "two bows, two claps, one bow." Some shrines have their own ways.',
              '在神社，首先在手水舍洗手漱口。参拜的基本方式是"二礼二拍手一礼"（鞠躬两次、拍手两次、再鞠躬一次）。有些神社的礼法会有所不同。',
              '신사에서는 먼저 데미즈야에서 손과 입을 깨끗이 합니다. 참배는 "두 번 절하고, 두 번 손뼉 치고, 한 번 절하기"가 기본입니다. 신사에 따라 예법이 다를 수도 있습니다.',
              'Ở đền, trước tiên hãy rửa tay và súc miệng ở temizuya. Cách viếng cơ bản là "cúi chào 2 lần, vỗ tay 2 lần, cúi chào 1 lần". Một số đền có nghi thức riêng.',
              'मन्दिरमा पहिले तेमिजुयामा हात र मुख शुद्ध गरिन्छ। पूजाको आधारभूत तरिका "दुई पटक झुक्ने, दुई पटक ताली बजाउने, एक पटक झुक्ने" हो। केही मन्दिरमा फरक तरिका हुन सक्छ।',
              'Di kuil, pertama-tama sucikan tangan dan mulut di temizuya. Cara berdoa dasarnya adalah "membungkuk dua kali, bertepuk tangan dua kali, membungkuk sekali". Beberapa kuil punya tata cara sendiri.'
            ),
            sources: ['meiji-sanpai', 'jinja-sanpai']
          },
          {
            id: 'omokaru', title: 'おもかる{石|いし}',
            text: T(
              '{奥社奉拝所|おくしゃほうはいしょ}には「おもかる{石|いし}」があります。{願|ねが}いごとを{思|おも}いながら{石|いし}を{持|も}ち{上|あ}げて、{思|おも}ったより{軽|かる}ければ{願|ねが}いがかない、{重|おも}ければかないにくいといわれています。',
              'At Okusha Hohaisho there is the "Omokaru stone." People lift the stone while thinking of a wish. If it feels lighter than expected, the wish will come true; if heavier, it will be hard to achieve.',
              '奥社奉拜所有一块"轻重石"。人们一边想着愿望一边举起石头，如果比想象的轻，愿望就会实现；如果重，就难以实现。',
              '오쿠샤호하이쇼에는 "오모카루 돌"이 있습니다. 소원을 생각하며 돌을 들어 올려, 생각보다 가벼우면 소원이 이루어지고, 무거우면 이루어지기 어렵다고 합니다.',
              'Ở Okusha Hohaisho có "hòn đá Omokaru". Người ta vừa nghĩ về điều ước vừa nhấc hòn đá lên; nếu nhẹ hơn mình nghĩ thì điều ước sẽ thành, nếu nặng hơn thì khó thành.',
              'ओकुसा होहाइसोमा "ओमोकारु ढुङ्गा" छ। इच्छा मनमा राखेर ढुङ्गा उठाउँदा सोचेभन्दा हलुका भए इच्छा पूरा हुन्छ, गह्रौँ भए पूरा हुन गाह्रो हुन्छ भनिन्छ।',
              'Di Okusha Hohaisho ada "batu Omokaru". Orang mengangkat batu sambil memikirkan keinginan; jika terasa lebih ringan dari dugaan, keinginan akan terkabul, jika lebih berat, sulit terkabul.'
            ),
            sources: ['inari-okusha']
          }
        ],

        vocab: [
          { id: 'jinja', jp: '{神社|じんじゃ}', jlpt: 'N4', meaning: M('Shinto shrine', '神社', '신사', 'đền Thần đạo', 'सिन्तो मन्दिर', 'kuil Shinto') },
          { id: 'torii', jp: '{鳥居|とりい}', jlpt: '-', meaning: M('torii gate', '鸟居', '도리이(신사 입구의 문)', 'cổng torii', 'तोरी (मन्दिरको ढोका)', 'gerbang torii') },
          { id: 'kitsune', jp: '{狐|きつね}', jlpt: '-', meaning: M('fox', '狐狸', '여우', 'con cáo', 'फ्याउरो', 'rubah') },
          { id: 'omairi', jp: 'お{参|まい}りする', jlpt: '-', meaning: M('to visit and pray (at a shrine or temple)', '参拜', '참배하다', 'đi viếng, cầu nguyện (ở đền, chùa)', 'पूजा गर्न जानु', 'berdoa (di kuil)') },
          { id: 'sando', jp: '{参道|さんどう}', jlpt: '-', meaning: M('approach path to a shrine', '参道（通往神社的道路）', '참배길', 'đường dẫn vào đền', 'मन्दिर जाने बाटो', 'jalan menuju kuil') },
          { id: 'temizuya', jp: '{手水舎|ちょうずや}', jlpt: '-', meaning: M('purification fountain', '手水舍（洗手处）', '데미즈야(손 씻는 곳)', 'nơi rửa tay thanh tẩy', 'हात धुने शुद्धीकरण स्थल', 'tempat penyucian (air)') },
          { id: 'omamori', jp: 'お{守|まも}り', jlpt: '-', meaning: M('amulet, charm', '护身符', '부적', 'bùa hộ mệnh', 'ताबिज', 'jimat') },
          { id: 'omikuji', jp: 'おみくじ', jlpt: '-', meaning: M('fortune slip', '神签', '오미쿠지(운세 뽑기)', 'quẻ bói omikuji', 'भाग्य लेखिएको कागज', 'kertas ramalan') },
          { id: 'negai', jp: '{願|ねが}い', jlpt: 'N4', meaning: M('wish', '愿望', '소원', 'điều ước', 'इच्छा', 'keinginan, harapan') },
          { id: 'shuiro', jp: '{朱色|しゅいろ}', jlpt: '-', meaning: M('vermilion (red-orange)', '朱红色', '주홍색', 'màu đỏ son', 'सिन्दुरे रातो रङ', 'merah terang (vermilion)') },
          { id: 'yama', jp: '{山|やま}', jlpt: 'N5', meaning: M('mountain', '山', '산', 'núi', 'पहाड', 'gunung') },
          { id: 'omoi', jp: '{重|おも}い', jlpt: 'N5', meaning: M('heavy', '重', '무겁다', 'nặng', 'गह्रौँ', 'berat') },
          { id: 'karui', jp: '{軽|かる}い', jlpt: 'N5', meaning: M('light (not heavy)', '轻', '가볍다', 'nhẹ', 'हलुका', 'ringan') },
          { id: 'shashin', jp: '{写真|しゃしん}を{撮|と}る', jlpt: 'N5', meaning: M('to take a photo', '拍照', '사진을 찍다', 'chụp ảnh', 'फोटो खिच्नु', 'memotret, mengambil foto') }
        ],

        // 会話は練習用の創作。conversations.js と同じ形なので、talk 画面の仕組みで動かせる。
        conversations: [
          {
            id: 'fushimi-way', place: 'fushimi-inari', checkpoint: 'romon', icon: '🗺️',
            title: '{道|みち}をたずねる',
            subtitle: M('Asking the way', '问路', '길 묻기', 'Hỏi đường', 'बाटो सोध्ने', 'Menanyakan jalan'),
            partner: 'ガイドさん',
            steps: [
              {
                situation: '{千本鳥居|せんぼんとりい}に{行|い}きたいです。ガイドさんに{聞|き}きます。',
                choices: [
                  { text: 'すみません、{千本鳥居|せんぼんとりい}はどこですか。', ok: true },
                  { text: '{千本鳥居|せんぼんとりい}です。', hint: '{場所|ばしょ}を{聞|き}くときは「どこですか」と{言|い}います。' },
                  { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' }
                ]
              },
              {
                line: '{本殿|ほんでん}でお{参|まい}りしてから、{山|やま}のほうへ{行|い}ってください。', en: 'Pray at the main hall, then go toward the mountain.',
                zh: '请先在本殿参拜，然后往山的方向走。', ko: '본전에서 참배한 다음 산 쪽으로 가세요.', vi: 'Hãy viếng chính điện trước, rồi đi về phía núi.',
                ne: 'मुख्य भवनमा पूजा गरेपछि पहाडतिर जानुहोस्।', id: 'Berdoalah di aula utama, lalu pergilah ke arah gunung.',
                choices: [
                  { text: '{山|やま}のほうですね。ありがとうございます。', ok: true, hint: '{聞|き}いたことをくり{返|かえ}すと、{確認|かくにん}になります。' },
                  { text: '{山|やま}は{高|たか}いですね。', hint: '{道|みち}を{教|おし}えてもらいました。お{礼|れい}を{言|い}いましょう。' },
                  { text: 'さようなら。', hint: 'まずお{礼|れい}を{言|い}いましょう。' }
                ]
              },
              {
                line: '{鳥居|とりい}の{道|みち}は{人|ひと}が{多|おお}いです。{気|き}をつけてくださいね。', en: 'The torii path is crowded. Please be careful.',
                zh: '鸟居小路人很多，请小心哦。', ko: '도리이 길은 사람이 많아요. 조심하세요.', vi: 'Con đường torii rất đông người. Hãy cẩn thận nhé.',
                ne: 'तोरीको बाटोमा धेरै मानिस हुन्छन्। ध्यान दिनुहोला।', id: 'Jalan torii ramai orang. Hati-hati, ya.',
                choices: [
                  { text: 'はい、{気|き}をつけます。', ok: true },
                  { text: 'はい、{多|おお}いです。', hint: '「{気|き}をつけてください」に{答|こた}えましょう。' },
                  { text: 'いいえ、{結構|けっこう}です。', hint: '「{結構|けっこう}です」は{何|なに}かを{断|ことわ}るときの{言葉|ことば}です。' }
                ]
              }
            ]
          },
          {
            id: 'fushimi-omamori', place: 'fushimi-inari', checkpoint: 'juyosho', icon: '🧧',
            title: 'お{守|まも}りを{受|う}ける',
            subtitle: M('Getting an amulet', '求护身符', '부적 받기', 'Nhận bùa hộ mệnh', 'ताबिज लिने', 'Menerima jimat'),
            partner: '{授与所|じゅよしょ}の{人|ひと}',
            steps: [
              {
                situation: 'お{守|まも}りがほしいです。{授与所|じゅよしょ}の{人|ひと}に{話|はな}しかけます。',
                choices: [
                  { text: 'すみません、このお{守|まも}りをください。', ok: true, hint: '{神社|じんじゃ}では、お{守|まも}りを「{受|う}ける」「いただく」と{言|い}うこともあります。' },
                  { text: 'お{守|まも}りですか。', hint: 'ほしいものを{伝|つた}えるときは「〜をください」と{言|い}います。' },
                  { text: 'おやすみなさい。', hint: '{寝|ね}る{前|まえ}のあいさつです。' }
                ]
              },
              {
                line: 'はい、800{円|えん}です。', en: 'Sure, that is 800 yen.',
                zh: '好的，800日元。', ko: '네, 800엔입니다.', vi: 'Vâng, 800 yên ạ.',
                ne: 'हुन्छ, ८०० येन भयो।', id: 'Baik, 800 yen.',
                choices: [
                  { text: '1000{円|えん}でお{願|ねが}いします。', ok: true, hint: 'この{金額|きんがく}は{練習用|れんしゅうよう}の{例|れい}です。{実際|じっさい}の{金額|きんがく}ではありません。' },
                  { text: '800{円|えん}をください。', hint: 'お{金|かね}を{払|はら}うのはあなたです。' },
                  { text: 'いくらですか。', hint: '{値段|ねだん}はもう{聞|き}きました。' }
                ]
              },
              {
                line: '200{円|えん}のお{返|かえ}しです。どうぞ。', en: 'Here is your 200 yen change.',
                zh: '找您200日元，请收好。', ko: '거스름돈 200엔입니다. 여기 있습니다.', vi: 'Đây là 200 yên tiền thối ạ.',
                ne: 'यो २०० येन फिर्ता हो। लिनुहोस्।', id: 'Ini kembaliannya 200 yen. Silakan.',
                choices: [
                  { text: 'ありがとうございます。', ok: true },
                  { text: 'いらっしゃいませ。', hint: 'これはお{客|きゃく}さんを{迎|むか}えるときの{言葉|ことば}です。' },
                  { text: 'すみません、{高|たか}いです。', hint: 'もうお{金|かね}を{払|はら}いました。お{礼|れい}を{言|い}いましょう。' }
                ]
              }
            ]
          },
          {
            id: 'fushimi-photo', place: 'fushimi-inari', checkpoint: 'senbon-torii', icon: '📷',
            title: '{写真|しゃしん}のマナー',
            subtitle: M('Photo manners', '拍照礼仪', '사진 매너', 'Phép lịch sự khi chụp ảnh', 'फोटो खिच्दाको शिष्टाचार', 'Etika memotret'),
            partner: 'ガイドさん',
            steps: [
              {
                situation: '{千本鳥居|せんぼんとりい}で{写真|しゃしん}を{撮|と}りたいです。ガイドさんに{聞|き}きます。',
                choices: [
                  { text: 'すみません、ここで{写真|しゃしん}を{撮|と}ってもいいですか。', ok: true, hint: '「〜てもいいですか」で{許可|きょか}をもらいます。' },
                  { text: '{写真|しゃしん}を{撮|と}ります。', hint: '{許可|きょか}を{聞|き}く{形|かたち}にしましょう。' },
                  { text: '{写真|しゃしん}が{好|す}きです。', hint: '{聞|き}きたいことを{質問|しつもん}にしましょう。' }
                ]
              },
              {
                line: 'はい、いいですよ。でも、{道|みち}の{真|ま}ん{中|なか}で{止|と}まらないでくださいね。', en: 'Yes, that is fine. But please do not stop in the middle of the path.',
                zh: '可以的。不过请不要停在路中间哦。', ko: '네, 괜찮아요. 하지만 길 한가운데에서 멈추지 마세요.', vi: 'Vâng, được ạ. Nhưng xin đừng dừng lại giữa đường nhé.',
                ne: 'हुन्छ। तर बाटोको बीचमा नरोकिनुहोला।', id: 'Ya, boleh. Tapi jangan berhenti di tengah jalan, ya.',
                choices: [
                  { text: 'わかりました。{端|はし}で{撮|と}ります。', ok: true, hint: 'せまい{参道|さんどう}では、ほかの{人|ひと}が{通|とお}れるようにするのがマナーです。' },
                  { text: 'はい、{真|ま}ん{中|なか}で{撮|と}ります。', hint: '「{止|と}まらないでください」と{言|い}われました。' },
                  { text: 'いいえ、{止|と}まります。', hint: 'ルールを{守|まも}りましょう。' }
                ]
              }
            ]
          }
        ],

        // 問題文では、答えになる言葉にふりがなを付けない。
        quiz: [
          {
            id: 'fi-q1', q: '「鳥居」の{読|よ}み{方|かた}はどれですか。',
            choices: ['とりや', 'とりい', 'ちょうきょ'], answer: 1,
            explain: T('「{鳥居|とりい}」と{読|よ}みます。{神社|じんじゃ}の{入|い}り{口|ぐち}などに{立|た}つ{門|もん}です。', 'It is read "torii." It is a gate standing at places like the entrance of a shrine.', '读作"とりい"，是立在神社入口等处的门。', '"とりい"라고 읽습니다. 신사 입구 등에 서 있는 문입니다.', 'Đọc là "torii". Đây là cổng dựng ở những nơi như lối vào đền.', '"तोरी" भनेर पढिन्छ। यो मन्दिरको प्रवेशद्वार आदिमा हुने ढोका हो।', 'Dibaca "torii". Ini adalah gerbang yang berdiri di tempat seperti pintu masuk kuil.')
          },
          {
            id: 'fi-q2', q: '「狐」の{読|よ}み{方|かた}はどれですか。',
            choices: ['たぬき', 'いぬ', 'きつね'], answer: 2,
            explain: T('「{狐|きつね}」です。{伏見稲荷大社|ふしみいなりたいしゃ}には{狐|きつね}の{像|ぞう}がたくさんあります。', 'It is "kitsune" (fox). There are many fox statues at Fushimi Inari Taisha.', '读作"きつね"（狐狸）。伏见稻荷大社有很多狐狸像。', '"きつね"(여우)입니다. 후시미이나리 신사에는 여우 석상이 많이 있습니다.', 'Đọc là "kitsune" (con cáo). Ở Fushimi Inari Taisha có rất nhiều tượng cáo.', '"कित्सुने" (फ्याउरो) हो। फुसिमी इनारी तइशामा धेरै फ्याउराका मूर्ति छन्।', 'Dibaca "kitsune" (rubah). Di Fushimi Inari Taisha ada banyak patung rubah.')
          },
          {
            id: 'fi-q3', q: '{伏見稲荷大社|ふしみいなりたいしゃ}で、{狐|きつね}は{何|なん}だとされていますか。',
            choices: ['{神様|かみさま}そのもの', '{神社|じんじゃ}のペット', '{神様|かみさま}のお{使|つか}い'], answer: 2,
            explain: T('{狐|きつね}は{稲荷|いなり}の{神様|かみさま}のお{使|つか}いで、{神様|かみさま}そのものではありません。', 'The fox is a messenger of the Inari deity, not the deity itself.', '狐狸是稻荷神的使者，而不是神本身。', '여우는 이나리 신의 심부름꾼이며, 신 그 자체는 아닙니다.', 'Cáo là sứ giả của thần Inari, không phải là chính vị thần.', 'फ्याउरो इनारी देवताको दूत हो, देवता आफैँ होइन।', 'Rubah adalah utusan dewa Inari, bukan dewa itu sendiri.')
          },
          {
            id: 'fi-q4', q: '{千本鳥居|せんぼんとりい}の{鳥居|とりい}は、{何|なん}のために{奉納|ほうのう}されてきましたか。',
            choices: ['{道|みち}の{案内|あんない}', '{雨|あめ}よけ', '{願|ねが}いがかなったお{礼|れい}'], answer: 2,
            explain: T('{願|ねが}いがかなったお{礼|れい}に{鳥居|とりい}を{奉納|ほうのう}する{習慣|しゅうかん}が、{江戸時代|えどじだい}から{広|ひろ}がりました。', 'From the Edo period, the custom of offering torii as thanks for granted wishes spread.', '从江户时代起，为答谢愿望实现而供奉鸟居的习俗逐渐普及。', '소원이 이루어진 것에 감사하며 도리이를 봉납하는 풍습이 에도 시대부터 퍼졌습니다.', 'Từ thời Edo, tục dâng cổng torii để tạ ơn khi điều ước thành hiện thực đã lan rộng.', 'इच्छा पूरा भएकोमा धन्यवादस्वरूप तोरी चढाउने चलन एदो कालदेखि फैलियो।', 'Sejak zaman Edo, kebiasaan mempersembahkan torii sebagai terima kasih atas keinginan yang terkabul mulai menyebar.')
          },
          {
            id: 'fi-q5', q: '{手水舎|ちょうずや}では{何|なに}をしますか。',
            choices: ['{写真|しゃしん}を{撮|と}る', '{手|て}と{口|くち}を{清|きよ}める', 'お{弁当|べんとう}を{食|た}べる'], answer: 1,
            explain: T('お{参|まい}りの{前|まえ}に、{手水舎|ちょうずや}で{手|て}と{口|くち}を{清|きよ}めます。', 'Before praying, you purify your hands and mouth at the temizuya.', '参拜前，在手水舍洗手漱口。', '참배 전에 데미즈야에서 손과 입을 깨끗이 합니다.', 'Trước khi viếng, hãy rửa tay và súc miệng ở temizuya.', 'पूजा गर्नुअघि तेमिजुयामा हात र मुख शुद्ध गरिन्छ।', 'Sebelum berdoa, sucikan tangan dan mulut di temizuya.')
          },
          {
            id: 'fi-q6', q: '{神社|じんじゃ}のお{参|まい}りの{基本|きほん}の{順番|じゅんばん}はどれですか。',
            choices: ['1{回|かい}{手|て}をたたく → 3{回|かい}おじぎ', '{手|て}を3{回|かい}たたくだけ', '2{回|かい}おじぎ → 2{回|かい}{手|て}をたたく → 1{回|かい}おじぎ'], answer: 2,
            explain: T('「{二礼二拍手一礼|にれいにはくしゅいちれい}」が{基本|きほん}です。{神社|じんじゃ}によってちがうこともあります。', '"Two bows, two claps, one bow" is the basic way. It can differ by shrine.', '基本是"二礼二拍手一礼"，不同神社可能会有所不同。', '"두 번 절, 두 번 손뼉, 한 번 절"이 기본입니다. 신사에 따라 다를 수도 있습니다.', 'Cơ bản là "cúi chào 2 lần, vỗ tay 2 lần, cúi chào 1 lần". Có thể khác nhau tùy đền.', '"दुई पटक झुक्ने, दुई पटक ताली, एक पटक झुक्ने" आधारभूत तरिका हो। मन्दिरअनुसार फरक हुन सक्छ।', '"Membungkuk dua kali, bertepuk dua kali, membungkuk sekali" adalah cara dasarnya. Bisa berbeda di tiap kuil.')
          },
          {
            id: 'fi-q7', q: '{伏見稲荷大社|ふしみいなりたいしゃ}の{境内|けいだい}で、してはいけないことはどれですか。',
            choices: ['{静|しず}かに{歩|ある}く', 'ドローンを{飛|と}ばす', 'お{参|まい}りする'], answer: 1,
            explain: T('ドローンを{飛|と}ばすことは{禁止|きんし}されています。{決|き}められた{休憩所|きゅうけいじょ}{以外|いがい}での{食|た}べ{歩|ある}きも{禁止|きんし}です。', 'Flying drones is prohibited. Eating while walking outside the designated rest areas is also prohibited.', '禁止放飞无人机。在指定休息处以外边走边吃也是禁止的。', '드론을 날리는 것은 금지되어 있습니다. 정해진 휴게소 외에서 걸으며 먹는 것도 금지입니다.', 'Cấm thả drone. Vừa đi vừa ăn ở ngoài khu nghỉ được chỉ định cũng bị cấm.', 'ड्रोन उडाउन निषेध छ। तोकिएको विश्राम स्थलबाहेक हिँड्दै खान पनि निषेध छ।', 'Menerbangkan drone dilarang. Makan sambil berjalan di luar tempat istirahat yang ditentukan juga dilarang.')
          },
          {
            id: 'fi-q8', q: '「{重|おも}い」の{反対|はんたい}の{意味|いみ}の{言葉|ことば}はどれですか。',
            choices: ['{高|たか}い', '{古|ふる}い', '{軽|かる}い'], answer: 2,
            explain: T('「{重|おも}い」⇔「{軽|かる}い」。おもかる{石|いし}は、{思|おも}ったより{軽|かる}いと{願|ねが}いがかなうといわれます。', '"Heavy" ⇔ "light." With the Omokaru stone, it is said your wish comes true if it feels lighter than expected.', '"重"⇔"轻"。据说举起轻重石时，如果比想象的轻，愿望就会实现。', '"무겁다" ⇔ "가볍다". 오모카루 돌은 생각보다 가벼우면 소원이 이루어진다고 합니다.', '"Nặng" ⇔ "nhẹ". Người ta nói nếu hòn đá Omokaru nhẹ hơn mình nghĩ thì điều ước sẽ thành.', '"गह्रौँ" ⇔ "हलुका"। ओमोकारु ढुङ्गा सोचेभन्दा हलुका भए इच्छा पूरा हुन्छ भनिन्छ।', '"Berat" ⇔ "ringan". Konon jika batu Omokaru terasa lebih ringan dari dugaan, keinginan akan terkabul.')
          },
          {
            id: 'fi-q9', q: '「{写真|しゃしん}を{撮|と}ってもいいですか」は、どんなときに{言|い}いますか。',
            choices: ['{写真|しゃしん}を{見|み}せるとき', '{写真|しゃしん}を{撮|と}る{前|まえ}に{許可|きょか}をもらうとき', 'お{礼|れい}を{言|い}うとき'], answer: 1,
            explain: T('「〜てもいいですか」は{許可|きょか}を{求|もと}める{言|い}い{方|かた}です。', '"~te mo ii desu ka" is a way to ask for permission.', '"～てもいいですか"是征求许可的说法。', '"~てもいいですか"는 허락을 구하는 표현입니다.', '"~te mo ii desu ka" là cách xin phép.', '"~ते मो ई देसु का" अनुमति माग्ने भनाइ हो।', '"~te mo ii desu ka" adalah cara meminta izin.')
          },
          {
            id: 'fi-q10', q: 'せまい{参道|さんどう}で{写真|しゃしん}を{撮|と}るとき、どうしますか。',
            choices: ['ほかの{人|ひと}が{通|とお}れるように{端|はし}で{撮|と}る', '{道|みち}の{真|ま}ん{中|なか}で{長|なが}く{止|と}まる', '{鳥居|とりい}に{登|のぼ}って{撮|と}る'], answer: 0,
            explain: T('{参拝者|さんぱいしゃ}の{通行|つうこう}をじゃましないようにします。{鳥居|とりい}や{建物|たてもの}を{傷|きず}つけてはいけません。', 'Do not block other visitors. Never damage the torii or buildings.', '不要妨碍其他参拜者通行。不可损坏鸟居和建筑。', '다른 참배객의 통행을 방해하지 않도록 합니다. 도리이나 건물을 훼손해서는 안 됩니다.', 'Đừng cản đường người khác. Không được làm hỏng cổng torii hay các công trình.', 'अरू दर्शनार्थीको बाटो नछेक्नुहोस्। तोरी वा भवनलाई क्षति पुर्‍याउनु हुँदैन।', 'Jangan menghalangi pengunjung lain. Jangan merusak torii atau bangunan.')
          }
        ],

        // ミッションはアプリ内のステージで完結する（現地での行動を求めない）。
        // type: visit（地点に着く）/ culture（解説を読む）/ conversation（会話練習）/ quiz（クイズ）
        missions: [
          {
            id: 'fi-m1', order: 1, checkpoint: 'romon', type: 'conversation', ref: 'fushimi-way',
            title: '{千本鳥居|せんぼんとりい}への{道|みち}を{聞|き}こう',
            goal: T('ガイドさんに{道|みち}をたずねる{会話|かいわ}をしよう。', 'Ask the guide for directions.', '向导游问路。', '가이드에게 길을 물어보세요.', 'Hỏi đường hướng dẫn viên.', 'गाइडसँग बाटो सोध्नुहोस्।', 'Tanyakan jalan kepada pemandu.')
          },
          {
            id: 'fi-m2', order: 2, checkpoint: 'temizuya', type: 'quiz', ref: 'fi-q5',
            title: '{手水舎|ちょうずや}で{清|きよ}めよう',
            goal: T('{手水舎|ちょうずや}ですることをクイズで{確|たし}かめよう。', 'Check in a quiz what to do at the temizuya.', '通过测验确认在手水舍要做什么。', '데미즈야에서 할 일을 퀴즈로 확인하세요.', 'Kiểm tra qua câu đố việc cần làm ở temizuya.', 'तेमिजुयामा के गर्ने भनेर क्विजमा जाँच्नुहोस्।', 'Periksa lewat kuis apa yang dilakukan di temizuya.')
          },
          {
            id: 'fi-m3', order: 3, checkpoint: 'honden', type: 'quiz', ref: 'fi-q6',
            title: '{本殿|ほんでん}でお{参|まい}りしよう',
            goal: T('お{参|まい}りの{順番|じゅんばん}を{選|えら}ぼう。', 'Choose the correct order for praying.', '选出正确的参拜顺序。', '참배 순서를 골라 보세요.', 'Chọn đúng thứ tự khi viếng.', 'पूजाको सही क्रम छान्नुहोस्।', 'Pilih urutan berdoa yang benar.')
          },
          {
            id: 'fi-m4', order: 4, checkpoint: 'senbon-torii', type: 'conversation', ref: 'fushimi-photo',
            title: '{千本鳥居|せんぼんとりい}をマナーよく{歩|ある}こう',
            goal: T('{写真|しゃしん}のマナーの{会話|かいわ}をしよう。', 'Practice the conversation about photo manners.', '练习关于拍照礼仪的对话。', '사진 매너에 관한 대화를 연습하세요.', 'Luyện hội thoại về phép lịch sự khi chụp ảnh.', 'फोटो शिष्टाचारबारे कुराकानी अभ्यास गर्नुहोस्।', 'Latih percakapan tentang etika memotret.')
          },
          {
            id: 'fi-m5', order: 5, checkpoint: 'okusha', type: 'culture', ref: 'omokaru',
            title: 'おもかる{石|いし}を{知|し}ろう',
            goal: T('おもかる{石|いし}の{解説|かいせつ}を{読|よ}んで、「{重|おも}い」「{軽|かる}い」を{覚|おぼ}えよう。', 'Read about the Omokaru stone and learn "omoi" (heavy) and "karui" (light).', '阅读轻重石的介绍，记住"重"和"轻"。', '오모카루 돌 해설을 읽고 "무겁다", "가볍다"를 외우세요.', 'Đọc giới thiệu về hòn đá Omokaru và nhớ từ "nặng", "nhẹ".', 'ओमोकारु ढुङ्गाबारे पढेर "गह्रौँ" र "हलुका" सिक्नुहोस्।', 'Baca tentang batu Omokaru dan hafalkan "berat" dan "ringan".')
          },
          {
            id: 'fi-m6', order: 6, checkpoint: 'juyosho', type: 'conversation', ref: 'fushimi-omamori',
            title: 'お{守|まも}りを{受|う}けよう',
            goal: T('{授与所|じゅよしょ}でお{守|まも}りを{受|う}ける{会話|かいわ}をしよう。', 'Practice getting an amulet at the juyosho.', '练习在授与所求护身符的对话。', '주요쇼에서 부적을 받는 대화를 연습하세요.', 'Luyện hội thoại nhận bùa hộ mệnh ở juyosho.', 'जुयोसोमा ताबिज लिने कुराकानी अभ्यास गर्नुहोस्।', 'Latih percakapan menerima jimat di juyosho.')
          }
        ],

        manners: [
          {
            id: 'no-eating', sources: ['inari-request'],
            text: T('{決|き}められた{休憩所|きゅうけいじょ}{以外|いがい}で{食|た}べたり{飲|の}んだりしない。', 'Do not eat or drink outside the designated rest areas.', '不在指定休息处以外的地方饮食。', '정해진 휴게소 외의 장소에서 먹거나 마시지 않는다.', 'Không ăn uống ngoài khu nghỉ được chỉ định.', 'तोकिएको विश्राम स्थलबाहेक खानपान नगर्ने।', 'Jangan makan atau minum di luar tempat istirahat yang ditentukan.')
          },
          {
            id: 'no-drone', sources: ['inari-request'],
            text: T('ドローンを{飛|と}ばさない。', 'Do not fly drones.', '不放飞无人机。', '드론을 날리지 않는다.', 'Không thả drone.', 'ड्रोन नउडाउने।', 'Jangan menerbangkan drone.')
          },
          {
            id: 'path', sources: ['inari-request'],
            text: T('せまい{参道|さんどう}で{写真|しゃしん}を{撮|と}るときは、{人|ひと}の{通行|つうこう}をじゃましない。', 'When taking photos on narrow paths, do not block other people.', '在狭窄的参道上拍照时，不妨碍他人通行。', '좁은 참배길에서 사진을 찍을 때는 다른 사람의 통행을 방해하지 않는다.', 'Khi chụp ảnh trên lối đi hẹp, không cản đường người khác.', 'साँघुरो बाटोमा फोटो खिच्दा अरूको बाटो नछेक्ने।', 'Saat memotret di jalan sempit, jangan menghalangi orang lain.')
          },
          {
            id: 'no-damage', sources: ['inari-request'],
            text: T('{鳥居|とりい}や{建物|たてもの}、{木|き}を{傷|きず}つけない。{立入禁止|たちいりきんし}の{場所|ばしょ}に{入|はい}らない。', 'Do not damage torii, buildings, or trees. Do not enter restricted areas.', '不损坏鸟居、建筑和树木。不进入禁止入内的地方。', '도리이, 건물, 나무를 훼손하지 않는다. 출입 금지 구역에 들어가지 않는다.', 'Không làm hỏng cổng torii, công trình hay cây cối. Không vào khu vực cấm.', 'तोरी, भवन र रूखलाई क्षति नपुर्‍याउने। निषेधित क्षेत्रमा नपस्ने।', 'Jangan merusak torii, bangunan, atau pohon. Jangan masuk ke area terlarang.')
          },
          {
            id: 'wildlife', sources: ['inari-request'],
            text: T('{野生|やせい}の{動物|どうぶつ}や{鳥|とり}にえさをあげない。{大|おお}きな{声|こえ}でさわがない。', 'Do not feed wild animals or birds. Do not make loud noise.', '不给野生动物和鸟类喂食。不大声喧哗。', '야생 동물이나 새에게 먹이를 주지 않는다. 큰 소리로 떠들지 않는다.', 'Không cho động vật hoang dã hay chim ăn. Không làm ồn.', 'जङ्गली जनावर र चराहरूलाई खाना नदिने। ठूलो स्वरले हल्ला नगर्ने।', 'Jangan memberi makan hewan liar atau burung. Jangan berisik.')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '鳥居に書かれた奉納者の名前・企業名（文字のない鳥居にする）',
            '実在の店の看板・商標・キャラクター',
            '社殿内部など立入禁止の場所の再現',
            '公式サイトの画像・文章の転載'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：語彙・会話・クイズの難易度（N5 中心）と自然さ',
            '各言語の話者：6 言語の訳（とくにネパール語）',
            '参拝作法は明治神宮公式（「二拝二拍手一拝」）で確認済み。教材の表記「二礼二拍手一礼」は同じ作法の別の言い方。神社本庁ページは 2026-12-10・12-11・12-13 とも 503 で未確認',
            '授与所の位置と呼び方は一般的な説明。3D 上の配置は例として扱う'
          ]
        }
      },

      // ===================== 浅草（浅草寺）=====================
      {
        id: 'asakusa', category: 'famous', icon: '🏮', jlpt: 'N5', difficulty: 2, status: 'draft',
        title: '{浅草|あさくさ}',
        subtitle: M('Asakusa (Senso-ji Temple)', '浅草（浅草寺）', '아사쿠사(센소지)', 'Asakusa (chùa Senso-ji)', 'असाकुसा (सेन्सोजी मन्दिर)', 'Asakusa (Kuil Senso-ji)'),
        area: T('{東京都|とうきょうと}{台東区|たいとうく}', 'Taito City, Tokyo', '东京都台东区', '도쿄도 다이토구', 'Quận Taito, Tokyo', 'ताइतो सिटी, टोकियो', 'Kota Taito, Tokyo'),
        summary: T(
          '{浅草|あさくさ}には{東京|とうきょう}の{古|ふる}いお{寺|てら}、{浅草寺|せんそうじ}があります。{大|おお}きな{提灯|ちょうちん}の「{雷門|かみなりもん}」と、お{店|みせ}が{並|なら}ぶ「{仲見世|なかみせ}」が{有名|ゆうめい}です。',
          'Asakusa is home to Senso-ji, an old temple in Tokyo. It is famous for Kaminarimon gate with its huge lantern and Nakamise, a street lined with shops.',
          '浅草有东京的古寺——浅草寺。挂着大灯笼的"雷门"和商店林立的"仲见世"非常有名。',
          '아사쿠사에는 도쿄의 오래된 절 센소지가 있습니다. 큰 등불이 걸린 "가미나리몬"과 가게가 늘어선 "나카미세"가 유명합니다.',
          'Asakusa có Senso-ji, một ngôi chùa cổ của Tokyo. Nơi đây nổi tiếng với cổng Kaminarimon có chiếc đèn lồng lớn và phố Nakamise với nhiều cửa hàng.',
          'असाकुसामा टोकियोको पुरानो बौद्ध मन्दिर सेन्सोजी छ। ठूलो लालटिन भएको "कामिनारिमोन" ढोका र पसलहरू लहरै रहेको "नाकामिसे" प्रसिद्ध छन्।',
          'Di Asakusa ada Senso-ji, kuil Buddha tua di Tokyo. Tempat ini terkenal dengan gerbang Kaminarimon dengan lampion besarnya dan Nakamise, jalan yang dipenuhi toko.'
        ),

        checkpoints: [
          {
            id: 'kaminarimon', name: '{雷門|かみなりもん}',
            note: T('{浅草寺|せんそうじ}の{入|い}り{口|ぐち}の{門|もん}です。{大|おお}きな{提灯|ちょうちん}があります。', 'The entrance gate of Senso-ji, with a huge lantern.', '浅草寺入口的大门，挂着大灯笼。', '센소지 입구의 문으로, 큰 등불이 있습니다.', 'Cổng vào chùa Senso-ji, có chiếc đèn lồng lớn.', 'सेन्सोजीको प्रवेशद्वार, जहाँ ठूलो लालटिन छ।', 'Gerbang masuk Senso-ji dengan lampion besar.'),
            sources: ['senso-kaminarimon']
          },
          {
            id: 'nakamise', name: '{仲見世|なかみせ}',
            note: T('{雷門|かみなりもん}から{宝蔵門|ほうぞうもん}まで、お{店|みせ}が{並|なら}ぶ{参道|さんどう}です。', 'The approach path lined with shops, from Kaminarimon to Hozomon gate.', '从雷门到宝藏门、两旁商店林立的参道。', '가미나리몬에서 호조몬까지 가게가 늘어선 참배길입니다.', 'Con đường dẫn vào chùa với nhiều cửa hàng, từ cổng Kaminarimon đến cổng Hozomon.', 'कामिनारिमोनदेखि होजोमोनसम्म पसलहरू रहेको बाटो।', 'Jalan menuju kuil yang dipenuhi toko, dari Kaminarimon sampai gerbang Hozomon.'),
            sources: ['senso-nakamise']
          },
          {
            id: 'omizuya', name: 'お{水舎|みずや}',
            note: T('お{参|まい}りの{前|まえ}に{手|て}と{口|くち}を{清|きよ}める{場所|ばしょ}です。', 'A place to purify your hands and mouth before praying.', '参拜前洗手漱口的地方。', '참배 전에 손과 입을 깨끗이 하는 곳입니다.', 'Nơi rửa tay và súc miệng trước khi viếng.', 'पूजा गर्नुअघि हात र मुख शुद्ध गर्ने ठाउँ।', 'Tempat menyucikan tangan dan mulut sebelum berdoa.'),
            sources: ['senso-howto']
          },
          {
            id: 'hondo', name: '{本堂|ほんどう}',
            note: T('{観音|かんのん}さまがまつられているお{堂|どう}です。{手|て}を{合|あ}わせてお{参|まい}りします。', 'The main hall where Kannon is enshrined. You pray with your palms together.', '供奉观音的正殿，双手合十参拜。', '관음보살을 모신 본당입니다. 두 손을 모아 참배합니다.', 'Chính điện thờ Quan Âm. Mọi người chắp tay cầu nguyện.', 'कान्नोन (अवलोकितेश्वर) राखिएको मुख्य भवन। हात जोडेर पूजा गरिन्छ।', 'Aula utama tempat Kannon dipuja. Orang berdoa dengan menangkupkan tangan.'),
            sources: ['senso-faq']
          },
          {
            id: 'omikuji', name: 'おみくじ',
            note: T('「{観音百籤|かんのんひゃくせん}」というおみくじがあります。（{場所|ばしょ}は 3D {上|じょう}の{例|れい}）', 'There is a fortune slip called "Kannon Hyakusen." (The location is an example in 3D.)', '这里有名为"观音百签"的神签。（3D中的位置为示例）', '"간논햐쿠센"이라는 오미쿠지가 있습니다. (3D상의 위치는 예시)', 'Có quẻ omikuji gọi là "Kannon Hyakusen". (Vị trí trong 3D chỉ là ví dụ.)', '"कान्नोन ह्याकुसेन" भन्ने ओमिकुजी छ। (3D मा स्थान उदाहरण मात्र हो।)', 'Ada kertas ramalan bernama "Kannon Hyakusen". (Lokasi di 3D hanya contoh.)'),
            sources: ['senso-faq']
          }
        ],

        culture: [
          {
            id: 'origin', title: '{浅草寺|せんそうじ}のはじまり',
            text: T(
              '{浅草寺|せんそうじ}は{東京|とうきょう}の{古|ふる}いお{寺|てら}です。628{年|ねん}、{今|いま}の{隅田川|すみだがわ}で{漁|りょう}をしていた{兄弟|きょうだい}が、{網|あみ}の{中|なか}から{観音|かんのん}さまの{像|ぞう}を{見|み}つけたと{伝|つた}えられています。',
              'Senso-ji is an old temple in Tokyo. According to tradition, in 628 two brothers fishing in what is now the Sumida River found a statue of Kannon in their net.',
              '浅草寺是东京的古寺。相传628年，两兄弟在今天的隅田川捕鱼时，从渔网中发现了一尊观音像。',
              '센소지는 도쿄의 오래된 절입니다. 628년, 지금의 스미다강에서 고기잡이를 하던 형제가 그물 속에서 관음상을 발견했다고 전해집니다.',
              'Senso-ji là ngôi chùa cổ ở Tokyo. Tương truyền vào năm 628, hai anh em đánh cá trên sông Sumida ngày nay đã tìm thấy tượng Quan Âm trong lưới.',
              'सेन्सोजी टोकियोको पुरानो बौद्ध मन्दिर हो। परम्पराअनुसार ६२८ सालमा अहिलेको सुमिदा नदीमा माछा मार्दै गरेका दुई दाजुभाइले जालभित्र कान्नोनको मूर्ति भेट्टाए।',
              'Senso-ji adalah kuil Buddha tua di Tokyo. Menurut tradisi, pada tahun 628 dua bersaudara yang sedang menangkap ikan di Sungai Sumida sekarang menemukan patung Kannon di jaring mereka.'
            ),
            sources: ['senso-about']
          },
          {
            id: 'kaminarimon', title: '{雷門|かみなりもん}',
            text: T(
              '{雷門|かみなりもん}の{正式|せいしき}な{名前|なまえ}は「{風雷神門|ふうらいじんもん}」です。{門|もん}の{左右|さゆう}に{風|かぜ}の{神|かみ}と{雷|かみなり}の{神|かみ}の{像|ぞう}があります。{大|おお}きな{提灯|ちょうちん}は{高|たか}さ3.9メートル、{重|おも}さは{約|やく}700キロあります。',
              'The official name of Kaminarimon is "Fuuraijinmon." Statues of the wind god and the thunder god stand on the left and right. The big lantern is 3.9 m tall and weighs about 700 kg.',
              '雷门的正式名称是"风雷神门"，门的左右两侧有风神和雷神像。大灯笼高3.9米，重约700公斤。',
              '가미나리몬의 정식 이름은 "후라이진몬"입니다. 문의 좌우에 바람의 신과 천둥의 신 조각상이 있습니다. 큰 등불은 높이 3.9m, 무게는 약 700kg입니다.',
              'Tên chính thức của Kaminarimon là "Fuuraijinmon". Hai bên cổng có tượng thần Gió và thần Sấm. Chiếc đèn lồng lớn cao 3,9 m và nặng khoảng 700 kg.',
              'कामिनारिमोनको आधिकारिक नाम "फुराइजिनमोन" हो। ढोकाको दायाँबायाँ हावाका देवता र चट्याङका देवताका मूर्ति छन्। ठूलो लालटिन ३.९ मिटर अग्लो र करिब ७०० किलो गह्रौँ छ।',
              'Nama resmi Kaminarimon adalah "Fuuraijinmon". Di kiri dan kanan gerbang ada patung dewa angin dan dewa petir. Lampion besarnya setinggi 3,9 m dan beratnya sekitar 700 kg.'
            ),
            sources: ['senso-kaminarimon']
          },
          {
            id: 'nakamise', title: '{仲見世|なかみせ}',
            text: T(
              '{雷門|かみなりもん}から{宝蔵門|ほうぞうもん}まで、{約|やく}250メートルの{参道|さんどう}の{両側|りょうがわ}にお{店|みせ}が{並|なら}んでいます。1685{年|ねん}ごろに{始|はじ}まったといわれる、{古|ふる}い{商店街|しょうてんがい}です。',
              'Shops line both sides of the approximately 250 m approach path from Kaminarimon to Hozomon. It is an old shopping street said to have started around 1685.',
              '从雷门到宝藏门约250米的参道两侧商店林立。这是一条据说始于1685年左右的古老商店街。',
              '가미나리몬에서 호조몬까지 약 250m의 참배길 양쪽에 가게가 늘어서 있습니다. 1685년쯤 시작되었다고 하는 오래된 상점가입니다.',
              'Hai bên con đường dài khoảng 250 m từ Kaminarimon đến Hozomon có rất nhiều cửa hàng. Đây là khu phố mua sắm lâu đời, được cho là bắt đầu từ khoảng năm 1685.',
              'कामिनारिमोनदेखि होजोमोनसम्मको करिब २५० मिटर बाटोको दुवैतिर पसलहरू छन्। यो करिब १६८५ तिर सुरु भएको भनिने पुरानो बजार हो।',
              'Toko-toko berjajar di kedua sisi jalan sepanjang sekitar 250 m dari Kaminarimon sampai Hozomon. Ini adalah jalan belanja tua yang konon dimulai sekitar tahun 1685.'
            ),
            sources: ['senso-nakamise']
          },
          {
            id: 'tera-jinja', title: 'お{寺|てら}と{神社|じんじゃ}のお{参|まい}り',
            text: T(
              '{浅草寺|せんそうじ}はお{寺|てら}です。お{寺|てら}では{手|て}をたたかないで、{静|しず}かに{手|て}を{合|あ}わせます（{合掌|がっしょう}）。{神社|じんじゃ}では「{二礼二拍手一礼|にれいにはくしゅいちれい}」が{基本|きほん}なので、ちがいを{覚|おぼ}えましょう。',
              'Senso-ji is a Buddhist temple. At temples, you do not clap; you quietly put your palms together (gassho). At Shinto shrines the basic way is "two bows, two claps, one bow," so remember the difference.',
              '浅草寺是寺庙。在寺庙里不拍手，而是安静地双手合十（合掌）。神社的基本方式是"二礼二拍手一礼"，请记住两者的区别。',
              '센소지는 절입니다. 절에서는 손뼉을 치지 않고 조용히 두 손을 모읍니다(합장). 신사에서는 "두 번 절, 두 번 손뼉, 한 번 절"이 기본이므로 차이를 기억합시다.',
              'Senso-ji là chùa Phật giáo. Ở chùa, không vỗ tay mà lặng lẽ chắp tay (gassho). Ở đền Thần đạo, cách cơ bản là "cúi chào 2 lần, vỗ tay 2 lần, cúi chào 1 lần", hãy nhớ sự khác nhau.',
              'सेन्सोजी बौद्ध मन्दिर हो। बौद्ध मन्दिरमा ताली नबजाई शान्तसँग हात जोडिन्छ (गास्सो)। सिन्तो मन्दिरमा "दुई पटक झुक्ने, दुई पटक ताली, एक पटक झुक्ने" आधारभूत तरिका हो, फरक सम्झनुहोस्।',
              'Senso-ji adalah kuil Buddha. Di kuil Buddha, orang tidak bertepuk tangan, tetapi menangkupkan tangan dengan tenang (gassho). Di kuil Shinto, cara dasarnya "membungkuk dua kali, bertepuk dua kali, membungkuk sekali", jadi ingat perbedaannya.'
            ),
            sources: ['senso-faq', 'meiji-sanpai', 'jinja-sanpai']
          },
          {
            id: 'omikuji', title: '{浅草寺|せんそうじ}のおみくじ',
            text: T(
              '{浅草寺|せんそうじ}のおみくじは「{観音百籤|かんのんひゃくせん}」といいます。「{凶|きょう}」が{多|おお}いといわれますが、{昔|むかし}の{形|かたち}を{守|まも}っているからです。「{凶|きょう}」が{出|で}たら、{境内|けいだい}の{決|き}められた{場所|ばしょ}に{結|むす}びます。',
              'Senso-ji\'s fortune slips are called "Kannon Hyakusen." They are said to have many "kyo" (bad luck) results because they keep the old form. If you get "kyo," tie it at the designated place on the temple grounds.',
              '浅草寺的神签叫"观音百签"。据说"凶"比较多，这是因为保留了古老的形式。抽到"凶"时，要系在寺内指定的地方。',
              '센소지의 오미쿠지는 "간논햐쿠센"이라고 합니다. "흉"이 많다고 하는데, 옛 형식을 지키고 있기 때문입니다. "흉"이 나오면 경내의 정해진 곳에 묶습니다.',
              'Quẻ omikuji của Senso-ji gọi là "Kannon Hyakusen". Người ta nói quẻ "hung" (kyo) ra nhiều vì vẫn giữ hình thức xưa. Nếu rút được "hung", hãy buộc nó ở nơi quy định trong khuôn viên chùa.',
              'सेन्सोजीको ओमिकुजीलाई "कान्नोन ह्याकुसेन" भनिन्छ। पुरानो रूप जोगाइएकाले "क्यो" (अशुभ) धेरै आउँछ भनिन्छ। "क्यो" आए मन्दिर परिसरको तोकिएको ठाउँमा बाँध्नुहोस्।',
              'Kertas ramalan Senso-ji disebut "Kannon Hyakusen". Konon hasil "kyo" (sial) sering keluar karena bentuk lamanya dipertahankan. Jika mendapat "kyo", ikatlah di tempat yang ditentukan di area kuil.'
            ),
            sources: ['senso-faq']
          }
        ],

        vocab: [
          { id: 'otera', jp: 'お{寺|てら}', jlpt: 'N5', meaning: M('Buddhist temple', '寺庙', '절', 'chùa', 'बौद्ध मन्दिर', 'kuil Buddha') },
          { id: 'mon', jp: '{門|もん}', jlpt: 'N4', meaning: M('gate', '门', '문', 'cổng', 'ढोका', 'gerbang') },
          { id: 'chochin', jp: '{提灯|ちょうちん}', jlpt: '-', meaning: M('paper lantern', '灯笼', '등불(초롱)', 'đèn lồng', 'कागजको लालटिन', 'lampion') },
          { id: 'kaminari', jp: '{雷|かみなり}', jlpt: '-', meaning: M('thunder', '雷', '천둥', 'sấm', 'चट्याङ', 'petir') },
          { id: 'kaze', jp: '{風|かぜ}', jlpt: 'N5', meaning: M('wind', '风', '바람', 'gió', 'हावा', 'angin') },
          { id: 'omise', jp: 'お{店|みせ}', jlpt: 'N5', meaning: M('shop', '商店', '가게', 'cửa hàng', 'पसल', 'toko') },
          { id: 'omiyage', jp: 'お{土産|みやげ}', jlpt: 'N4', meaning: M('souvenir', '特产，礼物', '기념품(선물)', 'quà lưu niệm', 'उपहार (कोसेली)', 'oleh-oleh') },
          { id: 'ikura', jp: 'いくら', jlpt: 'N5', meaning: M('how much', '多少钱', '얼마', 'bao nhiêu (tiền)', 'कति (पैसा)', 'berapa (harga)') },
          { id: 'takai', jp: '{高|たか}い', jlpt: 'N5', meaning: M('expensive; tall', '贵；高', '비싸다; 높다', 'đắt; cao', 'महँगो; अग्लो', 'mahal; tinggi') },
          { id: 'yasui', jp: '{安|やす}い', jlpt: 'N5', meaning: M('cheap', '便宜', '싸다', 'rẻ', 'सस्तो', 'murah') },
          { id: 'gassho', jp: '{手|て}を{合|あ}わせる', jlpt: '-', meaning: M('to put your palms together (to pray)', '双手合十', '두 손을 모으다', 'chắp tay', 'हात जोड्नु', 'menangkupkan tangan') },
          { id: 'kichi', jp: '{吉|きち}', jlpt: '-', meaning: M('good luck (fortune result)', '吉', '길(좋은 운)', 'cát (may mắn)', 'शुभ', 'beruntung') },
          { id: 'kyo', jp: '{凶|きょう}', jlpt: '-', meaning: M('bad luck (fortune result)', '凶', '흉(나쁜 운)', 'hung (xui xẻo)', 'अशुभ', 'sial') },
          { id: 'musubu', jp: '{結|むす}ぶ', jlpt: '-', meaning: M('to tie', '系，结', '묶다', 'buộc, thắt', 'बाँध्नु', 'mengikat') }
        ],

        conversations: [
          {
            id: 'asakusa-shopping', place: 'asakusa', checkpoint: 'nakamise', icon: '🛍️',
            title: '{仲見世|なかみせ}で{買|か}い{物|もの}',
            subtitle: M('Shopping at Nakamise', '在仲见世购物', '나카미세에서 쇼핑', 'Mua sắm ở Nakamise', 'नाकामिसेमा किनमेल', 'Belanja di Nakamise'),
            partner: '{店員|てんいん}',
            steps: [
              {
                situation: 'お{土産|みやげ}を{買|か}いたいです。{値段|ねだん}を{聞|き}きます。',
                choices: [
                  { text: 'すみません、これはいくらですか。', ok: true },
                  { text: 'これはお{土産|みやげ}です。', hint: '{値段|ねだん}を{聞|き}くときは「いくらですか」と{言|い}います。' },
                  { text: 'これをどうぞ。', hint: '「どうぞ」は{人|ひと}に{物|もの}をあげるときの{言葉|ことば}です。' }
                ]
              },
              {
                line: '1つ500{円|えん}です。', en: 'It is 500 yen each.',
                zh: '一个500日元。', ko: '하나에 500엔입니다.', vi: '500 yên một cái ạ.',
                ne: 'एउटाको ५०० येन हो।', id: 'Satu harganya 500 yen.',
                choices: [
                  { text: 'じゃあ、2つください。', ok: true, hint: 'この{金額|きんがく}は{練習用|れんしゅうよう}の{例|れい}です。' },
                  { text: '500{円|えん}ください。', hint: 'ほしい{数|かず}を「〜つください」で{伝|つた}えましょう。' },
                  { text: 'いくらですか。', hint: '{値段|ねだん}はもう{聞|き}きました。' }
                ]
              },
              {
                line: '2つで1000{円|えん}です。ありがとうございます。', en: 'That is 1,000 yen for two. Thank you.',
                zh: '两个一共1000日元。谢谢。', ko: '두 개에 1000엔입니다. 감사합니다.', vi: 'Hai cái là 1.000 yên. Cảm ơn quý khách.',
                ne: 'दुईवटाको १००० येन भयो। धन्यवाद।', id: 'Dua buah jadi 1.000 yen. Terima kasih.',
                choices: [
                  { text: 'はい、1000{円|えん}です。どうも。', ok: true },
                  { text: '1000{円|えん}をください。', hint: 'お{金|かね}を{払|はら}うのはあなたです。' },
                  { text: 'いらっしゃいませ。', hint: 'これはお{店|みせ}の{人|ひと}が{言|い}う{言葉|ことば}です。' }
                ]
              }
            ]
          },
          {
            id: 'asakusa-photo', place: 'asakusa', checkpoint: 'kaminarimon', icon: '📷',
            title: '{写真|しゃしん}をたのむ',
            subtitle: M('Asking someone to take a photo', '请人帮忙拍照', '사진 부탁하기', 'Nhờ chụp ảnh', 'फोटो खिचिदिन अनुरोध', 'Minta difotokan'),
            partner: '{観光客|かんこうきゃく}',
            steps: [
              {
                situation: '{雷門|かみなりもん}の{前|まえ}で{写真|しゃしん}を{撮|と}ってほしいです。{近|ちか}くの{人|ひと}にたのみます。',
                choices: [
                  { text: 'すみません、{写真|しゃしん}を{撮|と}っていただけませんか。', ok: true, hint: '「〜ていただけませんか」はていねいなお{願|ねが}いの{言|い}い{方|かた}です。' },
                  { text: '{写真|しゃしん}を{撮|と}ります。', hint: 'これは{自分|じぶん}が{撮|と}るときの{言|い}い{方|かた}です。' },
                  { text: 'カメラをあげます。', hint: 'カメラをあげるのではなく、{写真|しゃしん}をお{願|ねが}いしましょう。' }
                ]
              },
              {
                line: 'いいですよ。{提灯|ちょうちん}も{入|い}れますね。はい、チーズ。', en: 'Sure. I will include the lantern too. Say cheese.',
                zh: '好啊。把灯笼也拍进去吧。来，茄子！', ko: '좋아요. 등불도 넣을게요. 자, 치즈.', vi: 'Được thôi. Tôi chụp cả đèn lồng nhé. Nào, cười lên.',
                ne: 'हुन्छ। लालटिन पनि समेट्छु है। ल, चिज।', id: 'Boleh. Lampionnya juga saya masukkan, ya. Ayo, cheese.',
                choices: [
                  { text: 'ありがとうございました。', ok: true, hint: 'してもらったことには「ありがとうございました」と{言|い}います。' },
                  { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' },
                  { text: 'すみません、{撮|と}らないでください。', hint: '{自分|じぶん}でお{願|ねが}いしました。お{礼|れい}を{言|い}いましょう。' }
                ]
              }
            ]
          },
          {
            id: 'asakusa-omikuji', place: 'asakusa', checkpoint: 'omikuji', icon: '📜',
            title: 'おみくじ',
            subtitle: M('Fortune slip', '求签', '오미쿠지', 'Rút quẻ omikuji', 'ओमिकुजी', 'Kertas ramalan'),
            partner: 'ガイドさん',
            steps: [
              {
                situation: 'おみくじを{引|ひ}きました。「{凶|きょう}」と{書|か}いてあります。ガイドさんに{聞|き}きます。',
                choices: [
                  { text: 'すみません、「{凶|きょう}」はどういう{意味|いみ}ですか。', ok: true, hint: 'わからない{言葉|ことば}は「どういう{意味|いみ}ですか」と{聞|き}きます。' },
                  { text: '「{凶|きょう}」です。', hint: '{聞|き}きたいことを{質問|しつもん}にしましょう。' },
                  { text: 'おめでとうございます。', hint: 'これはいいことがあった{人|ひと}に{言|い}う{言葉|ことば}です。' }
                ]
              },
              {
                line: 'あまりよくない、という{意味|いみ}です。でも、{大丈夫|だいじょうぶ}ですよ。{決|き}められた{場所|ばしょ}に{結|むす}びましょう。', en: 'It means "not very good." But do not worry. Let\'s tie it at the designated place.',
                zh: '意思是"不太好"。不过没关系，把它系在指定的地方吧。', ko: '별로 좋지 않다는 뜻이에요. 하지만 괜찮아요. 정해진 곳에 묶읍시다.', vi: 'Nghĩa là "không tốt lắm". Nhưng không sao đâu. Hãy buộc nó ở nơi quy định nhé.',
                ne: 'यसको अर्थ "त्यति राम्रो छैन" हो। तर चिन्ता नगर्नुहोस्। तोकिएको ठाउँमा बाँधौँ।', id: 'Artinya "kurang baik". Tapi tidak apa-apa. Mari kita ikat di tempat yang ditentukan.',
                choices: [
                  { text: 'わかりました。あそこに{結|むす}びます。', ok: true },
                  { text: 'じゃあ、{道|みち}に{捨|す}てます。', hint: 'ゴミを{道|みち}に{捨|す}ててはいけません。{決|き}められた{場所|ばしょ}に{結|むす}びましょう。' },
                  { text: 'はい、{木|き}に{登|のぼ}ります。', hint: '{木|き}に{登|のぼ}るのは{危|あぶ}ないです。{決|き}められた{場所|ばしょ}に{結|むす}びましょう。' }
                ]
              }
            ]
          }
        ],

        quiz: [
          {
            id: 'as-q1', q: '「提灯」の{読|よ}み{方|かた}はどれですか。',
            choices: ['ていとう', 'さげひ', 'ちょうちん'], answer: 2,
            explain: T('「{提灯|ちょうちん}」と{読|よ}みます。{雷門|かみなりもん}には{大|おお}きな{提灯|ちょうちん}があります。', 'It is read "chochin" (paper lantern). Kaminarimon has a huge one.', '读作"ちょうちん"（灯笼）。雷门挂着一个大灯笼。', '"ちょうちん"(등불)이라고 읽습니다. 가미나리몬에는 큰 등불이 있습니다.', 'Đọc là "chochin" (đèn lồng). Ở Kaminarimon có một chiếc đèn lồng lớn.', '"चोचिन" (लालटिन) भनेर पढिन्छ। कामिनारिमोनमा ठूलो लालटिन छ।', 'Dibaca "chochin" (lampion). Di Kaminarimon ada lampion besar.')
          },
          {
            id: 'as-q2', q: '「雷」の{読|よ}み{方|かた}はどれですか。',
            choices: ['あめ', 'くも', 'かみなり'], answer: 2,
            explain: T('「{雷|かみなり}」は、{雨|あめ}の{日|ひ}に{空|そら}で「ゴロゴロ」と{鳴|な}るものです。「{雷門|かみなりもん}」の「{雷|かみなり}」です。', '"Kaminari" means thunder, as in "Kaminarimon."', '"かみなり"是雷的意思，就是"雷门"的"雷"。', '"かみなり"는 천둥이라는 뜻으로, "가미나리몬"의 "가미나리"입니다.', '"Kaminari" nghĩa là sấm, như trong "Kaminarimon".', '"कामिनारी" को अर्थ चट्याङ हो, "कामिनारिमोन" मा जस्तै।', '"Kaminari" berarti petir, seperti dalam "Kaminarimon".')
          },
          {
            id: 'as-q3', q: '{雷門|かみなりもん}の{正式|せいしき}な{名前|なまえ}はどれですか。',
            choices: ['{風雷神門|ふうらいじんもん}', '{宝蔵門|ほうぞうもん}', '{仲見世門|なかみせもん}'], answer: 0,
            explain: T('{門|もん}の{左右|さゆう}に{風|かぜ}の{神|かみ}と{雷|かみなり}の{神|かみ}がいるので、「{風雷神門|ふうらいじんもん}」といいます。', 'Because the wind god and thunder god stand on both sides, it is called "Fuuraijinmon."', '因为门的左右有风神和雷神，所以叫"风雷神门"。', '문의 좌우에 바람의 신과 천둥의 신이 있어서 "후라이진몬"이라고 합니다.', 'Vì hai bên cổng có thần Gió và thần Sấm nên gọi là "Fuuraijinmon".', 'ढोकाको दुवैतिर हावा र चट्याङका देवता भएकाले "फुराइजिनमोन" भनिन्छ।', 'Karena di kedua sisi ada dewa angin dan dewa petir, gerbang ini disebut "Fuuraijinmon".')
          },
          {
            id: 'as-q4', q: '{仲見世|なかみせ}はどんな{場所|ばしょ}ですか。',
            choices: ['お{店|みせ}が{並|なら}ぶ{参道|さんどう}', '{大|おお}きな{公園|こうえん}', '{電車|でんしゃ}の{駅|えき}'], answer: 0,
            explain: T('{雷門|かみなりもん}から{宝蔵門|ほうぞうもん}まで、{約|やく}250メートルの{参道|さんどう}にお{店|みせ}が{並|なら}んでいます。', 'Shops line the approximately 250 m path from Kaminarimon to Hozomon.', '从雷门到宝藏门约250米的参道上商店林立。', '가미나리몬에서 호조몬까지 약 250m 참배길에 가게가 늘어서 있습니다.', 'Các cửa hàng nằm dọc con đường dài khoảng 250 m từ Kaminarimon đến Hozomon.', 'कामिनारिमोनदेखि होजोमोनसम्म करिब २५० मिटर बाटोमा पसलहरू छन्।', 'Toko-toko berjajar di jalan sepanjang sekitar 250 m dari Kaminarimon sampai Hozomon.')
          },
          {
            id: 'as-q5', q: 'お{寺|てら}でお{参|まい}りするとき、どうしますか。',
            choices: ['{手|て}を2{回|かい}たたく', '{手|て}をたたかないで{手|て}を{合|あ}わせる', '{大|おお}きな{声|こえ}で{歌|うた}う'], answer: 1,
            explain: T('お{寺|てら}では{手|て}をたたかないで、{静|しず}かに{手|て}を{合|あ}わせます。{手|て}をたたくのは{神社|じんじゃ}です。', 'At temples, you put your palms together quietly without clapping. Clapping is for Shinto shrines.', '在寺庙里不拍手，安静地双手合十。拍手是在神社。', '절에서는 손뼉을 치지 않고 조용히 두 손을 모읍니다. 손뼉을 치는 것은 신사입니다.', 'Ở chùa, lặng lẽ chắp tay mà không vỗ tay. Vỗ tay là ở đền Thần đạo.', 'बौद्ध मन्दिरमा ताली नबजाई शान्तसँग हात जोडिन्छ। ताली सिन्तो मन्दिरमा बजाइन्छ।', 'Di kuil Buddha, tangkupkan tangan dengan tenang tanpa bertepuk. Bertepuk tangan dilakukan di kuil Shinto.')
          },
          {
            id: 'as-q6', q: 'お{水舎|みずや}で、してはいけないことはどれですか。',
            choices: ['{柄杓|ひしゃく}に{直接|ちょくせつ}{口|くち}をつける', '{左手|ひだりて}を{洗|あら}う', '{手|て}に{水|みず}を{受|う}けて{口|くち}をすすぐ'], answer: 0,
            explain: T('{口|くち}をすすぐときは{左手|ひだりて}に{水|みず}を{受|う}けます。{柄杓|ひしゃく}に{口|くち}をつけてはいけません。', 'To rinse your mouth, pour water into your left hand. Never put your mouth on the ladle.', '漱口时用左手接水，不可直接用嘴碰水勺。', '입을 헹굴 때는 왼손에 물을 받습니다. 국자에 입을 대면 안 됩니다.', 'Khi súc miệng, hãy hứng nước vào tay trái. Không được đặt miệng vào gáo.', 'मुख कुल्ला गर्दा देब्रे हातमा पानी लिनुहोस्। डाडुमा मुख लगाउनु हुँदैन।', 'Untuk berkumur, tampung air di tangan kiri. Jangan menempelkan mulut ke gayung.')
          },
          {
            id: 'as-q7', q: 'おみくじで「凶」が{出|で}ました。「凶」の{意味|いみ}はどれですか。',
            choices: ['とてもいい', 'もう{一回|いっかい}', 'あまりよくない'], answer: 2,
            explain: T('「{凶|きょう}」はよくない{運|うん}という{意味|いみ}です。{浅草寺|せんそうじ}では、{決|き}められた{場所|ばしょ}に{結|むす}びます。', '"Kyo" means bad luck. At Senso-ji, you tie it at the designated place.', '"凶"是运气不好的意思。在浅草寺，要系在指定的地方。', '"흉"은 나쁜 운이라는 뜻입니다. 센소지에서는 정해진 곳에 묶습니다.', '"Kyo" nghĩa là vận xui. Ở Senso-ji, hãy buộc nó ở nơi quy định.', '"क्यो" को अर्थ अशुभ हो। सेन्सोजीमा यसलाई तोकिएको ठाउँमा बाँधिन्छ।', '"Kyo" berarti sial. Di Senso-ji, ikatlah di tempat yang ditentukan.')
          },
          {
            id: 'as-q8', q: '{値段|ねだん}を{聞|き}きたいとき、{何|なん}と{言|い}いますか。',
            choices: ['これはいくらですか。', 'これは{何|なん}ですか。', 'これはどこですか。'], answer: 0,
            explain: T('「いくらですか」で{値段|ねだん}を{聞|き}きます。', '"Ikura desu ka" asks the price.', '用"いくらですか"询问价格。', '"いくらですか"로 가격을 묻습니다.', 'Dùng "ikura desu ka" để hỏi giá.', '"इकुरा देसु का" ले मूल्य सोधिन्छ।', '"Ikura desu ka" dipakai untuk menanyakan harga.')
          },
          {
            id: 'as-q9', q: '{知|し}らない{人|ひと}に{写真|しゃしん}をたのむとき、いちばんていねいなのはどれですか。',
            choices: ['{撮|と}って。', '{撮|と}ります。', '{撮|と}っていただけませんか。'], answer: 2,
            explain: T('「〜ていただけませんか」はていねいなお{願|ねが}いです。{知|し}らない{人|ひと}にはこれを{使|つか}いましょう。', '"~te itadakemasen ka" is a polite request. Use it with strangers.', '"～ていただけませんか"是礼貌的请求，对陌生人请用这个说法。', '"~ていただけませんか"는 정중한 부탁입니다. 모르는 사람에게는 이것을 씁시다.', '"~te itadakemasen ka" là cách nhờ lịch sự. Hãy dùng với người lạ.', '"~ते इतादाकेमासेन का" विनम्र अनुरोध हो। अपरिचितसँग यो प्रयोग गर्नुहोस्।', '"~te itadakemasen ka" adalah permintaan sopan. Gunakan kepada orang yang tidak dikenal.')
          },
          {
            id: 'as-q10', q: '{伝説|でんせつ}では、{浅草寺|せんそうじ}の{観音|かんのん}さまの{像|ぞう}はどこで{見|み}つかりましたか。',
            choices: ['{山|やま}の{上|うえ}', '{川|かわ}の{漁|りょう}の{網|あみ}の{中|なか}', 'お{店|みせ}の{中|なか}'], answer: 1,
            explain: T('628{年|ねん}、{今|いま}の{隅田川|すみだがわ}で{漁|りょう}をしていた{兄弟|きょうだい}の{網|あみ}にかかったと{伝|つた}えられています。', 'According to tradition, it was caught in the net of two brothers fishing in what is now the Sumida River in 628.', '相传628年，它被在今天的隅田川捕鱼的两兄弟用渔网捞到。', '628년, 지금의 스미다강에서 고기잡이를 하던 형제의 그물에 걸렸다고 전해집니다.', 'Tương truyền năm 628, bức tượng mắc vào lưới của hai anh em đánh cá trên sông Sumida ngày nay.', 'परम्पराअनुसार ६२८ सालमा अहिलेको सुमिदा नदीमा माछा मार्ने दुई दाजुभाइको जालमा यो परेको थियो।', 'Menurut tradisi, patung itu tersangkut di jaring dua bersaudara yang menangkap ikan di Sungai Sumida sekarang pada tahun 628.')
          }
        ],

        missions: [
          {
            id: 'as-m1', order: 1, checkpoint: 'kaminarimon', type: 'conversation', ref: 'asakusa-photo',
            title: '{雷門|かみなりもん}で{写真|しゃしん}をたのもう',
            goal: T('ていねいに{写真|しゃしん}をたのむ{会話|かいわ}をしよう。', 'Politely ask someone to take your photo.', '礼貌地请人帮忙拍照。', '정중하게 사진을 부탁하는 대화를 해 보세요.', 'Lịch sự nhờ người khác chụp ảnh.', 'विनम्र भएर फोटो खिचिदिन अनुरोध गर्नुहोस्।', 'Minta difotokan dengan sopan.')
          },
          {
            id: 'as-m2', order: 2, checkpoint: 'kaminarimon', type: 'culture', ref: 'kaminarimon',
            title: '{雷門|かみなりもん}の{秘密|ひみつ}を{知|し}ろう',
            goal: T('{雷門|かみなりもん}の{解説|かいせつ}を{読|よ}んで、「{風|かぜ}」と「{雷|かみなり}」を{覚|おぼ}えよう。', 'Read about Kaminarimon and learn "kaze" (wind) and "kaminari" (thunder).', '阅读雷门的介绍，记住"风"和"雷"。', '가미나리몬 해설을 읽고 "바람"과 "천둥"을 외우세요.', 'Đọc giới thiệu về Kaminarimon và nhớ từ "gió" và "sấm".', 'कामिनारिमोनबारे पढेर "हावा" र "चट्याङ" सिक्नुहोस्।', 'Baca tentang Kaminarimon dan hafalkan "angin" dan "petir".')
          },
          {
            id: 'as-m3', order: 3, checkpoint: 'nakamise', type: 'conversation', ref: 'asakusa-shopping',
            title: '{仲見世|なかみせ}でお{土産|みやげ}を{買|か}おう',
            goal: T('{値段|ねだん}を{聞|き}いて、ほしい{数|かず}を{伝|つた}えよう。', 'Ask the price and say how many you want.', '询问价格，并说出想要的数量。', '가격을 묻고 원하는 개수를 말해 보세요.', 'Hỏi giá và nói số lượng bạn muốn.', 'मूल्य सोधेर चाहिने सङ्ख्या भन्नुहोस्।', 'Tanyakan harga dan sebutkan jumlah yang diinginkan.')
          },
          {
            id: 'as-m4', order: 4, checkpoint: 'omizuya', type: 'quiz', ref: 'as-q6',
            title: 'お{水舎|みずや}で{清|きよ}めよう',
            goal: T('お{水舎|みずや}のマナーをクイズで{確|たし}かめよう。', 'Check the manners at the omizuya in a quiz.', '通过测验确认御水舍的礼仪。', '오미즈야의 매너를 퀴즈로 확인하세요.', 'Kiểm tra phép lịch sự ở omizuya qua câu đố.', 'ओमिजुयाको शिष्टाचार क्विजमा जाँच्नुहोस्।', 'Periksa etika di omizuya lewat kuis.')
          },
          {
            id: 'as-m5', order: 5, checkpoint: 'hondo', type: 'quiz', ref: 'as-q5',
            title: '{本堂|ほんどう}でお{参|まい}りしよう',
            goal: T('お{寺|てら}のお{参|まい}りのしかたを{選|えら}ぼう。', 'Choose the correct way to pray at a temple.', '选出在寺庙参拜的正确方式。', '절에서 참배하는 방법을 골라 보세요.', 'Chọn cách viếng chùa đúng.', 'बौद्ध मन्दिरमा पूजा गर्ने सही तरिका छान्नुहोस्।', 'Pilih cara berdoa yang benar di kuil Buddha.')
          },
          {
            id: 'as-m6', order: 6, checkpoint: 'omikuji', type: 'conversation', ref: 'asakusa-omikuji',
            title: 'おみくじを{引|ひ}こう',
            goal: T('わからない{言葉|ことば}の{意味|いみ}を{聞|き}く{会話|かいわ}をしよう。', 'Practice asking what an unknown word means.', '练习询问不懂的词语是什么意思。', '모르는 말의 뜻을 묻는 대화를 연습하세요.', 'Luyện hội thoại hỏi nghĩa của từ chưa biết.', 'नबुझेको शब्दको अर्थ सोध्ने कुराकानी अभ्यास गर्नुहोस्।', 'Latih percakapan menanyakan arti kata yang tidak diketahui.')
          }
        ],

        manners: [
          {
            id: 'hishaku', sources: ['senso-howto'],
            text: T('お{水舎|みずや}では、{柄杓|ひしゃく}に{直接|ちょくせつ}{口|くち}をつけない。', 'At the omizuya, never put your mouth directly on the ladle.', '在御水舍，不直接用嘴碰水勺。', '오미즈야에서는 국자에 직접 입을 대지 않는다.', 'Ở omizuya, không đặt miệng trực tiếp vào gáo.', 'ओमिजुयामा डाडुमा सिधै मुख नलगाउने।', 'Di omizuya, jangan menempelkan mulut langsung ke gayung.')
          },
          {
            id: 'omikuji', sources: ['senso-faq'],
            text: T('おみくじの{棒|ぼう}は{筒|つつ}にもどす。「{凶|きょう}」は{決|き}められた{場所|ばしょ}に{結|むす}ぶ。', 'Return the fortune stick to its container. Tie "kyo" slips at the designated place.', '把签棒放回签筒。"凶"签系在指定的地方。', '오미쿠지 막대는 통에 돌려놓는다. "흉"은 정해진 곳에 묶는다.', 'Trả que xăm về ống. Buộc quẻ "hung" ở nơi quy định.', 'ओमिकुजीको लट्ठी भाँडोमा फिर्ता राख्ने। "क्यो" तोकिएको ठाउँमा बाँध्ने।', 'Kembalikan batang ramalan ke tabungnya. Ikat kertas "kyo" di tempat yang ditentukan.')
          },
          {
            id: 'crowd', sources: [],
            text: T('{人|ひと}が{多|おお}い{参道|さんどう}では、{急|きゅう}に{止|と}まったり、{歩|ある}きながら{食|た}べたりしないようにする。（{一般的|いっぱんてき}なマナー）', 'On crowded paths, avoid stopping suddenly or eating while walking. (General manners)', '在人多的参道上，不要突然停下或边走边吃。（一般礼仪）', '사람이 많은 참배길에서는 갑자기 멈추거나 걸으면서 먹지 않도록 한다. (일반적인 매너)', 'Trên lối đi đông người, tránh dừng đột ngột hoặc vừa đi vừa ăn. (Phép lịch sự chung)', 'भीड भएको बाटोमा अचानक नरोकिने र हिँड्दै नखाने। (सामान्य शिष्टाचार)', 'Di jalan yang ramai, hindari berhenti tiba-tiba atau makan sambil berjalan. (Etika umum)')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '大提灯の下部などに書かれた寄進者・企業の名前（文字は「雷門」だけにするか、文字なしにする）',
            '仲見世の実在の店名・看板・商品パッケージ・キャラクター',
            '本堂内部・御宮殿（ご本尊は秘仏）の再現',
            '公式サイトの画像・文章の転載（公式サイトは写真・イラストの無断複製を禁止している）'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：「〜ていただけませんか」（N4）を含む会話の難易度と自然さ',
            '各言語の話者：6 言語の訳（とくにネパール語）',
            '仲見世の「歩きながら食べない」は公式の決まりを確認できていないため、一般的なマナーとして表示（2026-12-11・12-13 に仲見世の公式サイト「仲見世｜トップページ」「仲見世｜よくあるご質問」と浅草寺「よくあるご質問」を確認したが、食べ歩きの記載なし）',
            '宝蔵門の大提灯は浅草寺公式「宝蔵門」に令和8年（2026）10月に新調とある。教材は雷門の大提灯の数字だけを使っている。3D の参考資料は新調後のものにする',
            'おみくじ・お水舎の 3D 上の位置は例として扱う'
          ]
        }
      },

      // ===================== 奈良公園（シカと東大寺）=====================
      {
        id: 'nara-park', category: 'famous', icon: '🦌', jlpt: 'N5', difficulty: 1, status: 'draft',
        title: '{奈良公園|ならこうえん}',
        subtitle: M('Nara Park', '奈良公园', '나라 공원', 'Công viên Nara', 'नारा पार्क', 'Taman Nara'),
        area: T('{奈良県|ならけん}{奈良市|ならし}', 'Nara City, Nara Prefecture', '奈良县奈良市', '나라현 나라시', 'Thành phố Nara, tỉnh Nara', 'नारा सहर, नारा प्रिफेक्चर', 'Kota Nara, Prefektur Nara'),
        summary: T(
          '{奈良公園|ならこうえん}には、たくさんの{鹿|しか}がいます。{鹿|しか}は{国|くに}の{天然記念物|てんねんきねんぶつ}で、{野生|やせい}の{動物|どうぶつ}です。{近|ちか}くの{東大寺|とうだいじ}には{大|おお}きな{大仏|だいぶつ}があります。',
          'Many deer live in Nara Park. They are a national natural monument and are wild animals. Nearby Todai-ji Temple has a huge Great Buddha.',
          '奈良公园里有很多鹿。这些鹿是国家指定的天然纪念物，是野生动物。附近的东大寺有一尊巨大的大佛。',
          '나라 공원에는 사슴이 많이 있습니다. 사슴은 국가 천연기념물이며 야생 동물입니다. 근처 도다이지에는 큰 대불이 있습니다.',
          'Công viên Nara có rất nhiều hươu. Hươu ở đây là di tích thiên nhiên quốc gia và là động vật hoang dã. Chùa Todai-ji gần đó có tượng Đại Phật rất lớn.',
          'नारा पार्कमा धेरै मृग छन्। यी मृग राष्ट्रिय प्राकृतिक स्मारक र जङ्गली जनावर हुन्। नजिकैको तोदाइजी मन्दिरमा ठूलो बुद्ध मूर्ति छ।',
          'Di Taman Nara ada banyak rusa. Rusa ini adalah monumen alam nasional dan merupakan hewan liar. Kuil Todai-ji di dekatnya memiliki patung Buddha Besar.'
        ),

        checkpoints: [
          {
            id: 'senbei-stand', name: '{鹿|しか}せんべいの{売|う}り{場|ば}',
            note: T('{鹿|しか}にあげる「{鹿|しか}せんべい」を{買|か}う{場所|ばしょ}です。（{場所|ばしょ}は 3D {上|じょう}の{例|れい}）', 'Where you buy "shika senbei" crackers for the deer. (The location is an example in 3D.)', '购买喂鹿用的"鹿饼干"的地方。（3D中的位置为示例）', '사슴에게 줄 "시카센베이"를 사는 곳입니다. (3D상의 위치는 예시)', 'Nơi mua bánh "shika senbei" cho hươu ăn. (Vị trí trong 3D chỉ là ví dụ.)', 'मृगलाई दिने "सिका सेन्बेई" किन्ने ठाउँ। (3D मा स्थान उदाहरण मात्र हो।)', 'Tempat membeli kerupuk "shika senbei" untuk rusa. (Lokasi di 3D hanya contoh.)'),
            sources: ['nara-pref-deer']
          },
          {
            id: 'shibafu', name: '{芝生|しばふ}の{広場|ひろば}',
            note: T('{鹿|しか}が{芝|しば}を{食|た}べている{広|ひろ}い{場所|ばしょ}です。', 'An open lawn where deer eat grass.', '鹿在吃草的宽阔草地。', '사슴이 잔디를 먹고 있는 넓은 곳입니다.', 'Bãi cỏ rộng nơi hươu đang ăn cỏ.', 'मृगहरूले घाँस खाने खुला चौर।', 'Lapangan rumput luas tempat rusa makan rumput.'),
            sources: ['naradeer-ecology']
          },
          {
            id: 'nandaimon', name: '{南大門|なんだいもん}',
            note: T('{東大寺|とうだいじ}の{大|おお}きな{門|もん}です。', 'The large gate of Todai-ji.', '东大寺的大门。', '도다이지의 큰 문입니다.', 'Cổng lớn của chùa Todai-ji.', 'तोदाइजीको ठूलो ढोका।', 'Gerbang besar Todai-ji.'),
            sources: []
          },
          {
            id: 'daibutsuden', name: '{大仏殿|だいぶつでん}',
            note: T('{大仏|だいぶつ}がいるお{堂|どう}です。{高|たか}さは{約|やく}49メートルあります。', 'The hall of the Great Buddha. It is about 49 m tall.', '供奉大佛的殿堂，高约49米。', '대불이 있는 불당입니다. 높이는 약 49m입니다.', 'Điện thờ Đại Phật, cao khoảng 49 m.', 'ठूलो बुद्ध मूर्ति रहेको भवन, करिब ४९ मिटर अग्लो।', 'Aula tempat Buddha Besar, tingginya sekitar 49 m.'),
            sources: ['todaiji-daibutsuden']
          }
        ],

        culture: [
          {
            id: 'deer', title: '{奈良|なら}の{鹿|しか}',
            text: T(
              '{奈良公園|ならこうえん}の{鹿|しか}は{国|くに}の{天然記念物|てんねんきねんぶつ}です。ペットではなく、{野生|やせい}の{動物|どうぶつ}です。2026{年|ねん}7{月|がつ}の{調査|ちょうさ}では、1,687{頭|とう}いました。',
              'The deer in Nara Park are a national natural monument. They are not pets but wild animals. A July 2026 survey counted 1,687 deer.',
              '奈良公园的鹿是国家天然纪念物。它们不是宠物，而是野生动物。2026年7月的调查共有1,687头。',
              '나라 공원의 사슴은 국가 천연기념물입니다. 반려동물이 아니라 야생 동물입니다. 2026년 7월 조사에서는 1,687마리였습니다.',
              'Hươu ở công viên Nara là di tích thiên nhiên quốc gia. Chúng không phải thú cưng mà là động vật hoang dã. Theo khảo sát tháng 7 năm 2026, có 1.687 con.',
              'नारा पार्कका मृग राष्ट्रिय प्राकृतिक स्मारक हुन्। तिनीहरू घरपालुवा होइनन्, जङ्गली जनावर हुन्। सन् २०२६ जुलाईको सर्वेक्षणमा १,६८७ वटा मृग थिए।',
              'Rusa di Taman Nara adalah monumen alam nasional. Mereka bukan hewan peliharaan, melainkan hewan liar. Survei Juli 2026 mencatat 1.687 ekor.'
            ),
            sources: ['nara-pref-deer']
          },
          {
            id: 'legend', title: '{白|しろ}い{鹿|しか}の{伝説|でんせつ}',
            text: T(
              '{春日大社|かすがたいしゃ}にまつられている{神様|かみさま}が、{白|しろ}い{鹿|しか}に{乗|の}ってやってきたという{伝説|でんせつ}があります。そのため、{奈良|なら}の{鹿|しか}は{昔|むかし}から{大切|たいせつ}にされてきました。',
              'There is a legend that the deity enshrined at Kasuga Taisha came riding on a white deer. For this reason, the deer of Nara have long been treasured.',
              '有传说称，春日大社供奉的神明是骑着白鹿来的。因此，奈良的鹿自古以来就受到珍视。',
              '가스가 대사에 모셔진 신이 흰 사슴을 타고 왔다는 전설이 있습니다. 그래서 나라의 사슴은 옛날부터 소중히 여겨져 왔습니다.',
              'Có truyền thuyết kể rằng vị thần được thờ ở đền Kasuga Taisha đã cưỡi một con hươu trắng đến. Vì vậy, hươu ở Nara từ xưa đã được trân trọng.',
              'कासुगा तइशामा पुजिने देवता सेतो मृग चढेर आएका थिए भन्ने किंवदन्ती छ। त्यसैले नाराका मृगलाई पहिलेदेखि नै महत्त्व दिइएको छ।',
              'Ada legenda bahwa dewa yang dipuja di Kasuga Taisha datang dengan menunggang rusa putih. Karena itu, rusa Nara sejak dulu dihargai.'
            ),
            sources: ['nara-pref-deer']
          },
          {
            id: 'senbei', title: '{鹿|しか}せんべい',
            text: T(
              '{鹿|しか}にあげていいのは「{鹿|しか}せんべい」だけです。{砂糖|さとう}は{入|はい}っていません。{鹿|しか}せんべいはおやつで、{鹿|しか}の{主食|しゅしょく}は{公園|こうえん}の{芝|しば}です。ほかの{食|た}べ{物|もの}をあげると、{鹿|しか}がおなかをこわします。',
              'The only food you may give the deer is "shika senbei." It contains no sugar. Shika senbei is a snack; the deer\'s main food is the grass in the park. Other foods can make the deer sick.',
              '只能给鹿喂"鹿饼干"，里面不含糖。鹿饼干只是零食，鹿的主食是公园里的草。喂其他食物会让鹿闹肚子。',
              '사슴에게 줘도 되는 것은 "시카센베이"뿐입니다. 설탕은 들어 있지 않습니다. 시카센베이는 간식이고, 사슴의 주식은 공원의 잔디입니다. 다른 음식을 주면 사슴이 배탈이 납니다.',
              'Chỉ được cho hươu ăn "shika senbei". Bánh không có đường. Shika senbei chỉ là đồ ăn vặt, thức ăn chính của hươu là cỏ trong công viên. Cho ăn thứ khác sẽ làm hươu đau bụng.',
              'मृगलाई "सिका सेन्बेई" मात्र दिन मिल्छ। यसमा चिनी हुँदैन। सिका सेन्बेई खाजा मात्र हो, मृगको मुख्य खाना पार्कको घाँस हो। अरू खाना दिए मृगको पेट बिग्रन्छ।',
              'Satu-satunya makanan yang boleh diberikan kepada rusa adalah "shika senbei". Isinya tidak mengandung gula. Shika senbei hanya camilan; makanan utama rusa adalah rumput di taman. Makanan lain bisa membuat rusa sakit perut.'
            ),
            sources: ['nara-pref-deer', 'naradeer-ecology']
          },
          {
            id: 'safety', title: '{鹿|しか}に{気|き}をつけよう',
            text: T(
              '{鹿|しか}は{慣|な}れているように{見|み}えても、かんだり、たたいたり、{角|つの}で{突|つ}いたりすることがあります。せんべいはじらさないで、すぐにあげましょう。6{月|がつ}ごろは{子|こ}どもを{守|まも}るメスの{鹿|しか}、11{月|がつ}ごろはオスの{鹿|しか}が{特|とく}に{気|き}が{荒|あら}くなります。',
              'Even if they seem tame, deer may bite, hit, or butt you with their antlers. Do not tease them; give the crackers quickly. Around June, mothers protecting fawns, and around November, male deer become especially aggressive.',
              '鹿看起来很温顺，但也可能会咬人、踢人或用角顶人。喂饼干时不要逗它，要尽快给。6月前后保护幼鹿的母鹿、11月前后的公鹿脾气会特别暴躁。',
              '사슴은 익숙해 보여도 물거나, 치거나, 뿔로 들이받을 수 있습니다. 센베이는 약 올리지 말고 바로 주세요. 6월쯤에는 새끼를 지키는 암사슴, 11월쯤에는 수사슴이 특히 사나워집니다.',
              'Dù trông có vẻ quen người, hươu vẫn có thể cắn, đánh hoặc húc bằng sừng. Đừng trêu chọc, hãy cho bánh ngay. Khoảng tháng 6, hươu mẹ bảo vệ con, và khoảng tháng 11, hươu đực trở nên đặc biệt hung dữ.',
              'मृग बानी परेजस्तो देखिए पनि टोक्न, हान्न वा सिङले हान्न सक्छन्। सेन्बेई दिँदा नजिस्क्याई तुरुन्तै दिनुहोस्। जुनतिर बच्चा जोगाउने माउ मृग र नोभेम्बरतिर भाले मृग विशेष रिसाहा हुन्छन्।',
              'Meski terlihat jinak, rusa bisa menggigit, memukul, atau menyeruduk dengan tanduknya. Jangan menggoda; berikan kerupuk dengan cepat. Sekitar Juni, induk rusa yang melindungi anaknya, dan sekitar November, rusa jantan menjadi sangat agresif.'
            ),
            sources: ['naradeer-keihatsu']
          },
          {
            id: 'daibutsu', title: '{東大寺|とうだいじ}の{大仏|だいぶつ}',
            text: T(
              '{東大寺|とうだいじ}の{大仏|だいぶつ}は、{聖武天皇|しょうむてんのう}の{願|ねが}いで{作|つく}られ、752{年|ねん}に{完成|かんせい}のお{祝|いわ}い（{開眼供養|かいげんくよう}）がありました。{大仏|だいぶつ}の{高|たか}さは{約|やく}15メートルです。{東大寺|とうだいじ}は1998{年|ねん}に「{古都奈良|ことなら}の{文化財|ぶんかざい}」として{世界遺産|せかいいさん}になりました。',
              'The Great Buddha of Todai-ji was made at the wish of Emperor Shomu, and its completion ceremony (kaigen kuyo) was held in 752. The Buddha is about 15 m tall. In 1998 Todai-ji became a World Heritage site as part of "Historic Monuments of Ancient Nara."',
              '东大寺的大佛是根据圣武天皇的心愿建造的，752年举行了开眼供养（落成仪式）。大佛高约15米。1998年，东大寺作为"古都奈良的文化财"被列入世界遗产。',
              '도다이지의 대불은 쇼무 천황의 바람으로 만들어졌으며, 752년에 완성 의식(개안 공양)이 열렸습니다. 대불의 높이는 약 15m입니다. 도다이지는 1998년 "고도 나라의 문화재"로 세계유산이 되었습니다.',
              'Tượng Đại Phật chùa Todai-ji được làm theo nguyện vọng của Thiên hoàng Shomu, và lễ khánh thành (kaigen kuyo) được tổ chức năm 752. Tượng cao khoảng 15 m. Năm 1998, Todai-ji trở thành Di sản thế giới trong "Các di tích lịch sử của cố đô Nara".',
              'तोदाइजीको ठूलो बुद्ध मूर्ति सम्राट शोमुको इच्छाअनुसार बनाइएको हो, र ७५२ सालमा यसको उद्घाटन समारोह (काइगेन कुयो) भयो। मूर्ति करिब १५ मिटर अग्लो छ। सन् १९९८ मा तोदाइजी "पुरानो राजधानी नाराका सांस्कृतिक सम्पदा" को रूपमा विश्व सम्पदा बन्यो।',
              'Buddha Besar Todai-ji dibuat atas keinginan Kaisar Shomu, dan upacara peresmiannya (kaigen kuyo) diadakan pada tahun 752. Tingginya sekitar 15 m. Pada tahun 1998, Todai-ji menjadi Warisan Dunia sebagai bagian dari "Monumen Bersejarah Nara Kuno".'
            ),
            sources: ['todaiji-history', 'todaiji-daibutsuden-ja', 'todaiji-faq', 'bunka-whs']
          }
        ],

        vocab: [
          { id: 'shika', jp: '{鹿|しか}', jlpt: '-', meaning: M('deer', '鹿', '사슴', 'con hươu', 'मृग', 'rusa') },
          { id: 'koen', jp: '{公園|こうえん}', jlpt: 'N5', meaning: M('park', '公园', '공원', 'công viên', 'पार्क', 'taman') },
          { id: 'shibafu', jp: '{芝生|しばふ}', jlpt: '-', meaning: M('lawn, grass', '草坪', '잔디밭', 'bãi cỏ', 'चौर (घाँसे मैदान)', 'halaman rumput') },
          { id: 'senbei', jp: 'せんべい', jlpt: '-', meaning: M('rice cracker', '仙贝（米饼）', '센베이(쌀과자)', 'bánh gạo senbei', 'चामलको बिस्कुट', 'kerupuk beras') },
          { id: 'ageru', jp: 'あげる', jlpt: 'N5', meaning: M('to give', '给', '주다', 'cho, tặng', 'दिनु', 'memberi') },
          { id: 'kamu', jp: 'かむ', jlpt: '-', meaning: M('to bite', '咬', '물다', 'cắn', 'टोक्नु', 'menggigit') },
          { id: 'abunai', jp: '{危|あぶ}ない', jlpt: 'N5', meaning: M('dangerous', '危险', '위험하다', 'nguy hiểm', 'खतरनाक', 'berbahaya') },
          { id: 'kiwotsukeru', jp: '{気|き}をつける', jlpt: 'N4', meaning: M('to be careful', '小心', '조심하다', 'cẩn thận', 'होसियार हुनु', 'berhati-hati') },
          { id: 'tsuno', jp: '{角|つの}', jlpt: '-', meaning: M('antler, horn', '角', '뿔', 'sừng', 'सिङ', 'tanduk') },
          { id: 'daibutsu', jp: '{大仏|だいぶつ}', jlpt: '-', meaning: M('Great Buddha (large Buddha statue)', '大佛', '대불(큰 불상)', 'tượng Đại Phật', 'ठूलो बुद्ध मूर्ति', 'patung Buddha Besar') },
          { id: 'ookii', jp: '{大|おお}きい', jlpt: 'N5', meaning: M('big', '大', '크다', 'to, lớn', 'ठूलो', 'besar') },
          { id: 'tennenkinenbutsu', jp: '{天然記念物|てんねんきねんぶつ}', jlpt: '-', meaning: M('natural monument', '天然纪念物', '천연기념물', 'di tích thiên nhiên', 'प्राकृतिक स्मारक', 'monumen alam') },
          { id: 'gomi', jp: 'ゴミ', jlpt: '-', meaning: M('trash', '垃圾', '쓰레기', 'rác', 'फोहोर', 'sampah') },
          { id: 'mochikaeru', jp: '{持|も}って{帰|かえ}る', jlpt: 'N4', meaning: M('to take home', '带回去', '가지고 돌아가다', 'mang về', 'घर लैजानु', 'membawa pulang') }
        ],

        conversations: [
          {
            id: 'nara-senbei', place: 'nara-park', checkpoint: 'senbei-stand', icon: '🍘',
            title: '{鹿|しか}せんべいを{買|か}う',
            subtitle: M('Buying deer crackers', '买鹿饼干', '사슴 센베이 사기', 'Mua bánh cho hươu', 'मृगको बिस्कुट किन्ने', 'Membeli kerupuk rusa'),
            partner: 'お{店|みせ}の{人|ひと}',
            steps: [
              {
                situation: '{鹿|しか}にせんべいをあげたいです。お{店|みせ}の{人|ひと}に{言|い}います。',
                choices: [
                  { text: 'すみません、{鹿|しか}せんべいを1つください。', ok: true },
                  { text: '{鹿|しか}はどこですか。', hint: '{鹿|しか}はもう{近|ちか}くにいます。せんべいを{買|か}いましょう。' },
                  { text: 'ごちそうさまでした。', hint: '{食|た}べたあとに{言|い}う{言葉|ことば}です。' }
                ]
              },
              {
                line: 'はい、200{円|えん}です。', en: 'Sure, that is 200 yen.',
                zh: '好的，200日元。', ko: '네, 200엔입니다.', vi: 'Vâng, 200 yên ạ.',
                ne: 'हुन्छ, २०० येन भयो।', id: 'Baik, 200 yen.',
                choices: [
                  { text: 'はい、200{円|えん}です。', ok: true, hint: 'この{金額|きんがく}は{練習用|れんしゅうよう}の{例|れい}です。' },
                  { text: '200{円|えん}をください。', hint: 'お{金|かね}を{払|はら}うのはあなたです。' },
                  { text: '{高|たか}いですね。さようなら。', hint: '{買|か}いたいと{言|い}いました。お{金|かね}を{払|はら}いましょう。' }
                ]
              },
              {
                line: '{鹿|しか}にあげるときは、じらさないで、すぐにあげてくださいね。', en: 'When you feed the deer, do not tease them. Give it right away.',
                zh: '喂鹿的时候不要逗它，请马上给它。', ko: '사슴에게 줄 때는 약 올리지 말고 바로 주세요.', vi: 'Khi cho hươu ăn, đừng trêu chọc, hãy cho ngay nhé.',
                ne: 'मृगलाई दिँदा नजिस्क्याई तुरुन्तै दिनुहोला।', id: 'Saat memberi rusa, jangan digoda, langsung berikan, ya.',
                choices: [
                  { text: 'わかりました。すぐにあげます。', ok: true },
                  { text: 'はい、{長|なが}く{見|み}せます。', hint: 'じらすと{鹿|しか}が{怒|おこ}ることがあります。' },
                  { text: 'いいえ、{自分|じぶん}で{食|た}べます。', hint: '{鹿|しか}せんべいは{鹿|しか}のためのものです。' }
                ]
              }
            ]
          },
          {
            id: 'nara-safety', place: 'nara-park', checkpoint: 'shibafu', icon: '⚠️',
            title: '{鹿|しか}との{接|せっ}し{方|かた}',
            subtitle: M('How to act around deer', '与鹿相处的方式', '사슴을 대하는 법', 'Cách cư xử với hươu', 'मृगसँग कसरी व्यवहार गर्ने', 'Cara bersikap terhadap rusa'),
            partner: 'ガイドさん',
            steps: [
              {
                line: 'あ、{鹿|しか}が{近|ちか}くに{来|き}ましたね。', en: 'Oh, a deer has come close.',
                zh: '啊，鹿走过来了。', ko: '아, 사슴이 가까이 왔네요.', vi: 'Ồ, có con hươu đến gần rồi.',
                ne: 'ए, मृग नजिकै आयो।', id: 'Wah, rusanya datang mendekat.',
                choices: [
                  { text: 'かわいいですね。せんべいをあげてもいいですか。', ok: true, hint: '「〜てもいいですか」で{許可|きょか}を{聞|き}きます。' },
                  { text: '{鹿|しか}をたたきます。', hint: '{鹿|しか}をたたいてはいけません。' },
                  { text: '{鹿|しか}を{追|お}いかけます。', hint: '{鹿|しか}を{追|お}いかけてはいけません。' }
                ]
              },
              {
                line: 'いいですよ。でも、せんべい{以外|いがい}はあげないでください。', en: 'Sure. But do not give anything except the crackers.',
                zh: '可以的。不过，除了鹿饼干以外什么都不要喂。', ko: '괜찮아요. 하지만 센베이 외에는 주지 마세요.', vi: 'Được thôi. Nhưng đừng cho ăn gì ngoài bánh senbei.',
                ne: 'हुन्छ। तर सेन्बेईबाहेक केही नदिनुहोस्।', id: 'Boleh. Tapi jangan beri apa pun selain kerupuknya.',
                choices: [
                  { text: 'わかりました。お{菓子|かし}はあげません。', ok: true },
                  { text: 'パンもあげます。', hint: 'ほかの{食|た}べ{物|もの}は{鹿|しか}のおなかをこわします。' },
                  { text: 'お{弁当|べんとう}をあげます。', hint: 'ほかの{食|た}べ{物|もの}は{鹿|しか}のおなかをこわします。' }
                ]
              },
              {
                line: 'それから、{鹿|しか}はかむことがあります。{気|き}をつけてください。', en: 'Also, deer sometimes bite. Please be careful.',
                zh: '还有，鹿有时会咬人，请小心。', ko: '그리고 사슴은 물 때가 있어요. 조심하세요.', vi: 'Ngoài ra, hươu đôi khi cắn người. Hãy cẩn thận.',
                ne: 'अनि, मृगले कहिलेकाहीँ टोक्छ। होसियार हुनुहोला।', id: 'Selain itu, rusa kadang menggigit. Hati-hati, ya.',
                choices: [
                  { text: 'はい、{気|き}をつけます。', ok: true },
                  { text: '{大丈夫|だいじょうぶ}です。{鹿|しか}はペットですから。', hint: '{奈良|なら}の{鹿|しか}はペットではなく、{野生|やせい}の{動物|どうぶつ}です。' },
                  { text: 'いただきます。', hint: '{食|た}べる{前|まえ}の{言葉|ことば}です。' }
                ]
              }
            ]
          },
          {
            id: 'nara-daibutsu', place: 'nara-park', checkpoint: 'daibutsuden', icon: '🛕',
            title: '{大仏|だいぶつ}の{大|おお}きさ',
            subtitle: M('How big is the Great Buddha?', '大佛有多大', '대불의 크기', 'Đại Phật lớn cỡ nào', 'ठूलो बुद्ध मूर्ति कति ठूलो', 'Seberapa besar Buddha Besar'),
            partner: 'ガイドさん',
            steps: [
              {
                situation: '{大仏殿|だいぶつでん}に{入|はい}りました。{大仏|だいぶつ}の{大|おお}きさを{聞|き}きます。',
                choices: [
                  { text: 'すみません、{大仏|だいぶつ}はどのくらい{大|おお}きいですか。', ok: true, hint: '「どのくらい」で{大|おお}きさや{量|りょう}を{聞|き}きます。' },
                  { text: '{大仏|だいぶつ}は{大|おお}きいです。', hint: '{聞|き}きたいことを{質問|しつもん}にしましょう。' },
                  { text: '{大仏|だいぶつ}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' }
                ]
              },
              {
                line: '{高|たか}さは{約|やく}15メートルです。', en: 'It is about 15 meters tall.',
                zh: '高约15米。', ko: '높이는 약 15미터입니다.', vi: 'Cao khoảng 15 mét.',
                ne: 'यो करिब १५ मिटर अग्लो छ।', id: 'Tingginya sekitar 15 meter.',
                choices: [
                  { text: '15メートルですか。{大|おお}きいですね。', ok: true },
                  { text: '15センチですか。{小|ちい}さいですね。', hint: 'よく{聞|き}きましょう。「メートル」です。' },
                  { text: '15{歳|さい}ですか。', hint: '{年|とし}ではなく、{高|たか}さの{話|はなし}です。' }
                ]
              }
            ]
          }
        ],

        quiz: [
          {
            id: 'np-q1', q: '「鹿」の{読|よ}み{方|かた}はどれですか。',
            choices: ['くま', 'うま', 'しか'], answer: 2,
            explain: T('「{鹿|しか}」です。{奈良公園|ならこうえん}にはたくさんの{鹿|しか}がいます。', 'It is "shika" (deer). There are many deer in Nara Park.', '读作"しか"（鹿）。奈良公园里有很多鹿。', '"しか"(사슴)입니다. 나라 공원에는 사슴이 많습니다.', 'Đọc là "shika" (con hươu). Công viên Nara có rất nhiều hươu.', '"सिका" (मृग) हो। नारा पार्कमा धेरै मृग छन्।', 'Dibaca "shika" (rusa). Di Taman Nara ada banyak rusa.')
          },
          {
            id: 'np-q2', q: '「大仏」の{読|よ}み{方|かた}はどれですか。',
            choices: ['おおほとけ', 'だいぶつ', 'たいふつ'], answer: 1,
            explain: T('「{大仏|だいぶつ}」と{読|よ}みます。{大|おお}きな{仏像|ぶつぞう}のことです。', 'It is read "daibutsu," meaning a large Buddha statue.', '读作"だいぶつ"，意思是巨大的佛像。', '"だいぶつ"라고 읽으며, 큰 불상을 말합니다.', 'Đọc là "daibutsu", nghĩa là tượng Phật lớn.', '"दाइबुत्सु" भनेर पढिन्छ, अर्थात् ठूलो बुद्ध मूर्ति।', 'Dibaca "daibutsu", artinya patung Buddha besar.')
          },
          {
            id: 'np-q3', q: '{奈良公園|ならこうえん}の{鹿|しか}は{何|なん}ですか。',
            choices: ['{天然記念物|てんねんきねんぶつ}の{野生|やせい}の{動物|どうぶつ}', '{公園|こうえん}のペット', '{動物園|どうぶつえん}の{動物|どうぶつ}'], answer: 0,
            explain: T('{国|くに}の{天然記念物|てんねんきねんぶつ}で、{飼|か}われている{動物|どうぶつ}ではありません。', 'They are a national natural monument, not kept animals.', '它们是国家天然纪念物，不是饲养的动物。', '국가 천연기념물이며, 기르는 동물이 아닙니다.', 'Chúng là di tích thiên nhiên quốc gia, không phải động vật nuôi.', 'तिनीहरू राष्ट्रिय प्राकृतिक स्मारक हुन्, पालिएका जनावर होइनन्।', 'Mereka monumen alam nasional, bukan hewan peliharaan.')
          },
          {
            id: 'np-q4', q: '{鹿|しか}にあげてもいい{食|た}べ{物|もの}はどれですか。',
            choices: ['{鹿|しか}せんべい', 'パン', 'お{菓子|かし}'], answer: 0,
            explain: T('{鹿|しか}せんべい{以外|いがい}をあげると、{鹿|しか}がおなかをこわします。', 'Other foods besides shika senbei make deer sick.', '喂鹿饼干以外的食物会让鹿闹肚子。', '시카센베이 외의 음식을 주면 사슴이 배탈이 납니다.', 'Cho ăn thứ khác ngoài shika senbei sẽ làm hươu đau bụng.', 'सिका सेन्बेईबाहेक अरू खाना दिए मृगको पेट बिग्रन्छ।', 'Makanan selain shika senbei bisa membuat rusa sakit perut.')
          },
          {
            id: 'np-q5', q: '{鹿|しか}せんべいは、どうやってあげますか。',
            choices: ['{長|なが}く{見|み}せて{待|ま}たせる', 'じらさないで、すぐにあげる', '{高|たか}く{上|あ}げて{取|と}らせない'], answer: 1,
            explain: T('じらすと{鹿|しか}が{怒|おこ}って、{危|あぶ}ないことがあります。', 'Teasing can make deer angry and dangerous.', '逗鹿会让它生气，可能会有危险。', '약 올리면 사슴이 화가 나서 위험할 수 있습니다.', 'Trêu chọc có thể khiến hươu nổi giận và gây nguy hiểm.', 'जिस्क्याउँदा मृग रिसाएर खतरनाक हुन सक्छ।', 'Menggoda bisa membuat rusa marah dan berbahaya.')
          },
          {
            id: 'np-q6', q: '{奈良公園|ならこうえん}の{鹿|しか}がいちばんよく{食|た}べるもの（{主食|しゅしょく}）は{何|なん}ですか。',
            choices: ['{公園|こうえん}の{芝|しば}', '{鹿|しか}せんべい', 'お{弁当|べんとう}'], answer: 0,
            explain: T('{主食|しゅしょく}は{公園|こうえん}に{生|は}えている{芝|しば}です。{鹿|しか}せんべいはおやつです。', 'Their main food is the grass growing in the park. Shika senbei is a snack.', '主食是公园里长的草，鹿饼干只是零食。', '주식은 공원에 자라는 잔디입니다. 시카센베이는 간식입니다.', 'Thức ăn chính là cỏ mọc trong công viên. Shika senbei chỉ là đồ ăn vặt.', 'मुख्य खाना पार्कमा उम्रने घाँस हो। सिका सेन्बेई खाजा मात्र हो।', 'Makanan utamanya rumput yang tumbuh di taman. Shika senbei hanya camilan.')
          },
          {
            id: 'np-q7', q: '{特|とく}に{気|き}が{荒|あら}くなるのはどれですか。',
            choices: ['11{月|がつ}ごろのオスの{鹿|しか}', '1{月|がつ}ごろの{子|こ}どもの{鹿|しか}', 'いつも、どの{鹿|しか}も{危|あぶ}なくない'], answer: 0,
            explain: T('11{月|がつ}ごろのオスと、6{月|がつ}ごろの{子|こ}どもを{守|まも}るメスは{特|とく}に{注意|ちゅうい}が{必要|ひつよう}です。', 'Males around November and mothers protecting fawns around June need special care.', '11月前后的公鹿和6月前后保护幼鹿的母鹿需要特别注意。', '11월쯤의 수사슴과 6월쯤 새끼를 지키는 암사슴은 특히 주의해야 합니다.', 'Cần đặc biệt chú ý hươu đực vào khoảng tháng 11 và hươu mẹ bảo vệ con vào khoảng tháng 6.', 'नोभेम्बरतिरका भाले र जुनतिर बच्चा जोगाउने माउ मृगसँग विशेष होसियार हुनुपर्छ।', 'Rusa jantan sekitar November dan induk yang melindungi anak sekitar Juni perlu diwaspadai.')
          },
          {
            id: 'np-q8', q: '{東大寺|とうだいじ}の{大仏|だいぶつ}は、だれの{願|ねが}いで{作|つく}られましたか。',
            choices: ['{徳川家康|とくがわいえやす}', '{豊臣秀吉|とよとみひでよし}', '{聖武天皇|しょうむてんのう}'], answer: 2,
            explain: T('{聖武天皇|しょうむてんのう}の{願|ねが}いで{作|つく}られ、752{年|ねん}に{開眼供養|かいげんくよう}が{行|おこな}われました。', 'It was made at the wish of Emperor Shomu, and the eye-opening ceremony was held in 752.', '大佛是根据圣武天皇的心愿建造的，752年举行了开眼供养。', '쇼무 천황의 바람으로 만들어졌고, 752년에 개안 공양이 열렸습니다.', 'Tượng được làm theo nguyện vọng của Thiên hoàng Shomu, và lễ khai nhãn được tổ chức năm 752.', 'सम्राट शोमुको इच्छाअनुसार बनाइएको र ७५२ मा उद्घाटन समारोह भएको थियो।', 'Dibuat atas keinginan Kaisar Shomu, dan upacara peresmiannya diadakan pada tahun 752.')
          },
          {
            id: 'np-q9', q: '{東大寺|とうだいじ}の{大仏|だいぶつ}の{高|たか}さは、だいたいどのくらいですか。',
            choices: ['{約|やく}15メートル', '{約|やく}1.5メートル', '{約|やく}150メートル'], answer: 0,
            explain: T('{大仏|だいぶつ}は{約|やく}15メートルです。{大仏殿|だいぶつでん}の{建物|たてもの}は{約|やく}49メートルあります。', 'The Buddha is about 15 m tall; the Daibutsu-den hall is about 49 m.', '大佛高约15米，大佛殿高约49米。', '대불은 약 15m, 대불전 건물은 약 49m입니다.', 'Đại Phật cao khoảng 15 m, điện Daibutsu-den cao khoảng 49 m.', 'मूर्ति करिब १५ मिटर र भवन करिब ४९ मिटर अग्लो छ।', 'Buddha-nya sekitar 15 m, aula Daibutsu-den sekitar 49 m.')
          },
          {
            id: 'np-q10', q: '{公園|こうえん}で{出|で}たゴミはどうしますか。',
            choices: ['{鹿|しか}にあげる', '{持|も}って{帰|かえ}る', '{芝生|しばふ}に{置|お}いていく'], answer: 1,
            explain: T('{鹿|しか}がゴミを{食|た}べると{病気|びょうき}の{原因|げんいん}になります。ゴミは{持|も}って{帰|かえ}りましょう。', 'If deer eat trash, they can get sick. Take your trash home.', '鹿吃了垃圾会生病，请把垃圾带回去。', '사슴이 쓰레기를 먹으면 병의 원인이 됩니다. 쓰레기는 가져갑시다.', 'Nếu hươu ăn phải rác, chúng có thể bị bệnh. Hãy mang rác về.', 'मृगले फोहोर खाए बिरामी पर्न सक्छ। फोहोर घर लैजानुहोस्।', 'Jika rusa memakan sampah, mereka bisa sakit. Bawalah sampah pulang.')
          }
        ],

        missions: [
          {
            id: 'np-m1', order: 1, checkpoint: 'senbei-stand', type: 'conversation', ref: 'nara-senbei',
            title: '{鹿|しか}せんべいを{買|か}おう',
            goal: T('お{店|みせ}で{鹿|しか}せんべいを{買|か}う{会話|かいわ}をしよう。', 'Buy deer crackers at the stand.', '在店里买鹿饼干。', '가게에서 시카센베이를 사는 대화를 하세요.', 'Mua bánh cho hươu ở quầy.', 'पसलमा मृगको बिस्कुट किन्नुहोस्।', 'Beli kerupuk rusa di kios.')
          },
          {
            id: 'np-m2', order: 2, checkpoint: 'shibafu', type: 'culture', ref: 'safety',
            title: '{鹿|しか}の{注意|ちゅうい}を{知|し}ろう',
            goal: T('{鹿|しか}に{気|き}をつけることを{読|よ}んで、「かむ」「{危|あぶ}ない」を{覚|おぼ}えよう。', 'Read the safety notes and learn "kamu" (bite) and "abunai" (dangerous).', '阅读注意事项，记住"咬"和"危险"。', '주의 사항을 읽고 "물다", "위험하다"를 외우세요.', 'Đọc lưu ý an toàn và nhớ từ "cắn", "nguy hiểm".', 'सुरक्षा सूचना पढेर "टोक्नु" र "खतरनाक" सिक्नुहोस्।', 'Baca catatan keselamatan dan hafalkan "menggigit" dan "berbahaya".')
          },
          {
            id: 'np-m3', order: 3, checkpoint: 'shibafu', type: 'conversation', ref: 'nara-safety',
            title: '{鹿|しか}にやさしく{接|せっ}しよう',
            goal: T('ガイドさんと{鹿|しか}との{接|せっ}し{方|かた}を{話|はな}そう。', 'Talk with the guide about how to act around deer.', '和导游聊聊如何与鹿相处。', '가이드와 사슴을 대하는 법을 이야기해 보세요.', 'Nói chuyện với hướng dẫn viên về cách cư xử với hươu.', 'गाइडसँग मृगसँग कसरी व्यवहार गर्ने भनेर कुरा गर्नुहोस्।', 'Bicarakan cara bersikap terhadap rusa dengan pemandu.')
          },
          {
            id: 'np-m4', order: 4, checkpoint: 'shibafu', type: 'quiz', ref: 'np-q4',
            title: 'あげていいものを{選|えら}ぼう',
            goal: T('{鹿|しか}にあげてもいい{食|た}べ{物|もの}をクイズで{選|えら}ぼう。', 'Choose in a quiz the food you may give deer.', '通过测验选出可以喂鹿的食物。', '사슴에게 줘도 되는 음식을 퀴즈로 골라 보세요.', 'Chọn qua câu đố thức ăn được phép cho hươu.', 'मृगलाई दिन मिल्ने खाना क्विजमा छान्नुहोस्।', 'Pilih lewat kuis makanan yang boleh diberikan kepada rusa.')
          },
          {
            id: 'np-m5', order: 5, checkpoint: 'nandaimon', type: 'visit', ref: '',
            title: '{南大門|なんだいもん}をくぐろう',
            goal: T('{東大寺|とうだいじ}の{南大門|なんだいもん}まで{歩|ある}こう。', 'Walk to the Nandaimon gate of Todai-ji.', '走到东大寺的南大门。', '도다이지의 남대문까지 걸어가 보세요.', 'Đi bộ đến cổng Nandaimon của chùa Todai-ji.', 'तोदाइजीको नान्दाइमोन ढोकासम्म हिँड्नुहोस्।', 'Berjalanlah ke gerbang Nandaimon Todai-ji.')
          },
          {
            id: 'np-m6', order: 6, checkpoint: 'daibutsuden', type: 'conversation', ref: 'nara-daibutsu',
            title: '{大仏|だいぶつ}の{大|おお}きさを{聞|き}こう',
            goal: T('「どのくらい」を{使|つか}って{大仏|だいぶつ}の{大|おお}きさを{聞|き}こう。', 'Ask how big the Great Buddha is using "dono kurai."', '用"どのくらい"询问大佛有多大。', '"どのくらい"를 써서 대불의 크기를 물어보세요.', 'Dùng "dono kurai" để hỏi Đại Phật lớn cỡ nào.', '"दोनो कुराइ" प्रयोग गरेर ठूलो बुद्ध मूर्ति कति ठूलो छ सोध्नुहोस्।', 'Tanyakan seberapa besar Buddha Besar dengan "dono kurai".')
          }
        ],

        manners: [
          {
            id: 'senbei-only', sources: ['nara-pref-deer'],
            text: T('{鹿|しか}には{鹿|しか}せんべい{以外|いがい}の{食|た}べ{物|もの}をあげない。', 'Do not give deer any food other than shika senbei.', '除了鹿饼干，不给鹿喂其他食物。', '사슴에게 시카센베이 외의 음식을 주지 않는다.', 'Không cho hươu ăn gì ngoài shika senbei.', 'मृगलाई सिका सेन्बेईबाहेक अरू खाना नदिने।', 'Jangan beri rusa makanan selain shika senbei.')
          },
          {
            id: 'no-tease', sources: ['naradeer-keihatsu'],
            text: T('せんべいはじらさないで、すぐにあげる。', 'Do not tease; give the crackers right away.', '喂饼干时不要逗鹿，要马上给。', '센베이는 약 올리지 말고 바로 준다.', 'Đừng trêu chọc, hãy cho bánh ngay.', 'सेन्बेई दिँदा नजिस्क्याई तुरुन्तै दिने।', 'Jangan menggoda; berikan kerupuk dengan segera.')
          },
          {
            id: 'no-hit', sources: ['nara-pref-deer'],
            text: T('{鹿|しか}をたたいたり、{追|お}いかけたりしない。', 'Do not hit or chase the deer.', '不打鹿，也不追鹿。', '사슴을 때리거나 쫓아가지 않는다.', 'Không đánh hay đuổi theo hươu.', 'मृगलाई नहान्ने र नलखेट्ने।', 'Jangan memukul atau mengejar rusa.')
          },
          {
            id: 'season', sources: ['naradeer-keihatsu'],
            text: T('6{月|がつ}ごろのメスの{鹿|しか}と、11{月|がつ}ごろのオスの{鹿|しか}には{特|とく}に{近|ちか}づかない。', 'Keep away especially from mother deer around June and male deer around November.', '特别注意不要靠近6月前后的母鹿和11月前后的公鹿。', '6월쯤의 암사슴과 11월쯤의 수사슴에게는 특히 다가가지 않는다.', 'Đặc biệt tránh lại gần hươu mẹ vào khoảng tháng 6 và hươu đực vào khoảng tháng 11.', 'जुनतिरका माउ र नोभेम्बरतिरका भाले मृगको विशेष नजिक नजाने।', 'Terutama jangan mendekati induk rusa sekitar Juni dan rusa jantan sekitar November.')
          },
          {
            id: 'trash', sources: ['naradeer-keihatsu'],
            text: T('ゴミは{持|も}って{帰|かえ}る。{鹿|しか}が{食|た}べると{病気|びょうき}になる。', 'Take your trash home. Deer get sick if they eat it.', '把垃圾带回去。鹿吃了会生病。', '쓰레기는 가져간다. 사슴이 먹으면 병이 난다.', 'Mang rác về. Hươu ăn phải sẽ bị bệnh.', 'फोहोर घर लैजाने। मृगले खाए बिरामी पर्छ।', 'Bawa pulang sampah. Rusa bisa sakit jika memakannya.')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '鹿せんべいの実在の包装・証紙のデザイン',
            '鹿をたたく・追いかける・せんべいでじらすなど、禁止された接し方を楽しい演出として見せること',
            '大仏殿の内部をそっくり再現すること（大仏は外から見た簡単な形にとどめる）',
            '公式サイトの画像・文章の転載'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：語彙・会話・クイズの難易度（N5 中心）と自然さ',
            '各言語の話者：6 言語の訳（とくにネパール語）',
            '鹿の頭数（1,687 頭）は 2026 年 7 月の調査の値。毎年変わるので更新が必要',
            '大仏の解説は東大寺公式の「奈良時代 創建」「大仏殿」（日本語）で確認済み（2026-12-10）。東大寺KID\'S は 2026-12-13 も文字化けのため根拠にしない',
            '鹿せんべいの金額（200 円）は練習用の例として表示',
            '南大門の解説は名前と位置だけ（年代などは未確認のため書いていない）'
          ]
        }
      },

      // ===================== 姫路城 =====================
      {
        id: 'himeji-castle', category: 'famous', icon: '🏯', jlpt: 'N5', difficulty: 2, status: 'draft',
        title: '{姫路城|ひめじじょう}',
        subtitle: M('Himeji Castle', '姬路城', '히메지성', 'Lâu đài Himeji', 'हिमेजी किल्ला', 'Kastel Himeji'),
        area: T('{兵庫県|ひょうごけん}{姫路市|ひめじし}', 'Himeji City, Hyogo Prefecture', '兵库县姬路市', '효고현 히메지시', 'Thành phố Himeji, tỉnh Hyogo', 'हिमेजी सहर, ह्योगो प्रिफेक्चर', 'Kota Himeji, Prefektur Hyogo'),
        summary: T(
          '{姫路城|ひめじじょう}は{白|しろ}くて{美|うつく}しいお{城|しろ}です。「{白鷺城|しらさぎじょう}」とよばれています。1993{年|ねん}に{日本|にほん}で{初|はじ}めての{世界文化遺産|せかいぶんかいさん}になりました。',
          'Himeji Castle is a beautiful white castle, known as "Shirasagi-jo" (White Heron Castle). In 1993 it became one of Japan\'s first World Cultural Heritage sites.',
          '姬路城是一座洁白美丽的城堡，被称为"白鹭城"。1993年成为日本首批世界文化遗产。',
          '히메지성은 하얗고 아름다운 성으로, "시라사기성(백로성)"이라고 불립니다. 1993년에 일본 최초의 세계문화유산이 되었습니다.',
          'Lâu đài Himeji là một lâu đài trắng tuyệt đẹp, được gọi là "Shirasagi-jo" (Lâu đài Cò Trắng). Năm 1993, nơi đây trở thành một trong những Di sản văn hóa thế giới đầu tiên của Nhật Bản.',
          'हिमेजी किल्ला सेतो र सुन्दर किल्ला हो, जसलाई "सिरासागी-जो" (सेतो बकुल्लाको किल्ला) भनिन्छ। सन् १९९३ मा यो जापानको पहिलो विश्व सांस्कृतिक सम्पदामध्ये एक बन्यो।',
          'Kastel Himeji adalah kastel putih yang indah, dijuluki "Shirasagi-jo" (Kastel Bangau Putih). Pada tahun 1993, kastel ini menjadi salah satu Warisan Budaya Dunia pertama di Jepang.'
        ),

        checkpoints: [
          {
            id: 'hishinomon', name: '{菱|ひし}の{門|もん}',
            note: T('お{城|しろ}の{中|なか}でいちばん{大|おお}きな{門|もん}です。', 'The largest gate in the castle.', '城内最大的门。', '성 안에서 가장 큰 문입니다.', 'Cổng lớn nhất trong lâu đài.', 'किल्लाभित्रको सबैभन्दा ठूलो ढोका।', 'Gerbang terbesar di dalam kastel.'),
            sources: ['himeji-enjoy']
          },
          {
            id: 'nishinomaru', name: '{西|にし}の{丸|まる}',
            note: T('1617{年|ねん}ごろ、{本多忠政|ほんだただまさ}が{城|しろ}を{広|ひろ}げたときに{作|つく}られた{場所|ばしょ}です。', 'An area built when Honda Tadamasa expanded the castle around 1617.', '1617年前后本多忠政扩建城池时修建的区域。', '1617년쯤 혼다 다다마사가 성을 넓힐 때 만들어진 곳입니다.', 'Khu vực được xây khi Honda Tadamasa mở rộng lâu đài vào khoảng năm 1617.', 'करिब १६१७ मा होन्दा तादामासाले किल्ला विस्तार गर्दा बनाइएको भाग।', 'Area yang dibangun saat Honda Tadamasa memperluas kastel sekitar tahun 1617.'),
            sources: ['himeji-history']
          },
          {
            id: 'tenshu-entrance', name: '{大天守|だいてんしゅ}の{入|い}り{口|ぐち}',
            note: T('ここで{靴|くつ}を{脱|ぬ}いでから{中|なか}に{入|はい}ります。', 'Take off your shoes here before going in.', '在这里脱鞋后进入。', '여기서 신발을 벗고 안으로 들어갑니다.', 'Cởi giày ở đây rồi mới vào trong.', 'यहाँ जुत्ता खोलेर भित्र पसिन्छ।', 'Lepas sepatu di sini sebelum masuk.'),
            sources: ['himeji-shoes']
          },
          {
            id: 'daitenshu', name: '{大天守|だいてんしゅ}',
            note: T('5{重|じゅう}6{階|かい}{地下|ちか}1{階|かい}の{大|おお}きな{天守|てんしゅ}です。{階段|かいだん}はとても{急|きゅう}です。', 'The large main tower: five roof layers, six floors and one basement. The stairs are very steep.', '大天守外观五重，内部六层加地下一层，楼梯非常陡。', '5중 6층 지하 1층의 큰 천수입니다. 계단이 매우 가파릅니다.', 'Tháp chính lớn: 5 tầng mái, 6 tầng và 1 tầng hầm. Cầu thang rất dốc.', 'पाँच तहको छाना, ६ तला र एक भुइँमुनि तला भएको ठूलो मुख्य धरहरा। भर्याङ धेरै ठाडो छ।', 'Menara utama besar: 5 lapis atap, 6 lantai dan 1 lantai bawah tanah. Tangganya sangat curam.'),
            sources: ['himeji-tenshu', 'himeji-faq']
          }
        ],

        culture: [
          {
            id: 'shirasagi', title: '「{白鷺城|しらさぎじょう}」',
            text: T(
              '{姫路城|ひめじじょう}は「{白鷺城|しらさぎじょう}」（はくろじょう）という{名前|なまえ}でも{親|した}しまれています。{白鷺|しらさぎ}は{白|しろ}い{鳥|とり}です。{壁|かべ}は{白|しろ}い{漆喰|しっくい}で{全部|ぜんぶ}{塗|ぬ}られていて、{遠|とお}くからも{白|しろ}く{美|うつく}しく{見|み}えます。',
              'Himeji Castle is also affectionately called "Shirasagi-jo" (or Hakuro-jo). A shirasagi is a white heron. The walls are entirely coated with white plaster, so the castle looks white and beautiful even from far away.',
              '姬路城也被亲切地称为"白鹭城"。白鹭是一种白色的鸟。城墙全部涂着白色灰泥，从远处看也洁白美丽。',
              '히메지성은 "시라사기성(하쿠로성)"이라는 이름으로도 사랑받고 있습니다. 시라사기(백로)는 하얀 새입니다. 벽은 모두 하얀 회반죽으로 칠해져 있어 멀리서도 하얗고 아름답게 보입니다.',
              'Lâu đài Himeji còn được gọi thân mật là "Shirasagi-jo" (hay Hakuro-jo). Shirasagi là con cò trắng. Tường được trát toàn bộ bằng vữa trắng nên từ xa trông vẫn trắng và đẹp.',
              'हिमेजी किल्लालाई "सिरासागी-जो" (वा हाकुरो-जो) भनेर पनि माया गरिन्छ। सिरासागी सेतो बकुल्ला हो। भित्ताहरू पूरै सेतो चुनाले लिपिएकाले टाढाबाट पनि सेतो र सुन्दर देखिन्छ।',
              'Kastel Himeji juga akrab dijuluki "Shirasagi-jo" (atau Hakuro-jo). Shirasagi adalah burung bangau putih. Dindingnya seluruhnya dilapisi plester putih, sehingga terlihat putih dan indah bahkan dari jauh.'
            ),
            sources: ['himeji-whs', 'himeji-tenshu']
          },
          {
            id: 'heritage', title: '{日本|にほん}で{初|はじ}めての{世界遺産|せかいいさん}',
            text: T(
              '1993{年|ねん}12{月|がつ}、{姫路城|ひめじじょう}は{奈良|なら}の{法隆寺|ほうりゅうじ}といっしょに、{日本|にほん}で{初|はじ}めての{世界文化遺産|せかいぶんかいさん}になりました。{天守|てんしゅ}や{門|もん}、{石垣|いしがき}など82の{建物|たてもの}が、{昔|むかし}の{形|かたち}をほとんどそのまま{残|のこ}しています。',
              'In December 1993, Himeji Castle and Horyu-ji in Nara became Japan\'s first World Cultural Heritage sites. Eighty-two structures, including the towers, gates and stone walls, keep almost their original form.',
              '1993年12月，姬路城与奈良的法隆寺一起成为日本首批世界文化遗产。天守、城门、石墙等82座建筑几乎完整地保留了当年的样子。',
              '1993년 12월, 히메지성은 나라의 호류지와 함께 일본 최초의 세계문화유산이 되었습니다. 천수, 문, 돌담 등 82동의 건물이 옛 모습을 거의 그대로 간직하고 있습니다.',
              'Tháng 12 năm 1993, lâu đài Himeji cùng với chùa Horyu-ji ở Nara trở thành những Di sản văn hóa thế giới đầu tiên của Nhật Bản. 82 công trình như tháp, cổng và tường đá hầu như vẫn giữ nguyên hình dáng xưa.',
              'सन् १९९३ डिसेम्बरमा हिमेजी किल्ला र नाराको होर्युजी मन्दिर जापानका पहिलो विश्व सांस्कृतिक सम्पदा बने। धरहरा, ढोका, ढुङ्गाका पर्खाल लगायत ८२ वटा संरचनाले पुरानो रूप लगभग जस्ताको तस्तै राखेका छन्।',
              'Pada Desember 1993, Kastel Himeji bersama Kuil Horyu-ji di Nara menjadi Warisan Budaya Dunia pertama di Jepang. Sebanyak 82 bangunan, termasuk menara, gerbang dan dinding batu, masih mempertahankan bentuk aslinya.'
            ),
            sources: ['himeji-whs']
          },
          {
            id: 'history', title: '{姫路城|ひめじじょう}の{歴史|れきし}',
            text: T(
              '1346{年|ねん}に{城|しろ}が{作|つく}られ、1580{年|ねん}には{羽柴秀吉|はしばひでよし}が3{層|そう}の{天守|てんしゅ}を{建|た}てました。1601{年|ねん}から{池田輝政|いけだてるまさ}が{大|おお}きく{作|つく}り{直|なお}し、1609{年|ねん}に{今|いま}の{天守|てんしゅ}ができました。',
              'A castle was built here in 1346, and in 1580 Hashiba (Toyotomi) Hideyoshi built a three-story tower. From 1601 Ikeda Terumasa rebuilt it on a large scale, and the present main tower was completed in 1609.',
              '1346年这里建起城池，1580年羽柴秀吉修建了三层天守。从1601年起，池田辉政对城进行了大规模改建，1609年建成了现在的天守。',
              '1346년에 성이 지어졌고, 1580년에는 하시바 히데요시가 3층 천수를 세웠습니다. 1601년부터 이케다 데루마사가 크게 고쳐 지어, 1609년에 지금의 천수가 완성되었습니다.',
              'Lâu đài được xây năm 1346, và năm 1580 Hashiba Hideyoshi đã dựng một tháp 3 tầng. Từ năm 1601, Ikeda Terumasa xây dựng lại quy mô lớn, và tháp chính hiện nay hoàn thành năm 1609.',
              'यहाँ सन् १३४६ मा किल्ला बनाइयो, र १५८० मा हासिबा हिदेयोसीले तीन तले धरहरा बनाए। १६०१ देखि इकेदा तेरुमासाले ठूलो पुनर्निर्माण गरे र १६०९ मा अहिलेको मुख्य धरहरा पूरा भयो।',
              'Kastel dibangun di sini pada tahun 1346, dan pada tahun 1580 Hashiba Hideyoshi mendirikan menara tiga tingkat. Sejak 1601 Ikeda Terumasa membangunnya kembali secara besar-besaran, dan menara utama yang sekarang selesai pada tahun 1609.'
            ),
            sources: ['himeji-history']
          },
          {
            id: 'tenshu', title: '{大天守|だいてんしゅ}のつくり',
            text: T(
              '{大天守|だいてんしゅ}は、{外|そと}から{見|み}ると{屋根|やね}が5つ{重|かさ}なっていて、{中|なか}は6{階|かい}と{地下|ちか}1{階|かい}です。{中|なか}の{階段|かいだん}はとても{急|きゅう}で{狭|せま}いので、ゆっくり{上|のぼ}りましょう。',
              'From outside, the main tower has five layers of roofs; inside there are six floors and one basement. The stairs inside are very steep and narrow, so climb slowly.',
              '大天守从外面看有五层屋顶，里面有六层和地下一层。里面的楼梯又陡又窄，请慢慢爬。',
              '대천수는 밖에서 보면 지붕이 5겹이고, 안은 6층과 지하 1층입니다. 안의 계단은 매우 가파르고 좁으니 천천히 올라갑시다.',
              'Nhìn từ bên ngoài, tháp chính có 5 lớp mái; bên trong có 6 tầng và 1 tầng hầm. Cầu thang bên trong rất dốc và hẹp, hãy leo từ từ.',
              'बाहिरबाट हेर्दा मुख्य धरहरामा पाँच तह छाना छन्; भित्र ६ तला र एक भुइँमुनि तला छन्। भित्रको भर्याङ धेरै ठाडो र साँघुरो भएकाले बिस्तारै चढ्नुहोस्।',
              'Dari luar, menara utama memiliki lima lapis atap; di dalamnya ada enam lantai dan satu lantai bawah tanah. Tangga di dalam sangat curam dan sempit, jadi naiklah perlahan.'
            ),
            sources: ['himeji-tenshu', 'himeji-faq']
          },
          {
            id: 'hishinomon', title: '{菱|ひし}の{門|もん}',
            text: T(
              '{菱|ひし}の{門|もん}は、お{城|しろ}の{中|なか}でいちばん{大|おお}きな{門|もん}です。{柱|はしら}の{上|うえ}の{木|き}に「{菱|ひし}」の{形|かたち}の{紋|もん}が{彫|ほ}ってあるので、この{名前|なまえ}になりました。',
              'Hishi-no-mon is the largest gate in the castle. It got its name from the diamond-shaped "hishi" crest carved into the wood above the pillars.',
              '菱之门是城内最大的门。因为柱子上方的木梁上刻着"菱"形纹样，所以得名。',
              '히시노몬은 성 안에서 가장 큰 문입니다. 기둥 위 나무에 마름모 모양의 "히시" 문양이 새겨져 있어서 이 이름이 붙었습니다.',
              'Hishi-no-mon là cổng lớn nhất trong lâu đài. Tên cổng xuất phát từ huy hiệu hình thoi "hishi" được khắc trên thanh gỗ phía trên cột.',
              'हिसी-नो-मोन किल्लाभित्रको सबैभन्दा ठूलो ढोका हो। खम्बामाथिको काठमा हीराको आकारको "हिसी" चिह्न कुँदिएकाले यो नाम रहेको हो।',
              'Hishi-no-mon adalah gerbang terbesar di dalam kastel. Namanya berasal dari lambang "hishi" berbentuk belah ketupat yang dipahat pada kayu di atas tiangnya.'
            ),
            sources: ['himeji-enjoy']
          }
        ],

        vocab: [
          { id: 'shiro', jp: '{城|しろ}', jlpt: '-', meaning: M('castle', '城堡', '성', 'lâu đài', 'किल्ला', 'kastel') },
          { id: 'tenshu', jp: '{天守|てんしゅ}', jlpt: '-', meaning: M('main castle tower', '天守（城堡主楼）', '천수(성의 중심 누각)', 'tháp chính của lâu đài', 'किल्लाको मुख्य धरहरा', 'menara utama kastel') },
          { id: 'mon', jp: '{門|もん}', jlpt: 'N4', meaning: M('gate', '门', '문', 'cổng', 'ढोका', 'gerbang') },
          { id: 'shiroi', jp: '{白|しろ}い', jlpt: 'N5', meaning: M('white', '白色的', '하얗다', 'trắng', 'सेतो', 'putih') },
          { id: 'kabe', jp: '{壁|かべ}', jlpt: 'N4', meaning: M('wall', '墙', '벽', 'bức tường', 'भित्ता', 'dinding') },
          { id: 'ishigaki', jp: '{石垣|いしがき}', jlpt: '-', meaning: M('stone wall', '石墙', '돌담(성벽)', 'tường đá', 'ढुङ्गाको पर्खाल', 'dinding batu') },
          { id: 'kaidan', jp: '{階段|かいだん}', jlpt: 'N5', meaning: M('stairs', '楼梯', '계단', 'cầu thang', 'भर्याङ', 'tangga') },
          { id: 'kyu', jp: '{急|きゅう}な', jlpt: 'N4', meaning: M('steep; sudden', '陡的；急的', '가파른; 갑작스러운', 'dốc; đột ngột', 'ठाडो; अचानक', 'curam; mendadak') },
          { id: 'kutsu', jp: '{靴|くつ}', jlpt: 'N5', meaning: M('shoes', '鞋', '신발', 'giày', 'जुत्ता', 'sepatu') },
          { id: 'nugu', jp: '{脱|ぬ}ぐ', jlpt: 'N5', meaning: M('to take off (clothes, shoes)', '脱', '벗다', 'cởi', 'खोल्नु (लुगा, जुत्ता)', 'melepas') },
          { id: 'noboru', jp: '{上|のぼ}る', jlpt: 'N5', meaning: M('to climb, go up', '上，登', '오르다', 'leo lên, đi lên', 'चढ्नु', 'naik') },
          { id: 'shirasagi', jp: '{白鷺|しらさぎ}', jlpt: '-', meaning: M('white heron (egret)', '白鹭', '백로', 'cò trắng', 'सेतो बकुल्ला', 'bangau putih') },
          { id: 'sekaiisan', jp: '{世界遺産|せかいいさん}', jlpt: '-', meaning: M('World Heritage site', '世界遗产', '세계유산', 'di sản thế giới', 'विश्व सम्पदा', 'Warisan Dunia') },
          { id: 'jidoribo', jp: '{自撮|じど}り{棒|ぼう}', jlpt: '-', meaning: M('selfie stick', '自拍杆', '셀카봉', 'gậy tự sướng', 'सेल्फी स्टिक', 'tongsis') }
        ],

        conversations: [
          {
            id: 'himeji-time', place: 'himeji-castle', checkpoint: 'hishinomon', icon: '⏱️',
            title: '{見学|けんがく}の{時間|じかん}を{聞|き}く',
            subtitle: M('Asking how long the visit takes', '询问参观时间', '견학 시간 묻기', 'Hỏi thời gian tham quan', 'हेर्न कति समय लाग्छ सोध्ने', 'Menanyakan lama kunjungan'),
            partner: 'ガイドさん',
            steps: [
              {
                situation: '{天守|てんしゅ}を{見|み}たいです。どのくらい{時間|じかん}がかかるか{聞|き}きます。',
                choices: [
                  { text: 'すみません、{天守|てんしゅ}の{見学|けんがく}はどのくらいかかりますか。', ok: true, hint: '「どのくらいかかりますか」で{時間|じかん}を{聞|き}きます。' },
                  { text: '{天守|てんしゅ}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' },
                  { text: '{天守|てんしゅ}は{白|しろ}いです。', hint: '{聞|き}きたいことを{質問|しつもん}にしましょう。' }
                ]
              },
              {
                line: '1{時間|じかん}ぐらいです。{混|こ}んでいるときは、もっとかかりますよ。', en: 'About one hour. When it is crowded, it takes longer.',
                zh: '大约一个小时。人多的时候会更久。', ko: '1시간 정도예요. 붐빌 때는 더 걸려요.', vi: 'Khoảng một tiếng. Khi đông người thì lâu hơn.',
                ne: 'करिब एक घण्टा। भीड हुँदा अझ बढी लाग्छ।', id: 'Sekitar satu jam. Kalau ramai, lebih lama.',
                choices: [
                  { text: '1{時間|じかん}ぐらいですね。ありがとうございます。', ok: true },
                  { text: '1{分|ぷん}ぐらいですね。', hint: 'よく{聞|き}きましょう。「1{時間|じかん}」です。' },
                  { text: '{混|こ}んでいますか。さようなら。', hint: 'まずお{礼|れい}を{言|い}いましょう。' }
                ]
              }
            ]
          },
          {
            id: 'himeji-shoes', place: 'himeji-castle', checkpoint: 'tenshu-entrance', icon: '👟',
            title: '{靴|くつ}を{脱|ぬ}ぐ',
            subtitle: M('Taking off your shoes', '脱鞋', '신발 벗기', 'Cởi giày', 'जुत्ता खोल्ने', 'Melepas sepatu'),
            partner: '{係|かかり}の{人|ひと}',
            steps: [
              {
                line: 'ここから{先|さき}は、{靴|くつ}を{脱|ぬ}いでください。', en: 'Please take off your shoes from here on.',
                zh: '从这里开始请脱鞋。', ko: '여기서부터는 신발을 벗어 주세요.', vi: 'Từ đây trở đi, xin hãy cởi giày.',
                ne: 'यहाँदेखि अगाडि जुत्ता खोल्नुहोस्।', id: 'Mulai dari sini, silakan lepas sepatu Anda.',
                choices: [
                  { text: 'はい、わかりました。', ok: true },
                  { text: 'はい、{靴|くつ}をはきます。', hint: '「{脱|ぬ}ぐ」は{靴|くつ}を{足|あし}から{取|と}ることです。' },
                  { text: '{靴|くつ}をください。', hint: '{靴|くつ}を{脱|ぬ}ぐように{言|い}われました。' }
                ]
              },
              {
                line: '{脱|ぬ}いだ{靴|くつ}は{袋|ふくろ}に{入|い}れて、{持|も}って{行|い}ってください。', en: 'Put your shoes in a bag and carry them with you.',
                zh: '请把脱下的鞋放进袋子里带着走。', ko: '벗은 신발은 봉투에 넣어서 가지고 가세요.', vi: 'Hãy cho giày vào túi và mang theo.',
                ne: 'खोलेको जुत्ता झोलामा राखेर साथमा लैजानुहोस्।', id: 'Masukkan sepatu ke dalam kantong dan bawa bersama Anda.',
                choices: [
                  { text: 'わかりました。{袋|ふくろ}に{入|い}れます。', ok: true },
                  { text: 'ここに{置|お}いていきます。', hint: '{持|も}って{行|い}くように{言|い}われました。' },
                  { text: '{袋|ふくろ}を{食|た}べます。', hint: '{袋|ふくろ}は{靴|くつ}を{入|い}れるものです。' }
                ]
              },
              {
                line: '{階段|かいだん}が{急|きゅう}ですから、{気|き}をつけてくださいね。', en: 'The stairs are steep, so please be careful.',
                zh: '楼梯很陡，请小心。', ko: '계단이 가파르니까 조심하세요.', vi: 'Cầu thang dốc nên hãy cẩn thận nhé.',
                ne: 'भर्याङ ठाडो छ, होसियार हुनुहोला।', id: 'Tangganya curam, jadi hati-hati, ya.',
                choices: [
                  { text: 'はい、ゆっくり{上|のぼ}ります。', ok: true },
                  { text: 'はい、{走|はし}って{上|のぼ}ります。', hint: '{急|きゅう}な{階段|かいだん}で{走|はし}ると{危|あぶ}ないです。' },
                  { text: 'いいえ、{急|いそ}ぎます。', hint: '「{気|き}をつけて」と{言|い}われました。ゆっくり{行|い}きましょう。' }
                ]
              }
            ]
          },
          {
            id: 'himeji-photo', place: 'himeji-castle', checkpoint: 'daitenshu', icon: '📷',
            title: '{自撮|じど}り{棒|ぼう}は{使|つか}える？',
            subtitle: M('Can I use a selfie stick?', '可以用自拍杆吗？', '셀카봉 써도 돼요?', 'Có được dùng gậy tự sướng không?', 'सेल्फी स्टिक चलाउन मिल्छ?', 'Bolehkah pakai tongsis?'),
            partner: '{係|かかり}の{人|ひと}',
            steps: [
              {
                situation: '{大天守|だいてんしゅ}の{中|なか}で{写真|しゃしん}を{撮|と}りたいです。{係|かかり}の{人|ひと}に{聞|き}きます。',
                choices: [
                  { text: 'すみません、ここで{自撮|じど}り{棒|ぼう}を{使|つか}ってもいいですか。', ok: true, hint: '「〜てもいいですか」で{許可|きょか}を{聞|き}きます。' },
                  { text: '{自撮|じど}り{棒|ぼう}を{使|つか}います。', hint: '{使|つか}う{前|まえ}に{許可|きょか}を{聞|き}きましょう。' },
                  { text: '{自撮|じど}り{棒|ぼう}をください。', hint: '{物|もの}をもらうのではなく、{使|つか}っていいか{聞|き}きましょう。' }
                ]
              },
              {
                line: 'すみません、{建物|たてもの}の{中|なか}では{自撮|じど}り{棒|ぼう}や{三脚|さんきゃく}は{使|つか}えません。', en: 'Sorry, selfie sticks and tripods cannot be used inside the buildings.',
                zh: '抱歉，建筑物内不能使用自拍杆和三脚架。', ko: '죄송합니다, 건물 안에서는 셀카봉이나 삼각대를 사용할 수 없습니다.', vi: 'Xin lỗi, không được dùng gậy tự sướng hay chân máy trong các tòa nhà.',
                ne: 'माफ गर्नुहोस्, भवनभित्र सेल्फी स्टिक र ट्राइपड चलाउन पाइँदैन।', id: 'Maaf, tongsis dan tripod tidak boleh digunakan di dalam bangunan.',
                choices: [
                  { text: 'わかりました。しまいます。', ok: true, hint: '「しまう」は{物|もの}を{入|い}れて{片付|かたづ}けることです。' },
                  { text: 'でも、{使|つか}います。', hint: 'ルールを{守|まも}りましょう。' },
                  { text: 'じゃあ、{三脚|さんきゃく}を{使|つか}います。', hint: '{三脚|さんきゃく}も{使|つか}えません。' }
                ]
              }
            ]
          }
        ],

        quiz: [
          {
            id: 'hj-q1', q: '「城」の{読|よ}み{方|かた}はどれですか。',
            choices: ['みや', 'てら', 'しろ'], answer: 2,
            explain: T('「{城|しろ}」と{読|よ}みます。「お{城|しろ}」とも{言|い}います。「{姫路城|ひめじじょう}」のように、{名前|なまえ}のあとでは「じょう」と{読|よ}みます。', 'It is read "shiro" (often "oshiro"). After a name, as in "Himeji-jo," it is read "jo."', '读作"しろ"，也说"おしろ"。在名字后面时读作"じょう"，如"姬路城"。', '"しろ"라고 읽으며 "おしろ"라고도 합니다. "히메지조"처럼 이름 뒤에서는 "じょう"라고 읽습니다.', 'Đọc là "shiro" (thường nói "oshiro"). Khi đứng sau tên riêng như "Himeji-jo" thì đọc là "jo".', '"सिरो" भनेर पढिन्छ ("ओसिरो" पनि भनिन्छ)। "हिमेजी-जो" जस्तै नामपछि "जो" भनेर पढिन्छ।', 'Dibaca "shiro" (sering "oshiro"). Setelah nama, seperti "Himeji-jo", dibaca "jo".')
          },
          {
            id: 'hj-q2', q: '「階段」の{読|よ}み{方|かた}はどれですか。',
            choices: ['かいどう', 'かいだん', 'がいだん'], answer: 1,
            explain: T('「{階段|かいだん}」と{読|よ}みます。{大天守|だいてんしゅ}の{階段|かいだん}はとても{急|きゅう}です。', 'It is read "kaidan" (stairs). The stairs in the main tower are very steep.', '读作"かいだん"（楼梯）。大天守的楼梯非常陡。', '"かいだん"(계단)이라고 읽습니다. 대천수의 계단은 매우 가파릅니다.', 'Đọc là "kaidan" (cầu thang). Cầu thang trong tháp chính rất dốc.', '"काइदान" (भर्याङ) भनेर पढिन्छ। मुख्य धरहराको भर्याङ धेरै ठाडो छ।', 'Dibaca "kaidan" (tangga). Tangga di menara utama sangat curam.')
          },
          {
            id: 'hj-q3', q: '{姫路城|ひめじじょう}は、{何|なん}という{鳥|とり}の{名前|なまえ}でよばれていますか。',
            choices: ['からす', 'すずめ', '{白鷺|しらさぎ}'], answer: 2,
            explain: T('{白|しろ}くて{美|うつく}しいので「{白鷺城|しらさぎじょう}」とよばれています。', 'Because it is white and beautiful, it is called "Shirasagi-jo" (White Heron Castle).', '因为洁白美丽，所以被称为"白鹭城"。', '하얗고 아름다워서 "시라사기성(백로성)"이라고 불립니다.', 'Vì trắng và đẹp nên được gọi là "Shirasagi-jo" (Lâu đài Cò Trắng).', 'सेतो र सुन्दर भएकाले "सिरासागी-जो" (सेतो बकुल्लाको किल्ला) भनिन्छ।', 'Karena putih dan indah, kastel ini disebut "Shirasagi-jo" (Kastel Bangau Putih).')
          },
          {
            id: 'hj-q4', q: '{姫路城|ひめじじょう}が{世界遺産|せかいいさん}になったのは{何年|なんねん}ですか。',
            choices: ['1993{年|ねん}', '2013{年|ねん}', '1868{年|ねん}'], answer: 0,
            explain: T('1993{年|ねん}12{月|がつ}、{法隆寺|ほうりゅうじ}といっしょに{日本|にほん}で{初|はじ}めての{世界文化遺産|せかいぶんかいさん}になりました。', 'In December 1993 it became one of Japan\'s first World Cultural Heritage sites, together with Horyu-ji.', '1993年12月，与法隆寺一起成为日本首批世界文化遗产。', '1993년 12월, 호류지와 함께 일본 최초의 세계문화유산이 되었습니다.', 'Tháng 12 năm 1993, cùng với chùa Horyu-ji trở thành Di sản văn hóa thế giới đầu tiên của Nhật Bản.', 'सन् १९९३ डिसेम्बरमा होर्युजीसँगै जापानको पहिलो विश्व सांस्कृतिक सम्पदा बन्यो।', 'Pada Desember 1993, bersama Horyu-ji menjadi Warisan Budaya Dunia pertama di Jepang.')
          },
          {
            id: 'hj-q5', q: '{大天守|だいてんしゅ}の{建物|たてもの}に{入|はい}るとき、どうしますか。',
            choices: ['{靴|くつ}をはいたまま{入|はい}る', '{靴|くつ}を{外|そと}に{投|な}げる', '{入|い}り{口|ぐち}で{靴|くつ}を{脱|ぬ}ぐ'], answer: 2,
            explain: T('{大天守|だいてんしゅ}の{中|なか}は{土足禁止|どそくきんし}です。{入|い}り{口|ぐち}で{靴|くつ}を{脱|ぬ}ぎ、{袋|ふくろ}に{入|い}れて{持|も}って{行|い}きます。', 'Shoes are not allowed inside the main tower. Take them off at the entrance and carry them in a bag.', '大天守内禁止穿鞋。在入口脱鞋，装进袋子带着走。', '대천수 안은 신발을 신고 들어갈 수 없습니다. 입구에서 신발을 벗어 봉투에 넣어 가지고 갑니다.', 'Không được đi giày bên trong tháp chính. Hãy cởi giày ở lối vào và cho vào túi mang theo.', 'मुख्य धरहराभित्र जुत्ता लगाएर जान पाइँदैन। प्रवेशद्वारमा खोलेर झोलामा राखी लैजानुहोस्।', 'Sepatu tidak boleh dipakai di dalam menara utama. Lepas di pintu masuk dan bawa di dalam kantong.')
          },
          {
            id: 'hj-q6', q: '{大天守|だいてんしゅ}の{中|なか}の{階段|かいだん}は、どんな{階段|かいだん}ですか。',
            choices: ['{広|ひろ}くて{平|たい}ら', '{急|きゅう}で{狭|せま}い', 'エスカレーター'], answer: 1,
            explain: T('とても{急|きゅう}で{狭|せま}いので、ゆっくり{上|のぼ}ります。', 'It is very steep and narrow, so climb slowly.', '楼梯又陡又窄，要慢慢爬。', '매우 가파르고 좁아서 천천히 올라갑니다.', 'Rất dốc và hẹp nên hãy leo từ từ.', 'धेरै ठाडो र साँघुरो भएकाले बिस्तारै चढिन्छ।', 'Sangat curam dan sempit, jadi naiklah perlahan.')
          },
          {
            id: 'hj-q7', q: '1609{年|ねん}に{今|いま}の{天守|てんしゅ}を{完成|かんせい}させたのはだれですか。',
            choices: ['{池田輝政|いけだてるまさ}', '{聖武天皇|しょうむてんのう}', '{千利休|せんのりきゅう}'], answer: 0,
            explain: T('{池田輝政|いけだてるまさ}が1601{年|ねん}から{大|おお}きく{作|つく}り{直|なお}し、1609{年|ねん}に{天守|てんしゅ}が{完成|かんせい}しました。', 'Ikeda Terumasa rebuilt the castle from 1601, and the main tower was completed in 1609.', '池田辉政从1601年起大规模改建，1609年天守建成。', '이케다 데루마사가 1601년부터 크게 고쳐 지어 1609년에 천수가 완성되었습니다.', 'Ikeda Terumasa xây dựng lại từ năm 1601, và tháp chính hoàn thành năm 1609.', 'इकेदा तेरुमासाले १६०१ देखि पुनर्निर्माण गरे र १६०९ मा मुख्य धरहरा पूरा भयो।', 'Ikeda Terumasa membangun ulang sejak 1601, dan menara utama selesai pada tahun 1609.')
          },
          {
            id: 'hj-q8', q: '「{菱|ひし}の{門|もん}」という{名前|なまえ}は、どこから{来|き}ましたか。',
            choices: ['{木|き}に{彫|ほ}られた{菱|ひし}の{紋|もん}', '{門|もん}の{前|まえ}の{菱形|ひしがた}の{池|いけ}', '{門|もん}を{作|つく}った{人|ひと}の{名前|なまえ}'], answer: 0,
            explain: T('{柱|はしら}の{上|うえ}の{木|き}に{菱|ひし}の{紋|もん}が{彫|ほ}ってあるからです。', 'Because a diamond-shaped crest is carved into the wood above the pillars.', '因为柱子上方的木梁上刻着菱形纹样。', '기둥 위 나무에 마름모 문양이 새겨져 있기 때문입니다.', 'Vì trên thanh gỗ phía trên cột có khắc huy hiệu hình thoi.', 'खम्बामाथिको काठमा हीराको आकारको चिह्न कुँदिएकाले।', 'Karena lambang belah ketupat dipahat pada kayu di atas tiangnya.')
          },
          {
            id: 'hj-q9', q: '{建物|たてもの}の{中|なか}で{使|つか}えないものはどれですか。',
            choices: ['ハンカチ', '{靴下|くつした}', '{自撮|じど}り{棒|ぼう}'], answer: 2,
            explain: T('{建物|たてもの}の{中|なか}では、{一脚|いっきゃく}・{三脚|さんきゃく}・{自撮|じど}り{棒|ぼう}を{使|つか}った{撮影|さつえい}は{禁止|きんし}です。', 'Inside the buildings, photography with monopods, tripods or selfie sticks is prohibited.', '在建筑物内，禁止使用独脚架、三脚架和自拍杆拍照。', '건물 안에서는 일각대, 삼각대, 셀카봉을 사용한 촬영이 금지되어 있습니다.', 'Bên trong các tòa nhà, cấm chụp ảnh bằng chân máy một chân, ba chân hoặc gậy tự sướng.', 'भवनभित्र मोनोपड, ट्राइपड वा सेल्फी स्टिक प्रयोग गरेर फोटो खिच्न निषेध छ।', 'Di dalam bangunan, memotret dengan monopod, tripod atau tongsis dilarang.')
          },
          {
            id: 'hj-q10', q: '「どのくらいかかりますか」は、{何|なに}を{聞|き}く{言葉|ことば}ですか。',
            choices: ['{値段|ねだん}', '{時間|じかん}', '{場所|ばしょ}'], answer: 1,
            explain: T('「どのくらいかかりますか」で、かかる{時間|じかん}を{聞|き}けます。{値段|ねだん}は「いくらですか」です。', '"Dono kurai kakarimasu ka" asks how long something takes. For price, ask "ikura desu ka."', '"どのくらいかかりますか"用来询问需要多长时间。问价格用"いくらですか"。', '"どのくらいかかりますか"로 걸리는 시간을 물을 수 있습니다. 가격은 "いくらですか"입니다.', '"Dono kurai kakarimasu ka" dùng để hỏi mất bao lâu. Hỏi giá thì dùng "ikura desu ka".', '"दोनो कुराइ काकारिमासु का" ले कति समय लाग्छ सोधिन्छ। मूल्यका लागि "इकुरा देसु का" भनिन्छ।', '"Dono kurai kakarimasu ka" menanyakan berapa lama waktunya. Untuk harga, tanyakan "ikura desu ka".')
          }
        ],

        missions: [
          {
            id: 'hj-m1', order: 1, checkpoint: 'hishinomon', type: 'culture', ref: 'hishinomon',
            title: '{菱|ひし}の{門|もん}の{名前|なまえ}を{知|し}ろう',
            goal: T('{菱|ひし}の{門|もん}の{解説|かいせつ}を{読|よ}もう。', 'Read about Hishi-no-mon.', '阅读菱之门的介绍。', '히시노몬 해설을 읽어 보세요.', 'Đọc giới thiệu về Hishi-no-mon.', 'हिसी-नो-मोनबारे पढ्नुहोस्।', 'Baca tentang Hishi-no-mon.')
          },
          {
            id: 'hj-m2', order: 2, checkpoint: 'hishinomon', type: 'conversation', ref: 'himeji-time',
            title: '{見学|けんがく}の{時間|じかん}を{聞|き}こう',
            goal: T('「どのくらいかかりますか」を{使|つか}って{時間|じかん}を{聞|き}こう。', 'Ask how long it takes using "dono kurai kakarimasu ka."', '用"どのくらいかかりますか"询问需要多长时间。', '"どのくらいかかりますか"를 써서 시간을 물어보세요.', 'Dùng "dono kurai kakarimasu ka" để hỏi thời gian.', '"दोनो कुराइ काकारिमासु का" प्रयोग गरेर समय सोध्नुहोस्।', 'Tanyakan lama waktu dengan "dono kurai kakarimasu ka".')
          },
          {
            id: 'hj-m3', order: 3, checkpoint: 'nishinomaru', type: 'visit', ref: '',
            title: '{西|にし}の{丸|まる}を{歩|ある}こう',
            goal: T('{西|にし}の{丸|まる}まで{歩|ある}こう。', 'Walk to the Nishi-no-maru area.', '走到西之丸。', '니시노마루까지 걸어가 보세요.', 'Đi bộ đến khu Nishi-no-maru.', 'निसी-नो-मारुसम्म हिँड्नुहोस्।', 'Berjalanlah ke area Nishi-no-maru.')
          },
          {
            id: 'hj-m4', order: 4, checkpoint: 'tenshu-entrance', type: 'conversation', ref: 'himeji-shoes',
            title: '{靴|くつ}を{脱|ぬ}いで{入|はい}ろう',
            goal: T('{係|かかり}の{人|ひと}の{話|はなし}を{聞|き}いて、{靴|くつ}を{脱|ぬ}ごう。', 'Listen to the staff and take off your shoes.', '听工作人员的说明，把鞋脱下。', '직원의 말을 듣고 신발을 벗으세요.', 'Nghe nhân viên hướng dẫn và cởi giày.', 'कर्मचारीको कुरा सुनेर जुत्ता खोल्नुहोस्।', 'Dengarkan petugas dan lepas sepatu Anda.')
          },
          {
            id: 'hj-m5', order: 5, checkpoint: 'daitenshu', type: 'conversation', ref: 'himeji-photo',
            title: '{写真|しゃしん}のルールを{守|まも}ろう',
            goal: T('{自撮|じど}り{棒|ぼう}を{使|つか}ってもいいか{聞|き}こう。', 'Ask whether you may use a selfie stick.', '询问是否可以使用自拍杆。', '셀카봉을 써도 되는지 물어보세요.', 'Hỏi xem có được dùng gậy tự sướng không.', 'सेल्फी स्टिक चलाउन मिल्छ कि मिल्दैन सोध्नुहोस्।', 'Tanyakan apakah boleh memakai tongsis.')
          },
          {
            id: 'hj-m6', order: 6, checkpoint: 'daitenshu', type: 'quiz', ref: 'hj-q3',
            title: '{姫路城|ひめじじょう}のニックネーム',
            goal: T('{姫路城|ひめじじょう}が{何|なん}とよばれているか、クイズで{答|こた}えよう。', 'Answer in a quiz what Himeji Castle is called.', '通过测验回答姬路城的别称。', '히메지성이 뭐라고 불리는지 퀴즈로 답해 보세요.', 'Trả lời qua câu đố lâu đài Himeji được gọi là gì.', 'हिमेजी किल्लालाई के भनिन्छ भनेर क्विजमा जवाफ दिनुहोस्।', 'Jawab lewat kuis julukan Kastel Himeji.')
          }
        ],

        manners: [
          {
            id: 'shoes', sources: ['himeji-shoes'],
            text: T('{大天守|だいてんしゅ}の{中|なか}は{土足禁止|どそくきんし}。{入|い}り{口|ぐち}で{靴|くつ}を{脱|ぬ}ぐ。{靴|くつ}を{入|い}れる{袋|ふくろ}があると{便利|べんり}。', 'No shoes inside the main tower; take them off at the entrance. A bag for your shoes is handy.', '大天守内禁止穿鞋，在入口脱鞋。带个装鞋的袋子会很方便。', '대천수 안은 신발 금지. 입구에서 신발을 벗는다. 신발을 넣을 봉투가 있으면 편리하다.', 'Không đi giày bên trong tháp chính; cởi giày ở lối vào. Mang theo túi đựng giày sẽ tiện hơn.', 'मुख्य धरहराभित्र जुत्ता निषेध; प्रवेशद्वारमा खोल्ने। जुत्ता राख्ने झोला भए सजिलो हुन्छ।', 'Sepatu dilarang di dalam menara utama; lepas di pintu masuk. Membawa kantong sepatu akan memudahkan.')
          },
          {
            id: 'stairs', sources: ['himeji-faq'],
            text: T('{階段|かいだん}は{急|きゅう}で{狭|せま}い。{走|はし}らないで、ゆっくり{上|のぼ}り{下|お}りする。', 'The stairs are steep and narrow. Do not run; go up and down slowly.', '楼梯又陡又窄。不要跑，慢慢上下。', '계단은 가파르고 좁다. 뛰지 말고 천천히 오르내린다.', 'Cầu thang dốc và hẹp. Không chạy, lên xuống từ từ.', 'भर्याङ ठाडो र साँघुरो छ। नदौडी बिस्तारै उक्लने ओर्लने।', 'Tangga curam dan sempit. Jangan berlari; naik turun perlahan.')
          },
          {
            id: 'no-stick', sources: ['himeji-faq'],
            text: T('{建物|たてもの}の{中|なか}では{一脚|いっきゃく}・{三脚|さんきゃく}・{自撮|じど}り{棒|ぼう}を{使|つか}わない。', 'Do not use monopods, tripods or selfie sticks inside the buildings.', '在建筑物内不使用独脚架、三脚架和自拍杆。', '건물 안에서는 일각대, 삼각대, 셀카봉을 사용하지 않는다.', 'Không dùng chân máy một chân, ba chân hay gậy tự sướng trong các tòa nhà.', 'भवनभित्र मोनोपड, ट्राइपड वा सेल्फी स्टिक प्रयोग नगर्ने।', 'Jangan gunakan monopod, tripod atau tongsis di dalam bangunan.')
          },
          {
            id: 'trash', sources: ['himeji-faq'],
            text: T('お{城|しろ}にはゴミ{箱|ばこ}がない。ゴミは{持|も}って{帰|かえ}る。', 'There are no trash cans in the castle. Take your trash home.', '城内没有垃圾桶，请把垃圾带回去。', '성 안에는 쓰레기통이 없다. 쓰레기는 가져간다.', 'Trong lâu đài không có thùng rác. Hãy mang rác về.', 'किल्लामा फोहोर फाल्ने भाँडो छैन। फोहोर घर लैजाने।', 'Tidak ada tempat sampah di kastel. Bawa pulang sampah Anda.')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '姫路市・姫路城の公式ロゴ、マスコット、公式パンフレットの図版',
            '公開された修理工事図面をそのまま写したモデル（図面の利用条件を確認していない）',
            '急な階段を走る・手すりを使わないなど、危ない行動を楽しい演出として見せること',
            '公式サイトの画像・文章の転載'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：会話（「どのくらいかかりますか」「〜てもいいですか」）と語彙の難易度',
            '各言語の話者：6 言語の訳（とくにネパール語）',
            '見学時間（約 1 時間）・ペットや撮影のルールは変わることがあるので定期的に確認',
            '靴袋の配り方は変わっているため、教材では「袋に入れて持って行く」までにとどめた',
            '西の丸は「本多忠政が三の丸・西の丸などを増築」（1617 年）の記載にもとづく。地点の細かい位置は 3D 上の例'
          ]
        }
      },

      // ===================== 道頓堀 =====================
      {
        id: 'dotonbori', category: 'famous', icon: '🐙', jlpt: 'N5', difficulty: 1, status: 'draft',
        title: '{道頓堀|どうとんぼり}',
        subtitle: M('Dotonbori', '道顿堀', '도톤보리', 'Dotonbori', 'दोतोनबोरी', 'Dotonbori'),
        area: T('{大阪府|おおさかふ}{大阪市|おおさかし}{中央区|ちゅうおうく}', 'Chuo Ward, Osaka City, Osaka Prefecture', '大阪府大阪市中央区', '오사카부 오사카시 주오구', 'Quận Chuo, thành phố Osaka, phủ Osaka', 'चुओ वडा, ओसाका सहर, ओसाका प्रिफेक्चर', 'Distrik Chuo, Kota Osaka, Prefektur Osaka'),
        summary: T(
          '{道頓堀|どうとんぼり}は{大阪|おおさか}の{町|まち}です。{川|かわ}のまわりに、たこ{焼|や}きなどの{食|た}べ{物|もの}のお{店|みせ}や{劇場|げきじょう}が{並|なら}んでいます。',
          'Dotonbori is a district in Osaka. Along the river there are many food shops, such as takoyaki stands, and theaters.',
          '道顿堀是大阪的一条街区。河的两岸排列着章鱼烧等美食店和剧场。',
          '도톤보리는 오사카의 거리입니다. 강 주변에 다코야키 등 음식 가게와 극장이 늘어서 있습니다.',
          'Dotonbori là một khu phố ở Osaka. Dọc hai bên sông có nhiều quán ăn như takoyaki và các nhà hát.',
          'दोतोनबोरी ओसाकाको एउटा क्षेत्र हो। खोलाको वरिपरि टाकोयाकी जस्ता खानेकुराका पसल र थिएटरहरू लहरै छन्।',
          'Dotonbori adalah sebuah kawasan di Osaka. Di sepanjang sungai berjajar toko makanan seperti takoyaki dan gedung teater.'
        ),

        checkpoints: [
          {
            id: 'ebisubashi', name: '{戎橋|えびすばし}',
            note: T('{道頓堀川|どうとんぼりがわ}にかかる{橋|はし}です。{近|ちか}くに{劇場|げきじょう}やお{店|みせ}があります。', 'A bridge over the Dotonbori River. Theaters and shops are nearby.', '横跨道顿堀川的桥，附近有剧场和商店。', '도톤보리강에 놓인 다리입니다. 근처에 극장과 가게가 있습니다.', 'Cây cầu bắc qua sông Dotonbori. Gần đó có nhà hát và cửa hàng.', 'दोतोनबोरी खोलामाथिको पुल। नजिकै थिएटर र पसलहरू छन्।', 'Jembatan di atas Sungai Dotonbori. Di dekatnya ada teater dan toko.'),
            sources: ['dotonbori-chrono', 'osaka-info-dotonbori']
          },
          {
            id: 'riverwalk', name: 'とんぼりリバーウォーク',
            note: T('{川|かわ}のそばを{歩|ある}ける{道|みち}です。{戎橋|えびすばし}から{太左衛門橋|たざえもんばし}まで{歩|ある}けます。', 'A walkway along the river. You can walk from Ebisubashi to Tazaemonbashi.', '沿河的步道。可以从戎桥走到太左卫门桥。', '강가를 걸을 수 있는 길입니다. 에비스바시에서 다자에몬바시까지 걸을 수 있습니다.', 'Lối đi bộ dọc bờ sông. Có thể đi bộ từ cầu Ebisubashi đến cầu Tazaemonbashi.', 'खोलाको छेउमा हिँड्ने बाटो। एबिसुबासीदेखि तजाएमोनबासीसम्म हिँड्न सकिन्छ।', 'Jalan setapak di tepi sungai. Anda bisa berjalan dari Ebisubashi sampai Tazaemonbashi.'),
            sources: ['osaka-city-waterfront', 'osaka-info-dotonbori']
          },
          {
            id: 'theater', name: '{劇場|げきじょう}の{前|まえ}',
            note: T('{道頓堀|どうとんぼり}は{江戸時代|えどじだい}から{芝居|しばい}の{町|まち}として{知|し}られています。', 'Dotonbori has been known as a theater town since the Edo period.', '道顿堀从江户时代起就以戏剧街闻名。', '도톤보리는 에도 시대부터 연극의 거리로 알려져 있습니다.', 'Dotonbori nổi tiếng là phố kịch từ thời Edo.', 'दोतोनबोरी एदो कालदेखि नाटकको सहरको रूपमा चिनिन्छ।', 'Dotonbori dikenal sebagai kota teater sejak zaman Edo.'),
            sources: ['dotonbori-about', 'dotonbori-chrono']
          },
          {
            id: 'takoyaki-shop', name: 'たこ{焼|や}きの{店|みせ}',
            note: T('{焼|や}きたてのたこ{焼|や}きを{買|か}う{店|みせ}です。{人|ひと}が{並|なら}んでいることもあります。', 'A shop selling freshly made takoyaki. Sometimes people are lined up.', '卖现烤章鱼烧的店，有时会有人排队。', '갓 구운 다코야키를 파는 가게입니다. 사람들이 줄을 서 있을 때도 있습니다.', 'Quán bán takoyaki mới nướng. Đôi khi có người xếp hàng.', 'भर्खरै पकाएको टाकोयाकी बेच्ने पसल। कहिलेकाहीँ मानिसहरू लाइनमा हुन्छन्।', 'Toko takoyaki yang baru dimasak. Kadang orang mengantre.'),
            sources: []
          }
        ],

        culture: [
          {
            id: 'origin', title: '{道頓堀|どうとんぼり}のはじまり',
            text: T(
              '1612{年|ねん}、{安井道頓|やすいどうとん}が{自分|じぶん}のお{金|かね}を{出|だ}して、{川|かわ}を{掘|ほ}りはじめました。{道頓|どうとん}は1615{年|ねん}の{大坂夏|おおさかなつ}の{陣|じん}で{亡|な}くなりましたが、いとこの{道卜|どうぼく}が{工事|こうじ}を{続|つづ}け、1615{年|ねん}に{川|かわ}ができあがりました。この{川|かわ}は「{道頓堀|どうとんぼり}」と{名|な}づけられました。{道頓|どうとん}の{名前|なまえ}には、{別|べつ}の{説|せつ}もあります。',
              'In 1612, Yasui Doton began digging a canal with his own money. Doton died in the Summer Siege of Osaka in 1615, but his cousin Doboku continued the work, and the canal was finished in 1615. It was named "Dotonbori." There is also another theory about Doton\'s name.',
              '1612年，安井道顿自己出钱开始挖掘运河。道顿在1615年的大坂夏之阵中去世，但他的堂弟道卜继续施工，运河于1615年完工，并被命名为"道顿堀"。关于道顿的名字，也有其他说法。',
              '1612년, 야스이 도톤이 자기 돈을 들여 운하를 파기 시작했습니다. 도톤은 1615년 오사카 여름 전투에서 세상을 떠났지만, 사촌 동생 도보쿠가 공사를 이어 1615년에 운하가 완성되었습니다. 이 운하는 "도톤보리"라고 이름 붙여졌습니다. 도톤의 이름에 대해서는 다른 설도 있습니다.',
              'Năm 1612, Yasui Doton bỏ tiền riêng ra bắt đầu đào kênh. Doton mất trong trận mùa hè Osaka năm 1615, nhưng người em họ là Doboku tiếp tục công việc, và con kênh hoàn thành năm 1615. Con kênh được đặt tên là "Dotonbori". Về tên của Doton cũng có thuyết khác.',
              'सन् १६१२ मा यासुई दोतोनले आफ्नै पैसाले नहर खन्न सुरु गरे। दोतोन १६१५ को ओसाकाको गर्मी युद्धमा मरे, तर उनका भाइ नाताका दोबोकुले काम जारी राखे र १६१५ मा नहर पूरा भयो। यसको नाम "दोतोनबोरी" राखियो। दोतोनको नामबारे अर्को मत पनि छ।',
              'Pada tahun 1612, Yasui Doton mulai menggali kanal dengan uangnya sendiri. Doton gugur dalam Pengepungan Musim Panas Osaka tahun 1615, tetapi sepupunya, Doboku, melanjutkan pekerjaan itu dan kanal selesai pada tahun 1615. Kanal itu dinamai "Dotonbori". Ada juga pendapat lain tentang nama Doton.'
            ),
            sources: ['dotonbori-about', 'dotonbori-chrono', 'osaka-info-dotonbori', 'kotobank-yasui-doton']
          },
          {
            id: 'shibai', title: '{芝居|しばい}の{町|まち}',
            text: T(
              '1626{年|ねん}ごろ、{芝居|しばい}をする{小屋|こや}が{道頓堀|どうとんぼり}に{移|うつ}ってきて、{道頓堀|どうとんぼり}は{芝居|しばい}の{町|まち}になりました。1703{年|ねん}には、{有名|ゆうめい}な{作品|さくひん}「{曽根崎心中|そねざきしんじゅう}」が{道頓堀|どうとんぼり}の{竹本座|たけもとざ}で{初|はじ}めて{上演|じょうえん}されました。',
              'Around 1626, theater houses moved to Dotonbori, and it became a theater town. In 1703, the famous play "Sonezaki Shinju" was first performed at the Takemoto-za theater in Dotonbori.',
              '1626年前后，戏棚迁到了道顿堀，这里成为了戏剧街。1703年，著名作品《曾根崎心中》在道顿堀的竹本座首次上演。',
              '1626년쯤 연극을 하는 극장들이 도톤보리로 옮겨 와서, 도톤보리는 연극의 거리가 되었습니다. 1703년에는 유명한 작품 "소네자키 신주"가 도톤보리의 다케모토자에서 처음 공연되었습니다.',
              'Khoảng năm 1626, các rạp kịch chuyển đến Dotonbori và nơi đây trở thành phố kịch. Năm 1703, vở kịch nổi tiếng "Sonezaki Shinju" được công diễn lần đầu tại nhà hát Takemoto-za ở Dotonbori.',
              'करिब १६२६ तिर नाटक गर्ने घरहरू दोतोनबोरीमा सरे र यो नाटकको सहर बन्यो। सन् १७०३ मा प्रसिद्ध नाटक "सोनेजाकी सिन्जु" पहिलो पटक दोतोनबोरीको ताकेमोतो-जा थिएटरमा प्रदर्शन गरियो।',
              'Sekitar tahun 1626, gedung-gedung teater pindah ke Dotonbori, dan kawasan ini menjadi kota teater. Pada tahun 1703, lakon terkenal "Sonezaki Shinju" pertama kali dipentaskan di teater Takemoto-za di Dotonbori.'
            ),
            sources: ['dotonbori-about', 'dotonbori-chrono', 'mlit-dotonbori']
          },
          {
            id: 'kuidaore', title: '「{食|く}い{倒|だお}れ」の{町|まち}',
            text: T(
              '{大阪|おおさか}は「{食|く}い{倒|だお}れ」の{町|まち}といわれます。{道頓堀|どうとんぼり}は、おいしい{食|た}べ{物|もの}と、ライブやお{芝居|しばい}を{楽|たの}しめる{町|まち}です。',
              'Osaka is called a city of "kuidaore" (eating until you drop). Dotonbori is a place to enjoy good food as well as live shows and theater.',
              '大阪被称为"吃到倒"的城市。在道顿堀，可以享受美食，也可以欣赏现场演出和戏剧。',
              '오사카는 "구이다오레(먹다가 망한다)"의 도시라고 불립니다. 도톤보리는 맛있는 음식과 공연, 연극을 즐길 수 있는 거리입니다.',
              'Osaka được gọi là thành phố "kuidaore" (ăn đến kiệt sức). Ở Dotonbori, bạn có thể thưởng thức đồ ăn ngon cùng các buổi biểu diễn và kịch.',
              'ओसाकालाई "कुइदाओरे" (खाँदाखाँदै सकिने) सहर भनिन्छ। दोतोनबोरीमा मीठो खाना, लाइभ कार्यक्रम र नाटकको आनन्द लिन सकिन्छ।',
              'Osaka disebut kota "kuidaore" (makan sampai jatuh). Di Dotonbori, Anda bisa menikmati makanan enak serta pertunjukan langsung dan teater.'
            ),
            sources: ['dotonbori-about', 'osaka-info-dotonbori']
          },
          {
            id: 'food', title: 'たこ{焼|や}きとお{好|この}み{焼|や}き',
            text: T(
              '{大阪|おおさか}の{名物|めいぶつ}には、たこ{焼|や}きやお{好|この}み{焼|や}き、{串|くし}カツなどがあります。たこ{焼|や}きやお{好|この}み{焼|や}きは、{鉄板|てっぱん}で{焼|や}いたものに、マヨネーズや{青|あお}のりをかけて{食|た}べます。',
              'Osaka specialties include takoyaki, okonomiyaki and kushikatsu. Takoyaki and okonomiyaki are cooked on an iron griddle and eaten with mayonnaise and green laver flakes on top.',
              '大阪的名产有章鱼烧、大阪烧、炸串等。章鱼烧和大阪烧在铁板上烤好后，浇上蛋黄酱、撒上青海苔来吃。',
              '오사카의 명물로는 다코야키, 오코노미야키, 구시카쓰 등이 있습니다. 다코야키와 오코노미야키는 철판에 구운 뒤 마요네즈와 파래 가루를 뿌려 먹습니다.',
              'Đặc sản Osaka có takoyaki, okonomiyaki, kushikatsu... Takoyaki và okonomiyaki được nướng trên chảo sắt, rồi rưới sốt mayonnaise và rắc rong biển xanh lên trên.',
              'ओसाकाका प्रसिद्ध खानामा टाकोयाकी, ओकोनोमियाकी र कुसिकात्सु पर्छन्। टाकोयाकी र ओकोनोमियाकी फलामको तावामा पकाएर माथि मेयोनिज र हरियो समुद्री झार छरेर खाइन्छ।',
              'Makanan khas Osaka antara lain takoyaki, okonomiyaki dan kushikatsu. Takoyaki dan okonomiyaki dimasak di atas pelat besi, lalu dimakan dengan mayones dan taburan rumput laut hijau.'
            ),
            sources: ['mlit-dotonbori']
          },
          {
            id: 'riverwalk', title: 'とんぼりリバーウォーク',
            text: T(
              '{道頓堀川|どうとんぼりがわ}のそばには、{歩|ある}ける{道|みち}があります。「とんぼりリバーウォーク」といいます。{戎橋|えびすばし}から{太左衛門橋|たざえもんばし}まで、{川|かわ}のそばを{歩|ある}けます。',
              'Along the Dotonbori River there is a walkway called the "Tombori River Walk." You can walk along the river from Ebisubashi to Tazaemonbashi.',
              '道顿堀川边有一条步道，叫作"道顿堀河畔步道"。从戎桥到太左卫门桥，可以沿着河边走。',
              '도톤보리강 옆에는 걸을 수 있는 길이 있습니다. "돈보리 리버워크"라고 합니다. 에비스바시에서 다자에몬바시까지 강가를 걸을 수 있습니다.',
              'Bên sông Dotonbori có lối đi bộ gọi là "Tombori River Walk". Có thể đi bộ dọc bờ sông từ cầu Ebisubashi đến cầu Tazaemonbashi.',
              'दोतोनबोरी खोलाको छेउमा "तोम्बोरी रिभर वाक" भन्ने हिँड्ने बाटो छ। एबिसुबासीदेखि तजाएमोनबासीसम्म खोलाको छेउ हिँड्न सकिन्छ।',
              'Di tepi Sungai Dotonbori ada jalan setapak bernama "Tombori River Walk". Anda bisa berjalan di tepi sungai dari Ebisubashi sampai Tazaemonbashi.'
            ),
            sources: ['osaka-city-waterfront', 'osaka-info-dotonbori']
          }
        ],

        vocab: [
          { id: 'takoyaki', jp: 'たこ{焼|や}き', jlpt: '-', meaning: M('takoyaki (octopus balls)', '章鱼烧', '다코야키', 'bánh takoyaki (bánh bạch tuộc)', 'टाकोयाकी (अक्टोपस भरिएको गोलो खाना)', 'takoyaki (bola gurita)') },
          { id: 'okonomiyaki', jp: 'お{好|この}み{焼|や}き', jlpt: '-', meaning: M('okonomiyaki (savory pancake)', '大阪烧（御好烧）', '오코노미야키', 'bánh okonomiyaki (bánh xèo Nhật)', 'ओकोनोमियाकी (नुनिलो प्यानकेक)', 'okonomiyaki (panekuk gurih)') },
          { id: 'kawa', jp: '{川|かわ}', jlpt: 'N5', meaning: M('river', '河', '강', 'sông', 'खोला', 'sungai') },
          { id: 'hashi', jp: '{橋|はし}', jlpt: 'N5', meaning: M('bridge', '桥', '다리', 'cây cầu', 'पुल', 'jembatan') },
          { id: 'atsui', jp: '{熱|あつ}い', jlpt: 'N5', meaning: M('hot (to the touch)', '烫的', '뜨겁다', 'nóng (khi chạm vào)', 'तातो (छुँदा)', 'panas (bila disentuh)') },
          { id: 'oishii', jp: 'おいしい', jlpt: 'N5', meaning: M('delicious', '好吃', '맛있다', 'ngon', 'मीठो', 'enak') },
          { id: 'narabu', jp: '{並|なら}ぶ', jlpt: 'N5', meaning: M('to line up', '排队', '줄을 서다', 'xếp hàng', 'लाइनमा बस्नु', 'mengantre') },
          { id: 'retsu', jp: '{列|れつ}', jlpt: '-', meaning: M('line, queue', '队伍', '줄', 'hàng (người xếp hàng)', 'लाइन', 'antrean') },
          { id: 'chumon', jp: '{注文|ちゅうもん}する', jlpt: '-', meaning: M('to order (food)', '点（菜）', '주문하다', 'gọi món', 'अर्डर गर्नु', 'memesan') },
          { id: 'mochikaeri', jp: '{持|も}ち{帰|かえ}り', jlpt: '-', meaning: M('takeout', '外带', '포장(테이크아웃)', 'mang về', 'घर लैजाने (टेकअवे)', 'bawa pulang') },
          { id: 'sauce', jp: 'ソース', jlpt: '-', meaning: M('sauce', '酱汁', '소스', 'nước sốt', 'सस', 'saus') },
          { id: 'shibai', jp: '{芝居|しばい}', jlpt: '-', meaning: M('play, theater performance', '戏剧', '연극', 'vở kịch', 'नाटक', 'sandiwara, pertunjukan teater') },
          { id: 'gekijo', jp: '{劇場|げきじょう}', jlpt: '-', meaning: M('theater (building)', '剧场', '극장', 'nhà hát', 'थिएटर (भवन)', 'gedung teater') },
          { id: 'kuidaore', jp: '{食|く}い{倒|だお}れ', jlpt: '-', meaning: M('kuidaore: spending everything on food (an Osaka saying)', '吃到倒（为美食花光钱，大阪的说法）', '구이다오레(먹는 데 돈을 다 써 버림, 오사카를 가리키는 말)', 'kuidaore: tiêu hết tiền vào ăn uống (câu nói về Osaka)', 'कुइदाओरे: खानामै सबै पैसा सक्नु (ओसाकाबारेको भनाइ)', 'kuidaore: menghabiskan uang untuk makan (ungkapan tentang Osaka)') }
        ],

        conversations: [
          {
            id: 'dotonbori-way', place: 'dotonbori', checkpoint: 'ebisubashi', icon: '🗺️',
            title: '{川|かわ}のそばの{道|みち}を{聞|き}く',
            subtitle: M('Asking the way to the riverside walk', '询问去河边步道的路', '강가 길 물어보기', 'Hỏi đường ra lối đi bên sông', 'खोला छेउको बाटो सोध्ने', 'Menanyakan jalan ke tepi sungai'),
            partner: '{近|ちか}くの{人|ひと}',
            steps: [
              {
                situation: '{戎橋|えびすばし}にいます。{川|かわ}のそばの{道|みち}に{行|い}きたいです。',
                choices: [
                  { text: 'すみません、とんぼりリバーウォークはどこですか。', ok: true, hint: '「どこですか」で{場所|ばしょ}を{聞|き}きます。' },
                  { text: 'とんぼりリバーウォークです。', hint: '{質問|しつもん}の{形|かたち}にしましょう。' },
                  { text: 'とんぼりリバーウォークは{何時|なんじ}ですか。', hint: '{聞|き}きたいのは{時間|じかん}ではなく{場所|ばしょ}です。' }
                ]
              },
              {
                line: 'この{橋|はし}の{下|した}の、{川|かわ}のそばの{道|みち}ですよ。あそこの{階段|かいだん}から{下|お}りられます。', en: 'It is the path by the river, under this bridge. You can go down by those stairs.',
                zh: '就是这座桥下面、河边的那条路。可以从那边的台阶下去。', ko: '이 다리 아래, 강가에 있는 길이에요. 저기 계단으로 내려갈 수 있어요.', vi: 'Là con đường bên sông, ngay dưới cây cầu này. Bạn có thể đi xuống bằng cầu thang đằng kia.',
                ne: 'यो पुलमुनि, खोलाको छेउको बाटो हो। त्यहाँको भर्याङबाट तल झर्न सकिन्छ।', id: 'Jalan di tepi sungai, di bawah jembatan ini. Anda bisa turun lewat tangga di sana.',
                choices: [
                  { text: 'ありがとうございます。{階段|かいだん}を{下|お}ります。', ok: true },
                  { text: '{階段|かいだん}を{上|のぼ}ります。', hint: '「{下|お}りる」は{下|した}へ{行|い}くことです。' },
                  { text: '{川|かわ}に{入|はい}ります。', hint: '{川|かわ}に{入|はい}るのは{危|あぶ}ないです。{道|みち}を{歩|ある}きましょう。' }
                ]
              }
            ]
          },
          {
            id: 'dotonbori-line', place: 'dotonbori', checkpoint: 'takoyaki-shop', icon: '🚶',
            title: '{列|れつ}に{並|なら}ぶ',
            subtitle: M('Joining the line', '排队', '줄 서기', 'Xếp hàng', 'लाइनमा बस्ने', 'Ikut mengantre'),
            partner: '{店員|てんいん}さん',
            steps: [
              {
                situation: 'たこ{焼|や}きの{店|みせ}の{前|まえ}に{人|ひと}が{並|なら}んでいます。どこに{並|なら}べばいいか{聞|き}きます。',
                choices: [
                  { text: 'すみません、{列|れつ}のいちばん{後|うし}ろはどこですか。', ok: true, hint: '{列|れつ}のいちばん{後|うし}ろに{並|なら}びます。' },
                  { text: '{前|まえ}に{入|はい}ってもいいですか。', hint: '{順番|じゅんばん}を{守|まも}りましょう。' },
                  { text: 'これは{何|なん}ですか。', hint: '{聞|き}きたいのは{並|なら}ぶ{場所|ばしょ}です。' }
                ]
              },
              {
                line: 'あちらの{角|かど}がいちばん{後|うし}ろです。{少|すこ}し{待|ま}ちますよ。', en: 'The end of the line is at that corner. You will have to wait a little.',
                zh: '队尾在那边的拐角。要稍微等一会儿哦。', ko: '저쪽 모퉁이가 맨 뒤예요. 조금 기다리셔야 해요.', vi: 'Cuối hàng ở góc đằng kia. Phải đợi một chút đấy.',
                ne: 'लाइनको अन्तिम भाग उता कुनामा छ। अलि पर्खनुपर्छ।', id: 'Ujung antrean ada di pojok sana. Harus menunggu sebentar, ya.',
                choices: [
                  { text: 'わかりました。あそこに{並|なら}びます。', ok: true },
                  { text: 'じゃあ、ここに{並|なら}びます。', hint: '「あちらの{角|かど}」と{言|い}われました。' },
                  { text: '{待|ま}ちません。{前|まえ}に{行|い}きます。', hint: '{順番|じゅんばん}を{守|まも}りましょう。' }
                ]
              }
            ]
          },
          {
            id: 'dotonbori-order', place: 'dotonbori', checkpoint: 'takoyaki-shop', icon: '🐙',
            title: 'たこ{焼|や}きを{注文|ちゅうもん}する',
            subtitle: M('Ordering takoyaki', '点章鱼烧', '다코야키 주문하기', 'Gọi takoyaki', 'टाकोयाकी अर्डर गर्ने', 'Memesan takoyaki'),
            partner: '{店員|てんいん}さん',
            steps: [
              {
                situation: 'あなたの{番|ばん}です。たこ{焼|や}きを{買|か}います。',
                choices: [
                  { text: 'たこ{焼|や}きを{一|ひと}つください。', ok: true, hint: '「〜をください」でほしいものを{言|い}います。' },
                  { text: 'たこ{焼|や}きですか。', hint: '{質問|しつもん}ではなく、ほしいものを{言|い}いましょう。' },
                  { text: 'たこ{焼|や}きをあげます。', hint: '「あげる」は{相手|あいて}にわたすことです。' }
                ]
              },
              {
                line: 'ここで{食|た}べますか。お{持|も}ち{帰|かえ}りですか。', en: 'Will you eat here, or is it takeout?',
                zh: '在这里吃，还是带走？', ko: '여기서 드세요? 포장이세요?', vi: 'Ăn ở đây hay mang về ạ?',
                ne: 'यहीँ खानुहुन्छ कि लैजानुहुन्छ?', id: 'Makan di sini atau dibawa pulang?',
                choices: [
                  { text: '{持|も}ち{帰|かえ}りでお{願|ねが}いします。', ok: true },
                  { text: '{食|た}べません。', hint: '「ここで{食|た}べる」か「{持|も}ち{帰|かえ}り」かを{答|こた}えましょう。' },
                  { text: 'はい、{帰|かえ}ります。', hint: '{店|みせ}の{人|ひと}は{食|た}べる{場所|ばしょ}を{聞|き}いています。' }
                ]
              },
              {
                line: 'できたてで{熱|あつ}いですから、{気|き}をつけてくださいね。', en: 'It is freshly made and hot, so please be careful.',
                zh: '刚做好的很烫，请小心哦。', ko: '갓 만들어서 뜨거우니까 조심하세요.', vi: 'Mới làm xong nên còn nóng, cẩn thận nhé.',
                ne: 'भर्खरै बनाएको हुनाले तातो छ, होसियार हुनुहोला।', id: 'Baru matang dan masih panas, jadi hati-hati, ya.',
                choices: [
                  { text: 'はい、{少|すこ}し{冷|さ}ましてから{食|た}べます。', ok: true },
                  { text: 'すぐに{全部|ぜんぶ}{食|た}べます。', hint: '{熱|あつ}いので、やけどに{気|き}をつけましょう。' },
                  { text: '{冷|つめ}たいですね。', hint: '「{熱|あつ}い」と{言|い}われました。' }
                ]
              }
            ]
          }
        ],

        quiz: [
          {
            id: 'dt-q1', q: '「川」の{読|よ}み{方|かた}はどれですか。',
            choices: ['かわ', 'やま', 'いけ'], answer: 0,
            explain: T('「{川|かわ}」と{読|よ}みます。「{道頓堀川|どうとんぼりがわ}」のように、{名前|なまえ}のあとでは「がわ」と{読|よ}むこともあります。', 'It is read "kawa" (river). After a name, as in "Dotonbori-gawa," it can be read "gawa."', '读作"かわ"（河）。在名字后面，如"道顿堀川"，有时读作"がわ"。', '"かわ"(강)라고 읽습니다. "도톤보리가와"처럼 이름 뒤에서는 "がわ"라고 읽기도 합니다.', 'Đọc là "kawa" (sông). Khi đứng sau tên riêng như "Dotonbori-gawa" thì có thể đọc là "gawa".', '"कावा" (खोला) भनेर पढिन्छ। "दोतोनबोरी-गावा" जस्तै नामपछि "गावा" पनि पढिन्छ।', 'Dibaca "kawa" (sungai). Setelah nama, seperti "Dotonbori-gawa", bisa dibaca "gawa".')
          },
          {
            id: 'dt-q2', q: '「橋」の{読|よ}み{方|かた}はどれですか。',
            choices: ['はこ', 'はし', 'はな'], answer: 1,
            explain: T('「{橋|はし}」と{読|よ}みます。「{戎橋|えびすばし}」のように、{名前|なまえ}のあとでは「ばし」になります。', 'It is read "hashi" (bridge). After a name, as in "Ebisubashi," it becomes "bashi."', '读作"はし"（桥）。在名字后面，如"戎桥"，变成"ばし"。', '"はし"(다리)라고 읽습니다. "에비스바시"처럼 이름 뒤에서는 "ばし"가 됩니다.', 'Đọc là "hashi" (cầu). Khi đứng sau tên riêng như "Ebisubashi" thì thành "bashi".', '"हासी" (पुल) भनेर पढिन्छ। "एबिसुबासी" जस्तै नामपछि "बासी" हुन्छ।', 'Dibaca "hashi" (jembatan). Setelah nama, seperti "Ebisubashi", menjadi "bashi".')
          },
          {
            id: 'dt-q3', q: '1612{年|ねん}に、{自分|じぶん}のお{金|かね}で{川|かわ}を{掘|ほ}りはじめた{人|ひと}はだれですか。',
            choices: ['{池田輝政|いけだてるまさ}', '{聖武天皇|しょうむてんのう}', '{安井道頓|やすいどうとん}'], answer: 2,
            explain: T('{安井道頓|やすいどうとん}が{始|はじ}め、{道頓|どうとん}が{亡|な}くなったあとは、いとこの{道卜|どうぼく}が{続|つづ}けました。{道頓|どうとん}の{名前|なまえ}には、{別|べつ}の{説|せつ}もあります。', 'Yasui Doton started it; after Doton died, his cousin Doboku continued. There is also another theory about Doton\'s name.', '由安井道顿开始，道顿去世后由堂弟道卜继续。关于道顿的名字，也有其他说法。', '야스이 도톤이 시작했고, 도톤이 세상을 떠난 뒤에는 사촌 동생 도보쿠가 이어 갔습니다. 도톤의 이름에 대해서는 다른 설도 있습니다.', 'Yasui Doton bắt đầu; sau khi Doton mất, người em họ Doboku tiếp tục. Về tên của Doton cũng có thuyết khác.', 'यासुई दोतोनले सुरु गरे; उनको मृत्युपछि भाइ नाताका दोबोकुले जारी राखे। दोतोनको नामबारे अर्को मत पनि छ।', 'Yasui Doton yang memulainya; setelah Doton wafat, sepupunya Doboku melanjutkan. Ada juga pendapat lain tentang nama Doton.')
          },
          {
            id: 'dt-q4', q: '{道頓堀|どうとんぼり}の{川|かわ}ができあがったのは{何年|なんねん}ですか。',
            choices: ['1615{年|ねん}', '1868{年|ねん}', '1993{年|ねん}'], answer: 0,
            explain: T('1612{年|ねん}に{掘|ほ}りはじめ、1615{年|ねん}にできあがりました。', 'Digging began in 1612, and it was finished in 1615.', '1612年开始挖掘，1615年完工。', '1612년에 파기 시작해 1615년에 완성되었습니다.', 'Bắt đầu đào năm 1612 và hoàn thành năm 1615.', '१६१२ मा खन्न सुरु भयो र १६१५ मा पूरा भयो।', 'Penggalian dimulai tahun 1612 dan selesai tahun 1615.')
          },
          {
            id: 'dt-q5', q: '{江戸時代|えどじだい}、{道頓堀|どうとんぼり}は{何|なん}の{町|まち}になりましたか。',
            choices: ['お{城|しろ}の{町|まち}', '{芝居|しばい}の{町|まち}', '{鹿|しか}の{町|まち}'], answer: 1,
            explain: T('1626{年|ねん}ごろ{芝居|しばい}の{小屋|こや}が{移|うつ}ってきて、{芝居|しばい}の{町|まち}になりました。', 'Around 1626 theater houses moved there, and it became a theater town.', '1626年前后戏棚迁来，这里成为了戏剧街。', '1626년쯤 극장들이 옮겨 와서 연극의 거리가 되었습니다.', 'Khoảng năm 1626 các rạp kịch chuyển đến, và nơi đây thành phố kịch.', 'करिब १६२६ तिर नाटक घरहरू सरेर यो नाटकको सहर बन्यो।', 'Sekitar tahun 1626 gedung teater pindah ke sana, dan kawasan ini menjadi kota teater.')
          },
          {
            id: 'dt-q6', q: '「{食|く}い{倒|だお}れ」の{町|まち}といわれるのは、どこですか。',
            choices: ['{奈良|なら}', '{姫路|ひめじ}', '{大阪|おおさか}'], answer: 2,
            explain: T('{大阪|おおさか}は「{食|く}い{倒|だお}れ」の{町|まち}といわれます。', 'Osaka is called a city of "kuidaore."', '大阪被称为"吃到倒"的城市。', '오사카는 "구이다오레"의 도시라고 불립니다.', 'Osaka được gọi là thành phố "kuidaore".', 'ओसाकालाई "कुइदाओरे" को सहर भनिन्छ।', 'Osaka disebut kota "kuidaore".')
          },
          {
            id: 'dt-q7', q: '{大阪|おおさか}の{名物|めいぶつ}として{知|し}られている{食|た}べ{物|もの}はどれですか。',
            choices: ['{鹿|しか}せんべい', 'たこ{焼|や}き', 'おみくじ'], answer: 1,
            explain: T('たこ{焼|や}きやお{好|この}み{焼|や}き、{串|くし}カツは{大阪|おおさか}の{名物|めいぶつ}です。{鹿|しか}せんべいは{鹿|しか}のおやつ、おみくじは{食|た}べ{物|もの}ではありません。', 'Takoyaki, okonomiyaki and kushikatsu are Osaka specialties. Shika-senbei is a snack for deer, and omikuji is not food.', '章鱼烧、大阪烧和炸串是大阪名产。鹿仙贝是给鹿吃的零食，神签不是食物。', '다코야키, 오코노미야키, 구시카쓰는 오사카의 명물입니다. 시카센베이는 사슴 간식이고, 오미쿠지는 음식이 아닙니다.', 'Takoyaki, okonomiyaki và kushikatsu là đặc sản Osaka. Shika-senbei là đồ ăn vặt cho hươu, còn omikuji không phải đồ ăn.', 'टाकोयाकी, ओकोनोमियाकी र कुसिकात्सु ओसाकाका प्रसिद्ध खाना हुन्। सिका-सेम्बेई हरिणको खाजा हो, ओमिकुजी खाना होइन।', 'Takoyaki, okonomiyaki dan kushikatsu adalah makanan khas Osaka. Shika-senbei adalah camilan rusa, dan omikuji bukan makanan.')
          },
          {
            id: 'dt-q8', q: '「とんぼりリバーウォーク」は{何|なん}ですか。',
            choices: ['{山|やま}に{登|のぼ}る{道|みち}', '{川|かわ}のそばを{歩|ある}ける{道|みち}', '{地下|ちか}の{駅|えき}'], answer: 1,
            explain: T('{道頓堀川|どうとんぼりがわ}のそばの{歩|ある}ける{道|みち}です。{戎橋|えびすばし}から{太左衛門橋|たざえもんばし}まで{歩|ある}けます。', 'It is a walkway along the Dotonbori River. You can walk from Ebisubashi to Tazaemonbashi.', '这是道顿堀川边的步道。可以从戎桥走到太左卫门桥。', '도톤보리강 옆의 산책길입니다. 에비스바시에서 다자에몬바시까지 걸을 수 있습니다.', 'Đó là lối đi bộ bên sông Dotonbori. Có thể đi bộ từ Ebisubashi đến Tazaemonbashi.', 'यो दोतोनबोरी खोलाछेउको हिँड्ने बाटो हो। एबिसुबासीदेखि तजाएमोनबासीसम्म हिँड्न सकिन्छ।', 'Itu jalan setapak di tepi Sungai Dotonbori. Anda bisa berjalan dari Ebisubashi sampai Tazaemonbashi.')
          },
          {
            id: 'dt-q9', q: '{串|くし}カツの{店|みせ}で、ソースについてよく{言|い}われるルールはどれですか。',
            choices: ['{何度|なんど}でもつける', 'ソースを{飲|の}む', '{二度|にど}づけしない'], answer: 2,
            explain: T('みんなで{使|つか}うソースなので、{一度|いちど}だけつけます。「{二度|にど}づけ{禁止|きんし}」と{書|か}いてある{店|みせ}もあります。', 'The sauce is shared, so you dip only once. Some shops have signs saying "no double-dipping."', '酱汁是大家共用的，所以只蘸一次。有的店写着"禁止蘸两次"。', '함께 쓰는 소스라서 한 번만 찍습니다. "두 번 찍기 금지"라고 써 붙인 가게도 있습니다.', 'Nước sốt dùng chung nên chỉ chấm một lần. Có quán ghi "cấm chấm hai lần".', 'सस सबैले साझा प्रयोग गर्ने भएकाले एक पटक मात्र चोपिन्छ। "दुई पटक नचोप्नु" लेखिएका पसल पनि छन्।', 'Sausnya dipakai bersama, jadi hanya dicelup sekali. Ada toko yang menulis "dilarang mencelup dua kali".')
          },
          {
            id: 'dt-q10', q: '「{持|も}ち{帰|かえ}り」はどんな{意味|いみ}ですか。',
            choices: ['{買|か}ったものを{店|みせ}の{外|そと}へ{持|も}って{行|い}く', '{店|みせ}の{中|なか}で{食|た}べる', '{買|か}ったものを{店|みせ}に{返|かえ}す'], answer: 0,
            explain: T('「{持|も}ち{帰|かえ}り」は、{買|か}ったものを{店|みせ}で{食|た}べないで{持|も}って{行|い}くことです。', '"Mochikaeri" means taking what you bought away instead of eating it in the shop.', '"持ち帰り"是指买的东西不在店里吃，而是带走。', '"모치카에리"는 산 것을 가게에서 먹지 않고 가지고 가는 것입니다.', '"Mochikaeri" nghĩa là mang đồ đã mua đi, không ăn tại quán.', '"मोचिकाएरी" भनेको किनेको कुरा पसलमा नखाई लैजानु हो।', '"Mochikaeri" artinya membawa pergi barang yang dibeli, bukan memakannya di toko.')
          }
        ],

        missions: [
          {
            id: 'dt-m1', order: 1, checkpoint: 'ebisubashi', type: 'conversation', ref: 'dotonbori-way',
            title: '{川|かわ}のそばの{道|みち}を{聞|き}こう',
            goal: T('「どこですか」を{使|つか}って{道|みち}を{聞|き}こう。', 'Ask the way using "doko desu ka."', '用"どこですか"问路。', '"どこですか"를 써서 길을 물어보세요.', 'Dùng "doko desu ka" để hỏi đường.', '"दोको देसु का" प्रयोग गरेर बाटो सोध्नुहोस्।', 'Tanyakan jalan dengan "doko desu ka".')
          },
          {
            id: 'dt-m2', order: 2, checkpoint: 'riverwalk', type: 'visit', ref: '',
            title: 'リバーウォークを{歩|ある}こう',
            goal: T('{川|かわ}のそばの{道|みち}を{歩|ある}こう。', 'Walk along the riverside path.', '沿着河边的步道走一走。', '강가 길을 걸어 보세요.', 'Đi dạo trên lối đi bên sông.', 'खोलाछेउको बाटोमा हिँड्नुहोस्।', 'Berjalanlah di jalan tepi sungai.')
          },
          {
            id: 'dt-m3', order: 3, checkpoint: 'theater', type: 'culture', ref: 'shibai',
            title: '{芝居|しばい}の{町|まち}の{歴史|れきし}',
            goal: T('{道頓堀|どうとんぼり}が{芝居|しばい}の{町|まち}になった{話|はなし}を{読|よ}もう。', 'Read how Dotonbori became a theater town.', '阅读道顿堀成为戏剧街的故事。', '도톤보리가 연극의 거리가 된 이야기를 읽어 보세요.', 'Đọc câu chuyện Dotonbori trở thành phố kịch.', 'दोतोनबोरी नाटकको सहर कसरी बन्यो पढ्नुहोस्।', 'Baca kisah Dotonbori menjadi kota teater.')
          },
          {
            id: 'dt-m4', order: 4, checkpoint: 'takoyaki-shop', type: 'conversation', ref: 'dotonbori-line',
            title: '{列|れつ}に{並|なら}ぼう',
            goal: T('{列|れつ}のいちばん{後|うし}ろを{聞|き}いて{並|なら}ぼう。', 'Ask where the end of the line is and join it.', '问清队尾在哪里，然后排队。', '줄의 맨 뒤가 어디인지 묻고 줄을 서 보세요.', 'Hỏi cuối hàng ở đâu rồi xếp hàng.', 'लाइनको अन्तिम ठाउँ सोधेर लाइनमा बस्नुहोस्।', 'Tanyakan ujung antrean lalu ikut mengantre.')
          },
          {
            id: 'dt-m5', order: 5, checkpoint: 'takoyaki-shop', type: 'conversation', ref: 'dotonbori-order',
            title: 'たこ{焼|や}きを{注文|ちゅうもん}しよう',
            goal: T('「〜をください」でたこ{焼|や}きを{注文|ちゅうもん}しよう。', 'Order takoyaki using "... o kudasai."', '用"〜をください"点章鱼烧。', '"~をください"로 다코야키를 주문해 보세요.', 'Gọi takoyaki bằng "... o kudasai".', '"... ओ कुदासाइ" प्रयोग गरेर टाकोयाकी अर्डर गर्नुहोस्।', 'Pesan takoyaki dengan "... o kudasai".')
          },
          {
            id: 'dt-m6', order: 6, checkpoint: 'takoyaki-shop', type: 'quiz', ref: 'dt-q6',
            title: '「{食|く}い{倒|だお}れ」の{町|まち}',
            goal: T('「{食|く}い{倒|だお}れ」の{町|まち}はどこか、クイズで{答|こた}えよう。', 'Answer in a quiz which city is called the city of "kuidaore."', '通过测验回答哪里被称为"吃到倒"的城市。', '"구이다오레"의 도시가 어디인지 퀴즈로 답해 보세요.', 'Trả lời qua câu đố thành phố "kuidaore" là ở đâu.', '"कुइदाओरे" को सहर कुन हो, क्विजमा जवाफ दिनुहोस्।', 'Jawab lewat kuis kota mana yang disebut kota "kuidaore".')
          }
        ],

        manners: [
          {
            id: 'nidozuke', sources: ['mlit-dotonbori', 'dotonbori-about'],
            text: T('{串|くし}カツのソースは{一度|いちど}だけつける。「{二度|にど}づけ{禁止|きんし}」と{書|か}いてある{店|みせ}もある。', 'Dip kushikatsu in the shared sauce only once. Some shops have "no double-dipping" signs.', '炸串的酱汁只蘸一次。有的店写着"禁止蘸两次"。', '구시카쓰 소스는 한 번만 찍는다. "두 번 찍기 금지"라고 써 둔 가게도 있다.', 'Chỉ chấm kushikatsu vào nước sốt chung một lần. Có quán ghi "cấm chấm hai lần".', 'कुसिकात्सु साझा ससमा एक पटक मात्र चोप्ने। "दुई पटक नचोप्नु" लेखिएका पसल पनि छन्।', 'Celupkan kushikatsu ke saus bersama hanya sekali. Ada toko yang menulis "dilarang mencelup dua kali".')
          },
          {
            id: 'line', sources: [],
            text: T('（{一般的|いっぱんてき}なマナー）{店|みせ}の{前|まえ}で{並|なら}ぶときは{列|れつ}のいちばん{後|うし}ろに{並|なら}び、{道|みち}をふさがない。', '(General manners) When lining up at a shop, join the end of the line and do not block the street.', '（一般礼仪）在店前排队时排在队尾，不要挡住道路。', '(일반적인 매너) 가게 앞에서 줄을 설 때는 맨 뒤에 서고, 길을 막지 않는다.', '(Phép lịch sự chung) Khi xếp hàng trước quán, hãy đứng cuối hàng và không chắn đường.', '(सामान्य शिष्टाचार) पसलअगाडि लाइन बस्दा अन्तिममा बस्ने, बाटो नछेक्ने।', '(Etika umum) Saat mengantre di depan toko, berdirilah di ujung antrean dan jangan menghalangi jalan.')
          },
          {
            id: 'trash', sources: [],
            text: T('（{一般的|いっぱんてき}なマナー）ゴミは{道|みち}に{捨|す}てない。ゴミ{箱|ばこ}に{捨|す}てるか、{持|も}って{帰|かえ}る。', '(General manners) Do not leave trash on the street. Put it in a trash can or take it with you.', '（一般礼仪）不要把垃圾扔在路上。扔进垃圾桶或带走。', '(일반적인 매너) 쓰레기를 길에 버리지 않는다. 쓰레기통에 버리거나 가져간다.', '(Phép lịch sự chung) Không vứt rác ra đường. Bỏ vào thùng rác hoặc mang về.', '(सामान्य शिष्टाचार) फोहोर बाटोमा नफाल्ने। फोहोर फाल्ने भाँडोमा हाल्ने वा साथमा लैजाने।', '(Etika umum) Jangan membuang sampah di jalan. Buang ke tempat sampah atau bawa pulang.')
          },
          {
            id: 'river', sources: ['osaka-city-dotonbori-safety'],
            text: T('（{安全|あんぜん}の{注意|ちゅうい}）{川|かわ}に{入|はい}ったり、{橋|はし}から{飛|と}び{込|こ}んだりしない。', '(Safety) Do not go into the river or jump off the bridges.', '（安全提示）不要下河，也不要从桥上跳下去。', '(안전 주의) 강에 들어가거나 다리에서 뛰어내리지 않는다.', '(Lưu ý an toàn) Không xuống sông hay nhảy từ trên cầu xuống.', '(सुरक्षा) खोलामा नपस्ने, पुलबाट हाम नफाल्ने।', '(Keselamatan) Jangan masuk ke sungai atau melompat dari jembatan.')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '実在の看板・ネオンサイン・立体看板、店名、企業ロゴ、キャラクター（商標・著作権）。看板は文字のない架空のデザインにする（例外：戎橋のグリコサイン 1 枚。公開版で使う承諾は依頼者が確認、2027-01-01）',
            '実在の劇場の名前・外観をそのまま写したモデル',
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '川への飛び込み・道をふさいで撮影するなど、危ない行動や迷惑な行動を楽しい演出として見せること',
            '公式サイトの画像・文章の転載'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：会話（「〜をください」「どこですか」、列に並ぶ表現）と語彙の難易度',
            '各言語の話者：6 言語の訳（とくにネパール語・「食い倒れ」の訳し方）',
            '大阪市の道頓堀川の資料（PDF）は本文を読み取れなかったため使っていない',
            '「道頓堀」の名付け親（松平忠明とする説明）は公式ページで主語を確認できなかったため書いていない',
            'マナーの「列」「ゴミ」は公式の決まりを確認できていないため、一般的なマナーとして表示。「川」は大阪市の呼びかけ（osaka-city-dotonbori-safety、2026-12-11 確認）を出典にした安全の注意。法令の禁止ではないので「禁止」とは書かない',
            'とんぼりリバーウォークの完成年は大阪市（2004年12月）と商店会の年表（2005年）で食い違うため、教材から年を外した（2026-12-11）',
            '開削を始めた人の名前（2026-12-13、C2-TOURISM-SOURCES-005）：「安井道頓」は商店会「道頓堀について」・大阪観光局・観光庁 多言語解説文・コトバンクの各事典の見出し。「成安道頓」は商店会の年表。日本大百科全書は「成安道頓が正しいとする説が有力」、日本人名大辞典+Plus は「一説に姓が成安とも」で、確定した定説と言える出典は確認できなかった（大阪市中央区の PDF に「定説化」とあるのは検索結果の要約だけで本文未確認）。教材は通称の「安井道頓」を使い、解説 origin とクイズ dt-q3 の解説に「名前には別の説もあります」と加えた。成安の読みは出典に記載がないため教材に書かない。表記の最終判断は人のレビューで行う',
            '工事を引き継いだ人は、「道頓堀について」は従弟の道卜、年表は松平忠明が継続を指示と書く。教材は「道頓堀について」にそろえて道卜とした',
            '大阪市の 2 ページ（osaka-city-*）は 2026-12-13 に題名と記載内容を照合した',
            '「粉もん」という言葉、川の長さは公的な出典で確認できなかったため使っていない',
            'たこ焼きの店・劇場の前は 3D 上の例（実在の店・劇場ではない）'
          ]
        }
      },

      // ===================== 富士山周辺 =====================
      {
        id: 'mt-fuji', category: 'famous', icon: '🗻', jlpt: 'N5', difficulty: 2, status: 'draft',
        title: '{富士山|ふじさん}',
        subtitle: M('Mount Fuji area', '富士山周边', '후지산 주변', 'Khu vực núi Phú Sĩ', 'फुजी हिमाल क्षेत्र', 'Kawasan Gunung Fuji'),
        area: T('{山梨県|やまなしけん}・{静岡県|しずおかけん}', 'Yamanashi and Shizuoka Prefectures', '山梨县、静冈县', '야마나시현·시즈오카현', 'Tỉnh Yamanashi và tỉnh Shizuoka', 'यामानासी र सिजुओका प्रिफेक्चर', 'Prefektur Yamanashi dan Shizuoka'),
        summary: T(
          '{富士山|ふじさん}は{日本|にほん}でいちばん{高|たか}い{山|やま}です。{昔|むかし}から{神様|かみさま}がいる{山|やま}として{信仰|しんこう}され、たくさんの{絵|え}にもえがかれました。2013{年|ねん}に{世界文化遺産|せかいぶんかいさん}になりました。',
          'Mount Fuji is the highest mountain in Japan. Since long ago it has been revered as a mountain where a god lives, and it has been painted in many pictures. In 2013 it became a World Cultural Heritage site.',
          '富士山是日本最高的山。自古以来被视为神灵居住的山而受到崇敬，也出现在许多绘画中。2013年成为世界文化遗产。',
          '후지산은 일본에서 가장 높은 산입니다. 옛날부터 신이 사는 산으로 소중히 여겨졌고, 많은 그림에도 그려졌습니다. 2013년에 세계문화유산이 되었습니다.',
          'Núi Phú Sĩ là ngọn núi cao nhất Nhật Bản. Từ xưa, núi được tôn kính như nơi thần linh ngự và được vẽ trong rất nhiều bức tranh. Năm 2013, núi trở thành Di sản văn hóa thế giới.',
          'फुजी हिमाल जापानको सबैभन्दा अग्लो पहाड हो। पुरानो समयदेखि देवता बस्ने पहाडको रूपमा पूजिँदै आएको छ र धेरै चित्रमा पनि कोरिएको छ। सन् २०१३ मा यो विश्व सांस्कृतिक सम्पदा बन्यो।',
          'Gunung Fuji adalah gunung tertinggi di Jepang. Sejak dulu gunung ini dihormati sebagai tempat bersemayam dewa, dan dilukis dalam banyak gambar. Pada tahun 2013 gunung ini menjadi Warisan Budaya Dunia.'
        ),

        checkpoints: [
          {
            id: 'info-center', name: '{案内所|あんないじょ}',
            note: T('{天気|てんき}や{道|みち}を{聞|き}くことができる{場所|ばしょ}です。', 'A place where you can ask about the weather and the way.', '可以询问天气和路线的地方。', '날씨나 길을 물어볼 수 있는 곳입니다.', 'Nơi có thể hỏi về thời tiết và đường đi.', 'मौसम र बाटोबारे सोध्न सकिने ठाउँ।', 'Tempat untuk bertanya tentang cuaca dan jalan.'),
            sources: []
          },
          {
            id: 'lakeside', name: '{河口湖|かわぐちこ}のほとり',
            note: T('{河口湖|かわぐちこ}は、{世界遺産|せかいいさん}「{富士山|ふじさん}」にふくまれる{湖|みずうみ}の1つです。', 'Lake Kawaguchi is one of the lakes included in the "Mount Fuji" World Heritage site.', '河口湖是世界遗产"富士山"所包含的湖泊之一。', '가와구치호는 세계유산 "후지산"에 포함된 호수 중 하나입니다.', 'Hồ Kawaguchi là một trong những hồ thuộc Di sản thế giới "Núi Phú Sĩ".', 'कावागुची ताल विश्व सम्पदा "फुजी हिमाल" मा समावेश तालहरूमध्ये एक हो।', 'Danau Kawaguchi adalah salah satu danau yang termasuk dalam Warisan Dunia "Gunung Fuji".'),
            sources: ['shizuoka-fuji-assets']
          },
          {
            id: 'sengen-jinja', name: '{浅間神社|せんげんじんじゃ}',
            note: T('{富士山|ふじさん}の{噴火|ふんか}をしずめるために、ふもとに{建|た}てられた{神社|じんじゃ}です。', 'A shrine built at the foot of the mountain to calm Mount Fuji\'s eruptions.', '为了平息富士山的喷发而在山脚下建造的神社。', '후지산의 분화를 잠재우기 위해 산기슭에 세워진 신사입니다.', 'Đền được xây ở chân núi để làm dịu các đợt phun trào của núi Phú Sĩ.', 'फुजी हिमालको ज्वालामुखी विस्फोट शान्त पार्न फेदीमा बनाइएको मन्दिर।', 'Kuil yang dibangun di kaki gunung untuk meredakan letusan Gunung Fuji.'),
            sources: ['yamanashi-fuji-whs', 'shizuoka-fuji-whs']
          },
          {
            id: 'gogome', name: '{五合目|ごごうめ}',
            note: T('{山|やま}のふもとと{上|うえ}では、{天気|てんき}や{気温|きおん}が{大|おお}きくちがい、{急|きゅう}に{変|か}わることもよくあります。', 'The weather and temperature differ greatly between the foot and the top of the mountain, and they often change suddenly.', '山脚和山顶的天气、气温差别很大，而且经常突然变化。', '산기슭과 산 위는 날씨와 기온이 크게 다르고, 갑자기 바뀌는 일도 많습니다.', 'Thời tiết và nhiệt độ ở chân núi và trên đỉnh rất khác nhau, và thường thay đổi đột ngột.', 'पहाडको फेदी र माथि मौसम र तापक्रम धेरै फरक हुन्छ, र प्रायः अचानक बदलिन्छ।', 'Cuaca dan suhu di kaki dan puncak gunung sangat berbeda, dan sering berubah tiba-tiba.'),
            sources: ['fujisan-climb-know']
          }
        ],

        culture: [
          {
            id: 'highest', title: '{日本|にほん}でいちばん{高|たか}い{山|やま}',
            text: T(
              '{富士山|ふじさん}の{高|たか}さは3,776メートルで、{日本|にほん}でいちばん{高|たか}い{山|やま}です。{山梨県|やまなしけん}と{静岡県|しずおかけん}の{間|あいだ}にあります。',
              'Mount Fuji is 3,776 meters high, the highest mountain in Japan. It stands between Yamanashi and Shizuoka Prefectures.',
              '富士山高3776米，是日本最高的山，位于山梨县和静冈县之间。',
              '후지산의 높이는 3,776m로 일본에서 가장 높은 산입니다. 야마나시현과 시즈오카현 사이에 있습니다.',
              'Núi Phú Sĩ cao 3.776 mét, là ngọn núi cao nhất Nhật Bản. Núi nằm giữa tỉnh Yamanashi và tỉnh Shizuoka.',
              'फुजी हिमालको उचाइ ३,७७६ मिटर हो र यो जापानको सबैभन्दा अग्लो पहाड हो। यो यामानासी र सिजुओका प्रिफेक्चरको बीचमा छ।',
              'Tinggi Gunung Fuji 3.776 meter, gunung tertinggi di Jepang. Gunung ini terletak di antara Prefektur Yamanashi dan Shizuoka.'
            ),
            sources: ['yamanashi-fuji-whs', 'fujisan-climb-know', 'shizuoka-fuji-assets', 'gsi-mountains']
          },
          {
            id: 'heritage', title: '{世界文化遺産|せかいぶんかいさん}「{富士山|ふじさん}」',
            text: T(
              '2013{年|ねん}6{月|がつ}、「{富士山|ふじさん}－{信仰|しんこう}の{対象|たいしょう}と{芸術|げいじゅつ}の{源泉|げんせん}」という{名前|なまえ}で{世界文化遺産|せかいぶんかいさん}になりました。{山|やま}だけでなく、{浅間神社|せんげんじんじゃ}や{河口湖|かわぐちこ}・{山中湖|やまなかこ}・{忍野八海|おしのはっかい}・{三保松原|みほのまつばら}などもふくまれています。',
              'In June 2013, it became a World Cultural Heritage site under the name "Fujisan, sacred place and source of artistic inspiration." Not only the mountain itself but also Sengen shrines, Lake Kawaguchi, Lake Yamanaka, Oshino Hakkai and Miho no Matsubara are included.',
              '2013年6月，以"富士山——信仰的对象与艺术的源泉"之名成为世界文化遗产。不仅是山本身，浅间神社、河口湖、山中湖、忍野八海、三保松原等也包括在内。',
              '2013년 6월, "후지산 - 신앙의 대상이자 예술의 원천"이라는 이름으로 세계문화유산이 되었습니다. 산뿐만 아니라 센겐 신사, 가와구치호, 야마나카호, 오시노핫카이, 미호노마쓰바라 등도 포함되어 있습니다.',
              'Tháng 6 năm 2013, núi trở thành Di sản văn hóa thế giới với tên "Núi Phú Sĩ - nơi linh thiêng và nguồn cảm hứng nghệ thuật". Không chỉ ngọn núi mà cả các đền Sengen, hồ Kawaguchi, hồ Yamanaka, Oshino Hakkai và Miho no Matsubara cũng được bao gồm.',
              'सन् २०१३ जुनमा "फुजी हिमाल - आस्थाको केन्द्र र कलाको स्रोत" नामबाट यो विश्व सांस्कृतिक सम्पदा बन्यो। पहाड मात्र होइन, सेन्गेन मन्दिरहरू, कावागुची ताल, यामानाका ताल, ओसिनो हाक्काई र मिहो नो मात्सुबारा पनि समावेश छन्।',
              'Pada Juni 2013, gunung ini menjadi Warisan Budaya Dunia dengan nama "Gunung Fuji, tempat suci dan sumber inspirasi seni". Bukan hanya gunungnya, tetapi juga kuil-kuil Sengen, Danau Kawaguchi, Danau Yamanaka, Oshino Hakkai dan Miho no Matsubara termasuk di dalamnya.'
            ),
            sources: ['yamanashi-fuji-whs', 'shizuoka-fuji-whs', 'shizuoka-fuji-assets', 'bunka-whs']
          },
          {
            id: 'faith', title: '{神様|かみさま}がいる{山|やま}',
            text: T(
              '{昔|むかし}の{人|ひと}は、{何度|なんど}も{噴火|ふんか}する{富士山|ふじさん}を、{神様|かみさま}がいる{山|やま}としておそれました。{噴火|ふんか}をしずめるために、ふもとに{浅間神社|せんげんじんじゃ}を{建|た}てました。{富士山本宮浅間大社|ふじさんほんぐうせんげんたいしゃ}は、{浅間神社|せんげんじんじゃ}の{総本宮|そうほんぐう}です。',
              'People long ago feared Mount Fuji, which erupted many times, as a mountain where a god lived. To calm the eruptions, they built Sengen shrines at its foot. Fujisan Hongu Sengen Taisha is the head shrine of all Sengen shrines.',
              '古时候的人们把多次喷发的富士山视为神灵居住的山而心怀敬畏。为了平息喷发，人们在山脚下建造了浅间神社。富士山本宫浅间大社是浅间神社的总本宫。',
              '옛사람들은 여러 번 분화한 후지산을 신이 사는 산으로 여기며 두려워했습니다. 분화를 잠재우기 위해 산기슭에 센겐 신사를 세웠습니다. 후지산 혼구 센겐타이샤는 센겐 신사의 총본궁입니다.',
              'Người xưa kính sợ núi Phú Sĩ, ngọn núi đã phun trào nhiều lần, như nơi thần linh ngự. Để làm dịu các đợt phun trào, họ xây các đền Sengen ở chân núi. Fujisan Hongu Sengen Taisha là đền chính của tất cả các đền Sengen.',
              'पुराना मानिसहरू धेरै पटक विस्फोट भएको फुजी हिमाललाई देवता बस्ने पहाड मानेर डराउँथे। विस्फोट शान्त पार्न उनीहरूले फेदीमा सेन्गेन मन्दिरहरू बनाए। फुजीसान होन्गु सेन्गेन ताइसा सबै सेन्गेन मन्दिरहरूको मुख्य मन्दिर हो।',
              'Orang zaman dulu menghormati sekaligus takut pada Gunung Fuji, yang berkali-kali meletus, sebagai gunung tempat dewa bersemayam. Untuk meredakan letusan, mereka membangun kuil Sengen di kakinya. Fujisan Hongu Sengen Taisha adalah kuil pusat dari semua kuil Sengen.'
            ),
            sources: ['yamanashi-fuji-whs', 'shizuoka-fuji-whs', 'shizuoka-fuji-assets']
          },
          {
            id: 'art', title: '{絵|え}になった{富士山|ふじさん}',
            text: T(
              '{富士山|ふじさん}は、{昔|むかし}から{歌|うた}や{絵|え}、{小説|しょうせつ}などにたくさんえがかれてきました。{葛飾北斎|かつしかほくさい}は「{冨嶽三十六景|ふがくさんじゅうろっけい}」で、{歌川広重|うたがわひろしげ}も、いろいろな{場所|ばしょ}から{見|み}た{富士山|ふじさん}をえがきました。',
              'Mount Fuji has long appeared in many poems, paintings and novels. Katsushika Hokusai in "Thirty-six Views of Mount Fuji," and also Utagawa Hiroshige, painted Mount Fuji as seen from many different places.',
              '富士山自古以来多次出现在诗歌、绘画和小说中。葛饰北斋在《富岳三十六景》中，歌川广重也从各个地方描绘了富士山。',
              '후지산은 옛날부터 시와 그림, 소설 등에 많이 그려져 왔습니다. 가쓰시카 호쿠사이는 "후가쿠 36경"에서, 우타가와 히로시게도 여러 장소에서 본 후지산을 그렸습니다.',
              'Từ xưa, núi Phú Sĩ đã xuất hiện trong rất nhiều bài thơ, bức tranh và tiểu thuyết. Katsushika Hokusai trong "Ba mươi sáu cảnh núi Phú Sĩ", và cả Utagawa Hiroshige, đã vẽ núi Phú Sĩ nhìn từ nhiều nơi khác nhau.',
              'फुजी हिमाल पुरानो समयदेखि धेरै कविता, चित्र र उपन्यासमा देखिँदै आएको छ। कात्सुसिका होकुसाइले "फुजीका छत्तीस दृश्य" मा, र उतागावा हिरोसिगेले पनि विभिन्न ठाउँबाट देखिने फुजी हिमालका चित्र बनाए।',
              'Sejak dulu Gunung Fuji banyak muncul dalam puisi, lukisan dan novel. Katsushika Hokusai dalam "Tiga Puluh Enam Pemandangan Gunung Fuji", dan juga Utagawa Hiroshige, melukis Gunung Fuji yang dilihat dari berbagai tempat.'
            ),
            sources: ['yamanashi-fuji-whs', 'shizuoka-fuji-whs']
          },
          {
            id: 'weather', title: '{山|やま}の{天気|てんき}と{安全|あんぜん}',
            text: T(
              '{富士山|ふじさん}の{上|うえ}は、{夏|なつ}でも{冬|ふゆ}のように{寒|さむ}くなります。ふもとと{山|やま}の{上|うえ}では{天気|てんき}が{大|おお}きくちがい、{急|きゅう}に{変|か}わることもよくあります。{登山|とざん}ができるのは{夏|なつ}の{決|き}まった{期間|きかん}だけで、{登山靴|とざんぐつ}・{雨具|あまぐ}・{防寒着|ぼうかんぎ}が{必要|ひつよう}です。',
              'At the top of Mount Fuji it gets as cold as winter even in summer. The weather at the foot and at the top is very different and often changes suddenly. Climbing is allowed only during a set period in summer, and you need mountain boots, rainwear and warm clothes.',
              '富士山山顶即使在夏天也会像冬天一样冷。山脚和山顶的天气差别很大，而且经常突然变化。只有夏季的规定期间才能登山，需要登山鞋、雨具和防寒服。',
              '후지산 위는 여름에도 겨울처럼 추워집니다. 산기슭과 산 위는 날씨가 크게 다르고 갑자기 바뀌는 일도 많습니다. 등산은 여름의 정해진 기간에만 할 수 있고, 등산화·비옷·방한복이 필요합니다.',
              'Trên đỉnh núi Phú Sĩ, ngay cả mùa hè cũng lạnh như mùa đông. Thời tiết ở chân núi và trên đỉnh rất khác nhau và thường thay đổi đột ngột. Chỉ được leo núi trong một khoảng thời gian nhất định vào mùa hè, và cần giày leo núi, áo mưa, áo ấm.',
              'फुजी हिमालको माथि गर्मीमा पनि जाडोजस्तै चिसो हुन्छ। फेदी र माथिको मौसम धेरै फरक हुन्छ र प्रायः अचानक बदलिन्छ। गर्मीको तोकिएको समयमा मात्र चढ्न पाइन्छ, र हिमाल चढ्ने जुत्ता, बर्सादी र न्यानो लुगा चाहिन्छ।',
              'Di puncak Gunung Fuji, bahkan di musim panas suhunya bisa sedingin musim dingin. Cuaca di kaki dan puncak gunung sangat berbeda dan sering berubah tiba-tiba. Pendakian hanya boleh pada periode tertentu di musim panas, dan Anda memerlukan sepatu gunung, jas hujan dan pakaian hangat.'
            ),
            sources: ['fujisan-climb-know', 'yamanashi-tozan-r8']
          }
        ],

        vocab: [
          { id: 'yama', jp: '{山|やま}', jlpt: 'N5', meaning: M('mountain', '山', '산', 'núi', 'पहाड', 'gunung') },
          { id: 'mizuumi', jp: '{湖|みずうみ}', jlpt: 'N4', meaning: M('lake', '湖', '호수', 'hồ', 'ताल', 'danau') },
          { id: 'takai', jp: '{高|たか}い', jlpt: 'N5', meaning: M('high, tall; expensive', '高；贵', '높다; 비싸다', 'cao; đắt', 'अग्लो; महँगो', 'tinggi; mahal') },
          { id: 'tenki', jp: '{天気|てんき}', jlpt: 'N5', meaning: M('weather', '天气', '날씨', 'thời tiết', 'मौसम', 'cuaca') },
          { id: 'samui', jp: '{寒|さむ}い', jlpt: 'N5', meaning: M('cold (weather)', '冷（天气）', '춥다', 'lạnh (thời tiết)', 'जाडो (मौसम)', 'dingin (cuaca)') },
          { id: 'hare', jp: '{晴|は}れ', jlpt: 'N5', meaning: M('sunny weather', '晴天', '맑음', 'trời nắng', 'घमाइलो मौसम', 'cerah') },
          { id: 'kumori', jp: '{曇|くも}り', jlpt: 'N5', meaning: M('cloudy weather', '阴天', '흐림', 'trời nhiều mây', 'बादल लागेको मौसम', 'berawan') },
          { id: 'kumo', jp: '{雲|くも}', jlpt: 'N4', meaning: M('cloud', '云', '구름', 'mây', 'बादल', 'awan') },
          { id: 'mieru', jp: '{見|み}える', jlpt: 'N4', meaning: M('can be seen, to be visible', '看得见', '보이다', 'nhìn thấy được', 'देखिनु', 'terlihat') },
          { id: 'e', jp: '{絵|え}', jlpt: 'N5', meaning: M('picture, painting', '画', '그림', 'bức tranh', 'चित्र', 'lukisan, gambar') },
          { id: 'funka', jp: '{噴火|ふんか}', jlpt: '-', meaning: M('volcanic eruption', '火山喷发', '분화', 'phun trào núi lửa', 'ज्वालामुखी विस्फोट', 'letusan gunung berapi') },
          { id: 'tozan', jp: '{登山|とざん}', jlpt: '-', meaning: M('mountain climbing', '登山', '등산', 'leo núi', 'हिमाल चढाइ', 'pendakian gunung') },
          { id: 'amagu', jp: '{雨具|あまぐ}', jlpt: '-', meaning: M('rainwear', '雨具', '우비(비옷)', 'đồ đi mưa', 'बर्सादी (पानीबाट जोगिने लुगा)', 'perlengkapan hujan') },
          { id: 'chojo', jp: '{頂上|ちょうじょう}', jlpt: '-', meaning: M('summit, top of a mountain', '山顶', '정상', 'đỉnh núi', 'चुचुरो', 'puncak gunung') }
        ],

        conversations: [
          {
            id: 'fuji-weather', place: 'mt-fuji', checkpoint: 'info-center', icon: '🌤️',
            title: '{天気|てんき}を{聞|き}く',
            subtitle: M('Asking about the weather', '询问天气', '날씨 물어보기', 'Hỏi thời tiết', 'मौसम सोध्ने', 'Menanyakan cuaca'),
            partner: '{案内所|あんないじょ}の{人|ひと}',
            steps: [
              {
                situation: '{五合目|ごごうめ}まで{行|い}きたいです。{天気|てんき}を{聞|き}きます。',
                choices: [
                  { text: 'すみません、{今日|きょう}の{五合目|ごごうめ}の{天気|てんき}はどうですか。', ok: true, hint: '「〜はどうですか」で{様子|ようす}を{聞|き}きます。' },
                  { text: '{五合目|ごごうめ}はいくらですか。', hint: '「いくら」は{値段|ねだん}を{聞|き}く{言葉|ことば}です。' },
                  { text: '{天気|てんき}です。', hint: '{質問|しつもん}の{形|かたち}にしましょう。' }
                ]
              },
              {
                line: '{今|いま}は{晴|は}れていますが、{午後|ごご}から{曇|くも}りになりますよ。{上|うえ}はとても{寒|さむ}いです。', en: 'It is sunny now, but it will be cloudy from the afternoon. It is very cold up there.',
                zh: '现在是晴天，不过下午开始会转阴。上面非常冷。', ko: '지금은 맑지만 오후부터 흐려져요. 위쪽은 아주 추워요.', vi: 'Bây giờ trời nắng, nhưng từ chiều sẽ nhiều mây. Trên đó rất lạnh.',
                ne: 'अहिले घमाइलो छ, तर दिउँसोदेखि बादल लाग्छ। माथि धेरै जाडो हुन्छ।', id: 'Sekarang cerah, tetapi mulai siang akan berawan. Di atas sangat dingin.',
                choices: [
                  { text: 'わかりました。{暖|あたた}かい{服|ふく}を{持|も}って{行|い}きます。', ok: true },
                  { text: 'じゃあ、Tシャツだけで{行|い}きます。', hint: '「{寒|さむ}い」と{言|い}われました。{暖|あたた}かい{服|ふく}を{持|も}って{行|い}きましょう。' },
                  { text: '{午後|ごご}も{晴|は}れですね。', hint: '「{午後|ごご}から{曇|くも}り」と{言|い}っていました。' }
                ]
              }
            ]
          },
          {
            id: 'fuji-view', place: 'mt-fuji', checkpoint: 'lakeside', icon: '📷',
            title: '{富士山|ふじさん}は{見|み}えますか',
            subtitle: M('Can we see Mount Fuji?', '看得见富士山吗？', '후지산이 보여요?', 'Có nhìn thấy núi Phú Sĩ không?', 'फुजी हिमाल देखिन्छ?', 'Apakah Gunung Fuji terlihat?'),
            partner: '{近|ちか}くの{人|ひと}',
            steps: [
              {
                situation: '{湖|みずうみ}のほとりにいます。{雲|くも}が{多|おお}くて、{富士山|ふじさん}がよくわかりません。{近|ちか}くの{人|ひと}に{聞|き}きます。',
                choices: [
                  { text: 'すみません、{今日|きょう}は{富士山|ふじさん}が{見|み}えますか。', ok: true, hint: '「{見|み}えますか」で、{見|み}ることができるかを{聞|き}きます。' },
                  { text: '{富士山|ふじさん}を{見|み}ますか。', hint: '「{見|み}ますか」は、{相手|あいて}が{見|み}るつもりかを{聞|き}く{言葉|ことば}です。' },
                  { text: '{富士山|ふじさん}に{登|のぼ}りましたか。', hint: '{今|いま}、{見|み}えるかどうかを{聞|き}きましょう。' }
                ]
              },
              {
                line: '{朝|あさ}は{見|み}えましたが、{今|いま}は{雲|くも}で{見|み}えませんね。{雲|くも}が{動|うご}くと、また{見|み}えるかもしれませんよ。', en: 'We could see it this morning, but now it is hidden by clouds. When the clouds move, we may see it again.',
                zh: '早上还看得见，现在被云挡住了。云移开的话，也许又能看见了。', ko: '아침에는 보였는데 지금은 구름 때문에 안 보이네요. 구름이 움직이면 다시 보일지도 몰라요.', vi: 'Buổi sáng thì nhìn thấy, nhưng bây giờ bị mây che mất rồi. Khi mây trôi đi, có thể lại thấy đấy.',
                ne: 'बिहान देखिएको थियो, तर अहिले बादलले ढाकेको छ। बादल हटेपछि फेरि देखिन सक्छ।', id: 'Tadi pagi terlihat, tetapi sekarang tertutup awan. Kalau awannya bergerak, mungkin terlihat lagi.',
                choices: [
                  { text: 'そうですか。{少|すこ}し{待|ま}ってみます。', ok: true },
                  { text: 'じゃあ、{富士山|ふじさん}はありませんね。', hint: '{雲|くも}で{見|み}えないだけで、{富士山|ふじさん}はあります。' },
                  { text: '{雲|くも}を{動|うご}かしてください。', hint: '{雲|くも}は{人|ひと}が{動|うご}かせません。' }
                ]
              }
            ]
          },
          {
            id: 'fuji-season', place: 'mt-fuji', checkpoint: 'gogome', icon: '🥾',
            title: '{頂上|ちょうじょう}まで{登|のぼ}れますか',
            subtitle: M('Can I climb to the top?', '能爬到山顶吗？', '정상까지 올라갈 수 있어요?', 'Có leo lên đỉnh được không?', 'चुचुरोसम्म चढ्न सकिन्छ?', 'Bisakah saya mendaki sampai puncak?'),
            partner: '{係|かかり}の{人|ひと}',
            steps: [
              {
                situation: '{五合目|ごごうめ}にいます。ここから{頂上|ちょうじょう}まで{登|のぼ}れるか{聞|き}きます。',
                choices: [
                  { text: 'すみません、ここから{頂上|ちょうじょう}まで{登|のぼ}れますか。', ok: true, hint: '「{登|のぼ}れますか」で、できるかどうかを{聞|き}きます。' },
                  { text: '{頂上|ちょうじょう}まで{走|はし}ります。', hint: 'まず、{登|のぼ}れるかどうかを{聞|き}きましょう。' },
                  { text: '{頂上|ちょうじょう}です。', hint: '{質問|しつもん}の{形|かたち}にしましょう。' }
                ]
              },
              {
                line: '{登山|とざん}ができるのは、{夏|なつ}の{決|き}まった{期間|きかん}だけです。{今|いま}は{登|のぼ}れません。', en: 'Climbing is allowed only during a set period in summer. You cannot climb now.',
                zh: '只有夏天的规定期间才能登山。现在不能爬。', ko: '등산은 여름의 정해진 기간에만 할 수 있어요. 지금은 올라갈 수 없어요.', vi: 'Chỉ được leo núi trong khoảng thời gian nhất định vào mùa hè. Bây giờ không leo được.',
                ne: 'गर्मीको तोकिएको समयमा मात्र चढ्न पाइन्छ। अहिले चढ्न पाइँदैन।', id: 'Pendakian hanya boleh pada periode tertentu di musim panas. Sekarang tidak bisa mendaki.',
                choices: [
                  { text: 'わかりました。{期間|きかん}を{調|しら}べてから、また{来|き}ます。', ok: true },
                  { text: 'じゃあ、{一人|ひとり}でこっそり{登|のぼ}ります。', hint: '{期間|きかん}の{外|そと}の{登山|とざん}は{危|あぶ}ないです。ルールを{守|まも}りましょう。' },
                  { text: '{夏|なつ}は{寒|さむ}いですね。', hint: '{係|かかり}の{人|ひと}の{話|はなし}をよく{聞|き}いて{答|こた}えましょう。' }
                ]
              },
              {
                line: '{登|のぼ}るときは、{登山靴|とざんぐつ}と{雨具|あまぐ}と{暖|あたた}かい{服|ふく}を{持|も}って{来|き}てくださいね。', en: 'When you climb, please bring mountain boots, rainwear and warm clothes.',
                zh: '爬山的时候，请带上登山鞋、雨具和保暖的衣服。', ko: '올라갈 때는 등산화와 비옷과 따뜻한 옷을 가져오세요.', vi: 'Khi leo núi, hãy mang giày leo núi, đồ đi mưa và quần áo ấm nhé.',
                ne: 'चढ्दा हिमाल चढ्ने जुत्ता, बर्सादी र न्यानो लुगा लिएर आउनुहोला।', id: 'Kalau mendaki, bawalah sepatu gunung, jas hujan dan pakaian hangat, ya.',
                choices: [
                  { text: 'はい、{登山靴|とざんぐつ}と{雨具|あまぐ}と{暖|あたた}かい{服|ふく}ですね。', ok: true },
                  { text: 'サンダルでいいですか。', hint: '{登山靴|とざんぐつ}が{必要|ひつよう}です。' },
                  { text: '{傘|かさ}だけ{持|も}って{来|き}ます。', hint: '{雨具|あまぐ}と{暖|あたた}かい{服|ふく}も{必要|ひつよう}です。' }
                ]
              }
            ]
          }
        ],

        quiz: [
          {
            id: 'fj-q1', q: '「山」の{読|よ}み{方|かた}はどれですか。',
            choices: ['かわ', 'やま', 'うみ'], answer: 1,
            explain: T('「{山|やま}」と{読|よ}みます。「{富士山|ふじさん}」のように、{名前|なまえ}のあとでは「さん」と{読|よ}むこともあります。', 'It is read "yama" (mountain). After a name, as in "Fujisan," it can be read "san."', '读作"やま"（山）。在名字后面，如"富士山"，有时读作"さん"。', '"やま"(산)라고 읽습니다. "후지산"처럼 이름 뒤에서는 "さん"이라고 읽기도 합니다.', 'Đọc là "yama" (núi). Khi đứng sau tên riêng như "Fujisan" thì có thể đọc là "san".', '"यामा" (पहाड) भनेर पढिन्छ। "फुजीसान" जस्तै नामपछि "सान" पनि पढिन्छ।', 'Dibaca "yama" (gunung). Setelah nama, seperti "Fujisan", bisa dibaca "san".')
          },
          {
            id: 'fj-q2', q: '「湖」の{読|よ}み{方|かた}はどれですか。',
            choices: ['みなと', 'いずみ', 'みずうみ'], answer: 2,
            explain: T('「{湖|みずうみ}」と{読|よ}みます。「{河口湖|かわぐちこ}」のように、{名前|なまえ}のあとでは「こ」と{読|よ}みます。', 'It is read "mizuumi" (lake). After a name, as in "Kawaguchiko," it is read "ko."', '读作"みずうみ"（湖）。在名字后面，如"河口湖"，读作"こ"。', '"みずうみ"(호수)라고 읽습니다. "가와구치코"처럼 이름 뒤에서는 "こ"라고 읽습니다.', 'Đọc là "mizuumi" (hồ). Khi đứng sau tên riêng như "Kawaguchiko" thì đọc là "ko".', '"मिजुउमी" (ताल) भनेर पढिन्छ। "कावागुचीको" जस्तै नामपछि "को" भनेर पढिन्छ।', 'Dibaca "mizuumi" (danau). Setelah nama, seperti "Kawaguchiko", dibaca "ko".')
          },
          {
            id: 'fj-q3', q: '{富士山|ふじさん}の{高|たか}さはどれですか。',
            choices: ['3,776メートル', '2,776メートル', '4,776メートル'], answer: 0,
            explain: T('{富士山|ふじさん}は3,776メートルで、{日本|にほん}でいちばん{高|たか}い{山|やま}です。', 'Mount Fuji is 3,776 m high, the highest mountain in Japan.', '富士山高3776米，是日本最高的山。', '후지산은 3,776m로 일본에서 가장 높은 산입니다.', 'Núi Phú Sĩ cao 3.776 m, là ngọn núi cao nhất Nhật Bản.', 'फुजी हिमाल ३,७७६ मिटर अग्लो र जापानको सबैभन्दा अग्लो पहाड हो।', 'Gunung Fuji setinggi 3.776 m, gunung tertinggi di Jepang.')
          },
          {
            id: 'fj-q4', q: '{富士山|ふじさん}が{世界文化遺産|せかいぶんかいさん}になったのは{何年|なんねん}ですか。',
            choices: ['1993{年|ねん}', '1998{年|ねん}', '2013{年|ねん}'], answer: 2,
            explain: T('2013{年|ねん}6{月|がつ}です。1993{年|ねん}は{姫路城|ひめじじょう}、1998{年|ねん}は{古都奈良|ことなら}の{文化財|ぶんかざい}です。', 'June 2013. 1993 is Himeji Castle, and 1998 is the Historic Monuments of Ancient Nara.', '是2013年6月。1993年是姬路城，1998年是古都奈良的文化财。', '2013년 6월입니다. 1993년은 히메지성, 1998년은 고도 나라의 문화재입니다.', 'Tháng 6 năm 2013. Năm 1993 là lâu đài Himeji, năm 1998 là các di tích cố đô Nara.', 'सन् २०१३ जुन। १९९३ हिमेजी किल्ला र १९९८ पुरानो राजधानी नाराका सम्पदा हुन्।', 'Juni 2013. Tahun 1993 adalah Kastel Himeji, dan 1998 adalah Monumen Bersejarah Nara Kuno.')
          },
          {
            id: 'fj-q5', q: '{浅間神社|せんげんじんじゃ}は、{何|なん}のために{建|た}てられましたか。',
            choices: ['{噴火|ふんか}をしずめるため', '{鹿|しか}を{守|まも}るため', 'お{城|しろ}を{守|まも}るため'], answer: 0,
            explain: T('{昔|むかし}の{人|ひと}は{富士山|ふじさん}の{噴火|ふんか}をおそれ、しずめるためにふもとに{浅間神社|せんげんじんじゃ}を{建|た}てました。', 'People long ago feared Mount Fuji\'s eruptions and built Sengen shrines at its foot to calm them.', '古时候的人们害怕富士山喷发，为了平息喷发在山脚下建造了浅间神社。', '옛사람들은 후지산의 분화를 두려워해, 이를 잠재우려고 산기슭에 센겐 신사를 세웠습니다.', 'Người xưa sợ núi Phú Sĩ phun trào nên đã xây đền Sengen ở chân núi để làm dịu núi.', 'पुराना मानिसहरू फुजीको विस्फोटसँग डराउँथे र त्यसलाई शान्त पार्न फेदीमा सेन्गेन मन्दिर बनाए।', 'Orang zaman dulu takut pada letusan Gunung Fuji dan membangun kuil Sengen di kakinya untuk meredakannya.')
          },
          {
            id: 'fj-q6', q: '「{冨嶽三十六景|ふがくさんじゅうろっけい}」で{富士山|ふじさん}をえがいた{人|ひと}はだれですか。',
            choices: ['{安井道頓|やすいどうとん}', '{葛飾北斎|かつしかほくさい}', '{池田輝政|いけだてるまさ}'], answer: 1,
            explain: T('{葛飾北斎|かつしかほくさい}です。{歌川広重|うたがわひろしげ}も{富士山|ふじさん}をえがきました。', 'Katsushika Hokusai. Utagawa Hiroshige also painted Mount Fuji.', '是葛饰北斋。歌川广重也画过富士山。', '가쓰시카 호쿠사이입니다. 우타가와 히로시게도 후지산을 그렸습니다.', 'Là Katsushika Hokusai. Utagawa Hiroshige cũng đã vẽ núi Phú Sĩ.', 'कात्सुसिका होकुसाइ। उतागावा हिरोसिगेले पनि फुजी हिमालको चित्र बनाए।', 'Katsushika Hokusai. Utagawa Hiroshige juga melukis Gunung Fuji.')
          },
          {
            id: 'fj-q7', q: '{夏|なつ}の{富士山|ふじさん}の{上|うえ}は、どんな{気温|きおん}になりますか。',
            choices: ['{冬|ふゆ}のように{寒|さむ}くなる', 'とても{暑|あつ}くなる', 'ふもとと{同|おな}じ'], answer: 0,
            explain: T('{山|やま}の{上|うえ}は{夏|なつ}でも{冬|ふゆ}のように{寒|さむ}くなります。{暖|あたた}かい{服|ふく}が{必要|ひつよう}です。', 'Even in summer it gets as cold as winter at the top. You need warm clothes.', '山顶即使在夏天也会像冬天一样冷，需要保暖的衣服。', '산 위는 여름에도 겨울처럼 추워집니다. 따뜻한 옷이 필요합니다.', 'Trên đỉnh núi, ngay cả mùa hè cũng lạnh như mùa đông. Cần quần áo ấm.', 'माथि गर्मीमा पनि जाडोजस्तै चिसो हुन्छ। न्यानो लुगा चाहिन्छ।', 'Di puncak, bahkan musim panas bisa sedingin musim dingin. Perlu pakaian hangat.')
          },
          {
            id: 'fj-q8', q: '{富士山|ふじさん}に{登|のぼ}るとき、{必要|ひつよう}なものはどれですか。',
            choices: ['サンダルだけ', '{傘|かさ}だけ', '{登山靴|とざんぐつ}・{雨具|あまぐ}・{防寒着|ぼうかんぎ}'], answer: 2,
            explain: T('{登山靴|とざんぐつ}・{雨具|あまぐ}・{防寒着|ぼうかんぎ}は{必|かなら}ず{持|も}って{行|い}きます。', 'Mountain boots, rainwear and warm clothes are a must.', '登山鞋、雨具和防寒服一定要带。', '등산화, 비옷, 방한복은 반드시 가져가야 합니다.', 'Giày leo núi, đồ đi mưa và áo ấm là bắt buộc phải mang.', 'हिमाल चढ्ने जुत्ता, बर्सादी र न्यानो लुगा अनिवार्य रूपमा लैजानुपर्छ।', 'Sepatu gunung, jas hujan dan pakaian hangat wajib dibawa.')
          },
          {
            id: 'fj-q9', q: '「{富士山|ふじさん}が{見|み}えますか」は、{何|なに}を{聞|き}く{言葉|ことば}ですか。',
            choices: ['{見|み}たいかどうか', '{前|まえ}に{見|み}たかどうか', '{見|み}ることができるか'], answer: 2,
            explain: T('「{見|み}えますか」は、{見|み}ることができるかを{聞|き}きます。「{見|み}ますか」は{相手|あいて}が{見|み}るつもりかを{聞|き}きます。', '"Miemasu ka" asks whether something can be seen. "Mimasu ka" asks whether someone intends to look.', '"見えますか"是问能不能看见。"見ますか"是问对方要不要看。', '"見えますか"는 볼 수 있는지를 묻습니다. "見ますか"는 상대가 볼 생각인지를 묻습니다.', '"Miemasu ka" hỏi có nhìn thấy được không. "Mimasu ka" hỏi người kia có định xem không.', '"मिएमासु का" ले देखिन्छ कि देखिँदैन सोध्छ। "मिमासु का" ले अर्को व्यक्ति हेर्न चाहन्छ कि भनेर सोध्छ।', '"Miemasu ka" menanyakan apakah sesuatu bisa terlihat. "Mimasu ka" menanyakan apakah seseorang mau melihat.')
          },
          {
            id: 'fj-q10', q: '「曇り」の{読|よ}み{方|かた}はどれですか。',
            choices: ['くもり', 'はれ', 'あめ'], answer: 0,
            explain: T('「{曇|くも}り」と{読|よ}みます。{雲|くも}が{多|おお}い{天気|てんき}です。', 'It is read "kumori" (cloudy weather).', '读作"くもり"（阴天）。', '"くもり"(흐림)라고 읽습니다. 구름이 많은 날씨입니다.', 'Đọc là "kumori" (trời nhiều mây).', '"कुमोरी" (बादल लागेको मौसम) भनेर पढिन्छ।', 'Dibaca "kumori" (cuaca berawan).')
          }
        ],

        missions: [
          {
            id: 'fj-m1', order: 1, checkpoint: 'info-center', type: 'conversation', ref: 'fuji-weather',
            title: '{天気|てんき}を{聞|き}こう',
            goal: T('「〜はどうですか」を{使|つか}って{天気|てんき}を{聞|き}こう。', 'Ask about the weather using "... wa dou desu ka."', '用"〜はどうですか"询问天气。', '"~はどうですか"를 써서 날씨를 물어보세요.', 'Dùng "... wa dou desu ka" để hỏi thời tiết.', '"... वा दोउ देसु का" प्रयोग गरेर मौसम सोध्नुहोस्।', 'Tanyakan cuaca dengan "... wa dou desu ka".')
          },
          {
            id: 'fj-m2', order: 2, checkpoint: 'lakeside', type: 'conversation', ref: 'fuji-view',
            title: '{富士山|ふじさん}は{見|み}えるかな',
            goal: T('「{見|み}えますか」を{使|つか}って{聞|き}いてみよう。', 'Ask using "miemasu ka."', '用"見えますか"问一问。', '"見えますか"를 써서 물어보세요.', 'Hãy hỏi bằng "miemasu ka".', '"मिएमासु का" प्रयोग गरेर सोध्नुहोस्।', 'Bertanyalah dengan "miemasu ka".')
          },
          {
            id: 'fj-m3', order: 3, checkpoint: 'lakeside', type: 'culture', ref: 'art',
            title: '{絵|え}になった{富士山|ふじさん}',
            goal: T('{富士山|ふじさん}をえがいた{絵|え}の{話|はなし}を{読|よ}もう。', 'Read about paintings of Mount Fuji.', '阅读描绘富士山的绘画故事。', '후지산을 그린 그림 이야기를 읽어 보세요.', 'Đọc về những bức tranh vẽ núi Phú Sĩ.', 'फुजी हिमालका चित्रबारे पढ्नुहोस्।', 'Baca tentang lukisan Gunung Fuji.')
          },
          {
            id: 'fj-m4', order: 4, checkpoint: 'sengen-jinja', type: 'quiz', ref: 'fj-q5',
            title: '{浅間神社|せんげんじんじゃ}のなぞ',
            goal: T('{浅間神社|せんげんじんじゃ}が{建|た}てられた{理由|りゆう}を、クイズで{答|こた}えよう。', 'Answer in a quiz why the Sengen shrines were built.', '通过测验回答浅间神社建造的原因。', '센겐 신사가 세워진 이유를 퀴즈로 답해 보세요.', 'Trả lời qua câu đố lý do xây đền Sengen.', 'सेन्गेन मन्दिर किन बनाइयो, क्विजमा जवाफ दिनुहोस्।', 'Jawab lewat kuis alasan kuil Sengen dibangun.')
          },
          {
            id: 'fj-m5', order: 5, checkpoint: 'gogome', type: 'visit', ref: '',
            title: '{五合目|ごごうめ}に{行|い}こう',
            goal: T('{五合目|ごごうめ}まで{行|い}こう。', 'Go to the Fifth Station.', '去五合目吧。', '5합목까지 가 보세요.', 'Hãy đến trạm số 5 (Gogome).', 'पाँचौँ स्टेसन (गोगोमे) सम्म जानुहोस्।', 'Pergilah ke Pos Kelima (Gogome).')
          },
          {
            id: 'fj-m6', order: 6, checkpoint: 'gogome', type: 'conversation', ref: 'fuji-season',
            title: '{登山|とざん}のルールを{聞|き}こう',
            goal: T('{頂上|ちょうじょう}まで{登|のぼ}れるか{聞|き}いて、ルールを{知|し}ろう。', 'Ask whether you can climb to the top, and learn the rules.', '询问能否爬到山顶，了解规则。', '정상까지 올라갈 수 있는지 묻고 규칙을 알아보세요.', 'Hỏi xem có leo lên đỉnh được không và tìm hiểu quy định.', 'चुचुरोसम्म चढ्न सकिन्छ कि सोधेर नियम थाहा पाउनुहोस्।', 'Tanyakan apakah bisa mendaki sampai puncak, dan pelajari aturannya.')
          }
        ],

        manners: [
          {
            id: 'season', sources: ['fujisan-climb-know', 'yamanashi-tozan-r8'],
            text: T('{登山|とざん}は{夏|なつ}の{決|き}められた{期間|きかん}だけ。{日程|にってい}やルールは{毎年|まいとし}{変|か}わるので、{公式|こうしき}の{情報|じょうほう}で{確|たし}かめる。', 'Climbing is allowed only during a set period in summer. Dates and rules change every year, so check official information.', '只有夏季的规定期间可以登山。日程和规则每年都会变化，请查看官方信息。', '등산은 여름의 정해진 기간에만. 일정과 규칙은 해마다 바뀌므로 공식 정보로 확인한다.', 'Chỉ leo núi trong thời gian quy định vào mùa hè. Lịch và quy định thay đổi hằng năm, hãy kiểm tra thông tin chính thức.', 'गर्मीको तोकिएको समयमा मात्र चढ्ने। मिति र नियम हरेक वर्ष बदलिने भएकाले आधिकारिक जानकारी हेर्ने।', 'Pendakian hanya pada periode tertentu di musim panas. Jadwal dan aturan berubah setiap tahun, jadi periksa informasi resmi.')
          },
          {
            id: 'gear', sources: ['fujisan-climb-know'],
            text: T('{登山靴|とざんぐつ}・{雨具|あまぐ}・{防寒着|ぼうかんぎ}を{必|かなら}ず{持|も}っていく。', 'Always bring mountain boots, rainwear and warm clothes.', '一定要带登山鞋、雨具和防寒服。', '등산화, 비옷, 방한복을 반드시 가져간다.', 'Luôn mang theo giày leo núi, đồ đi mưa và áo ấm.', 'हिमाल चढ्ने जुत्ता, बर्सादी र न्यानो लुगा अनिवार्य रूपमा लैजाने।', 'Selalu bawa sepatu gunung, jas hujan dan pakaian hangat.')
          },
          {
            id: 'altitude', sources: ['yamanashi-tozan-r8'],
            text: T('{高|たか}い{所|ところ}では、{頭|あたま}が{痛|いた}くなったり{気分|きぶん}が{悪|わる}くなったりする（{高山病|こうざんびょう}）ことがある。', 'At high altitude you may get a headache or feel sick (altitude sickness).', '在高处可能会头痛或感到不舒服（高原反应）。', '높은 곳에서는 머리가 아프거나 속이 안 좋아질 수 있다(고산병).', 'Ở trên cao có thể bị đau đầu hoặc buồn nôn (say độ cao).', 'उच्च ठाउँमा टाउको दुख्ने वा वाकवाकी लाग्ने (लेक लाग्ने) हुन सक्छ।', 'Di tempat tinggi, Anda bisa sakit kepala atau mual (penyakit ketinggian).')
          },
          {
            id: 'weather-check', sources: ['fujisan-climb-know'],
            text: T('{山|やま}の{天気|てんき}は{急|きゅう}に{変|か}わる。{出|で}かける{前|まえ}に{天気|てんき}を{確|たし}かめる。', 'Mountain weather changes suddenly. Check the weather before you go.', '山上的天气变化很快。出发前要确认天气。', '산의 날씨는 갑자기 바뀐다. 나가기 전에 날씨를 확인한다.', 'Thời tiết trên núi thay đổi đột ngột. Kiểm tra thời tiết trước khi đi.', 'पहाडको मौसम अचानक बदलिन्छ। निस्कनुअघि मौसम हेर्ने।', 'Cuaca gunung berubah tiba-tiba. Periksa cuaca sebelum berangkat.')
          }
        ],

        assets: {
          policy: '3D モデル・テクスチャ・音声はオリジナル制作、またはライセンス（商用利用・改変・帰属表示の条件）を確認した素材だけを使う。',
          avoid: [
            '美術館・博物館などが公開している浮世絵の画像の転載（画像の利用条件を確認していない）',
            '実在の山小屋・店・バス会社の名前やロゴ、山梨県・静岡県の公式ロゴ・マスコット',
            '他人が撮影した写真や動画をもとにした 3D スキャン・トレース',
            '登山期間外の登山、軽装での登山、夜通しの無理な登山などを楽しい演出として見せること',
            '公式サイトの画像・文章の転載'
          ]
        },

        review: {
          status: '要レビュー',
          needs: [
            '日本語教師：会話（「〜はどうですか」「見えますか／見ますか」「登れますか」）と語彙の難易度。「登れますか」（可能形）は N4',
            '各言語の話者：6 言語の訳（とくにネパール語）と世界遺産の名前の各言語の正式な訳',
            '登山の期間・通行料・人数制限は年度ごとに変わるため、教材には日付・金額を書いていない（令和8年度の情報は sources の note にだけ記録）',
            '富士山本宮浅間大社の公式サイトは 2026-12-10・12-11・12-13 とも接続できなかった（接続拒否）。静岡県「しずおか文化財ナビ 富士山（富士山本宮浅間大社）」（2026-12-13 照合）で、約1,300社の浅間神社の総本宮、社殿（浅間造り）は1604年造営開始・1606年完成を確認。祭神は書いていない。2026-12-13（C2-TOURISM-SOURCES-005）の再確認でも公式サイトは接続拒否で、神社自身の表記は未確認。静岡県「しずおか文化財ナビ 富士山本宮浅間神社本殿」「同 富士山本宮浅間大社社殿 弊殿、拝殿、樓門、透塀二棟」は「主祭神は木花開耶姫命」と書く。文化遺産オンライン（文化庁）は浅間大神を遥拝し噴火を鎮めるために創建と書く。相殿神は公的なページで確認できなかった',
            '地点「浅間神社」（sengen-jinja）は特定の神社ではなく、富士山のふもとの浅間神社一般として扱う（説明は山梨県・静岡県の世界遺産ページの「噴火を鎮めるため麓に浅間神社を建立」だけを使う）。3D の参道（杉並木）は北口本宮冨士浅間神社に近いが、特定の神社の名前・祭神・建物は書かない。特定の神社にするかは人が決める',
            '参考（教材では未使用）：北口本宮冨士浅間神社の公式「由緒」「祭神」（2026-12-13 照合）で、祭神は浅間大神（木花開耶姫命・彦火瓊瓊杵尊・大山祇神）と日本武尊、延暦7年（788）に現在地へ社殿。大鳥居の木造・高さは公式サイトに記載なし',
            '河口湖の湖面標高は富士河口湖町「データで見る富士河口湖町」で 830.5m（2026-12-13 照合）。教材には標高を書いていない',
            '標高 3,776m は山梨県・富士登山オフィシャルサイトと国土地理院「日本の主な山岳標高」（2026年3月31日版、gsi-mountains）で確認',
            '案内所・五合目の位置や見た目は 3D 上の例（どの登山口の五合目かは決めていない）'
          ]
        }
      }
    ]
  });
})();
