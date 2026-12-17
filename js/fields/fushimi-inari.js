/**
 * 伏見稲荷大社の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js のあとに読み込み、registerLayout で登録する。
 * - モデル（fushimi-inari.model.js）は重いので、3D を開くときに three.js といっしょに読み込む。
 *   読み込めなかったときは、エンジンの中の伏見稲荷の造形のまま動く。
 * - 出発点・歩ける場所・地点・会話の相手の位置はエンジンの地図と同じ。足したのは、階段と手水舎の柱の通れない場所だけ。
 * - 光と影は Blender で頂点の色に焼き込んである。画面では光の計算をしない。
 * - 元の形は tools/blender/fushimi.py（開発用のリポジトリ）。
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
  const loadEngine = E.load;
  E.load = () => Promise.all([loadEngine(), loadModel()]).then(([three]) => three);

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
    return { ...base, solid, build, backdrop };
  });
})();
