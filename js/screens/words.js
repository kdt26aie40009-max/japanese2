/** 7. 単語帳画面：登録・意味の表示・お気に入り・削除・復習 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /** 単語帳に追加（学習画面・文化画面の「＋単語帳」からも使う） */
  function addWord(word, reading, meaning) {
    const w = String(word || '').trim();
    if (!w) return { ok: false, reason: 'empty' };
    const st = IJC.Store.state;
    if (st.words.some((x) => x.word === w)) return { ok: false, reason: 'exists' };
    st.words.unshift({
      id: 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      word: w,
      reading: String(reading || '').trim(),
      meaning: String(meaning || '').trim(),
      fav: false,
      created: IJC.ui.today(),
      known: 0
    });
    IJC.Store.save();
    return { ok: true };
  }

  IJC.words = { add: addWord };

  IJC.screens.words = {
    nav: 'learn',
    title: () => t('learn.words'),

    render(root) {
      const ui = IJC.ui;
      const st = IJC.Store.state;
      let filter = 'all';

      function list() {
        return filter === 'fav' ? st.words.filter((w) => w.fav) : st.words;
      }

      function draw() {
        const words = list();
        root.innerHTML = `
          ${ui.head(t('learn.words'), '#/learn')}
          <form class="card stack" data-form autocomplete="off">
            <h2>＋ ${ui.esc(t('words.addTitle'))}</h2>
            <div class="grid">
              <label class="field"><span>${ui.esc(t('words.word'))} *</span><input type="text" name="word" required maxlength="40" placeholder="${ui.esc(t('words.wordPh'))}"></label>
              <label class="field"><span>${ui.esc(t('words.reading'))}</span><input type="text" name="reading" maxlength="60" placeholder="${ui.esc(t('words.readingPh'))}"></label>
              <label class="field"><span>${ui.esc(t('words.meaning'))}</span><input type="text" name="meaning" maxlength="80" placeholder="${ui.esc(t('words.meaningPh'))}"></label>
            </div>
            <button type="submit" class="btn btn-primary">${ui.esc(t('words.add'))}</button>
          </form>

          <div class="section">
            <div class="row">
              <div class="tabs m-0">
                <button type="button" class="tab" data-filter="all" aria-pressed="${filter === 'all'}">${ui.esc(t('common.all'))} (${st.words.length})</button>
                <button type="button" class="tab" data-filter="fav" aria-pressed="${filter === 'fav'}">★ ${ui.esc(t('common.favorite'))} (${st.words.filter((w) => w.fav).length})</button>
              </div>
              <span class="spacer"></span>
              ${words.length ? `<button type="button" class="btn btn-primary" data-act="review">📒 ${ui.esc(t('words.review'))}</button>` : ''}
            </div>
            <div class="card mt-3">
              ${words.length ? words.map((w) => `
                <div class="word-row">
                  <div class="word-main">
                    <strong>${ui.esc(w.word)}</strong>${w.reading ? `<span class="word-reading">${ui.esc(w.reading)}</span>` : ''}
                    ${w.meaning ? `<div class="muted">${ui.esc(w.meaning)}</div>` : ''}
                  </div>
                  ${ui.speakBtn(w.reading || w.word)}
                  <button type="button" class="icon-btn" data-fav="${w.id}" aria-pressed="${w.fav}" aria-label="${ui.esc(t('common.favorite'))}">${w.fav ? '★' : '☆'}</button>
                  <button type="button" class="icon-btn" data-del="${w.id}" aria-label="${ui.esc(t('common.delete'))}">🗑️</button>
                </div>`).join('')
              : `<div class="empty"><span class="empty-icon" aria-hidden="true">📒</span>${ui.esc(filter === 'fav' ? t('words.noFav') : t('words.empty'))}</div>`}
            </div>
          </div>`;

        root.querySelector('[data-form]').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = e.target;
          const r = addWord(f.word.value, f.reading.value, f.meaning.value);
          if (r.ok) {
            ui.toast('✓ ' + t('words.added'));
            draw();
            root.querySelector('input[name="word"]').focus();
          } else {
            ui.toast(r.reason === 'exists' ? t('words.exists') : t('words.needWord'));
          }
        });
        root.querySelectorAll('[data-filter]').forEach((b) => b.addEventListener('click', () => {
          filter = b.dataset.filter;
          draw();
        }));
        root.querySelectorAll('[data-fav]').forEach((b) => b.addEventListener('click', () => {
          const w = st.words.find((x) => x.id === b.dataset.fav);
          if (w) { w.fav = !w.fav; IJC.Store.save(); draw(); }
        }));
        root.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
          const w = st.words.find((x) => x.id === b.dataset.del);
          if (w && window.confirm(t('words.confirmDelete', { w: w.word }))) {
            st.words = st.words.filter((x) => x.id !== w.id);
            IJC.Store.save();
            draw();
          }
        }));
        const rv = root.querySelector('[data-act="review"]');
        if (rv) rv.addEventListener('click', () => review(ui.shuffle(list())));
      }

      /** フラッシュカードで復習 */
      function review(cards) {
        let i = 0;
        let known = 0;
        function card() {
          const w = cards[i];
          root.innerHTML = `
            ${ui.head(t('words.review'), '#/words')}
            <div class="quiz-top"><span class="quiz-count">${ui.esc(t('quiz.count', { n: i + 1, total: cards.length }))}</span>${ui.bar(i / cards.length, 'bar-primary')}</div>
            <div class="card flashcard ${IJC.Shop.value('card') ? 'card-' + IJC.Shop.value('card') : ''}">
              <div class="fc-word">${ui.esc(w.word)}</div>
              <div class="fc-back" hidden>
                ${w.reading ? `<div class="item-reading">${ui.esc(w.reading)}</div>` : ''}
                <div>${ui.esc(w.meaning || t('words.noMeaning'))}</div>
              </div>
              <div class="row row-center mt-4">${ui.speakBtn(w.reading || w.word)}</div>
            </div>
            <div class="section stack" data-actions>
              <button type="button" class="btn btn-primary btn-block" data-act="show">${ui.esc(t('words.show'))}</button>
            </div>`;
          root.querySelector('[data-act="show"]').addEventListener('click', () => {
            root.querySelector('.fc-back').hidden = false;
            const box = root.querySelector('[data-actions]');
            box.innerHTML = `
              <div class="grid-2">
                <button type="button" class="btn btn-secondary" data-act="again">↻ ${ui.esc(t('words.notYet'))}</button>
                <button type="button" class="btn btn-primary" data-act="know">✓ ${ui.esc(t('words.know'))}</button>
              </div>`;
            box.querySelector('[data-act="know"]').addEventListener('click', () => answer(true));
            box.querySelector('[data-act="again"]').addEventListener('click', () => answer(false));
            box.querySelector('[data-act="know"]').focus();
          });
        }
        function answer(ok) {
          const w = st.words.find((x) => x.id === cards[i].id);
          if (w && ok) w.known = (w.known || 0) + 1;
          if (ok) known++;
          IJC.Progress.addStat('wordsReviewed', 1);
          i++;
          if (i < cards.length) card();
          else {
            IJC.Progress.addHistory({ type: 'words', title: t('words.review'), correct: known, total: cards.length });
            root.innerHTML = `
              ${ui.head(t('words.review'), '#/words')}
              <div class="card score">
                <div class="score-num">${known}<small> / ${cards.length}</small></div>
                <p class="score-status pass">${ui.esc(t('words.reviewDone'))}</p>
              </div>
              <div class="section stack">
                <button type="button" class="btn btn-primary btn-block" data-act="again">↻ ${ui.esc(t('common.again'))}</button>
                <button type="button" class="btn btn-secondary btn-block" data-act="back">📒 ${ui.esc(t('learn.words'))}</button>
              </div>`;
            root.querySelector('[data-act="again"]').addEventListener('click', () => review(ui.shuffle(cards)));
            root.querySelector('[data-act="back"]').addEventListener('click', draw);
          }
        }
        card();
      }

      draw();
    }
  };
})();
