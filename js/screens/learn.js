/** 2. 日本語学習メニュー */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.learn = {
    nav: 'learn',
    title: () => t('cat.learn'),

    render(root) {
      const ui = IJC.ui;
      const review = IJC.Progress.reviewList().length;
      const words = IJC.Store.state.words.length;
      const tiles = [
        { href: '#/levels', icon: '📶', title: t('learn.levels'), sub: t('learn.levelsSub') },
        { href: '#/quiz', icon: '🎮', title: t('learn.quiz'), sub: t('learn.quizSub') },
        { href: '#/review', icon: '🔁', title: t('learn.review'), sub: review ? t('learn.reviewN', { n: review }) : t('learn.reviewSub') },
        { href: '#/talk', icon: '💬', title: t('learn.talk'), sub: t('learn.talkSub') },
        { href: '#/topics', icon: '🗣️', title: t('topics.title'), sub: t('learn.topicsSub') },
        { href: '#/words', icon: '📒', title: t('learn.words'), sub: t('learn.wordsN', { n: words }) },
        { href: '#/easy', icon: '🌱', title: t('learn.easy'), sub: t('learn.easySub') }
      ];

      root.innerHTML = `
        ${ui.head(t('cat.learn'), '#/')}
        <div class="grid-2">
          ${tiles.map((x) => `
            <a class="card tile" href="${x.href}">
              <span class="tile-icon" aria-hidden="true">${x.icon}</span>
              <span><strong>${ui.esc(x.title)}</strong><span class="small">${ui.esc(x.sub)}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>`).join('')}
        </div>`;
    }
  };
})();
