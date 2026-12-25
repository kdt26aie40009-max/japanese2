/* 相棒の台詞は教材・採点・セーブから独立させる。 */
(() => {
  'use strict';
  const {ui, Router, Store} = IJC;
  const copy = {
    my:['ဂျပန်နိုင်ငံကို အတူလေ့လာကြမယ်','{name} ကို ပွတ်သပ်ရန်','ဂျပန်စာ စသင်ကြရအောင်။','ကိုယ့်အရှိန်နဲ့ကိုယ် ဖြည်းဖြည်းသင်ပါ။','ပြန်လည်ကြိုဆိုပါတယ်။ ရပ်ခဲ့တဲ့နေရာကနေ ဆက်ကြမယ်။','ဒီနေ့ ရည်မှန်းချက် ပြည့်ပြီ။','ခက်တဲ့မေးခွန်းကို အတူပြန်ကြည့်ကြမယ်။','နေလို့ကောင်းလိုက်တာ။','နောက်ထပ် ဘာစကားလုံး သင်ရမလဲ။','မိတ်ဆက်ကို အရင်ဖတ်ပါ။','အသံထွက်နားထောင်ရန် စပီကာကို နှိပ်ပါ။','ကြိုက်သလောက် လေ့ကျင့်နိုင်ပါတယ်။','တစ်ခါမှာ တစ်ခုပဲ ဖြေကြမယ်။','တော်တယ်။','ရပါတယ်။ အဖြေကို ကြည့်ပြီး ထပ်ကြိုးစားပါ။','လည်ပတ်ကြမယ်။ 3D မှာ ပတ်ကြည့်ဖို့ ဆွဲပါ။ ရွှေ့ဖို့ မြှား ဒါမှမဟုတ် ထိန်းချောင်းကို သုံးပါ။','ဘာသာစကား ရွေးရန်','ပွတ်သပ်ရန်','ပိတ်ရန်','{name} ကို လှည့်ရန် ဆွဲပါ','ဂျပန်ယဉ်ကျေးမှုကို လေ့လာကြမယ်။','ဘွဲ့အသစ် ရလို့ ဂုဏ်ယူပါတယ်။'],
    ja:['いっしょに、日本を旅しよう。','なでてみる','日本語の旅を始めるワン！','ゆっくり、きみのペースでいいコシ。','おかえり！ つづきから始めるワン。','今日の目標、達成だコシ！','前にまちがえた問題を、いっしょに見直すワン。','なでてくれてうれしいコシ！','次はどんな言葉に出会えるかな？','まずは説明を読んでみるワン。','音声ボタンで発音を聞いてみるコシ。','練習は何度でもできるワン。','落ち着いて、一問ずついこうコシ。','せいかい！ その調子だワン！','だいじょうぶ。答えを見て、もう一度やってみるコシ。','見どころをめぐろう！ 3Dではドラッグで見回して、矢印キーかスティックで歩けるワン。','言語を選択','なでる','閉じる','{name}を回してみよう','一緒に日本の文化を見に行くワン！','新しい称号、おめでとうコシ！'],
    en:['Explore Japan together','Pet {name}','Let’s start learning Japanese!','Take it at your own pace.','Welcome back! Pick up where you left off.','You met your goal today!','Let’s review a tricky question together.','That feels good!','What word will we discover next?','Read the introduction first.','Use the speaker button to hear the pronunciation.','Practise as often as you like.','One question at a time.','Nice work!','It’s OK. Check the answer and try again.','Explore the sights! In 3D, drag to look around and use the arrows or joystick to move.','Choose language','Pet','Close','Drag to turn {name}','Let’s explore Japanese culture!','Congratulations on your new title!'],
    zh:['一起畅游日本','摸摸我','一起学日语吧！','按自己的节奏慢慢来。','欢迎回来！继续学习吧。','今天的目标达成了！','一起复习错题吧。','好开心！','下一个词是什么呢？','先看看说明。','点喇叭听发音。','可以反复练习。','一道一道慢慢来。','答对了，真棒！','没关系，看看答案再试一次。','一起游览吧！在3D中拖动环视，用方向键或摇杆移动。','选择语言','摸摸','关闭','拖动旋转{name}','一起了解日本文化吧！','恭喜获得新称号！'],
    ko:['함께 일본을 여행해요','쓰다듬기','함께 일본어를 배워요!','천천히 해도 괜찮아요.','어서 와요! 이어서 배워요.','오늘 목표를 이뤘어요!','틀린 문제를 함께 복습해요.','기분이 좋아요!','다음에는 어떤 단어를 만날까요?','먼저 설명을 읽어 봐요.','스피커 버튼으로 발음을 들어 봐요.','몇 번이든 연습할 수 있어요.','한 문제씩 천천히 풀어요.','정답이에요!','괜찮아요. 답을 보고 다시 해 봐요.','함께 둘러봐요! 3D에서 드래그로 둘러보고 방향키나 스틱으로 이동해요.','언어 선택','쓰다듬기','닫기','{name} · 드래그해서 돌려 보세요','일본 문화를 함께 알아봐요!','새 칭호를 축하해요!'],
    vi:['Cùng khám phá Nhật Bản','Vuốt ve','Cùng học tiếng Nhật nhé!','Cứ học theo nhịp của bạn.','Chào bạn! Mình học tiếp nhé.','Bạn đã đạt mục tiêu hôm nay!','Cùng ôn lại câu khó nhé.','Thích quá!','Từ tiếp theo là gì nhỉ?','Đọc phần giới thiệu trước nhé.','Nhấn nút loa để nghe phát âm.','Bạn có thể luyện tập nhiều lần.','Cứ làm từng câu nhé.','Đúng rồi!','Không sao. Xem đáp án rồi thử lại nhé.','Cùng tham quan nhé! Trong 3D, kéo để nhìn, dùng phím mũi tên hoặc cần điều khiển để đi.','Chọn ngôn ngữ','Vuốt ve','Đóng','Kéo để xoay {name}','Cùng khám phá văn hóa Nhật Bản!','Chúc mừng danh hiệu mới!'],
    ne:['सँगै जापान घुमौँ','सुमसुम्याउनुहोस्','जापानी भाषा सिकौँ!','आफ्नै गतिमा सिक्नुहोस्।','फेरि स्वागत छ! अगाडि बढौँ।','आजको लक्ष्य पूरा भयो!','छुटेका प्रश्न फेरि हेरौँ।','रमाइलो लाग्यो!','अब कुन शब्द सिक्ने होला?','पहिले परिचय पढौँ।','उच्चारण सुन्न स्पिकर थिच्नुहोस्।','जति पटक पनि अभ्यास गर्न सकिन्छ।','एक पटकमा एउटा प्रश्न गरौँ।','सही उत्तर!','ठीक छ। उत्तर हेरेर फेरि प्रयास गर्नुहोस्।','सँगै घुमौँ! 3D मा हेर्न तान्नुहोस् र हिँड्न तीर वा जोयस्टिक चलाउनुहोस्।','भाषा छान्नुहोस्','सुमसुम्याउनुहोस्','बन्द गर्नुहोस्','{name} · घुमाउन तान्नुहोस्','जापानी संस्कृति चिनौँ!','नयाँ उपाधिको बधाई!'],
    id:['Jelajahi Jepang bersama','Elus {name}','Ayo belajar bahasa Jepang!','Belajar sesuai ritmemu.','Selamat datang kembali! Yuk lanjut.','Target hari ini tercapai!','Ayo ulangi soal yang sulit.','Senang sekali!','Kata apa yang akan kita temukan?','Baca pengantar dahulu.','Tekan tombol pengeras suara untuk mendengar pelafalan.','Kamu bisa berlatih berkali-kali.','Kerjakan satu per satu.','Benar! Hebat!','Tidak apa-apa. Lihat jawaban lalu coba lagi.','Ayo jelajahi! Di 3D, seret untuk melihat dan gunakan tombol panah atau stik untuk berjalan.','Pilih bahasa','Elus','Tutup','Seret untuk memutar {name}','Ayo kenali budaya Jepang!','Selamat atas gelar barumu!']
  };
  function petName() {
    const name = Store.state.settings.shibaName;
    return typeof name === 'string' && name.trim() ? name.trim() : 'しばこし';
  }
  const speech = text => petName() + ' · ' + text;
  const say = (i, lang=IJC.i18n.lang) => (copy[lang] || copy.en)[i].replace('{name}',petName);
  const face = mood => 'icons/shibbakoshi.svg' + (mood ? '#'+mood : '');
  const image = mood => `<img src="${face(mood)}" width="420" height="370" alt="${ui.esc(petName())}">`;
  const line = (i,mood='') => `<div class="sk-line">${image(mood)}<span>${ui.esc(speech(say(i)))}</span></div>`;
  function react(container, messages, lang, reset) {
    const img=container.querySelector('img'), out=container.querySelector('[aria-live]');
    let tick=0, timer;
    const base=out.textContent;
    function setMood(m){img.src=face(m);container.classList.toggle('sk-petting',m==='happy');}
    function pat(){
      clearTimeout(timer);
      out.textContent=speech(say(messages[tick++ % messages.length],lang?.()));
      setMood(tick%2?'happy':'soft');
      timer=setTimeout(()=>{setMood('');out.textContent=reset()||base;},3200);
    }
    container.querySelectorAll('[data-pat]').forEach(b=>b.onclick=pat);
    return ()=>clearTimeout(timer);
  }
  // Title call: every tap makes a new Audio so repeated taps may overlap.
  const CALL_SRC = 'audio/title-call.mp3';
  const callLabel = {my:'ခေါင်းစဉ်အသံ နားထောင်ရန်',ja:'タイトルコールを聞く',en:'Play the title call',zh:'播放标题语音',ko:'타이틀 콜 듣기',vi:'Nghe lời chào tiêu đề',ne:'शीर्षक आवाज सुन्नुहोस्',id:'Putar suara judul'};
  function playCall() {
    try {
      const audio = new Audio(CALL_SRC);
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* audio unavailable: stay silent */ }
  }
  const TITLE_NAME = IJC.appName;
  IJC.screens.title = {
    title:()=> '',
    render(root){
      document.body.classList.add('sk-title-page');
      root.innerHTML=`<div class="sk-world">
        ${[[15,19],[34,21],[79,13],[90,30],[23,54],[76,52],[50,76],[30,85],[85,83]].map(([x,y],i)=>`<i class="sk-petal" style="left:${x}%;top:${y}%;animation-delay:-${i*1.8}s"></i>`).join('')}
        <button type="button" class="sk-call"><span aria-hidden="true">🔊</span></button>
        <div class="sk-center"><h1 class="sk-logo" lang="en" aria-label="${TITLE_NAME}"><span><span class="sk-its">It’s</span> Japanese</span> <span>culture!!</span></h1>
        <p class="sk-sub"></p>
        <button class="sk-pup" data-pat type="button">${image()}<output aria-live="polite"></output></button>
        <button type="button" class="sk-start" lang="${IJC.i18n.lang === 'my' ? 'my' : 'en'}">${IJC.i18n.lang === 'my' ? 'စတင်ရန်' : 'START'}</button>
        <p class="sk-caption">${ui.esc(petName())}</p>
        </div></div>`;
      const start=root.querySelector('.sk-start');
      root.querySelector('.sk-sub').textContent=say(0);
      root.querySelector('.sk-pup').setAttribute('aria-label',petName()+' · '+say(1));
      const cleanup=react(root,[2,7,3],()=>IJC.i18n.lang,()=> '');
      const call=root.querySelector('.sk-call'), label=callLabel[IJC.i18n.lang]||callLabel.en;
      call.setAttribute('aria-label',label);
      call.title=label;
      call.onclick=playCall;
      // START reacts once, plays the call and moves on after 3s; the audio
      // is not tied to the DOM, so it keeps playing to the end on the next screen.
      const holdMs=2500, fadeMs=500;
      let leaving=0;
      start.onclick=()=>{
        if(leaving) return;
        start.disabled=true;
        start.setAttribute('aria-busy','true');
        root.querySelector('.sk-world').animate?.([{opacity:1},{opacity:0}],{
          delay:holdMs,duration:fadeMs,easing:'linear',fill:'forwards'
        });
        playCall();
        leaving=setTimeout(()=>{
          leaving=-1;
          IJC.titleFlow=true;
          Router.go('/language');
        },holdMs+fadeMs);
      };
      return ()=>{
        if(leaving>0) clearTimeout(leaving);
        cleanup();document.body.classList.remove('sk-title-page');
      };
    }
  };
  function home(root) {
    const state=Store.state, today=IJC.Progress.todayLog();
    const greeting=today.answered>=state.settings.dailyGoal ? 5 :
      IJC.Progress.reviewList().length ? 6 : Object.keys(state.stages).length ? 4 : 2;
    const block=document.createElement('aside');
    block.className='sk-banner';
    block.innerHTML=`<div class="sk-care-host"></div>
      <div class="sk-copy"><strong>${ui.esc(petName())}</strong><p aria-live="polite">${ui.esc(say(greeting))}</p>
      <div class="sk-links"><button data-model type="button">3D</button><a href="#/shibbakoshi">${ui.esc(IJC.screens.shibbakoshi.title())}</a><a href="#/title" lang="en">${TITLE_NAME}</a></div></div>`;
    root.querySelector('.home-top').after(block);
    const cleanup=pet(block.querySelector('.sk-care-host'), {compact:true});
    block.querySelector('[data-model]').onclick=()=>IJC.ShibaModel.open(say);
    if(state.stages && Object.keys(state.stages).length) block.classList.add('sk-growing');
    return ()=>{cleanup();IJC.ShibaModel.close();};
  }
  const pet=IJC.screens.shibbakoshi.render;
  IJC.screens.shibbakoshi.render=function(root,params){
    const cleanup=pet.call(this,root,params);
    const room=root.querySelector('.sk-room');
    const note=document.createElement('p');
    note.className='sk-line';
    note.innerHTML=image()+'<span>'+ui.esc(speech(say(3)))+'</span>';
    room.before(note);
    return cleanup;
  };
  IJC.Shiba={home,line,speech,get name(){return petName();}};
  IJC.Shiba.say=say;
})();
