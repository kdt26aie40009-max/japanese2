/**
 * 観光ガイド（読むだけのガイド。地図・GPS・外部への送信なし）。
 * データ：data/tourism.js（Claude 2）の spots。
 *
 * - #/guide       観光地の一覧
 * - #/guide/:id   観光地のガイド：概要・訪問のマナー・見どころ・文化の解説・単語・出典と確認日
 * - 3D で歩くステージ（会話・クイズ・ミッション・スタンプ・コインでの開放）は
 *   Claude 3 の js/screens/tour.js（#/tour/:id）。その画面が読み込まれているときだけ入り口を出す。
 * - 開放の料金は観光地ごと（IJC.Tourism の stage().price。未定は null、0 は無料）。ガイドは読むだけで、
 *   表示の優先順位は 開放済み → 料金未定 → 無料 → 料金あり。料金未定の地点には開放への導線を出さない。
 * - 事実には出典と確認日を必ず表示する。レビュー中の教材（status: 'draft'）にはその旨を出す。
 *
 * URL 契約（js/app.js の ROUTES に Codex が追加する）：
 *   ['/guide', 'tourismGuide'], ['/guide/:id', 'tourismSpot']
 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  // ---------- 画面の文言（7 言語。共有の i18n 表にあればそちらを優先） ----------
  const STRINGS = {
    ja: {
      'guide.title': '観光ガイド',
      'guide.lead': '日本の観光地について、場所・マナー・文化・言葉を学びましょう。',
      'guide.empty': '観光ガイドはまだありません。',
      'guide.area': '場所',
      'guide.manners': '訪問のマナー',
      'guide.mannersLead': '実際に行くときは、次のことを守りましょう。',
      'guide.highlights': '見どころ',
      'guide.culture': '文化の解説',
      'guide.vocab': 'この観光地の言葉',
      'guide.sources': '出典・確認日',
      'guide.checked': '確認日：{d}',
      'guide.draft': 'この教材はレビュー中です。内容が変わることがあります。営業時間などは、行く前に公式サイトで確認してください。',
      'guide.walk3d': '3D で歩く',
      'guide.walk3dSub': '会話・クイズ・ミッションに挑戦できます',
      'guide.noGps': 'このアプリは現在地（位置情報）を使いません。',
      'guide.sourceCount': '出典 {n} 件',
      'guide.locked': '未開放',
      'guide.reentry': '何度でも入れます。もう一度入るときにコインは使いません。',
      'guide.need': '必要なコイン',
      'guide.have': '使えるコイン',
      'guide.short': 'あと {n} コインで開放できます。学習するとコインがもらえます。',
      'guide.after': '開放したあとの残り：{n} 枚',
      'guide.earn': '学習してコインを集める',
      'guide.view3d': '3D ステージを見る',
      'guide.toUnlock': '開放の画面へ',
      'guide.freeNote': 'このガイドはコインを使わずに読めます。3D の開放は一度だけで、ずっと遊べます。',
      'guide.chip3d': '3D {n} コイン',
      'guide.unlocked': '開放済み',
      'guide.priceTbd': '料金未定（準備中）',
      'guide.priceTbdNote': '開放の料金がまだ決まっていないため、今は開放できません。ガイドはこのまま読めます。',
      'guide.free': '無料で開放',
      'guide.freeMsg': 'この 3D ステージはコインを使わずに開放できます。',
      'guide.chipTbd': '3D 料金未定',
      'guide.chipFree': '3D 無料'
    },
    en: {
      'guide.title': 'Travel guide',
      'guide.lead': 'Learn about places in Japan: where they are, manners, culture and useful words.',
      'guide.empty': 'No travel guides yet.',
      'guide.area': 'Location',
      'guide.manners': 'Visiting manners',
      'guide.mannersLead': 'If you visit in person, please follow these rules.',
      'guide.highlights': 'Highlights',
      'guide.culture': 'Culture notes',
      'guide.vocab': 'Words for this place',
      'guide.sources': 'Sources and check dates',
      'guide.checked': 'Checked: {d}',
      'guide.draft': 'This material is under review and may change. Check opening hours and other details on the official website before you go.',
      'guide.walk3d': 'Walk in 3D',
      'guide.walk3dSub': 'Try conversations, quizzes and missions',
      'guide.noGps': 'This app does not use your current location.',
      'guide.sourceCount': '{n} sources',
      'guide.locked': 'Locked',
      'guide.reentry': 'You can enter any time. Re-entering does not use coins.',
      'guide.need': 'Coins needed',
      'guide.have': 'Available coins',
      'guide.short': '{n} more coins to unlock. You get coins by studying.',
      'guide.after': 'Left after unlocking: {n}',
      'guide.earn': 'Study to earn coins',
      'guide.view3d': 'See the 3D stage',
      'guide.toUnlock': 'Go to unlock',
      'guide.freeNote': 'This guide is free to read. A 3D stage is unlocked once and stays open forever.',
      'guide.chip3d': '3D {n} coins',
      'guide.unlocked': 'Unlocked',
      'guide.priceTbd': 'Price not set yet (coming soon)',
      'guide.priceTbdNote': 'The unlock price is not decided yet, so this stage cannot be unlocked now. You can still read this guide.',
      'guide.free': 'Unlock for free',
      'guide.freeMsg': 'This 3D stage can be unlocked without using coins.',
      'guide.chipTbd': '3D price not set',
      'guide.chipFree': '3D free'
    },
    zh: {
      'guide.title': '观光指南',
      'guide.lead': '了解日本景点的位置、礼仪、文化和相关词汇吧。',
      'guide.empty': '还没有观光指南。',
      'guide.area': '地点',
      'guide.manners': '参观礼仪',
      'guide.mannersLead': '实际前往时，请遵守以下事项。',
      'guide.highlights': '看点',
      'guide.culture': '文化解说',
      'guide.vocab': '这个景点的词汇',
      'guide.sources': '出处与确认日期',
      'guide.checked': '确认日期：{d}',
      'guide.draft': '本教材正在审核中，内容可能会变更。开放时间等信息请在出发前通过官方网站确认。',
      'guide.walk3d': '3D 漫步',
      'guide.walk3dSub': '挑战会话、测验和任务',
      'guide.noGps': '本应用不使用您的当前位置。',
      'guide.sourceCount': '出处 {n} 条',
      'guide.locked': '未解锁',
      'guide.reentry': '可以随时进入。再次进入不消耗金币。',
      'guide.need': '所需金币',
      'guide.have': '可用金币',
      'guide.short': '还差 {n} 金币即可解锁。学习就能获得金币。',
      'guide.after': '解锁后剩余：{n} 枚',
      'guide.earn': '去学习赚金币',
      'guide.view3d': '查看 3D 关卡',
      'guide.toUnlock': '前往解锁',
      'guide.freeNote': '本指南无需金币即可阅读。3D 关卡只需解锁一次，之后可一直游玩。',
      'guide.chip3d': '3D {n} 金币',
      'guide.unlocked': '已解锁',
      'guide.priceTbd': '价格未定（准备中）',
      'guide.priceTbdNote': '解锁价格尚未确定，目前无法解锁。本指南仍可照常阅读。',
      'guide.free': '免费解锁',
      'guide.freeMsg': '这个 3D 关卡无需金币即可解锁。',
      'guide.chipTbd': '3D 价格未定',
      'guide.chipFree': '3D 免费'
    },
    ko: {
      'guide.title': '관광 가이드',
      'guide.lead': '일본 관광지의 위치, 매너, 문화, 단어를 배워 봐요.',
      'guide.empty': '아직 관광 가이드가 없어요.',
      'guide.area': '위치',
      'guide.manners': '방문 매너',
      'guide.mannersLead': '실제로 방문할 때는 다음을 지켜 주세요.',
      'guide.highlights': '볼거리',
      'guide.culture': '문화 해설',
      'guide.vocab': '이 관광지의 단어',
      'guide.sources': '출처・확인일',
      'guide.checked': '확인일: {d}',
      'guide.draft': '이 교재는 검토 중이며 내용이 바뀔 수 있어요. 운영 시간 등은 가기 전에 공식 사이트에서 확인하세요.',
      'guide.walk3d': '3D로 걷기',
      'guide.walk3dSub': '대화・퀴즈・미션에 도전할 수 있어요',
      'guide.noGps': '이 앱은 현재 위치를 사용하지 않아요.',
      'guide.sourceCount': '출처 {n}건',
      'guide.locked': '잠김',
      'guide.reentry': '언제든지 들어갈 수 있어요. 다시 들어갈 때 코인은 쓰지 않아요.',
      'guide.need': '필요한 코인',
      'guide.have': '사용 가능한 코인',
      'guide.short': '{n}코인 더 모으면 열 수 있어요. 학습하면 코인을 받을 수 있어요.',
      'guide.after': '연 뒤 남는 코인: {n}개',
      'guide.earn': '학습해서 코인 모으기',
      'guide.view3d': '3D 스테이지 보기',
      'guide.toUnlock': '열기 화면으로',
      'guide.freeNote': '이 가이드는 코인 없이 읽을 수 있어요. 3D 스테이지는 한 번 열면 계속 즐길 수 있어요.',
      'guide.chip3d': '3D {n}코인',
      'guide.unlocked': '열림',
      'guide.priceTbd': '요금 미정(준비 중)',
      'guide.priceTbdNote': '여는 요금이 아직 정해지지 않아 지금은 열 수 없어요. 가이드는 그대로 읽을 수 있어요.',
      'guide.free': '무료로 열기',
      'guide.freeMsg': '이 3D 스테이지는 코인 없이 열 수 있어요.',
      'guide.chipTbd': '3D 요금 미정',
      'guide.chipFree': '3D 무료'
    },
    vi: {
      'guide.title': 'Hướng dẫn du lịch',
      'guide.lead': 'Tìm hiểu về các địa điểm ở Nhật Bản: vị trí, phép lịch sự, văn hóa và từ vựng.',
      'guide.empty': 'Chưa có hướng dẫn du lịch nào.',
      'guide.area': 'Vị trí',
      'guide.manners': 'Phép lịch sự khi tham quan',
      'guide.mannersLead': 'Khi đến tận nơi, hãy tuân thủ những điều sau.',
      'guide.highlights': 'Điểm nổi bật',
      'guide.culture': 'Giới thiệu văn hóa',
      'guide.vocab': 'Từ vựng về địa điểm này',
      'guide.sources': 'Nguồn và ngày kiểm tra',
      'guide.checked': 'Ngày kiểm tra: {d}',
      'guide.draft': 'Tài liệu này đang được xem xét và có thể thay đổi. Hãy kiểm tra giờ mở cửa và các thông tin khác trên trang chính thức trước khi đi.',
      'guide.walk3d': 'Đi bộ trong 3D',
      'guide.walk3dSub': 'Thử hội thoại, câu đố và nhiệm vụ',
      'guide.noGps': 'Ứng dụng này không sử dụng vị trí hiện tại của bạn.',
      'guide.sourceCount': '{n} nguồn',
      'guide.locked': 'Chưa mở',
      'guide.reentry': 'Bạn có thể vào bất cứ lúc nào. Vào lại không tốn xu.',
      'guide.need': 'Số xu cần',
      'guide.have': 'Xu có thể dùng',
      'guide.short': 'Cần thêm {n} xu để mở. Học bài sẽ nhận được xu.',
      'guide.after': 'Còn lại sau khi mở: {n}',
      'guide.earn': 'Học để kiếm xu',
      'guide.view3d': 'Xem màn 3D',
      'guide.toUnlock': 'Đến màn hình mở khóa',
      'guide.freeNote': 'Hướng dẫn này đọc miễn phí. Màn 3D chỉ cần mở một lần và chơi mãi mãi.',
      'guide.chip3d': '3D {n} xu',
      'guide.unlocked': 'Đã mở',
      'guide.priceTbd': 'Chưa có giá (đang chuẩn bị)',
      'guide.priceTbdNote': 'Giá mở khóa chưa được quyết định nên hiện chưa thể mở. Bạn vẫn có thể đọc hướng dẫn này.',
      'guide.free': 'Mở miễn phí',
      'guide.freeMsg': 'Màn 3D này có thể mở mà không tốn xu.',
      'guide.chipTbd': '3D chưa có giá',
      'guide.chipFree': '3D miễn phí'
    },
    ne: {
      'guide.title': 'पर्यटन गाइड',
      'guide.lead': 'जापानका पर्यटकीय स्थलको ठाउँ, शिष्टाचार, संस्कृति र शब्दहरू सिक्नुहोस्।',
      'guide.empty': 'अहिलेसम्म पर्यटन गाइड छैन।',
      'guide.area': 'ठाउँ',
      'guide.manners': 'भ्रमणको शिष्टाचार',
      'guide.mannersLead': 'वास्तवमै जाँदा, यी कुरा पालना गर्नुहोस्।',
      'guide.highlights': 'हेर्नलायक ठाउँहरू',
      'guide.culture': 'सांस्कृतिक जानकारी',
      'guide.vocab': 'यस ठाउँका शब्दहरू',
      'guide.sources': 'स्रोत र जाँच मिति',
      'guide.checked': 'जाँच मिति: {d}',
      'guide.draft': 'यो सामग्री समीक्षामा छ र परिवर्तन हुन सक्छ। खुल्ने समय जस्ता कुरा जानुअघि आधिकारिक वेबसाइटमा जाँच्नुहोस्।',
      'guide.walk3d': '3D मा हिँड्नुहोस्',
      'guide.walk3dSub': 'कुराकानी, क्विज र मिसन प्रयास गर्नुहोस्',
      'guide.noGps': 'यो एपले तपाईंको हालको स्थान प्रयोग गर्दैन।',
      'guide.sourceCount': '{n} स्रोत',
      'guide.locked': 'खोलिएको छैन',
      'guide.reentry': 'जहिले पनि भित्र जान सकिन्छ। फेरि जाँदा सिक्का लाग्दैन।',
      'guide.need': 'चाहिने सिक्का',
      'guide.have': 'उपलब्ध सिक्का',
      'guide.short': 'खोल्न अझै {n} सिक्का चाहिन्छ। अध्ययन गर्दा सिक्का पाइन्छ।',
      'guide.after': 'खोलेपछि बाँकी: {n}',
      'guide.earn': 'अध्ययन गरेर सिक्का कमाउनुहोस्',
      'guide.view3d': '3D चरण हेर्नुहोस्',
      'guide.toUnlock': 'खोल्ने पृष्ठमा जानुहोस्',
      'guide.freeNote': 'यो गाइड सिक्का बिना पढ्न सकिन्छ। 3D चरण एकपटक खोलेपछि सधैं खेल्न सकिन्छ।',
      'guide.chip3d': '3D {n} सिक्का',
      'guide.unlocked': 'खोलिएको',
      'guide.priceTbd': 'मूल्य तय भएको छैन (तयारी हुँदैछ)',
      'guide.priceTbdNote': 'खोल्ने मूल्य तय नभएकाले अहिले खोल्न सकिँदैन। यो गाइड भने पढ्न सकिन्छ।',
      'guide.free': 'निःशुल्क खोल्नुहोस्',
      'guide.freeMsg': 'यो 3D चरण सिक्का बिना खोल्न सकिन्छ।',
      'guide.chipTbd': '3D मूल्य तय भएको छैन',
      'guide.chipFree': '3D निःशुल्क'
    },
    id: {
      'guide.title': 'Panduan wisata',
      'guide.lead': 'Pelajari tempat-tempat di Jepang: lokasi, etika, budaya, dan kosakata.',
      'guide.empty': 'Belum ada panduan wisata.',
      'guide.area': 'Lokasi',
      'guide.manners': 'Etika berkunjung',
      'guide.mannersLead': 'Jika berkunjung langsung, patuhi hal-hal berikut.',
      'guide.highlights': 'Tempat menarik',
      'guide.culture': 'Penjelasan budaya',
      'guide.vocab': 'Kosakata tempat ini',
      'guide.sources': 'Sumber dan tanggal pemeriksaan',
      'guide.checked': 'Diperiksa: {d}',
      'guide.draft': 'Materi ini sedang ditinjau dan dapat berubah. Periksa jam buka dan informasi lain di situs resmi sebelum berangkat.',
      'guide.walk3d': 'Jalan dalam 3D',
      'guide.walk3dSub': 'Coba percakapan, kuis, dan misi',
      'guide.noGps': 'Aplikasi ini tidak menggunakan lokasimu saat ini.',
      'guide.sourceCount': '{n} sumber',
      'guide.locked': 'Terkunci',
      'guide.reentry': 'Kamu bisa masuk kapan saja. Masuk lagi tidak memakai koin.',
      'guide.need': 'Koin yang dibutuhkan',
      'guide.have': 'Koin tersedia',
      'guide.short': 'Butuh {n} koin lagi untuk membuka. Kamu mendapat koin dengan belajar.',
      'guide.after': 'Sisa setelah membuka: {n}',
      'guide.earn': 'Belajar untuk mendapat koin',
      'guide.view3d': 'Lihat tahap 3D',
      'guide.toUnlock': 'Ke halaman buka',
      'guide.freeNote': 'Panduan ini gratis dibaca. Tahap 3D cukup dibuka sekali dan bisa dimainkan selamanya.',
      'guide.chip3d': '3D {n} koin',
      'guide.unlocked': 'Terbuka',
      'guide.priceTbd': 'Harga belum ditentukan (segera hadir)',
      'guide.priceTbdNote': 'Harga untuk membuka belum ditentukan, jadi tahap ini belum bisa dibuka sekarang. Panduan ini tetap bisa dibaca.',
      'guide.free': 'Buka gratis',
      'guide.freeMsg': 'Tahap 3D ini bisa dibuka tanpa memakai koin.',
      'guide.chipTbd': '3D harga belum ditentukan',
      'guide.chipFree': '3D gratis'
    }
  };
  (function registerStrings() {
    if (!IJC.i18n || typeof IJC.i18n.add !== 'function') return;
    const existing = new Set(Object.keys(STRINGS.ja).filter((k) => IJC.i18n.has(k)));
    Object.keys(STRINGS).forEach((lang) => {
      const add = {};
      Object.keys(STRINGS[lang]).forEach((k) => { if (!existing.has(k)) add[k] = STRINGS[lang][k]; });
      if (Object.keys(add).length) IJC.i18n.add(lang, add);
    });
  })();

  // ---------- 共通 ----------
  function data() {
    const d = IJC.data.tourism;
    return d && Array.isArray(d.spots) ? d : { categories: [], sources: [], spots: [] };
  }

  function findSpot(id) {
    return data().spots.find((s) => s.id === id) || null;
  }

  function href(spot) {
    return '#/guide/' + encodeURIComponent(spot.id);
  }

  /**
   * 3D ステージ（Claude 3 の画面）があるときだけ入り口を出す。
   * 開放の状態は読むだけ（開放の操作は #/tour の画面でだけ行う）。
   */
  function tourStage(spot) {
    if (IJC.data.features?.some((f) => f.id === 'town-3d' && !f.enabled)) return null;
    const T = IJC.Tourism;
    if (!IJC.screens.tour || !T || typeof T.stages !== 'function') return null;
    const stage = T.stages().find((s) => s.spot === spot.id);
    if (!stage) return null;
    // 開放済みを先に判定する（料金が後から未定になっても、開放済みの地点にはそのまま入れる）
    const unlocked = typeof T.isUnlocked === 'function' && !!T.isUnlocked(stage.id);
    const price = priceOf(T, stage);
    let short = null;
    if (price !== null) {
      const s = typeof T.shortfall === 'function' ? T.shortfall(stage.id) : null;
      short = Number.isFinite(s) ? Math.max(0, s) : Math.max(0, price - IJC.Coins.earned());
    }
    return { href: '#/tour/' + encodeURIComponent(stage.id), unlocked, price, short };
  }

  /**
   * 開放の料金：0 以上の整数なら枚数（0 は無料）、決まっていなければ null（料金未定）。
   * 勝手な金額を仮定しない。料金が一律の古い IJC.Tourism（hasPrice なし）でも同じように読める。
   */
  function priceOf(T, stage) {
    if (typeof T.hasPrice === 'function' && !T.hasPrice(stage.id)) return null;
    const n = stage.price;
    return Number.isInteger(n) && n >= 0 ? n : null;
  }

  /** 3D 観光の入り口：開放状況・残高・不足枚数。不足なら学習への導線 */
  function tourPanel(tour) {
    const ui = IJC.ui;
    const n = (v) => Number(v || 0).toLocaleString(IJC.i18n.lang);
    const head = (chip) => `
      <div class="guide-3d-head">
        <span class="guide-3d-icon" aria-hidden="true">🏮</span>
        <span class="grow">
          <strong class="block">${ui.esc(t('guide.walk3d'))}</strong>
          <span class="small muted">${ui.esc(t('guide.walk3dSub'))}</span>
        </span>
        ${chip}
      </div>`;
    if (tour.unlocked) {
      return `
      <div class="card guide-3d-panel is-open section" data-tour-state="open">
        ${head(`<span class="chip chip-ok">✓ ${ui.esc(t('guide.unlocked'))}</span>`)}
        <p class="small muted">${ui.esc(t('guide.reentry'))}</p>
        <a class="btn btn-primary btn-block" href="${tour.href}">🏮 ${ui.esc(t('guide.walk3d'))} →</a>
      </div>`;
    }
    if (tour.price === null) {
      // 料金未定：金額・残高・開放への導線は出さない（ガイドはこのまま読める）
      return `
      <div class="card guide-3d-panel section" data-tour-state="tbd">
        ${head(`<span class="chip chip-lock">🔒 ${ui.esc(t('guide.locked'))}</span>`)}
        <p class="guide-3d-msg"><strong class="block">${ui.esc(t('guide.priceTbd'))}</strong>${ui.esc(t('guide.priceTbdNote'))}</p>
      </div>`;
    }
    if (tour.price === 0) {
      // 無料：コインの表示はいらない。開放の操作は #/tour の画面で行う
      return `
      <div class="card guide-3d-panel section" data-tour-state="free">
        ${head(`<span class="chip chip-lock">🔒 ${ui.esc(t('guide.locked'))}</span>`)}
        <p class="guide-3d-msg">${ui.esc(t('guide.freeMsg'))}</p>
        <a class="btn btn-primary btn-block" href="${tour.href}">🔓 ${ui.esc(t('guide.free'))} →</a>
        <p class="small muted">${ui.esc(t('guide.freeNote'))}</p>
      </div>`;
    }
    const have = IJC.Coins.earned();
    return `
      <div class="card guide-3d-panel section" data-tour-state="${tour.short ? 'short' : 'ready'}">
        ${head(`<span class="chip chip-lock">🔒 ${ui.esc(t('guide.locked'))}</span>`)}
        <dl class="guide-coins">
          <div><dt>${ui.esc(t('guide.need'))}</dt><dd>🪙 ${n(tour.price)}</dd></div>
          <div><dt>${ui.esc(t('guide.have'))}</dt><dd>🪙 ${n(have)}</dd></div>
        </dl>
        ${ui.bar(tour.price ? have / tour.price : 1)}
        ${tour.short
          ? `<p class="guide-3d-msg"><strong>${ui.esc(t('guide.short', { n: n(tour.short) }))}</strong></p>
             <div class="btn-pair">
               <a class="btn btn-primary" href="#/learn" data-act="earn">📘 ${ui.esc(t('guide.earn'))}</a>
               <a class="btn btn-secondary" href="${tour.href}">${ui.esc(t('guide.view3d'))}</a>
             </div>`
          : `<p class="guide-3d-msg">${ui.esc(t('guide.after', { n: n(have - tour.price) }))}</p>
             <a class="btn btn-primary btn-block" href="${tour.href}">🔓 ${ui.esc(t('guide.toUnlock'))} →</a>`}
        <p class="small muted">${ui.esc(t('guide.freeNote'))}</p>
      </div>`;
  }

  /** 一覧のカードに出す 3D の状態 */
  function tourChip(spot) {
    const tour = tourStage(spot);
    if (!tour) return '';
    const ui = IJC.ui;
    if (tour.unlocked) return `<span class="chip chip-ok">✓ 3D ${ui.esc(t('guide.unlocked'))}</span>`;
    if (tour.price === null) return `<span class="chip chip-lock">🔒 ${ui.esc(t('guide.chipTbd'))}</span>`;
    if (tour.price === 0) return `<span class="chip chip-lock">🔓 ${ui.esc(t('guide.chipFree'))}</span>`;
    return `<span class="chip chip-lock">🔒 ${ui.esc(t('guide.chip3d', { n: tour.price.toLocaleString(IJC.i18n.lang) }))}</span>`;
  }

  /** 日本語（ふりがな付き）＋意味（「意味を表示」設定に従う） */
  function jaText(field, tag) {
    const ui = IJC.ui;
    if (field == null) return '';
    if (typeof field === 'string') return ui.ruby(field);
    const el = tag || 'span';
    return `<${el} class="block">${ui.ruby(field.ja || '')}</${el}>${ui.meaningHtml(field, el)}`;
  }

  /** 安全・マナーの文：訳は設定に関係なく必ず出す */
  function safeText(field) {
    const ui = IJC.ui;
    if (!field) return '';
    const ja = typeof field === 'string' ? field : field.ja;
    const local = IJC.i18n.lang === 'ja' ? '' : IJC.i18n.pickUi(field);
    return `${ja ? `<span class="block">${ui.ruby(ja)}</span>` : ''}${local && local !== ja ? `<span class="small muted block">${ui.esc(local)}</span>` : ''}`;
  }

  function jlptChip(spot) {
    const ui = IJC.ui;
    return spot.jlpt ? `<span class="chip chip-jlpt" title="${ui.esc(t('levels.jlptNote'))}">JLPT ${ui.esc(spot.jlpt)}</span>` : '';
  }

  /** その観光地で使っている出典（地点・文化・マナーから集める） */
  function spotSources(spot) {
    const used = new Set();
    [spot.checkpoints, spot.culture, spot.manners].forEach((list) =>
      (list || []).forEach((x) => (x.sources || []).forEach((id) => used.add(id))));
    return data().sources.filter((x) => used.has(x.id));
  }

  function sourceRefs(ids) {
    const all = data().sources;
    return (ids || []).map((id) => all.find((s) => s.id === id)).filter(Boolean);
  }

  /** 出典の短い表記（各項目の下に出す） */
  function sourceNote(ids) {
    const ui = IJC.ui;
    const list = sourceRefs(ids);
    if (!list.length) return '';
    return `<p class="small muted guide-src">${list.map((s) => `<a href="#guide-src-${ui.esc(s.id)}" data-src-jump="${ui.esc(s.id)}">${ui.esc(s.title)}</a>`).join('・')}</p>`;
  }

  /**
   * 出典の略記を押したら、同じガイドの出典の欄へ移る。
   * アプリは URL の # 以降で画面を切り替えるので、#guide-src-<id> へ移るとホームに戻ってしまう。
   * ふつうのクリックだけ URL を変えずに欄へスクロールし、そこに入力位置を移す（Ctrl などはブラウザに任せる）。
   */
  function bindSourceJumps(root) {
    root.querySelectorAll('a[data-src-jump]').forEach((a) => a.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
      const target = document.getElementById('guide-src-' + a.dataset.srcJump);
      if (!target) return;
      e.preventDefault();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center' });
    }));
  }

  function draftNotice(spot) {
    if (spot.status !== 'draft') return '';
    return `<div class="notice" role="note"><span class="notice-icon" aria-hidden="true">📝</span><span>${IJC.ui.esc(t('guide.draft'))}</span></div>`;
  }

  // ---------- 一覧 ----------
  IJC.screens.tourismGuide = {
    nav: 'culture',
    title: () => t('guide.title'),

    render(root) {
      const ui = IJC.ui;
      const spots = data().spots;
      root.innerHTML = `
        ${ui.head(t('guide.title'), '#/explore')}
        <div data-japan-map></div>
        <p class="muted screen-lead">${ui.esc(t('guide.lead'))}</p>
        ${spots.length ? `<div class="grid-2">${spots.map((s) => `
          <a class="card tile hub-tile" href="${href(s)}">
            <span class="tile-icon" aria-hidden="true">${ui.esc(s.icon || '🗾')}</span>
            <span class="grow">
              <strong>${ui.ruby(s.title)}</strong>
              ${ui.meaning(s.subtitle) ? `<span class="small en block">${ui.esc(ui.meaning(s.subtitle))}</span>` : ''}
              ${s.area ? `<span class="small muted block">📍 ${ui.ruby(s.area.ja || '')}</span>` : ''}
              <span class="chips">${jlptChip(s)}${tourChip(s)}<span class="chip">📚 ${ui.esc(t('guide.sourceCount', { n: spotSources(s).length }))}</span></span>
            </span>
            <span class="tile-arrow" aria-hidden="true">›</span>
          </a>`).join('')}</div>`
          : `<div class="card empty"><span class="empty-icon" aria-hidden="true">🗾</span>${ui.esc(t('guide.empty'))}</div>`}
        <p class="small muted section">${ui.esc(t('guide.noGps'))}</p>`;
      IJC.mountJapanMap?.(root.querySelector('[data-japan-map]'), id => {
        const spot = spots.find(s => s.id === id);
        return spot ? `<a class="jp-guide-link" href="${href(spot)}">${ui.ruby(spot.title)} ${tourChip(spot)} →</a>` : '';
      });
    }
  };

  // ---------- 観光地のガイド ----------
  IJC.screens.tourismSpot = {
    nav: 'culture',
    title: (p) => {
      const s = findSpot(p.id);
      return s ? s.title : t('guide.title');
    },

    render(root, params) {
      const ui = IJC.ui;
      const s = findSpot(params.id);
      if (!s) {
        root.innerHTML = `${ui.head(t('guide.title'), '#/guide')}<div class="card empty">${ui.esc(t('common.notFound'))}</div>`;
        return;
      }
      const tour = tourStage(s);
      const sources = spotSources(s);

      root.innerHTML = `
        ${ui.head(s.title, '#/guide')}
        <div class="guide-hero card">
          <span class="guide-hero-icon" aria-hidden="true">${ui.esc(s.icon || '🗾')}</span>
          <div class="grow">
            ${ui.meaning(s.subtitle) ? `<p class="en m-0">${ui.esc(ui.meaning(s.subtitle))}</p>` : ''}
            ${s.area ? `<p class="small m-0"><span class="muted">📍 ${ui.esc(t('guide.area'))}：</span>${ui.ruby(s.area.ja || '')}${IJC.i18n.lang !== 'ja' ? ` <span class="muted">(${ui.esc(IJC.i18n.pickUi(s.area))})</span>` : ''}</p>` : ''}
            <div class="chips">${jlptChip(s)}</div>
          </div>
        </div>
        ${s.summary ? `<div class="card section guide-summary">${jaText(s.summary, 'p')}</div>` : ''}
        ${draftNotice(s)}

        ${tour ? tourPanel(tour) : ''}

        ${(s.manners || []).length ? `
        <div class="section">
          <h2 class="section-title">🙏 ${ui.esc(t('guide.manners'))}</h2>
          <div class="card guide-manners">
            <p class="small muted mt-0">${ui.esc(t('guide.mannersLead'))}</p>
            <ul class="guide-list">${s.manners.map((m) => `<li>${safeText(m.text)}</li>`).join('')}</ul>
            ${sourceNote([].concat(...s.manners.map((m) => m.sources || [])).filter((v, i, a) => a.indexOf(v) === i))}
          </div>
        </div>` : ''}

        ${(s.checkpoints || []).length ? `
        <div class="section">
          <h2 class="section-title">📍 ${ui.esc(t('guide.highlights'))}</h2>
          <ol class="menu-list card guide-route">${s.checkpoints.map((c, i) => `
            <li class="menu-row">
              <span class="menu-icon guide-step" aria-hidden="true">${i + 1}</span>
              <span class="grow">
                <strong class="block">${ui.ruby(c.name)}</strong>
                <span class="small">${jaText(c.note)}</span>
                ${sourceNote(c.sources)}
              </span>
            </li>`).join('')}
          </ol>
        </div>` : ''}

        ${(s.culture || []).length ? `
        <div class="section">
          <h2 class="section-title">⛩️ ${ui.esc(t('guide.culture'))}</h2>
          <div class="stack">${s.culture.map((c, i) => `
            <details class="card guide-culture" ${i === 0 ? 'open' : ''}>
              <summary><strong>${ui.ruby(c.title)}</strong></summary>
              <div class="guide-culture-body">${jaText(c.text, 'p')}${sourceNote(c.sources)}</div>
            </details>`).join('')}
          </div>
        </div>` : ''}

        ${(s.vocab || []).length ? `
        <div class="section">
          <h2 class="section-title">📝 ${ui.esc(t('guide.vocab'))}</h2>
          <div class="card">
            <ul class="expr-list">${s.vocab.map((v) => {
              const plain = ui.plain(v.jp);
              const kana = ui.kana(v.jp);
              return `
              <li>
                <span class="grow"><strong>${ui.ruby(v.jp)}</strong>${v.jlpt && v.jlpt !== '-' ? ` <span class="chip chip-jlpt">${ui.esc(v.jlpt)}</span>` : ''}<br>${ui.meaningHtml(v.meaning)}</span>
                ${ui.speakBtn(kana)}
                ${ui.addWordBtn(plain, kana !== plain ? kana : '', ui.meaning(v.meaning))}
              </li>`;
            }).join('')}</ul>
          </div>
        </div>` : ''}

        ${sources.length ? `
        <div class="section">
          <h2 class="section-title">📚 ${ui.esc(t('guide.sources'))}</h2>
          <ul class="menu-list card guide-sources">${sources.map((x) => `
            <li class="menu-row" id="guide-src-${ui.esc(x.id)}">
              <span class="grow">
                <a href="${ui.esc(x.url)}" target="_blank" rel="noopener noreferrer">${ui.esc(x.title)}</a>
                <span class="small muted block">${ui.esc(t('guide.checked', { d: x.checkedAt || '-' }))}</span>
              </span>
            </li>`).join('')}
          </ul>
        </div>` : ''}

        <p class="small muted section">${ui.esc(t('guide.noGps'))}</p>`;
      bindSourceJumps(root);
    }
  };
})();
