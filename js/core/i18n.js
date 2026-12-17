/**
 * 多言語対応の土台。
 * - 画面の文言は i18n/<言語>.js の表から t('キー') で取り出す
 * - 教材の「意味」などは { en: '...', zh: '...', ... } の形で持ち、pick() で取り出す
 * - 対応言語の一覧は data/languages.js
 * 新しい言語は i18n/<言語>.js を追加し、data/languages.js に 1 行足すだけでよい。
 */
(function () {
  'use strict';

  const tables = {};
  const missing = new Set();

  const i18n = {
    lang: 'ja',          // 画面の表示言語
    fallback: ['en', 'ja'],
    meaningLang: 'en',   // 教材の「意味・解説」に使う言語（日本語表示のときは英語）

    add(lang, table) {
      tables[lang] = Object.assign(tables[lang] || {}, table);
    },

    /** 表示言語を変える */
    setLang(code) {
      i18n.lang = tables[code] ? code : 'ja';
      i18n.meaningLang = i18n.lang === 'ja' ? 'en' : i18n.lang;
      const info = (IJC.data.languages || []).find((l) => l.code === i18n.lang);
      document.documentElement.lang = info ? info.html : i18n.lang;
    },

    has(key) {
      return [i18n.lang].concat(i18n.fallback).some((l) => key in (tables[l] || {}));
    },

    t(key, vars) {
      let s;
      for (const l of [i18n.lang].concat(i18n.fallback)) {
        s = (tables[l] || {})[key];
        if (s !== undefined) break;
      }
      if (s === undefined) {
        if (!missing.has(key)) {
          missing.add(key);
          console.warn('[i18n] missing key:', key);
        }
        s = key;
      }
      if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
      return s;
    },

    /** 文字列 or { en, zh, ... } から、指定言語（省略時は意味の言語）の文字列を取り出す */
    pick(field, lang) {
      if (field == null) return '';
      if (typeof field === 'string') return field;
      const l = lang || i18n.meaningLang;
      return field[l] ?? field.en ?? field.ja ?? '';
    },

    /** 画面の表示言語で取り出す（日本語表示なら ja） */
    pickUi(field) {
      if (field == null) return '';
      if (typeof field === 'string') return field;
      return field[i18n.lang] ?? field.en ?? field.ja ?? '';
    },

    missingKeys() {
      return Array.from(missing);
    },

    /** 言語ごとの訳もれ（日本語の表にあって、その言語にないキー） */
    coverage() {
      const base = Object.keys(tables.ja || {});
      const out = {};
      Object.keys(tables).forEach((l) => {
        if (l === 'ja') return;
        const miss = base.filter((k) => !(k in tables[l]));
        const placeholders = base.filter((k) => k in tables[l] && !samePlaceholders(tables.ja[k], tables[l][k]));
        if (miss.length || placeholders.length) out[l] = { missing: miss, placeholders };
      });
      return out;
    },

    languages() {
      return Object.keys(tables);
    }
  };

  function samePlaceholders(a, b) {
    const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join();
    return ph(a) === ph(b);
  }

  IJC.i18n = i18n;
  IJC.t = i18n.t;
})();
