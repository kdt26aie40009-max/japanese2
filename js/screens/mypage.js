/**
 * マイページ（ナビの区分画面）。プロフィール・記録・コイン・設定の入り口をまとめる。
 * 各機能の画面はそのまま使い、ここでは分類して並べるだけ。
 *
 * - URL 契約（js/app.js の ROUTES・NAV に Codex が追加する）：['/me', 'mypage']
 *   docs/ui-redesign-plan.md の「共有ファイルへの変更案」を参照。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  // ---------- 画面の文言（7 言語。共有の i18n 表にあればそちらを優先） ----------
  const STRINGS = {
    ja: {
      'mypage.title': 'マイページ',
      'mypage.record': '学習の記録',
      'mypage.coins': 'コインとアイテム',
      'mypage.settings': '設定'
    },
    en: {
      'mypage.title': 'My page',
      'mypage.record': 'Study records',
      'mypage.coins': 'Coins & items',
      'mypage.settings': 'Settings'
    },
    zh: {
      'mypage.title': '我的页面',
      'mypage.record': '学习记录',
      'mypage.coins': '金币与道具',
      'mypage.settings': '设置'
    },
    ko: {
      'mypage.title': '마이페이지',
      'mypage.record': '학습 기록',
      'mypage.coins': '코인과 아이템',
      'mypage.settings': '설정'
    },
    vi: {
      'mypage.title': 'Trang của tôi',
      'mypage.record': 'Nhật ký học tập',
      'mypage.coins': 'Xu & vật phẩm',
      'mypage.settings': 'Cài đặt'
    },
    ne: {
      'mypage.title': 'मेरो पृष्ठ',
      'mypage.record': 'अध्ययन रेकर्ड',
      'mypage.coins': 'सिक्का र सामानहरू',
      'mypage.settings': 'सेटिङ'
    },
    id: {
      'mypage.title': 'Halaman saya',
      'mypage.record': 'Catatan belajar',
      'mypage.coins': 'Koin & item',
      'mypage.settings': 'Pengaturan'
    }
  };
  (function registerStrings() {
    if (!IJC.i18n || typeof IJC.i18n.add !== 'function') return;
    const existing = new Set(Object.keys(STRINGS.ja).filter((k) => IJC.i18n.has(k)));
    Object.keys(STRINGS).forEach((lang) => {
      const add = {};
      Object.keys(STRINGS[lang]).forEach((k) => { if (!existing.has(k)) add[k] = STRINGS[lang][k]; });
      if (Object.keys(add).length) IJC.i18n.add(lang, add);
    });
  })();

  function langName() {
    const info = (IJC.data.languages || []).find((l) => l.code === IJC.i18n.lang);
    return info ? info.name : '';
  }

  /** 分類ごとの入り口。label は i18n のキー、sub は補足（任意） */
  function groups() {
    const P = IJC.Progress;
    const active = IJC.Plans.active().length;
    const today = P.todayLog().answered;
    const goal = IJC.Store.state.settings.dailyGoal;
    return [
      {
        title: 'mypage.record',
        rows: [
          { href: '#/goals', icon: '🎯', label: 'goals.title', sub: `${t('home.today')} ${today} / ${goal} ${t('common.questions')} · 🔥 ${P.streak()} ${t('common.days')}` },
          { href: '#/calendar', icon: '📅', label: 'calendar.title' },
          { href: '#/badges', icon: '🏅', label: 'goals.badges' }
        ]
      },
      {
        title: 'mypage.coins',
        rows: [
          { href: '#/plans', icon: '🗓️', label: 'plans.title', sub: t('goals.plansSub', { n: active }) },
          { href: '#/shop', icon: '🛍️', label: 'shop.title' }
        ]
      },
      {
        title: 'mypage.settings',
        rows: [
          { href: '#/settings', icon: '⚙️', label: 'settings.title' },
          { href: '#/language', icon: '🌐', label: 'settings.lang', sub: langName() }
        ]
      }
    ];
  }

  IJC.screens.mypage = {
    nav: 'mypage',
    title: () => t('mypage.title'),

    render(root) {
      const ui = IJC.ui;
      root.innerHTML = `
        ${ui.head(t('mypage.title'))}
        ${IJC.profileHtml()}
        ${groups().map((g) => `
        <div class="section">
          <h2 class="section-title">${ui.esc(t(g.title))}</h2>
          <ul class="menu-list card">${g.rows.map((r) => `
            <li>
              <a class="menu-row" href="${r.href}">
                <span class="menu-icon" aria-hidden="true">${r.icon}</span>
                <span class="grow">
                  <strong class="block">${ui.esc(t(r.label))}</strong>
                  ${r.sub ? `<span class="small muted block">${ui.esc(r.sub)}</span>` : ''}
                </span>
                <span class="tile-arrow" aria-hidden="true">›</span>
              </a>
            </li>`).join('')}
          </ul>
        </div>`).join('')}`;
    }
  };
})();
