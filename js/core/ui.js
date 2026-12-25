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
    questionTranslation(q) {
      if (IJC.i18n.lang !== 'my' || !IJC.myQuestion) return '';
      return ui.meaningHtml(IJC.myQuestion(q), 'p');
    },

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

  /**
   * コイン通知（.toast-coin）の置き場所（C1-UX-011）。#toast と通常の通知は動かさない。
   * 通知の追加・削除、スクロール、回転のたびに実際の位置を測り、空いている場所を選ぶ。
   *   覆わない：問題文・読解文・会話・解説・選択肢・ボタン（重さ 20）／ヘッダーとナビの操作・ほかの通知（6）
   *   できれば避ける：そのほかの文章、ヘッダーのアプリ名の文字（1。ロゴのマークは覆わず、タップは下のリンクに届く）
   * 空きがない小さい画面では、小さい形（data-fit="band"・"compact"・"narrow"）も試し、重なりがいちばん軽い場所に置く。
   * 文言・金額・表示時間・読み上げは変えない。
   */
  const HARD = '#app .choice, #app .tile-btn, #app .order-answer, #app a[href], #app button, #app input, #app select, #app textarea, #app summary';
  const HARD_TEXT = '#app .quiz-q, #app .passage, #app .bubble, #app .fb';
  const SOFT_TEXT = '#app h1, #app h2, #app h3, #app p, #app li, #app .quiz-top';
  const GAP = 4;

  function coinObstacles(vw, vh) {
    const list = [];
    const bar = document.querySelector('.topbar');
    const nav = document.getElementById('nav');
    const barRect = bar ? bar.getBoundingClientRect() : null;
    const navRect = nav ? nav.getBoundingClientRect() : null;
    // 上のヘッダーと下部ナビの裏に隠れた部分は見えていないので数えない
    const top = barRect && barRect.width > vw / 2 ? Math.max(0, barRect.bottom) : 0;
    const bottom = navRect && navRect.width > vw / 2 && navRect.top > vh / 2 ? navRect.top : vh;
    const add = (r, weight, t, b) => {
      const o = { left: r.left - GAP, right: r.right + GAP, top: Math.max(r.top, t) - GAP, bottom: Math.min(r.bottom, b) + GAP, weight };
      if (r.width > 0 && o.bottom - o.top > GAP * 2 && r.right > 0 && r.left < vw) list.push(o);
    };
    const each = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
    // 文章は、枠ではなく文字のある行だけを数える
    const lines = (el, weight, t = top, b = bottom) => {
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walk.nextNode()) {
        if (!walk.currentNode.data.trim()) continue;
        range.selectNodeContents(walk.currentNode);
        for (const r of range.getClientRects()) add(r, weight, t, b);
      }
    };
    each(HARD, (el) => add(el.getBoundingClientRect(), 20, top, bottom));
    each(HARD_TEXT, (el) => lines(el, 20));
    each(SOFT_TEXT, (el) => lines(el, 1));
    each('.topbar a:not(.brand), .topbar .brand-mark, .topbar button', (el) => add(el.getBoundingClientRect(), 6, 0, vh));
    each('.topbar .brand', (el) => lines(el, 1, 0, vh));
    each('#toast .toast:not(.toast-coin)', (el) => add(el.getBoundingClientRect(), 6, 0, vh));
    return list;
  }

  function placeCoin(el, box, obstacles, vw, vh) {
    const css = getComputedStyle(el);
    const inset = (side) => (parseFloat(css.getPropertyValue('--safe-' + side)) || 0) + GAP;
    const area = { left: inset('left'), right: vw - inset('right'), top: inset('top'), bottom: vh - inset('bottom') };
    let best = null;
    for (const fit of ['', 'band', 'compact', 'narrow']) {
      el.dataset.fit = fit;
      const w = el.offsetWidth, h = el.offsetHeight;
      const center = Math.min(Math.max((vw - w) / 2, area.left), area.right - w);
      const xs = [center, area.right - w, area.left];
      // 下から順に探す（これまでの位置に近い所を優先）
      for (let y = area.bottom - h; y >= area.top; y -= 4) {
        for (const x of xs) {
          let cost = 0;
          for (const o of obstacles) {
            const ow = Math.min(x + w, o.right) - Math.max(x, o.left), oh = Math.min(y + h, o.bottom) - Math.max(y, o.top);
            if (ow > 0 && oh > 0) cost += ow * oh * o.weight;
          }
          if (!best || cost < best.cost) best = { cost, x, y, w, h, fit };
        }
        if (best.cost === 0) break;
      }
      if (best && best.cost === 0) break;
    }
    if (!best) return;
    el.dataset.fit = best.fit;
    // #toast は transform を持つので、その枠からの位置に直す
    el.style.left = Math.round(best.x - box.left) + 'px';
    el.style.top = Math.round(best.y - box.top) + 'px';
    obstacles.push({ left: best.x - GAP, right: best.x + best.w + GAP, top: best.y - GAP, bottom: best.y + best.h + GAP, weight: 20 });
  }

  ui.placeCoinToasts = function () {
    const coins = document.querySelectorAll('#toast .toast-coin');
    if (!coins.length) return;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    coins.forEach((el) => el.classList.add('is-placed'));
    const box = document.getElementById('toast').getBoundingClientRect();
    const obstacles = coinObstacles(vw, vh);
    coins.forEach((el) => placeCoin(el, box, obstacles, vw, vh));
  };

  const toastBox = typeof MutationObserver === 'function' && document.getElementById('toast');
  if (toastBox) {
    let queued = false;
    const later = () => {
      if (queued || !toastBox.querySelector('.toast-coin')) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; ui.placeCoinToasts(); });
    };
    // 追加の直後（描画の前）に置き、解説などが同じ処理で増えたあとの次の描画でもう一度合わせる
    new MutationObserver(() => { ui.placeCoinToasts(); later(); }).observe(toastBox, { childList: true });
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
  }
})();
