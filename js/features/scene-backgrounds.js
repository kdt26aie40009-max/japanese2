/**
 * 画面の背景（ショップの type: 'scene'）。
 * - 通常タイトル（#/title）・3D 日本旅行タイトル（#/tour-title）・ホーム（#/）に個別に設定できる。
 * - 設定値は js/core/shop.js の Shop.scene(slot) / Shop.setScene(slot, id)。未設定なら各画面の初期背景。
 * - 購入前のプレビュー（ScenePreview.open）もここで行う。
 * 画像は icons/scenes/*.svg（このアプリ用に作成したオリジナル）。
 */
(function () {
  'use strict';

  const L = ['ja', 'en', 'zh', 'ko', 'vi', 'ne', 'id'];
  const T = {
    'shop.type.scene': ['画面の背景', 'Screen backgrounds', '画面背景', '화면 배경', 'Hình nền màn hình', 'स्क्रिनको पृष्ठभूमि', 'Latar layar'],
    'shop.desc.scene': [
      '一度交換すれば、タイトル・3D旅行タイトル・ホームに何度でも無料で設定できます。',
      'Exchange once, then use it on the title, 3D tour title and home screens as often as you like for free.',
      '兑换一次后，可以免费多次设置到标题画面、3D旅行标题画面和首页。',
      '한 번 교환하면 타이틀, 3D 여행 타이틀, 홈 화면에 몇 번이든 무료로 설정할 수 있어요.',
      'Đổi một lần là có thể đặt miễn phí bao nhiêu lần tùy thích cho màn hình tiêu đề, tiêu đề du lịch 3D và trang chủ.',
      'एक पटक साटेपछि शीर्षक, 3D यात्रा शीर्षक र गृह स्क्रिनमा जति पटक पनि निःशुल्क राख्न सकिन्छ।',
      'Tukar sekali, lalu pasang di layar judul, judul tur 3D, dan beranda sesering apa pun secara gratis.'
    ],
    'shop.item.scene-sakura-namiki': ['桜並木', 'Cherry blossom avenue', '樱花大道', '벚꽃길', 'Con đường hoa anh đào', 'चेरी फूलको बाटो', 'Jalan pohon sakura'],
    'shop.item.scene-natsu-hanabi': ['夏の花火大会', 'Summer fireworks festival', '夏日烟花大会', '여름 불꽃놀이 축제', 'Lễ hội pháo hoa mùa hè', 'गर्मीको आतिशबाजी महोत्सव', 'Festival kembang api musim panas'],
    'shop.item.scene-kyoto-momiji': ['京都の紅葉', 'Autumn leaves in Kyoto', '京都的红叶', '교토의 단풍', 'Lá đỏ mùa thu ở Kyoto', 'क्योटोको शरद ऋतुका रङ्गीन पात', 'Daun musim gugur di Kyoto'],
    'shop.item.scene-yukigeshiki': ['雪景色', 'Snowy landscape', '雪景', '설경', 'Cảnh tuyết', 'हिउँको दृश्य', 'Pemandangan salju'],
    'shop.item.scene-hoshizora-fuji': ['星空と富士山', 'Starry sky and Mt. Fuji', '星空与富士山', '별하늘과 후지산', 'Bầu trời sao và núi Phú Sĩ', 'ताराले भरिएको आकाश र फुजी हिमाल', 'Langit berbintang dan Gunung Fuji'],
    'shop.item.scene-washitsu-teien': ['和室と日本庭園', 'Japanese room and garden', '和室与日式庭园', '다다미방과 일본 정원', 'Phòng kiểu Nhật và vườn Nhật', 'जापानी कोठा र जापानी बगैँचा', 'Ruang Jepang dan taman Jepang'],
    'shop.scene.preview': ['プレビュー', 'Preview', '预览', '미리보기', 'Xem trước', 'पूर्वावलोकन', 'Pratinjau'],
    'shop.scene.previewNote': ['交換する前に、それぞれの画面での見た目を確かめられます。', 'See how it looks on each screen before you exchange.', '兑换前可以先看看在各个画面上的效果。', '교환하기 전에 각 화면에서 어떻게 보이는지 확인할 수 있어요.', 'Xem trước hình nền trên từng màn hình trước khi đổi.', 'साट्नुअघि हरेक स्क्रिनमा कस्तो देखिन्छ हेर्नुहोस्।', 'Lihat tampilannya di setiap layar sebelum menukar.'],
    'shop.scene.where': ['設定する画面（変更は無料）', 'Use on (free to change)', '设置到（更换免费）', '적용할 화면 (변경 무료)', 'Dùng cho (đổi miễn phí)', 'कहाँ राख्ने (परिवर्तन निःशुल्क)', 'Pasang di (gratis diganti)'],
    'shop.scene.slot.title': ['通常タイトル', 'Title screen', '标题画面', '타이틀 화면', 'Màn hình tiêu đề', 'शीर्षक स्क्रिन', 'Layar judul'],
    'shop.scene.slot.tour': ['3D日本旅行タイトル', '3D Japan tour title', '3D日本旅行标题', '3D 일본 여행 타이틀', 'Tiêu đề du lịch Nhật Bản 3D', '3D जापान यात्रा शीर्षक', 'Judul tur Jepang 3D'],
    'shop.scene.slot.home': ['ホーム画面', 'Home screen', '首页', '홈 화면', 'Trang chủ', 'गृह स्क्रिन', 'Beranda'],
    'shop.scene.settings': ['背景の設定', 'Background settings', '背景设置', '배경 설정', 'Cài đặt hình nền', 'पृष्ठभूमि सेटिङ', 'Pengaturan latar'],
    'shop.scene.default': ['初期背景', 'Default', '默认背景', '기본 배경', 'Mặc định', 'पूर्वनिर्धारित', 'Bawaan'],
    'shop.scene.reset': ['初期背景に戻す', 'Restore default', '恢复默认背景', '기본 배경으로 되돌리기', 'Khôi phục mặc định', 'पूर्वनिर्धारितमा फर्काउनुहोस्', 'Kembalikan bawaan'],
    'shop.scene.resetDone': ['初期背景に戻しました', 'Default background restored', '已恢复默认背景', '기본 배경으로 되돌렸어요', 'Đã khôi phục hình nền mặc định', 'पूर्वनिर्धारित पृष्ठभूमि फर्काइयो', 'Latar bawaan dikembalikan'],
    'shop.scene.setDone': ['「{name}」を{slot}に設定しました', 'Set “{name}” on the {slot}', '已将“{name}”设置到{slot}', '「{name}」을(를) {slot}에 설정했어요', 'Đã đặt “{name}” cho {slot}', '“{name}” {slot}मा राखियो', '“{name}” dipasang di {slot}'],
    'shop.scene.useHere': ['この画面に設定する', 'Use on this screen', '设置到这个画面', '이 화면에 설정', 'Dùng cho màn hình này', 'यो स्क्रिनमा राख्नुहोस्', 'Pasang di layar ini'],
    'shop.scene.inUse': ['この画面に設定中', 'In use on this screen', '正在这个画面使用', '이 화면에서 사용 중', 'Đang dùng cho màn hình này', 'यो स्क्रिनमा प्रयोगमा', 'Sedang dipakai di layar ini'],
    'shop.scene.close': ['閉じる', 'Close', '关闭', '닫기', 'Đóng', 'बन्द गर्नुहोस्', 'Tutup']
  };
  L.forEach((lang, i) => {
    const dict = {};
    Object.keys(T).forEach((k) => { dict[k] = T[k][i]; });
    IJC.i18n.add(lang, dict);
  });

  const t = (k, v) => IJC.t(k, v);
  // CSS 変数の url() は使う側のスタイルシート（css/）基準で解決されるため、文書基準の絶対 URL にする
  const url = (item) => `url("${new URL(item.value, document.baseURI).href}")`;
  const current = (slot) => (IJC.Shop ? IJC.Shop.scene(slot) : null);

  /** 画面の描画のあとに背景を足す。元の後片付け（関数）も必ず呼ぶ */
  function after(name, apply) {
    const screen = IJC.screens[name];
    if (!screen || screen.sceneWrapped) return;
    const render = screen.render;
    screen.render = function (root, params) {
      const done = render.call(this, root, params);
      const undo = apply(root);
      if (!undo) return done;
      return () => {
        try { undo(); } finally { if (typeof done === 'function') done(); }
      };
    };
    screen.sceneWrapped = true;
  }

  function onWorld(selector, slot) {
    return (root) => {
      const item = current(slot);
      const world = root.querySelector(selector);
      if (!item || !world) return null;
      world.classList.add('scene-on');
      world.dataset.scene = item.id;
      world.style.setProperty('--scene', url(item));
      return null;
    };
  }

  // ホームは画面全体の後ろに固定の層を置く（#app のアニメーションに影響されないよう body の直下）
  function homeLayer() {
    const item = current('home');
    document.querySelectorAll('.scene-home-layer').forEach((el) => el.remove());
    document.body.classList.toggle('scene-home', !!item);
    if (!item) return () => {};
    const layer = document.createElement('div');
    layer.className = 'scene-home-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.dataset.scene = item.id;
    layer.style.setProperty('--scene', url(item));
    document.body.prepend(layer);
    return () => {
      layer.remove();
      document.body.classList.remove('scene-home');
    };
  }

  // app.js のホーム描画の差し込みは後片付けの関数を引き継がないため、遷移後にも確かめて外す
  function sweep() {
    if (document.querySelector('#app > [data-screen="home"]')) return;
    document.querySelectorAll('.scene-home-layer').forEach((el) => el.remove());
    document.body.classList.remove('scene-home');
  }

  function install() {
    window.addEventListener('hashchange', () => setTimeout(sweep, 0));
    after('title', onWorld('.sk-world', 'title'));
    after('tourTitle', onWorld('.tt-world', 'tour'));
    after('home', homeLayer);
  }

  /* ---------- プレビュー ---------- */
  function mock(slot) {
    const ui = IJC.ui;
    if (slot === 'title') {
      return `<div class="scene-mock-title"><strong lang="en">It’s Japanese<br>culture!!</strong><span class="scene-mock-start" lang="en">START</span></div>`;
    }
    if (slot === 'tour') {
      return `<div class="scene-mock-tour"><small lang="en">3D JAPAN TOUR</small><strong lang="ja">しばこしと征く<br>日本旅行</strong><span class="scene-mock-start" lang="en">START</span></div>`;
    }
    return `<div class="scene-mock-home"><b>${ui.esc(t('home.hello'))}</b><i></i><i></i><i class="short"></i></div>`;
  }

  const ScenePreview = {
    /** item：プレビューする背景。slot：最初に見せる画面 */
    open(item, slot = 'title', onChange) {
      const ui = IJC.ui;
      const Shop = IJC.Shop;
      document.querySelectorAll('dialog.scene-dialog').forEach((d) => d.remove());
      const dlg = document.createElement('dialog');
      dlg.className = 'scene-dialog';
      dlg.setAttribute('aria-label', t('shop.scene.preview') + '：' + t('shop.item.' + item.id));
      let active = Shop.SCENE_SLOTS.includes(slot) ? slot : 'title';

      function draw() {
        const owned = Shop.owns(item.id);
        const using = owned && Shop.scene(active) && Shop.scene(active).id === item.id;
        dlg.innerHTML = `
          <div class="scene-dialog-head">
            <strong>${ui.esc(t('shop.item.' + item.id))}</strong>
            <button type="button" class="btn btn-secondary btn-small" data-close>${ui.esc(t('shop.scene.close'))}</button>
          </div>
          <p class="small muted">${ui.esc(t('shop.scene.previewNote'))}</p>
          <div class="tabs tabs-scroll" role="group" aria-label="${ui.esc(t('shop.scene.where'))}">
            ${Shop.SCENE_SLOTS.map((s) => `<button type="button" class="tab" data-slot="${s}" aria-pressed="${s === active}">${ui.esc(t('shop.scene.slot.' + s))}</button>`).join('')}
          </div>
          <div class="scene-mock" data-slot="${active}" style="--scene:${ui.esc(url(item))}" role="img" aria-label="${ui.esc(t('shop.item.' + item.id) + '・' + t('shop.scene.slot.' + active))}">${mock(active)}</div>
          ${owned ? `<div class="row scene-dialog-foot">
            ${using ? `<span class="chip chip-ok">✓ ${ui.esc(t('shop.scene.inUse'))}</span>`
              : `<button type="button" class="btn btn-primary btn-small" data-use>${ui.esc(t('shop.scene.useHere'))}</button>`}
          </div>` : `<p class="small scene-dialog-foot">🪙 ${item.price}</p>`}`;
        dlg.querySelector('[data-close]').onclick = () => dlg.close();
        dlg.querySelectorAll('[data-slot]').forEach((b) => { b.onclick = () => { active = b.dataset.slot; draw(); }; });
        const use = dlg.querySelector('[data-use]');
        if (use) use.onclick = () => {
          if (!Shop.setScene(active, item.id)) return;
          ui.toast('✓ ' + t('shop.scene.setDone', { name: t('shop.item.' + item.id), slot: t('shop.scene.slot.' + active) }));
          draw();
          if (onChange) onChange();
        };
      }
      draw();
      dlg.addEventListener('close', () => dlg.remove());
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
      document.body.appendChild(dlg);
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      return dlg;
    }
  };

  IJC.ScenePreview = ScenePreview;
  IJC.SceneBackgrounds = { install, homeLayer };
  install();
})();
