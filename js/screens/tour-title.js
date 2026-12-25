/**
 * 3D 日本観光の専用タイトル画面（#/tour-title）。
 * - 3D 日本観光の入口（a[href="#/tour-title"]）を押すと、今の画面をフェードアウトしてここへ来る。
 * - 表示時にタイトルコール（audio/tourism-title-call.mp3）を自動再生する。
 * - スピーカーボタンは何度でも再生でき、連打で重ねて再生される。
 * - START は1回だけ反応し、フェードアウトして既存の観光地選択画面（#/tour）へ進む。
 * 観光データ・3D・料金の処理は変更しない（tour.js の画面へ進むだけ）。
 */
(function () {
  'use strict';

  const SRC = 'audio/tourism-title-call.mp3';
  const FADE = 380;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t = (k, v) => IJC.t(k, v);
  // 作品名（固有名）なので全言語で日本語表記。説明文・ボタンのラベルは7言語で切り替える。
  const NAME = ['しばこしと征く', '日本旅行'];

  IJC.i18n.add('ja', { 'tourTitle.call': 'タイトルコールを聞く' });
  IJC.i18n.add('en', { 'tourTitle.call': 'Play the title call' });
  IJC.i18n.add('zh', { 'tourTitle.call': '播放标题语音' });
  IJC.i18n.add('ko', { 'tourTitle.call': '타이틀 콜 듣기' });
  IJC.i18n.add('vi', { 'tourTitle.call': 'Nghe lời chào tiêu đề' });
  IJC.i18n.add('ne', { 'tourTitle.call': 'शीर्षक आवाज सुन्नुहोस्' });
  IJC.i18n.add('id', { 'tourTitle.call': 'Putar suara judul' });

  // 毎回新しい Audio を作るので、連打すると重ねて再生される。
  function play(audio) {
    try {
      const a = audio || new Audio(SRC);
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      return a;
    } catch (e) { return null; }
  }

  // 入口のタップ中に無音で再生を始めておき、表示時に頭から鳴らす（スマホの自動再生制限対策）。
  let primed = null;
  function prime() {
    try {
      primed = new Audio(SRC);
      primed.muted = true;
      const p = primed.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { primed = null; }
  }

  function clearFade() { document.body.classList.remove('tt-fading'); }

  // 入口：フェードアウトしてから専用タイトルへ。
  document.addEventListener('click', (e) => {
    const link = e.target.closest && e.target.closest('a[href="#/tour-title"]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (document.body.classList.contains('tt-fading')) return;
    prime();
    if (reduced()) { IJC.Router.go('/tour-title'); return; }
    document.body.classList.add('tt-fading');
    setTimeout(() => {
      if (document.body.classList.contains('tt-fading')) IJC.Router.go('/tour-title');
    }, FADE);
  });
  window.addEventListener('hashchange', () => setTimeout(clearFade, 0));

  // 横長（1600×300）で描き、中央の 560 幅（鳥居・富士山・五重塔）がどの画面幅でも見えるようにする。
  const ART = `<svg class="tt-art" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
    <path d="M660 300 L790 92 Q800 78 810 92 L940 300Z" fill="#5b6f9c"/>
    <path d="M756 146 L790 92 Q800 78 810 92 L844 146 Q832 138 822 150 Q812 136 800 148 Q788 136 778 150 Q768 138 756 146Z" fill="#f4f1ff"/>
    <path d="M0 300 V230 Q200 206 420 228 T820 236 T1200 222 T1600 228 V300Z" fill="#2c3d6b"/>
    <g fill="#d8432f">
      <rect x="566" y="186" width="9" height="84"/><rect x="633" y="186" width="9" height="84"/>
      <path d="M548 176 Q604 166 660 176 L657 186 Q604 178 551 186Z"/><rect x="557" y="196" width="94" height="7"/>
      <rect x="600" y="186" width="7" height="11"/>
    </g>
    <g fill="#24345f">
      <rect x="1000" y="132" width="8" height="140"/>
      <path d="M970 158 h68 l-11 -11 h-46z"/><path d="M975 188 h58 l-10 -11 h-38z"/>
      <path d="M979 216 h50 l-9 -10 h-32z"/><path d="M982 244 h44 l-8 -9 h-28z"/>
      <rect x="986" y="244" width="36" height="30"/>
    </g>
    <path d="M0 300 V262 Q400 244 800 262 T1600 256 V300Z" fill="#1b2747"/>
    <g class="tt-lanterns">
      <g transform="translate(712 62)"><ellipse rx="13" ry="18" cy="16" fill="#ff7a45"/><rect x="-8" y="-2" width="16" height="4" fill="#3b2a3f"/><rect x="-8" y="32" width="16" height="4" fill="#3b2a3f"/></g>
      <g transform="translate(892 50)"><ellipse rx="11" ry="15" cy="13" fill="#ffb347"/><rect x="-7" y="-2" width="14" height="4" fill="#3b2a3f"/><rect x="-7" y="26" width="14" height="4" fill="#3b2a3f"/></g>
    </g>
  </svg>`;

  IJC.screens.tourTitle = {
    nav: 'explore',
    title: () => NAME.join(''),
    render(root) {
      const ui = IJC.ui;
      document.body.classList.add('tt-page');
      root.innerHTML = `<div class="tt-world">
        <a class="tt-back" href="#/explore" aria-label="${ui.esc(t('common.back'))}" title="${ui.esc(t('common.back'))}"><span aria-hidden="true">←</span></a>
        <button type="button" class="tt-call" aria-label="${ui.esc(t('tourTitle.call'))}" title="${ui.esc(t('tourTitle.call'))}"><span aria-hidden="true">🔊</span></button>
        ${[[12, 22], [26, 12], [72, 16], [88, 28], [48, 8], [60, 26]].map(([x, y], i) => `<i class="tt-star" style="left:${x}%;top:${y}%;animation-delay:-${i * 0.7}s"></i>`).join('')}
        <div class="tt-center">
          <p class="tt-kicker" lang="en">3D JAPAN TOUR</p>
          <h1 class="tt-logo" lang="ja"><span>${NAME[0]}</span><span>${NAME[1]}</span></h1>
          <p class="tt-sub">${ui.esc(t('tour.lead'))}</p>
          <button type="button" class="tt-start" lang="${IJC.i18n.lang === 'my' ? 'my' : 'en'}">${IJC.i18n.lang === 'my' ? 'စတင်ရန်' : 'START'}</button>
        </div>
        ${ART}
      </div>`;
      const world = root.querySelector('.tt-world');
      const start = root.querySelector('.tt-start');
      root.querySelector('.tt-call').onclick = () => play();

      // 表示時の自動再生。入口から来たときは無音で始めた音声を頭から鳴らす。
      clearFade();
      const auto = primed;
      primed = null;
      if (auto) {
        try { auto.pause(); auto.currentTime = 0; auto.muted = false; } catch (e) { /* 音声なし */ }
        play(auto);
      } else {
        play(); // 直接開いた場合、ブラウザーが拒否したら無音のまま（スピーカーで再生できる）
      }

      let leaving = 0;
      start.onclick = () => {
        if (leaving) return;
        start.disabled = true;
        start.setAttribute('aria-busy', 'true');
        world.classList.add('tt-leaving');
        leaving = setTimeout(() => { leaving = -1; IJC.Router.go('/tour'); }, reduced() ? 0 : FADE);
      };
      return () => {
        if (leaving > 0) clearTimeout(leaving);
        document.body.classList.remove('tt-page');
        clearFade();
      };
    }
  };
})();
