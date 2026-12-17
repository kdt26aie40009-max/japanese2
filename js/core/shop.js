/**
 * アイテムショップ：購入・装備。商品は data/shop.js。
 * 見た目を変えるだけで、学習の有利・不利には関係しない。
 */
(function () {
  'use strict';

  const S = () => IJC.Store.state;

  function equipment(type, id) {
    if (type === 'title') {
      const profile = { ...S().profile };
      if (id) profile.title = 'item:' + id;
      else if (profile.title.startsWith('item:')) profile.title = '';
      return { profile };
    }
    const equipped = { ...S().shop.equipped };
    if (id) equipped[type] = id;
    else delete equipped[type];
    return { shop: { ...S().shop, equipped } };
  }

  const Shop = {
    items(type) {
      const all = IJC.data.shop.items;
      return type ? all.filter((x) => x.type === type) : all;
    },

    item(id) {
      return IJC.data.shop.items.find((x) => x.id === id) || null;
    },

    owns(id) {
      return S().shop.owned.includes(id);
    },

    /** 装備中か */
    isEquipped(item) {
      if (item.type === 'title') return S().profile.title === 'item:' + item.id;
      return S().shop.equipped[item.type] === item.id;
    },

    /** 買う（コインが足りない・もう持っているときは false） */
    buy(id, equipNow = false) {
      const item = Shop.item(id);
      if (!item || Shop.owns(id)) return { ok: false, reason: 'owned' };
      const draft = IJC.Coins.draft();
      if (!IJC.Coins.applySpend(draft, item.price, { type: 'shop', id }, false)) return { ok: false, reason: 'coins' };
      if (equipNow) Object.assign(draft, equipment(item.type, id));
      draft.shop = { ...(draft.shop || S().shop), owned: [...S().shop.owned, id] };
      if (!IJC.Store.saveChanges(draft)) return { ok: false, reason: 'save' };
      if (equipNow) IJC.applySettings();
      return { ok: true };
    },

    equip(id) {
      const item = Shop.item(id);
      if (!item || !Shop.owns(id)) return false;
      if (!IJC.Store.saveChanges(equipment(item.type, id))) return false;
      IJC.applySettings();
      return true;
    },

    unequip(type) {
      if (!IJC.Store.saveChanges(equipment(type))) return false;
      IJC.applySettings();
      return true;
    },

    /** 装備中のアイテムの値（なければ ''） */
    value(type) {
      const id = S().shop.equipped[type];
      const item = id && Shop.owns(id) ? Shop.item(id) : null;
      return item ? item.value : '';
    }
  };

  IJC.Shop = Shop;
  IJC.shopValue = Shop.value;
})();
