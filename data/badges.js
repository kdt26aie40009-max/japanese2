/**
 * 称号（バッジ）。学習の達成だけを条件にする（投稿数などは使わない）。
 * 1 個獲得するごとに 10 コイン（js/core/coins.js）。
 *
 * 種類（type）と数値（values）の組み合わせから、自動で約 100 個を作る。
 * 名前と説明は画面の言語に合わせて i18n の 'badge.name.<type>' / 'badge.desc.<type>' から作る。
 * 個別の名前を付けたいときは i18n に 'badge.name.<id>' を追加する。
 *
 * type の意味：
 *   stagesCleared  クリアしたステージ数      levelCleared  レベルのステージをすべてクリア
 *   streak         連続学習日数              studyDays     学習した日数（合計）
 *   answeredTotal  答えた問題数（学習回数）  correctTotal  正解した問題数
 *   perfect        テストで満点の回数        accuracy      正答率（min 問以上答えたとき）
 *   wordsAdded     単語帳の単語数            wordsReviewed 単語帳で復習した回数
 *   cultureRead    読んだ文化ページ数        talkCompleted 会話練習を終えた回数
 *   gameBest       タイムアタックの最高記録  dailyGoals    毎日の目標を達成した日数
 *   plansCompleted 達成した学習計画          challenges    達成した今日のチャレンジ
 */
(function () {
  'use strict';

  const groups = [
    { type: 'stagesCleared', icon: '🚩', values: [1, 3, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80] },
    { type: 'levelCleared', icon: '🎓', levels: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8', 'L9', 'L10'] },
    { type: 'streak', icon: '🔥', values: [2, 3, 5, 7, 10, 14, 21, 30, 50, 100] },
    { type: 'studyDays', icon: '📅', values: [1, 3, 7, 14, 30, 60, 100, 200] },
    { type: 'answeredTotal', icon: '✏️', values: [10, 50, 100, 250, 500, 1000, 2500, 5000] },
    { type: 'correctTotal', icon: '✅', values: [10, 50, 100, 200, 300, 500, 1000, 2000, 3000, 5000] },
    { type: 'perfect', icon: '💯', values: [1, 3, 5, 10, 20, 50] },
    { type: 'accuracy', icon: '🎯', values: [{ value: 70, min: 50 }, { value: 80, min: 100 }, { value: 90, min: 200 }, { value: 95, min: 500 }] },
    { type: 'wordsAdded', icon: '📒', values: [1, 10, 30, 50, 100] },
    { type: 'wordsReviewed', icon: '🃏', values: [10, 50, 100, 300] },
    { type: 'cultureRead', icon: '⛩️', values: [1, 5, 10, 20, 30] },
    { type: 'talkCompleted', icon: '💬', values: [1, 3, 5, 10] },
    { type: 'gameBest', icon: '⏱️', values: [10, 20, 30] },
    { type: 'dailyGoals', icon: '🌞', values: [1, 5, 10, 30, 100] },
    { type: 'plansCompleted', icon: '🗓️', values: [1, 3, 5, 10] },
    { type: 'challenges', icon: '⚡', values: [1, 5, 10, 30] }
  ];

  // 初期版のバッジ ID（獲得済みの記録を引き継ぐため、同じ ID を使う）
  const legacy = {
    'stagesCleared-1': 'first-stage',
    'stagesCleared-5': 'stages-5',
    'levelCleared-L1': 'kana',
    'levelCleared-L2': 'numbers',
    'levelCleared-L3': 'kanji',
    'levelCleared-L10': 'all-clear',
    'perfect-1': 'perfect',
    'streak-3': 'streak-3',
    'streak-7': 'streak-7',
    'correctTotal-50': 'correct-50',
    'correctTotal-200': 'correct-200',
    'wordsReviewed-10': 'words-10',
    'cultureRead-5': 'culture-5',
    'talkCompleted-1': 'talk-1'
  };

  const badges = [];
  groups.forEach((g) => {
    const list = g.levels || g.values;
    list.forEach((v, i) => {
      const rule = g.levels ? { type: g.type, level: v }
        : typeof v === 'object' ? Object.assign({ type: g.type }, v)
          : { type: g.type, value: v };
      const key = `${g.type}-${g.levels ? v : rule.value}`;
      // 段階（1〜4）：後半ほど上の段階。見た目の色を変える
      const tier = Math.min(4, 1 + Math.floor((i / list.length) * 4));
      badges.push({ id: legacy[key] || key, icon: g.icon, tier, rule });
    });
  });

  IJC.registerData('badges', badges);
})();

/** ランク：ポイント（正解 10pt・ステージ初クリア 50pt）で上がる */
IJC.registerData('titles', [
  { min: 0, icon: '🌱', id: 'rank1' },
  { min: 200, icon: '🌿', id: 'rank2' },
  { min: 600, icon: '🌳', id: 'rank3' },
  { min: 1500, icon: '🗾', id: 'rank4' },
  { min: 4000, icon: '🏯', id: 'rank5' },
  { min: 8000, icon: '🗻', id: 'rank6' }
]);
