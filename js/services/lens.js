// Local providers. User input never becomes a network request.
(() => {
  'use strict';
  const {plain, kana} = IJC.ui;
  const languages = 'ja en zh ko vi ne id my'.split(' ');
  const signs = [
    '入口|いりぐち|入るところ|Entrance|入口|입구|Lối vào|प्रवेशद्वार|Pintu masuk|ဝင်ပေါက်',
    '出口|でぐち|出るところ|Exit|出口|출구|Lối ra|निकास|Pintu keluar|ထွက်ပေါက်',
    '改札口|かいさつぐち|切符を確認するところ|Ticket gate|检票口|개찰구|Cổng soát vé|टिकट जाँच द्वार|Gerbang tiket|လက်မှတ်စစ်ဂိတ်',
    '駅|えき|電車に乗り降りするところ|Station|车站|역|Nhà ga|स्टेसन|Stasiun|ဘူတာ',
    '立入禁止|たちいりきんし|入ってはいけません|No entry|禁止入内|출입 금지|Cấm vào|प्रवेश निषेध|Dilarang masuk|မဝင်ရ',
    'お手洗い|おてあらい|トイレ|Restroom|洗手间|화장실|Nhà vệ sinh|शौचालय|Toilet|အိမ်သာ',
    'ありがとうございます|ありがとうございます|感謝のことば|Thank you|谢谢|감사합니다|Cảm ơn|धन्यवाद|Terima kasih|ကျေးဇူးတင်ပါတယ်'
  ];
  const readings = 'ほっかいどう あおもりけん いわてけん みやぎけん あきたけん やまがたけん ふくしまけん いばらきけん とちぎけん ぐんまけん さいたまけん ちばけん とうきょうと かながわけん にいがたけん とやまけん いしかわけん ふくいけん やまなしけん ながのけん ぎふけん しずおかけん あいちけん みえけん しがけん きょうとふ おおさかふ ひょうごけん ならけん わかやまけん とっとりけん しまねけん おかやまけん ひろしまけん やまぐちけん とくしまけん かがわけん えひめけん こうちけん ふくおかけん さがけん ながさきけん くまもとけん おおいたけん みやざきけん かごしまけん おきなわけん'.split(' ');
  let index;
  function build() {
    const entries = new Map();
    function put(word, reading, meanings, extra = {}) {
      if (!word || !meanings || typeof word !== 'string') return;
      const key = plain(word);
      const sound = reading || kana(word);
      entries.set(key, {word:key, reading:sound === key ? '' : sound, meanings, ...extra});
    }
    function collect(item) {
      if (!item || typeof item !== 'object') return;
      if (item.jp && item.meaning && item.meaning.en && !entries.has(plain(item.jp)))
        put(item.jp, item.reading || item.speak, item.meaning, {note:item.note});
      Object.values(item).forEach(collect);
    }
    collect(IJC.data.levels);
    collect(IJC.data.tourism);
    for (const scene of IJC.data.conversations)
      for (const step of scene.steps)
        if (step.line && step.en) put(step.line,'',step);
    for (const {from,to} of IJC.data.easyDictionary.entries)
      if (!entries.has(from)) put(from, '', {ja:plain(to)});
    for (const row of signs) {
      const [word,reading,...values] = row.split('|');
      put(word, reading, Object.fromEntries(languages.map((l,i)=>[l,values[i]])));
    }
    const prefs = IJC.data.prefectures;
    for (const pref of prefs) {
      const name = pref.name.ja, reading = readings[+pref.id-1];
      put(name, reading, pref.name, {pref});
      if (pref.id !== '01') {
        const short = name.slice(0,-1);
        put(short, reading.slice(0, name.endsWith('県') ? -2 : -1), pref.name, {pref});
      }
      for (const p of IJC.data.prefectureLessons[pref.id] || [])
        put(p.name.ja, p.reading, p.name, {pref, info:p.meaning, area:p.area, type:p.type});
    }
    for (const spot of IJC.data.tourism.spots) {
      const pref = prefs.find(p=>plain(spot.area.ja).includes(p.name.ja));
      put(spot.title, '', spot.subtitle, {pref, info:spot.summary, area:spot.area, tour:spot.id});
    }
    for (const id of ['13','26','27','29']) {
      const pref = prefs.find(p=>p.id===id);
      const city = pref.name.ja.slice(0,-1);
      const station = entries.get('駅').meanings;
      const names = Object.fromEntries(languages.map(l=>[l,(pref.name[l] || pref.name.en)+' '+station[l]]));
      names.zh = pref.name.zh.replace(/[都府县]$/,'')+'站';
      names.ko = pref.name.ko.replace(/[도부현]$/,'')+'역';
      names.vi = 'Ga '+pref.name.en;
      names.id = 'Stasiun '+pref.name.en;
      names.ja = city+'駅';
      put(names.ja, readings[+id-1].slice(0,id==='29'?-2:-1)+'えき', names, {pref});
    }
    const groups = new Map();
    for (const entry of [...entries.values()].sort((a,b)=>b.word.length-a.word.length)) {
      const first = entry.word[0];
      if (!groups.has(first)) groups.set(first,[]);
      groups.get(first).push(entry);
    }
    return groups;
  }
  function lookup(text) {
    index ||= build();
    const input = text.normalize('NFKC').replace(/\s/g,'');
    const parts = [];
    let unknown = '';
    for (let i=0;i<input.length;) {
      const hit = index.get(input[i])?.find(e=>input.startsWith(e.word,i) &&
        (input===e.word || e.word.length>1 || /[一-龯]/.test(e.word)));
      if (!hit) { unknown += input[i++]; continue; }
      if (unknown) parts.push({word:unknown});
      unknown = '';
      parts.push(hit);
      i += hit.word.length;
    }
    if (unknown) parts.push({word:unknown});
    return parts;
  }
  async function translate(text, targetLanguage, signal) {
    if (targetLanguage==='ja' || !window.Translator) return '';
    const options = {sourceLanguage:'ja', targetLanguage};
    if (await Translator.availability(options) !== 'available') return '';
    signal.throwIfAborted();
    const model = await Translator.create({...options,signal});
    try { return await model.translate(text,{signal}); }
    finally { model.destroy(); }
  }
  IJC.Lens = {lookup, translate};
})();
