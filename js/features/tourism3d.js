/**
 * 3D 日本観光の描画と操作（three.js）。画面は js/screens/tour.js。
 *
 * - three.js（vendor/three/three.classic.js、約 2.1 MB）は 3D を始めたときだけ読み込む
 * - ステージは外部の 3D モデルを使わず、コードで作るローポリの形だけで組み立てる（素材の著作権・読み込み量の対策）
 *   鳥居・木・灯籠・店・鹿などは InstancedMesh で 1 種類 1 回の描画にまとめる
 * - 専用の地図（LAYOUTS）：伏見稲荷大社・浅草・奈良公園・姫路城・道頓堀・富士山周辺。教材（data/tourism.js）にある
 *   ほかの観光地は、立ち寄り地点の数から仮の地図を自動で作る（layoutFor）
 * - 影の計算なし、霧で遠くを描かない、画素の密度は最大 1.5 倍。重いときは自動で下げる
 * - PC：WASD／矢印キーで移動、ドラッグで見回す、E／Enter で調べる
 *   スマートフォン：左下の仮想スティックで移動、画面のドラッグで見回す
 * - 画面を離れるときは dispose() で描画ループ・イベント・GPU のメモリを解放する
 * - 位置情報（GPS）・カメラ・マイクは使わない
 */
(function () {
  'use strict';

  const SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
  const THREE_URL = SCRIPT_SRC
    ? SCRIPT_SRC.replace(/js\/features\/tourism3d\.js(\?.*)?$/, 'vendor/three/three.classic.js')
    : 'vendor/three/three.classic.js';

  const EYE = 1.6;          // 目の高さ（m）
  const WALK = 3.2;         // 歩く速さ（m/秒）
  const RUN = 5.5;
  const NEAR = 2.6;         // 地点に「着いた」とする距離（m）
  const COLORS = {
    vermilion: 0xd8452b, black: 0x2b2b2b, white: 0xf2eee6, stone: 0xa9a49a, stoneDark: 0x857f74,
    roof: 0x4a4f4c, wood: 0x6b4a32, leaf: 0x3f6b3a, leaf2: 0x527d43, ground: 0x8e9a6a, path: 0xcfc8b8,
    water: 0x6fa8c8, sky: 0xcfe3f2, marker: 0xf2b134, stamped: 0x4caf6a
  };

  let loading = null;

  /**
   * three.js を読み込む（1 回だけ）。stageId を渡すと、その観光地の地図の preload()（Blender のモデルなど）も待つ。
   * preload が失敗しても 3D は止めない（地図の build がエンジンの造形に戻す）
   */
  function load(stageId) {
    const layout = stageId && Object.prototype.hasOwnProperty.call(LAYOUTS, stageId) ? LAYOUTS[stageId] : null;
    const extra = layout && typeof layout.preload === 'function' ? Promise.resolve().then(layout.preload).catch(() => null) : null;
    const three = loadThree();
    return extra ? Promise.all([three, extra]).then(([T]) => T) : three;
  }

  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = THREE_URL;
      s.async = true;
      s.onload = () => (window.THREE ? resolve(window.THREE) : reject(new Error('THREE is not defined')));
      s.onerror = () => {
        loading = null;
        s.remove();
        reject(new Error('failed to load ' + THREE_URL));
      };
      document.head.appendChild(s);
    });
    return loading;
  }

  /** WebGL が使えるか（確かめた後はすぐ解放する） */
  function webgl() {
    try {
      const c = document.createElement('canvas');
      // 同梱の Three.js r187 は WebGL 2 が必要。
      const gl = c.getContext('webgl2');
      if (!gl) return false;
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return true;
    } catch (e) {
      return false;
    }
  }

  /** 3D を使えるか。{ ok, reason: 'off' | 'webgl' } */
  function check() {
    if (/[?&]no3d(=|&|$)/.test(location.search)) return { ok: false, reason: 'off' };
    if (!webgl()) return { ok: false, reason: 'webgl' };
    return { ok: true };
  }

  /** 端末の性能の目安。低い端末は木の数・画素密度を減らす */
  function quality() {
    const mem = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    return mem <= 2 || cores <= 2 ? 'low' : 'normal';
  }

  /** 同じ結果になる乱数（木の配置を毎回同じにする） */
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // ---------- 歩ける場所 ----------

  function inShape(sh, x, z) {
    if (sh.rect) {
      const [x0, z0, x1, z1] = sh.rect;
      return x >= x0 && x <= x1 && z >= z0 && z <= z1;
    }
    const [ax, az, bx, bz] = sh.seg;
    const dx = bx - ax;
    const dz = bz - az;
    const len2 = dx * dx + dz * dz;
    const k = len2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / len2)) : 0;
    const px = ax + dx * k - x;
    const pz = az + dz * k - z;
    return px * px + pz * pz <= sh.r * sh.r;
  }

  function walkable(shapes, x, z) {
    return shapes.some((sh) => inShape(sh, x, z));
  }

  /** ステージの中で歩けるか（歩ける場所の中で、建物などの上ではない） */
  function canWalk(layout, x, z) {
    return walkable(layout.walk, x, z) && !walkable(layout.solid || [], x, z);
  }

  // ---------- ステージ：伏見稲荷大社（ローポリの再現。実際の地図・寸法ではない） ----------

  /**
   * 立ち寄り地点の位置は data/tourism.js の checkpoints の順番に合わせる。
   * 奉納者の名前などの文字は鳥居に入れない（data/tourism.js の assets.avoid）。
   */
  /**
   * 伏見稲荷大社の配置データ（造形 buildFushimi と通れない場所 solid の両方で使う）。
   * - people：会話の相手（role: guide / staff）と、話しかけない参拝者（visitor）。軽量表示では参拝者を半分にする
   * - signs：案内板。id は docs/field-assets/signage.draft.json の看板 ID（文字は未描画。文字の描画は Codex2 の API 待ち）。
   *   arrow は見る人から見た向き（up：まっすぐ・left・right）、ry は板の表が向く方向（0 で +z を向く）
   * - 実在の掲示の文言・奉納者名は使わない。位置は学習用の例で、実際の配置ではない
   */
  const FUSHIMI = {
    people: [
      { role: 'guide', x: 1.8, z: 4.6, ry: Math.PI * 0.85, top: 0x3c6e9f, bottom: 0x30343a },      // 楼門の前（会話 fushimi-way）
      { role: 'guide', x: -5.9, z: -19.6, ry: Math.PI * 0.75, top: 0x3c6e9f, bottom: 0x30343a },   // 千本鳥居の入り口（会話 fushimi-photo）
      { role: 'staff', x: -13.2, z: -89.1, ry: 0, top: COLORS.white, bottom: 0xb8322a },            // 授与所（会話 fushimi-omamori）
      { role: 'visitor', x: -5.4, z: 14.5, ry: 0.4, top: 0xb5655a, bottom: 0x3a3a46 },
      { role: 'visitor', x: 1.9, z: -20.1, ry: Math.PI, top: 0x6a8caf, bottom: 0x30343a },
      { role: 'visitor', x: -24.6, z: -85.4, ry: Math.PI * 0.8, top: 0xe2b04a, bottom: 0x4a4440 },
      { role: 'visitor', x: -1.9, z: -7.2, ry: 2.6, top: 0x7a9a5a, bottom: 0x3a3a46 },
      { role: 'visitor', x: 5.4, z: 6.2, ry: -0.8, top: 0xc77d9a, bottom: 0x30343a },
      { role: 'visitor', x: -1.9, z: -20.1, ry: Math.PI, top: 0xd9d2c5, bottom: 0x4a4440 },
      { role: 'visitor', x: 5.5, z: -15.5, ry: 2.2, top: 0x5a6d8f, bottom: 0x3a3a46 },
      { role: 'visitor', x: -23.8, z: -81.2, ry: 2.6, top: 0x8f5e3b, bottom: 0x30343a }
    ],
    signs: [
      { id: 'fi-s1', x: -5.2, z: 4.6, ry: 0, arrow: 'up' },                  // 本殿 →（楼門の先）
      { id: 'fi-s3', x: 6.4, z: -4.2, ry: -Math.PI / 2, arrow: null },       // 手水の作法
      { id: 'fi-s2', x: -4.6, z: -15.6, ry: 0, arrow: 'left' },              // 千本鳥居・奥社
      { id: 'fi-s5', x: -10.2, z: -20.4, ry: 0, arrow: null },               // 山道の注意
      { id: 'fi-route', x: -15.6, z: -81.2, ry: 0, arrow: 'right' }          // 奥社から授与所へ（矢印だけ）
    ],
    foxes: [[-2.6, 3.2], [2.6, 3.2], [-3.2, -13.5], [3.2, -13.5], [-23.6, -86.5], [-16.4, -86.5]],
    gateZ: 11,           // 入り口の大鳥居
    gateX: 3.4           // 大鳥居の柱の位置（中心から）
  };
  const fushimiSolids = () => [
    ...FUSHIMI.people.map((p) => ({ rect: [p.x - 0.4, p.z - 0.4, p.x + 0.4, p.z + 0.4] })),
    ...FUSHIMI.signs.map((s) => ({ rect: [s.x - 0.3, s.z - 0.3, s.x + 0.3, s.z + 0.3] })),
    ...FUSHIMI.foxes.map(([x, z]) => ({ rect: [x - 0.5, z - 0.5, x + 0.5, z + 0.5] })),
    { rect: [-FUSHIMI.gateX - 0.45, FUSHIMI.gateZ - 0.45, -FUSHIMI.gateX + 0.45, FUSHIMI.gateZ + 0.45] },
    { rect: [FUSHIMI.gateX - 0.45, FUSHIMI.gateZ - 0.45, FUSHIMI.gateX + 0.45, FUSHIMI.gateZ + 0.45] },
    { rect: [-3.6, -20, -3.2, -19.6] }, { rect: [3.2, -20, 3.6, -19.6] },   // 本殿の向拝の柱
    { rect: [-15.4, -83.3, -13.8, -82.7] },                                // おみくじを結ぶ所
    { rect: [-26, -82.8, -24.4, -82.2] }                                   // 絵馬を掛ける所
  ];

  /**
   * 浅草（浅草寺）の配置データ（造形 buildAsakusa と通れない場所 solid の両方で使う）。
   * - people：会話の相手（guide・staff・tourist）、店の人（vendor）、参拝者（visitor）。軽量表示では vendor と visitor を半分にする
   * - signs：案内板。id は docs/field-assets/signage.draft.json の看板 ID（文字は未描画）。post: false は店の上に付ける板
   * - 実在の店名・看板・商品パッケージ・寄進者名・大提灯の文字は作らない（data/tourism.js の assets.avoid）
   */
  const NAKAMISE = [-4, -8.25, -12.5, -16.75, -21, -25.25, -29.5, -33.75, -38]; // 仲見世の店の位置（z）
  const ASAKUSA = {
    people: [
      { role: 'guide', x: 2.8, z: 5, ry: Math.PI * 0.85, top: 0x3c6e9f, bottom: 0x30343a },       // 雷門の前の案内の人
      { role: 'tourist', x: -2.4, z: 5.4, ry: Math.PI * 0.9, top: 0xe2b04a, bottom: 0x4a4440 },    // 写真を頼む観光客（会話 asakusa-photo）
      { role: 'staff', x: 3.9, z: -21, ry: -Math.PI / 2, top: 0xf2eee6, bottom: 0x2f5d8a },         // お土産の店の人（会話 asakusa-shopping）
      { role: 'guide', x: -10.4, z: -49.6, ry: Math.PI * 0.6, top: 0x3c6e9f, bottom: 0x30343a },  // おみくじの所のガイド（会話 asakusa-omikuji）
      { role: 'vendor', x: -3.9, z: -8.25, ry: Math.PI / 2, top: 0xf2eee6, bottom: 0xc8372d },
      { role: 'vendor', x: 3.9, z: -29.5, ry: -Math.PI / 2, top: 0x6a8caf, bottom: 0x30343a },
      { role: 'vendor', x: -3.9, z: -33.75, ry: Math.PI / 2, top: 0xf2eee6, bottom: 0x3f7d4f },
      { role: 'vendor', x: 3.9, z: -4, ry: -Math.PI / 2, top: 0xb5832a, bottom: 0x30343a },
      { role: 'vendor', x: -3.9, z: -25.25, ry: Math.PI / 2, top: 0xf2eee6, bottom: 0x2f5d8a },
      { role: 'visitor', x: 2.3, z: -12.5, ry: -Math.PI / 2, top: 0xb5655a, bottom: 0x3a3a46 },
      { role: 'visitor', x: -2.3, z: -23, ry: Math.PI / 2, top: 0x7a9a5a, bottom: 0x30343a },
      { role: 'visitor', x: 1.4, z: -35, ry: Math.PI, top: 0xc77d9a, bottom: 0x4a4440 },
      { role: 'visitor', x: -2.2, z: -6, ry: Math.PI / 2, top: 0x5a6d8f, bottom: 0x3a3a46 },
      { role: 'visitor', x: 1.8, z: -55.2, ry: -2.4, top: 0xd9d2c5, bottom: 0x30343a },          // 常香炉の煙を浴びる人
      { role: 'visitor', x: -1.9, z: -58.8, ry: 0.8, top: 0x8f5e3b, bottom: 0x3a3a46 },
      { role: 'visitor', x: 2.6, z: -72.6, ry: Math.PI, top: 0x6a8caf, bottom: 0x4a4440 },        // 本堂で手を合わせる人
      { role: 'visitor', x: -2.6, z: -72.6, ry: Math.PI, top: 0xe2b04a, bottom: 0x30343a },
      { role: 'visitor', x: 10.6, z: -48.4, ry: Math.PI, top: 0x7a9a5a, bottom: 0x4a4440 }        // お水舎
    ],
    signs: [
      { id: 'as-s1', x: -5.5, z: 6.5, ry: 0, arrow: 'up' },                                     // 仲見世・本堂 ↑
      { id: 'as-s2', x: 3.05, z: -21, y: 3.25, ry: -Math.PI / 2, arrow: null, post: false },     // おみやげ（店の上）
      { id: 'as-s3', x: -3.05, z: -16.75, y: 3.25, ry: Math.PI / 2, arrow: null, post: false },  // せんべい（店の上）
      { id: 'as-s5', x: 5.6, z: -44.9, ry: 0, arrow: 'right' },                                 // お水舎 →
      { id: 'as-s4', x: -12.6, z: -51, ry: 0, arrow: null },                                    // おみくじを結ぶ所
      { id: 'as-route', x: -4.2, z: -61, ry: 0, arrow: 'up' }                                   // 本堂へ（矢印だけ）
    ],
    statues: [[-3.4, 1.95, 0x4d6b55], [3.4, 1.95, 0x8a3b30]]  // 雷門の左右の神の像（形を簡単にした像。実物の姿は再現しない）
  };
  const asakusaSolids = () => [
    ...ASAKUSA.people.map((p) => ({ rect: [p.x - 0.4, p.z - 0.4, p.x + 0.4, p.z + 0.4] })),
    ...ASAKUSA.signs.filter((s) => s.post !== false).map((s) => ({ rect: [s.x - 0.3, s.z - 0.3, s.x + 0.3, s.z + 0.3] })),
    { rect: [-5, 1.5, -1.8, 2.5] }, { rect: [1.8, 1.5, 5, 2.5] },  // 雷門の像と格子
    { rect: [-13.6, -53.3, -10.4, -52.7] },                        // おみくじを結ぶ所
    { rect: [-2.2, -74, 2.2, -73.1] }                              // 本堂の賽銭箱
  ];

  const LAYOUTS = {
    'fushimi-inari': {
      spawn: { x: 0, z: 19, yaw: 0 },
      fogFar: 70,
      walk: [
        { rect: [-7, -2, 7, 22] },          // 入り口の広場（大鳥居の手前まで）
        { seg: [0, 0, 0, -16], r: 2.4 },     // 楼門から本殿への参道
        { rect: [0, -10, 7, -3] },           // 手水舎
        { rect: [-11, -22, 7, -13] },        // 本殿の前
        { seg: [-8, -20, -8, -62], r: 0.85 },  // 千本鳥居（1）
        { seg: [-8, -62, -20, -80], r: 0.85 }, // 千本鳥居（2）
        { seg: [-8, -62, -8, -62], r: 1.3 },   // 曲がり角
        { rect: [-27, -93, -13, -79] }       // 奥社奉拝所・授与所
      ],
      // 通り抜けられないもの（楼門の左右・水盤・賽銭箱・社殿・灯籠・授与所）。狐の像・人・案内板・大鳥居などは FUSHIMI から
      solid: [
        { rect: [-4.6, -1.6, -1.8, 1.6] }, { rect: [1.8, -1.6, 4.6, 1.6] },
        { rect: [3.3, -7.2, 5.9, -5.8] },
        { rect: [-1.2, -21.8, 1.2, -20.6] },
        { rect: [-3.7, -14, -2.7, -13] }, { rect: [2.7, -14, 3.7, -13] },
        { rect: [-24.6, -93, -15.4, -87.3] },
        { rect: [-21.9, -85.6, -21.3, -85] }, { rect: [-18.7, -85.6, -18.1, -85] },
        { rect: [-15.4, -93, -11, -88.0] },
        ...fushimiSolids()
      ],
      points: {
        romon: { x: 0, z: 2.5 },
        temizuya: { x: 3.2, z: -4.6 },
        honden: { x: 0, z: -15.5 },
        'senbon-torii': { x: -8, z: -21.5 },
        okusha: { x: -20, z: -83.6 },
        juyosho: { x: -13.2, z: -86.6 }
      },
      build: buildFushimi,
      backdrop: buildFushimiBackdrop,
      field: FUSHIMI // 人・案内板・狐の像の配置（造形と tests/field-layout-check.js で使う）
    },

    // 浅草（浅草寺）：雷門 → 仲見世 → 宝蔵門 → 境内（お水舎・おみくじ・常香炉）→ 本堂
    asakusa: {
      spawn: { x: 0, z: 12, yaw: 0 },
      fogFar: 75,
      walk: [
        { rect: [-8, 4, 8, 16] },            // 雷門の前の広場
        { rect: [-3, -44.5, 3, 4.5] },       // 雷門・仲見世・宝蔵門
        { rect: [-14, -74, 14, -44] }        // 境内
      ],
      // 雷門・宝蔵門の左右・お水舎の水盤・常香炉・おみくじの台・本堂。人・案内板・像などは ASAKUSA から
      solid: [
        { rect: [-5, -1.5, -1.8, 1.5] }, { rect: [1.8, -1.5, 5, 1.5] },
        { rect: [-6, -43.6, -1.8, -40.4] }, { rect: [1.8, -43.6, 6, -40.4] },
        { rect: [6.6, -53, 9.4, -51] },
        { rect: [-1.1, -58.1, 1.1, -55.9] },
        { rect: [-9.6, -53.6, -6.4, -52.4] },
        { rect: [-11, -90, 11, -74] },
        ...asakusaSolids()
      ],
      points: {
        kaminarimon: { x: 0, z: 3.2 },
        nakamise: { x: 0.8, z: -20.4 },
        omizuya: { x: 8, z: -49.2 },
        hondo: { x: 0, z: -71.5 },
        omikuji: { x: -8, z: -50.6 }
      },
      build: buildAsakusa,
      backdrop: buildAsakusaBackdrop,
      field: ASAKUSA // 人・案内板の配置（造形と tests/field-layout-check.js で使う）
    },

    // 奈良公園：鹿せんべいの売り場 → 芝生の広場（鹿）→ 南大門 → 大仏殿
    'nara-park': {
      spawn: { x: 0, z: 14, yaw: 0 },
      fogFar: 95,
      walk: [
        { rect: [-3.5, -2, 3.5, 18] },       // 入り口の道
        { rect: [-22, -30, 22, -2] },        // 芝生の広場
        { rect: [-3, -60, 3, -29] },         // 南大門を通る参道
        { rect: [-16, -88, 16, -58] }        // 大仏殿の前
      ],
      // 芝生の鹿・南大門の左右・八角燈籠・大仏殿
      solid: [
        { rect: [-14.8, -8.8, -13.2, -7.2] }, { rect: [-16.8, -20.8, -15.2, -19.2] },
        { rect: [-6.8, -24.8, -5.2, -23.2] }, { rect: [8.2, -10.8, 9.8, -9.2] },
        { rect: [13.2, -18.8, 14.8, -17.2] }, { rect: [16.2, -6.8, 17.8, -5.2] },
        { rect: [-19.8, -27.8, -18.2, -26.2] }, { rect: [5.2, -26.8, 6.8, -25.2] },
        { rect: [-8, -37, -1.8, -31] }, { rect: [1.8, -37, 8, -31] },
        { rect: [-0.8, -72.8, 0.8, -71.2] },
        { rect: [-16, -112, 16, -89] }
      ],
      points: {
        'senbei-stand': { x: 2.6, z: 7 },
        shibafu: { x: -8, z: -14 },
        nandaimon: { x: 0, z: -28.4 },
        daibutsuden: { x: 0, z: -84.5 }
      },
      build: buildNara
    },

    // 姫路城：菱の門 → 西の丸 → 本丸（大天守の入口）→ 大天守を見上げる場所
    'himeji-castle': {
      spawn: { x: 0, z: 14, yaw: 0 },
      fogFar: 115,
      walk: [
        { rect: [-5, 0, 5, 18] },            // 菱の門の前
        { rect: [-3, -22, 3, 1] },           // 菱の門の先の道
        { rect: [-36, -30, -2, -16] },       // 西の丸
        { rect: [-8, -52, -2, -28] },        // 本丸へ上る道
        { rect: [-16, -64, 16, -50] },       // 本丸（大天守の前）
        { rect: [4, -50.5, 16, -40] }        // 大天守を見上げる広場
      ],
      // 菱の門の左右・案内の人・大天守の石垣
      solid: [
        { rect: [-5.5, -1.5, -1.8, 1.5] }, { rect: [1.8, -1.5, 5.5, 1.5] },
        { rect: [2.6, 5.6, 3.4, 6.4] },
        { rect: [-11, -84, 11, -61.4] }
      ],
      points: {
        hishinomon: { x: 0, z: 3.2 },
        nishinomaru: { x: -22, z: -23 },
        'tenshu-entrance': { x: 0, z: -59.6 },
        daitenshu: { x: 10, z: -43.5 }
      },
      build: buildHimeji
    },

    // 道頓堀：商店街 → 戎橋（川をわたる）→ 川沿いの遊歩道 → 川に沿った通りの劇場・たこ焼きの店
    // 川（道頓堀川）は東西に流れる。歩けるのは橋の上と両岸の遊歩道だけで、川には入れない
    dotonbori: {
      spawn: { x: 0, z: 16, yaw: 0 },
      fogFar: 80,
      walk: [
        { rect: [-3.5, 7, 3.5, 20] },          // 戎橋へ向かう商店街
        { rect: [-34, 2, 34, 8] },             // 川に沿った通り（劇場・たこ焼きの店）
        { rect: [-2.6, -16.5, 2.6, 2.5] },     // 戎橋（左右は欄干）
        { rect: [-34, -2.6, 34, -0.2] },       // 川沿いの遊歩道（南の岸）
        { rect: [-12.5, -0.6, -10.5, 2.4] },   // 遊歩道へ下りる階段（西）
        { rect: [10.5, -0.6, 12.5, 2.4] },     // 遊歩道へ下りる階段（東）
        { rect: [-20, -16.5, 20, -13.4] }      // 北の岸の遊歩道
      ],
      // 案内の人・たこ焼きの列に並ぶ人
      solid: [
        { rect: [2.4, 16.6, 3.2, 17.4] },
        { rect: [15.6, 5, 16.4, 5.8] }, { rect: [17.2, 5, 18, 5.8] }
      ],
      points: {
        ebisubashi: { x: 0, z: -8 },
        riverwalk: { x: -17, z: -1.4 },
        theater: { x: -24, z: 5.6 },
        'takoyaki-shop': { x: 14, z: 5.6 }
      },
      build: buildDotonbori
    },

    // 富士山周辺：駅前の広場（案内所）→ 河口湖のほとり → 浅間神社 → 五合目
    // 実際は離れた場所（五合目へはバスで行く）を、歩いて回れる大きさに縮めた地図。富士山は遠くの景色として描く
    'mt-fuji': {
      spawn: { x: 0, z: 15, yaw: 0 },
      fogFar: 130,
      sky: 0xc4dcf0,
      walk: [
        { rect: [-6, 0, 6, 18] },              // 駅前の広場（案内所）
        { seg: [-3, 2, -16, -9], r: 1.8 },     // 湖へ行く道
        { rect: [-34, -14, -8, -7] },          // 湖のほとりの遊歩道
        { seg: [6, 1, 6, -33], r: 1.8 },       // 浅間神社の参道（杉並木）
        { rect: [-1, -48, 14, -32] },          // 浅間神社の境内
        { seg: [13, -40, 30, -54], r: 1.8 },   // 五合目へ（地図の上だけ短くした道）
        { rect: [24, -70, 44, -52] }           // 五合目の広場（この先の登山道へは進まない）
      ],
      // 賽銭箱
      solid: [
        { rect: [5, -48, 7, -46.8] }
      ],
      points: {
        'info-center': { x: 4.2, z: 6 },
        lakeside: { x: -21, z: -12 },
        'sengen-jinja': { x: 6, z: -44 },
        gogome: { x: 34, z: -63 }
      },
      build: buildFuji,
      backdrop: buildFujiBackdrop
    }
  };

  /**
   * ステージの 3D の地図。
   * - LAYOUTS にあればそれを使う（false なら 3D を使わず 2D だけ）
   * - なければ立ち寄り地点の数から仮の地図を作る（教材が増えても 3D で歩ける。建物は共通の形）
   */
  const autoCache = new Map();
  function layoutFor(stageId, checkpointIds) {
    if (Object.prototype.hasOwnProperty.call(LAYOUTS, stageId)) return LAYOUTS[stageId] || null;
    const ids = (checkpointIds || []).filter(Boolean);
    if (!ids.length) return null;
    const key = stageId + '|' + ids.join(',');
    if (!autoCache.has(key)) autoCache.set(key, autoLayout(stageId, ids));
    return autoCache.get(key);
  }

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /** 仮の地図：地点を左右交互に 16m ごとに置き、道でつなぐ */
  function autoLayout(stageId, ids) {
    const points = {};
    const walk = [{ rect: [-6, 4, 6, 16] }];
    const halls = [];
    let prev = [0, 4];
    ids.forEach((id, i) => {
      const x = i % 2 ? 4 : -4;
      const z = -16 * (i + 1);
      points[id] = { x, z };
      walk.push({ seg: [prev[0], prev[1], x, z], r: 1.8 }, { rect: [x - 5, z - 4, x + 5, z + 4] });
      halls.push({ x: x + Math.sign(x) * 9.5, z });
      prev = [x, z];
    });
    const seed = hash(stageId);
    return {
      auto: true,
      spawn: { x: 0, z: 10, yaw: 0 },
      fogFar: 80,
      walk,
      solid: [],
      points,
      build: (T, scene, ctx) => buildAuto(T, ctx, halls, seed, -16 * ids.length)
    };
  }

  // ---------- どのステージでも使う部品 ----------

  function makeKit(T, ctx) {
    const { mat, add, inst } = ctx;
    const dummy = new T.Object3D();
    const M = {
      vermilion: mat(COLORS.vermilion), black: mat(COLORS.black), white: mat(COLORS.white),
      stone: mat(COLORS.stone), stoneDark: mat(COLORS.stoneDark), roof: mat(COLORS.roof),
      wood: mat(COLORS.wood), leaf: mat(COLORS.leaf), leaf2: mat(COLORS.leaf2),
      ground: mat(COLORS.ground), path: mat(COLORS.path), water: mat(COLORS.water),
      gold: mat(0xc9a227)
    };

    /** 地面と、歩ける場所に合わせた道（paved を渡すとその形だけ道にする） */
    function ground(w, d, cx, cz, o) {
      const opt = o || {};
      const g = new T.Mesh(new T.PlaneGeometry(w, d), opt.ground || M.ground);
      g.rotation.x = -Math.PI / 2;
      g.position.set(cx, 0, cz);
      add(g);
      (opt.paved || ctx.layout.walk).forEach((sh) => {
        let m;
        if (sh.rect) {
          const [x0, z0, x1, z1] = sh.rect;
          m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), opt.path || M.path);
          m.position.set((x0 + x1) / 2, 0.01, (z0 + z1) / 2);
        } else {
          const [ax, az, bx, bz] = sh.seg;
          const len = Math.hypot(bx - ax, bz - az) || 0.01;
          m = new T.Mesh(new T.PlaneGeometry(sh.r * 2 + 0.6, len + sh.r * 2), opt.path || M.path);
          m.position.set((ax + bx) / 2, 0.012, (az + bz) / 2);
          m.rotation.z = -Math.atan2(bx - ax, -(bz - az));
        }
        m.rotation.x = -Math.PI / 2;
        add(m);
      });
    }

    /**
     * 寄棟の屋根（四角すいを長方形に伸ばす）。
     * 四角すいの角を軸の上から 45° 回してから伸ばすので、形は回したあとの形（geometry）に持たせる
     */
    let roofGeo = null; // 使うときに作る（使ったメッシュと一緒に dispose() で解放される）
    const roofShape = () => roofGeo || (roofGeo = new T.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4));
    function roof(w, d, h, x, y, z, material) {
      const r = new T.Mesh(roofShape(), material || M.roof);
      r.scale.set(w, h, d);
      r.position.set(x, y + h / 2, z);
      add(r);
      return r;
    }

    /** 案内の人など（会話の相手）。顔は描かない簡単な形 */
    function person(x, z, top, bottom, facing) {
      const g = new T.Group();
      const legs = new T.Mesh(new T.CylinderGeometry(0.26, 0.3, 0.9, 8), mat(bottom));
      legs.position.y = 0.45;
      const bodyM = new T.Mesh(new T.CylinderGeometry(0.22, 0.27, 0.7, 8), mat(top));
      bodyM.position.y = 1.25;
      const headM = new T.Mesh(new T.SphereGeometry(0.17, 10, 8), mat(0xe8c9a4));
      headM.position.y = 1.78;
      const hair = new T.Mesh(new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2e2622));
      hair.position.y = 1.8;
      g.add(legs, bodyM, headM, hair);
      g.position.set(x, 0, z);
      g.rotation.y = facing;
      add(g);
    }

    /**
     * 人を何人もまとめて描く（person() と同じ形。脚・体・頭・髪の 4 回の描画で全員分）。
     * list: [{ x, z, ry, top, bottom }]。服の色は 1 人ずつ instanceColor で変える
     */
    function people(list) {
      const white = mat(0xffffff);
      const legs = inst(new T.CylinderGeometry(0.26, 0.3, 0.9, 8), white, list.length);
      const body = inst(new T.CylinderGeometry(0.22, 0.27, 0.7, 8), white, list.length);
      const head = inst(new T.SphereGeometry(0.17, 10, 8), mat(0xe8c9a4), list.length);
      const hair = inst(new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2e2622), list.length);
      const c = new T.Color();
      list.forEach((p, i) => {
        put(legs, i, p.x, 0.45, p.z, p.ry);
        put(body, i, p.x, 1.25, p.z, p.ry);
        put(head, i, p.x, 1.78, p.z, p.ry);
        put(hair, i, p.x, 1.8, p.z, p.ry);
        legs.setColorAt(i, c.set(p.bottom));
        body.setColorAt(i, c.set(p.top));
      });
    }

    /** InstancedMesh の i 番目を置く。s は拡大率（数か [x, y, z]） */
    function put(mesh, i, x, y, z, ry, s) {
      const sc = Array.isArray(s) ? s : [s == null ? 1 : s, s == null ? 1 : s, s == null ? 1 : s];
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, ry || 0, 0);
      dummy.scale.set(sc[0], sc[1], sc[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    /** 屋根を何枚もまとめて 1 回で描く（大きさ・位置の違う寄棟の屋根）：list は [w, d, h, x, y, z] */
    function roofs(list, material) {
      const m = inst(roofShape().clone(), material || M.roof, list.length);
      list.forEach(([w, d, h, x, y, z], i) => put(m, i, x, y + h / 2, z, 0, [w, h, d]));
      return m;
    }

    /** 箱を何個もまとめて 1 回で描く：list は [w, h, d, x, y, z, ry] */
    function boxes(list, material) {
      const m = inst(new T.BoxGeometry(1, 1, 1), material, list.length);
      list.forEach(([w, h, d, x, y, z, ry], i) => put(m, i, x, y, z, ry, [w, h, d]));
      return m;
    }

    /**
     * 木を並べる（歩ける場所・avoid の中には置かない）。
     * o: { seed, count, area: [x0, z0, x1, z1], avoid: [形], kind: 'cedar' | 'round', leaf }
     */
    function trees(o) {
      const rand = rng(o.seed);
      const list = [];
      const want = ctx.quality === 'low' ? Math.round(o.count / 2) : o.count;
      const [x0, z0, x1, z1] = o.area;
      for (let tries = 0; list.length < want && tries < want * 20; tries++) {
        const x = x0 + rand() * (x1 - x0);
        const z = z0 + rand() * (z1 - z0);
        if (walkable(ctx.layout.walk, x, z) || walkable(o.avoid || [], x, z)) continue;
        list.push({ x, z, s: 0.8 + rand() * 0.7 });
      }
      const round = o.kind === 'round';
      const trunk = inst(round ? new T.CylinderGeometry(0.18, 0.26, 2.4, 5) : new T.CylinderGeometry(0.15, 0.22, 2, 5), M.wood, list.length);
      const crown = inst(round ? new T.IcosahedronGeometry(1.7, 0) : new T.ConeGeometry(1.4, 4.2, 6), o.leaf || M.leaf, list.length);
      list.forEach((tr, i) => {
        put(trunk, i, tr.x, round ? 1.2 * tr.s : tr.s, tr.z, 0, tr.s);
        put(crown, i, tr.x, tr.s * (round ? 3.4 : 3.6), tr.z, 0, round ? [tr.s, tr.s * 0.85, tr.s] : tr.s);
      });
      return list;
    }

    /** 石灯籠（[x, z] の一覧） */
    function lanterns(list) {
      const lantern = inst(new T.BoxGeometry(0.45, 1.5, 0.45), M.stoneDark, list.length);
      const top = inst(new T.ConeGeometry(0.45, 0.4, 4), M.stone, list.length);
      list.forEach(([x, z], i) => {
        put(lantern, i, x, 0.75, z, Math.PI / 4);
        put(top, i, x, 1.7, z, Math.PI / 4);
      });
    }

    /**
     * 門：左右の建物と、中央の通り道（幅 3.6m）。通れない場所は LAYOUTS の solid に書く。
     * o: { z, w, d, h, side, upper, roof }
     */
    function gate(o) {
      const sw = (o.w - 3.6) / 2;
      ctx.box(o.w, 0.3, o.d, 0, 0.15, o.z, M.stone);
      [-1, 1].forEach((k) => ctx.box(sw, o.h, o.d, k * (1.8 + sw / 2), o.h / 2 + 0.3, o.z, o.side));
      ctx.box(o.w, 0.5, o.d, 0, o.h + 0.55, o.z, o.side);
      if (o.upper) {
        const uh = o.h * 0.45;
        roof(o.w * 1.12, o.d * 1.6, 1.0, 0, o.h + 0.8, o.z, o.roof);
        ctx.box(o.w * 0.78, uh, o.d * 0.85, 0, o.h + 1.3 + uh / 2, o.z, o.upper);
        roof(o.w * 1.05, o.d * 1.5, 1.8, 0, o.h + 1.3 + uh, o.z, o.roof);
      } else {
        roof(o.w * 1.2, o.d * 1.7, 1.6, 0, o.h + 0.8, o.z, o.roof);
      }
    }

    return { M, dummy, ground, roof, roofs, boxes, person, people, put, trees, lanterns, gate };
  }

  // ---------- ステージ：伏見稲荷大社 ----------

  function buildFushimi(T, scene, ctx) {
    const { inst } = ctx;
    const K = makeKit(T, ctx);
    const { M, put } = K;
    const low = ctx.quality === 'low';

    // 同じ材質の箱・屋根は最後にまとめて InstancedMesh で 1 回ずつ描く（描画命令を減らす）
    const B = new Map();
    const bx = (material, w, h, d, x, y, z, ry) => {
      if (!B.has(material)) B.set(material, []);
      B.get(material).push([w, h, d, x, y, z, ry || 0]);
    };
    const R = [];
    const roof = (w, d, h, x, y, z) => R.push([w, d, h, x, y, z]);

    // 地面と、歩ける場所に合わせた道（道は 1 回の描画にまとめる。重なりのちらつきを防ぐため少しずつ高さをずらす）
    K.ground(140, 150, -10, -40, { paved: [] });
    const walk = ctx.layout.walk;
    const paths = inst(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), M.path, walk.length);
    walk.forEach((sh, i) => {
      const y = 0.01 + i * 0.002;
      if (sh.rect) {
        const [x0, z0, x1, z1] = sh.rect;
        put(paths, i, (x0 + x1) / 2, y, (z0 + z1) / 2, 0, [x1 - x0, 1, z1 - z0]);
      } else {
        const [ax, az, bx2, bz] = sh.seg;
        const len = Math.hypot(bx2 - ax, bz - az);
        put(paths, i, (ax + bx2) / 2, y, (az + bz) / 2, Math.atan2(bx2 - ax, bz - az), [sh.r * 2 + 0.6, 1, len + sh.r * 2]);
      }
    });

    // 楼門：朱色の二層の門（中央を通り抜けられる）。組物の黒い帯と、上の階の白い手すり
    bx(M.stone, 9, 0.4, 4, 0, 0.2, 0);
    [-3.2, 3.2].forEach((x) => {
      bx(M.vermilion, 2.6, 3.4, 3, x, 2.1, 0);
      bx(M.white, 2.0, 1.8, 3.05, x, 2.0, 0);
    });
    [-1.2, 1.2].forEach((x) => [-1.3, 1.3].forEach((z) => bx(M.vermilion, 0.35, 3.6, 0.35, x, 2.2, z)));
    bx(M.vermilion, 9, 0.5, 3.6, 0, 4.15, 0);
    bx(M.black, 9.2, 0.18, 3.8, 0, 4.45, 0);
    bx(M.vermilion, 7, 1.6, 2.8, 0, 5.2, 0);
    bx(M.white, 5.8, 1.0, 2.85, 0, 5.2, 0);
    bx(M.white, 7.6, 0.12, 3.2, 0, 4.75, 0);
    roof(11, 5, 1.3, 0, 4.4, 0);
    roof(8.6, 4.2, 1.6, 0, 6.0, 0);

    // 狐の像（神様のお使い）：台は箱、体・頭・鼻・耳・尾はそれぞれ 1 回の描画にまとめる
    const foxes = FUSHIMI.foxes;
    const parts = [
      { geo: new T.CylinderGeometry(0.22, 0.32, 0.8, 6), at: [[0, 1.5, 0, 0]] },
      { geo: new T.IcosahedronGeometry(0.22, 0), at: [[0, 2.05, 0.05, 0]] },
      { geo: new T.ConeGeometry(0.1, 0.28, 5), at: [[0, 2.0, 0.28, Math.PI / 2]] },
      { geo: new T.ConeGeometry(0.06, 0.2, 4), at: [[-0.11, 2.3, 0.02, 0], [0.11, 2.3, 0.02, 0]] },
      { geo: new T.ConeGeometry(0.12, 0.7, 5), at: [[0, 1.7, -0.3, -0.6]] }
    ];
    const local = new T.Matrix4();
    const world = new T.Matrix4();
    const euler = new T.Euler();
    const quat = new T.Quaternion();
    const one = new T.Vector3(1, 1, 1);
    const v = new T.Vector3();
    parts.forEach((part) => {
      const mesh = inst(part.geo, M.stone, foxes.length * part.at.length);
      let i = 0;
      foxes.forEach(([x, z]) => {
        world.makeRotationY(Math.PI).setPosition(x, 0, z);
        part.at.forEach(([px, py, pz, rx]) => {
          local.compose(v.set(px, py, pz), quat.setFromEuler(euler.set(rx, 0, 0)), one);
          mesh.setMatrixAt(i++, local.premultiply(world));
        });
      });
    });
    foxes.forEach(([x, z]) => bx(M.stoneDark, 0.9, 1.1, 0.9, x, 0.55, z));

    // 手水舎：4 本の柱と屋根、水の入った石の水盤
    [[2.2, -5], [5.8, -5], [2.2, -8], [5.8, -8]].forEach(([x, z]) => bx(M.wood, 0.2, 2.4, 0.2, x, 1.2, z));
    roof(5, 4, 1.1, 4, 2.4, -6.5);
    bx(M.stone, 2.4, 0.8, 1.2, 4.6, 0.4, -6.5);
    bx(M.water, 2.1, 0.05, 0.9, 4.6, 0.81, -6.5);

    // 本殿：基壇・朱色の柱と白い壁・大きな屋根。前へ長く伸びた屋根（向拝）と段、鈴の緒と鈴
    bx(M.stone, 13, 0.6, 7, 0, 0.3, -25);
    bx(M.stone, 4.4, 0.3, 0.8, 0, 0.15, -21.3);
    bx(M.white, 11, 3.2, 5.6, 0, 2.2, -25);
    [-5.2, -2.6, 0, 2.6, 5.2].forEach((x) => bx(M.vermilion, 0.35, 3.3, 0.35, x, 2.25, -22.1));
    [-3.4, 3.4].forEach((x) => bx(M.vermilion, 0.3, 3.1, 0.3, x, 1.55, -19.8));
    bx(M.vermilion, 11.6, 0.45, 6.2, 0, 4.0, -25);
    bx(M.vermilion, 7.4, 0.25, 0.3, 0, 3.15, -19.8);
    roof(15, 9.5, 3.2, 0, 4.2, -25.5);
    roof(8.4, 3.4, 0.7, 0, 3.25, -20.6);
    bx(M.wood, 2.2, 1.2, 1, 0, 0.6, -21.2); // 賽銭箱
    bx(M.white, 0.08, 1.6, 0.08, -0.2, 2.25, -20.4); // 鈴の緒（紅白）
    bx(M.vermilion, 0.08, 1.6, 0.08, 0.2, 2.25, -20.4);
    bx(M.gold, 0.4, 0.35, 0.4, 0, 3.0, -20.4); // 鈴

    // 千本鳥居：鳥居を一定の間隔で並べる（柱・台・笠木・島木・貫を InstancedMesh で）。
    // 入り口の大鳥居も同じ形を大きく・太くして同じ InstancedMesh で描く（描画命令は増えない）。
    // 歩ける列の西にもう 1 列（並んだ 2 本の列の雰囲気。歩けない飾り）。軽量表示では飾りの列を出さない
    const gates = [];
    const row = (ax, az, bx2, bz) => {
      const len = Math.hypot(bx2 - ax, bz - az);
      const n = Math.floor(len / 0.62);
      const yaw = Math.atan2(bx2 - ax, bz - az);
      for (let i = 0; i <= n; i++) gates.push({ x: ax + (bx2 - ax) * (i / n), z: az + (bz - az) * (i / n), yaw, k: 1, t: 1 });
    };
    gates.push({ x: 0, z: FUSHIMI.gateZ, yaw: 0, k: 2.7, t: 1.7 });
    row(-8, -21, -8, -62);
    row(-8, -62.6, -20, -80);
    if (!low) row(-10.6, -23, -10.6, -60.5);
    const W = 1.05; // 柱の位置（中心から）
    const pillars = inst(new T.CylinderGeometry(0.075, 0.085, 2.6, 6), M.vermilion, gates.length * 2);
    const bases = inst(new T.CylinderGeometry(0.095, 0.095, 0.35, 6), M.black, gates.length * 2);
    const kasagi = inst(new T.BoxGeometry(2.8, 0.13, 0.2), M.black, gates.length);
    const shimaki = inst(new T.BoxGeometry(2.6, 0.12, 0.16), M.vermilion, gates.length);
    const nuki = inst(new T.BoxGeometry(2.4, 0.09, 0.1), M.vermilion, gates.length);
    gates.forEach((g, i) => {
      const cs = Math.cos(g.yaw);
      const sn = Math.sin(g.yaw);
      const w = g.k === 1 ? W : FUSHIMI.gateX / g.k; // 大鳥居は柱を FUSHIMI.gateX（通れない場所）に合わせる
      [-w, w].forEach((o, j) => {
        // 進む向きに直角な方向へ柱をずらす
        const sc = [g.t * g.k, g.k, g.t * g.k];
        put(pillars, i * 2 + j, g.x + o * g.k * cs, 1.3 * g.k, g.z - o * g.k * sn, 0, sc);
        put(bases, i * 2 + j, g.x + o * g.k * cs, 0.175 * g.k, g.z - o * g.k * sn, 0, sc);
      });
      // 横木（X 軸方向）を進む向きと直角にする
      [[kasagi, 2.68], [shimaki, 2.55], [nuki, 2.1]].forEach(([mesh, y]) => {
        put(mesh, i, g.x, y * g.k, g.z, g.yaw, [g.k, g.k * g.t, g.k * g.t]);
      });
    });

    // 奥社奉拝所：小さな社殿と、おもかる石の灯籠一対。横に絵馬を掛ける所（絵馬は文字なし）
    bx(M.stone, 9, 0.4, 5, -20, 0.2, -89.5);
    bx(M.white, 7, 2.6, 3.6, -20, 1.7, -89.5);
    [-23.2, -20, -16.8].forEach((x) => bx(M.vermilion, 0.3, 2.7, 0.3, x, 1.75, -87.6));
    roof(9.5, 6, 2.2, -20, 3.0, -89.6);
    [-21.6, -18.4].forEach((x) => {
      bx(M.stoneDark, 0.5, 1.2, 0.5, x, 0.6, -85.3);
      bx(M.stone, 0.8, 0.2, 0.8, x, 1.3, -85.3);
    });
    const omokaru = inst(new T.IcosahedronGeometry(0.28, 0), M.stone, 2);
    put(omokaru, 0, -21.6, 1.62, -85.3);
    put(omokaru, 1, -18.4, 1.62, -85.3);
    [-25.9, -24.5].forEach((x) => bx(M.wood, 0.12, 1.9, 0.12, x, 0.95, -82.5));
    bx(M.wood, 1.7, 0.1, 0.3, -25.2, 1.85, -82.5);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) bx(M.wood, 0.24, 0.17, 0.03, -25.75 + c * 0.27, 1.05 + r * 0.4, -82.38);

    // 授与所：受付の台と小さな屋根（位置は例。data/tourism.js の注記どおり）。前におみくじを結ぶ所
    // 建物の前の面と台のあいだに授与所の人が立つ（以前は人が建物の中に埋もれていた）。上に看板の板（fi-s4、文字は未描画）
    bx(M.white, 4, 2.4, 2.0, -13.2, 1.2, -90.6);
    bx(M.wood, 4.2, 0.9, 0.6, -13.2, 0.45, -88.4);
    bx(M.wood, 2.4, 0.56, 0.06, -13.2, 2.05, -89.56);
    bx(M.white, 2.2, 0.44, 0.08, -13.2, 2.05, -89.55);
    roof(5, 3.4, 1, -13.2, 2.4, -89.8);
    [-15.3, -13.9].forEach((x) => bx(M.wood, 0.1, 1.5, 0.1, x, 0.75, -83));
    const bars = [0.9, 1.2, 1.45];
    bars.forEach((y) => bx(M.black, 1.5, 0.04, 0.04, -14.6, y, -83));
    bars.forEach((y) => { for (let c = 0; c < 9; c++) bx(M.white, 0.05, 0.14, 0.03, -15.2 + c * 0.15, y - 0.06, -82.97); });

    // 案内板：柱・枠・板・矢印（文字は未描画。docs/field-assets/signage.draft.json の看板 ID と同じ場所）
    const arrows = FUSHIMI.signs.filter((s) => s.arrow);
    const arrowMesh = inst(new T.ConeGeometry(0.16, 0.34, 3), M.vermilion, arrows.length);
    FUSHIMI.signs.forEach((s) => {
      bx(M.wood, 0.1, 1.5, 0.1, s.x, 0.75, s.z, s.ry);
      bx(M.wood, 1.3, 0.62, 0.08, s.x, 1.75, s.z, s.ry);
      bx(M.white, 1.16, 0.5, 0.1, s.x, 1.75, s.z, s.ry);
    });
    arrows.forEach((s, i) => {
      const rz = s.arrow === 'left' ? Math.PI / 2 : s.arrow === 'right' ? -Math.PI / 2 : 0;
      world.makeRotationY(s.ry).setPosition(s.x, 0, s.z);
      // 板の右寄り（左側は文字の場所としてあけておく）、板の表から少し前
      local.compose(v.set(0.38, 1.75, 0.07), quat.setFromEuler(euler.set(0, 0, rz)), one);
      arrowMesh.setMatrixAt(i, local.premultiply(world));
    });

    // 人：会話の相手（ガイド・授与所の人）と参拝者。体・脚は 1 回ずつの描画にまとめ、服の色は 1 人ずつ変える
    K.people(FUSHIMI.people.filter((p, i) => !low || p.role !== 'visitor' || i % 2 === 0));

    // 箱と屋根をまとめて描く
    B.forEach((list, material) => K.boxes(list, material));
    K.roofs(R);

    // 木（杉のような円すい）：歩ける場所・建物・鳥居の道のすぐ外側（2.2m 以内）には置かない
    K.trees({
      seed: 711, count: 220, area: [-60, -110, 45, 26], kind: 'cedar',
      avoid: [{ rect: [-8, -30, 8, -20] }, { rect: [-5, -3, 5, 3] }, { seg: [-8, -20, -8, -62], r: 2.2 }, { seg: [-8, -62, -20, -80], r: 2.2 },
        { seg: [-10.6, -22, -10.6, -61], r: 2.2 }]
    });

    const lanternSpots = [];
    for (let z = -2; z >= -14; z -= 4) lanternSpots.push([-2.9, z], [2.9, z]);
    lanternSpots.push([-9.6, -63.2], [-6.4, -63.2]); // 千本鳥居の曲がり角
    K.lanterns(lanternSpots);
  }

  /** 伏見稲荷の遠景：稲荷山のような低い山並み（富士山と同じく、カメラについて動く遠くの景色。霧をかけない） */
  function buildFushimiBackdrop(T, ctx) {
    const g = new T.Group();
    const hills = new T.InstancedMesh(new T.CylinderGeometry(10, 60, 20, 10, 1, true), ctx.basic(0x7f9a86, true), 3);
    hills.renderOrder = -10;
    const d = new T.Object3D();
    [[-40, 10, -100, 1], [25, 10, -105, 0.8], [70, 10, -95, 0.6]].forEach(([x, y, z, s], i) => {
      d.position.set(x, y * s, z);
      d.scale.set(s, s, s);
      d.updateMatrix();
      hills.setMatrixAt(i, d.matrix);
    });
    g.add(hills);
    return g;
  }

  // ---------- ステージ：浅草（浅草寺） ----------
  // 学習用の簡単な形で、実際の配置・大きさではない。大提灯に書かれた文字・寄進者の名前は再現しない（assets.avoid）。

  function buildAsakusa(T, scene, ctx) {
    const { mat, inst } = ctx;
    const K = makeKit(T, ctx);
    const { M, put } = K;
    const low = ctx.quality === 'low';
    const red = mat(0xc8372d);
    const shopWall = mat(0xf1e6d0);
    const bronze = mat(0x5b4a3a);
    const straw = mat(0xcdb98a);

    // 同じ材質の箱・屋根は最後にまとめて InstancedMesh で 1 回ずつ描く（伏見稲荷と同じ方法）
    const B = new Map();
    const bx = (material, w, h, d, x, y, z, ry) => {
      if (!B.has(material)) B.set(material, []);
      B.get(material).push([w, h, d, x, y, z, ry || 0]);
    };
    const R = new Map();
    const roof = (w, d, h, x, y, z, material) => {
      const m = material || M.roof;
      if (!R.has(m)) R.set(m, []);
      R.get(m).push([w, d, h, x, y, z]);
    };
    const local = new T.Matrix4();
    const world = new T.Matrix4();
    const euler = new T.Euler();
    const quat = new T.Quaternion();
    const one = new T.Vector3(1, 1, 1);
    const v = new T.Vector3();

    // 地面と道（道は 1 回の描画）
    K.ground(120, 150, 0, -40, { paved: [] });
    const walk = ctx.layout.walk;
    const paths = inst(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), M.path, walk.length);
    walk.forEach((sh, i) => {
      const [x0, z0, x1, z1] = sh.rect;
      put(paths, i, (x0 + x1) / 2, 0.01 + i * 0.002, (z0 + z1) / 2, 0, [x1 - x0, 1, z1 - z0]);
    });

    // 門（makeKit の gate と同じ形を、まとめて描く箱と屋根で作る）
    function gate(o) {
      const sw = (o.w - 3.6) / 2;
      bx(M.stone, o.w, 0.3, o.d, 0, 0.15, o.z);
      [-1, 1].forEach((k) => bx(red, sw, o.h, o.d, k * (1.8 + sw / 2), o.h / 2 + 0.3, o.z));
      bx(red, o.w, 0.5, o.d, 0, o.h + 0.55, o.z);
      if (o.upper) {
        const uh = o.h * 0.45;
        roof(o.w * 1.12, o.d * 1.6, 1.0, 0, o.h + 0.8, o.z);
        bx(red, o.w * 0.78, uh, o.d * 0.85, 0, o.h + 1.3 + uh / 2, o.z);
        roof(o.w * 1.05, o.d * 1.5, 1.8, 0, o.h + 1.3 + uh, o.z);
      } else {
        roof(o.w * 1.2, o.d * 1.7, 1.6, 0, o.h + 0.8, o.z);
      }
    }

    // 大きな提灯（雷門・宝蔵門。文字なし）：同じ形を 1 回の描画で
    const lanternList = [[0, 3.15, 0, 1], [0, 3.35, -42, 0.72], [0, 5.3, -76.3, 0.62]];
    const bigLantern = inst(new T.CylinderGeometry(1.05, 1.05, 2.0, 12), mat(0xb3261e), lanternList.length);
    const bands = inst(new T.CylinderGeometry(1.08, 1.08, 0.16, 12), M.black, lanternList.length * 2);
    lanternList.forEach(([x, y, z, s], i) => {
      put(bigLantern, i, x, y, z, 0, s);
      put(bands, i * 2, x, y - s, z, 0, s);
      put(bands, i * 2 + 1, x, y + s * 0.95, z, 0, s);
    });

    // 雷門：朱色の門。左右に格子の奥の神の像（形を簡単にしたもの）
    gate({ z: 0, w: 10, d: 3, h: 3.9 });
    ASAKUSA.statues.forEach(([x, z, color]) => {
      const c = mat(color);
      bx(M.black, 2.6, 3.4, 0.1, x, 2.0, 1.52);          // 像の後ろの暗い壁
      bx(M.stone, 1.6, 0.5, 0.8, x, 0.55, z);           // 台
      bx(c, 0.9, 1.5, 0.6, x, 1.55, z);                 // 体
      bx(c, 0.5, 0.5, 0.5, x, 2.55, z);                 // 頭
      bx(c, 2.0, 0.18, 0.3, x, 2.4, z - 0.1, x < 0 ? 0.25 : -0.25); // 風の袋・太鼓の輪を表す帯
      for (let i = 0; i < 7; i++) bx(M.wood, 0.07, 3.0, 0.07, x - 1.2 + i * 0.4, 1.8, 2.35); // 格子
      bx(M.wood, 2.8, 0.12, 0.12, x, 3.3, 2.35);
    });

    // 仲見世：店先を開けた店（奥の壁・仕切り・台・棚板・品物）、ひさし、瓦、つり下げた提灯。
    // ソフト描画で重ね塗りが増えないよう、店の奥行きは浅く（約 1m）、仕切りは店の間に 1 枚ずつにする
    const awn = [];
    const goods = [];
    NAKAMISE.forEach((z, n) => [-1, 1].forEach((k) => {
      bx(shopWall, 0.8, 3, 4.25, k * 4.65, 1.5, z);                     // 奥の壁
      bx(shopWall, 1.05, 3, 0.15, k * 3.72, 1.5, z - 2.12);             // 仕切り
      if (n === NAKAMISE.length - 1) bx(shopWall, 1.05, 3, 0.15, k * 3.72, 1.5, z + 2.12); // 雷門側の端
      bx(M.wood, 0.4, 0.9, 3.4, k * 3.4, 0.45, z);                      // 台
      bx(M.wood, 0.25, 0.06, 3.4, k * 4.12, 1.5, z);                    // 奥の棚板
      bx(M.roof, 4.2, 0.6, 4.2, k * 5.1, 3.3, z);                       // 瓦
      bx(red, 0.35, 0.5, 0.35, k * 3.2, 2.9, z + 1.4);                  // 提灯
      awn.push([1.2, 0.15, 3.8, k * 3.55, 2.5, z]);
      for (let i = 0; i < 4; i++) goods.push([0.32, 0.22 + (i % 2) * 0.12, 0.55, k * 3.4, 1.02, z - 1.2 + i * 0.8]);
      for (let i = 0; i < 3; i++) goods.push([0.2, 0.35, 0.7, k * 4.12, 1.71, z - 1 + i]);
    }));
    const awning = K.boxes(awn, mat(0xffffff));
    const awnColors = [0xc8372d, 0x2f5d8a, 0x3f7d4f, 0xb5832a];
    const goodsColors = [0xe9c46a, 0xd1495b, 0x6aa1c4, 0xf4e3c1, 0x8cb369, 0xb07fe0, 0xc98d5a];
    const c = new T.Color();
    awn.forEach((a, i) => awning.setColorAt(i, c.setHex(awnColors[i % awnColors.length])));
    const goodsMesh = K.boxes(goods, mat(0xfffffe));
    goods.forEach((g, i) => goodsMesh.setColorAt(i, c.setHex(goodsColors[(i * 3) % goodsColors.length])));

    // 宝蔵門：二層の門と中央の提灯。境内側の左右に大きなわらじ
    gate({ z: -42, w: 12, d: 3.2, h: 4.4, upper: true });
    [-3.9, 3.9].forEach((x) => {
      bx(straw, 1.3, 3.0, 0.22, x, 2.6, -43.78);
      bx(M.black, 1.0, 0.12, 0.08, x, 3.4, -43.92);
      bx(M.black, 0.12, 1.0, 0.08, x, 3.0, -43.92);
    });

    // お水舎：柱・屋根・水盤・ひしゃく
    [[6.2, -50.4], [9.8, -50.4], [6.2, -53.6], [9.8, -53.6]].forEach(([x, z]) => bx(M.wood, 0.22, 2.6, 0.22, x, 1.3, z));
    roof(5.2, 4.4, 1.2, 8, 2.6, -52);
    bx(M.stone, 2.8, 0.8, 2, 8, 0.4, -52);
    bx(M.water, 2.5, 0.05, 1.7, 8, 0.81, -52);
    for (let i = 0; i < 5; i++) bx(M.wood, 0.05, 0.05, 0.6, 6.9 + i * 0.55, 0.86, -51.05, 0);

    // 常香炉：脚・香炉・屋根と、立ちのぼる線香の煙
    [[-0.7, -0.7], [0.7, -0.7], [0, 0.8]].forEach(([dx, dz]) => bx(bronze, 0.25, 0.6, 0.25, dx, 0.3, -57 + dz));
    bx(bronze, 2, 0.8, 2, 0, 1.0, -57);
    roof(2.6, 2.6, 0.9, 0, 1.9, -57, bronze);
    bx(M.gold, 0.2, 0.5, 0.2, 0, 3.0, -57);
    const smoke = inst(new T.IcosahedronGeometry(0.5, 0), mat(0xe4e4e0), low ? 2 : 4);
    [[0.3, 3.4, 0, 0.8], [-0.2, 4.1, 0.2, 1.1], [0.4, 4.9, -0.1, 1.4], [-0.3, 5.8, 0.1, 1.7]].slice(0, low ? 2 : 4)
      .forEach(([dx, y, dz, s], i) => put(smoke, i, dx, y, -57 + dz, i, s));

    // おみくじ：引き出しの並んだ台と小さな屋根。横に結ぶ所（結んだおみくじの紙）
    bx(M.wood, 3, 1.4, 1.1, -8, 0.7, -53);
    for (let r = 0; r < 3; r++) for (let col = 0; col < 6; col++) bx(M.black, 0.36, 0.28, 0.04, -9.15 + col * 0.46, 0.35 + r * 0.38, -52.43);
    [-9.4, -6.6].forEach((x) => bx(M.wood, 0.12, 2.3, 0.12, x, 1.15, -53.4));
    roof(3.8, 1.9, 0.6, -8, 2.3, -53.2);
    [-13.4, -10.6].forEach((x) => bx(M.wood, 0.1, 1.9, 0.1, x, 0.95, -53));
    [1.1, 1.4, 1.7].forEach((y) => {
      bx(M.black, 2.9, 0.04, 0.04, -12, y, -53);
      for (let i = 0; i < 14; i++) bx(M.white, 0.06, 0.14, 0.03, -13.2 + i * 0.18, y - 0.07, -52.97);
    });

    // 本堂：基壇・段・朱色の柱・格子の戸・大きな屋根・つり下げた提灯・賽銭箱（内部は作らない）
    bx(M.stone, 22, 1.2, 15, 0, 0.6, -82);
    bx(M.stone, 8, 0.6, 1.6, 0, 0.3, -74.8);
    bx(M.stone, 6, 0.3, 0.8, 0, 0.15, -74.3);
    bx(red, 18, 6, 10, 0, 4.2, -82);
    [-8, -5.3, -2.7, 0, 2.7, 5.3, 8].forEach((x) => bx(red, 0.45, 6, 0.45, x, 4.2, -75.8));
    [-6.65, -4, -1.35, 1.35, 4, 6.65].forEach((x) => bx(M.white, 2.1, 3.4, 0.08, x, 3.0, -76.98));
    bx(M.black, 18.4, 0.3, 0.3, 0, 7.1, -75.8);
    roof(26, 17, 7.5, 0, 7.2, -82);
    bx(M.wood, 4, 1.0, 0.8, 0, 0.5, -73.55); // 賽銭箱

    // 五重塔（境内の外の目印）：体と屋根、上の飾り（相輪）
    for (let i = 0; i < 5; i++) {
      const w = 3.8 - i * 0.35;
      const y = 1 + i * 3.1;
      bx(red, w, 2.2, w, -21, y + 1.1, -60);
      roof(w + 2.6, w + 2.6, 0.9, -21, y + 2.2, -60);
    }
    bx(M.stone, 5, 1, 5, -21, 0.5, -60);
    bx(M.gold, 0.16, 4, 0.16, -21, 19.4, -60);
    for (let i = 0; i < 5; i++) bx(M.gold, 0.5 - i * 0.05, 0.08, 0.5 - i * 0.05, -21, 18.2 + i * 0.5, -60);

    // 案内板（柱つき）と、店の上の板（文字は未描画）
    const signs = ASAKUSA.signs;
    signs.forEach((s) => {
      const y = s.y || 1.75;
      if (s.post !== false) bx(M.wood, 0.1, 1.5, 0.1, s.x, 0.75, s.z, s.ry);
      bx(M.wood, 1.3, 0.62, 0.08, s.x, y, s.z, s.ry);
      bx(M.white, 1.16, 0.5, 0.1, s.x, y, s.z, s.ry);
    });
    const arrows = signs.filter((s) => s.arrow);
    const arrowMesh = inst(new T.ConeGeometry(0.16, 0.34, 3), M.vermilion, arrows.length);
    arrows.forEach((s, i) => {
      const rz = s.arrow === 'left' ? Math.PI / 2 : s.arrow === 'right' ? -Math.PI / 2 : 0;
      world.makeRotationY(s.ry).setPosition(s.x, 0, s.z);
      local.compose(v.set(0.38, 1.75, 0.07), quat.setFromEuler(euler.set(0, 0, rz)), one);
      arrowMesh.setMatrixAt(i, local.premultiply(world));
    });

    // 人：会話の相手・店の人・参拝者（脚・体・頭・髪の 4 回の描画）。観光客はカメラを持つ
    K.people(ASAKUSA.people.filter((p, i) => !low || (p.role !== 'visitor' && p.role !== 'vendor') || i % 2 === 0));
    const tourist = ASAKUSA.people.find((p) => p.role === 'tourist');
    bx(M.black, 0.3, 0.2, 0.15, tourist.x + Math.sin(tourist.ry) * 0.3, 1.35, tourist.z + Math.cos(tourist.ry) * 0.3, tourist.ry);

    B.forEach((list, material) => K.boxes(list, material));
    R.forEach((list, material) => K.roofs(list, material));

    // 木（丸い木）
    K.trees({
      seed: 628, count: 130, area: [-45, -110, 45, 25], kind: 'round', leaf: M.leaf2,
      avoid: [{ rect: [-9, -45, 9, 2] }, { rect: [-15, -96, 15, -72] }, { rect: [-25, -64, -17, -56] }, { rect: [-15, -75, 15, -43] }, { rect: [-9, 3, 9, 17] }]
    });
  }

  /** 浅草の遠景：低い街並み（特定の建物・塔は描かない。カメラについて動く遠くの景色、霧をかけない） */
  function buildAsakusaBackdrop(T, ctx) {
    const g = new T.Group();
    const rand = rng(1685);
    const n = 16;
    const city = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), ctx.basic(0xa7b4c2, true), n);
    city.renderOrder = -10;
    const d = new T.Object3D();
    for (let i = 0; i < n; i++) {
      const w = 6 + rand() * 8;
      const h = 4 + rand() * 9;
      d.position.set(-90 + i * 12 + rand() * 4, h / 2, -100 - rand() * 8);
      d.scale.set(w, h, 4);
      d.updateMatrix();
      city.setMatrixAt(i, d.matrix);
    }
    g.add(city);
    return g;
  }

  // ---------- ステージ：奈良公園 ----------
  // 鹿は野生動物なので、たたく・追いかける・じらすなどの遊びは作らない（assets.avoid）。鹿は動かない飾りで、通り抜けられない。

  function buildNara(T, scene, ctx) {
    const { box, mat, inst, add } = ctx;
    const K = makeKit(T, ctx);
    const { M, roof, person } = K;
    const lawn = mat(0x8fae5a);
    const wood = mat(0x6e4a33);
    K.ground(170, 180, 0, -45, {
      ground: lawn,
      paved: [{ rect: [-3.5, -2, 3.5, 18] }, { seg: [0, -2, 0, -30], r: 1.6 }, { rect: [-3, -60, 3, -29] }, { rect: [-16, -88, 16, -58] }]
    });

    // 鹿せんべいの売り場：台と小さな屋根、売る人
    box(2.4, 1, 1.6, 5.6, 0.5, 7, wood);
    box(1.6, 0.2, 1, 5.6, 1.1, 7, mat(0xd9b779));
    roof(3.2, 2.4, 0.8, 5.6, 2.4, 7);
    K.boxes([[0.15, 2.4, 0.15, 4.5, 1.2, 6], [0.15, 2.4, 0.15, 6.7, 1.2, 6], [0.15, 2.4, 0.15, 4.5, 1.2, 8], [0.15, 2.4, 0.15, 6.7, 1.2, 8]], wood);
    person(6.5, 7.6, 0x6b8e3a, 0x30343a, -Math.PI / 2);

    // 鹿（体・首・頭・脚をまとめて描く）
    const deer = [
      [-14, -8, 0.6], [-16, -20, 2.2], [-6, -24, 1.2], [9, -10, -0.8], [14, -18, 2.8],
      [17, -6, 0.3], [-19, -27, 1.9], [6, -26, -2.2], [-6, 11, 1.0], [7, 14, 2.5]
    ];
    const fur = mat(0x9b6b43);
    const bodyM = inst(new T.BoxGeometry(1.0, 0.45, 0.38), fur, deer.length);
    const neckM = inst(new T.BoxGeometry(0.16, 0.55, 0.16), fur, deer.length);
    const headM = inst(new T.BoxGeometry(0.34, 0.2, 0.18), fur, deer.length);
    const legM = inst(new T.CylinderGeometry(0.045, 0.035, 0.78, 4), fur, deer.length * 4);
    const parent = new T.Object3D();
    const part = new T.Object3D();
    parent.add(part);
    const at = (mesh, i, x, y, z, rz) => {
      part.position.set(x, y, z);
      part.rotation.set(0, 0, rz || 0);
      parent.updateMatrixWorld(true);
      mesh.setMatrixAt(i, part.matrixWorld);
    };
    deer.forEach(([x, z, ry], i) => {
      parent.position.set(x, 0, z);
      parent.rotation.set(0, ry, 0);
      at(bodyM, i, 0, 1.0, 0);
      at(neckM, i, 0.48, 1.32, 0, -0.35);
      at(headM, i, 0.64, 1.62, 0);
      [[0.38, 0.13], [0.38, -0.13], [-0.38, 0.13], [-0.38, -0.13]].forEach(([lx, lz], k) => at(legM, i * 4 + k, lx, 0.39, lz));
    });

    // 南大門：木の色の大きな二層の門
    K.gate({ z: -34, w: 16, d: 6, h: 5.5, side: wood, upper: wood, roof: M.roof });

    // 八角燈籠
    const lb = new T.Mesh(new T.CylinderGeometry(0.7, 0.8, 1.2, 8), M.stoneDark);
    lb.position.set(0, 0.6, -72);
    const lbody = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 1.4, 8), mat(0x5c6b5a));
    lbody.position.set(0, 1.9, -72);
    const ltop = new T.Mesh(new T.ConeGeometry(0.8, 0.7, 8), mat(0x5c6b5a));
    ltop.position.set(0, 2.95, -72);
    add(lb);
    add(lbody);
    add(ltop);

    // 大仏殿：とても大きな二重の屋根の建物（中の大仏は再現しない）
    box(32, 1, 24, 0, 0.5, -100, M.stone);
    box(26, 12, 20, 0, 7, -100, M.white);
    K.boxes([-11, -6.6, -2.2, 2.2, 6.6, 11].map((x) => [0.7, 12, 0.7, x, 7, -89.6]), wood);
    roof(31, 24, 4, 0, 13, -100);
    box(20, 5, 15, 0, 17.5, -100, M.white);
    roof(29, 21, 8, 0, 19.5, -100);
    box(6, 2.4, 0.4, 0, 15, -89.8, mat(0xf2eee6));
    K.boxes([[0.8, 1.8, 0.6, -8, 28, -100], [0.8, 1.8, 0.6, 8, 28, -100]], mat(0xc9a227));

    // 回廊（境内を囲む低い建物）
    K.boxes([[2, 3.4, 30, -18, 1.7, -73], [2, 3.4, 30, 18, 1.7, -73]], wood);
    K.roofs([[3.6, 31, 1.2, -18, 3.4, -73], [3.6, 31, 1.2, 18, 3.4, -73]], M.roof);

    // 木（丸い木）
    K.trees({
      seed: 752, count: 140, area: [-60, -125, 60, 30], kind: 'round',
      avoid: [{ rect: [3.8, 4.5, 7.6, 9.5] }, { rect: [-23, -31, 23, -1] }, { rect: [-9, -38, 9, -30] }, { rect: [-20, -114, 20, -57] }]
    });
  }

  // ---------- ステージ：姫路城 ----------
  // 学習用の簡単な形。白い壁と灰色の屋根の 5 重の大天守を、石垣の上に重ねる（実際の階数・形の再現ではない）。

  function buildHimeji(T, scene, ctx) {
    const { box, mat } = ctx;
    const K = makeKit(T, ctx);
    const { M, person } = K;
    const darkWood = mat(0x4a3628);
    const plaster = mat(0xf4f3ee);
    const tileRoof = mat(0x5b6266);
    const wallStone = mat(0x9c968a);
    K.ground(150, 150, -10, -40, { path: mat(0xd8d2c2) });

    // 菱の門：下は黒い木、上は白い壁の二層の門
    K.gate({ z: 0, w: 11, d: 3, h: 3.6, side: darkWood, upper: plaster, roof: tileRoof });
    person(3, 6, 0x2f4a6a, 0x30343a, Math.PI * 0.85); // 案内の人

    // 石垣と白い塀（道に沿って）。西の丸の北には長い建物（百間廊下のような形）
    K.boxes([
      [1, 3, 16, -4.6, 1.5, -8], [1, 3, 23, 4.6, 1.5, -10.5],
      [28, 3.5, 3, -23, 1.75, -32.5], [1, 4, 24, -9.6, 2, -40], [1, 4, 24, -0.6, 2, -40]
    ], wallStone);
    K.boxes([[26, 2.4, 2.4, -23, 4.7, -32.5], [1, 1.6, 16, -4.6, 3.8, -8], [1, 1.6, 23, 4.6, 3.8, -10.5]], plaster);
    K.roofs([[29, 4, 1.2, -23, 5.9, -32.5]], tileRoof);

    // 大天守：すそが広がる石垣の上に、白い壁と屋根を 5 段重ねる。左右に小天守
    const base = new T.Mesh(new T.CylinderGeometry(9.5 * Math.SQRT2, 11 * Math.SQRT2, 8, 4, 1), wallStone);
    base.rotation.y = Math.PI / 4;
    base.position.set(0, 4, -73);
    ctx.add(base);
    const bodies = [];
    const rfs = [];
    for (let i = 0; i < 5; i++) {
      const w = 17 - i * 2.8;
      const d = 14 - i * 2.2;
      const y = 8 + i * 4.4;
      bodies.push([w, 3.6, d, 0, y + 1.8, -73]);
      rfs.push([w + 3, d + 3, i === 4 ? 2.6 : 1.4, 0, y + 3.4, -73]);
    }
    [[-12, -79], [12, -79]].forEach(([x, z]) => {
      box(8, 6, 8, x, 3, z, wallStone);
      for (let i = 0; i < 2; i++) {
        bodies.push([6 - i * 1.6, 3, 6 - i * 1.6, x, 6 + i * 3.6 + 1.5, z]);
        rfs.push([8 - i * 1.6, 8 - i * 1.6, 1.2, x, 6 + i * 3.6 + 2.9, z]);
      }
    });
    K.boxes(bodies, plaster);
    K.roofs(rfs, tileRoof);
    K.boxes([[0.5, 1.2, 0.5, -1.6, 30.6, -73], [0.5, 1.2, 0.5, 1.6, 30.6, -73]], mat(0xc9a227)); // しゃちほこの代わりの飾り
    box(3, 3.6, 0.6, 0, 1.8, -61.8, darkWood); // 大天守の入口
    person(2.2, -60.6, 0x2f4a6a, 0x30343a, Math.PI); // 入口の係の人

    // 木（松のような丸い木）
    K.trees({
      seed: 1346, count: 120, area: [-60, -110, 40, 25], kind: 'round', leaf: mat(0x3d5f3a),
      avoid: [{ rect: [-7, -2, 7, 3] }, { rect: [-6, -24, 6, 0] }, { rect: [-38, -36, 0, -14] }, { rect: [-11, -54, 1, -26] }, { rect: [-18, -88, 18, -48] }, { rect: [3, -51, 17, -38] }]
    });
  }

  // ---------- ステージ：道頓堀 ----------
  // 学習用の簡単な形で、実際の配置・大きさではない（data/tourism.js の assets.avoid）：
  // 看板・ネオンはすべて文字のない架空の色の板。実在の店名・ロゴ・キャラクター・立体看板・劇場の外観は作らない。
  // 川には入れない（飛び込みなど危ない行動の演出はしない）。

  /** 箱の一覧の i 番目に色を付ける（InstancedMesh の色） */
  function paint(T, mesh, colors) {
    const c = new T.Color();
    for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.setHex(colors[i % colors.length]));
  }

  function buildDotonbori(T, scene, ctx) {
    const { box, mat, inst, add, basic } = ctx;
    const K = makeKit(T, ctx);
    const { M, roof, person } = K;
    const rand = rng(1612);
    const stone = mat(0xb7ae9e);
    const dark = mat(0x2a2624);

    // 地面：川の南（通り・商店街）と北に分け、あいだの川は一段低い水面にする
    K.ground(170, 40, 0, 17.4, { ground: mat(0x8b8780), path: mat(0xbdb6a8) });
    const north = new T.Mesh(new T.PlaneGeometry(170, 40), mat(0x8b8780));
    north.rotation.x = -Math.PI / 2;
    north.position.set(0, 0, -33.4);
    add(north);
    const water = new T.Mesh(new T.PlaneGeometry(170, 10.8), mat(0x3f6f80));
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -0.9, -8);
    add(water);
    // 護岸・川沿いの柵（橋のところはあける）・通りと遊歩道のあいだの植え込み（階段のところはあける）
    K.boxes([[170, 1.2, 0.3, 0, -0.6, -2.75], [170, 1.2, 0.3, 0, -0.6, -13.25]], stone);
    K.boxes([
      [82, 1.0, 0.08, -44.2, 0.5, -2.68], [82, 1.0, 0.08, 44.2, 0.5, -2.68],
      [82, 1.0, 0.08, -44.2, 0.5, -13.32], [82, 1.0, 0.08, 44.2, 0.5, -13.32]
    ], mat(0x5a5f63));
    const planters = [[72.5, 0.8, 2.2, -48.75, 0.4, 0.9], [7.5, 0.8, 2.2, -6.75, 0.4, 0.9], [7.5, 0.8, 2.2, 6.75, 0.4, 0.9], [72.5, 0.8, 2.2, 48.75, 0.4, 0.9]];
    K.boxes(planters, stone);
    K.boxes(planters.map(([w, h, d, x, y, z]) => [w - 0.4, 0.5, d - 0.4, x, 1.05, z]), M.leaf2);

    // 戎橋：石の橋（橋の上は歩ける。左右の欄干は通れない）
    box(5.8, 0.6, 15, 0, -0.3, -8, stone);
    K.boxes([[0.35, 1.0, 14.6, -2.95, 0.5, -8], [0.35, 1.0, 14.6, 2.95, 0.5, -8]], stone);
    K.boxes([[5.8, 1.4, 1.2, 0, -1.3, -5], [5.8, 1.4, 1.2, 0, -1.3, -11]], mat(0x9d9483)); // 橋の脚

    // 遊覧の船（文字のない形）
    box(2.8, 0.7, 9, -26, -0.6, -8, mat(0xf1f1ee));
    box(2.2, 1.1, 4.5, -26, 0.3, -8.4, mat(0x3a6f9c));

    // 建物：川の北（川に向いた面）と通りの南。高さと色はばらばら。窓の帯・看板・ネオンは文字のない色の板
    const bodies = [];
    const bands = [];
    const signs = [];
    const panels = [];
    function building(x, w, h, front, dir) {
      const d = 12;
      bodies.push([w, h, d, x, h / 2, front + dir * d / 2]);
      for (let y = 4; y < h - 1; y += 3) bands.push([w * 0.86, 0.9, 0.1, x, y, front - dir * 0.02]);
      // 縦の看板（通りへ突き出す）と、壁の横長の看板
      const sh = 3 + rand() * 4;
      signs.push([0.3, sh, 1.3, x + (rand() < 0.5 ? -1 : 1) * (w / 2 - 0.6), 3.4 + sh / 2 + rand() * 2, front - dir * 0.7]);
      panels.push([w * 0.7, 1.4, 0.12, x, 3.0, front - dir * 0.08]);
    }
    for (let x = -46; x <= 46; ) {
      const w = 5 + rand() * 3;
      building(x + w / 2, w - 0.2, 10 + rand() * 14, -17, -1);
      x += w;
    }
    [[-44.5, 6.4], [-37.5, 7], [-32, 4.2], [-14, 6], [-7.4, 6.4], [7.2, 6.6], [21, 6.4], [27.6, 6.4], [34.2, 6.4]].forEach(([x, w]) => building(x, w - 0.2, 9 + rand() * 12, 8.6, 1));
    building(14, 6.4, 11, 10.4, 1); // たこ焼きの店の建物（店先の分だけ奥にある）
    // 商店街に向いた縦の看板
    [12, 17].forEach((z) => [-1, 1].forEach((k) => signs.push([1.3, 3.5 + rand() * 2, 0.3, k * 4.2, 6, z])));
    const bodyMesh = K.boxes(bodies, mat(0xffffff));
    paint(T, bodyMesh, [0xe8e1d6, 0xd9cfc0, 0xbfc5c9, 0xe2d6c4, 0xcfc6bd, 0xa9a39b]);
    K.boxes(bands, mat(0x46525e));
    paint(T, K.boxes(signs, basic(0xffffff)), [0xf05a4a, 0xf2c14e, 0x47b5e6, 0xf78fb3, 0x5fd39a, 0xfff3d6, 0xb07fe0]);
    paint(T, K.boxes(panels, basic(0xffffff)), [0xffd36b, 0xff7f6b, 0x7fd0ff, 0xfff6e8, 0xff9fd0]);

    // 劇場（架空の外観）：大きな入口・ひさし・提灯の列・のぼり（文字なし）
    box(12, 14, 12, -24, 7, 14.6, mat(0xe8dcc8));
    box(5, 3.2, 0.3, -24, 1.6, 8.6, dark);
    box(13, 0.5, 1.6, -24, 4.4, 8.0, mat(0x5b2a22));
    roof(13.4, 13, 2.4, -24, 14, 14.6, mat(0x3d3a38));
    const lamps = inst(new T.CylinderGeometry(0.28, 0.28, 0.6, 8), basic(0xffffff), 10);
    for (let i = 0; i < 10; i++) K.put(lamps, i, -29.4 + i * 1.2, 3.7, 7.9);
    paint(T, lamps, [0xff6a4d, 0xfff1d8]);
    const nobori = [];
    for (let i = 0; i < 6; i++) nobori.push([0.7, 3, 0.05, (i < 3 ? -31.2 : -16.8) + (i % 3) * (i < 3 ? 0.9 : -0.9), 2.6, 8.3]);
    paint(T, K.boxes(nobori, mat(0xffffff)), [0xc8372d, 0x2f5d8a, 0xe2b13c]);

    // たこ焼きの店（架空）：店先の台・鉄板・焼いているたこ焼き・赤い提灯（文字なし）
    box(6, 2.6, 0.1, 14, 1.3, 10.33, dark);
    box(5, 1, 0.8, 14, 0.5, 9.0, mat(0x7a5236));
    box(2.4, 0.1, 0.7, 14, 1.05, 9.0, M.black);
    const balls = inst(new T.SphereGeometry(0.09, 6, 4), mat(0xc98a3c), 24);
    for (let i = 0; i < 24; i++) K.put(balls, i, 13.0 + (i % 8) * 0.28, 1.12, 8.8 + Math.floor(i / 8) * 0.2);
    box(6.6, 0.15, 1.6, 14, 2.9, 8.4, mat(0xc8372d));
    const lantern = new T.Mesh(new T.CylinderGeometry(0.35, 0.35, 0.8, 10), basic(0xff5a3c));
    lantern.position.set(11.2, 2.3, 8.3);
    add(lantern);
    person(14, 9.8, COLORS.white, 0x30343a, Math.PI);           // 店の人
    person(16, 5.4, 0x6a8caf, 0x30343a, Math.PI / 2);           // 列に並ぶ人
    person(17.6, 5.4, 0xb5655a, 0x3a3a46, Math.PI / 2);
    person(2.8, 17, 0x3c6e9f, 0x30343a, Math.PI * 0.85);        // 商店街の案内の人

    // 川沿いの街灯
    const posts = [];
    const heads = [];
    for (let x = -32; x <= 32; x += 8) {
      if (Math.abs(x) < 4) continue;
      posts.push([0.12, 3, 0.12, x, 1.5, 0.3]);
      heads.push([0.4, 0.4, 0.4, x, 3.1, 0.3]);
    }
    K.boxes(posts, M.black);
    K.boxes(heads, basic(0xfff0c8));
  }

  // ---------- ステージ：富士山周辺 ----------
  // 案内所・河口湖・浅間神社・五合目を、歩いて回れる大きさに縮めた地図（実際の配置・距離ではない）。
  // 実在の山小屋・店・バス会社の名前やロゴ、県のロゴ・マスコット、浮世絵は使わない（assets.avoid）。
  // 五合目から先の登山道はロープで閉じ、登山の演出はしない。

  function buildFuji(T, scene, ctx) {
    const { box, mat, inst, add } = ctx;
    const K = makeKit(T, ctx);
    const { M, roof, person } = K;
    const L = ctx.layout;
    const gravel = mat(0x8a7a6e);
    const wood = mat(0x7a4a2e);

    // 地面：草地。五合目のあたりは火山の黒っぽい土
    K.ground(260, 260, 0, -45, { ground: mat(0x7f9a5e), paved: L.walk.slice(0, -1) });
    const lava = new T.Mesh(new T.PlaneGeometry(50, 60), mat(0x5e4f47));
    lava.rotation.x = -Math.PI / 2;
    lava.position.set(40, 0.005, -76);
    add(lava);
    const yard = new T.Mesh(new T.PlaneGeometry(20, 18), gravel);
    yard.rotation.x = -Math.PI / 2;
    yard.position.set(34, 0.012, -61);
    add(yard);

    // 案内所：木の建物と、文字のない案内板。案内の人
    box(7, 3.4, 8, 11.5, 1.7, 6, mat(0xe9e2d3));
    box(0.1, 1.2, 4, 7.95, 1.4, 6, mat(0x5c7a8c)); // 窓口
    roof(8.6, 9.6, 1.6, 11.5, 3.4, 6, mat(0x5b3b2a));
    box(0.15, 1.1, 1.6, 7.95, 2.6, 3.2, mat(0x8a6a48)); // 案内板（文字なし）
    person(7.3, 6, 0x2f6a5a, 0x30343a, -Math.PI / 2);
    // 観光バス（会社名・ロゴのない形）
    box(2.6, 3, 10, -10, 1.6, 10, mat(0xf4f4f0));
    box(2.65, 0.5, 10.05, -10, 1.4, 10, mat(0x3f7fb0));

    // 河口湖：湖面・岸の石・ベンチ・ボート
    const lake = new T.Mesh(new T.PlaneGeometry(134, 96), M.water);
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(-73, 0.02, -62.2);
    add(lake);
    const rocks = [];
    for (let x = -40; x <= -7; x += 1.6) rocks.push([x, -14.6 - (rocks.length % 2) * 0.25]);
    const rockMesh = inst(new T.IcosahedronGeometry(0.5, 0), M.stoneDark, rocks.length);
    rocks.forEach(([x, z], i) => K.put(rockMesh, i, x, 0.15, z, i, [1.2, 0.6, 1]));
    K.boxes([[2.2, 0.5, 0.6, -30, 0.45, -6.3], [2.2, 0.5, 0.6, -16, 0.45, -6.3]], mat(0x8a6a48));
    K.boxes([[1.3, 0.4, 3.2, -30, 0.18, -40, 0.4], [1.3, 0.4, 3.2, -55, 0.18, -30, -0.3], [1.3, 0.4, 3.2, -22, 0.18, -64, 1.1]], mat(0xd9d4c8));
    person(-28, -6.2, 0xb5655a, 0x3a3a46, 0);

    // 浅間神社：鳥居・杉並木・灯籠・拝殿と本殿・賽銭箱
    const toriiRed = mat(0xc8402b);
    [3.7, 8.3].forEach((x) => {
      const p = new T.Mesh(new T.CylinderGeometry(0.28, 0.32, 5.2, 10), toriiRed);
      p.position.set(x, 2.6, -24);
      add(p);
    });
    box(7.4, 0.45, 0.7, 6, 5.4, -24, M.black);
    box(6.4, 0.4, 0.5, 6, 4.9, -24, toriiRed);
    box(5.8, 0.3, 0.35, 6, 4.1, -24, toriiRed);
    const cedars = [];
    for (let z = -3; z >= -31; z -= 3.5) {
      if (Math.abs(z + 24) < 1.5) continue;
      cedars.push([2.4, z], [9.6, z]);
    }
    const trunk = inst(new T.CylinderGeometry(0.3, 0.45, 6, 6), M.wood, cedars.length);
    const crown = inst(new T.ConeGeometry(2.0, 9, 7), M.leaf, cedars.length);
    cedars.forEach(([x, z], i) => {
      K.put(trunk, i, x, 3, z);
      K.put(crown, i, x, 9.5, z, i);
    });
    K.lanterns([[2.4, -30.5], [9.6, -30.5], [-2.4, -40], [-2.4, -46]]);
    box(12, 0.6, 8, 6, 0.3, -53, M.stone);
    box(10, 3.6, 6, 6, 2.4, -53, wood);
    K.boxes([1.6, 3.8, 6, 8.2, 10.4].map((x) => [0.35, 3.6, 0.35, x, 2.4, -49.9]), toriiRed);
    roof(14, 10, 3.4, 6, 4.2, -53, mat(0x3d4a40));
    box(6, 4, 5, 6, 2.6, -61, wood);
    roof(8, 7, 2.6, 6, 4.6, -61, mat(0x3d4a40));
    box(2, 1, 1.1, 6, 0.5, -47.4, mat(0x6b4a32)); // 賽銭箱

    // 五合目：山小屋のような建物（名前なし）・ロープで閉じた登山道・文字のない立て札・岩
    box(9, 3.6, 6, 42, 1.8, -78, mat(0x5d4636));
    roof(10.5, 7.5, 1.8, 42, 3.6, -78, mat(0x3d4a52));
    const trail = new T.Mesh(new T.PlaneGeometry(2.4, 30), gravel);
    trail.rotation.x = -Math.PI / 2;
    trail.position.set(34, 0.012, -86);
    add(trail);
    const fence = [];
    for (let x = 24; x <= 44; x += 2) fence.push([0.12, 1.1, 0.12, x, 0.55, -70.6]);
    fence.push([20, 0.05, 0.05, 34, 0.95, -70.6], [20, 0.05, 0.05, 34, 0.6, -70.6]);
    K.boxes(fence, mat(0x6b5a4a));
    box(0.1, 1.6, 0.1, 31.4, 0.8, -71.2, mat(0x6b5a4a));
    box(1.4, 0.9, 0.08, 31.4, 1.6, -71.2, mat(0xd9c9a8)); // 立て札（文字なし）
    person(45, -60, 0x2f4a6a, 0x30343a, -Math.PI / 2); // 係の人
    const rand = rng(3776);
    const boulders = [];
    for (let tries = 0; boulders.length < 40 && tries < 800; tries++) {
      const x = 18 + rand() * 44;
      const z = -100 + rand() * 52;
      if (walkable(L.walk, x, z) || (Math.abs(x - 34) < 3 && z < -70) || (Math.abs(x - 42) < 7 && Math.abs(z + 78) < 5)) continue;
      boulders.push([x, z, 0.5 + rand() * 1.2]);
    }
    const bm = inst(new T.IcosahedronGeometry(1, 0), mat(0x4a3f3a), boulders.length);
    boulders.forEach(([x, z, s], i) => K.put(bm, i, x, s * 0.4, z, i, [s, s * 0.7, s]));

    // 木（松・広葉樹のような丸い木）：湖・建物・神社・五合目には置かない
    K.trees({
      seed: 2013, count: 150, area: [-70, -110, 70, 40], kind: 'round', leaf: mat(0x3d5f3a),
      avoid: [
        { rect: [-140, -120, -5, -13.8] }, { rect: [-13, 3, -7, 17] }, { rect: [7, 0, 17, 12] },
        { rect: [-5, -66, 17, -20] }, { rect: [0.5, -34, 11.5, 0] }, { rect: [16, -110, 70, -44] }
      ]
    });
  }

  /**
   * 遠くの富士山（いつも北に見える景色）。カメラについて動き、ほかの物より先に描く（手前の物で隠れる）。
   * 100m 先の大きさで作り、描く距離（軽量表示で短くなる）に合わせて拡大・縮小する。浮世絵などの絵は使わない。
   */
  function buildFujiBackdrop(T, ctx) {
    const g = new T.Group();
    const body = new T.Mesh(new T.CylinderGeometry(6, 62, 34, 48, 1, true), ctx.basic(0x6f84a6, true));
    body.position.set(0, 17, -100);
    body.renderOrder = -10;
    const snow = new T.Mesh(new T.CylinderGeometry(6.1, 21.3, 9.2, 48), ctx.basic(0xf4f6f9, true));
    snow.position.set(0, 29.4, -100);
    snow.renderOrder = -9;
    g.add(body, snow);
    return g;
  }

  // ---------- 仮の地図（教材にあって、専用の地図がまだない観光地） ----------

  const AUTO_COLORS = [
    { body: 0xf2eee6, roof: 0x4a4f4c, accent: 0xd8452b },
    { body: 0xe9dcc3, roof: 0x5b3b2a, accent: 0x2f5d8a },
    { body: 0xf5f0e1, roof: 0x2f3b45, accent: 0xc79a2b }
  ];

  function buildAuto(T, ctx, halls, seed, lastZ) {
    const { mat } = ctx;
    const K = makeKit(T, ctx);
    const col = AUTO_COLORS[seed % AUTO_COLORS.length];
    K.ground(90, -lastZ + 70, 0, lastZ / 2 - 5);
    const bodies = [];
    const bases = [];
    const posts = [];
    const rfs = [];
    halls.forEach(({ x, z }) => {
      bases.push([7, 0.5, 6, x, 0.25, z]);
      bodies.push([5.4, 3, 4.4, x, 2, z]);
      const fx = x - Math.sign(x) * 2.9;
      posts.push([0.3, 3, 0.3, fx, 2, z - 2.2], [0.3, 3, 0.3, fx, 2, z + 2.2]);
      rfs.push([8, 7, 2, x, 3.5, z]);
    });
    K.boxes(bases, K.M.stone);
    K.boxes(bodies, mat(col.body));
    K.boxes(posts, mat(col.accent));
    K.roofs(rfs, mat(col.roof));
    K.trees({
      seed, count: 90, area: [-42, lastZ - 25, 42, 25], kind: 'round',
      avoid: halls.map(({ x, z }) => ({ rect: [x - 5, z - 4.5, x + 5, z + 4.5] }))
    });
  }

  // ---------- 文字のラベル（地点の名前） ----------

  function labelSprite(T, text, disposables) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const font = 'bold 44px "Hiragino Sans","Yu Gothic","Noto Sans JP",sans-serif';
    ctx.font = font;
    const w = Math.ceil(ctx.measureText(text).width) + 40;
    c.width = w;
    c.height = 72;
    ctx.font = font;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 3;
    const r = 18;
    ctx.beginPath();
    ctx.moveTo(r, 2); ctx.lineTo(w - r, 2); ctx.quadraticCurveTo(w - 2, 2, w - 2, r);
    ctx.lineTo(w - 2, 70 - r); ctx.quadraticCurveTo(w - 2, 70, w - r, 70);
    ctx.lineTo(r, 70); ctx.quadraticCurveTo(2, 70, 2, 70 - r);
    ctx.lineTo(2, r); ctx.quadraticCurveTo(2, 2, r, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2b2b2b';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 20, 38);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const m = new T.SpriteMaterial({ map: tex, depthWrite: false });
    disposables.push(tex, m);
    const s = new T.Sprite(m);
    s.scale.set((w / 72) * 0.55, 0.55, 1);
    return s;
  }

  // ---------- 3D ビュー ----------

  /**
   * container に 3D ステージを作る。
   * opts: { stageId, layout, checkpoints: [{ id, label, stamped }], onNear(id|null), onArrive(id), onInteract(id), onLost(), quality }
   * 返り値: { dispose, setPaused, goTo, guide, setStamped, info, near, ... }
   */
  function create(container, opts) {
    const T = window.THREE;
    const layout = opts.layout || layoutFor(opts.stageId, (opts.checkpoints || []).map((c) => c.id));
    if (!T || !layout) throw new Error('3D stage not available: ' + opts.stageId);
    const q = opts.quality || quality();
    const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // MSAA はコンテキスト作成後に解除できず、軽量表示でも負荷が残る。
    const renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'default' });
    const maxRatio = () => Math.min(window.devicePixelRatio || 1, q === 'low' ? 1 : 1.5);
    let lowPower = !!opts.lowPower; // 利用者が選ぶ「軽量表示」
    let pixelRatio = lowPower ? 0.75 : maxRatio();
    renderer.setPixelRatio(pixelRatio);
    renderer.domElement.className = 'tour-canvas';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', opts.ariaLabel || '3D');
    renderer.domElement.tabIndex = 0;
    container.appendChild(renderer.domElement);

    const scene = new T.Scene();
    const sky = layout.sky || COLORS.sky;
    scene.background = new T.Color(sky);
    const fogFar = () => (pixelRatio <= 0.75 ? Math.min(40, layout.fogFar) : layout.fogFar);
    scene.fog = new T.Fog(sky, lowPower ? 14 : 22, fogFar());
    scene.add(new T.HemisphereLight(0xeef6ff, 0x6b5a3a, 1.6));
    const sun = new T.DirectionalLight(0xfff4e0, 1.6);
    sun.position.set(20, 30, 10);
    scene.add(sun);

    const camera = new T.PerspectiveCamera(68, 1, 0.1, fogFar() + 10);
    camera.rotation.order = 'YXZ';

    const disposables = [];
    const materials = new Map();
    const boxesBySize = new Map();
    const ctx = {
      layout,
      quality: q,
      mat(color) {
        if (!materials.has(color)) materials.set(color, new T.MeshLambertMaterial({ color, flatShading: true }));
        return materials.get(color);
      },
      /** 光の当たり方に左右されない色（看板・ネオン）。far は遠くの景色用（霧をかけず、ほかの物より奥に描く） */
      basic(color, far) {
        const k = (far ? 'far:' : 'basic:') + color;
        if (!materials.has(k)) {
          materials.set(k, new T.MeshBasicMaterial(far ? { color, fog: false, depthTest: false, depthWrite: false } : { color }));
        }
        return materials.get(k);
      },
      add(obj) {
        scene.add(obj);
        return obj;
      },
      box(w, h, d, x, y, z, material) {
        const key = [w, h, d].join(',');
        if (!boxesBySize.has(key)) boxesBySize.set(key, new T.BoxGeometry(w, h, d));
        const m = new T.Mesh(boxesBySize.get(key), material);
        m.position.set(x, y, z);
        scene.add(m);
        return m;
      },
      inst(geo, material, count) {
        const m = new T.InstancedMesh(geo, material, Math.max(1, count));
        m.count = count;
        scene.add(m);
        return m;
      }
    };
    layout.build(T, scene, ctx);

    const {dog: shiba, feet} = IJC.ShibaModel.create(T, asset => {
      if (asset.isMaterial) disposables.push(asset);
      return asset;
    });
    shiba.scale.setScalar(0.32);
    scene.add(shiba);
    // 65% of the old walking pace. Blend into a trot only when left behind.
    const followWalk = WALK * 1.05 * 0.65;
    const followMax = RUN * 1.15;
    let stride = 0, chasing = false, followSpeed = 0;
    const trail = [];
    let pathLength = 0;
    const bubble = document.createElement('div');
    bubble.className = 'tour-speech';
    container.appendChild(bubble);
    const headPoint = new T.Vector3();
    function placeGuide(dx, dz, dt, relocate) {
      const p = shiba.position;
      const moved = Math.hypot(dx, dz);
      if (relocate) {
        // Only spawn and explicit checkpoint jumps reposition the companion.
        trail.length = 0;
        followSpeed = 0;
        chasing = false;
        p.x = pos.x;
        p.z = pos.z;
        const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
        for (let i = 1; i <= 10; i++) {
          const x = pos.x - (1.65 * fx + 0.95 * fz) * i / 10;
          const z = pos.z - (1.65 * fz - 0.95 * fx) * i / 10;
          if (!canWalk(layout, x, z)) break;
          p.x = x;
          p.z = z;
        }
        shiba.rotation.y = Math.atan2(pos.x - p.x, pos.z - p.z);
        pathLength = Math.hypot(pos.x - p.x, pos.z - p.z);
        trail.push({ x: pos.x, z: pos.z });
      } else if (moved) {
        // Trace the player's actual turns instead of aiming through walls.
        trail.push({ x: pos.x, z: pos.z });
        pathLength += moved;
      }

      const gap = Math.max(0, pathLength - 1.8);
      chasing = gap > (chasing ? 0.04 : 0.55);
      // Measure the distance along the walkable route, including bends.
      const lag = Math.max(0, Math.min(1, (pathLength - 3.5) / 3.5));
      const pace = followWalk + (followMax - followWalk) * lag * lag * (3 - 2 * lag);
      const desired = chasing ? Math.min(pace, Math.sqrt(2 * 5 * gap)) : 0;
      followSpeed += Math.max(-5 * dt, Math.min(3.6 * dt, desired - followSpeed));
      let travel = 0;
      const budget = Math.min(gap, followSpeed * dt);
      const startX = p.x, startZ = p.z;
      while (trail.length && travel < budget) {
        const point = trail[0];
        const x = point.x - p.x, z = point.z - p.z;
        const distance = Math.hypot(x, z);
        const step = Math.min(distance, budget - travel);
        if (distance <= step) {
          p.x = point.x;
          p.z = point.z;
          trail.shift();
        } else {
          p.x += x * step / distance;
          p.z += z * step / distance;
        }
        travel += step;
      }
      pathLength -= travel;
      if (travel) {
        const turn = Math.atan2(p.x - startX, p.z - startZ) - shiba.rotation.y;
        shiba.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * (1 - Math.exp(-10 * dt));
      }
      const trot = Math.max(0, (followSpeed - followWalk) / (followMax - followWalk));
      stride += travel * (7 - 2 * trot);
      const step = travel && !reduceMotion ? Math.sin(stride) : 0;
      p.y = 0.5 + Math.abs(step) * (0.055 + 0.03 * trot);
      feet[0].position.z = 0.56 + step * 0.22;
      feet[1].position.z = 0.56 - step * 0.22;
      camera.updateMatrixWorld();
      headPoint.copy(shiba.position);
      headPoint.y += 0.64;
      headPoint.project(camera);
      bubble.hidden = Math.abs(headPoint.y) > 1 || Math.abs(headPoint.x) > 1 || Math.abs(headPoint.z) > 1;
      bubble.style.setProperty('--anchor', (50 + 50 * headPoint.x) + '%');
      bubble.style.top = 'calc(' + (50 - 50 * headPoint.y) + '% - 9px)';
    }

    if (!IJC.NpcModel) throw new Error('3D NPC model is unavailable');
    const npcKit = IJC.NpcModel.kit(T, asset => { disposables.push(asset); return asset; });
    const walkers = [
      { kind: 'person', color: ctx.mat(0x548c88), seed: 91 },
      { kind: 'shop', color: ctx.mat(0xb75b4a), seed: 137 }
    ].map((cfg, i) => {
      const phase = i * 0.5;
      const rig = npcKit.rig('walk', phase);
      const group = npcKit.make({ top: i ? 0xb75b4a : 0x548c88, bottom: i ? 0x49372f : 0x30343a }, rig);
      group.position.set(layout.spawn.x + (i ? 1.1 : -0.65), 0, layout.spawn.z - 2.8);
      scene.add(group);
      return { ...cfg, group, rig, x: group.position.x, z: group.position.z, target: null, wait: 1 + i * 1.2, random: rng(cfg.seed) };
    });
    let npcNear = null;
    function chooseWalkerTarget(actor) {
      for (let n = 0; n < 18; n++) {
        const x = layout.spawn.x + (actor.random() - 0.5) * 8;
        const z = layout.spawn.z - 1 + (actor.random() - 0.5) * 8;
        if (canWalk(layout, x, z)) return { x, z };
      }
      return { x: layout.spawn.x, z: layout.spawn.z };
    }
    function updateWalkers(dt, now) {
      for (const actor of walkers) {
        if (actor.kind === npcNear && Math.hypot(actor.x - pos.x, actor.z - pos.z) < 3.5) {
          actor.group.rotation.y = Math.atan2(pos.x - actor.x, pos.z - actor.z);
          continue;
        }
        if (actor.wait > 0) { actor.wait -= dt; continue; }
        if (!actor.target) actor.target = chooseWalkerTarget(actor);
        const dx = actor.target.x - actor.x, dz = actor.target.z - actor.z, distance = Math.hypot(dx, dz);
        if (distance < 0.16) { actor.target = null; actor.wait = 1.2 + actor.random() * 2.4; continue; }
        const step = Math.min(distance, dt * npcKit.walkSpeed);
        if (!canWalk(layout, actor.x + dx / distance * step, actor.z + dz / distance * step)) {
          actor.target = null;
          continue;
        }
        actor.x += dx / distance * step; actor.z += dz / distance * step;
        actor.group.position.set(actor.x, 0, actor.z); actor.group.rotation.y = Math.atan2(dx, dz);
      }
      let best = null, distance = 3.5;
      walkers.forEach(actor => { const d = Math.hypot(actor.x - pos.x, actor.z - pos.z); if (d < distance) { distance = d; best = actor.kind; } });
      if (best !== npcNear) { npcNear = best; opts.onNpcNear?.(npcNear); }
    }
    // 遠くの景色（富士山など）：カメラについて動く。描く距離の 8 割の所に置き、大きさを合わせる（見かけの大きさは同じ）
    const backdrop = layout.backdrop ? ctx.add(layout.backdrop(T, ctx)) : null;
    const fitBackdrop = () => backdrop && backdrop.scale.setScalar((camera.far * 0.8) / 100);
    fitBackdrop();
    scene.traverse((o) => {
      if (o.isInstancedMesh) {
        o.instanceMatrix.needsUpdate = true;
        if (o.instanceColor) o.instanceColor.needsUpdate = true;
        o.computeBoundingSphere();
      }
    });

    // 立ち寄り地点の目印（光る輪・浮かぶ菱形・名前）
    const markerGeo = new T.OctahedronGeometry(0.32, 0);
    const ringGeo = new T.RingGeometry(0.9, 1.15, 24);
    disposables.push(markerGeo, ringGeo);
    const markerMat = new T.MeshBasicMaterial({ color: COLORS.marker });
    const stampedMat = new T.MeshBasicMaterial({ color: COLORS.stamped });
    const ringMat = new T.MeshBasicMaterial({ color: COLORS.marker, transparent: true, opacity: 0.75, side: T.DoubleSide });
    const ringDoneMat = new T.MeshBasicMaterial({ color: COLORS.stamped, transparent: true, opacity: 0.6, side: T.DoubleSide });
    disposables.push(markerMat, stampedMat, ringMat, ringDoneMat);
    const markers = {};
    (opts.checkpoints || []).forEach((cp) => {
      const p = layout.points[cp.id];
      if (!p) return;
      const gem = new T.Mesh(markerGeo, cp.stamped ? stampedMat : markerMat);
      gem.position.set(p.x, 2.35, p.z);
      const ring = new T.Mesh(ringGeo, cp.stamped ? ringDoneMat : ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(p.x, 0.03, p.z);
      const label = labelSprite(T, cp.label, disposables);
      label.position.set(p.x, 3.05, p.z);
      scene.add(gem, ring, label);
      markers[cp.id] = { gem, ring, p, stamped: !!cp.stamped };
    });
    // 地点の追加・削除はシーン作成後にない。毎フレームの配列生成を避ける。
    const markerIds = Object.keys(markers);

    // ---------- 状態と操作 ----------
    const pos = { x: layout.spawn.x, z: layout.spawn.z };
    let yaw = layout.spawn.yaw;
    let pitch = -0.05;
    const keys = new Set();
    const joy = { x: 0, y: 0 };
    let paused = false;
    let disposed = false;
    let raf = 0;
    let last = 0;
    let near = null;
    const arrived = new Set();
    const frameTimes = [];
    let lastAdjust = 0;
    const listeners = [];

    function on(target, type, fn, o) {
      target.addEventListener(type, fn, o);
      listeners.push([target, type, fn, o]);
    }

    const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight', 'KeyQ'];
    on(document, 'keydown', (e) => {
      if (paused || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target;
      // 入力欄では横取りしない。ボタン・リンクの上の Enter はそのボタンの操作にする
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      const onControl = el && /^(BUTTON|A)$/.test(el.tagName);
      if ((e.code === 'KeyE' || (e.key === 'Enter' && !onControl)) && (near || npcNear)) {
        e.preventDefault();
        if (e.repeat) return;
        // At a stop, E examines it. The separate talk button remains available.
        if (near && opts.onInteract) return opts.onInteract(near);
        if (npcNear && opts.onTalk) return opts.onTalk();
        return;
      }
      if (MOVE_KEYS.includes(e.code)) {
        keys.add(e.code);
        if (e.code.startsWith('Arrow')) e.preventDefault();
        wake();
      }
    });
    on(document, 'keyup', (e) => keys.delete(e.code));

    // ドラッグで見回す（マウス・タッチ。スティックの指は含めない）
    const drags = new Map();
    const canvas = renderer.domElement;
    canvas.style.touchAction = 'none';
    on(canvas, 'pointerdown', (e) => {
      if (paused) return;
      drags.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* なし */ }
    });
    on(canvas, 'pointermove', (e) => {
      const d = drags.get(e.pointerId);
      if (!d || paused) return;
      const sens = e.pointerType === 'touch' ? 0.006 : 0.0045;
      yaw -= (e.clientX - d.x) * sens;
      pitch = Math.max(-0.9, Math.min(0.6, pitch - (e.clientY - d.y) * sens));
      d.x = e.clientX;
      d.y = e.clientY;
      wake();
    });
    const endDrag = (e) => drags.delete(e.pointerId);
    on(canvas, 'pointerup', endDrag);
    on(canvas, 'pointercancel', endDrag);
    on(canvas, 'lostpointercapture', endDrag);

    // GPU の都合で WebGL が止まったとき（メモリ不足・ほかのアプリなど）は、画面に知らせて 2D にしてもらう
    on(canvas, 'webglcontextlost', (e) => {
      e.preventDefault();
      if (disposed) return;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      paused = true;
      if (opts.onLost) opts.onLost();
    });

    // 仮想スティック（タッチの端末。PC でもマウスで動かせる）
    const stick = document.createElement('div');
    stick.className = 'tour-stick';
    stick.setAttribute('aria-hidden', 'true');
    stick.innerHTML = '<div class="tour-stick-knob"></div>';
    container.appendChild(stick);
    const knob = stick.firstChild;
    let stickId = null;
    function stickMove(e) {
      const r = stick.getBoundingClientRect();
      const R = r.width / 2;
      if (!(R > 0)) return; // 非表示のときは何もしない
      let dx = e.clientX - (r.left + R);
      let dy = e.clientY - (r.top + R);
      const len = Math.hypot(dx, dy);
      if (len > R) {
        dx *= R / len;
        dy *= R / len;
      }
      joy.x = dx / R;
      joy.y = dy / R;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      wake();
    }
    function stickEnd(e) {
      if (e.pointerId !== stickId) return;
      stickId = null;
      joy.x = 0;
      joy.y = 0;
      knob.style.transform = '';
    }
    on(stick, 'pointerdown', (e) => {
      if (paused || stickId !== null) return;
      stickId = e.pointerId;
      try { stick.setPointerCapture(e.pointerId); } catch (err) { /* なし */ }
      stickMove(e);
      e.preventDefault();
    });
    on(stick, 'pointermove', (e) => { if (e.pointerId === stickId) stickMove(e); });
    on(stick, 'pointerup', stickEnd);
    on(stick, 'pointercancel', stickEnd);
    on(stick, 'lostpointercapture', stickEnd);
    function resetInput() {
      keys.clear();
      drags.clear();
      stickEnd({ pointerId: stickId });
    }
    on(window, 'blur', resetInput);
    on(window, 'orientationchange', () => {
      resetInput();
      resize();
    });

    // 画面の大きさ
    function resize() {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wake();
    }
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(resize);
      ro.observe(container);
    } else {
      on(window, 'resize', resize);
    }
    on(document, 'visibilitychange', () => {
      if (document.hidden) {
        resetInput();
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else resize();
    });

    // ---------- 毎フレームの処理 ----------
    function move(dt) {
      let fwd = 0;
      let side = 0;
      let turn = 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
      if (keys.has('KeyA')) side -= 1;
      if (keys.has('KeyD')) side += 1;
      if (keys.has('ArrowLeft') || keys.has('KeyQ')) turn += 1;
      if (keys.has('ArrowRight')) turn -= 1;
      fwd -= joy.y;
      side += joy.x;
      yaw += turn * 1.9 * dt;
      const mag = Math.hypot(fwd, side);
      if (mag < 0.08) return false;
      if (mag > 1) {
        fwd /= mag;
        side /= mag;
      }
      const speed = (keys.has('ShiftLeft') || keys.has('ShiftRight')) ? RUN : WALK;
      const sn = Math.sin(yaw);
      const cs = Math.cos(yaw);
      const dx = (-sn * fwd + cs * side) * speed * dt;
      const dz = (-cs * fwd - sn * side) * speed * dt;
      // 歩ける場所の外には出ない（壁に沿って滑る）
      if (canWalk(layout, pos.x + dx, pos.z + dz)) {
        pos.x += dx;
        pos.z += dz;
      } else if (canWalk(layout, pos.x + dx, pos.z)) {
        pos.x += dx;
      } else if (canWalk(layout, pos.x, pos.z + dz)) {
        pos.z += dz;
      }
      return true;
    }

    function nearest() {
      let best = null;
      let bd = NEAR;
      for (const id of markerIds) {
        const m = markers[id];
        const d = Math.hypot(m.p.x - pos.x, m.p.z - pos.z);
        if (d <= bd) {
          bd = d;
          best = id;
        }
      }
      return best;
    }

    function update(dt, now, relocate = false) {
      npcKit.update(dt);
      const x = pos.x, z = pos.z;
      const moving = !paused && move(dt);
      camera.position.set(pos.x, EYE, pos.z);
      updateWalkers(dt, now);
      camera.rotation.set(pitch, yaw, 0);
      placeGuide(pos.x - x, pos.z - z, dt, relocate);
      if (backdrop) backdrop.position.set(pos.x, 0, pos.z);
      for (const id of markerIds) {
        const m = markers[id];
        m.gem.rotation.y += dt * 1.2;
        if (!reduceMotion) m.gem.position.y = 2.35 + Math.sin(now / 500 + m.p.x) * 0.08;
      }
      const n = nearest();
      if (n !== near || !bubble.textContent) {
        const message = opts.guidance?.(n) || IJC.Shiba?.say?.(20) || 'いっしょに行こう！';
        bubble.textContent = IJC.Shiba?.speech?.(message) ?? message;
        near = n;
        if (opts.onNear) opts.onNear(near);
        if (near && !arrived.has(near)) {
          // 記録に失敗した地点は、離れて戻ったときに再試行する。
          if (!opts.onArrive || opts.onArrive(near) !== false) arrived.add(near);
        }
      }
      return moving;
    }

    function applyRatio(ratio) {
      pixelRatio = ratio;
      renderer.setPixelRatio(ratio);
      scene.fog.near = ratio <= 0.75 ? 14 : 22;
      scene.fog.far = fogFar();
      camera.far = fogFar() + 10;
      camera.updateProjectionMatrix();
      fitBackdrop();
      frameTimes.length = 0;
    }

    // 低速端末でも長く待たせず、手動の軽量表示は 0.75 に固定。
    function adapt(dt, now) {
      frameTimes.push(dt);
      if (frameTimes.length > 90) frameTimes.shift();
      if (lowPower || now - lastAdjust < 2000 || frameTimes.length < 40) return;
      lastAdjust = now;
      const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
      if (avg > 1 / 28 && pixelRatio > 0.625) {
        applyRatio(pixelRatio > 0.75 ? Math.max(0.75, pixelRatio - 0.25) : 0.625);
      }
    }

    function frame(now) {
      raf = 0;
      if (disposed || document.hidden) return;
      const elapsed = last ? (now - last) / 1000 : 0;
      const dt = Math.min(0.1, elapsed);
      last = now;
      update(dt, now);
      renderer.render(scene, camera);
      if (elapsed > 0) adapt(elapsed, now);
      if (!paused && !disposed && !raf) raf = requestAnimationFrame(frame);
    }

    function wake() {
      if (disposed || paused || raf || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    resize();
    update(0, 0, true);
    renderer.render(scene, camera);
    wake();

    const api = {
      /** パネルを開いている間は止める（描画もしない） */
      setPaused(v) {
        paused = !!v;
        resetInput();
        if (paused && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        if (!paused) wake();
      },

      /** 地点の手前へ移動する（操作が難しいときの近道） */
      goTo(id) {
        const m = markers[id];
        if (!m) return;
        const spawnDir = Math.atan2(layout.spawn.x - m.p.x, layout.spawn.z - m.p.z);
        // 地点から少し手前（歩ける場所の中）に立ち、地点のほうを向く
        let placed = false;
        for (const back of [1.4, 1.0, 0.6, 0]) {
          for (const a of [spawnDir, spawnDir + 0.6, spawnDir - 0.6, 0, Math.PI]) {
            const x = m.p.x + Math.sin(a) * back;
            const z = m.p.z + Math.cos(a) * back;
            if (canWalk(layout, x, z)) {
              pos.x = x;
              pos.z = z;
              yaw = Math.atan2(-(m.p.x - x), -(m.p.z - z));
              placed = true;
              break;
            }
          }
          if (placed) break;
        }
        pitch = -0.1;
        update(0, performance.now(), true);
        renderer.render(scene, camera);
        wake();
      },

      setStamped(id) {
        const m = markers[id];
        if (!m || m.stamped) return;
        m.stamped = true;
        m.gem.material = stampedMat;
        m.ring.material = ringDoneMat;
        renderer.render(scene, camera);
      },

      near: () => near,
      nearNPC: () => npcNear,

      /** 地点までの距離（m）と向き（turn：正面 0、右が正のラジアン）。目的地の案内に使う */
      guide(id) {
        const m = markers[id];
        if (!m) return null;
        const dx = m.p.x - pos.x;
        const dz = m.p.z - pos.z;
        let turn = Math.atan2(-Math.sin(yaw), -Math.cos(yaw)) - Math.atan2(dx, dz);
        turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        return { dist: Math.hypot(dx, dz), turn };
      },

      /** 地点に 3D の目印があるか */
      hasPoint: (id) => !!markers[id],

      /** 軽量表示：画素の密度を 0.75 倍にし、霧を近くして遠くを描かない */
      setLowPower(v) {
        lowPower = !!v;
        applyRatio(lowPower ? 0.75 : maxRatio());
        renderer.render(scene, camera);
      },

      /** 時間を進める（テスト用。requestAnimationFrame が動かない環境でも 1/60 秒ずつ計算する） */
      tick(seconds) {
        const n = Math.max(1, Math.round(seconds * 60));
        let now = performance.now();
        for (let i = 0; i < n && !disposed; i++) {
          now += 1000 / 60;
          update(1 / 60, now);
        }
        if (!disposed) renderer.render(scene, camera);
      },

      position: () => ({ x: pos.x, z: pos.z, yaw }),

      /** 計測用（描画回数・三角形の数など） */
      info() {
        const r = renderer.info.render;
        const avg = frameTimes.length ? frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length : 0;
        return {
          calls: r.calls, triangles: r.triangles,
          geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures,
          pixelRatio, quality: q, fps: avg ? Math.round(1 / avg) : 0,
          far: camera.far, backdrop: backdrop ? Math.round(backdrop.scale.x * 100) : 0
        };
      },

      dispose() {
        if (disposed) return;
        disposed = true;
        bubble.remove();
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        listeners.forEach(([t, type, fn, o]) => t.removeEventListener(type, fn, o));
        if (ro) ro.disconnect();
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.isInstancedMesh && o.dispose) o.dispose();
        });
        materials.forEach((m) => m.dispose());
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
        stick.remove();
        if (IJC.Tourism3D.active === api) IJC.Tourism3D.active = null;
      }
    };
    IJC.Tourism3D.active = api; // 計測・テスト用（表示中の 3D）
    return api;
  }

  /** js/fields/*.js が作り込んだ地図を登録する。読み込めなかったときは、上の LAYOUTS の地図のまま動く */
  function registerLayout(stageId, define) { LAYOUTS[stageId] = define({ COLORS, rng, makeKit }); }

  IJC.Tourism3D = { load, check, quality, create, walkable, canWalk, layoutFor, registerLayout, LAYOUTS, THREE_URL };
})();
