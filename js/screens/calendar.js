/** 9. 学習カレンダー画面 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.calendar = {
    nav: 'record',
    title: () => t('calendar.title'),

    render(root) {
      const ui = IJC.ui;
      const log = IJC.Store.state.log;
      const now = new Date();
      let year = now.getFullYear();
      let month = now.getMonth(); // 0-11
      let selected = ui.today();

      function draw() {
        const first = new Date(year, month, 1);
        const days = new Date(year, month + 1, 0).getDate();
        const lead = first.getDay();
        const today = ui.today();
        let studiedDays = 0;
        let monthAnswered = 0;

        const cells = [];
        for (let i = 0; i < lead; i++) cells.push('<span class="cal-day empty-cell" aria-hidden="true"></span>');
        for (let d = 1; d <= days; d++) {
          const key = ui.dateKey(new Date(year, month, d));
          const e = log[key];
          const studied = e && e.answered > 0;
          if (studied) { studiedDays++; monthAnswered += e.answered; }
          const label = `${t('common.date', { y: year, m: month + 1, d })}${studied ? ' ' + t('calendar.studiedN', { n: e.answered }) : ''}`;
          cells.push(`<button type="button" class="cal-day ${studied ? 'studied' : ''} ${key === today ? 'today' : ''}" data-day="${key}" aria-pressed="${key === selected}" aria-label="${ui.esc(label)}">
            <span>${d}</span>${studied ? '<span class="mark" aria-hidden="true">✓</span>' : ''}</button>`);
        }

        const sel = log[selected];
        root.innerHTML = `
          ${ui.head(t('calendar.title'), '#/goals')}
          <div class="card">
            <div class="cal-head">
              <button type="button" class="icon-btn" data-move="-1" aria-label="${ui.esc(t('calendar.prev'))}">‹</button>
              <h2>${ui.esc(t('calendar.month', { y: year, m: month + 1 }))}</h2>
              <button type="button" class="icon-btn" data-move="1" aria-label="${ui.esc(t('calendar.next'))}">›</button>
            </div>
            <div class="cal">
              ${t('calendar.dow').split(',').map((d) => `<span class="cal-dow">${ui.esc(d)}</span>`).join('')}
              ${cells.join('')}
            </div>
            <div class="legend">
              <span>✓ ${ui.esc(t('calendar.legendStudied'))}</span>
              <span>□ ${ui.esc(t('calendar.legendToday'))}</span>
            </div>
          </div>
          <div class="grid-2 section">
            <div class="card">
              <h2>📅 ${ui.esc(ui.formatDate(selected))}</h2>
              ${sel && sel.answered ? `
                <p>${ui.esc(t('calendar.dayAnswered', { n: sel.answered, c: sel.correct }))}</p>
                ${sel.stages ? `<p>${ui.esc(t('calendar.dayStages', { n: sel.stages }))}</p>` : ''}
                <ul class="history small">${IJC.Store.state.history.filter((h) => h.date === selected).slice(0, 8).map((h) => `<li>${ui.esc(h.title)}<span class="spacer"></span>${h.correct}/${h.total}</li>`).join('')}</ul>`
                : `<p class="muted">${ui.esc(t('calendar.noStudy'))}</p>`}
            </div>
            <div class="card">
              <h2>📊 ${ui.esc(t('calendar.summary'))}</h2>
              <p>${ui.esc(t('calendar.monthDays', { n: studiedDays }))}</p>
              <p>${ui.esc(t('calendar.monthAnswered', { n: monthAnswered }))}</p>
              <p>🔥 ${ui.esc(t('home.streak'))}：${IJC.Progress.streak()} ${ui.esc(t('common.days'))}</p>
            </div>
          </div>`;

        root.querySelectorAll('[data-move]').forEach((b) => b.addEventListener('click', () => {
          month += Number(b.dataset.move);
          if (month < 0) { month = 11; year--; }
          if (month > 11) { month = 0; year++; }
          draw();
        }));
        root.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => {
          selected = b.dataset.day;
          draw();
        }));
      }
      draw();
    }
  };
})();
