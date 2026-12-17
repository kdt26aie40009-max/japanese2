/**
 * 5. クイズ画面（クイズ・ミニゲーム）
 * - 解放済みステージの問題からランダムに出題
 * - かなタイムアタック（30 秒）
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const QUIZ_SIZE = 10;
  const GAME_SECONDS = 30;

  // タイムアタックの追加文言（7 言語）。共有の i18n/*.js へ移すまでの間、ここで登録する
  const GAME_TEXT = {
    ja: { best: '自己ベスト：{n} 問', newBest: '自己ベスト更新！', noAnswer: '答えた問題がないので、記録しませんでした。', keyHint: 'キーボードの 1〜4 でも答えられます。', dakuten: '濁音・半濁音タイムアタック', youon: '拗音タイムアタック' },
    en: { best: 'Personal best: {n}', newBest: 'New personal best!', noAnswer: 'No answers, so nothing was recorded.', keyHint: 'You can also answer with keys 1–4.', dakuten: 'Voiced kana time attack (が・ぱ)', youon: 'Contracted kana time attack (きゃ)' },
    zh: { best: '个人最佳：{n} 题', newBest: '刷新个人最佳！', noAnswer: '没有作答，因此未记录。', keyHint: '也可以用键盘 1～4 作答。', dakuten: '浊音・半浊音计时挑战', youon: '拗音计时挑战' },
    ko: { best: '최고 기록: {n}문제', newBest: '최고 기록 갱신!', noAnswer: '답한 문제가 없어서 기록하지 않았습니다.', keyHint: '키보드 1~4로도 답할 수 있습니다.', dakuten: '탁음・반탁음 타임어택', youon: '요음 타임어택' },
    vi: { best: 'Kỷ lục cá nhân: {n} câu', newBest: 'Kỷ lục cá nhân mới!', noAnswer: 'Chưa trả lời câu nào nên không ghi lại.', keyHint: 'Bạn cũng có thể trả lời bằng phím 1–4.', dakuten: 'Đua giờ âm đục (が・ぱ)', youon: 'Đua giờ âm ghép (きゃ)' },
    ne: { best: 'व्यक्तिगत उत्कृष्ट: {n} प्रश्न', newBest: 'नयाँ व्यक्तिगत उत्कृष्ट!', noAnswer: 'कुनै उत्तर नदिएकाले रेकर्ड गरिएन।', keyHint: 'किबोर्डको 1–4 बाट पनि उत्तर दिन सकिन्छ।', dakuten: 'दकुतेन काना टाइम अट्याक (が・ぱ)', youon: 'योओन काना टाइम अट्याक (きゃ)' },
    id: { best: 'Rekor pribadi: {n} soal', newBest: 'Rekor pribadi baru!', noAnswer: 'Tidak ada jawaban, jadi tidak dicatat.', keyHint: 'Kamu juga bisa menjawab dengan tombol 1–4.', dakuten: 'Adu cepat kana bersuara (が・ぱ)', youon: 'Adu cepat kana gabungan (きゃ)' }
  };
  Object.keys(GAME_TEXT).forEach((lang) => {
    const table = {};
    Object.keys(GAME_TEXT[lang]).forEach((k) => (table['game.' + k] = GAME_TEXT[lang][k]));
    IJC.i18n.add(lang, table);
  });

  /**
   * 形が似ていて取り違えやすい文字。まちがいの選択肢に優先して混ぜる（学習効果を上げるため）。
   * 選択肢はローマ字なので、同じグループの文字の読みが並ぶ。
   */
  const CONFUSABLE = {
    hiragana: ['あおめぬ', 'ぬねれわ', 'いりこ', 'きさちら', 'くへ', 'しつ', 'はほまよ', 'るろう', 'こたに', 'そてん', 'ゆよ', 'めの'],
    katakana: ['シツソンノ', 'クケタワウフ', 'ヌスマ', 'コユロヨ', 'チテナセ', 'ハルヘ', 'マムア', 'キモ', 'オホネ', 'ヤセ'],
    // 濁点と半濁点（ば・ぱ）、似た形（ぜ・で・べ など）
    dakuten: ['ばぱ', 'びぴ', 'ぶぷ', 'べぺ', 'ぼぽ', 'ぜでべ', 'ごどぼ', 'ぎじび', 'ざだ'],
    // 拗音は小さい ゃ・ゅ・ょ のちがいと、し・ち・じ のちがい
    youon: ['き', 'し', 'ち', 'に', 'ひ', 'み', 'り', 'ぎ', 'じ', 'び', 'ぴ'].map((h) => [h + 'ゃ', h + 'ゅ', h + 'ょ'])
      .concat([['しゃ', 'ちゃ', 'じゃ'], ['しゅ', 'ちゅ', 'じゅ'], ['しょ', 'ちょ', 'じょ'], ['ひょ', 'びょ', 'ぴょ']])
  };

  function confusables(kind, kana) {
    const set = new Set();
    (CONFUSABLE[kind] || []).forEach((g) => {
      const items = Array.isArray(g) ? g : g.split('');
      if (items.includes(kana)) items.forEach((c) => c !== kana && set.add(c));
    });
    return set;
  }

  /** 正解 1 つ＋似ている文字を最大 2 つ＋ランダム。読み（ローマ字）は重ならない */
  function buildOptions(kind, list, target) {
    const similar = confusables(kind, target[0]);
    const near = IJC.ui.shuffle(list.filter((k) => similar.has(k[0]) && k[1] !== target[1])).slice(0, 2);
    const used = new Set([target[1]].concat(near.map((k) => k[1])));
    const rest = IJC.ui.shuffle(list.filter((k) => !used.has(k[1]))).slice(0, 3 - near.length);
    return IJC.ui.shuffle([target].concat(near, rest));
  }

  const MODES = [
    { id: 'mix', icon: '🎲', types: null },
    { id: 'picture', icon: '🖼️', types: ['picture'] },
    { id: 'fill', icon: '✏️', types: ['fill'] },
    { id: 'order', icon: '🧩', types: ['order'] },
    { id: 'reply', icon: '💬', types: ['reply'] },
    { id: 'meaning', icon: '🔤', types: ['choice'] }
  ];

  function pool(mode) {
    const all = IJC.Progress.unlockedQuestions();
    return mode.types ? all.filter((q) => mode.types.includes(q.type)) : all;
  }

  IJC.screens.quiz = {
    nav: 'learn',
    title: () => t('learn.quiz'),

    render(root) {
      const ui = IJC.ui;
      const cards = MODES.map((m) => {
        const n = pool(m).length;
        const inner = `
          <span class="tile-icon" aria-hidden="true">${m.icon}</span>
          <span><strong>${ui.esc(t('quiz.mode.' + m.id))}</strong>
            <span class="small">${n ? ui.esc(t('quiz.available', { n })) : ui.esc(t('quiz.noneYet'))}</span></span>
          ${n ? '<span class="tile-arrow" aria-hidden="true">›</span>' : ''}`;
        return n
          ? `<a class="card tile" href="#/quiz/${m.id}">${inner}</a>`
          : `<div class="card tile" style="opacity:.6">${inner}</div>`;
      });

      root.innerHTML = `
        ${ui.head(t('learn.quiz'), '#/learn')}
        <p class="muted">${ui.esc(t('quiz.lead'))}</p>
        <div class="grid-2">${cards.join('')}</div>
        <div class="section">
          <h2>⏱️ ${ui.esc(t('game.title'))}</h2>
          <div class="grid-2">
            <a class="card tile" href="#/game/hiragana">
              <span class="tile-icon" aria-hidden="true">あ</span>
              <span><strong>${ui.esc(t('game.hiragana'))}</strong><span class="small">${ui.esc(t('game.sub', { s: GAME_SECONDS }))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
            <a class="card tile" href="#/game/katakana">
              <span class="tile-icon" aria-hidden="true">ア</span>
              <span><strong>${ui.esc(t('game.katakana'))}</strong><span class="small">${ui.esc(t('game.sub', { s: GAME_SECONDS }))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
            <a class="card tile" href="#/game/dakuten">
              <span class="tile-icon" aria-hidden="true">が</span>
              <span><strong>${ui.esc(t('game.dakuten'))}</strong><span class="small">${ui.esc(t('game.sub', { s: GAME_SECONDS }))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
            <a class="card tile" href="#/game/youon">
              <span class="tile-icon" aria-hidden="true">きゃ</span>
              <span><strong>${ui.esc(t('game.youon'))}</strong><span class="small">${ui.esc(t('game.sub', { s: GAME_SECONDS }))}</span></span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>
          </div>
        </div>`;
    }
  };

  IJC.screens.quizRun = {
    nav: 'learn',
    title: (p) => t('quiz.mode.' + p.mode),

    render(root, params) {
      const ui = IJC.ui;
      const mode = MODES.find((m) => m.id === params.mode);
      const qs = mode ? ui.shuffle(pool(mode)).slice(0, QUIZ_SIZE) : [];
      if (!qs.length) {
        root.innerHTML = `${ui.head(t('learn.quiz'), '#/quiz')}<div class="card empty">${ui.esc(t('quiz.noneYet'))}</div>`;
        return;
      }
      root.innerHTML = `${ui.head(t('quiz.mode.' + mode.id), '#/quiz')}<div class="quiz-box"></div>`;
      IJC.QuizEngine.run(root.querySelector('.quiz-box'), qs, {
        onFinish(r) {
          const title = `${t('learn.quiz')}：${t('quiz.mode.' + mode.id)}`;
          IJC.Progress.addHistory({ type: 'quiz', title, correct: r.correct, total: r.total });
          IJC.lastResult = {
            kind: 'quiz', title, correct: r.correct, total: r.total, wrong: r.wrong,
            retryHref: '#/quiz/' + mode.id, newBadges: []
          };
          IJC.Router.go('/result');
        }
      });
    }
  };

  /** かなタイムアタック */
  IJC.screens.game = {
    nav: 'learn',
    title: (p) => t('game.' + p.kind),

    render(root, params) {
      const ui = IJC.ui;
      const list = (IJC.data.kana && IJC.data.kana[params.kind]) || null;
      if (!list) {
        root.innerHTML = `${ui.head(t('game.title'), '#/quiz')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      let timer = null;
      let nextTimer = null;
      let round = 0; // 開始・再挑戦・画面離脱のたびに進め、古い予約処理を無効にする
      let playing = false;
      let disposed = false;
      let left = GAME_SECONDS;
      let score = 0;
      let count = 0;
      let lastKana = '';
      const missed = [];
      // PC（マウス・キーボード）のときだけ選択肢に 1〜4 の番号を出す
      const showKeys = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

      function stopTimers() {
        if (timer) clearInterval(timer);
        if (nextTimer) clearTimeout(nextTimer);
        timer = null;
        nextTimer = null;
      }

      /** キーボードの 1〜4 で選択肢を押す */
      function onKey(e) {
        if (!playing || disposed || e.altKey || e.ctrlKey || e.metaKey) return;
        const n = Number(e.key);
        if (!(n >= 1 && n <= 4)) return;
        const btn = root.querySelectorAll('[data-choices] .choice')[n - 1];
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.click();
        }
      }
      document.addEventListener('keydown', onKey);

      function start() {
        if (disposed) return;
        stopTimers();
        round++;
        playing = true;
        left = GAME_SECONDS;
        score = 0;
        count = 0;
        lastKana = '';
        missed.length = 0;
        root.innerHTML = `
          ${ui.head(t('game.' + params.kind), '#/quiz')}
          <div class="card">
            <div class="row"><span class="timer" aria-live="off">⏱️ <span data-time>${left}</span> ${ui.esc(t('game.sec'))}</span>
              <span class="spacer"></span><strong>✓ <span data-score>0</span></strong></div>
            <div class="game-kana" data-kana></div>
            <div class="choices two-col" data-choices></div>
          </div>`;
        next();
        const myRound = round;
        timer = setInterval(() => {
          if (!playing || myRound !== round) return;
          left--;
          const el = root.querySelector('[data-time]');
          if (el) {
            el.textContent = left;
            el.parentElement.classList.toggle('low', left <= 5);
          }
          if (left <= 0) finish();
        }, 1000);
      }

      function next() {
        if (!playing || disposed) return;
        const kanaEl = root.querySelector('[data-kana]');
        const box = root.querySelector('[data-choices]');
        if (!kanaEl || !box) return;
        const myRound = round;
        // 同じ文字が続けて出ないようにする
        const candidates = list.length > 1 ? list.filter((k) => k[0] !== lastKana) : list;
        const target = candidates[Math.floor(Math.random() * candidates.length)];
        lastKana = target[0];
        const opts = buildOptions(params.kind, list, target);
        kanaEl.textContent = target[0];
        box.innerHTML = opts.map((o, i) => `<button type="button" class="choice" data-i="${i}">${
          showKeys ? `<small class="muted" aria-hidden="true">${i + 1}　</small>` : ''}${ui.esc(o[1])}</button>`).join('');
        box.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => {
          if (!playing || disposed || myRound !== round || left <= 0 || b.disabled) return;
          const ok = opts[Number(b.dataset.i)][1] === target[1];
          count++;
          if (ok) score++;
          else missed.push(target);
          IJC.Progress.recordPlain(ok);
          root.querySelector('[data-score]').textContent = score;
          b.classList.add(ok ? 'is-correct' : 'is-wrong');
          box.querySelectorAll('.choice').forEach((x) => (x.disabled = true));
          if (nextTimer) clearTimeout(nextTimer);
          nextTimer = setTimeout(() => {
            nextTimer = null;
            if (playing && !disposed && myRound === round && left > 0) next();
          }, ok ? 180 : 600);
        }));
      }

      function finish() {
        if (!playing || disposed) return; // 結果は 1 回だけ記録する
        playing = false;
        stopTimers();
        const prevBest = IJC.Store.state.stats.gameBest || 0;
        // 1 問も答えなかったときは履歴・最高記録に残さない
        if (count > 0) {
          IJC.Progress.addHistory({ type: 'game', title: t('game.' + params.kind), correct: score, total: count });
          IJC.Progress.recordGame(score);
        }
        const newBest = count > 0 && score > prevBest;
        const best = Math.max(prevBest, count > 0 ? score : 0);
        const uniqueMissed = Array.from(new Map(missed.map((m) => [m[0], m])).values());
        const status = count === 0
          ? `<p class="score-status">${ui.esc(t('game.noAnswer'))}</p>`
          : `<p class="score-status${newBest ? ' pass' : ''}">${ui.esc(newBest ? '🏆 ' + t('game.newBest') : t('game.resultMsg', { n: score }))}</p>`;
        root.innerHTML = `
          ${ui.head(t('game.' + params.kind), '#/quiz')}
          <div class="card score" data-result>
            <p class="muted" style="margin:0">${ui.esc(t('game.result'))}</p>
            <div class="score-num">${score}<small> / ${count}</small></div>
            ${status}
            ${best ? `<p class="muted small" data-best>${ui.esc(t('game.best', { n: best }))}</p>` : ''}
          </div>
          ${uniqueMissed.length ? `<div class="card section"><h2>✗ ${ui.esc(t('result.wrongList'))}</h2>
            <p style="font-size:1.3rem">${uniqueMissed.map((m) => `${ui.esc(m[0])} = <b>${ui.esc(m[1])}</b>`).join('　')}</p></div>` : ''}
          <div class="section stack">
            <button type="button" class="btn btn-primary btn-block" data-act="again">↻ ${ui.esc(t('common.again'))}</button>
            <a class="btn btn-secondary btn-block" href="#/quiz">${ui.esc(t('learn.quiz'))}</a>
          </div>`;
        root.querySelector('[data-act="again"]').addEventListener('click', start);
      }

      root.innerHTML = `
        ${ui.head(t('game.' + params.kind), '#/quiz')}
        <div class="card center">
          <div class="game-kana" aria-hidden="true">${ui.esc(list[0][0])}</div>
          <p>${ui.esc(t('game.howto', { s: GAME_SECONDS }))}</p>
          ${showKeys ? `<p class="muted small">${ui.esc(t('game.keyHint'))}</p>` : ''}
          ${IJC.Store.state.stats.gameBest ? `<p class="muted small" data-best>${ui.esc(t('game.best', { n: IJC.Store.state.stats.gameBest }))}</p>` : ''}
        </div>
        <div class="section"><button type="button" class="btn btn-primary btn-block" data-act="start">▶ ${ui.esc(t('common.start'))}</button></div>`;
      root.querySelector('[data-act="start"]').addEventListener('click', start);

      // 画面を離れるとき（再入場を含む）: タイマーと予約済みの次問を止め、途中のプレイは記録しない
      return () => {
        disposed = true;
        playing = false;
        round++;
        stopTimers();
        document.removeEventListener('keydown', onKey);
      };
    }
  };
})();
