/**
 * 空・光・影・水面・木の葉（全 11 地点で共通）。担当：Claude 3
 *
 * - js/features/tourism3d.js のあと、js/fields/field-model.js の前に読み込む。なくてもエンジンは今までの空の色で動く。
 * - 画像ファイルは使わない。雲・月・水のゆらぎは計算で作った 256×256 のノイズ 1 枚、葉は canvas に描いた 1 枚。
 * - 空：高さと太陽の向きで変わる色・太陽・月・星・天の川・雲（流れる層、すじ雲、地平線の入道雲）。画面いっぱいの 1 枚で描く。
 * - 光：モデルの頂点に焼き込んだ陰影へ、空に合わせた「まわりの光」と「太陽の光（面の向き）」を掛ける。雲の影が地面を流れる。
 *   PC の標準の画質では、まわり 90 m の影を太陽の向きから 1 回だけ描いて使い回す（9 m 動くか、空を変えたときに描き直す）。
 * - 水：平らな水面の高さ（STAGES の water）にある面に、空の色・雲・太陽のきらめきを映す。
 *   mirror の地点では、水面で折り返したカメラで景色を小さく描き、逆さの景色を映す（スマホ・軽量表示は遠くの景色と空だけ）。
 * - 値は全部 uniform なので、空を変えてもシェーダーを作り直さない。
 */
(function () {
  'use strict';
  const IJC = window.IJC = window.IJC || {};
  const MODES = ['auto', 'clear', 'cloudy', 'sunset', 'night'];

  // zen：天頂、mid：中ほど、hor：地平線（霧の色も同じ）、glow：太陽のまわり、amb・sun：景色に掛ける光、
  // cover：雲の量、lit・dark：雲の明るい面と影、cum：地平線の入道雲、cir：すじ雲、haze：遠くの景色のかすみ、shade：影の濃さ、lamp：窓の明かり
  const PRESETS = {
    clear: { zen: 0x2565b8, mid: 0x6fa9de, hor: 0xcfe3f0, glow: 0xfff2d2, dir: [0.53, 0.8, 0.27], amb: [0.80, 0.84, 0.90], sun: [0.36, 0.33, 0.26],
      cover: 0.40, soft: 0.30, lit: 0xffffff, dark: 0xa9bacd, cum: 0.35, cir: 0.35, disc: 1, star: 0, moon: 0, haze: 0.10, shade: 0.75, cloudShade: 0.16, lamp: 0 },
    cloudy: { zen: 0x8795a5, mid: 0xa3aeb9, hor: 0xc9d0d6, glow: 0xe8ebee, dir: [0.4, 0.85, 0.3], amb: [0.80, 0.83, 0.88], sun: [0.06, 0.06, 0.06],
      cover: 0.88, soft: 0.55, lit: 0xe4e8ec, dark: 0x818d9a, cum: 0.1, cir: 0, disc: 0, star: 0, moon: 0, haze: 0.30, shade: 0.1, cloudShade: 0.05, lamp: 0.25 },
    sunset: { zen: 0x34487f, mid: 0xb77f93, hor: 0xf5b27c, glow: 0xffa04e, dir: [-0.88, 0.13, -0.42], amb: [0.66, 0.56, 0.62], sun: [0.78, 0.44, 0.20],
      cover: 0.46, soft: 0.34, lit: 0xffc08a, dark: 0x7a5f80, cum: 0.3, cir: 0.8, disc: 1, star: 0.12, moon: 0, haze: 0.18, shade: 0.8, cloudShade: 0.05, lamp: 0.65 },
    night: { zen: 0x070d22, mid: 0x111c3c, hor: 0x263353, glow: 0x6f83b4, dir: [0.46, 0.52, -0.72], amb: [0.20, 0.24, 0.38], sun: [0.10, 0.13, 0.20],
      cover: 0.30, soft: 0.36, lit: 0x5a688c, dark: 0x161e35, cum: 0.1, cir: 0.2, disc: 0, star: 1, moon: 1, haze: 0.25, shade: 0.6, cloudShade: 0, lamp: 1 }
  };
  // 地点ごとの空：mode は「おまかせ」のときの種類、その下はその地点だけの違い（west：夕日の向き、water：水面の高さの範囲、mirror：映す水面の高さ）
  const STAGES = {
    'fushimi-inari': { mode: 'sunset', set: { sunset: { zen: 0x4a6fa8, mid: 0xc9b3a4, hor: 0xf6d3a0, glow: 0xffc070, dir: [-0.80, 0.30, 0.52], amb: [0.78, 0.71, 0.66], sun: [0.56, 0.38, 0.18], cir: 0.5, cover: 0.32, star: 0, lamp: 0.4 } } },
    dotonbori: { mode: 'night', water: [-1.0, -0.8], mirror: -0.9, bright: { clear: 1.5, cloudy: 1.3, sunset: 1.25, night: 4.0 },
      set: { night: { zen: 0x10143a, mid: 0x2b2a5c, hor: 0x6d6796, glow: 0xb9a4d8, dir: [-0.62, 0.50, -0.60], amb: [0.225, 0.22, 0.245], sun: [0.05, 0.05, 0.07], cover: 0.34, lit: 0x8f7fae, dark: 0x2a2850, star: 0.4 } } },
    asakusa: { mode: 'clear', set: { clear: { zen: 0x2f74c4, mid: 0x86b8e4, hor: 0xe3ecf0, cover: 0.34, cum: 0.45, cir: 0.15 } } },
    'nara-park': { mode: 'clear', set: { clear: { zen: 0x4f8cc6, mid: 0xa5c9e2, hor: 0xecebdd, glow: 0xffefc4, cover: 0.30, cir: 0.9, cum: 0.15, amb: [0.84, 0.84, 0.82], haze: 0.16 } } },
    'himeji-castle': { mode: 'clear', water: [-2.6, -1.8], set: { clear: { zen: 0x1c5cb4, mid: 0x5f9fdc, hor: 0xc6dfef, cover: 0.24, cum: 0.25, cir: 0.6 } } },
    'mt-fuji': { mode: 'clear', water: [-0.2, -0.05], mirror: -0.12, west: [0.90, 0.15, -0.40],
      set: { clear: { zen: 0x174f9f, mid: 0x5d9ad6, hor: 0xd3e5ef, dir: [0.74, 0.60, 0.30], cover: 0.24, soft: 0.24, cum: 0.3, cir: 0.5, haze: 0.03 },
        sunset: { zen: 0x2b3f7c, mid: 0xb9788f, hor: 0xffb67d, cover: 0.34, cir: 1 },
        night: { dir: [0.40, 0.42, -0.81], cover: 0.16, hor: 0x2a3a5e } } },
    'suga-jinja': { mode: 'sunset', west: [0.10, 0.16, -0.98], set: { sunset: { zen: 0x2c3f86, mid: 0xb06f9c, hor: 0xffa973, glow: 0xff8f5a, star: 0.35, cir: 1, amb: [0.70, 0.58, 0.68] } } },
    shimokitazawa: { mode: 'sunset', set: { sunset: { zen: 0x4b6ea6, mid: 0xb9b2b8, hor: 0xf3cfa6, glow: 0xffc98a, dir: [-0.78, 0.34, -0.52], amb: [0.80, 0.74, 0.72], sun: [0.46, 0.32, 0.18], cover: 0.5, cum: 0.4, star: 0, lamp: 0.35 } } },
    'chichibu-bridge': { mode: 'clear', water: [-1.8, -0.3], set: { clear: { zen: 0x1a62bd, mid: 0x5ba6e2, hor: 0xc9e4ee, cover: 0.34, cum: 1, cir: 0 } } },
    'toyosato-school': { mode: 'clear', set: { clear: { zen: 0x5b8fc4, mid: 0xa9c8de, hor: 0xe8eae4, cover: 0.58, soft: 0.42, cum: 0.3, cir: 0.2, amb: [0.86, 0.86, 0.87], sun: [0.26, 0.24, 0.20] } } },
    'kamakura-koko-mae': { mode: 'clear', water: [-7.75, -7.45], sea: true, set: { clear: { zen: 0x1c6fc9, mid: 0x66b2e8, hor: 0xd6edf4, cover: 0.28, cum: 0.8, cir: 0.3 } } }
  };

  // ---------- 計算で作る画像 ----------
  let noiseData = null;
  /** つなぎ目のない 256×256：R 大きなむら（雲の形）、G もこもこ（雲のふち）、B 細かいむら、A 波 */
  function noise() {
    if (noiseData) return noiseData;
    const N = 256, out = new Uint8Array(N * N * 4);
    let s = 20261;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const lattice = (n) => Float32Array.from({ length: n * n }, rnd);
    const value = (g, n, x, y) => {
      const u = (x / N) * n, v = (y / N) * n, i = Math.floor(u), j = Math.floor(v);
      const f = u - i, h = v - j, a = f * f * (3 - 2 * f), b = h * h * (3 - 2 * h);
      const q = (p, r) => g[(r % n) * n + (p % n)];
      return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b;
    };
    const cell = (g, n, x, y) => { // いちばん近い点までの距離（0〜1）
      const u = (x / N) * n, v = (y / N) * n, i = Math.floor(u), j = Math.floor(v);
      let best = 9;
      for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) {
        const k = ((j + q + n) % n) * n + ((i + p + n) % n);
        const dx = i + p + g[0][k] - u, dy = j + q + g[1][k] - v;
        best = Math.min(best, dx * dx + dy * dy);
      }
      return Math.min(1, Math.sqrt(best));
    };
    const A = [4, 8, 16, 32, 64].map(lattice), B = [16, 32, 64].map(lattice), W = [8, 16, 32].map((n) => [lattice(n), lattice(n)]), D = [8, 16, 32].map(lattice);
    for (let y = 0, k = 0; y < N; y++) for (let x = 0; x < N; x++, k += 4) {
      const r = value(A[0], 4, x, y) * 0.42 + value(A[1], 8, x, y) * 0.28 + value(A[2], 16, x, y) * 0.16 + value(A[3], 32, x, y) * 0.09 + value(A[4], 64, x, y) * 0.05;
      const g = 1 - (cell(W[0], 8, x, y) * 0.55 + cell(W[1], 16, x, y) * 0.3 + cell(W[2], 32, x, y) * 0.15);
      out[k] = Math.max(0, Math.min(255, (r - 0.5) * 1.55 * 255 + 127));
      out[k + 1] = g * 255;
      out[k + 2] = (value(B[0], 16, x, y) * 0.4 + value(B[1], 32, x, y) * 0.35 + value(B[2], 64, x, y) * 0.25) * 255;
      out[k + 3] = (value(D[0], 8, x, y) * 0.5 + value(D[1], 16, x, y) * 0.3 + value(D[2], 32, x, y) * 0.2) * 255;
    }
    noiseData = out;
    return out;
  }

  /** 葉の画像（2×2：広い葉・針の葉・花・もみじ）。白に近い灰色で描き、色は頂点の色を掛ける */
  function leafCanvas() {
    const S = 256, c = document.createElement('canvas');
    c.width = c.height = S * 2;
    const g = c.getContext('2d');
    let s = 977;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const at = (cx, cy, n, r0, fn) => {
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.283, r = Math.sqrt(rnd()) * r0, v = 150 + Math.floor(105 * ((i + 1) / n));
        g.save();
        g.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        g.rotate(a + 1.57 + (rnd() - 0.5) * 1.6);
        g.fillStyle = g.strokeStyle = `rgb(${v},${v},${v})`;
        fn(v);
        g.restore();
      }
    };
    at(S / 2, S / 2, 60, S * 0.38, (v) => { // 広い葉
      g.beginPath(); g.moveTo(0, -23); g.quadraticCurveTo(15, -4, 0, 23); g.quadraticCurveTo(-15, -4, 0, -23); g.fill();
      g.strokeStyle = `rgb(${v - 45},${v - 45},${v - 45})`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -18); g.lineTo(0, 20); g.stroke();
    });
    at(S * 1.5, S / 2, 34, S * 0.33, () => { // 針の葉（1 本の枝から）
      g.lineWidth = 3.4; g.lineCap = 'round';
      for (let k = -5; k <= 5; k++) { g.beginPath(); g.moveTo(0, 14); g.lineTo(k * 5.2, -26 + Math.abs(k) * 2.6); g.stroke(); }
    });
    at(S / 2, S * 1.5, 46, S * 0.38, (v) => { // 花（5 枚の花びら）
      for (let k = 0; k < 5; k++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -11, 7.6, 11, 0, 0, 7); g.fill(); }
      g.fillStyle = `rgb(${v - 40},${v - 90},${v - 80})`; g.beginPath(); g.arc(0, 0, 4, 0, 7); g.fill();
    });
    at(S * 1.5, S * 1.5, 44, S * 0.38, () => { // もみじ
      g.beginPath();
      for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.283, r = k % 2 ? 8 : 24 - Math.abs(7 - k) * 0.6; g.lineTo(Math.sin(a) * r, -Math.cos(a) * r); }
      g.fill();
    });
    return c;
  }

  // ---------- 共通の GLSL ----------
  const SKY_GLSL = `
uniform vec3 uZen, uMid, uHor, uGlowC, uSunW, uLit, uDark;
uniform vec4 uCloud;   // 量・やわらかさ・入道雲・すじ雲
uniform vec4 uLight;   // 太陽・星・月・時刻（秒）
uniform sampler2D uNoise;
vec3 ijcSky(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.30, h));
  c = mix(c, uZen, smoothstep(0.12, 0.90, h));
  float s = max(dot(d, uSunW), 0.0);
  float low = 1.0 - smoothstep(0.1, 0.6, uSunW.y);
  c += uGlowC * (pow(s, 5.0) * (0.10 + 0.34 * low) * (1.0 - 0.6 * h) + pow(s, 48.0) * 0.32) * (0.25 + 0.75 * max(uLight.x, uLight.z * 0.5));
  return c;
}`;
  const DOME_FRAG = `
varying vec3 vDir;
${SKY_GLSL}
float hash(vec2 p) { p = fract(p * vec2(127.34, 311.71)); p += dot(p, p + 34.45); return fract(p.x * p.y); }
float dens(vec2 p) {
  vec4 a = texture2D(uNoise, p), b = texture2D(uNoise, p * 3.1 + 0.37);
  return a.r * 0.62 + a.g * 0.16 + b.g * 0.16 + b.b * 0.06;
}
vec3 stars(vec3 d, float n, float cut) {
  vec2 p = d.xz / (1.0 + max(d.y, 0.0)) * n, i = floor(p), f = fract(p) - 0.5;
  float h = hash(i);
  if (h < cut) return vec3(0.0);
  vec2 o = (vec2(hash(i + 7.1), hash(i + 3.7)) - 0.5) * 0.7;
  float r = length(f - o), px = fwidth(p.x) + fwidth(p.y);
  float b = (h - cut) / (1.0 - cut);
  float tw = 0.75 + 0.25 * sin(uLight.w * (1.5 + 3.0 * b) + h * 90.0);
  return mix(vec3(0.75, 0.84, 1.0), vec3(1.0, 0.90, 0.76), hash(i + 1.3)) * smoothstep(px * 0.75 + 0.015, 0.0, r) * (0.25 + 0.95 * b * b) * tw;
}
void main() {
  vec3 d = normalize(vDir);
  vec3 c = ijcSky(d);
  float up = smoothstep(0.0, 0.10, d.y);
  float s = dot(d, uSunW);
  if (uLight.y > 0.01 && d.y > 0.0) {                          // 星と天の川
    vec3 ax = normalize(vec3(0.55, 0.42, 0.72));
    float band = exp(-pow(dot(d, ax) * 3.4, 2.0));
    float mw = texture2D(uNoise, d.xz / (1.0 + d.y) * 0.9).r * texture2D(uNoise, d.zx * 1.7).g;
    c += uLight.y * smoothstep(0.02, 0.35, d.y) * (stars(d, 75.0, 0.972) * 1.1 + stars(d.zyx * vec3(1.0, 1.0, -1.0), 150.0, 0.975 - 0.05 * band) * 0.42
      + vec3(0.32, 0.36, 0.55) * band * mw * 0.42);
  }
  if (uLight.x > 0.0) c += uGlowC * uLight.x * (smoothstep(0.99955, 0.99985, s) * 3.0 + pow(max(s, 0.0), 700.0) * 0.8);
  if (uLight.z > 0.0 && s > 0.9) {                              // 月：海の模様と、まわりの光
    vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), uSunW)), u = cross(uSunW, r);
    vec2 q = vec2(dot(d, r), dot(d, u)) / 0.034;
    float R = length(q), disc = smoothstep(1.0, 0.95, R);
    float sea = smoothstep(0.42, 0.66, texture2D(uNoise, q * 0.11 + 0.21).r);
    float limb = sqrt(max(0.0, 1.0 - R * R));
    vec3 m = mix(vec3(1.0, 0.97, 0.88), vec3(0.66, 0.66, 0.68), sea * 0.75) * (0.72 + 0.28 * limb);
    c = mix(c, m, disc * uLight.z) + vec3(0.55, 0.62, 0.80) * uLight.z * (exp(-R * 0.62) * 0.34 + exp(-R * 0.16) * 0.07) * (1.0 - disc);
  }
  float t = uLight.w;
  vec3 lit = uLit, dk = uDark;
  float rim = pow(max(s, 0.0), 6.0);
  if (uCloud.w > 0.0 && d.y > 0.02) {                           // すじ雲（高い空）
    vec2 p = d.xz / (d.y + 0.22) * vec2(0.13, 0.42) + vec2(t * 0.0006, 0.0);
    p += (texture2D(uNoise, p * 0.4).rb - 0.5) * 0.05;
    float area = texture2D(uNoise, d.xz / (d.y + 0.22) * 0.07 + 0.3).r;
    float a = texture2D(uNoise, p * vec2(0.8, 1.2)).b * 0.34 + texture2D(uNoise, p * vec2(1.2, 4.0)).b * 0.30 + area * 0.36;
    c = mix(c, lit, smoothstep(0.44, 0.74, a) * uCloud.w * 0.55 * smoothstep(0.03, 0.30, d.y));
  }
  if (uCloud.z > 0.0 && d.y > -0.02) {                          // 地平線の入道雲
    float az = atan(d.x, -d.z) * 0.15915;
    vec2 p = vec2(az * 3.0 + t * 0.00012, d.y * 1.15);
    float top = (texture2D(uNoise, vec2(az * 2.0 + 0.13, 0.31)).r - 0.30) * 0.62 * uCloud.z;
    float puff = texture2D(uNoise, p * 1.6).g * 0.55 + texture2D(uNoise, p * 4.3).g * 0.45;
    float e = top + (puff - 0.55) * 0.20 - d.y;
    float a = smoothstep(0.0, 0.018, e) * smoothstep(-0.02, 0.05, d.y);
    float sh = smoothstep(-0.02, 0.10, puff - texture2D(uNoise, p * 1.6 + vec2(0.02, 0.03)).g * 0.55 - texture2D(uNoise, p * 4.3 + vec2(0.02, 0.04)).g * 0.45 + 0.02);
    vec3 k = mix(mix(dk, uHor, 0.35), lit, clamp(0.35 + 0.65 * sh + d.y * 0.8, 0.0, 1.0));
    c = mix(c, mix(uHor, k, smoothstep(0.0, 0.10, d.y) * 0.85 + 0.12), a * 0.95);
  }
  if (uCloud.x > 0.0 && d.y > 0.0) {                            // 流れる雲
    vec2 p = d.xz / (d.y + 0.10) * 0.085 + vec2(t * 0.0011, t * 0.0004);
    float n = dens(p);
    float lo = 0.80 - uCloud.x * 0.52;
    float a = smoothstep(lo, lo + uCloud.y * 0.62, n);
    float n2 = dens(p + uSunW.xz * 0.018 + vec2(0.004, 0.0));
    float l = clamp(0.62 + (n - n2) * 5.0 - a * 0.34 * uCloud.x, 0.0, 1.0);
    vec3 k = mix(dk, lit, l) + uGlowC * rim * (1.0 - a) * 0.55 * uLight.x;
    c = mix(c, k, a * up * 0.94);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0;    // 色の段をなくす
}`;

  const GRADE_VERT = '\n  vIjc = mvPosition.xyz;';
  const GRADE_FRAG = `
varying vec3 vIjc;
uniform vec3 uSunV, uUpV, uAmb, uSunC;
uniform vec4 uFx;      // 影の濃さ・雲の影・窓の明かり・かすみ
#ifdef IJC_FULL
uniform mat4 uCamW, uShM;
uniform sampler2D uShT, uMir;
uniform vec4 uWater;   // 水面の高さ（下・上）、映り込み（0 なし）、海
uniform vec2 uRes;
${SKY_GLSL}
float ijcShadow() {
  vec3 q = (uShM * vec4(vIjc, 1.0)).xyz;
  vec2 e = abs(q.xy - 0.5);
  float edge = smoothstep(0.5, 0.42, max(e.x, e.y));
  edge *= step(q.z, 1.0);
  float o = 0.0007, z = q.z - 0.0022;
  float k = step(z, texture2D(uShT, q.xy + vec2(o, o * 0.4)).r) + step(z, texture2D(uShT, q.xy + vec2(-o * 0.4, o)).r)
    + step(z, texture2D(uShT, q.xy + vec2(-o, -o * 0.4)).r) + step(z, texture2D(uShT, q.xy + vec2(o * 0.4, -o)).r);
  return 1.0 - (1.0 - k * 0.25) * edge * uFx.x;
}
vec3 ijcWater(vec3 base, vec3 w) {
  vec3 V = (uCamW * vec4(normalize(vIjc), 0.0)).xyz;
  float dist = length(vIjc), t = uLight.w;
  float calm = uWater.w > 0.5 ? 1.0 : uWater.z > 0.5 ? 0.42 : 0.8;
  vec2 r = vec2(texture2D(uNoise, w.xz * 0.085 + vec2(t * 0.010, t * 0.006)).a, texture2D(uNoise, w.zx * 0.097 - vec2(t * 0.008, 0.0)).a)
    + vec2(texture2D(uNoise, w.xz * 0.33 - vec2(t * 0.021, t * 0.013)).b, texture2D(uNoise, w.zx * 0.31 + vec2(0.0, t * 0.024)).b) * 0.7 - 0.85;
  r *= calm / (1.0 + dist * 0.045);
  vec3 n = normalize(vec3(r.x * 0.30, 1.0, r.y * 0.30));
  vec3 R = reflect(V, n);
  R.y = abs(R.y) + 0.01;
  vec3 sky = ijcSky(normalize(R));
  float cl = texture2D(uNoise, R.xz / (R.y + 0.10) * 0.085 + vec2(t * 0.0011, t * 0.0004)).r;
  sky = mix(sky, uLit, smoothstep(0.80 - uCloud.x * 0.52, 1.0, cl) * 0.8);
  if (uWater.z > 0.5) {
    vec2 uv = gl_FragCoord.xy / uRes;
    uv = vec2(uv.x, 1.0 - uv.y) + vec2(r.x * 0.030, r.y * 0.060);
    sky = texture2D(uMir, clamp(uv, 0.002, 0.998)).rgb;
  }
  float f = 0.05 + 0.95 * pow(1.0 - clamp(dot(-V, n), 0.0, 1.0), 4.0);
  vec3 deep = base * (uAmb + uSunC * 0.5) * 0.62;
  vec3 c = mix(deep, sky, clamp(f * 0.92 + 0.10, 0.0, 0.95));
  float g = max(dot(normalize(R), uSunW), 0.0);
  return c + uGlowC * (pow(g, 420.0) * 1.6 + pow(g, 40.0) * 0.10) * max(uLight.x, uLight.z * 0.45);
}
#endif
vec3 ijcGrade(vec3 c, vec3 base) {
  vec3 res = c;
  bool wet = false;
  vec3 N = normalize(cross(dFdx(vIjc), dFdy(vIjc)));
#ifdef IJC_LEAF
  float nl = 0.55 + 0.35 * dot(N, uSunV) * sign(dot(N, uUpV) + 0.001);
#else
  float nl = smoothstep(-0.10, 0.85, dot(N, uSunV));
#endif
  float upN = dot(N, uUpV);
#ifdef IJC_FULL
  vec3 w = (uCamW * vec4(vIjc, 1.0)).xyz;
  if (uWater.y > uWater.x && w.y > uWater.x && w.y < uWater.y && upN > 0.97 && base.b > base.r * 1.05) { wet = true; res = ijcWater(base, w); }
  float sh = nl > 0.02 ? ijcShadow() : 1.0;
  if (uFx.y > 0.0) sh *= 1.0 - uFx.y * 2.0 * smoothstep(0.46, 0.66, texture2D(uNoise, w.xz * 0.0055 + vec2(uLight.w * 0.0016, uLight.w * 0.0006)).r);
#else
  float sh = 1.0;
#endif
  vec3 L = uAmb * (0.90 + 0.10 * upN) + uSunC * nl * sh;
#ifdef IJC_LEAF
  L += uSunC * pow(max(dot(normalize(vIjc), uSunV), 0.0), 3.0) * 0.9 * sh;   // 葉を透ける光
#endif
#ifdef IJC_FAR
  res = mix(c * (uAmb + uSunC * 0.55), uHor2, uFx.w);
#else
  float hi = max(base.r, max(base.g, base.b));
  L = mix(L, max(L, vec3(0.92, 0.84, 0.70)), uFx.z * smoothstep(0.62, 0.95, hi) * smoothstep(0.05, 0.35, hi - min(base.r, min(base.g, base.b))) * 0.75);
#ifdef IJC_SURF
  // ガラス（材質の番号がない地点では、壁についた青みの暗い面）：部屋ごとに明かり
  bool pane = (vMat > 7.5 && vMat < 8.5) || (vMat < 0.5 && abs(upN) < 0.2 && base.b > base.r * 1.45 && hi < 0.12 && hi > 0.012);
  if (uFx.z > 0.0 && pane) {
    float on = step(0.42, h21(floor(vWp.xz * 0.42 + vWp.zx * 0.13) + floor(vWp.y * 0.36) * 7.3));
    c += vec3(1.0, 0.74, 0.40) * on * uFx.z * 0.62 / max(L, vec3(0.05));
  }
#endif
  if (!wet) res = c * L;
#endif
  return res;
}`;

  /** 画面に 1 つ：空・光・影・映り込みをまとめて管理する */
  function attach(o) {
    const { T, scene, camera, renderer, stageId, quality, backdrop } = o;
    const st = STAGES[stageId] || { mode: 'clear', set: {} };
    const low = quality === 'low';
    const touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const lin = (hex) => new T.Color(hex);
    const tex = new T.DataTexture(noise(), 256, 256, T.RGBAFormat);
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.magFilter = T.LinearFilter;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.needsUpdate = true;
    const white = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, T.RGBAFormat);
    white.needsUpdate = true;
    const v = (x) => ({ value: x });
    const U = {
      uZen: v(lin(0)), uMid: v(lin(0)), uHor: v(lin(0)), uHor2: v(lin(0)), uGlowC: v(lin(0)), uLit: v(lin(0)), uDark: v(lin(0)),
      uSunW: v(new T.Vector3(0, 1, 0)), uCloud: v(new T.Vector4()), uLight: v(new T.Vector4()), uNoise: v(tex),
      uSunV: v(new T.Vector3()), uUpV: v(new T.Vector3()), uAmb: v(new T.Vector3(1, 1, 1)), uSunC: v(new T.Vector3()), uFx: v(new T.Vector4()),
      uCamW: v(new T.Matrix4()), uShM: v(new T.Matrix4()), uShT: v(white), uMir: v(white),
      uWater: v(new T.Vector4(st.water ? st.water[0] : 0, st.water ? st.water[1] : -1, 0, st.sea ? 1 : 0)), uRes: v(new T.Vector2(1, 1))
    };

    // 空：カメラの向きだけで決まる大きな三角形 1 枚（いちばん奥）
    const domeGeo = new T.BufferGeometry();
    domeGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
    const domeMat = new T.ShaderMaterial({
      uniforms: Object.assign({ uInvP: v(new T.Matrix4()) }, U), depthTest: false, depthWrite: false,
      vertexShader: `varying vec3 vDir; uniform mat4 uInvP, uCamW;
void main() { vec4 q = uInvP * vec4(position.xy, 0.5, 1.0); vDir = (uCamW * vec4(q.xyz / q.w, 0.0)).xyz; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
      fragmentShader: DOME_FRAG
    });
    const dome = new T.Mesh(domeGeo, domeMat);
    dome.frustumCulled = false;
    dome.renderOrder = -30;
    dome.name = 'sky';
    scene.add(dome);

    // ---------- 今ある材質に光を足す ----------
    const done = new WeakSet();
    function wrap(m) {
      if (done.has(m)) return;
      done.add(m);
      if (m.isShaderMaterial && m.userData.sky) { Object.assign(m.uniforms, U); return; }
      if (!(m.isMeshBasicMaterial || m.isMeshLambertMaterial) || m.userData.noSky || (m.transparent && m.map && !m.alphaTest)) return;
      const far = m.isMeshBasicMaterial && m.fog === false && !m.depthTest;
      const prev = m.onBeforeCompile, key = m.customProgramCacheKey ? m.customProgramCacheKey.call(m) : '';
      const surf = !!m.userData.surface, leaf = !!m.userData.leaf;
      const flags = (far ? '#define IJC_FAR\nuniform vec3 uHor2;\n' : '') + (!low && !far ? '#define IJC_FULL\n' : '') + (surf ? '#define IJC_SURF\n' : '') + (leaf ? '#define IJC_LEAF\n' : '');
      m.onBeforeCompile = function (sh, r) {
        if (prev) prev.call(this, sh, r);
        Object.assign(sh.uniforms, U);
        sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec3 vIjc;\nvoid main() {')
          .replace('#include <project_vertex>', '#include <project_vertex>' + GRADE_VERT);
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', flags + GRADE_FRAG + '\nvoid main() {')
          .replace('#include <opaque_fragment>', 'outgoingLight = ijcGrade(outgoingLight, diffuseColor.rgb);\n#include <opaque_fragment>');
      };
      m.customProgramCacheKey = () => key + ':sky1' + (far ? 'f' : low ? 'l' : 'h') + (surf ? 's' : '') + (leaf ? 'v' : '');
      m.needsUpdate = true;
    }
    function scan() {
      if (o.materials) o.materials.forEach(wrap);            // まだ画面に出ていない材質（近づくと作る葉など）も先に
      scene.traverse((x) => {
        if (!x.material || x === dome || x.isSprite || x.userData.noSky) return;
        (Array.isArray(x.material) ? x.material : [x.material]).forEach(wrap);
      });
    }
    scan();

    // ---------- 影（まわり 90 m を 1 回描いて使い回す） ----------
    let shadow = null, shadowAt = null;
    const HALF = 45;
    const canShadow = !low && !touch;
    const hiddenFor = (pass) => scene.children.filter((x) => x.visible && (x === dome || x === backdrop || x.isInstancedMesh || x.isSprite || x.isGroup) &&
      (pass === 'shadow' || (x !== dome && x !== backdrop && !x.isGroup)));
    function pass(target, cam, hide) {
      const keep = scene.onBeforeRender, bg = scene.background, fog = scene.fog;
      hide.forEach((x) => { x.visible = false; });
      scene.onBeforeRender = () => {};
      renderer.setRenderTarget(target);
      renderer.clear();
      renderer.render(scene, cam);
      renderer.setRenderTarget(null);
      scene.onBeforeRender = keep;
      scene.background = bg;
      scene.fog = fog;
      hide.forEach((x) => { x.visible = true; });
    }
    function drawShadow() {
      const want = canShadow && !lowPower && U.uFx.value.x > 0.05;
      if (!want) { U.uShT.value = white; U.uShM.value.identity().setPosition(9, 9, 9); shadowAt = null; return; }
      const p = camera.position;
      if (shadowAt && Math.hypot(p.x - shadowAt.x, p.z - shadowAt.z) < 9 && Math.abs(p.y - shadowAt.y) < 4) return;
      if (!shadow) {
        shadow = new T.WebGLRenderTarget(1536, 1536, { depthBuffer: true });
        shadow.depthTexture = new T.DepthTexture(1536, 1536, T.UnsignedIntType);
        shadow.cam = new T.OrthographicCamera(-HALF, HALF, HALF, -HALF, 1, 260);
      }
      const cam = shadow.cam, s = U.uSunW.value;
      cam.position.set(p.x + s.x * 130, p.y + s.y * 130, p.z + s.z * 130);
      cam.lookAt(p.x, p.y, p.z);
      cam.updateMatrixWorld();
      U.uShT.value = white;
      pass(shadow, cam, hiddenFor('shadow'));
      U.uShT.value = shadow.depthTexture;
      shadowM.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      shadowAt = p.clone();
    }
    const shadowM = new T.Matrix4();

    // ---------- 水面の映り込み ----------
    let mirror = null, mirrorTick = 0;
    const PL = new T.Vector4(), Q = new T.Vector4();
    function drawMirror() {
      const y = st.mirror;
      U.uWater.value.z = 0;
      if (y === undefined || low) return;
      const p = camera.position;
      const nearWater = stageId === 'mt-fuji' ? p.x < 12 && p.z < 14 && p.z > -34 && p.x > -75 : Math.abs(p.z + 8) < 26;
      if (!nearWater) return;
      const farOnly = touch || lowPower;
      if (farOnly && stageId !== 'mt-fuji') return;
      if (!mirror) {
        const n = touch ? 384 : 640;
        mirror = new T.WebGLRenderTarget(n, n, { depthBuffer: true, type: T.HalfFloatType });
        mirror.cam = new T.PerspectiveCamera();
      }
      if (farOnly && mirrorTick++ % 2) { U.uWater.value.z = 1; U.uMir.value = mirror.texture; return; }
      const cam = mirror.cam;
      cam.position.set(p.x, 2 * y - p.y, p.z);
      cam.rotation.order = 'YXZ';
      cam.rotation.set(-camera.rotation.x, camera.rotation.y, 0);
      cam.near = camera.near; cam.far = camera.far; cam.fov = camera.fov; cam.aspect = camera.aspect;
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld();
      const P = cam.projectionMatrix.elements;
      const full = cam.projectionMatrix.clone();
      if (!farOnly) {                                         // 水面より下を切る（近い面を水面に合わせる）
        const e = cam.matrixWorldInverse.elements;
        PL.set(e[4], e[5], e[6], -(y + 0.02) + e[13] * 0);
        PL.w = -(e[4] * (e[12] + e[4] * (y + 0.02)) + e[5] * (e[13] + e[5] * (y + 0.02)) + e[6] * (e[14] + e[6] * (y + 0.02)));
        Q.set((Math.sign(PL.x) + P[8]) / P[0], (Math.sign(PL.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]);
        PL.multiplyScalar(2 / PL.dot(Q));
        P[2] = PL.x; P[6] = PL.y; P[10] = PL.z + 1; P[14] = PL.w;
      }
      const hide = farOnly ? scene.children.filter((x) => x.visible && x !== dome && x !== backdrop) : hiddenFor('mirror');
      const by = backdrop ? backdrop.position.y : 0;
      if (backdrop) { backdrop.position.y = by + cam.position.y - p.y; backdrop.updateMatrixWorld(); }
      const k = U.uShM.value.clone();
      setView(cam, full);
      U.uMir.value = white;
      pass(mirror, cam, hide);
      U.uShM.value.copy(k);
      if (backdrop) { backdrop.position.y = by; backdrop.updateMatrixWorld(); }
      U.uMir.value = mirror.texture;
      U.uWater.value.z = 1;
    }

    function setView(cam, proj) {
      cam.updateMatrixWorld();
      U.uCamW.value.copy(cam.matrixWorld);
      domeMat.uniforms.uInvP.value.copy(proj || cam.projectionMatrix).invert();
      U.uSunV.value.copy(U.uSunW.value).transformDirection(cam.matrixWorldInverse);
      U.uUpV.value.set(0, 1, 0).transformDirection(cam.matrixWorldInverse);
      if (U.uShT.value !== white) U.uShM.value.multiplyMatrices(shadowM, cam.matrixWorld);
    }

    // ---------- 空の種類 ----------
    let mode = 'auto', lowPower = !!o.lowPower, now = null, count = 0;
    function apply() {
      const kind = mode === 'auto' ? st.mode : mode;
      now = Object.assign({}, PRESETS[kind], kind === 'sunset' && st.west ? { dir: st.west } : null, st.set && st.set[kind]);
      const b = (st.bright && st.bright[kind]) || 1;
      ['zen', 'mid', 'hor'].forEach((k) => U['u' + k[0].toUpperCase() + k.slice(1)].value.copy(lin(now[k])));
      U.uHor2.value.copy(lin(now.hor)).lerp(lin(now.mid), 0.35);
      U.uGlowC.value.copy(lin(now.glow));
      U.uLit.value.copy(lin(now.lit));
      U.uDark.value.copy(lin(now.dark));
      U.uSunW.value.set(...now.dir).normalize();
      U.uCloud.value.set(now.cover, now.soft, now.cum, now.cir);
      U.uLight.value.set(now.disc, now.star, now.moon, U.uLight.value.w);
      U.uAmb.value.set(...now.amb).multiplyScalar(b);
      U.uSunC.value.set(...now.sun).multiplyScalar(b);
      U.uFx.value.set(now.shade, now.cloudShade, now.lamp, now.haze);
      scene.background = null;
      if (scene.fog) scene.fog.color.copy(lin(now.hor));
      shadowAt = null;
      return kind;
    }
    apply();

    const api = {
      uniforms: U, stage: st,
      /** 描く直前（影 → 映り込み → 本番のカメラの値） */
      before() {
        if (count++ % 120 === 0) scan();                        // あとから増えた物（人・車）の材質
        U.uLight.value.w = (performance.now() / 1000) % 3600;
        if (o.reduceMotion) U.uLight.value.w = 40;
        camera.updateMatrixWorld();
        renderer.getDrawingBufferSize(U.uRes.value);
        drawShadow();
        drawMirror();
        setView(camera);
      },
      setMode(m) { mode = MODES.includes(m) ? m : 'auto'; return apply(); },
      setLowPower(x) { lowPower = !!x; shadowAt = null; },
      state: () => ({ mode, kind: mode === 'auto' ? st.mode : mode, shadow: !!shadowAt, mirror: U.uWater.value.z > 0.5 }),
      dispose() {
        [tex, white, domeGeo, domeMat].forEach((x) => x.dispose());
        if (shadow) { shadow.depthTexture.dispose(); shadow.dispose(); }
        if (mirror) mirror.dispose();
      }
    };
    scene.userData.sky = api;
    return api;
  }

  // ---------- 木の葉 ----------
  const KIND = (name) => (/pine|cedar|larch|fir|matsu|sugi/.test(name) ? 1 : /sakura/.test(name) ? 2 : /maple/.test(name) ? 3 : 0);
  const SKIP = /willow|grass|bamboo|fern|palm|hydrangea|pot|rock|stone|lantern/;

  /** 木の型の葉の面に、葉の絵の板を散らした形を作る（型ごとに 1 回）。g：型の形、n：板の数 */
  function leafCards(T, name, g, n) {
    if (SKIP.test(name)) return null;
    const p = g.attributes.position.array, c = g.attributes.color.array, ix = g.index.array, mt = g.attributes.mat && g.attributes.mat.array;
    let lo = 1e9, hi = -1e9;
    for (let i = 1; i < p.length; i += 3) { lo = Math.min(lo, p[i]); hi = Math.max(hi, p[i]); }
    const tri = [];
    let total = 0;
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, d = ix[i + 2] * 3;
      const y = (p[a + 1] + p[b + 1] + p[d + 1]) / 3;
      if (mt ? mt[ix[i]] !== 7 : y < lo + (hi - lo) * 0.36) continue;
      const u = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]], w = [p[d] - p[a], p[d + 1] - p[a + 1], p[d + 2] - p[a + 2]];
      const q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      const area = Math.hypot(...q) / 2;
      if (area < 1e-5) continue;
      total += area;
      tri.push([total, a, b, d, q.map((e) => e / (2 * area))]);
    }
    if (!tri.length) return null;
    let s = 0;
    for (const ch of name) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    const kind = KIND(name), size = Math.max(0.34, Math.min(1.15, Math.sqrt(total / n) * 1.5));
    const pos = new Float32Array(n * 12), col = new Uint16Array(n * 12), uv = new Float32Array(n * 8), idx = new Uint16Array(n * 6);
    for (let k = 0; k < n; k++) {
      const r = rnd() * total;
      let t = 0;
      while (t < tri.length - 1 && tri[t][0] < r) t++;
      const [, a, b, d, N] = tri[t];
      let e = rnd(), f = rnd();
      if (e + f > 1) { e = 1 - e; f = 1 - f; }
      const at = (j) => p[a + j] * (1 - e - f) + p[b + j] * e + p[d + j] * f;
      const out = size * (0.02 + 0.22 * rnd());
      // 面の向きから少し傾けた板
      const M = [N[0] + (rnd() - 0.5) * 1.5, N[1] + (rnd() - 0.5) * 1.5 + 0.25, N[2] + (rnd() - 0.5) * 1.5];
      const l = Math.hypot(...M) || 1;
      M.forEach((_, j) => { M[j] /= l; });
      const ref = Math.abs(M[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      let X = [ref[1] * M[2] - ref[2] * M[1], ref[2] * M[0] - ref[0] * M[2], ref[0] * M[1] - ref[1] * M[0]];
      const lx = Math.hypot(...X);
      X = X.map((q) => q / lx);
      const Y = [M[1] * X[2] - M[2] * X[1], M[2] * X[0] - M[0] * X[2], M[0] * X[1] - M[1] * X[0]];
      const h = size * (0.75 + rnd() * 0.5) * 0.5, tone = 0.86 + rnd() * 0.5;
      const u0 = (kind % 2) * 0.5 + 0.004, v0 = kind < 2 ? 0.504 : 0.004, w = 0.492;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], q) => {
        for (let j = 0; j < 3; j++) {
          pos[(k * 4 + q) * 3 + j] = at(j) + N[j] * out + X[j] * x * h + Y[j] * y * h;
          col[(k * 4 + q) * 3 + j] = Math.min(65535, c[a + j] * tone * (j === 0 ? 1.04 : 1));
        }
        uv[(k * 4 + q) * 2] = u0 + (x + 1) / 2 * w;
        uv[(k * 4 + q) * 2 + 1] = v0 + (y + 1) / 2 * w;
      });
      idx.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3], k * 6);
    }
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.BufferAttribute(pos, 3));
    out.setAttribute('color', new T.BufferAttribute(col, 3, true));
    out.setAttribute('uv', new T.BufferAttribute(uv, 2));
    out.setIndex(new T.BufferAttribute(idx, 1));
    return out;
  }

  /** 葉の材質（風でゆれる）。片付けは材質の dispose と一緒 */
  function leafMaterial(T, ctx, time) {
    const m = ctx.basic(0xfffff7);
    if (m.map) return m;
    const tex = new T.CanvasTexture(leafCanvas());
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 2;
    m.map = tex;
    m.alphaTest = 0.42;
    m.vertexColors = true;
    m.side = T.DoubleSide;
    m.userData.leaf = true;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uWind = time;
      sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n  transformed.xz += vec2(sin(uWind * 1.3 + position.x * 0.6 + position.y), cos(uWind * 1.1 + position.z * 0.7)) * 0.035;');
    };
    m.customProgramCacheKey = () => 'ijc-leaf-1';
    m.addEventListener('dispose', () => tex.dispose());
    return m;
  }

  IJC.SkyKit = { MODES, PRESETS, STAGES, SKY_GLSL, attach, leafCards, leafMaterial };
})();
