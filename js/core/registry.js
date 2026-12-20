/**
 * アプリ全体の名前空間とデータ登録口。
 * 教材データ（data/ 以下）はここにある関数でデータを登録するだけで、
 * プログラム本体を触らずに追加・修正できる。
 */
(function () {
  'use strict';

  const IJC = (window.IJC = window.IJC || {});

  IJC.appName = 'It’s Japanese culture!!';
  IJC.version = '0.1.0';

  IJC.data = {
    levels: [],          // data/levels/*.js
    kana: null,          // data/kana.js
    culture: null,       // data/culture.js
    conversations: [],   // data/conversations.js
    easyDictionary: null, // data/easy-dictionary.js
    badges: [],          // data/badges.js
    titles: [],          // data/badges.js
    features: []         // data/features.js
  };

  IJC.screens = {};
  IJC.services = {};

  /** レベル教材を登録する（order 順に並ぶ） */
  IJC.registerLevel = function (level) {
    IJC.data.levels.push(level);
    IJC.data.levels.sort((a, b) => a.order - b.order);
  };

  /** その他のデータを登録する */
  IJC.registerData = function (key, value) {
    IJC.data[key] = value;
  };
})();
