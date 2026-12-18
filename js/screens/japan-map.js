/** Region tiles are schematic. Prefecture codes, not display names, identify places. */
(() => {
  'use strict';
  const regions = [
    ['hokkaido', '北海道', 'Hokkaido', '北海道', '홋카이도', 'Hokkaido', 'होक्काइदो', 'Hokkaido'],
    ['tohoku', '東北', 'Tohoku', '东北', '도호쿠', 'Tohoku', 'तोहोकु', 'Tohoku'],
    ['kanto', '関東', 'Kanto', '关东', '간토', 'Kanto', 'कान्तो', 'Kanto'],
    ['chubu', '中部', 'Chubu', '中部', '주부', 'Chubu', 'चुबु', 'Chubu'],
    ['kinki', '近畿', 'Kinki', '近畿', '긴키', 'Kinki', 'किन्की', 'Kinki'],
    ['chugoku', '中国', 'Chugoku', '中国地方', '주고쿠', 'Chugoku', 'चुगोकु', 'Chugoku'],
    ['shikoku', '四国', 'Shikoku', '四国', '시코쿠', 'Shikoku', 'शिकोकु', 'Shikoku'],
    ['kyushu', '九州', 'Kyushu', '九州', '규슈', 'Kyushu', 'क्युशु', 'Kyushu'],
    ['okinawa', '沖縄', 'Okinawa', '冲绳', '오키나와', 'Okinawa', 'ओकिनावा', 'Okinawa']
  ];
  const copy = {
    ja: ['日本地図', '地方を選び、都道府県をタップしてください。', '観光地', '方言の一例', '名物', '地域や世代によって言い方は異なります。', '簡略図', '9地方・47都道府県'],
    en: ['Japan map', 'Choose a region, then a prefecture.', 'Place to visit', 'Local expression', 'Local specialty', 'Usage varies by area and generation.', 'Schematic map', '9 regions · 47 prefectures'],
    zh: ['日本地图', '先选地区，再选都道府县。', '景点', '方言示例', '特产', '说法因地区和年龄而异。', '示意图', '9个地区 · 47个都道府县'],
    ko: ['일본 지도', '지역을 고른 뒤 도도부현을 선택하세요.', '관광지', '방언 예시', '명물', '지역과 세대에 따라 표현이 달라요.', '약도', '9개 지역 · 47개 도도부현'],
    vi: ['Bản đồ Nhật Bản', 'Chọn vùng rồi chọn tỉnh.', 'Điểm tham quan', 'Ví dụ về phương ngữ', 'Đặc sản', 'Cách nói thay đổi theo vùng và thế hệ.', 'Sơ đồ', '9 vùng · 47 tỉnh'],
    ne: ['जापानको नक्सा', 'पहिले क्षेत्र र त्यसपछि प्रिफेक्चर छान्नुहोस्।', 'घुम्ने ठाउँ', 'स्थानीय बोलीको उदाहरण', 'स्थानीय विशेषता', 'ठाउँ र पुस्ताअनुसार बोली फरक हुन्छ।', 'सरल नक्सा', '९ क्षेत्र · ४७ प्रिफेक्चर'],
    id: ['Peta Jepang', 'Pilih wilayah, lalu pilih prefektur.', 'Tempat wisata', 'Contoh dialek', 'Produk khas', 'Ungkapan berbeda menurut daerah dan generasi.', 'Peta sederhana', '9 wilayah · 47 prefektur']
  };
  const lessonLabels = {
    ja:['読み方と例文','確認中'], en:['Readings and examples','Under review'],
    zh:['读音和例句','审核中'], ko:['읽는 법과 예문','검토 중'],
    vi:['Cách đọc và câu ví dụ','Đang kiểm tra'], ne:['पढ्ने तरिका र उदाहरण','समीक्षामा'],
    id:['Cara baca dan contoh','Sedang ditinjau']
  };
  const tours = {'13':'asakusa','19':'mt-fuji','22':'mt-fuji','26':'fushimi-inari','27':'dotonbori','28':'himeji-castle','29':'nara-park'};
  let selected = '01';

  IJC.mountJapanMap = (host, tourLink) => {
    const data = IJC.data.prefectures;
    if (!host || !data?.length) return;
    const {esc} = IJC.ui;
    const {lang, pickUi} = IJC.i18n;
    const index = ['ja','en','zh','ko','vi','ne','id'].indexOf(lang) + 1 || 2;
    const [title, hint, spot, dialect, specialty, note, scale, total] = copy[lang] || copy.en;
    const label = value => esc(pickUi(value));
    const bilingual = value => label(value) + (pickUi(value) === value.ja ? '' : `<small lang="ja">${esc(value.ja)}</small>`);
    const button = (id, text, attr) => `<button type="button" data-${attr}="${esc(id)}" aria-pressed="false">${esc(text)}</button>`;
    host.className = 'jp-atlas';
    host.innerHTML = `<div class="jp-sea" role="group" aria-label="${esc(title)}">
      <div class="jp-key"><h2>${esc(title)}</h2><b>${esc(total)}</b><p>${esc(hint)}</p></div>
      ${regions.map(r => button(r[0], r[index], 'region')).join('')}
      <small class="jp-scale">${esc(scale)}</small>
    </div><div class="jp-info"><div class="jp-list" role="group"></div>
      <article aria-live="polite" aria-atomic="true"></article></div>`;
    const list = host.querySelector('.jp-list');
    function lessons(id) {
      const items = IJC.data.prefectureLessons?.[id];
      if (!items?.length) return '';
      const [heading, review] = lessonLabels[lang] || lessonLabels.en;
      const categories = {touristSpot:spot, dialect, localFood:specialty};
      return `<details class="jp-lessons"><summary>${esc(heading)}</summary>${items.map(item => `
        <section>
          <div class="small muted">${esc(categories[item.type])} · ${label(item.area)}</div>
          <h4>${bilingual(item.name)} ${item.name.ja === item.reading ? '' : `<small lang="ja">${esc(item.reading)}</small>`}</h4>
          <p>${label(item.meaning)}</p>
          <blockquote><span lang="ja">${esc(item.example.ja)}</span>${lang === 'ja' ? '' : '<br>' + label(item.example)}</blockquote>
          ${item.reviewStatus === '確認中' ? `<span class="chip">${esc(review)}</span>` : ''}
          ${item.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>
            <span class="small muted">${esc(IJC.t('guide.checked',{d:s.checkedAt}))}</span>`).join('')}
        </section>`).join('')}</details>`;
    }
    function choose(pref) {
      selected = pref.id;
      if (list.dataset.group !== pref.region) {
        list.dataset.group = pref.region;
        list.setAttribute('aria-label', regions.find(r => r[0] === pref.region)[index]);
        for (const b of host.querySelectorAll('[data-region]')) b.setAttribute('aria-pressed', String(b.dataset.region === pref.region));
        list.innerHTML = data.filter(p => p.region === pref.region).map(p => button(p.id, pickUi(p.name), 'pref')).join('');
      }
      for (const b of list.children) b.setAttribute('aria-pressed', String(b.dataset.pref === selected));
      const sourceLinks = pref.sources.map(url => `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(new URL(url).hostname)} ↗</a>`).join('');
      host.querySelector('article').innerHTML = `<h3>${bilingual(pref.name)}</h3>
        <dl><dt>${esc(spot)}</dt><dd>${bilingual(pref.spot)}</dd>
        <dt>${esc(dialect)}</dt><dd><span lang="ja">${esc(pref.dialect)}</span> → ${label(pref.meaning)}</dd>
        <dt>${esc(specialty)}</dt><dd>${bilingual(pref.specialty)}</dd></dl>
        <p class="small muted">${esc(note)}</p>
        ${tours[selected] ? tourLink(tours[selected]) : ''}
        ${lessons(selected)}
        <details><summary>${esc(IJC.t('guide.sources'))}</summary>${esc(IJC.t('guide.checked',{d:pref.checked}))} ${sourceLinks}</details>`;
    }
    host.addEventListener('click', event => {
      const b = event.target.closest('button');
      if (!b) return;
      const pref = data.find(p => b.dataset.pref ? p.id === b.dataset.pref : p.region === b.dataset.region);
      if (pref) choose(pref);
    });
    choose(data.find(p => p.id === selected) || data[0]);
  };
})();
