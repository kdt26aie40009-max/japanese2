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
      async read(canvas) {
        const {data} = await worker.recognize(canvas);
        return data.text.replace(/[ \t]/g,'').trim().slice(0,500);
      },
      close:()=>worker.terminate()
    };
  }
  function frame(source) {
    const canvas = document.createElement('canvas');
    const w = source.videoWidth || source.width, h = source.videoHeight || source.height;
    if (!w || !h) throw Error('frame');
    const scale = Math.min(1,1600/Math.max(w,h));
    canvas.width = Math.max(1,Math.round(w*scale));
    canvas.height = Math.max(1,Math.round(h*scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(source,0,0,canvas.width,canvas.height);
    return canvas;
  }
  // Only propose near matches to the bundled culture photos.
  function signature(source) {
    const c = document.createElement('canvas');
    c.width = c.height = 12;
    const ctx = c.getContext('2d');
    ctx.drawImage(source,0,0,12,12);
    return ctx.getImageData(0,0,12,12).data;
  }
  async function candidate(canvas) {
    const pixels = signature(canvas);
    for (const [file,place] of [['fujisan','富士山'],['kyoto','京都'],['hokkaido','北海道'],['okinawa','沖縄']]) {
      const img = new Image();
      img.src = 'images/culture/'+file+'.webp';
      try {
        await img.decode();
        const ref = signature(img);
        if (ref.reduce((n,v,i)=>n+Math.abs(v-pixels[i]),0)/(144*3)<13) return place;
      } catch { /* Reference unavailable offline. */ }
    }
    return '';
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
  Object.assign(IJC.Lens,{createOCR,frame,candidate,microphone,speak,pack});
})();
