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
    float line(float v, float w, float fw) { float d = abs(fract(v) - 0.5); return smoothstep(0.5 - w - fw, 0.5 - w, d); }
    float surface(float m, vec3 n) {
      bool isFlat = abs(n.y) > 0.72;
      vec3 t = normalize(vec3(-n.z, 0.0, n.x) + vec3(1e-4, 0.0, 0.0));
      vec2 uv = isFlat ? vWp.xz : vec2(dot(vWp, t), vWp.y);
      float fw = length(fwidth(uv));
      float k = 1.0;
      if (m < 1.5) {                       // 1 瓦：横の段と、縦の溝（屋根の傾きの向きに）
        float row = isFlat ? 0.0 : line(vWp.y * 3.6, 0.36, fw * 3.6);
        float groove = line(dot(vWp, t) * 3.4, 0.38, fw * 3.4);
        k = 1.0 - 0.2 * row - 0.13 * groove;
      } else if (m < 2.5) {                // 2 漆喰：ゆるいむら
        k = 0.95 + 0.07 * vnoise(uv * 1.3) - 0.03 * vnoise(uv * 7.0);
      } else if (m < 3.5) {                // 3 木：板の継ぎ目と木目
        float plank = line(uv.x * 4.0, 0.47, fw * 4.0);
        k = 0.9 + 0.08 * sin(uv.x * 40.0 + vnoise(uv * vec2(3.0, 0.6)) * 6.0) - 0.16 * plank;
      } else if (m < 4.5) {                // 4 石：段をずらした石の目地と、石ごとの色
        vec2 s = uv * vec2(1.6, 2.4);
        s.x += step(1.0, mod(floor(s.y), 2.0)) * 0.5;
        vec2 c = floor(s);
        float j = max(line(s.x, 0.44, fw * 1.6), line(s.y, 0.42, fw * 2.4));
        k = 0.86 + 0.2 * h21(c) - 0.3 * j;
      } else if (m < 5.5) {                // 5 石だたみ：0.6 m の目地
        vec2 s = uv / 0.6; vec2 c = floor(s);
        float j = max(line(s.x, 0.46, fw / 0.6), line(s.y, 0.46, fw / 0.6));
        k = 0.9 + 0.14 * h21(c) - 0.22 * j;
      } else if (m < 6.5) {                // 6 水：ゆらぎと光
        float w = sin(vWp.x * 1.7 + uTime * 1.1) * sin(vWp.z * 1.3 - uTime * 0.8) + 0.5 * sin((vWp.x + vWp.z) * 3.1 + uTime * 1.7);
        k = 0.93 + 0.07 * w + 0.12 * smoothstep(1.2, 1.45, w);
      } else if (m < 7.5) {                // 7 葉：明るさのむら
        k = 0.82 + 0.3 * vnoise(vWp.xz * 1.7 + vWp.y * 1.3);
      } else if (m < 8.5) {                // 8 ガラス：上が明るい映り込みと、桟
        k = 0.85 + 0.35 * smoothstep(0.2, 1.0, fract(vWp.y * 0.36 + 0.1)) - 0.25 * line(uv.x * 1.2, 0.46, fw * 1.2);
      } else if (m < 9.5) {                // 9 芝・土：むら
        k = 0.88 + 0.16 * vnoise(vWp.xz * 0.6) + 0.08 * vnoise(vWp.xz * 4.0);
      } else if (m < 10.5) {               // 10 金属の波板
        k = 0.92 + 0.1 * sin(uv.x * 30.0);
      } else {                             // 11 外壁のタイル（細かい目地）
        vec2 s = uv * vec2(4.0, 6.0);
        k = 0.95 + 0.06 * h21(floor(s)) - 0.12 * max(line(s.x, 0.45, fw * 4.0), line(s.y, 0.42, fw * 6.0));
      }
      return mix(k, 1.0, clamp(fw * 1.2 - 0.15, 0.0, 1.0));
    }`;
  const time = { value: 0 };
  function surfaced(material) {
    if (material.userData.surface) return material;
    material.userData.surface = true;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = time;
      shader.vertexShader = SURFACE_VERT + '\n' + shader.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\n  vMat = mat;\n  vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      shader.fragmentShader = SURFACE_FRAG + '\n' + shader.fragmentShader.replace('#include <color_fragment>',
        '#include <color_fragment>\n  if (vMat > 0.5) diffuseColor.rgb *= surface(floor(vMat + 0.5), normalize(cross(dFdx(vWp), dFdy(vWp))));');
    };
    material.customProgramCacheKey = () => 'ijc-surface-1';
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
    const STONE = model.stone || {};
    Object.entries(model.scatter || {}).forEach(([name, rows]) => {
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

    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      const p = camera.position;
      const fogEnd = (scene.fog && scene.fog.far) || 80;
      const near = Math.min(fogEnd, low ? 28 : 48); // 細部を描く距離
      time.value = (performance.now() / 1000) % 1000;
      for (const [m, c, r, extra] of culled) {
        m.visible = Math.hypot(c.x - p.x, c.z - p.z) - r < (extra === null ? near : fogEnd + extra);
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
      const m = new T.Mesh(geometry(T, model, name), far);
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
    if (!model || !model.layout || !model.layout.heights) return null;
    if (!model._height) {
      const zones = model.layout.walk.filter((sh) => sh.h !== undefined);
      model._height = (x, z) => {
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
  function withLayout(base, id, extra) {
    const L = Object.assign({}, base, extra);
    Object.defineProperty(L, 'heightAt', { // 坂と段のある地図だけ（モデルの layout.heights が true）
      enumerable: true,
      configurable: true,
      get() { return heightOf(IJC.FieldModels[id]) || base.heightAt; }
    });
    LAYOUT_KEYS.forEach((k) => Object.defineProperty(L, k, {
      enumerable: true,
      configurable: true,
      get() {
        const m = IJC.FieldModels[id];
        return m && m.layout && m.layout[k] !== undefined ? m.layout[k] : base[k];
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
    const height = heightOf(model) || (() => 0);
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

  IJC.FieldModel = { load, geometry, merge, draw, backdrop, withLayout, people };
})();
