/**
 * コイン。
 * - earned   : 学習で獲得したコイン（称号・目標・計画・チャレンジ）。学習計画に使える
 * - purchased: 購入したコイン（将来の課金用。いまは購入の仕組みはない）。学習計画には使えない
 * ショップでは購入コインから先に使い、学習コインをなるべく残す。
 */
(function () {
  'use strict';

  const LOG_MAX = 200;
  const S = () => IJC.Store.state;

  const Coins = {
    /** 獲得の量（data/ に置かず、ここでまとめて管理する） */
    RULES: {
      badge: 10,                 // 称号 1 個
      dailyGoal: { 5: 1, 10: 1, 20: 2, 30: 3 },  // 毎日の目標（目標の問題数ごと）
      planZeroMin: 5,            // コインを使わない計画の達成：5〜10
      planZeroMax: 10,
      betMax: 100,               // 計画に使えるコインの上限
      planRewardMax: 100,        // 計画の報酬の上限
      failReturn: 0.5            // 計画が達成できなかったとき、使ったコインの何割が戻るか
    },

    balance() {
      const c = S().coins;
      return (c.earned || 0) + (c.purchased || 0);
    },

    earned() {
      return S().coins.earned || 0;
    },

    purchased() {
      return S().coins.purchased || 0;
    },

    /** コインを増やす。reason は { type, ...表示用の値 } */
    add(amount, reason, kind) {
      const n = Math.floor(amount);
      if (!(n > 0)) return 0;
      const k = kind === 'purchased' ? 'purchased' : 'earned';
      const draft = Coins.draft();
      Coins.applyAdd(draft, n, reason, k);
      if (!IJC.Store.saveChanges(draft)) return 0;
      Coins.notifyAdd(n, reason);
      return n;
    },

    draft() {
      return { coins: { ...S().coins }, coinLog: S().coinLog.slice() };
    },

    applyAdd(draft, n, reason, kind = 'earned') {
      draft.coins[kind] += n;
      Coins.log(n, kind, reason, draft);
    },

    notifyAdd(n, reason) {
      IJC.ui.toast(`🪙 +${n}　${Coins.reasonText(reason)}`, 2600, 'coin');
    },

    /**
     * コインを使う。足りなければ false。
     * earnedOnly: true なら学習コインだけ（学習計画）。false なら購入コインから先に使う（ショップ）。
     */
    spend(amount, reason, earnedOnly) {
      if (!(Math.floor(amount) > 0)) return true;
      const draft = Coins.draft();
      return Coins.applySpend(draft, amount, reason, earnedOnly) && IJC.Store.saveChanges(draft);
    },

    /** 残高と履歴を指定の状態に反映する。保存は呼び出し側で行う。 */
    applySpend(st, amount, reason, earnedOnly) {
      const n = Math.floor(amount);
      if (!(n > 0)) return true;
      const c = st.coins;
      if (earnedOnly) {
        if (c.earned < n) return false;
        c.earned -= n;
        Coins.log(-n, 'earned', reason, st);
      } else {
        if ((c.earned || 0) + (c.purchased || 0) < n) return false;
        const fromPurchased = Math.min(c.purchased, n);
        c.purchased -= fromPurchased;
        c.earned -= n - fromPurchased;
        if (fromPurchased) Coins.log(-fromPurchased, 'purchased', reason, st);
        if (n - fromPurchased) Coins.log(-(n - fromPurchased), 'earned', reason, st);
      }
      return true;
    },

    log(amount, kind, reason, st = S()) {
      st.coinLog.unshift({ ts: Date.now(), date: IJC.ui.today(), amount, kind, reason: reason || { type: 'other' } });
      if (st.coinLog.length > LOG_MAX) st.coinLog.length = LOG_MAX;
    },

    /** 記録の理由を表示用の文にする */
    reasonText(reason) {
      const r = typeof reason === 'string' ? { type: reason } : reason || { type: 'other' };
      const vars = Object.assign({}, r);
      if (r.type === 'badge') {
        const b = IJC.data.badges.find((x) => x.id === r.id);
        vars.name = b ? IJC.Badges.name(b) : r.id;
      }
      if (r.type === 'shop') {
        vars.name = IJC.t('shop.item.' + r.id);
      }
      const key = 'coin.reason.' + r.type;
      return IJC.i18n.has(key) ? IJC.t(key, vars) : IJC.t('coin.reason.other');
    }
  };

  IJC.Coins = Coins;
})();
