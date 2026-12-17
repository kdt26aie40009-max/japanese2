/** 学習計画：一覧と作成（コインを使った計画達成システム） */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);
  const PERIODS = [3, 7, 30];
  const STATUS_ICON = { active: '▶', achieved: '🎉', claimed: '✓', failed: '…', cancelled: '－' };

  function stageLabel(key) {
    const f = IJC.Content.stageByKey(key);
    return f ? `${IJC.t('levels.levelN', { n: f.level.order })} ${IJC.ui.plain(f.stage.title)}` : key;
  }

  function targetsText(T) {
    const out = [];
    if (T.questions) out.push(t('plans.tq', { n: T.questions }));
    if (T.stage) out.push(t('plans.ts', { name: stageLabel(T.stage) }));
    if (T.badge) out.push(t('plans.tb', { name: IJC.Badges.name(IJC.Badges.get(T.badge)) }));
    return out;
  }

  function rewardText(pv) {
    return pv.reward.random ? t('plans.rewardRandom', { min: pv.reward.min, max: pv.reward.max }) : `🪙 ${pv.reward.value}`;
  }

  IJC.screens.plans = {
    nav: 'record',
    title: () => t('plans.title'),

    render(root) {
      const ui = IJC.ui;
      const Plans = IJC.Plans;

      /** 過去の計画の結果（状態と受取額・返却額）を目立つ枠で表示する。金額は保存済みの p.paid をそのまま使う */
      function resultBox(p) {
        const claimed = p.status === 'claimed';
        const color = claimed ? 'var(--ok)' : 'var(--line)';
        const background = claimed ? 'var(--ok-soft)' : 'var(--surface-2)';
        const amount = t(claimed ? 'plans.paid' : 'plans.refunded', { n: p.paid });
        return `
            <div class="plan-result row" style="gap:8px;margin:8px 0;padding:10px 12px;border-radius:12px;border:1px solid ${color};border-left-width:5px;background:${background}">
              <strong style="font-size:1.05rem;overflow-wrap:anywhere">${claimed ? '🪙' : '↩'} ${ui.esc(amount)}</strong>
            </div>`;
      }

      function planCard(p) {
        const pr = Plans.progress(p);
        const finished = ['claimed', 'failed', 'cancelled'].includes(p.status);
        const ui2 = ui;
        const canClaim = Plans.canClaim(p);
        const items = pr.items.map((x) => {
          const label = x.kind === 'questions' ? t('plans.tq', { n: x.goal }) + `（${x.now} / ${x.goal}）`
            : x.kind === 'stage' ? t('plans.ts', { name: stageLabel(x.ref) })
              : t('plans.tb', { name: IJC.Badges.name(IJC.Badges.get(x.ref)) });
          return `<li>${x.done ? '✅' : '⬜'} ${ui2.esc(label)}</li>`;
        }).join('');
        const statusChip = {
          active: `<span class="chip chip-now">▶ ${ui.esc(t('plans.st.active'))}</span>`,
          achieved: `<span class="chip chip-ok">🎉 ${ui.esc(t('plans.st.achieved'))}</span>`,
          claimed: `<span class="chip chip-ok">✓ ${ui.esc(t('plans.st.claimed'))}</span>`,
          failed: `<span class="chip chip-lock">${ui.esc(t('plans.st.failed'))}</span>`,
          cancelled: `<span class="chip chip-lock">${ui.esc(t('plans.st.cancelled'))}</span>`
        }[p.status];
        return `
          <div class="card plan-card status-${p.status}">
            <div class="row gap-2">
              <strong>${STATUS_ICON[p.status] || ''} ${ui.esc(t('plans.period', { s: ui.formatDate(p.start), e: ui.formatDate(p.end) }))}</strong>
              ${statusChip}
            </div>
            ${p.targets.memo ? `<p class="plan-memo">📝 ${ui.esc(p.targets.memo)}</p>` : ''}
            <ul class="plan-targets">${items}</ul>
            ${p.status === 'active' ? ui.bar(pr.ratio) : ''}
            <p class="small muted">
              ${ui.esc(t('plans.betLine', { n: p.bet }))}
              ${finished ? '' : '・' + ui.esc(p.bet > 0 ? t('plans.rewardLine', { n: p.reward }) : t('plans.rewardRandom', { min: IJC.Coins.RULES.planZeroMin, max: IJC.Coins.RULES.planZeroMax }))}
              ・${ui.esc(t('plans.rewardDateLine', { d: ui.formatDate(p.rewardDate) }))}
            </p>
            ${finished ? resultBox(p) : ''}
            <div class="row">
              ${canClaim ? `<button type="button" class="btn btn-primary" data-claim="${p.id}">🎁 ${ui.esc(t('plans.claim'))}</button>` : ''}
              ${p.status === 'achieved' && !canClaim ? `<span class="small muted">${ui.esc(t('plans.waitClaim', { d: ui.formatDate(p.rewardDate) }))}</span>` : ''}
              ${p.status === 'active' ? `<button type="button" class="btn btn-secondary btn-small" data-cancel="${p.id}">${ui.esc(t('plans.cancel'))}</button>` : ''}
              ${['claimed', 'failed', 'cancelled'].includes(p.status) ? `<button type="button" class="btn btn-secondary btn-small" data-remove="${p.id}">${ui.esc(t('common.delete'))}</button>` : ''}
            </div>
          </div>`;
      }

      function draw() {
        Plans.evaluate();
        const all = Plans.list();
        const now = all.filter((p) => p.status === 'active' || p.status === 'achieved');
        const past = all.filter((p) => !(p.status === 'active' || p.status === 'achieved'));
        root.innerHTML = `
          ${ui.head(t('plans.title'), '#/goals')}
          <div class="card stack">
            <p>${ui.esc(t('plans.lead'))}</p>
            <div class="row">
              <span class="coin-big">🪙 ${IJC.Coins.earned()}</span>
              <span class="small muted grow">${ui.esc(t('plans.coinNote'))}</span>
            </div>
            ${Plans.active().length < Plans.MAX_ACTIVE
              ? `<a class="btn btn-primary btn-block" href="#/plans/new">＋ ${ui.esc(t('plans.new'))}</a>`
              : `<p class="small muted">${ui.esc(t('plans.err.max', { n: Plans.MAX_ACTIVE }))}</p>`}
          </div>
          <div class="section">
            <h2>${ui.esc(t('plans.now'))}</h2>
            ${now.length ? `<div class="stack">${now.map(planCard).join('')}</div>` : `<div class="card empty">${ui.esc(t('plans.none'))}</div>`}
          </div>
          ${past.length ? `<div class="section"><h2>${ui.esc(t('plans.past'))}</h2><div class="stack">${past.map(planCard).join('')}</div></div>` : ''}
          <details class="card section rules">
            <summary><strong>${ui.esc(t('plans.rulesTitle'))}</strong></summary>
            <ul class="small">
              <li>${ui.esc(t('plans.rule1', { n: IJC.Coins.RULES.betMax }))}</li>
              <li>${ui.esc(t('plans.rule2'))}</li>
              <li>${ui.esc(t('plans.rule3', { pct: Math.round(IJC.Coins.RULES.failReturn * 100) }))}</li>
              <li>${ui.esc(t('plans.rule4', { min: IJC.Coins.RULES.planZeroMin, max: IJC.Coins.RULES.planZeroMax }))}</li>
              <li>${ui.esc(t('plans.rule5', { max: IJC.Coins.RULES.planRewardMax }))}</li>
            </ul>
          </details>`;

        root.querySelectorAll('[data-claim]').forEach((b) => b.addEventListener('click', () => {
          const n = Plans.claim(b.dataset.claim);
          if (!n) return;
          ui.toast('🎁 ' + t('plans.claimed', { n }), 3000);
          IJC.Progress.checkBadges();
          draw();
        }));
        root.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', () => {
          const p = Plans.list().find((x) => x.id === b.dataset.cancel);
          if (!window.confirm(t('plans.cancelConfirm', { n: Plans.refund(p.bet) }))) return;
          if (!Plans.cancel(p.id)) return;
          draw();
        }));
        root.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => {
          if (!Plans.remove(b.dataset.remove)) return;
          draw();
        }));
      }
      draw();
    }
  };

  IJC.screens.planNew = {
    nav: 'record',
    title: () => t('plans.new'),

    render(root) {
      const ui = IJC.ui;
      const Plans = IJC.Plans;
      const P = IJC.Progress;
      const st = IJC.Store.state;
      const input = { days: 7, questions: 50, stage: '', badge: '', memo: '', bet: 0, rewardDate: '' };

      if (Plans.active().length >= Plans.MAX_ACTIVE) {
        root.innerHTML = `${ui.head(t('plans.new'), '#/plans')}<div class="card empty">${ui.esc(t('plans.err.max', { n: Plans.MAX_ACTIVE }))}</div>`;
        return;
      }

      const stages = IJC.Content.stages.filter(({ stage }) => !P.isCleared(stage.key));
      const badges = IJC.data.badges.filter((b) => !st.badges[b.id] && b.rule.type !== 'plansCompleted');
      const maxBet = Plans.maxBet();

      root.innerHTML = `
        ${ui.head(t('plans.new'), '#/plans')}
        <form class="card stack plan-form" data-form novalidate>
          <fieldset>
            <legend>📆 ${ui.esc(t('plans.f.period'))}</legend>
            <div class="row gap-2">
              ${PERIODS.map((d) => `<button type="button" class="tab" data-days="${d}">${ui.esc(t('plans.days.' + d))}</button>`).join('')}
              <label class="inline-field">${ui.esc(t('plans.f.custom'))}
                <input type="number" name="days" min="1" max="${Plans.MAX_DAYS}" value="${input.days}" inputmode="numeric"> ${ui.esc(t('common.days'))}</label>
            </div>
          </fieldset>

          <label class="field">✏️ ${ui.esc(t('plans.f.questions'))}
            <input type="number" name="questions" min="0" step="5" value="${input.questions}" inputmode="numeric">
            <span class="small muted">${ui.esc(t('plans.f.questionsHint'))}</span>
          </label>

          <label class="field">📶 ${ui.esc(t('plans.f.stage'))}
            <select name="stage">
              <option value="">${ui.esc(t('plans.f.noneOpt'))}</option>
              ${IJC.data.levels.map((l) => {
                const ss = stages.filter((x) => x.level.id === l.id);
                return ss.length ? `<optgroup label="${ui.esc(t('levels.levelN', { n: l.order }) + ' ' + ui.plain(l.title))}">
                  ${ss.map(({ stage }) => `<option value="${stage.key}">${ui.esc(ui.plain(stage.title))}</option>`).join('')}</optgroup>` : '';
              }).join('')}
            </select>
          </label>

          <label class="field">🏅 ${ui.esc(t('plans.f.badge'))}
            <select name="badge">
              <option value="">${ui.esc(t('plans.f.noneOpt'))}</option>
              ${badges.map((b) => `<option value="${b.id}">${b.icon} ${ui.esc(IJC.Badges.name(b))}（${ui.esc(IJC.Badges.desc(b))}）</option>`).join('')}
            </select>
          </label>

          <label class="field">📝 ${ui.esc(t('plans.f.memo'))}
            <input type="text" name="memo" maxlength="100" placeholder="${ui.esc(t('plans.f.memoPh'))}">
          </label>

          <label class="field">🎁 ${ui.esc(t('plans.f.rewardDate'))}
            <input type="date" name="rewardDate">
            <span class="small muted">${ui.esc(t('plans.f.rewardDateHint'))}</span>
          </label>

          <label class="field">🪙 ${ui.esc(t('plans.f.bet'))}
            <span class="row gap-2">
              <input type="range" name="betRange" min="0" max="${maxBet}" step="1" value="0" ${maxBet ? '' : 'disabled'} class="grow">
              <input type="number" name="bet" min="0" max="${maxBet}" value="0" inputmode="numeric" style="width:90px" ${maxBet ? '' : 'disabled'}>
            </span>
            <span class="small muted">${ui.esc(t('plans.f.betHint', { e: IJC.Coins.earned(), max: maxBet, cap: IJC.Coins.RULES.betMax }))}</span>
          </label>

          <div class="plan-preview" data-preview aria-live="polite"></div>
          <p class="fb fb-ng" data-error hidden></p>
          <button type="submit" class="btn btn-primary btn-block">${ui.esc(t('plans.start'))}</button>
        </form>`;

      const f = root.querySelector('[data-form]');
      let rewardTouched = false;
      f.rewardDate.addEventListener('change', () => { rewardTouched = true; });

      function read() {
        input.days = Math.floor(Number(f.days.value) || 0);
        input.questions = Math.max(0, Math.floor(Number(f.questions.value) || 0));
        input.stage = f.stage.value;
        input.badge = f.badge.value;
        input.memo = f.memo.value.trim();
        input.bet = Math.max(0, Math.floor(Number(f.bet.value) || 0));
        input.rewardDate = f.rewardDate.value;
      }

      function update() {
        read();
        root.querySelectorAll('[data-days]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.days) === input.days)));
        const days = Math.max(1, Math.min(Plans.MAX_DAYS, input.days || 1));
        const end = Plans.addDays(ui.today(), days - 1);
        f.rewardDate.min = end;
        // 受け取り日を自分で選んでいなければ、計画の最後の日に合わせる
        if (!rewardTouched || !f.rewardDate.value || f.rewardDate.value < end) {
          f.rewardDate.value = end;
          input.rewardDate = end;
        }
        const pv = Plans.preview(Object.assign({}, input, { days }));
        const targets = targetsText(input);
        const err = Plans.validate(input);
        const after = IJC.Coins.earned() - pv.bet;
        root.querySelector('[data-preview]').innerHTML = `
          <h3>🔎 ${ui.esc(t('plans.pv.title'))}</h3>
          <dl class="pv">
            <dt>${ui.esc(t('plans.pv.period'))}</dt><dd>${ui.esc(t('plans.period', { s: ui.formatDate(pv.start), e: ui.formatDate(pv.end) }))}</dd>
            <dt>${ui.esc(t('plans.pv.targets'))}</dt><dd>${targets.length ? targets.map((x) => ui.esc(x)).join('<br>') : '－'}${input.memo ? `<br>📝 ${ui.esc(input.memo)}` : ''}</dd>
            <dt>${ui.esc(t('plans.pv.bet'))}</dt><dd>🪙 ${pv.bet}</dd>
            <dt>${ui.esc(t('plans.pv.success'))}</dt><dd class="plus">${pv.bet > 0
              ? ui.esc(t('plans.pv.successBet', { bet: pv.bet, reward: pv.reward.value, total: pv.bet + pv.reward.value }))
              : ui.esc(t('plans.rewardRandom', { min: pv.reward.min, max: pv.reward.max }))}</dd>
            <dt>${ui.esc(t('plans.pv.fail'))}</dt><dd class="minus">${pv.bet > 0
              ? ui.esc(t('plans.pv.failBet', { n: pv.refund, lost: pv.bet - pv.refund }))
              : ui.esc(t('plans.pv.failZero'))}</dd>
            <dt>${ui.esc(t('plans.pv.delta'))}</dt><dd><strong>${pv.bet > 0
              ? `<span class="plus">+${pv.successDelta}</span> ／ <span class="minus">${pv.failDelta}</span>`
              : `<span class="plus">+${pv.reward.min}〜${pv.reward.max}</span> ／ ±0`}</strong>
              <span class="small muted block">${ui.esc(t('plans.pv.balance', { now: IJC.Coins.earned(), after, win: after + pv.bet + (pv.reward.value || 0), lose: after + pv.refund }))}</span></dd>
            <dt>${ui.esc(t('plans.pv.rewardDay'))}</dt><dd>${ui.esc(ui.formatDate(pv.rewardDate))}</dd>
          </dl>
          ${pv.bet > 0 ? `<p class="small muted">${ui.esc(t('plans.pv.formula', { bet: pv.bet, q: input.questions, d: pv.difficulty, cap: pv.reward.cap }))}</p>` : ''}`;
        const box = root.querySelector('[data-error]');
        if (err) { box.hidden = false; box.textContent = t(err.key, err.vars); } else { box.hidden = true; }
        return err;
      }

      root.querySelectorAll('[data-days]').forEach((b) => b.addEventListener('click', () => {
        f.days.value = b.dataset.days;
        update();
      }));
      f.betRange.addEventListener('input', () => { f.bet.value = f.betRange.value; update(); });
      f.bet.addEventListener('input', () => { f.betRange.value = f.bet.value; update(); });
      f.addEventListener('input', update);
      f.addEventListener('change', update);
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const err = update();
        if (err) return;
        const pv = Plans.preview(input);
        const msg = pv.bet > 0
          ? t('plans.confirmBet', { bet: pv.bet, reward: pv.reward.value, refund: pv.refund })
          : t('plans.confirmZero');
        if (!window.confirm(msg)) return;
        const r = Plans.create(input);
        if (r.reason === 'save') return;
        if (!r.ok) {
          const box = root.querySelector('[data-error]');
          box.hidden = false;
          box.textContent = t(r.error.key, r.error.vars);
          return;
        }
        ui.toast('🗓️ ' + t('plans.created'));
        IJC.Router.go('/plans');
      });
      update();
    }
  };
})();
