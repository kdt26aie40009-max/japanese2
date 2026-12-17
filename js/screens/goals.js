/** 10. 目標・学習履歴画面（進み具合・バッジ・お気に入りもここで確認） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const GOALS = [5, 10, 20, 30];
  const TYPE_ICON = { stage: '📝', practice: '✏️', quiz: '🎮', review: '🔁', game: '⏱️', talk: '💬', words: '📒' };

  IJC.screens.goals = {
    nav: 'record',
    title: () => t('goals.title'),

    render(root) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const st = IJC.Store.state;

      function draw() {
        const today = P.todayLog();
        const goal = st.settings.dailyGoal;
        const level = P.currentLevel();
        const review = P.reviewList().length;
        const title = P.title();
        const totalStages = IJC.Content.stages.length;
        const cleared = P.clearedCount();
        const favCulture = st.favorites.culture.map((id) => IJC.data.culture.items.find((x) => x.id === id)).filter(Boolean);
        const favWords = st.words.filter((w) => w.fav);

        root.innerHTML = `
          ${ui.head(t('goals.title'), '#/me')}
          <div class="grid-2">
            <div class="card stack">
              <h2>🎯 ${ui.esc(t('goals.today'))}</h2>
              <div class="stat-value">${today.answered}<small> / ${goal} ${ui.esc(t('common.questions'))}</small></div>
              ${ui.bar(today.answered / goal)}
              <p class="small muted">${ui.esc(today.answered >= goal ? t('home.goalDone') : t('home.remind', { n: goal - today.answered }))}</p>
              <div>
                <span class="small muted">${ui.esc(t('goals.setGoal'))}</span>
                <div class="row gap-2 mt-2">
                  ${GOALS.map((g) => `<button type="button" class="tab" data-goal="${g}" aria-pressed="${g === goal}">${g} ${ui.esc(t('common.questions'))}</button>`).join('')}
                </div>
              </div>
            </div>
            <div class="card stack">
              <h2>📈 ${ui.esc(t('goals.status'))}</h2>
              <div class="stats">
                <div class="stat"><div class="stat-label">${ui.esc(t('home.level'))}</div><div class="stat-value stat-value-sm">${level ? ui.ruby(level.title) : '-'}</div></div>
                <div class="stat"><div class="stat-label">${ui.esc(t('goals.cleared'))}</div><div class="stat-value">${cleared}<small> / ${totalStages}</small></div></div>
                <div class="stat"><div class="stat-label">${ui.esc(t('goals.accuracy'))}</div><div class="stat-value">${P.accuracy()}<small>%</small></div></div>
                <div class="stat"><div class="stat-label">🔥 ${ui.esc(t('home.streak'))}</div><div class="stat-value">${P.streak()}<small> ${ui.esc(t('common.days'))}</small></div></div>
                <div class="stat"><div class="stat-label">⭐ ${ui.esc(t('home.points'))}</div><div class="stat-value">${st.points}<small> pt</small></div></div>
                <div class="stat"><div class="stat-label">${ui.esc(t('goals.titleLabel'))}</div><div class="stat-value stat-value-sm">${title ? ui.esc(title.icon + ' ' + IJC.Badges.rankName(title)) : '-'}</div></div>
                <div class="stat"><div class="stat-label">🪙 ${ui.esc(t('coin.name'))}</div><div class="stat-value">${IJC.Coins.balance()}</div></div>
              </div>
              <div class="row">
                <a class="btn btn-secondary" href="#/calendar">📅 ${ui.esc(t('calendar.title'))}</a>
                ${review ? `<a class="btn btn-secondary" href="#/review">🔁 ${ui.esc(t('goals.reviewN', { n: review }))}</a>` : ''}
              </div>
            </div>
          </div>

          <div class="grid-2 section">
            <a class="card tile" href="#/plans">
              <span class="tile-icon" aria-hidden="true">🗓️</span>
              <span><strong>${ui.esc(t('plans.title'))}</strong><span class="small">${ui.esc(t('goals.plansSub', { n: IJC.Plans.active().length }))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
            <a class="card tile" href="#/shop">
              <span class="tile-icon" aria-hidden="true">🛍️</span>
              <span><strong>${ui.esc(t('shop.title'))}</strong><span class="small">🪙 ${IJC.Coins.balance()}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
            <a class="card tile" href="#/profile">
              <span class="tile-icon" aria-hidden="true">${ui.esc(IJC.Shop.value('icon') || '🙂')}</span>
              <span><strong>${ui.esc(t('profile.title'))}</strong><span class="small">${ui.esc((IJC.Badges.profileTitle() || { name: t('profile.noTitle') }).name)}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
          </div>

          <div class="card section">
            <h2>📶 ${ui.esc(t('goals.stageMap'))}</h2>
            <div class="stack">
              ${IJC.data.levels.map((l) => {
                const s = P.levelStatus(l);
                return `<div>
                  <div class="row gap-2"><strong>${ui.esc(t('levels.levelN', { n: l.order }))} ${ui.ruby(l.title)}</strong>
                    <span class="small muted">${ui.esc(t('levels.progress', { n: s.cleared, total: s.total }))}</span></div>
                  <div class="chips">
                    ${l.stages.map((sg, i) => {
                      const c = P.isCleared(sg.key);
                      const u = P.isUnlocked(sg.key);
                      const label = `${i + 1}. ${ui.plain(sg.title)}`;
                      return c ? `<a class="chip chip-ok" href="#/stage/${l.id}/${sg.id}">✓ ${ui.esc(label)}</a>`
                        : u ? `<a class="chip chip-now" href="#/stage/${l.id}/${sg.id}">▶ ${ui.esc(label)}</a>`
                          : `<span class="chip chip-lock">🔒 ${ui.esc(label)}</span>`;
                    }).join('')}
                  </div></div>`;
              }).join('')}
            </div>
          </div>

          <div class="card section">
            <h2>🏅 ${ui.esc(t('goals.badges'))} <span class="small muted">${IJC.Badges.earned().length} / ${IJC.data.badges.length}</span></h2>
            ${(() => {
              // 獲得した新しい順に 6 個、まだなら次に取れそうなもの
              const got = IJC.Badges.earned().sort((a, b) => (st.badges[b.id] > st.badges[a.id] ? 1 : -1)).slice(0, 6);
              const next = IJC.data.badges.filter((b) => !st.badges[b.id]).slice(0, 6 - got.length);
              return `<div class="badges">${got.map((b) => IJC.badgeCard(b, st.badges[b.id])).join('')}${next.map((b) => IJC.badgeCard(b, null)).join('')}</div>`;
            })()}
            <div class="section"><a class="btn btn-secondary btn-block" href="#/badges">${ui.esc(t('badges.all'))} →</a></div>
          </div>

          <div class="card section">
            <h2>★ ${ui.esc(t('goals.favorites'))}</h2>
            ${favCulture.length || favWords.length ? `
              <div class="row gap-2">
                ${favCulture.map((x) => `<a class="chip" href="#/culture/${x.id}">${x.icon} ${ui.ruby(x.title)}</a>`).join('')}
                ${favWords.map((w) => `<a class="chip" href="#/words">📒 ${ui.esc(w.word)}</a>`).join('')}
              </div>`
              : `<p class="muted">${ui.esc(t('goals.noFav'))}</p>`}
          </div>

          <div class="card section">
            <h2>🕘 ${ui.esc(t('goals.history'))}</h2>
            ${st.history.length ? `<ul class="history">${st.history.slice(0, 20).map((h) => `
              <li><span aria-hidden="true">${TYPE_ICON[h.type] || '•'}</span>
                <span class="grow">${ui.esc(h.title)}<br><span class="small muted">${ui.esc(ui.formatDate(h.date))}</span></span>
                <strong>${h.correct} / ${h.total}</strong></li>`).join('')}</ul>`
              : `<p class="muted">${ui.esc(t('goals.noHistory'))}</p>`}
          </div>`;

        root.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => {
          st.settings.dailyGoal = Number(b.dataset.goal);
          IJC.Store.save();
          ui.toast('✓ ' + t('goals.goalSaved', { n: st.settings.dailyGoal }));
          draw();
        }));
      }
      draw();
    }
  };
})();
