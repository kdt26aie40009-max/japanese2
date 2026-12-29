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


  // ---------- 第 4 期：街の人（通行人・観光客・買い物客・店の人） ----------
  // 形と動きは共通の NPC（npc-model.data.js、元は tools/blender/npc.py）。骨で動かすと 1 人 1 回の描画になるので、
  // 歩き 8 コマ・立ち 4 コマの形を最初に CPU で計算しておき、コマごとに InstancedMesh で全員をまとめて描く（描画は最大 12 回）。
  // 人ごとの色（肌・髪・上着・ズボン）は instance の属性で渡し、素材の色の計算に足す。
  const PAL = {
    skin: [0xf1cfae, 0xe8bf98, 0xdcae86, 0xc99a72, 0xf5d9bd, 0xb98a63],
    hair: [0x1d1714, 0x2b211b, 0x3a2a20, 0x4a3426, 0x6b6460, 0x9a948f, 0x5a3a26, 0x7a5a3a],
    top: [0xf2f0ea, 0x2f3b4f, 0x23272e, 0x8a99a8, 0x6d7f5a, 0xb24a3c, 0xd9c7a8, 0x3c6e9f, 0x9b4f6a, 0xe2b04a, 0x5d5f63,
      0x8c5a3a, 0x4f8f8a, 0xc9d3dc, 0x7a2f35, 0x3a4a3a],
    bottom: [0x2a2d33, 0x3a4458, 0x1f2a3c, 0x6b5a48, 0xbfb6a2, 0x4a4a4a, 0x2c3e50, 0x7f7468, 0x3b3530, 0x52606e],
    staff: [0x2f3b4f, 0xf2f0ea, 0x7a2f35, 0x23272e, 0x3a4a3a]
  };
  let CROWD_KIT = null;
  function crowdKit(T) {
    const D = window.IJC.NpcModelData;
    if (!D) return null;
    if (CROWD_KIT && CROWD_KIT.T === T) return CROWD_KIT;
    const n = D.pos.length / 3;
    const bones = D.bones.map((b) => {
      const bone = new T.Bone();
      bone.position.fromArray(b.t);
      bone.quaternion.fromArray(b.q);
      return bone;
    });
    D.bones.forEach((b, i) => { if (b.p >= 0) bones[b.p].add(bones[i]); });
    bones[0].updateMatrixWorld(true);
    const inv = bones.map((b) => b.matrixWorld.clone().invert());
    const index = new T.Uint16BufferAttribute(D.index, 1);
    const part = new Float32Array(n);
    for (let i = 0; i < n; i++) part[i] = D.part[i];
    const partAttr = new T.Float32BufferAttribute(part, 1);
    const qs = D.bones.map(() => new T.Quaternion());
    const mats = D.bones.map(() => new T.Matrix4());
    const v = new T.Vector3(), acc = new T.Vector3();
    /** 動き name の時刻 t の形 */
    function pose(name, t) {
      const c = D.clips[name];
      let k = 0;
      while (k < c.times.length - 2 && c.times[k + 1] <= t) k++;
      const t0 = c.times[k], t1 = c.times[k + 1];
      const a = t1 > t0 ? Math.min(1, Math.max(0, (t - t0) / (t1 - t0))) : 0;
      bones.forEach((b, i) => {
        const q = c.q[i];
        const q0 = new T.Quaternion(q[k * 4], q[k * 4 + 1], q[k * 4 + 2], q[k * 4 + 3]);
        const q1 = new T.Quaternion(q[k * 4 + 4], q[k * 4 + 5], q[k * 4 + 6], q[k * 4 + 7]);
        qs[i].slerpQuaternions(q0, q1, a);
        b.quaternion.copy(qs[i]);
      });
      bones[0].position.set(
        c.hips[k * 3] + (c.hips[k * 3 + 3] - c.hips[k * 3]) * a,
        c.hips[k * 3 + 1] + (c.hips[k * 3 + 4] - c.hips[k * 3 + 1]) * a,
        c.hips[k * 3 + 2] + (c.hips[k * 3 + 5] - c.hips[k * 3 + 2]) * a);
      bones[0].updateMatrixWorld(true);
      bones.forEach((b, i) => mats[i].multiplyMatrices(b.matrixWorld, inv[i]));
      const out = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        v.fromArray(D.pos, i * 3);
        acc.set(0, 0, 0);
        for (let j = 0; j < 2; j++) {
          const w = D.skin[i * 4 + 2 + j];
          if (w > 0) acc.add(v.clone().applyMatrix4(mats[D.skin[i * 4 + j]]).multiplyScalar(w));
        }
        out.set([acc.x, acc.y, acc.z], i * 3);
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(out, 3));
      g.setAttribute('part', partAttr);
      g.setIndex(index);
      g.computeVertexNormals();
      return g;
    }
    const walkDur = D.clips.walk.times[D.clips.walk.times.length - 1];
    const idleDur = D.clips.idle.times[D.clips.idle.times.length - 1];
    const frames = [];
    for (let k = 0; k < 8; k++) frames.push({ kind: 'walk', geo: pose('walk', walkDur * k / 8) });
    for (let k = 0; k < 4; k++) frames.push({ kind: 'idle', geo: pose('idle', idleDur * k / 4) });
    const shoes = D.palette.shoes, eyes = D.palette.eyes;
    CROWD_KIT = { T, frames, walkDur, idleDur, walkSpeed: D.walkSpeed, triangles: D.index.length / 3, shoes, eyes };
    return CROWD_KIT;
  }

  /**
   * 街の人を置いて動かす。opts：
   *   walk・solid（地図の形）、stand（立っている人 [{ x, z, ry, top, bottom }]、店の人など：その場で立ちの動き）、
   *   spacing（道すじの何 m に 1 人：PC）、busy（[{ rect, k }]：その中の道すじは k 倍の人）、near（描く距離 m、既定 42）、max（一度に描く人の上限：三角形の数を抑える）
   * 歩く人は歩ける場所の中の道すじ（長方形は長い向きの線、線の形はその線）を行き来し、ときどき立ち止まって
   * 店や景色の方を見る。通れない場所（店先・看板）の近くでは道すじを切る。動きを止める設定のときは立ったまま
   */
  function crowd(T, scene, ctx, model, opts) {
    const K = crowdKit(T);
    if (!K) return null;
    const o = opts || {};
    const low = ctx.quality === 'low';
    const touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const height = heightOf(model) || (() => 0);
    const walk = o.walk || [], solid = o.solid || [];
    const rand = rng(o.seed || 101);
    const pick = (a) => a[Math.floor(rand() * a.length)];
    const free = (x, z, pad) => walk.some((sh) => inside(sh, x, z)) &&
      !solid.some((sh) => (sh.rect ? x > sh.rect[0] - pad && x < sh.rect[2] + pad && z > sh.rect[1] - pad && z < sh.rect[3] + pad
        : inside(sh, x, z)));

    // 道すじ：[x0, z0, x1, z1]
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
    lines.forEach(([x0, z0, x1, z1, width]) => {   // 通れない所で切る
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
              L: (t1 - start) * L, lane: Math.max(0, Math.min(0.9, width / 2 - 0.7)) });
          }
          start = null;
        }
      }
    });
    // 賑やかな所（opts.busy：[{ rect, k }]、商店街など）は k 倍の人
    routes.forEach((r) => {
      const mx = (r.x0 + r.x1) / 2, mz = (r.z0 + r.z1) / 2;
      const b = (o.busy || []).find((z) => mx >= z.rect[0] && mx <= z.rect[2] && mz >= z.rect[1] && mz <= z.rect[3]);
      r.w = r.L * (b ? b.k : 1);
    });
    const total = routes.reduce((s, r) => s + r.L, 0);
    const weight = routes.reduce((s, r) => s + r.w, 0);
    // 人の数：道すじ spacing m に 1 人（PC）。指の端末は 6 割、軽量表示は 3.5 割。計算が重くならないよう 260 人まで
    const want = Math.round(Math.min(260, total / (o.spacing || 8)) * (low ? 0.35 : touch ? 0.6 : 1));
    const actors = [];
    function colors(staff) {
      return { skin: pick(PAL.skin), hair: pick(PAL.hair), top: staff ? pick(PAL.staff) : pick(PAL.top), bottom: pick(PAL.bottom) };
    }
    if (total > 0) {
      for (let i = 0; i < want; i++) {
        let s = rand() * weight, r = routes[0];
        for (const rr of routes) { if (s <= rr.w) { r = rr; break; } s -= rr.w; }
        const lane = (rand() * 2 - 1) * r.lane;
        const nx = -(r.z1 - r.z0) / r.L, nz = (r.x1 - r.x0) / r.L;
        // その道すじで、横にずれても通れる所だけを使う
        const ok = [0.1, 0.5, 0.9].every((t) => free(r.x0 + (r.x1 - r.x0) * t + nx * lane, r.z0 + (r.z1 - r.z0) * t + nz * lane, 0.35));
        const speed = K.walkSpeed * (0.82 + rand() * 0.36);
        actors.push({
          r, lane: ok ? lane : 0, nx, nz, s: rand() * r.L, dir: rand() < 0.5 ? 1 : -1, speed,
          phase: rand(), idle: rand(), wait: rand() < 0.25 ? rand() * 4 : 0, browse: rand() < 0.3,
          scale: 0.93 + rand() * 0.13, c: colors(false), x: 0, z: 0, yaw: 0, look: 0
        });
      }
    }
    (o.stand || []).forEach((p) => {    // 店の人・立ち止まっている人（その場で立ちの動き）
      actors.push({ fixed: true, x: p.x, z: p.z, yaw: p.ry || 0, idle: rand(), scale: 0.95 + rand() * 0.08,
        c: p.top != null ? { skin: pick(PAL.skin), hair: pick(PAL.hair), top: p.top, bottom: p.bottom } : colors(true) });
    });
    if (!actors.length) return null;

    // 素材：Lambert（ほかの人と同じ光）に、人ごとの色を足す
    const material = new T.MeshLambertMaterial({ color: 0xffffff });
    material.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float part;\nattribute vec3 cSkin;\nattribute vec3 cHair;\n' +
          'attribute vec3 cTop;\nattribute vec3 cBottom;\nvarying vec3 vPart;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPart = part < 0.5 ? cSkin : part < 1.5 ? cHair : part < 2.5 ? cTop :' +
          ' part < 3.5 ? cBottom : part < 4.5 ? vec3(' + K.shoes.join(',') + ') : vec3(' + K.eyes.join(',') + ');');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vPart;')
        .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= vPart;');
    };
    material.customProgramCacheKey = () => 'ijc-crowd-1';
    const cap = actors.length;
    const lin = new T.Color();
    const meshes = K.frames.map((f) => {
      const g = new T.BufferGeometry();
      ['position', 'normal', 'part'].forEach((a) => g.setAttribute(a, f.geo.getAttribute(a)));
      g.setIndex(f.geo.getIndex());
      ['cSkin', 'cHair', 'cTop', 'cBottom'].forEach((a) => {
        const at = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3);
        at.setUsage(T.DynamicDrawUsage);
        g.setAttribute(a, at);
      });
      const m = new T.InstancedMesh(g, material, cap);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      m.name = 'crowd';
      ctx.add(m);
      return m;
    });
    const linear = (hex) => { lin.set(hex); return [lin.r, lin.g, lin.b]; };
    actors.forEach((a) => { a.lc = { cSkin: linear(a.c.skin), cHair: linear(a.c.hair), cTop: linear(a.c.top), cBottom: linear(a.c.bottom) }; });
    const near = Math.min(o.near || 42, (scene.fog && scene.fog.far) || 80);
    const maxDraw = Math.min(o.max || 40, Math.round((o.max || 40) * (low ? 0.4 : touch ? 0.65 : 1)));
    const mtx = new T.Matrix4(), q = new T.Quaternion(), pos = new T.Vector3(), scl = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    let last = performance.now();
    const place = (a) => {
      const r = a.r;
      const t = a.s / r.L;
      a.x = r.x0 + (r.x1 - r.x0) * t + a.nx * a.lane;
      a.z = r.z0 + (r.z1 - r.z0) * t + a.nz * a.lane;
      a.yaw = Math.atan2((r.x1 - r.x0) * a.dir, (r.z1 - r.z0) * a.dir) + a.look;
    };
    actors.forEach((a) => { if (!a.fixed) place(a); });
    const vis = [];
    const fwd = new T.Vector3();
    function step(camera) {
      const cam = camera.position;
      camera.getWorldDirection(fwd);
      const fl = Math.hypot(fwd.x, fwd.z) || 1;
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      for (const a of actors) {
        a.idle = (a.idle + dt / K.idleDur) % 1;
        if (a.fixed || reduce) continue;
        if (a.wait > 0) {
          a.wait -= dt;
          if (a.wait <= 0) { a.look = 0; place(a); }
          continue;
        }
        a.s += a.dir * a.speed * dt;
        a.phase = (a.phase + dt * a.speed / K.walkSpeed / K.walkDur) % 1;
        if (a.s <= 0 || a.s >= a.r.L) {                  // 端で向きを変える
          a.s = Math.max(0, Math.min(a.r.L, a.s));
          a.dir = -a.dir;
          a.wait = 0.8 + rand() * 1.6;
        } else if (rand() < dt * (a.browse ? 0.12 : 0.03)) {   // 立ち止まって店や景色の方を見る
          a.wait = a.browse ? 3 + rand() * 6 : 1 + rand() * 2;
          a.look = (rand() < 0.5 ? 1 : -1) * (a.browse ? Math.PI / 2 : 0.6);
        }
        place(a);
      }
      // 見ている向きの、近い人から描く（上限 maxDraw。後ろの人は 4 m より近いときだけ）
      vis.length = 0;
      for (const a of actors) {
        const dx = a.x - cam.x, dz = a.z - cam.z;
        const d = Math.hypot(dx, dz);
        if (d < near && (d < 4 || (dx * fwd.x + dz * fwd.z) / fl > d * 0.35)) vis.push([d, a]);
      }
      if (vis.length > maxDraw) vis.sort((p1, p2) => p1[0] - p2[0]).length = maxDraw;
      meshes.forEach((m) => { m.count = 0; });
      for (const [, a] of vis) {
        const walking = !a.fixed && !reduce && a.wait <= 0;
        const fi = walking ? Math.floor(a.phase * 8) % 8 : 8 + (reduce ? 0 : Math.floor(a.idle * 4) % 4);
        const m = meshes[fi];
        const i = m.count++;
        pos.set(a.x, height(a.x, a.z) + 0.02, a.z);
        q.setFromAxisAngle(up, a.yaw);
        scl.setScalar(a.scale);
        m.setMatrixAt(i, mtx.compose(pos, q, scl));
        for (const key of ['cSkin', 'cHair', 'cTop', 'cBottom']) m.geometry.getAttribute(key).array.set(a.lc[key], i * 3);
      }
      meshes.forEach((m) => {
        if (!m.count) return;
        m.instanceMatrix.needsUpdate = true;
        ['cSkin', 'cHair', 'cTop', 'cBottom'].forEach((key) => { m.geometry.getAttribute(key).needsUpdate = true; });
      });
    }
    const prev = scene.onBeforeRender;
    scene.onBeforeRender = function (renderer, sc, camera, target) {
      step(camera);
      if (prev) prev.call(this, renderer, sc, camera, target);
    };
    return { actors, routes, meshes, triangles: K.triangles };
  }

  IJC.FieldModel = { load, geometry, merge, draw, backdrop, withLayout, people, crowd };
})();
