/**
 * 番外編「日本のネット文化」の年表（#/net-culture-timeline）。
 * データは IJC.data.netCultureTimeline（data/net-culture-timeline.js）。
 * 解説記事がある項目は IJC.data.netCulture の記事から題名・説明・訳・出典を引き継ぐ。
 * 読むだけの画面で、保存・コイン・学習記録には触れない。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  // 色は「線・点の色」と「淡い背景」。色だけに頼らず、アイコンと名前を必ず並べて出す
  const CATEGORIES = [
    { id: 'platform', icon: '🖥️', color: '#4a5a73', soft: '#e4e9f1' },
    { id: 'meme', icon: '🗿', color: '#7a6000', soft: '#fff4c9' },
    { id: 'flash', icon: '⚡', color: '#c62828', soft: '#fde2e2' },
    { id: 'mad', icon: '✂️', color: '#6a3d9a', soft: '#ece2f6' },
    { id: 'video', icon: '🎬', color: '#4f6b16', soft: '#edf4dc' },
    { id: 'vocaloid', icon: '🎹', color: '#00727c', soft: '#d5f1f3' },
    { id: 'touhou', icon: '⛩️', color: '#a3122a', soft: '#fbe3e7' },
    { id: 'imas', icon: '🌟', color: '#2557a7', soft: '#e1eafa' },
    { id: 'gamejikkyo', icon: '🎮', color: '#256b29', soft: '#e0f2e1' },
    { id: 'utattemita', icon: '🎤', color: '#b0124f', soft: '#fde3ec' },
    { id: 'odottemita', icon: '💃', color: '#a84800', soft: '#ffe9d2' },
    { id: 'safety', icon: '🛡️', color: '#6d4c41', soft: '#efe6e1' },
    { id: 'vtuber', icon: '🎭', color: '#3949ab', soft: '#e3e6fa' },
    { id: 'sns', icon: '📱', color: '#01669f', soft: '#dceefa' }
  ];
  const ID_RE = /^tl-[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const YEAR_MIN = 1980;
  const THIS_YEAR = 2026;
  const str = (v) => typeof v === 'string' && v.trim() !== '';
  const year = (v) => Number.isInteger(v) && v >= YEAR_MIN && v <= THIS_YEAR;
  const catOf = (id) => CATEGORIES.find((c) => c.id === id);
  const catName = (c) => t('netCulture.tl.cat.' + c.id);
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : '');
  function host(u) { try { return new URL(u).host; } catch { return ''; } }

  /** 表示できる項目（解説記事の情報で補い、形式が崩れたもの・重複は除く）を発祥年順で返す */
  function entries() {
    const raw = IJC.data && IJC.data.netCultureTimeline;
    if (!Array.isArray(raw)) return [];
    const arts = Array.isArray(IJC.data.netCulture) ? IJC.data.netCulture : [];
    const seen = new Set();
    const out = [];
    raw.forEach((e, order) => {
      if (!e || typeof e !== 'object' || !ID_RE.test(e.id || '') || seen.has(e.id) || !catOf(e.category)) return;
      const art = str(e.article) ? arts.find((a) => a && a.id === e.article) : null;
      if (str(e.article) && !art) return; // 記事が見つからない項目は出さない（記事へのリンクが壊れるため）
      const origin = Number.isInteger(e.origin) ? e.origin : art && art.period && art.period.from;
      const title = str(e.title) ? e.title : art && art.title;
      const body = str(e.body) ? e.body : art && art.body;
      if (!year(origin) || !str(title) || !str(body)) return;
      let peak = null;
      const event = e.event === true; // 一度きりの出来事（流行期を持たない）
      if (!event && e.peak && year(e.peak.from) && e.peak.from >= origin &&
          (e.peak.to === null || (year(e.peak.to) && e.peak.to >= e.peak.from))) peak = { from: e.peak.from, to: e.peak.to };
      // 記事の説明を引き継ぐ項目だけ記事の出典も並べる（関連記事として結ぶだけの項目は自分の出典のみ）
      const sources = (Array.isArray(e.sources) ? e.sources : []).concat(art && !str(e.body) && Array.isArray(art.sources) ? art.sources : [])
        .filter((s, i, all) => s && str(s.title) && safeUrl(s.url) && all.findIndex((x) => x && x.url === s.url) === i);
      if (!sources.length) return; // 出典のない項目は載せない
      seen.add(e.id);
      out.push({ reviewed: !!(e.reviewedOn && e.review?.source && e.review.text && e.review.translation), id: e.id, order, category: e.category, art, origin, peak, event,
        approx: str(e.originNote) ? e.originNote : '', title, body, sources,
        rights: str(e.rights) ? e.rights : '', caution: str(e.caution) ? e.caution : '',
        checkedOn: str(e.checkedOn) ? e.checkedOn : '', meaning: e.meaning && typeof e.meaning === 'object' ? e.meaning : {},
        inherits: { title: !str(e.title), body: !str(e.body) } });
    });
    return out.sort((a, b) => a.origin - b.origin || a.order - b.order);
  }

  /** 訳。項目自身の訳を優先する。日本語を記事から引き継いだ題名・説明は記事の訳も使う。無ければ空（日本語だけ表示） */
  function tr(e, field) {
    const lang = IJC.i18n.meaningLang;
    const own = e.meaning[lang];
    if (own && str(own[field])) return own[field];
    if (e.art && e.inherits[field]) {
      const m = e.art.meaning && e.art.meaning[lang];
      if (m && str(m[field])) return m[field];
    }
    return '';
  }
  function trHtml(e, field, tag) {
    const v = tr(e, field);
    const el = tag || 'p';
    return v ? `<${el} class="meaning en" lang="${IJC.ui.esc(IJC.i18n.meaningLang)}">${IJC.ui.esc(v)}</${el}>` : '';
  }

  const peakLabel = (p) => !p ? t('netCulture.tl.peakUnknown')
    : p.to === null ? t('netCulture.tl.peakOngoing', { from: p.from })
      : p.to === p.from ? t('netCulture.tl.peakSame', { from: p.from })
        : t('netCulture.tl.peak', { from: p.from, to: p.to });
  const pct = (y) => ((y - YEAR_MIN) / (THIS_YEAR + 1 - YEAR_MIN)) * 100;

  // 開いている間だけ覚える絞り込み・並べ方・戻る位置（保存はしない）
  const state = { cats: new Set(), sort: 'origin', focus: null, open: new Set() };

  /** 記事詳細から「年表で見る」で開いたとき、その記事の項目へ移る */
  IJC.netCultureTimelineFocus = function (articleId) { state.focus = { article: articleId }; };
  /** クイズの解説などから、年表の特定の項目を開いて移る */
  IJC.netCultureTimelineFocusEntry = function (entryId) { state.focus = { entry: entryId }; };

  const sourcesHtml = (e) => `<ul class="nc-sources">${e.sources.map((s) => `
      <li><a href="${IJC.ui.esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer"
          aria-label="${IJC.ui.esc(s.title + '（' + t('netCulture.newTab') + '）')}">${IJC.ui.esc(s.title)}</a>
        <span class="small muted nc-host">${IJC.ui.esc(host(s.url))}</span></li>`).join('')}</ul>
    ${e.checkedOn ? `<p class="small muted">${IJC.ui.esc(t('netCulture.reviewedOn', { date: e.checkedOn }))}</p>` : ''}`;

  /** 開いた項目の詳細：誕生・流行時期・解説・注意・著作権・出典・関連記事 */
  function panel(e) {
    const ui = IJC.ui;
    const c = catOf(e.category);
    const peakEnd = e.peak ? (e.peak.to === null ? THIS_YEAR + 1 : e.peak.to + 1) : 0;
    const label = e.event ? t('netCulture.tl.event', { year: e.origin }) : `${t('netCulture.tl.origin', { year: e.origin })}、${peakLabel(e.peak)}`;
    const row = (icon, key, html) => `<div class="tl-dl"><dt>${icon} ${ui.esc(t('netCulture.tl.f.' + key))}</dt><dd>${html}</dd></div>`;
    return `
      <p class="tl-cat">${e.reviewed ? '' : `<span class="chip chip-draft">${ui.esc(t('netCulture.draft'))}</span>`} <span aria-hidden="true">${c.icon}</span> ${ui.ruby(catName(c))}</p>
      ${trHtml(e, 'title')}
      <dl class="tl-facts">
        ${e.event ? row('📌', 'event', ui.esc(t('netCulture.tl.yearN', { year: e.origin }))) : `
        ${row('🌱', 'origin', ui.esc(t('netCulture.tl.yearN', { year: e.origin })))}
        ${row('🔥', 'peak', ui.esc(e.peak ? peakLabel(e.peak) : t('netCulture.tl.peakUnknown')))}`}
      </dl>
      ${e.event ? '' : `<div class="tl-span" role="img" aria-label="${ui.esc(label)}">
        ${e.peak ? `<span class="tl-span-peak" style="left:${pct(e.peak.from).toFixed(2)}%;width:${(pct(peakEnd) - pct(e.peak.from)).toFixed(2)}%"></span>` : ''}
        <span class="tl-span-origin" style="left:${pct(e.origin + 0.5).toFixed(2)}%"></span>
      </div>`}
      <h4 class="tl-h">📖 ${ui.esc(t('netCulture.tl.f.about'))}</h4>
      <p class="tl-body">${ui.ruby(e.body)}</p>
      ${trHtml(e, 'body')}
      ${e.approx ? `<div class="tl-approx small"><p>🌱 ${ui.ruby(e.approx)}</p>${trHtml(e, 'originNote')}</div>` : ''}
      ${e.caution ? `<div class="tl-box tl-caution"><p><strong>⚠️ ${ui.esc(t('netCulture.tl.caution'))}</strong></p><p>${ui.ruby(e.caution)}</p>${trHtml(e, 'caution')}</div>` : ''}
      ${e.rights ? `<div class="tl-box tl-rights"><p><strong>©️ ${ui.esc(t('netCulture.tl.rights'))}</strong></p><p>${ui.ruby(e.rights)}</p>${trHtml(e, 'rights')}</div>` : ''}
      <h4 class="tl-h">📚 ${ui.esc(t('netCulture.tl.sourcesN', { n: e.sources.length }))}</h4>
      ${sourcesHtml(e)}
      ${e.art ? `<h4 class="tl-h">🔗 ${ui.esc(t('netCulture.tl.f.related'))}</h4>
      <a class="btn btn-secondary tl-read" href="#/net-culture/${e.art.id}"><span><span aria-hidden="true">📖</span> ${ui.ruby(e.art.title)}</span></a>` : ''}`;
  }

  /** 年表の1行：年・色の点・名称だけ。押すと詳細が開く */
  function item(e) {
    const ui = IJC.ui;
    const c = catOf(e.category);
    const open = state.open.has(e.id);
    return `
      <li class="tl-item${open ? ' is-open' : ''}" data-entry="${e.id}"${e.art ? ` data-article="${e.art.id}"` : ''} style="--cat:${c.color};--cat-soft:${c.soft}">
        <button type="button" class="tl-row" aria-expanded="${open}" aria-controls="tl-p-${e.id}">
          <span class="tl-year">${e.origin}</span>
          <span class="tl-dot" aria-hidden="true"></span>
          <span class="tl-name">${ui.ruby(e.title)}<span class="sr-only">（${ui.ruby(catName(c))}）</span></span>
          <span class="tl-chev" aria-hidden="true"></span>
        </button>
        <div class="tl-panel card" id="tl-p-${e.id}"${open ? '' : ' hidden'}>${open ? panel(e) : ''}</div>
      </li>`;
  }

  IJC.screens.netCultureTimeline = {
    nav: 'culture',
    title: () => t('netCulture.tl.title'),
    render(root) {
      const ui = IJC.ui;
      const all = entries();
      if (!all.length) {
        root.innerHTML = '';
        setTimeout(() => { history.replaceState(null, '', '#/net-culture'); IJC.Router.render(); }, 0);
        return;
      }
      const used = CATEGORIES.filter((c) => all.some((e) => e.category === c.id));
      // データから消えたカテゴリーの絞り込みは外す
      [...state.cats].forEach((id) => { if (!used.some((c) => c.id === id)) state.cats.delete(id); });

      root.innerHTML = `
        ${ui.head(t('netCulture.tl.title'), '#/net-culture')}
        <p>${ui.esc(t('netCulture.tl.lead'))}</p>
        <p class="tl-dict"><a href="#/net-culture">🔤 ${ui.esc(t('netCulture.tl.dictLink'))}</a></p>
        <details class="card tl-controls"${state.cats.size || state.sort !== 'origin' ? ' open' : ''}>
          <summary class="tl-controls-sum">${ui.esc(t('netCulture.tl.controls'))}</summary>
          <fieldset class="tl-filter">
            <legend>${ui.esc(t('netCulture.tl.filter'))}</legend>
            <div class="tl-chips">
              <button type="button" class="tl-chip tl-chip-all" data-all aria-pressed="false">${ui.esc(t('netCulture.tl.all'))}
                <span class="tl-chip-n">${all.length}</span></button>
              ${used.map((c) => `
              <button type="button" class="tl-chip" data-cat="${c.id}" aria-pressed="false" style="--cat:${c.color};--cat-soft:${c.soft}">
                <span class="tl-swatch" aria-hidden="true">${c.icon}</span><span class="tl-chip-label">${ui.ruby(catName(c))}</span>
                <span class="tl-chip-n">${all.filter((e) => e.category === c.id).length}</span></button>`).join('')}
            </div>
          </fieldset>
          <fieldset class="tl-sort">
            <legend>${ui.esc(t('netCulture.tl.sort'))}</legend>
            <div class="tl-chips">
              ${['origin', 'peak'].map((s) => `
              <button type="button" class="tl-chip" data-sort="${s}" aria-pressed="false">${s === 'origin' ? '🌱' : '🔥'} ${ui.esc(t('netCulture.tl.sort.' + s))}</button>`).join('')}
            </div>
          </fieldset>
          <p class="small muted tl-legend">${ui.esc(t('netCulture.tl.legend'))}</p>
        </details>
        <p class="tl-status" role="status" aria-live="polite"></p>
        <div class="tl-list"></div>
        <section class="card section tl-about" aria-labelledby="tl-about">
          <h2 id="tl-about">📚 ${ui.esc(t('netCulture.tl.aboutTitle'))}</h2>
          <p>${ui.esc(t('netCulture.tl.aboutBody'))}</p>
        </section>
        <div class="section row nc-foot">
          <a class="btn btn-secondary" href="#/net-culture">← ${ui.esc(t('netCulture.title'))}</a>
        </div>`;

      const list = root.querySelector('.tl-list');
      const status = root.querySelector('.tl-status');

      function draw() {
        const shown = all.filter((e) => !state.cats.size || state.cats.has(e.category));
        const key = (e) => state.sort === 'peak' && !e.event ? (e.peak ? e.peak.from : Infinity) : e.origin;
        shown.sort((a, b) => key(a) - key(b) || a.origin - b.origin || a.order - b.order);
        root.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(state.cats.has(b.dataset.cat))));
        root.querySelector('[data-all]').setAttribute('aria-pressed', String(!state.cats.size));
        root.querySelectorAll('[data-sort]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.sort === state.sort)));
        status.textContent = t('netCulture.tl.shown', { n: shown.length });
        if (!shown.length) { list.innerHTML = `<p class="muted">${ui.esc(t('netCulture.tl.empty'))}</p>`; return; }
        // 10年ごとに見出しを付ける。流行年順で流行期が未確認のものは最後にまとめる
        const groups = [];
        shown.forEach((e) => {
          const y = key(e);
          const g = y === Infinity ? 'unknown' : String(Math.floor(y / 10) * 10);
          if (!groups.length || groups[groups.length - 1].g !== g) groups.push({ g, items: [] });
          groups[groups.length - 1].items.push(e);
        });
        list.innerHTML = groups.map(({ g, items }) => `
          <section class="tl-decade" aria-labelledby="tl-d-${g}">
            <h2 id="tl-d-${g}" class="tl-decade-head">${ui.esc(g === 'unknown' ? t('netCulture.tl.peakUnknown') : t('netCulture.tl.decade', { decade: g }))}</h2>
            <ol class="tl-items">${items.map(item).join('')}</ol>
          </section>`).join('');
      }

      root.querySelector('[data-all]').addEventListener('click', () => { state.cats.clear(); draw(); });
      root.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.cat;
        if (state.cats.has(id)) state.cats.delete(id); else state.cats.add(id);
        draw();
      }));
      root.querySelectorAll('[data-sort]').forEach((b) => b.addEventListener('click', () => { state.sort = b.dataset.sort; draw(); }));
      // 記事へ移る前に、戻ってきたときの位置を覚える
      const byId = new Map(all.map((e) => [e.id, e]));
      function toggle(li, open) {
        const e = byId.get(li.dataset.entry);
        const btn = li.querySelector('.tl-row');
        const box = li.querySelector('.tl-panel');
        if (open) { state.open.add(e.id); box.innerHTML = panel(e); } else state.open.delete(e.id);
        btn.setAttribute('aria-expanded', String(open));
        box.hidden = !open;
        li.classList.toggle('is-open', open);
      }
      list.addEventListener('click', (ev) => {
        const row = ev.target.closest('.tl-row');
        if (row) { const li = row.closest('.tl-item'); toggle(li, row.getAttribute('aria-expanded') !== 'true'); return; }
        // 関連記事へ移る前に、戻ってきたときの項目を覚える
        const a = ev.target.closest('.tl-read');
        if (a) state.focus = { entry: a.closest('.tl-item').dataset.entry, back: true };
      });
      draw();

      const focus = state.focus;
      state.focus = null;
      if (focus) queueMicrotask(() => {
        const find = () => root.querySelector(focus.entry ? `.tl-item[data-entry="${focus.entry}"]` : `.tl-item[data-article="${focus.article}"]`);
        let li = find();
        if (!li && state.cats.size) { state.cats.clear(); draw(); li = find(); }
        if (!li) return;
        if (!state.open.has(li.dataset.entry)) toggle(li, true);
        li.scrollIntoView({ block: 'center' });
        const target = (focus.back && li.querySelector('.tl-read')) || li.querySelector('.tl-row');
        target.focus({ preventScroll: true });
      });
      // 解説記事以外へ移ったら、戻る位置を忘れる
      return () => { if (!/^#\/net-culture\//.test(location.hash)) state.focus = null; };
    }
  };

  // 検査用（データ形式の確認とテストで使う）
  IJC.netCultureTimeline = { entries, categories: CATEGORIES.map((c) => ({ ...c })) };
})();
