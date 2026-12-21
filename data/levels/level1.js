/**
 * レベル1：ひらがな・カタカナ
 *
 * 書き方メモ（全レベル共通）
 * - ふりがな：{漢字|かんじ}
 * - 意味：meaning: { en, zh, ko, vi, ne, id }
 * - 問題の形式は js/features/quiz-engine.js の先頭を参照
 * - 問題の id は必ず明記する（例：id: 'L1-s1-p1'）。既存904問の id は tests/qa/QID-904.csv の永続キーで、
 *   並べかえ・軽微な訂正でも変えない。別の問題に差し替えるときは q-00000001 形式で新しく発行する
 * - ステージの並び順は自由に変えてよい（id は変えない）
 */
(function () {
  // ---- 翻訳の小さなヘルパー（このファイルの中だけで使う）
  /** 6言語の意味 */
  const M = (en, zh, ko, vi, ne, id) => ({ en, zh, ko, vi, ne, id });
  /** かなの音：S('sa') → the sound "sa" */
  const S = (r) => M(`the sound "${r}"`, `“${r}”的音`, `"${r}" 소리`, `âm "${r}"`, `"${r}" को ध्वनि`, `bunyi "${r}"`);
  /** 全言語で同じ文字列 */
  const same = (x) => M(x, x, x, x, x, x);
  /** 似ている文字の見出し：V('pa', 'ba') */
  const V = (...rs) => {
    const s = rs.join(' / ');
    return M(`Look-alikes: ${s}`, `相似的字：${s}`, `비슷한 글자: ${s}`, `Chữ giống nhau: ${s}`, `उस्तै देखिने अक्षर: ${s}`, `Huruf yang mirip: ${s}`);
  };
  /** サブタイトル */
  const H = (r) => M(`Hiragana: ${r}`, `平假名：${r}`, `히라가나: ${r}`, `Hiragana: ${r}`, `हिरागाना: ${r}`, `Hiragana: ${r}`);
  const K = (r) => M(`Katakana: ${r}`, `片假名：${r}`, `가타카나: ${r}`, `Katakana: ${r}`, `काताकाना: ${r}`, `Katakana: ${r}`);
  /** カタカナの行：R('sa', 'さしすせそ') */
  const R = (row, hira) => M(`the ${row} row (= ${hira})`, `${row}行（= ${hira}）`, `${row}행 (= ${hira})`, `hàng ${row} (= ${hira})`, `${row} पङ्क्ति (= ${hira})`, `baris ${row} (= ${hira})`);

  IJC.registerLevel({
    id: 'L1',
    order: 1,
    jlpt: 'N5',
    title: 'ひらがな・カタカナ',
    description: '{日本語|にほんご}の{文字|もじ}から{始|はじ}めます。',
    summary: M(
      'Learn to read all hiragana and katakana, including look-alike characters.',
      '学会读所有平假名和片假名，包括容易混淆的字。',
      '비슷한 글자를 포함해 히라가나와 가타카나를 모두 읽을 수 있게 됩니다.',
      'Học đọc toàn bộ hiragana và katakana, kể cả các chữ dễ nhầm.',
      'उस्तै देखिने अक्षरसहित सबै हिरागाना र काताकाना पढ्न सिक्नुहोस्।',
      'Belajar membaca semua hiragana dan katakana, termasuk huruf yang mirip.'
    ),
    topics: [
      'ひらがなの{読|よ}み{方|かた}',
      'カタカナの{読|よ}み{方|かた}',
      '{濁音|だくおん}・{半濁音|はんだくおん}・{拗音|ようおん}',
      '{形|かたち}が{似|に}ている{文字|もじ}',
      '{基本|きほん}の{単語|たんご}'
    ],
    stages: [
      // ================= ひらがな あ〜こ
      {
        id: 's1',
        title: 'ひらがな（あ〜こ）',
        subtitle: H('あ – こ'),
        intro: [
          { text: 'ひらがなは、{日本語|にほんご}の{基本|きほん}の{文字|もじ}です。', en: 'Hiragana is the basic Japanese script.', zh: '平假名是日语的基本文字。', ko: '히라가나는 일본어의 기본 문자입니다.', vi: 'Hiragana là chữ cơ bản của tiếng Nhật.', ne: 'हिरागाना जापानी भाषाको आधारभूत लिपि हो।', id: 'Hiragana adalah huruf dasar bahasa Jepang.' },
          { text: '{一|ひと}つの{文字|もじ}が、{一|ひと}つの{音|おと}です。', en: 'Each character is one sound.', zh: '一个字代表一个音。', ko: '한 글자가 한 소리입니다.', vi: 'Mỗi chữ là một âm.', ne: 'एउटा अक्षर एउटा ध्वनि हो।', id: 'Satu huruf adalah satu bunyi.' },
          { text: 'まず「あいうえお」と「かきくけこ」を{覚|おぼ}えましょう。', en: 'First, learn a-i-u-e-o and ka-ki-ku-ke-ko.', zh: '先记住“あいうえお”和“かきくけこ”。', ko: '먼저 "あいうえお"와 "かきくけこ"를 외웁시다.', vi: 'Trước tiên, hãy nhớ "あいうえお" và "かきくけこ".', ne: 'पहिले "あいうえお" र "かきくけこ" सम्झौं।', id: 'Pertama, hafalkan "あいうえお" dan "かきくけこ".' }
        ],
        items: [
          { jp: 'あ', reading: 'a', meaning: S('a'), words: [{ jp: 'あさ', reading: 'asa', meaning: M('morning', '早上', '아침', 'buổi sáng', 'बिहान', 'pagi') }] },
          { jp: 'い', reading: 'i', meaning: S('i'), words: [{ jp: 'いぬ', reading: 'inu', meaning: M('dog', '狗', '개', 'con chó', 'कुकुर', 'anjing') }] },
          { jp: 'う', reading: 'u', meaning: S('u'), words: [{ jp: 'うみ', reading: 'umi', meaning: M('sea', '海', '바다', 'biển', 'समुद्र', 'laut') }] },
          { jp: 'え', reading: 'e', meaning: S('e'), words: [{ jp: 'えき', reading: 'eki', meaning: M('station', '车站', '역', 'nhà ga', 'स्टेसन', 'stasiun') }] },
          { jp: 'お', reading: 'o', meaning: S('o'), words: [{ jp: 'おかし', reading: 'okashi', meaning: M('sweets', '点心；零食', '과자', 'bánh kẹo', 'मिठाई', 'kue; camilan') }] },
          { jp: 'か', reading: 'ka', meaning: S('ka'), words: [{ jp: 'かさ', reading: 'kasa', meaning: M('umbrella', '雨伞', '우산', 'cái ô', 'छाता', 'payung') }] },
          { jp: 'き', reading: 'ki', meaning: S('ki'), words: [{ jp: 'き', reading: 'ki', meaning: M('tree', '树', '나무', 'cây', 'रूख', 'pohon') }] },
          { jp: 'く', reading: 'ku', meaning: S('ku'), words: [{ jp: 'くつ', reading: 'kutsu', meaning: M('shoes', '鞋', '신발', 'giày', 'जुत्ता', 'sepatu') }] },
          { jp: 'け', reading: 'ke', meaning: S('ke'), words: [{ jp: 'いけ', reading: 'ike', meaning: M('pond', '池塘', '연못', 'cái ao', 'पोखरी', 'kolam') }] },
          { jp: 'こ', reading: 'ko', meaning: S('ko'), words: [{ jp: 'こえ', reading: 'koe', meaning: M('voice', '声音', '목소리', 'giọng nói', 'आवाज', 'suara') }] }
        ],
        practice: [
          { id: 'L1-s1-p1', type: 'choice', q: '「あ」の{読|よ}み{方|かた}は？', speak: 'あ', choices: ['a', 'i', 'u', 'o'], answer: 'a' },
          { id: 'L1-s1-p2', type: 'choice', q: '「ki」はどれ？', choices: ['き', 'さ', 'け', 'こ'], answer: 'き' },
          { id: 'L1-s1-p3', type: 'picture', image: '☂️', imageLabel: 'umbrella', q: 'これは{何|なん}ですか。', choices: ['かさ', 'くつ', 'いけ', 'こえ'], answer: 'かさ' }
        ],
        test: [
          { id: 'L1-s1-t1', type: 'choice', q: '「う」の{読|よ}み{方|かた}は？', speak: 'う', choices: ['u', 'o', 'a', 'e'], answer: 'u' },
          { id: 'L1-s1-t2', type: 'choice', q: '「ko」はどれ？', choices: ['こ', 'く', 'け', 'か'], answer: 'こ' },
          { id: 'L1-s1-t3', type: 'choice', q: '「え」の{読|よ}み{方|かた}は？', speak: 'え', choices: ['e', 'i', 'o', 'u'], answer: 'e' },
          { id: 'L1-s1-t4', type: 'picture', image: '👟', imageLabel: 'shoes', q: 'これは{何|なん}ですか。', choices: ['くつ', 'かさ', 'いけ', 'えき'], answer: 'くつ' },
          { id: 'L1-s1-t5', type: 'picture', image: '🐕', imageLabel: 'dog', q: 'これは{何|なん}ですか。', choices: ['いぬ', 'うみ', 'あさ', 'おかし'], answer: 'いぬ' }
        ]
      },

      // ================= ひらがな さ〜と
      {
        id: 's4',
        title: 'ひらがな（さ〜と）',
        subtitle: H('さ – と'),
        intro: [
          { text: '「さしすせそ」と「たちつてと」を{覚|おぼ}えましょう。', en: 'Learn sa-shi-su-se-so and ta-chi-tsu-te-to.', zh: '记住“さしすせそ”和“たちつてと”。', ko: '"さしすせそ"와 "たちつてと"를 외웁시다.', vi: 'Hãy nhớ "さしすせそ" và "たちつてと".', ne: '"さしすせそ" र "たちつてと" सम्झौं।', id: 'Hafalkan "さしすせそ" dan "たちつてと".' },
          { text: '「し」は shi、「ち」は chi、「つ」は tsu と{読|よ}みます。', en: 'し is "shi", ち is "chi", and つ is "tsu".', zh: '“し”读shi，“ち”读chi，“つ”读tsu。', ko: 'し는 shi, ち는 chi, つ는 tsu로 읽습니다.', vi: 'し đọc là shi, ち là chi, つ là tsu.', ne: 'し लाई shi, ち लाई chi र つ लाई tsu पढिन्छ।', id: 'し dibaca shi, ち dibaca chi, dan つ dibaca tsu.' },
          { text: '「す」と「つ」は{音|おと}が{違|ちが}います。（す＝su、つ＝tsu）', en: 'す and つ sound different (su / tsu).', zh: '“す”和“つ”发音不同（su／tsu）。', ko: 'す와 つ는 소리가 다릅니다 (su / tsu).', vi: 'す và つ có âm khác nhau (su / tsu).', ne: 'す र つ को ध्वनि फरक छ (su / tsu)।', id: 'す dan つ bunyinya berbeda (su / tsu).' }
        ],
        items: [
          { jp: 'さ', reading: 'sa', meaning: S('sa'), words: [{ jp: 'さかな', reading: 'sakana', meaning: M('fish', '鱼', '물고기', 'con cá', 'माछा', 'ikan') }] },
          { jp: 'し', reading: 'shi', meaning: S('shi'), words: [{ jp: 'しお', reading: 'shio', meaning: M('salt', '盐', '소금', 'muối', 'नुन', 'garam') }], note: '「si」ではなく「shi」の{音|おと}です。' },
          { jp: 'す', reading: 'su', meaning: S('su'), words: [{ jp: 'すし', reading: 'sushi', meaning: M('sushi', '寿司', '초밥', 'sushi', 'सुसी', 'sushi') }] },
          { jp: 'せ', reading: 'se', meaning: S('se'), words: [{ jp: 'せかい', reading: 'sekai', meaning: M('world', '世界', '세계', 'thế giới', 'संसार', 'dunia') }] },
          { jp: 'そ', reading: 'so', meaning: S('so'), words: [{ jp: 'そら', reading: 'sora', meaning: M('sky', '天空', '하늘', 'bầu trời', 'आकाश', 'langit') }] },
          { jp: 'た', reading: 'ta', meaning: S('ta'), words: [{ jp: 'たこ', reading: 'tako', meaning: M('octopus', '章鱼', '문어', 'con bạch tuộc', 'अक्टोपस', 'gurita') }] },
          { jp: 'ち', reading: 'chi', meaning: S('chi'), words: [{ jp: 'くち', reading: 'kuchi', meaning: M('mouth', '嘴', '입', 'cái miệng', 'मुख', 'mulut') }], note: '「ti」ではなく「chi」の{音|おと}です。' },
          { jp: 'つ', reading: 'tsu', meaning: S('tsu'), words: [{ jp: 'つくえ', reading: 'tsukue', meaning: M('desk', '桌子', '책상', 'cái bàn', 'टेबल', 'meja') }], note: '「tu」ではなく「tsu」の{音|おと}です。' },
          { jp: 'て', reading: 'te', meaning: S('te'), words: [{ jp: 'て', reading: 'te', meaning: M('hand', '手', '손', 'bàn tay', 'हात', 'tangan') }] },
          { jp: 'と', reading: 'to', meaning: S('to'), words: [{ jp: 'とけい', reading: 'tokei', meaning: M('clock; watch', '钟表', '시계', 'đồng hồ', 'घडी', 'jam') }] }
        ],
        practice: [
          { id: 'L1-s4-p1', type: 'choice', q: '「さ」の{読|よ}み{方|かた}は？', speak: 'さ', choices: ['sa', 'shi', 'su', 'so'], answer: 'sa' },
          { id: 'L1-s4-p2', type: 'choice', q: '「tsu」はどれ？', choices: ['つ', 'す', 'そ', 'し'], answer: 'つ' },
          { id: 'L1-s4-p3', type: 'picture', image: '🐟', imageLabel: 'fish', q: 'これは{何|なん}ですか。', choices: ['さかな', 'たこ', 'すし', 'とけい'], answer: 'さかな' },
          { id: 'L1-s4-p4', type: 'choice', q: '「し」の{読|よ}み{方|かた}は？', speak: 'し', choices: ['shi', 'chi', 'tsu', 'su'], answer: 'shi' }
        ],
        test: [
          { id: 'L1-s4-t1', type: 'choice', q: '「ち」の{読|よ}み{方|かた}は？', speak: 'ち', choices: ['chi', 'shi', 'tsu', 'te'], answer: 'chi' },
          { id: 'L1-s4-t2', type: 'choice', q: '「to」はどれ？', choices: ['と', 'て', 'た', 'そ'], answer: 'と' },
          { id: 'L1-s4-t3', type: 'picture', image: '🍣', imageLabel: 'sushi', q: 'これは{何|なん}ですか。', choices: ['すし', 'さかな', 'しお', 'そら'], answer: 'すし' },
          { id: 'L1-s4-t4', type: 'picture', image: '🐙', imageLabel: 'octopus', q: 'これは{何|なん}ですか。', choices: ['たこ', 'すし', 'とけい', 'つくえ'], answer: 'たこ' },
          { id: 'L1-s4-t5', type: 'picture', image: '⏰', imageLabel: 'clock', q: 'これは{何|なん}ですか。', choices: ['とけい', 'つくえ', 'くち', 'せかい'], answer: 'とけい' },
          { id: 'L1-s4-t6', type: 'choice', q: '「そら」の{読|よ}み{方|かた}は？', speak: 'そら', choices: ['sora', 'sara', 'tora', 'soru'], answer: 'sora' },
          { id: 'L1-s4-t7', type: 'order', q: 'ならべて「つくえ」にしましょう。', answer: ['つ', 'く', 'え'] }
        ]
      },

      // ================= ひらがな な〜ほ
      {
        id: 's5',
        title: 'ひらがな（な〜ほ）',
        subtitle: H('な – ほ'),
        intro: [
          { text: '「なにぬねの」と「はひふへほ」を{覚|おぼ}えましょう。', en: 'Learn na-ni-nu-ne-no and ha-hi-fu-he-ho.', zh: '记住“なにぬねの”和“はひふへほ”。', ko: '"なにぬねの"와 "はひふへほ"를 외웁시다.', vi: 'Hãy nhớ "なにぬねの" và "はひふへほ".', ne: '"なにぬねの" र "はひふへほ" सम्झौं।', id: 'Hafalkan "なにぬねの" dan "はひふへほ".' },
          { text: '「ふ」は「fu」と「hu」の{間|あいだ}の{音|おと}です。', en: 'ふ sounds between "fu" and "hu".', zh: '“ふ”的发音在fu和hu之间。', ko: 'ふ는 "fu"와 "hu"의 중간 소리입니다.', vi: 'ふ là âm nằm giữa "fu" và "hu".', ne: 'ふ "fu" र "hu" बीचको ध्वनि हो।', id: 'ふ adalah bunyi antara "fu" dan "hu".' },
          { text: '「は」と「へ」は、{助詞|じょし}のとき「わ」「え」と{読|よ}みます。', en: 'As particles, は is read "wa" and へ is read "e".', zh: '作助词时，“は”读wa，“へ”读e。', ko: '조사일 때 は는 "wa", へ는 "e"로 읽습니다.', vi: 'Khi là trợ từ, は đọc là "wa", へ đọc là "e".', ne: 'विभक्तिको रूपमा は लाई "wa" र へ लाई "e" पढिन्छ।', id: 'Sebagai partikel, は dibaca "wa" dan へ dibaca "e".' }
        ],
        items: [
          { jp: 'な', reading: 'na', meaning: S('na'), words: [{ jp: 'なつ', reading: 'natsu', meaning: M('summer', '夏天', '여름', 'mùa hè', 'गर्मी याम', 'musim panas') }] },
          { jp: 'に', reading: 'ni', meaning: S('ni'), words: [{ jp: 'にく', reading: 'niku', meaning: M('meat', '肉', '고기', 'thịt', 'मासु', 'daging') }] },
          { jp: 'ぬ', reading: 'nu', meaning: S('nu'), words: [{ jp: 'ぬの', reading: 'nuno', meaning: M('cloth', '布', '천', 'vải', 'कपडा', 'kain') }] },
          { jp: 'ね', reading: 'ne', meaning: S('ne'), words: [{ jp: 'ねこ', reading: 'neko', meaning: M('cat', '猫', '고양이', 'con mèo', 'बिरालो', 'kucing') }] },
          { jp: 'の', reading: 'no', meaning: S('no'), words: [{ jp: 'のみもの', reading: 'nomimono', meaning: M('drink', '饮料', '음료', 'đồ uống', 'पेय पदार्थ', 'minuman') }] },
          { jp: 'は', reading: 'ha', meaning: S('ha'), words: [{ jp: 'はな', reading: 'hana', meaning: M('flower', '花', '꽃', 'hoa', 'फूल', 'bunga') }], note: '「わたしは」の「は」は「わ」と{読|よ}みます。' },
          { jp: 'ひ', reading: 'hi', meaning: S('hi'), words: [{ jp: 'ひと', reading: 'hito', meaning: M('person', '人', '사람', 'người', 'मानिस', 'orang') }] },
          { jp: 'ふ', reading: 'fu', meaning: S('fu'), words: [{ jp: 'ふね', reading: 'fune', meaning: M('ship; boat', '船', '배', 'con thuyền', 'पानीजहाज', 'kapal') }] },
          { jp: 'へ', reading: 'he', meaning: S('he'), words: [{ jp: 'へや', reading: 'heya', meaning: M('room', '房间', '방', 'căn phòng', 'कोठा', 'kamar') }], note: '「えきへ{行|い}きます」の「へ」は「え」と{読|よ}みます。' },
          { jp: 'ほ', reading: 'ho', meaning: S('ho'), words: [{ jp: 'ほし', reading: 'hoshi', meaning: M('star', '星星', '별', 'ngôi sao', 'तारा', 'bintang') }] }
        ],
        practice: [
          { id: 'L1-s5-p1', type: 'choice', q: '「ね」の{読|よ}み{方|かた}は？', speak: 'ね', choices: ['ne', 'nu', 'na', 'no'], answer: 'ne' },
          { id: 'L1-s5-p2', type: 'choice', q: '「fu」はどれ？', choices: ['ふ', 'ひ', 'へ', 'ほ'], answer: 'ふ' },
          { id: 'L1-s5-p3', type: 'picture', image: '🐈', imageLabel: 'cat', q: 'これは{何|なん}ですか。', choices: ['ねこ', 'いぬ', 'はな', 'ふね'], answer: 'ねこ' }
        ],
        test: [
          { id: 'L1-s5-t1', type: 'choice', q: '「ひ」の{読|よ}み{方|かた}は？', speak: 'ひ', choices: ['hi', 'ha', 'fu', 'ho'], answer: 'hi' },
          { id: 'L1-s5-t2', type: 'choice', q: '「no」はどれ？', choices: ['の', 'ぬ', 'な', 'ね'], answer: 'の' },
          { id: 'L1-s5-t3', type: 'picture', image: '🌸', imageLabel: 'flower', q: 'これは{何|なん}ですか。', choices: ['はな', 'ほし', 'ひと', 'なつ'], answer: 'はな' },
          { id: 'L1-s5-t4', type: 'picture', image: '⭐', imageLabel: 'star', q: 'これは{何|なん}ですか。', choices: ['ほし', 'はな', 'ふね', 'へや'], answer: 'ほし' },
          { id: 'L1-s5-t5', type: 'picture', image: '🚢', imageLabel: 'ship', q: 'これは{何|なん}ですか。', choices: ['ふね', 'ぬの', 'にく', 'ねこ'], answer: 'ふね' },
          { id: 'L1-s5-t6', type: 'choice', q: '「にく」の{読|よ}み{方|かた}は？', speak: 'にく', choices: ['niku', 'naku', 'nuku', 'hiku'], answer: 'niku' },
          { id: 'L1-s5-t7', type: 'order', q: 'ならべて「さかな」にしましょう。', answer: ['さ', 'か', 'な'] }
        ]
      },

      // ================= ひらがな ま〜よ
      {
        id: 's6',
        title: 'ひらがな（ま〜よ）',
        subtitle: H('ま – よ'),
        intro: [
          { text: '「まみむめも」と「やゆよ」を{覚|おぼ}えましょう。', en: 'Learn ma-mi-mu-me-mo and ya-yu-yo.', zh: '记住“まみむめも”和“やゆよ”。', ko: '"まみむめも"와 "やゆよ"를 외웁시다.', vi: 'Hãy nhớ "まみむめも" và "やゆよ".', ne: '"まみむめも" र "やゆよ" सम्झौं।', id: 'Hafalkan "まみむめも" dan "やゆよ".' },
          { text: 'や{行|ぎょう}は「や・ゆ・よ」の3つだけです。', en: 'The ya-row has only three: ya, yu, yo.', zh: 'や行只有“や・ゆ・よ”三个。', ko: 'や행은 "や・ゆ・よ" 세 개뿐입니다.', vi: 'Hàng や chỉ có 3 chữ: や, ゆ, よ.', ne: 'や पङ्क्तिमा "や・ゆ・よ" तीन मात्र छन्।', id: 'Baris や hanya ada tiga: や, ゆ, よ.' },
          { text: '「め」は「ぬ」と{形|かたち}が{似|に}ています。よく{見|み}ましょう。', en: 'め looks like ぬ. Look carefully.', zh: '“め”和“ぬ”长得很像，要仔细看。', ko: 'め는 ぬ와 모양이 비슷합니다. 잘 보세요.', vi: 'め trông giống ぬ. Hãy nhìn kỹ.', ne: 'め र ぬ उस्तै देखिन्छन्। ध्यान दिएर हेरौं।', id: 'め mirip dengan ぬ. Perhatikan baik-baik.' }
        ],
        items: [
          { jp: 'ま', reading: 'ma', meaning: S('ma'), words: [{ jp: 'まど', reading: 'mado', meaning: M('window', '窗户', '창문', 'cửa sổ', 'झ्याल', 'jendela') }] },
          { jp: 'み', reading: 'mi', meaning: S('mi'), words: [{ jp: 'みみ', reading: 'mimi', meaning: M('ear', '耳朵', '귀', 'tai', 'कान', 'telinga') }] },
          { jp: 'む', reading: 'mu', meaning: S('mu'), words: [{ jp: 'むし', reading: 'mushi', meaning: M('insect; bug', '虫子', '벌레', 'côn trùng', 'कीरा', 'serangga') }] },
          { jp: 'め', reading: 'me', meaning: S('me'), words: [{ jp: 'め', reading: 'me', meaning: M('eye', '眼睛', '눈 (신체)', 'mắt', 'आँखा', 'mata') }] },
          { jp: 'も', reading: 'mo', meaning: S('mo'), words: [{ jp: 'もも', reading: 'momo', meaning: M('peach', '桃子', '복숭아', 'quả đào', 'आरु', 'buah persik') }] },
          { jp: 'や', reading: 'ya', meaning: S('ya'), words: [{ jp: 'やま', reading: 'yama', meaning: M('mountain', '山', '산', 'núi', 'पहाड', 'gunung') }] },
          { jp: 'ゆ', reading: 'yu', meaning: S('yu'), words: [{ jp: 'ゆき', reading: 'yuki', meaning: M('snow', '雪', '눈 (날씨)', 'tuyết', 'हिउँ', 'salju') }] },
          { jp: 'よ', reading: 'yo', meaning: S('yo'), words: [{ jp: 'よる', reading: 'yoru', meaning: M('night', '夜晚', '밤', 'ban đêm', 'रात', 'malam') }] }
        ],
        practice: [
          { id: 'L1-s6-p1', type: 'choice', q: '「む」の{読|よ}み{方|かた}は？', speak: 'む', choices: ['mu', 'me', 'mi', 'mo'], answer: 'mu' },
          { id: 'L1-s6-p2', type: 'choice', q: '「yu」はどれ？', choices: ['ゆ', 'よ', 'や', 'む'], answer: 'ゆ' },
          { id: 'L1-s6-p3', type: 'picture', image: '⛰️', imageLabel: 'mountain', q: 'これは{何|なん}ですか。', choices: ['やま', 'まど', 'ゆき', 'もも'], answer: 'やま' }
        ],
        test: [
          { id: 'L1-s6-t1', type: 'choice', q: '「め」の{読|よ}み{方|かた}は？', speak: 'め', choices: ['me', 'mu', 'ma', 'mi'], answer: 'me' },
          { id: 'L1-s6-t2', type: 'choice', q: '「yo」はどれ？', choices: ['よ', 'ゆ', 'や', 'も'], answer: 'よ' },
          { id: 'L1-s6-t3', type: 'picture', image: '🍑', imageLabel: 'peach', q: 'これは{何|なん}ですか。', choices: ['もも', 'むし', 'みみ', 'まど'], answer: 'もも' },
          { id: 'L1-s6-t4', type: 'picture', image: '❄️', imageLabel: 'snow', q: 'これは{何|なん}ですか。', choices: ['ゆき', 'よる', 'やま', 'め'], answer: 'ゆき' },
          { id: 'L1-s6-t5', type: 'picture', image: '🐛', imageLabel: 'bug', q: 'これは{何|なん}ですか。', choices: ['むし', 'もも', 'ゆき', 'みみ'], answer: 'むし' },
          { id: 'L1-s6-t6', type: 'picture', image: '👂', imageLabel: 'ear', q: 'これは{何|なん}ですか。', choices: ['みみ', 'め', 'て', 'くち'], answer: 'みみ' },
          { id: 'L1-s6-t7', type: 'order', q: 'ならべて「やすみ」にしましょう。', answer: ['や', 'す', 'み'] }
        ]
      },

      // ================= ひらがな ら〜ん
      {
        id: 's7',
        title: 'ひらがな（ら〜ん）',
        subtitle: H('ら – ん'),
        intro: [
          { text: '「らりるれろ」と「わ・を・ん」を{覚|おぼ}えましょう。', en: 'Learn ra-ri-ru-re-ro and wa, wo, n.', zh: '记住“らりるれろ”和“わ・を・ん”。', ko: '"らりるれろ"와 "わ・を・ん"을 외웁시다.', vi: 'Hãy nhớ "らりるれろ" và "わ・を・ん".', ne: '"らりるれろ" र "わ・を・ん" सम्झौं।', id: 'Hafalkan "らりるれろ" dan "わ・を・ん".' },
          { text: 'ら{行|ぎょう}は「r」と「l」の{間|あいだ}の{音|おと}です。', en: 'The ra-row sounds between "r" and "l".', zh: 'ら行的发音在r和l之间。', ko: 'ら행은 "r"과 "l"의 중간 소리입니다.', vi: 'Hàng ら là âm nằm giữa "r" và "l".', ne: 'ら पङ्क्ति "r" र "l" बीचको ध्वनि हो।', id: 'Baris ら berbunyi antara "r" dan "l".' },
          { text: '「を」は「お」と{同|おな}じ{音|おと}で、{助詞|じょし}だけに{使|つか}います。', en: 'を sounds like お and is used only as a particle.', zh: '“を”和“お”同音，只用作助词。', ko: 'を는 お와 같은 소리이고 조사로만 씁니다.', vi: 'を đọc giống お và chỉ dùng làm trợ từ.', ne: 'を को ध्वनि お जस्तै हो, विभक्तिमा मात्र प्रयोग हुन्छ।', id: 'を berbunyi sama dengan お dan hanya dipakai sebagai partikel.' },
          { text: '「ん」で{始|はじ}まる{言葉|ことば}はありません。', en: 'No word begins with ん.', zh: '没有以“ん”开头的词。', ko: 'ん으로 시작하는 단어는 없습니다.', vi: 'Không có từ nào bắt đầu bằng ん.', ne: 'ん बाट सुरु हुने शब्द छैन।', id: 'Tidak ada kata yang diawali ん.' }
        ],
        items: [
          { jp: 'ら', reading: 'ra', meaning: S('ra'), words: [{ jp: 'さら', reading: 'sara', meaning: M('plate', '盘子', '접시', 'cái đĩa', 'थाल', 'piring') }] },
          { jp: 'り', reading: 'ri', meaning: S('ri'), words: [{ jp: 'りんご', reading: 'ringo', meaning: M('apple', '苹果', '사과', 'quả táo', 'स्याउ', 'apel') }] },
          { jp: 'る', reading: 'ru', meaning: S('ru'), words: [{ jp: 'くるま', reading: 'kuruma', meaning: M('car', '汽车', '자동차', 'xe ô tô', 'कार', 'mobil') }] },
          { jp: 'れ', reading: 're', meaning: S('re'), words: [{ jp: 'これ', reading: 'kore', meaning: M('this', '这个', '이것', 'cái này', 'यो', 'ini') }] },
          { jp: 'ろ', reading: 'ro', meaning: S('ro'), words: [{ jp: 'いろ', reading: 'iro', meaning: M('color', '颜色', '색', 'màu sắc', 'रङ', 'warna') }] },
          { jp: 'わ', reading: 'wa', meaning: S('wa'), words: [{ jp: 'わたし', reading: 'watashi', meaning: M('I; me', '我', '저, 나', 'tôi', 'म', 'saya') }] },
          {
            jp: 'を', reading: 'o', speak: 'ほんをよみます',
            meaning: M('the sound "o" (particle only)', '“o”的音（只用作助词）', '"o" 소리 (조사 전용)', 'âm "o" (chỉ dùng làm trợ từ)', '"o" को ध्वनि (विभक्ति मात्र)', 'bunyi "o" (hanya partikel)'),
            words: [{ jp: 'ほんを よみます', reading: 'hon o yomimasu', meaning: M('I read a book.', '我读书。', '책을 읽습니다.', 'Tôi đọc sách.', 'म किताब पढ्छु।', 'Saya membaca buku.') }]
          },
          { jp: 'ん', reading: 'n', meaning: S('n'), words: [{ jp: 'ほん', reading: 'hon', meaning: M('book', '书', '책', 'quyển sách', 'किताब', 'buku') }] }
        ],
        practice: [
          { id: 'L1-s7-p1', type: 'choice', q: '「る」の{読|よ}み{方|かた}は？', speak: 'る', choices: ['ru', 'ro', 're', 'ri'], answer: 'ru' },
          { id: 'L1-s7-p2', type: 'choice', q: '「n」はどれ？', choices: ['ん', 'そ', 'り', 'わ'], answer: 'ん' },
          { id: 'L1-s7-p3', type: 'picture', image: '🍎', imageLabel: 'apple', q: 'これは{何|なん}ですか。', choices: ['りんご', 'くるま', 'ほん', 'いろ'], answer: 'りんご' }
        ],
        test: [
          { id: 'L1-s7-t1', type: 'choice', q: '「れ」の{読|よ}み{方|かた}は？', speak: 'れ', choices: ['re', 'ri', 'ra', 'ro'], answer: 're' },
          { id: 'L1-s7-t2', type: 'choice', q: '「wa」はどれ？', choices: ['わ', 'れ', 'ね', 'ろ'], answer: 'わ' },
          { id: 'L1-s7-t3', type: 'picture', image: '🚗', imageLabel: 'car', q: 'これは{何|なん}ですか。', choices: ['くるま', 'さら', 'ほん', 'りんご'], answer: 'くるま' },
          { id: 'L1-s7-t4', type: 'picture', image: '📖', imageLabel: 'book', q: 'これは{何|なん}ですか。', choices: ['ほん', 'はな', 'わたし', 'いろ'], answer: 'ほん' },
          { id: 'L1-s7-t5', type: 'choice', q: '「を」の{読|よ}み{方|かた}は？', speak: 'を', choices: ['o', 'a', 'n', 'wa'], answer: 'o', explain: '「を」は「お」と{同|おな}じ{音|おと}です。',
            explainTranslations: {
              en: "The particle を sounds like お.",
              zh: "助词「を」读作「お」。",
              ko: "조사 「を」는 「お」와 소리가 같아요.",
              vi: "Trợ từ を đọc giống お.",
              ne: "विभक्ति を को उच्चारण お जस्तै हुन्छ।",
              id: "Partikel を dibaca seperti お."
            } },
          { id: 'L1-s7-t6', type: 'choice', q: '「わたし」の{読|よ}み{方|かた}は？', speak: 'わたし', choices: ['watashi', 'watasu', 'wanashi', 'hatashi'], answer: 'watashi' },
          { id: 'L1-s7-t7', type: 'fill', q: 'ほん＿＿ よみます。', choices: ['を', 'お', 'ん', 'わ'], answer: 'を', explain: '{助詞|じょし}の「o」は「を」と{書|か}きます。',
            explainTranslations: {
              en: "Write the object marker pronounced “o” as を.",
              zh: "表示宾语的助词读作“o”，写作「を」。",
              ko: "목적어를 나타내는 조사 ‘오’는 「を」로 써요.",
              vi: "Trợ từ chỉ tân ngữ đọc là “o” và viết là を.",
              ne: "कर्म जनाउने ‘ओ’ लाई を लेखिन्छ।",
              id: "Partikel penanda objek yang berbunyi “o” ditulis を."
            } },
          { id: 'L1-s7-t8', type: 'order', q: 'ならべて「くるま」にしましょう。', answer: ['く', 'る', 'ま'] }
        ]
      },

      // ================= 濁音・半濁音・拗音
      {
        id: 's3',
        title: '{濁音|だくおん}・{半濁音|はんだくおん}・{拗音|ようおん}',
        subtitle: M('Voiced sounds, p-sounds, and combined sounds', '浊音、半浊音、拗音', '탁음·반탁음·요음', 'Âm đục, bán đục và âm ghép', 'घोष ध्वनि, p-ध्वनि र संयुक्त ध्वनि', 'Bunyi bersuara, bunyi p, dan bunyi gabungan'),
        intro: [
          { text: '「゛」をつけると、{音|おと}が{変|か}わります。（か → が）', en: '"゛" changes the sound: ka → ga.', zh: '加上“゛”，音会改变：か → が。', ko: '"゛"를 붙이면 소리가 바뀝니다: か → が.', vi: 'Thêm "゛" thì âm thay đổi: か → が.', ne: '"゛" थप्दा ध्वनि बदलिन्छ: か → が।', id: 'Dengan "゛", bunyinya berubah: か → が.' },
          { text: '「゜」をつけると、は → ぱ になります。', en: 'With "゜", ha becomes pa.', zh: '加上“゜”，は变成ぱ。', ko: '"゜"를 붙이면 は가 ぱ가 됩니다.', vi: 'Thêm "゜" thì は thành ぱ.', ne: '"゜" थप्दा は बाट ぱ हुन्छ।', id: 'Dengan "゜", は menjadi ぱ.' },
          { text: '{小|ちい}さい「ゃ・ゅ・ょ」で、きゃ・しゅ・ちょ などの{音|おと}になります。', en: 'Small ya / yu / yo make sounds like kya, shu, cho.', zh: '小的“ゃ・ゅ・ょ”构成きゃ、しゅ、ちょ等音。', ko: '작은 "ゃ・ゅ・ょ"로 きゃ・しゅ・ちょ 같은 소리를 만듭니다.', vi: 'ゃ, ゅ, ょ nhỏ tạo thành các âm như きゃ, しゅ, ちょ.', ne: 'सानो "ゃ・ゅ・ょ" ले きゃ, しゅ, ちょ जस्ता ध्वनि बनाउँछ।', id: 'ゃ, ゅ, ょ kecil membentuk bunyi seperti きゃ, しゅ, ちょ.' },
          { text: '{小|ちい}さい「っ」は、{少|すこ}し{止|と}まる{音|おと}です。', en: 'Small "っ" is a short pause.', zh: '小的“っ”表示短暂停顿。', ko: '작은 "っ"는 잠깐 멈추는 소리입니다.', vi: 'っ nhỏ là một khoảng ngắt ngắn.', ne: 'सानो "っ" छोटो रोकाइ हो।', id: '"っ" kecil adalah jeda singkat.' }
        ],
        items: [
          { jp: 'が', reading: 'ga', meaning: same('か + ゛'), words: [{ jp: '{学校|がっこう}', reading: 'gakkō', meaning: M('school', '学校', '학교', 'trường học', 'विद्यालय', 'sekolah') }] },
          { jp: 'ざ', reading: 'za', meaning: same('さ + ゛'), words: [{ jp: '{雑誌|ざっし}', reading: 'zasshi', meaning: M('magazine', '杂志', '잡지', 'tạp chí', 'पत्रिका', 'majalah') }] },
          { jp: 'だ', reading: 'da', meaning: same('た + ゛'), words: [{ jp: '{大学|だいがく}', reading: 'daigaku', meaning: M('university', '大学', '대학교', 'đại học', 'विश्वविद्यालय', 'universitas') }] },
          { jp: 'ば', reading: 'ba', meaning: same('は + ゛'), words: [{ jp: 'かばん', reading: 'kaban', meaning: M('bag', '包', '가방', 'cái túi', 'झोला', 'tas') }] },
          { jp: 'ぱ ぴ ぷ ぺ ぽ', reading: 'pa pi pu pe po', meaning: same('は行 + ゜'), words: [{ jp: 'えんぴつ', reading: 'enpitsu', meaning: M('pencil', '铅笔', '연필', 'bút chì', 'सिसाकलम', 'pensil') }, { jp: 'さんぽ', reading: 'sanpo', meaning: M('walk; stroll', '散步', '산책', 'đi dạo', 'डुल्न जानु', 'jalan-jalan') }] },
          { jp: 'きゃ', reading: 'kya', meaning: M('き + small ゃ', 'き + 小ゃ', 'き + 작은 ゃ', 'き + ゃ nhỏ', 'き + सानो ゃ', 'き + ゃ kecil'), words: [{ jp: 'おきゃくさん', reading: 'okyakusan', meaning: M('customer; guest', '客人；顾客', '손님', 'khách', 'ग्राहक; पाहुना', 'tamu; pelanggan') }] },
          { jp: 'しゅ', reading: 'shu', meaning: M('し + small ゅ', 'し + 小ゅ', 'し + 작은 ゅ', 'し + ゅ nhỏ', 'し + सानो ゅ', 'し + ゅ kecil'), words: [{ jp: '{宿題|しゅくだい}', reading: 'shukudai', meaning: M('homework', '作业', '숙제', 'bài tập về nhà', 'गृहकार्य', 'PR (pekerjaan rumah)') }] },
          { jp: 'ちょ', reading: 'cho', meaning: M('ち + small ょ', 'ち + 小ょ', 'ち + 작은 ょ', 'ち + ょ nhỏ', 'ち + सानो ょ', 'ち + ょ kecil'), words: [{ jp: 'ちょっと', reading: 'chotto', meaning: M('a little', '一点儿', '조금', 'một chút', 'अलिकति', 'sedikit') }] },
          { jp: 'っ', reading: '(short pause)', speak: 'きって', meaning: M('small tsu: doubles the next consonant', '小っ：下一个辅音重叠（短暂停顿）', '작은 っ: 다음 자음을 겹쳐 발음', 'っ nhỏ: gấp đôi phụ âm phía sau', 'सानो っ: पछिको व्यञ्जन दोहोरिन्छ', 'っ kecil: menggandakan konsonan berikutnya'), words: [{ jp: '{切手|きって}', reading: 'kitte', meaning: M('stamp', '邮票', '우표', 'con tem', 'हुलाक टिकट', 'perangko') }], note: 'きて（{来|き}て）と きって（{切手|きって}）は{違|ちが}う{言葉|ことば}です。' }
        ],
        practice: [
          { id: 'L1-s3-p1', type: 'choice', q: '「か」に「゛」をつけると？', choices: ['が', 'ぱ', 'ざ', 'だ'], answer: 'が' },
          { id: 'L1-s3-p2', type: 'choice', q: '「しゅ」の{読|よ}み{方|かた}は？', speak: 'しゅ', choices: ['shu', 'shi', 'su', 'sho'], answer: 'shu' },
          { id: 'L1-s3-p3', type: 'picture', image: '✏️', imageLabel: 'pencil', q: 'これは{何|なん}ですか。', choices: ['えんぴつ', 'かばん', 'きって', 'ざっし'], answer: 'えんぴつ' }
        ],
        test: [
          { id: 'L1-s3-t1', type: 'choice', q: '「は」に「゜」をつけると？', choices: ['ぱ', 'ば', 'わ', 'ほ'], answer: 'ぱ' },
          { id: 'L1-s3-t2', type: 'choice', q: '「きって」の{読|よ}み{方|かた}は？', speak: 'きって', choices: ['kitte', 'kite', 'kitsute', 'kiite'], answer: 'kitte' },
          { id: 'L1-s3-t3', type: 'picture', image: '👜', imageLabel: 'bag', q: 'これは{何|なん}ですか。', choices: ['かばん', 'ざっし', 'しゅくだい', 'さんぽ'], answer: 'かばん' },
          { id: 'L1-s3-t4', type: 'choice', q: '「ちょっと まってください」の「ちょっと」の{意味|いみ}は？', speak: 'ちょっと', choiceLabels: {
              "a little": { zh: '一点儿', ko: '조금', vi: 'một chút', ne: 'अलिकति', id: 'sedikit' },
              "very": { zh: '非常', ko: '매우', vi: 'rất', ne: 'धेरै', id: 'sangat' },
              "again": { zh: '再一次', ko: '다시', vi: 'lại một lần nữa', ne: 'फेरि', id: 'lagi' },
              "tomorrow": { zh: '明天', ko: '내일', vi: 'ngày mai', ne: 'भोलि', id: 'besok' }
            }, choices: ['a little', 'very', 'again', 'tomorrow'], answer: 'a little' },
          { id: 'L1-s3-t5', type: 'order', q: 'ならべて「がっこう」にしましょう。', answer: ['が', 'っ', 'こ', 'う'], explain: '「{学校|がっこう}」は「がっこう」と{書|か}きます。{小|ちい}さい「っ」を{使|つか}います。',
            explainTranslations: {
              en: "学校 means school. Use the small っ in がっこう.",
              zh: "「学校」读作「がっこう」，要用小写的「っ」。",
              ko: "学校는 학교예요. がっこう에는 작은 글자 っ가 들어가요.",
              vi: "学校 nghĩa là trường học. Viết っ nhỏ trong がっこう.",
              ne: "学校 भनेको विद्यालय हो। がっこう मा सानो っ लेखिन्छ।",
              id: "学校 berarti sekolah. Gunakan っ kecil dalam がっこう."
            } }
        ]
      },

      // ================= 似ているひらがな
      {
        id: 's8',
        title: '{形|かたち}が{似|に}ているひらがな',
        subtitle: M('Look-alike hiragana', '容易混淆的平假名', '비슷한 히라가나', 'Hiragana dễ nhầm', 'उस्तै देखिने हिरागाना', 'Hiragana yang mirip'),
        intro: [
          { text: 'ひらがなには、{形|かたち}が{似|に}ている{文字|もじ}があります。', en: 'Some hiragana look very similar.', zh: '有些平假名长得很像。', ko: '히라가나에는 모양이 비슷한 글자가 있습니다.', vi: 'Có những chữ hiragana trông rất giống nhau.', ne: 'केही हिरागाना उस्तै देखिन्छन्।', id: 'Ada hiragana yang bentuknya mirip.' },
          { text: '「゛」と「゜」、{線|せん}の{数|かず}、{最後|さいご}の{丸|まる}を{見|み}ましょう。', en: 'Check the ゛ and ゜ marks, the number of lines, and any loop at the end.', zh: '注意“゛”和“゜”、线条的数量和最后的小圈。', ko: '"゛"와 "゜", 선의 개수, 끝의 고리를 보세요.', vi: 'Hãy xem dấu ゛ và ゜, số nét, và vòng tròn ở cuối.', ne: '゛ र ゜, धर्काको संख्या र अन्त्यको घेरा हेरौं।', id: 'Perhatikan tanda ゛ dan ゜, jumlah garis, dan lingkaran di ujung.' },
          { text: '{形|かたち}が{違|ちが}うと、{音|おと}も{意味|いみ}も{変|か}わります。', en: 'A different shape means a different sound and meaning.', zh: '字形不同，发音和意思也不同。', ko: '모양이 다르면 소리도 뜻도 달라집니다.', vi: 'Khác hình thì khác cả âm lẫn nghĩa.', ne: 'आकार फरक भए ध्वनि र अर्थ पनि फरक हुन्छ।', id: 'Bentuk berbeda berarti bunyi dan arti juga berbeda.' }
        ],
        items: [
          {
            jp: 'ぱ と ば', meaning: V('pa', 'ba'),
            compare: [
              { jp: 'ぱ', reading: 'pa', hint: M('small circle ゜ → "p" sound', '右上是小圆圈 ゜ → “p”音', '작은 동그라미 ゜ → "p" 소리', 'vòng tròn nhỏ ゜ → âm "p"', 'सानो गोलो ゜ → "p" ध्वनि', 'lingkaran kecil ゜ → bunyi "p"') },
              { jp: 'ば', reading: 'ba', hint: M('two dots ゛ → "b" sound', '右上是两点 ゛ → “b”音', '점 두 개 ゛ → "b" 소리', 'hai dấu chấm ゛ → âm "b"', 'दुई थोप्ला ゛ → "b" ध्वनि', 'dua titik ゛ → bunyi "b"') }
            ]
          },
          {
            jp: 'ぬ と め', meaning: V('nu', 'me'),
            compare: [
              { jp: 'ぬ', reading: 'nu', hint: M('small loop at the end → "nu"', '最后有个小圈 → “nu”', '끝에 작은 고리가 있음 → "nu"', 'cuối nét có vòng nhỏ → "nu"', 'अन्त्यमा सानो घेरा छ → "nu"', 'ada lingkaran kecil di ujung → "nu"') },
              { jp: 'め', reading: 'me', hint: M('no loop at the end → "me"', '最后没有圈 → “me”', '끝에 고리가 없음 → "me"', 'cuối nét không có vòng → "me"', 'अन्त्यमा घेरा छैन → "me"', 'tidak ada lingkaran di ujung → "me"') }
            ]
          },
          {
            jp: 'わ と れ と ね', meaning: V('wa', 're', 'ne'),
            compare: [
              { jp: 'わ', reading: 'wa', hint: M('the end curves round → "wa"', '最后圆圆地弯回来 → “wa”', '끝이 둥글게 휨 → "wa"', 'nét cuối cong tròn → "wa"', 'अन्त्य गोलो गरी मोडिन्छ → "wa"', 'ujungnya melengkung bulat → "wa"') },
              { jp: 'れ', reading: 're', hint: M('the end kicks out to the right → "re"', '最后向右挑出 → “re”', '끝이 오른쪽으로 튀어나감 → "re"', 'nét cuối hất ra bên phải → "re"', 'अन्त्य दायाँतिर बाहिर निस्किन्छ → "re"', 'ujungnya keluar ke kanan → "re"') },
              { jp: 'ね', reading: 'ne', hint: M('the end has a small loop → "ne"', '最后有个小圈 → “ne”', '끝에 작은 고리 → "ne"', 'nét cuối có vòng nhỏ → "ne"', 'अन्त्यमा सानो घेरा → "ne"', 'ujungnya ada lingkaran kecil → "ne"') }
            ]
          },
          {
            jp: 'る と ろ', meaning: V('ru', 'ro'),
            compare: [
              { jp: 'る', reading: 'ru', hint: M('loop at the bottom → "ru"', '下面有圈 → “ru”', '아래에 고리가 있음 → "ru"', 'có vòng ở dưới → "ru"', 'तल घेरा छ → "ru"', 'ada lingkaran di bawah → "ru"') },
              { jp: 'ろ', reading: 'ro', hint: M('no loop at the bottom → "ro"', '下面没有圈 → “ro”', '아래에 고리가 없음 → "ro"', 'không có vòng ở dưới → "ro"', 'तल घेरा छैन → "ro"', 'tidak ada lingkaran di bawah → "ro"') }
            ]
          },
          {
            jp: 'さ と ち', meaning: V('sa', 'chi'),
            compare: [
              { jp: 'さ', reading: 'sa', hint: M('bottom curve opens to the right, like "c" → "sa"', '下面的弯像“c”，开口向右 → “sa”', '아래 곡선이 "c"처럼 오른쪽으로 열림 → "sa"', 'nét cong dưới mở sang phải, giống "c" → "sa"', 'तलको घुमाउ "c" जस्तै दायाँतिर खुला → "sa"', 'lengkung bawah terbuka ke kanan, seperti "c" → "sa"') },
              { jp: 'ち', reading: 'chi', hint: M('bottom curve opens to the left, like "5" → "chi"', '下面的弯像“5”，开口向左 → “chi”', '아래 곡선이 "5"처럼 왼쪽으로 열림 → "chi"', 'nét cong dưới mở sang trái, giống "5" → "chi"', 'तलको घुमाउ "5" जस्तै बायाँतिर खुला → "chi"', 'lengkung bawah terbuka ke kiri, seperti "5" → "chi"') }
            ]
          },
          {
            jp: 'き と さ', meaning: V('ki', 'sa'),
            compare: [
              { jp: 'き', reading: 'ki', hint: M('two horizontal lines → "ki"', '两条横线 → “ki”', '가로선 두 개 → "ki"', 'hai nét ngang → "ki"', 'दुई तेर्सा धर्का → "ki"', 'dua garis datar → "ki"') },
              { jp: 'さ', reading: 'sa', hint: M('one horizontal line → "sa"', '一条横线 → “sa”', '가로선 한 개 → "sa"', 'một nét ngang → "sa"', 'एउटा तेर्सो धर्का → "sa"', 'satu garis datar → "sa"') }
            ]
          },
          {
            jp: 'は と ほ', meaning: V('ha', 'ho'),
            compare: [
              { jp: 'は', reading: 'ha', hint: M('one line on the right, top is open → "ha"', '右边一条横线，上面出头 → “ha”', '오른쪽에 가로선 하나, 위가 뚫림 → "ha"', 'bên phải một nét ngang, phía trên hở → "ha"', 'दायाँ भागमा एउटा धर्का, माथि खुला → "ha"', 'satu garis di kanan, atasnya terbuka → "ha"') },
              { jp: 'ほ', reading: 'ho', hint: M('two lines on the right, top is closed → "ho"', '右边两条横线，上面封口 → “ho”', '오른쪽에 가로선 둘, 위가 막힘 → "ho"', 'bên phải hai nét ngang, phía trên kín → "ho"', 'दायाँ भागमा दुई धर्का, माथि बन्द → "ho"', 'dua garis di kanan, atasnya tertutup → "ho"') }
            ]
          },
          {
            jp: 'あ と お', meaning: V('a', 'o'),
            compare: [
              { jp: 'あ', reading: 'a', hint: M('no dot → "a"', '没有点 → “a”', '점이 없음 → "a"', 'không có chấm → "a"', 'थोप्लो छैन → "a"', 'tidak ada titik → "a"') },
              { jp: 'お', reading: 'o', hint: M('small dot on the upper right → "o"', '右上有一点 → “o”', '오른쪽 위에 작은 점 → "o"', 'có chấm nhỏ ở góc trên bên phải → "o"', 'माथि दायाँ सानो थोप्लो → "o"', 'ada titik kecil di kanan atas → "o"') }
            ]
          },
          {
            jp: 'い と り', meaning: V('i', 'ri'),
            compare: [
              { jp: 'い', reading: 'i', hint: M('two short lines, the right one is shorter → "i"', '两笔都短，右边更短 → “i”', '짧은 두 획, 오른쪽이 더 짧음 → "i"', 'hai nét ngắn, nét phải ngắn hơn → "i"', 'दुई छोटा धर्का, दायाँको अझ छोटो → "i"', 'dua garis pendek, yang kanan lebih pendek → "i"') },
              { jp: 'り', reading: 'ri', hint: M('the right line is long and goes down → "ri"', '右边一笔长，向下延伸 → “ri”', '오른쪽 획이 길게 내려감 → "ri"', 'nét phải dài, kéo xuống dưới → "ri"', 'दायाँको धर्का लामो भई तल जान्छ → "ri"', 'garis kanan panjang dan turun ke bawah → "ri"') }
            ]
          }
        ],
        practice: [
          { id: 'L1-s8-p1', type: 'choice', q: '「pa」はどれ？', choices: ['ぱ', 'ば', 'は', 'ほ'], answer: 'ぱ' },
          { id: 'L1-s8-p2', type: 'choice', q: '「ぬ」の{読|よ}み{方|かた}は？', speak: 'ぬ', choices: ['nu', 'me', 'mu', 'no'], answer: 'nu' },
          { id: 'L1-s8-p3', type: 'choice', q: '「ro」はどれ？', choices: ['ろ', 'る', 'ら', 'れ'], answer: 'ろ' },
          { id: 'L1-s8-p4', type: 'choice', q: '「ね」の{読|よ}み{方|かた}は？', speak: 'ね', choices: ['ne', 're', 'wa', 'nu'], answer: 'ne' }
        ],
        test: [
          { id: 'L1-s8-t1', type: 'choice', q: '「ba」はどれ？', choices: ['ば', 'ぱ', 'ほ', 'は'], answer: 'ば' },
          { id: 'L1-s8-t2', type: 'choice', q: '「め」の{読|よ}み{方|かた}は？', speak: 'め', choices: ['me', 'nu', 'mi', 'ne'], answer: 'me' },
          { id: 'L1-s8-t3', type: 'choice', q: '「ru」はどれ？', choices: ['る', 'ろ', 'れ', 'ら'], answer: 'る' },
          { id: 'L1-s8-t4', type: 'choice', q: '「ち」の{読|よ}み{方|かた}は？', speak: 'ち', choices: ['chi', 'sa', 'ki', 'shi'], answer: 'chi' },
          { id: 'L1-s8-t5', type: 'choice', q: '「ki」はどれ？', choices: ['き', 'さ', 'ち', 'そ'], answer: 'き' },
          { id: 'L1-s8-t6', type: 'choice', q: '「ho」はどれ？', choices: ['ほ', 'は', 'ま', 'よ'], answer: 'ほ' },
          { id: 'L1-s8-t7', type: 'choice', q: '「れ」の{読|よ}み{方|かた}は？', speak: 'れ', choices: ['re', 'wa', 'ne', 'ru'], answer: 're' },
          { id: 'L1-s8-t8', type: 'picture', image: '🐈', imageLabel: 'cat', q: 'これは{何|なん}ですか。', choices: ['ねこ', 'れこ', 'わこ', 'ぬこ'], answer: 'ねこ' }
        ]
      },

      // ================= カタカナ ア〜コ
      {
        id: 's2',
        title: 'カタカナ（ア〜コ）',
        subtitle: K('ア – コ'),
        intro: [
          { text: 'カタカナは、{外国|がいこく}から{来|き}た{言葉|ことば}によく{使|つか}います。', en: 'Katakana is mostly used for words from other languages.', zh: '片假名主要用于外来语。', ko: '가타카나는 주로 외래어에 씁니다.', vi: 'Katakana chủ yếu dùng cho từ ngoại lai.', ne: 'काताकाना प्रायः विदेशी भाषाबाट आएका शब्दमा प्रयोग हुन्छ।', id: 'Katakana terutama dipakai untuk kata serapan asing.' },
          { text: '{音|おと}はひらがなと{同|おな}じです。', en: 'The sounds are the same as hiragana.', zh: '发音和平假名一样。', ko: '소리는 히라가나와 같습니다.', vi: 'Âm đọc giống hiragana.', ne: 'ध्वनि हिरागाना जस्तै हो।', id: 'Bunyinya sama dengan hiragana.' },
          { text: '「ー」は{音|おと}を{長|なが}くするしるしです。', en: '"ー" makes a sound long.', zh: '“ー”是把音拉长的符号。', ko: '"ー"는 소리를 길게 하는 표시입니다.', vi: '"ー" là dấu kéo dài âm.', ne: '"ー" ध्वनिलाई लामो बनाउने चिन्ह हो।', id: '"ー" adalah tanda untuk memanjangkan bunyi.' }
        ],
        items: [
          { jp: 'ア', reading: 'a', meaning: S('a'), words: [{ jp: 'アイス', reading: 'aisu', meaning: M('ice cream', '冰淇淋', '아이스크림', 'kem', 'आइसक्रिम', 'es krim') }] },
          { jp: 'イ', reading: 'i', meaning: S('i'), words: [{ jp: 'イタリア', reading: 'itaria', meaning: M('Italy', '意大利', '이탈리아', 'nước Ý', 'इटाली', 'Italia') }] },
          { jp: 'エ', reading: 'e', meaning: S('e'), words: [{ jp: 'エアコン', reading: 'eakon', meaning: M('air conditioner', '空调', '에어컨', 'máy điều hòa', 'एयर कन्डिसनर', 'AC (pendingin ruangan)') }] },
          { jp: 'オ', reading: 'o', meaning: S('o'), words: [{ jp: 'オレンジ', reading: 'orenji', meaning: M('orange', '橙子', '오렌지', 'quả cam', 'सुन्तला', 'jeruk') }] },
          { jp: 'カ', reading: 'ka', meaning: S('ka'), words: [{ jp: 'カメラ', reading: 'kamera', meaning: M('camera', '相机', '카메라', 'máy ảnh', 'क्यामेरा', 'kamera') }] },
          { jp: 'キ', reading: 'ki', meaning: S('ki'), words: [{ jp: 'キッチン', reading: 'kicchin', meaning: M('kitchen', '厨房', '부엌', 'nhà bếp', 'भान्सा', 'dapur') }] },
          { jp: 'ク', reading: 'ku', meaning: S('ku'), words: [{ jp: 'クラス', reading: 'kurasu', meaning: M('class', '班级', '반 (클래스)', 'lớp học', 'कक्षा', 'kelas') }] },
          { jp: 'ケ', reading: 'ke', meaning: S('ke'), words: [{ jp: 'ケーキ', reading: 'kēki', meaning: M('cake', '蛋糕', '케이크', 'bánh ngọt', 'केक', 'kue') }] },
          { jp: 'コ', reading: 'ko', meaning: S('ko'), words: [{ jp: 'コーヒー', reading: 'kōhī', meaning: M('coffee', '咖啡', '커피', 'cà phê', 'कफी', 'kopi') }] },
          { jp: 'ー', reading: '(long sound)', speak: 'コーヒー', meaning: M('makes the vowel before it long', '把前面的元音拉长', '앞의 모음을 길게 함', 'kéo dài nguyên âm phía trước', 'अघिल्लो स्वरलाई लामो बनाउँछ', 'memanjangkan vokal sebelumnya'), note: 'コーヒー ＝ コ・オ・ヒ・イ' }
        ],
        practice: [
          { id: 'L1-s2-p1', type: 'choice', q: '「ア」の{読|よ}み{方|かた}は？', speak: 'あ', choices: ['a', 'o', 'u', 'e'], answer: 'a' },
          { id: 'L1-s2-p2', type: 'choice', q: 'ひらがなの「か」は、カタカナでどれ？', choices: ['カ', 'ケ', 'コ', 'ク'], answer: 'カ' },
          { id: 'L1-s2-p3', type: 'picture', image: '🍰', imageLabel: 'cake', q: 'これは{何|なん}ですか。', choices: ['ケーキ', 'カメラ', 'コーヒー', 'オレンジ'], answer: 'ケーキ' }
        ],
        test: [
          { id: 'L1-s2-t1', type: 'choice', q: '「キ」の{読|よ}み{方|かた}は？', speak: 'き', choices: ['ki', 'ka', 'ke', 'ko'], answer: 'ki' },
          { id: 'L1-s2-t2', type: 'picture', image: '☕', imageLabel: 'coffee', q: 'これは{何|なん}ですか。', choices: ['コーヒー', 'ケーキ', 'アイス', 'クラス'], answer: 'コーヒー' },
          { id: 'L1-s2-t3', type: 'picture', image: '📷', imageLabel: 'camera', q: 'これは{何|なん}ですか。', choices: ['カメラ', 'キッチン', 'エアコン', 'オレンジ'], answer: 'カメラ' },
          { id: 'L1-s2-t4', type: 'choice', q: 'ひらがなの「お」は、カタカナでどれ？', choices: ['オ', 'ア', 'エ', 'ウ'], answer: 'オ' },
          {
            id: 'L1-s2-t5', type: 'choice', q: '「コーヒー」の「ー」は{何|なん}ですか。',
            choices: ['{音|おと}を{長|なが}くする', '{音|おと}を{止|と}める', '{音|おと}を{短|みじか}くする', '「ん」の{音|おと}'],
            answer: '{音|おと}を{長|なが}くする'
          }
        ]
      },

      // ================= カタカナ サ〜ン
      {
        id: 's9',
        title: 'カタカナ（サ〜ン）',
        subtitle: K('サ – ン, ー'),
        intro: [
          { text: 'カタカナの{残|のこ}り（サ〜ン）を{覚|おぼ}えましょう。', en: 'Learn the rest of katakana (sa – n).', zh: '记住剩下的片假名（サ～ン）。', ko: '나머지 가타카나(サ~ン)를 외웁시다.', vi: 'Hãy nhớ phần katakana còn lại (サ – ン).', ne: 'बाँकी काताकाना (サ – ン) सम्झौं।', id: 'Hafalkan sisa katakana (サ – ン).' },
          { text: '{音|おと}はひらがなと{同|おな}じです。{形|かたち}だけ{違|ちが}います。', en: 'The sounds are the same as hiragana; only the shapes differ.', zh: '发音和平假名一样，只是字形不同。', ko: '소리는 히라가나와 같고 모양만 다릅니다.', vi: 'Âm giống hiragana, chỉ khác hình dạng.', ne: 'ध्वनि हिरागाना जस्तै हो, आकार मात्र फरक छ।', id: 'Bunyinya sama dengan hiragana, hanya bentuknya berbeda.' },
          { text: 'お{店|みせ}のメニューや{駅|えき}の{看板|かんばん}で、カタカナをたくさん{見|み}ます。', en: 'You will see lots of katakana on menus and station signs.', zh: '在菜单和车站招牌上能看到很多片假名。', ko: '가게 메뉴나 역 간판에서 가타카나를 많이 봅니다.', vi: 'Bạn sẽ thấy nhiều katakana trên thực đơn và biển hiệu ở nhà ga.', ne: 'पसलको मेनु र स्टेसनका साइनबोर्डमा धेरै काताकाना देखिन्छ।', id: 'Banyak katakana terlihat di menu dan papan nama stasiun.' }
        ],
        items: [
          { jp: 'サ シ ス セ ソ', reading: 'sa shi su se so', meaning: R('sa', 'さしすせそ'), words: [{ jp: 'サラダ', reading: 'sarada', meaning: M('salad', '沙拉', '샐러드', 'món sa lát', 'सलाद', 'salad') }, { jp: 'スマホ', reading: 'sumaho', meaning: M('smartphone', '智能手机', '스마트폰', 'điện thoại thông minh', 'स्मार्टफोन', 'ponsel pintar') }] },
          { jp: 'タ チ ツ テ ト', reading: 'ta chi tsu te to', meaning: R('ta', 'たちつてと'), words: [{ jp: 'タクシー', reading: 'takushī', meaning: M('taxi', '出租车', '택시', 'xe taxi', 'ट्याक्सी', 'taksi') }, { jp: 'テレビ', reading: 'terebi', meaning: M('TV', '电视', '텔레비전', 'tivi', 'टेलिभिजन', 'televisi') }] },
          { jp: 'ナ ニ ヌ ネ ノ', reading: 'na ni nu ne no', meaning: R('na', 'なにぬねの'), words: [{ jp: 'ノート', reading: 'nōto', meaning: M('notebook', '笔记本', '공책', 'quyển vở', 'कापी', 'buku tulis') }, { jp: 'バナナ', reading: 'banana', meaning: M('banana', '香蕉', '바나나', 'quả chuối', 'केरा', 'pisang') }] },
          { jp: 'ハ ヒ フ ヘ ホ', reading: 'ha hi fu he ho', meaning: R('ha', 'はひふへほ'), words: [{ jp: 'ホテル', reading: 'hoteru', meaning: M('hotel', '酒店', '호텔', 'khách sạn', 'होटल', 'hotel') }] },
          { jp: 'マ ミ ム メ モ', reading: 'ma mi mu me mo', meaning: R('ma', 'まみむめも'), words: [{ jp: 'メニュー', reading: 'menyū', meaning: M('menu', '菜单', '메뉴', 'thực đơn', 'मेनु', 'menu') }, { jp: 'ミルク', reading: 'miruku', meaning: M('milk', '牛奶', '우유', 'sữa', 'दूध', 'susu') }] },
          { jp: 'ヤ ユ ヨ', reading: 'ya yu yo', meaning: R('ya', 'やゆよ'), words: [{ jp: 'ヨーグルト', reading: 'yōguruto', meaning: M('yogurt', '酸奶', '요구르트', 'sữa chua', 'दही', 'yogurt') }] },
          { jp: 'ラ リ ル レ ロ', reading: 'ra ri ru re ro', meaning: R('ra', 'らりるれろ'), words: [{ jp: 'レストラン', reading: 'resutoran', meaning: M('restaurant', '餐厅', '레스토랑', 'nhà hàng', 'रेस्टुरेन्ट', 'restoran') }] },
          { jp: 'ワ ヲ ン', reading: 'wa o n', meaning: R('wa', 'わをん'), words: [{ jp: 'パン', reading: 'pan', meaning: M('bread', '面包', '빵', 'bánh mì', 'पाउरोटी', 'roti') }], note: '「ヲ」はほとんど{使|つか}いません。' },
          { jp: 'ー', reading: '(long sound)', speak: 'ラーメン', meaning: M('makes the vowel before it long', '把前面的元音拉长', '앞의 모음을 길게 함', 'kéo dài nguyên âm phía trước', 'अघिल्लो स्वरलाई लामो बनाउँछ', 'memanjangkan vokal sebelumnya'), words: [{ jp: 'ラーメン', reading: 'rāmen', meaning: M('ramen', '拉面', '라멘', 'mì ramen', 'रामेन', 'ramen') }], note: 'ラーメン ＝ ラ・ア・メ・ン' }
        ],
        practice: [
          { id: 'L1-s9-p1', type: 'choice', q: '「シ」の{読|よ}み{方|かた}は？', speak: 'し', choices: ['shi', 'tsu', 'so', 'n'], answer: 'shi' },
          { id: 'L1-s9-p2', type: 'choice', q: '「ホ」の{読|よ}み{方|かた}は？', speak: 'ほ', choices: ['ho', 'ha', 'he', 'fu'], answer: 'ho' },
          { id: 'L1-s9-p3', type: 'picture', image: '🚕', imageLabel: 'taxi', q: 'これは{何|なん}ですか。', choices: ['タクシー', 'テレビ', 'ホテル', 'ノート'], answer: 'タクシー' },
          { id: 'L1-s9-p4', type: 'picture', image: '🍞', imageLabel: 'bread', q: 'これは{何|なん}ですか。', choices: ['パン', 'ピン', 'ポン', 'ペン'], answer: 'パン' }
        ],
        test: [
          { id: 'L1-s9-t1', type: 'choice', q: '「me」はどれ？', choices: ['メ', 'ヌ', 'ナ', 'ノ'], answer: 'メ' },
          { id: 'L1-s9-t2', type: 'choice', q: '「ru」はどれ？', choices: ['ル', 'レ', 'ロ', 'ラ'], answer: 'ル' },
          { id: 'L1-s9-t3', type: 'picture', image: '📺', imageLabel: 'TV', q: 'これは{何|なん}ですか。', choices: ['テレビ', 'タクシー', 'メニュー', 'レストラン'], answer: 'テレビ' },
          { id: 'L1-s9-t4', type: 'picture', image: '🍜', imageLabel: 'ramen', q: 'これは{何|なん}ですか。', choices: ['ラーメン', 'ラメン', 'ラーメーン', 'ラメーン'], answer: 'ラーメン' },
          { id: 'L1-s9-t5', type: 'picture', image: '🥛', imageLabel: 'milk', q: 'これは{何|なん}ですか。', choices: ['ミルク', 'ノート', 'サラダ', 'ヨーグルト'], answer: 'ミルク' },
          { id: 'L1-s9-t6', type: 'choice', q: 'ひらがなの「ね」は、カタカナでどれ？', choices: ['ネ', 'ヌ', 'ホ', 'ナ'], answer: 'ネ' },
          { id: 'L1-s9-t7', type: 'order', q: 'ならべて「ホテル」にしましょう。', answer: ['ホ', 'テ', 'ル'] }
        ]
      },

      // ================= 似ているカタカナ
      {
        id: 's10',
        title: '{形|かたち}が{似|に}ているカタカナ',
        subtitle: M('Look-alike katakana', '容易混淆的片假名', '비슷한 가타카나', 'Katakana dễ nhầm', 'उस्तै देखिने काताकाना', 'Katakana yang mirip'),
        intro: [
          { text: 'カタカナにも{形|かたち}が{似|に}ている{文字|もじ}があります。', en: 'Katakana also has look-alike characters.', zh: '片假名里也有长得很像的字。', ko: '가타카나에도 모양이 비슷한 글자가 있습니다.', vi: 'Katakana cũng có những chữ trông giống nhau.', ne: 'काताकानामा पनि उस्तै देखिने अक्षर छन्।', id: 'Katakana juga punya huruf yang mirip.' },
          { text: '「シ・ツ」「ソ・ン」は、{線|せん}を{書|か}く{向|む}きが{大切|たいせつ}です。', en: 'For シ/ツ and ソ/ン, the direction of the strokes matters.', zh: '“シ・ツ”“ソ・ン”的关键是笔画的方向。', ko: 'シ・ツ, ソ・ン은 획의 방향이 중요합니다.', vi: 'Với シ/ツ và ソ/ン, hướng của nét rất quan trọng.', ne: 'シ/ツ र ソ/ン मा धर्का लेख्ने दिशा महत्त्वपूर्ण छ।', id: 'Untuk シ/ツ dan ソ/ン, arah goresannya penting.' },
          { text: '{短|みじか}い{線|せん}が{一|ひと}つあるか、ないかも{見|み}ましょう。（ク・タ、ス・ヌ）', en: 'Also check whether there is one extra short line (ク/タ, ス/ヌ).', zh: '还要看有没有多一短笔（ク・タ、ス・ヌ）。', ko: '짧은 획이 하나 더 있는지도 보세요 (ク・タ, ス・ヌ).', vi: 'Hãy xem có thêm một nét ngắn hay không (ク/タ, ス/ヌ).', ne: 'एउटा छोटो धर्का छ कि छैन पनि हेरौं (ク/タ, ス/ヌ)।', id: 'Lihat juga ada tidaknya satu garis pendek tambahan (ク/タ, ス/ヌ).' }
        ],
        items: [
          {
            jp: 'シ と ツ', meaning: V('shi', 'tsu'), words: [{ jp: 'シャツ', reading: 'shatsu', meaning: M('shirt', '衬衫', '셔츠', 'áo sơ mi', 'सर्ट', 'kemeja') }],
            compare: [
              { jp: 'シ', reading: 'shi', hint: M('dots on the left; the long stroke goes UP from the bottom → "shi"', '点在左边，长笔从下往上挑 → “shi”', '점이 왼쪽, 긴 획은 아래에서 위로 → "shi"', 'chấm ở bên trái, nét dài đi từ dưới lên → "shi"', 'थोप्ला बायाँ, लामो धर्का तलबाट माथि → "shi"', 'titik di kiri, garis panjang naik dari bawah → "shi"') },
              { jp: 'ツ', reading: 'tsu', hint: M('dots on top; the long stroke goes DOWN from the top → "tsu"', '点在上面，长笔从上往下撇 → “tsu”', '점이 위, 긴 획은 위에서 아래로 → "tsu"', 'chấm ở trên, nét dài đi từ trên xuống → "tsu"', 'थोप्ला माथि, लामो धर्का माथिबाट तल → "tsu"', 'titik di atas, garis panjang turun dari atas → "tsu"') }
            ]
          },
          {
            jp: 'ソ と ン', meaning: V('so', 'n'),
            compare: [
              { jp: 'ソ', reading: 'so', hint: M('one dot on top; the long stroke goes DOWN → "so"', '上面一点，长笔从上往下撇 → “so”', '점 하나가 위, 긴 획은 아래로 → "so"', 'một chấm ở trên, nét dài đi xuống → "so"', 'एउटा थोप्लो माथि, लामो धर्का तलतिर → "so"', 'satu titik di atas, garis panjang turun → "so"') },
              { jp: 'ン', reading: 'n', hint: M('one dot on the left; the long stroke goes UP → "n"', '左边一点，长笔从下往上挑 → “n”', '점 하나가 왼쪽, 긴 획은 위로 → "n"', 'một chấm bên trái, nét dài đi lên → "n"', 'एउटा थोप्लो बायाँ, लामो धर्का माथितिर → "n"', 'satu titik di kiri, garis panjang naik → "n"') }
            ]
          },
          {
            jp: 'ク と ケ と タ', meaning: V('ku', 'ke', 'ta'),
            compare: [
              { jp: 'ク', reading: 'ku', hint: M('two strokes, nothing inside → "ku"', '两笔，里面是空的 → “ku”', '두 획, 안이 비어 있음 → "ku"', 'hai nét, bên trong trống → "ku"', 'दुई धर्का, भित्र केही छैन → "ku"', 'dua goresan, dalamnya kosong → "ku"') },
              { jp: 'ケ', reading: 'ke', hint: M('the flat line goes far to the right; third stroke goes down → "ke"', '横线向右伸长，第三笔往下 → “ke”', '가로선이 오른쪽으로 길고 셋째 획이 아래로 → "ke"', 'nét ngang kéo dài sang phải, nét thứ ba đi xuống → "ke"', 'तेर्सो धर्का दायाँतिर लामो, तेस्रो धर्का तल → "ke"', 'garis datar memanjang ke kanan, goresan ketiga turun → "ke"') },
              { jp: 'タ', reading: 'ta', hint: M('like ク with a short line inside → "ta"', '像ク，里面多一短笔 → “ta”', 'ク 안에 짧은 획이 있음 → "ta"', 'giống ク nhưng có thêm nét ngắn bên trong → "ta"', 'ク जस्तै तर भित्र सानो धर्का → "ta"', 'seperti ク dengan garis pendek di dalam → "ta"') }
            ]
          },
          {
            jp: 'ウ と ワ', meaning: V('u', 'wa'),
            compare: [
              { jp: 'ウ', reading: 'u', hint: M('short line on top → "u"', '上面有一短竖 → “u”', '위에 짧은 획이 있음 → "u"', 'có nét ngắn ở trên → "u"', 'माथि छोटो धर्का छ → "u"', 'ada garis pendek di atas → "u"') },
              { jp: 'ワ', reading: 'wa', hint: M('no line on top → "wa"', '上面没有短竖 → “wa”', '위에 획이 없음 → "wa"', 'không có nét ở trên → "wa"', 'माथि धर्का छैन → "wa"', 'tidak ada garis di atas → "wa"') }
            ]
          },
          {
            jp: 'ス と ヌ', meaning: V('su', 'nu'),
            compare: [
              { jp: 'ス', reading: 'su', hint: M('no extra line → "su"', '没有多余的一笔 → “su”', '추가 획이 없음 → "su"', 'không có nét thêm → "su"', 'थप धर्का छैन → "su"', 'tidak ada garis tambahan → "su"') },
              { jp: 'ヌ', reading: 'nu', hint: M('an extra short line crosses the middle → "nu"', '中间多一笔交叉 → “nu”', '가운데를 가로지르는 짧은 획 → "nu"', 'có thêm nét ngắn cắt ở giữa → "nu"', 'बीचमा काट्ने थप सानो धर्का → "nu"', 'ada garis pendek tambahan menyilang di tengah → "nu"') }
            ]
          },
          {
            jp: 'コ と ユ と ロ', meaning: V('ko', 'yu', 'ro'),
            compare: [
              { jp: 'コ', reading: 'ko', hint: M('open on the left → "ko"', '左边开口 → “ko”', '왼쪽이 열려 있음 → "ko"', 'mở ở bên trái → "ko"', 'बायाँतिर खुला → "ko"', 'terbuka di kiri → "ko"') },
              { jp: 'ユ', reading: 'yu', hint: M('the bottom line sticks out → "yu"', '下面的横线伸出来 → “yu”', '아래 가로선이 튀어나옴 → "yu"', 'nét ngang dưới thò ra → "yu"', 'तलको धर्का बाहिर निस्किन्छ → "yu"', 'garis bawah menonjol keluar → "yu"') },
              { jp: 'ロ', reading: 'ro', hint: M('a closed box → "ro"', '四边都封口 → “ro”', '네모가 닫혀 있음 → "ro"', 'hình vuông kín → "ro"', 'बन्द बाकस → "ro"', 'kotak tertutup → "ro"') }
            ]
          },
          {
            jp: 'チ と テ', meaning: V('chi', 'te'),
            compare: [
              { jp: 'チ', reading: 'chi', hint: M('slanted stroke on top; a line goes through the middle → "chi"', '上面一撇，竖笔穿过横线 → “chi”', '위는 비스듬한 획, 가운데를 지나는 선 → "chi"', 'nét xiên ở trên, nét dọc xuyên qua giữa → "chi"', 'माथि छड्के धर्का, बीचबाट जाने रेखा → "chi"', 'goresan miring di atas, garis menembus di tengah → "chi"') },
              { jp: 'テ', reading: 'te', hint: M('two flat lines on top; nothing crosses → "te"', '上面两条横线，没有交叉 → “te”', '위에 가로선 두 개, 교차 없음 → "te"', 'hai nét ngang ở trên, không cắt nhau → "te"', 'माथि दुई तेर्सा धर्का, काटिँदैन → "te"', 'dua garis datar di atas, tidak menyilang → "te"') }
            ]
          },
          {
            jp: 'ア と マ', meaning: V('a', 'ma'),
            compare: [
              { jp: 'ア', reading: 'a', hint: M('second stroke is a long line going down-left → "a"', '第二笔是向左下的长撇 → “a”', '둘째 획이 왼쪽 아래로 길게 → "a"', 'nét thứ hai dài kéo xuống bên trái → "a"', 'दोस्रो धर्का लामो भई तल-बायाँ जान्छ → "a"', 'goresan kedua panjang turun ke kiri bawah → "a"') },
              { jp: 'マ', reading: 'ma', hint: M('second stroke is a short dot in the middle → "ma"', '第二笔是中间的短点 → “ma”', '둘째 획이 가운데의 짧은 점 → "ma"', 'nét thứ hai là chấm ngắn ở giữa → "ma"', 'दोस्रो धर्का बीचमा सानो थोप्लो → "ma"', 'goresan kedua berupa titik pendek di tengah → "ma"') }
            ]
          }
        ],
        practice: [
          { id: 'L1-s10-p1', type: 'choice', q: '「tsu」はどれ？', choices: ['ツ', 'シ', 'ソ', 'ン'], answer: 'ツ' },
          { id: 'L1-s10-p2', type: 'choice', q: '「ン」の{読|よ}み{方|かた}は？', speak: 'ん', choices: ['n', 'so', 'shi', 'tsu'], answer: 'n' },
          { id: 'L1-s10-p3', type: 'choice', q: '「ke」はどれ？', choices: ['ケ', 'ク', 'タ', 'ヌ'], answer: 'ケ' },
          { id: 'L1-s10-p4', type: 'choice', q: '「ワ」の{読|よ}み{方|かた}は？', speak: 'わ', choices: ['wa', 'u', 'ku', 'fu'], answer: 'wa' }
        ],
        test: [
          { id: 'L1-s10-t1', type: 'choice', q: '「shi」はどれ？', choices: ['シ', 'ツ', 'ソ', 'ン'], answer: 'シ' },
          { id: 'L1-s10-t2', type: 'choice', q: '「ソ」の{読|よ}み{方|かた}は？', speak: 'そ', choices: ['so', 'n', 'tsu', 'shi'], answer: 'so' },
          { id: 'L1-s10-t3', type: 'choice', q: '「ta」はどれ？', choices: ['タ', 'ク', 'ケ', 'ヌ'], answer: 'タ' },
          { id: 'L1-s10-t4', type: 'choice', q: '「ヌ」の{読|よ}み{方|かた}は？', speak: 'ぬ', choices: ['nu', 'su', 'me', 'ma'], answer: 'nu' },
          { id: 'L1-s10-t5', type: 'choice', q: '「yu」はどれ？', choices: ['ユ', 'コ', 'ロ', 'ヨ'], answer: 'ユ' },
          { id: 'L1-s10-t6', type: 'picture', image: '👕', imageLabel: 'shirt', q: 'これは{何|なん}ですか。', choices: ['シャツ', 'ツャツ', 'シャシ', 'ツャシ'], answer: 'シャツ' },
          { id: 'L1-s10-t7', type: 'picture', image: '🍝', imageLabel: 'pasta', q: 'これは{何|なん}ですか。', choices: ['パスタ', 'パヌタ', 'パスク', 'パヌク'], answer: 'パスタ' },
          { id: 'L1-s10-t8', type: 'picture', image: '🍷', imageLabel: 'wine', q: 'これは{何|なん}ですか。', choices: ['ワイン', 'ウイン', 'ワイソ', 'ウイソ'], answer: 'ワイン' }
        ]
      }
    ]
  });
})();
