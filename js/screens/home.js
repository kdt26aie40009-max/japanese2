/**
 * 1. ホーム画面
 * 情報を絞り、「つづきから」と今日の進み具合だけを大きく見せる。
 * お知らせは優先度の高いもの 1 件だけ（計画の受け取り → 復習）。
 * 細かい記録・計画・称号はナビの記録（マイページ）から見る。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.home = {
    nav: 'home',
    title: () => '',

    render(root) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const st = IJC.Store.state;
      const today = P.todayLog();
      const goal = st.settings.dailyGoal;
      const next = P.nextStage();
      const review = P.reviewList().length;
      const ch = P.todayChallenge();
      const claimable = IJC.Plans.list().filter((p) => IJC.Plans.canClaim(p)).length;
      const icon = (IJC.Shop && IJC.Shop.value('icon')) || '🙂';
      const badge = IJC.Badges.profileTitle();
      const left = Math.max(0, goal - today.answered);

      const nextCard = next
        ? `<a class="card home-next" href="#/stage/${next.level.id}/${next.stage.id}">
             <span class="home-next-body">
               <span class="home-next-label">▶ ${ui.esc(t('home.continue'))}</span>
               <strong class="home-next-title">${ui.ruby(next.stage.title)}</strong>
               <span class="home-next-sub">${ui.ruby(next.level.title)}</span>
             </span>
             <span class="home-next-go" aria-hidden="true">→</span>
           </a>`
        : `<a class="card home-next" href="#/quiz">
             <span class="home-next-body">
               <span class="home-next-label">🎉 ${ui.esc(t('home.allClear'))}</span>
               <strong class="home-next-title">${ui.esc(t('home.allClearSub'))}</strong>
             </span>
             <span class="home-next-go" aria-hidden="true">→</span>
           </a>`;

      // お知らせは 1 件だけ
      let notice = '';
      if (claimable) {
        notice = `
          <div class="notice notice-info">
            <span class="notice-icon" aria-hidden="true">🎁</span>
            <span class="grow">${ui.esc(t('home.planClaim', { n: claimable }))}</span>
            <a class="btn btn-primary btn-small" href="#/plans">${ui.esc(t('common.open'))}</a>
          </div>`;
      } else if (review) {
        notice = `
          <div class="notice notice-info">
            <span class="notice-icon" aria-hidden="true">🔁</span>
            <span class="grow">${ui.esc(t('home.review', { n: review }))}</span>
            <a class="btn btn-secondary btn-small" href="#/review">${ui.esc(t('common.start'))}</a>
          </div>`;
      }

      root.innerHTML = `
        <div class="home-top">
          <div class="home-greet">
            <h1>${ui.esc(t('home.hello'))}</h1>
            <p class="muted">${ui.esc(t('home.sub'))}</p>
          </div>
          <a class="home-me" href="#/profile" aria-label="${ui.esc(t('profile.title'))}">
            <span class="home-avatar" aria-hidden="true">${ui.esc(icon)}</span>
            <span class="home-me-title">${badge ? ui.esc(badge.icon + ' ' + badge.name) : ui.esc(t('profile.noTitle'))}</span>
            <span class="coin-pill" title="${ui.esc(t('coin.name'))}">🪙 ${IJC.Coins.balance()}</span>
          </a>
        </div>

        ${nextCard}
        ${IJC.Lens ? `<a class="card lens-entry" href="#/lens">📷 ${ui.esc(IJC.Lens.labels()[0])} <span>→</span></a>` : ''}

        <div class="card home-today">
          <div class="home-today-row">
            <span class="home-today-label"><span aria-hidden="true">🎯</span> ${ui.esc(t('home.today'))}</span>
            <span class="home-today-value"><strong>${today.answered}</strong> / ${goal} ${ui.esc(t('common.questions'))}</span>
          </div>
          ${ui.bar(today.answered / goal)}
          <div class="home-today-foot small muted">
            <span>${ui.esc(left ? t('home.remind', { n: left }) : t('home.goalDone'))}</span>
            <span><span aria-hidden="true">🔥</span> ${ui.esc(t('home.streak'))} ${P.streak()} ${ui.esc(t('common.days'))}</span>
          </div>
          ${ch ? `
          <div class="home-challenge ${ch.done ? 'done' : ''}">
            <span class="home-challenge-icon" aria-hidden="true">${ch.done ? '✅' : '⚡'}</span>
            <span class="grow">
              <span class="small muted home-challenge-label">${ui.esc(t('home.challenge'))}</span>
              <span class="home-challenge-text">${ui.esc(t('challenge.' + ch.def.metric, { n: ch.def.value }))}</span>
              <span class="small muted">${ch.done ? ui.esc(t('home.challengeDone')) : `${ch.now} / ${ch.def.value}`}</span>
            </span>
            <span class="coin-pill">🪙 ${ch.def.reward}</span>
          </div>` : ''}
        </div>

        ${notice}`;
    }
  };
})();
