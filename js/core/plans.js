/**
 * 学習計画。ユーザーが期間と目標を決め、コインを使って（使わなくても）挑戦する。
 *
 * コインの安全ルール
 * - 計画に使えるのは「学習で獲得したコイン」だけ（購入したコインは使えない）
 * - 使えるコインには上限がある（Coins.RULES.betMax）
 * - 達成できなくても全額は没収しない：使ったコインの半分が戻る（Coins.RULES.failReturn）
 * - 報酬と損失は、計画を作る前に画面で確認できる（preview）
 * - コインを使わない計画は、達成すると 5〜10 コインをランダムにもらえる
 *
 * 報酬の計算（バランス調整はここだけで行う）
 *   基本 = 使うコイン × 目標問題数 × 0.005
 *   難しさ = 1日あたりの問題数で 0.6〜1.5 倍、目標ステージ・目標称号があればそれぞれ +0.2
 *   上限 = 使うコインと同じ枚数（最大 2 倍になる）かつ Coins.RULES.planRewardMax
 */
(function () {
  'use strict';

  const RATE = 0.005;
  const MAX_ACTIVE = 5;
  const MAX_DAYS = 90;
  const S = () => IJC.Store.state;
  const t = (k, v) => IJC.t(k, v);

  function addDays(key, n) {
    const [y, m, d] = key.split('-').map(Number);
    return IJC.ui.dateKey(new Date(y, m - 1, d + n));
  }

  // 日ごとの差分を回答日の計画へ配分。保存に失敗した場合は同じ差分を再試行できる。
  function allocate(updates) {
    const { plans, log, planSeenByDay } = S();
    const today = IJC.ui.today();
    // 新しい計画は配列の先頭。同時刻なら先に作った方を優先する。
    const open = plans.filter(p => p.status === 'active' && p.targets.questions).reverse()
      .sort((a, b) => a.end.localeCompare(b.end) || a.created - b.created);
    const seen = {};
    if (!open.length) return seen;
    for (const p of open) {
      if (typeof p.counted !== 'number') {
        // 日別基準がない旧版だけは従来の進捗を移行する。新旧混在時に
        // 消えた配分は復元不能なので、既に配分した回答を再利用しない。
        const counted = planSeenByDay ? 0 : Math.min(p.targets.questions, Plans.answeredIn(p));
        updates.set(p, { ...p, counted });
      }
    }
    for (const day of Object.keys(log).sort()) {
      if (day > today || !open.some(p => p.start <= day && day <= p.end)) continue;
      seen[day] = log[day].answered || 0;
      if (!planSeenByDay) continue;
      let left = seen[day] - (planSeenByDay[day] || 0);
      for (const p of open) {
        if (left <= 0) break;
        if (day < p.start || day > p.end) continue;
        const next = updates.get(p) || p;
        // 旧版で途中作成した計画には作成前の回答を配分しない。
        const eligible = day === p.start ? seen[day] - (p.baseAnswered || 0) : seen[day];
        const take = Math.min(left, eligible, p.targets.questions - next.counted);
        if (take <= 0) continue;
        updates.set(p, { ...next, counted: next.counted + take });
        left -= take;
      }
    }
    return seen;
  }

  // 計画の状態と入金を一度に保存し、成功後に既存の計画への参照も更新する。
  function savePlans(updates, completed = 0, seen) {
    const draft = IJC.Coins.draft();
    if (seen) draft.planSeenByDay = seen;
    const credits = [];
    draft.plans = S().plans.map(plan => {
      const next = updates.get(plan);
      if (!next) return plan;
      if (next.paid > 0) {
        const reason = { type: next.status === 'claimed' ? 'planReward' : 'planRefund' };
        IJC.Coins.applyAdd(draft, next.paid, reason);
        credits.push({ amount: next.paid, reason });
      }
      return next;
    });
    if (completed) draft.stats = { ...S().stats, plansCompleted: (S().stats.plansCompleted || 0) + completed };
    const previous = S().plans;
    if (!IJC.Store.saveChanges(draft)) return false;
    for (const [plan, next] of updates) Object.assign(plan, next);
    S().plans = previous;
    for (const { amount, reason } of credits) IJC.Coins.notifyAdd(amount, reason);
    return true;
  }

  const Plans = {
    RATE,
    MAX_ACTIVE,
    MAX_DAYS,
    addDays,

    list() {
      return S().plans;
    },

    active() {
      return S().plans.filter((p) => p.status === 'active');
    },

    /** 難しさの倍率 */
    difficulty(input) {
      const days = Math.max(1, input.days || 1);
      const perDay = (input.questions || 0) / days;
      let f = perDay >= 30 ? 1.5 : perDay >= 15 ? 1.2 : perDay >= 5 ? 1.0 : 0.6;
      if (input.stage) f += 0.2;
      if (input.badge) f += 0.2;
      return Math.round(f * 10) / 10;
    },

    /** 報酬（コインを使わないときは { min, max }） */
    reward(input) {
      const bet = Math.floor(input.bet || 0);
      const R = IJC.Coins.RULES;
      if (bet <= 0) return { min: R.planZeroMin, max: R.planZeroMax, random: true };
      const base = bet * (input.questions || 0) * RATE;
      const cap = Math.min(bet, R.planRewardMax);
      const value = Math.max(1, Math.min(cap, Math.round(base * Plans.difficulty(input))));
      return { value, cap, random: false };
    },

    /** 達成できなかったときに戻るコイン */
    refund(bet) {
      return Math.ceil((bet || 0) * IJC.Coins.RULES.failReturn);
    },

    /** 使えるコインの上限 */
    maxBet() {
      return Math.min(IJC.Coins.RULES.betMax, IJC.Coins.earned());
    },

    /** 入力のチェック。問題があれば i18n のキーを返す */
    validate(input) {
      if (Plans.active().length >= MAX_ACTIVE) return { key: 'plans.err.max', vars: { n: MAX_ACTIVE } };
      if (!(input.days >= 1 && input.days <= MAX_DAYS)) return { key: 'plans.err.days', vars: { n: MAX_DAYS } };
      if (!(input.questions > 0) && !input.stage && !input.badge) return { key: 'plans.err.target' };
      if (input.questions > input.days * 200) return { key: 'plans.err.tooMany', vars: { n: input.days * 200 } };
      if (input.stage && IJC.Progress.isCleared(input.stage)) return { key: 'plans.err.stageDone' };
      if (input.badge && S().badges[input.badge]) return { key: 'plans.err.badgeDone' };
      if (input.badge) {
        const b = IJC.data.badges.find(x => x.id === input.badge);
        if (!b || b.rule.type === 'plansCompleted') return { key: 'plans.err.target' };
      }
      if (input.bet < 0 || input.bet > Plans.maxBet()) return { key: 'plans.err.bet', vars: { n: Plans.maxBet() } };
      if (input.bet > 0 && !(input.questions >= 10)) return { key: 'plans.err.betNeedsQuestions' };
      const end = addDays(IJC.ui.today(), input.days - 1);
      if (input.rewardDate && input.rewardDate < end) return { key: 'plans.err.rewardDate' };
      return null;
    },

    /** 計画を作る前の確認用 */
    preview(input) {
      const end = addDays(IJC.ui.today(), Math.max(1, input.days) - 1);
      const reward = Plans.reward(input);
      const refund = Plans.refund(input.bet);
      return {
        start: IJC.ui.today(),
        end,
        rewardDate: input.rewardDate || end,
        bet: input.bet || 0,
        reward,
        refund,
        successDelta: reward.random ? null : reward.value,       // 達成：使ったコイン＋報酬が戻る → 増減は +報酬
        failDelta: -((input.bet || 0) - refund),                 // 未達成：半分戻る
        difficulty: Plans.difficulty(input)
      };
    },

    create(input) {
      const err = Plans.validate(input);
      if (err) return { ok: false, error: err };
      const pv = Plans.preview(input);
      const draft = IJC.Coins.draft();
      if (input.bet > 0 && !IJC.Coins.applySpend(draft, input.bet, { type: 'planBet' }, true)) {
        return { ok: false, error: { key: 'plans.err.bet', vars: { n: Plans.maxBet() } } };
      }
      const created = Date.now();
      const baseId = 'p' + created.toString(36);
      let id = baseId;
      for (let i = 1; S().plans.some(p => p.id === id); i++) id = baseId + '-' + i;
      const plan = {
        id,
        created,
        start: pv.start,
        end: pv.end,
        days: input.days,
        rewardDate: pv.rewardDate,
        targets: {
          questions: input.questions || 0,
          stage: input.stage || '',
          badge: input.badge || '',
          memo: (input.memo || '').slice(0, 100)
        },
        bet: input.bet || 0,
        reward: pv.reward.random ? 0 : pv.reward.value,
        // 作った日のそれまでの回答は数えない（計画を作った後の学習だけ）
        counted: 0,
        baseAnswered: (S().log[pv.start] || {}).answered || 0,
        status: 'active',
        achievedOn: '',
        paid: 0
      };
      const updates = new Map();
      draft.planSeenByDay = allocate(updates);
      draft.planSeenByDay[pv.start] = plan.baseAnswered;
      const previous = S().plans;
      draft.plans = [plan, ...previous.map(p => updates.get(p) || p)];
      if (!IJC.Store.saveChanges(draft)) return { ok: false, reason: 'save' };
      for (const [p, next] of updates) Object.assign(p, next);
      S().plans = [plan, ...previous];
      return { ok: true, plan };
    },

    /** 期間中に答えた問題数 */
    answeredIn(plan) {
      if (typeof plan.counted === 'number') return plan.counted;
      if (S().planSeenByDay && plan.status === 'active') return 0;
      const today = IJC.ui.today();
      const last = today < plan.end ? today : plan.end;
      let n = 0;
      Object.keys(S().log).forEach((k) => {
        if (k >= plan.start && k <= last) n += S().log[k].answered || 0;
      });
      return Math.max(0, n - (plan.baseAnswered || 0));
    },

    /** 目標ごとの達成状況 */
    progress(plan) {
      const T = plan.targets;
      const items = [];
      if (T.questions) {
        const n = Plans.answeredIn(plan);
        items.push({ kind: 'questions', done: n >= T.questions, now: Math.min(n, T.questions), goal: T.questions });
      }
      if (T.stage) items.push({ kind: 'stage', done: IJC.Progress.isCleared(T.stage), ref: T.stage });
      if (T.badge) items.push({ kind: 'badge', done: !!S().badges[T.badge], ref: T.badge });
      const ratio = items.length ? items.reduce((s, x) => s + (x.done ? 1 : x.goal ? x.now / x.goal : 0), 0) / items.length : 0;
      return { items, done: items.length > 0 && items.every((x) => x.done), ratio };
    },

    /** 状態を進める（学習のたびと起動時に呼ぶ）。新しく達成した計画を返す */
    evaluate() {
      if (IJC.Store.deferWhileOpening(Plans.evaluate)) return [];
      const today = IJC.ui.today();
      const achieved = [];
      const updates = new Map();
      const seen = allocate(updates);
      S().plans.forEach((p) => {
        if (p.status !== 'active') return;
        const next = updates.get(p) || p;
        if (Plans.progress(next).done) {
          updates.set(p, { ...next, status: 'achieved', achievedOn: today > p.end ? p.end : today });
          achieved.push(p);
        } else if (today > p.end) {
          updates.set(p, { ...next, status: 'failed', paid: Plans.refund(p.bet) });
        }
      });
      // ec79dfa で counted だけがある記録にも初回に日別基準を保存する。
      const initialize = !S().planSeenByDay && S().plans.some(p => p.status === 'active' && p.targets.questions);
      if ((updates.size || initialize) && !savePlans(updates, achieved.length, seen)) return [];
      if (achieved.length) {
        IJC.ui.toast('🗓️ ' + t('plans.achievedToast'), 3200);
      }
      return achieved;
    },

    canClaim(plan) {
      return plan.status === 'achieved' && IJC.ui.today() >= plan.rewardDate;
    },

    /** 報酬を受け取る */
    claim(id) {
      const p = S().plans.find((x) => x.id === id);
      if (!p || !Plans.canClaim(p)) return 0;
      const R = IJC.Coins.RULES;
      const reward = p.bet > 0 ? p.reward : R.planZeroMin + Math.floor(Math.random() * (R.planZeroMax - R.planZeroMin + 1));
      const next = { ...p, status: 'claimed', paid: p.bet + reward, reward };
      return savePlans(new Map([[p, next]])) ? next.paid : 0;
    },

    /** 計画をやめる（使ったコインは未達成と同じく半分戻る） */
    cancel(id) {
      const p = S().plans.find((x) => x.id === id);
      if (!p || p.status !== 'active') return false;
      const updates = new Map();
      const seen = allocate(updates);
      updates.set(p, { ...(updates.get(p) || p), status: 'cancelled', paid: Plans.refund(p.bet) });
      return savePlans(updates, 0, seen);
    },

    /** 終わった計画を一覧から消す */
    remove(id) {
      const i = S().plans.findIndex((x) => x.id === id);
      if (i < 0 || ['active', 'achieved'].includes(S().plans[i].status)) return false;
      return IJC.Store.saveChanges({ plans: S().plans.filter((_, index) => index !== i) });
    }
  };

  IJC.Plans = Plans;
})();
