/** プロフィール（称号・アイコン・背景・コイン）と、称号の一覧 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /** プロフィールの見出し（ホームとプロフィール画面で使う） */
  IJC.profileHtml = function (opts) {
    const ui = IJC.ui;
    const o = opts || {};
    const st = IJC.Store.state;
    const icon = IJC.Shop.value('icon') || '🙂';
    const bg = IJC.Shop.value('background');
    const special = IJC.Shop.value('badge');
    const title = IJC.Badges.profileTitle();
    const rank = IJC.Progress.title();
    return `
      <a class="profile-mini ${o.big ? 'big' : ''}" href="#/profile" ${bg ? `style="background:${ui.esc(bg)}"` : ''} aria-label="${ui.esc(t('profile.title'))}">
        <span class="avatar" aria-hidden="true">${ui.esc(icon)}</span>
        <span class="profile-text">
          <strong>${title ? ui.esc(title.icon + ' ' + title.name) : ui.esc(t('profile.noTitle'))}</strong>
          <span class="small">${rank ? ui.esc(rank.icon + ' ' + IJC.Badges.rankName(rank)) : ''}${special ? ` ・ ${ui.esc(special)}` : ''}</span>
        </span>
        <span class="coin-pill" title="${ui.esc(t('coin.name'))}">🪙 ${IJC.Coins.balance()}</span>
      </a>`;
  };

  function badgeCard(b, got) {
    const ui = IJC.ui;
    return `<div class="badge tier-${b.tier} ${got ? '' : 'locked'}">
      <span class="badge-icon" aria-hidden="true">${b.icon}</span>
      <strong>${got ? '' : '🔒 '}${ui.esc(IJC.Badges.name(b))}</strong>
      <span class="small">${ui.esc(IJC.Badges.desc(b))}</span>
      ${got ? `<span class="small block">✓ ${ui.esc(ui.formatDate(got))}</span>` : ''}
    </div>`;
  }
  IJC.badgeCard = badgeCard;

  IJC.screens.profile = {
    nav: 'record',
    title: () => t('profile.title'),

    render(root) {
      const ui = IJC.ui;
      const st = IJC.Store.state;

      function draw() {
        const earned = IJC.Badges.earned();
        const shopTitles = IJC.Shop.items('title').filter((x) => IJC.Shop.owns(x.id));
        const current = st.profile.title;
        const options = [{ ref: '', label: t('profile.none'), icon: '－' }]
          .concat(shopTitles.map((x) => ({ ref: 'item:' + x.id, label: t('shop.item.' + x.id), icon: x.preview })))
          .concat(earned.map((b) => ({ ref: 'badge:' + b.id, label: IJC.Badges.name(b), icon: b.icon })));

        root.innerHTML = `
          ${ui.head(t('profile.title'), '#/goals')}
          ${IJC.profileHtml({ big: true })}

          <div class="grid-2 section">
            <div class="card stack">
              <h2>🪙 ${ui.esc(t('coin.name'))}</h2>
              <div class="stats">
                <div class="stat"><div class="stat-label">${ui.esc(t('coin.earned'))}</div><div class="stat-value">${IJC.Coins.earned()}</div></div>
                <div class="stat"><div class="stat-label">${ui.esc(t('coin.purchased'))}</div><div class="stat-value">${IJC.Coins.purchased()}</div></div>
              </div>
              <p class="small muted">${ui.esc(t('coin.howTo'))}</p>
              <div class="row">
                <a class="btn btn-primary" href="#/shop">🛍️ ${ui.esc(t('shop.title'))}</a>
                <a class="btn btn-secondary" href="#/plans">🗓️ ${ui.esc(t('plans.title'))}</a>
              </div>
            </div>
            <div class="card stack">
              <h2>🎖️ ${ui.esc(t('profile.chooseTitle'))}</h2>
              <p class="small muted">${ui.esc(t('profile.chooseTitleDesc', { n: earned.length }))}</p>
              <div class="title-options">
                ${options.map((o) => `<button type="button" class="tab" data-title="${ui.esc(o.ref)}" aria-pressed="${o.ref === current}">${ui.esc(o.icon)} ${ui.esc(o.label)}</button>`).join('')}
              </div>
              <a class="btn btn-secondary" href="#/badges">🏅 ${ui.esc(t('badges.all'))}</a>
            </div>
          </div>

          <div class="card section">
            <h2>📜 ${ui.esc(t('coin.history'))}</h2>
            ${st.coinLog.length ? `<ul class="history">${st.coinLog.slice(0, 20).map((c) => `
              <li><span aria-hidden="true">${c.amount > 0 ? '➕' : '➖'}</span>
                <span class="grow">${ui.esc(IJC.Coins.reasonText(c.reason))}<br>
                  <span class="small muted">${c.date ? ui.esc(ui.formatDate(c.date)) : ''} ${c.kind === 'purchased' ? '・' + ui.esc(t('coin.purchased')) : ''}</span></span>
                <strong class="${c.amount > 0 ? 'plus' : 'minus'}">${c.amount > 0 ? '+' : ''}${c.amount}</strong></li>`).join('')}</ul>`
              : `<p class="muted">${ui.esc(t('coin.noHistory'))}</p>`}
          </div>`;

        root.querySelectorAll('[data-title]').forEach((b) => b.addEventListener('click', () => {
          st.profile.title = b.dataset.title;
          IJC.Store.save();
          ui.toast('✓ ' + t('settings.saved'));
          draw();
        }));
      }
      draw();
    }
  };

  /** 称号の一覧（約 100 種類） */
  IJC.screens.badges = {
    nav: 'record',
    title: () => t('badges.all'),

    render(root) {
      const ui = IJC.ui;
      const st = IJC.Store.state;
      let filter = 'all';

      function draw() {
        const list = IJC.data.badges.filter((b) =>
          filter === 'all' ? true : filter === 'got' ? !!st.badges[b.id] : !st.badges[b.id]);
        const got = Object.keys(st.badges).filter((id) => IJC.Badges.get(id)).length;
        root.innerHTML = `
          ${ui.head(t('badges.all'), '#/goals')}
          <div class="card">
            <div class="row"><strong>${ui.esc(t('badges.count', { n: got, total: IJC.data.badges.length }))}</strong>
              <span class="spacer"></span><span class="small muted">${ui.esc(t('badges.coinNote', { n: IJC.Coins.RULES.badge }))}</span></div>
            ${ui.bar(got / IJC.data.badges.length)}
          </div>
          <div class="tabs section" role="group">
            ${['all', 'got', 'locked'].map((f) => `<button type="button" class="tab" data-f="${f}" aria-pressed="${filter === f}">${ui.esc(t('badges.filter.' + f))}</button>`).join('')}
          </div>
          ${list.length ? `<div class="badges">${list.map((b) => badgeCard(b, st.badges[b.id])).join('')}</div>`
            : `<div class="card empty">${ui.esc(t('badges.none'))}</div>`}`;
        root.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
          filter = b.dataset.f;
          draw();
        }));
      }
      draw();
    }
  };
})();
