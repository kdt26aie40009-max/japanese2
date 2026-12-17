/** 3. レベル選択画面 と レベル詳細（ステージ一覧） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /** JLPT の目安（模擬試験は今後） */
  function jlptChip(level) {
    return level.jlpt ? `<span class="chip chip-jlpt" title="${IJC.ui.esc(t('levels.jlptNote'))}">JLPT ${IJC.ui.esc(level.jlpt)}</span>` : '';
  }

  IJC.screens.levels = {
    nav: 'learn',
    title: () => t('levels.title'),

    render(root) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const current = P.currentLevel();

      const cards = IJC.data.levels.map((level) => {
        const s = P.levelStatus(level);
        const status = s.done
          ? `<span class="chip chip-ok">✓ ${ui.esc(t('levels.done'))}</span>`
          : !s.unlocked
            ? `<span class="chip chip-lock">🔒 ${ui.esc(t('levels.locked'))}</span>`
            : current && current.id === level.id
              ? `<span class="chip chip-now">▶ ${ui.esc(t('levels.now'))}</span>`
              : '';
        const inner = `
          <span class="level-num" aria-hidden="true"><span><small>Lv</small>${level.order}</span></span>
          <span class="level-body">
            <span class="row gap-2"><h2>${ui.ruby(level.title)}</h2>${jlptChip(level)}${status}</span>
            <span class="small muted">${ui.ruby(level.description)}</span>
            ${level.summary ? `<span class="small en">${ui.esc(ui.meaning(level.summary))}</span>` : ''}
            ${ui.bar(s.total ? s.cleared / s.total : 0)}
            <span class="small muted">${ui.esc(t('levels.progress', { n: s.cleared, total: s.total }))}</span>
          </span>`;
        const cls = `card level-card ${s.done ? 'done' : ''} ${s.unlocked ? '' : 'locked'}`;
        return s.unlocked
          ? `<a class="${cls}" href="#/level/${level.id}" aria-label="${ui.esc(t('levels.levelN', { n: level.order }) + ' ' + ui.plain(level.title))}">${inner}</a>`
          : `<div class="${cls}">${inner}</div>`;
      });

      root.innerHTML = `
        ${ui.head(t('levels.title'), '#/learn')}
        <p class="muted">${ui.esc(t('levels.lead'))}</p>
        <div class="stack">${cards.join('')}</div>`;
    }
  };

  IJC.screens.level = {
    nav: 'learn',
    title: (p) => {
      const l = IJC.Content.level(p.levelId);
      return l ? l.title : t('levels.title');
    },

    render(root, params) {
      const ui = IJC.ui;
      const P = IJC.Progress;
      const level = IJC.Content.level(params.levelId);
      if (!level) {
        root.innerHTML = `${ui.head(t('levels.title'), '#/levels')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }

      const rows = level.stages.map((stage, i) => {
        const cleared = P.isCleared(stage.key);
        const unlocked = P.isUnlocked(stage.key);
        const ss = P.stageState(stage.key);
        const status = cleared
          ? `<span class="chip chip-ok">✓ ${ui.esc(t('levels.cleared'))} ${ss.best}%</span>`
          : unlocked
            ? `<span class="chip chip-now">▶ ${ui.esc(t('levels.open'))}</span>`
            : `<span class="chip chip-lock">🔒 ${ui.esc(t('levels.locked'))}</span>`;
        const inner = `
          <span class="stage-no" aria-hidden="true">${cleared ? '✓' : i + 1}</span>
          <span class="grow">
            <strong>${ui.ruby(stage.title)}</strong>
            ${stage.subtitle ? `<span class="small en">${ui.esc(ui.meaning(stage.subtitle))}</span>` : ''}
          </span>
          ${status}`;
        const cls = `card stage-row ${cleared ? 'done' : ''} ${unlocked ? '' : 'locked'}`;
        return unlocked
          ? `<a class="${cls}" href="#/stage/${level.id}/${stage.id}">${inner}</a>`
          : `<div class="${cls}">${inner}</div>`;
      });

      const s = P.levelStatus(level);
      // いちばん上に「はじめる／つづきから」（説明とステージ一覧をスクロールしなくても始められる）
      const nextStage = level.stages.find((x) => P.isUnlocked(x.key) && !P.isCleared(x.key));
      const startBtn = nextStage
        ? `<a class="btn btn-primary btn-block level-start" href="#/stage/${level.id}/${nextStage.id}">
             <span aria-hidden="true">▶</span> ${ui.esc(t(s.cleared ? 'home.continue' : 'common.start'))}<span class="grow">：${ui.ruby(nextStage.title)}</span></a>`
        : '';
      root.innerHTML = `
        ${ui.head(t('levels.levelN', { n: level.order }) + '　' + level.title, '#/levels')}
        ${startBtn}
        <div class="card">
          <p>${ui.ruby(level.description)} ${jlptChip(level)}</p>
          ${level.summary ? `<p class="en">${ui.esc(ui.meaning(level.summary))}</p>` : ''}
          ${level.jlpt ? `<p class="small muted">${ui.esc(t('levels.jlptNote'))}</p>` : ''}
          <strong class="small">${ui.esc(t('levels.topics'))}</strong>
          <ul class="topics">${(level.topics || []).map((x) => `<li>${ui.ruby(x)}</li>`).join('')}</ul>
          <div class="mt-3">${ui.bar(s.total ? s.cleared / s.total : 0)}
            <span class="small muted">${ui.esc(t('levels.progress', { n: s.cleared, total: s.total }))}</span></div>
        </div>
        <div class="section">
          <h2>${ui.esc(t('levels.stages'))}</h2>
          <p class="small muted">${ui.esc(t('levels.unlockRule', { pct: Math.round(P.PASS_RATE * 100) }))}</p>
          <div class="stack">${rows.join('')}</div>
        </div>`;
    }
  };
})();
