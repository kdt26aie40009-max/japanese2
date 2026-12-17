/**
 * 4. 学習画面（ステージ）
 * 1 説明 → 2 例 → 3 練習 → 4 確認テスト → 結果画面
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const STEPS = ['intro', 'examples', 'practice', 'test'];

  /** 似ている文字の比べ方（大きく横に並べる） */
  function compareBox(item) {
    const ui = IJC.ui;
    return `<div class="compare">${item.compare.map((c) => `
      <div class="compare-cell">
        <span class="compare-char">${ui.ruby(c.jp)}</span>
        ${c.reading ? `<span class="item-reading">${ui.esc(c.reading)}</span>` : ''}
        ${ui.speakBtn(ui.kana(c.jp))}
        ${ui.meaningHtml(c.hint, 'span')}
      </div>`).join('<span class="compare-vs" aria-hidden="true">⇔</span>')}</div>`;
  }

  function itemCard(item) {
    const ui = IJC.ui;
    if (item.compare) {
      return `
        <div class="card item-card item-compare">
          <div class="item-top"><span class="item-jp">${ui.ruby(item.jp)}</span></div>
          ${compareBox(item)}
          ${ui.meaningHtml(item.meaning, 'div')}
          ${item.note ? `<p class="item-note">💡 ${ui.ruby(item.note)}</p>` : ''}
        </div>`;
    }
    const speakText = item.speak || ui.kana(item.jp);
    const word = ui.plain(item.jp);
    const reading = item.reading || (item.jp !== ui.kana(item.jp) ? ui.kana(item.jp) : '');
    const isBig = ui.plain(item.jp).length <= 2;
    return `
      <div class="card item-card">
        <div class="item-top">
          <span class="item-jp ${isBig ? 'big' : ''}">${ui.ruby(item.jp)}</span>
          ${ui.speakBtn(speakText)}
        </div>
        ${item.reading ? `<div class="item-reading">${ui.esc(item.reading)}</div>` : ''}
        ${item.readings ? `<dl class="item-readings">${item.readings.map((r) => `<dt>${ui.ruby(r.label)}</dt><dd>${ui.esc(r.value)}</dd>`).join('')}</dl>` : ''}
        ${ui.meaningHtml(item.meaning, 'div')}
        ${item.note ? `<p class="item-note">💡 ${ui.ruby(item.note)}</p>` : ''}
        ${item.words ? `<ul class="item-words">${item.words.map((w) => `
          <li><strong>${ui.ruby(w.jp)}</strong>${w.reading ? `<span class="item-reading">${ui.esc(w.reading)}</span>` : ''}${ui.meaningHtml(w.meaning)}${ui.speakBtn(ui.kana(w.jp))}</li>`).join('')}</ul>` : ''}
        ${item.sentence ? `<p class="item-sentence">${ui.ruby(item.sentence)} ${ui.speakBtn(ui.kana(item.sentence))}</p>` : ''}
        ${ui.addWordBtn(word, reading, ui.meaning(item.meaning))}
      </div>`;
  }

  IJC.screens.stage = {
    nav: 'learn',
    title: (p) => {
      const f = IJC.Content.stage(p.levelId, p.stageId);
      return f ? f.stage.title : t('stage.title');
    },

    render(root, params) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const found = IJC.Content.stage(params.levelId, params.stageId);
      if (!found) {
        root.innerHTML = `${ui.head(t('stage.title'), '#/levels')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      const { level, stage } = found;
      const back = `#/level/${level.id}`;

      if (!P.isUnlocked(stage.key)) {
        root.innerHTML = `${ui.head(stage.title, back)}
          <div class="card empty"><span class="empty-icon" aria-hidden="true">🔒</span>${ui.esc(t('stage.locked'))}</div>`;
        return;
      }

      let step = Math.max(0, STEPS.indexOf(params.step || 'intro'));
      const done = { intro: false, examples: false, practice: !!P.stageState(stage.key).practiced, test: P.isCleared(stage.key) };

      function draw() {
        const name = STEPS[step];
        root.innerHTML = `
          ${ui.head(stage.title, back)}
          <p class="small muted screen-sub">${ui.esc(t('levels.levelN', { n: level.order }))}・${ui.ruby(level.title)}
            ${stage.subtitle ? `<span class="en">・${ui.esc(ui.meaning(stage.subtitle))}</span>` : ''}</p>
          <ol class="stepper">
            ${STEPS.map((s, i) => `<li><button type="button" data-step="${i}" class="${done[s] ? 'done' : ''}" ${i === step ? 'aria-current="step"' : ''}>
              <span class="step-n">${done[s] ? '✓' : i + 1}</span>${ui.esc(t('stage.step.' + s))}</button></li>`).join('')}
          </ol>
          <div class="stage-body"></div>`;
        root.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
          step = Number(b.dataset.step);
          draw();
        }));
        const body = root.querySelector('.stage-body');
        body.insertAdjacentHTML('beforebegin', IJC.Shiba.line(step===0?9:step===1?10:step===2?11:12,'happy'));
        if (name === 'intro') drawIntro(body);
        if (name === 'examples') drawExamples(body);
        if (name === 'practice') drawPractice(body);
        if (name === 'test') drawTestStart(body);
      }

      function goNext() {
        done[STEPS[step]] = true;
        step = Math.min(step + 1, STEPS.length - 1);
        draw();
        window.scrollTo(0, 0);
      }

      function drawIntro(body) {
        body.innerHTML = `
          <div class="card">
            <h2>📖 ${ui.esc(t('stage.step.intro'))}</h2>
            <ul class="intro-list">
              ${(stage.intro || []).map((p) => {
                const tr = ui.meaning(p);
                return `<li>${ui.ruby(p.text)}${tr ? `<span class="en">${ui.esc(tr)}</span>` : ''}</li>`;
              }).join('')}
            </ul>
          </div>
          <div class="section stage-actions"><button type="button" class="btn btn-primary btn-block" data-act="next">${ui.esc(t('stage.toExamples'))} →</button></div>`;
        body.querySelector('[data-act="next"]').addEventListener('click', goNext);
      }

      function drawExamples(body) {
        body.innerHTML = `
          <div class="grid">${(stage.items || []).map(itemCard).join('')}</div>
          <div class="section stage-actions"><button type="button" class="btn btn-primary btn-block" data-act="next">${ui.esc(t('stage.toPractice'))} →</button></div>`;
        body.querySelector('[data-act="next"]').addEventListener('click', goNext);
      }

      function drawPractice(body) {
        IJC.QuizEngine.run(body, stage.practice || [], {
          onFinish(r) {
            P.markPracticed(stage.key);
            done.practice = true;
            P.addHistory({ type: 'practice', title: `${ui.plain(stage.title)}（${t('stage.step.practice')}）`, correct: r.correct, total: r.total });
            body.innerHTML = `
              <div class="card score">
                <div class="score-num">${r.correct}<small> / ${r.total}</small></div>
                <p class="score-status">${ui.esc(t('stage.practiceDone'))}</p>
                ${r.wrong.length ? `<p class="muted">${ui.esc(t('stage.practiceWrong', { n: r.wrong.length }))}</p>` : ''}
              </div>
              <div class="section stage-actions btn-pair">
                <button type="button" class="btn btn-secondary" data-act="again">↻ ${ui.esc(t('common.again'))}</button>
                <button type="button" class="btn btn-primary" data-act="test">${ui.esc(t('stage.toTest'))} →</button>
              </div>`;
            body.querySelector('[data-act="again"]').addEventListener('click', () => drawPractice(body));
            body.querySelector('[data-act="test"]').addEventListener('click', goNext);
            // 上の ✓ 表示を更新
            const s = root.querySelector('[data-step="2"]');
            if (s) { s.classList.add('done'); s.querySelector('.step-n').textContent = '✓'; }
          }
        });
      }

      function drawTestStart(body) {
        const n = (stage.test || []).length;
        body.innerHTML = `
          <div class="card center">
            <h2>📝 ${ui.esc(t('stage.step.test'))}</h2>
            <p>${ui.esc(t('stage.testInfo', { n, pct: Math.round(P.PASS_RATE * 100) }))}</p>
            ${P.isCleared(stage.key) ? `<p class="chip chip-ok">✓ ${ui.esc(t('levels.cleared'))} ${P.stageState(stage.key).best}%</p>` : ''}
          </div>
          <div class="section stage-actions"><button type="button" class="btn btn-primary btn-block" data-act="start">${ui.esc(t('stage.startTest'))}</button></div>`;
        body.querySelector('[data-act="start"]').addEventListener('click', () => {
          IJC.QuizEngine.run(body, stage.test || [], {
            onFinish(r) {
              const res = P.finishStage(level.id, stage.id, r.correct, r.total);
              IJC.lastResult = {
                kind: 'stage',
                title: `${ui.plain(stage.title)}：${t('stage.step.test')}`,
                correct: r.correct,
                total: r.total,
                wrong: r.wrong,
                passed: res.passed,
                newlyCleared: res.newlyCleared,
                retryHref: `#/stage/${level.id}/${stage.id}/test`,
                nextHref: res.next ? `#/stage/${res.next.level.id}/${res.next.stage.id}` : null,
                nextLabel: res.next ? ui.plain(res.next.stage.title) : '',
                levelHref: back,
                newBadges: res.newBadges
              };
              IJC.Router.go('/result');
            }
          });
        });
      }

      draw();
    }
  };
})();
