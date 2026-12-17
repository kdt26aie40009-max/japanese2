/**
 * やさしい日本語への変換。
 * AI が登録されていれば AI を使い、なければ data/easy-dictionary.js の辞書で置きかえる。
 * どちらも Promise で { text, changes, source } を返すので、画面側は同じ書き方でよい。
 */
(function () {
  'use strict';

  function ruleConvert(input) {
    const dict = (IJC.data.easyDictionary && IJC.data.easyDictionary.entries) || [];
    // 長い言葉から先に当てはめる
    const entries = dict.slice().sort((a, b) => b.from.length - a.from.length);
    const changes = [];
    let out = '';
    let i = 0;
    while (i < input.length) {
      const hit = entries.find((e) => input.startsWith(e.from, i));
      if (hit) {
        out += hit.to;
        changes.push({ from: hit.from, to: hit.to });
        i += hit.from.length;
      } else {
        out += input[i];
        i++;
      }
    }
    return { text: out, changes, source: 'dictionary' };
  }

  const easy = {
    async convert(text) {
      const input = String(text || '').trim();
      if (!input) return { text: '', changes: [], source: 'none' };
      const ai = IJC.services.ai;
      if (ai.isAvailable('easyJapanese')) {
        try {
          const r = await ai.provider.easyJapanese(input);
          return Object.assign({ changes: [] }, r, { source: 'ai' });
        } catch (e) {
          console.warn('[easy] AI failed, fallback to dictionary', e);
        }
      }
      return ruleConvert(input);
    },

    samples() {
      return (IJC.data.easyDictionary && IJC.data.easyDictionary.samples) || [];
    }
  };

  IJC.services.easyJapanese = easy;
})();
