/**
 * 学習リマインダー（通知機能）。
 * - ホーム画面に「今日の目標まであと◯問」を表示する
 * - ブラウザの通知が許可されていれば、アプリを開いたときに 1 日 1 回お知らせする
 * 決まった時刻に届くプッシュ通知はサーバーが必要なので、今後の拡張とする。
 */
(function () {
  'use strict';

  const reminder = {
    supported: 'Notification' in window,

    permission() {
      return reminder.supported ? Notification.permission : 'unsupported';
    },

    async requestPermission() {
      if (!reminder.supported) return 'unsupported';
      try {
        return await Notification.requestPermission();
      } catch (e) {
        return 'denied';
      }
    },

    /** 目標まであと何問か（達成済みなら 0） */
    remaining() {
      const goal = IJC.Store.state.settings.dailyGoal;
      const done = IJC.Progress.todayLog().answered;
      return Math.max(0, goal - done);
    },

    /** 起動時に呼ぶ：条件を満たせば 1 日 1 回だけ通知 */
    checkOnStart() {
      const st = IJC.Store.state;
      if (!st.settings.reminder || reminder.permission() !== 'granted') return;
      const today = IJC.ui.today();
      if (st.stats.lastNotified === today) return;
      const left = reminder.remaining();
      if (left <= 0) return;
      try {
        new Notification("It's Japanese culture", {
          body: IJC.t('reminder.body', { n: left }),
          icon: 'icons/icon.svg'
        });
        st.stats.lastNotified = today;
        IJC.Store.save();
      } catch (e) {
        // 一部のブラウザ（スマホなど）はページから直接通知できない
        console.warn('[reminder]', e);
      }
    }
  };

  IJC.services.reminder = reminder;
})();
