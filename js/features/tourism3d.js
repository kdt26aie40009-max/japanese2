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

  // 形の一覧は 4 m 四方の区画ごとに分けておき、その区画にかかる形だけを調べる（毎フレーム何度も呼ぶため）
  const CELL = 4;
  const indexes = new WeakMap();
  function indexOf(shapes) {
    let ix = indexes.get(shapes);
    if (ix && ix.n === shapes.length) return ix;
    ix = { n: shapes.length, cells: new Map(), rest: [] };
    shapes.forEach((sh) => {
      let b = sh.rect;
      if (!b && sh.seg) {
        const [ax, az, bx, bz] = sh.seg;
        b = [Math.min(ax, bx) - sh.r, Math.min(az, bz) - sh.r, Math.max(ax, bx) + sh.r, Math.max(az, bz) + sh.r];
      }
      if (!b) { ix.rest.push(sh); return; }
      for (let i = Math.floor(b[0] / CELL); i <= Math.floor(b[2] / CELL); i++) {
        for (let j = Math.floor(b[1] / CELL); j <= Math.floor(b[3] / CELL); j++) {
          const k = i * 65536 + j;
          const list = ix.cells.get(k);
          if (list) list.push(sh); else ix.cells.set(k, [sh]);
        }
      }
    });
    indexes.set(shapes, ix);
    return ix;
  }
  const NONE = [];
  function walkable(shapes, x, z) {
    if (shapes.length < 8) return shapes.some((sh) => inShape(sh, x, z));
    const ix = indexOf(shapes);
    const list = ix.cells.get(Math.floor(x / CELL) * 65536 + Math.floor(z / CELL));
    if (list) for (let i = 0; i < list.length; i++) if (inShape(list[i], x, z)) return true;
    return ix.rest.length > 0 && ix.rest.some((sh) => inShape(sh, x, z));
  }

  /**
   * ステージの中で歩けるか（歩ける場所の中で、建物などの上ではない）。
   * 地図に blocked(x, z) があれば、そのときだけ通れない場所（下りた踏切の遮断機など）も見る
   */
  function canWalk(layout, x, z) {
    return walkable(layout.walk, x, z) && !walkable(layout.solid || NONE, x, z) && !(layout.blocked && layout.blocked(x, z));
  }

  /** 地面の高さ（m）。地図に heightAt(x, z) がなければ 0（坂道・階段のある地図だけが持つ） */
  function groundAt(layout, x, z) {
    return layout.heightAt ? layout.heightAt(x, z) || 0 : 0;
  }

  // ---------- ステージ：伏見稲荷大社（ローポリの再現。実際の地図・寸法ではない） ----------

  /**
   * 立ち寄り地点の位置は data/tourism.js の checkpoints の順番に合わせる。
   * 奉納者の名前などの文字は鳥居に入れない（data/tourism.js の assets.avoid）。
   */
  const LAYOUTS = {
    'fushimi-inari': {
      spawn: { x: 0, z: 11, yaw: 0 },
      fogFar: 70,
      walk: [
        { rect: [-7, -2, 7, 14] },          // 入り口の広場
        { seg: [0, 0, 0, -16], r: 2.4 },     // 楼門から本殿への参道
        { rect: [0, -10, 7, -3] },           // 手水舎
        { rect: [-11, -22, 7, -13] },        // 本殿の前
        { seg: [-8, -20, -8, -62], r: 0.85 },  // 千本鳥居（1）
        { seg: [-8, -62, -20, -80], r: 0.85 }, // 千本鳥居（2）
        { seg: [-8, -62, -8, -62], r: 1.3 },   // 曲がり角
        { rect: [-27, -93, -13, -79] }       // 奥社奉拝所・授与所
      ],
      // 通り抜けられないもの（楼門の左右・水盤・賽銭箱・狐の像・社殿・灯籠・授与所・人）
      solid: [
        { rect: [-4.6, -1.6, -1.8, 1.6] }, { rect: [1.8, -1.6, 4.6, 1.6] },
        { rect: [3.3, -7.2, 5.9, -5.8] },
        { rect: [-1.2, -21.8, 1.2, -20.6] },
        { rect: [-3.1, 2.7, -2.1, 3.7] }, { rect: [2.1, 2.7, 3.1, 3.7] },
        { rect: [-3.7, -14, -2.7, -13] }, { rect: [2.7, -14, 3.7, -13] },
        { rect: [-24.6, -93, -15.4, -87.3] },
        { rect: [-21.9, -85.6, -21.3, -85] }, { rect: [-18.7, -85.6, -18.1, -85] },
        { rect: [-15.4, -93, -11, -88.2] },
        { rect: [1.4, 4.2, 2.2, 5] }
      ],
      points: {
        romon: { x: 0, z: 2.5 },
        temizuya: { x: 3.2, z: -4.6 },
        honden: { x: 0, z: -15.5 },
        'senbon-torii': { x: -8, z: -21.5 },
        okusha: { x: -20, z: -83.6 },
        juyosho: { x: -13.2, z: -86.6 }
      },
      field: { people: [
        { role: 'guide', x: 1.8, z: 4.6, ry: Math.PI * 0.85, top: 0x3c6e9f, bottom: 0x30343a },
        { role: 'guide', x: -5.9, z: -19.6, ry: Math.PI * 0.75, top: 0x3c6e9f, bottom: 0x30343a },
        { role: 'staff', x: -13.2, z: -89.1, ry: 0, top: COLORS.white, bottom: 0xb8322a },
        { role: 'visitor', x: -5.4, z: 14.5, ry: 0.4, top: 0xb5655a, bottom: 0x3a3a46 },
        { role: 'visitor', x: 1.9, z: -20.1, ry: Math.PI, top: 0x6a8caf, bottom: 0x30343a },
        { role: 'visitor', x: -24.6, z: -85.4, ry: Math.PI * 0.8, top: 0xe2b04a, bottom: 0x4a4440 },
        { role: 'visitor', x: -1.9, z: -7.2, ry: 2.6, top: 0x7a9a5a, bottom: 0x3a3a46 },
        { role: 'visitor', x: 5.4, z: 6.2, ry: -0.8, top: 0xc77d9a, bottom: 0x30343a },
        { role: 'visitor', x: -1.9, z: -20.1, ry: Math.PI, top: 0xd9d2c5, bottom: 0x4a4440 },
        { role: 'visitor', x: 5.5, z: -15.5, ry: 2.2, top: 0x5a6d8f, bottom: 0x3a3a46 },
        { role: 'visitor', x: -23.8, z: -81.2, ry: 2.6, top: 0x8f5e3b, bottom: 0x30343a }
      ] },
      build: buildFushimi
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
      // 雷門・宝蔵門の左右・案内の人・お水舎の水盤・常香炉・おみくじの台・本堂
      solid: [
        { rect: [-5, -1.5, -1.8, 1.5] }, { rect: [1.8, -1.5, 5, 1.5] },
        { rect: [2.4, 4.6, 3.2, 5.4] },
        { rect: [-6, -43.6, -1.8, -40.4] }, { rect: [1.8, -43.6, 6, -40.4] },
        { rect: [6.6, -53, 9.4, -51] },
        { rect: [-1.1, -58.1, 1.1, -55.9] },
        { rect: [-9.6, -53.6, -6.4, -52.4] },
        { rect: [-11, -90, 11, -74] }
      ],
      points: {
        kaminarimon: { x: 0, z: 3.2 },
        nakamise: { x: 0, z: -20 },
        omizuya: { x: 8, z: -49.2 },
        hondo: { x: 0, z: -71.5 },
        omikuji: { x: -8, z: -50.6 }
      },
      build: buildAsakusa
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
      ground: mat(COLORS.ground), path: mat(COLORS.path), water: mat(COLORS.water)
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

    return { M, dummy, ground, roof, roofs, boxes, person, put, trees, lanterns, gate };
  }

  // ---------- ステージ：伏見稲荷大社 ----------

  function buildFushimi(T, scene, ctx) {
    const { add, box, inst } = ctx;
    const K = makeKit(T, ctx);
    const { M, roof, person, dummy } = K;

    // 地面と参道の石畳
    K.ground(140, 150, -10, -40);

    // 楼門：朱色の二層の門（中央を通り抜けられる）
    box(9, 0.4, 4, 0, 0.2, 0, M.stone);
    [-3.2, 3.2].forEach((x) => {
      box(2.6, 3.4, 3, x, 2.1, 0, M.vermilion);
      box(2.0, 1.8, 3.05, x, 2.0, 0, M.white);
    });
    [-1.2, 1.2].forEach((x) => [-1.3, 1.3].forEach((z) => box(0.35, 3.6, 0.35, x, 2.2, z, M.vermilion)));
    box(9, 0.5, 3.6, 0, 4.15, 0, M.vermilion);
    box(7, 1.6, 2.8, 0, 5.2, 0, M.vermilion);
    box(5.8, 1.0, 2.85, 0, 5.2, 0, M.white);
    roof(11, 5, 1.3, 0, 4.4, 0);
    roof(8.6, 4.2, 1.6, 0, 6.0, 0);

    // 狐の像（神様のお使い）：楼門の前と本殿の前に一対ずつ
    function fox(x, z, facing) {
      const g = new T.Group();
      const ped = new T.Mesh(new T.BoxGeometry(0.9, 1.1, 0.9), M.stoneDark);
      ped.position.y = 0.55;
      const body = new T.Mesh(new T.CylinderGeometry(0.22, 0.32, 0.8, 6), M.stone);
      body.position.y = 1.5;
      const head = new T.Mesh(new T.IcosahedronGeometry(0.22, 0), M.stone);
      head.position.set(0, 2.05, 0.05);
      const snout = new T.Mesh(new T.ConeGeometry(0.1, 0.28, 5), M.stone);
      snout.rotation.x = Math.PI / 2;
      snout.position.set(0, 2.0, 0.28);
      g.add(ped, body, head, snout);
      [-0.11, 0.11].forEach((ex) => {
        const ear = new T.Mesh(new T.ConeGeometry(0.06, 0.2, 4), M.stone);
        ear.position.set(ex, 2.3, 0.02);
        g.add(ear);
      });
      const tail = new T.Mesh(new T.ConeGeometry(0.12, 0.7, 5), M.stone);
      tail.position.set(0, 1.7, -0.3);
      tail.rotation.x = -0.6;
      g.add(tail);
      g.position.set(x, 0, z);
      g.rotation.y = facing;
      add(g);
    }
    fox(-2.6, 3.2, Math.PI);
    fox(2.6, 3.2, Math.PI);
    fox(-3.2, -13.5, Math.PI);
    fox(3.2, -13.5, Math.PI);

    // 手水舎：4 本の柱と屋根、水の入った石の水盤
    [[2.2, -5], [5.8, -5], [2.2, -8], [5.8, -8]].forEach(([x, z]) => box(0.2, 2.4, 0.2, x, 1.2, z, M.wood));
    roof(5, 4, 1.1, 4, 2.4, -6.5);
    box(2.4, 0.8, 1.2, 4.6, 0.4, -6.5, M.stone);
    box(2.1, 0.05, 0.9, 4.6, 0.81, -6.5, M.water);

    // 本殿：基壇・朱色の柱と白い壁・大きな屋根
    box(13, 0.6, 7, 0, 0.3, -25, M.stone);
    box(11, 3.2, 5.6, 0, 2.2, -25, M.white);
    [-5.2, -2.6, 0, 2.6, 5.2].forEach((x) => box(0.35, 3.3, 0.35, x, 2.25, -22.1, M.vermilion));
    box(11.6, 0.45, 6.2, 0, 4.0, -25, M.vermilion);
    roof(15, 9.5, 3.2, 0, 4.2, -25.5);
    box(2.2, 1.2, 1, 0, 0.6, -21.2, M.wood); // 賽銭箱

    // 千本鳥居：鳥居を一定の間隔で並べる（柱・笠木・貫・島木を InstancedMesh で）
    const gates = [];
    const segs = [[-8, -21, -8, -62], [-8, -62.6, -20, -80]];
    segs.forEach(([ax, az, bx, bz]) => {
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.floor(len / 0.62);
      const yaw = Math.atan2(bx - ax, bz - az);
      for (let i = 0; i <= n; i++) gates.push({ x: ax + (bx - ax) * (i / n), z: az + (bz - az) * (i / n), yaw });
    });
    const W = 1.05; // 柱の位置（中心から）
    const pillars = inst(new T.CylinderGeometry(0.075, 0.085, 2.6, 6), M.vermilion, gates.length * 2);
    const bases = inst(new T.CylinderGeometry(0.095, 0.095, 0.35, 6), M.black, gates.length * 2);
    const kasagi = inst(new T.BoxGeometry(2.8, 0.13, 0.2), M.black, gates.length);
    const shimaki = inst(new T.BoxGeometry(2.6, 0.12, 0.16), M.vermilion, gates.length);
    const nuki = inst(new T.BoxGeometry(2.4, 0.09, 0.1), M.vermilion, gates.length);
    gates.forEach((g, i) => {
      const cs = Math.cos(g.yaw);
      const sn = Math.sin(g.yaw);
      [-W, W].forEach((o, k) => {
        // 進む向きに直角な方向へ柱をずらす
        dummy.position.set(g.x + o * cs, 1.3, g.z - o * sn);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        pillars.setMatrixAt(i * 2 + k, dummy.matrix);
        dummy.position.y = 0.175;
        dummy.updateMatrix();
        bases.setMatrixAt(i * 2 + k, dummy.matrix);
      });
      dummy.rotation.set(0, g.yaw, 0); // 横木（X 軸方向）を進む向きと直角にする
      [[kasagi, 2.68], [shimaki, 2.55], [nuki, 2.1]].forEach(([mesh, y]) => {
        dummy.position.set(g.x, y, g.z);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
    });

    // 奥社奉拝所：小さな社殿と、おもかる石の灯籠一対
    box(9, 0.4, 5, -20, 0.2, -89.5, M.stone);
    box(7, 2.6, 3.6, -20, 1.7, -89.5, M.white);
    [-23.2, -20, -16.8].forEach((x) => box(0.3, 2.7, 0.3, x, 1.75, -87.6, M.vermilion));
    roof(9.5, 6, 2.2, -20, 3.0, -89.6);
    [-21.6, -18.4].forEach((x) => {
      box(0.5, 1.2, 0.5, x, 0.6, -85.3, M.stoneDark);
      box(0.8, 0.2, 0.8, x, 1.3, -85.3, M.stone);
      const top = new T.Mesh(new T.IcosahedronGeometry(0.28, 0), M.stone);
      top.position.set(x, 1.62, -85.3);
      add(top);
    });

    // 授与所：受付の台と小さな屋根（位置は例。data/tourism.js の注記どおり）
    box(4, 2.4, 2.4, -13.2, 1.2, -90, M.white);
    box(4.2, 0.9, 0.6, -13.2, 0.45, -88.6, M.wood);
    roof(5, 3.4, 1, -13.2, 2.4, -89.8);

    person(1.8, 4.6, 0x3c6e9f, 0x30343a, Math.PI * 0.85);    // 楼門の前のガイドさん
    person(-13.2, -89.4, COLORS.white, 0xb8322a, 0);         // 授与所の人

    // 木（杉のような円すい）：歩ける場所・建物・鳥居の道のすぐ外側（2.2m 以内）には置かない
    K.trees({
      seed: 711, count: 220, area: [-60, -110, 45, 18], kind: 'cedar',
      avoid: [{ rect: [-8, -30, 8, -20] }, { rect: [-5, -3, 5, 3] }, { seg: [-8, -20, -8, -62], r: 2.2 }, { seg: [-8, -62, -20, -80], r: 2.2 }]
    });

    const lanternSpots = [];
    for (let z = -2; z >= -14; z -= 4) lanternSpots.push([-2.9, z], [2.9, z]);
    K.lanterns(lanternSpots);
  }

  // ---------- ステージ：浅草（浅草寺） ----------
  // 学習用の簡単な形で、実際の配置・大きさではない。大提灯に書かれた文字・寄進者の名前は再現しない（assets.avoid）。

  function buildAsakusa(T, scene, ctx) {
    const { box, mat, inst, add } = ctx;
    const K = makeKit(T, ctx);
    const { M, roof, person } = K;
    const red = mat(0xc8372d);
    K.ground(120, 150, 0, -40);

    // 雷門：朱色の門と、文字のない大きな赤い提灯
    K.gate({ z: 0, w: 10, d: 3, h: 3.9, side: red, roof: M.roof });
    const lantern = new T.Mesh(new T.CylinderGeometry(1.05, 1.05, 2.0, 12), mat(0xb3261e));
    lantern.position.set(0, 3.15, 0);
    add(lantern);
    const bands = inst(new T.CylinderGeometry(1.08, 1.08, 0.16, 12), M.black, 2);
    K.put(bands, 0, 0, 2.2, 0);
    K.put(bands, 1, 0, 4.1, 0);

    // 仲見世：両側に小さな店（店の体・ひさし・瓦）と、つり下げた提灯
    const shops = [];
    for (let z = -4; z >= -38; z -= 4.25) shops.push(z);
    const body = [];
    const awn = [];
    const tile = [];
    const lamps = [];
    shops.forEach((z) => [-1, 1].forEach((k) => {
      body.push([3.6, 3, 4, k * 5, 1.5, z]);
      awn.push([1.2, 0.15, 3.8, k * 3.55, 2.5, z]);
      tile.push([4.2, 0.6, 4.2, k * 5.1, 3.3, z]);
      lamps.push([0.35, 0.5, 0.35, k * 3.2, 2.9, z + 1.4]);
    }));
    K.boxes(body, mat(0xf1e6d0));
    const awning = K.boxes(awn, mat(0xffffff));
    const awnColors = [0xc8372d, 0x2f5d8a, 0x3f7d4f, 0xb5832a];
    const c = new T.Color();
    awn.forEach((a, i) => awning.setColorAt(i, c.setHex(awnColors[i % awnColors.length])));
    K.boxes(tile, M.roof);
    K.boxes(lamps, red);
    person(4.0, -20.5, 0x3f6d8e, 0x30343a, -Math.PI / 2); // 店の人（店の中）
    person(2.8, 5, 0x3c6e9f, 0x30343a, Math.PI * 0.85);   // 雷門の前の案内の人

    // 宝蔵門：二層の門
    K.gate({ z: -42, w: 12, d: 3.2, h: 4.4, side: red, upper: red, roof: M.roof });

    // お水舎：柱と屋根、水盤
    K.boxes([[0.22, 2.6, 0.22, 6.2, 1.3, -50.4], [0.22, 2.6, 0.22, 9.8, 1.3, -50.4], [0.22, 2.6, 0.22, 6.2, 1.3, -53.6], [0.22, 2.6, 0.22, 9.8, 1.3, -53.6]], M.wood);
    roof(5.2, 4.4, 1.2, 8, 2.6, -52);
    box(2.8, 0.8, 2, 8, 0.4, -52, M.stone);
    box(2.5, 0.05, 1.7, 8, 0.81, -52, M.water);

    // 常香炉（線香の煙を浴びる大きな香炉）
    box(2, 1.2, 2, 0, 0.6, -57, M.stoneDark);
    roof(2.6, 2.6, 0.9, 0, 1.6, -57, M.stoneDark);

    // おみくじの台と、結ぶ場所
    box(3, 1.4, 1.1, -8, 0.7, -53, M.wood);
    box(3, 0.15, 0.15, -12, 1.5, -53, M.wood);

    // 本堂：基壇・朱色の柱・大きな屋根
    box(22, 1.2, 15, 0, 0.6, -82, M.stone);
    box(18, 6, 10, 0, 4.2, -82, red);
    K.boxes([-8, -5.3, -2.7, 0, 2.7, 5.3, 8].map((x) => [0.45, 6, 0.45, x, 4.2, -75.8]), red);
    box(8, 0.6, 1.6, 0, 0.3, -74.8, M.stone);
    roof(26, 17, 7.5, 0, 7.2, -82);

    // 五重塔（境内の外の目印）：体と屋根をまとめて描く
    const pagoda = [];
    const pRoofs = [];
    for (let i = 0; i < 5; i++) {
      const w = 3.8 - i * 0.35;
      const y = 1 + i * 3.1;
      pagoda.push([w, 2.2, w, -21, y + 1.1, -60]);
      pRoofs.push([w + 2.6, w + 2.6, 0.9, -21, y + 2.2, -60]);
    }
    box(5, 1, 5, -21, 0.5, -60, M.stone);
    K.boxes(pagoda, red);
    K.roofs(pRoofs, M.roof);
    const spire = new T.Mesh(new T.CylinderGeometry(0.08, 0.12, 4, 6), mat(0xb5832a));
    spire.position.set(-21, 19.4, -60);
    add(spire);

    // 木（丸い木）
    K.trees({
      seed: 628, count: 130, area: [-45, -110, 45, 25], kind: 'round', leaf: M.leaf2,
      avoid: [{ rect: [-9, -45, 9, 2] }, { rect: [-15, -96, 15, -72] }, { rect: [-25, -64, -17, -56] }, { rect: [-15, -75, 15, -43] }, { rect: [-9, 3, 9, 17] }]
    });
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

    const renderer = new T.WebGLRenderer({ antialias: q !== 'low' && (window.devicePixelRatio || 1) < 2, powerPreference: 'default' });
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
    const fogFar = () => (lowPower ? Math.min(40, layout.fogFar) : layout.fogFar);
    scene.fog = new T.Fog(sky, lowPower ? 14 : layout.fogNear || 22, fogFar());
    scene.add(new T.HemisphereLight(0xeef6ff, 0x6b5a3a, 1.6));
    const sun = new T.DirectionalLight(0xfff4e0, 1.6);
    sun.position.set(20, 30, 10);
    scene.add(sun);

    const camera = new T.PerspectiveCamera(68, 1, 0.1, fogFar() + 10);
    camera.rotation.order = 'YXZ';

    const disposables = [];
    const materials = new Map();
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
      /** 自分で作った材質を渡すと、画面を離れるときに片付ける */
      own(m) { materials.set(m, m); return m; },
      add(obj) {
        scene.add(obj);
        return obj;
      },
      box(w, h, d, x, y, z, material) {
        const m = new T.Mesh(new T.BoxGeometry(w, h, d), material);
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
    if (IJC.SkyKit) scene.userData.sky = 'common';   // 共通の空と葉を使う印（地点の側で二重に作らない）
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
    let shibaY = null;   // 段差でもなめらかに上り下りする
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
      const floor = groundAt(layout, p.x, p.z);
      shibaY = relocate || shibaY === null ? floor : shibaY + (floor - shibaY) * Math.min(1, dt * 12);
      p.y = shibaY + 0.5 + Math.abs(step) * (0.055 + 0.03 * trot);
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

    // 話せる人：街の人・店の人（field-model.js の crowd）が scene.userData.talkers に入れた関数で、近くの人を探す。
    // 関数は (pos, yaw, 今の相手) → { kind: 'person' | 'shop', d, actor } か null。相手になった人は立ち止まってこちらを向く
    let npcNear = null;
    let talking = null;
    function updateTalk() {
      const list = scene.userData.talkers;
      if (!list) return;
      let best = null;
      for (let i = 0; i < list.length; i++) {
        const c = list[i](pos, yaw, talking);
        if (c && (!best || c.d < best.d)) best = c;
      }
      const actor = best ? best.actor : null;
      if (actor !== talking) {
        if (talking) talking.talk = false;
        talking = actor;
        if (talking) talking.talk = true;
      }
      const kind = best ? best.kind : null;
      if (kind !== npcNear) { npcNear = kind; opts.onNpcNear?.(npcNear); }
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

    // 第 8 期：空・光・影・水面（js/fields/sky-kit.js）。読み込めないときは今までの 1 色の空
    const skyKit = IJC.SkyKit && IJC.SkyKit.attach({ T, scene, camera, renderer, stageId: opts.stageId, quality: q, backdrop, lowPower, reduceMotion, materials });
    if (skyKit && opts.sky) skyKit.setMode(opts.sky);
    function paintFrame() {
      if (skyKit) skyKit.before();
      renderer.render(scene, camera);
    }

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
      const gy = groundAt(layout, p.x, p.z);
      const gem = new T.Mesh(markerGeo, cp.stamped ? stampedMat : markerMat);
      gem.position.set(p.x, gy + 2.35, p.z);
      const ring = new T.Mesh(ringGeo, cp.stamped ? ringDoneMat : ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(p.x, gy + 0.03, p.z);
      const label = labelSprite(T, cp.label, disposables);
      label.position.set(p.x, gy + 3.05, p.z);
      scene.add(gem, ring, label);
      markers[cp.id] = { gem, ring, p, gy, stamped: !!cp.stamped };
    });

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
    let eyeY = null;
    let dash = false;          // タッチの「ダッシュ」ボタン
    if (opts.people) setPeopleLevel(opts.people);
    const arrived = new Set();
    const frameTimes = [];
    let lastAdjust = 0;
    const listeners = [];

    function on(target, type, fn, o) {
      target.addEventListener(type, fn, o);
      listeners.push([target, type, fn, o]);
    }

    // W A S D：移動、矢印キー：視点（左右で向きを変え、上下で見上げる・見下ろす）、Space：ダッシュ（押している間）、Shift：地図の開閉。Esc は画面側（js/screens/tour.js）が 3D を終わる
    const MOVE_KEYS = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyQ'];
    let shiftTap = false;      // Shift だけを押して離したときに地図を開閉する（Shift+Tab などでは開かない）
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
      if (e.key === 'Shift' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        if (!e.repeat) shiftTap = true;
        return;
      }
      if (e.code === 'Space' && onControl) return;
      if (!MOVE_KEYS.includes(e.code)) shiftTap = false;
      else {
        keys.add(e.code);
        if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
        wake();
      }
    });
    on(document, 'keyup', (e) => {
      keys.delete(e.code);
      if (e.key !== 'Shift' && e.code !== 'ShiftLeft' && e.code !== 'ShiftRight') return;
      if (shiftTap && !paused) toggleMap();
      shiftTap = false;
    });
    on(document, 'pointerdown', () => { shiftTap = false; });
    on(window, 'blur', () => { keys.clear(); shiftTap = false; });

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
      if (paused) return;
      stickId = e.pointerId;
      try { stick.setPointerCapture(e.pointerId); } catch (err) { /* なし */ }
      stickMove(e);
      e.preventDefault();
    });
    on(stick, 'pointermove', (e) => { if (e.pointerId === stickId) stickMove(e); });
    on(stick, 'pointerup', stickEnd);
    on(stick, 'pointercancel', stickEnd);


    // ---------- 地図（Shift・地図ボタン）と目的地への道案内 ----------
    // 歩ける所（walk）・通れない所（solid）・layout.map の道路・巡礼の道すじ・目的地と、立ち寄り地点・自分・次の目的地を描く。
    // 地図の地点を押すと、そこを目的地にする（opts.onPick）。案内の矢印は歩ける所を通る道（A*）の先を指す
    const labels = {};
    (opts.checkpoints || []).forEach((c) => { labels[c.id] = c.label; });
    const extra = layout.map || {};
    const mapBox = document.createElement('div');
    mapBox.className = 'tour-map';
    mapBox.hidden = true;
    mapBox.tabIndex = -1;
    mapBox.setAttribute('role', 'dialog');
    mapBox.setAttribute('aria-label', (opts.mapText && opts.mapText.title) || 'Map');
    mapBox.innerHTML = '<canvas class="tour-map-canvas"></canvas><div class="tour-map-bar"><span class="tour-map-hint"></span>' +
      '<button type="button" class="btn btn-secondary btn-small tour-map-close"></button></div><div class="tour-map-warps" role="group"></div>';
    container.appendChild(mapBox);
    const mapCanvas = mapBox.querySelector('canvas');
    mapBox.querySelector('.tour-map-hint').textContent = (opts.mapText && opts.mapText.hint) || '';
    mapBox.querySelector('.tour-map-close').textContent = '✕ ' + ((opts.mapText && opts.mapText.close) || 'Close');
    // 第 7 期：着いたことのある地点（スタンプのある地点）への無料のワープ。まだの地点は番号だけを見せて押せない
    const warpBox = mapBox.querySelector('.tour-map-warps');
    warpBox.setAttribute('aria-label', (opts.mapText && opts.mapText.warp) || 'Warp');
    function drawWarps() {
      warpBox.replaceChildren(...Object.keys(markers).map((id, k) => {
        const b = document.createElement('button');
        const on2 = markers[id].stamped;
        b.type = 'button';
        b.className = 'tour-map-warp';
        b.dataset.warp = id;
        b.disabled = !on2;
        b.textContent = (on2 ? '✨ ' : (k + 1) + '. ') + (labels[id] || id);
        if (on2) b.title = ((opts.mapText && opts.mapText.warp) || 'Warp') + '：' + (labels[id] || id);
        b.addEventListener('click', () => warp(id));
        return b;
      }));
    }
    function warp(id) {
      if (disposed || paused || !markers[id] || !markers[id].stamped) return false;
      openMap(false);
      api.goTo(id);
      if (opts.onWarp) opts.onWarp(id);
      return true;
    }
    let mapTimer = 0;
    let mapView = null;   // { s, ox, oz, w, h }：地図の画素と m の対応
    let target = null;    // 道案内の目的地（地点の id）
    const bounds = (() => {
      let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
      const add = (sh) => {
        if (sh.rect) { x0 = Math.min(x0, sh.rect[0]); z0 = Math.min(z0, sh.rect[1]); x1 = Math.max(x1, sh.rect[2]); z1 = Math.max(z1, sh.rect[3]); }
        else if (sh.seg) {
          const r = sh.r || 0;
          x0 = Math.min(x0, sh.seg[0] - r, sh.seg[2] - r); x1 = Math.max(x1, sh.seg[0] + r, sh.seg[2] + r);
          z0 = Math.min(z0, sh.seg[1] - r, sh.seg[3] - r); z1 = Math.max(z1, sh.seg[1] + r, sh.seg[3] + r);
        }
      };
      (layout.walk || []).forEach(add);
      if (!isFinite(x0)) return [-20, -20, 20, 20];
      return [x0 - 3, z0 - 3, x1 + 3, z1 + 3];
    })();

    // 道案内の格子（最初に使うときに作る）。1 マスは 0.6〜数 m（全体で 16 万マスまで）
    let grid = null;
    function makeGrid() {
      const [x0, z0, x1, z1] = bounds;
      const cs = Math.max(0.6, Math.sqrt(((x1 - x0) * (z1 - z0)) / 160000));
      const nx = Math.ceil((x1 - x0) / cs), nz = Math.ceil((z1 - z0) / cs);
      const ok = new Uint8Array(nx * nz);
      const shapes = layout.walk || [], sol = layout.solid || [];
      const paths = shapes.filter((sh) => !sh.lawn), lawns = paths.length < shapes.length;   // 芝生（値 3）は 3 倍遠いとみなし、道を優先して案内する
      for (let j = 0; j < nz; j++) {
        for (let i = 0; i < nx; i++) {
          const x = x0 + (i + 0.5) * cs, z = z0 + (j + 0.5) * cs;
          ok[j * nx + i] = !walkable(sol, x, z) && walkable(shapes, x, z) ? (lawns && !walkable(paths, x, z) ? 3 : 1) : 0;
        }
      }
      return { x0, z0, cs, nx, nz, ok };
    }
    function cellOf(g, x, z) {
      let i = Math.floor((x - g.x0) / g.cs), j = Math.floor((z - g.z0) / g.cs);
      if (i < 0 || j < 0 || i >= g.nx || j >= g.nz) return -1;
      if (g.ok[j * g.nx + i]) return j * g.nx + i;
      // 近くの歩けるマス（地点が台の上などにあるとき）
      for (let r = 1; r <= 4; r++) {
        for (let dj = -r; dj <= r; dj++) {
          for (let di = -r; di <= r; di++) {
            const a = i + di, b = j + dj;
            if (a >= 0 && b >= 0 && a < g.nx && b < g.nz && g.ok[b * g.nx + a]) return b * g.nx + a;
          }
        }
      }
      return -1;
    }
    /**
     * 目的地までの道のり（全部のマス）を、目的地ごとに 1 回だけ計算する（縦横 5・斜め 7 の重み。値は小さい順の箱で処理）。
     * 歩いている間は、今いるマスから値の小さい方へたどるだけなので、動くたびに探し直さない
     */
    const DI = [1, -1, 0, 0, 1, 1, -1, -1], DJ = [0, 0, 1, -1, 1, -1, 1, -1];
    const fields = new Map();
    function fieldTo(tx, tz) {
      const key = tx + ',' + tz;
      if (fields.has(key)) return fields.get(key);
      if (!grid) grid = makeGrid();
      const g = grid;
      const t0 = cellOf(g, tx, tz);
      let dist = null;
      if (t0 >= 0) {
        dist = new Int32Array(g.nx * g.nz).fill(1e9);
        const rings = Array.from({ length: 32 }, () => []);
        dist[t0] = 0;
        rings[0].push(t0);
        let left = 1;
        for (let d = 0; left > 0; d++) {
          const ring = rings[d & 31];
          for (let q2 = 0; q2 < ring.length; q2++) {
            const c = ring[q2];
            left--;
            if (dist[c] !== d) continue;
            const ci = c % g.nx, cj = (c / g.nx) | 0;
            for (let n = 0; n < 8; n++) {
              const a = ci + DI[n], b = cj + DJ[n];
              if (a < 0 || b < 0 || a >= g.nx || b >= g.nz) continue;
              const k = b * g.nx + a;
              if (!g.ok[k]) continue;
              if (n > 3 && (!g.ok[cj * g.nx + a] || !g.ok[b * g.nx + ci])) continue;   // 角をすり抜けない
              const nd = d + (n > 3 ? 7 : 5) * Math.max(g.ok[k], g.ok[c]);
              if (nd < dist[k]) { dist[k] = nd; rings[nd & 31].push(k); left++; }
            }
          }
          ring.length = 0;
        }
      }
      fields.set(key, dist);
      return dist;
    }
    /** 自分から (tx, tz) までの道（[[x, z], ...]、近い順）。見つからなければ null */
    function findPath(tx, tz) {
      const dist = fieldTo(tx, tz);
      const g = grid;
      const s0 = dist ? cellOf(g, pos.x, pos.z) : -1;
      if (s0 < 0 || dist[s0] >= 1e9) return null;
      const out = [];
      for (let c = s0; ;) {
        out.push([g.x0 + ((c % g.nx) + 0.5) * g.cs, g.z0 + (((c / g.nx) | 0) + 0.5) * g.cs]);
        if (dist[c] === 0) break;
        const ci = c % g.nx, cj = (c / g.nx) | 0;
        let next = -1;
        for (let n = 0; n < 8; n++) {
          const a = ci + DI[n], b = cj + DJ[n];
          if (a < 0 || b < 0 || a >= g.nx || b >= g.nz) continue;
          const k = b * g.nx + a;
          if (n > 3 && (!g.ok[cj * g.nx + a] || !g.ok[b * g.nx + ci])) continue;
          if (g.ok[k] && dist[k] === dist[c] - (n > 3 ? 7 : 5) * Math.max(g.ok[k], g.ok[c])) { next = k; break; }
        }
        if (next < 0) return null;
        c = next;
      }
      out[out.length - 1] = [tx, tz];
      // まっすぐ見通せる点は省く（歩ける所の中で）
      const simple = [[pos.x, pos.z]];
      const clear = (a, b) => {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const k = Math.max(1, Math.ceil(L / (g.cs * 0.5)));
        const at = (p) => g.ok[Math.floor((p[1] - g.z0) / g.cs) * g.nx + Math.floor((p[0] - g.x0) / g.cs)], most = Math.max(at(a) || 1, at(b) || 1);
        for (let q2 = 1; q2 < k; q2++) {
          const x = a[0] + ((b[0] - a[0]) * q2) / k, z = a[1] + ((b[1] - a[1]) * q2) / k;
          const i = Math.floor((x - g.x0) / g.cs), j = Math.floor((z - g.z0) / g.cs);
          if (i < 0 || j < 0 || i >= g.nx || j >= g.nz || !g.ok[j * g.nx + i] || g.ok[j * g.nx + i] > most) return false;
        }
        return true;
      };
      for (let k = 1; k < out.length; k++) {
        const from = simple[simple.length - 1];
        // 長い直線を何度も調べ直さないよう、60 m ごとに区切る
        if (k === out.length - 1 || Math.hypot(out[k][0] - from[0], out[k][1] - from[1]) > 60 || !clear(from, out[k + 1])) simple.push(out[k]);
      }
      return simple;
    }
    let path = null, pathFor = null, pathAt = { x: Infinity, z: Infinity, t: 0 };
    function pathTo(id) {
      const m = markers[id];
      if (!m) return null;
      const now = performance.now();
      if (pathFor !== id || Math.hypot(pos.x - pathAt.x, pos.z - pathAt.z) > 1.5 || now - pathAt.t > 3000) {
        path = findPath(m.p.x, m.p.z);
        pathFor = id;
        pathAt = { x: pos.x, z: pos.z, t: now };
      }
      return path;
    }

    let mapBase = null;   // 動かない部分（道・建物）の絵。大きさが変わったときだけ描き直す
    function drawMap() {
      const box = mapCanvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = Math.max(50, Math.round(box.width * dpr)), H = Math.max(50, Math.round(box.height * dpr));
      if (mapCanvas.width !== W || mapCanvas.height !== H) { mapCanvas.width = W; mapCanvas.height = H; }
      const screen = mapCanvas.getContext('2d');
      let c = screen;
      const [x0, z0, x1, z1] = bounds;
      const sc = Math.min(W / (x1 - x0), H / (z1 - z0));
      const ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oz = (H - (z1 - z0) * sc) / 2 - z0 * sc;
      mapView = { sc, ox, oz, dpr };
      const X = (x) => ox + x * sc, Z = (z) => oz + z * sc;
      const fresh = !mapBase || mapBase.width !== W || mapBase.height !== H;
      if (fresh) {
        mapBase = document.createElement('canvas');
        mapBase.width = W; mapBase.height = H;
        c = mapBase.getContext('2d');
      }
      c.fillStyle = 'rgba(28,36,30,0.88)';
      if (fresh) c.fillRect(0, 0, W, H);
      const shape = (sh, fill) => {
        c.fillStyle = fill;
        c.strokeStyle = fill;
        if (sh.rect) c.fillRect(X(sh.rect[0]), Z(sh.rect[1]), (sh.rect[2] - sh.rect[0]) * sc, (sh.rect[3] - sh.rect[1]) * sc);
        else if (sh.seg) {
          c.lineWidth = Math.max(1, (sh.r || 1) * 2 * sc);
          c.lineCap = 'round';
          c.beginPath(); c.moveTo(X(sh.seg[0]), Z(sh.seg[1])); c.lineTo(X(sh.seg[2]), Z(sh.seg[3])); c.stroke();
        }
      };
      if (fresh) {
        (extra.roads || []).forEach((sh) => shape(sh, '#5d6066'));
        (layout.walk || []).forEach((sh) => { if (sh.lawn) shape(sh, '#a9c48a'); });      // 芝生は緑、道は明るい色
        (layout.walk || []).forEach((sh) => { if (!sh.lawn) shape(sh, '#e9e1cc'); });
        (layout.solid || []).forEach((sh) => shape(sh, '#8b7b66'));
      }
      c = screen;
      c.clearRect(0, 0, W, H);
      c.drawImage(mapBase, 0, 0);
      const line = (pts, color, w, dash) => {
        if (!pts || pts.length < 2) return;
        c.strokeStyle = color; c.lineWidth = w * dpr; c.lineJoin = 'round'; c.lineCap = 'round';
        c.setLineDash(dash ? dash.map((v) => v * dpr) : []);
        c.beginPath();
        pts.forEach((p2, k) => (k ? c.lineTo(X(p2[0]), Z(p2[1])) : c.moveTo(X(p2[0]), Z(p2[1]))));
        c.stroke();
        c.setLineDash([]);
      };
      line(extra.route, '#7a5cc8', 3, [6, 5]);
      (extra.dest || []).forEach((d) => {
        c.fillStyle = '#7a5cc8';
        c.beginPath(); c.arc(X(d.x), Z(d.z), 4 * dpr, 0, Math.PI * 2); c.fill();
      });
      const goal = target && markers[target] ? target : null;
      if (goal) line(pathTo(goal), '#ff7a1a', 4, null);
      const font = Math.round(12 * dpr);
      c.font = `bold ${font}px system-ui, sans-serif`;
      c.textBaseline = 'middle';
      // 名前は右・左・上・下の順に、ほかの名前や印と重ならない所へ置く
      const used = Object.values(markers).map((m) => [X(m.p.x) - 9 * dpr, Z(m.p.z) - 9 * dpr, X(m.p.x) + 9 * dpr, Z(m.p.z) + 9 * dpr]);
      Object.keys(markers).forEach((id, k) => {
        const m = markers[id];
        const x = X(m.p.x), z = Z(m.p.z), r = (id === goal ? 11 : 9) * dpr;
        c.fillStyle = m.stamped ? '#2e9d5b' : id === goal ? '#ff7a1a' : '#c0392b';
        c.beginPath(); c.arc(x, z, r, 0, Math.PI * 2); c.fill();
        c.lineWidth = 2 * dpr; c.strokeStyle = '#fff'; c.stroke();
        c.fillStyle = '#fff'; c.textAlign = 'center';
        c.fillText(m.stamped ? '✓' : String(k + 1), x, z + 0.5);
        const label = labels[id];
        if (label) {
          c.textAlign = 'left';
          const tw = c.measureText(label).width;
          const gap = r + 4 * dpr, hh = font * 0.6;
          const spots = [[x + gap, z], [x - gap - tw, z], [x - tw / 2, z - gap - hh], [x - tw / 2, z + gap + hh], [x + gap, z + 2 * hh], [x - gap - tw, z + 2 * hh]]
            .map(([a2, b2]) => [Math.max(4, Math.min(W - tw - 4, a2)), Math.max(hh, Math.min(H - hh, b2))]);
          const free = spots.find(([a2, b2]) => !used.some((u, n) => n !== k && a2 < u[2] && a2 + tw > u[0] && b2 - hh < u[3] && b2 + hh > u[1]));
          const [lx, lz] = free || spots[0];
          used.push([lx, lz - hh, lx + tw, lz + hh]);
          c.lineWidth = 3 * dpr; c.strokeStyle = 'rgba(0,0,0,0.75)'; c.strokeText(label, lx, lz);
          c.fillStyle = '#fff'; c.fillText(label, lx, lz);
        }
      });
      // 自分（向きの三角）
      const px = X(pos.x), pz = Z(pos.z), a = -yaw;
      c.save();
      c.translate(px, pz); c.rotate(a);
      c.fillStyle = '#1e88e5'; c.strokeStyle = '#fff'; c.lineWidth = 2 * dpr;
      c.beginPath(); c.moveTo(0, -12 * dpr); c.lineTo(8 * dpr, 8 * dpr); c.lineTo(0, 4 * dpr); c.lineTo(-8 * dpr, 8 * dpr); c.closePath();
      c.fill(); c.stroke();
      c.restore();
      // 北
      c.fillStyle = '#fff'; c.textAlign = 'center';
      c.fillText('N ▲', W - 24 * dpr, 16 * dpr);
    }
    function openMap(v) {
      const show = v === undefined ? mapBox.hidden : !!v;
      if (show === !mapBox.hidden) return;
      mapBox.hidden = !show;
      clearInterval(mapTimer);
      mapTimer = 0;
      if (show) {
        drawWarps();
        drawMap();
        mapTimer = setInterval(() => { if (!disposed && !mapBox.hidden) drawMap(); }, 250);
        mapBox.focus({ preventScroll: true });   // ボタンに合わせない（Space はダッシュのまま）
      } else {
        canvas.focus({ preventScroll: true });
      }
      if (opts.onMap) opts.onMap(show);
    }
    function toggleMap() { openMap(); }
    mapBox.querySelector('.tour-map-close').addEventListener('click', () => openMap(false));
    on(mapCanvas, 'pointerup', (e) => {
      if (!mapView) return;
      const r = mapCanvas.getBoundingClientRect();
      const mx = (e.clientX - r.left) * mapView.dpr, mz = (e.clientY - r.top) * mapView.dpr;
      let best = null, bd = 26 * mapView.dpr;
      Object.keys(markers).forEach((id) => {
        const m = markers[id];
        const d = Math.hypot(mapView.ox + m.p.x * mapView.sc - mx, mapView.oz + m.p.z * mapView.sc - mz);
        if (d < bd) { bd = d; best = id; }
      });
      if (best && markers[best].stamped) warp(best);
      else if (best) {
        target = best;
        if (opts.onPick) opts.onPick(best);
        drawMap();
      }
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
      if (!document.hidden) wake();
    });

    // ---------- 毎フレームの処理 ----------
    function move(dt) {
      let fwd = 0;
      let side = 0;
      let turn = 0;
      let tilt = 0;
      if (keys.has('KeyW')) fwd += 1;
      if (keys.has('KeyS')) fwd -= 1;
      if (keys.has('KeyA')) side -= 1;
      if (keys.has('KeyD')) side += 1;
      if (keys.has('ArrowLeft') || keys.has('KeyQ')) turn += 1;
      if (keys.has('ArrowRight')) turn -= 1;
      if (keys.has('ArrowUp')) tilt += 1;
      if (keys.has('ArrowDown')) tilt -= 1;
      fwd -= joy.y;
      side += joy.x;
      yaw += turn * 1.9 * dt;
      if (tilt) pitch = Math.max(-0.9, Math.min(0.6, pitch + tilt * 1.1 * dt));
      const mag = Math.hypot(fwd, side);
      if (mag < 0.08) return false;
      if (mag > 1) {
        fwd /= mag;
        side /= mag;
      }
      let speed = (keys.has('Space') || dash) ? RUN : WALK;
      const sn = Math.sin(yaw);
      const cs = Math.cos(yaw);
      // 坂・階段：上り下りの急な所は少しゆっくり（高さの変わり方から。段差で目の高さが跳ねないよう下でなめらかにする）
      const probe = 0.35;
      const gx = pos.x + (-sn * fwd + cs * side) * probe, gz = pos.z + (-cs * fwd - sn * side) * probe;
      const rise = Math.abs(groundAt(layout, gx, gz) - groundAt(layout, pos.x, pos.z)) / probe;
      if (rise > 0.15) speed *= Math.max(0.6, 1 - (rise - 0.15) * 0.6);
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
      Object.keys(markers).forEach((id) => {
        const m = markers[id];
        const d = Math.hypot(m.p.x - pos.x, m.p.z - pos.z);
        if (d <= bd) {
          bd = d;
          best = id;
        }
      });
      return best;
    }

    function update(dt, now, relocate = false) {
      const x = pos.x, z = pos.z;
      const moving = !paused && move(dt);
      // 目の高さ：段差・階段で跳ねないよう、地面の高さへなめらかに近づける（上りは速め、下りはやや遅め）
      const eyeWant = EYE + groundAt(layout, pos.x, pos.z);
      if (relocate || eyeY === null || Math.abs(eyeWant - eyeY) > 3) eyeY = eyeWant;
      else eyeY += (eyeWant - eyeY) * Math.min(1, dt * (eyeWant > eyeY ? 14 : 9));
      camera.position.set(pos.x, eyeY, pos.z);
      // 動く物（電車など）。止めている間（パネルを開いている間）は進めない
      if (layout.update && !paused) layout.update(dt, now, pos);
      // 第 5 期：ステージの部品の毎フレームの動き（field-model.js の traffic など。scene.userData.updates に足す）
      const ups = scene.userData.updates;
      if (ups && !paused) for (let i = 0; i < ups.length; i++) ups[i](dt, now, pos);
      updateTalk();
      camera.rotation.set(pitch, yaw, 0);
      placeGuide(pos.x - x, pos.z - z, dt, relocate);
      if (backdrop) backdrop.position.set(pos.x, 0, pos.z);
      Object.keys(markers).forEach((id) => {
        const m = markers[id];
        m.gem.rotation.y += dt * 1.2;
        if (!reduceMotion) m.gem.position.y = m.gy + 2.35 + Math.sin(now / 500 + m.p.x) * 0.08;
      });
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

    // 重いときは、画素の密度と、細部・人を描く距離（scene.userData.detail：1〜0.6）を少しずつ下げ、余裕が続けば戻す。
    // 建物・地形・遠くの景色と地図の広さは変えない
    let smooth = 0;
    const full = () => (lowPower ? 0.75 : maxRatio());
    function setRatio(v) {
      pixelRatio = v;
      renderer.setPixelRatio(v);
      resize();
    }
    function adapt(dt, now) {
      frameTimes.push(dt);
      if (frameTimes.length > 90) frameTimes.shift();
      if (now - lastAdjust < 2000 || frameTimes.length < 60) return;
      lastAdjust = now;
      const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
      const detail = scene.userData.detail || 1;
      if (avg > 1 / 45) {
        smooth = 0;
        const floor = avg > 1 / 28 ? 0.75 : 1;      // 少し重いだけなら、画面の粗さが目立つ所までは下げない
        if (detail > 0.6) scene.userData.detail = Math.max(0.6, detail - 0.2);
        if (pixelRatio > floor) setRatio(Math.max(floor, pixelRatio - 0.25));
        frameTimes.length = 0;
      } else if (avg < 1 / 57 && ++smooth >= 5) {   // 10 秒ほど軽いままなら 1 段だけ戻す
        smooth = -10;
        if (pixelRatio < full()) setRatio(Math.min(full(), pixelRatio + 0.25));
        else if (detail < 1) scene.userData.detail = Math.min(1, detail + 0.2);
        frameTimes.length = 0;
      }
    }

    function frame(now) {
      raf = 0;
      if (disposed || document.hidden) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      update(dt, now);
      paintFrame();
      adapt(dt, now);
      if (!paused) raf = requestAnimationFrame(frame);
    }

    function wake() {
      if (disposed || paused || raf || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    resize();
    update(0, 0, true);
    paintFrame();
    wake();

    const api = {
      /** パネルを開いている間は止める（描画もしない） */
      setPaused(v) {
        paused = !!v;
        keys.clear();
        joy.x = 0;
        joy.y = 0;
        knob.style.transform = '';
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
        paintFrame();
        wake();
      },

      setStamped(id) {
        const m = markers[id];
        if (!m || m.stamped) return;
        m.stamped = true;
        m.gem.material = stampedMat;
        if (!mapBox.hidden) drawWarps();
        m.ring.material = ringDoneMat;
        paintFrame();
      },

      near: () => near,
      nearNPC: () => npcNear,

      /** 地点までの距離（m）と向き（turn：正面 0、右が正のラジアン）。目的地の案内に使う */
      guide(id) {
        const m = markers[id];
        if (!m) return null;
        target = id;
        // 歩ける所を通る道があれば、その 3m 先の点を指し、距離は道のりにする
        let ax = m.p.x, az = m.p.z, dist = Math.hypot(ax - pos.x, az - pos.z);
        const pth = dist > 3 ? pathTo(id) : null;
        if (pth && pth.length > 1) {
          dist = 0;
          for (let k = 1; k < pth.length; k++) dist += Math.hypot(pth[k][0] - pth[k - 1][0], pth[k][1] - pth[k - 1][1]);
          let k = 1;
          while (k < pth.length - 1 && Math.hypot(pth[k][0] - pos.x, pth[k][1] - pos.z) < 2.5) k++;
          ax = pth[k][0]; az = pth[k][1];
        }
        const dx = ax - pos.x;
        const dz = az - pos.z;
        let turn = Math.atan2(-Math.sin(yaw), -Math.cos(yaw)) - Math.atan2(dx, dz);
        turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        return { dist, turn };
      },

      /** 地点に 3D の目印があるか */
      hasPoint: (id) => !!markers[id],

      /** 地図を開く・閉じる（v を省くと切り替え）。開いているか */
      toggleMap: (v) => openMap(v),
      /** 着いたことのある地点へワープする（無料）。まだの地点・ない地点は false */
      warp: (id) => warp(id),
      mapOpen: () => !mapBox.hidden,
      /** タッチのダッシュ（押している間・切り替え） */
      setDash(v) { dash = !!v; wake(); },
      /** 人の数（'many'・'few'・'none'）。すぐに描き直す */
      setPeople(v) { setPeopleLevel(v); paintFrame(); wake(); },

      /** 空の種類（'auto'・'clear'・'cloudy'・'sunset'・'night'）。すぐに描き直す。返り値は実際の種類 */
      trees: () => (scene.userData.trees ? scene.userData.trees.stat : null),   // 確認用：木の数（LOD ごと）
      setSky(v) { const kind = skyKit ? skyKit.setMode(v) : null; paintFrame(); wake(); return kind; },
      sky: () => (skyKit ? skyKit.state() : null),

      /** 軽量表示：画素の密度を 0.75 倍にし、霧を近くして遠くを描かない */
      setLowPower(v) {
        lowPower = !!v;
        pixelRatio = lowPower ? 0.75 : maxRatio();
        renderer.setPixelRatio(pixelRatio);
        if (skyKit) skyKit.setLowPower(lowPower);
        scene.fog.near = lowPower ? 14 : layout.fogNear || 22;
        scene.fog.far = fogFar();
        camera.far = fogFar() + 10;
        camera.updateProjectionMatrix();
        fitBackdrop();
        frameTimes.length = 0;
        resize();
        paintFrame();
      },

      /** 時間を進める（テスト用。requestAnimationFrame が動かない環境でも 1/60 秒ずつ計算する） */
      tick(seconds) {
        const n = Math.max(1, Math.round(seconds * 60));
        let now = performance.now();
        for (let i = 0; i < n && !disposed; i++) {
          now += 1000 / 60;
          update(1 / 60, now);
        }
        if (!disposed) paintFrame();
      },

      position: () => ({ x: pos.x, z: pos.z, yaw }),
      /** その場所に立つ（テスト・確認用。歩ける所かは見ない） */
      place(x, z, y, p) {
        pos.x = x; pos.z = z;
        if (y !== undefined) yaw = y;
        if (p !== undefined) pitch = p;
        update(0, performance.now(), true);
        paintFrame();
        wake();
      },

      /** 計測用（描画回数・三角形の数など） */
      info() {
        paintFrame();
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
        if (skyKit) skyKit.dispose();
        materials.forEach((m) => m.dispose());
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
        stick.remove();
        clearInterval(mapTimer);
        mapBox.remove();
        if (IJC.Tourism3D.active === api) IJC.Tourism3D.active = null;
      }
    };
    IJC.Tourism3D.active = api; // 計測・テスト用（表示中の 3D）
    return api;
  }

  // Field modules can replace a layout while retaining engine materials and instancing helpers.
  function registerLayout(stageId, define) { LAYOUTS[stageId] = define({ COLORS, rng, makeKit }); }

  // ---------- 人の数（全ステージ共通の設定：多い・少ない・なし） ----------
  // 保存は画面側（js/core/tourism-progress.js の people）。3D は今の値を持ち、変わったら window に 'ijc-tour-people' を送る。
  // 街の人（field-model.js の crowd、聖地巡礼の町の人）が読む。店の人・話せる人・鹿・しばこしは減らさない
  const PEOPLE_SHARE = { many: 1, few: 0.35, none: 0 };
  let peopleNow = 'many';
  function peopleLevel() { return peopleNow; }
  function peopleShare(level) {
    const v = PEOPLE_SHARE[level || peopleNow];
    return v == null ? 1 : v;
  }
  function setPeopleLevel(level) {
    const v = PEOPLE_SHARE[level] == null ? 'many' : level;
    if (v === peopleNow) return;
    peopleNow = v;
    try { window.dispatchEvent(new CustomEvent('ijc-tour-people', { detail: { level: v } })); } catch (e) { /* 古い環境 */ }
  }

  IJC.Tourism3D = { load, check, quality, create, walkable, canWalk, groundAt, layoutFor, registerLayout, LAYOUTS, THREE_URL,
    peopleLevel, peopleShare, setPeopleLevel };
})();
