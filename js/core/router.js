/**
 * ハッシュ（#/...）を使った画面遷移。
 * 画面は IJC.screens[name] = { nav, title(), render(root, params) } の形で登録する。
 * render() が関数を返した場合は、画面を離れるときに呼ばれる（タイマーの停止など）。
 */
(function () {
  'use strict';

  const routes = [];
  let cleanup = null;

  const Router = {
    add(path, screen, redirect) {
      const keys = [];
      const re = new RegExp('^' + path.replace(/:(\w+)/g, (m, k) => {
        keys.push(k);
        return '([^/]+)';
      }) + '$');
      routes.push({ re, keys, screen, redirect });
    },

    current() {
      return (location.hash || '#/').slice(1) || '/';
    },

    go(path) {
      if (Router.current() === path) Router.render();
      else location.hash = '#' + path;
    },

    refresh() {
      Router.render();
    },

    match(path) {
      for (const r of routes) {
        const m = path.match(r.re);
        if (m) {
          const params = {};
          try {
            r.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
          } catch (error) {
            if (error instanceof URIError) return null;
            throw error;
          }
          const redirect = r.redirect?.(params);
          return redirect ? { redirect } : { screen: r.screen, params };
        }
      }
      return null;
    },

    render() {
      const main = document.getElementById('app');
      if (typeof cleanup === 'function') {
        try { cleanup(); } catch (e) { console.error(e); }
      }
      cleanup = null;
      if (IJC.services.speech) IJC.services.speech.stop();

      let found = Router.match(Router.current());
      if (found?.redirect) {
        history.replaceState(null, '', '#' + found.redirect);
        found = Router.match(found.redirect);
      }
      if (!found || !IJC.screens[found.screen]) found = { screen: 'home', params: {} };
      const screen = IJC.screens[found.screen];

      const root = document.createElement('section');
      root.className = 'screen screen-' + found.screen;
      root.dataset.screen = found.screen;
      main.replaceChildren(root);
      cleanup = screen.render(root, found.params) || null;

      const title = typeof screen.title === 'function' ? screen.title(found.params) : '';
      const page = title ? IJC.ui.plain(title).trim() : '';
      document.title = page && page !== IJC.appName ? page + ' | ' + IJC.appName : IJC.appName;
      Router.updateNav(screen.nav);
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    },

    updateNav(active) {
      Router.active = active;
      document.querySelectorAll('#nav a').forEach((a) => {
        if (a.dataset.nav === active) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    },

    start() {
      window.addEventListener('hashchange', Router.render);
      Router.render();
    }
  };

  IJC.Router = Router;
})();
