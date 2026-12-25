/** 言語選択画面（はじめて使うとき・設定から） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  function grantDemoGift() {
    const { Store, Coins } = IJC;
    if (Store.deferWhileOpening(grantDemoGift)) return;
    if (Store.state.demoGiftClaimed || IJC.tempDev) return;

    // Commit the balance, history and receipt together, including for older saves.
    const amount = 5000;
    const reason = { type: 'demoGift' };
    const draft = Coins.draft();
    Coins.applyAdd(draft, amount, reason);
    if (Store.saveChanges({ ...draft, demoGiftClaimed: true })) {
      IJC.ui.toast(`🪙 +${amount.toLocaleString(IJC.i18n.lang)}　${Coins.reasonText(reason)}`, 4000, 'coin');
    }
  }

  IJC.screens.language = {
    nav: 'settings',
    title: () => t('lang.title'),

    render(root) {
      const ui = IJC.ui;
      const st = IJC.Store.state;
      const titleFlow = IJC.titleFlow === true;
      const first = titleFlow || !st.settings.lang;
      const current = st.settings.lang || 'ja';

      root.innerHTML = `
        ${first ? '' : ui.head(t('lang.title'), '#/settings')}
        <div class="card lang-intro ${first ? 'first' : ''}">
          ${first ? `<span class="brand-mark big" aria-hidden="true">日</span>
          <h1>${ui.esc(IJC.appName)}</h1>` : ''}
          <p class="lang-ask">🌏 Choose your language<br><span lang="my" class="lang-prompt">ဘာသာစကား ရွေးပါ</span><br><span lang="ja">表示する言語を選んでください</span></p>
          <p class="small muted">${ui.esc(t('lang.note'))}</p>
        </div>
        <div class="lang-grid section" role="list">
          ${IJC.data.languages.map((l) => `
            <button type="button" class="lang-btn" role="listitem" data-lang="${l.code}" lang="${l.html}" aria-pressed="${l.code === current}">
              <span class="lang-name">${ui.esc(l.name)}</span>
              ${l.code !== 'ja' ? `<span class="lang-sub" lang="ja">${ui.esc(l.ja)}</span>` : ''}
              ${l.code === current ? '<span class="lang-check" aria-hidden="true">✓</span>' : ''}
            </button>`).join('')}
        </div>
        ${titleFlow ? `<div class="section row"><button type="button" class="btn btn-primary" data-lang-continue>${ui.esc(t('common.start'))}</button></div>` : ''}`;

      root.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
        st.settings.lang = b.dataset.lang;
        IJC.Store.save();
        IJC.applySettings();
        ui.toast('✓ ' + t('lang.changed'));
        if (titleFlow) IJC.Router.refresh();
        else IJC.Router.go(first ? '/' : '/settings');
      }));
      root.querySelector('[data-lang-continue]')?.addEventListener('click', () => {
        if (!st.settings.lang) {
          st.settings.lang = current;
          IJC.Store.save();
          IJC.applySettings();
        }
        grantDemoGift();
        IJC.titleFlow = false;
        IJC.Router.go('/');
      });
    }
  };
})();
