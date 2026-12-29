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
          <label><input type="checkbox" data-scene> 🏯 ⛰️ ResNet-18 · ${esc(possible)} · ↓ 23 MB</label>
          <div class="lens-view" hidden><video muted playsinline></video><output></output></div>
          <div class="lens-row" data-controls hidden>${btn('capture','◉ '+capture,true)}${btn('stop',stop)}</div>
          <div data-photo hidden></div>
          <textarea lang="ja" rows="3" autocomplete="off" spellcheck="false" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"></textarea>
          <div class="lens-row">日本語 → <select aria-label="${esc(translate)}">${IJC.data.languages.map(l=>`<option value="${l.code}">${esc(l.name)}</option>`).join('')}</select>
          ${btn('go',translate,true)}${btn('speak','🔊 '+listen)}</div>
          <div data-photo-settings></div>
          <details data-model></details>
          <div data-pack hidden><p class="small">${esc(api.packLabel())}</p>
            ${btn('packText','↓ '+translate)} ${btn('packMic','↓ '+voice+' 日本語')}</div>
          <div data-alternatives class="lens-row" hidden></div>
          <label><input type="checkbox" data-remember> ${esc(remember)}</label>
          <div role="status"></div>
        </div>
        <div data-result></div><div data-place></div>
        <div class="card"><div class="lens-row"><a class="btn btn-secondary" href="#/words">📒 ${esc(t('learn.words'))}</a>${btn('quiz',quiz)}</div>
        <div data-quiz></div><details><summary>${esc(historyTitle)}</summary><div data-history></div></details>
        <p class="small muted" data-net></p>
        <p class="small muted">地名 · 日本郵便 ／ 読み ·
          <a href="https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project" target="_blank" rel="noreferrer">JMdict</a>
          © Electronic Dictionary Research and Development Group
          (<a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noreferrer">EDRDG</a>)
          · 漢字・読みを抽出 · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
        </p></div>
      </section>`;
    const host = root.querySelector('.lens'), $ = s=>host.querySelector(s);
    const input = $('textarea'), target = $('select'), status = $('[role=status]');
    const result = $('[data-result]'), place = $('[data-place]'), video = $('video');
    target.value = lang==='ja'?'en':lang;
    const stopModel=api.mountModel($('[data-model]'),input,target,(save,model)=>{
      halt();
      refreshPacks();
      return analyze(save,model);
    });
    api.loadPlaces();
    let packVersion = 0;
    async function refreshPacks() {
      const version = ++packVersion;
      $('[data-pack]').hidden = true;
      if (!navigator.onLine) return;
      for (const kind of ['text','mic']) {
        const b = $(kind==='mic'?'[data-l=packMic]':'[data-l=packText]');
        let available;
        try { available = await api.pack(kind,target.value); } catch {}
        if (version!==packVersion) return;
        b.hidden = available!=='downloadable';
        if (kind==='text') b.textContent = '↓ '+translate+' · '+target.selectedOptions[0]?.textContent;
      }
      $('[data-pack]').hidden = !host.querySelector('[data-pack] button:not([hidden])');
    }
    const net = ()=>{
      $('[data-net]').textContent = (navigator.onLine?'● ':'Offline · ')+offline;
      refreshPacks();
    };
    net();
    let history = [], run = 0, stream, mic, timer, deadline, worker, controller, preview, scene;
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
    let detector;
    const photo=api.mountPhoto(host,(canvas,x,y)=>{
      halt(); reset();
      scan(canvas,run,false,x,y);
    },()=>{halt();reset();});
    function halt() {
      detector?.abort();
      controller?.abort();
      ++run;
      clearTimeout(timer);
      clearTimeout(deadline);
      preview?.abort();
      scene?.abort();
      preview = null;
      $('[data-alternatives]').hidden = true;
      $('[data-alternatives]').replaceChildren();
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
      const query = p.type && p.type!=='touristSpot' ? name : p.canonical || p.word;
      const url = 'https://www.openstreetmap.org/search?query='+encodeURIComponent(query);
      const culture = ({'19':'fujisan','22':'fujisan','26':'kyoto','01':'hokkaido','47':'okinawa'})[p.pref.id];
      place.innerHTML = `<article class="card"><h3>📍 ${esc(possible)} · ${esc(p.canonical || p.word)} · ${esc(pick(p.pref.name))}</h3>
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
        IJC.mountJapanMap(box,id=>{
          const spot = IJC.data.tourism.spots.find(s=>s.id===id);
          return `<a class="jp-guide-link" href="#/guide/${esc(id)}">3D · ${esc(plain(spot.title))} →</a>`;
        });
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
    const readingOf = parts=>parts.map(p=>p.reading || p.word).join('');
    const partialOf = parts=>parts.map(p=>gloss(p)||p.word+' ?').join(' · ');
    let lastPreview = '';
    function previewText(text,element) {
      const stamp = target.value+'|'+text;
      if (preview && lastPreview===stamp) return;
      lastPreview = stamp;
      preview?.abort();
      preview = new AbortController();
      const {signal} = preview;
      const parts = api.lookup(text);
      const reading = readingOf(parts);
      const lines = [text,reading!==text?reading:''].filter(Boolean);
      const local = api.sentence(text,target.value);
      element.textContent = [...lines,local || partialOf(parts)].join('\n');
      if (!text || local) return;
      api.translate(text,target.value,signal).then(value=>{
        if (!signal.aborted && value) element.textContent = [...lines,value].join('\n');
      }).catch(()=>{});
    }
    async function analyze(save=true,model=null) {
      reset();
      const text = input.value.trim();
      if (!text) return;
      controller = new AbortController();
      const {signal} = controller;
      const parts = api.lookup(text);
      if (!model && !api.placesReady && parts.some(p=>!p.meanings && /[一-龯]/.test(p.word))) {
        await api.loadPlaces();
        if (signal.aborted) return;
        parts.splice(0,parts.length,...api.lookup(text));
      }
      const hits = [...new Set(parts.filter(p=>p.meanings))];
      const exact = parts.length===1 && parts[0].meanings?.[target.value];
      const fallback = partialOf(parts);
      const reading = readingOf(parts);
      const ruby = parts.map(p=>p.reading?`<ruby>${esc(p.word)}<rt>${esc(p.reading)}</rt></ruby>`:esc(p.word)).join('');
      result.innerHTML = `<article class="card"><h2 lang="ja">${ruby}</h2>
        <p lang="ja" data-reading>${reading!==text?esc(reading):''}</p>
        <strong data-value></strong><p class="small muted" data-note></p>
        <div class="lens-row"></div></article>`;
      const row = result.querySelector('.lens-row');
      for (const p of new Set(parts.filter(p=>p.variants))) {
        const variants=document.createElement('p');
        variants.textContent=possible+' · '+p.word+' → '+p.variants.join(' / ');
        row.before(variants);
      }
      function add(word,reading,value) {
        const b = document.createElement('button');
        b.className = 'btn btn-secondary btn-small';
        const saved = ()=>{ b.disabled=true; b.textContent='✓ '+word+' · '+t('words.inBook'); };
        b.textContent = '＋ '+word+' · '+t('words.add');
        if (IJC.Store.state.words.some(w=>w.word===word)) saved();
        b.onclick = ()=>{
          status.textContent = t(IJC.words.add(word,reading,value).ok?'words.added':'words.exists');
          saved();
        };
        row.append(b);
      }
      for (const h of hits.slice(0,16)) {
        if (h.word!==text || exact) add(h.word,h.reading,gloss(h));
      }
      const locations = hits.filter(h=>h.pref).sort((a,b)=>Number(!!b.tour)-Number(!!a.tour))
        .concat(parts.flatMap(p=>p.places || [])).slice(0,12);
      if (locations.length) {
        showPlace(locations[0]);
        if (locations.length>1) for (const p of locations) {
          const b = document.createElement('button');
          b.className = 'btn btn-secondary';
          b.textContent = '📍 '+(p.postal?p.canonical+' · '+p.reading:p.word);
          b.onclick = ()=>showPlace(p);
          row.append(b);
        }
      } else place.textContent = unknown;
      const value = $('[data-value]'), note = $('[data-note]');
      value.textContent = fallback;
      if (!exact) note.textContent = partial;
      let full = '';
      if (model) full=await model('translate',text,target.value,signal);
      else if (!exact) try { full = await api.translate(text,target.value,signal); } catch { /* dictionary stays usable */ }
      if (signal.aborted) return;
      if (full) { value.textContent = full; note.textContent = model?'M2M100 · ja → '+(['my','ne'].includes(target.value)?'en → ':'')+target.value:''; }
      if (!exact || !hits.some(h=>h.word===text)) {
        const form = document.createElement('form');
        form.className = 'stack';
        form.autocomplete = 'off';
        form.innerHTML = ['word','reading','meaning'].map(field=>
          `<label class="field">${esc(t('words.'+field))}<input name="${field}" spellcheck="false" maxlength="500"></label>`
        ).join('')+`<button class="btn btn-secondary" type="submit">＋ ${esc(t('words.add'))}</button>`;
        const fields = form.elements;
        fields.word.required = true;
        fields.word.value = text;
        fields.reading.value = reading===text?'':reading;
        fields.meaning.value = full || '';
        form.onsubmit = e=>{
          e.preventDefault();
          const saved = IJC.words.add(fields.word.value,fields.reading.value,fields.meaning.value);
          status.textContent = t(saved.ok?'words.added':saved.reason==='empty'?'words.needWord':'words.exists');
          if (saved.ok) form.hidden = true;
        };
        const edit = document.createElement('details');
        edit.innerHTML = '<summary>＋ '+esc(t('words.addTitle'))+'</summary>';
        edit.append(form);
        row.after(edit);
      }
      if (save && (!model || full) && $('[data-remember]').checked) {
        history = [{text,value:value.textContent,lang:target.value},...history].slice(0,20);
        persist();
      }
    }
    function fail(id) {
      if (id!==run) return;
      halt();
      status.textContent = failed;
    }
    async function scan(canvas,id,live,x,y) {
      if (!live) {
        reset();
        input.value='';
        if (x===undefined) photo.show(canvas);
      }
      status.textContent = busy+'…';
      $('[data-controls]').hidden = false;
      $('[data-l=capture]').hidden = !live;
      deadline = setTimeout(()=>fail(id),60000);
      try {
        let text='', fallback=false;
        const mode=live?'light':photo.mode();
        if (mode!=='light') {
          detector=new AbortController();
          try {
            const lines=await api.detect(canvas,mode,detector.signal);
            if (id!==run) return;
            photo.boxes(lines,x||0,y||0);
            text=lines.map(l=>l.text).join('\n');
          } catch {
            if (id!==run) return;
            fallback=true;
          }
        }
        if (mode==='light'||fallback) {
          if (!live) photo.boxes([],0,0);
          const engine = await (worker ||= api.createOCR());
          if (id!==run) return;
          text = await engine.read(canvas,live);
        }
        if (id!==run) return;
        clearTimeout(deadline);
        if (live) {
          previewText(text,$('output'));
          timer = setTimeout(()=>{
            if (id!==run) return;
            try { scan(api.frame(video,960),id,true); } catch { fail(id); }
          },650);
          return;
        }
        const hint = api.lookup(text).some(p=>p.tour)?'':await api.candidate(canvas);
        if (id!==run) return;
        let category='';
        if (!hint && $('[data-scene]').checked) {
          scene=new AbortController();
          category=await api.scene(canvas,target.value,scene.signal).catch(()=>null);
        }
        if (id!==run) return;
        halt();
        const captured = run;
        input.value = text;
        const model=text && target.value!=='ja' && $('[data-auto-mt]').checked ? await stopModel.photo() : null;
        if (captured!==run) return;
        if (model) {
          status.textContent='M2M100 …';
          $('[data-controls]').hidden=false;
        }
        await analyze(true,model);
        if (captured!==run) return;
        $('[data-controls]').hidden=true;
        status.textContent=fallback?'PaddleOCR → Tesseract':'';
        if (hint) {
          place.insertAdjacentHTML('afterbegin',btn('hint','📷 '+possible+' · '+hint));
          $('[data-l=hint]').onclick = ()=>showPlace(api.lookup(hint)[0]);
        } else if (category) status.textContent = '📷 '+possible+' · '+category;
        else if (category===null) status.textContent = 'ResNet-18 · '+failed;
        else if (!text) status.textContent = unknown+' · '+placeholder;
      } catch { fail(id); }
    }
    async function command(action) {
      if (!action) return;
      if (action==='packMic' || action==='packText') {
        const b = $('[data-l='+action+']');
        if (b.hidden || b.disabled || !navigator.onLine) return;
        b.disabled = true;
        status.textContent = '↓ …';
        try {
          const ok = await api.pack(action==='packMic'?'mic':'text',target.value,true);
          status.textContent = ok===true?'✓':failed;
        } catch { status.textContent = failed; }
        finally { b.disabled=false; refreshPacks(); }
        return;
      }
      if (action==='clear') { history=[]; persist(); return; }
      if (/^d\d+$/.test(action)) { history.splice(+action.slice(1),1); persist(); return; }
      if (action==='quiz') { ask(); return; }
      if (action==='speak') {
        if (!input.value || !api.speak(input.value)) status.textContent = failed;
        return;
      }
      if (!['camera','capture','stop','mic','image','go'].includes(action) && !/^h\d+$/.test(action)) return;
      if (!['go','stop'].includes(action)) photo.close();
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
          $('[data-controls]').hidden = false;
          $('[data-l=capture]').hidden = true;
          const tracks = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
          if (id!==run) return tracks.getTracks().forEach(t=>t.stop());
          stream = tracks;
          for (const track of stream.getTracks()) track.onended = ()=>fail(id);
          video.srcObject = tracks;
          $('.lens-view').hidden = $('[data-controls]').hidden = false;
          $('[data-l=capture]').hidden = false;
          await video.play();
          if (id===run) scan(api.frame(video,960),id,true);
        }
        if (action==='mic') {
          const device = await api.microphone();
          if (id!==run) return;
          mic = device;
          mic.onresult = e=>{
            if (id!==run) return;
            const speech = e.results[e.resultIndex || 0];
            const options = [...new Set(Array.from(speech,a=>a.transcript.trim().slice(0,500)).filter(Boolean))].slice(0,3);
            if (!options.length) return;
            if (speech.isFinal===false) return previewText(options[0],status);
            input.value = options[0];
            halt();
            analyze();
            const choices = $('[data-alternatives]');
            choices.hidden = options.length<2;
            for (const text of options) {
              const b = document.createElement('button');
              b.className = 'btn btn-secondary btn-small';
              b.textContent = text;
              b.onclick = ()=>{ input.value=text; analyze(false); };
              choices.append(b);
            }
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
          refreshPacks();
          await analyze(false);
        }
      } catch { fail(id); }
    }
    function ask() {
      const box = $('[data-quiz]');
      const words = shuffle(IJC.Store.state.words.filter(w=>w.meaning || w.reading))
        .sort((a,b)=>(a.known||0)-(b.known||0));
      if (!words.length) { box.textContent = '＋ '+t('words.add'); return; }
      const queue = words.slice(0,10);
      let total = queue.length, missed = [], index = 0;
      function control(label,fn) {
        const b = document.createElement('button');
        b.className = 'btn btn-secondary';
        b.textContent = label;
        b.onclick = fn;
        box.append(b);
      }
      function next() {
        const answer = queue.shift();
        if (!answer) {
          box.textContent = t('words.reviewDone')+' '+(total-missed.length)+' / '+total;
          if (missed.length) control('↻ '+t('words.notYet')+' · '+missed.length,()=>{
            queue.push(...shuffle(missed));
            total = queue.length;
            index = 0;
            missed = [];
            next();
          });
          return;
        }
        const field = answer.reading && (!answer.meaning || index%2===1)?'reading':'meaning';
        const other = [...new Set(words.map(w=>w[field]).filter(v=>v && v!==answer[field]))];
        const choices = shuffle([answer[field],...shuffle(other).slice(0,3)]);
        box.innerHTML = `<p>${++index} / ${total} · ${esc(t('words.'+field))}</p><h3>${esc(answer.word)}</h3>`;
        control('🔊 '+listen,()=>{ if (!api.speak(answer.reading || answer.word)) status.textContent=failed; });
        function reveal(correct) {
          if (!correct) missed.push(answer);
          box.textContent = (correct?'✓ ':'✗ ')+[answer.word,answer.reading,answer.meaning].filter(Boolean).join(' · ');
          control(t(queue.length?'quiz.next':'quiz.finish'),next);
        }
        if (choices.length===1) {
          control(t('words.show'),()=>{
            box.textContent = answer.word+' · '+answer[field];
            control(t('words.know'),()=>reveal(true));
            control(t('words.notYet'),()=>reveal(false));
          });
        } else for (const v of choices) control(v,()=>reveal(v===answer[field]));
      }
      next();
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
    target.onchange = ()=>{
      preview?.abort();
      preview = null;
      $('output').textContent = '';
      refreshPacks();
      analyze(false);
    };
    const hide = ()=>{ if (document.hidden) { halt(); window.speechSynthesis?.cancel(); } };
    document.addEventListener('visibilitychange',hide);
    const leave=()=>{photo.close();halt();};
    window.addEventListener('pagehide',leave);
    window.addEventListener('online',net);
    window.addEventListener('offline',net);
    return ()=>{
      photo.close();
      stopModel();
      halt();
      reset();
      window.speechSynthesis?.cancel();
      document.removeEventListener('visibilitychange',hide);
      window.removeEventListener('pagehide',leave);
      window.removeEventListener('online',net);
      window.removeEventListener('offline',net);
    };
  }
})();
