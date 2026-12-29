(() => {
  'use strict';
  const base = new URL('vendor/ocr/', document.baseURI).href;
  let script;
  function load() {
    return script ||= new Promise((resolve,reject)=>{
      const tag = document.createElement('script');
      tag.onload = resolve;
      tag.onerror = () => { script = null; reject(Error('OCR')); };
      tag.src = base+'tesseract.min.js';
      document.head.append(tag);
    });
  }
  async function createOCR() {
    await load();
    const worker = await Tesseract.createWorker('jpn', 1, {
      workerPath:base+'worker.min.js', corePath:base+'tesseract-core-lstm.wasm.js',
      langPath:base.slice(0,-1), workerBlobURL:false, cacheMethod:'none',
      errorHandler:()=>{}
    });
    return {
      async read(canvas,live=false) {
        const {data} = await worker.recognize(canvas);
        const text=data.text.replace(/[ \t]/g,'').trim();
        return live?text.slice(0,500):text;
      },
      close:()=>worker.terminate()
    };
  }
  function frame(source,limit=2400) {
    const canvas = document.createElement('canvas');
    const w = source.videoWidth || source.width, h = source.videoHeight || source.height;
    if (!w || !h) throw Error('frame');
    const scale = Math.min(1,limit/Math.max(w,h),Math.sqrt(3200000/(w*h)));
    canvas.width = Math.max(1,Math.round(w*scale));
    canvas.height = Math.max(1,Math.round(h*scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(source,0,0,canvas.width,canvas.height);
    return canvas;
  }
  // Compare contrast-normalized structure and colour across several crops.
  const references=new Map();
  function signature(source,scale=1,x=0,y=0) {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const ctx = c.getContext('2d');
    const w=source.width,h=source.height;
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(source,x*w*(1-scale),y*h*(1-scale),w*scale,h*scale,0,0,16,16);
    const rgb=ctx.getImageData(0,0,16,16).data;
    const light=Float32Array.from({length:256},(_,i)=>
      .299*rgb[i*4]+.587*rgb[i*4+1]+.114*rgb[i*4+2]);
    const mean=light.reduce((s,v)=>s+v,0)/256;
    const sd=Math.sqrt(light.reduce((s,v)=>s+(v-mean)**2,0)/256);
    if (sd<10) return null;
    return {rgb,light:light.map(v=>(v-mean)/sd)};
  }
  function similarity(a,b) {
    if (!a || !b) return 0;
    let structure=0,colour=0;
    for (let i=0;i<256;i++) {
      structure+=a.light[i]*b.light[i];
      const j=i*4;
      for (const k of [0,2]) colour+=Math.abs((a.rgb[j+k]-a.rgb[j+1])-(b.rgb[j+k]-b.rgb[j+1]));
    }
    return structure/256-colour/512/300;
  }
  async function samples(file) {
    if (references.has(file)) return references.get(file);
    const img=new Image();
    img.src='images/culture/'+file+'.webp';
    await img.decode();
    const refs=[signature(img)];
    for (const scale of [.85,.7]) for (const x of [0,.5,1]) for (const y of [0,.5,1])
      refs.push(signature(img,scale,x,y));
    references.set(file,refs);
    return refs;
  }
  async function candidate(canvas) {
    const pixels = signature(canvas);
    if (!pixels) return '';
    const scores=[];
    for (const [file,place] of [['fujisan','富士山'],['kyoto','伏見稲荷大社'],['hokkaido','北海道'],
      ['okinawa','沖縄'],['shiro','姫路城'],['matsuri','浅草'],['shiyakusho','北海道']]) {
      try {
        const score=Math.max(...(await samples(file)).map(ref=>similarity(pixels,ref)));
        scores.push({score,place});
      } catch { /* Reference unavailable offline. */ }
    }
    scores.sort((a,b)=>b.score-a.score);
    const [best,second]=scores;
    return best && best.score>.85 && best.score-(second?.score || 0)>.08?best.place:'';
  }
  const scenes = {
    castle:'城|Castle|城堡|성|Lâu đài|किल्ला|Kastel|ရဲတိုက်',
    palace:'宮殿|Palace|宫殿|궁전|Cung điện|दरबार|Istana|နန်းတော်',
    church:'教会|Church|教堂|교회|Nhà thờ|चर्च|Gereja|ဘုရားကျောင်း',
    monastery:'寺院・修道院|Temple or monastery|寺院|사원|Tu viện|मठ|Biara|ဘုန်းကြီးကျောင်း',
    bridge:'橋|Bridge|桥|다리|Cầu|पुल|Jembatan|တံတား',
    volcano:'火山|Volcano|火山|화산|Núi lửa|ज्वालामुखी|Gunung berapi|မီးတောင်',
    alp:'山岳|Mountains|山地|산악|Núi|पहाड|Pegunungan|တောင်တန်း',
    lakeside:'湖畔|Lakeside|湖边|호숫가|Bờ hồ|ताल किनार|Tepi danau|ကန်ဘေး',
    seashore:'海岸|Coast|海岸|해안|Bờ biển|समुद्री किनार|Pantai|ပင်လယ်ကမ်းခြေ',
    cliff:'崖|Cliff|悬崖|절벽|Vách đá|भीर|Tebing|ချောက်ကမ်းပါး',
    valley:'谷|Valley|山谷|계곡|Thung lũng|उपत्यका|Lembah|ချိုင့်ဝှမ်း'
  };
  function scene(canvas,lang,signal) {
    if (!signature(canvas) || signal.aborted) return Promise.resolve('');
    return new Promise(resolve=>{
      const worker=new Worker('js/services/lens-scene.js',{type:'module'});
      const cancel=()=>finish('');
      const timeout=setTimeout(()=>finish(null),60000);
      function finish(label) {
        clearTimeout(timeout);
        worker.terminate();
        signal.removeEventListener('abort',cancel);
        if (label===null) return resolve(null);
        const row=scenes[label?.endsWith(' bridge')?'bridge':label]?.split('|');
        const index=['ja','en','zh','ko','vi','ne','id','my'].indexOf(lang);
        resolve(row ? [...new Set([row[0],row[index]])].join(' · ') : '');
      }
      signal.addEventListener('abort',cancel,{once:true});
      worker.onmessage=e=>finish(e.data);
      worker.onerror=()=>finish(null);
      const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);
      worker.postMessage(pixels,[pixels.data.buffer]);
    });
  }
  async function microphone() {
    const API = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!API || !('processLocally' in API.prototype) ||
      await API.available({langs:['ja-JP'],processLocally:true}) !== 'available') throw Error('speech');
    const mic = new API();
    mic.lang = 'ja-JP';
    mic.processLocally = true;
    if (mic.processLocally !== true) throw Error('local only');
    mic.interimResults = true;
    mic.maxAlternatives = 3;
    return mic;
  }
  function pack(kind, targetLanguage, download=false) {
    if (kind==='mic') {
      const API = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!API?.install || !API.available || !('processLocally' in API.prototype)) return 'unavailable';
      const options = {langs:['ja-JP'],processLocally:true};
      return download ? API.install(options) : API.available(options);
    }
    if (targetLanguage==='ja' || !window.Translator) return 'unavailable';
    const options = {sourceLanguage:'ja',targetLanguage};
    return download ? Translator.create(options).then(model=>{ model.destroy(); return true; }) :
      Translator.availability(options);
  }
  function speak(text) {
    const voice = window.speechSynthesis?.getVoices().find(v=>v.localService && /^ja\b/i.test(v.lang));
    if (!voice) return false;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.voice = voice;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return true;
  }
  Object.assign(IJC.Lens,{createOCR,frame,candidate,scene,microphone,speak,pack});
})();
