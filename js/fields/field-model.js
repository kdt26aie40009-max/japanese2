/**
 * Blender で作った観光フィールドのモデルを読み込んで描く（共通）。担当：Claude 3
 *
 * - モデルは js/fields/<観光地>.model.js（tools/blender/fields/*.py が書き出す。手で直さない）。
 *   window.IJC.FieldModels[観光地] に入る。3D を開くときに、その観光地の分だけ読み込む（地図の preload）。
 * - モデルの形（tools/blender/fields/field_export.py）
 *   meshes[名前] = { o, v, i, lo, sz }：位置 uint16（軸ごとの列）・色 uint8 の sRGB（軸ごとの列）・添字 uint16
 *   's:i,j' で始まる名前は動かない物（地面・建物）を 24m 四方に分けたもの
 *   'far:' で始まる名前は遠くの景色（半径 100 で作る。地図の backdrop() で使う：エンジンが描く距離に合わせて
 *   大きさを変え、歩く人について動かす。霧をかけず、ほかの物より奥に描く）
 *   scatter = { 型の名前: [[x, y, z, ry, s], ...] }：木・小物の配置。group = { 型の名前: 'tree' | 'under' | 'prop' }
 *   keepLow = { 型の名前: n }：低い画質では n 個に 1 個だけ置く
 *   cells = { tree, under, prop }：まとめる区画の大きさ（m。なければ木 24・ほか 16）
 * - 光と影は Blender で頂点の色に焼き込んである。画面では光の計算をしない。
 * - 遠くの区画は描かない（scene.onBeforeRender で毎回決める。three.js はこのあとで画面の外の物を省く）。
 */
(function () {
  'use strict';
  const IJC = window.IJC;
  IJC.FieldModels = IJC.FieldModels || {};
  const SRC = (document.currentScript && document.currentScript.src) || 'js/fields/field-model.js';
  const loading = new Map();

  /** モデルを読み込む（1 回だけ。失敗しても reject しない：呼ぶ側はエンジンの造形に戻す） */
  function load(id) {
    if (IJC.FieldModels[id]) return Promise.resolve(IJC.FieldModels[id]);
    if (!loading.has(id)) {
      loading.set(id, new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = SRC.replace(/field-model\.js(\?.*)?$/, id + '.model.js');
        s.async = true;
        s.onload = () => resolve(IJC.FieldModels[id] || null);
        s.onerror = () => { loading.delete(id); s.remove(); resolve(null); };
        document.head.appendChild(s);
      }));
    }
    return loading.get(id);
  }

  const LIN = new Uint16Array(256).map((_, i) => { // 頂点の色は線形の値で渡す
    const c = i / 255;
    return Math.round((c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) * 65535);
  });

  /** まとめたデータから BufferGeometry を作る（同じ名前は 1 回だけ作る） */
  function geometry(T, model, name) {
    if (!model._bytes) {
      model._bytes = Uint8Array.from(atob(model.bin), (c) => c.charCodeAt(0));
      model.bin = ''; // 元の文字列は要らないので手放す
      model._geo = new Map();
    }
    if (model._geo.has(name)) return model._geo.get(name);
    const bytes = model._bytes;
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
    const mo = model.meshes[name].m; // 頂点ごとの材質（あれば。表面の模様に使う）
    if (mo !== undefined) g.setAttribute('mat', new T.BufferAttribute(new Float32Array(bytes.subarray(mo, mo + v)), 1));
    g.computeBoundingSphere();
    model._geo.set(name, g);
    return g;
  }

  /** 同じ区画の物を 1 つの形にまとめる。items: [[型の名前, [x, y, z, ry, s], [r, g, b]（色の倍率）]] */
  function merge(T, model, items) {
    const protos = items.map(([name]) => geometry(T, model, name));
    let nv = 0, ni = 0;
    protos.forEach((g) => { nv += g.attributes.position.count; ni += g.index.count; });
    const mats = protos.some((g) => g.attributes.mat) ? new Float32Array(nv) : null;
    const pos = new Float32Array(nv * 3);
    const col = new Uint16Array(nv * 3);
    const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
    let vo = 0, io = 0;
    items.forEach(([, [x, y, z, ry, s], tint], k) => {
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
        col[o] = Math.min(65535, c[v * 3] * tint[0]);
        col[o + 1] = Math.min(65535, c[v * 3 + 1] * tint[1]);
        col[o + 2] = Math.min(65535, c[v * 3 + 2] * tint[2]);
      }
      for (let i = 0; i < ix.length; i++) idx[io + i] = ix[i] + vo;
      if (mats && g.attributes.mat) mats.set(g.attributes.mat.array, vo);
      vo += n;
      io += ix.length;
    });
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.BufferAttribute(pos, 3));
    out.setAttribute('color', new T.BufferAttribute(col, 3, true));
    if (mats) out.setAttribute('mat', new T.BufferAttribute(mats, 1));
    out.setIndex(new T.BufferAttribute(idx, 1));
    out.computeBoundingSphere();
    return out;
  }

  /**
   * 表面の模様（画像を使わないテクスチャ）。頂点の材質（tools/blender/fields/field_kit.py の MAT と同じ番号）ごとに、
   * 世界の座標と面の向きから、瓦の列・漆喰のむら・木目・石の目地・石だたみ・水のゆらぎ・葉のむら・ガラスの映り込み・
   * 芝のむら・金属の波板・外壁のタイルを、頂点の色に掛ける。遠く（模様が細かすぎる所）は模様を消す（ちらつき防止）。
   * 軽い画質（quality 'low'）では使わない（頂点の色だけ）
   */
  const SURFACE_VERT = [
    'attribute float mat;', 'varying float vMat;', 'varying vec3 vWp;'
  ].join('\n');
  const SURFACE_FRAG = `
    varying float vMat;
    varying vec3 vWp;
    uniform float uTime;
    float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
    }
    float line(float v, float w, float fw) { float d = abs(fract(v) - 0.5); return smoothstep(w - fw * 0.5, w + fw * 0.5, d); }   // 目地：1 マスの両はし（w より外）が 1
    float surface(float m, vec3 n) {
      bool isFlat = abs(n.y) > 0.72;
      vec3 t = normalize(vec3(-n.z, 0.0, n.x) + vec3(1e-4, 0.0, 0.0));
      vec2 uv = isFlat ? vWp.xz : vec2(dot(vWp, t), vWp.y);
      float fw = length(fwidth(uv));
      if (fw > 0.96 && m > 5.5 && m < 7.5) return 0.95;           // 遠く：模様は見えないので計算しない
      float k = 1.0;
      if (m < 1.5) {                       // 1 瓦：横の段と、縦の溝（屋根の傾きの向きに）
        float row = isFlat ? 0.0 : line(vWp.y * 3.6, 0.36, fw * 3.6);
        float groove = line(dot(vWp, t) * 3.4, 0.38, fw * 3.4);
        k = 0.84 - 0.26 * row - 0.18 * groove;
      } else if (m < 2.5) {                // 2 漆喰：ゆるいむら
        k = 0.95 + 0.07 * vnoise(uv * 1.3) - 0.03 * vnoise(uv * 7.0);
      } else if (m < 3.5) {                // 3 木：板の継ぎ目と木目
        float plank = line(uv.x * 4.0, 0.47, fw * 4.0);
        k = 0.80 + 0.08 * sin(uv.x * 40.0 + vnoise(uv * vec2(3.0, 0.6)) * 6.0) - 0.26 * plank;
      } else if (m < 4.5) {                // 4 石：段をずらした石の目地と、石ごとの色
        vec2 s = uv * vec2(1.6, 2.4);
        s.x += step(1.0, mod(floor(s.y), 2.0)) * 0.5;
        vec2 c = floor(s);
        float j = max(line(s.x, 0.44, fw * 1.6), line(s.y, 0.42, fw * 2.4));
        k = 0.70 + 0.16 * h21(c) - 0.26 * j;
      } else if (m < 5.5) {                // 5 石だたみ：0.6 m の目地
        vec2 s = uv / 0.6; vec2 c = floor(s);
        float j = max(line(s.x, 0.46, fw / 0.6), line(s.y, 0.46, fw / 0.6));
        k = 0.76 + 0.09 * h21(c) - 0.20 * j;
      } else if (m < 6.5) {                // 6 水：ゆらぎと光
        float w = sin(vWp.x * 1.7 + uTime * 1.1) * sin(vWp.z * 1.3 - uTime * 0.8) + 0.5 * sin((vWp.x + vWp.z) * 3.1 + uTime * 1.7);
        k = 0.93 + 0.07 * w + 0.12 * smoothstep(1.2, 1.45, w);
      } else if (m < 7.5) {                // 7 葉：明るさのむら
        k = 0.62 + 0.34 * vnoise(vWp.xz * 1.7 + vWp.y * 1.3) + 0.42 * vnoise(vWp.xz * 6.5 + vWp.y * 5.1);
      } else if (m < 8.5) {                // 8 ガラス：上が明るい映り込みと、桟
        k = 0.85 + 0.35 * smoothstep(0.2, 1.0, fract(vWp.y * 0.36 + 0.1)) - 0.25 + 0.0 * uv.x;
      } else if (m < 9.5) {                // 9 芝・土：むら
        k = 0.88 + 0.16 * vnoise(vWp.xz * 0.6) + 0.08 * vnoise(vWp.xz * 4.0);
      } else if (m < 10.5) {               // 10 金属の波板
        k = 0.92 + 0.1 * sin(uv.x * 30.0);
      } else {                             // 11 外壁のタイル（細かい目地）
        vec2 s = uv * vec2(4.0, 6.0);
        k = 0.86 + 0.06 * h21(floor(s)) - 0.14 * max(line(s.x, 0.45, fw * 4.0), line(s.y, 0.42, fw * 6.0));
      }
      return mix(k, m < 1.5 ? 0.72 : m < 2.5 ? 0.98 : m < 3.5 ? 0.80 : m < 4.5 ? 0.74 : m < 5.5 ? 0.77 : m < 7.5 ? 0.95 : m < 8.5 ? 0.78 : m < 10.5 ? 0.97 : 0.84, clamp(fw * 1.2 - 0.15, 0.0, 1.0));   // 遠くは模様の平均
    }`;
  /** 第 10 期：地面の材質（12 土・13 砂利・14 アスファルト・15 コンクリート・16 石の板・17 芝）。明るさだけでなく色も変える。
   *  近くでは粒・葉・小石が見え、遠くでは平均の色になる（ちらつき防止）。9（芝・土の共通のむら）は今までどおり */
  const GROUND_FRAG = `
    vec3 ground(float m) {
      vec3 res = vec3(1.0);
      vec2 p = vWp.xz;
      float fw = length(fwidth(p));
      float a = clamp(1.25 - fw * 14.0, 0.0, 1.0), b = clamp(1.2 - fw * 3.0, 0.0, 1.0);      // 細かい粒・中くらいの模様の濃さ
      float big = vnoise(p * 0.23 + 7.0), mid = mix(0.5, vnoise(p * 1.9), b);
      if (m > 16.5) {                      // 17 芝：日当たりのむら、株、葉
        vec2 q = vec2(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6);
        float tuft = mix(0.5, vnoise(p * 7.0), b), blade = mix(0.5, vnoise(vec2(q.x * 62.0, q.y * 15.0)) * 0.6 + vnoise(vec2(p.x * 17.0, p.y * 70.0)) * 0.4, a);
        vec3 c = mix(vec3(0.84, 0.97, 0.76), vec3(1.14, 1.06, 0.84), clamp(big * 0.7 + mid * 0.3, 0.0, 1.0));
        res = c * (0.70 + 0.22 * tuft + 0.38 * blade);
      }
      else if (m > 15.5) {                      // 16 石の板：石の粒と、水のしみ
        res = vec3(0.92 + 0.10 * (big - 0.5) + 0.10 * (mid - 0.5) + 0.14 * (mix(0.5, h21(floor(p * 90.0)), a) - 0.5));
      }
      else if (m > 14.5) {                      // 15 コンクリート：2 m の目地、ざらつき、しみ
        vec2 s = p * 0.5;
        float j = max(line(s.x, 0.494, fw * 0.5), line(s.y, 0.494, fw * 0.5)) * b;
        res = vec3(0.97, 0.98, 1.0) * (0.95 + 0.14 * (big - 0.5) + 0.07 * (mid - 0.5) + 0.06 * (mix(0.5, h21(floor(p * 120.0)), a) - 0.5) - 0.28 * j);
      }
      else if (m > 13.5) {                      // 14 アスファルト：黒い中に白っぽい骨材の粒、補修のむら
        // 粒の格子を斜めに回し、行ごとにずらす（斜めから見て点線の列に見えないように）。原点から遠い所でも乱数が偏らないよう、ますの番号は 256 で折り返す
        vec2 q = vec2(p.x * 0.8 + p.y * 0.6, p.y * 0.8 - p.x * 0.6) * 75.0;
        q.x += 7.0 * h21(vec2(mod(floor(q.y), 256.0), 3.0));
        float g = h21(mod(floor(q), 256.0));
        a = clamp(1.15 - fw * 30.0, 0.0, 1.0);
        res = vec3(0.96, 0.98, 1.02) * (0.90 + 0.16 * (big - 0.5) + 0.10 * (mid - 0.5) + mix(0.06, 0.55 * smoothstep(0.80, 1.0, g) - 0.10 * g, a));
      }
      else if (m > 12.5) {                      // 13 砂利：3〜5 cm の丸い小石が敷きつめられ、間が暗い
        vec2 q = p * 17.0, i0 = floor(q - 0.5);      // 近くの 4 つの石から、いちばん近い石を選ぶ（並びが規則的に見えないよう、位置と大きさをばらす）
        float d1 = 9.0, id = 0.0, up = 0.0;
        for (int k = 0; k < 4; k++) {
          vec2 c = i0 + vec2(mod(float(k), 2.0), floor(float(k) * 0.5));
          float h1 = h21(c), h2 = h21(c + 47.3);
          vec2 d = q - c - 0.5 - 0.62 * (vec2(h1, h2) - 0.5);
          float r = dot(d, d) * (1.0 + 1.3 * h21(c + 11.9));
          if (r < d1) { d1 = r; id = h2; up = d.y; }
        }
        a = clamp(1.15 - fw * 24.0, 0.0, 1.0);       // 石の粒は、遠くでは早めに平均の色へ（しま模様を出さない）
        vec3 near = mix(vec3(0.56, 0.54, 0.51), mix(vec3(0.84, 0.86, 0.90), vec3(1.14, 1.08, 0.98), id) * (0.97 - 0.26 * up), 1.0 - smoothstep(0.10, 0.42, d1));
        res = mix(vec3(0.90, 0.89, 0.86), near, a) * (0.95 + 0.14 * (big - 0.5) + 0.16 * (mid - 0.5));
      }
      else {                               // 12 土：湿った所と乾いた所、小さな粒と、まばらな小石
      float crumb = mix(0.5, vnoise(p * 26.0), a), peb = smoothstep(0.93, 0.97, h21(floor(p * 15.0))) * a;
      res = mix(vec3(0.84, 0.78, 0.72), vec3(1.10, 1.05, 0.98), clamp(big * 0.6 + mid * 0.4, 0.0, 1.0)) * (0.78 + 0.36 * crumb) + 0.22 * peb;
      }
      return res;
    }`;
  const time = { value: 0 };
  function surfaced(material) {
    if (material.userData.surface) return material;
    material.userData.surface = true;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = SURFACE_VERT + '\n' + shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n  vMat = mat;\n  vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = SURFACE_FRAG + '\n' + GROUND_FRAG + '\n' + shader.fragmentShader.replace('#include <color_fragment>',
        '#include <color_fragment>\n  if (vMat > 11.5) diffuseColor.rgb *= ground(floor(vMat + 0.5));\n  else if (vMat > 0.5) diffuseColor.rgb *= surface(floor(vMat + 0.5), normalize(cross(dFdx(vWp), dFdy(vWp))));');
    };
    material.customProgramCacheKey = () => 'ijc-surface-3';
    material.needsUpdate = true;
    return material;
  }

  /** 同じ値になる乱数（色の個体差を毎回同じにする） */
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  /**
   * モデルをシーンに置く。opts: { touchKeep: { 型の名前: n }（指で操作する端末で n 個に 1 個）, seed }
   * 返り値：{ meshes }（テスト・確認用）
   */
  function draw(T, scene, ctx, model, opts) {
    const o = opts || {};
    const low = ctx.quality === 'low';
    const touch = !low && !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const paint = ctx.basic(0xfffffd);
    paint.vertexColors = true;
    if (!low) surfaced(paint);
    const rand = rng(o.seed || 7);
    const culled = []; // [mesh, 中心, 半径, 霧の終わりからの余り]
    const meshes = [];

    Object.keys(model.meshes).forEach((name) => {
      if (name.startsWith('s:')) {
        const m = new T.Mesh(geometry(T, model, name), paint);
        ctx.add(m);
        meshes.push(m);
        culled.push([m, m.geometry.boundingSphere.center, m.geometry.boundingSphere.radius, 12]);
      } else if (name.startsWith('d:')) { // 細部（窓の桟・格子・飾り・小物）：近くだけ描く（LOD）
        const m = new T.Mesh(geometry(T, model, name), paint);
        m.renderOrder = 3;
        ctx.add(m);
        meshes.push(m);
        culled.push([m, m.geometry.boundingSphere.center, m.geometry.boundingSphere.radius, null]);
      }
    });

    // 木・小物：区画ごとにまとめる（木 24m・下草と小物 16m）
    const groups = new Map();
    // 第 9 期：木・茂み・草は、樹種ごとの枝・葉と LOD で描く（tree-kit.js）。残り（岩・鉢・あじさいなど）はここで描く
    const planted = IJC.TreeKit && IJC.SkyKit ? IJC.TreeKit.create({ T, scene, ctx, model, low, touch, seed: o.seed, geometry: (name) => geometry(T, model, name),
      every: (name) => (low ? (model.keepLow && model.keepLow[name]) || 1 : touch ? (o.touchKeep && o.touchKeep[name]) || 1 : 1) }) : new Set();
    const STONE = model.stone || {};
    Object.entries(model.scatter || {}).forEach(([name, rows]) => {
      if (planted.has(name)) return;
      const kind = (model.group && model.group[name]) || 'tree';
      const every = low ? (model.keepLow && model.keepLow[name]) || 1 : touch ? (o.touchKeep && o.touchKeep[name]) || 1 : 1;
      const cell = (model.cells && model.cells[kind]) || (kind === 'tree' ? 24 : 16);
      rows.forEach((r, i) => {
        if (i % every) return;
        const key = kind + ':' + Math.floor(r[0] / cell) + ',' + Math.floor(r[2] / cell);
        if (!groups.has(key)) groups.set(key, []);
        let tint;
        if (STONE[name]) { const k = 0.93 + rand() * 0.1; tint = [k, k, k]; }
        else { const g = 0.88 + rand() * 0.22; tint = [g * (0.95 + rand() * 0.1), g, g * (0.92 + rand() * 0.1)]; }
        groups.get(key).push([name, r, tint]);
      });
    });
    groups.forEach((items, key) => {
      const m = new T.Mesh(merge(T, model, items), paint);
      m.renderOrder = 4;
      ctx.add(m);
      meshes.push(m);
      culled.push([m, m.geometry.boundingSphere.center, m.geometry.boundingSphere.radius,
        key.startsWith('tree') ? 6 : key.startsWith('prop') ? -14 : -40]);
    });

    meshes.forEach((m) => { m.updateMatrix(); m.matrixAutoUpdate = false; });   // 動かない物
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      const p = camera.position;
      const fogEnd = (scene.fog && scene.fog.far) || 80;
      const near = Math.min(fogEnd, low ? 28 : 48) * (scene.userData.detail || 1); // 細部を描く距離（重いときはエンジンが縮める）
      time.value = (performance.now() / 1000) % 1000;
      for (const [m, c, r, extra] of culled) {
        const dx = c.x - p.x, dz = c.z - p.z, far = (extra === null ? near : fogEnd + extra) + r;
        m.visible = far > 0 && dx * dx + dz * dz < far * far;
      }
      if (prev) prev.call(this, renderer, sc, camera, target);
    };
    return { meshes };
  }

  /** 遠くの景色（'far:' の形）をまとめた Group。地図の backdrop(T, ctx) から返す */
  function backdrop(T, ctx, model) {
    const far = ctx.basic(0xfffffe, true);
    far.vertexColors = true;
    const g = new T.Group();
    Object.keys(model.meshes).filter((n) => n.startsWith('far:')).forEach((name) => {
      const geo = geometry(T, model, name);
      // 空の形（白い丸い天井）を持つ古い景色は、共通の空があるときは天井を描かない
      if (IJC.SkyKit && model.meshes[name].sz[1] > 100 && !geo.userData.cut) {
        const c = geo.attributes.color.array, ix = geo.index.array, keep = [];
        const white = (k) => c[k * 3] > 50000 && c[k * 3 + 1] > 50000 && c[k * 3 + 2] > 50000;
        for (let i = 0; i < ix.length; i += 3) if (!(white(ix[i]) && white(ix[i + 1]) && white(ix[i + 2]))) keep.push(ix[i], ix[i + 1], ix[i + 2]);
        geo.setIndex(keep);
        geo.userData.cut = true;
      }
      const m = new T.Mesh(geo, far);
      m.renderOrder = -10;
      m.frustumCulled = false;
      g.add(m);
    });
    return g;
  }

  /**
   * 地図（LAYOUTS の形）に、モデルが持つ地図（model.layout：spawn・walk・solid・points・fogFar・sky・field）を重ねる。
   * モデルを読み込めたときだけモデルの地図を使い、読み込めなかったときはエンジンの地図（base）のまま
   * （エンジンの造形と歩ける場所がずれない）。値は読むたびに決める（3D を始める前に preload でモデルを読む）
   */
  const LAYOUT_KEYS = ['spawn', 'walk', 'solid', 'points', 'fogFar', 'sky', 'field'];

  /**
   * 坂と段の高さ：歩ける場所の形に h（数か [始め, 終わり]。seg は線に沿って変わる）があれば、
   * 最初に入る形の高さを返す（どれにも入らなければ 0）。Blender のスクリプト（field_kit.height_at）と同じ
   */
  function inside(sh, x, z) {
    if (sh.rect) return x >= sh.rect[0] && x <= sh.rect[2] && z >= sh.rect[1] && z <= sh.rect[3];
    if (!sh.seg) return false;
    const [x0, z0, x1, z1] = sh.seg;
    const dx = x1 - x0, dz = z1 - z0;
    const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(x - (x0 + dx * t), z - (z0 + dz * t)) <= sh.r;
  }
  function heightOf(model) {
    const lawn = lawnHeights(model);
    if (!model || !(lawn || (model.layout && model.layout.heights))) return null;
    if (!model._height) {
      const zones = model.layout && model.layout.heights ? model.layout.walk.filter((sh) => sh.h !== undefined) : [];
      model._height = (x, z) => {
        const g = lawn ? lawn.get(Math.floor(x) * 65536 + Math.floor(z)) : undefined;
        if (g !== undefined && !(zones.length ? zones : model.walkBase || (model.layout && model.layout.walk) || []).some((sh) => inside(sh, x, z))) return g;
        for (const sh of zones) {
          if (!inside(sh, x, z)) continue;
          if (!Array.isArray(sh.h)) return sh.h;
          if (!sh.seg) return sh.h[0];
          const [x0, z0, x1, z1] = sh.seg;
          const dx = x1 - x0, dz = z1 - z0;
          const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1)));
          return sh.h[0] + (sh.h[1] - sh.h[0]) * t;
        }
        return 0;
      };
    }
    return model._height;
  }
  /** 第 10 期：歩ける芝生（model.lawn：ground_kit.py の open_lawn）。1 m のマス → 地面の高さ */
  function lawnHeights(model) {
    if (!model || !model.lawn || !model.lawn.walk.length) return null;
    if (!model._lawn) {
      model._lawn = new Map();
      model.lawn.walk.forEach(({ rect: [x0, z0, x1, z1], h }) => {
        for (let i = x0; i < x1; i++) for (let j = z0; j < z1; j++) model._lawn.set(i * 65536 + j, h);
      });
    }
    return model._lawn;
  }
  /** 歩ける場所・通れない場所に、芝生の分（model.lawn）を足した一覧（同じ一覧には同じ配列を返す） */
  function withLawn(model, key, list) {
    const more = model && model.lawn && model.lawn[key];
    if (!more || !more.length || !list) return list;
    const memo = (model._open = model._open || {});
    if (!memo[key] || memo[key].from !== list) memo[key] = { from: list, all: list.concat(more) };
    if (key === 'walk') model.walkBase = list;
    return memo[key].all;
  }
  /**
   * 足の置ける面の高さ：地図の高さ h（坂・段の計算値。なければ 0）の近くにある、モデルの上向きの面（石の台・石段・橋・歩道）に合わせる。
   * h より 0.35 m 下から rise m 上までの、いちばん高い面。面がなければ h のまま。
   * 上向きの三角形を 2 m 四方の区画に分けておき（最初の 1 回だけ）、その場所の区画だけを調べる
   */
  const SURF = 2;
  function surfaces(model) {
    if (model._surf) return model._surf;
    const cells = new Map();
    const tri = [];
    Object.keys(model.meshes).forEach((name) => {
      if (!name.startsWith('s:') || !model._geo || !model._geo.has(name)) return;
      const g = model._geo.get(name), P = g.attributes.position.array, ix = g.index.array;
      for (let t = 0; t < ix.length; t += 3) {
        const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3;
        const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
        const vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
        const ny = uz * vx - ux * vz;
        if (ny <= 1e-7 || ny < 0.7 * Math.hypot(uy * vz - uz * vy, ny, ux * vy - uy * vx)) continue;
        const n = tri.length;
        tri.push(P[a], P[a + 1], P[a + 2], P[b], P[b + 1], P[b + 2], P[c], P[c + 1], P[c + 2]);
        const x1 = Math.floor(Math.max(P[a], P[b], P[c]) / SURF), z1 = Math.floor(Math.max(P[a + 2], P[b + 2], P[c + 2]) / SURF);
        for (let i = Math.floor(Math.min(P[a], P[b], P[c]) / SURF); i <= x1; i++) {
          for (let j = Math.floor(Math.min(P[a + 2], P[b + 2], P[c + 2]) / SURF); j <= z1; j++) {
            const k = i * 65536 + j, list = cells.get(k);
            if (list) list.push(n); else cells.set(k, [n]);
          }
        }
      }
    });
    model._surf = { cells, tri: new Float32Array(tri) };
    return model._surf;
  }
  function snap(model, x, z, h, rise) {
    if (!model || !model._geo) return h;      // 描く前（モデルを広げていないとき）は計算値のまま
    const { cells, tri } = surfaces(model);
    const list = cells.get(Math.floor(x / SURF) * 65536 + Math.floor(z / SURF));
    if (!list) return h;
    const top = h + (rise === undefined ? 0.75 : rise);
    let best = -Infinity;
    for (let n = 0; n < list.length; n++) {
      const t = list[n];
      const cx = tri[t + 6], cz = tri[t + 8];
      const ax = tri[t] - cx, az = tri[t + 2] - cz, bx = tri[t + 3] - cx, bz = tri[t + 5] - cz;
      const det = bz * ax - bx * az;
      if (det < 1e-9 && det > -1e-9) continue;
      const u = (bz * (x - cx) - bx * (z - cz)) / det;
      if (u < -1e-3) continue;
      const v = (ax * (z - cz) - az * (x - cx)) / det;
      if (v < -1e-3 || u + v > 1.001) continue;
      const y = u * tri[t + 1] + v * tri[t + 4] + (1 - u - v) * tri[t + 7];
      if (y > best && y <= top) best = y;
    }
    return best >= h - 0.35 ? best : h;
  }
  /** モデルの地図の高さ（計算値）を、実際の面に合わせた関数。モデルごとに 1 つ */
  function footing(model) {
    if (!model) return null;
    if (!model._foot) {
      const h = heightOf(model) || (() => 0);
      model._foot = (x, z) => snap(model, x, z, h(x, z));
    }
    return model._foot;
  }
  function withLayout(base, id, extra) {
    const L = Object.assign({}, base, extra);
    Object.defineProperty(L, 'heightAt', { // 坂と段（モデルの layout.heights）と、石の台・石段などの面
      enumerable: true,
      configurable: true,
      get() { return footing(IJC.FieldModels[id]) || base.heightAt; }
    });
    LAYOUT_KEYS.forEach((k) => Object.defineProperty(L, k, {
      enumerable: true,
      configurable: true,
      get() {
        const m = IJC.FieldModels[id];
        const v = m && m.layout && m.layout[k] !== undefined ? m.layout[k] : base[k];
        return k === 'walk' || k === 'solid' ? withLawn(m, k, v) : v;
      }
    }));
    return L;
  }

  /**
   * 人をまとめて描く（姿ごとに上着・ズボン・顔などの 3 回）。モデルに「姿-top / 姿-bottom / 姿-fix」の形があること。
   * list の各人は { pose, x, z, ry, top, bottom }（pose を省くと 'stand'）。put は makeKit の put
   */
  function people(T, scene, ctx, model, list, put) {
    const paint = ctx.basic(0xfffffd);
    paint.vertexColors = true;
    const tint = new T.Color();
    const logical = heightOf(model) || (() => 0);
    const height = (x, z) => snap(model, x, z, logical(x, z), 0.3);
    const poses = {};
    list.forEach((p) => {
      const pose = p.pose || 'stand';
      if (model.meshes[pose + '-top']) (poses[pose] = poses[pose] || []).push(p);
    });
    Object.entries(poses).forEach(([pose, group]) => {
      ['top', 'bottom', 'fix'].forEach((part) => {
        const mesh = ctx.inst(geometry(T, model, pose + '-' + part), paint, group.length);
        mesh.renderOrder = -1;
        group.forEach((p, i) => {
          put(mesh, i, p.x, height(p.x, p.z) + 0.02, p.z, p.ry);
          mesh.setColorAt(i, tint.set(part === 'fix' ? 0xffffff : p[part]));
        });
      });
    });
  }


  // ---------- 第 4 期：骨で動く形を、まとめて安く描く（頂点アニメーションのテクスチャ） ----------
  // Blender で作った形と動き（骨・重み・動きの鍵）を、最初に一度だけ CPU で全部の鍵の姿勢に動かし、頂点の位置（と法線）を
  // テクスチャに書く（横：頂点、縦：鍵）。描くときは頂点シェーダーがテクスチャから位置を読み、鍵の間と、2 つの動きの間
  // （歩く → 止まる など）をなめらかにつなぐ。何人・何頭いても 1 種類の形につき描画は 1 回。

  /** mesh：{ pos, skin, index, slot, base }（slot・base は色の決め方、下の vatMaterial）。normals：法線もテクスチャに書く */
  function bakeVat(T, D, mesh, normals) {
    const bones = D.bones.map((b) => {
      const o = new T.Bone();
      o.position.fromArray(b.t);
      o.quaternion.fromArray(b.q);
      return o;
    });
    D.bones.forEach((b, i) => { if (b.p >= 0) bones[b.p].add(bones[i]); });
    bones[0].updateMatrixWorld(true);
    const inv = bones.map((b) => b.matrixWorld.clone().invert());
    const nv = mesh.pos.length / 3;
    const clips = {};
    let rows = 0;
    Object.keys(D.clips).forEach((k) => {
      const c = D.clips[k];
      clips[k] = { row: rows, n: c.times.length, dur: c.times[c.times.length - 1] };
      rows += c.times.length;
    });
    const P = new Uint16Array(nv * rows * 4);
    const N = normals ? new Uint8Array(nv * rows * 4) : null;
    const row = new Float32Array(nv * 3);
    const nrm = normals ? new Float32Array(nv * 3) : null;
    const mats = bones.map(() => new T.Matrix4());
    const half = T.DataUtils.toHalfFloat;
    const idx = mesh.index;
    Object.keys(D.clips).forEach((k) => {
      const c = D.clips[k];
      for (let f = 0; f < c.times.length; f++) {
        bones.forEach((b, i) => b.quaternion.fromArray(c.q[i], f * 4));
        bones[0].position.fromArray(c.hips, f * 3);
        bones[0].updateMatrixWorld(true);
        bones.forEach((b, i) => mats[i].multiplyMatrices(b.matrixWorld, inv[i]));
        for (let v = 0; v < nv; v++) {
          const x = mesh.pos[v * 3], y = mesh.pos[v * 3 + 1], z = mesh.pos[v * 3 + 2];
          let ox = 0, oy = 0, oz = 0;
          for (let j = 0; j < 2; j++) {
            const w = mesh.skin[v * 4 + 2 + j];
            if (!w) continue;
            const e = mats[mesh.skin[v * 4 + j]].elements;
            ox += (e[0] * x + e[4] * y + e[8] * z + e[12]) * w;
            oy += (e[1] * x + e[5] * y + e[9] * z + e[13]) * w;
            oz += (e[2] * x + e[6] * y + e[10] * z + e[14]) * w;
          }
          row[v * 3] = ox; row[v * 3 + 1] = oy; row[v * 3 + 2] = oz;
        }
        const off = (clips[k].row + f) * nv * 4;
        for (let v = 0; v < nv; v++) {
          P[off + v * 4] = half(row[v * 3]);
          P[off + v * 4 + 1] = half(row[v * 3 + 1]);
          P[off + v * 4 + 2] = half(row[v * 3 + 2]);
          P[off + v * 4 + 3] = 15360; // 1.0
        }
        if (!N) continue;
        nrm.fill(0);
        for (let t = 0; t < idx.length; t += 3) {
          const a = idx[t] * 3, b = idx[t + 1] * 3, cc = idx[t + 2] * 3;
          const ux = row[b] - row[a], uy = row[b + 1] - row[a + 1], uz = row[b + 2] - row[a + 2];
          const vx = row[cc] - row[a], vy = row[cc + 1] - row[a + 1], vz = row[cc + 2] - row[a + 2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          for (const q of [a, b, cc]) { nrm[q] += nx; nrm[q + 1] += ny; nrm[q + 2] += nz; }
        }
        for (let v = 0; v < nv; v++) {
          const l = Math.hypot(nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]) || 1;
          N[off + v * 4] = Math.round((nrm[v * 3] / l * 0.5 + 0.5) * 255);
          N[off + v * 4 + 1] = Math.round((nrm[v * 3 + 1] / l * 0.5 + 0.5) * 255);
          N[off + v * 4 + 2] = Math.round((nrm[v * 3 + 2] / l * 0.5 + 0.5) * 255);
          N[off + v * 4 + 3] = 255;
        }
      }
    });
    const posTex = new T.DataTexture(P, nv, rows, T.RGBAFormat, T.HalfFloatType);
    posTex.needsUpdate = true;
    let norTex = null;
    if (N) {
      norTex = new T.DataTexture(N, nv, rows, T.RGBAFormat, T.UnsignedByteType);
      norTex.needsUpdate = true;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(mesh.pos, 3));
    const vs = new Float32Array(nv * 2);
    for (let v = 0; v < nv; v++) { vs[v * 2] = v; vs[v * 2 + 1] = mesh.slot[v]; }
    geo.setAttribute('vs', new T.BufferAttribute(vs, 2));
    geo.setAttribute('base', new T.Float32BufferAttribute(mesh.base, 3));
    geo.setIndex(new T.BufferAttribute(nv > 65535 ? new Uint32Array(idx) : new Uint16Array(idx), 1));
    return { geo, posTex, norTex, clips, triangles: idx.length / 3 };
  }

  /**
   * 頂点アニメーションの素材（Lambert：ほかの物と同じ光）。頂点の slot で色を決める：
   *   0 は base の色そのまま、1〜5 は人ごとの肌・髪・上着・ズボン・腕（半袖は肌、長袖は上着）に base.x（陰）を掛ける、
   *   10〜13 は小物（人ごとに出す・隠す）、20〜23 は人ごとの色を付ける小物
   * 人ごとの値（instance）：aA（今の動きの鍵 2 つ・その間・前の動きの重み）、aB（前の動きの鍵 2 つ・その間）、
   *   aCol（肌・髪・上着・ズボンの色。1 つの数に 8 ビット × 3 を詰める）、aExt（小物の色・長袖・小物を出すビット）。
   *   頂点の入力の数を少なくする（スマホの WebGL は 16 個まで、内部で使う分もある）
   */
  function vatMaterial(T, vat, flat) {
    const m = new T.MeshLambertMaterial({ color: 0xffffff, flatShading: !!flat });
    const nor = !!vat.norTex;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uVatPos = { value: vat.posTex };
      sh.uniforms.uVatNor = { value: vat.norTex || vat.posTex };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
uniform highp sampler2D uVatPos;
uniform highp sampler2D uVatNor;
attribute vec2 vs;
attribute vec3 base;
attribute vec4 aA;
attribute vec3 aB;
attribute vec4 aCol;
attribute vec4 aExt;
varying vec3 vPart;
vec3 unpackC(float f) {
  f = floor(f + 0.5);
  float r = floor(f / 65536.0);
  float g = floor((f - r * 65536.0) / 256.0);
  return vec3(r, g, f - r * 65536.0 - g * 256.0) / 255.0;
}
float bit(float f, float k) { return mod(floor(f / k), 2.0); }
vec3 vatP(float r) { return texelFetch(uVatPos, ivec2(int(vs.x), int(r + 0.5)), 0).xyz; }
vec3 vatN(float r) { return texelFetch(uVatNor, ivec2(int(vs.x), int(r + 0.5)), 0).xyz * 2.0 - 1.0; }`)
        .replace('#include <beginnormal_vertex>', nor
          ? 'vec3 objectNormal = normalize(mix(mix(vatN(aA.x), vatN(aA.y), aA.z), mix(vatN(aB.x), vatN(aB.y), aB.z), aA.w));'
          : '#include <beginnormal_vertex>')
        .replace('#include <begin_vertex>', `vec3 transformed = mix(mix(vatP(aA.x), vatP(aA.y), aA.z), mix(vatP(aB.x), vatP(aB.y), aB.z), aA.w);
float sl = vs.y;
if (sl < 0.5) vPart = base;
else if (sl < 1.5) vPart = unpackC(aCol.x) * base;
else if (sl < 2.5) vPart = unpackC(aCol.y) * base.x;
else if (sl < 3.5) vPart = unpackC(aCol.z) * base.x;
else if (sl < 4.5) vPart = unpackC(aCol.w) * base.x;
else if (sl < 5.5) vPart = (aExt.y > 0.5 ? unpackC(aCol.z) : unpackC(aCol.x)) * base.x;
else if (sl > 99.0) {                    // 着る物（opts.wear）：100 + 番号 × 10 + 色の決め方
  float n = floor((sl - 100.0) / 10.0 + 0.01), c = sl - 100.0 - n * 10.0;
  if (bit(aExt.z, floor(exp2(n + 4.0) + 0.5)) < 0.5) transformed = vec3(0.0, -60.0, 0.0);
  vPart = base * (c < 0.5 ? vec3(1.0) : unpackC(c < 1.5 ? aCol.x : c < 2.5 ? aCol.y : c < 3.5 ? aCol.z : c < 4.5 ? aCol.w : aExt.x));
} else {
  float k = mod(sl, 10.0);
  if (bit(aExt.z, k < 0.5 ? 1.0 : k < 1.5 ? 2.0 : k < 2.5 ? 4.0 : 8.0) < 0.5) transformed = vec3(0.0, -60.0, 0.0);
  vPart = sl > 19.5 ? unpackC(aExt.x) * base : base;
}`);
      // three.js は normal の入力がない形を角ばった陰にする（FLAT_SHADED）。法線はテクスチャにあるので、なめらかな陰に戻す
      if (nor && !flat) {
        sh.vertexShader = '#undef FLAT_SHADED\n' + sh.vertexShader;
        sh.fragmentShader = '#undef FLAT_SHADED\n' + sh.fragmentShader;
      }
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vPart;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vPart;');
    };
    m.customProgramCacheKey = () => 'ijc-vat4-' + (flat ? 'f' : 's') + (nor ? 'n' : '');
    return m;
  }

  const VAT_ATTRS = [['aA', 4], ['aB', 3], ['aCol', 4], ['aExt', 4]];
  /** 線形の色 [r, g, b]（0〜1）を 1 つの数に（vatMaterial の unpackC） */
  const packC = (c) => Math.round(c[0] * 255) * 65536 + Math.round(c[1] * 255) * 256 + Math.round(c[2] * 255);
  /** 頂点アニメーションの形を cap 個まで描く InstancedMesh。set(i, 値) で人ごとの値を書く */
  function vatMesh(T, vat, material, cap) {
    const g = new T.BufferGeometry();
    ['position', 'vs', 'base'].forEach((a) => g.setAttribute(a, vat.geo.getAttribute(a)));
    g.setIndex(vat.geo.getIndex());
    const at = {};
    VAT_ATTRS.forEach(([name, size]) => {
      const a = new T.InstancedBufferAttribute(new Float32Array(cap * size), size);
      a.setUsage(T.DynamicDrawUsage);
      g.setAttribute(name, a);
      at[name] = a;
    });
    const m = new T.InstancedMesh(g, material, cap);
    m.instanceMatrix.setUsage(T.DynamicDrawUsage);
    m.frustumCulled = false;
    m.count = 0;
    m.visible = false;
    m.userData.at = at;
    return m;
  }
  /** 動き c の時刻 t の鍵（2 つの行と間の割合）。ループする動きは最後の鍵 = 最初の鍵 */
  function vatRows(c, t, out, o) {
    const f = ((t % c.dur) + c.dur) % c.dur / c.dur * (c.n - 1);
    const r0 = Math.min(c.n - 2, Math.floor(f));
    out[o] = c.row + r0;
    out[o + 1] = c.row + r0 + 1;
    out[o + 2] = f - r0;
  }

  // ---------- 第 4 期：街の人（通行人・観光客・買い物客・店の人・参拝の人） ----------
  // 形と動きは共通の NPC（npc-model.data.js、元は tools/blender/npc.py）。近くは細かい形、遠くは軽い形（lod）。
  // 人ごとの色（肌・髪・上着・ズボン・長袖か半袖か）と小物（カメラ・スマホ・買い物袋・リュック）
  const PAL = {
    skin: [0xf1cfae, 0xe8bf98, 0xdcae86, 0xc99a72, 0xf5d9bd, 0xb98a63],
    hair: [0x1d1714, 0x2b211b, 0x3a2a20, 0x4a3426, 0x6b6460, 0x9a948f, 0x5a3a26, 0x7a5a3a],
    top: [0xf2f0ea, 0x2f3b4f, 0x23272e, 0x8a99a8, 0x6d7f5a, 0xb24a3c, 0xd9c7a8, 0x3c6e9f, 0x9b4f6a, 0xe2b04a, 0x5d5f63,
      0x8c5a3a, 0x4f8f8a, 0xc9d3dc, 0x7a2f35, 0x3a4a3a],
    bottom: [0x2a2d33, 0x3a4458, 0x1f2a3c, 0x6b5a48, 0xbfb6a2, 0x4a4a4a, 0x2c3e50, 0x7f7468, 0x3b3530, 0x52606e],
    staff: [0x2f3b4f, 0xf2f0ea, 0x7a2f35, 0x23272e, 0x3a4a3a],
    prop: [0xe7dcc6, 0xb43a32, 0x3d6c9a, 0x2f2f2f, 0xd9b46a, 0x2f3b4c, 0x4c5a3a, 0x8c2f2a, 0xf0ece4]
  };
  const PROP_KEYS = ['camera', 'phone', 'bag', 'backpack'];
  let CROWD_KIT = null;
  const WEAR_TINT = { skin: 1, hair: 2, top: 3, bottom: 4, prop: 5 };
  /** wear：着る物を足した形（opts.wear。同じ wear は 1 回だけ作る）。なければ共通の形 */
  function crowdKit(T, wear) {
    const D = window.IJC.NpcModelData;
    if (!D || !D.lod || !D.props) return null;
    if (wear && wear._kit && wear._kit.T === T) return wear._kit;
    if (!wear && CROWD_KIT && CROWD_KIT.T === T) return CROWD_KIT;
    const slotOf = { skin: 1, hair: 2, top: 3, bottom: 4, sleeve: 5 };
    const build = (m, far) => {
      const pos = [...m.pos], skin = [...m.skin], index = [...m.index], slot = [], base = [];
      const nv = m.pos.length / 3;
      for (let v = 0; v < nv; v++) {
        const name = D.parts[m.part[v]];
        const k = (m.shade ? m.shade[v] : 100) / 100;
        const t = D.tint && D.tint[name];   // ほお・口：人ごとの肌の色に掛ける
        if (t) { slot.push(1); base.push(k * t[0], k * t[1], k * t[2]); } else if (slotOf[name]) { slot.push(slotOf[name]); base.push(k, k, k); } else {
          slot.push(0);
          const c = D.palette[name];
          base.push(c[0] * k, c[1] * k, c[2] * k);
        }
      }
      PROP_KEYS.forEach((key, pi) => {      // 小物：骨に付けて動かす（人ごとに出す・隠す）。遠くの形は袋とリュックの箱 1 つだけ
        const pr = D.props[key];
        if (far && !pr.tint) return;
        const o = pos.length / 3;
        const nvp = far ? 8 : pr.pos.length / 3;
        for (let v = 0; v < nvp; v++) {
          pos.push(pr.pos[v * 3], pr.pos[v * 3 + 1], pr.pos[v * 3 + 2]);
          skin.push(pr.bone, 0, 1, 0);
          slot.push((pr.tint ? 20 : 10) + pi);
          base.push(pr.col[v * 3], pr.col[v * 3 + 1], pr.col[v * 3 + 2]);
        }
        (far ? pr.index.slice(0, 36) : pr.index).forEach((i) => index.push(o + i));
      });
      if (wear) Object.values(wear.parts || {}).forEach((part, wi) => {
        const w = (far && part.lo) || part, o = pos.length / 3, nw = w.pos.length / 3;
        for (let v = 0; v < nw; v++) slot.push(100 + wi * 10 + (WEAR_TINT[part.slot] || 0));
        for (const x of w.pos) pos.push(x);
        for (const x of w.skin) skin.push(x);
        for (const x of w.col) base.push(x);
        for (const i of w.index) index.push(o + i);
      });
      return bakeVat(T, D, { pos, skin, index, slot, base }, true);
    };
    const kit = { T, hi: build(D, false), lo: build(D.lod, true), walkSpeed: D.walkSpeed };
    if (wear) Object.defineProperty(wear, '_kit', { value: kit, configurable: true, writable: true });
    else CROWD_KIT = kit;
    return kit;
  }

  /**
   * 街の人を置いて動かす（描画は近くの形・遠くの形の 2 回だけ）。opts：
   *   walk・solid（地図の形）、stand（立っている人 [{ x, z, ry, pose, role, top, bottom }]：店の人は接客・品出し、
   *   pose 'pray' は参拝、'photo'・'phone'・'talk'・'shop' はその動きを主に、ほかは立ち話・スマホ）、spacing（道すじの何 m に 1 人：PC）、busy（[{ rect, k }]：その中は k 倍）、
   *   max（一度に描く人の上限）、hi（そのうち細かい形で描く人の上限）、budget（人の三角形の上限）、near（描く距離 m）、seed、
   *   tone（[赤, 緑, 青] の倍率。明かりの下の人を明るくする）、height（(x, z) → 地面の高さ。あれば model より優先。model は null でもよい）、
   *   closed（(x, z) → 今は入れない所か。赤信号の横断歩道など。歩く人はその手前で待つ）、
   *   road（(x, z) → 車道の上か。立ち話・立ち止まりをしない）
   * 人の数の設定（IJC.Tourism3D.peopleLevel：多い・少ない・なし）を毎回見て、すぐに減らす・戻す。
   * 店の人（role 'staff'・'clerk'・店先に立つ人）と keep: true の人は減らさない
   * 歩く人は道すじを行き来し、ときどき立ち止まる：観光客は写真を撮り、買い物客は店先の品を手に取り、スマホを見る人もいる。
   *   stand の y（数値）は足の高さ（2・3 階の人）。visible（(a, camera) → false なら描かず、話しかけの相手にもしない。a.spec は stand の 1 件）、
   *   wear（{ parts: { 名前: { pos, index, skin, col, slot, lo } }, dress(a, rand, spec) }：着る物を足す。dress で a.wear = [名前…] と色を決める。
   *   slot は 'top'・'bottom'・'hair'・'skin'・'prop'（人ごとの色 × col）か null（col のまま）、10 個まで）
   * 広い所には立ち話の人の輪。動きを止める設定（prefers-reduced-motion）のときは歩かず、立ったまま
   */
  const HOLD = { photo: ['photo', 'photo', 'idle'], phone: ['phone', 'phone', 'idle'], talk: ['talk', 'talk', 'idle'], shop: ['shop', 'shop', 'idle'] };
  function crowd(T, scene, ctx, model, opts) {
    const o = opts || {};
    const wear = o.wear || null;
    const K = crowdKit(T, wear);
    if (!K) return null;
    const low = ctx.quality === 'low';
    const touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const height = o.height || footing(model) || (() => 0);
    const logical = heightOf(model) || (() => 0);
    const walk = (o.walk || []).filter((sh) => !sh.lawn), solid = o.solid || [];   // 芝生の奥は歩く人の道すじにしない
    const rand = rng(o.seed || 101);
    const share = () => (IJC.Tourism3D && IJC.Tourism3D.peopleShare ? IJC.Tourism3D.peopleShare() : 1);
    const pick = (a) => a[Math.floor(rand() * a.length)];
    const blocked = (x, z, pad) => solid.some((sh) => (sh.rect
      ? x > sh.rect[0] - pad && x < sh.rect[2] + pad && z > sh.rect[1] - pad && z < sh.rect[3] + pad : inside(sh, x, z)));
    const free = (x, z, pad) => walk.some((sh) => inside(sh, x, z)) && !blocked(x, z, pad);
    const C = K.hi.clips;

    // 道すじ：[x0, z0, x1, z1]（長方形は長い向きに 2.6m ごと、線の形はその線）。通れない所の 0.7m 手前で切る
    const lines = [];
    walk.forEach((sh) => {
      if (sh.rect) {
        const [x0, z0, x1, z1] = sh.rect;
        const w = x1 - x0, d = z1 - z0;
        const along = w >= d;
        const short = along ? d : w;
        if (short < 1.6 || Math.max(w, d) < 5) return;
        const lanes = Math.max(1, Math.min(3, Math.floor(short / 2.6)));
        for (let k = 0; k < lanes; k++) {
          const f = (k + 0.5) / lanes;
          if (along) lines.push([x0 + 0.8, z0 + d * f, x1 - 0.8, z0 + d * f, short / lanes]);
          else lines.push([x0 + w * f, z0 + 0.8, x0 + w * f, z1 - 0.8, short / lanes]);
        }
      } else if (sh.seg && sh.r >= 0.8) {
        const [x0, z0, x1, z1] = sh.seg;
        if (Math.hypot(x1 - x0, z1 - z0) >= 5) lines.push([x0, z0, x1, z1, sh.r * 2]);
      }
    });
    const routes = [];
    lines.forEach(([x0, z0, x1, z1, width]) => {
      const L = Math.hypot(x1 - x0, z1 - z0);
      const steps = Math.max(2, Math.ceil(L / 0.5));
      let start = null;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
        const ok = free(x, z, 0.7);
        if (ok && start === null) start = t;
        if ((!ok || i === steps) && start !== null) {
          const t1 = ok ? t : (i - 1) / steps;
          if ((t1 - start) * L >= 4) {
            routes.push({ x0: x0 + (x1 - x0) * start, z0: z0 + (z1 - z0) * start, x1: x0 + (x1 - x0) * t1, z1: z0 + (z1 - z0) * t1,
              L: (t1 - start) * L, lane: Math.max(0, Math.min(0.9, width / 2 - 0.7)), width });
          }
          start = null;
        }
      }
    });
    routes.forEach((r) => {
      const mx = (r.x0 + r.x1) / 2, mz = (r.z0 + r.z1) / 2;
      const b = (o.busy || []).find((z) => mx >= z.rect[0] && mx <= z.rect[2] && mz >= z.rect[1] && mz <= z.rect[3]);
      r.w = r.L * (b ? b.k : 1);
      r.busy = !!b;
    });
    const total = routes.reduce((s, r) => s + r.L, 0);
    const weight = routes.reduce((s, r) => s + r.w, 0);
    const scale = low ? 0.35 : touch ? 0.6 : 1;
    const want = Math.round(Math.min(260, total / (o.spacing || 8)) * scale);
    const lin = new T.Color();
    const linear = (hex) => { lin.set(hex); return [lin.r, lin.g, lin.b]; };
    function person(staff, top, bottom) {
      const a = {
        skin: linear(pick(PAL.skin)), hair: linear(pick(PAL.hair)),
        top: linear(top != null ? top : staff ? pick(PAL.staff) : pick(PAL.top)),
        bottom: linear(bottom != null ? bottom : pick(PAL.bottom)), prop: linear(pick(PAL.prop)),
        sleeve: staff ? 1 : rand() < 0.4 ? 1 : 0, has: [0, 0, 0, 0], scale: 0.93 + rand() * 0.13,
        clip: 'idle', t: rand() * 10, prev: 'idle', pt: 0, fade: 1, x: 0, z: 0, yaw: 0
      };
      return a;
    }
    const actors = [];
    let eye = null;                                          // 直前のカメラ（visible の判定に使う）
    const shown = (a) => !o.visible || !eye || o.visible(a, eye) !== false;
    const dress = (a, spec) => { a.spec = spec; if (wear && wear.dress) wear.dress(a, rand, spec); return a; };
    const wearNames = wear ? Object.keys(wear.parts || {}) : [];
    const wearBits = (a) => (a.wear || []).reduce((n, k) => { const i = wearNames.indexOf(k); return i < 0 ? n : n | (16 << i); }, 0);
    function setClip(a, name, from0) {
      if (a.clip === name) return;
      a.prev = a.clip;
      a.pt = a.t;
      a.clip = name;
      a.t = from0 ? 0 : rand() * C[name].dur;
      a.fade = 0;
    }
    // 歩く人：観光客（カメラ・リュック）、買い物客（袋）、スマホを見る人、ふつうの人
    if (total > 0) {
      for (let i = 0; i < want; i++) {
        let s = rand() * weight, r = routes[0];
        for (const rr of routes) { if (s <= rr.w) { r = rr; break; } s -= rr.w; }
        const lane = (rand() * 2 - 1) * r.lane;
        const nx = -(r.z1 - r.z0) / r.L, nz = (r.x1 - r.x0) / r.L;
        const ok = [0.1, 0.5, 0.9].every((t) => free(r.x0 + (r.x1 - r.x0) * t + nx * lane, r.z0 + (r.z1 - r.z0) * t + nz * lane, 0.35));
        const a = person(false);
        const u = rand();
        a.kind = u < 0.3 ? 'tourist' : u < 0.58 ? 'shopper' : u < 0.7 ? 'phone' : 'plain';
        if (a.kind === 'tourist') { a.has[0] = 1; a.has[3] = rand() < 0.55 ? 1 : 0; }
        if (a.kind === 'shopper') a.has[2] = r.busy || rand() < 0.6 ? 1 : 0;
        if (a.kind === 'plain' && rand() < 0.25) a.has[3] = 1;
        Object.assign(a, { r, lane: ok ? lane : 0, nx, nz, s: rand() * r.L, dir: rand() < 0.5 ? 1 : -1,
          speed: K.walkSpeed * (0.82 + rand() * 0.36), wait: 0, look: 0, clip: 'walk', prev: 'walk' });
        if (rand() < 0.2) { a.wait = rand() * 5; a.clip = a.prev = 'idle'; }
        actors.push(dress(a, null));
      }
    }
    const placeWalker = (a) => {
      const r = a.r;
      const t = a.s / r.L;
      a.x = r.x0 + (r.x1 - r.x0) * t + a.nx * a.lane;
      a.z = r.z0 + (r.z1 - r.z0) * t + a.nz * a.lane;
      a.yaw = Math.atan2((r.x1 - r.x0) * a.dir, (r.z1 - r.z0) * a.dir) + a.look;
    };
    actors.forEach(placeWalker);
    const onRoad = (x, z) => !!(o.road && o.road(x, z));
    actors.forEach((a) => { if (a.wait > 0 && onRoad(a.x, a.z)) { a.wait = 0; a.clip = a.prev = 'walk'; } });
    // 立ち話の輪（広い道すじの端に 2〜3 人。お互いの方を向く）
    const groups = Math.round(total / 70 * scale);
    for (let g = 0, tries = 0; g < groups && tries < groups * 8; tries++) {
      const r = routes[Math.floor(rand() * routes.length)];
      if (!r || r.width < 3.6) continue;
      const t = 0.15 + rand() * 0.7;
      const side = rand() < 0.5 ? 1 : -1;
      const nx = -(r.z1 - r.z0) / r.L, nz = (r.x1 - r.x0) / r.L;
      const off = r.width / 2 - 0.75;
      const cx = r.x0 + (r.x1 - r.x0) * t + nx * off * side, cz = r.z0 + (r.z1 - r.z0) * t + nz * off * side;
      const n = rand() < 0.6 ? 2 : 3;
      const ring = [];
      for (let k = 0; k < n; k++) {
        const ang = rand() * 0.6 + (k / n) * Math.PI * 2;
        ring.push([cx + Math.sin(ang) * 0.5, cz + Math.cos(ang) * 0.5, ang + Math.PI]);
      }
      if (!ring.every(([x, z]) => free(x, z, 0.4) && !onRoad(x, z))) continue;
      ring.forEach(([x, z, yaw], k) => {
        const a = person(false);
        if (rand() < 0.3) a.has[3] = 1;
        Object.assign(a, { fixed: true, x, z, yaw, clip: k === n - 1 && rand() < 0.5 ? 'idle' : 'talk', cycle: ['talk', 'idle', 'talk'] });
        a.prev = a.clip;
        a.next = 4 + rand() * 8;
        actors.push(dress(a, null));
      });
      g++;
    }
    // 店の人・参拝の人・立っている人
    (o.stand || []).forEach((p) => {
      const pray = p.pose === 'pray';
      const clerk = !pray && (p.role === 'staff' || p.role === 'clerk' || p.clerk || blocked(p.x + Math.sin(p.ry || 0) * -1.2, p.z + Math.cos(p.ry || 0) * -1.2, 0) ||
        blocked(p.x, p.z, 1.0));
      const a = person(clerk, p.top, p.bottom);
      Object.assign(a, { fixed: true, x: p.x, z: p.z, yaw: p.ry || 0, keep: clerk || !!p.keep, clerk });
      // 店の中・台のうしろの人：売り台や棚の上ではなく、床に立つ
      if (typeof p.y === 'number') a.y = p.y;
      else if (!o.height && !walk.some((sh) => inside(sh, p.x, p.z))) a.y = snap(model, p.x, p.z, logical(p.x, p.z), 0.3);
      const held = !pray && !clerk && HOLD[p.pose];   // 第 5 期：決まった姿（写真を撮る・スマホ・立ち話・品定め）
      a.cycle = pray ? ['pray'] : clerk ? ['serve', 'idle', 'stock', 'idle', 'serve'] : held || ['idle', 'talk', 'idle', 'phone'];
      a.clip = a.prev = held ? held[0] : a.cycle[Math.floor(rand() * a.cycle.length)];
      a.next = pray ? 1e9 : 3 + rand() * 9;
      if (p.pose === 'photo') a.has[0] = 1;     // カメラ（写真の動きの間だけ手に持つ）
      if (a.clip === 'phone') a.has[1] = 1;
      actors.push(dress(a, p));
    });
    if (!actors.length) return null;
    // 人の数の設定で残す順番（ばらばらに減るよう、決まった乱数で）
    actors.forEach((a) => { a.lot = rand(); a.home = a.yaw; });

    const near = Math.min(o.near || 42, (scene.fog && scene.fog.far) || 80);
    const maxDraw = Math.max(4, Math.round((o.max || 40) * (low ? 0.4 : touch ? 0.65 : 1)));
    const hiMax = Math.min(maxDraw, Math.round((o.hi || 10) * (low ? 0.3 : touch ? 0.6 : 1)));
    const hiNear = low ? 8 : touch ? 11 : 15;
    const budget = (o.budget || 40000) * (low ? 0.5 : 1);   // 一度に描く人の三角形の上限
    const matHi = vatMaterial(T, K.hi), matLo = vatMaterial(T, K.lo);
    if (o.tone) [matHi, matLo].forEach((m) => m.color.setRGB(...o.tone));   // 店の明かりの下にいる人など、明るさと色みを足す
    const meshHi = vatMesh(T, K.hi, matHi, Math.max(1, hiMax));
    const meshLo = vatMesh(T, K.lo, matLo, Math.max(1, maxDraw));
    meshHi.name = 'crowd'; meshLo.name = 'crowd-far';
    ctx.add(meshHi); ctx.add(meshLo);

    const mtx = new T.Matrix4(), q = new T.Quaternion(), pos = new T.Vector3(), scl = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    const fwd = new T.Vector3();
    const rows = new Float32Array(3);
    let last = performance.now();
    const vis = [];
    const shopSide = (a) => {          // 店先：左右 2.4m 以内に通れない所（店・屋台）がある側
      const dx = (a.r.x1 - a.r.x0) / a.r.L * a.dir, dz = (a.r.z1 - a.r.z0) / a.r.L * a.dir;
      for (const side of [1, -1]) {
        const lx = dz * side, lz = -dx * side;      // 進む向きの左（side 1）・右
        for (const d of [1.2, 1.8, 2.4]) if (blocked(a.x + lx * d, a.z + lz * d, 0)) return side;
      }
      return 0;
    };
    function stopWalker(a) {
      let clip = 'idle', wait = 1 + rand() * 2, look = (rand() < 0.5 ? 1 : -1) * 0.6;
      if (a.kind === 'shopper') {
        const side = shopSide(a);
        if (side) { clip = 'shop'; wait = 5 + rand() * 6; look = side * Math.PI / 2; } else { wait = 2 + rand() * 3; }
      } else if (a.kind === 'tourist' && rand() < 0.75) {
        clip = 'photo'; wait = 4 + rand() * 5; look = pick([0, Math.PI / 2, -Math.PI / 2, 0.5, -0.5]);
      } else if (a.kind === 'phone' || rand() < 0.08) {
        clip = 'phone'; wait = 4 + rand() * 6; look = (rand() - 0.5) * 0.8;
      }
      a.wait = wait;
      a.look = look;
      setClip(a, clip, clip === 'shop');
      placeWalker(a);
    }
    // 第 5 期：時間はエンジンの毎フレームの処理（scene.userData.updates）で進める（止めている間は止まり、テストの tick でも進む）
    const external = !!(IJC.Tourism3D && IJC.Tourism3D.peopleLevel);
    let pending = 0;
    if (external) (scene.userData.updates = scene.userData.updates || []).push((d) => { pending = Math.min(5, pending + d); });
    function step(camera) {
      const now = performance.now();
      let dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (external) { dt = pending; pending = 0; }
      const cam = camera.position;
      eye = camera;
      const thin = scene.userData.detail || 1;   // 重いとき（エンジンが決める）は、細かい形の人を減らす
      camera.getWorldDirection(fwd);
      const fl = Math.hypot(fwd.x, fwd.z) || 1;
      const advance = (dt) => {
        for (const a of actors) {
          if (a.talk) {                       // 話しかけられる人：立ち止まってこちらを向く
            const want = Math.atan2(cam.x - a.x, cam.z - a.z) - a.yaw;
            a.yaw += Math.atan2(Math.sin(want), Math.cos(want)) * Math.min(1, dt * 6);
            if (a.clip !== 'idle' && a.clip !== 'talk') setClip(a, 'idle');
            if (!reduce) { a.fade = Math.min(1, a.fade + dt / 0.4); a.pt += dt; a.t += dt; }
            a.turned = true;
            continue;
          }
          if (a.turned) {                     // 話が終わったら元の向きへ
            a.turned = false;
            if (a.fixed) a.yaw = a.home; else placeWalker(a);
          }
          if (reduce) continue;
          a.fade = Math.min(1, a.fade + dt / 0.4);
          a.pt += dt;
          if (a.fixed) {
            a.t += dt;
            a.next -= dt;
            if (a.next <= 0) {
              const c = a.cycle[Math.floor(rand() * a.cycle.length)];
              const pr = a.clip;
              setClip(a, c, c !== 'idle' && c !== 'talk');
              if (pr !== a.clip) a.has[1] = c === 'phone' ? 1 : 0;
              a.next = c === 'serve' || c === 'stock' || c === 'cook' || c === 'call' ? C[c].dur * (1 + Math.floor(rand() * 2)) : 4 + rand() * 8;
            }
            continue;
          }
          if (a.wait > 0) {
            a.t += dt;
            a.wait -= dt;
            if (a.wait <= 0) { a.look = 0; setClip(a, 'walk'); placeWalker(a); }
            continue;
          }
          if (a.clip !== 'walk') setClip(a, 'walk');
          const s0 = a.s, ox = a.x, oz = a.z;
          a.s += a.dir * a.speed * dt;
          if (o.closed) {   // 第 5 期：赤信号の横断歩道には入らず、手前で待つ
            placeWalker(a);
            const atEnd = s0 <= 1e-3 || s0 >= a.r.L - 1e-3;   // 道すじの端（横断歩道の両はし）で待っている人も、閉じている間は渡らない
            if (o.closed(a.x, a.z) && (atEnd || !o.closed(ox, oz))) {
              a.s = s0;
              placeWalker(a);
              a.wait = 0.8 + rand() * 0.6;
              setClip(a, 'idle');
              continue;
            }
          }
          a.t += dt * a.speed / K.walkSpeed;   // 足がすべらない速さ
          if (a.s <= 0 || a.s >= a.r.L) {
            a.s = Math.max(0, Math.min(a.r.L, a.s));
            a.dir = -a.dir;
            a.wait = 0.8 + rand() * 1.6;
            setClip(a, 'idle');
          } else if (rand() < dt * (a.kind === 'shopper' ? 0.14 : a.kind === 'tourist' ? 0.07 : a.kind === 'phone' ? 0.08 : 0.03) && !onRoad(a.x, a.z)) {
            placeWalker(a);
            stopWalker(a);
            continue;
          }
          placeWalker(a);
        }
      };
      if (external) { let left = dt; while (left > 1e-4) { const d = Math.min(0.1, left); advance(d); left -= d; } } else advance(dt);
      // 見ている向きの、近い人から描く（後ろの人は 4m より近いときだけ）。近い hiMax 人は細かい形
      vis.length = 0;
      const sh = share();
      for (const a of actors) {
        if (!a.keep && a.lot >= sh) continue;        // 人の数の設定（店の人は残す）
        if (!shown(a)) continue;
        const dx = a.x - cam.x, dz = a.z - cam.z;
        const d = Math.hypot(dx, dz);
        if (d < near && (d < 4 || (dx * fwd.x + dz * fwd.z) / fl > d * 0.35)) vis.push([d, a]);
      }
      vis.sort((p1, p2) => p1[0] - p2[0]);
      if (vis.length > maxDraw) vis.length = maxDraw;
      let nh = 0, nl = 0, used = 0;
      for (const [d, a] of vis) {
        const hi = nh < hiMax * thin && d < hiNear * thin;
        used += hi ? K.hi.triangles : K.lo.triangles;
        if (used > budget) break;
        const m = hi ? meshHi : meshLo;
        const i = hi ? nh++ : nl++;
        const at = m.userData.at;
        // 足元の高さ：段差ではなめらかに近づける。動いていない人は計算し直さない
        if (a.gx !== a.x || a.gz !== a.z) {
          a.floor = a.fixed && a.y !== undefined ? a.y : height(a.x, a.z);
          a.gx = a.x; a.gz = a.z;
        }
        if (a.fy === undefined || a.fixed || Math.abs(a.floor - a.fy) > 1) a.fy = a.floor;
        else a.fy += (a.floor - a.fy) * Math.min(1, dt * 12);
        pos.set(a.x, a.fy + 0.01, a.z);
        q.setFromAxisAngle(up, a.yaw);
        // カメラと重なった人は描かない（体の内側が破片のように見える）
        scl.setScalar(Math.hypot(a.x - camera.position.x, a.z - camera.position.z) < 0.42 ? 1e-4 : a.scale);
        m.setMatrixAt(i, mtx.compose(pos, q, scl));
        vatRows(C[a.clip], a.t, rows, 0);
        at.aA.setXYZW(i, rows[0], rows[1], rows[2], a.fade < 1 ? 1 - a.fade : 0);
        vatRows(C[a.prev], a.pt, rows, 0);
        at.aB.setXYZ(i, rows[0], rows[1], rows[2]);
        if (!a.pc) a.wb = wearBits(a);
        if (!a.pc) a.pc = [packC(a.skin), packC(a.hair), packC(a.top), packC(a.bottom), packC(a.prop)];
        at.aCol.setXYZW(i, a.pc[0], a.pc[1], a.pc[2], a.pc[3]);
        const now2 = a.fade < 0.5 ? a.prev : a.clip;   // カメラ・スマホはその動きの間だけ手に持つ
        const bits = (a.has[0] && now2 === 'photo' ? 1 : 0) + (now2 === 'phone' ? 2 : 0) + a.has[2] * 4 + a.has[3] * 8 + a.wb;
        at.aExt.setXYZW(i, a.pc[4], a.sleeve, bits, 0);
      }
      [[meshHi, nh], [meshLo, nl]].forEach(([m, n]) => {
        m.count = n;
        m.visible = n > 0;
        if (!n) return;
        m.instanceMatrix.needsUpdate = true;
        Object.values(m.userData.at).forEach((x) => { x.needsUpdate = true; });
      });
    }
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      step(camera);
      if (prev) prev.call(this, renderer, sc, camera, target);
    };
    // 話せる人（エンジンの updateTalk が呼ぶ）：立っている人・店の人は 3.2 m、歩いている人は目の前 1.7 m。今の相手は少し離れるまで続ける
    (scene.userData.talkers = scene.userData.talkers || []).push((p, yaw, current) => {
      const sh = share(), fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      let best = null, bd = Infinity;
      for (const a of actors) {
        const dx = a.x - p.x, dz = a.z - p.z;
        if (dx > 4 || dx < -4 || dz > 4 || dz < -4 || (!a.keep && a.lot >= sh)) continue;
        const d = Math.hypot(dx, dz), mine = a === current;
        const still = a.fixed || a.wait > 0;
        if (d > (still ? 3.2 : 1.7) + (mine ? 0.6 : 0)) continue;
        if (d > 0.8 && dx * fx + dz * fz < d * (mine ? 0 : 0.35)) continue;         // 見ている向きの人だけ
        if (a.cycle && a.cycle[0] === 'pray') continue;                            // お参りの人には話しかけない
        if (!mine && onRoad(a.x, a.z)) continue;
        if (!shown(a)) continue;
        const score = mine ? d - 1 : d;
        if (score < bd) { bd = score; best = a; }
      }
      return best ? { kind: best.clerk ? 'shop' : 'person', d: bd, actor: best } : null;
    });
    return { actors, routes, meshes: [meshHi, meshLo], triangles: K.hi.triangles };
  }


  // ---------- 第 5 期：道路を走る車と信号機（形は tools/blender/fields/traffic_kit.py → traffic.model.js） ----------
  /**
   * 頂点の材質 12（車体の塗装）に車ごとの色（aPaint）を掛け、13〜17（信号の灯）は今の灯（aLamp）だけ明るくする
   */
  function trafficMaterial(T) {
    const m = new T.MeshLambertMaterial({ vertexColors: true });
    m.onBeforeCompile = (shader) => {
      shader.vertexShader = 'attribute vec3 aPaint;\nattribute float aLamp;\nattribute float mat;\n' + shader.vertexShader.replace(
        '#include <color_vertex>',
        '#include <color_vertex>\n  if (mat > 11.5 && mat < 12.5) vColor.rgb *= aPaint;\n' +
        '  else if (mat > 12.5) vColor.rgb *= abs(mat - aLamp) < 0.5 ? 2.6 : 0.22;');
    };
    m.customProgramCacheKey = () => 'ijc-traffic-1';
    return m;
  }

  /**
   * 車を道に沿って走らせ、信号を動かす。opts：
   *   lanes：[{ path: [[x, z], ...]（走る向きの順。端まで行くと始めに戻る）, cars（台数）, speed（m/秒）,
   *            stops: [{ at: [x, z], group: 'A' | 'B' }]（停止線。その組の信号が青でないと止まる）, bus（バスの割合） }]
   *   signals：[{ kind: 'car' | 'walk', x, z, ry（灯の面の向き。0 で +z）, group, y（台の高さ） }]
   *     walk の信号は group の車の信号が青の間だけ青（終わりの 3 秒は点滅）。横断歩道は B の組にすると、車（A）が止まる間に渡れる
   *   cycle：{ A: 青の秒, B: 青の秒 }（黄 3 秒、全部赤 2 秒をはさむ）、height（(x, z) → 地面の高さ）、seed、near（描く距離）、
   *   avoid（街の人の一覧。道に入った人の手前でも止まる）。返り値の state(group) で今の信号（'g'・'y'・'r'）がわかる
   * 車は前の車・停止線・道に立っている人（カメラ）の手前で止まる。人の数の設定とは関係なく走る
   */
  /** まっすぐな道の車線（x0 → x1 を z で走る。stop は停止線の x） */
  function road(x0, x1, z, o) {
    return Object.assign({ path: [[x0, z], [x1, z]], stops: o && o.stop !== undefined ? [{ at: [o.stop, z], group: o.group || 'A' }] : [] }, o || {});
  }

  function traffic(T, scene, ctx, opts) {
    const model = IJC.FieldModels.traffic;
    const o = opts || {};
    if (!model || !o.lanes || !o.lanes.length) return null;
    const rand = rng(o.seed || 7);
    const low = ctx.quality === 'low';
    const height = o.height || (() => 0);
    const near = Math.min(o.near || 90, (scene.fog && scene.fog.far) || 120);
    const cyc = Object.assign({ A: 20, B: 12 }, o.cycle || {});
    const P = cyc.A + 5 + cyc.B + 5;
    const avoid = o.avoid || null;    // 街の人（crowd の actors。x, z を持つ）
    const mat = trafficMaterial(T);
    const make = (name, n) => {
      const g = geometry(T, model, name).clone();
      g.setAttribute('aPaint', new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3));
      g.setAttribute('aLamp', new T.InstancedBufferAttribute(new Float32Array(n), 1));
      const mesh = new T.InstancedMesh(g, mat, Math.max(1, n));
      mesh.frustumCulled = false;
      mesh.count = 0;
      mesh.name = 'traffic-' + name;
      scene.add(mesh);
      return mesh;
    };
    // 道（長さの累計）と停止線の位置
    const lanes = o.lanes.map((l) => {
      const pts = l.path;
      const cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const L = cum[cum.length - 1];
      const at = (s, out) => {
        s = ((s % L) + L) % L;
        let i = 1;
        while (i < pts.length - 1 && cum[i] < s) i++;
        const k = (s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
        out.x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k;
        out.z = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k;
        out.dx = (pts[i][0] - pts[i - 1][0]) / Math.max(1e-6, cum[i] - cum[i - 1]);
        out.dz = (pts[i][1] - pts[i - 1][1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
        return out;
      };
      const proj = ([x, z]) => {      // 点に最も近い道の位置（m）
        let best = 0, bd = Infinity;
        for (let i = 1; i < pts.length; i++) {
          const ax = pts[i - 1][0], az = pts[i - 1][1], bx = pts[i][0], bz = pts[i][1];
          const len2 = (bx - ax) ** 2 + (bz - az) ** 2;
          const k = len2 ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / len2)) : 0;
          const d = Math.hypot(ax + (bx - ax) * k - x, az + (bz - az) * k - z);
          if (d < bd) { bd = d; best = cum[i - 1] + k * Math.sqrt(len2); }
        }
        return best;
      };
      return { L, at, speed: l.speed || 8, stops: (l.stops || []).map((st) => ({ s: proj(st.at), group: st.group || 'A' })),
        n: Math.max(1, Math.round((l.cars || 3) * (low ? 0.6 : 1))), bus: l.bus || 0 };
    });
    const KINDS = ['car-sedan', 'car-kei', 'car-bus'];
    const PAINTS = [[0.95, 0.95, 0.94], [0.1, 0.1, 0.11], [0.55, 0.57, 0.6], [0.72, 0.12, 0.1], [0.16, 0.24, 0.42],
      [0.92, 0.92, 0.9], [0.3, 0.32, 0.3], [0.85, 0.7, 0.25], [0.95, 0.95, 0.94], [0.45, 0.5, 0.55]];
    const BUS_PAINTS = [[0.9, 0.9, 0.86], [0.2, 0.45, 0.7], [0.75, 0.3, 0.25]];
    const cars = [];
    lanes.forEach((ln, li) => {
      for (let k = 0; k < ln.n; k++) {
        const kind = rand() < ln.bus ? 2 : rand() < 0.38 ? 1 : 0;
        const size = model.sizes[KINDS[kind]];
        cars.push({ ln, li, kind, len: size[1], s: (ln.L * (k + rand() * 0.5)) / ln.n, v: ln.speed * (0.6 + rand() * 0.4),
          vmax: ln.speed * (0.85 + rand() * 0.25), paint: kind === 2 ? BUS_PAINTS[k % 3] : PAINTS[Math.floor(rand() * PAINTS.length)] });
      }
    });
    const counts = [0, 0, 0];
    cars.forEach((c) => counts[c.kind]++);
    const meshes = KINDS.map((k, i) => make(k, counts[i]));
    const sigs = (o.signals || []).filter((sg) => sg.kind === 'car' || sg.kind === 'walk');
    const sigMesh = { car: make('sig-car', sigs.filter((sg) => sg.kind === 'car').length), walk: make('sig-walk', sigs.filter((sg) => sg.kind === 'walk').length) };

    const state = (group, t) => {   // 'g'（青）・'y'（黄）・'r'（赤）
      const a0 = group === 'A' ? 0 : cyc.A + 5, g = group === 'A' ? cyc.A : cyc.B;
      const u = ((t - a0) % P + P) % P;
      return u < g ? 'g' : u < g + 3 ? 'y' : 'r';
    };
    const mtx = new T.Matrix4(), q = new T.Quaternion(), pos = new T.Vector3(), scl = new T.Vector3(1, 1, 1), up = new T.Vector3(0, 1, 0);
    const pt = {};
    let last = performance.now();
    // 信号は動かないので、置く所を 1 回だけ決める
    const placeSig = () => {
      const idx = { car: 0, walk: 0 };
      sigs.forEach((sg) => {
        const m = sigMesh[sg.kind];
        const i = idx[sg.kind]++;
        pos.set(sg.x, (sg.y || 0) + height(sg.x, sg.z), sg.z);
        q.setFromAxisAngle(up, sg.ry || 0);
        m.setMatrixAt(i, mtx.compose(pos, q, scl));
      });
      Object.values(sigMesh).forEach((m) => { m.count = idx[m.name === 'traffic-sig-car' ? 'car' : 'walk']; m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; });
    };
    placeSig();
    // 時間はエンジンの毎フレームの処理（scene.userData.updates）で進める：止めている間は車も止まり、テストの tick でも進む
    let clock = 0;
    const cam = { x: 0, z: 0 };
    function simulate(dt, now, player) {
      clock += dt;
      if (player) { cam.x = player.x; cam.z = player.z; }
      const t = clock;
      // 信号の灯
      const idx = { car: 0, walk: 0 };
      sigs.forEach((sg) => {
        const st = state(sg.group || 'A', t);
        let lamp;
        if (sg.kind === 'car') lamp = st === 'g' ? 13 : st === 'y' ? 14 : 15;
        else lamp = st === 'g' ? 16 : st === 'y' ? ((t * 2) % 1 < 0.5 ? 16 : 0) : 17;   // 青の終わりは点滅
        sigMesh[sg.kind].geometry.attributes.aLamp.setX(idx[sg.kind]++, lamp);
      });
      Object.values(sigMesh).forEach((m) => { m.geometry.attributes.aLamp.needsUpdate = true; });
      // 車：前の車・停止線・道に立つ人の手前で止まる
      for (const c of cars) {
        const ln = c.ln;
        let want = c.vmax;
        let gap = Infinity;
        for (const d of cars) {
          if (d === c || d.ln !== ln) continue;
          let ds = d.s - c.s;
          if (ds <= 0) ds += ln.L;
          gap = Math.min(gap, ds - (d.len + c.len) / 2);
        }
        want = Math.min(want, Math.max(0, (gap - 2.2) * 0.9));
        const front = c.s + c.len / 2;
        for (const st of ln.stops) {
          let ds = st.s - front;
          if (ds < -0.5) ds += ln.L;
          if (ds < 0 || ds > 40) continue;
          const sg = state(st.group, t);
          if (sg === 'g') continue;
          if (sg === 'y' && ds < (c.v * c.v) / (2 * 6)) continue;   // 黄で止まれない近さなら行く
          want = Math.min(want, Math.max(0, (ds - 0.6) * 0.8));
        }
        ln.at(c.s, pt);
        const px = cam.x - pt.x, pz = cam.z - pt.z;
        const along = px * pt.dx + pz * pt.dz, side = Math.abs(px * pt.dz - pz * pt.dx);
        if (along > 0 && along < 12 && side < 2.0) want = Math.min(want, Math.max(0, (along - c.len / 2 - 1.8) * 0.9));
        if (avoid) for (const a of avoid) {     // 道を渡っている街の人
          const ax = a.x - pt.x, az = a.z - pt.z;
          const al = ax * pt.dx + az * pt.dz;
          if (al > 0 && al < 12 && Math.abs(ax * pt.dz - az * pt.dx) < 1.8) want = Math.min(want, Math.max(0, (al - c.len / 2 - 1.8) * 0.9));
        }
        const acc = want > c.v ? 2.2 : 5.5;
        c.v += Math.max(-acc * dt, Math.min(acc * dt, want - c.v));
        c.s = (c.s + c.v * dt) % ln.L;
      }
    }
    function draw(camera) {
      const cp = camera.position;
      if (!external) {   // エンジンが updates を呼ばないとき（古いエンジン）は、描くときに時間を進める
        const now = performance.now();
        simulate(Math.min(0.1, (now - last) / 1000), now, cp);
        last = now;
      }
      // 近い車だけ描く（90m 以内）
      const n = [0, 0, 0];
      for (const c of cars) {
        c.ln.at(c.s, pt);
        const dx = pt.x - cp.x, dz = pt.z - cp.z;
        if (dx * dx + dz * dz > near * near) continue;
        const m = meshes[c.kind];
        const i = n[c.kind]++;
        pos.set(pt.x, height(pt.x, pt.z) + 0.01, pt.z);
        q.setFromAxisAngle(up, Math.atan2(pt.dx, pt.dz));
        m.setMatrixAt(i, mtx.compose(pos, q, scl));
        m.geometry.attributes.aPaint.setXYZ(i, c.paint[0], c.paint[1], c.paint[2]);
      }
      meshes.forEach((m, k) => {
        m.count = n[k];
        m.visible = n[k] > 0;
        if (!n[k]) return;
        m.instanceMatrix.needsUpdate = true;
        m.geometry.attributes.aPaint.needsUpdate = true;
      });
    }
    const external = !!(IJC.Tourism3D && IJC.Tourism3D.peopleLevel);   // 第 5 期のエンジン（updates を呼ぶ）
    if (external) (scene.userData.updates = scene.userData.updates || []).push(simulate);
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      draw(camera);
      if (prev) prev.call(this, renderer, sc, camera, target);
    };
    const keeper = new T.Object3D();
    keeper.name = 'traffic-dispose';
    keeper.geometry = { dispose() { meshes.concat(Object.values(sigMesh)).forEach((m) => m.geometry.dispose()); mat.dispose(); } };
    scene.add(keeper);
    const api = { cars, lanes, signals: sigs, state: (g) => state(g, clock), meshes,
      /** テスト用：車の今の位置・向き（x, z, 向きの x・z, 速さ） */
      where: () => cars.map((c) => { c.ln.at(c.s, pt); return { lane: c.li, x: +pt.x.toFixed(1), z: +pt.z.toFixed(1), dx: +pt.dx.toFixed(2), dz: +pt.dz.toFixed(2), v: +c.v.toFixed(1) }; }) };
    IJC.FieldModel.lastTraffic = api;   // テスト・確認用（今のステージの車）
    return api;
  }

  // ---------- 第 4 期：奈良公園の鹿（骨で動く形。tools/blender/fields/deer_rig.py） ----------
  /**
   * model.deer（形と動き）と model.herd（[x, z, 向き, 姿, 大きさ, 歩いて行ける所]）の鹿を動かす。描画は近く・遠くの 2 回。
   * 座っている鹿（rest）はずっと座ったまま首と耳を動かす。ほかは立つ・見回す・草を食べるを繰り返し、道から離れた鹿は
   * ときどき近くの決まった所（Blender で道・建物・木から離れていることを確かめた点）までゆっくり歩く。
   * 道の近くの鹿は歩かない（遊ぶ人がぶつかる「通れない場所」の位置が変わらない）。雄は角を出す
   */
  function herd(T, scene, ctx, model) {
    const data = model && model.deer;
    const list = model && model.herd;
    if (!data || !list || !list.length) return null;
    const low = ctx.quality === 'low';
    const touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const height = heightOf(model) || (() => 0);
    if (!model._deerVat) model._deerVat = { hi: bakeVat(T, data, data.hi, false), lo: bakeVat(T, data, data.lo, false) };
    const V = model._deerVat;
    const C = V.hi.clips;
    const rand = rng(77);
    const deer = list.map(([x, z, ry, kind, s, pts]) => ({
      x, z, yaw: ry, s, kind, home: [x, z], pts: pts || [], stag: kind === 'stag' ? 1 : 0,
      clip: kind === 'rest' ? 'rest' : kind === 'graze' ? 'graze' : 'stand', prev: null, t: rand() * 8, pt: 0, fade: 1,
      next: 2 + rand() * 10, target: null
    }));
    deer.forEach((d) => { d.prev = d.clip; });
    const near = Math.min(70, (scene.fog && scene.fog.far) || 80);
    const hiNear = low ? 10 : touch ? 14 : 20;
    const cap = list.length;
    const matHi = vatMaterial(T, V.hi, true), matLo = vatMaterial(T, V.lo, true);
    const meshHi = vatMesh(T, V.hi, matHi, cap), meshLo = vatMesh(T, V.lo, matLo, cap);
    meshHi.name = 'deer'; meshLo.name = 'deer-far';
    ctx.add(meshHi); ctx.add(meshLo);
    function setClip(d, name) {
      if (d.clip === name) return;
      d.prev = d.clip;
      d.pt = d.t;
      d.clip = name;
      d.t = name === 'walk' ? rand() : 0;
      d.fade = 0;
    }
    function decide(d) {
      if (d.kind === 'rest') { d.next = 1e9; return; }
      const u = rand();
      if (d.pts.length && u < 0.22) {             // 近くの決まった所か、元の所へ歩く
        const atHome = Math.hypot(d.x - d.home[0], d.z - d.home[1]) < 0.3;
        d.target = atHome ? d.pts[Math.floor(rand() * d.pts.length)] : d.home;
        setClip(d, 'walk');
        d.next = 30;
        return;
      }
      const c = u < 0.55 ? 'graze' : u < 0.8 ? 'stand' : 'look';
      setClip(d, c);
      d.next = c === 'look' ? C.look.dur : c === 'graze' ? 6 + rand() * 14 : 4 + rand() * 6;
    }
    const mtx = new T.Matrix4(), q = new T.Quaternion(), pos = new T.Vector3(), scl = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    const fwd = new T.Vector3();
    const rows = new Float32Array(3);
    const vis = [];
    let last = performance.now();
    function step(camera) {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!reduce) {
        for (const d of deer) {
          d.fade = Math.min(1, d.fade + dt / 0.6);
          d.pt += dt;
          d.t += dt;
          d.next -= dt;
          if (d.clip === 'walk' && d.target) {
            const dx = d.target[0] - d.x, dz = d.target[1] - d.z;
            const dist = Math.hypot(dx, dz);
            if (dist < 0.08) {
              d.target = null;
              d.next = 0;
            } else {
              const want = Math.atan2(-dz, dx);      // 前（+x）を target の方へ
              let diff = ((want - d.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
              const turn = Math.max(-1.1 * dt, Math.min(1.1 * dt, diff));
              d.yaw += turn;
              diff -= turn;
              const sp = data.walkSpeed * Math.max(0.25, Math.cos(diff)) * d.s;
              const stepLen = Math.min(dist, sp * dt);
              d.x += Math.cos(d.yaw) * stepLen;
              d.z -= Math.sin(d.yaw) * stepLen;
              d.t += dt * (Math.max(0.25, Math.cos(diff)) - 1);   // ゆっくりのときは足もゆっくり
            }
          }
          if (d.next <= 0) decide(d);
        }
      }
      const cam = camera.position;
      camera.getWorldDirection(fwd);
      const fl = Math.hypot(fwd.x, fwd.z) || 1;
      vis.length = 0;
      for (const d of deer) {
        const dx = d.x - cam.x, dz = d.z - cam.z;
        const dd = Math.hypot(dx, dz);
        if (dd < near && (dd < 5 || (dx * fwd.x + dz * fwd.z) / fl > dd * 0.3)) vis.push([dd, d]);
      }
      vis.sort((a, b) => a[0] - b[0]);
      let nh = 0, nl = 0;
      for (const [dd, d] of vis) {
        const hi = dd < hiNear;
        const m = hi ? meshHi : meshLo;
        const i = hi ? nh++ : nl++;
        const at = m.userData.at;
        pos.set(d.x, height(d.x, d.z), d.z);
        q.setFromAxisAngle(up, d.yaw);
        scl.setScalar(d.s);
        m.setMatrixAt(i, mtx.compose(pos, q, scl));
        vatRows(C[d.clip], d.t, rows, 0);
        at.aA.setXYZW(i, rows[0], rows[1], rows[2], d.fade < 1 ? 1 - d.fade : 0);
        vatRows(C[d.prev], d.pt, rows, 0);
        at.aB.setXYZ(i, rows[0], rows[1], rows[2]);
        at.aExt.setXYZW(i, 0, 0, d.stag, 0);
      }
      [[meshHi, nh], [meshLo, nl]].forEach(([m, n]) => {
        m.count = n;
        m.visible = n > 0;
        if (!n) return;
        m.instanceMatrix.needsUpdate = true;
        m.userData.at.aA.needsUpdate = true;
        m.userData.at.aB.needsUpdate = true;
        m.userData.at.aExt.needsUpdate = true;
      });
    }
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      step(camera);
      if (prev) prev.call(this, renderer, sc, camera, target);
    };
    return { deer, meshes: [meshHi, meshLo] };
  }

  IJC.FieldModel = { snap, footing, withLawn, load, geometry, merge, draw, backdrop, withLayout, people, crowd, herd, traffic, road, bakeVat, vatMaterial, vatMesh, vatRows };
})();
