/**
 * 探索（ナビの区分画面）。日本文化図鑑と、今後の観光・3D 街歩きの入り口。
 *
 * - 入り口は AREAS に 1 行足すだけで増やせる。feature が data/features.js で
 *   enabled: true のものだけを表示し、まだ無効なものは「準備中」に名前だけ出す。
 *   features.js に載っていない入り口（観光ガイドなど）は、載るまで何も出さない。
 * - URL 契約（js/app.js の ROUTES・NAV に Codex が追加する）：['/explore', 'explore']
 *   docs/ui-redesign-plan.md の「共有ファイルへの変更案」を参照。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  // ---------- 画面の文言（7 言語。共有の i18n 表にあればそちらを優先） ----------
  const STRINGS = {
    ja: {
      'explore.title': '探索',
      'explore.lead': '日本の文化や場所を見てみましょう。',
      'explore.cultureSub': '{n} 項目・読んだもの {r}',
      'explore.soon': '準備中'
    },
    en: {
      'explore.title': 'Explore',
      'explore.lead': 'Discover Japanese culture and places.',
      'explore.cultureSub': '{n} items · {r} read',
      'explore.soon': 'Coming soon'
    },
    zh: {
      'explore.title': '探索',
      'explore.lead': '一起来了解日本的文化和各地吧。',
      'explore.cultureSub': '共 {n} 项 · 已读 {r}',
      'explore.soon': '准备中'
    },
    ko: {
      'explore.title': '탐색',
      'explore.lead': '일본의 문화와 장소를 둘러봐요.',
      'explore.cultureSub': '{n}개 항목 · {r}개 읽음',
      'explore.soon': '준비 중'
    },
    vi: {
      'explore.title': 'Khám phá',
      'explore.lead': 'Cùng khám phá văn hóa và địa điểm Nhật Bản.',
      'explore.cultureSub': '{n} mục · đã đọc {r}',
      'explore.soon': 'Sắp ra mắt'
    },
    ne: {
      'explore.title': 'अन्वेषण',
      'explore.lead': 'जापानको संस्कृति र ठाउँहरू हेर्नुहोस्।',
      'explore.cultureSub': '{n} विषय · {r} पढिएको',
      'explore.soon': 'छिट्टै आउँदैछ'
    },
    id: {
      'explore.title': 'Jelajahi',
      'explore.lead': 'Jelajahi budaya dan tempat-tempat di Jepang.',
      'explore.cultureSub': '{n} topik · {r} dibaca',
      'explore.soon': 'Segera hadir'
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

  /** 探索の入り口。title は i18n のキー（feature.<id> を使う） */
  const AREAS = [
    {
      feature: 'culture', href: '#/culture', icon: '⛩️',
      sub: () => {
        const items = (IJC.data.culture && IJC.data.culture.items) || [];
        const read = (IJC.Store.state.stats.cultureRead || []).length;
        return t('explore.cultureSub', { n: items.length, r: read });
      },
      preview: () => ((IJC.data.culture && IJC.data.culture.categories) || []).map((c) => c.icon).join(' ')
    },
    { feature: 'net-culture', href: '#/net-culture', icon: '🌐',
      label: 'netCulture.title', sub: () => t('netCulture.entry') },
    // 観光ガイド（js/screens/tourism.js）。data/tourism.js の観光地の数を出す
    {
      feature: 'tourism', href: '#/guide', icon: '🗺️',
      sub: () => {
        const spots = (IJC.data.tourism && IJC.data.tourism.spots) || [];
        return spots.map((x) => IJC.ui.plain(x.title)).join('・');
      }
    },
    // 3D 日本観光（Claude 3 の js/screens/tour.js）
    { feature: 'town-3d', href: '#/tour-title', icon: '🏮' }
  ];

  function featureState(id) {
    if (id === 'net-culture' && !IJC.netCultureEnabled?.()) return 'off';
    const f = (IJC.data.features || []).find((x) => x.id === id);
    return f ? (f.enabled ? 'on' : 'soon') : 'none';
  }

  IJC.screens.explore = {
    nav: 'explore',
    title: () => t('explore.title'),

    render(root) {
      const ui = IJC.ui;
      const open = AREAS.filter((a) => featureState(a.feature) === 'on');
      const soon = AREAS.filter((a) => featureState(a.feature) === 'soon');

      root.innerHTML = `
        ${ui.head(t('explore.title'))}
        <p class="muted screen-lead">${ui.esc(t('explore.lead'))}</p>
        <div class="grid-2">${open.map((a) => `
          <a class="card tile hub-tile" href="${a.href}">
            <span class="tile-icon" aria-hidden="true">${a.icon}</span>
            <span class="grow">
              <strong>${ui.esc(t(a.label || 'feature.' + a.feature))}</strong>
              ${a.sub ? `<span class="small block">${ui.esc(a.sub())}</span>` : ''}
              ${a.preview ? `<span class="hub-preview" aria-hidden="true">${ui.esc(a.preview())}</span>` : ''}
            </span>
            <span class="tile-arrow" aria-hidden="true">›</span>
          </a>`).join('')}
        </div>
        ${soon.length ? `
        <div class="section">
          <h2 class="section-title">${ui.esc(t('explore.soon'))}</h2>
          <ul class="menu-list card">${soon.map((a) => `
            <li class="menu-row is-soon">
              <span class="menu-icon" aria-hidden="true">${a.icon}</span>
              <span class="grow">${ui.esc(t('feature.' + a.feature))}</span>
            </li>`).join('')}
          </ul>
        </div>` : ''}`;
    }
  };
})();
