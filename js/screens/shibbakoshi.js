/** Only the pet's own save is used. Hunger never affects mood or rewards. */
(() => {
  'use strict';
  const key = 'ijc-shibbakoshi-trial-v1';
  const step = 6 * 60 * 60 * 1000 / 100;
  let state = { food: 60, mood: 65, asleep: false, foodAt: Date.now() };
  let local = true;
  function save() {
    if (IJC.tempDev) { local = false; return; }
    try { localStorage.setItem(key, JSON.stringify(state)); local = true; }
    catch { local = false; }
  }
  function restore() {
    if (!local) return;
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) { save(); return; }
      const saved = JSON.parse(raw);
      if (!saved || ![saved.food,saved.mood].every(n => Number.isInteger(n) && n >= 0 && n <= 100)
          || typeof saved.asleep !== 'boolean') { local = false; return; }
      state = saved;
      // Legacy saves have no reference time. Never charge for unknown elapsed time.
      if (!Number.isSafeInteger(state.foodAt) || state.foodAt < 0 || state.foodAt > Date.now()) {
        state.foodAt = Date.now();
        save();
      }
    } catch { local = false; }
  }
  function decay() {
    const ticks = Math.floor((Date.now() - state.foodAt) / step);
    if (ticks <= 0) return;
    state.food = Math.max(0, state.food - ticks);
    state.foodAt += ticks * step;
  }

  // Static labels only. Keep the standalone room usable without the app shell.
  const words = {
    my: ['{name} ၏ အခန်း','အစမ်းကြည့်ရန်','ဗိုက်ပြည့်မှု','စိတ်ခံစားချက်','အစာကျွေးရန်','ပွတ်သပ်ရန်','ကစားရန်','အိပ်ရန်','နှိုးရန်',
      'ခေါင်းလေးကို ဖိပြီး ပွတ်ပေးပါ။ အစာကို ပါးစပ်နား ဆွဲလာပါ။','ဗိုက်ပြည့်ပြီ။','ဝါး… ဝါး…','စားကောင်းတယ်။','ထပ်ပွတ်ပေးပါဦး။','ဘောလုံး သွားယူလိုက်မယ်။','ပြန်ယူလာပြီ။','မင်္ဂလာနံနက်ခင်းပါ။','ခေါ… ကောင်းသောညပါ။','ပါးစပ်နား နည်းနည်း ထပ်တိုးပေးပါ။','အခမဲ့ စောင့်ရှောက်နိုင်သည်။ ဗိုက်ပြည့်မှုသည် ၆ နာရီခန့်အတွင်း ၁၀၀ မှ ၀ သို့ ကျဆင်းသည်။ ဗိုက်ဆာလျှင် အမှတ်မလျော့ပါ။','ဤစက်တွင် သိမ်းပြီးပါပြီ။','သိမ်းမရပါ။ ယခုတစ်ကြိမ်သာ သုံးနိုင်ပါမည်။'],
    ja: ['{name}のおへや','おためし','満腹度','ごきげん度','ご飯','なでる','遊ぶ','寝かせる','起こす',
      '頭を長押ししてなでよう。ご飯は口もとへ！','もうおなかいっぱいだワン！','もぐもぐ…','おいしかったワン！','もっとなでてほしいコシ♪','ボールを追いかけるワン！','ボールを持ってきたワン！','おはようコシ！','すやすや… おやすみコシ。','もう少し口もとに近づけてね','お世話は無料。満腹度は約6時間で100から0になります。空腹のペナルティはありません。','この端末に保存','保存できないため、この画面の利用中のみ記録'],
    en: ['{name}’s room','Preview','Fullness','Mood','Feed','Pet','Play','Sleep','Wake',
      'Hold and stroke my head. Drag food to my mouth!','I’m full already!','Munch, munch…','Yum!','More pats, please!','I’ll get the ball!','I brought it back!','Good morning!','Zzz… Good night.','Move it closer to my mouth.','Care is free. Fullness drops from 100 to 0 in about 6 hours. No hunger penalty.','Saved on this device','Saving unavailable. Session only.'],
    zh: ['{name} 的房间','体验','饱腹度','心情','喂饭','抚摸','玩耍','睡觉','叫醒',
      '长按头部并滑动来抚摸我。把饭拖到嘴边！','我已经吃饱啦！','嚼呀嚼…','真好吃！','再摸摸我吧！','我去追球！','球捡回来啦！','早安！','呼呼…晚安。','请再靠近嘴边一点。','照顾免费。饱腹度约6小时从100降到0，饥饿没有惩罚。','已保存到本机','无法保存，仅本次有效'],
    ko: ['{name}의 방','체험','포만감','기분','밥 주기','쓰다듬기','놀기','재우기','깨우기',
      '머리를 꾹 누르고 쓰다듬어 줘요. 밥은 입으로 끌어 주세요!','이미 배불러요!','냠냠…','맛있었어요!','더 쓰다듬어 주세요!','공을 쫓아갈게요!','공을 가져왔어요!','좋은 아침!','쿨쿨… 잘 자요.','입에 더 가까이 가져와 주세요.','돌보기는 무료예요. 포만감은 약 6시간에 100에서 0으로 줄고 배고파도 불이익은 없어요.','이 기기에 저장됨','저장할 수 없어 이번에만 기록해요.'],
    vi: ['Phòng của {name}','Dùng thử','Độ no','Tâm trạng','Cho ăn','Vuốt ve','Chơi','Ngủ','Đánh thức',
      'Nhấn giữ và vuốt đầu mình. Kéo cơm đến miệng nhé!','Mình no rồi!','Nhăm nhăm…','Ngon quá!','Vuốt nữa đi!','Mình đuổi bóng nhé!','Mình mang bóng về rồi!','Chào buổi sáng!','Khò khò… Ngủ ngon.','Đưa lại gần miệng hơn nhé.','Chăm sóc miễn phí. Độ no giảm từ 100 xuống 0 sau khoảng 6 giờ. Không bị phạt khi đói.','Đã lưu trên thiết bị','Không thể lưu, chỉ ghi trong phiên này.'],
    ne: ['{name}को कोठा','परीक्षण','पेट भराइ','मुड','खुवाऊ','सुमसुम्याऊ','खेल','सुताऊ','ब्युँझाऊ',
      'टाउको थिचिराखेर सुमसुम्याऊ। खाना मुखसम्म तान!','मेरो पेट भरिसक्यो!','चपाउँदै छु…','मिठो भयो!','अझै सुमसुम्याऊ!','बलको पछि जान्छु!','बल ल्याएँ!','शुभ प्रभात!','घुर्र… शुभ रात्री।','मुखको अलि नजिक ल्याऊ।','हेरचाह निःशुल्क छ। करिब ६ घण्टामा पेट भराइ १०० बाट ० हुन्छ। भोक लाग्दा सजाय छैन।','यही उपकरणमा सुरक्षित','सुरक्षित गर्न सकिएन। यो सत्रका लागि मात्र।'],
    id: ['Kamar {name}','Uji coba','Kenyang','Suasana hati','Beri makan','Elus','Main','Tidur','Bangunkan',
      'Tekan lama dan usap kepalaku. Seret makanan ke mulutku!','Aku sudah kenyang!','Nyam nyam…','Enak sekali!','Elus lagi, ya!','Aku kejar bolanya!','Bolanya kubawa kembali!','Selamat pagi!','Zzz… Selamat malam.','Dekatkan lagi ke mulutku.','Perawatan gratis. Tingkat kenyang turun dari 100 ke 0 dalam sekitar 6 jam. Tidak ada hukuman saat lapar.','Tersimpan di perangkat ini','Tidak dapat menyimpan. Hanya untuk sesi ini.']
  };
  function labels() {
    const [title, ...rest] = words[IJC.i18n?.lang || 'ja'] || words.en;
    return [title.replace('{name}', () => IJC.Shiba?.name || 'しばこし'), ...rest];
  }

  const art = `<svg viewBox="0 0 340 224" role="img">
    <rect width="340" height="224" fill="#ffebc8"/>
    <path d="M0 158H340V224H0Z" fill="#eab583"/>
    <path d="M0 161H340M0 190H340M45 161L20 224M295 161L320 224" stroke="#d6996b" stroke-width="2"/>
    <rect x="104" y="9" width="132" height="112" rx="43" fill="#96dada" stroke="#fffaf0" stroke-width="8"/>
    <path d="M170 8V90M103 57H237" stroke="#fffaf0" stroke-width="5"/>
    <circle cx="202" cy="33" r="12" fill="#ffef93"/>
    <path d="M20 142Q-4 106 28 134Q14 87 36 106L35 133Q62 97 52 129L38 146" fill="#709e69"/>
    <path d="M16 140H52L46 168H22Z" fill="#c26a43"/>
    <ellipse cx="170" cy="188" rx="129" ry="27" fill="#fff0cc"/>
    <ellipse cx="170" cy="188" rx="118" ry="22" fill="#72b6a5"/>
    <g class="sk-runner">
    <ellipse cx="174" cy="186" rx="77" ry="11" fill="#417d73"/>
    <g class="sk-dog" stroke="#713f2c" stroke-width="3.5" stroke-linejoin="round">
      <g class="sk-tail">
      <path d="M222 157C275 187 298 112 257 111C227 110 233 143 251 139Q263 136 258 126" fill="#db8238"/>
      <path d="M249 140Q265 141 258 126" fill="none" stroke="#fff0d2" stroke-width="8" stroke-linecap="round"/>
      </g>
      <ellipse class="sk-foot" cx="131" cy="178" rx="21" ry="12" fill="#fff2d9"/>
      <ellipse class="sk-foot" cx="209" cy="178" rx="21" ry="12" fill="#fff2d9"/>
      <path d="M102 91Q87 7 118 36L147 58Q171 51 194 58L222 36Q253 7 238 91
        C272 139 242 183 170 183C98 183 68 139 102 91Z" fill="#e99545"/>
      <g stroke="none">
        <path d="M109 78L108 47L130 65M231 78L232 47L210 65" fill="#ffb29a"/>
        <path d="M94 118Q116 143 148 119Q170 101 192 119Q224 143 246 118
          Q245 164 201 174Q170 184 139 174Q95 165 94 118" fill="#fff1d4"/>
        <ellipse cx="119" cy="126" rx="12" ry="6" fill="#ff9882"/>
        <ellipse cx="221" cy="126" rx="12" ry="6" fill="#ff9882"/>
        <path d="M125 90Q134 73 144 87Q141 94 125 90M215 90Q206 73 196 87Q199 94 215 90" fill="#fff1d4"/>
        <g class="sk-awake" fill="#402924">
          <ellipse cx="136" cy="108" rx="7" ry="9"/><ellipse cx="204" cy="108" rx="7" ry="9"/>
          <circle cx="138" cy="105" r="2.5" fill="white"/><circle cx="206" cy="105" r="2.5" fill="white"/>
        </g>
        <path d="M161 118Q170 113 179 118Q178 126 170 127Q162 126 161 118" fill="#402924"/>
      </g>
      <path class="sk-closed" d="M126 108Q136 119 146 108M194 108Q204 119 214 108" fill="none"/>
      <path class="sk-joy" d="M125 110q10-15 21 0M194 110q10-15 21 0" fill="none" stroke-linecap="round"/>
      <g class="sk-jaw">
        <path d="M158 131Q170 163 182 131Z" fill="#863833"/>
        <ellipse cx="170" cy="142" rx="7" ry="5" fill="#ff9595" stroke="none"/>
      </g>
      <path d="M170 126Q165 138 156 130M170 126Q175 138 184 130" fill="none" stroke-linecap="round"/>
      <ellipse cx="109" cy="154" rx="13" ry="16" fill="#fff1d4"/>
      <ellipse cx="231" cy="154" rx="13" ry="16" fill="#fff1d4"/>
    </g>
    </g>
    <g class="sk-fetch">
      <circle r="16" fill="#ef6646" stroke="#853d2a" stroke-width="2"/>
      <path d="M-13-8Q0 0-13 8M13-8Q0 0 13 8" stroke="#fff4ce" stroke-width="4" fill="none"/>
      <circle cx="-4" cy="-9" r="3" fill="#ffc28e"/>
    </g>
    <g class="sk-bite">
      <path d="M-17 3L-7-12Q0-20 7-12L17 3Q22 15 9 15H-9Q-22 15-17 3Z" fill="white" stroke="#805439" stroke-width="2"/>
      <rect x="-7" y="2" width="14" height="14" rx="2" fill="#264e42"/>
    </g>
    <text class="sk-fx" x="263" y="78" font-size="29" fill="#ab4138" aria-hidden="true"></text>
  </svg>`;

  IJC.screens.shibbakoshi = {
    nav: 'home', title: () => labels()[0],
    render(root, options = {}) {
      restore();
      decay();
      const [title,preview,food,mood,feed,pet,play,sleep,wake,tip,full,chewing,yum,happy,
        chase,returned,morning,night,closer,help,saved,unsaved] = labels();
      const compact = options?.compact === true;
      root.innerHTML = `<section class="sk-room${compact?' sk-compact':''}">
        <header><h2></h2><small>${preview}</small></header>
        <div class="sk-scene">${art}</div>
        <p class="sk-talk" role="status" aria-live="polite"></p>
        <div class="sk-drag-food" aria-hidden="true">🍙</div>
        ${[['food',food],['mood',mood]].map(([id,label]) =>
          `<label>${label}<progress class="sk-${id}" max="100"></progress><b></b></label>`).join('')}
        <div class="sk-actions">${[feed,pet,play,sleep].map((name,i) =>
          `<button type="button" data-care="${i}"><span aria-hidden="true">${['🍙','🖐️','⚽','🌙'][i]}</span><strong>${name}</strong></button>`).join('')}</div>
        <footer>${help}<br><span></span></footer>
      </section>`;
      const room = root.querySelector('.sk-room');
      const buttons = room.querySelectorAll('button');
      const scene = room.querySelector('.sk-scene');
      const svg = scene.querySelector('svg');
      const ghost = room.querySelector('.sk-drag-food');
      room.querySelector('h2').textContent = title;
      svg.setAttribute('aria-label',title);
      let gesture, timer, disposed = false;
      function reset() {
        clearTimeout(timer);
        room.classList.remove('sk-stroking','sk-eating','sk-petting','sk-playing','sk-offer','sk-ready');
        room.querySelector('.sk-fx').textContent = state.asleep ? 'Zzz' : '';
      }
      function animate(i) {
        if (i === 3) return;
        // Restart even when the same action is repeated.
        void scene.offsetWidth;
        room.classList.add(['sk-eating','sk-petting','sk-playing'][i]);
        timer = setTimeout(() => {
          reset();
          if (i === 0) {
            draw(yum,'♥');
            animate(1);
          } else draw(i === 2 ? returned : tip);
        }, [1800,1600,3200][i]);
      }
      function meters() {
        for (const id of ['food','mood']) {
          const bar = room.querySelector('.sk-' + id);
          bar.value = state[id];
          bar.nextElementSibling.textContent = state[id] + '%';
        }
      }
      function draw(message, effect = '') {
        room.classList.toggle('sk-sleep', state.asleep);
        room.querySelector('.sk-fx').textContent = state.asleep ? 'Zzz' : effect;
        const text = state.asleep ? night : message;
        room.querySelector('.sk-talk').textContent = IJC.Shiba?.speech?.(text) ?? text;
        meters();
        buttons.forEach((b,i) => { b.disabled = i < 3 && state.asleep; });
        buttons[3].querySelector('strong').textContent = state.asleep ? wake : sleep;
        buttons[3].querySelector('span').textContent = state.asleep ? '☀️' : '🌙';
        room.querySelector('footer span').textContent = local ? saved : unsaved;
      }
      buttons.forEach((button,i) => {
        button.onclick = e => {
          if (disposed || gesture || (state.asleep && i !== 3)) return;
          if (i === 0 && e?.detail && suppressClick) return;
          if (i === 1 && e?.detail) { draw(tip); return; }
          reset();
          decay();
          if (i === 0 && state.food === 100) { draw(full); return; }
          state = {
            ...state,
            foodAt: i === 0 ? Date.now() : state.foodAt,
            food: Math.min(100, state.food + (i === 0 ? 20 : 0)),
            mood: Math.min(100, state.mood + [0,10,15,0][i]),
            asleep: i === 3 && !state.asleep
          };
          save();
          if (i === 0) refresh();
          draw([chewing, IJC.Shiba?.say(7) || happy,chase,morning][i],
            ['♪','♥','','☀'][i]);
          animate(i);
        };
      });
      let suppressClick = false;
      function insideHead(e) {
        const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        return Math.hypot((p.x-170)/78,(p.y-86)/48) <= 1;
      }
      function move(e) {
        const g = gesture;
        if (!g || e.pointerId !== g.id) return;
        if (!g.moved && Math.hypot(e.clientX-g.x,e.clientY-g.y) < 6) return;
        if (!g.food) {
          if (e.type !== 'pointermove' || e.timeStamp-g.start < 180 || !insideHead(e)) return;
          g.moved = true;
          room.classList.add('sk-stroking');
          return;
        }
        g.moved = true;
        suppressClick = true;
        const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        g.hit = Math.hypot(point.x-170,point.y-136) <= 36;
        room.classList.add('sk-offer');
        room.classList.toggle('sk-ready',g.hit);
        const box = room.getBoundingClientRect();
        ghost.style.left = (e.clientX-box.left-room.clientLeft)+'px';
        ghost.style.top = (e.clientY-box.top-room.clientTop)+'px';
      }
      function end(e) {
        const g = gesture;
        if (!g || g.id !== e.pointerId) return;
        if (e.type === 'pointerup') move(e);
        gesture = null;
        reset();
        if (e.type !== 'pointerup') {
          if (g.food) suppressClick = true;
          draw(tip);
        } else if (!g.food) {
          if (g.moved) buttons[1].onclick();
          else draw(tip);
        }
        else if (g.hit) buttons[0].onclick();
        else draw(g.moved ? closer : tip);
      }
      for (const target of [buttons[0], scene]) {
        target.addEventListener('pointerdown', e => {
          if (disposed || gesture || state.asleep || !e.isPrimary || e.button !== 0) return;
          if (target === scene && (!insideHead(e) || room.classList.contains('sk-playing'))) return;
          target.setPointerCapture(e.pointerId);
          reset();
          suppressClick = false;
          gesture = {id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,food:target===buttons[0]};
        });
        target.addEventListener('pointermove', move);
        for (const name of ['pointerup','pointercancel','lostpointercapture'])
          target.addEventListener(name,end);
      }
      draw(tip);
      let clock;
      function refresh() {
        clearTimeout(clock);
        if (disposed || document.hidden) return;
        decay();
        meters();
        if (state.food) clock = setTimeout(refresh, Math.max(1,state.foodAt+step-Date.now()));
      }
      document.addEventListener('visibilitychange',refresh);
      refresh();
      return () => {
        disposed = true;
        gesture = null;
        reset();
        clearTimeout(clock);
        document.removeEventListener('visibilitychange',refresh);
      };
    }
  };
})();
