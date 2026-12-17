/**
 * 学習の進み具合：ステージの解放、回答の記録、ポイント、バッジ、連続日数など。
 * バッジとポイントは「学習の達成」だけで増える（投稿数などは使わない）。
 */
(function () {
  'use strict';

  const PASS_RATE = 0.8;          // 確認テストの合格ライン
  const POINT_CORRECT = 10;       // 正解 1 問
  const POINT_STAGE = 50;         // ステージ初クリア
  const HISTORY_MAX = 200;

  const S = () => IJC.Store.state;
  const C = () => IJC.Content;
  const ui = () => IJC.ui;

  // 達成フラグだけが残って報酬を再試行できなくなるのを防ぐ。
  function saveReward(key, marker, counter, amount, type) {
    const { log, stats } = S();
    const draft = IJC.Coins.draft();
    draft.log = { ...log, [key]: { ...log[key], ...marker } };
    draft.stats = { ...stats, [counter]: (stats[counter] || 0) + 1 };
    const reason = { type };
    IJC.Coins.applyAdd(draft, amount, reason);
    if (IJC.Store.saveChanges(draft)) IJC.Coins.notifyAdd(amount, reason);
  }

  function dayDraft() {
    const key = ui().today();
    const day = { answered: 0, correct: 0, stages: 0, ...S().log[key] };
    return { day, log: { ...S().log, [key]: day } };
  }

  function historyWith(entry) {
    return [{ ts: Date.now(), date: ui().today(), ...entry }, ...S().history].slice(0, HISTORY_MAX);
  }

  const Progress = {
    PASS_RATE,

    stageState(key) {
      return S().stages[key] || { cleared: false, best: 0, attempts: 0, practiced: false };
    },

    isCleared(key) {
      return !!(S().stages[key] && S().stages[key].cleared);
    },

    /**
     * 前のステージをクリアすると次が開く（設定ですべて開くこともできる）。
     */
    isUnlocked(key) {
      if (S().settings.unlockAll) return true;
      const i = C().stageIndex(key);
      if (i <= 0) return i === 0;
      return Progress.isCleared(C().stages[i - 1].stage.key);
    },

    levelStatus(level) {
      const stages = level.stages || [];
      const cleared = stages.filter((s) => Progress.isCleared(s.key)).length;
      return {
        total: stages.length,
        cleared,
        done: stages.length > 0 && cleared === stages.length,
        unlocked: stages.length > 0 && Progress.isUnlocked(stages[0].key)
      };
    },

    /** 次に学ぶステージ（すべて終わったら null） */
    nextStage() {
      return C().stages.find((s) => Progress.isUnlocked(s.stage.key) && !Progress.isCleared(s.stage.key)) || null;
    },

    currentLevel() {
      const n = Progress.nextStage();
      if (n) return n.level;
      const levels = IJC.data.levels;
      return levels[levels.length - 1] || null;
    },

    clearedCount() {
      return C().stages.filter((s) => Progress.isCleared(s.stage.key)).length;
    },

    /** 問題への回答を記録 */
    recordAnswer(q, ok) {
      const draft = {};
      if (q && q.id) {
        const qs = { correct: 0, wrong: 0, ...S().questions[q.id] };
        if (ok) qs.correct++; else qs.wrong++;
        qs.last = ok ? 'ok' : 'ng';
        qs.ts = Date.now();
        draft.questions = { ...S().questions, [q.id]: qs };
      }
      return Progress.recordPlain(ok, draft);
    },

    recordPlain(ok, draft = {}) {
      const { day, log } = dayDraft();
      day.answered++;
      if (ok) day.correct++;
      if (!IJC.Store.saveChanges({ ...draft, log, points: S().points + (ok ? POINT_CORRECT : 0) })) return false;
      Progress.afterActivity();
      return true;
    },

    recordGame(score) {
      const { day, log } = dayDraft();
      const stats = { ...S().stats, gameBest: Math.max(S().stats.gameBest || 0, score) };
      day.game = Math.max(day.game || 0, score);
      if (!IJC.Store.saveChanges({ stats, log })) return [];
      return Progress.afterActivity();
    },

    /** 学習のあとにまとめて確認する：毎日の目標・今日のチャレンジ・学習計画・称号 */
    afterActivity() {
      Progress.checkDailyGoal();
      Progress.checkChallenge();
      IJC.Plans.evaluate();
      const earned = Progress.checkBadges();
      if (earned.length) IJC.Plans.evaluate();   // 称号が目標の計画
      return earned;
    },

    /** 毎日の目標を達成したら 1〜3 コイン（1 日 1 回） */
    checkDailyGoal() {
      const st = S();
      const key = ui().today();
      const d = st.log[key];
      const goal = st.settings.dailyGoal;
      if (!d || d.goalDone || (d.answered || 0) < goal) return;
      const coins = IJC.Coins.RULES.dailyGoal[goal] || 1;
      saveReward(key, { goalDone: true }, 'dailyGoals', coins, 'dailyGoal');
    },

    /** 今日のチャレンジ（日付で決まる） */
    todayChallenge(key = ui().today()) {
      const list = IJC.data.challenges || [];
      if (!list.length) return null;
      let h = 0;
      for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      const def = list[h % list.length];
      const d = S().log[key] || {};
      return { def, now: Math.min(d[def.metric] || 0, def.value), done: d.challenge === def.id };
    },

    checkChallenge() {
      const key = ui().today();
      const c = Progress.todayChallenge(key);
      if (!c || c.done || c.now < c.def.value) return;
      saveReward(key, { challenge: c.def.id }, 'challenges', c.def.reward, 'challenge');
    },

    /** 確認テストの結果を記録 */
    finishStage(levelId, stageId, correct, total) {
      const found = C().stage(levelId, stageId);
      if (!found) return null;
      const key = found.stage.key;
      const st = S();
      const prev = st.stages[key] || { cleared: false, best: 0, attempts: 0, practiced: false };
      const pct = total ? Math.round((correct / total) * 100) : 0;
      const passed = total > 0 && correct / total >= PASS_RATE;
      const newlyCleared = passed && !prev.cleared;

      const stage = Object.assign({}, prev, {
        cleared: prev.cleared || passed,
        best: Math.max(prev.best || 0, pct),
        attempts: (prev.attempts || 0) + 1
      });
      const { day, log } = dayDraft();
      const stats = { ...st.stats };
      if (newlyCleared) day.stages++;
      if (total > 0 && correct === total) {
        stats.perfect++;
        day.perfect = (day.perfect || 0) + 1;
      }
      const history = historyWith({
        type: 'stage',
        title: `${ui().plain(found.level.title)}：${ui().plain(found.stage.title)}`,
        correct,
        total
      });

      if (!IJC.Store.saveChanges({
        stages: { ...st.stages, [key]: stage }, stats, log, history,
        points: st.points + (newlyCleared ? POINT_STAGE : 0)
      })) return { passed, newlyCleared: false, pct, next: null, newBadges: [], saved: false };

      const i = C().stageIndex(key);
      const next = C().stages[i + 1] || null;
      const nextUnlocked = next && Progress.isUnlocked(next.stage.key) ? next : null;
      const newBadges = Progress.afterActivity();

      return { passed, newlyCleared, pct, next: nextUnlocked, newBadges };
    },

    markPracticed(key) {
      const st = S();
      const prev = st.stages[key] || { cleared: false, best: 0, attempts: 0, practiced: false };
      return IJC.Store.saveChanges({ stages: { ...st.stages, [key]: { ...prev, practiced: true } } });
    },

    addHistory(entry) {
      return IJC.Store.saveChanges({ history: historyWith(entry) });
    },

    addStat(name, value) {
      const st = { ...S().stats };
      const draft = { stats: st };
      if (Array.isArray(st[name])) {
        if (!st[name].includes(value)) st[name] = [...st[name], value];
      } else {
        st[name] = (st[name] || 0) + (value || 1);
      }
      // 今日のチャレンジ用に、その日の回数も数える
      const dayName = { talkCompleted: 'talk', wordsReviewed: 'words' }[name];
      if (dayName) {
        const { day: d, log } = dayDraft();
        draft.log = log;
        d[dayName] = (d[dayName] || 0) + (value || 1);
      }
      if (!IJC.Store.saveChanges(draft)) return [];
      return Progress.afterActivity();
    },

    /** 復習で正解した数（今日のチャレンジ用） */
    recordReview(ok) {
      if (!ok) return;
      const { day: d, log } = dayDraft();
      d.review = (d.review || 0) + 1;
      if (IJC.Store.saveChanges({ log })) Progress.checkChallenge();
    },

    /** 連続学習日数（今日まだなら昨日から数える） */
    streak() {
      const log = S().log;
      const d = new Date();
      const studied = (date) => {
        const e = log[ui().dateKey(date)];
        return e && e.answered > 0;
      };
      if (!studied(d)) d.setDate(d.getDate() - 1);
      let n = 0;
      while (studied(d)) {
        n++;
        d.setDate(d.getDate() - 1);
      }
      return n;
    },

    totals() {
      let answered = 0;
      let correct = 0;
      Object.values(S().log).forEach((e) => {
        answered += e.answered || 0;
        correct += e.correct || 0;
      });
      return { answered, correct };
    },

    accuracy() {
      const { answered, correct } = Progress.totals();
      return answered ? Math.round((correct / answered) * 100) : 0;
    },

    todayLog() {
      return S().log[ui().today()] || { answered: 0, correct: 0, stages: 0 };
    },

    /** 復習が必要な問題（最後にまちがえた問題） */
    reviewList() {
      return Object.keys(S().questions)
        .filter((id) => S().questions[id].last === 'ng' && C().questions[id])
        .map((id) => C().questions[id]);
    },

    /** 正解した問題（復習に使う） */
    masteredList() {
      return Object.keys(S().questions)
        .filter((id) => S().questions[id].last === 'ok' && C().questions[id])
        .map((id) => C().questions[id]);
    },

    /** 解放済みステージの問題 */
    unlockedQuestions() {
      const out = [];
      C().stages.forEach(({ stage }) => {
        if (!Progress.isUnlocked(stage.key)) return;
        (stage.practice || []).concat(stage.test || []).forEach((q) => out.push(q));
      });
      return out;
    },

    /** ランク（ポイントで決まる） */
    title() {
      const titles = IJC.data.titles.slice().sort((a, b) => b.min - a.min);
      const p = S().points;
      return titles.find((x) => p >= x.min) || titles[titles.length - 1] || null;
    },

    metrics() {
      const st = S();
      const totals = Progress.totals();
      return {
        stagesCleared: Progress.clearedCount(),
        streak: Progress.streak(),
        studyDays: Object.values(st.log).filter((e) => e.answered > 0).length,
        answeredTotal: totals.answered,
        correctTotal: totals.correct,
        accuracy: totals.answered ? (totals.correct / totals.answered) * 100 : 0,
        perfect: st.stats.perfect || 0,
        wordsAdded: st.words.length,
        wordsReviewed: st.stats.wordsReviewed || 0,
        cultureRead: (st.stats.cultureRead || []).length,
        talkCompleted: st.stats.talkCompleted || 0,
        gameBest: st.stats.gameBest || 0,
        dailyGoals: st.stats.dailyGoals || 0,
        plansCompleted: st.stats.plansCompleted || 0,
        challenges: st.stats.challenges || 0
      };
    },

    badgeEarned(badge, m) {
      const r = badge.rule || {};
      if (r.type === 'levelCleared') {
        const level = C().level(r.level);
        return !!level && Progress.levelStatus(level).done;
      }
      if (r.type === 'accuracy') return m.answeredTotal >= r.min && m.accuracy >= r.value;
      return (m[r.type] || 0) >= (r.value || 1);
    },

    /** 新しく条件を満たした称号を付与し、通知する（1 個 = 10 コイン） */
    checkBadges() {
      const st = S();
      const m = Progress.metrics();
      const earned = [];
      const badges = { ...st.badges };
      IJC.data.badges.forEach((b) => {
        if (badges[b.id]) return;
        if (Progress.badgeEarned(b, m)) {
          badges[b.id] = ui().today();
          earned.push(b);
        }
      });
      if (earned.length) {
        const per = IJC.Coins.RULES.badge;
        const draft = { ...IJC.Coins.draft(), badges };
        earned.forEach((b) => IJC.Coins.applyAdd(draft, per, { type: 'badge', id: b.id }));
        if (!IJC.Store.saveChanges(draft)) return [];
        if (earned.length <= 3) {
          earned.forEach((b) => ui().toast(`${b.icon} ${IJC.t('badge.got')}：${IJC.Badges.name(b)}（🪙+${per}）`, 3200));
        } else {
          ui().toast(`🏅 ${IJC.t('badge.gotMany', { n: earned.length })}（🪙+${per * earned.length}）`, 3600);
        }
      }
      return earned;
    }
  };

  IJC.Progress = Progress;
})();
