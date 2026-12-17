/** やさしい日本語への変換 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.easy = {
    nav: 'learn',
    title: () => t('learn.easy'),

    render(root) {
      const ui = IJC.ui;
      const svc = IJC.services.easyJapanese;
      const samples = svc.samples();
      const usingAi = IJC.services.ai.isAvailable('easyJapanese');

      root.innerHTML = `
        ${ui.head(t('learn.easy'), '#/learn')}
        <div class="notice notice-info"><span aria-hidden="true">ℹ️</span><span>${ui.esc(usingAi ? t('easy.noteAi') : t('easy.note'))}</span></div>
        <div class="card stack section">
          <label class="field"><span>${ui.esc(t('easy.input'))}</span>
            <textarea data-in maxlength="400" placeholder="${ui.esc(t('easy.placeholder'))}"></textarea></label>
          <div>
            <span class="small muted">${ui.esc(t('easy.samples'))}</span>
            <div class="row gap-2 mt-2">
              ${samples.map((s, i) => `<button type="button" class="btn btn-secondary btn-small" data-sample="${i}">${ui.esc(t('easy.sampleN', { n: i + 1 }))}</button>`).join('')}
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-block" data-act="convert">🌱 ${ui.esc(t('easy.convert'))}</button>
        </div>
        <div class="card section" data-out hidden></div>`;

      const input = root.querySelector('[data-in]');
      const out = root.querySelector('[data-out]');

      root.querySelectorAll('[data-sample]').forEach((b) => b.addEventListener('click', () => {
        input.value = samples[Number(b.dataset.sample)];
        convert();
      }));
      root.querySelector('[data-act="convert"]').addEventListener('click', convert);

      async function convert() {
        const text = input.value.trim();
        if (!text) {
          ui.toast(t('easy.empty'));
          input.focus();
          return;
        }
        const r = await svc.convert(text);
        out.hidden = false;
        out.innerHTML = `
          <h2>${ui.esc(t('easy.result'))}</h2>
          <div class="row row-top">
            <p class="easy-out grow">${ui.ruby(r.text)}</p>
            ${ui.speakBtn(ui.kana(r.text))}
          </div>
          ${r.changes.length ? `
            <h3>${ui.esc(t('easy.changes'))}</h3>
            <ul class="change-list">${r.changes.map((c) => `<li><del>${ui.esc(c.from)}</del> → <ins>${ui.ruby(c.to)}</ins></li>`).join('')}</ul>`
            : `<p class="muted">${ui.esc(t('easy.noChange'))}</p>`}`;
        out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  };
})();
