/** 復習：まちがえた問題に再挑戦／正解した問題もふり返る */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const SIZE = 10;

  IJC.screens.review = {
    nav: 'learn',
    title: () => t('learn.review'),

    render(root) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const wrong = P.reviewList();
      const mastered = P.masteredList();

      function startQuiz(list, label) {
        const qs = ui.shuffle(list).slice(0, SIZE);
        root.innerHTML = `${ui.head(label, '#/review')}<div class="quiz-box"></div>`;
        IJC.QuizEngine.run(root.querySelector('.quiz-box'), qs, {
          onAnswer: (q, ok) => P.recordReview(ok),
          onFinish(r) {
            P.addHistory({ type: 'review', title: label, correct: r.correct, total: r.total });
            IJC.lastResult = {
              kind: 'review', title: label, correct: r.correct, total: r.total, wrong: r.wrong,
              retryHref: '#/review', newBadges: []
            };
            IJC.Router.go('/result');
          }
        });
      }

      root.innerHTML = `
        ${ui.head(t('learn.review'), '#/learn')}
        <div class="grid-2">
          <div class="card stack">
            <h2>🔁 ${ui.esc(t('review.wrong'))}</h2>
            <p class="muted">${ui.esc(wrong.length ? t('review.wrongN', { n: wrong.length }) : t('review.wrongNone'))}</p>
            ${wrong.length ? `<button type="button" class="btn btn-primary btn-block" data-act="wrong">${ui.esc(t('common.start'))}</button>` : ''}
          </div>
          <div class="card stack">
            <h2>✓ ${ui.esc(t('review.mastered'))}</h2>
            <p class="muted">${ui.esc(mastered.length ? t('review.masteredN', { n: mastered.length }) : t('review.masteredNone'))}</p>
            ${mastered.length ? `<button type="button" class="btn btn-secondary btn-block" data-act="mastered">${ui.esc(t('common.start'))}</button>` : ''}
          </div>
        </div>
        ${!wrong.length && !mastered.length ? `<div class="section"><a class="btn btn-primary btn-block" href="#/levels">${ui.esc(t('learn.levels'))}</a></div>` : ''}`;

      const w = root.querySelector('[data-act="wrong"]');
      if (w) w.addEventListener('click', () => startQuiz(wrong, t('review.wrong')));
      const m = root.querySelector('[data-act="mastered"]');
      if (m) m.addEventListener('click', () => startQuiz(mastered, t('review.mastered')));
    }
  };
})();
