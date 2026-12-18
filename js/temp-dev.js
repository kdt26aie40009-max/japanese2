// Remove this script and its cache entry to disable temporary sessions.
(() => {
  'use strict';
  let count = 0;
  let first = 0;
  const reset = () => { count = 0; };
  window.addEventListener('blur', reset);
  window.addEventListener('hashchange', reset);
  window.addEventListener('keydown', event => {
    const path = IJC.Router.current();
    // Only the START language confirmation sets titleFlow to false.
    if (IJC.titleFlow !== false || path === '/title' || path === '/language' ||
        event.key !== 'Control' || event.altKey || event.shiftKey || event.metaKey) {
      return reset();
    }
    if (event.repeat) return;
    if (!count || event.timeStamp - first > 900) {
      first = event.timeStamp;
      count = 0;
    }
    if (++count < 3) return;
    reset();

    if (!IJC.tempDev) {
      IJC.tempDev = true;
      IJC.Progress.isUnlocked = key => IJC.Content.stageIndex(key) >= 0;
      IJC.Tourism.isUnlocked = id => !!IJC.Tourism.stage(id);
    }
    IJC.Store.state.coins.earned += 5000;
    // Avoid restarting an active exercise or 3D walk.
    if (/^\/(?:levels|level\/[^/]+|tour|guide(?:\/[^/]+)?|shop|me|goals)?$/.test(path)) {
      IJC.Router.refresh();
    }
    IJC.ui.toast('DEV · 🪙 +5,000 · ' + IJC.Coins.balance());
  });
})();
