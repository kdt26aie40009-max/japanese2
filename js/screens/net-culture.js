(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  const CATEGORIES = [
    { id: 'history', icon: '🖥️', color: '#dfe8f5' },
    { id: 'laugh', icon: '😂', color: '#fdecc8' },
    { id: 'syntax', icon: '✍️', color: '#e8e1f5' },
    { id: 'basic', icon: '🔤', color: '#dcefe4' },
    { id: 'sns', icon: '📱', color: '#fde3ea' },
    { id: 'meme2000', icon: '🗿', color: '#e9e4dc' },
    { id: 'video', icon: '🎬', color: '#fbe0d6' },
    { id: 'distance', icon: '🤝', color: '#dff0fa' },
    { id: 'safety', icon: '⚠️', color: '#fde7c2' },
    { id: 'abbr', icon: '🏷️', color: '#e6f1da' }
  ];
  const ID_RE = /^net-[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const str = (v) => typeof v === 'string' && v.trim() !== '';

  /** 表示できる記事だけ（形式が崩れた記事・重複・未知のカテゴリーは除く）。不正な全体は空配列 */
  function articles() {
    const raw = IJC.data && IJC.data.netCulture;
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw.filter((a) => {
      if (!a || typeof a !== 'object' || !ID_RE.test(a.id || '') || seen.has(a.id)) return false;
      if (!CATEGORIES.some((c) => c.id === a.category) || !str(a.title) || !str(a.body)) return false;
      seen.add(a.id);
      return true;
    });
  }

  /** 訳（UI の言語。日本語表示のときは英語）。項目単位で、無ければ空（日本語だけを表示） */
  function tr(a, field, i) {
    const m = a.meaning && a.meaning[IJC.i18n.meaningLang];
    if (!m) return '';
    const v = i === undefined ? m[field] : (Array.isArray(m[field]) ? m[field][i] : undefined);
    return str(v) ? v : '';
  }
  function trHtml(a, field, tag, i) {
    const v = tr(a, field, i);
    return v ? `<${tag || 'p'} class="meaning en" lang="${IJC.ui.esc(IJC.i18n.meaningLang)}">${IJC.ui.esc(v)}</${tag || 'p'}>` : '';
  }
  const catOf = (id) => CATEGORIES.find((c) => c.id === id);
  const catName = (c) => t('netCulture.cat.' + c.id);
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : '');
  function host(u) { try { return new URL(u).host; } catch { return ''; } }
  const reviewed = (a) => !!(a.reviewedOn && a.review && a.review.source && a.review.text && a.review.translation);

  /** 記事がないとき・不明な id のときは、履歴を積まずに行き先へ移る */
  function redirect(root, to) {
    root.innerHTML = '';
    setTimeout(() => { history.replaceState(null, '', '#' + to); IJC.Router.render(); }, 0);
  }

  /** 年表の画面とデータがそろっているときだけ、年表への入口を出す */
  const timelineOn = () => !!(IJC.screens.netCultureTimeline && IJC.netCultureTimeline && IJC.netCultureTimeline.entries().length);

  /** クイズの画面と問題がそろっているときだけ、クイズへの入口を出す */
  const quizOn = () => !!(IJC.screens.netCultureQuiz && IJC.netCultureQuiz && IJC.netCultureQuiz.questions().length);

  // 記事から一覧へ戻ったときの位置 { id, top }（画面内の高さ）。このページを開いている間だけ覚える
  let returnTo = null;

  // period.from には便宜上の値もある。記事の年代欄で確認できる年代だけを使う。
  function startYear(a) {
    const from = a.period?.from;
    const year = IJC.ui.plain(a.era || '').match(/\d{4}/)?.[0];
    if (!year) return Infinity;
    return Number.isInteger(from) && Math.floor(from / 10) === Math.floor(Number(year) / 10)
      ? from : Number(year);
  }

  function byPeriod(a, b) {
    const x = startYear(a), y = startYear(b);
    return x === y ? 0 : x - y;
  }

  function periodLists(items) {
    const periods = new Map();
    for (const a of items) {
      const decade = Math.floor(startYear(a) / 10) * 10;
      if (!periods.has(decade)) periods.set(decade, []);
      periods.get(decade).push(a);
    }
    return [...periods].map(([decade, rows]) => {
      const label = Number.isFinite(decade) ? t('netCulture.tl.decade', { decade }) : t('netCulture.undated');
      return `<div class="nc-era" data-decade="${Number.isFinite(decade) ? decade : 'unknown'}">
        <h3>${IJC.ui.esc(label)}</h3>
        <div class="nc-list">${rows.map(articleCard).join('')}</div>
      </div>`;
    }).join('');
  }

  const normalize = value => value.normalize('NFKC').toLowerCase().trim();

  function articleCard(a) {
    const ui = IJC.ui;
    return `
      <a class="card nc-card" href="#/net-culture/${a.id}" data-article="${a.id}">
        <span class="nc-card-title">${ui.ruby(a.title)}</span>
        ${trHtml(a, 'title', 'span')}
        <span class="chips">
          ${str(a.era) ? `<span class="chip nc-period" lang="ja"><span aria-hidden="true">🕰️</span> ${ui.ruby(a.era)}</span>` : ''}
          ${reviewed(a) ? '' : `<span class="chip chip-draft">${ui.esc(t('netCulture.draft'))}</span>`}
        </span>
      </a>`;
  }

  // ---------- カテゴリー一覧と記事一覧 ----------
  IJC.screens.netCulture = {
    nav: 'culture',
    title: () => t('netCulture.title'),
    render(root) {
      const ui = IJC.ui;
      const list = articles();
      if (!list.length) return redirect(root, '/culture');
      const groups = CATEGORIES.map((c) => ({ ...c, items: list.filter((a) => a.category === c.id).sort(byPeriod) })).filter((c) => c.items.length);
      const back = returnTo;
      returnTo = null;
      let selected = back?.category || '';
      root.innerHTML = `
        ${ui.head(t('netCulture.title'), '#/culture')}
        <p>${ui.esc(t('netCulture.lead'))}</p>
        ${timelineOn() ? `<a class="card nc-tl-entry" href="#/net-culture-timeline"><span class="nc-cat-icon" aria-hidden="true">📅</span>
          <span class="nc-cat-text">${ui.esc(t('netCulture.tl.title'))}<span class="small muted">${ui.esc(t('netCulture.tl.entry'))}</span></span></a>` : ''}
        ${quizOn() ? `<a class="card nc-tl-entry nc-quiz-entry" href="#/net-culture-quiz"><span class="nc-cat-icon" aria-hidden="true">❓</span>
          <span class="nc-cat-text">${ui.esc(t('netCulture.q.title'))}<span class="small muted">${ui.esc(t('netCulture.q.entry'))}</span></span></a>` : ''}
        <nav aria-labelledby="nc-cats">
          <div class="nc-picker-head">
            <h2 id="nc-cats">${ui.esc(t('netCulture.categories'))}</h2>
            <button class="nc-all" type="button" aria-controls="nc-results">${ui.esc(t('common.all'))} · ${list.length}</button>
          </div>
          <div class="nc-cats">
            ${groups.map((c) => `
            <button type="button" class="nc-cat" data-cat="${c.id}" aria-controls="nc-results">
              <span class="nc-cat-icon" style="--art:${c.color}" aria-hidden="true">${c.icon}</span>
              <span class="nc-cat-text">${ui.ruby(catName(c))}</span>
              <span class="nc-total">${ui.esc(t('netCulture.count', { n: c.items.length }))}</span>
            </button>`).join('')}
          </div>
        </nav>
        <div id="nc-results" tabindex="-1" aria-labelledby="nc-result-count">
          <div class="nc-toolbar">
            <button type="button" class="nc-choose">↑ ${ui.esc(t('netCulture.categories'))}</button>
            <span id="nc-result-count" role="status"></span>
          </div>
          <input type="search" class="nc-search" aria-label="${ui.esc(t('netCulture.search'))}" placeholder="${ui.esc(t('netCulture.search'))}">
        </div>
        ${groups.map((c) => `
        <section class="section nc-group" data-category="${c.id}" aria-labelledby="nc-cat-${c.id}">
          <h2 id="nc-cat-${c.id}" tabindex="-1"><span aria-hidden="true">${c.icon}</span> ${ui.ruby(catName(c))}</h2>
          ${periodLists(c.items)}
        </section>`).join('')}`;

      const search = root.querySelector('.nc-search');
      const all = root.querySelector('.nc-all');
      const buttons = [...root.querySelectorAll('[data-cat]')];
      const cards = [...root.querySelectorAll('[data-article]')];
      const index = new Map(list.map(a => [a.id, normalize([
        ui.plain(a.title), a.reading, tr(a, 'title'), ui.plain(a.body), tr(a, 'body')
      ].join(' '))]));
      search.value = back?.query || '';
      function filter() {
        const query = normalize(search.value);
        let count = 0;
        for (const card of cards) card.hidden = !index.get(card.dataset.article).includes(query);
        for (const group of root.querySelectorAll('.nc-group')) {
          const id = group.dataset.category;
          for (const era of group.querySelectorAll('.nc-era')) {
            era.hidden = !era.querySelector('[data-article]:not([hidden])');
          }
          const matches = group.querySelectorAll('[data-article]:not([hidden])').length;
          group.hidden = (selected && selected !== id) || !matches;
          if (!group.hidden) count += matches;
        }
        all.setAttribute('aria-pressed', String(!selected));
        for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.cat === selected));
        const name = selected ? ui.plain(catName(catOf(selected))) : t('common.all');
        root.querySelector('#nc-result-count').textContent = name + ' · ' + t('netCulture.count', { n: count });
      }
      filter();
      search.addEventListener('input', filter);
      for (const b of [all, ...buttons]) b.addEventListener('click', () => {
        selected = b.dataset.cat || '';
        filter();
        const panel = root.querySelector('#nc-results');
        panel.scrollIntoView({ block: 'start' });
        panel.focus({ preventScroll: true });
      });
      root.querySelector('.nc-choose').addEventListener('click', () => {
        const current = buttons.find(b => b.dataset.cat === selected) || all;
        current.scrollIntoView({ block: 'center' });
        current.focus({ preventScroll: true });
      });
      for (const a of cards) a.addEventListener('click', () => {
        returnTo = { id: a.dataset.article, top: a.getBoundingClientRect().top, category: selected, query: search.value };
      });
      // ルーターが描画の最後に画面の先頭へ動かすので、その後で（次の描画の前に）戻す
      if (back) queueMicrotask(() => {
        const a = root.querySelector(`[data-article="${back.id}"]`);
        if (!a) return;
        if (back.top === null) a.scrollIntoView({ block: 'center' });
        else window.scrollBy(0, a.getBoundingClientRect().top - back.top);
        a.focus({ preventScroll: true });
      });
    }
  };

  // ---------- 記事詳細 ----------
  IJC.screens.netCultureDetail = {
    nav: 'culture',
    title: (p) => { const a = articles().find((x) => x.id === p.id); return a ? a.title : t('netCulture.title'); },
    render(root, params) {
      const ui = IJC.ui;
      const list = articles();
      const a = list.find((x) => x.id === params.id);
      if (!a) return redirect(root, '/net-culture');
      if (!returnTo || returnTo.id !== a.id) returnTo = { id: a.id, top: null };
      const c = catOf(a.category);
      const siblings = list.filter((x) => x.category === a.category).sort(byPeriod);
      const next = siblings[(siblings.indexOf(a) + 1) % siblings.length];
      // 訳は同じ番号の用例に対応するので、番号を残したまま空の用例を除く
      const examples = (Array.isArray(a.examples) ? a.examples : []).map((text, i) => ({ text, i })).filter((e) => str(e.text));
      const sources = (Array.isArray(a.sources) ? a.sources : []).filter((s) => s && str(s.title) && safeUrl(s.url));
      const scene = str(a.scene);
      const onTimeline = timelineOn() && IJC.netCultureTimeline.entries().some((e) => e.art && e.art.id === a.id);

      const section = (icon, key, inner, cls) => `
        <section class="card section nc-sec ${cls || ''}" aria-labelledby="nc-${key}">
          <h2 id="nc-${key}">${icon} ${ui.esc(t('netCulture.' + key))}</h2>
          ${inner}
        </section>`;

      root.innerHTML = `
        ${ui.head(a.title, '#/net-culture')}
        <div class="nc-meta">
          <span class="chip">${c.icon} ${ui.ruby(catName(c))}</span>
          ${reviewed(a) ? '' : `<span class="chip chip-draft">${ui.esc(t('netCulture.draft'))}</span>`}
        </div>
        <div class="card nc-head">
          ${str(a.reading) ? `<p class="nc-reading"><span class="muted">${ui.esc(t('netCulture.reading'))}：</span><span lang="ja">${ui.esc(a.reading)}</span>${ui.speakBtn(a.reading)}</p>` : ''}
          ${trHtml(a, 'title')}
          ${str(a.era) ? `<p class="nc-era"><span class="muted">${ui.esc(t('netCulture.era'))}：</span>${ui.ruby(a.era)}</p>
            ${trHtml(a, 'era')}` : ''}
        </div>
        ${section('📖', 'meaning', `<p class="nc-text">${ui.ruby(a.body)}</p>${trHtml(a, 'body')}`)}
        ${str(a.origin) ? section('🌱', 'origin', `<p class="nc-text">${ui.ruby(a.origin)}</p>${trHtml(a, 'origin')}`) : ''}
        ${examples.length ? section('💬', 'examples', `<ul class="expr-list nc-examples">${examples.map((e) => `
            <li><span class="grow"><span class="nc-ex">${ui.ruby(e.text)}</span>${trHtml(a, 'examples', 'span', e.i)}</span>
              ${ui.speakBtn(ui.kana(e.text))}</li>`).join('')}</ul>`) : ''}
        ${scene ? section('🗣️', 'scene', `<p class="nc-text">${ui.ruby(a.scene)}</p>${trHtml(a, 'scene')}`) : ''}
        ${str(a.note) ? section('⚠️', scene ? 'note' : 'sceneNote', `<p class="nc-text">${ui.ruby(a.note)}</p>${trHtml(a, 'note')}`, 'nc-note') : ''}
        ${section('📚', 'sources', `
          ${sources.length ? `<ul class="nc-sources">${sources.map((s) => `
            <li><a href="${ui.esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer"
                aria-label="${ui.esc(s.title + '（' + t('netCulture.newTab') + '）')}">${ui.esc(s.title)}</a>
              <span class="small muted nc-host">${ui.esc(host(s.url))}</span></li>`).join('')}</ul>`
            : `<p class="muted">${ui.esc(t('netCulture.noSource'))}</p>`}
          ${a.reviewedOn ? `<p class="small muted">${ui.esc(t('netCulture.reviewedOn', { date: a.reviewedOn }))}</p>` : ''}`)}
        ${siblings.length > 1 ? `
        <nav class="section" aria-label="${ui.esc(t('netCulture.related'))}">
          <h2>${ui.esc(t('netCulture.related'))}</h2>
          <div class="nc-list">${siblings.filter((x) => x !== a).map(articleCard).join('')}</div>
        </nav>` : ''}
        <div class="section row nc-foot">
          <a class="btn btn-secondary" href="#/net-culture">← ${ui.esc(t('netCulture.title'))}</a>
          ${onTimeline ? `<a class="btn btn-secondary" href="#/net-culture-timeline" data-timeline>📅 ${ui.esc(t('netCulture.tl.onTimeline'))}</a>` : ''}
          <span class="spacer"></span>
          ${next && next !== a ? `<a class="btn btn-primary" href="#/net-culture/${next.id}">${ui.esc(t('netCulture.next'))}：${ui.ruby(next.title)} →</a>` : ''}
        </div>`;
      const tl = root.querySelector('[data-timeline]');
      if (tl) tl.addEventListener('click', () => IJC.netCultureTimelineFocus(a.id));
      // 一覧や別の記事以外へ移ったら、戻る位置を忘れる
      return () => { if (!/^#\/net-culture(\/|$)/.test(location.hash)) returnTo = null; };
    }
  };
})();
