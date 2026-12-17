/**
 * 称号（バッジ）・ランクの表示名。
 * 名前は画面の言語の i18n から作る（data/badges.js の説明を参照）。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  function vars(b) {
    const r = b.rule || {};
    if (r.type === 'levelCleared') {
      const level = IJC.Content.level(r.level);
      return { n: level ? level.order : r.level };
    }
    return { n: r.value, min: r.min };
  }

  const Badges = {
    name(b) {
      if (!b) return '';
      const own = 'badge.name.' + b.id;
      return IJC.i18n.has(own) ? t(own) : t('badge.name.' + b.rule.type, vars(b));
    },

    desc(b) {
      return b ? t('badge.desc.' + b.rule.type, vars(b)) : '';
    },

    get(id) {
      return IJC.data.badges.find((b) => b.id === id) || null;
    },

    earned() {
      const got = IJC.Store.state.badges;
      return IJC.data.badges.filter((b) => got[b.id]);
    },

    rankName(rank) {
      return rank ? t('rank.' + rank.id) : '';
    },

    /** プロフィールに表示する称号 { icon, name }（選んでいなければ null） */
    profileTitle() {
      const ref = IJC.Store.state.profile.title || '';
      if (ref.startsWith('badge:')) {
        const b = Badges.get(ref.slice(6));
        if (b && IJC.Store.state.badges[b.id]) return { icon: b.icon, name: Badges.name(b) };
      }
      if (ref.startsWith('item:')) {
        const id = ref.slice(5);
        const item = (IJC.data.shop.items || []).find((x) => x.id === id);
        if (item && IJC.Store.state.shop.owned.includes(id)) return { icon: item.preview, name: t('shop.item.' + id) };
      }
      return null;
    }
  };

  IJC.Badges = Badges;
})();
