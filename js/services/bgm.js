(()=>{
  'use strict';
  const copy={
    ja:'和風BGMショップ|音量|ミュート|再生|試聴|停止|無料|日本の朝|桜舞う小道|夏祭り|京の夕暮れ|月夜の神社|雪の温泉街|富士の絶景|和風喫茶|日本への旅',
    en:'Japanese music shop|Volume|Mute|Play|Preview|Stop|Free|Morning in Japan|Cherry Blossom Lane|Summer Festival|Kyoto at Dusk|Moonlit Shrine|Snowy Hot Springs|A View of Fuji|Japanese Café|Journey to Japan',
    zh:'和风音乐商店|音量|静音|播放|试听|停止|免费|日本的清晨|樱花小径|夏日祭|京都黄昏|月夜神社|雪中温泉街|富士绝景|和风咖啡馆|日本之旅',
    ko:'일본풍 음악 상점|음량|음소거|재생|미리 듣기|정지|무료|일본의 아침|벚꽃길|여름 축제|교토의 황혼|달밤의 신사|눈 내리는 온천 마을|후지산 절경|일본풍 카페|일본 여행',
    vi:'Cửa hàng nhạc Nhật|Âm lượng|Tắt tiếng|Phát|Nghe thử|Dừng|Miễn phí|Buổi sáng ở Nhật|Đường hoa anh đào|Lễ hội mùa hè|Hoàng hôn Kyoto|Đền dưới trăng|Phố suối nóng phủ tuyết|Cảnh núi Phú Sĩ|Quán cà phê Nhật|Hành trình đến Nhật',
    ne:'जापानी सङ्गीत पसल|आवाज|मौन|बजाउनुहोस्|सुन्नुहोस्|रोक्नुहोस्|निःशुल्क|जापानको बिहान|साकुराको बाटो|ग्रीष्म उत्सव|क्योटोको साँझ|जुनेली मन्दिर|हिउँले ढाकेको तातोपानी सहर|फुजीको दृश्य|जापानी क्याफे|जापानको यात्रा',
    id:'Toko musik Jepang|Volume|Bisukan|Putar|Pratinjau|Berhenti|Gratis|Pagi di Jepang|Jalan Sakura|Festival Musim Panas|Senja Kyoto|Kuil di Bawah Bulan|Kota Pemandian Bersalju|Panorama Fuji|Kafe Jepang|Perjalanan ke Jepang',
    my:'ဂျပန်တေးဂီတဆိုင်|အသံအတိုးအကျယ်|အသံပိတ်|ဖွင့်ရန်|စမ်းနားထောင်ရန်|ရပ်ရန်|အခမဲ့|ဂျပန်နံနက်ခင်း|ချယ်ရီပန်းလမ်း|နွေရာသီပွဲတော်|ကျိုတိုညနေ|လသာညနတ်ကွန်း|နှင်းဖုံးရေပူစမ်းမြို့|ဖူဂျီရှုခင်း|ဂျပန်ကော်ဖီဆိုင်|ဂျပန်ခရီး'
  };
  const tracks=IJC.music;
  const settings=()=>IJC.Store.state.settings;
  const enabled=()=>settings().bgmOn!==false;
  const volume=()=>Number.isFinite(settings().bgmVolume)?Math.max(0,Math.min(100,settings().bgmVolume)):35;
  const current=()=>tracks.find(t=>IJC.Shop.isEquipped(t)&&IJC.Shop.owns(t.id))||tracks[0];
  const save=patch=>IJC.Store.saveChanges({settings:{...settings(),...patch}});
  let ctx,master,playing,preview,timer,duck,adjusting,refresh=()=>{};
  function level(n=adjusting??volume()){
    if(!ctx)return;
    const speech=window.speechSynthesis?.speaking||Array.from(document.querySelectorAll('audio')).some(a=>!a.paused);
    master.gain.setTargetAtTime(n*(speech ? 0.001 :.0045),ctx.currentTime,.045);
  }
  function stop(){
    clearInterval(duck);
    if(!playing)return;
    const {gain,source,worker}=playing;
    playing=null;
    worker?.terminate();
    if(!source)return;
    gain.gain.setTargetAtTime(0,ctx.currentTime,.025);
    source.stop(ctx.currentTime+.15);
  }
  function sync(){
    const track=preview||(enabled()&&current());
    if(!track||document.hidden)return stop();
    if(!ctx&&!unlock())return;
    if(playing?.track===track)return level();
    stop();
    const request=playing={track};
    function ready(samples){
      if(request!==playing)return;
      request.worker?.terminate();
      playBuffer(request,samples);
    }
    try{
      const worker=request.worker=new Worker('js/services/bgm-score.js');
      worker.onmessage=e=>ready(e.data);
      worker.onerror=()=>{if(request===playing)ready(track.render());};
      worker.postMessage(track.id);
    }catch{ready(track.render());}
  }
  function playBuffer(request,samples){
    const source=ctx.createBufferSource(),gain=ctx.createGain();
    source.buffer=ctx.createBuffer(1,samples.length,22050);
    source.buffer.copyToChannel(samples,0);
    source.loop=true;
    source.connect(gain).connect(master);
    gain.gain.value=0;
    gain.gain.setTargetAtTime(1,ctx.currentTime,.07);
    level();
    source.start();
    playing={track:request.track,source,gain};
    if(preview)timer=setTimeout(endPreview,15000);
    duck=setInterval(()=>level(),200);
  }
  function unlock(){
    if(!ctx){
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return false;
      try{ctx=new Audio();}catch{return false;}
      master=ctx.createGain();
      master.connect(ctx.destination);
    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{});
    return true;
  }
  function endPreview(){
    clearTimeout(timer);
    preview=null;
    sync();
    refresh();
  }
  function resume(){
    if((preview||enabled()) && (!ctx||ctx.state!=='running') && unlock())sync();
  }
  document.addEventListener('click',resume,true);
  document.addEventListener('touchend',resume,{capture:true,passive:true});
  document.addEventListener('visibilitychange',endPreview);
  window.addEventListener('pagehide',()=>{clearTimeout(timer);preview=null;stop();});
  window.addEventListener('pageshow',sync);
  function mount(host,redraw,open=false){
    const [title,vol,mute,play,sample,stopLabel,free,...names]=(copy[IJC.i18n.lang]||copy.en).split('|');
    const t=k=>IJC.ui.esc(IJC.t('shop.'+k));
    const selected=current(),name=names[tracks.indexOf(selected)];
    const button=(id,label,primary=false,disabled=false)=>`<button type="button" class="btn btn-small btn-${primary?'primary':'secondary'}" data-music="${id}" ${disabled?'disabled':''}>${label}</button>`;
    host.innerHTML=`<div class="card">
      <div class="row"><strong class="grow">♫ ${name}</strong><span data-toggle></span></div>
      <label class="row">${vol} <input type="range" min="0" max="100" value="${volume()}" style="min-width:0;flex:1"><output>${volume()}%</output></label>
      ${redraw?`<details ${open?'open':''}><summary style="cursor:pointer;padding:.7rem 0">🎵 ${title}</summary><div class="grid shop-grid" data-songs></div></details>`:
      `<a class="btn btn-secondary btn-small" href="#/shop">🎵 ${title}</a>`}
    </div>`;
    const slider=host.querySelector('input');
    slider.oninput=()=>{host.querySelector('output').textContent=slider.value+'%';adjusting=+slider.value;level();};
    slider.onchange=()=>{
      if(!save({bgmVolume:+slider.value})){slider.value=volume();slider.oninput();}
      adjusting=undefined;
    };
    function update(){
      if(!host.isConnected)return;
      host.querySelector('[data-toggle]').innerHTML=button('toggle',preview?'■ '+stopLabel:enabled()?'🔇 '+mute:'▶ '+play,true);
      if(!redraw)return;
      host.querySelector('[data-songs]').innerHTML=tracks.map((track,i)=>{
        const owned=IJC.Shop.owns(track.id),active=selected===track;
        const need=track.price-IJC.Coins.earned();
        return `<article class="card"><strong>${names[i]}</strong>
          <p class="small muted">${!track.price?free:owned?'✓ '+t('owned'):'🪙 '+track.price}</p>
          <div class="row" style="flex-wrap:wrap">
          ${button('sample'+i,preview===track?'■ '+stopLabel:'▷ '+sample+' · 15 s')}
          ${owned?button('set'+i,active?'✓ '+t('equipped'):t('equip'),!active,active):button('buy'+i,t('buy'),true,need>0)}
          </div>${!owned&&need>0?'<small>'+IJC.ui.esc(IJC.t('shop.notEnough',{n:need}))+'</small>':''}</article>`;
      }).join('');
    }
    refresh=update;
    update();
    host.onclick=e=>{
      const action=e.target.closest('[data-music]')?.dataset.music;
      if(!action)return;
      const i=Number(action.slice(-1)),track=tracks[i];
      if(action==='toggle'){
        if(preview)return endPreview();
        if((enabled()||unlock())&&save({bgmOn:!enabled()}))endPreview();
      }else if(action.startsWith('sample')){
        if(preview===track)return endPreview();
        if(!unlock())return;
        clearTimeout(timer);
        stop();
        preview=track;
        sync();update();
      }else{
        if(action.startsWith('buy')){
          if(!window.confirm(IJC.t('shop.confirm',{name:names[i],n:track.price,left:IJC.Coins.earned()-track.price})))return;
          if(!IJC.Shop.buy(track.id,true).ok)return;
          IJC.ui.toast('🎵 '+IJC.t('shop.bought',{name:names[i]}));
        }else if(!IJC.Shop.equip(track.id))return;
        endPreview();
        redraw();
      }
    };
  }
  IJC.BGM={mount,sync,leave(){adjusting=undefined;refresh=()=>{};endPreview();}};
})();
