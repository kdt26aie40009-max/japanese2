// Local still-image OCR and touch selection. No image is written to storage.
(() => {
  'use strict';
  const strings={
    ja:'自動検出|横書き1行|縦書き1列|軽量|指で文字を囲んで再読取。オレンジの枠は誤読の可能性があります。|再読取|全体|回転|写真を閉じる|撮影後にM2M100で全文翻訳（取得済みの場合）',
    en:'Detect lines|One row|One column|Light|Drag around text and scan again. Orange boxes may be inaccurate.|Rescan|Whole image|Rotate|Close photo|Translate photos with M2M100 when installed',
    zh:'自动检测|横排一行|竖排一列|轻量|拖动框选文字后重新识别。橙框可能有误。|重新识别|整张图片|旋转|关闭图片|已下载时用 M2M100 翻译图片全文',
    ko:'자동 감지|가로 한 줄|세로 한 줄|경량|글자를 드래그하고 다시 읽으세요. 주황색은 오류 가능성이 있어요.|다시 읽기|전체|회전|사진 닫기|설치된 M2M100으로 사진 전체 번역',
    vi:'Tự động|Một hàng|Một cột|Nhẹ|Kéo chọn chữ rồi quét lại. Khung cam có thể sai.|Quét lại|Toàn ảnh|Xoay|Đóng ảnh|Dịch ảnh bằng M2M100 nếu đã tải',
    ne:'स्वचालित|एक पङ्क्ति|एक स्तम्भ|हल्का|अक्षर छानेर फेरि पढ्नुहोस्। सुन्तला रङमा त्रुटि हुन सक्छ।|फेरि पढ्ने|पूरै फोटो|घुमाउने|फोटो बन्द|उपलब्ध भए M2M100 बाट फोटो अनुवाद',
    id:'Otomatis|Satu baris|Satu kolom|Ringan|Seret untuk memilih teks lalu pindai lagi. Kotak oranye mungkin salah.|Pindai lagi|Seluruh foto|Putar|Tutup foto|Terjemahkan foto dengan M2M100 bila terpasang',
    my:'အလိုအလျောက်|အလျားတစ်ကြောင်း|ဒေါင်လိုက်တစ်ကြောင်း|အပေါ့စား|စာကိုဆွဲရွေးပြီး ပြန်ဖတ်ပါ။ လိမ္မော်ရောင်သည် မှားနိုင်သည်။|ပြန်ဖတ်|ပုံတစ်ခုလုံး|လှည့်ရန်|ပုံပိတ်|ထည့်ပြီးပါက M2M100 ဖြင့် ပုံစာပြန်ပါ'
  };
  function detect(canvas,mode,signal) {
    return new Promise((resolve,reject)=>{
      const worker=new Worker('js/services/lens-detect.js');
      function finish(lines) {
        signal.removeEventListener('abort',stop);
        worker.terminate();
        if (lines) resolve(lines);
        else reject(Error('OCR'));
      }
      function stop(){finish(null);}
      signal.addEventListener('abort',stop,{once:true});
      worker.onerror=stop;
      worker.onmessage=e=>finish(e.data.lines);
      createImageBitmap(canvas).then(image=>{
        if (signal.aborted) return image.close();
        worker.postMessage({image,mode},[image]);
      }).catch(stop);
    });
  }
  function mountPhoto(host,rescan,cancel) {
    const labels=(strings[IJC.i18n.lang]||strings.en).split('|');
    const warnings={
      ja:'自動検出は最大28領域です。読み落としや誤訳があるため、アレルギーなど重要な表示は原文を確認してください。',
      en:'Auto detects up to 28 regions. Text may be missed or mistranslated. Check the original for allergens and other important details.',
      zh:'自动检测最多28个区域。可能漏读或误译，请核对过敏原等重要信息的原文。',
      ko:'자동 감지는 최대 28개 영역입니다. 누락이나 오역이 있을 수 있으니 알레르기 등 중요한 정보는 원문을 확인하세요.',
      vi:'Tự động nhận tối đa 28 vùng. Có thể bỏ sót hoặc dịch sai. Hãy kiểm tra bản gốc về chất gây dị ứng và thông tin quan trọng.',
      ne:'स्वतः बढीमा २८ क्षेत्र पढिन्छ। केही छुट्न वा अनुवाद गलत हुन सक्छ। एलर्जी जस्ता महत्त्वपूर्ण विवरण मूल पाठमा जाँच्नुहोस्।',
      id:'Deteksi otomatis hingga 28 area. Teks dapat terlewat atau salah diterjemahkan. Periksa alergen dan informasi penting pada teks asli.',
      my:'အလိုအလျောက် ဧရိယာ ၂၈ ခုအထိ ဖတ်သည်။ စာကျန်ခြင်း၊ ဘာသာပြန်မှားခြင်း ဖြစ်နိုင်၍ ဓာတ်မတည့်မှု စသည့် အရေးကြီးအချက်များကို မူရင်းတွင် စစ်ဆေးပါ။'
    };
    const settings=host.querySelector('[data-photo-settings]');
    const panel=host.querySelector('[data-photo]');
    settings.innerHTML=`<div class="lens-row"><label>OCR <select data-mode></select></label><small>PaddleOCR ↓ 23 MB</small></div>
      <label><input type="checkbox" data-auto-mt checked> ${labels[9]}</label>`;
    const mode=settings.querySelector('select');
    ['auto','horizontal','vertical','light'].forEach((v,i)=>mode.add(new Option(labels[i],v)));
    panel.innerHTML=`<p class="small">${labels[4]}</p><canvas></canvas><div class="lens-row"></div>`;
    const warning=document.createElement('p');
    warning.className='small';
    warning.textContent=warnings[IJC.i18n.lang]||warnings.en;
    panel.append(warning);
    const view=panel.querySelector('canvas'),ctx=view.getContext('2d');
    let src,selection,first,boxes=[];
    function draw() {
      if (!src) return;
      ctx.drawImage(src,0,0);
      ctx.lineWidth=Math.max(2,src.width/220);
      for(const line of boxes) {
        ctx.save();
        ctx.translate(line.x,line.y);
        ctx.rotate(line.angle);
        ctx.strokeStyle=line.score<.8?'#ff8c17':'#13d7af';
        ctx.strokeRect(-line.width/2,-line.height/2,line.width,line.height);
        ctx.restore();
      }
      if(selection) {
        const {x,y,w,h}=selection;
        ctx.fillStyle='#07182488';
        ctx.beginPath();ctx.rect(0,0,src.width,src.height);ctx.rect(x,y,w,h);ctx.fill('evenodd');
        ctx.strokeStyle='#fff';ctx.strokeRect(x,y,w,h);
      }
    }
    function show(canvas) {
      src=canvas;selection=first=null;boxes=[];
      view.width=src.width;view.height=src.height;
      panel.hidden=false;draw();
    }
    function close() {
      src=first=selection=null;boxes=[];
      view.width=view.height=1;panel.hidden=true;
    }
    function point(e) {
      const r=view.getBoundingClientRect();
      return [Math.max(0,Math.min(src.width,Math.round((e.clientX-r.left)*src.width/r.width))),
        Math.max(0,Math.min(src.height,Math.round((e.clientY-r.top)*src.height/r.height)))];
    }
    view.onpointerdown=e=>{
      if (!src || !e.isPrimary) return;
      view.setPointerCapture(e.pointerId);
      first=point(e);
    };
    view.onpointermove=e=>{
      if(!first || !e.isPrimary) return;
      const [x,y]=point(e);
      selection={x:Math.min(x,first[0]),y:Math.min(y,first[1]),w:Math.abs(x-first[0]),h:Math.abs(y-first[1])};
      draw();
    };
    view.onpointerup=view.onpointercancel=e=>{
      if (!e.isPrimary) return;
      first=null;
      if(selection && Math.min(selection.w,selection.h)<8)selection=null;
      draw();
    };
    const actions=[
      ()=>{if(!src)return;const {x,y,w,h}=selection||{x:0,y:0,w:src.width,h:src.height};
        const c=document.createElement('canvas');c.width=w;c.height=h;
        c.getContext('2d').drawImage(src,x,y,w,h,0,0,w,h);
        rescan(c,x,y);
      },
      ()=>{selection=null;draw();},
      ()=>{if(!src)return;cancel();const c=document.createElement('canvas');c.width=src.height;c.height=src.width;
        const g=c.getContext('2d');g.translate(c.width,0);g.rotate(Math.PI/2);g.drawImage(src,0,0);show(c);},
      ()=>{cancel();close();}
    ];
    actions.forEach((fn,i)=>{
      const b=document.createElement('button');
      b.type='button';b.textContent=labels[5+i];b.className='btn btn-'+(i?'secondary':'primary');
      b.onclick=fn;panel.querySelector('div').append(b);
    });
    return {show,close,mode:()=>mode.value,boxes(lines,x,y){
      boxes=lines.map(l=>({...l,x:l.x+x,y:l.y+y}));draw();
    }};
  }
  Object.assign(IJC.Lens,{detect,mountPhoto});
})();
