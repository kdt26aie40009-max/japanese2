/** 起動処理 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /**
   * ナビの区分。feature を付けた項目は data/features.js で有効なときだけ表示する
   * （交流 = 掲示板は、安全対策が整って有効にするまで出さない）。
   */
  const NAV = [
    { id: 'home', href: '#/', icon: '🏠', label: 'nav.home' },
    { id: 'learn', href: '#/learn', icon: '📘', label: 'nav.learn' },
    { id: 'explore', href: '#/explore', icon: '🧭', label: 'nav.explore' },
    { id: 'community', href: '#/community', icon: '💬', label: 'nav.community', feature: 'board' },
    { id: 'mypage', href: '#/me', icon: '👤', label: 'nav.mypage' }
  ];

  /** 既存画面の nav（culture・record・settings）を、どの区分で光らせるか */
  const NAV_GROUP = { culture: 'explore', record: 'mypage', settings: 'mypage' };

  function featureOn(id) {
    const f = (IJC.data.features || []).find((x) => x.id === id);
    return !!(f && f.enabled);
  }

  // 記事の形式、各言語の訳、出典を検証する。
  IJC.netCultureEnabled = function () {
    const articles = IJC.data.netCulture;
    const flag = IJC.data.features?.find(f => f.id === 'net-culture');
    if (flag?.enabled !== true || !Array.isArray(articles) || !articles.length ||
        typeof IJC.screens.netCulture?.render !== 'function' ||
        typeof IJC.screens.netCultureDetail?.render !== 'function') return false;
    const ids = new Set();
    const text = value => typeof value === 'string' && value.trim().length > 0;
    const complete = copy => ['title', 'body', 'origin', 'era', 'note'].every(k => text(copy?.[k])) &&
      Array.isArray(copy.examples) && copy.examples.length > 0 && copy.examples.every(text);
    return articles.every(a => {
      if (!a || typeof a.id !== 'string' || !/^net-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.id) ||
          ids.has(a.id) || !text(a.category) || !text(a.reading) || !complete(a) ||
          !['en', 'zh', 'ko', 'vi', 'ne', 'id'].every(lang => complete(a.meaning?.[lang])) ||
          !Number.isInteger(a.period?.from) || (a.period.to !== null &&
          (!Number.isInteger(a.period.to) || a.period.to < a.period.from))) return false;
      ids.add(a.id);
      // 確認中の記事も掲載し、確認記録がある場合は日付を検証する。
      if (a.reviewedOn != null) {
        if (!text(a.reviewedOn) || !/^\d{4}-\d{2}-\d{2}$/.test(a.reviewedOn)) return false;
        const date = new Date(a.reviewedOn + 'T00:00:00Z');
        if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== a.reviewedOn) return false;
      }
      return Array.isArray(a.sources) && a.sources.length > 0 &&
        a.sources.every(s => text(s?.title) && text(s.url) && /^https:\/\/[^\s]+$/.test(s.url));
    });
  };

  function netCultureRedirect({ id }) {
    if (!IJC.netCultureEnabled()) return '/culture';
    if (id && !IJC.data.netCulture.some(article => article.id === id)) return '/net-culture';
    return null;
  }

  /** 画面の一覧（URL → 画面） */
  const ROUTES = [
    ['/', 'home'],
    ['/lens', 'lens'],
    ['/language', 'language'],
    ['/learn', 'learn'],
    ['/explore', 'explore'],
    ['/guide', 'tourismGuide', 'tourism'],
    ['/guide/:id', 'tourismSpot', 'tourism'],
    ['/tour', 'tour', 'town-3d'],
    ['/tour-title', 'tourTitle', 'town-3d'],
    ['/tour/:stageId', 'tourStage', 'town-3d'],
    ['/me', 'mypage'],
    ['/levels', 'levels'],
    ['/level/:levelId', 'level'],
    ['/stage/:levelId/:stageId', 'stage'],
    ['/stage/:levelId/:stageId/:step', 'stage'],
    ['/quiz', 'quiz'],
    ['/quiz/:mode', 'quizRun'],
    ['/game/:kind', 'game'],
    ['/result', 'result'],
    ['/review', 'review'],
    ['/words', 'words'],
    ['/talk', 'talk'],
    ['/talk/:id', 'talkRun'],
    ['/topics', 'topics'],
    ['/topics/:id', 'topicDetail'],
    ['/topics/:id/talk', 'topicTalk'],
    ['/easy', 'easy'],
    ['/culture', 'culture'],
    ['/culture/:id', 'cultureDetail'],
    ['/calendar', 'calendar'],
    ['/goals', 'goals'],
    ['/badges', 'badges'],
    ['/profile', 'profile'],
    ['/plans', 'plans'],
    ['/plans/new', 'planNew'],
    ['/shop', 'shop'],
    ['/settings', 'settings']
  ];

  /** 設定（言語・ふりがな・テーマなど）を画面に反映する */
  IJC.applySettings = function () {
    const st = IJC.Store.state;
    const s = st.settings;
    IJC.i18n.setLang(s.lang || 'ja');
    IJC.BGM?.sync();
    document.documentElement.dataset.font = s.textSize;
    document.body.classList.toggle('no-furigana', !s.furigana);
    document.body.classList.toggle('no-meaning', !s.meaning);
    // ショップで装備したテーマ
    const theme = IJC.shopValue ? IJC.shopValue('theme') : '';
    if (theme) document.body.dataset.theme = theme;
    else delete document.body.dataset.theme;
    buildNav();
  };

  function buildNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    nav.setAttribute('aria-label', t('nav.menu'));
    nav.innerHTML = NAV.filter((n) => !n.feature || featureOn(n.feature)).map((n) =>
      `<a href="${n.href}" data-nav="${n.id}"><span class="nav-icon" aria-hidden="true">${n.icon}</span><span>${IJC.ui.esc(t(n.label))}</span></a>`
    ).join('');
    const brand = document.querySelector('.brand');
    if (brand) {
      const label = brand.querySelector('span:not(.brand-mark)');
      if (label) label.textContent = IJC.i18n.lang === 'my' ? 'အစမ်းသုံး မီနူး' : '試遊メニュー';
      brand.setAttribute('aria-label', IJC.i18n.lang === 'my' ? 'အစမ်းသုံး မီနူး' : t('nav.home'));
    }
    if (IJC.Router && IJC.Router.updateNav && IJC.Router.active) IJC.Router.updateNav(IJC.Router.active);
  }

  function globalHandlers() {
    document.addEventListener('click', (e) => {
      // 🔊 読み上げ
      const sp = e.target.closest('[data-speak]');
      if (sp) {
        IJC.services.speech.speak(sp.dataset.speak);
        return;
      }
      // ＋単語帳
      const add = e.target.closest('[data-add-word]');
      if (add) {
        const r = IJC.words.add(add.dataset.addWord, add.dataset.reading, add.dataset.meaning);
        IJC.ui.toast(r.ok ? '✓ ' + t('words.added') : t('words.exists'));
        if (r.ok) add.textContent = '✓ ' + t('words.inBook');
        add.disabled = true;
        return;
      }
      // 今いる画面へのリンク：最初の状態から表示し直す
      const a = e.target.closest('a[href^="#/"]');
      if (a && a.getAttribute('href') === (location.hash || '#/')) {
        e.preventDefault();
        IJC.Router.refresh();
      }
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js').catch((e) => console.warn('[sw]', e));
  }

  function start() {
    IJC.Store.load();
    if (IJC.Content.build() === false) {
      document.body.textContent = '教材の問題IDに不備があります。学習記録を保護するため起動を停止しました。';
      return;
    }
    IJC.services.speech.init();
    IJC.applySettings();
    globalHandlers();
    ROUTES.forEach(([path, screen, feature]) => {
      if (!feature || featureOn(feature)) IJC.Router.add(path, screen);
    });
    IJC.Router.add('/net-culture', 'netCulture', netCultureRedirect);
    IJC.Router.add('/net-culture/:id', 'netCultureDetail', netCultureRedirect);
    IJC.Router.add('/net-culture-timeline', 'netCultureTimeline', () =>
      netCultureRedirect({}) || (IJC.screens.netCultureTimeline && IJC.netCultureTimeline?.entries().length ? null : '/net-culture'));
    IJC.Router.add('/net-culture-quiz', 'netCultureQuiz', () =>
      netCultureRedirect({}) || (IJC.screens.netCultureQuiz && IJC.netCultureQuiz?.questions().length ? null : '/net-culture'));
    const updateNav = IJC.Router.updateNav;
    IJC.Router.updateNav = (active) => updateNav(NAV_GROUP[active] || active);
    // 起動のたびタイトルを表示する。以降の通常遷移には干渉しない。
    history.replaceState(null, '', '#/title');
    IJC.Plans.evaluate();
    IJC.Router.add('/shibbakoshi','shibbakoshi');
    IJC.Router.add('/title','title');
    const homeRender=IJC.screens.home.render;
    IJC.screens.home.render=function(root,params){const done=homeRender.call(this,root,params);return IJC.Shiba.home(root)||done;};
    IJC.Router.start();
    registerServiceWorker();
    IJC.services.reminder.checkOnStart();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
