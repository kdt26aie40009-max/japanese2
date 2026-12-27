(() => {
  'use strict';
  const api = IJC.Lens;
  const {esc,plain,shuffle} = IJC.ui;
  const key = 'ijc.lens.history.v1';
  IJC.screens.lens = {nav:'home',title:()=>api.labels()[0],render};
  function render(root) {
    const [title,camera,image,voice,translate,capture,stop,historyTitle,remember,map,
      possible,unknown,partial,failed,guide,offline,busy,quiz,placeholder,listen,clear] = api.labels();
    const t = IJC.t;
    const btn = (id,label,primary=false)=>`<button type="button" class="btn btn-${primary?'primary':'secondary'}" data-l="${id}">${esc(label)}</button>`;
    const lang = IJC.i18n.lang;
    root.innerHTML = IJC.ui.head(title,'#/')+`
      <section class="lens">
        <div class="card">
          <p>🐕 <strong>${esc(IJC.Shiba?.name || 'しばこし')}</strong>　${esc(guide)}</p>
          <div class="lens-row">${btn('camera','📷 '+camera,true)}${btn('image','▧ '+image)}${btn('mic','🎙 '+voice)}</div>
          <input hidden type="file" accept="image/jpeg,image/webp,image/png">
          <div class="lens-view" hidden><video muted playsinline></video><output></output></div>
          <div class="lens-row" data-controls hidden>${btn('capture','◉ '+capture,true)}${btn('stop',stop)}</div>
          <textarea lang="ja" maxlength="500" rows="3" autocomplete="off" spellcheck="false" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"></textarea>
          <div class="lens-row">日本語 → <select aria-label="${esc(translate)}">${IJC.data.languages.map(l=>`<option value="${l.code}">${esc(l.name)}</option>`).join('')}</select>
          ${btn('go',translate,true)}${btn('speak','🔊 '+listen)}</div>
          <label><input type="checkbox"> ${esc(remember)}</label>
          <div role="status"></div>
        </div>
        <div data-result></div><div data-place></div>
        <div class="card"><div class="lens-row"><a class="btn btn-secondary" href="#/words">📒 ${esc(t('learn.words'))}</a>${btn('quiz',quiz)}</div>
        <div data-quiz></div><details><summary>${esc(historyTitle)}</summary><div data-history></div></details>
        <p class="small muted" data-net></p></div>
      </section>`;
    const host = root.querySelector('.lens'), $ = s=>host.querySelector(s);
    const input = $('textarea'), target = $('select'), status = $('[role=status]');
    const result = $('[data-result]'), place = $('[data-place]'), video = $('video');
    target.value = lang==='ja'?'en':lang;
    const net = ()=> $('[data-net]').textContent = (navigator.onLine?'● ':'Offline · ')+offline;
    net();
    let history = [], run = 0, stream, mic, timer, deadline, worker, controller;
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(stored)) history = stored.filter(h=>typeof h?.text==='string' && typeof h.value==='string').slice(0,20);
    } catch { /* Storage is optional. */ }
    function list() {
      $('[data-history]').innerHTML = history.map((h,i)=>`<p>${btn('h'+i,h.text+' → '+h.value)} ${btn('d'+i,t('common.delete'))}</p>`).join('')+(history.length?btn('clear',clear):'—');
    }
    function persist() {
      try {
        if (history.length) localStorage.setItem(key,JSON.stringify(history));
        else localStorage.removeItem(key);
      } catch { status.textContent = failed; }
      list();
    }
    list();
    function halt() {
      ++run;
      clearTimeout(timer);
      clearTimeout(deadline);
      stream?.getTracks().forEach(track=>track.stop());
      stream = null;
      video.srcObject = null;
      if (mic) { mic.onend = mic.onerror = mic.onresult = null; mic.abort(); mic = null; }
      worker?.then(w=>w.close()).catch(()=>{});
      worker = null;
      $('.lens-view').hidden = $('[data-controls]').hidden = true;
      $('output').textContent = status.textContent = '';
    }
    function showPlace(p) {
      const pick = obj=>plain(obj?.[target.value] || obj?.en || obj?.ja);
      const name = p.pref.name.ja;
      const query = p.type && p.type!=='touristSpot' ? name : p.word;
      const url = 'https://www.openstreetmap.org/search?query='+encodeURIComponent(query);
      const culture = ({'19':'fujisan','22':'fujisan','26':'kyoto','01':'hokkaido','47':'okinawa'})[p.pref.id];
      place.innerHTML = `<article class="card"><h3>📍 ${esc(p.word)} · ${esc(pick(p.pref.name))}</h3>
        <p>${esc(pick(p.area))}</p><p>${esc(pick(p.info))}</p>
        <div class="lens-row">${btn('map',map)}
        <a href="${esc(url)}" target="_blank" rel="noreferrer">OpenStreetMap ↗ ${esc(query)}</a>
        <a href="#/culture${culture?'/'+culture:''}">${esc(t('nav.culture'))}</a>
        ${p.tour?`<a href="#/guide/${p.tour}">3D · ${esc(t('guide.title'))}</a>`:''}</div>
        <div data-japan-map hidden></div></article>`;
      $('[data-l=map]').onclick = ()=>{
        const box = $('[data-japan-map]');
        box.hidden = !box.hidden;
        if (box.childElementCount) return;
        IJC.mountJapanMap(box,id=>`<a href="#/guide/${id}">3D →</a>`);
        box.querySelector('[data-tile="'+p.pref.id+'"]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}));
      };
    }
    function gloss(p) {
      if (!p.meanings) return '';
      const value = p.meanings[target.value] || (target.value==='ja' &&
        (p.info?.ja || (typeof p.note==='string' && p.note) || p.reading));
      return plain(value || (p.meanings.en && 'EN · '+p.meanings.en) || (p.meanings.ja && 'JA · '+p.meanings.ja));
    }
    function reset() {
      controller?.abort();
      result.replaceChildren();
      place.replaceChildren();
    }
    async function analyze(save=true) {
      reset();
      const text = input.value.trim();
      if (!text) return;
      controller = new AbortController();
      const {signal} = controller;
      const parts = api.lookup(text);
      const hits = [...new Set(parts.filter(p=>p.meanings))];
      const exact = parts.length===1 && parts[0].meanings?.[target.value];
      const fallback = parts.map(p=>gloss(p)||p.word+' ?').join(' · ');
      const ruby = parts.map(p=>p.reading?`<ruby>${esc(p.word)}<rt>${esc(p.reading)}</rt></ruby>`:esc(p.word)).join('');
      result.innerHTML = `<article class="card"><h2 lang="ja">${ruby}</h2>
        <strong data-value></strong><p class="small muted" data-note></p>
        <div class="lens-row"></div></article>`;
      const row = result.querySelector('.lens-row');
      function add(word,reading,value) {
        const b = document.createElement('button');
        b.className = 'btn btn-secondary btn-small';
        b.textContent = '＋ '+word+' · '+t('words.add');
        b.onclick = ()=>status.textContent = t(IJC.words.add(word,reading,value).ok?'words.added':'words.exists');
        row.append(b);
      }
      for (const h of hits.slice(0,16)) add(h.word,h.reading,gloss(h));
      const locations = hits.filter(h=>h.pref);
      if (locations.length) {
        showPlace(locations[0]);
        if (locations.length>1) for (const p of locations) {
          const b = document.createElement('button');
          b.className = 'btn btn-secondary';
          b.textContent = '📍 '+p.word;
          b.onclick = ()=>showPlace(p);
          row.append(b);
        }
      } else place.textContent = unknown;
      const value = $('[data-value]'), note = $('[data-note]');
      value.textContent = fallback;
      if (!exact) note.textContent = partial;
      let full = '';
      if (!exact) try { full = await api.translate(text,target.value,signal); } catch { /* dictionary stays usable */ }
      if (signal.aborted) return;
      if (full) { value.textContent = full; note.textContent = fallback; }
      if (!hits.some(h=>h.word===text)) add(text,'',full || (hits.length?fallback:''));
      if (save && $('input[type=checkbox]').checked) {
        history = [{text,value:value.textContent,lang:target.value},...history].slice(0,20);
        persist();
      }
    }
    function fail(id) {
      if (id!==run) return;
      halt();
      status.textContent = failed;
    }
    async function scan(canvas,id,live) {
      status.textContent = busy+'…';
      deadline = setTimeout(()=>fail(id),60000);
      try {
        const engine = await (worker ||= api.createOCR());
        if (id!==run) return;
        const text = await engine.read(canvas);
        if (id!==run) return;
        clearTimeout(deadline);
        if (live) {
          $('output').textContent = text+'  '+api.lookup(text).map(gloss).filter(Boolean).join(' · ');
          timer = setTimeout(()=>{
            if (id!==run) return;
            try { scan(api.frame(video),id,true); } catch { fail(id); }
          },1200);
          return;
        }
        const hint = api.lookup(text).some(p=>p.pref)?'':await api.candidate(canvas);
        if (id!==run) return;
        halt();
        const captured = run;
        input.value = text;
        await analyze();
        if (captured!==run) return;
        if (hint) {
          place.innerHTML = btn('hint',possible+' · '+hint);
          $('[data-l=hint]').onclick = ()=>showPlace(api.lookup(hint)[0]);
        } else if (!text) status.textContent = unknown+' · '+placeholder;
      } catch { fail(id); }
    }
    async function command(action) {
      if (!action) return;
      if (action==='clear') { history=[]; persist(); return; }
      if (/^d\d+$/.test(action)) { history.splice(+action.slice(1),1); persist(); return; }
      if (action==='quiz') { ask(); return; }
      if (action==='speak') {
        if (!input.value || !api.speak(input.value)) status.textContent = failed;
        return;
      }
      if (!['camera','capture','stop','mic','image','go'].includes(action) && !/^h\d+$/.test(action)) return;
      let shot;
      try { if (action==='capture') shot = api.frame(video); }
      catch { return fail(run); }
      halt();
      const id = run;
      try {
        if (action==='go') return await analyze();
        if (action==='image') return $('input[type=file]').click();
        if (action==='capture') return shot ? scan(shot,id,false) : fail(id);
        if (action==='camera') {
          const tracks = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
          if (id!==run) return tracks.getTracks().forEach(t=>t.stop());
          stream = tracks;
          for (const track of stream.getTracks()) track.onended = ()=>fail(id);
          video.srcObject = tracks;
          $('.lens-view').hidden = $('[data-controls]').hidden = false;
          $('[data-l=capture]').hidden = false;
          await video.play();
          if (id===run) scan(api.frame(video),id,true);
        }
        if (action==='mic') {
          const device = await api.microphone();
          if (id!==run) return;
          mic = device;
          mic.onresult = e=>{
            if (id!==run) return;
            input.value = e.results[0][0].transcript.slice(0,500);
            halt();
            analyze();
          };
          mic.onend = mic.onerror = ()=>fail(id);
          mic.start();
          $('[data-controls]').hidden = false;
          $('[data-l=capture]').hidden = true;
          status.textContent = '🎙 …';
        }
        if (/^h\d+$/.test(action)) {
          const h = history[+action.slice(1)];
          input.value = h.text;
          target.value = h.lang;
          await analyze(false);
        }
      } catch { fail(id); }
    }
    function ask() {
      const box = $('[data-quiz]');
      const words = shuffle(IJC.Store.state.words.filter(w=>w.meaning || w.reading));
      if (!words.length) { box.textContent = '＋ '+t('words.add'); return; }
      const answer = words[0], meaning = w=>w.meaning || w.reading;
      const choices = shuffle([...new Set(words.map(meaning))].slice(0,4));
      box.innerHTML = '<h3>'+esc(answer.word)+'</h3>';
      function reveal(correct) {
        box.textContent = (choices.length===1?'':correct?'✓ ':'✗ ')+answer.word+' · '+answer.reading+' · '+meaning(answer);
        box.insertAdjacentHTML('beforeend',btn('quiz',t('quiz.next')));
      }
      for (const v of choices) {
        const b = document.createElement('button');
        b.className = 'btn btn-secondary';
        b.textContent = choices.length===1?'？':v;
        b.onclick = ()=>reveal(v===meaning(answer));
        box.append(b);
      }
    }
    host.onclick = e=>command(e.target.closest('[data-l]')?.dataset.l);
    $('input[type=file]').onchange = async e=>{
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      halt();
      const id = run;
      try {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw Error('format');
        const bitmap = await createImageBitmap(file);
        try { if (id===run) scan(api.frame(bitmap),id,false); }
        finally { bitmap.close(); }
      } catch { fail(id); }
    };
    input.oninput = ()=>{ halt(); reset(); };
    target.onchange = ()=>analyze(false);
    const hide = ()=>{ if (document.hidden) halt(); };
    document.addEventListener('visibilitychange',hide);
    window.addEventListener('pagehide',halt);
    window.addEventListener('online',net);
    window.addEventListener('offline',net);
    return ()=>{
      halt();
      reset();
      window.speechSynthesis?.cancel();
      document.removeEventListener('visibilitychange',hide);
      window.removeEventListener('pagehide',halt);
      window.removeEventListener('online',net);
      window.removeEventListener('offline',net);
    };
  }
})();
