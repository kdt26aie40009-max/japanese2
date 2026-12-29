# It’s Japanese culture!!

**Learn Japanese through 904 questions, explore Japanese culture and take Shibakoshi on six 3D walks.**
**10レベル・96ステージ・904問・7言語対応**。日本語を練習して、相棒のしばこしと日本各地を旅しましょう。

## 翻訳・カメラ

ホーム上部の大きな「カメラ翻訳」ボタンから、日本語を入力するか、カメラ・画像（PNG、JPEG、WebP）・音声で読み取ります。途中結果で読み方や訳を確認し、誤認識は編集できます。単語帳に登録すると、最大10問のクイズと間違えた単語の復習ができます。地名候補や訳は推定を含みます。

自由文を端末で翻訳するには「M2M100」を開き、説明を読んでからモデルを取得します。初回は約650 MBで、メモリに余裕のあるPCを推奨します。Hugging Faceと配信サーバーにはモデル取得に伴うIPアドレス等が伝わります。原文・画像・音声は送信しません。取得後は①原文と②訳文の言語を選びます。日本語は通常の入力欄、他の言語はモデル欄の入力欄を使います。モデルは同じ欄で削除できます。ネパール語とミャンマー語は英語を経由する場合があり、特に誤訳に注意してください。

地名の読み候補には日本郵便の公開データを使用します。一般語の読みは [JMdict](https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project)（© Electronic Dictionary Research and Development Group）から抽出し、抽出辞書を [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) で配布します。[出典・ライセンスと加工内容](vendor/lens/README.md)も確認できます。ResNet-18を選ぶと、撮影後に建物や風景の種類も推定します（初回約23 MB）。場所を特定できない場合があります。


- **撮影後の読取**　自動検出は大きい文字領域から最大28件を処理します。小さな注意書きは指で囲み、「横書き1行」または「縦書き1列」を選んで再読取してください。回転後も再読取が必要です。M2M100を取得済みなら、撮影後に認識文をまとめて訳せます。ロゴや手書き文字には読み落としがあり、商品名や料理名には誤訳があります。アレルギー表示など重要な内容は原文を確認してください。
- **無料利用と通信量**　有料契約やAPIキーは不要です。初回にこのサイトからライブ・軽量読取用のTesseract約6.2 MB、静止画用のPaddleOCR約23 MBを使用時に取得します。[OCRの配布元と検証方法](vendor/ocr/README.md)も参照してください。キャッシュが残っていればOCRと教材辞書はオフラインでも使えます。
- **対応環境**　カメラやマイクには利用許可が必要です。全文翻訳は対応する言語ペア、音声入力は端末内の日本語認識、読み上げは端末内の日本語音声が使える場合に限ります。追加の言語パックは取得ボタンを押した場合にダウンロードします。通信料がかかる場合があります。全文翻訳が使えない場合は教材辞書や旅行用の文型で対応できる範囲を表示します。
- **プライバシー**　画像・音声・翻訳文は端末内で処理し、外部の認識・翻訳サービスに送りません。画像・音声や途中結果は履歴に残りません。履歴は初期オフで、有効にすると確定した原文・訳・訳先をこのブラウザーに最大20件保存します。履歴欄から個別または一括で削除できます。登録した単語は単語帳で別に管理します。
- **外部地図**　GPSは使用しません。OpenStreetMapのリンクを開いたときだけ、表示された地名が検索先に送られます。

## ▶ [Play now / 今すぐ遊ぶ](https://kdt26aie40009-max.github.io/japanese2/)

> **Trial release / 試験公開版**
> This is an early version. Content and features may change, and your progress may not carry over to later versions.
> 開発途中の版です。内容や機能は変わることがあり、学習記録を次の版に引き継げない場合があります。

No sign-up. Your progress is stored only in your browser.
登録は不要です。学習記録はお使いのブラウザーの中だけに保存されます。

## Getting started / 遊び方

[試験公開版を開く](https://kdt26aie40009-max.github.io/japanese2/) → **START** → 表示言語を選択 → 開始ボタンの順に進みます。ホームの「統合試遊版 · 機能一覧」からレベル別学習、文化図鑑、観光ガイドなどを選べます。

Open the trial, press **START**, choose a language and confirm. The trial menu on the home screen is in Japanese.

## Welcome gift / 初回プレゼント

STARTから言語を確定すると、**5,000コイン**を現在の残高に加算します。すでに遊んでいる方も、更新後に初めて言語を確定したときに受け取れます。プレゼントはセーブデータごとに1回限りです。再起動や言語変更では増えません。

プレゼントは3D散策にも使えます。たとえば、浅草（1,500枚）と富士山（3,500枚）を合わせて開放できます。

Confirm your language after START to receive **5,000 coins** once per save, including existing saves. You can spend them on 3D walks. Restarting or changing languages does not grant another gift.

## Lessons and culture / 日本語と文化

- **10レベル・96ステージ・904問**。練習313問と確認テスト591問の合計です。説明と例を読んで練習し、確認テストで80%以上正解すると次のステージが開きます。
- クイズ、かなタイムアタック、会話練習、復習、単語帳を使えます。学習カレンダーや目標で進み具合を確認できます。
- **表示は7言語**（日本語・English・简体中文・한국어・Tiếng Việt・नेपाली・Bahasa Indonesia）。設定で言語、ふりがな、意味の表示を変更できます。

全10レベルで問題文や選択肢を見直しました。読み方のヒントを補い、会話でどんな返答を求めているかを明確にしました。五段動詞と過去形の説明も改めました。助数詞の読み方や敬語を使う場面を具体的に示し、読解の設問を本文に合わせました。意味を選ぶ問題では表示言語に合わせて選択肢を訳し、語順が複数通りある並べ替え問題では、登録された別の語順でも正解になります。

解説付きの36問では、回答直後と、間違えた問題を結果画面で復習するときに、選んだ表示言語の解説を読めます。日本語に加え、英語・中国語・韓国語・ベトナム語・ネパール語・インドネシア語に対応しています。問題の並びと正解は変わらず、これまでの学習記録を引き続き使えます。

Across all 10 levels, the revised questions give more context for counters, polite speech and reading comprehension. Meaning questions show translated choices, and some sentence puzzles accept more than one correct word order. Reading hints and dialogue prompts are clearer, and the lessons explain how to form the past tense of Japanese verbs, including godan verbs. For 36 questions, you can read explanations in your chosen language after answering and when reviewing mistakes on the results screen. Your saved progress carries over.

## Culture and internet history / 日本文化図鑑とネット文化年表

**日本文化図鑑の全34記事**に実写写真を掲載しています。食べ物や学校生活、日常の習慣を写真で見ながら、関連する日本語を学べます。各写真の撮影者、出典、ライセンスも確認できます。

**ネットスラング辞典の101記事**で、言葉の意味や由来、用例、相手を傷つけないための注意点を読めます。日常的なスラングは辞典で、動画文化やSNSの歩みは年表で調べられます。

**ネット文化クイズ**は辞典の入口から遊べます。意味15問・使い方15問・文化史13問の計43問から、1回10問の4択に挑戦できます。答えた後は解説と関連記事や年表を確認できます。通常の904問とは独立しており、成績は保存されず、コインなどの報酬もありません。

**縦型のネット文化年表は57項目・14カテゴリー**です。年と名前の行を押すと、解説や出典が開きます。「絞り込みと並べ方」で複数のカテゴリーを選び、年代順と流行時期の順を切り替えられます。関連記事がある項目では、年表と辞典を行き来できます。

年表の年は、資料に記録された出来事や普及時期の目安です。言葉が初めて使われた年とは限りません。人による確認が終わっていない項目には「確認中」と表示します。

Explore 34 illustrated articles with real photographs and photo credits. The slang dictionary has 101 articles with examples and notes on respectful use. Tap any of the 57 rows on the vertical timeline for details and sources. Filter by 14 categories or sort by date or period of popularity. Dates may reflect documented use rather than the first appearance. Entries awaiting human review are marked “Under review.”

The separate internet culture quiz offers 43 multiple-choice questions on meanings, usage and history. Play ten at a time and follow the explanations back to the dictionary or timeline. Scores are not saved and there are no rewards.

## 3D travel / 3D日本旅行「しばこしと征く日本旅行」

観光ガイドの日本地図から、9地方・47都道府県の教材を7言語で読めます。地図上の県を直接選ぶか、地方ボタンで所属する都道府県を光らせて一覧から選びます。PCでは地図と解説を約7対3で横に並べ、スマホでは地図の下に解説を表示します。

各都道府県に観光地・方言・名物を1件ずつ、合計141項目を収録しています。項目名を押すと、地域、意味、読み方、例文、出典と確認日を表示します。全項目に「確認中」と表示しています。方言には地域差や世代差があり、用法や翻訳の自然さは引き続き確認しています。

地図は47都道府県を9地方に分けた簡略図です。三重県は近畿に含め、九州と沖縄は別に表示します。山梨県と静岡県の富士山は同じ散策地点です。

Select a prefecture on the map or use the regional buttons. All 47 prefectures across nine regions have three lessons each, covering a sight, a local expression and a specialty. Open any of the 141 lessons for readings, examples and dated sources. All lessons are available in seven languages and marked under review. Six destinations offer 3D walks.

日本観光6地点（伏見稲荷大社・浅草・奈良公園・姫路城・道頓堀・富士山周辺）と聖地巡礼5地点を一覧のボタンで選べます。日本観光の6地点は、実際の配置や距離感を参考にBlenderで作り直しました。神奈川県の「鎌倉高校前」では、駅から踏切、坂道、砂浜を巡り、江ノ電の歴史や撮影時のマナーを学べます。

全11地点の観光ガイドを無料で読めます。3D散策は、初回プレゼントや学習で獲得したコインで開放します。コインを使うのは初回の開放時だけです。**開放済みの地点には何度でも無料で再入場できます。**

| 地点 | 初回の開放に必要なコイン |
| --- | ---: |
| 伏見稲荷大社 | 1,000 |
| 浅草 | 1,500 |
| 奈良公園 | 2,000 |
| 姫路城 | 2,500 |
| 道頓堀 | 3,000 |
| 富士山 | 3,500 |
| 鎌倉高校前・須賀神社・豊郷小学校旧校舎群・下北沢・秩父（聖地巡礼） | 各4,000 |

豊郷では中央階段で校舎の階を移動できます。秩父では橋の上と河原を歩けます。各モデルは最初に開く際に読み込み、端末のキャッシュに残っている間はオフラインでも利用できます。

第3期では全11地点の建物や街並みを更新しました。全11地点で通行人や観光客を表示し、軽量表示では人数を抑えています。奈良公園には、立つ雌、草を食べる鹿、座る鹿、角のある雄の4種類の姿で計36頭の鹿を配置しています。

出典は国土交通省 [3D都市モデル（Project PLATEAU）](https://www.mlit.go.jp/plateau/) の鎌倉市（2024年度）、新宿区・世田谷区・秩父市・台東区・大阪市中央区（2025年度）です。建物の外形・高さなどを加工しました。屋根や地面の色などには国土地理院の地理院タイル（シームレス空中写真）を加工して使用しています。

地図 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。鎌倉高校前・須賀神社・豊郷・下北沢・秩父の[加工済み地図データ](tools/blender/fields/geo/)は [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供します。標高は[国土地理院の標高タイル](https://maps.gsi.go.jp/development/ichiran.html)を加工しました。各JSONは3D一覧の出典欄から取得できます。建物や道には推定・簡略化した部分があります。

開放した地点で「3D」を選び、矢印キーや画面のスティックで歩きます。ドラッグで周囲を見渡し、立ち寄り地点を巡ったり、散策中に出会う人に近づいて会話したりできます。

**スマホで全画面にする**　11地点とも、3D散策中に右上の「⛶ 全画面」をタップします。縦向き・横向きのまま切り替えられます。「全画面解除」で元の表示に戻り、「✕」で3D散策を終了します。iPhoneなどで標準の全画面表示が使えない場合は、ブラウザーの表示領域いっぱいに広がります。アドレスバーなどが残ることがあります。

All six guides are free. Unlock each 3D walk once with your welcome gift or study rewards. Return visits are free. On mobile, tap **Full screen** in portrait or landscape. Tap **Exit full screen** to return. If native full screen is unavailable, the walk fills the browser viewport.

## Screen backgrounds / 画面の背景

**アイテムショップ → 画面の背景**で、桜並木、夏の花火大会、京都の紅葉、雪景色、星空と富士山、和室と日本庭園の6種類を、**各500コイン**で交換できます。交換前にプレビューで見え方を確認できます。

通常タイトル・3D日本旅行タイトル・ホームの3画面に、それぞれ別の背景を設定できます。交換だけでは背景は変わりません。持っている背景は何度でも無料で切り替えられ、画面ごとに「初期背景に戻す」こともできます。

Preview six backgrounds in the item shop. Each costs 500 coins once. Choose a background separately for the main title, 3D travel title and home screen. Switching or restoring the default is free.

## Shibakoshi / しばこしの育成と散策

初期名は「しばこし」です。**設定 → 相棒の名前 → 名前を保存** で、いつでも無料で変更できます。空欄で保存すると初期名に戻ります。名前はブラウザーに保存され、表示言語を変えてもホーム、お世話、セリフ、3D散策で同じ名前を使います。名前を変えても育成記録は残ります。

ホームでしばこしの頭を長押ししてなでたり、ご飯を口元へ運んだり、ボール遊びや寝かしつけをしたりできます。お世話は無料です。満腹度は約6時間で100から0になりますが、空腹によるペナルティはありません。全11地点の3D散策でプレイヤーの後ろをゆっくり歩き、距離が開くと徐々に速くなります。

Feed, pet and play fetch with Shibakoshi at home. Rename your companion for free in Settings. The name stays the same across languages. Your companion follows at a relaxed pace and speeds up gradually when far behind.

## Known issues / 既知の問題

- Lessons and translations have not been fully checked by teachers or native speakers. Some questions may reject a natural answer.
  教材と翻訳は、専門家や各言語の話者による確認が終わっていません。自然な答えが不正解になる問題があります。
- The katakana list in Level 1 is missing ウ. / レベル 1 のカタカナ一覧に「ウ」がありません。
- Hospital and medicine lessons may describe health insurance cards in an outdated way. Please check official information.
  病院と薬の教材にある健康保険証の説明は、現在の制度と合わない場合があります。公式の情報を確認してください。
- The travel guides are under review. Check official websites before you visit.
  観光ガイドはレビュー中です。行く前に公式サイトを確認してください。
- Clearing your browser data deletes your progress. There is no backup feature yet.
  ブラウザーのデータを消すと学習記録も消えます。バックアップ機能はまだありません。
- The trial menu is in Japanese only. / 試遊メニューは日本語だけです。
- Not fully tested on real phones. / 実機のスマートフォンでの確認は十分ではありません。

## Photo credits and licenses / 写真の出典とライセンス

- Culture photos come from Wikimedia Commons. See each article for attribution and reuse terms. / 文化図鑑の写真は Wikimedia Commons から採用しています。利用条件は各記事の写真クレジットをご確認ください。

- [three.js](https://threejs.org/) 0.187.0 — MIT License, Copyright © 2010-2026 three.js authors. [MIT License text](https://opensource.org/license/mit)
- The license for this app itself has not been decided yet. / このアプリ本体のライセンスは未定です。
