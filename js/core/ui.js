/**
 * 画面づくりの共通ヘルパー。
 *
 * ふりがな記法：教材では {漢字|かんじ} と書く。
 *   ruby()  → <ruby>漢字<rt>かんじ</rt></ruby>
 *   plain() → 漢字
 *   kana()  → かんじ（読み上げ用）
 */
(function () {
  'use strict';

  const RUBY = /\{([^{}|]+)\|([^{}|]+)\}/g;
  const t = (k, v) => IJC.t(k, v);

  const ui = {
    esc(s) {
      return String(s ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[c]));
    },

    ruby(s) {
      return ui.esc(s).replace(RUBY, '<ruby>$1<rt>$2</rt></ruby>');
    },

    plain(s) {
      return String(s ?? '').replace(RUBY, '$1');
    },

    kana(s) {
      return String(s ?? '').replace(RUBY, '$2');
    },

    /** 教材の「意味」（多言語オブジェクト）を文字列で */
    meaning(field) {
      return IJC.i18n.pick(field);
    },

    /** 意味の表示（設定でオフにできる） */
    meaningHtml(field, tag) {
      const m = ui.meaning(field);
      if (!m) return '';
      const el = tag || 'span';
      return `<${el} class="meaning en">${ui.esc(m)}</${el}>`;
    },

    /** 🔊 ボタン（読み上げに対応していない環境では出さない） */
    speakBtn(text, label) {
      if (!IJC.services.speech || !IJC.services.speech.supported || !text) return '';
      return `<button type="button" class="icon-btn" data-speak="${ui.esc(text)}" aria-label="${ui.esc(label || t('common.listen'))}" title="${ui.esc(t('common.listen'))}">🔊</button>`;
    },

    /** ＋単語帳 ボタン */
    addWordBtn(word, reading, meaning) {
      return `<button type="button" class="btn btn-secondary btn-small" data-add-word="${ui.esc(word)}" data-reading="${ui.esc(reading || '')}" data-meaning="${ui.esc(meaning || '')}">＋ ${ui.esc(t('words.add'))}</button>`;
    },

    /** 画面の見出し（戻るボタン付き） */
    head(title, backHref) {
      const back = backHref
        ? `<a class="back" href="${backHref}"><span aria-hidden="true">←</span> ${ui.esc(t('common.back'))}</a>`
        : '';
      return `<div class="screen-head">${back}<h1>${ui.ruby(title)}</h1></div>`;
    },

    bar(ratio, cls) {
      const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
      return `<div class="bar ${cls || ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>`;
    },

    toast(msg, ms, kind) {
      const box = document.getElementById('toast');
      if (!box) return;
      const el = document.createElement('div');
      el.className = kind === 'coin' ? 'toast toast-coin' : 'toast';
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => el.remove(), ms || 2400);
    },

    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },

    /** ローカル時間の YYYY-MM-DD */
    dateKey(d) {
      const x = d || new Date();
      const p = (n) => String(n).padStart(2, '0');
      return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`;
    },

    today() {
      return ui.dateKey(new Date());
    },

    formatDate(key) {
      const [y, m, d] = key.split('-').map(Number);
      return t('common.date', { y, m, d });
    },

    /** 文字列を HTML 要素にする */
    html(str) {
      const tpl = document.createElement('template');
      tpl.innerHTML = str.trim();
      return tpl.content;
    }
  };

  IJC.ui = ui;
})();
