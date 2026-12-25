/** 6. 学習結果画面 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.result = {
    nav: 'learn',
    title: () => t('result.title'),

    render(root) {
      const ui = IJC.ui;
      const r = IJC.lastResult;
      if (!r) {
        root.innerHTML = `${ui.head(t('result.title'), '#/learn')}
          <div class="card empty"><span class="empty-icon" aria-hidden="true">📄</span>${ui.esc(t('result.none'))}</div>
          <div class="section"><a class="btn btn-primary btn-block" href="#/learn">${ui.esc(t('cat.learn'))}</a></div>`;
        return;
      }

      const pct = r.total ? Math.round((r.correct / r.total) * 100) : 0;
      let status = '';
      if (r.kind === 'stage') {
        status = r.passed
          ? `<p class="score-status pass">🎉 ${ui.esc(r.newlyCleared ? t('result.cleared') : t('result.passed'))}</p>`
          : `<p class="score-status fail">💪 ${ui.esc(t('result.failed', { pct: Math.round(IJC.Progress.PASS_RATE * 100) }))}</p>`;
      } else {
        status = `<p class="score-status ${pct >= 80 ? 'pass' : 'fail'}">${pct >= 80 ? '🎉 ' + ui.esc(t('result.great')) : '💪 ' + ui.esc(t('result.keepGoing'))}</p>`;
      }

      const badges = (r.newBadges || []).length
        ? `<div class="card section"><h2>🏅 ${ui.esc(t('result.newBadges'))}</h2>
            <div class="badges">${r.newBadges.map((b) => `<div class="badge"><span class="badge-icon" aria-hidden="true">${b.icon}</span><strong>${ui.esc(IJC.Badges.name(b))}</strong></div>`).join('')}</div></div>`
        : '';

      const wrong = (r.wrong || []).length
        ? `<div class="card section">
            <h2>✗ ${ui.esc(t('result.wrongList'))}</h2>
            <ul class="wrong-list">${r.wrong.map((q) => `
              <li>
                <div>${q.context ? ui.ruby(q.context) + ' — ' : ''}${q.image ? ui.esc(q.image) + ' ' : ''}${ui.ruby(q.q)}</div>
                ${ui.questionTranslation(q)}
                <div class="ans">✓ ${ui.ruby(IJC.Content.answerText(q))}</div>
                ${q.explain ? `<div class="small muted">${ui.ruby(IJC.Content.explanationText(q))}</div>` : ''}
              </li>`).join('')}</ul>
          </div>`
        : '';

      const buttons = [];
      if (r.kind === 'stage' && r.passed && r.nextHref) {
        buttons.push(`<a class="btn btn-primary btn-block" href="${r.nextHref}">${ui.esc(t('result.next'))}：${ui.esc(r.nextLabel)} →</a>`);
      }
      if ((r.wrong || []).length) {
        buttons.push(`<button type="button" class="btn ${buttons.length ? 'btn-secondary' : 'btn-primary'} btn-block" data-act="retryWrong">🔁 ${ui.esc(t('result.retryWrong'))}</button>`);
      }
      if (r.retryHref) {
        buttons.push(`<a class="btn btn-secondary btn-block" href="${r.retryHref}">↻ ${ui.esc(r.kind === 'stage' ? t('result.retryStage') : t('common.again'))}</a>`);
      }
      if (r.levelHref) {
        buttons.push(`<a class="btn btn-secondary btn-block" href="${r.levelHref}">📶 ${ui.esc(t('result.toLevel'))}</a>`);
      }
      buttons.push(`<a class="btn btn-secondary btn-block" href="#/">🏠 ${ui.esc(t('nav.home'))}</a>`);

      root.innerHTML = `
        ${ui.head(t('result.title'), r.levelHref || '#/learn')}
        <div class="card score">
          <p class="muted m-0">${ui.esc(r.title)}</p>
          <div class="score-num">${r.correct}<small> / ${r.total}</small></div>
          <div class="score-pct">${ui.esc(t('result.rate'))} ${pct}%</div>
          ${status}
        </div>
        ${badges}
        ${wrong}
        <div class="section stack">${buttons.join('')}</div>`;

      const retry = root.querySelector('[data-act="retryWrong"]');
      if (retry) {
        retry.addEventListener('click', () => {
          const qs = r.wrong.slice();
          root.innerHTML = `${ui.head(t('result.retryWrong'), '#/result')}<div class="retry-box"></div>`;
          root.querySelector('.back').addEventListener('click', (e) => { e.preventDefault(); IJC.Router.refresh(); });
          IJC.QuizEngine.run(root.querySelector('.retry-box'), qs, {
            onFinish(res) {
              IJC.Progress.addHistory({ type: 'review', title: t('result.retryWrong'), correct: res.correct, total: res.total });
              IJC.lastResult = {
                kind: 'retry',
                title: t('result.retryWrong'),
                correct: res.correct,
                total: res.total,
                wrong: res.wrong,
                levelHref: r.levelHref,
                newBadges: []
              };
              IJC.Router.refresh();
            }
          });
        });
      }
    }
  };
})();
