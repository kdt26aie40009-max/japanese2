// Local providers. User input never becomes a network request.
(() => {
  'use strict';
  const {plain, kana} = IJC.ui;
  const languages = 'ja en zh ko vi ne id my'.split(' ');
  const signs = [
    '東口|ひがしぐち|東側の出入口|East exit|东口|동쪽 출구|Cửa phía đông|पूर्वी निकास|Pintu timur|အရှေ့ထွက်ပေါက်',
    '西口|にしぐち|西側の出入口|West exit|西口|서쪽 출구|Cửa phía tây|पश्चिमी निकास|Pintu barat|အနောက်ထွက်ပေါက်',
    '乗り場|のりば|乗り物に乗るところ|Boarding point|乘车处|승차장|Điểm lên xe|चढ्ने ठाउँ|Tempat naik|ယာဉ်တက်ရန်နေရာ',
    '切符売り場|きっぷうりば|切符を買うところ|Ticket office|售票处|매표소|Quầy vé|टिकट काउन्टर|Loket tiket|လက်မှတ်ရောင်းကောင်တာ',
    'バス停|ばすてい|バスに乗るところ|Bus stop|公交车站|버스 정류장|Trạm xe buýt|बस बिसौनी|Halte bus|ဘတ်စ်ကားမှတ်တိုင်',
    'トイレ|といれ|お手洗い|Restroom|卫生间|화장실|Nhà vệ sinh|शौचालय|Toilet|အိမ်သာ',
    '非常口|ひじょうぐち|緊急時の出口|Emergency exit|安全出口|비상구|Lối thoát hiểm|आपतकालीन निकास|Pintu darurat|အရေးပေါ်ထွက်ပေါက်',
    '撮影禁止|さつえいきんし|写真や動画を撮らないでください|No photography or filming|禁止拍摄|촬영 금지|Cấm quay phim, chụp ảnh|फोटो र भिडियो खिच्न निषेध|Dilarang mengambil foto atau video|ဓာတ်ပုံနှင့် ဗီဒီယို မရိုက်ရ',
    'すみません||すみません。|Excuse me.|打扰一下。|실례합니다.|Xin lỗi.|माफ गर्नुहोस्।|Permisi.|တစ်ဆိတ်လောက်။',
    'これはいくらですか||これはいくらですか|How much is this?|这个多少钱？|이것은 얼마예요?|Cái này bao nhiêu tiền?|यो कति पर्छ?|Berapa harga ini?|ဒါဘယ်လောက်လဲ။',
    'もう一度お願いします|もういちどおねがいします|もう一度お願いします|Please say that again.|请再说一遍。|다시 말씀해 주세요.|Xin hãy nói lại.|फेरि भन्नुहोस्।|Tolong ulangi.|ထပ်ပြောပေးပါ။',
    '入口|いりぐち|入るところ|Entrance|入口|입구|Lối vào|प्रवेशद्वार|Pintu masuk|ဝင်ပေါက်',
    '出口|でぐち|出るところ|Exit|出口|출구|Lối ra|निकास|Pintu keluar|ထွက်ပေါက်',
    '改札口|かいさつぐち|切符を確認するところ|Ticket gate|检票口|개찰구|Cổng soát vé|टिकट जाँच द्वार|Gerbang tiket|လက်မှတ်စစ်ဂိတ်',
    '駅|えき|電車に乗り降りするところ|Station|车站|역|Nhà ga|स्टेसन|Stasiun|ဘူတာ',
    '立入禁止|たちいりきんし|入ってはいけません|No entry|禁止入内|출입 금지|Cấm vào|प्रवेश निषेध|Dilarang masuk|မဝင်ရ',
    'お手洗い|おてあらい|トイレ|Restroom|洗手间|화장실|Nhà vệ sinh|शौचालय|Toilet|အိမ်သာ',
    'ありがとうございます|ありがとうございます|感謝のことば|Thank you.|谢谢。|감사합니다.|Cảm ơn.|धन्यवाद।|Terima kasih.|ကျေးဇူးတင်ပါတယ်။'
  ];
  const aliases = {
    'kamakura-koko-mae':['鎌倉高校前駅|かまくらこうこうまええき'],
    'suga-jinja':['須賀神社|すがじんじゃ','男坂の階段|おとこざかのかいだん'],
    'toyosato-school':['豊郷小学校旧校舎|とよさとしょうがっこうきゅうこうしゃ'],
    'chichibu-bridge':['旧秩父橋|きゅうちちぶばし'],
    'fushimi-inari':['伏見稲荷|ふしみいなり'],
    asakusa:['浅草寺|せんそうじ','雷門|かみなりもん']
  };
  const patterns = [
    [/^(.+?)はどこ(?:ですか|にありますか)?$/, '#はどこですか？|Where is #?|#在哪里？|# 위치가 어디예요?|# ở đâu?|# कहाँ छ?|Di mana #?|# ဘယ်မှာလဲ။'],
    [/^(.+?)(?:へ|に)(?:行|い)きたい(?:です)?$/, '#に行きたいです。|I want to go to #.|我想去#。|#에 가고 싶어요.|Tôi muốn đến #.|म # जान चाहन्छु।|Saya ingin pergi ke #.|# ကို သွားချင်ပါတယ်။'],
    [/^(.+?)までいくらですか$/, '#までいくらですか？|How much is the fare to #?|到#多少钱？|#까지 얼마예요?|Đến # hết bao nhiêu tiền?|# सम्मको भाडा कति हो?|Berapa ongkos ke #?|# အထိ ခရီးစရိတ် ဘယ်လောက်လဲ။'],
    [/^この(?:電車|でんしゃ)は(.+?)(?:に|へ)(?:行|い)きますか$/, 'この電車は#に行きますか？|Does this train go to #?|这趟列车去#吗？|이 열차는 #에 가나요?|Tàu này có đến # không?|के यो रेल # जान्छ?|Apakah kereta ini menuju #?|ဒီရထားက # ကို သွားပါသလား။'],
    [/^(.+?)までどうやって(?:行|い)きますか$/, '#までどうやって行きますか？|How do I get to #?|去#怎么走？|#까지 어떻게 가요?|Đi đến # bằng cách nào?|# कसरी जाने?|Bagaimana cara pergi ke #?|# ကို ဘယ်လိုသွားရမလဲ။'],
    [/^ここは(.+?)ですか$/, 'ここは#ですか？|Is this #?|这里是#吗？|여기가 # 맞나요?|Đây có phải là # không?|के यो # हो?|Apakah ini #?|ဒီနေရာက # လား။']
  ];
  function sentence(text, lang) {
    if (!languages.includes(lang)) return '';
    const all = lookup(text);
    if (all.length===1 && all[0].meanings?.[lang]) return all[0].meanings[lang];
    const pieces = text.normalize('NFKC').split(/[。!?\n]+/).map(s=>s.replace(/\s/g,'')).filter(Boolean);
    const lines = [];
    for (const piece of pieces) {
      let value;
      for (const [pattern,forms] of patterns) {
        const m = piece.match(pattern);
        if (!m) continue;
        const [noun,...rest] = lookup(m[1]);
        if (rest.length || !noun?.meanings || (!noun.pref && !noun.sign) ||
            (noun.type && noun.type!=='touristSpot')) break;
        const name = lang==='ja'?(noun.canonical || noun.word):noun.meanings[lang];
        if (!name) break;
        const form = forms.split('|')[languages.indexOf(lang)];
        value = form.replace('#',name);
        break;
      }
      if (!value) {
        const [entry,...rest] = lookup(piece);
        if (rest.length || !entry?.meanings?.[lang]) return '';
        value = lang==='ja'?piece+(pieces.length>1?'。':''):entry.meanings[lang];
      }
      lines.push(value);
    }
    return lines.join(' ');
  }
  const readings = 'ほっかいどう あおもりけん いわてけん みやぎけん あきたけん やまがたけん ふくしまけん いばらきけん とちぎけん ぐんまけん さいたまけん ちばけん とうきょうと かながわけん にいがたけん とやまけん いしかわけん ふくいけん やまなしけん ながのけん ぎふけん しずおかけん あいちけん みえけん しがけん きょうとふ おおさかふ ひょうごけん ならけん わかやまけん とっとりけん しまねけん おかやまけん ひろしまけん やまぐちけん とくしまけん かがわけん えひめけん こうちけん ふくおかけん さがけん ながさきけん くまもとけん おおいたけん みやざきけん かごしまけん おきなわけん'.split(' ');
  let index;
  function build() {
    const entries = new Map();
    const sounds = new Map();
    function learnReadings(text) {
      for (const [,word,yomi] of text.matchAll(/\{([^{}|]+)\|([ぁ-んー]+)\}/g)) {
        if (!sounds.has(word)) sounds.set(word,new Set());
        sounds.get(word).add(yomi);
      }
    }
    function put(word, reading, meanings, extra = {}) {
      if (!word || !meanings || typeof word !== 'string') return;
      const key = plain(word).normalize('NFKC').replace(/\s/g,'');
      if (!key) return;
      const sound = reading || kana(word);
      entries.set(key, {word:key, reading:sound === key ? '' : sound, meanings, ...extra});
    }
    function collect(item) {
      if (typeof item==='string') return learnReadings(item);
      if (!item || typeof item !== 'object') return;
      if (item.line && item.en && item.zh) put(item.line,'',item);
      if (item.jp && item.meaning && item.meaning.en && !entries.has(plain(item.jp)))
        put(item.jp, item.reading || item.speak, item.meaning, {note:item.note});
      Object.values(item).forEach(collect);
    }
    collect(IJC.data.levels);
    collect(IJC.data.tourism);
    collect(IJC.data.conversations);
    for (const {from,to} of IJC.data.easyDictionary.entries)
      if (!entries.has(from)) put(from, '', {ja:plain(to)});
    for (const row of signs) {
      const [word,reading,...values] = row.split('|');
      put(word, reading, Object.fromEntries(languages.map((l,i)=>[l,values[i]])),{sign:!['ありがとうございます','すみません','これはいくらですか','もう一度お願いします'].includes(word)});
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
      const extra = {pref, info:spot.summary, area:spot.area, tour:spot.id};
      put(spot.title, '', spot.subtitle, extra);
      for (const alias of aliases[spot.id] || []) {
        const [word,sound] = alias.split('|');
        put(word,sound,entries.get(word)?.meanings || spot.subtitle,{...extra,alias:true});
      }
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
    for (const entry of [...entries.values()]) {
      if (!entry.pref || (entry.type && entry.type!=='touristSpot') ||
          !entry.reading || entry.reading.length<3 || entries.has(entry.reading)) continue;
      put(entry.reading,'',entry.meanings,{...entry,word:entry.reading,canonical:entry.word,reading:''});
    }
    for (const [word,variants] of sounds) {
      if (entries.has(word) || !/[一-龯]/.test(word)) continue;
      entries.set(word,variants.size===1 ? {word,reading:[...variants][0]} : {word,variants:[...variants]});
    }
    for (const [word,reading] of [['行き','いき'],['行く','いく'],['行っ','いっ']])
      entries.set(word,{...entries.get(word),word,reading});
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
      let hit = index.get(input[i])?.find(e=>input.startsWith(e.word,i) &&
        (input===e.word || e.word.length>1 || /[一-龯]/.test(e.word)));
      if (!hit?.pref && !hit?.sign) {
        const match=IJC.Lens.readingMatch?.(input,i,(hit?.word.length || 0)+1);
        if (match) hit=match;
      }
      const places=IJC.Lens.postal?.(input,i) || [];
      if (places.length && (!hit || places[0].word.length>hit.word.length ||
          (places[0].word===hit.word && !hit.meanings))) {
        const variants=[...new Set(places.map(p=>p.reading))];
        hit={word:places[0].word,places,...(variants.length===1?{reading:variants[0]}:{variants})};
      }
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
    const local = sentence(text,targetLanguage);
    if (local) return local;
    if (targetLanguage==='ja' || !window.Translator) return '';
    const options = {sourceLanguage:'ja', targetLanguage};
    if (await Translator.availability(options) !== 'available') return '';
    signal.throwIfAborted();
    const model = await Translator.create({...options,signal});
    try { signal.throwIfAborted(); return await model.translate(text,{signal}); }
    finally { model.destroy(); }
  }
  IJC.Lens = {lookup, translate, sentence};
})();
