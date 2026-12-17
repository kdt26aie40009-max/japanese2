/** 会話練習（決まった会話で練習する模擬会話。AI 会話は今後） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.talk = {
    nav: 'learn',
    title: () => t('learn.talk'),

    render(root) {
      const ui = IJC.ui;
      const list = IJC.services.conversation.list();
      root.innerHTML = `
        ${ui.head(t('learn.talk'), '#/learn')}
        <div class="notice notice-info"><span aria-hidden="true">ℹ️</span><span>${ui.esc(t('talk.note'))}</span></div>
        <div class="grid-2 section">
          ${list.map((c) => `
            <a class="card tile" href="#/talk/${c.id}">
              <span class="tile-icon" aria-hidden="true">${c.icon}</span>
              <span><strong>${ui.ruby(c.title)}</strong><span class="small en">${ui.esc(ui.meaning(c.subtitle))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>`).join('')}
        </div>`;
    }
  };

  IJC.screens.talkRun = {
    nav: 'learn',
    title: (p) => {
      const c = IJC.services.conversation.get(p.id);
      return c ? c.title : t('learn.talk');
    },

    render(root, params) {
      const ui = IJC.ui;
      const conv = IJC.services.conversation.get(params.id);
      if (!conv) {
        root.innerHTML = `${ui.head(t('learn.talk'), '#/talk')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      let i = 0;
      let firstTry = 0;
      let missedThis = false;
      const log = [];

      function draw() {
        const s = conv.steps[i];
        const opts = ui.shuffle(s.choices);
        root.innerHTML = `
          ${ui.head(conv.title, '#/talk')}
          <div class="quiz-top"><span class="quiz-count">${ui.esc(t('quiz.count', { n: i + 1, total: conv.steps.length }))}</span>${ui.bar(i / conv.steps.length, 'bar-primary')}</div>
          ${log.length ? `<div class="card stack mb-3">${log.map((l) => `
            <div class="bubble ${l.me ? 'bubble-me' : ''}">
              <span class="bubble-who">${ui.ruby(l.who)}</span><span class="text">${ui.ruby(l.text)}</span></div>`).join('')}</div>` : ''}
          <div class="card quiz-card">
            ${s.situation ? `<p class="situation">📍 ${ui.ruby(s.situation)}</p>` : ''}
            ${s.line ? `<div class="bubble"><span class="bubble-who">${ui.ruby(s.speaker || conv.partner)}</span><span class="text">${ui.ruby(s.line)}${ui.meaning(s) ? `<span class="en block">${ui.esc(ui.meaning(s))}</span>` : ''}</span>${ui.speakBtn(ui.kana(s.line))}</div>` : ''}
            <p class="quiz-q">${ui.esc(t('talk.yourReply'))}</p>
            <div class="choices">${opts.map((c, k) => `<button type="button" class="choice" data-k="${k}">${ui.ruby(c.text)}<span class="mark" aria-hidden="true"></span></button>`).join('')}</div>
            <div class="feedback" aria-live="polite"></div>
          </div>`;
        root.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
          const c = opts[Number(b.dataset.k)];
          const fb = root.querySelector('.feedback');
          if (c.ok) {
            if (!missedThis) firstTry++;
            root.querySelectorAll('.choice').forEach((x) => (x.disabled = true));
            b.classList.add('is-correct');
            b.querySelector('.mark').textContent = '✓';
            IJC.services.speech.speak(ui.kana(c.text));
            fb.innerHTML = `<div class="fb fb-ok"><strong>✓ ${ui.esc(t('talk.good'))}</strong>${c.hint ? `<p>${ui.ruby(c.hint)}</p>` : ''}</div>
              <button type="button" class="btn btn-primary btn-block" data-act="next">${ui.esc(i === conv.steps.length - 1 ? t('quiz.finish') : t('quiz.next'))} →</button>`;
            const nx = fb.querySelector('[data-act="next"]');
            nx.addEventListener('click', () => {
              if (s.line) log.push({ who: s.speaker || conv.partner, text: s.line });
              log.push({ who: t('talk.me'), text: c.text, me: true });
              i++;
              missedThis = false;
              if (i < conv.steps.length) draw();
              else finish();
            });
            nx.focus({ preventScroll: true });
          } else {
            missedThis = true;
            b.disabled = true;
            b.classList.add('is-wrong');
            b.querySelector('.mark').textContent = '✗';
            fb.innerHTML = `<div class="fb fb-ng"><strong>✗ ${ui.esc(t('talk.tryAgain'))}</strong>${c.hint ? `<p>${ui.ruby(c.hint)}</p>` : ''}</div>`;
          }
        }));
      }

      function finish() {
        const total = conv.steps.length;
        IJC.Progress.addHistory({ type: 'talk', title: `${t('learn.talk')}：${ui.plain(conv.title)}`, correct: firstTry, total });
        const newBadges = IJC.Progress.addStat('talkCompleted', 1);
        IJC.lastResult = {
          kind: 'talk', title: `${t('learn.talk')}：${ui.plain(conv.title)}`,
          correct: firstTry, total, wrong: [], retryHref: '#/talk/' + conv.id, newBadges
        };
        IJC.Router.go('/result');
      }

      draw();
    }
  };
})();
