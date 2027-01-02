/**
 * オフライン用の Service Worker（http/https で開いたときだけ動く）。
 * ファイルを追加・変更したら CACHE の番号を上げ、FILES にも追加すること。
 */
// 同じオリジンで動く他のアプリや、別の設置場所のキャッシュは保持する。
const PREFIX = 'ijc-cod2-play:' + self.registration.scope + ':v';
const CACHE = PREFIX + '90';
const FILES = [
  './',
  './index.html',
  './vendor/myanmar/NotoSansMyanmar.ttf',
  './css/play.css',
  './css/shibbakoshi.css',
  './css/shiba-guide.css',
  './icons/shibbakoshi.svg',
  './icons/shiba-hills.svg',
  './audio/title-call.mp3',
  './audio/tourism-title-call.mp3',
  './css/tour-title.css',
  './js/screens/tour-title.js',
  './css/scene-backgrounds.css',
  './js/features/scene-backgrounds.js',
  './icons/scenes/sakura-namiki.svg',
  './icons/scenes/natsu-hanabi.svg',
  './icons/scenes/kyoto-momiji.svg',
  './icons/scenes/yukigeshiki.svg',
  './icons/scenes/hoshizora-fuji.svg',
  './icons/scenes/washitsu-teien.svg',
  './js/features/shiba-model.js',
  './js/screens/shibbakoshi.js',
  './js/screens/shiba-guide.js',
  './js/play.js',
  './js/temp-dev.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './css/style.css',
  './css/net-culture.css',
  './js/core/registry.js',
  './js/core/i18n.js',
  './data/languages.js',
  './i18n/ja.js',
  './i18n/net-culture.js',
  './i18n/en.js',
  './i18n/zh.js',
  './i18n/ko.js',
  './i18n/vi.js',
  './i18n/ne.js',
  './i18n/id.js',
  './i18n/my.js',
  './i18n/my-questions.js',
  './i18n/my-data.js',
  './data/levels/level1.js',
  './data/levels/level2.js',
  './data/levels/level3.js',
  './data/levels/level4.js',
  './data/levels/level5.js',
  './data/levels/level6.js',
  './data/levels/level7.js',
  './data/levels/level8.js',
  './data/levels/level9.js',
  './data/levels/level10.js',
  './data/kana.js',
  './data/culture.js',
  './data/net-culture.js',
  './data/net-culture-timeline.js',
  './data/net-culture-quiz.js',
  './data/conversations.js',
  './data/topics.js',
  './data/tourism.js',
  './data/tourism-seichi.js',
  './data/prefectures.js',
  './data/prefecture-lessons.js',
  './js/screens/japan-map.js',
  './css/japan-map.css',
  './data/easy-dictionary.js',
  './data/badges.js',
  './data/features.js',
  './data/shop.js',
  './data/challenges.js',
  './js/core/store.js',
  './js/core/ui.js',
  './js/core/content.js',
  './js/core/badges.js',
  './js/core/coins.js',
  './js/core/progress.js',
  './js/core/plans.js',
  './js/core/shop.js',
  './js/services/bgm-score.js',
  './js/services/bgm.js',
  './js/core/router.js',
  './js/core/tourism-progress.js',
  './js/services/speech.js',
  './js/services/ai.js',
  './js/services/easy-japanese.js',
  './js/services/conversation.js',
  './js/services/reminder.js',
  './js/features/quiz-engine.js',
  './js/features/npc-model.data.js',
  './js/features/npc-model.js',
  './js/features/tourism3d.js',
  './js/fields/sky-kit.js',
  './js/fields/tree-kit.js',
  './js/fields/field-model.js',
  './js/fields/fushimi-inari.js',
  './js/fields/asakusa.js',
  './js/fields/nara-park.js',
  './js/fields/himeji-castle.js',
  './js/fields/dotonbori.js',
  './js/fields/mt-fuji.js',
  './js/fields/kamakura-koko-mae.js',
  './js/fields/seichi-kit.js',
  './js/fields/suga-jinja.layout.js',
  './js/fields/suga-jinja.js',
  './js/fields/toyosato-school.layout.js',
  './js/fields/toyosato-school.js',
  './js/fields/shimokitazawa.layout.js',
  './js/fields/shimokitazawa.js',
  './js/fields/chichibu-bridge.layout.js',
  './js/fields/chichibu-bridge.js',
  './js/screens/language.js',
  './js/screens/profile.js',
  './js/screens/home.js',
  './css/lens.css',
  './js/services/lens.js',
  './js/services/lens-media.js',
  './js/services/lens-extra.js',
  './js/services/lens-photo.js','./js/services/lens-detect.js',
  './js/services/lens-worker.js',
  './js/services/lens-scene.js',
  './js/screens/lens-labels.js',
  './js/screens/lens.js',
  './js/screens/learn.js',
  './js/screens/levels.js',
  './js/screens/stage.js',
  './js/screens/quiz.js',
  './js/screens/result.js',
  './js/screens/review.js',
  './js/screens/words.js',
  './js/screens/talk.js',
  './js/screens/topics.js',
  './js/screens/easy.js',
  './js/screens/culture.js',
  './js/screens/net-culture.js',
  './js/screens/net-culture-timeline.js',
  './js/screens/net-culture-quiz.js',
  './js/screens/explore.js',
  './js/screens/tourism.js',
  './js/screens/tour.js',
  './js/screens/mypage.js',
  './js/screens/calendar.js',
  './js/screens/goals.js',
  './js/screens/plans.js',
  './js/screens/shop.js',
  './js/screens/settings.js',
  './js/app.js'
];

self.addEventListener('install', (e) => {
  // Keep local controls out of the offline document.
  const assets = FILES.map(file => file === './' || file === './index.html'
    ? new Request(file, {headers: {'X-IJC-Precache':'1'}}) : file);
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(assets)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && /^\d+$/.test(k.slice(PREFIX.length)) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 日本文化図鑑の写真は表示したときに取得し、次回以降オフラインでも使えるようにする（事前には読み込まない）。
const CULTURE_PHOTOS = ["anime","bukatsu","bushi","densha","fujisan","gomi","hanami","hashi","hokkaido","iccard","jihanki","karaoke","kimono","koban","konbini","kutsu","kyoto","kyushoku","matsuri","obon","ojigi","okinawa","onigiri","onsen","ramen","sado","shiro","shiyakusho","shogatsu","souji","sushi","tanabata","undokai","washoku"].map((id) => './images/culture/' + id + '.webp');

// Three.js は初回の 3D 起動で取得し、次回以降オフラインでも使えるようにする。
const ASSETS = new Set([...FILES, ...CULTURE_PHOTOS, './vendor/three/three.classic.js', './js/fields/fushimi-inari.model.js', './js/fields/asakusa.model.js', './js/fields/nara-park.model.js', './js/fields/himeji-castle.model.js', './js/fields/dotonbori.model.js', './js/fields/mt-fuji.model.js', './js/fields/kamakura-koko-mae.model.js', './js/fields/suga-jinja.model.js', './js/fields/toyosato-school.model.js', './js/fields/shimokitazawa.model.js', './js/fields/chichibu-bridge.model.js', './js/fields/traffic.model.js']
  .concat(['det.onnx','rec.onnx','japan.txt','ort.min.js'].map(name=>'./vendor/ocr/paddle/'+name))
  .concat(['./data/lens-places.gz','./data/lens-readings.gz','./vendor/lens/transformers.min.js','./vendor/lens/ort-wasm-simd.wasm'])
  .concat(['config.json','preprocessor_config.json','model_quantized.onnx'].map(f=>'./vendor/lens/scene/'+f))
  .concat(['tesseract.min.js','worker.min.js','tesseract-core-lstm.wasm.js','jpn.traineddata.gz'].map(name=>'./vendor/ocr/'+name))
  .map((path) => new URL(path, self.registration.scope).href));

// ネットワークを優先し、失敗時はこの版のキャッシュを使う。
self.addEventListener('fetch', (e) => {
  const request = e.request;
  if (request.method !== 'GET' || !ASSETS.has(request.url.split('#')[0])) return;
  // この時点でキャッシュを開き、更新後に旧版のキャッシュ名を作り直さない。
  const currentCache = caches.open(CACHE);
  e.respondWith((async () => {
    const cache = await currentCache;
    try {
      const response = await fetch(request);
      if (response.ok && !response.redirected && !response.headers.has('X-IJC-Local')) {
        // キャッシュへの書き込み失敗でオンライン応答を失わない。
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const index = await cache.match('./index.html');
        if (index) return index;
      }
      throw error;
    }
  })());
});
