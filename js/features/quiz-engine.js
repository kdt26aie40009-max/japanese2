/**
 * クイズの実行部品。ステージの練習・確認テスト・クイズ・復習で共通に使う。
 *
 * 問題の形式（data/levels/*.js）
 *   choice  : 正しいものを選ぶ          { type, q, choices[], answer }
 *   fill    : 空欄に入る言葉を選ぶ      { type, q:'…＿＿…', choices[], answer }
 *   reply   : 会話の返事を選ぶ          { type, context, speaker, q, choices[], answer }
 *   picture : イラストに合う言葉を選ぶ  { type, image, q, choices[], answer }
 *   order   : ならべかえ                { type, q, answer:[…], alternatives?:[[…]] }
 *   共通の任意項目: passage（短い文章）, explain（解説）, speak（読み上げ文）
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  function run(root, questions, opts) {
    const o = Object.assign({ record: true, onFinish: () => {} }, opts);
    const ui = IJC.ui;
    let index = 0;
    let correct = 0;
    const wrong = [];

    const box = document.createElement('div');
    box.className = 'quiz';
    root.replaceChildren(box);

    function renderQuestion() {
      const q = questions[index];
      const total = questions.length;
      box.innerHTML = `
        <div class="quiz-top">
          <span class="quiz-count">${ui.esc(t('quiz.count', { n: index + 1, total }))}</span>
          ${ui.bar(index / total, 'bar-primary')}
        </div>
        <div class="card quiz-card">
          ${q.passage ? `<div class="passage">${ui.ruby(q.passage)}</div>` : ''}
          ${q.context ? `<div class="bubble">${q.speaker ? `<span class="bubble-who">${ui.ruby(q.speaker)}</span>` : ''}<span class="text">${ui.ruby(q.context)}</span>${ui.speakBtn(ui.kana(q.context))}</div>` : ''}
          ${q.image ? `<div class="quiz-image" role="img" aria-label="${ui.esc(q.imageLabel || t('quiz.picture'))}">${ui.esc(q.image)}</div>` : ''}
          <p class="quiz-q"><span>${ui.ruby(q.q)}</span>${q.speak ? ui.speakBtn(q.speak) : ''}</p>
          ${ui.questionTranslation(q)}
          <div class="quiz-body"></div>
          <div class="feedback" aria-live="polite"></div>
        </div>`;
      const body = box.querySelector('.quiz-body');
      if (q.type === 'order') renderOrder(q, body);
      else renderChoices(q, body);
    }

    function renderChoices(q, body) {
      const options = ui.shuffle(q.choices);
      const labels = options.map((c) => IJC.Content.choiceText(q, c));
      const short = labels.every((c) => ui.plain(c).length <= 8);
      // 1〜2 文字の選択肢（ぱ・ば など）は、形の違いが分かるように大きく表示する
      const chars = labels.every((c) => ui.plain(c).replace(/\s/g, '').length <= 2);
      body.innerHTML = `<div class="choices ${short ? 'two-col' : ''} ${chars ? 'char-choices' : ''}">${labels
        .map((c, i) => `<button type="button" class="choice" data-i="${i}">${ui.ruby(c)}<span class="mark" aria-hidden="true"></span></button>`)
        .join('')}</div>`;
      const buttons = Array.from(body.querySelectorAll('.choice'));
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = options[Number(btn.dataset.i)];
          const ok = picked === q.answer;
          buttons.forEach((b) => {
            b.disabled = true;
            const val = options[Number(b.dataset.i)];
            if (val === q.answer) {
              b.classList.add('is-correct');
              b.querySelector('.mark').textContent = '✓ ' + t('quiz.answerMark');
            } else if (b === btn) {
              b.classList.add('is-wrong');
              b.querySelector('.mark').textContent = '✗';
            }
          });
          answered(q, ok);
        });
      });
    }

    function renderOrder(q, body) {
      const pool = ui.shuffle(q.answer.map((text, id) => ({ text, id })));
      // まれに正解と同じ並びになったら並べ直す
      if (pool.length > 1 && pool.every((p, i) => p.text === q.answer[i])) pool.push(pool.shift());
      const placed = [];
      let locked = false;

      function draw() {
        const remaining = pool.filter((p) => !placed.includes(p));
        body.innerHTML = `
          <div class="order-answer" aria-label="${ui.esc(t('quiz.orderArea'))}">
            ${placed.length
              ? placed.map((p, k) => `<button type="button" class="tile-btn placed" data-k="${k}" ${locked ? 'disabled' : ''}>${ui.ruby(p.text)}</button>`).join('')
              : `<span class="order-hint">${ui.esc(t('quiz.orderHint'))}</span>`}
          </div>
          <div class="order-pool">
            ${remaining.map((p) => `<button type="button" class="tile-btn" data-id="${p.id}" ${locked ? 'disabled' : ''}>${ui.ruby(p.text)}</button>`).join('')}
          </div>
          ${locked ? '' : `<div class="row">
            <button type="button" class="btn btn-secondary" data-act="clear" ${placed.length ? '' : 'disabled'}>${ui.esc(t('quiz.clear'))}</button>
            <button type="button" class="btn btn-primary" data-act="check" ${placed.length === pool.length ? '' : 'disabled'}>${ui.esc(t('quiz.check'))}</button>
          </div>`}`;

        body.querySelectorAll('.order-pool .tile-btn').forEach((b) => b.addEventListener('click', () => {
          placed.push(pool.find((p) => p.id === Number(b.dataset.id)));
          draw();
        }));
        body.querySelectorAll('.order-answer .tile-btn').forEach((b) => b.addEventListener('click', () => {
          placed.splice(Number(b.dataset.k), 1);
          draw();
        }));
        const clear = body.querySelector('[data-act="clear"]');
        if (clear) clear.addEventListener('click', () => { placed.length = 0; draw(); });
        const check = body.querySelector('[data-act="check"]');
        if (check) check.addEventListener('click', () => {
          const got = placed.map((p) => p.text).join('');
          const accepted = [q.answer].concat(q.alternatives || []).map((a) => a.join(''));
          const ok = accepted.includes(got);
          locked = true;
          draw();
          answered(q, ok);
        });
      }
      draw();
    }

    function answered(q, ok) {
      if (ok) correct++;
      else wrong.push(q);
      if (o.record) IJC.Progress.recordAnswer(q, ok);
      if (o.onAnswer) o.onAnswer(q, ok);

      const last = index === questions.length - 1;
      const fb = box.querySelector('.feedback');
      const answerText = IJC.Content.answerText(q);
      fb.innerHTML = `
        <div class="fb ${ok ? 'fb-ok' : 'fb-ng'}">
          <strong>${ok ? '✓ ' + ui.esc(t('quiz.correct')) : '✗ ' + ui.esc(t('quiz.wrong'))}</strong>
          ${ok ? '' : `<p>${ui.esc(t('quiz.answerIs'))} <b>${ui.ruby(answerText)}</b></p>`}
          ${q.explain ? `<p>${ui.ruby(IJC.Content.explanationText(q))}</p>` : ''}
        </div>
        <button type="button" class="btn btn-primary btn-block" data-act="next">${ui.esc(last ? t('quiz.finish') : t('quiz.next'))} →</button>`;
      if(IJC.Shiba) fb.insertAdjacentHTML('afterbegin',IJC.Shiba.line(ok?13:14,'happy'));
      const next = fb.querySelector('[data-act="next"]');
      next.addEventListener('click', () => {
        index++;
        if (index < questions.length) {
          renderQuestion();
          window.scrollTo({ top: 0 });
        } else {
          o.onFinish({ correct, total: questions.length, wrong });
        }
      });
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest' });
    }

    if (!questions.length) {
      o.onFinish({ correct: 0, total: 0, wrong: [] });
      return;
    }
    renderQuestion();
  }

  IJC.QuizEngine = { run };
})();
