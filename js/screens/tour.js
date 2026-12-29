/**
 * 3D 日本観光の画面。
 * - #/tour            ステージ一覧（日本の有名な観光地・アニメの聖地。アニメの聖地は data/tourism-seichi.js）
 * - #/tour/:stageId   ステージ：観光地の情報・マナー → 3D で歩く／2D で見る → 立ち寄り地点・ミッション・単語・出典
 *                      ほかの観光地へ切り替えられる（3D で歩いていたら、切り替えた先でも 3D で始まる）
 * 観光地は data/tourism.js（Claude 2）の spots から作る。3D の地図は js/features/tourism3d.js の layoutFor()。
 * ステージは観光地ごとの料金（初回プレゼント・学習報酬）で開放する。料金未定の観光地は開放できない。
 * 料金・開放・スタンプは js/core/tourism-progress.js。
 * 3D は js/features/tourism3d.js。3D が使えない・読み込めないときは 2D で同じ内容を学べる。
 * ミッション・スタンプではコイン・称号・学習記録を増やさない（報酬はユーザー判断待ち）。
 */
(function () {
  'use strict';
  const SKY_ICON = { auto: '🌈', clear: '☀️', cloudy: '☁️', sunset: '🌇', night: '🌙' };   // 空のボタン（押すたびに次へ）

  const t = (k, v) => IJC.t(k, v);
  const LOAD_TIMEOUT = 20000; // 3D（three.js）の読み込みを待つ時間（ミリ秒）

  // ---------- 文言（7 言語）。共有の i18n/*.js へ移すまでの間、ここで登録する ----------
  const TEXT = {
    'tour.title': ['3D 日本観光', '3D Japan tour', '3D 日本观光', '3D 일본 관광', 'Du lịch Nhật Bản 3D', '3D जापान भ्रमण', 'Wisata Jepang 3D'],
    'tour.lead': ['日本の観光地を 3D で歩きながら、日本語と文化を学びます。', 'Walk around famous places in Japan in 3D and learn Japanese and culture.', '在3D中漫步日本景点，学习日语和文化。', '일본의 관광지를 3D로 걸으며 일본어와 문화를 배웁니다.', 'Dạo quanh các địa điểm du lịch Nhật Bản bằng 3D và học tiếng Nhật cùng văn hóa.', '3D मा जापानका पर्यटकीय स्थलमा घुम्दै जापानी भाषा र संस्कृति सिक्नुहोस्।', 'Jelajahi tempat wisata Jepang dalam 3D sambil belajar bahasa dan budaya Jepang.'],
    'tour.cat.famous': ['日本観光', 'Famous places in Japan', '日本著名景点', '일본의 유명 관광지', 'Địa điểm nổi tiếng của Nhật Bản', 'जापानका प्रसिद्ध पर्यटकीय स्थल', 'Tempat wisata terkenal di Jepang'],
    'tour.cat.anime': ['聖地巡礼（アニメ）', 'Anime pilgrimage spots', '动漫圣地', '애니메이션 성지', 'Địa điểm hành hương anime', 'एनिमे तीर्थस्थल', 'Lokasi ziarah anime'],
    'tour.soon': ['準備中', 'Coming later', '准备中', '준비 중', 'Đang chuẩn bị', 'तयारी हुँदैछ', 'Segera hadir'],
    'tour.price': ['{n} コインで開放', 'Unlock for {n} coins', '{n} 金币解锁', '{n}코인으로 열기', 'Mở khóa với {n} xu', '{n} सिक्कामा खोल्नुहोस्', 'Buka dengan {n} koin'],
    'tour.unlocked': ['開放済み', 'Unlocked', '已解锁', '열림', 'Đã mở', 'खोलिएको', 'Terbuka'],
    'tour.coins': ['使えるコイン：{n} 枚', 'Available coins: {n}', '可用金币：{n} 枚', '사용 가능한 코인: {n}개', 'Xu có thể dùng: {n}', 'उपलब्ध सिक्का: {n}', 'Koin tersedia: {n}'],
    'tour.need': ['あと {n} コインで開放できます。', '{n} more coins to unlock.', '还差 {n} 金币即可解锁。', '{n}코인 더 모으면 열 수 있습니다.', 'Cần thêm {n} xu để mở khóa.', 'खोल्न अझै {n} सिक्का चाहिन्छ।', 'Butuh {n} koin lagi untuk membuka.'],
    'tour.unlockAsk': ['{n} コインを使って「{name}」を開放しますか？', 'Use {n} coins to unlock "{name}"?', '使用 {n} 金币解锁“{name}”吗？', '{n}코인을 사용해 "{name}"을(를) 여시겠습니까?', 'Dùng {n} xu để mở "{name}"?', '{n} सिक्का प्रयोग गरेर "{name}" खोल्ने?', 'Gunakan {n} koin untuk membuka "{name}"?'],
    'tour.unlockNote': ['初回プレゼントや学習で得たコインが使えます。再入場は無料です。', 'Use your welcome gift or study rewards. Return visits are free.', '可使用首次体验奖励或学习获得的金币。再次进入免费。', '첫 방문 선물이나 학습 보상으로 받은 코인을 사용할 수 있어요. 재입장은 무료예요.', 'Dùng xu từ quà chào mừng hoặc phần thưởng học tập. Vào lại miễn phí.', 'स्वागत उपहार वा अध्ययनबाट पाएका सिक्का प्रयोग गर्न सक्नुहुन्छ। फेरि प्रवेश गर्दा शुल्क लाग्दैन।', 'Gunakan koin hadiah selamat datang atau hasil belajar. Masuk kembali gratis.'],
    'tour.after': ['開放したあとの残り：{n} 枚', 'Left after unlocking: {n}', '解锁后剩余：{n} 枚', '연 뒤 남는 코인: {n}개', 'Còn lại sau khi mở: {n}', 'खोलेपछि बाँकी: {n}', 'Sisa setelah membuka: {n}'],
    'tour.unlockDo': ['開放する', 'Unlock', '解锁', '열기', 'Mở khóa', 'खोल्नुहोस्', 'Buka'],
    'tour.cancel': ['やめる', 'Cancel', '取消', '취소', 'Hủy', 'रद्द गर्नुहोस्', 'Batal'],
    'tour.unlockedToast': ['「{name}」を開放しました！', 'Unlocked "{name}"!', '已解锁“{name}”！', '"{name}"을(를) 열었습니다!', 'Đã mở "{name}"!', '"{name}" खोलियो!', '"{name}" terbuka!'],
    'tour.enter': ['入る', 'Enter', '进入', '들어가기', 'Vào', 'भित्र जानुहोस्', 'Masuk'],
    'tour.noData': ['観光地の教材データが読み込まれていません。', 'The tourism learning data is not loaded.', '未加载观光教材数据。', '관광지 교재 데이터를 불러오지 못했습니다.', 'Chưa tải dữ liệu học tập về địa điểm.', 'पर्यटन सिकाइ डाटा लोड भएको छैन।', 'Data pembelajaran wisata belum dimuat.'],
    'tour.locked': ['このステージはまだ開放されていません。', 'This stage is not unlocked yet.', '此关卡尚未解锁。', '이 스테이지는 아직 열리지 않았습니다.', 'Màn này chưa được mở.', 'यो चरण अझै खोलिएको छैन।', 'Tahap ini belum terbuka.'],
    'tour.manners': ['出発する前に：観光のマナー', 'Before you go: visitor manners', '出发前：观光礼仪', '출발 전에: 관광 매너', 'Trước khi đi: phép lịch sự khi tham quan', 'जानुअघि: घुम्दाको शिष्टाचार', 'Sebelum berangkat: etika berwisata'],
    'tour.start3d': ['3D で歩く', 'Walk in 3D', '3D 漫步', '3D로 걷기', 'Đi bộ trong 3D', '3D मा हिँड्नुहोस्', 'Jalan dalam 3D'],
    'tour.start2d': ['2D で見る', 'View in 2D', '2D 浏览', '2D로 보기', 'Xem dạng 2D', '2D मा हेर्नुहोस्', 'Lihat dalam 2D'],
    'tour.loading': ['3D を読み込んでいます…', 'Loading 3D…', '正在加载 3D…', '3D를 불러오는 중…', 'Đang tải 3D…', '3D लोड हुँदैछ…', 'Memuat 3D…'],
    'tour.fb.webgl': ['この端末では 3D を表示できないため、2D で表示しています。', '3D is not available on this device, so the 2D view is shown.', '此设备无法显示 3D，因此以 2D 显示。', '이 기기에서는 3D를 표시할 수 없어 2D로 표시합니다.', 'Thiết bị này không hiển thị được 3D nên đang hiển thị dạng 2D.', 'यो उपकरणमा 3D देखाउन नसकिने भएकाले 2D मा देखाइएको छ।', 'Perangkat ini tidak mendukung 3D, jadi ditampilkan dalam 2D.'],
    'tour.fb.load': ['3D を読み込めなかったため、2D で表示しています。', '3D could not be loaded, so the 2D view is shown.', '无法加载 3D，因此以 2D 显示。', '3D를 불러오지 못해 2D로 표시합니다.', 'Không tải được 3D nên đang hiển thị dạng 2D.', '3D लोड हुन नसकेकाले 2D मा देखाइएको छ।', '3D tidak dapat dimuat, jadi ditampilkan dalam 2D.'],
    'tour.help.pc': ['移動：W A S D　視点：矢印キー・ドラッグ　ダッシュ：Space　地図：Shift　調べる：E　終わる：Esc', 'Move: W A S D   Look: arrow keys / drag   Dash: Space   Map: Shift   Examine: E   Exit: Esc', '移动：W A S D　视角：方向键・拖动　冲刺：Space　地图：Shift　查看：E　退出：Esc', '이동: W A S D  시점: 방향키·드래그  달리기: Space  지도: Shift  살펴보기: E  종료: Esc', 'Di chuyển: W A S D  Nhìn: phím mũi tên / kéo  Chạy: Space  Bản đồ: Shift  Xem: E  Thoát: Esc', 'हिँड्न: W A S D  हेर्न: एरो कुञ्जी / तान्नुहोस्  दौडिन: Space  नक्सा: Shift  जाँच्न: E  बन्द: Esc', 'Gerak: W A S D  Lihat: tombol panah / seret  Lari: Space  Peta: Shift  Periksa: E  Keluar: Esc'],
    'tour.help.touch': ['移動：左下のスティック　見回す：画面をドラッグ　🏃 ダッシュ　🗺️ 地図', 'Move: stick at bottom left   Look: drag the screen   🏃 Dash   🗺️ Map', '移动：左下摇杆　环顾：拖动画面　🏃 冲刺　🗺️ 地图', '이동: 왼쪽 아래 스틱  둘러보기: 화면 드래그  🏃 달리기  🗺️ 지도', 'Di chuyển: cần ở góc dưới trái  Nhìn: kéo màn hình  🏃 Chạy  🗺️ Bản đồ', 'हिँड्न: तल बायाँको स्टिक  हेर्न: स्क्रिन तान्नुहोस्  🏃 दौड  🗺️ नक्सा', 'Gerak: stik di kiri bawah  Lihat: seret layar  🏃 Lari  🗺️ Peta'],
    'tour.map': ['地図', 'Map', '地图', '지도', 'Bản đồ', 'नक्सा', 'Peta'],
    'tour.mapHint': ['✓ の地点を押すと無料でワープ。ほかの地点は道を案内します。', 'Tap a ✓ stop to warp there for free. Tap any other stop for directions.', '点击 ✓ 地点可免费传送，点击其他地点可导航前往。', '✓ 지점을 누르면 무료로 워프하고, 다른 지점은 길을 안내합니다.', 'Chạm điểm có ✓ để dịch chuyển miễn phí. Điểm khác: được chỉ đường.', '✓ भएको स्थान थिच्दा निःशुल्क वार्प हुन्छ। अरू स्थान थिच्दा बाटो देखाउँछ।', 'Ketuk titik ✓ untuk berpindah gratis. Titik lain: petunjuk jalan.'],
    'tour.warp': ['無料でワープ', 'Warp for free', '免费传送', '무료 워프', 'Dịch chuyển miễn phí', 'निःशुल्क वार्प', 'Pindah gratis'],
    'tour.warped': ['{name}へワープしました', 'Warped to {name}', '已传送到{name}', '{name}(으)로 워프했습니다', 'Đã dịch chuyển đến {name}', '{name} मा वार्प भयो', 'Berpindah ke {name}'],
    'tour.dash': ['ダッシュ', 'Dash', '冲刺', '달리기', 'Chạy', 'दौड', 'Lari'],
    'tour.people': ['人の数', 'People', '人数', '사람 수', 'Số người', 'मानिसको संख्या', 'Jumlah orang'],
    'tour.people.many': ['多い', 'Many', '多', '많음', 'Nhiều', 'धेरै', 'Banyak'],
    'tour.people.few': ['少ない', 'Few', '少', '적음', 'Ít', 'थोरै', 'Sedikit'],
    'tour.people.none': ['なし', 'None', '无', '없음', 'Không', 'छैन', 'Tidak ada'],
    'tour.peopleHint': ['街を歩く人の数を変えます。店の人・案内の人・鹿・しばこしはそのままです。', 'Change how many people walk around. Shop staff, guides, deer and Shibakoshi always stay.', '更改街上行人的数量。店员、向导、鹿和柴犬始终保留。', '거리를 걷는 사람 수를 바꿉니다. 점원·안내원·사슴·시바코시는 그대로입니다.', 'Thay đổi số người đi lại. Nhân viên cửa hàng, hướng dẫn viên, hươu và Shibakoshi luôn ở lại.', 'हिँड्ने मानिसको संख्या बदल्नुहोस्। पसलका कर्मचारी, गाइड, मृग र शिबाकोशी सधैं रहन्छन्।', 'Ubah jumlah orang yang berjalan. Penjaga toko, pemandu, rusa, dan Shibakoshi tetap ada.'],
    'tour.sky': ['空', 'Sky', '天空', '하늘', 'Bầu trời', 'आकाश', 'Langit'],
    'tour.sky.auto': ['おまかせ', 'Auto', '自动', '자동', 'Tự động', 'स्वचालित', 'Otomatis'],
    'tour.sky.clear': ['晴れ', 'Sunny', '晴天', '맑음', 'Nắng', 'घाम', 'Cerah'],
    'tour.sky.cloudy': ['くもり', 'Cloudy', '阴天', '흐림', 'Nhiều mây', 'बादल', 'Mendung'],
    'tour.sky.sunset': ['夕焼け', 'Sunset', '晚霞', '노을', 'Hoàng hôn', 'सूर्यास्त', 'Senja'],
    'tour.sky.night': ['夜', 'Night', '夜晚', '밤', 'Đêm', 'रात', 'Malam'],
    'tour.skyHint': ['空と光を変えます。「おまかせ」は場所ごとの空です。', 'Change the sky and light. Auto uses the sky chosen for each place.', '更改天空和光线。“自动”会使用各地点专属的天空。', '하늘과 빛을 바꿉니다. "자동"은 장소마다 다른 하늘입니다.', 'Đổi bầu trời và ánh sáng. "Tự động" dùng bầu trời riêng của từng nơi.', 'आकाश र प्रकाश बदल्नुहोस्। "स्वचालित" मा हरेक ठाउँको आफ्नै आकाश हुन्छ।', 'Ubah langit dan cahaya. "Otomatis" memakai langit khas tiap tempat.'],
    'tour.open': ['{name} を調べる', 'Examine {name}', '查看{name}', '{name} 살펴보기', 'Xem {name}', '{name} हेर्नुहोस्', 'Periksa {name}'],
    'tour.exit3d': ['3D を終わる', 'Exit 3D', '退出 3D', '3D 종료', 'Thoát 3D', '3D बन्द गर्नुहोस्', 'Keluar 3D'],
    'tour.points': ['立ち寄り地点とスタンプ', 'Stops and stamps', '停留点与印章', '들르는 곳과 스탬프', 'Điểm dừng và con dấu', 'रोकिने ठाउँ र छाप', 'Tempat singgah dan stempel'],
    'tour.examine': ['調べる', 'Examine', '查看', '살펴보기', 'Xem', 'हेर्नुहोस्', 'Periksa'],
    'tour.goTo': ['ここへ行く', 'Go here', '前往此处', '여기로 가기', 'Đến đây', 'यहाँ जानुहोस्', 'Pergi ke sini'],
    'tour.stamps': ['スタンプ {n}/{total}', 'Stamps {n}/{total}', '印章 {n}/{total}', '스탬프 {n}/{total}', 'Con dấu {n}/{total}', 'छाप {n}/{total}', 'Stempel {n}/{total}'],
    'tour.missions': ['ミッション {n}/{total}', 'Missions {n}/{total}', '任务 {n}/{total}', '미션 {n}/{total}', 'Nhiệm vụ {n}/{total}', 'मिसन {n}/{total}', 'Misi {n}/{total}'],
    'tour.stampGot': ['スタンプ「{name}」を押しました', 'Got the "{name}" stamp', '盖上了“{name}”印章', '"{name}" 스탬프를 찍었습니다', 'Đã đóng dấu "{name}"', '"{name}" छाप लगाइयो', 'Dapat stempel "{name}"'],
    'tour.mission': ['ミッション', 'Mission', '任务', '미션', 'Nhiệm vụ', 'मिसन', 'Misi'],
    'tour.missionDone': ['ミッション達成！', 'Mission complete!', '任务完成！', '미션 달성!', 'Hoàn thành nhiệm vụ!', 'मिसन पूरा!', 'Misi selesai!'],
    'tour.cleared': ['「{name}」のミッションをすべて達成しました！', 'You completed all missions at "{name}"!', '完成了“{name}”的全部任务！', '"{name}"의 미션을 모두 달성했습니다!', 'Bạn đã hoàn thành mọi nhiệm vụ ở "{name}"!', '"{name}" का सबै मिसन पूरा भए!', 'Semua misi di "{name}" selesai!'],
    'tour.done': ['達成', 'Done', '已完成', '달성', 'Xong', 'पूरा', 'Selesai'],
    'tour.visit': ['この場所に行くと達成します。', 'Completed when you visit this place.', '到达此处即完成。', '이 장소에 가면 달성됩니다.', 'Hoàn thành khi bạn đến nơi này.', 'यो ठाउँमा पुगेपछि पूरा हुन्छ।', 'Selesai saat kamu mengunjungi tempat ini.'],
    'tour.culture': ['文化の解説', 'Culture notes', '文化解说', '문화 해설', 'Giới thiệu văn hóa', 'सांस्कृतिक जानकारी', 'Penjelasan budaya'],
    'tour.vocab': ['この観光地の単語', 'Words for this place', '这个景点的单词', '이 관광지의 단어', 'Từ vựng về địa điểm này', 'यस ठाउँका शब्दहरू', 'Kosakata tempat ini'],
    'tour.close': ['閉じる', 'Close', '关闭', '닫기', 'Đóng', 'बन्द गर्नुहोस्', 'Tutup'],
    'tour.sources': ['出典・確認日', 'Sources and check dates', '出处与确认日期', '출처・확인일', 'Nguồn và ngày kiểm tra', 'स्रोत र जाँच मिति', 'Sumber dan tanggal pemeriksaan'],
    'tour.checked': ['確認日：{d}', 'Checked: {d}', '确认日期：{d}', '확인일: {d}', 'Ngày kiểm tra: {d}', 'जाँच मिति: {d}', 'Diperiksa: {d}'],
    'tour.draft': ['この教材はレビュー中です。内容が変わることがあります。', 'This material is under review and may change.', '本教材正在审核中，内容可能会变更。', '이 교재는 검토 중이며 내용이 바뀔 수 있습니다.', 'Tài liệu này đang được xem xét và có thể thay đổi.', 'यो सामग्री समीक्षामा छ र परिवर्तन हुन सक्छ।', 'Materi ini sedang ditinjau dan dapat berubah.'],
    'tour.noGps': ['現在地は使いません。実際に行かなくても学べます。', 'Your location is not used. You can learn without going there.', '不使用您的位置。无需实地前往也能学习。', '현재 위치는 사용하지 않습니다. 실제로 가지 않아도 배울 수 있습니다.', 'Không dùng vị trí của bạn. Bạn có thể học mà không cần đến đó.', 'तपाईंको स्थान प्रयोग गरिँदैन। त्यहाँ नगई पनि सिक्न सकिन्छ।', 'Lokasimu tidak digunakan. Kamu bisa belajar tanpa pergi ke sana.'],
    'tour.notice3d': ['3D の建物は学習用の簡単な形で、実際の配置や大きさとはちがいます。', 'Buildings in 3D are simplified for learning and differ from the real layout and size.', '3D 中的建筑是学习用的简化造型，与实际布局和大小不同。', '3D 건물은 학습용으로 단순화한 모양이며 실제 배치나 크기와 다릅니다.', 'Công trình trong 3D được làm đơn giản để học, khác với bố cục và kích thước thật.', '3D का भवनहरू सिकाइका लागि सरल बनाइएका हुन्, वास्तविक बनावट र आकारभन्दा फरक छन्।', 'Bangunan dalam 3D dibuat sederhana untuk belajar dan berbeda dari tata letak serta ukuran aslinya.'],
    'tour.earn': ['学習してコインを集める', 'Study to earn coins', '学习赚取金币', '학습해서 코인 모으기', 'Học để kiếm xu', 'अध्ययन गरेर सिक्का कमाउनुहोस्', 'Belajar untuk mengumpulkan koin'],
    'tour.unlockedNote': ['開放済み・何度でも入れます（コインは使いません）', 'Unlocked: enter as often as you like (no coins used)', '已解锁：可随时进入（不消耗金币）', '열림: 몇 번이든 들어갈 수 있습니다(코인을 쓰지 않음)', 'Đã mở: vào bao nhiêu lần cũng được (không tốn xu)', 'खोलिएको: जति पटक पनि जान सकिन्छ (सिक्का लाग्दैन)', 'Terbuka: masuk sesering yang kamu mau (tanpa koin)'],
    'tour.light': ['軽量表示', 'Light mode', '轻量显示', '가벼운 표시', 'Chế độ nhẹ', 'हल्का मोड', 'Mode ringan'],
    'tour.lightHint': ['動きが重いときは「軽量表示」にしてください。', 'If it feels slow, turn on Light mode.', '如果运行较慢，请打开“轻量显示”。', '느리면 "가벼운 표시"를 켜세요.', 'Nếu thấy chậm, hãy bật Chế độ nhẹ.', 'ढिलो भएमा हल्का मोड खोल्नुहोस्।', 'Jika terasa lambat, nyalakan Mode ringan.'],
    'tour.restore': ['全画面解除', 'Exit full screen', '退出全屏', '전체 화면 종료', 'Thoát toàn màn hình', 'पूरा स्क्रिनबाट बाहिरिनुहोस्', 'Keluar layar penuh'],
    'tour.fullscreen': ['全画面', 'Full screen', '全屏', '전체 화면', 'Toàn màn hình', 'पूरा स्क्रिन', 'Layar penuh'],
    'tour.only2d': ['この観光地は 2D で学べます（3D は準備中）。', 'This place is available in 2D (3D is coming later).', '此景点可用 2D 学习（3D 准备中）。', '이 관광지는 2D로 배울 수 있습니다(3D는 준비 중).', 'Địa điểm này học được ở dạng 2D (3D đang chuẩn bị).', 'यो ठाउँ 2D मा सिक्न सकिन्छ (3D तयारी हुँदैछ)।', 'Tempat ini tersedia dalam 2D (3D segera hadir).'],
    'tour.info.area': ['場所', 'Area', '地点', '장소', 'Khu vực', 'ठाउँ', 'Lokasi'],
    'tour.info.level': ['日本語の目安', 'Japanese level', '日语程度', '일본어 수준', 'Trình độ tiếng Nhật', 'जापानी भाषाको स्तर', 'Level bahasa Jepang'],
    'tour.info.difficulty': ['難しさ', 'Difficulty', '难度', '난이도', 'Độ khó', 'कठिनाइ', 'Tingkat kesulitan'],
    'tour.info.count': ['地点 {a}・ミッション {b}・単語 {c}', '{a} stops · {b} missions · {c} words', '{a} 个地点・{b} 个任务・{c} 个单词', '장소 {a}・미션 {b}・단어 {c}', '{a} điểm dừng · {b} nhiệm vụ · {c} từ', '{a} ठाउँ · {b} मिसन · {c} शब्द', '{a} tempat · {b} misi · {c} kata'],
    'tour.map.hand': ['3D：この観光地の地図で歩けます', '3D: walk on a map made for this place', '3D：可在本景点专用地图中漫步', '3D: 이 관광지 전용 지도에서 걸을 수 있습니다', '3D: đi bộ trên bản đồ dành riêng cho nơi này', '3D: यस ठाउँका लागि बनाइएको नक्सामा हिँड्न सकिन्छ', '3D: berjalan di peta khusus tempat ini'],
    'tour.map.auto': ['3D：仮の配置で歩けます（建物は共通の形）', '3D: temporary layout (shared building shapes)', '3D：临时布局（建筑为通用造型）', '3D: 임시 배치(건물은 공통 모양)', '3D: bố cục tạm thời (công trình dùng hình chung)', '3D: अस्थायी बनावट (भवनको साझा आकार)', '3D: tata letak sementara (bentuk bangunan umum)'],
    'tour.map.none': ['2D だけ（3D は準備中）', '2D only (3D is coming later)', '仅 2D（3D 准备中）', '2D만(3D는 준비 중)', 'Chỉ 2D (3D đang chuẩn bị)', '2D मात्र (3D तयारी हुँदैछ)', 'Hanya 2D (3D segera hadir)'],
    'tour.other': ['ほかの観光地', 'Other places', '其他景点', '다른 관광지', 'Địa điểm khác', 'अन्य ठाउँहरू', 'Tempat lain'],
    'tour.next': ['次：{name}', 'Next: {name}', '下一个：{name}', '다음: {name}', 'Tiếp theo: {name}', 'अर्को: {name}', 'Berikutnya: {name}'],
    'tour.allVisited': ['すべての地点に行きました', 'You visited every stop', '已到达所有地点', '모든 장소에 갔습니다', 'Bạn đã đến mọi điểm dừng', 'तपाईं सबै ठाउँमा पुग्नुभयो', 'Semua tempat sudah dikunjungi'],
    'tour.retry': ['もう一度 3D を試す', 'Try 3D again', '再试一次 3D', '3D 다시 시도', 'Thử lại 3D', '3D फेरि प्रयास गर्नुहोस्', 'Coba 3D lagi'],
    'tour.fb.lost': ['3D の表示が止まったため、2D で表示しています。', '3D stopped working, so the 2D view is shown.', '3D 显示已停止，因此以 2D 显示。', '3D 표시가 멈춰 2D로 표시합니다.', '3D đã ngừng hoạt động nên đang hiển thị dạng 2D.', '3D रोकिएकाले 2D मा देखाइएको छ।', '3D berhenti bekerja, jadi ditampilkan dalam 2D.'],
    'tour.loadingTip': ['読み込みの間に、マナーを確認しましょう。', 'While it loads, check the manners.', '加载期间，请确认礼仪。', '불러오는 동안 매너를 확인하세요.', 'Trong lúc tải, hãy xem phép lịch sự.', 'लोड हुँदा शिष्टाचार हेर्नुहोस्।', 'Sambil memuat, periksa etikanya.'],
    'tour.priceTbd': ['料金未定（準備中）', 'Price not set yet (coming soon)', '价格未定（准备中）', '요금 미정(준비 중)', 'Chưa có giá (đang chuẩn bị)', 'मूल्य तय भएको छैन (तयारी हुँदैछ)', 'Harga belum ditentukan (segera hadir)'],
    'tour.priceTbdNote': ['開放の料金がまだ決まっていないため、今は開放できません。', 'The unlock price is not decided yet, so this place cannot be unlocked now.', '解锁价格尚未确定，目前无法解锁。', '여는 요금이 아직 정해지지 않아 지금은 열 수 없습니다.', 'Giá mở khóa chưa được quyết định nên hiện chưa thể mở.', 'खोल्ने मूल्य तय नभएकाले अहिले खोल्न सकिँदैन।', 'Harga untuk membuka belum ditentukan, jadi belum bisa dibuka sekarang.'],
    'tour.free': ['無料で開放', 'Unlock for free', '免费解锁', '무료로 열기', 'Mở miễn phí', 'निःशुल्क खोल्नुहोस्', 'Buka gratis'],
    'coin.reason.tourism': ['3D 観光ステージの開放', 'Unlocked a 3D tour stage', '解锁 3D 观光关卡', '3D 관광 스테이지 열기', 'Mở màn du lịch 3D', '3D भ्रमण चरण खोलियो', 'Membuka tahap wisata 3D'],
    'tour.talk.person': ['近くの人と話す', 'Talk to a passerby', '和附近的人交谈', '근처 사람과 대화', 'Nói chuyện với người qua đường', 'नजिकको व्यक्तिसँग कुरा गर्नुहोस्', 'Bicara dengan orang sekitar'],
    'tour.talk.shop': ['お店の人と話す', 'Talk to the shopkeeper', '和店员交谈', '가게 직원과 대화', 'Nói chuyện với người bán hàng', 'पसलका व्यक्तिसँग कुरा गर्नुहोस्', 'Bicara dengan penjaga toko'],
    'tour.dialogue.title': ['日本語で会話', 'Japanese conversation', '日语会话', '일본어 회화', 'Hội thoại tiếng Nhật', 'जापानी संवाद', 'Percakapan bahasa Jepang'],
    'tour.dialogue.prompt': ['返事を日本語で選んでみましょう。', 'Choose a reply in Japanese.', '试着用日语选择回答。', '일본어로 대답을 골라 보세요.', 'Hãy chọn câu trả lời bằng tiếng Nhật.', 'जापानीमा जवाफ छान्नुहोस्।', 'Pilih balasan dalam bahasa Jepang.'],
    'tour.dialogue.good': ['いいですね！自然な返事です。', 'Nice! That is a natural reply.', '很好！这是自然的回答。', '좋아요! 자연스러운 대답이에요.', 'Hay lắm! Câu trả lời tự nhiên.', 'राम्रो! यो स्वाभाविक जवाफ हो।', 'Bagus! Jawaban yang alami.'],
    'tour.dialogue.try': ['別の返事も考えてみましょう。', 'Try another reply.', '再想想别的回答吧。', '다른 대답도 생각해 보세요.', 'Hãy thử câu trả lời khác.', 'अर्को जवाफ सोच्नुहोस्।', 'Coba jawaban lain.'],
    'tour.dialogue.close': ['閉じる', 'Close', '关闭', '닫기', 'Đóng', 'बन्द गर्नुहोस्', 'Tutup'],
    'tour.topic.greeting': ['あいさつ', 'Greetings', '问候', '인사', 'Chào hỏi', 'अभिवादन', 'Salam'],
    'tour.topic.smalltalk': ['雑談', 'Small talk', '闲聊', '잡담', 'Trò chuyện', 'सामान्य कुराकानी', 'Obrolan ringan'],
    'tour.topic.directions': ['道案内', 'Directions', '问路', '길 안내', 'Chỉ đường', 'बाटो सोध्ने', 'Petunjuk arah'],
    'tour.topic.shopping': ['買い物', 'Shopping', '购物', '쇼핑', 'Mua sắm', 'किनमेल', 'Belanja']
  };
  const LANGS = ['ja', 'en', 'zh', 'ko', 'vi', 'ne', 'id'];
  LANGS.forEach((lang, i) => {
    const table = {};
    Object.keys(TEXT).forEach((k) => (table[k] = TEXT[k][i]));
    IJC.i18n.add(lang, table);
  });

  const PRACTICE = [
    { key: 'greeting', reply: 'ようこそ！旅行を楽しんでくださいね。', question: 'こんにちは！日本旅行は初めてですか？', answer: 'はい、初めてです。', choices: ['はい、初めてです。', 'この道をまっすぐです。', 'これを一つください。'], correct: 0 },
    { key: 'smalltalk', reply: 'ええ、散歩にぴったりですね。', question: '今日はいい天気ですね。', answer: 'そうですね。気持ちいいですね。', choices: ['そうですね。気持ちいいですね。', '駅はどこですか？', 'お会計をお願いします。'], correct: 0 },
    { key: 'directions', reply: 'ありがとうございます。助かりました！', question: '駅へはどう行けばいいですか？', answer: 'この道をまっすぐです。', choices: ['この道をまっすぐです。', '今日は初めてです。', 'これをください。'], correct: 0 },
    { key: 'shopping', reply: 'はい、一つですね。ありがとうございます。', question: 'いらっしゃいませ。何をお探しですか？', answer: 'この商品を一つください。', choices: ['この商品を一つください。', 'この道をまっすぐです。', '今日はいい天気ですね。'], correct: 0 }
  ];
  function openPractice(kind) {
    const ui = IJC.ui;
    const dialog = document.createElement('dialog');
    dialog.className = 'tour-dialogue';
    let active = kind === 'shop' ? 3 : 0;
    function draw() {
      const topic = PRACTICE[active];
      dialog.innerHTML = `<h2>${ui.esc(t('tour.dialogue.title'))}</h2>
        <p class="muted">${ui.esc(t('tour.dialogue.prompt'))}</p>
        <div class="tour-dialogue-topics">${PRACTICE.map((x, i) => `<button type="button" class="btn btn-small ${i === active ? 'btn-primary' : 'btn-secondary'}" data-topic="${i}">${ui.esc(t('tour.topic.' + x.key))}</button>`).join('')}</div>
        <p class="tour-dialogue-question"><strong>${ui.esc(topic.key === 'shopping' ? t('tour.talk.shop') : t('tour.talk.person'))}</strong><br>${ui.ruby(topic.question)}</p>
        <div class="tour-dialogue-answers">${topic.choices.map((_, i) => (i + active + 1) % topic.choices.length).map(i => `<button type="button" class="btn btn-secondary" data-answer="${i}">${ui.ruby(topic.choices[i])}</button>`).join('')}</div>
        <p class="tour-dialogue-feedback" aria-live="polite"></p>
        <button type="button" class="btn btn-primary" data-close>${ui.esc(t('tour.dialogue.close'))}</button>`;
      dialog.querySelectorAll('[data-topic]').forEach(b => b.addEventListener('click', () => { active = Number(b.dataset.topic); draw(); }));
      dialog.querySelectorAll('[data-answer]').forEach(b => b.addEventListener('click', () => {
        const good = Number(b.dataset.answer) === topic.correct;
        dialog.querySelector('.tour-dialogue-feedback').innerHTML = `${ui.esc(t(good ? 'tour.dialogue.good' : 'tour.dialogue.try'))}<br>${ui.ruby(good ? topic.reply : topic.answer)}`;
      }));
      dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    }
    draw();
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    (document.fullscreenElement || document.body).append(dialog);
    dialog.showModal();
    return dialog;
  }

  // ---------- この画面だけで使う見た目（共有の css/style.css は変更しない） ----------
  const CSS = `
.tour-view{position:relative;border-radius:var(--radius);overflow:hidden;background:linear-gradient(#cfe3f2,#e8efe0);border:1px solid var(--line)}
.tour-view{scroll-margin-top:76px}
.tour-view.is-3d{height:min(68vh,560px)}
@media (max-width:720px){.tour-view.is-3d{height:calc(100vh - 170px);height:calc(100svh - var(--header-h,52px) - var(--nav-h,64px) - env(safe-area-inset-bottom,0px) - 48px);min-height:320px}}
.tour-view:fullscreen{height:100%!important;border-radius:0;border:0}
.tour-hud .btn[aria-pressed="true"]{background:var(--primary);color:#fff}
.tour-near[hidden],.tour-view [hidden]{display:none!important}
.tour-canvas{display:block;width:100%;height:100%;outline:none;touch-action:none;cursor:grab}
.tour-canvas:active{cursor:grabbing}
.tour-start{padding:20px}
.tour-start ol{margin:8px 0 16px;padding-left:1.4em}
.tour-start li{margin:4px 0}
.tour-hud{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}
.tour-hud>*{pointer-events:auto}
.tour-help{background:rgba(0,0,0,.55);color:#fff;padding:6px 10px;border-radius:8px;font-size:.82rem;line-height:1.4;max-width:70%}
.tour-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:700}
.tour-near{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.tour-stick{position:absolute;left:18px;bottom:18px;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.3);border:2px solid rgba(255,255,255,.8);touch-action:none;display:none}
.tour-stick-knob{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 2px 8px rgba(0,0,0,.25)}
.tour-hud .btn{flex:none;white-space:nowrap;min-height:40px}
@media (max-width:720px){.tour-hud{flex-wrap:wrap;justify-content:flex-end}.tour-help{flex-basis:100%;max-width:none}.tour-hud .spacer{display:none}}
@media (min-width:721px){.tour-view:fullscreen .tour-panel{left:50%}}
@media (pointer:coarse){.tour-stick{display:block}.tour-near{bottom:146px}}
.tour-route{display:grid;gap:10px}
.tour-point{display:flex;gap:12px;align-items:center}
.tour-point .grow{flex:1;min-width:0}
.tour-point .grow p{margin:2px 0 0}
.tour-stamp{flex:none;width:52px;height:52px;border-radius:50%;border:2px dashed var(--line);display:flex;align-items:center;justify-content:center;font-size:1.25rem;font-weight:800;color:var(--muted);background:var(--surface)}
.tour-stamp.is-on{border:3px double #c8342a;color:#c8342a;transform:rotate(-8deg);background:#fff7f4}
.tour-actions{display:flex;gap:8px;flex-wrap:wrap}
.tour-chip{display:inline-block;padding:2px 10px;border-radius:999px;background:var(--surface-2);font-size:.82rem;font-weight:700}
.tour-chip.ok{background:var(--ok-soft);color:var(--ok)}
.tour-backdrop{position:fixed;inset:0;background:rgba(0,0,0,.38);z-index:60}
.tour-panel{position:fixed;left:0;right:0;bottom:0;max-height:86vh;overflow:auto;background:var(--surface);color:var(--ink);border-radius:18px 18px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom,0px));z-index:61;box-shadow:0 -8px 30px rgba(0,0,0,.2)}
@media (min-width:721px){.tour-panel{left:50%;right:auto;bottom:auto;top:50%;transform:translate(-50%,-50%);width:min(580px,92vw);border-radius:18px}}
.tour-panel h2{margin:0 0 6px}
.tour-panel .tour-mission{border:1px solid var(--line);border-radius:var(--radius-sm);padding:12px;margin-top:12px}
.tour-vocab{display:grid;gap:8px}
.tour-vocab .row{gap:8px;flex-wrap:wrap}
.tour-sources li{margin:4px 0;word-break:break-word}
`;

  /**
   * 観光地の情報・切り替え・目的地の案内（css/style.css にまだない部分）。統合後に Claude 1 が css/style.css へ移す。
   * 共有の CSS より後に入るので、同じ強さのセレクタはこちらが勝つ。
   */
  const CSS_EXTRA = `
.tour-dialogue{width:min(94vw,620px);max-height:min(88svh,720px);overflow:auto;border:2px solid #795038;border-radius:22px;background:#fff8e7;color:#403022;padding:18px;box-shadow:0 14px 44px #172a3855}
.tour-dialogue::backdrop{background:#11263899}
.tour-dialogue h2{margin:0 0 6px;font-size:1.2rem}
.tour-dialogue-topics,.tour-dialogue-answers{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.tour-dialogue-question{border-radius:16px;background:#fff;padding:12px;line-height:1.8}
.tour-dialogue-answers{display:grid;grid-template-columns:1fr;}
.tour-dialogue-feedback{min-height:1.5em;font-weight:700;color:#18735e}
.tour-npc-talk{position:absolute;left:10px;top:22%;z-index:2;max-width:min(44%,280px);white-space:normal;line-height:1.2}
.tour-speech{position:absolute;transform:translate(-50%,-100%);box-sizing:border-box;max-width:min(52%,250px);left:clamp(27%,var(--anchor),73%);width:max-content;background:#fff9e8;color:#493222;border:2px solid #75472d;border-radius:16px;padding:6px 10px;font-size:clamp(12px,1.6vw,15px);line-height:1.3;font-weight:bold;text-align:center;overflow-wrap:anywhere;pointer-events:none}
.tour-speech::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border:7px solid transparent;border-top-color:#75472d}
.tour-npc-talk[hidden]{display:none!important}

html.tour-expanded,html.tour-expanded body{overflow:hidden;overscroll-behavior:none}
html.tour-expanded .topbar{visibility:hidden}
.tour-view.is-3d.is-expanded{
  position:fixed;inset:0;z-index:45;margin:0;width:100%;max-width:none;
  height:100vh!important;height:100dvh!important;min-height:0;max-height:none;border:0;border-radius:0;
  --tl:env(safe-area-inset-left,0px);--tr:env(safe-area-inset-right,0px);
  --tt:env(safe-area-inset-top,0px);--tb:env(safe-area-inset-bottom,0px)
}
.tour-view.is-expanded .tour-hud{top:calc(8px + var(--tt));left:calc(8px + var(--tl));right:calc(8px + var(--tr));z-index:4}
.tour-view.is-expanded .tour-stick{left:calc(12px + var(--tl));bottom:calc(12px + var(--tb))}
.tour-view.is-expanded .tour-guide{right:calc(10px + var(--tr));bottom:calc(12px + var(--tb));max-width:calc(100% - 150px - var(--tl) - var(--tr))}
.tour-view.is-expanded .tour-npc-talk{left:calc(10px + var(--tl));top:max(22%,calc(62px + var(--tt)))}
.tour-view.is-expanded .tour-panel{max-height:82dvh}
@media (pointer:coarse),(max-width:720px){
  .tour-view .tour-hud{justify-content:flex-end;gap:6px;flex-wrap:nowrap}
  .tour-view .tour-hud .spacer,.tour-view .tour-hud .compact-label,.tour-view.is-expanded .tour-help{display:none}
  .tour-view .tour-hud .btn{min-height:44px;min-width:44px;padding:0 10px}
  .tour-view .tour-hud [data-act=full]{max-width:calc(100% - 100px);white-space:normal;line-height:1.2}
  .tour-view:not(.is-expanded) .tour-help{position:absolute;right:0;top:50px;max-width:49%;pointer-events:none}
  .tour-view .tour-npc-talk{max-width:45%;top:max(22%,62px)}
  .tour-view.is-expanded .tour-near{bottom:calc(142px + var(--tb));max-width:90%;white-space:normal}
  .tour-view.is-expanded .tour-guide{min-height:44px}
}
@media (orientation:landscape) and (max-height:540px){
  .tour-view.is-expanded .tour-near{left:auto;transform:none;right:calc(10px + var(--tr));bottom:calc(66px + var(--tb));max-width:43%}
  .tour-view.is-expanded .tour-npc-talk{top:calc(10px + var(--tt));max-width:34%}
  .tour-view.is-expanded .tour-hud{left:38%}
  .tour-view.is-expanded .tour-guide{max-width:48%}
  html.tour-expanded .tour-panel{left:50%;right:auto;top:50%;bottom:auto;transform:translate(-50%,-50%);width:80vw;max-height:86dvh}
}

    .screen-tour .card.tour-unlock-target { outline: 3px solid currentColor; outline-offset: 3px; }
.tour-info{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px 16px;margin-bottom:12px}
.tour-info dt{font-size:.78rem;color:var(--muted);margin:0}
.tour-info dd{margin:2px 0 0;font-weight:700}
.tour-switch{display:flex;gap:8px;flex-wrap:wrap}
.tour-switch a{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:4px 12px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-decoration:none;font-weight:700;font-size:.9rem}
.tour-switch a.is-locked{opacity:.7}
.tour-guide{position:absolute;right:10px;bottom:18px;max-width:calc(100% - 150px);min-height:40px;display:flex;align-items:center;gap:8px;padding:6px 12px;border:0;border-radius:999px;background:rgba(0,0,0,.6);color:#fff;font:inherit;font-size:.86rem;font-weight:700;line-height:1.3;text-align:left;white-space:nowrap;cursor:pointer}
.tour-guide>span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis}
.tour-guide-dist{flex:none;font-variant-numeric:tabular-nums}
.tour-guide[disabled]{cursor:default}
.tour-guide-arrow{flex:none;display:inline-block;width:22px;height:22px;line-height:22px;text-align:center;border-radius:50%;background:#f2b134;color:#2b2b2b;font-size:.8rem}
.tour-view .tour-near{bottom:72px}
@media (pointer:coarse){.tour-view .tour-near{bottom:146px}}
.tour-view.is-touch .tour-stick{display:block}
.tour-view.is-touch .tour-near{bottom:146px}
.tour-loading{flex-direction:column;gap:10px;padding:16px;text-align:center;overflow:auto}
.tour-loading ol{margin:0;padding-left:1.4em;text-align:left;font-weight:400;max-width:560px}
.tour-cards-actions{display:flex;gap:8px;flex-wrap:wrap}
.tour-cards-actions>*{flex:1 1 140px}

/* 第 7 期：全画面でないときの配置。3D の枠は画面の高さに合わせ（縦につぶさない）、操作の列は枠の幅で折り返す（画面の幅ではなく）。
   --hud-b は操作の列の下の端（JS が測る）。話しかけるボタン・地図はその下から始まるので重ならない */
.tour-view.is-3d:not(.is-expanded){height:clamp(260px,calc(100vh - var(--header-h,52px) - 40px),680px);height:clamp(260px,calc(100svh - var(--header-h,52px) - 40px),680px);min-height:0}
.tour-view .tour-hud{flex-wrap:wrap;justify-content:flex-end;gap:6px;container-type:inline-size}
.tour-hud-btns{display:flex;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end;gap:6px;max-width:100%;margin-left:auto}
.tour-view .tour-hud .tour-help{position:static;flex:0 1 auto;width:auto;max-width:100%;margin-right:auto;box-sizing:border-box}
.tour-view .tour-hud .btn{display:inline-flex;align-items:center;justify-content:center;line-height:1.2}
.tour-view.is-map .tour-help{display:none}
.tour-view .tour-npc-talk{top:max(22%,var(--hud-b,62px))}
.tour-view .tour-map{top:var(--hud-b,56px)}
.tour-map-bar{flex:none}
.tour-map-canvas{min-height:0}
@container (max-width:620px){.tour-hud .compact-label{display:none}}
@container (max-width:380px){.tour-hud .full-label{display:none}.tour-hud .tour-hud-btns{gap:4px}.tour-view .tour-hud .btn{padding:0 5px;min-width:40px;font-size:.78rem}.tour-view .tour-hud [data-act=people]{padding:0 6px}}
@media (pointer:coarse),(max-width:720px){
  .tour-view.is-3d:not(.is-expanded){height:max(260px,calc(100vh - var(--header-h,52px) - var(--nav-h,64px) - env(safe-area-inset-bottom,0px) - 32px));height:max(260px,calc(100svh - var(--header-h,52px) - var(--nav-h,64px) - env(safe-area-inset-bottom,0px) - 32px))}
  .tour-view:not(.is-expanded) .tour-hud .tour-help{position:static;order:9;flex:1 1 100%;max-width:100%;font-size:.74rem;padding:4px 8px}
  .tour-view .tour-hud [data-act=full]{max-width:none;white-space:nowrap}
  .tour-view .tour-npc-talk{top:max(22%,var(--hud-b,62px))}
}
.tour-view.is-touch .tour-dash{display:block;left:auto;right:calc(10px + var(--tr,0px));bottom:calc(66px + var(--tb,0px))}
@media (max-height:480px){
  .tour-view:not(.is-expanded) .tour-stick{width:88px;height:88px;bottom:10px;left:10px}
  .tour-view:not(.is-expanded) .tour-hud .tour-help{display:none}
  .tour-view.is-touch:not(.is-expanded) .tour-near{left:auto;transform:none;right:76px;bottom:62px;max-width:55%}
  .tour-view.is-touch:not(.is-expanded) .tour-guide{bottom:10px}
  .tour-view.is-touch:not(.is-expanded) .tour-dash{bottom:58px;width:48px;height:48px}
  .tour-map-hint{display:none}
  .tour-view .tour-map:not([hidden]){display:grid;grid-template:minmax(0,1fr) auto/minmax(0,1fr) auto}
  .tour-map-canvas{grid-column:1/-1;height:100%}
  .tour-map-warps{grid-row:2;grid-column:1;padding:6px 10px;align-items:center}
  .tour-map-bar{grid-row:2;grid-column:2}
}
`;

  /** 共有の css/style.css に .tour-* が入ったら（Claude 1 のトークン --header-h があれば）基本の CSS は入れない */
  function injectCss() {
    if (!document.getElementById('tour-style-extra')) {
      const x = document.createElement('style');
      x.id = 'tour-style-extra';
      x.textContent = CSS_EXTRA;
      document.head.appendChild(x);
    }
    if (document.getElementById('tour-style')) return;
    if (getComputedStyle(document.documentElement).getPropertyValue('--header-h').trim()) return;
    const s = document.createElement('style');
    s.id = 'tour-style';
    s.textContent = CSS;
    // 基本の CSS は追加分より前に置く（追加分が後から上書きできるように）
    document.head.insertBefore(s, document.getElementById('tour-style-extra'));
  }

  /** 開放の料金の表示：未定・無料・{n} コイン */
  function priceLabel(st) {
    if (st.price === null) return t('tour.priceTbd');
    if (st.price === 0) return t('tour.free');
    return t('tour.price', { n: st.price.toLocaleString(IJC.i18n.lang) });
  }

  /** 一覧・切り替えから「3D で歩く」を選んだステージ（その画面を開いたら、すぐ 3D を始める） */
  let want3d = null;
  let freeTarget = null;

  /** 3D の地図（専用・仮・なし）。教材の地点 ID から決める */
  function layoutOf(spot) {
    if (!IJC.Tourism3D || !spot) return null;
    return IJC.Tourism3D.layoutFor(spot.id, spot.checkpoints.map((c) => c.id));
  }

  /** 観光地の情報（場所・日本語の目安・難しさ・数・3D の種類） */
  function infoHtml(spot) {
    const ui = IJC.ui;
    const layout = layoutOf(spot);
    const d = Math.max(0, Math.min(3, Number(spot.difficulty) || 0));
    const stars = d ? '★'.repeat(d) + '☆'.repeat(3 - d) : '';
    const map = layout ? (layout.auto ? 'tour.map.auto' : 'tour.map.hand') : 'tour.map.none';
    return `<dl class="tour-info" data-info>
      ${spot.area ? `<div><dt>${ui.esc(t('tour.info.area'))}</dt><dd>${jaText(spot.area)}</dd></div>` : ''}
      ${spot.jlpt ? `<div><dt>${ui.esc(t('tour.info.level'))}</dt><dd>JLPT ${ui.esc(spot.jlpt)}</dd></div>` : ''}
      ${stars ? `<div><dt>${ui.esc(t('tour.info.difficulty'))}</dt><dd aria-label="${d}/3">${stars}</dd></div>` : ''}
      <div><dt>3D</dt><dd data-map="${layout ? (layout.auto ? 'auto' : 'hand') : 'none'}">${ui.esc(t(map))}</dd></div>
      <div style="grid-column:1/-1"><dd class="small">${ui.esc(t('tour.info.count', { a: spot.checkpoints.length, b: (spot.missions || []).length, c: (spot.vocab || []).length }))}</dd></div>
    </dl>`;
  }

  /** 日本語の文（ふりがな付き）＋意味 */
  function jaText(field) {
    const ui = IJC.ui;
    if (field == null) return '';
    if (typeof field === 'string') return ui.ruby(field);
    const m = ui.meaning(field);
    // 訳は日本語の下の行に出す（設定で訳を消せるよう class="meaning" を付ける）
    return `${ui.ruby(field.ja || '')}${m ? `<span class="meaning en" style="display:block">${ui.esc(m)}</span>` : ''}`;
  }

  /** 地点のスタンプ（名前の最初の文字を丸で囲む。オリジナルの簡単な意匠） */
  function stampHtml(name, on) {
    const ch = IJC.ui.plain(name).charAt(0);
    return `<span class="tour-stamp${on ? ' is-on' : ''}" aria-hidden="true">${IJC.ui.esc(on ? ch : '・')}</span>`;
  }

  // ---------- ステージ一覧 ----------
  IJC.screens.tour = {
    nav: 'culture',
    title: () => t('tour.title'),

    render(root) {
      injectCss();
      const ui = IJC.ui;
      const T = IJC.Tourism;
      let asking = null; // 開放の確認を出しているステージ

      function card(st) {
        const spot = T.spot(st.id);
        const name = spot ? spot.title : st.id;
        const unlocked = T.isUnlocked(st.id);
        const head = `
          <div class="row" style="gap:12px;align-items:flex-start">
            <span class="tile-icon" aria-hidden="true">${ui.esc(spot ? spot.icon : '⛩️')}</span>
            <span style="flex:1;min-width:0">
              <strong>${ui.ruby(name)}</strong>
              ${spot ? `<span class="small en" style="display:block">${ui.esc(ui.meaning(spot.subtitle))}</span>
                <span class="small muted" style="display:block">${ui.ruby(spot.area.ja || '')}</span>` : ''}
            </span>
            <span class="tour-chip${unlocked ? ' ok' : ''}">${ui.esc(unlocked ? t('tour.unlocked') : priceLabel(st))}</span>
          </div>`;
        if (!spot) return `<div class="card">${head}<p class="muted small">${ui.esc(t('tour.noData'))}</p></div>`;
        if (unlocked) {
          const p = T.progress(st.id);
          return `<div class="card stack">${head}
            ${spot.summary ? `<p style="margin:0">${jaText(spot.summary)}</p>` : ''}
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <span class="tour-chip">${ui.esc(t('tour.stamps', { n: p.stamps, total: p.stampTotal }))}</span>
              <span class="tour-chip${p.done ? ' ok' : ''}">${ui.esc(t('tour.missions', { n: p.missions, total: p.missionTotal }))}</span>
            </div>
            <p class="small muted" style="margin:0" data-unlocked-note>✓ ${ui.esc(t('tour.unlockedNote'))}</p>
            <div class="tour-cards-actions">
              ${layoutOf(spot) ? `<a class="btn btn-primary" href="#/tour/${encodeURIComponent(st.id)}" data-go3d="${ui.esc(st.id)}">🧭 ${ui.esc(t('tour.start3d'))}</a>` : ''}
              <a class="btn ${layoutOf(spot) ? 'btn-secondary' : 'btn-primary'}" href="#/tour/${encodeURIComponent(st.id)}" data-enter="${ui.esc(st.id)}">${ui.esc(t('tour.enter'))} →</a>
            </div>
          </div>`;
        }
        if (st.price === null) {
          // 料金未定：開放できない（勝手な金額で開放しない）
          return `<div class="card stack" data-price-tbd="${ui.esc(st.id)}">${head}
            ${spot.summary ? `<p style="margin:0">${jaText(spot.summary)}</p>` : ''}
            <p class="small muted" style="margin:0">${ui.esc(t('tour.priceTbdNote'))}</p>
            <button type="button" class="btn btn-secondary btn-block" data-unlock="${ui.esc(st.id)}" disabled>🔒 ${ui.esc(t('tour.priceTbd'))}</button>
          </div>`;
        }
        const short = T.shortfall(st.id);
        const have = IJC.Coins.earned();
        const ask = asking === st.id && !short
          ? `<div class="notice notice-info stack" style="display:block" data-ask>
              <p style="margin:0"><strong>${ui.esc(t('tour.unlockAsk', { n: st.price.toLocaleString(IJC.i18n.lang), name: ui.plain(name) }))}</strong></p>
              <p class="small" style="margin:6px 0 0">${ui.esc(t('tour.after', { n: (have - st.price).toLocaleString(IJC.i18n.lang) }))}</p>
              <p class="small muted" style="margin:6px 0 0">${ui.esc(t('tour.unlockNote'))}</p>
              <div class="tour-actions" style="margin-top:10px">
                <button type="button" class="btn btn-primary" data-confirm="${ui.esc(st.id)}">${ui.esc(t('tour.unlockDo'))}</button>
                <button type="button" class="btn btn-secondary" data-cancel>${ui.esc(t('tour.cancel'))}</button>
              </div>
            </div>`
          : '';
        return `<div class="card stack">${head}
          ${spot.summary ? `<p style="margin:0">${jaText(spot.summary)}</p>` : ''}
          ${short ? `<div class="row" style="gap:8px;flex-wrap:wrap">
              <p class="small muted" style="margin:0;flex:1">${ui.esc(t('tour.need', { n: short.toLocaleString(IJC.i18n.lang) }))}</p>
              <a class="btn btn-secondary btn-small" href="#/learn" data-earn>📘 ${ui.esc(t('tour.earn'))}</a>
            </div>` : ''}
          ${ask || `<button type="button" class="btn btn-primary btn-block" data-unlock="${ui.esc(st.id)}" ${short ? 'disabled' : ''}>🔓 ${ui.esc(priceLabel(st))}</button>`}
        </div>`;
      }

      function draw() {
        root.innerHTML = `
          ${ui.head(t('tour.title'), '#/explore')}
          <p class="muted">${ui.esc(t('tour.lead'))}</p>
          <div class="row" style="flex-wrap:wrap;gap:8px">
            ${['famous','anime'].map(cat => `<button type="button" class="btn btn-secondary" data-jump-tour="${cat}" style="flex:1 1 140px;white-space:normal;min-height:44px">${cat==='anime'?'🎬':'🗾'} ${ui.esc(t('tour.cat.'+cat))} (${T.stages(cat).length})</button>`).join('')}
          </div>
          <details class="small" style="margin:12px 0;overflow-wrap:anywhere">
            <summary style="cursor:pointer;padding:8px 0">© OpenStreetMap contributors · 国土地理院 · PLATEAU</summary>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a> ·
            <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>
            <p>出典：<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院（標高タイル・シームレス空中写真）</a>を加工</p>
            <p>出典：<a href="https://www.mlit.go.jp/plateau/" target="_blank" rel="noopener">国土交通省 3D都市モデル（Project PLATEAU）</a> 鎌倉市（2024年度）、新宿区・世田谷区・秩父市・台東区・大阪市中央区（2025年度）。建物の形状・高さなどを加工して作成。</p>
            ${['kamakura-koko-mae','suga-jinja','toyosato-school','shimokitazawa','chichibu-bridge'].filter(id => T.spot(id)).map(id => `<p><a download href="tools/blender/fields/geo/${id}.geo.json">${ui.esc(ui.plain(T.spot(id).title))} ↓ JSON (ODbL 1.0)</a></p>`).join('')}
          </details>
          <p class="small"><strong>🪙 ${ui.esc(t('tour.coins', { n: IJC.Coins.earned().toLocaleString(IJC.i18n.lang) }))}</strong></p>
          <div class="section">
            <h2 tabindex="-1" style="scroll-margin-top:80px" data-tour-group="famous">🗾 ${ui.esc(t('tour.cat.famous'))}</h2>
            <div class="stack">${T.stages('famous').length ? T.stages('famous').map(card).join('') : `<div class="card muted" data-nodata>${ui.esc(t('tour.noData'))}</div>`}</div>
          </div>
          <div class="section">
            <h2 tabindex="-1" style="scroll-margin-top:80px" data-tour-group="anime">🎬 ${ui.esc(t('tour.cat.anime'))}</h2>
            <div class="stack">${T.stages('anime').length ? T.stages('anime').map(card).join('') : `<div class="card muted" style="opacity:.7">${ui.esc(t('tour.soon'))}</div>`}</div>
          </div>`;
        root.querySelectorAll('[data-jump-tour]').forEach(b => b.onclick = () => {
          const heading = root.querySelector('[data-tour-group="' + b.dataset.jumpTour + '"]');
          heading.focus({preventScroll:true});
          heading.scrollIntoView({block:'start'});
        });
        root.querySelectorAll('[data-unlock]').forEach((b) => b.addEventListener('click', () => {
          const st = T.stage(b.dataset.unlock);
          if (st && st.price === 0) {
            // 無料：コインを使わないので確認なしで開放する
            b.disabled = true;
            const result = T.unlock(st.id);
            if (result.ok) ui.toast('🔓 ' + t('tour.unlockedToast', { name: ui.plain(T.spot(st.id).title) }), 3000);
            draw();
            return;
          }
          asking = b.dataset.unlock;
          draw();
          const yes = root.querySelector('[data-confirm]');
          if (yes) yes.focus();
        }));
        root.querySelectorAll('[data-go3d]').forEach((a) => a.addEventListener('click', () => {
          want3d = a.dataset.go3d;
        }));
        root.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => {
          asking = null;
          draw();
        }));
        root.querySelectorAll('[data-confirm]').forEach((b) => b.addEventListener('click', () => {
          b.disabled = true; // 二重に押しても 1 回だけ
          const id = b.dataset.confirm;
          const r = T.unlock(id);
          asking = null;
          if (r.ok) {
            const spot = T.spot(id);
            ui.toast('🔓 ' + t('tour.unlockedToast', { name: ui.plain(spot ? spot.title : id) }), 3000);
          }
          draw();
        }));
      }

      draw();
      // Router が先頭に戻してから、今回の無料リンクの対象だけを案内する。
      const target = freeTarget;
      freeTarget = null;
      if (target && T.stage(target)?.price === 0) {
        const button = Array.from(root.querySelectorAll('[data-unlock]'))
          .find(b => b.dataset.unlock === target && !b.disabled);
        if (button) {
          button.closest('.card').classList.add('tour-unlock-target');
          requestAnimationFrame(() => {
            if (!button.isConnected) return;
            button.focus({ preventScroll: true });
            button.scrollIntoView({ block: 'center' });
          });
        }
      }
    }
  };

  // ---------- ステージ ----------

  // Keep the renderer and pointer handlers alive in both fullscreen modes.
  // Esc は 3D を終わる（onExit）。ブラウザーの全画面では Esc が全画面の解除に使われるので、ボタン以外で解除されたら Esc とみなす。
  function bindFullscreen(view, button, onExit) {
    let active = true;
    let byButton = false;
    const busy = () => !!document.querySelector('.tour-dialogue[open],.tour-panel');
    function display(expanded) {
      const restoring = !expanded && active && view.classList.contains('is-expanded');
      view.classList.toggle('is-expanded', expanded);
      document.documentElement.classList.toggle('tour-expanded', expanded);
      button.setAttribute('aria-pressed', String(expanded));
      const word = t(expanded ? 'tour.restore' : 'tour.fullscreen');
      button.innerHTML = (expanded ? '↙' : '⛶') + '<span class="full-label"> ' + IJC.ui.esc(word) + '</span>';
      button.setAttribute('aria-label', word);
      // Rotation can move the inline view above the visible part of the page.
      if (restoring) requestAnimationFrame(() => {
        if (active && !view.classList.contains('is-expanded')) view.scrollIntoView({ block: 'start' });
      });
    }
    function sync() {
      const on = document.fullscreenElement === view;
      const escaped = !on && active && !byButton && view.classList.contains('is-expanded') && !busy();
      display(on);
      if (on) navigator.keyboard?.lock?.(['Escape']).catch(() => {});   // 使えるブラウザーでは Esc をそのまま受け取る
      else byButton = false;
      if (escaped) onExit();
    }
    function leave() {
      byButton = !!document.fullscreenElement;
      if (document.fullscreenElement === view) document.exitFullscreen().catch(sync);
      else display(false);
    }
    async function toggle() {
      if (view.classList.contains('is-expanded')) return leave();
      if (view.requestFullscreen && document.fullscreenEnabled !== false) {
        try {
          await view.requestFullscreen();
          return;
        } catch {
          // Embedded browsers can expose the API but reject the request.
        }
      }
      if (active) display(true);
    }
    function escape(event) {
      if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing || !active || busy()) return;
      const el = event.target;
      if (el && el.closest && el.closest('dialog[open],input,textarea,select')) return;
      event.preventDefault();
      onExit();
    }
    button.addEventListener('click', toggle);
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('keydown', escape);
    return () => {
      active = false;
      document.removeEventListener('fullscreenchange', sync);
      document.removeEventListener('keydown', escape);
      button.removeEventListener('click', toggle);
      if (document.fullscreenElement === view) document.exitFullscreen().catch(() => {});
      display(false);
    };
  }

  IJC.screens.tourStage = {
    nav: 'culture',
    title: (p) => {
      const spot = IJC.Tourism.spot(p.stageId);
      return spot ? spot.title : t('tour.title');
    },

    render(root, params) {
      injectCss();
      const ui = IJC.ui;
      const T = IJC.Tourism;
      const stageId = params.stageId;
      const auto3d = want3d === stageId; // 一覧・切り替えから「3D で歩く」で来たか
      want3d = null;
      const stage = T.stage(stageId);
      const spot = T.spot(stageId);
      if (!stage || !spot) {
        root.innerHTML = `${ui.head(t('tour.title'), '#/tour')}<div class="card empty">${ui.esc(t(stage ? 'tour.noData' : 'common.notFound'))}</div>`;
        return;
      }
      if (!T.isUnlocked(stageId)) {
        root.innerHTML = `${ui.head(spot.title, '#/tour')}
        ${IJC.Shiba.line(15)}<div class="card empty">${ui.esc(t('tour.locked'))}
          ${stage.price === null ? `<p class="small">${ui.esc(t('tour.priceTbdNote'))}</p>` : ''}
          <p><a class="btn btn-primary" href="#/tour">🔓 ${ui.esc(priceLabel(stage))}</a></p></div>`;
        if (stage.price === 0) {
          let requested = false;
          root.querySelector('.empty a.btn-primary').addEventListener('click', e => {
            requested = !e.defaultPrevented && !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey;
          });
          return () => {
            if (requested && location.hash === '#/tour') freeTarget = stageId;
          };
        }
        return;
      }

      const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      let mode = 'start';      // 'start' | 'loading' | '3d' | '2d'
      let fallback = '';       // 2D になった理由
      let unbindFullscreen = null;
      let ctrl = null;         // 3D の操作
      let near = null;
      let disposed = false;
      let panel = null;
      let lastFocus = null;
      let practiceDialog = null;
      let chosen = null; // 地図で選んだ目的地（スタンプを押すまで）

      const cpName = (id) => {
        const cp = spot.checkpoints.find((c) => c.id === id);
        return cp ? cp.name : id;
      };

      // ---- 進み具合 ----
      function visit(id) {
        // スタンプだけ保存できたときは、再訪で未保存の訪問ミッションを再試行する。
        if (!T.hasStamp(stageId, id)) {
          if (!T.stamp(stageId, id)) return false;
          ui.toast('🏮 ' + t('tour.stampGot', { name: ui.plain(cpName(id)) }), 2600);
          if (ctrl) ctrl.setStamped(id);
        }
        const visits = T.missionsAt(stageId, id).filter((m) => m.type === 'visit');
        visits.forEach((m) => complete(m.id));
        drawProgress();
        return visits.every((m) => T.isMissionDone(stageId, m.id));
      }

      function complete(missionId) {
        if (!T.completeMission(stageId, missionId)) return;
        ui.toast('🎉 ' + t('tour.missionDone'), 2600);
        if (T.progress(stageId).done) ui.toast((spot.icon || '🎉') + ' ' + t('tour.cleared', { name: ui.plain(spot.title) }), 4000);
        drawProgress();
      }

      // ---- 画面の骨組み ----
      root.innerHTML = `
        ${ui.head(spot.title, '#/tour')}
        ${IJC.Shiba.line(15)}
        ${spot.summary ? `<p>${jaText(spot.summary)}</p>` : ''}
        ${infoHtml(spot)}
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px" data-progress></div>
        <p class="small muted" style="margin:0 0 12px">✓ ${ui.esc(t('tour.unlockedNote'))}</p>
        <div class="tour-view" data-view></div>
        <p class="small muted" style="margin:8px 0 0">${ui.esc(t('tour.noGps'))}</p>
        ${spot.status === 'draft' ? `<div class="notice notice-info section"><span aria-hidden="true">📝</span><span>${ui.esc(t('tour.draft'))}</span></div>` : ''}
        <div class="section">
          <h2>${ui.esc(t('tour.points'))}</h2>
          <div class="tour-route" data-route></div>
        </div>
        <div class="section" data-culture></div>
        <div class="section" data-vocab></div>
        <div class="section" data-sources></div>
        <div class="section" data-switch></div>`;
      const view = root.querySelector('[data-view]');
      // 3D の地図（専用・仮）がある観光地か（ない観光地は 2D だけで学ぶ）
      const layout = layoutOf(spot);
      const has3d = !!layout;
      const hasPoint = (id) => !!(layout && layout.points[id]);
      let guideTimer = 0;
      let hudWatch = null;

      function drawProgress() {
        if (disposed) return;
        const p = T.progress(stageId);
        root.querySelector('[data-progress]').innerHTML = `
          <span class="tour-chip">${ui.esc(t('tour.stamps', { n: p.stamps, total: p.stampTotal }))}</span>
          <span class="tour-chip${p.done ? ' ok' : ''}">${ui.esc(t('tour.missions', { n: p.missions, total: p.missionTotal }))}</span>`;
        drawRoute();
      }

      function drawRoute() {
        const box = root.querySelector('[data-route]');
        box.innerHTML = spot.checkpoints.map((cp, i) => {
          const on = T.hasStamp(stageId, cp.id);
          const ms = T.missionsAt(stageId, cp.id);
          const done = ms.filter((m) => T.isMissionDone(stageId, m.id)).length;
          return `<div class="card tour-point" data-cp="${ui.esc(cp.id)}">
            ${stampHtml(cp.name, on)}
            <div class="grow">
              <strong>${i + 1}. ${ui.ruby(cp.name)}</strong>
              ${ms.length ? ` <span class="tour-chip${done === ms.length ? ' ok' : ''}">${ui.esc(t('tour.mission'))} ${done}/${ms.length}</span>` : ''}
              <p class="small">${jaText(cp.note)}</p>
            </div>
            <div class="tour-actions">
              <button type="button" class="btn btn-secondary btn-small" data-examine="${ui.esc(cp.id)}">${ui.esc(t('tour.examine'))}</button>
              ${mode === '3d' && hasPoint(cp.id) ? `<button type="button" class="btn btn-secondary btn-small" data-goto="${ui.esc(cp.id)}">${ui.esc(t('tour.goTo'))}</button>` : ''}
            </div>
          </div>`;
        }).join('');
        box.querySelectorAll('[data-examine]').forEach((b) => b.addEventListener('click', () => {
          const id = b.dataset.examine;
          // 3D で歩いていないときは、調べた地点を「訪れた」ことにする（2D でも全部学べるように）
          if (mode !== '3d' || !hasPoint(id)) visit(id);
          openPanel(id, b);
        }));
        box.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => {
          if (!ctrl) return;
          ctrl.goTo(b.dataset.goto);
          view.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }));
      }

      // ---- 3D／2D の表示 ----
      function drawStart() {
        view.classList.remove('is-3d');
        view.innerHTML = `
          <div class="tour-start">
            <h2>🙏 ${ui.esc(t('tour.manners'))}</h2>
            <ol>${(spot.manners || []).map((m) => `<li>${jaText(m.text)}</li>`).join('')}</ol>
            ${fallback ? `<div class="notice notice-info"><span aria-hidden="true">ℹ️</span><span>${ui.esc(t('tour.fb.' + fallback))}</span></div>` : ''}
            ${has3d ? '' : `<p class="small">${ui.esc(t('tour.only2d'))}</p>`}
            <div class="tour-actions" style="margin-top:12px">
              ${fallback || !has3d ? '' : `<button type="button" class="btn btn-primary" data-act="3d">🧭 ${ui.esc(t('tour.start3d'))}</button>`}
              <button type="button" class="btn ${fallback || !has3d ? 'btn-primary' : 'btn-secondary'}" data-act="2d">🗺️ ${ui.esc(t('tour.start2d'))}</button>
              ${has3d && (fallback === 'load' || fallback === 'lost') ? `<button type="button" class="btn btn-secondary" data-act="retry">🔄 ${ui.esc(t('tour.retry'))}</button>` : ''}
            </div>
            ${has3d ? `<p class="small muted" style="margin:12px 0 0">${ui.esc(t('tour.notice3d'))}</p>` : ''}
          </div>`;
        const b3 = view.querySelector('[data-act="3d"]');
        if (b3) b3.addEventListener('click', start3d);
        const br = view.querySelector('[data-act="retry"]');
        if (br) br.addEventListener('click', () => {
          fallback = '';
          start3d();
        });
        view.querySelector('[data-act="2d"]').addEventListener('click', () => start2d(''));
      }

      function start2d(reason) {
        stop3d();
        mode = '2d';
        fallback = reason || fallback;
        drawStart();
        drawRoute();
        root.querySelector('[data-route]').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      function start3d() {
        if (!has3d) return start2d('');
        const ok = IJC.Tourism3D.check();
        if (!ok.ok) {
          fallback = ok.reason === 'off' ? '' : 'webgl';
          start2d(fallback);
          return;
        }
        mode = 'loading';
        view.classList.add('is-3d');
        view.innerHTML = `<div class="tour-loading">
            <strong role="status">${ui.esc(t('tour.loading'))}</strong>
            ${(spot.manners || []).length ? `<span class="small">${ui.esc(t('tour.loadingTip'))}</span>
              <ol class="small">${spot.manners.map((m) => `<li>${ui.ruby(m.text.ja || '')}</li>`).join('')}</ol>` : ''}
            <button type="button" class="btn btn-secondary btn-small" data-act="2d">🗺️ ${ui.esc(t('tour.start2d'))}</button>
          </div>`;
        view.querySelector('[data-act="2d"]').addEventListener('click', () => start2d(''));
        // 通信が遅い・止まったときは 2D にする（あとで「もう一度 3D を試す」でやり直せる）
        const timer = setTimeout(() => {
          if (!disposed && mode === 'loading') start2d('load');
        }, LOAD_TIMEOUT);
        IJC.Tourism3D.load(stageId).then(() => {
          clearTimeout(timer);
          if (disposed || mode !== 'loading') return;
          view.innerHTML = '';
          try {
            ctrl = IJC.Tourism3D.create(view, {
              stageId,
              layout,
              ariaLabel: ui.plain(spot.title) + ' 3D',
              checkpoints: spot.checkpoints.map((cp) => ({ id: cp.id, label: ui.plain(cp.name), stamped: T.hasStamp(stageId, cp.id) })),
              lowPower: T.lowPower(),
              people: T.people(),
              sky: T.sky(),
              mapText: { title: t('tour.map'), hint: t('tour.mapHint'), warp: t('tour.warp'), close: t('tour.close') },
              onPick: (id) => { chosen = id; updateGuide(); },
              onWarp: (id) => ui.toast('✨ ' + t('tour.warped', { name: ui.plain(cpName(id)) }), 1800),
              onArrive: visit,
              onNear: showNear,
              onNpcNear: showNpc,
              onMap: (open) => {
                view.classList.toggle('is-map', open);
                view.querySelector('[data-act="map"]')?.setAttribute('aria-pressed', String(open));
                measureHud();
              },
              onTalk: () => view.querySelector('[data-talk-npc]')?.click(),
              guidance: (id) => {
                const cp = spot.checkpoints.find(c => c.id === id);
                if (cp) return ui.plain(IJC.i18n.pickUi(cp.note));
                const next = nextPoint();
                return next ? t('tour.next', { name: ui.plain(cpName(next)) }) : t('tour.allVisited');
              },
              onInteract: (id) => openPanel(id),
              onLost: () => {
                if (!disposed) start2d('lost');
              }
            });
          } catch (e) {
            console.warn('[tour] 3D failed', e);
            ctrl = null;
            start2d('webgl');
            return;
          }
          mode = '3d';
          // タッチの端末：スティックを出し、「調べる」をスティックの上に置く（(pointer: coarse) と同じ配置）
          view.classList.toggle('is-touch', coarse);
          const hud = ui.html(`
            <div class="tour-hud">
              <div class="tour-help">${ui.esc(t(coarse ? 'tour.help.touch' : 'tour.help.pc'))}</div>
              <div class="tour-hud-btns">
              <button type="button" class="btn btn-secondary btn-small" data-act="people" title="${ui.esc(t('tour.peopleHint'))}">👥<span class="compact-label"> ${ui.esc(t('tour.people'))}：</span><span data-people-label>${ui.esc(t('tour.people.' + T.people()))}</span></button>
              <button type="button" class="btn btn-secondary btn-small" data-act="sky" aria-label="${ui.esc(t('tour.sky') + '：' + t('tour.sky.' + T.sky()))}" title="${ui.esc(t('tour.skyHint'))}"><span data-sky-icon>${SKY_ICON[T.sky()]}</span><span class="compact-label"> <span data-sky-label>${ui.esc(t('tour.sky.' + T.sky()))}</span></span></button>
              <button type="button" class="btn btn-secondary btn-small" data-act="map" aria-pressed="false" aria-label="${ui.esc(t('tour.map'))}">🗺️<span class="compact-label"> ${ui.esc(t('tour.map'))}</span></button>
              <button type="button" class="btn btn-secondary btn-small" data-act="light" aria-label="${ui.esc(t('tour.light'))}" aria-pressed="${T.lowPower()}" title="${ui.esc(t('tour.lightHint'))}">🪶<span class="compact-label"> ${ui.esc(t('tour.light'))}</span></button>
              <button type="button" class="btn btn-secondary btn-small" data-act="full" aria-pressed="false" aria-label="${ui.esc(t('tour.fullscreen'))}">⛶<span class="full-label"> ${ui.esc(t('tour.fullscreen'))}</span></button>
              <button type="button" class="btn btn-secondary btn-small" data-act="exit" aria-label="${ui.esc(t('tour.exit3d'))}">✕<span class="compact-label"> ${ui.esc(t('tour.exit3d'))}</span></button>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-small tour-npc-talk" data-talk-npc hidden></button>
            <button type="button" class="btn btn-secondary tour-dash" data-act="dash" aria-pressed="false" aria-label="${ui.esc(t('tour.dash'))}">🏃</button>
            <button type="button" class="btn btn-primary tour-near" data-near hidden></button>
            <button type="button" class="tour-guide" data-guide></button>`);
          view.appendChild(hud);
          measureHud();
          if (window.ResizeObserver) {
            hudWatch = new ResizeObserver(measureHud);
            hudWatch.observe(view.querySelector('.tour-hud'));
          }
          const npcButton = view.querySelector('[data-talk-npc]');
          npcButton.addEventListener('click', () => {
            if (practiceDialog || npcButton.hidden) return;
            ctrl?.setPaused(true);
            practiceDialog = openPractice(npcButton.dataset.kind);
            practiceDialog.addEventListener('close', () => { practiceDialog = null; ctrl?.setPaused(false); }, { once: true });
          });
          showNpc(ctrl?.nearNPC());
          view.querySelector('[data-guide]').addEventListener('click', () => {
            const id = nextPoint();
            if (id && ctrl) ctrl.goTo(id);
          });
          updateGuide();
          guideTimer = setInterval(updateGuide, 250);
          view.querySelector('[data-act="exit"]').addEventListener('click', exit3d);
          // マウスで押したあとは 3D に戻す（ボタンに残ると Space がダッシュにならない）
          hud.addEventListener('click', (e) => {
            if (e.detail && mode === '3d' && !panel && !practiceDialog) view.querySelector('.tour-canvas')?.focus({ preventScroll: true });
          });
          view.querySelector('[data-near]').addEventListener('click', () => near && openPanel(near));
          const peopleBtn = view.querySelector('[data-act="people"]');
          peopleBtn.addEventListener('click', () => {
            const order = ['many', 'few', 'none'];
            const v = order[(order.indexOf(T.people()) + 1) % order.length];
            T.setPeople(v);
            if (ctrl) ctrl.setPeople(v);
            peopleBtn.querySelector('[data-people-label]').textContent = t('tour.people.' + v);
          });
          const skyBtn = view.querySelector('[data-act="sky"]');
          skyBtn.addEventListener('click', () => {
            const order = Object.keys(SKY_ICON);
            const v = order[(order.indexOf(T.sky()) + 1) % order.length];
            T.setSky(v);
            if (ctrl) ctrl.setSky(v);
            skyBtn.querySelector('[data-sky-icon]').textContent = SKY_ICON[v];
            skyBtn.querySelector('[data-sky-label]').textContent = t('tour.sky.' + v);
            skyBtn.setAttribute('aria-label', t('tour.sky') + '：' + t('tour.sky.' + v));
          });
          const mapBtn = view.querySelector('[data-act="map"]');
          mapBtn.addEventListener('click', () => ctrl?.toggleMap());
          const dashBtn = view.querySelector('[data-act="dash"]');
          dashBtn.addEventListener('click', () => {
            const v = dashBtn.getAttribute('aria-pressed') !== 'true';
            dashBtn.setAttribute('aria-pressed', String(v));
            ctrl?.setDash(v);
          });
          view.querySelector('[data-act="light"]').addEventListener('click', (e) => {
            const v = !T.lowPower();
            T.setLowPower(v);
            if (ctrl) ctrl.setLowPower(v);
            e.currentTarget.setAttribute('aria-pressed', String(v));
          });
          unbindFullscreen = bindFullscreen(view, view.querySelector('[data-act="full"]'), exit3d);
          drawRoute();
          // ヘッダーとスマートフォンの下のナビに隠れないよう、3D の枠を画面に合わせる
          view.scrollIntoView({ block: 'start' });
          const cv = view.querySelector('.tour-canvas');
          if (cv) cv.focus({ preventScroll: true });
        }).catch((e) => {
          clearTimeout(timer);
          console.warn('[tour] 3D load failed', e);
          if (!disposed && mode === 'loading') start2d('load');
        });
      }

      /** 操作の列の下の端（CSS の --hud-b）：ボタンが 2 段になっても、下の物と重ならない */
      function measureHud() {
        const h = view.querySelector('.tour-hud');
        if (h) view.style.setProperty('--hud-b', (h.offsetTop + h.offsetHeight + 8) + 'px');
      }

      function showNear(id) {
        near = id;
        const b = view.querySelector('[data-near]');
        if (!b) return;
        b.hidden = !id;
        if (id) b.textContent = '🔍 ' + t('tour.open', { name: ui.plain(cpName(id)) });
      }

      function showNpc(kind) {
        const button = view.querySelector('[data-talk-npc]');
        if (!button) return;
        button.hidden = !kind;
        button.dataset.kind = kind || '';
        button.textContent = kind ? '💬 ' + t(kind === 'shop' ? 'tour.talk.shop' : 'tour.talk.person') : '';
      }

      /** 次に行く地点（順番どおりで、まだスタンプのない、3D に目印のある地点） */
      function nextPoint() {
        if (chosen && !T.hasStamp(stageId, chosen) && hasPoint(chosen)) return chosen;
        chosen = null;
        const cp = spot.checkpoints.find((c) => !T.hasStamp(stageId, c.id) && hasPoint(c.id));
        return cp ? cp.id : null;
      }

      /** 目的地の案内（向きの矢印と距離）。3D の間だけ 0.25 秒ごとに書き直す */
      function updateGuide() {
        const b = view.querySelector('[data-guide]');
        if (!b || !ctrl) return;
        const id = nextPoint();
        const g = id && ctrl.guide(id);
        b.disabled = !g;
        b.dataset.target = id || '';
        b.innerHTML = g
          ? `<span class="tour-guide-arrow" aria-hidden="true" style="transform:rotate(${Math.round((g.turn * 180) / Math.PI)}deg)">▲</span><span class="tour-guide-dist">${Math.round(g.dist)} m</span><span>${ui.esc(t('tour.next', { name: ui.plain(cpName(id)) }))}</span>`
          : `<span class="tour-guide-arrow" aria-hidden="true">✓</span><span>${ui.esc(t('tour.allVisited'))}</span>`;
      }

      /** 3D を終わって、始める前の画面に戻る（終わるボタン・Esc） */
      function exit3d() {
        if (mode !== '3d') return;
        stop3d();
        mode = 'start';
        drawStart();
        drawRoute();
        view.querySelector('[data-act="3d"]')?.focus({ preventScroll: true });
      }

      function stop3d() {
        clearInterval(guideTimer);
        guideTimer = 0;
        practiceDialog?.close();
        practiceDialog = null;
        unbindFullscreen?.();
        unbindFullscreen = null;
        if (ctrl) ctrl.dispose();
        ctrl = null;
        near = null;
        hudWatch?.disconnect();
        hudWatch = null;
        view.classList.remove('is-3d', 'is-touch', 'is-map');
      }

      // ---- 地点のパネル（解説・ミッション） ----
      function closePanel() {
        if (!panel) return;
        panel.forEach((el) => el.remove());
        panel = null;
        document.removeEventListener('keydown', onPanelKey, true);
        if (ctrl) ctrl.setPaused(false);
        if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
        else {
          const cv = view.querySelector('.tour-canvas');
          if (cv) cv.focus({ preventScroll: true });
        }
      }

      function onPanelKey(e) {
        if (!panel) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closePanel();
          return;
        }
        // Tab キーのフォーカスをパネルの中だけで回す
        if (e.key === 'Tab') {
          const items = Array.from(panel[1].querySelectorAll('button:not([disabled]), a[href], summary, [tabindex="0"]'));
          if (!items.length) return;
          const first = items[0];
          const last = items[items.length - 1];
          const inside = panel[1].contains(document.activeElement);
          if (e.shiftKey && (document.activeElement === first || !inside)) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
            e.preventDefault();
            first.focus();
          }
        }
      }

      function openPanel(id, from) {
        const cp = spot.checkpoints.find((c) => c.id === id);
        if (!cp || disposed) return;
        closePanel();
        lastFocus = from || document.activeElement;
        if (ctrl) ctrl.setPaused(true);
        const back = document.createElement('div');
        back.className = 'tour-backdrop';
        back.addEventListener('click', closePanel);
        const box = document.createElement('div');
        box.className = 'tour-panel';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', ui.plain(cp.name));
        // 全画面の 3D の中でもパネルが見えるよう、全画面の要素の中に出す
        (document.fullscreenElement || document.body).append(back, box);
        panel = [back, box];
        document.addEventListener('keydown', onPanelKey, true);
        drawPanel(cp, box);
      }

      function drawPanel(cp, box) {
        const on = T.hasStamp(stageId, cp.id);
        const ms = T.missionsAt(stageId, cp.id);
        box.innerHTML = `
          <div class="row" style="gap:12px;align-items:center">
            ${stampHtml(cp.name, on)}
            <h2 style="flex:1">${ui.ruby(cp.name)}</h2>
            <button type="button" class="icon-btn" data-close aria-label="${ui.esc(t('tour.close'))}">✕</button>
          </div>
          <p>${jaText(cp.note)} ${ui.speakBtn(ui.kana(cp.note.ja || ''))}</p>
          ${ms.map((m) => `
            <div class="tour-mission" data-mission="${ui.esc(m.id)}">
              <div class="row" style="gap:8px">
                <strong>🎯 ${ui.esc(t('tour.mission'))} ${m.order}：${ui.ruby(m.title)}</strong>
                ${T.isMissionDone(stageId, m.id) ? `<span class="tour-chip ok">✓ ${ui.esc(t('tour.done'))}</span>` : ''}
              </div>
              <p class="small" style="margin:6px 0">${jaText(m.goal)}</p>
              <div data-body>${m.type === 'visit'
                ? `<p class="small muted">${ui.esc(t('tour.visit'))}</p>`
                : `<button type="button" class="btn btn-primary btn-small" data-run="${ui.esc(m.id)}">${ui.esc(t('common.start'))}</button>`}</div>
            </div>`).join('')}
          <div style="margin-top:16px"><button type="button" class="btn btn-secondary btn-block" data-close>${ui.esc(t('tour.close'))}</button></div>`;
        box.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closePanel));
        box.querySelectorAll('[data-run]').forEach((b) => b.addEventListener('click', () => {
          const m = ms.find((x) => x.id === b.dataset.run);
          runMission(m, box.querySelector(`[data-mission="${m.id}"] [data-body]`), () => drawPanel(cp, box));
        }));
        const first = box.querySelector('[data-run], [data-close]');
        if (first) first.focus({ preventScroll: true });
      }

      /** ミッションを実行する（会話・クイズ・解説） */
      function runMission(m, body, redraw) {
        const finish = () => {
          complete(m.id);
          redraw();
        };
        if (m.type === 'conversation') {
          const conv = (spot.conversations || []).find((c) => c.id === m.ref);
          if (conv) return runConversation(conv, body, finish);
        } else if (m.type === 'quiz') {
          const q = (spot.quiz || []).find((x) => x.id === m.ref);
          if (q) return runQuiz(q, body, finish);
        } else if (m.type === 'culture') {
          const c = (spot.culture || []).find((x) => x.id === m.ref);
          if (c) return runCulture(c, body, finish);
        }
        body.innerHTML = `<p class="small muted">${ui.esc(t('common.notFound'))}</p>`;
        return null;
      }

      function runConversation(conv, body, done) {
        let i = 0;
        function step() {
          const s = conv.steps[i];
          const opts = ui.shuffle(s.choices);
          body.innerHTML = `
            <div class="small muted">${ui.esc(t('quiz.count', { n: i + 1, total: conv.steps.length }))}</div>
            ${s.situation ? `<p class="situation">📍 ${ui.ruby(s.situation)}</p>` : ''}
            ${s.line ? `<div class="bubble"><span class="bubble-who">${ui.ruby(s.speaker || conv.partner)}</span><span class="text">${ui.ruby(s.line)}${ui.meaning(s) ? `<span class="en" style="display:block">${ui.esc(ui.meaning(s))}</span>` : ''}</span>${ui.speakBtn(ui.kana(s.line))}</div>` : ''}
            <p class="quiz-q">${ui.esc(t('talk.yourReply'))}</p>
            <div class="choices">${opts.map((c, k) => `<button type="button" class="choice" data-k="${k}">${ui.ruby(c.text)}<span class="mark" aria-hidden="true"></span></button>`).join('')}</div>
            <div class="feedback" aria-live="polite"></div>`;
          body.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
            const c = opts[Number(b.dataset.k)];
            const fb = body.querySelector('.feedback');
            if (c.ok) {
              body.querySelectorAll('.choice').forEach((x) => (x.disabled = true));
              b.classList.add('is-correct');
              b.querySelector('.mark').textContent = '✓';
              IJC.services.speech.speak(ui.kana(c.text));
              const last = i === conv.steps.length - 1;
              fb.innerHTML = `<div class="fb fb-ok"><strong>✓ ${ui.esc(t('talk.good'))}</strong>${c.hint ? `<p>${ui.ruby(c.hint)}</p>` : ''}</div>
                <button type="button" class="btn btn-primary btn-block" data-next>${ui.esc(last ? t('tour.done') : t('quiz.next'))} →</button>`;
              const nx = fb.querySelector('[data-next]');
              nx.addEventListener('click', () => {
                i++;
                if (i < conv.steps.length) step();
                else done();
              });
              nx.focus({ preventScroll: true });
            } else {
              b.disabled = true;
              b.classList.add('is-wrong');
              b.querySelector('.mark').textContent = '✗';
              fb.innerHTML = `<div class="fb fb-ng"><strong>✗ ${ui.esc(t('talk.tryAgain'))}</strong>${c.hint ? `<p>${ui.ruby(c.hint)}</p>` : ''}</div>`;
            }
          }));
        }
        step();
      }

      function runQuiz(q, body, done) {
        const order = ui.shuffle(q.choices.map((_, k) => k));
        body.innerHTML = `
          <p class="quiz-q">${ui.ruby(q.q)}</p>
          <div class="choices">${order.map(k => `<button type="button" class="choice" data-k="${k}">${ui.ruby(q.choices[k])}<span class="mark" aria-hidden="true"></span></button>`).join('')}</div>
          <div class="feedback" aria-live="polite"></div>`;
        body.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
          const k = Number(b.dataset.k);
          const fb = body.querySelector('.feedback');
          if (k === q.answer) {
            body.querySelectorAll('.choice').forEach((x) => (x.disabled = true));
            b.classList.add('is-correct');
            b.querySelector('.mark').textContent = '✓';
            fb.innerHTML = `<div class="fb fb-ok"><strong>✓ ${ui.esc(t('quiz.correct'))}</strong><p>${jaText(q.explain)}</p></div>
              <button type="button" class="btn btn-primary btn-block" data-next>${ui.esc(t('tour.done'))} →</button>`;
            const nx = fb.querySelector('[data-next]');
            nx.addEventListener('click', done);
            nx.focus({ preventScroll: true });
          } else {
            b.disabled = true;
            b.classList.add('is-wrong');
            b.querySelector('.mark').textContent = '✗';
            fb.innerHTML = `<div class="fb fb-ng"><strong>✗ ${ui.esc(t('quiz.wrong'))}</strong><p>${ui.esc(t('talk.tryAgain'))}</p></div>`;
          }
        }));
      }

      function runCulture(c, body, done) {
        body.innerHTML = `
          <h3 style="margin:8px 0 4px">${ui.ruby(c.title)}</h3>
          <p>${jaText(c.text)} ${ui.speakBtn(ui.kana(c.text.ja || ''))}</p>
          <button type="button" class="btn btn-primary btn-block" data-next>✓ ${ui.esc(t('culture.read'))}</button>`;
        const nx = body.querySelector('[data-next]');
        nx.addEventListener('click', done);
        nx.focus({ preventScroll: true });
      }

      // ---- 文化の解説・単語・出典 ----
      function drawExtras() {
        const srcById = new Map((IJC.data.tourism.sources || []).map((s) => [s.id, s]));
        root.querySelector('[data-culture]').innerHTML = `
          <h2>${ui.esc(t('tour.culture'))}</h2>
          <div class="stack">${(spot.culture || []).map((c) => `
            <details class="card"><summary><strong>${ui.ruby(c.title)}</strong></summary>
              <p>${jaText(c.text)} ${ui.speakBtn(ui.kana(c.text.ja || ''))}</p>
            </details>`).join('')}</div>`;
        root.querySelector('[data-vocab]').innerHTML = `
          <h2>${ui.esc(t('tour.vocab'))}</h2>
          <div class="tour-vocab">${(spot.vocab || []).map((v) => `
            <div class="card row">
              <span style="flex:1;min-width:0"><strong>${ui.ruby(v.jp)}</strong>
                ${v.jlpt && v.jlpt !== '-' ? `<span class="tour-chip">${ui.esc(v.jlpt)}</span>` : ''}
                ${ui.meaningHtml(v.meaning, 'span')}</span>
              ${ui.speakBtn(ui.kana(v.jp))}
              ${ui.addWordBtn(ui.plain(v.jp), ui.kana(v.jp), ui.meaning(v.meaning))}
            </div>`).join('')}</div>`;
        const used = new Set();
        [spot.checkpoints, spot.culture, spot.manners].forEach((list) => (list || []).forEach((x) => (x.sources || []).forEach((s) => used.add(s))));
        const srcs = Array.from(used).map((id) => srcById.get(id)).filter(Boolean);
        root.querySelector('[data-sources]').innerHTML = srcs.length ? `
          <h2>${ui.esc(t('tour.sources'))}</h2>
          <ul class="small tour-sources">${srcs.map((s) => `
            <li>${/^https:\/\//.test(s.url) ? `<a href="${ui.esc(s.url)}" target="_blank" rel="noopener noreferrer">${ui.esc(s.title)}</a>` : ui.esc(s.title)}
              （${ui.esc(t('tour.checked', { d: s.checkedAt }))}）${s.note && /要再確認/.test(s.note) ? ' ⚠️' : ''}</li>`).join('')}</ul>` : '';
      }

      // ---- ほかの観光地への切り替え ----
      function drawSwitch() {
        const others = T.stages().filter((st) => st.id !== stageId);
        const box = root.querySelector('[data-switch]');
        if (!others.length) {
          box.remove();
          return;
        }
        box.innerHTML = `<h2>${ui.esc(t('tour.other'))}</h2>
          <nav class="tour-switch" aria-label="${ui.esc(t('tour.other'))}">${others.map((st) => {
            const sp = T.spot(st.id);
            const open = T.isUnlocked(st.id);
            return `<a href="#/tour/${encodeURIComponent(st.id)}" data-switch-to="${ui.esc(st.id)}" class="${open ? '' : 'is-locked'}">
              <span aria-hidden="true">${ui.esc(sp.icon || '📍')}</span>${ui.ruby(sp.title)}${open ? '' : ` <span aria-hidden="true">🔒</span><span class="sr-only">（${ui.esc(priceLabel(st))}）</span>`}</a>`;
          }).join('')}</nav>`;
        box.querySelectorAll('[data-switch-to]').forEach((a) => a.addEventListener('click', () => {
          // 3D で歩いていたら、切り替えた先でも 3D で始める
          want3d = (mode === '3d' || mode === 'loading') ? a.dataset.switchTo : null;
        }));
      }

      drawStart();
      drawProgress();
      drawExtras();
      drawSwitch();
      if (auto3d && has3d) start3d();

      // 画面を離れるとき：3D・パネル・イベントを片付ける
      return () => {
        disposed = true;
        closePanel();
        stop3d();
      };
    }
  };
})();
