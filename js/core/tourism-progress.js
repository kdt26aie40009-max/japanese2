/**
 * 3D 日本観光：ステージの開放とスタンプ・ミッションの進み具合。
 *
 * - ステージはコインで開放する。料金は観光地ごとに PRICES で決める（下のコメント参照）。
 *   使えるのは学習で獲得したコインだけ（購入コインは使わない）
 * - 料金が決まっていない観光地は開放できない（勝手な金額を使わない。安全側）。0 は無料
 * - 一度開放したステージはずっと遊べる。二重に押しても 1 回しか払わない
 * - スタンプ（立ち寄り地点）とミッションはコインを増やさない（報酬はユーザー判断待ち）
 * - 位置情報（GPS）は使わない。進み具合は端末内（Store）にだけ保存する
 * 教材（地点・解説・会話・クイズ・ミッション）は data/tourism.js（Claude 2）の spots を使う。
 * ステージは教材の spots から作る（観光地が増えると一覧にも出る。data/tourism.js の形は変えない）。
 */
(function () {
  'use strict';

  const S = () => IJC.Store.state;

  /**
   * 観光地ごとの開放の料金（コイン）。spots[].id → 枚数。
   * - 書いていない観光地は「料金未定」：一覧には出るが開放できない（料金が決まったらここに足す）
   * - 0 は無料（コインを使わずに開放する）
   * 開放済みの地点は保存された記録を優先し、再入場には課金しない。
   */
  const PRICES = {
    'fushimi-inari': 1000,
    asakusa: 1500,
    'nara-park': 2000,
    'himeji-castle': 2500,
    dotonbori: 3000,
    'mt-fuji': 3500,
    // アニメの聖地（data/tourism-seichi.js）
    'kamakura-koko-mae': 4000,
    'suga-jinja': 4000,
    'toyosato-school': 4000,
    'shimokitazawa': 4000,
    'chichibu-bridge': 4000
  };

  /** 料金：決まっていれば 0 以上の整数、未定なら null */
  function priceOf(id) {
    if (!Object.prototype.hasOwnProperty.call(PRICES, id)) return null;
    const n = PRICES[id];
    return Number.isInteger(n) && n >= 0 ? n : null;
  }

  /**
   * ステージ一覧：data/tourism.js の spots の順番。{ id, category, spot, price }（spot は spots[].id、price は未定なら null）。
   * 教材が読み込まれていなければ空。立ち寄り地点のない観光地は出さない。
   */
  function allStages() {
    const spots = (IJC.data.tourism && Array.isArray(IJC.data.tourism.spots)) ? IJC.data.tourism.spots : [];
    return spots
      .filter((sp) => sp && sp.id && Array.isArray(sp.checkpoints) && sp.checkpoints.length)
      .map((sp) => ({ id: sp.id, category: sp.category || 'famous', spot: sp.id, price: priceOf(sp.id) }));
  }

  /** 保存場所（古い保存データにはないので、使うときに作る） */
  function data() {
    const st = S();
    if (!st.tourism || typeof st.tourism !== 'object') st.tourism = {};
    const t = st.tourism;
    if (!t.unlocked) t.unlocked = {};   // { stageId: 'YYYY-MM-DD' }
    if (!t.stamps) t.stamps = {};       // { stageId: { checkpointId: 'YYYY-MM-DD' } }
    if (!t.missions) t.missions = {};   // { stageId: { missionId: 'YYYY-MM-DD' } }
    if (!t.cleared) t.cleared = {};     // { stageId: 'YYYY-MM-DD' }
    return t;
  }

  const Tourism = {
    PRICES,

    /** 料金が決まっているか（0＝無料も「決まっている」） */
    hasPrice(stageId) {
      return priceOf(stageId) !== null;
    },

    stages(category) {
      const all = allStages();
      return category ? all.filter((s) => s.category === category) : all;
    },

    stage(id) {
      return allStages().find((s) => s.id === id) || null;
    },

    /** 教材（data/tourism.js）。まだ読み込まれていなければ null */
    spot(stageId) {
      const st = Tourism.stage(stageId);
      const all = (IJC.data.tourism && IJC.data.tourism.spots) || [];
      return (st && all.find((x) => x.id === st.spot)) || null;
    },

    /** 3D の「軽量表示」を使うか（利用者の設定） */
    lowPower() {
      return !!data().lowPower;
    },

    setLowPower(v) {
      data().lowPower = !!v;
      IJC.Store.save();
    },

    /** 3D の街の人の数（全ステージ共通）：'many'（多い・初めの値）・'few'（少ない）・'none'（なし）。店の人・話せる人・鹿・しばこしは減らない */
    people() {
      const v = data().people;
      return v === 'few' || v === 'none' ? v : 'many';
    },

    setPeople(v) {
      data().people = v === 'few' || v === 'none' ? v : 'many';
      IJC.Store.save();
    },

    /** 3D の空（全ステージ共通）：'auto'（おまかせ＝地点ごとの空・初めの値）・'clear'・'cloudy'・'sunset'・'night' */
    sky() {
      const v = data().sky;
      return ['clear', 'cloudy', 'sunset', 'night'].includes(v) ? v : 'auto';
    },

    setSky(v) {
      data().sky = ['clear', 'cloudy', 'sunset', 'night'].includes(v) ? v : 'auto';
      IJC.Store.save();
    },

    isUnlocked(stageId) {
      return !!S().tourism?.unlocked?.[stageId];
    },

    /** 開放に必要なあと何枚か（0 なら足りている）。料金未定・不明な観光地は null */
    shortfall(stageId) {
      const st = Tourism.stage(stageId);
      if (!st || st.price === null) return null;
      return Math.max(0, st.price - IJC.Coins.earned());
    },

    /**
     * 開放する。{ ok, reason: 'unknown' | 'price' | 'coins' | 'already' | 'free' | 'save' }
     * 料金未定（price）は開放しない。すでに開放済みなら料金が未定でも開放のまま（保存データを消さない）
     */
    unlock(stageId) {
      const st = Tourism.stage(stageId);
      if (!st) return { ok: false, reason: 'unknown' };
      if (Tourism.isUnlocked(stageId)) return { ok: true, reason: 'already' };
      if (st.price === null) return { ok: false, reason: 'price' };
      const current = S();
      const next = {
        ...current,
        coins: { ...current.coins },
        coinLog: [...current.coinLog],
        tourism: {
          ...current.tourism,
          unlocked: { ...current.tourism?.unlocked, [stageId]: IJC.ui.today() }
        }
      };
      if (!IJC.Coins.applySpend(next, st.price, { type: 'tourism', id: stageId }, true)) {
        return { ok: false, reason: 'coins' };
      }
      if (!IJC.Store.commit(next)) return { ok: false, reason: 'save' };
      return st.price === 0 ? { ok: true, reason: 'free' } : { ok: true };
    },

    hasStamp(stageId, checkpointId) {
      return !!S().tourism?.stamps?.[stageId]?.[checkpointId];
    },

    /** 立ち寄り地点のスタンプを押す。新しく押したら true */
    stamp(stageId, checkpointId) {
      if (!Tourism.isUnlocked(stageId) || Tourism.hasStamp(stageId, checkpointId)) return false;
      const spot = Tourism.spot(stageId);
      if (!spot || !spot.checkpoints.some((c) => c.id === checkpointId)) return false;
      const d = S().tourism;
      const stage = { ...d.stamps?.[stageId], [checkpointId]: IJC.ui.today() };
      return IJC.Store.saveChanges({ tourism: { ...d, stamps: { ...d.stamps, [stageId]: stage } } });
    },

    isMissionDone(stageId, missionId) {
      return !!S().tourism?.missions?.[stageId]?.[missionId];
    },

    /** ミッションを達成にする。新しく達成したら true */
    completeMission(stageId, missionId) {
      if (!Tourism.isUnlocked(stageId) || Tourism.isMissionDone(stageId, missionId)) return false;
      const spot = Tourism.spot(stageId);
      if (!spot || !spot.missions.some((m) => m.id === missionId)) return false;
      const d = S().tourism;
      const date = IJC.ui.today();
      const stage = { ...d.missions?.[stageId], [missionId]: date };
      const tourism = { ...d, missions: { ...d.missions, [stageId]: stage } };
      if (!d.cleared?.[stageId] && spot.missions.every((m) => stage[m.id])) {
        tourism.cleared = { ...d.cleared, [stageId]: date };
      }
      return IJC.Store.saveChanges({ tourism });
    },

    /** 立ち寄り地点に結び付いたミッション */
    missionsAt(stageId, checkpointId) {
      const spot = Tourism.spot(stageId);
      return spot ? spot.missions.filter((m) => m.checkpoint === checkpointId).sort((a, b) => a.order - b.order) : [];
    },

    progress(stageId) {
      const spot = Tourism.spot(stageId);
      if (!spot) return { stamps: 0, stampTotal: 0, missions: 0, missionTotal: 0, done: false, cleared: '' };
      const stamps = spot.checkpoints.filter((c) => Tourism.hasStamp(stageId, c.id)).length;
      const missions = spot.missions.filter((m) => Tourism.isMissionDone(stageId, m.id)).length;
      return {
        stamps,
        stampTotal: spot.checkpoints.length,
        missions,
        missionTotal: spot.missions.length,
        done: missions === spot.missions.length && spot.missions.length > 0,
        cleared: data().cleared[stageId] || ''
      };
    }
  };

  IJC.Tourism = Tourism;
})();
