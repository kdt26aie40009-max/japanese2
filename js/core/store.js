/**
 * 学習データの保存（localStorage）。
 * 端末内だけに保存するのでオフラインでも動く。
 * 将来サーバー保存にする場合は、このファイルの load/save を差し替える。
 */
(function () {
  'use strict';

  // テスト（tests/smoke.html）では別のキーを使い、本当の学習記録を消さない
  const KEY = window.IJC_STORAGE_KEY || 'ijc-save-v1';

  const VERSION = 2;
  const TEXT_SIZES = ['standard', 'large', 'xlarge'];

  function defaults() {
    return {
      version: VERSION,
      settings: {
        textSize: 'standard',
        lang: '',           // 表示言語（'' = まだ選んでいない → 最初に言語選択画面を出す）
        furigana: true,     // ふりがなを表示
        meaning: true,      // 意味（翻訳）を表示
        speechRate: 0.9,    // 読み上げの速さ
        dailyGoal: 10,      // 1日の目標（問題数）
        reminder: true,     // 学習リマインダー
        unlockAll: false    // すべてのステージを開く
      },
      stages: {},           // { 'L1-s1': { cleared, best, attempts, practiced } }
      questions: {},        // { questionId: { correct, wrong, last: 'ok'|'ng', ts } }
      words: [],            // 単語帳
      favorites: { culture: [] },
      log: {},              // { 'YYYY-MM-DD': { answered, correct, stages, perfect, review, talk, game, goalDone, challenge } }
      points: 0,
      badges: {},           // { badgeId: 'YYYY-MM-DD' }
      history: [],          // 新しい順
      // コイン：学習で獲得した分と、購入した分（将来の課金）を分けて持つ
      coins: { earned: 0, purchased: 0 },
      demoGiftClaimed: false,
      coinLog: [],          // 新しい順 { ts, date, amount, kind: 'earned'|'purchased', reason }
      plans: [],            // 学習計画（js/core/plans.js）
      shop: {
        owned: [],          // 持っているアイテムの ID
        equipped: {}        // { background, icon, theme, card, badge }
      },
      profile: { title: '' }, // 表示する称号（'badge:<id>' または 'item:<id>'）
      stats: {
        perfect: 0,
        wordsReviewed: 0,
        cultureRead: [],
        talkCompleted: 0,
        lastNotified: '',
        gameBest: 0,
        plansCompleted: 0,
        dailyGoals: 0,
        challenges: 0
      }
    };
  }

  /** 古い保存データを新しい形にする */
  function migrate(s) {
    if ((s.version || 1) < 2) {
      // ver.1 で獲得したバッジにも、称号 1 個 = 10 コインを付ける
      const n = Object.keys(s.badges || {}).length;
      if (n) {
        s.coins.earned += n * 10;
        s.coinLog.unshift({ ts: Date.now(), date: '', amount: n * 10, kind: 'earned', reason: 'migrate' });
      }
      // ver.1 の利用者は日本語で使っていた
      if (!s.settings.lang) s.settings.lang = 'ja';
    }
    s.version = VERSION;
    return s;
  }

  function isPlainObject(v) {
    return v && typeof v === 'object' && !Array.isArray(v);
  }

  /** 保存データに足りない項目を既定値で補う（バージョンアップ対策） */
  function merge(def, saved) {
    if (!isPlainObject(saved)) return def;
    const out = Object.assign({}, saved);
    Object.keys(def).forEach((k) => {
      if (!(k in saved)) out[k] = def[k];
      else if (isPlainObject(def[k]) && Object.keys(def[k]).length) out[k] = merge(def[k], saved[k]);
    });
    return out;
  }

  let state = defaults();
  let savedRaw = null;
  let readable = false;
  let access = 'initial';
  let pendingSave = false;
  const afterOpen = new Set();

  function finishOpen() {
    const jobs = Array.from(afterOpen);
    afterOpen.clear();
    for (const job of jobs) queueMicrotask(job);
  }
  let waitingDialog;
  let lockFailure = 'unsupported';

  // 保存データには含めず、呼び出し元の真偽値の契約を維持する。
  const messages = {
    save: ['学習記録を保存できません。', 'Changes not saved.', '学习记录未保存。', '저장하지 못했습니다.', 'Chưa lưu thay đổi.', 'परिवर्तन सुरक्षित भएन।', 'Perubahan belum tersimpan.'],
    unlock: ['観光地を開放できません。', 'Unlock failed.', '解锁失败。', '잠금 해제 실패.', 'Không thể mở khóa.', 'खोल्न सकिएन।', 'Gagal membuka lokasi.'],
    reset: ['リセットできません。', 'Reset failed.', '重置失败。', '초기화 실패.', 'Không thể đặt lại.', 'रिसेट भएन।', 'Gagal mengatur ulang.'],
    unreadable: ['保存データを読み込めません。上書きを停止しました。再読み込みしてください。', 'Cannot read data. Writes blocked. Reload.', '无法读取数据。已停止写入。请刷新。', '기록을 읽을 수 없어 저장을 중지했습니다. 새로고침하세요.', 'Không đọc được dữ liệu. Đã chặn ghi. Hãy tải lại.', 'डेटा पढ्न सकिएन। लेख्न रोकिएको छ। पुनः लोड गर्नुहोस्।', 'Data tidak terbaca. Penulisan diblokir. Muat ulang.'],
    conflict: ['別の画面で記録が更新されました。未保存の変更は失われます。再読み込みしてください。', 'Record changed elsewhere. Reload to use it. Unsaved changes will be lost.', '记录已更新，请重新加载。未保存的更改将丢失。', '기록이 바뀌었습니다. 새로고침하면 저장하지 않은 변경이 사라집니다.', 'Dữ liệu đã đổi. Tải lại sẽ mất thay đổi chưa lưu.', 'रेकर्ड फेरियो। पुनः लोड गर्दा सुरक्षित नभएका परिवर्तन हराउँछन्।', 'Data berubah. Muat ulang. Perubahan yang belum disimpan akan hilang.'],
    retry: ['空き容量と保存の許可を確認し、再試行してください。', 'Check storage space and permissions, then retry.', '请检查存储空间和权限后重试。', '저장 공간과 권한을 확인하고 다시 시도하세요.', 'Kiểm tra dung lượng và quyền lưu rồi thử lại.', 'ठाउँ र अनुमति जाँचेर फेरि प्रयास गर्नुहोस्।', 'Periksa ruang dan izin penyimpanan lalu coba lagi.'],
    busy: ['書き込み権を取得できていません。他のタブを閉じて再試行してください。', 'No write access yet. Close other tabs and retry.', '暂无写入权限。请关闭其他标签页后重试。', '다른 탭을 닫고 다시 시도하세요.', 'Đóng các thẻ khác rồi thử lại.', 'अन्य ट्याब बन्द गरी फेरि प्रयास गर्नुहोस्।', 'Tutup tab lain dan coba lagi.'],
    unsupported: ['Web Locks を利用できる環境で再試行してください。', 'Retry in a browser context with Web Locks.', '请在支持 Web Locks 的环境中重试。', 'Web Locks 지원 환경에서 다시 시도하세요.', 'Thử lại ở môi trường hỗ trợ Web Locks.', 'Web Locks भएको वातावरणमा फेरि प्रयास गर्नुहोस्।', 'Coba lagi dengan dukungan Web Locks.'],
    lock: ['書き込み権の取得に失敗しました。再読み込みしてください。', 'Write lock failed. Reload the page.', '获取写入锁失败，请重新加载。', '쓰기 잠금 실패. 새로고침하세요.', 'Không khóa được dữ liệu. Hãy tải lại.', 'लक भएन। पुनः लोड गर्नुहोस्।', 'Gagal mengunci data. Muat ulang.']
  };

  function refuse(operation, reason) {
    const lang = state?.settings?.lang || 'ja';
    const i = ['ja', 'en', 'zh', 'ko', 'vi', 'ne', 'id'].indexOf(lang);
    const my = {
      save: 'အပြောင်းအလဲများ မသိမ်းနိုင်ပါ။', unlock: 'ဖွင့်မရပါ။', reset: 'ပြန်လည်သတ်မှတ်မရပါ။',
      unreadable: 'ဒေတာမဖတ်နိုင်၍ သိမ်းခြင်း ရပ်ထားသည်။ ပြန်ဖွင့်ပါ။',
      conflict: 'အခြားနေရာမှ မှတ်တမ်းပြောင်းထားသည်။ ပြန်ဖွင့်ပါ။ မသိမ်းရသေးသည်များ ပျောက်မည်။',
      retry: 'နေရာလွတ်နှင့် သိမ်းခွင့် စစ်ပြီး ပြန်ကြိုးစားပါ။',
      busy: 'ရေးခွင့် မရသေးပါ။ အခြားတဘ်များ ပိတ်ပြီး ထပ်ကြိုးစားပါ။',
      unsupported: 'Web Locks သုံးနိုင်သော ဘရောက်ဇာတွင် ထပ်ကြိုးစားပါ။',
      lock: 'ရေးခွင့်မရပါ။ စာမျက်နှာ ပြန်ဖွင့်ပါ။'
    };
    const message = key => lang === 'my' && my[key] || messages[key][i] || messages[key][1];
    IJC.ui?.toast?.(message(operation) + ' ' + message(reason), 8000);
    return false;
  }

  // Missing fields are valid for older records. Never silently replace a damaged container.
  function validate(value, template) {
    if (!isPlainObject(value)) throw new Error('Invalid record');
    for (const [key, field] of Object.entries(template)) {
      if (!Object.hasOwn(value, key)) continue;
      const item = value[key];
      if (Array.isArray(field)) {
        if (!Array.isArray(item)) throw new Error('Invalid list');
      } else if (isPlainObject(field)) validate(item, field);
      else if (typeof field === 'number' && !Number.isFinite(item)) throw new Error('Invalid number');
    }
  }

  // 旧版では省略可。破損した日別基準を空として扱うと過去の回答を再配分する。
  function validPlanHistory(record) {
    if (!Object.hasOwn(record, 'planSeenByDay')) return true;
    const days = record.planSeenByDay;
    if (!isPlainObject(days)) return false;
    for (const [day, count] of Object.entries(days)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isSafeInteger(count) || count < 0) return false;
      const date = new Date(day + 'T00:00:00Z');
      if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== day) return false;
    }
    return true;
  }

  function read() {
    readable = false;
    try {
      savedRaw = localStorage.getItem(KEY);
      const next = defaults();
      if (savedRaw !== null) {
        const saved = JSON.parse(savedRaw);
        validate(saved, next);
        if (saved.version > VERSION) throw new Error('Unsupported version');
        state = migrate(merge(next, saved));
        if (!TEXT_SIZES.includes(state.settings.textSize)) state.settings.textSize = 'standard';
        // 表示できる既存記録は残し、破損時は readable を false のままにする。
        if (!validPlanHistory(saved)) throw new Error('Invalid plan history');
      } else state = next;
      readable = true;
    } catch (e) {
      console.warn('[store] load failed', e.name);
      refuse('save', 'unreadable');
    }
    return state;
  }

  function waitForWriter() {
    const message = {
      ja: '別のタブで学習記録を使用中です。そのタブを閉じると、ここで続けられます。',
      my: 'အခြားတဘ်က သင်ယူမှုမှတ်တမ်းကို သုံးနေသည်။ ဤနေရာတွင် ဆက်ရန် ထိုတဘ်ကို ပိတ်ပါ။',
      en: 'Another tab is using your learning record. Close that tab to continue here.',
      zh: '另一个标签页正在使用学习记录。关闭该标签页后可在此继续。',
      ko: '다른 탭에서 학습 기록을 사용 중입니다. 해당 탭을 닫으면 여기서 계속할 수 있습니다.',
      vi: 'Một thẻ khác đang dùng hồ sơ học tập. Hãy đóng thẻ đó để tiếp tục tại đây.',
      ne: 'अर्को ट्याबले सिकाइ अभिलेख प्रयोग गरिरहेको छ। यहाँ जारी राख्न त्यो ट्याब बन्द गर्नुहोस्।',
      id: 'Tab lain sedang menggunakan catatan belajar. Tutup tab itu untuk melanjutkan di sini.'
    };
    waitingDialog = document.createElement('dialog');
    waitingDialog.textContent = message[state.settings.lang] || message.en;
    waitingDialog.addEventListener('cancel', (e) => e.preventDefault());
    document.body.append(waitingDialog);
    waitingDialog.showModal();
  }

  async function acquireWriter() {
    let locks;
    try { locks = navigator.locks; } catch { lockFailure = 'lock'; }
    if (typeof locks?.request !== 'function') {
      access = 'uncoordinated';
      return;
    }
    access = 'opening';
    const name = KEY + ':writer';
    const lifetime = () => new Promise((release) => {
      window.addEventListener('pagehide', () => {
        access = 'closed';
        release();
      }, { once: true });
    });
    try {
      await locks.request(name, { ifAvailable: true }, (lock) => {
        if (!lock) return;
        access = 'writer';
        if (localStorage.getItem(KEY) !== savedRaw) {
          if (pendingSave) refuse('save', 'conflict');
          read();
          IJC.applySettings?.();
          IJC.Router?.render();
        } else if (pendingSave) {
          Store.save();
        }
        pendingSave = false;
        finishOpen();
        return lifetime();
      });
      if (access === 'closed') return;
      if (pendingSave) refuse('save', 'busy');
      pendingSave = false;
      access = 'waiting';
      waitForWriter();
      await locks.request(name, () => {
        access = 'writer';
        read();
        waitingDialog.close();
        waitingDialog.remove();
        finishOpen();
        IJC.applySettings?.();
        IJC.Router?.render();
        return lifetime();
      });
    } catch (e) {
      console.warn('[store] writer lock failed', e);
      waitingDialog?.remove();
      lockFailure = 'lock';
      access = 'uncoordinated';
      finishOpen();
      if (pendingSave) {
        pendingSave = false;
        refuse('save', 'lock');
      }
    }
  }

  // BFCache から戻るページも、保存を再読込してから書き込み権を取得する。
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload();
  });

  function persist(next, operation, changes) {
    // Temporary developer session. Keep the same in-memory update semantics.
    if (IJC.tempDev) {
      if (changes) Object.assign(state, changes);
      else state = next;
      return true;
    }
    if (!readable) return refuse(operation, 'unreadable');
    if (!validPlanHistory(next)) return refuse(operation, 'unreadable');
    if (access === 'uncoordinated') {
      if (operation === 'unlock') return refuse(operation, lockFailure);
    } else if (access !== 'writer') return refuse(operation, 'busy');
    try {
      if (localStorage.getItem(KEY) !== savedRaw) return refuse(operation, 'conflict');
      const raw = JSON.stringify(next);
      localStorage.setItem(KEY, raw);
      savedRaw = raw;
    } catch (e) {
      console.warn('[store] save failed', e);
      return refuse(operation, 'retry');
    }
    if (changes) Object.assign(state, changes);
    else state = next;
    return true;
  }

  const Store = {
    load() {
      read();
      if (access === 'initial') void acquireWriter();
      return state;
    },

    get state() {
      return state;
    },

    setTextSize(value) {
      if (!TEXT_SIZES.includes(value)) return false;
      return Store.saveChanges({ settings: { ...state.settings, textSize: value } });
    },

    // 起動時の自動評価は書き込み権の確定後に最新の記録で行う。
    deferWhileOpening(job) {
      if (access !== 'opening' && access !== 'waiting') return false;
      afterOpen.add(job);
      return true;
    },

    // 呼び出し元は変更する各項目のコピーだけを渡す。通常保存の保留には含めない。
    saveChanges(changes) {
      return persist({ ...state, ...changes }, 'save', changes);
    },

    save() {
      if (!readable) return refuse('save', 'unreadable');
      if (access === 'opening') {
        pendingSave = true;
        return false;
      }
      return persist(state, 'save');
    },

    /** 書き込み権のあるタブだけが開放を確定できる。 */
    commit(next) {
      return persist(next, 'unlock');
    },

    update(fn) {
      fn(state);
      Store.save();
    },

    reset() {
      return persist(defaults(), 'reset');
    },

    /** 日付ごとの学習記録（なければ作る） */
    day(key) {
      if (!state.log[key]) state.log[key] = { answered: 0, correct: 0, stages: 0 };
      return state.log[key];
    },

    /** 日付ごとの記録の数値を増やす（perfect / review / talk など） */
    bump(name, n) {
      const d = Store.day(IJC.ui.today());
      d[name] = (d[name] || 0) + (n === undefined ? 1 : n);
      return d[name];
    }
  };

  IJC.Store = Store;
})();
