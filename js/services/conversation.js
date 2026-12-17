/**
 * 会話練習。いまは data/conversations.js の決まった会話（シナリオ）で練習する。
 * 将来 AI と自由に話す機能は IJC.services.ai の chat() を使って追加する。
 * 3D 街歩きを追加するときも、場面（コンビニ・駅など）ごとにこのシナリオを再利用できる。
 */
(function () {
  'use strict';

  const conversation = {
    list() {
      return IJC.data.conversations || [];
    },

    get(id) {
      return conversation.list().find((c) => c.id === id) || null;
    },

    /** 場面（3D 街歩きの場所 ID など）からシナリオを探す */
    byPlace(place) {
      return conversation.list().filter((c) => c.place === place);
    }
  };

  IJC.services.conversation = conversation;
})();
