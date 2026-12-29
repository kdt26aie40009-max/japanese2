(() => {
  'use strict';
  let loading, names, dictionary;
  async function rows(file) {
    const response = await fetch(file);
    if (!response.ok) throw Error('dictionary');
    return (await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text()).split('\n');
  }
  async function loadReadings() {
    const groups=new Map();
    for (const row of await rows('data/lens-readings.gz')) {
      const tab=row.indexOf('\t');
      groups.set(row.slice(0,tab),row.slice(tab+1));
    }
    dictionary=groups;
  }
  IJC.Lens.readingMatch=(text,offset,min)=>{
    if (!dictionary || !/[一-龯]/.test(text[offset])) return;
    for (let n=Math.min(16,text.length-offset);n>=min;n--) {
      const word=text.slice(offset,offset+n);
      const yomi=dictionary.get(word);
      if (yomi) return yomi.includes('/') ? {word,variants:yomi.split('/')} : {word,reading:yomi};
    }
  };
  IJC.Lens.loadPlaces = ()=>{
    if (!window.DecompressionStream) return Promise.resolve();
    return loading ||= Promise.allSettled([loadReadings(),(async()=>{
      const groups = new Map();
      for (const row of await rows('data/lens-places.gz')) {
        const name = row.slice(0,row.indexOf('\t'));
        if (!groups.has(name)) groups.set(name,[]);
        groups.get(name).push(row);
      }
      names=groups;
    })()]).then(()=>{
      IJC.Lens.placesReady=!!(dictionary && names);
      if (!IJC.Lens.placesReady) loading=null;
    });
  };
  IJC.Lens.postal = (text,offset)=>{
    if (!names || !/[一-龯]/.test(text[offset])) return [];
    for (let n=Math.min(24,text.length-offset);n>=2;n--) {
      const word=text.slice(offset,offset+n);
      const rows=names.get(word);
      if (!rows) continue;
      const tail=text.slice(offset+n);
      if (n<3 && text!==word && !/^(駅|町|市|村|区|丁目|[0-9])/.test(tail)) continue;
      const hits=rows.map(row=>{
        const [,reading,id,city]=row.split('\t');
        const pref=IJC.data.prefectures.find(p=>p.id===id);
        const area=pref.name.ja+city;
        return {word,reading,pref,postal:true,area:{ja:area},canonical:area+word};
      });
      const local=hits.filter(h=>text.slice(0,offset).includes(h.pref.name.ja));
      return local.length?local:hits;
    }
    return [];
  };
  const notes = {
    ja:'端末内で8言語を相互翻訳（①原文 → ②訳文）。取得時にHugging Faceと配信先にIPアドレスとモデル名が伝わります。入力文や画像は送りません。約650 MB、PC推奨。誤訳に注意。',
    en:'Translate between eight languages on this device (① source → ② target). Hugging Face and its CDN receive your IP address and model request during download. No input or images are sent. About 650 MB. PC recommended. Check for errors.',
    zh:'本机八种语言互译（①原文 → ②译文）。下载时 Hugging Face 和分发商会收到 IP 地址和模型名称，不发送文字或图片。约 650 MB，推荐电脑，译文可能有误。',
    ko:'기기에서 8개 언어를 상호 번역합니다 (① 원문 → ② 번역). 다운로드 시 Hugging Face와 배포 서버에 IP 주소와 모델명만 전달되며 입력과 사진은 보내지 않습니다. 약 650 MB, PC 권장. 오역 주의.',
    vi:'Dịch giữa 8 ngôn ngữ trên máy (① nguồn → ② đích). Khi tải, Hugging Face và máy chủ phân phối nhận IP và tên mô hình. Không gửi văn bản hay ảnh. Khoảng 650 MB. Nên dùng PC. Có thể dịch sai.',
    ne:'यही उपकरणमा आठ भाषाबीच अनुवाद (① स्रोत → ② लक्ष्य)। डाउनलोड गर्दा Hugging Face र वितरकले IP र मोडेलको नाम पाउँछन्। पाठ वा तस्बिर पठाइँदैन। करिब 650 MB, कम्प्युटर सिफारिस। त्रुटि हुन सक्छ।',
    id:'Terjemahan 8 bahasa di perangkat (① asal → ② tujuan). Saat mengunduh, Hugging Face dan CDN menerima IP dan nama model. Teks dan gambar tidak dikirim. Sekitar 650 MB. PC disarankan. Hasil bisa salah.',
    my:'စက်တွင်း၌ ဘာသာ ၈ မျိုး အပြန်အလှန် ဘာသာပြန်ပါ။ ဒေါင်းလုဒ်ချိန် Hugging Face နှင့် ဖြန့်ချိသူများက IP နှင့် မော်ဒယ်အမည်ကို သိရပါမည်။ စာနှင့်ပုံ မပို့ပါ။ 650 MB ခန့်။ PC သုံးပါ။ မှားနိုင်သည်။'
  };
  IJC.Lens.mountModel = (box,input,target,analyze)=>{
    const labels=IJC.Lens.labels(), lang=IJC.i18n.lang;
    box.innerHTML=`<summary>M2M100 · 8 ↔ · 650 MB</summary><p></p>
      <div data-pair hidden><label>① <select></select></label> → <label>② <select></select></label>
      <textarea hidden maxlength="500" autocomplete="off" spellcheck="false" rows="3"></textarea></div>
      <div class="lens-row"></div><span aria-live="polite"></span><p data-output></p>`;
    box.querySelector('p').textContent=notes[lang] || notes.en;
    const row=box.querySelector('.lens-row'), info=box.querySelector('span');
    const pair=box.querySelector('[data-pair]'), other=box.querySelector('textarea');
    const [source,destination]=box.querySelectorAll('select');
    const output=box.querySelector('[data-output]');
    source.innerHTML=destination.innerHTML=target.innerHTML;
    source.value='ja';
    destination.value=target.value;
    function changePair() {
      output.textContent='';
      other.hidden=source.value==='ja';
      other.lang=source.value;
      other.setAttribute('aria-label',source.selectedOptions[0].textContent);
      other.placeholder=source.selectedOptions[0].textContent;
      if (source.value===destination.value) destination.value=source.value==='ja'?'en':'ja';
    }
    source.onchange=destination.onchange=changePair;
    other.oninput=()=>{output.textContent='';};
    target.addEventListener('change',()=>{destination.value=target.value;changePair();});
    changePair();
    let worker, rejectPending, busy=false, state='empty';
    function button(label,action) {
      const b=document.createElement('button');
      b.type='button';
      b.className='btn btn-secondary btn-small';
      b.textContent=label;
      b.onclick=action;
      row.append(b);
    }
    function stop() {
      worker?.terminate();
      worker=null;
      rejectPending?.(new DOMException('Stopped','AbortError'));
    }
    function draw() {
      row.replaceChildren();
      pair.hidden=state!=='ready';
      source.disabled=destination.disabled=other.disabled=busy;
      if (busy) return button(labels[6],stop);
      if (state==='ready') {
        button('M2M100 · '+labels[4],async()=>{
          if (source.value!=='ja') {
            if (!other.value.trim()) return other.focus();
            output.textContent=await run('translate',other.value.trim(),destination.value);
            return;
          }
          if (!input.value.trim()) return input.focus();
          target.value=destination.value;
          analyze(true,run);
        });
      } else button('↓ M2M100 · 650 MB',()=>run('install'));
      if (state!=='empty') button(IJC.t('common.delete'),()=>run('delete'));
    }
    async function run(action,text,lang,signal,from=source.value) {
      if (busy) return '';
      busy=true;
      info.textContent='…';
      draw();
      try {
        worker ||= new Worker('js/services/lens-worker.js',{type:'module'});
        signal?.addEventListener('abort',stop,{once:true});
        const reply=await new Promise((resolve,reject)=>{
          rejectPending=reject;
          worker.onerror=()=>reject(Error('worker'));
          worker.onmessage=({data})=>{
            if (data.progress) info.textContent=data.progress;
            else if (data.error) reject(Error('model'));
            else resolve(data);
          };
          worker.postMessage({action,text,lang,from});
        });
        if (reply.state) state=reply.state;
        info.textContent=state==='ready'?'✓ M2M100':'';
        if (action==='delete') {stop();other.value=output.textContent='';}
        return reply.value || '';
      } catch (err) {
        if (action==='install') state='partial';
        stop();
        info.textContent=err.name==='AbortError'?'':labels[13];
        return '';
      } finally {
        signal?.removeEventListener('abort',stop);
        rejectPending=null;
        busy=false;
        draw();
      }
    }
    box.ontoggle=()=>{ if (box.open && !busy) run('status'); };
    stop.photo=async()=>{
      if (busy) return null;
      if (state!=='ready') await run('status');
      return state==='ready' && !busy ? (action,text,to,signal)=>run(action,text,to,signal,'ja') : null;
    };
    return stop;
  };
})();
