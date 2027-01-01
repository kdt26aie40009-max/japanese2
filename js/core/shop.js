/**
 * アイテムショップ：購入・装備。商品は data/shop.js。
 * 見た目を変えるだけで、学習の有利・不利には関係しない。
 */
(function () {
  'use strict';

  const S = () => IJC.Store.state;
  // 画面の背景（type: 'scene'）を設定できる場所。保存先は shop.equipped['scene:<slot>']
  const SCENE_SLOTS = ['title', 'tour', 'home'];
  const sceneKey = (slot) => 'scene:' + slot;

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
    SCENE_SLOTS,

    items(type) {
      const all = IJC.data.shop.items;
      return type ? all.filter((x) => x.type === type) : all;
    },

    item(id) {
      return IJC.data.shop.items.find((x) => x.id === id) || IJC.music?.find(x=>x.id===id) || null;
    },

    owns(id) {
      return id==='bgm-morning' || S().shop.owned.includes(id);
    },

    /** 装備中か */
    isEquipped(item) {
      if (item.type === 'scene') return SCENE_SLOTS.some((slot) => S().shop.equipped[sceneKey(slot)] === item.id);
      if (item.type === 'title') return S().profile.title === 'item:' + item.id;
      return S().shop.equipped[item.type] === item.id;
    },

    /** 買う（コインが足りない・もう持っているときは false） */
    buy(id, equipNow = false) {
      const item = Shop.item(id);
      if (!item || Shop.owns(id)) return { ok: false, reason: 'owned' };
      const draft = IJC.Coins.draft();
      if (!IJC.Coins.applySpend(draft, item.price, { type: 'shop', id }, item.type==='bgm')) return { ok: false, reason: 'coins' };
      // 画面の背景は交換だけ行い、設定する場所は利用者が選ぶ
      if (equipNow && item.type !== 'scene') Object.assign(draft, equipment(item.type, id));
      draft.shop = { ...(draft.shop || S().shop), owned: [...S().shop.owned, id] };
      if (!IJC.Store.saveChanges(draft)) return { ok: false, reason: 'save' };
      if (equipNow && item.type !== 'scene') IJC.applySettings();
      return { ok: true };
    },

    equip(id) {
      const item = Shop.item(id);
      if (!item || item.type === 'scene' || !Shop.owns(id)) return false;
      if (!IJC.Store.saveChanges(equipment(item.type, id))) return false;
      IJC.applySettings();
      return true;
    },

    unequip(type) {
      if (!IJC.Store.saveChanges(equipment(type))) return false;
      IJC.applySettings();
      return true;
    },

    /** その場所に設定中の背景（なければ null = 初期背景） */
    scene(slot) {
      if (!SCENE_SLOTS.includes(slot)) return null;
      const id = S().shop.equipped[sceneKey(slot)];
      const item = id && Shop.owns(id) ? Shop.item(id) : null;
      return item && item.type === 'scene' ? item : null;
    },

    /** 背景を設定する（id が null なら初期背景に戻す）。持っている背景なら何度でも無料 */
    setScene(slot, id) {
      if (!SCENE_SLOTS.includes(slot)) return false;
      if (id) {
        const item = Shop.item(id);
        if (!item || item.type !== 'scene' || !Shop.owns(id)) return false;
      }
      const equipped = { ...S().shop.equipped };
      if (id) equipped[sceneKey(slot)] = id;
      else delete equipped[sceneKey(slot)];
      return IJC.Store.saveChanges({ shop: { ...S().shop, equipped } });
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
