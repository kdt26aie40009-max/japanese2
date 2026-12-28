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

      const lens = IJC.Lens?.labels();
      const cameraTitle = {
        ja:'カメラ翻訳', en:'Camera translation', zh:'相机翻译', ko:'카메라 번역',
        vi:'Dịch bằng camera', ne:'क्यामेरा अनुवाद', id:'Terjemahan kamera', my:'ကင်မရာဖြင့် ဘာသာပြန်ရန်'
      };
      root.innerHTML = `
        ${lens ? `<a class="lens-entry" href="#/lens">
          <svg aria-hidden="true" width="44" height="44" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M6 8h4l2-3h8l2 3h4q3 0 3 3v13q0 3-3 3H6q-3 0-3-3V11q0-3 3-3Z"/>
            <circle cx="16" cy="17" r="6"/><path d="M24 12h2"/>
          </svg>
          <span><strong>${ui.esc(cameraTitle[IJC.i18n.lang] || lens[0])}</strong>
            <small>${ui.esc(lens.slice(1,4).join(' · '))}</small></span>
          <b aria-hidden="true">→</b>
        </a>` : ''}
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
