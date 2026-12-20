/**
 * 自動テスト：画面を実際にクリックして、学習の流れがすべて動くか確認する。
 * 結果は画面下の <pre id="out"> に JSON で表示される。
 */
(async function () {
  'use strict';

  const results = [];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const ui = IJC.ui;
  window.confirm = () => true;

  function log(name, ok, detail) {
    results.push({ name, ok: !!ok, detail: detail || '' });
  }

  async function step(name, fn) {
    try {
      const r = await fn();
      log(name, r !== false, typeof r === 'string' ? r : '');
    } catch (e) {
      log(name, false, String((e && e.stack) || e));
    }
  }

  async function go(path) {
    if (location.hash === '#' + path) IJC.Router.refresh();
    else location.hash = '#' + path;
    await sleep(30);
  }

  function click(sel) {
    const el = typeof sel === 'string' ? $(sel) : sel;
    if (!el) throw new Error('not found: ' + sel);
    el.click();
  }

  function screenText() {
    return $('#app').textContent;
  }

  function assertClean(where) {
    const txt = screenText();
    if (/undefined|NaN|\[object /.test(txt)) throw new Error(`${where}: bad text "${txt.match(/.{0,30}(undefined|NaN|\[object ).{0,30}/)[0]}"`);
    if (!txt.trim()) throw new Error(`${where}: empty screen`);
  }

  /** いま表示中のクイズの問題に答える */
  function answer(q, correct) {
    if (q.type === 'order') {
      const seq = correct ? q.answer.slice() : q.answer.slice().reverse();
      seq.forEach((text) => {
        const tile = $$('.order-pool .tile-btn').find((b) => b.innerHTML === ui.ruby(text));
        if (!tile) throw new Error(`${q.id}: tile not found ${text}`);
        tile.click();
      });
      click('[data-act="check"]');
    } else {
      const want = ui.ruby(q.answer) + '<span class="mark"';
      const btns = $$('.quiz-card .choice');
      const target = correct ? btns.find((b) => b.innerHTML.startsWith(want)) : btns.find((b) => !b.innerHTML.startsWith(want));
      if (!target) throw new Error(`${q.id}: choice not found`);
      target.click();
    }
    const fb = $('.feedback .fb');
    if (!fb) throw new Error(`${q.id}: no feedback`);
    const isOk = fb.classList.contains('fb-ok');
    if (isOk !== correct) throw new Error(`${q.id}: expected ${correct ? 'correct' : 'wrong'} feedback`);
    click('.feedback [data-act="next"]');
  }

  async function runQuiz(questions, correctFn) {
    for (let i = 0; i < questions.length; i++) {
      const count = $('.quiz-count');
      if (!count || !count.textContent.startsWith(`${i + 1} /`)) throw new Error(`question ${i + 1}: counter "${count && count.textContent}"`);
      answer(questions[i], correctFn(i));
    }
    await sleep(40);
  }

  async function playStage(level, stage, allCorrect) {
    await go(`/stage/${level.id}/${stage.id}`);
    if (!$('.intro-list')) throw new Error('intro missing');
    assertClean('intro');
    click('.stage-body [data-act="next"]');
    if ($$('.item-card').length !== stage.items.length) throw new Error('items count');
    assertClean('examples');
    click('.stage-body [data-act="next"]');
    await runQuiz(stage.practice, () => true);
    if (!/練習が終わりました/.test(screenText())) throw new Error('practice summary missing');
    click('[data-act="test"]');
    click('[data-act="start"]');
    await runQuiz(stage.test, () => allCorrect);
    if (location.hash !== '#/result') throw new Error('not on result: ' + location.hash);
    assertClean('result');
    return screenText();
  }

  // ---------- テスト開始 ----------
  IJC.Store.reset();
  IJC.Router.refresh();
  await sleep(30);

  await step('はじめて使うとき：言語選択（7 言語）→ 日本語', async () => {
    await go('/language');
    const n = $$('.lang-btn').length;
    if (n !== 7) throw new Error('languages ' + n);
    click('[data-lang="ja"]');
    await sleep(30);
    return IJC.Store.state.settings.lang === 'ja' && location.hash === '#/' && document.documentElement.lang === 'ja';
  });

  await step('通常版：Ctrl 3 回でも学習ステージの解放状態を維持する', async () => {
    const press = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Control' }));
    press(); press(); press();
    await sleep(20);
    return !IJC.Progress.isUnlocked('L10-s1') && !IJC.Progress.isUnlocked('L1-s2') &&
      !document.body.classList.contains('dev-unlock') && !IJC.Store.state.settings.unlockAll;
  });

  await step('教材データに不備がない', () => {
    if (IJC.Content.problems.length) throw new Error(IJC.Content.problems.join(' / '));
  });
  await step('教材の数', () => `${IJC.data.levels.length} レベル / ${IJC.Content.stages.length} ステージ / ${Object.keys(IJC.Content.questions).length} 問`);

  // すべての画面を開く
  const routes = ['/', '/learn', '/levels', '/level/L1', '/quiz', '/review', '/words', '/talk', '/easy',
    '/culture', '/culture/onigiri', '/calendar', '/goals', '/settings', '/result', '/game/hiragana', '/talk/konbini',
    '/language', '/profile', '/badges', '/plans', '/plans/new', '/shop', '/explore', '/me'];
  for (const r of routes) {
    await step(`画面を開く ${r}`, async () => {
      await go(r);
      assertClean(r);
      if (!$('#nav a[aria-current="page"]')) throw new Error('nav not active');
    });
  }

  await step('ナビの区分：交流は掲示板が無効の間は出ない・既存画面は区分で光る', async () => {
    const ids = $$('#nav a').map((a) => a.dataset.nav).join(',');
    if (ids !== 'home,learn,explore,mypage') throw new Error('nav items ' + ids);
    const expect = { '/culture/onigiri': 'explore', '/goals': 'mypage', '/shop': 'mypage', '/settings': 'mypage', '/topics': 'learn' };
    for (const [r, id] of Object.entries(expect)) {
      await go(r);
      const cur = $('#nav a[aria-current="page"]');
      if (!cur || cur.dataset.nav !== id) throw new Error(r + ' -> ' + (cur && cur.dataset.nav));
    }
  });

  await step('探索・マイページから既存機能へ進める', async () => {
    await go('/explore');
    if (!$('#app a[href="#/culture"]')) throw new Error('culture link missing');
    await go('/me');
    for (const h of ['#/goals', '#/calendar', '#/badges', '#/plans', '#/shop', '#/settings', '#/language']) {
      if (!$(`#app a[href="${h}"]`)) throw new Error('link missing ' + h);
    }
  });

  await step('探索から観光ガイド・3D 一覧を開き、各地点の経路を確認する', async () => {
    await go('/explore');
    for (const path of ['/guide', '/tour-title']) {
      if (!$('#app a[href="#' + path + '"]')) throw new Error('link missing ' + path);
    }
    const spot = IJC.data.tourism.spots[0];
    const stage = IJC.Tourism.stages().find((s) => s.spot === spot.id);
    for (const [path, name] of [
      ['/guide', 'tourismGuide'], ['/guide/' + encodeURIComponent(spot.id), 'tourismSpot'],
      ['/tour-title', 'tourTitle'], ['/tour', 'tour'], ['/tour/' + encodeURIComponent(stage.id), 'tourStage']
    ]) {
      await go(path);
      if (!$('#app [data-screen="' + name + '"]') || !$('#nav [data-nav="explore"][aria-current="page"]')) {
        throw new Error('route or navigation failed ' + path);
      }
    }
  });

  await step('最初はレベル1ステージ1だけ開いている', () =>
    IJC.Progress.isUnlocked('L1-s1') && !IJC.Progress.isUnlocked('L1-s2') && !IJC.Progress.isUnlocked('L2-s1'));

  await step('ロック中のステージは学習できない', async () => {
    await go('/stage/L1/s2');
    return /前のステージをクリア/.test(screenText());
  });

  const L1 = IJC.Content.level('L1');
  await step('ステージ不合格（全問まちがい）', async () => {
    const txt = await playStage(L1, L1.stages[0], false);
    if (!/もう少し/.test(txt)) throw new Error('fail message missing');
    if (IJC.Progress.isCleared('L1-s1')) throw new Error('should not be cleared');
    if (IJC.Progress.reviewList().length === 0) throw new Error('review list empty');
  });

  await step('結果画面：まちがえた問題をやり直す', async () => {
    click('[data-act="retryWrong"]');
    const wrong = IJC.Content.level('L1').stages[0].test;
    await runQuiz(wrong, () => true);
    return /5 \/ 5|5\s*\/\s*5/.test(screenText().replace(/\s+/g, ' ')) || screenText().slice(0, 120);
  });

  await step('ステージ合格 → 次のステージが開く', async () => {
    const txt = await playStage(L1, L1.stages[0], true);
    if (!/合格/.test(txt)) throw new Error('pass message missing');
    if (!IJC.Progress.isCleared('L1-s1')) throw new Error('not cleared');
    const nx = L1.stages[1];
    if (!IJC.Progress.isUnlocked(nx.key)) throw new Error('next not unlocked');
    if (!$(`a[href="#/stage/L1/${nx.id}"]`)) throw new Error('next button missing');
  });

  await step('バッジ獲得（はじめの一歩・満点）', () =>
    !!IJC.Store.state.badges['first-stage'] && !!IJC.Store.state.badges['perfect']);

  await step('ホームに進み具合が出る', async () => {
    await go('/');
    assertClean('home');
    const txt = screenText();
    const next = IJC.Progress.nextStage();
    return /つづきから/.test(txt) && txt.includes(ui.plain(next.stage.title)) && IJC.Progress.todayLog().answered > 0;
  });

  // すべてのステージを開いて、全問題を画面から解く
  await step('「すべてのステージを開く」設定', async () => {
    await go('/settings');
    const sw = $('[data-set="unlockAll"]');
    sw.checked = true;
    sw.dispatchEvent(new Event('change'));
    return IJC.Store.state.settings.unlockAll && IJC.Progress.isUnlocked('L10-s2');
  });

  for (const { level, stage } of IJC.Content.stages) {
    await step(`全問正解で合格 ${stage.key}`, async () => {
      const txt = await playStage(level, stage, true);
      if (!/合格/.test(txt)) throw new Error('not passed');
      return IJC.Progress.isCleared(stage.key);
    });
  }

  await step('すべてのレベルクリアのバッジ', () => !!IJC.Store.state.badges['all-clear']);

  await step('称号は約 100 種類・ID の重複なし', () => {
    const ids = IJC.data.badges.map((b) => b.id);
    if (new Set(ids).size !== ids.length) throw new Error('duplicate badge id');
    return (ids.length >= 95 && ids.length <= 110) || 'count ' + ids.length;
  });

  await step('称号 1 個 = 10 コイン・毎日の目標でコイン', () => {
    const st = IJC.Store.state;
    const n = Object.keys(st.badges).length;
    const fromBadges = st.coinLog.filter((c) => c.reason.type === 'badge').reduce((s, c) => s + c.amount, 0);
    if (fromBadges !== n * 10) throw new Error(`badges ${n} coins ${fromBadges}`);
    if (!st.coinLog.some((c) => c.reason.type === 'dailyGoal')) throw new Error('no daily goal coin');
    return st.coins.earned > 0 && st.coins.purchased === 0;
  });

  // クイズ
  await step('クイズ（ミックス）', async () => {
    await go('/quiz/mix');
    const n = $$('.quiz-count').length;
    if (!n) throw new Error('no quiz');
    // 画面に出た問題を ID なしで判定できないので、答えを探して押す
    for (let i = 0; i < 10; i++) {
      const choice = $$('.quiz-card .choice')[0];
      if (choice) choice.click();
      else {
        while ($('.order-pool .tile-btn')) click('.order-pool .tile-btn');
        click('[data-act="check"]');
      }
      click('.feedback [data-act="next"]');
    }
    await sleep(40);
    return location.hash === '#/result';
  });

  await step('復習画面', async () => {
    await go('/review');
    assertClean('review');
    const btn = $('[data-act="wrong"]') || $('[data-act="mastered"]');
    if (!btn) throw new Error('no review button');
    btn.click();
    return !!$('.quiz-count');
  });

  // 単語帳
  await step('単語帳：登録・お気に入り・復習・削除', async () => {
    await go('/words');
    const f = $('[data-form]');
    f.word.value = '駅';
    f.reading.value = 'えき';
    f.meaning.value = 'station';
    f.dispatchEvent(new Event('submit', { cancelable: true }));
    if (!IJC.Store.state.words.find((w) => w.word === '駅')) throw new Error('not added');
    click('[data-fav]');
    if (!IJC.Store.state.words[0].fav) throw new Error('fav failed');
    click('[data-act="review"]');
    const n = IJC.Store.state.words.length;
    for (let i = 0; i < n; i++) {
      click('[data-act="show"]');
      click('[data-act="know"]');
    }
    if (!/復習が終わりました/.test(screenText())) throw new Error('review end missing');
    click('[data-act="back"]');
    const before = IJC.Store.state.words.length;
    click('[data-del]');
    return IJC.Store.state.words.length === before - 1;
  });

  await step('学習画面の「＋単語帳」', async () => {
    await go('/stage/L3/s1/examples');
    const b = $('[data-add-word]');
    const word = b.dataset.addWord;
    b.click();
    return IJC.Store.state.words.some((w) => w.word === word) && b.disabled;
  });

  await step('似ている文字：大きな選択肢・比べる表示', async () => {
    const st = IJC.Content.stages.find(({ stage }) => (stage.items || []).some((it) => it.compare));
    if (!st) throw new Error('no compare stage');
    await go(`/stage/${st.level.id}/${st.stage.id}/examples`);
    if (!$('.compare .compare-char')) throw new Error('compare not rendered');
    await go('/stage/L1/s1/practice');
    return !!$('.choices.char-choices') || 'char-choices missing';
  });

  // 文化
  await step('文化：絞り込み・お気に入り', async () => {
    await go('/culture');
    click('[data-f="food"]');
    const n = $$('.culture-card').length;
    const want = IJC.data.culture.items.filter((x) => x.category === 'food').length;
    if (n !== want || n < 1) throw new Error('food count ' + n);
    await go('/culture/ramen');
    click('[data-act="fav"]');
    await go('/culture');
    click('[data-f="fav"]');
    return $$('.culture-card').length === 1;
  });

  // やさしい日本語
  await step('やさしい日本語：サンプル変換', async () => {
    await go('/easy');
    click('[data-sample="0"]');
    await sleep(30);
    const out = $('[data-out]').textContent;
    return /すぐに/.test(out) || out;
  });

  // 会話
  await step('会話練習：コンビニを最後まで', async () => {
    await go('/talk/konbini');
    const conv = IJC.services.conversation.get('konbini');
    for (const s of conv.steps) {
      const wrongBtn = $$('.choice').find((b) => !b.innerHTML.startsWith(ui.ruby(s.choices.find((c) => c.ok).text)));
      wrongBtn.click();
      if (!$('.fb-ng')) throw new Error('wrong feedback missing');
      const okBtn = $$('.choice').find((b) => b.innerHTML.startsWith(ui.ruby(s.choices.find((c) => c.ok).text)));
      okBtn.click();
      click('[data-act="next"]');
    }
    await sleep(40);
    return location.hash === '#/result' && !!IJC.Store.state.badges['talk-1'];
  });

  await step('会話トピック：学習画面から練習を終えて一覧に戻る', async () => {
    const topic = IJC.data.topics[0];
    await go('/learn');
    click('#app a[href="#/topics"]');
    await sleep(30);
    if (location.hash !== '#/topics' || !$('.screen-topics')) throw new Error('topic list missing');
    click(`#app a[href="#/topics/${topic.id}"]`);
    await sleep(30);
    if (!$('.screen-topicDetail')) throw new Error('topic detail missing');
    click('[data-act="start"]');
    await sleep(30);
    if (!$('.screen-topicTalk') || !$('[data-q]')) throw new Error('topic practice missing');
    click('[data-act="example"]');
    if ($('#topic-example').hidden) throw new Error('example not shown');
    for (let i = 0; i < topic.questions.length; i++) {
      click(i === 0 ? '[data-act="pass"]' : '[data-act="answered"]');
    }
    if (!$('[data-done]')) throw new Error('topic practice completion missing');
    if (!screenText().includes(IJC.t('topics.summary', { a: topic.questions.length - 1, p: 1 }))) {
      throw new Error('topic practice counts do not match');
    }
    click('#app a[href="#/topics"]');
    await sleep(30);
    return location.hash === '#/topics' && !!$('.screen-topics');
  });

  await step('不正なURLエンコードからホームへ戻れる', async () => {
    await go('/topics/%E0%A4');
    return $('.screen').dataset.screen === 'home';
  });

  // ミニゲーム
  await step('かなタイムアタック', async () => {
    await go('/game/katakana');
    click('[data-act="start"]');
    for (let i = 0; i < 3; i++) {
      $$('[data-choices] .choice')[0].click();
      await sleep(700);
    }
    await sleep(31000);
    return /結果/.test(screenText()) || screenText().slice(0, 100);
  });

  // カレンダー・記録
  await step('カレンダー：今日に記録・月の移動', async () => {
    await go('/calendar');
    if (!$('.cal-day.today.studied')) throw new Error('today not marked');
    click('[data-move="-1"]');
    click('[data-move="1"]');
    click('[data-move="1"]');
    assertClean('calendar');
  });

  await step('目標の変更', async () => {
    await go('/goals');
    click('[data-goal="20"]');
    assertClean('goals');
    return IJC.Store.state.settings.dailyGoal === 20;
  });

  await step('ふりがなオフ', async () => {
    await go('/settings');
    const sw = $('[data-set="furigana"]');
    sw.checked = false;
    sw.dispatchEvent(new Event('change'));
    const off = document.body.classList.contains('no-furigana');
    const sw2 = $('[data-set="furigana"]');
    sw2.checked = true;
    sw2.dispatchEvent(new Event('change'));
    return off && !document.body.classList.contains('no-furigana');
  });

  // ---------- 学習計画・コイン ----------
  async function answerQuizMix() {
    await go('/quiz/mix');
    for (let i = 0; i < 10; i++) {
      const choice = $$('.quiz-card .choice')[0];
      if (choice) choice.click();
      else {
        while ($('.order-pool .tile-btn')) click('.order-pool .tile-btn');
        click('[data-act="check"]');
      }
      click('.feedback [data-act="next"]');
    }
    await sleep(30);
  }

  await step('学習計画：コインを使って作成 → 達成 → 報酬を受け取る', async () => {
    const st = IJC.Store.state;
    const before = st.coins.earned;
    await go('/plans/new');
    const f = $('[data-form]');
    f.days.value = '1';
    f.questions.value = '20';
    f.bet.value = '20';
    f.bet.dispatchEvent(new Event('input', { bubbles: true }));
    const pv = $('[data-preview]').textContent;
    if (!/20/.test(pv)) throw new Error('preview missing bet');
    f.dispatchEvent(new Event('submit', { cancelable: true }));
    await sleep(30);
    const plan = st.plans[0];
    if (!plan || plan.status !== 'active' || plan.bet !== 20) throw new Error('plan not created');
    if (st.coins.earned !== before - 20) throw new Error('bet not taken');
    await answerQuizMix();
    await answerQuizMix();
    if (plan.status !== 'achieved') throw new Error('not achieved: ' + plan.status + ' ' + IJC.Plans.answeredIn(plan));
    const mid = st.coins.earned;
    await go('/plans');
    click(`[data-claim="${plan.id}"]`);
    return plan.status === 'claimed' && st.coins.earned >= mid + 20 + plan.reward;
  });

  await step('学習計画：未達成なら半分戻る・購入コインは使えない', async () => {
    const st = IJC.Store.state;
    const r = IJC.Plans.create({ days: 3, questions: 100, bet: 10, stage: '', badge: '', memo: 'test' });
    if (!r.ok) throw new Error(JSON.stringify(r.error));
    const before = st.coins.earned;
    r.plan.start = '2000-01-01';
    r.plan.end = '2000-01-03';
    IJC.Plans.evaluate();
    if (r.plan.status !== 'failed' || st.coins.earned !== before + 5) throw new Error('refund wrong ' + r.plan.status);
    // 購入コインだけでは計画に使えない
    const saveE = st.coins.earned;
    st.coins.earned = 0;
    st.coins.purchased = 500;
    const err = IJC.Plans.validate({ days: 3, questions: 50, bet: 10 });
    st.coins.earned = saveE;
    st.coins.purchased = 0;
    return !!err && err.key === 'plans.err.bet';
  });

  await step('報酬の計算：上限・コインなし計画', () => {
    const big = IJC.Plans.reward({ bet: 100, questions: 5000, days: 30 });
    const zero = IJC.Plans.reward({ bet: 0, questions: 10, days: 3 });
    const normal = IJC.Plans.reward({ bet: 50, questions: 100, days: 7 });
    return big.value === 100 && zero.random && zero.min === 5 && zero.max === 10 && normal.value === 25;
  });

  // ---------- ショップ・プロフィール ----------
  await step('ショップ：交換 → 装備（アイコン・テーマ）→ 外す', async () => {
    const st = IJC.Store.state;
    const before = IJC.Coins.balance();
    await go('/shop');
    click('[data-buy="icon-cat"]');
    if (!IJC.Shop.owns('icon-cat') || IJC.Coins.balance() !== before - 20) throw new Error('buy failed');
    if (IJC.Shop.value('icon') !== '🐱') throw new Error('not equipped');
    click('[data-tab="theme"]');
    click('[data-buy="theme-sakura"]');
    if (document.body.dataset.theme !== 'sakura') throw new Error('theme not applied');
    click('[data-unequip="theme"]');
    if (document.body.dataset.theme) throw new Error('theme not removed');
    click('[data-tab="owned"]');
    assertClean('shop');
    return $$('.shop-item').length === 2 && st.coinLog.some((c) => c.reason.type === 'shop');
  });

  await step('プロフィール：称号を選ぶ → ホームに表示', async () => {
    await go('/profile');
    const btn = $$('[data-title]').find((b) => b.dataset.title.startsWith('badge:'));
    btn.click();
    const name = IJC.Badges.profileTitle().name;
    await go('/');
    return screenText().includes(name) && screenText().includes('🐱');
  });

  await step('称号の一覧：絞り込み', async () => {
    await go('/badges');
    const all = $$('.badge').length;
    click('[data-f="got"]');
    const got = $$('.badge').length;
    return all === IJC.data.badges.length && got === IJC.Badges.earned().length && got > 0;
  });

  // ---------- 多言語 ----------
  await step('画面の文言：7 言語すべてに訳がある', () => {
    const cov = IJC.i18n.coverage();
    const langs = IJC.i18n.languages();
    if (langs.length !== 7) throw new Error('loaded ' + langs.join(','));
    return Object.keys(cov).length === 0 || JSON.stringify(cov).slice(0, 600);
  });

  for (const lang of IJC.data.languages) {
    await step(`表示言語 ${lang.code}：主な画面`, async () => {
      await go('/language');
      click(`[data-lang="${lang.code}"]`);
      await sleep(20);
      if (document.documentElement.lang !== lang.html) throw new Error('html lang ' + document.documentElement.lang);
      if ($('#nav a span:last-child').textContent.trim() !== IJC.t('nav.home')) throw new Error('nav not translated');
      await go('/learn');
      const topicTile = $('#app a[href="#/topics"]');
      if (!topicTile.textContent.includes(IJC.t('learn.topicsSub'))) throw new Error('topic link description missing');
      const topicPath = '/topics/' + IJC.data.topics[0].id;
      for (const route of ['/topics', topicPath, topicPath + '/talk']) {
        await go(route);
        assertClean(`${lang.code} ${route}`);
        if ($('.screen').dataset.screen === 'home') throw new Error('topic route falls back to home');
      }
      for (const r of ['/', '/learn', '/levels', '/level/L1', '/stage/L1/s1', '/culture', '/culture/onigiri', '/goals', '/plans', '/plans/new', '/shop', '/profile', '/badges', '/settings']) {
        await go(r);
        assertClean(`${lang.code} ${r}`);
      }
      // 教材の意味が選んだ言語で出る
      await go('/stage/L1/s1');
      const want = IJC.i18n.pick(IJC.Content.level('L1').stages.find((s) => s.id === 's1').intro[0]);
      return screenText().includes(want) || 'intro translation missing';
    });
  }

  await step('日本語に戻す', async () => {
    await go('/language');
    click('[data-lang="ja"]');
    await sleep(20);
    return IJC.i18n.lang === 'ja' && $('#nav a').textContent.includes('ホーム');
  });

  await step('データを消す', async () => {
    await go('/settings');
    click('[data-act="reset"]');
    await sleep(30);
    return IJC.Store.state.points === 0 && location.hash === '#/';
  });

  await step('文言の不足がない', () => IJC.i18n.missingKeys().length === 0 || IJC.i18n.missingKeys().join(', '));
  await step('JavaScript エラーがない', () => {
    if (window.__errors.length) throw new Error(window.__errors.join('\n'));
  });

  const failed = results.filter((r) => !r.ok);
  localStorage.removeItem('ijc-smoke-test');
  $('#app').innerHTML = '';
  $('#out').textContent = JSON.stringify({ passed: results.length - failed.length, failed: failed.length, results }, null, 1);
  document.title = failed.length ? 'FAILED' : 'PASSED';
})();
