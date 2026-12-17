/**
 * 会話トピック画面（一覧・トピック詳細・会話練習）。
 * データ：data/topics.js（IJC.data.topics）。
 *
 * - 質問はすべて任意。「答えた」「パスする」のどちらでも次へ進める。
 * - 学習者の答えの内容は入力させず、保存もしない（声に出して練習する形式）。
 * - 学習記録・コインは変更しない（報酬の扱いは未決定のため）。
 *
 * 画面は既存の規約どおり IJC.screens に登録するだけで、URL は登録しない。
 *   URL 契約（js/app.js の ROUTES に Codex が追加する）：
 *     ['/topics', 'topics'], ['/topics/:id', 'topicDetail'], ['/topics/:id/talk', 'topicTalk']
 *
 * 統合メモ：
 * - 画面の文言は i18n/*.js を編集せずに動くよう、ここで 7 言語分を登録する。
 *   共有の i18n 表に同じキーがすでにある場合はそちらを優先する（上書きしない）。
 * - index.html と tests/smoke.html に data/topics.js と このファイルの <script> を追加し、
 *   学習メニュー（js/screens/learn.js）から #/topics への導線を作るのは統合側（Codex）の作業。
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  // ---------- 画面の文言（7 言語） ----------
  const STRINGS = {
    ja: {
      'topics.title': '会話トピック',
      'topics.lead': '話題を選んで、日本語で話す練習をしましょう。',
      'topics.safety': '質問にはすべて答えなくてもかまいません。名前・住所・学校・連絡先など、あなたがだれかわかることは話さないでください。',
      'topics.empty': '会話トピックはまだありません。',
      'topics.filter': 'レベルで絞り込む',
      'topics.difficulty': '難しさ {n} / 3',
      'topics.questions': '質問 {n}',
      'topics.about': 'このトピックについて',
      'topics.care': '話すときの注意',
      'topics.vocab': '使う言葉の目安',
      'topics.start': '会話をはじめる',
      'topics.partner': '相手',
      'topics.howto': '質問を読んで、声に出して答えてみましょう。答えの内容は記録されません。',
      'topics.yourTurn': 'あなたの番です',
      'topics.showExample': '答えの例を見る',
      'topics.hideExample': '答えの例をかくす',
      'topics.example': '答えの例',
      'topics.skipHelp': '答えたくないときの言い方',
      'topics.answered': '答えた',
      'topics.pass': 'パスする',
      'topics.statusAnswered': '答えた',
      'topics.statusPassed': 'パス',
      'topics.done': '会話が終わりました！',
      'topics.summary': '答えた質問：{a}　パスした質問：{p}',
      'topics.passOk': 'パスしても大丈夫です。話したいことだけ話しましょう。',
      'topics.list': 'トピック一覧',
      'topics.source': '出典：{source}（確認日：{date}）',
      'topics.sourceOriginal': 'このアプリのオリジナル教材'
    },
    en: {
      'topics.title': 'Conversation topics',
      'topics.lead': 'Choose a topic and practice speaking Japanese.',
      'topics.safety': "You never have to answer any question. Please don't share anything that could identify you, such as your name, address, school or contact details.",
      'topics.empty': 'No conversation topics yet.',
      'topics.filter': 'Filter by level',
      'topics.difficulty': 'Difficulty {n} / 3',
      'topics.questions': '{n} questions',
      'topics.about': 'About this topic',
      'topics.care': 'Before you talk',
      'topics.vocab': 'Useful words',
      'topics.start': 'Start conversation',
      'topics.partner': 'Partner',
      'topics.howto': 'Read each question and try answering out loud. Your answers are not recorded.',
      'topics.yourTurn': 'Your turn',
      'topics.showExample': 'Show an example answer',
      'topics.hideExample': 'Hide the example answer',
      'topics.example': 'Example answer',
      'topics.skipHelp': 'How to decline a question',
      'topics.answered': 'I answered',
      'topics.pass': 'Pass',
      'topics.statusAnswered': 'Answered',
      'topics.statusPassed': 'Passed',
      'topics.done': 'Conversation finished!',
      'topics.summary': 'Answered: {a} · Passed: {p}',
      'topics.passOk': "It's fine to pass. Only talk about what you want to.",
      'topics.list': 'All topics',
      'topics.source': 'Source: {source} (checked {date})',
      'topics.sourceOriginal': 'Original material made for this app'
    },
    zh: {
      'topics.title': '会话话题',
      'topics.lead': '选择一个话题，练习用日语说话吧。',
      'topics.safety': '所有问题都可以不回答。请不要说出姓名、住址、学校、联系方式等能识别你身份的信息。',
      'topics.empty': '还没有会话话题。',
      'topics.filter': '按级别筛选',
      'topics.difficulty': '难度 {n} / 3',
      'topics.questions': '{n} 个问题',
      'topics.about': '关于这个话题',
      'topics.care': '说话时的注意事项',
      'topics.vocab': '参考词汇',
      'topics.start': '开始会话',
      'topics.partner': '对方',
      'topics.howto': '阅读问题，试着大声回答吧。回答内容不会被记录。',
      'topics.yourTurn': '轮到你了',
      'topics.showExample': '查看回答示例',
      'topics.hideExample': '隐藏回答示例',
      'topics.example': '回答示例',
      'topics.skipHelp': '不想回答时的说法',
      'topics.answered': '已回答',
      'topics.pass': '跳过',
      'topics.statusAnswered': '已回答',
      'topics.statusPassed': '已跳过',
      'topics.done': '会话结束了！',
      'topics.summary': '已回答：{a} · 已跳过：{p}',
      'topics.passOk': '跳过也没关系。只说你想说的就好。',
      'topics.list': '话题列表',
      'topics.source': '出处：{source}（确认日期：{date}）',
      'topics.sourceOriginal': '本应用的原创教材'
    },
    ko: {
      'topics.title': '대화 주제',
      'topics.lead': '주제를 골라서 일본어로 말하는 연습을 해 봐요.',
      'topics.safety': '모든 질문에 대답하지 않아도 괜찮아요. 이름, 주소, 학교, 연락처 등 누구인지 알 수 있는 정보는 말하지 마세요.',
      'topics.empty': '아직 대화 주제가 없어요.',
      'topics.filter': '레벨별로 보기',
      'topics.difficulty': '난이도 {n} / 3',
      'topics.questions': '질문 {n}개',
      'topics.about': '이 주제에 대해',
      'topics.care': '말할 때 주의할 점',
      'topics.vocab': '참고 어휘',
      'topics.start': '대화 시작하기',
      'topics.partner': '상대',
      'topics.howto': '질문을 읽고 소리 내어 대답해 보세요. 대답 내용은 기록되지 않아요.',
      'topics.yourTurn': '내 차례예요',
      'topics.showExample': '대답 예시 보기',
      'topics.hideExample': '대답 예시 숨기기',
      'topics.example': '대답 예시',
      'topics.skipHelp': '대답하고 싶지 않을 때 쓰는 말',
      'topics.answered': '대답했어요',
      'topics.pass': '패스하기',
      'topics.statusAnswered': '대답함',
      'topics.statusPassed': '패스',
      'topics.done': '대화가 끝났어요!',
      'topics.summary': '대답한 질문: {a} · 패스한 질문: {p}',
      'topics.passOk': '패스해도 괜찮아요. 말하고 싶은 것만 말해요.',
      'topics.list': '주제 목록',
      'topics.source': '출처: {source} (확인일: {date})',
      'topics.sourceOriginal': '이 앱의 오리지널 교재'
    },
    vi: {
      'topics.title': 'Chủ đề hội thoại',
      'topics.lead': 'Hãy chọn một chủ đề và luyện nói tiếng Nhật.',
      'topics.safety': 'Bạn không bắt buộc phải trả lời câu hỏi nào. Đừng chia sẻ thông tin có thể nhận ra bạn như tên, địa chỉ, trường học hay thông tin liên lạc.',
      'topics.empty': 'Chưa có chủ đề hội thoại nào.',
      'topics.filter': 'Lọc theo trình độ',
      'topics.difficulty': 'Độ khó {n} / 3',
      'topics.questions': '{n} câu hỏi',
      'topics.about': 'Về chủ đề này',
      'topics.care': 'Lưu ý khi nói',
      'topics.vocab': 'Từ vựng tham khảo',
      'topics.start': 'Bắt đầu hội thoại',
      'topics.partner': 'Người nói chuyện',
      'topics.howto': 'Hãy đọc câu hỏi và thử trả lời thành tiếng. Câu trả lời của bạn không được ghi lại.',
      'topics.yourTurn': 'Đến lượt bạn',
      'topics.showExample': 'Xem câu trả lời mẫu',
      'topics.hideExample': 'Ẩn câu trả lời mẫu',
      'topics.example': 'Câu trả lời mẫu',
      'topics.skipHelp': 'Cách từ chối khi không muốn trả lời',
      'topics.answered': 'Tôi đã trả lời',
      'topics.pass': 'Bỏ qua',
      'topics.statusAnswered': 'Đã trả lời',
      'topics.statusPassed': 'Đã bỏ qua',
      'topics.done': 'Cuộc hội thoại đã kết thúc!',
      'topics.summary': 'Đã trả lời: {a} · Đã bỏ qua: {p}',
      'topics.passOk': 'Bỏ qua cũng không sao. Chỉ nói những gì bạn muốn nói.',
      'topics.list': 'Danh sách chủ đề',
      'topics.source': 'Nguồn: {source} (ngày kiểm tra: {date})',
      'topics.sourceOriginal': 'Tài liệu gốc do ứng dụng này soạn'
    },
    ne: {
      'topics.title': 'कुराकानीका विषयहरू',
      'topics.lead': 'एउटा विषय छान्नुहोस् र जापानी भाषामा बोल्ने अभ्यास गर्नुहोस्।',
      'topics.safety': 'कुनै पनि प्रश्नको जवाफ दिनु अनिवार्य छैन। तपाईंको नाम, ठेगाना, विद्यालय वा सम्पर्क विवरण जस्ता तपाईंलाई चिनाउन सक्ने कुरा नभन्नुहोस्।',
      'topics.empty': 'अहिलेसम्म कुराकानीका विषयहरू छैनन्।',
      'topics.filter': 'स्तरअनुसार छान्नुहोस्',
      'topics.difficulty': 'कठिनाइ {n} / 3',
      'topics.questions': '{n} प्रश्न',
      'topics.about': 'यो विषयबारे',
      'topics.care': 'बोल्दा ध्यान दिनुपर्ने कुरा',
      'topics.vocab': 'उपयोगी शब्दहरू',
      'topics.start': 'कुराकानी सुरु गर्नुहोस्',
      'topics.partner': 'कुराकानी साथी',
      'topics.howto': 'प्रश्न पढ्नुहोस् र ठूलो स्वरमा जवाफ दिने प्रयास गर्नुहोस्। तपाईंको जवाफ रेकर्ड गरिँदैन।',
      'topics.yourTurn': 'तपाईंको पालो',
      'topics.showExample': 'उदाहरण जवाफ हेर्नुहोस्',
      'topics.hideExample': 'उदाहरण जवाफ लुकाउनुहोस्',
      'topics.example': 'उदाहरण जवाफ',
      'topics.skipHelp': 'जवाफ दिन नचाहँदा भन्ने तरिका',
      'topics.answered': 'मैले जवाफ दिएँ',
      'topics.pass': 'छोड्नुहोस्',
      'topics.statusAnswered': 'जवाफ दिइयो',
      'topics.statusPassed': 'छोडियो',
      'topics.done': 'कुराकानी सकियो!',
      'topics.summary': 'जवाफ दिइएका: {a} · छोडिएका: {p}',
      'topics.passOk': 'छोड्नु ठीकै छ। आफूले भन्न चाहेको कुरा मात्र भन्नुहोस्।',
      'topics.list': 'विषयहरूको सूची',
      'topics.source': 'स्रोत: {source} (जाँच मिति: {date})',
      'topics.sourceOriginal': 'यो एपको आफ्नै मौलिक सामग्री'
    },
    id: {
      'topics.title': 'Topik percakapan',
      'topics.lead': 'Pilih topik dan berlatih berbicara bahasa Jepang.',
      'topics.safety': 'Kamu tidak wajib menjawab pertanyaan apa pun. Jangan bagikan hal yang bisa mengenali dirimu, seperti nama, alamat, sekolah, atau kontak.',
      'topics.empty': 'Belum ada topik percakapan.',
      'topics.filter': 'Saring menurut level',
      'topics.difficulty': 'Tingkat kesulitan {n} / 3',
      'topics.questions': '{n} pertanyaan',
      'topics.about': 'Tentang topik ini',
      'topics.care': 'Hal yang perlu diperhatikan saat berbicara',
      'topics.vocab': 'Kosakata yang berguna',
      'topics.start': 'Mulai percakapan',
      'topics.partner': 'Lawan bicara',
      'topics.howto': 'Baca pertanyaannya dan coba jawab dengan suara keras. Jawabanmu tidak direkam.',
      'topics.yourTurn': 'Giliranmu',
      'topics.showExample': 'Lihat contoh jawaban',
      'topics.hideExample': 'Sembunyikan contoh jawaban',
      'topics.example': 'Contoh jawaban',
      'topics.skipHelp': 'Cara menolak menjawab',
      'topics.answered': 'Sudah dijawab',
      'topics.pass': 'Lewati',
      'topics.statusAnswered': 'Dijawab',
      'topics.statusPassed': 'Dilewati',
      'topics.done': 'Percakapan selesai!',
      'topics.summary': 'Dijawab: {a} · Dilewati: {p}',
      'topics.passOk': 'Tidak apa-apa melewati pertanyaan. Bicarakan hanya yang ingin kamu bicarakan.',
      'topics.list': 'Daftar topik',
      'topics.source': 'Sumber: {source} (diperiksa: {date})',
      'topics.sourceOriginal': 'Materi orisinal aplikasi ini'
    }
  };

  /** 共有の i18n 表にまだないキーだけを登録する（共有側の訳を上書きしない） */
  (function registerStrings() {
    if (!IJC.i18n || typeof IJC.i18n.add !== 'function') return;
    const keys = Object.keys(STRINGS.ja);
    const existing = new Set(keys.filter((k) => IJC.i18n.has(k)));
    Object.keys(STRINGS).forEach((lang) => {
      const add = {};
      Object.keys(STRINGS[lang]).forEach((k) => {
        if (!existing.has(k)) add[k] = STRINGS[lang][k];
      });
      if (Object.keys(add).length) IJC.i18n.add(lang, add);
    });
  })();

  // ---------- 共通 ----------
  function allTopics() {
    return Array.isArray(IJC.data.topics) ? IJC.data.topics : [];
  }

  function findTopic(id) {
    return allTopics().find((x) => x.id === id) || null;
  }

  function href(topic, suffix) {
    return '#/topics/' + encodeURIComponent(topic.id) + (suffix || '');
  }

  /** 日本語の文（ふりがな付き）と、選んだ言語の意味 */
  function jpWithMeaning(jp, meaning) {
    const ui = IJC.ui;
    return `${ui.ruby(jp)}${ui.meaning(meaning) ? `<span class="en block">${ui.esc(ui.meaning(meaning))}</span>` : ''}`;
  }

  /**
   * 安全・配慮の文。日本語（ふりがな付き）に加え、表示言語の訳を必ず出す
   * （「意味を表示」設定をオフにしても隠さない）。
   */
  function careHtml(field) {
    const ui = IJC.ui;
    if (!field) return '';
    const ja = typeof field === 'string' ? field : field.ja;
    const lang = IJC.i18n.lang;
    const local = lang === 'ja' ? '' : IJC.i18n.pickUi(field);
    return `${ja ? `<span class="block">${ui.ruby(ja)}</span>` : ''}${local && local !== ja ? `<span class="small block topic-care-local">${ui.esc(local)}</span>` : ''}`;
  }

  function jlptChip(topic) {
    const ui = IJC.ui;
    return topic.jlpt
      ? `<span class="chip chip-jlpt" title="${ui.esc(t('levels.jlptNote'))}">JLPT ${ui.esc(topic.jlpt)}</span>`
      : '';
  }

  function difficultyChip(topic) {
    const ui = IJC.ui;
    const n = Math.max(1, Math.min(3, Number(topic.difficulty) || 1));
    const label = t('topics.difficulty', { n });
    return `<span class="chip" title="${ui.esc(label)}"><span aria-hidden="true">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span><span class="sr-only">${ui.esc(label)}</span></span>`;
  }

  function countChip(topic) {
    const n = (topic.questions || []).length;
    return `<span class="chip">💬 ${IJC.ui.esc(t('topics.questions', { n }))}</span>`;
  }

  function sourceLine(topic) {
    const ui = IJC.ui;
    const s = topic.source;
    if (!s) return '';
    const name = s.type === 'original' ? t('topics.sourceOriginal') : String(s.type || '');
    return `<p class="small muted">${ui.esc(t('topics.source', { source: name, date: s.checkedAt || '-' }))}</p>`;
  }

  function safetyNotice() {
    return `<div class="notice notice-info" role="note"><span aria-hidden="true">🛡️</span><span>${IJC.ui.esc(t('topics.safety'))}</span></div>`;
  }

  // ---------- 一覧 ----------
  IJC.screens.topics = {
    nav: 'learn',
    title: () => t('topics.title'),

    render(root) {
      const ui = IJC.ui;
      const topics = allTopics();
      const levels = Array.from(new Set(topics.map((x) => x.jlpt).filter(Boolean)))
        .sort((a, b) => String(b).localeCompare(String(a))); // N5 → N4 → …
      let filter = 'all';

      function draw() {
        const items = topics.filter((x) => filter === 'all' || x.jlpt === filter);
        root.innerHTML = `
          ${ui.head(t('topics.title'), '#/learn')}
          <p class="muted">${ui.esc(t('topics.lead'))}</p>
          ${safetyNotice()}
          ${levels.length > 1 ? `
          <div class="tabs section" role="group" aria-label="${ui.esc(t('topics.filter'))}">
            <button type="button" class="tab" data-f="all" aria-pressed="${filter === 'all'}">${ui.esc(t('common.all'))}</button>
            ${levels.map((lv) => `<button type="button" class="tab" data-f="${ui.esc(lv)}" aria-pressed="${filter === lv}">JLPT ${ui.esc(lv)}</button>`).join('')}
          </div>` : ''}
          ${items.length ? `<div class="grid-2 ${levels.length > 1 ? '' : 'section'}">${items.map((x) => `
            <a class="card tile" href="${href(x)}">
              <span class="tile-icon" aria-hidden="true">${ui.esc(x.icon || '💬')}</span>
              <span class="grow">
                <strong>${ui.ruby(x.title)}</strong>
                ${ui.meaning(x.subtitle) ? `<span class="small en block">${ui.esc(ui.meaning(x.subtitle))}</span>` : ''}
                <span class="chips">${jlptChip(x)}${difficultyChip(x)}${countChip(x)}</span>
              </span>
              <span class="tile-arrow" aria-hidden="true">›</span>
            </a>`).join('')}</div>`
          : `<div class="card empty section"><span class="empty-icon" aria-hidden="true">💬</span>${ui.esc(t('topics.empty'))}</div>`}`;
      }

      root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-f]');
        if (!b) return;
        filter = b.dataset.f;
        draw();
        const again = root.querySelector(`[data-f="${CSS.escape(filter)}"]`);
        if (again) again.focus({ preventScroll: true });
      });
      draw();
    }
  };

  // ---------- トピック詳細 ----------
  IJC.screens.topicDetail = {
    nav: 'learn',
    title: (p) => {
      const x = findTopic(p.id);
      return x ? x.title : t('topics.title');
    },

    render(root, params) {
      const ui = IJC.ui;
      const x = findTopic(params.id);
      if (!x) {
        root.innerHTML = `${ui.head(t('topics.title'), '#/topics')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      const desc = x.description || {};
      const vocab = x.vocab || [];
      const hasQuestions = (x.questions || []).length > 0;

      root.innerHTML = `
        ${ui.head(x.title, '#/topics')}
        <div class="chips topic-meta">
          <span class="topic-icon" aria-hidden="true">${ui.esc(x.icon || '💬')}</span>
          ${jlptChip(x)}${difficultyChip(x)}${countChip(x)}
        </div>
        <div class="card">
          <h2>${ui.esc(t('topics.about'))}</h2>
          ${desc.ja ? `<p class="topic-desc">${ui.ruby(desc.ja)}</p>` : ''}
          ${ui.meaningHtml(desc, 'p')}
        </div>
        ${x.care ? `
        <div class="notice section" role="note">
          <span aria-hidden="true">🤝</span>
          <span><strong class="block">${ui.esc(t('topics.care'))}</strong>${careHtml(x.care)}</span>
        </div>` : ''}
        ${vocab.length ? `
        <div class="card section">
          <h2>📝 ${ui.esc(t('topics.vocab'))}</h2>
          <ul class="expr-list">${vocab.map((v) => {
            const plain = ui.plain(v.jp);
            const kana = ui.kana(v.jp);
            return `
            <li>
              <span class="grow"><strong>${ui.ruby(v.jp)}</strong><br>${ui.meaningHtml(v.meaning)}</span>
              ${ui.speakBtn(kana)}
              ${ui.addWordBtn(plain, kana !== plain ? kana : '', ui.meaning(v.meaning))}
            </li>`;
          }).join('')}</ul>
        </div>` : ''}
        <div class="section">
          ${safetyNotice()}
        </div>
        <div class="section">
          ${hasQuestions
            ? `<a class="btn btn-primary btn-block" href="${href(x, '/talk')}" data-act="start">🗣️ ${ui.esc(t('topics.start'))}</a>`
            : `<div class="card empty">${ui.esc(t('topics.empty'))}</div>`}
        </div>
        <div class="section">${sourceLine(x)}</div>`;
    }
  };

  // ---------- 会話練習 ----------
  IJC.screens.topicTalk = {
    nav: 'learn',
    title: (p) => {
      const x = findTopic(p.id);
      return x ? x.title : t('topics.title');
    },

    render(root, params) {
      const ui = IJC.ui;
      const x = findTopic(params.id);
      const qs = x ? (x.questions || []) : [];
      if (!x || !qs.length) {
        root.innerHTML = `${ui.head(t('topics.title'), '#/topics')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      const skip = Array.isArray(x.skip) ? x.skip : [];
      let i = 0;
      let log = [];

      function logHtml() {
        if (!log.length) return '';
        return `<div class="card stack topic-log">${log.map((l) => `
          <div class="bubble">
            <span class="bubble-who">${ui.esc(t('topics.partner'))}</span>
            <span class="text">${ui.ruby(l.q.jp)}</span>
            <span class="chip ${l.status === 'answered' ? 'chip-ok' : 'chip-lock'}">${l.status === 'answered' ? '✓ ' + ui.esc(t('topics.statusAnswered')) : '↷ ' + ui.esc(t('topics.statusPassed'))}</span>
          </div>`).join('')}</div>`;
      }

      function skipHtml() {
        if (!skip.length) return '';
        return `
          <details class="rules section">
            <summary><strong>🙅 ${ui.esc(t('topics.skipHelp'))}</strong></summary>
            <ul class="expr-list">${skip.map((s) => `
              <li>
                <span class="grow"><strong>${ui.ruby(s.jp)}</strong><br>${ui.meaningHtml(s.meaning)}</span>
                ${ui.speakBtn(ui.kana(s.jp))}
              </li>`).join('')}</ul>
          </details>`;
      }

      function draw() {
        const q = qs[i];
        const ex = q.example;
        root.innerHTML = `
          ${ui.head(x.title, href(x))}
          <p class="small muted">${ui.esc(t('topics.howto'))}</p>
          <div class="quiz-top"><span class="quiz-count">${ui.esc(t('quiz.count', { n: i + 1, total: qs.length }))}</span>${ui.bar(i / qs.length, 'bar-primary')}</div>
          ${logHtml()}
          <div class="card quiz-card">
            <div class="bubble" data-q tabindex="-1">
              <span class="bubble-who">${ui.esc(t('topics.partner'))}</span>
              <span class="text">${jpWithMeaning(q.jp, q.meaning)}</span>
              ${ui.speakBtn(ui.kana(q.jp))}
            </div>
            <p class="quiz-q">🗣️ ${ui.esc(t('topics.yourTurn'))}</p>
            ${ex ? `
            <button type="button" class="btn btn-secondary btn-small" data-act="example" aria-expanded="false" aria-controls="topic-example">💡 <span data-ex-label>${ui.esc(t('topics.showExample'))}</span></button>
            <div id="topic-example" class="item-note topic-example" hidden>
              <div class="small muted">${ui.esc(t('topics.example'))}</div>
              <div class="row topic-example-row">
                <span class="grow">${jpWithMeaning(ex.jp, ex.meaning)}</span>
                ${ui.speakBtn(ui.kana(ex.jp))}
              </div>
            </div>` : ''}
            ${skipHtml()}
            <div class="btn-pair section">
              <button type="button" class="btn btn-primary" data-act="answered">✓ ${ui.esc(t('topics.answered'))}</button>
              <button type="button" class="btn btn-secondary" data-act="pass">↷ ${ui.esc(t('topics.pass'))}</button>
            </div>
          </div>`;
      }

      function finish() {
        const a = log.filter((l) => l.status === 'answered').length;
        const p = log.length - a;
        root.innerHTML = `
          ${ui.head(x.title, href(x))}
          <div class="card score" tabindex="-1" data-done>
            <div class="score-num" aria-hidden="true">🎉</div>
            <div class="score-status pass" role="status">${ui.esc(t('topics.done'))}</div>
            <p>${ui.esc(t('topics.summary', { a, p }))}</p>
            <p class="muted">${ui.esc(t('topics.passOk'))}</p>
          </div>
          <div class="section">${logHtml()}</div>
          <div class="section row">
            <button type="button" class="btn btn-secondary" data-act="again">↻ ${ui.esc(t('common.again'))}</button>
            <span class="spacer"></span>
            <a class="btn btn-primary" href="#/topics">${ui.esc(t('topics.list'))} →</a>
          </div>`;
        const box = root.querySelector('[data-done]');
        if (box) box.focus({ preventScroll: true });
        window.scrollTo(0, 0);
      }

      function advance(status) {
        log.push({ q: qs[i], status });
        i++;
        if (i < qs.length) {
          draw();
          const qEl = root.querySelector('[data-q]');
          if (qEl) {
            qEl.focus({ preventScroll: true });
            if (qEl.scrollIntoView) qEl.scrollIntoView({ block: 'center' });
          }
        } else {
          finish();
        }
      }

      root.addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b || !root.contains(b)) return;
        const act = b.dataset.act;
        if (act === 'example') {
          const box = root.querySelector('#topic-example');
          if (!box) return;
          const open = box.hidden;
          box.hidden = !open;
          b.setAttribute('aria-expanded', String(open));
          const label = b.querySelector('[data-ex-label]');
          if (label) label.textContent = t(open ? 'topics.hideExample' : 'topics.showExample');
        } else if (act === 'answered' || act === 'pass') {
          advance(act === 'answered' ? 'answered' : 'passed');
        } else if (act === 'again') {
          i = 0;
          log = [];
          draw();
          window.scrollTo(0, 0);
        }
      });

      draw();
    }
  };
})();
