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

  const TEXT_SIZES = ['standard', 'large', 'xlarge'];

  IJC.screens.settings = {
    nav: 'settings',
    title: () => t('settings.title'),

    render(root) {
      const ui = IJC.ui;
      const speech = IJC.services.speech;
      const reminder = IJC.services.reminder;

      function offlineStatus() {
        if (!('serviceWorker' in navigator)) return t('settings.offlineNo');
        if (!/^https?:$/.test(location.protocol)) return t('settings.offlineFile');
        return navigator.serviceWorker.controller ? t('settings.offlineOn') : t('settings.offlineReady');
      }

      /**
       * 文字の大きさ（C1-UX-013）：3 段階の切り替えと、その場で確かめる見本（ふりがな付きの問題文・選択肢・解説）。
       * 保存は IJC.Store.setTextSize()（Codex 1）、表示への反映は IJC.applySettings()。保存できない版では出さない。
       */
      function fontRow() {
        if (!IJC.Store.setTextSize) return '';
        const cur = IJC.Store.state.settings.textSize;
        return `
          <div class="setting setting-font">
            <div class="setting-text"><strong id="lbl-font">${ui.esc(t('settings.fontSize'))}</strong>
              <span class="small muted">${ui.esc(t('settings.fontSizeDesc'))}</span></div>
            <div class="font-seg" role="group" aria-labelledby="lbl-font">
              ${TEXT_SIZES.map((lv) => `<button type="button" class="tab" data-text-size="${lv}" aria-pressed="${cur === lv}">
                <span class="font-seg-a font-seg-${lv}" aria-hidden="true">あ</span>${ui.esc(t('settings.font.' + lv))}</button>`).join('')}
            </div>
          </div>
          <div class="font-sample" aria-label="${ui.esc(t('settings.fontSample'))}">
            <span class="small muted font-sample-label">${ui.esc(t('settings.fontSample'))}</span>
            <p class="quiz-q">${ui.ruby('「{漢字|かんじ}」の{読|よ}み{方|かた}はどれですか。')}</p>
            <div class="choice font-sample-choice">${ui.ruby('かんじ')}<span class="mark" aria-hidden="true">✓</span></div>
            <p class="small font-sample-note">${ui.esc(t('settings.fontSampleNote'))}</p>
          </div>`;
      }

      /** 1 項目だけを変えた設定のコピーを保存する。保存に失敗したら今の設定は変わらない */
      function saveSetting(name, value) {
        return IJC.Store.saveChanges({ settings: { ...IJC.Store.state.settings, [name]: value } });
      }

      /** 保存できたときだけ反映・通知する。できなければ保存済みの状態を描き直す。押した部品の位置とフォーカスは保つ */
      function change(save, sel, notify) {
        const at = (el) => (el ? el.getBoundingClientRect().top : 0);
        const top = at(root.querySelector(sel));
        if (save()) {
          IJC.applySettings();
          if (notify) ui.toast('✓ ' + t('settings.saved'));
        }
        draw();
        const el = root.querySelector(sel);
        if (!el) return;
        window.scrollBy(0, at(el) - top);
        el.focus({ preventScroll: true });
      }

      function draw() {
        const s = IJC.Store.state.settings;
        const perm = reminder.permission();
        const lang = IJC.data.languages.find((l) => l.code === (s.lang || 'ja'));
        const langName = lang ? lang.name : '';
        root.innerHTML = `
          ${ui.head(t('settings.title'), '#/me')}
          <div data-bgm></div>
          <div class="card">
            <h2>👀 ${ui.esc(t('settings.display'))}</h2>
            ${fontRow()}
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
            <form data-pet-form class="stack">
              <label class="field"><span>🐾 ${ui.esc(t('settings.petName'))}</span>
                <input type="text" name="petName" maxlength="24" autocomplete="off" aria-describedby="pet-hint"
                  value="${ui.esc(IJC.Shiba?.name || 'しばこし')}">
              </label>
              <p class="small muted" id="pet-hint">${ui.esc(t('settings.petHint'))}</p>
              <button type="submit" class="btn btn-primary">${ui.esc(t('settings.saveName'))}</button>
            </form>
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
            <p>${ui.esc(IJC.appName)}　ver. ${ui.esc(IJC.version)}</p>
            <h3>${ui.esc(t('settings.future'))}</h3>
            <ul class="small muted">${IJC.data.features.filter((f) => !f.enabled).map((f) => `<li>${ui.esc(t('feature.' + f.id))}</li>`).join('')}</ul>
          </div>`;

        IJC.BGM.mount(root.querySelector('[data-bgm]'));
        root.querySelector('[data-pet-form]').addEventListener('submit', event => {
          event.preventDefault();
          const input = event.currentTarget.elements.petName;
          const name = input.value.trim();
          if (saveSetting('shibaName', name)) {
            input.value = IJC.Shiba?.name || name || 'しばこし';
            ui.toast('✓ ' + t('settings.saved'));
          }
        });
        root.querySelectorAll('[data-set]').forEach((el) => el.addEventListener('change', () =>
          change(() => saveSetting(el.dataset.set, el.checked), `[data-set="${el.dataset.set}"]`, true)));
        root.querySelectorAll('[data-text-size]').forEach((b) => b.addEventListener('click', () =>
          change(() => IJC.Store.setTextSize(b.dataset.textSize), `[data-text-size="${b.dataset.textSize}"]`, true)));
        root.querySelectorAll('[data-rate]').forEach((b) => b.addEventListener('click', () =>
          change(() => saveSetting('speechRate', Number(b.dataset.rate)), `[data-rate="${b.dataset.rate}"]`, false)));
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
      return IJC.BGM.leave;
    }
  };
})();
