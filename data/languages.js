/**
 * 対応している表示言語。
 * 言語を増やすとき：i18n/<code>.js を作って IJC.i18n.add('<code>', {...}) し、ここに 1 行足す。
 * name は「その言語での言語名」、ja は日本語での名前（補助表示用）。
 */
IJC.registerData('languages', [
  { code: 'en', name: 'English', ja: '英語', html: 'en' },
  { code: 'ja', name: '日本語', ja: '日本語', html: 'ja' },
  { code: 'zh', name: '中文（简体）', ja: '中国語（簡体字）', html: 'zh-Hans' },
  { code: 'ko', name: '한국어', ja: '韓国語', html: 'ko' },
  { code: 'vi', name: 'Tiếng Việt', ja: 'ベトナム語', html: 'vi' },
  { code: 'ne', name: 'नेपाली', ja: 'ネパール語', html: 'ne' },
  { code: 'id', name: 'Bahasa Indonesia', ja: 'インドネシア語', html: 'id' },
  { code: 'my', name: 'မြန်မာဘာသာ', ja: 'ミャンマー語', html: 'my' }
]);
