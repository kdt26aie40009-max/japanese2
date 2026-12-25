(() => {
  const { Router, screens } = IJC;
  const local = (ja, my) => IJC.i18n.lang === 'my' ? my : ja;
  const names = {
    guide:'ခရီးသွား လမ်းညွှန်', tour:'ခရီးစဉ်နှင့် တာဝန်များ', talk:'စကားပြော', topics:'ခေါင်းစဉ်အလိုက် သင်ခန်းစာ',
    levels:'အဆင့်အလိုက် သင်ယူရန်', quiz:'ဉာဏ်စမ်းနှင့် ဂိမ်းများ', culture:'ယဉ်ကျေးမှု စွယ်စုံကျမ်း', easy:'လွယ်ကူသော ဂျပန်စာ',
    words:'ဝေါဟာရစာအုပ်', plans:'လေ့လာရေး အစီအစဉ်', me:'ကိုယ်ပိုင်စာမျက်နှာ', settings:'ဆက်တင်များ'
  };
  const links = [
    ['guide','観光ガイド'],['tour','通常の観光・ミッション'],['talk','会話'],['topics','トピック教材'],
    ['levels','レベル別学習'],['quiz','クイズ・ゲーム'],['culture','文化図鑑'],['easy','やさしい日本語'],
    ['words','単語帳'],['plans','学習計画'],['me','マイページ'],['settings','設定']
  ];
  screens.play = {
    title: () => local('統合試遊版','အစမ်းသုံးဗားရှင်း'),
    render(root){
      const menu = links;
      root.innerHTML = `<div class="play-banner"><h1>${local('日本を歩く · 統合試遊版','ဂျပန်မှာ လမ်းလျှောက်ရအောင် · အစမ်းသုံး')}</h1>
        <p>${local('学習記録は試遊版専用です。','သင်ယူမှုမှတ်တမ်းသည် အစမ်းသုံးဗားရှင်းအတွက်သာ ဖြစ်သည်။')}</p></div>
        <h2>${local('学ぶ・遊ぶ','သင်ယူပြီး ကစားကြမယ်')}</h2><div class="play-grid">${menu.map(([id,title])=>`<a href="#/${id}">${local(title, names[id] || title)}</a>`).join('')}</div>
        <h2>${local('かなタイムアタック','ကနာ အချိန်ပြိုင်ပွဲ')}</h2><div class="play-grid">${['hiragana','katakana','dakuten','youon'].map((id,i)=>`<a href="#/game/${id}">${local(['ひらがな','カタカナ','濁音','拗音'],['ဟိရဂနာ','ကတကနာ','အသံပြင်း','ပေါင်းစပ်သံ'])[i]}</a>`).join('')}</div>`;
    }
  };
  Router.add('/play','play');
  const home=screens.home.render;
  screens.home.render=function(root,params){
    const cleanup=home.call(this,root,params);
    root.insertAdjacentHTML('afterbegin','<a class="btn btn-primary btn-block" href="#/play">'+local('統合試遊版 · 機能一覧','အစမ်းသုံး · လုပ်ဆောင်ချက်များ')+'</a>');
    return cleanup;
  };
})();
