/** 11. 設定画面（使いやすくする） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  /** スイッチの行。行全体が label なので、文字を押しても切り替わる（スマートフォンで押しやすく） */
  function sw(name, on, title, desc) {
    const ui = IJC.ui;
    return `
      <label class="setting setting-toggle">
        <span class="setting-text"><strong id="lbl-${name}">${ui.esc(title)}</strong><span class="small muted" id="desc-${name}">${ui.esc(desc)}</span></span>
        <span class="switch"><input type="checkbox" role="switch" data-set="${name}" ${on ? 'checked' : ''} aria-labelledby="lbl-${name}" aria-describedby="desc-${name}"><span></span></span>
      </label>`;
  }

  IJC.screens.settings = {
    nav: 'settings',
    title: () => t('settings.title'),

    render(root) {
      const ui = IJC.ui;
      const st = IJC.Store.state;
      const speech = IJC.services.speech;
      const reminder = IJC.services.reminder;

      function offlineStatus() {
        if (!('serviceWorker' in navigator)) return t('settings.offlineNo');
        if (!/^https?:$/.test(location.protocol)) return t('settings.offlineFile');
        return navigator.serviceWorker.controller ? t('settings.offlineOn') : t('settings.offlineReady');
      }

      function draw() {
        const s = st.settings;
        const perm = reminder.permission();
        const lang = IJC.data.languages.find((l) => l.code === (s.lang || 'ja'));
        const langName = lang ? lang.name : '';
        root.innerHTML = `
          ${ui.head(t('settings.title'), '#/me')}
          <div class="card">
            <h2>👀 ${ui.esc(t('settings.display'))}</h2>
            ${sw('furigana', s.furigana, t('settings.furigana'), t('settings.furiganaDesc'))}
            ${sw('meaning', s.meaning, t('settings.meaning'), t('settings.meaningDesc'))}
          </div>

          <div class="card section">
            <h2>🌏 ${ui.esc(t('settings.lang'))}</h2>
            <div class="setting">
              <div class="setting-text"><strong>${ui.esc(langName)}</strong><span class="small muted">${ui.esc(t('settings.langDesc'))}</span></div>
              <a class="btn btn-secondary btn-small" href="#/language" data-act="lang">${ui.esc(t('settings.langChange'))}</a>
            </div>
          </div>

          <div class="card section">
            <h2>🔊 ${ui.esc(t('settings.speech'))}</h2>
            ${speech.supported ? `
              <div class="setting">
                <div class="setting-text"><strong>${ui.esc(t('settings.rate'))}</strong>
                  <span class="small muted">${ui.esc(speech.hasJapaneseVoice() ? t('settings.voiceOk') : t('settings.voiceNone'))}</span></div>
                <div class="row gap-2">
                  <button type="button" class="tab" data-rate="0.7" aria-pressed="${s.speechRate === 0.7}">${ui.esc(t('settings.slow'))}</button>
                  <button type="button" class="tab" data-rate="0.9" aria-pressed="${s.speechRate === 0.9}">${ui.esc(t('settings.normal'))}</button>
                  ${ui.speakBtn('こんにちは。いっしょに にほんごを べんきょうしましょう。', t('settings.test'))}
                </div>
              </div>`
              : `<p class="muted">${ui.esc(t('settings.speechNo'))}</p>`}
          </div>

          <div class="card section">
            <h2>⏰ ${ui.esc(t('settings.reminder'))}</h2>
            ${sw('reminder', s.reminder, t('settings.reminderOn'), t('settings.reminderDesc'))}
            ${s.reminder && reminder.supported && perm !== 'granted' && perm !== 'denied' ? `
              <div class="setting">
                <div class="setting-text"><strong>${ui.esc(t('settings.notify'))}</strong><span class="small muted">${ui.esc(t('settings.notifyDesc'))}</span></div>
                <button type="button" class="btn btn-secondary btn-small" data-act="perm">${ui.esc(t('settings.notifyAllow'))}</button>
              </div>` : ''}
            ${s.reminder && perm === 'granted' ? `<p class="small muted">✓ ${ui.esc(t('settings.notifyOn'))}</p>` : ''}
            ${s.reminder && perm === 'denied' ? `<p class="small muted">${ui.esc(t('settings.notifyDenied'))}</p>` : ''}
          </div>

          <div class="card section">
            <h2>📶 ${ui.esc(t('settings.learning'))}</h2>
            ${sw('unlockAll', s.unlockAll, t('settings.unlockAll'), t('settings.unlockAllDesc'))}
            <div class="setting">
              <div class="setting-text"><strong>${ui.esc(t('learn.easy'))}</strong><span class="small muted">${ui.esc(t('learn.easySub'))}</span></div>
              <a class="btn btn-secondary btn-small" href="#/easy">${ui.esc(t('common.open'))}</a>
            </div>
          </div>

          <div class="card section">
            <h2>📴 ${ui.esc(t('settings.offline'))}</h2>
            <p>${ui.esc(offlineStatus())}</p>
            <p class="small muted">${ui.esc(t('settings.saveLocal'))}</p>
          </div>

          <div class="card section">
            <h2>🗂️ ${ui.esc(t('settings.data'))}</h2>
            <div class="setting">
              <div class="setting-text"><strong>${ui.esc(t('settings.reset'))}</strong><span class="small muted">${ui.esc(t('settings.resetDesc'))}</span></div>
              <button type="button" class="btn btn-danger btn-small" data-act="reset">${ui.esc(t('settings.resetBtn'))}</button>
            </div>
          </div>

          <div class="card section">
            <h2>ℹ️ ${ui.esc(t('settings.about'))}</h2>
            <p>It's Japanese culture　ver. ${ui.esc(IJC.version)}</p>
            <h3>${ui.esc(t('settings.future'))}</h3>
            <ul class="small muted">${IJC.data.features.filter((f) => !f.enabled).map((f) => `<li>${ui.esc(t('feature.' + f.id))}</li>`).join('')}</ul>
          </div>`;

        root.querySelectorAll('[data-set]').forEach((el) => el.addEventListener('change', () => {
          st.settings[el.dataset.set] = el.checked;
          const saved = IJC.Store.save();
          IJC.applySettings();
          if (saved) ui.toast('✓ ' + t('settings.saved'));
          draw();
        }));
        root.querySelectorAll('[data-rate]').forEach((b) => b.addEventListener('click', () => {
          st.settings.speechRate = Number(b.dataset.rate);
          IJC.Store.save();
          draw();
        }));
        const permBtn = root.querySelector('[data-act="perm"]');
        if (permBtn) permBtn.addEventListener('click', async () => {
          await reminder.requestPermission();
          draw();
        });
        root.querySelector('[data-act="reset"]').addEventListener('click', () => {
          if (!window.confirm(t('settings.resetConfirm'))) return;
          if (!IJC.Store.reset()) return;
          IJC.applySettings();
          ui.toast('✓ ' + t('settings.resetDone'));
          IJC.Router.go('/');
        });
      }
      draw();
    }
  };
})();
