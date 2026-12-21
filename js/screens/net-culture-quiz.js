/**
 * 番外編「日本のネット文化」の4択クイズ（#/net-culture-quiz）。
 * データは IJC.data.netCultureQuiz（data/net-culture-quiz.js）。通常学習の904問とは独立していて、
 * 問題IDの登録・学習記録・コイン・保存には一切触れない（結果は画面を開いている間だけ）。
 * 問題の根拠は辞典の記事（net-*）か年表の項目（tl-*）で、ref からそこへ移れる。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const TYPES = ['meaning', 'usage', 'history'];
  const LANGS = ['en', 'zh', 'ko', 'vi', 'ne', 'id'];
  const ID_RE = /^ncq-[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const ROUND = 10;
  const str = (v) => typeof v === 'string' && v.trim() !== '';

  /** 出題できる問題（形式が崩れたもの・重複・根拠が見つからないものは除く） */
  function questions() {
    const raw = IJC.data && IJC.data.netCultureQuiz;
    if (!Array.isArray(raw)) return [];
    const arts = Array.isArray(IJC.data.netCulture) ? IJC.data.netCulture : [];
    const tl = IJC.netCultureTimeline ? IJC.netCultureTimeline.entries() : [];
    const seen = new Set();
    return raw.filter((q) => {
      if (!q || !ID_RE.test(q.id || '') || seen.has(q.id) || !TYPES.includes(q.type) || !str(q.q) || !str(q.explain)) return false;
      if (!Array.isArray(q.choices) || q.choices.length !== 4 || !q.choices.every(str) || new Set(q.choices).size !== 4) return false;
      const ok = /^net-/.test(q.ref || '') ? arts.some((a) => a && a.id === q.ref) : /^tl-/.test(q.ref || '') && tl.some((e) => e.id === q.ref);
      if (!ok) return false;
      seen.add(q.id);
      return true;
    });
  }

  /** 訳（UI の言語。日本語表示のときは英語）。無ければ空 */
  function tr(q, field, i) {
    const m = q.meaning && q.meaning[IJC.i18n.meaningLang];
    if (!m) return '';
    const v = i === undefined ? m[field] : (Array.isArray(m[field]) && m[field].length === 4 ? m[field][i] : undefined);
    return str(v) ? v : '';
  }
  function trHtml(q, field, tag, i) {
    const v = tr(q, field, i);
    const el = tag || 'p';
    return v ? `<${el} class="meaning en" lang="${IJC.ui.esc(IJC.i18n.meaningLang)}">${IJC.ui.esc(v)}</${el}>` : '';
  }

  function shuffle(a) {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
    return b;
  }

  // 1回分の状態（画面を開いている間だけ。保存しない）
  let run = null; // { type, items: [{ q, order:[4つの元番号], picked }], index }
  let pickType = 'all';

  function start(type, pool) {
    const list = shuffle(pool.filter((q) => type === 'all' || q.type === type)).slice(0, ROUND);
    run = { type, index: 0, items: list.map((q) => ({ q, order: shuffle([0, 1, 2, 3]), picked: null })) };
  }

  const refHref = (ref) => (/^net-/.test(ref) ? '#/net-culture/' + ref : '#/net-culture-timeline');
  const refLabel = (ref) => t(/^net-/.test(ref) ? 'netCulture.q.readArticle' : 'netCulture.q.readTimeline');

  IJC.screens.netCultureQuiz = {
    nav: 'culture',
    title: () => t('netCulture.q.title'),
    render(root) {
      const ui = IJC.ui;
      const pool = questions();
      if (!pool.length) {
        root.innerHTML = '';
        setTimeout(() => { history.replaceState(null, '', '#/net-culture'); IJC.Router.render(); }, 0);
        return;
      }

      function draw() {
        if (!run) return drawStart();
        if (run.index >= run.items.length) return drawResult();
        return drawQuestion();
      }

      function drawStart() {
        const count = (type) => pool.filter((q) => type === 'all' || q.type === type).length;
        root.innerHTML = `
          ${ui.head(t('netCulture.q.title'), '#/net-culture')}
          <p><span class="chip chip-draft">${ui.esc(t('netCulture.draft'))}</span> ${ui.esc(t('netCulture.q.lead'))}</p>
          <div class="card ncq-start">
            <fieldset class="tl-filter">
              <legend>${ui.esc(t('netCulture.q.pick'))}</legend>
              <div class="tl-chips">
                ${['all', ...TYPES].map((type) => `
                <button type="button" class="tl-chip" data-type="${type}" aria-pressed="${pickType === type}">
                  ${ui.esc(t('netCulture.q.type.' + type))}<span class="tl-chip-n">${count(type)}</span></button>`).join('')}
              </div>
            </fieldset>
            <button type="button" class="btn btn-primary ncq-go" data-start>${ui.esc(t('netCulture.q.start', { n: Math.min(ROUND, count(pickType)) }))}</button>
          </div>
          <p class="small muted">${ui.esc(t('netCulture.q.note'))}</p>`;
        root.querySelectorAll('[data-type]').forEach((b) => b.addEventListener('click', () => { pickType = b.dataset.type; draw(); }));
        root.querySelector('[data-start]').addEventListener('click', () => { start(pickType, pool); draw(); focusMain(); });
      }

      function drawQuestion() {
        const it = run.items[run.index];
        const q = it.q;
        const answered = it.picked !== null;
        const right = answered && it.picked === 0;
        root.innerHTML = `
          ${ui.head(t('netCulture.q.title'), '#/net-culture')}
          <p class="ncq-progress" aria-live="polite">${ui.esc(t('netCulture.q.progress', { i: run.index + 1, n: run.items.length }))}</p>
          ${ui.bar(run.index / run.items.length)}
          <section class="card ncq-card" aria-labelledby="ncq-q">
            <p class="tl-cat ncq-type ncq-type-${q.type}">${ui.esc(t('netCulture.q.type.' + q.type))}</p>
            <h2 id="ncq-q" class="ncq-q" tabindex="-1">${ui.ruby(q.q)}</h2>
            ${trHtml(q, 'q')}
            <div class="choices" role="group" aria-labelledby="ncq-q">
              ${it.order.map((orig, n) => {
                const cls = !answered ? '' : orig === 0 ? ' is-correct' : orig === it.picked ? ' is-wrong' : '';
                const mark = !answered ? '' : orig === 0 ? '○' : orig === it.picked ? '×' : '';
                return `<button type="button" class="choice${cls}" data-orig="${orig}"${answered ? ' disabled' : ''}>
                  <span class="choice-no" aria-hidden="true">${n + 1}</span>
                  <span class="choice-text">${ui.ruby(q.choices[orig])}${trHtml(q, 'choices', 'span', orig)}</span>
                  ${mark ? `<span class="mark" aria-label="${ui.esc(t(orig === 0 ? 'netCulture.q.correctMark' : 'netCulture.q.wrongMark'))}">${mark}</span>` : ''}</button>`;
              }).join('')}
            </div>
            ${answered ? `
            <div class="ncq-feedback ${right ? 'is-right' : 'is-miss'}" role="status">
              <p class="ncq-verdict">${ui.esc(t(right ? 'netCulture.q.right' : 'netCulture.q.miss'))}</p>
              <p class="ncq-explain">${ui.ruby(q.explain)}</p>
              ${trHtml(q, 'explain')}
              ${str(q.uncertain) ? `<div class="tl-box tl-caution"><p><strong>❓ ${ui.esc(t('netCulture.q.uncertain'))}</strong></p><p>${ui.ruby(q.uncertain)}</p>${trHtml(q, 'uncertain')}</div>` : ''}
              <p><a class="ncq-ref" href="${refHref(q.ref)}" data-ref="${ui.esc(q.ref)}">🔗 ${ui.esc(refLabel(q.ref))}</a></p>
            </div>
            <div class="row ncq-foot"><span class="spacer"></span>
              <button type="button" class="btn btn-primary" data-next>${ui.esc(t(run.index + 1 < run.items.length ? 'netCulture.q.next' : 'netCulture.q.finish'))} →</button></div>` : ''}
          </section>`;
        root.querySelectorAll('.choice:not([disabled])').forEach((b) => b.addEventListener('click', () => {
          it.picked = Number(b.dataset.orig);
          draw();
          const next = root.querySelector('[data-next]');
          if (next) next.focus();
        }));
        const next = root.querySelector('[data-next]');
        if (next) next.addEventListener('click', () => { run.index++; draw(); focusMain(); });
        const ref = root.querySelector('.ncq-ref');
        if (ref && /^tl-/.test(ref.dataset.ref) && IJC.netCultureTimelineFocusEntry) {
          ref.addEventListener('click', () => IJC.netCultureTimelineFocusEntry(ref.dataset.ref));
        }
      }

      function drawResult() {
        const score = run.items.filter((it) => it.picked === 0).length;
        const missed = run.items.filter((it) => it.picked !== 0);
        root.innerHTML = `
          ${ui.head(t('netCulture.q.title'), '#/net-culture')}
          <section class="card ncq-result" aria-labelledby="ncq-score">
            <h2 id="ncq-score" tabindex="-1">${ui.esc(t('netCulture.q.score', { score, n: run.items.length }))}</h2>
            <p class="small muted">${ui.esc(t('netCulture.q.note'))}</p>
          </section>
          ${missed.length ? `
          <section class="section" aria-labelledby="ncq-review">
            <h2 id="ncq-review">${ui.esc(t('netCulture.q.review'))}</h2>
            <ul class="ncq-missed">${missed.map((it) => `
              <li class="card"><p class="ncq-q-small">${ui.ruby(it.q.q)}</p>
                <p><strong>○</strong> ${ui.ruby(it.q.choices[0])}</p>
                <p><a class="ncq-ref" href="${refHref(it.q.ref)}" data-ref="${ui.esc(it.q.ref)}">🔗 ${ui.esc(refLabel(it.q.ref))}</a></p></li>`).join('')}</ul>
          </section>` : ''}
          <div class="section row nc-foot">
            <button type="button" class="btn btn-secondary" data-again>${ui.esc(t('netCulture.q.again'))}</button>
            <span class="spacer"></span>
            <a class="btn btn-primary" href="#/net-culture">${ui.esc(t('netCulture.title'))}</a>
          </div>`;
        root.querySelector('[data-again]').addEventListener('click', () => { run = null; draw(); focusMain(); });
        root.querySelectorAll('.ncq-ref').forEach((a) => {
          if (/^tl-/.test(a.dataset.ref) && IJC.netCultureTimelineFocusEntry) a.addEventListener('click', () => IJC.netCultureTimelineFocusEntry(a.dataset.ref));
        });
      }

      function focusMain() {
        window.scrollTo(0, 0);
        const h = root.querySelector('#ncq-q, #ncq-score, h1');
        if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }

      draw();
    }
  };

  // 検査用
  IJC.netCultureQuiz = { questions, current: () => run, reset: () => { run = null; pickType = 'all'; }, langs: LANGS };
})();
