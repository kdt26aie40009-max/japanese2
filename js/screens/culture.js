/** 8. 日本文化紹介画面（一覧と詳細） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /** 種類の名前（data/culture.js の name。なければ i18n） */
  function catName(c) {
    if (!c) return '';
    return c.name ? IJC.i18n.pickUi(c.name) : t('culture.cat.' + c.id);
  }

  /** 写真の出典表示（作者・ライセンス・元ページ）。data/culture.js の photo */
  function photoCredit(x) {
    const p = x.photo;
    if (!x.image || !p) return '';
    const ui = IJC.ui;
    const lic = p.licenseUrl
      ? `<a href="${ui.esc(p.licenseUrl)}" target="_blank" rel="noopener noreferrer license">${ui.esc(p.license)}</a>`
      : ui.esc(p.license);
    return `<figcaption class="culture-credit small muted">${ui.esc(t('culture.photo'))}: ${ui.esc(p.author)} / ${lic} / <a href="${ui.esc(p.source)}" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> (${ui.esc(t('culture.photoEdited'))})</figcaption>`;
  }

  /** 写真が読み込めないときは絵文字に戻す */
  function photoFallback(root) {
    root.querySelectorAll('.has-photo img').forEach((img) => {
      const fail = () => { img.parentElement.classList.remove('has-photo'); img.remove(); };
      if (img.complete && !img.naturalWidth) fail(); else img.addEventListener('error', fail, { once: true });
    });
  }

  function isFav(id) {
    return IJC.Store.state.favorites.culture.includes(id);
  }

  function toggleFav(id) {
    const favs = IJC.Store.state.favorites.culture;
    const i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1); else favs.push(id);
    IJC.Store.save();
    return i < 0;
  }

  IJC.screens.culture = {
    nav: 'culture',
    title: () => t('cat.culture'),

    render(root) {
      const ui = IJC.ui;
      const data = IJC.data.culture;
      const read = IJC.Store.state.stats.cultureRead;
      let filter = 'all';

      function draw() {
        const items = data.items.filter((x) =>
          filter === 'all' ? true : filter === 'fav' ? isFav(x.id) : x.category === filter);
        root.innerHTML = `
          ${ui.head(t('cat.culture'), '#/')}
          <div class="tabs tabs-scroll" role="group" aria-label="${ui.esc(t('culture.filter'))}">
            <button type="button" class="tab" data-f="all" aria-pressed="${filter === 'all'}">${ui.esc(t('common.all'))}</button>
            ${data.categories.map((c) => `<button type="button" class="tab" data-f="${c.id}" aria-pressed="${filter === c.id}">${c.icon} ${ui.esc(catName(c))}</button>`).join('')}
            <button type="button" class="tab" data-f="fav" aria-pressed="${filter === 'fav'}">★ ${ui.esc(t('common.favorite'))}</button>
          </div>
          ${IJC.netCultureEnabled && IJC.netCultureEnabled() ? `
          <a class="card nc-entry" href="#/net-culture"><span class="nc-cat-icon" aria-hidden="true">🌐</span>
            <span class="nc-cat-text">${ui.esc(t('netCulture.title'))}<span class="small muted">${ui.esc(t('netCulture.entry'))}</span></span></a>` : ''}
          ${items.length ? `<div class="grid">${items.map((x) => {
            const cat = data.categories.find((c) => c.id === x.category);
            return `
            <a class="card culture-card" href="#/culture/${x.id}">
              <div class="culture-art${x.image ? ' has-photo' : ''}" style="--art:${cat ? cat.color : ''}" aria-hidden="true"><span class="culture-icon">${x.icon}</span>${x.image ? `<img src="${ui.esc(x.image)}" alt="" loading="lazy" decoding="async" width="800" height="500">` : ''}</div>
              <div class="body">
                <h2>${ui.ruby(x.title)}</h2>
                <div class="chips">
                  <span class="chip">${cat ? cat.icon : ''} ${ui.esc(catName(cat))}</span>
                  ${read.includes(x.id) ? `<span class="chip chip-ok">✓ ${ui.esc(t('culture.read'))}</span>` : ''}
                  ${isFav(x.id) ? `<span class="chip">★</span>` : ''}
                </div>
              </div>
            </a>`;
          }).join('')}</div>`
          : `<div class="card empty"><span class="empty-icon" aria-hidden="true">☆</span>${ui.esc(t('culture.noFav'))}</div>`}`;
        photoFallback(root);
        root.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
          filter = b.dataset.f;
          draw();
        }));
      }
      draw();
    }
  };

  IJC.screens.cultureDetail = {
    nav: 'culture',
    title: (p) => {
      const x = IJC.data.culture.items.find((i) => i.id === p.id);
      return x ? x.title : t('cat.culture');
    },

    render(root, params) {
      const ui = IJC.ui;
      const data = IJC.data.culture;
      const x = data.items.find((i) => i.id === params.id);
      if (!x) {
        root.innerHTML = `${ui.head(t('cat.culture'), '#/culture')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      const cat = data.categories.find((c) => c.id === x.category);
      IJC.Progress.addStat('cultureRead', x.id);

      const idx = data.items.indexOf(x);
      const next = data.items[(idx + 1) % data.items.length];

      function favBtn() {
        const on = isFav(x.id);
        return `<button type="button" class="btn btn-secondary" data-act="fav" aria-pressed="${on}">${on ? '★' : '☆'} ${ui.esc(on ? t('culture.favOn') : t('culture.favOff'))}</button>`;
      }

      root.innerHTML = `
        ${ui.head(x.title, '#/culture')}
        <figure class="culture-figure">
          <div class="culture-hero${x.image ? ' has-photo' : ''}" style="--art:${cat ? cat.color : ''}" role="img" aria-label="${ui.esc(ui.plain(x.title))}"><span class="culture-icon" aria-hidden="true">${x.icon}</span>${x.image ? `<img src="${ui.esc(x.image)}" alt="" decoding="async" width="800" height="500">` : ''}</div>
          ${photoCredit(x)}
        </figure>
        <div class="row mb-3">
          <span class="chip">${cat ? cat.icon : ''} ${ui.esc(catName(cat))}</span>
          <span class="spacer"></span>
          <span data-fav-box>${favBtn()}</span>
        </div>
        <div class="card culture-desc">
          ${x.description.map((p) => `<p>${ui.ruby(p)}</p>`).join('')}
          ${x.en ? `<p class="en">${ui.esc(ui.meaning(x.en))}</p>` : ''}
          <div class="row">${ui.speakBtn(x.description.map(ui.kana).join(''))}<span class="small muted">${ui.esc(t('culture.listen'))}</span></div>
        </div>
        <div class="card section">
          <h2>💬 ${ui.esc(t('culture.expressions'))}</h2>
          <ul class="expr-list">${x.expressions.map((e) => `
            <li>
              <span class="grow"><strong>${ui.ruby(e.jp)}</strong><br>${ui.meaningHtml(e.meaning)}</span>
              ${ui.speakBtn(ui.kana(e.jp))}
              ${ui.addWordBtn(ui.plain(e.jp), ui.kana(e.jp) !== ui.plain(e.jp) ? ui.kana(e.jp) : '', ui.meaning(e.meaning))}
            </li>`).join('')}</ul>
        </div>
        <div class="section row">
          <a class="btn btn-secondary" href="#/culture">← ${ui.esc(t('culture.list'))}</a>
          <span class="spacer"></span>
          <a class="btn btn-primary" href="#/culture/${next.id}">${ui.esc(t('culture.next'))}：${ui.ruby(next.title)} →</a>
        </div>`;

      photoFallback(root);
      root.addEventListener('click', (e) => {
        if (!e.target.closest('[data-act="fav"]')) return;
        const on = toggleFav(x.id);
        root.querySelector('[data-fav-box]').innerHTML = favBtn();
        ui.toast(on ? '★ ' + t('culture.favAdded') : t('culture.favRemoved'));
      });
    }
  };
})();
