/**
 * 今日のチャレンジ（特別なチャレンジ）。毎日 1 つ、日付で自動的に決まる。
 * 達成すると reward 枚のコイン（5〜20）。
 * metric は 1 日の記録（Store.log[日付]）の項目：
 *   answered 答えた問題 / correct 正解 / stages ステージクリア / perfect 満点 /
 *   review 復習で正解 / talk 会話練習 / game タイムアタックの最高 / words 単語カードの復習
 * 文言は i18n の 'challenge.<metric>'（{n} に value が入る）。
 */
IJC.registerData('challenges', [
  { id: 'answer-20', metric: 'answered', value: 20, reward: 5 },
  { id: 'correct-15', metric: 'correct', value: 15, reward: 5 },
  { id: 'stage-1', metric: 'stages', value: 1, reward: 10 },
  { id: 'perfect-1', metric: 'perfect', value: 1, reward: 15 },
  { id: 'review-5', metric: 'review', value: 5, reward: 10 },
  { id: 'talk-1', metric: 'talk', value: 1, reward: 10 },
  { id: 'game-15', metric: 'game', value: 15, reward: 15 },
  { id: 'words-10', metric: 'words', value: 10, reward: 5 },
  { id: 'answer-50', metric: 'answered', value: 50, reward: 20 }
]);
