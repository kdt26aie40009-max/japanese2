(() => {
  const { Router, screens } = IJC;
  const links = [
    ['guide','観光ガイド'],['tour','通常の観光・ミッション'],['talk','会話'],['topics','トピック教材'],
    ['levels','レベル別学習'],['quiz','クイズ・ゲーム'],['culture','文化図鑑'],['easy','やさしい日本語'],
    ['words','単語帳'],['plans','学習計画'],['me','マイページ'],['settings','設定']
  ];
  screens.play = {
    title: () => '統合試遊版',
    render(root){
      root.innerHTML = `<div class="play-banner"><h1>日本を歩く · 統合試遊版</h1>
        <p>学習記録は試遊版専用です。</p></div>
        <h2>学ぶ・遊ぶ</h2><div class="play-grid">${links.map(([id,title])=>`<a href="#/${id}">${title}</a>`).join('')}</div>
        <h2>かなタイムアタック</h2><div class="play-grid">${['hiragana','katakana','dakuten','youon'].map((id,i)=>`<a href="#/game/${id}">${['ひらがな','カタカナ','濁音','拗音'][i]}</a>`).join('')}</div>`;
    }
  };
  Router.add('/play','play');
  const home=screens.home.render;
  screens.home.render=function(root,params){
    const cleanup=home.call(this,root,params);
    root.insertAdjacentHTML('afterbegin','<a class="btn btn-primary btn-block" href="#/play">統合試遊版 · 機能一覧</a>');
    return cleanup;
  };
})();
