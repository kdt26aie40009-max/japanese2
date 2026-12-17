/**
 * AI 連携の差し込み口（第4段階の準備）。
 *
 * いまは AI を使わず、各機能はサンプルの仕組みで動く。
 * 将来 AI を使うときは、次の形のオブジェクトを setProvider() で登録する：
 *
 *   IJC.services.ai.setProvider({
 *     name: 'my-ai',
 *     async easyJapanese(text) { return { text: '...', changes: [{ from, to }] }; },
 *     async chat(scenarioId, history, userText) { return { reply: '...', feedback: '...' }; },
 *     async checkPronunciation(audioBlob, expected) { return { score: 0-100, advice: '...' }; },
 *     async correct(text) { return { text: '...', notes: ['...'] }; }
 *   });
 *
 * API キーをブラウザに置かないよう、実際の通信は自前のサーバー経由にすること。
 */
(function () {
  'use strict';

  const ai = {
    provider: null,

    setProvider(p) {
      ai.provider = p || null;
    },

    isAvailable(feature) {
      return !!(ai.provider && typeof ai.provider[feature] === 'function');
    }
  };

  IJC.services.ai = ai;
})();
