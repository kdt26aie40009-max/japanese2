/** Prefecture tiles are schematic. Prefecture codes, not display names, identify places. */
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
  // Grid coordinates by prefecture code: column, row, optional width and height.
  const tiles = {
    '01':[8.5,0,2.5,1.65],
    '02':[9,2,2], '03':[10,3], '04':[10,4], '05':[9,3], '06':[9,4], '07':[9,5,2],
    '08':[10,6,1,2], '09':[9,6,1,1.2], '10':[8,6.25,1,0.95], '11':[8,7.2,2,1], '12':[10,8,1,2.2],
    '13':[9,8.2], '14':[9,9.2],
    '15':[7,5,2,1.25], '16':[6,6], '17':[5,5.5,1,1.5], '18':[5,7,1,2],
    '19':[8,8.2], '20':[7,6.25,1,2.75], '21':[6,7,1,2], '22':[8,9.2], '23':[7,9,1,1.2],
    '24':[7,10.2,1,1.5], '25':[6,9], '26':[5,9], '27':[5,10], '28':[4,9,1,2],
    '29':[6,10], '30':[5,11,2,1.25],
    '31':[3,9], '32':[1.5,9,1.5], '33':[3,10], '34':[2,10], '35':[0.85,10,1.15],
    '36':[3.8,12.35,1.2], '37':[3.8,11.35,1.2],
    '38':[2.6,11.35,1.2], '39':[2.6,12.35,1.2],
    '40':[1.1,11.35,1.15], '41':[0.1,11.35], '42':[0,12.35,1,1.15],
    '43':[0.15,13.5,1.1], '44':[1,12.35,1.25,1.15], '45':[1.25,13.5,1,1.5],
    '46':[0.15,14.5,1.1], '47':[0,15.85,1.5]
  };
  const copy = {
    my: ['ဂျပန်မြေပုံ', 'မြေပုံ သို့မဟုတ် ဒေသစာရင်းမှ စီရင်စုကို ရွေးပါ။', 'လည်ပတ်စရာနေရာ', 'ဒေသသုံးစကား', 'ဒေသထွက် အစားအစာ', 'ဒေသနှင့် အသက်အရွယ်အလိုက် အသုံးအနှုန်း ကွဲပြားသည်။', 'အကြမ်းဖျဉ်း မြေပုံ', 'ဒေသ ၉ ခု · စီရင်စု ၄၇ ခု'],
    ja: ['日本地図', '地図や地方別の一覧から都道府県を選んでください。', '観光地', '方言の一例', '名物', '地域や世代によって言い方は異なります。', '簡略図', '9地方・47都道府県'],
    en: ['Japan map', 'Select a prefecture on the map or from a regional list.', 'Place to visit', 'Local expression', 'Local specialty', 'Usage varies by area and generation.', 'Schematic map', '9 regions · 47 prefectures'],
    zh: ['日本地图', '先选地区，再选都道府县。', '景点', '方言示例', '特产', '说法因地区和年龄而异。', '示意图', '9个地区 · 47个都道府县'],
    ko: ['일본 지도', '지역을 고른 뒤 도도부현을 선택하세요.', '관광지', '방언 예시', '명물', '지역과 세대에 따라 표현이 달라요.', '약도', '9개 지역 · 47개 도도부현'],
    vi: ['Bản đồ Nhật Bản', 'Chọn vùng rồi chọn tỉnh.', 'Điểm tham quan', 'Ví dụ về phương ngữ', 'Đặc sản', 'Cách nói thay đổi theo vùng và thế hệ.', 'Sơ đồ', '9 vùng · 47 tỉnh'],
    ne: ['जापानको नक्सा', 'पहिले क्षेत्र र त्यसपछि प्रिफेक्चर छान्नुहोस्।', 'घुम्ने ठाउँ', 'स्थानीय बोलीको उदाहरण', 'स्थानीय विशेषता', 'ठाउँ र पुस्ताअनुसार बोली फरक हुन्छ।', 'सरल नक्सा', '९ क्षेत्र · ४७ प्रिफेक्चर'],
    id: ['Peta Jepang', 'Pilih wilayah, lalu pilih prefektur.', 'Tempat wisata', 'Contoh dialek', 'Produk khas', 'Ungkapan berbeda menurut daerah dan generasi.', 'Peta sederhana', '9 wilayah · 47 prefektur']
  };
  const lessonLabels = {
    my:['အသံထွက်နှင့် ဥပမာဝါကျများ','စစ်ဆေးဆဲ'],
    ja:['読み方と例文','確認中'], en:['Readings and examples','Under review'],
    zh:['读音和例句','审核中'], ko:['읽는 법과 예문','검토 중'],
    vi:['Cách đọc và câu ví dụ','Đang kiểm tra'], ne:['पढ्ने तरिका र उदाहरण','समीक्षामा'],
    id:['Cara baca dan contoh','Sedang ditinjau']
  };
  const tours = {'13':'asakusa','14':'kamakura-koko-mae','19':'mt-fuji','22':'mt-fuji','26':'fushimi-inari','27':'dotonbori','28':'himeji-castle','29':'nara-park'};
  let selected = '01';

  IJC.mountJapanMap = (host, tourLink) => {
    const data = IJC.data.prefectures;
    if (!host || !data?.length) return;
    const {esc} = IJC.ui;
    const {lang, pickUi} = IJC.i18n;
    const regionMy = ['ဟော့ကိုင်းဒိုး','တိုဟိုကု','ကန်တို','ချူးဘု','ကင်ကိ','ချူးဂိုကု','ရှိကိုကု','ကျူးရှူး','အိုကီနာဝါ'];
    const regionName = r => lang === 'my' ? regionMy[regions.indexOf(r)] : r[index];
    const index = ['ja','en','zh','ko','vi','ne','id'].indexOf(lang) + 1 || 2;
    const [title, hint, spot, dialect, specialty, note, scale, total] = copy[lang] || copy.en;
    const label = value => esc(pickUi(value));
    const bilingual = value => label(value) + (pickUi(value) === value.ja ? '' : `<small lang="ja">${esc(value.ja)}</small>`);
    const button = (id, text, attr) => `<button type="button" data-${attr}="${esc(id)}" aria-pressed="false">${esc(text)}</button>`;
    function tile(pref) {
      const [x, y, width = 1, height = 1] = tiles[pref.id];
      const w = width * 48, h = height * 42;
      const name = pref.name.ja.replace(/[都府県]$/, '');
      return `<g transform="translate(${x*48} ${y*42})" role="button" tabindex="0"
          data-tile="${pref.id}" data-area="${pref.region}" aria-label="${label(pref.name)}" aria-pressed="false">
        <title>${label(pref.name)}</title>
        <rect x="1.5" y="1.5" width="${w-3}" height="${h-3}" rx="5"/>
        <text lang="ja" x="${w/2}" y="${h/2}" dy=".36em" font-size="${Math.min(19, Math.floor((w - 8) / name.length))}">${esc(name)}</text>
      </g>`;
    }
    host.className = 'jp-atlas';
    host.innerHTML = `<div class="jp-sea" role="group" aria-label="${esc(title)}">
      <div class="jp-key"><h2>${esc(title)}</h2><b>${esc(total)}</b><p>${esc(hint)}</p></div>
      <svg class="jp-map" viewBox="0 0 528 708" role="group" aria-label="${esc(title)}">
        ${data.map(tile).join('')}
      </svg>
      <div class="jp-regions">${regions.map(r => button(r[0], regionName(r), 'region')).join('')}</div>
      <small class="jp-scale">${esc(scale)}</small>
    </div><div class="jp-info"><div class="jp-list" role="group"></div>
      <article aria-live="polite" aria-atomic="true"></article></div>`;
    const list = host.querySelector('.jp-list');
    function lessons(id) {
      const items = IJC.data.prefectureLessons?.[id];
      if (!items?.length) return '';
      const [heading, review] = lessonLabels[lang] || lessonLabels.en;
      const categories = {touristSpot:spot, dialect, localFood:specialty};
      return `<div class="jp-lessons" lang="${esc(lang)}">${items.map(item => `
        <details data-lesson="${esc(item.id)}">
          <summary>
            <span class="jp-category small muted">${esc(categories[item.type])}</span>
            ${item.reviewStatus === '確認中' ? `<span class="chip">${esc(review)}</span>` : ''}
            <span class="jp-disclosure" aria-hidden="true"></span>
            <strong>${bilingual(item.name)}</strong>
          </summary>
          <p class="small muted">${label(item.area)}</p>
          <p>${label(item.meaning)}</p>
          <h4>${esc(heading)}</h4>
          <p lang="ja">${esc(item.reading)}</p>
          <blockquote><span lang="ja">${esc(item.example.ja)}</span>${lang === 'ja' ? '' : '<br>' + label(item.example)}</blockquote>
          <h4>${esc(IJC.t('guide.sources'))}</h4>
          ${item.sources.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>
            <span class="small muted">${esc(IJC.t('guide.checked',{d:s.checkedAt}))}</span>`).join('')}
        </details>`).join('')}</div>`;
    }
    function choose(pref) {
      selected = pref.id;
      if (list.dataset.group !== pref.region) {
        list.dataset.group = pref.region;
        list.setAttribute('aria-label', regionName(regions.find(r => r[0] === pref.region)));
        for (const b of host.querySelectorAll('[data-region]')) b.setAttribute('aria-pressed', String(b.dataset.region === pref.region));
        list.innerHTML = data.filter(p => p.region === pref.region).map(p => button(p.id, pickUi(p.name), 'pref')).join('');
      }
      for (const b of list.children) b.setAttribute('aria-pressed', String(b.dataset.pref === selected));
      for (const tile of host.querySelectorAll('[data-tile]')) {
        tile.classList.toggle('is-region', tile.dataset.area === pref.region);
        tile.setAttribute('aria-pressed', String(tile.dataset.tile === selected));
      }
      host.querySelector('article').innerHTML = `<h3>${bilingual(pref.name)}</h3>
        ${tours[selected] ? tourLink(tours[selected]) : ''}
        ${lessons(selected)}
        <p class="small muted">${esc(note)}</p>`;
    }
    host.addEventListener('keydown', event => {
      if (!event.target.matches('[data-tile]') || !['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) choose(data.find(p => p.id === event.target.dataset.tile));
    });
    host.addEventListener('click', event => {
      const b = event.target.closest('button, [data-tile]');
      if (!b) return;
      const id = b.dataset.tile || b.dataset.pref;
      const pref = data.find(p => id ? p.id === id : p.region === b.dataset.region);
      if (pref) choose(pref);
    });
    choose(data.find(p => p.id === selected) || data[0]);
  };
})();
