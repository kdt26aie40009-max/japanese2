/** Independent pet prototype. No timer, clock, rewards or Store writes. */
(() => {
  'use strict';
  const key = 'ijc-shibbakoshi-trial-v1';
  const initial = { food: 60, mood: 65, asleep: false };
  let state = initial;
  let local = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && [saved.food, saved.mood].every(n => Number.isInteger(n) && n >= 0 && n <= 100)
        && typeof saved.asleep === 'boolean')
      state = {food:saved.food, mood:saved.mood, asleep:saved.asleep};
  } catch { local = false; }

  const art = `<svg viewBox="0 0 340 224" role="img" aria-label="丸い柴犬のｼｯﾊﾞｺｼ">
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
    <ellipse cx="174" cy="186" rx="77" ry="11" fill="#417d73"/>
    <g class="sk-pup" stroke="#713f2c" stroke-width="3.5" stroke-linejoin="round">
      <path d="M222 157C275 187 298 112 257 111C227 110 233 143 251 139Q263 136 258 126" fill="#db8238"/>
      <path d="M249 140Q265 141 258 126" fill="none" stroke="#fff0d2" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="131" cy="178" rx="21" ry="12" fill="#fff2d9"/>
      <ellipse cx="209" cy="178" rx="21" ry="12" fill="#fff2d9"/>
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
      <path d="M170 126Q165 138 156 130M170 126Q175 138 184 130" fill="none" stroke-linecap="round"/>
      <ellipse cx="109" cy="154" rx="13" ry="16" fill="#fff1d4"/>
      <ellipse cx="231" cy="154" rx="13" ry="16" fill="#fff1d4"/>
    </g>
    <text class="sk-fx" x="263" y="78" font-size="29" fill="#ab4138" aria-hidden="true"></text>
  </svg>`;

  IJC.screens.shibbakoshi = {
    nav: 'home', title: () => 'ｼｯﾊﾞｺｼのおへや',
    render(root) {
      root.innerHTML = `<section class="sk-room">
        <header><h2>ｼｯﾊﾞｺｼのおへや</h2><small>おためし</small></header>
        <div class="sk-scene">${art}</div>
        <p class="sk-talk" role="status" aria-live="polite"></p>
        ${[['food','満腹度'],['mood','ごきげん度']].map(([id,label]) =>
          `<label>${label}<progress class="sk-${id}" max="100"></progress><b></b></label>`).join('')}
        <div class="sk-actions">${['ご飯','なでる','遊ぶ','寝かせる'].map((name,i) =>
          `<button type="button" data-care="${i}"><span aria-hidden="true">${['🍙','🖐️','⚽','🌙'][i]}</span><strong>${name}</strong></button>`).join('')}</div>
        <footer>お世話は無料。お休みしても数値は下がりません。<br><span></span></footer>
      </section>`;
      const room = root.querySelector('.sk-room');
      const buttons = room.querySelectorAll('button');
      function draw(message, effect = '') {
        room.classList.toggle('sk-sleep', state.asleep);
        room.querySelector('.sk-fx').textContent = state.asleep ? 'Zzz' : effect;
        room.querySelector('.sk-talk').textContent = state.asleep ? 'すやすや… おやすみコシ。' : message;
        for (const id of ['food','mood']) {
          const bar = room.querySelector('.sk-' + id);
          bar.value = state[id];
          bar.nextElementSibling.textContent = state[id] + '%';
        }
        buttons.forEach((b,i) => { b.disabled = i < 3 && state.asleep; });
        buttons[3].querySelector('strong').textContent = state.asleep ? '起こす' : '寝かせる';
        buttons[3].querySelector('span').textContent = state.asleep ? '☀️' : '🌙';
        room.querySelector('footer span').textContent = local ? 'この端末に保存・数値は仮設定' : '保存できないため、この画面の利用中のみ記録';
      }
      buttons.forEach((button,i) => {
        button.onclick = () => {
          if (state.asleep && i !== 3) return;
          const full = state.food === 100;
          state = {
            food: Math.min(100, state.food + (i === 0 ? 20 : 0)),
            mood: Math.min(100, state.mood + [0,10,15,0][i]),
            asleep: i === 3 && !state.asleep
          };
          try { localStorage.setItem(key, JSON.stringify(state)); local = true; }
          catch { local = false; }
          draw([full ? 'おなかいっぱいだワン！' : 'おにぎり、おいしいワン！',
            'もっとなでてほしいコシ♪','ボールを追いかけたワン！','おはようコシ！'][i],
            ['🍙','♥','⚽','☀'][i]);
        };
      });
      const scene = room.querySelector('.sk-scene');
      let stroke = null, happyTimer = 0;
      scene.addEventListener('pointerdown', (e) => {
        if (state.asleep || (e.pointerType === 'mouse' && e.button !== 0)) return;
        stroke = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, at: performance.now() };
        try { scene.setPointerCapture(e.pointerId); } catch {}
      });
      scene.addEventListener('pointermove', (e) => {
        if (!stroke || stroke.id !== e.pointerId) return;
        if (Math.hypot(e.clientX - stroke.x, e.clientY - stroke.y) > 5 && performance.now() - stroke.at > 180) {
          stroke.moved = true;
          scene.classList.add('sk-stroking');
        }
      });
      const finishStroke = (e) => {
        if (!stroke || stroke.id !== e.pointerId) return;
        const didPet = stroke.moved && performance.now() - stroke.at > 180;
        stroke = null;
        scene.classList.remove('sk-stroking');
        if (!didPet) return;
        state = { ...state, mood: Math.min(100, state.mood + 10) };
        try { localStorage.setItem(key, JSON.stringify(state)); local = true; } catch { local = false; }
        draw(IJC.Shiba?.say(7) || 'なでてくれてうれしいコシ！', '♥');
        room.classList.add('sk-petting');
        clearTimeout(happyTimer);
        happyTimer = setTimeout(() => room.classList.remove('sk-petting'), 1800);
      };
      scene.addEventListener('pointerup', finishStroke);
      scene.addEventListener('pointercancel', finishStroke);
      draw('今日は何して遊ぶワン？');
    }
  };
})();

