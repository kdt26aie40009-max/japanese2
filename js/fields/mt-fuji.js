/**
 * 富士山周辺（河口湖・浅間神社・五合目）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（mt-fuji.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・地点はエンジンの地図と同じ。モデルがあるときだけ、湖のほとりの遊歩道を西へのばし（カフェ・桜並木・ラベンダー）、
 *   随神門・狛犬・馬を通れない場所に足す（walk・solid は getter）。湖・閉じた登山道・賽銭箱は前のまま（tests/tour-check.js が確かめる）。
 * - 遠くの富士山は、国土地理院の標高タイルを加工したデータ（モデルの farTerrain。tools/blender/fields/fuji_dem.py）から作る（terrain()）。
 *   河口湖の北岸から見た実際の稜線・谷・火口・裾野。雪・岩・カラマツと樹海の色は画面で計算し、太陽の向きで陰影が変わる。
 *   湖の逆さ富士は js/fields/sky-kit.js（mirror）が映す。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'mt-fuji';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];

  const WALK_MODEL = [...base.walk, { rect: [-60, -14, -34, -7] }];   // 湖のほとりの西の続き（mt_fuji.py の WALK と同じ）
  const SOLID_MODEL = [
    ...base.solid,
    { rect: [1.1, -33.3, 3.9, -30.3] }, { rect: [8.1, -33.3, 10.9, -30.3] },   // 随神門の両側の部屋
    { rect: [2.3, -35.5, 3.3, -34.5] }, { rect: [8.7, -35.5, 9.7, -34.5] },    // 狛犬
    { rect: [41.9, -54.7, 43.3, -52.5] }, { rect: [42.4, -57.1, 43.8, -54.9] } // 五合目の馬
  ];
  // 人：x, z, 向き, 上着, ズボン
  const PEOPLE = [
    [7.3, 6, -Math.PI / 2, 0x2f6a5a, 0x30343a],    // 案内所の人
    [-28, -6.2, 0, 0xb5655a, 0x3a3a46],            // 湖のほとりの人
    [45, -60, -Math.PI / 2, 0x2f4a6a, 0x30343a],   // 五合目の係の人
    [-46, -9.5, Math.PI, 0xe2b04a, 0x4a4440],      // 湖を見る人
    [-52, -12.5, 2.6, 0x6a8caf, 0x30343a],
    [4.5, -41, 0.4, 0xc77d9a, 0x3a3a46],           // 境内
    [29, -60, 2.2, 0x7a9a5a, 0x30343a],            // 五合目
    [38, -66, -2.6, 0xd9d2c5, 0x4a4440]
  ].map(([x, z, ry, top, bottom]) => ({ pose: 'stand', x, z, ry, top, bottom }));

  const TURN = -12 * Math.PI / 180;       // 駅前からも湖からも、湖の上に山頂が見える向き
  const FRAG = (sky) => `
varying vec2 vUv2;
varying float vAlt;
varying vec3 vP;
uniform sampler2D uTex;
uniform vec3 uAmb, uSunC;
uniform vec4 uFx;
uniform vec2 uTurn;
${sky}
float h1(vec2 p) { p = fract(p * vec2(127.34, 311.71)); p += dot(p, p + 34.45); return fract(p.x * p.y); }
void main() {
  vec3 t = texture2D(uTex, vUv2).rgb;
  vec2 q = t.rg * 2.0 - 1.0;
  float az = atan(vP.x, -vP.z);                                  // 見る向きに合わせて、右・手前を世界の向きに直す
  float ca = cos(uTurn.x), sa = -sin(uTurn.x);
  vec3 n = vec3(q.x, sqrt(max(0.05, 1.0 - dot(q, q))), q.y);
  n = vec3(n.x * ca + n.z * sa, n.y, -n.x * sa + n.z * ca);
  float a1 = texture2D(uNoise, vUv2 * vec2(9.0, 7.0)).b, a2 = texture2D(uNoise, vUv2 * vec2(34.0, 23.0)).b, a3 = texture2D(uNoise, vUv2 * vec2(90.0, 60.0)).g;
  float alt = vAlt + (a1 - 0.5) * 420.0 + (a2 - 0.5) * 200.0;
  vec3 low = mix(vec3(0.035, 0.075, 0.040), vec3(0.075, 0.120, 0.045), smoothstep(0.35, 0.65, a1));        // 樹海・裾野の森
  vec3 larch = mix(vec3(0.085, 0.105, 0.050), vec3(0.130, 0.120, 0.060), a2);
  vec3 rock = mix(vec3(0.105, 0.072, 0.062), vec3(0.190, 0.120, 0.095), smoothstep(0.3, 0.7, a1 * 0.5 + a2 * 0.5));   // 赤みのある溶岩と砂
  vec3 c = mix(low, larch, smoothstep(1300.0, 1900.0, alt));
  c = mix(c, rock, smoothstep(2150.0, 2500.0, alt));
  c *= 0.72 + 0.56 * a3;
  float snow = smoothstep(0.30, 0.62, t.b + (a2 - 0.5) * 0.55 + (a3 - 0.5) * 0.25);
  c = mix(c, vec3(0.90, 0.93, 0.98) * (0.94 + 0.10 * a3), snow);
  float nl = dot(n, uSunW);
  vec3 L = uAmb * (0.40 + 0.22 * n.y) + uSunC * (smoothstep(0.05, 1.0, nl) * 1.9 + 0.06);
  L *= mix(1.0, 1.0 - uFx.y * 1.6 * smoothstep(0.46, 0.66, texture2D(uNoise, vUv2 * vec2(1.6, 1.1) + uLight.w * 0.0009).r), step(0.01, uFx.y));
  c *= L;
  float haze = clamp(0.05 + 0.34 * exp(-max(vAlt - 850.0, 0.0) / 520.0) + uFx.w * 0.9, 0.0, 0.92);           // 低い所ほどかすむ
  vec3 air = mix(uHor, uMid, 0.55 * smoothstep(0.0, 18.0, vP.y));
  c = mix(c, air, haze);
  // 裾にたなびく霧
  float band = smoothstep(0.5, 2.2, vP.y) * smoothstep(8.5, 3.0, vP.y);
  float fogN = texture2D(uNoise, vec2(az * 0.30 + uLight.w * 0.0005, vP.y * 0.030)).r * 0.65 + texture2D(uNoise, vec2(az * 1.1 + uLight.w * 0.0009, vP.y * 0.09)).g * 0.35;
  c = mix(c, mix(uHor, uLit, 0.45), band * smoothstep(0.54, 0.76, fogN) * 0.55);
  // 夜：ふもとの町の明かり
  if (uFx.z > 0.5) {
    vec2 g = vec2(az * 240.0, vP.y * 5.0), i = floor(g), f = fract(g) - 0.5;
    float on = step(0.90 + 0.05 * smoothstep(0.5, 3.0, vP.y), h1(i)) * smoothstep(3.4, 0.4, vP.y) * step(vAlt, 1250.0);
    c += mix(vec3(1.0, 0.62, 0.28), vec3(0.8, 0.88, 1.0), step(0.7, h1(i + 3.1))) * on * smoothstep(0.42, 0.06, length(f)) * (uFx.z - 0.5) * 1.8;
  }
  c = mix(c, uHor, smoothstep(0.7, -0.4, vP.y));
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

  /** 標高のデータから、富士山と裾野の形を作る。遠い行から順に描く（奥行きの判定を使わない遠景なので、手前の山が後から重なる） */
  function terrain(T, d) {
    const u16 = (b) => new Uint16Array(Uint8Array.from(atob(b), (c) => c.charCodeAt(0)).buffer);
    const { cols, rows, half, mag, lo, hi } = d, ys = u16(d.y), al = u16(d.alt), n = cols * rows;
    const pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), alt = new Float32Array(n), idx = [];
    for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
      const t = (i / (cols - 1)) * 2 - 1, az = (half * (0.55 * t + 0.45 * t ** 3) * mag * Math.PI) / 180 + TURN;
      pos.set([Math.sin(az) * 100, lo + (ys[k] / 65535) * (hi - lo) - 0.6, -Math.cos(az) * 100], k * 3);
      uv.set([i / (cols - 1), 1 - j / (rows - 1)], k * 2);
      alt[k] = al[k];
    }
    // 手前の行に隠れて見えない面は作らない
    const sky = new Float32Array(cols).fill(-1e9), quads = [];
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = j * cols + i, y = (q) => pos[q * 3 + 1];
        const top = Math.max(y(a), y(a + 1), y(a + cols), y(a + cols + 1));
        if (top > Math.min(sky[i], sky[i + 1]) - 0.02 && top > -0.8) quads.push(a);
      }
      for (let i = 0; i < cols; i++) sky[i] = Math.max(sky[i], pos[(j * cols + i) * 3 + 1]);
    }
    for (let q = quads.length - 1; q >= 0; q--) { const a = quads[q]; idx.push(a, a + 1, a + cols + 1, a, a + cols + 1, a + cols); }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.BufferAttribute(uv, 2));
    g.setAttribute('alt', new T.BufferAttribute(alt, 1));
    g.setIndex(idx);
    const tex = new T.Texture();
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.anisotropy = 4;
    const img = new Image();
    img.onload = () => { tex.image = img; tex.needsUpdate = true; };
    img.src = 'data:image/webp;base64,' + d.tex;
    const m = new T.ShaderMaterial({
      uniforms: { uTex: { value: tex }, uTurn: { value: new T.Vector2(TURN, 0) } }, depthTest: false, depthWrite: false, side: T.DoubleSide,
      vertexShader: `attribute float alt; varying vec2 vUv2; varying float vAlt; varying vec3 vP;
void main() { vUv2 = uv; vAlt = alt; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: FRAG(window.IJC.SkyKit.SKY_GLSL)
    });
    m.userData.sky = true;                  // sky-kit.js が空の値（uniform）をつなぐ
    m.addEventListener('dispose', () => tex.dispose());
    const mesh = new T.Mesh(g, m);
    mesh.renderOrder = -9;
    mesh.frustumCulled = false;
    mesh.name = 'fuji';
    return mesh;
  }

  E.registerLayout(ID, ({ makeKit }) => Object.defineProperties(Object.assign({}, base, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      if (!model()) { base.build(T, scene, ctx); return; }
      if (scene.fog) scene.fog.near = 46;                 // 湖の向こうの岸まで見通せるように
      F.draw(T, scene, ctx, model(), { seed: 37, touchKeep: { grass: 2, bush: 2 } });
      const low = ctx.quality === 'low';
          // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      F.crowd(T, scene, ctx, model(), { walk: WALK_MODEL, solid: SOLID_MODEL, stand: PEOPLE.filter((p, i) => !low || i < 3),
        spacing: 7, max: 36, hi: 8, seed: 37 });
    },
    backdrop(T, ctx) {
      const m = model();
      if (!m || !m.farTerrain || !window.IJC.SkyKit) return base.backdrop(T, ctx);
      const g = F.backdrop(T, ctx, m), t = terrain(T, m.farTerrain);
      ctx.own(t.material);
      g.add(t);
      return g;
    }
  }), { // Object.assign は getter を値にしてしまうので、ここで getter を付ける
    heightAt: { enumerable: true, get: () => F.footing(model()) || base.heightAt },   // 石の台などの面に足を合わせる
    walk: { enumerable: true, get: () => (model() ? F.withLawn(model(), 'walk', WALK_MODEL) : base.walk) },
    solid: { enumerable: true, get: () => (model() ? F.withLawn(model(), 'solid', SOLID_MODEL) : base.solid) }
  }));
})();
