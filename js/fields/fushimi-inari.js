/**
 * 伏見稲荷大社の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js のあとに読み込み、registerLayout で登録する。
 * - モデル（fushimi-inari.model.js）は重いので、伏見稲荷の 3D を開くときに three.js といっしょに読み込む（地図の preload）。
 *   読み込めなかったときは、エンジンの中の伏見稲荷の造形のまま動く。
 * - 出発点・歩ける場所・地点・会話の相手の位置はエンジンの地図と同じ。足したのは、階段と手水舎の柱の通れない場所だけ。
 * - 光と影は Blender で頂点の色に焼き込んである。画面では光の計算をしない。
 * - 元の形は tools/blender/fields/fushimi_inari.py（Blender で作り、fushimi-inari.blend に保存）。
 * - 森・下草・小物は区画ごとに 1 つの形へまとめ、遠くの区画は描かない（描く回数と三角形を減らす）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const ID = 'fushimi-inari';
  const base = E.LAYOUTS[ID];
  const SRC = (document.currentScript && document.currentScript.src) || 'js/fields/fushimi-inari.js';
  const MODEL_URL = SRC.replace(/fushimi-inari\.js/, 'fushimi-inari.model.js');

  // ---------- モデルの読み込み（1 回だけ。失敗しても 3D は止めない） ----------
  let loading = null;
  function loadModel() {
    if (window.IJC.FushimiModel) return Promise.resolve();
    if (!loading) {
      loading = new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = MODEL_URL;
        s.async = true;
        s.onload = resolve;
        s.onerror = () => { loading = null; s.remove(); resolve(); };
        document.head.appendChild(s);
      });
    }
    return loading;
  }

  let bytes = null;
  const LIN = new Uint16Array(256).map((_, i) => { // 頂点の色は線形の値で渡す
    const c = i / 255;
    return Math.round((c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) * 65535);
  });

  /** まとめたデータから BufferGeometry を作る */
  function geometry(T, name) {
    const model = window.IJC.FushimiModel;
    if (!bytes) {
      bytes = Uint8Array.from(atob(model.bin), (c) => c.charCodeAt(0));
      model.bin = ''; // 元の文字列は要らないので手放す
    }
    const { o, v, i, lo, sz } = model.meshes[name];
    const q = new Uint16Array(bytes.buffer, o, v * 3);
    const rgb = new Uint8Array(bytes.buffer, o + v * 6, v * 3);
    const pos = new Float32Array(v * 3);
    const col = new Uint16Array(v * 3);
    for (let n = 0; n < v; n++) {
      for (let k = 0; k < 3; k++) {
        pos[n * 3 + k] = lo[k] + (q[k * v + n] / 65535) * sz[k];
        col[n * 3 + k] = LIN[rgb[k * v + n]];
      }
    }
    const at = o + v * 9 + (v * 9) % 2;
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('color', new T.BufferAttribute(col, 3, true));
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer.slice(at, at + i * 2)), 1));
    return g;
  }

  const protoCache = new Map();
  /**
   * 同じ区画の物を 1 つの BufferGeometry にまとめる。items: [[型の名前, [x, y, z, ry, s], [r, g, b]（色の倍率）]]
   * 頂点が 65535 を超えるときは 32 ビットの添字を使う
   */
  function mergeRows(T, items) {
    const protos = items.map(([name]) => {
      if (!protoCache.has(name)) protoCache.set(name, geometry(T, name));
      return protoCache.get(name);
    });
    let nv = 0, ni = 0;
    protos.forEach((g) => { nv += g.attributes.position.count; ni += g.index.count; });
    const pos = new Float32Array(nv * 3);
    const col = new Uint16Array(nv * 3);
    const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let vo = 0, io = 0;
    items.forEach(([, [x, y, z, ry, s], tintRGB], k) => {
      const g = protos[k];
      const p = g.attributes.position.array, c = g.attributes.color.array, ix = g.index.array;
      const cs = Math.cos(ry), sn = Math.sin(ry);
      const n = p.length / 3;
      for (let v = 0; v < n; v++) {
        const px = p[v * 3] * s, py = p[v * 3 + 1] * s, pz = p[v * 3 + 2] * s;
        const o = (vo + v) * 3;
        pos[o] = x + px * cs + pz * sn;
        pos[o + 1] = y + py;
        pos[o + 2] = z - px * sn + pz * cs;
        col[o] = Math.min(65535, c[v * 3] * tintRGB[0]);
        col[o + 1] = Math.min(65535, c[v * 3 + 1] * tintRGB[1]);
        col[o + 2] = Math.min(65535, c[v * 3 + 2] * tintRGB[2]);
      }
      for (let i = 0; i < ix.length; i++) idx[io + i] = ix[i] + vo;
      vo += n;
      io += ix.length;
    });
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.BufferAttribute(pos, 3));
    out.setAttribute('color', new T.BufferAttribute(col, 3, true));
    out.setIndex(new T.BufferAttribute(idx, 1));
    out.computeBoundingSphere();
    return out;
  }

  E.registerLayout(ID, ({ rng, makeKit }) => {
    function build(T, scene, ctx) {
      if (!window.IJC.FushimiModel) { base.build(T, scene, ctx); return; }
      const { put } = makeKit(T, ctx);
      const model = window.IJC.FushimiModel;
      const low = ctx.quality === 'low';
      const paint = ctx.basic(0xfffffd);
      paint.vertexColors = true;
      const rand = rng(88);
      const tint = new T.Color();

      ['gate', 'hall', 'side', 'oku', 'detail-s', 'detail-n', 'ground-s', 'ground-n'].forEach((name, i) => {
        const m = new T.Mesh(geometry(T, name), paint);
        m.renderOrder = i; // 手前の物から描き、広い地面はあとにする（見えない所を塗らない）
        ctx.add(m);
      });

      /** 同じ形を並べる。場所ごとに分けて、画面の外の組を描かずにすむようにする */
      function scatter(name, list, groups, colorOf) {
        const geo = geometry(T, name);
        groups.forEach((test) => {
          const part = list.filter(test);
          if (!part.length) return;
          const m = ctx.inst(geo, paint, part.length);
          m.renderOrder = 5;
          part.forEach(([x, y, z, ry, s], i) => {
            put(m, i, x, y, z, ry, s);
            m.setColorAt(i, colorOf());
          });
        });
      }
      const half = (_, i) => !low || i % 2 === 0;
      const gates = model.gates.filter((g) => !low || !g[3]).map(([x, z, ry]) => [x, 0, z, ry, 1]);
      scatter('torii', gates, [(g) => g[2] > -42, (g) => g[2] <= -42 && g[2] > -62, (g) => g[2] <= -62], () => {
        const k = 0.84 + rand() * 0.2; // 奉納の年の違いのような、朱色の明るさの差
        return tint.setRGB(k, k * (0.94 + rand() * 0.1), k * (0.92 + rand() * 0.1));
      });
      const bands = [(t) => t[2] > -26, (t) => t[2] <= -26 && t[2] > -66, (t) => t[2] <= -66];
      [0, 1, 2].forEach((k) => scatter('cedar' + k, model.trees.filter(half).filter((t) => t[5] === k), bands, () => {
        const g = 0.82 + rand() * 0.32;
        return tint.setRGB(g * (0.94 + rand() * 0.14), g, g * 0.95);
      }));
      scatter('shrub', model.shrubs.filter(half), [(t) => t[2] > -42, (t) => t[2] <= -42], () => {
        const g = 0.85 + rand() * 0.3;
        return tint.setRGB(g * (0.95 + rand() * 0.2), g, g);
      });

      // 森・下草・石灯籠など（Blender で配置した一覧）。32m 四方の区画ごとに「木」「下草」「小物」を
      // 1 つの形にまとめる（スマホで描く回数を減らす。画面の外の区画は描かない）
      const KEEP_LOW = { fern: 3, grass: 3, 'bush-a': 2, 'bush-b': 2, rock: 2, 'cedar-a': 2, 'cedar-b': 2, 'cedar-c': 2, 'broad-a': 2, 'broad-b': 2, maple: 2, bamboo: 2 };
      const GROUP = { lantern: 'prop', ema: 'prop', otsuka: 'prop', torii: 'prop', rock: 'under', fern: 'under', grass: 'under', 'bush-a': 'under', 'bush-b': 'under' };
      const groups = new Map();
      // スマホ（指で操作する画面）では、足元の草とシダだけ半分にする
      const touch = !low && !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
      const KEEP_TOUCH = { fern: 2, grass: 2 };
      const addRows = (name, rows, colorOf) => {
        const every = low ? KEEP_LOW[name] || 1 : touch ? KEEP_TOUCH[name] || 1 : 1;
        rows.forEach((r, i) => {
          if (i % every) return;
          const kind = GROUP[name] || 'tree';
          const cell = kind === 'tree' ? 24 : 16;
          const key = kind + ':' + Math.floor(r[0] / cell) + ',' + Math.floor(r[2] / cell);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push([name, r, colorOf(name)]);
        });
      };
      const STONE = { lantern: 1, ema: 1, otsuka: 1, rock: 1 };
      Object.entries(model.forest || {}).forEach(([name, rows]) => addRows(name, rows, () => {
        if (STONE[name]) { const k = 0.92 + rand() * 0.12; return [k, k, k]; }
        const g = 0.86 + rand() * 0.26; // 葉の色の個体差
        return [g * (0.94 + rand() * 0.12), g, g * (0.9 + rand() * 0.12)];
      }));
      // 奉納された小さな鳥居（千本鳥居と同じ形を小さくしたもの）
      addRows('torii', (model.minitorii || []).filter((_, i) => !low || i % 2 === 0), () => {
        const k = 0.8 + rand() * 0.25;
        return [k, k * (0.92 + rand() * 0.1), k * (0.9 + rand() * 0.1)];
      });
      // 遠くの区画は描かない：木は霧の終わりまで、下草と小物は近くだけ。
      // three.js は scene.onBeforeRender のあとで画面の外の物を省くので、ここで毎回 visible を決める
      const far = [];
      groups.forEach((items, key) => {
        const m = new T.Mesh(mergeRows(T, items), paint);
        m.renderOrder = 4;
        ctx.add(m);
        const s = m.geometry.boundingSphere;
        far.push([m, s.center, s.radius, key.startsWith('tree') ? 6 : key.startsWith('prop') ? -14 : -40]);
      });
      const prev = scene.onBeforeRender;
      scene.onBeforeRender = function (renderer, sc, camera, target) {
        const p = camera.position;
        const fogEnd = (scene.fog && scene.fog.far) || 80;
        for (const [m, c, r, extra] of far) {
          const d = Math.hypot(c.x - p.x, c.z - p.z) - r;
          m.visible = d < fogEnd + extra;
        }
        if (prev) prev.call(this, renderer, sc, camera, target);
      };

      // 人：姿ごとに、上着・ズボン（袴）・顔などの 3 回で描く
      const poses = { stand: [], pray: [], miko: [] };
      base.field.people.filter((p, i) => !low || p.role !== 'visitor' || i % 2 === 0).forEach((p) => {
        const bowing = p.role === 'visitor' && p.z < -19 && p.z > -22; // 本殿の前の人は手を合わせる
        poses[p.role === 'staff' ? 'miko' : bowing ? 'pray' : 'stand'].push(p);
      });
      Object.entries(poses).forEach(([pose, list]) => {
        if (!list.length) return;
        ['top', 'bottom', 'fix'].forEach((part) => {
          const m = ctx.inst(geometry(T, pose + '-' + part), paint, list.length);
          m.renderOrder = -1;
          list.forEach((p, i) => {
            put(m, i, p.x, 0.02, p.z, p.ry);
            m.setColorAt(i, tint.set(part === 'fix' ? 0xffffff : p[part]));
          });
        });
      });
    }

    function backdrop(T, ctx) {
      if (!window.IJC.FushimiModel) return base.backdrop(T, ctx);
      const far = ctx.basic(0xfffffd, true);
      far.vertexColors = true;
      const m = new T.Mesh(geometry(T, 'backdrop'), far);
      m.renderOrder = -10;
      m.frustumCulled = false;
      const g = new T.Group();
      g.add(m);
      return g;
    }

    const solid = [
      ...base.solid,
      { rect: [-3.2, -22, 3.2, -20.7] },     // 本殿の階段
      { rect: [-22.1, -87.3, -17.9, -86.7] }, // 奥社の階段
      ...[2.45, 6.75].flatMap((x) => [-8.15, -4.2].map((z) => ({ rect: [x - 0.18, z - 0.18, x + 0.18, z + 0.18] }))) // 手水舎の柱
    ];
    return { ...base, solid, build, backdrop, preload: loadModel }; // モデルは伏見稲荷の 3D を開くときだけ読み込む
  });
})();
