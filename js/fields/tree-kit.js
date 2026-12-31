/*
 * 3D 観光・聖地巡礼：樹木（全 11 地点共通、第 9 期）
 *   モデル（*.model.js）の scatter にある木・茂み・草の「置き場所・大きさ・葉の色」を使い、形はここで樹種ごとに作る。
 *   - 幹と枝：樹種ごとの枝ぶり（杉のまっすぐな幹、桜の低い股と横へ広がる枝、松の曲がった幹と段の葉、けやきのほうき形、柳のしだれなど）
 *   - 葉・花：枝先に付けた小枝の絵の板。絵は計算で描く（画像ファイルなし）。光はこずえの丸みで当て、日を透かす
 *   - 風：幹のしなり、枝のゆれ、葉のふるえ。突風が地面を渡っていく。桜は花びらが散る
 *   - LOD：近く＝枝先まで、中ほど＝大きめの板と太い枝だけ、遠く＝自分で描いた絵 1 枚（全部の木を 1 回で描く）。
 *     境目は細かい点でまぜて切り替える。三角形が決めた量を超えそうなときは、近くの範囲を自動で縮める
 *   使うところ：FieldModel.draw（field-model.js）→ TreeKit.create。光・影・霧は sky-kit.js の値をそのまま使う
 */
(function () {
  'use strict';
  const IJC = window.IJC = window.IJC || {};

  // ---------- 樹種 ----------
  // 型の名前（モデルの scatter の名前）→ 樹種。地点ごとの違いは STAGE。null は今までの形で描く
  const RULES = [[/rock|stone|pot|palm|hydrangea|lantern/, null], [/beach-grass|grass|reed/, 'grass'], [/fern/, 'fern'], [/flower/, 'flower'], [/bush|ball|azalea/, 'bush'],
    [/bamboo/, 'bamboo'], [/willow/, 'willow'], [/larch/, 'larch'], [/cedar|sugi|fir/, 'cedar'], [/pine|matsu/, 'pine'], [/sakura/, 'sakura'],
    [/maple/, 'maple'], [/ginkgo/, 'ginkgo'], [/zelkova|street/, 'zelkova'], [/camphor/, 'camphor'], [/garden/, 'garden'], [/./, 'broad']];
  const STAGE = {
    'suga-jinja': { big: 'zelkova' }, shimokitazawa: { big: 'zelkova', round: 'zelkova' }, 'toyosato-school': { big: 'camphor' },
    'chichibu-bridge': { big: 'oak', round: 'oak' }, 'kamakura-koko-mae': { round: 'coast', 'round-b': 'coast', garden: 'coast' },
    'fushimi-inari': { 'broad-b': 'oak' }, 'nara-park': { round: 'oak' }
  };
  const speciesOf = (stage, name) => {
    const s = STAGE[stage];
    if (s && s[name] !== undefined) return s[name];
    return RULES.find(([re]) => re.test(name))[1];
  };
  // 広葉樹の枝ぶり。trunk：最初の枝の高さ、limbs：太い枝の数、up：枝の立ち方（0 横〜1 上）、top：樹冠のいちばん広い高さ、
  // flat：葉のかたまりのつぶれ方、clump：かたまりの大きさ、tile：葉の絵、bark：樹皮の絵、size：小枝の大きさ、fat：幹の太さ、wide：横幅の倍率
  const BROAD = {
    broad: { trunk: 0.24, limbs: 7, up: 0.55, top: 0.60, flat: 0.80, clump: 0.50, tile: 0, bark: 15, size: 1.0, fat: 1.0, wide: 1.10 },
    camphor: { trunk: 0.20, limbs: 9, up: 0.45, top: 0.58, flat: 0.74, clump: 0.44, tile: 0, bark: 15, size: 1.0, fat: 1.5, wide: 1.16, lum: 1.12 },
    oak: { trunk: 0.30, limbs: 7, up: 0.62, top: 0.64, flat: 0.86, clump: 0.46, tile: 1, bark: 15, size: 1.0, fat: 0.9, wide: 1.08, lum: 1.1 },
    zelkova: { trunk: 0.26, limbs: 9, up: 0.95, top: 0.74, flat: 0.72, clump: 0.42, tile: 1, bark: 15, size: 1.0, fat: 0.9, wide: 1.14, vase: 1, lum: 1.12 },
    garden: { trunk: 0.16, limbs: 6, up: 0.5, top: 0.56, flat: 0.86, clump: 0.52, tile: 0, bark: 15, size: 0.86, fat: 0.8, wide: 1.0 },
    coast: { trunk: 0.14, limbs: 7, up: 0.35, top: 0.52, flat: 0.72, clump: 0.50, tile: 0, bark: 15, size: 0.9, fat: 0.9, wide: 1.12, lean: 0.10 },
    ginkgo: { trunk: 0.18, limbs: 11, up: 0.8, top: 0.46, flat: 1.0, clump: 0.42, tile: 6, bark: 15, size: 0.95, fat: 1.0, wide: 1.9, cone: 1 },
    maple: { trunk: 0.20, limbs: 7, up: 0.42, top: 0.60, flat: 0.42, clump: 0.56, tile: 5, bark: 15, size: 0.95, fat: 0.75, wide: 1.12, layer: 1 },
    sakura: { trunk: 0.17, limbs: 7, up: 0.38, top: 0.62, flat: 0.60, clump: 0.48, tile: 2, bark: 13, size: 0.80, many: 1.3, fat: 1.15, wide: 1.24, droop: 0.16, lum: 1.16 },
    pine: { trunk: 0.34, limbs: 9, up: 0.12, top: 0.66, flat: 0.24, clump: 0.42, tile: 4, bark: 14, size: 0.95, fat: 1.0, wide: 1.06, bend: 1, layer: 1 }
  };

  function rng(seed) {
    let s = seed >>> 0;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  const hash = (t) => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]);
  const nor = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- 小枝と樹皮の絵（4×4 の 1 枚） ----------
  // 0 広い葉、1 小さい葉、2 桜の花、3 杉、4 松、5 もみじ、6 いちょう、7 柳、8 竹、9 草、10 刈り込みの茂み、11 しだ、12〜15 樹皮（杉・桜・松とくす・ふつう）
  let atlasData = null;
  function atlas(size) {
    if (atlasData && atlasData.size === size) return atlasData;
    const S = size / 4, c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true });
    const rnd = rng(4711), u = S / 256;
    const jit = (a) => (rnd() - 0.5) * a;
    const rgb = (r, gg, b) => `rgb(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(gg, 0, 255))},${Math.round(clamp(b, 0, 255))})`;
    // 緑の葉：明るさ v（0〜1）と黄みのむら
    const green = (v) => { const y = jit(0.16); return rgb(255 * v * (0.94 + y), 250 * v, 255 * v * (0.86 - y)); };
    const TWIG = 'rgb(120,96,70)';
    const tile = (n, fn) => {
      g.save();
      g.beginPath(); g.rect((n % 4) * S, Math.floor(n / 4) * S, S, S); g.clip();
      g.translate((n % 4) * S, Math.floor(n / 4) * S);
      g.scale(u, u);           // ここから 256 × 256。下の中央（128, 250）が枝の付け根
      fn();
      g.restore();
    };
    const line = (x0, y0, x1, y1, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    const at = (x, y, a, s, fn) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); fn(); g.restore(); };
    /** 小枝：まん中の軸から左右へ枝を出し、それぞれに葉を付ける。奥の暗い葉 → 手前の明るい葉の順 */
    function spray(layers, twigs, per, reach, leaf) {
      for (let L = 0; L < layers; L++) {
        const v = 0.50 + 0.50 * (L / Math.max(1, layers - 1));
        const sx = 128 + jit(14), sy = 128 + jit(10);
        if (L) line(128, 252, sx, sy - reach * 0.55, 3.4, TWIG);
        for (let i = 0; i < twigs; i++) {
          const f = i / (twigs - 1), side = i % 2 ? 1 : -1;
          const bx = 128 + (sx - 128) * f, by = 236 - f * (reach * 1.25);
          const a = -Math.PI / 2 + side * (1.18 - 0.75 * f) + jit(0.35);
          const l = reach * (0.86 - 0.42 * Math.abs(f - 0.42)) * (0.8 + rnd() * 0.3);
          if (L) line(bx, by, bx + Math.cos(a) * l * 0.85, by + Math.sin(a) * l * 0.85, 1.8, TWIG);
          for (let k = 0; k < per; k++) {
            const t = 0.12 + 0.88 * ((k + rnd() * 0.8) / per);
            const w = 13 * (1 - t * 0.4);
            const x = clamp(bx + Math.cos(a) * l * t + jit(w * 2), 16, 240), y = clamp(by + Math.sin(a) * l * t + jit(w * 2), 16, 240);
            leaf(x, y, a + (k % 2 ? 0.8 : -0.8) + jit(0.8), v * (0.86 + rnd() * 0.2));
          }
        }
      }
    }
    const oval = (L, W) => (x, y, a, v) => at(x, y, a + Math.PI / 2, 1, () => {
      g.fillStyle = green(v);
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(W, -L * 0.45, 0, -L); g.quadraticCurveTo(-W, -L * 0.45, 0, 0); g.fill();
      g.fillStyle = 'rgba(255,255,235,.16)';                // 半分だけ明るい（葉の折れ）
      g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(W, -L * 0.45, 0, -L); g.fill();
      g.strokeStyle = 'rgba(40,50,20,.35)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L * 0.9); g.stroke();
    });
    tile(0, () => spray(3, 11, 9, 104, oval(28, 10)));
    tile(1, () => spray(3, 14, 13, 108, oval(18, 7)));
    tile(2, () => {
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.27; line(128, 246, 128 + Math.cos(a) * 100, 236 + Math.sin(a) * 150, 2.0, 'rgb(150,112,104)'); }
      const n = 330, puff = [[128, 118, 52], [66, 78, 34], [190, 74, 36], [48, 144, 30], [208, 142, 32], [122, 46, 34], [96, 188, 32], [166, 184, 34]];
      for (let i = 0; i < n; i++) {
        const c = puff[i % 8], f = i / n, a = rnd() * 6.283, r = Math.sqrt(rnd()) * c[2];
        const x = c[0] + Math.cos(a) * r, y = c[1] + Math.sin(a) * r, v = 0.72 + 0.28 * f * (0.8 + 0.2 * Math.sin(a + 4.7));
        const s = 0.72 + rnd() * 0.4, sq = 0.62 + rnd() * 0.38;
        if (rnd() < 0.05) { at(x, y, rnd() * 6, 1, () => { g.fillStyle = 'rgb(150,120,84)'; g.beginPath(); g.ellipse(0, -6, 3, 8, 0, 0, 7); g.fill(); }); continue; }
        at(x, y, rnd() * 6.283, s, () => {
          g.scale(1, sq);
          for (let k = 0; k < 5; k++) {
            g.rotate(1.2566);
            const w = v * (0.94 + rnd() * 0.08);
            g.fillStyle = rgb(258 * w, (226 + jit(14)) * w, (238 + jit(8)) * w);
            g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(7.4, -6, 3.4, -12.6); g.lineTo(0, -10.6); g.lineTo(-3.4, -12.6); g.quadraticCurveTo(-7.4, -6, 0, 0); g.fill();
          }
          g.fillStyle = rgb(222 * v, 120 * v, 150 * v); g.beginPath(); g.arc(0, 0, 2.4, 0, 7); g.fill();
          g.strokeStyle = 'rgba(236,190,130,.9)'; g.lineWidth = 0.7;
          for (let k = 0; k < 5; k++) { g.rotate(1.2566); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -5.4); g.stroke(); }
        });
      }
    });
    tile(3, () => {                                         // 杉：短くとがった葉がびっしり付いた、ふさの集まり
      for (let L = 0; L < 4; L++) {
        const v0 = 0.40 + 0.20 * L;
        for (let i = 0; i < 19; i++) {
          const f = i / 18, side = i % 2 ? 1 : -1;
          let x = 128 + jit(18), y = 240 - f * 176, a = -Math.PI / 2 + side * (1.05 - 0.75 * f) + jit(0.55);
          const n = 20, l = (96 - 38 * f) * (0.7 + rnd() * 0.4);
          for (let k = 0; k < n; k++) {
            x = clamp(x + Math.cos(a) * l / n, 12, 244); y = clamp(y + Math.sin(a) * l / n, 12, 246); a += side * 0.012 + jit(0.12);
            const w = 11 * (1 - (k / n) * 0.45), v = v0 * (0.82 + 0.3 * rnd()) * (0.9 + 0.25 * k / n);
            for (const s of [-1.5, -0.6, 0.6, 1.5]) line(x, y, x + Math.cos(a + s * 0.55) * w, y + Math.sin(a + s * 0.55) * w, 1.9, green(v));
          }
        }
      }
    });
    tile(4, () => {                                         // 松：枝先から放射状の針の束
      for (let L = 0; L < 3; L++) {
        for (let i = 0; i < 17; i++) {
          const x = 34 + rnd() * 188, y = 120 + rnd() * 96 - 40 * (1 - Math.abs(x - 128) / 110);
          if (L < 2) line(x, y + 4, 128 + (x - 128) * 0.3, 246, 2.6, TWIG);
          for (let k = 0; k < 30; k++) {
            const a = -Math.PI / 2 + jit(3.0), l = 30 + rnd() * 16;
            const x1 = clamp(x + Math.cos(a) * l, 6, 250), y1 = clamp(y + Math.sin(a) * l, 6, 250);
            line(x, y, x1, y1, 1.7, green((0.48 + 0.24 * L) * (0.85 + rnd() * 0.25)));
          }
        }
      }
    });
    const maple = (x, y, a, v) => at(x, y, a, 0.92, () => {
      g.fillStyle = green(v);
      g.beginPath();
      for (let k = 0; k <= 12; k++) { const t = -2.35 + (k / 12) * 4.7, r = k % 2 ? 7 : 19 - Math.abs(6 - k) * 1.5; g.lineTo(Math.sin(t) * r, -Math.cos(t) * r); }
      g.lineTo(0, 5); g.fill();
    });
    tile(5, () => spray(3, 13, 9, 106, maple));
    tile(6, () => spray(3, 13, 10, 104, (x, y, a, v) => at(x, y, a + 1.57, 1, () => {   // いちょう：扇
      g.fillStyle = green(v);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(-11, -13); g.quadraticCurveTo(-5, -20, -1, -15); g.lineTo(0, -12); g.lineTo(1, -15); g.quadraticCurveTo(5, -20, 11, -13); g.fill();
    })));
    tile(7, () => {                                         // 柳：上から下へたれる細い枝（この絵だけ、上が付け根）
      for (let i = 0; i < 13; i++) {
        const x0 = 26 + i * 17 + jit(9), v = 0.56 + 0.44 * ((i * 7) % 13) / 12, end = 190 + rnd() * 58, ph = rnd() * 6;
        let px = x0, py = 2;
        for (let y = 6; y < end; y += 7) {
          const x = x0 + Math.sin(y * 0.022 + ph) * 5;
          line(px, py, x, y, 1.5, green(v * 0.7)); px = x; py = y;
          for (const s of [-1, 1]) at(x, y, s * (0.42 + rnd() * 0.3), 1, () => {
            g.fillStyle = green(v * (0.85 + rnd() * 0.2)); g.beginPath(); g.ellipse(0, 9, 2.3, 10.5, 0, 0, 7); g.fill();
          });
        }
      }
    });
    tile(8, () => spray(2, 9, 6, 108, (x, y, a, v) => {
      for (let k = -1; k <= 1; k++) at(x, y, a + 1.57 + k * 0.5, 1, () => { g.fillStyle = green(v); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(5, -14, 0, -40); g.quadraticCurveTo(-5, -14, 0, 0); g.fill(); });
    }));
    tile(9, () => {                                         // 草：根もとから広がる葉
      for (let i = 0; i < 74; i++) {
        const x = 128 + jit(96), l = 110 + rnd() * 132, b = (x - 128) * (0.35 + rnd() * 0.75) + jit(34), v = 0.5 + 0.5 * (i / 74);
        g.fillStyle = green(v);
        g.beginPath(); g.moveTo(x - 3.2, 254); g.quadraticCurveTo(x + b * 0.2 - 2.4, 254 - l * 0.6, clamp(x + b, 4, 252), 254 - l); g.quadraticCurveTo(x + b * 0.2 + 2.6, 254 - l * 0.6, x + 3.2, 254); g.fill();
      }
    });
    tile(10, () => {                                        // 茂み：細かい葉がつまった面
      const leaf = oval(17, 8.5);
      for (let i = 0; i < 560; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 112; leaf(128 + Math.cos(a) * r, 132 + Math.sin(a) * r * 0.94, -1.57 + jit(2.6), 0.46 + 0.54 * (i / 560)); }
    });
    tile(11, () => {                                        // しだ：1 枚の羽の形
      line(128, 254, 128, 14, 3, 'rgb(130,140,80)');
      for (let i = 0; i < 27; i++) {
        const f = i / 26, y = 236 - f * 218, l = 98 * Math.sin(Math.PI * (0.16 + 0.84 * (1 - f))) * (f < 0.12 ? 0.6 : 1);
        for (const s of [-1, 1]) for (let k = 0; k < 10; k++) {
          const t = (k + 0.5) / 10, x = 128 + s * l * t, yy = y - l * t * 0.22;
          at(x, yy, s * 0.35, 1, () => { g.fillStyle = green(0.62 + 0.38 * rnd()); g.beginPath(); g.ellipse(0, 0, 5.4, 5.6 * (1 - t * 0.6), 0, 0, 7); g.fill(); });
        }
      }
    });
    // 樹皮：上下・左右のはしがつながるように、はみ出した線は反対側にも描く
    const bark = (n, base, fn) => tile(n, () => {
      g.fillStyle = base; g.fillRect(-1, -1, 258, 258);
      fn((x, y, dx, dy, w, col) => { for (const ox of [0, x + dx > 246 || x > 246 ? -256 : x < 10 ? 256 : 0]) for (const oy of [0, y + dy > 256 ? -256 : 0]) line(x + ox, y + oy, x + dx + ox, y + dy + oy, w, col); });
    });
    const tone = (v, a) => rgb(255 * v, 244 * v * (a || 1), 228 * v * (a || 1));
    bark(12, tone(0.72), (put) => { for (let i = 0; i < 260; i++) put(rnd() * 256, rnd() * 256, jit(8), 34 + rnd() * 90, 1.5 + rnd() * 4.5, tone(0.42 + rnd() * 0.58)); });
    bark(13, tone(0.74), (put) => {
      for (let i = 0; i < 90; i++) put(rnd() * 256, rnd() * 256, jit(10), 30 + rnd() * 70, 5 + rnd() * 9, tone(0.64 + rnd() * 0.3));
      for (let i = 0; i < 90; i++) { const x = rnd() * 256, y = rnd() * 256, w = 14 + rnd() * 50; put(x, y, w, jit(3), 2.6 + rnd() * 3.4, tone(0.34 + rnd() * 0.2)); put(x, y - 3, w, jit(2), 1.4, tone(1)); }
    });
    bark(14, tone(0.36), (put) => {                         // 亀の甲のような割れ
      for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) {
        const x = (i + (j % 2) * 0.5) * 36.6 + jit(9), y = j * 28.5 + jit(6), v = 0.62 + rnd() * 0.38;
        for (const ox of [0, x > 214 ? -256 : 0]) for (const oy of [0, y > 226 ? -256 : 0]) {
          g.fillStyle = tone(v); g.beginPath(); g.moveTo(x + ox + 4, y + oy); g.lineTo(x + ox + 28, y + oy + jit(4)); g.lineTo(x + ox + 33, y + oy + 13); g.lineTo(x + ox + 27, y + oy + 25); g.lineTo(x + ox + 5, y + oy + 24); g.lineTo(x + ox, y + oy + 12); g.fill();
        }
      }
    });
    bark(15, tone(0.70), (put) => { for (let i = 0; i < 210; i++) put(rnd() * 256, rnd() * 256, jit(16), 12 + rnd() * 46, 2 + rnd() * 6, tone(0.44 + rnd() * 0.56)); });
    // 透明な所にも葉の色を入れる（ふちが黒くならない）
    const im = g.getImageData(0, 0, size, size), d = im.data;
    for (let n = 0; n < 12; n++) {
      const x0 = (n % 4) * S, y0 = Math.floor(n / 4) * S;
      let r = 0, gg = 0, b = 0, k = 0;
      for (let y = 0; y < S; y += 3) for (let x = 0; x < S; x += 3) { const o = ((y0 + y) * size + x0 + x) * 4; if (d[o + 3] > 200) { r += d[o]; gg += d[o + 1]; b += d[o + 2]; k++; } }
      r /= k || 1; gg /= k || 1; b /= k || 1;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = ((y0 + y) * size + x0 + x) * 4; if (d[o + 3] < 40) { d[o] = r; d[o + 1] = gg; d[o + 2] = b; } }
    }
    atlasData = { size, data: new Uint8Array(d.buffer) };
    return atlasData;
  }

  // ---------- 形を作る ----------
  function builder() {
    const P = [], N = [], UV = [], C = [], W = [], I = [];
    const vert = (p, n, u, v, c, flex, ph, leaf) => { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); UV.push(u, v); C.push(c[0], c[1], c[2]); W.push(flex, ph, leaf); return P.length / 3 - 1; };
    const cell = (t, u, v, pad) => [((t % 4) + pad + u * (1 - 2 * pad)) / 4, (Math.floor(t / 4) + pad + v * (1 - 2 * pad)) / 4];
    return {
      get triangles() { return I.length / 3; },
      /** 折れ線に沿った管。pts：点、rad：太さ、n：角の数 */
      tube(pts, rad, n, bark, col, flex) {
        let ref = [1, 0, 0.2], prev = null, along = 0;
        const rows = pts.map((p, i) => {
          const d = nor(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)]));
          let x = nor(cross(d, ref));
          if (prev && x[0] * prev[0] + x[1] * prev[1] + x[2] * prev[2] < 0) x = x.map((q) => -q);
          prev = x;
          const y = cross(d, x);
          if (i) along += len(sub(p, pts[i - 1]));
          return [p, x, y, rad[i], along, flex ? flex * (i / (pts.length - 1)) : 0];
        });
        const span = Math.max(1.6, rad[0] * 7);             // 樹皮の絵 1 枚分の長さ
        for (let i = 0; i < rows.length - 1; i++) {
          // 絵は 1 マスの中だけを使うので、節ごとに折り返して続ける
          const f0 = rows[i][4] / span, f1 = rows[i + 1][4] / span, m = Math.floor(f0), odd = m % 2;
          const v0 = clamp(f0 - m, 0, 1), v1 = clamp(f1 - m, 0, 1), base = P.length / 3;
          [[rows[i], v0], [rows[i + 1], v1]].forEach(([[p, x, y, r, , fl], v]) => {
            for (let k = 0; k <= n; k++) {
              const a = (k / n) * 6.2832, q = [0, 1, 2].map((j) => x[j] * Math.cos(a) + y[j] * Math.sin(a));
              const [uu, vv] = cell(bark, k / n, odd ? 1 - v : v, 0.03);
              vert(add(p, q, r), q, uu, vv, col, fl, 0, 0);
            }
          });
          for (let k = 0; k < n; k++) { const a = base + k, b = a + n + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
        }
      },
      /** 小枝の板。root：付け根、up：伸びる向き、face：板の面の向き、n：光を当てる向き */
      card(root, up, face, w, h, tile, n, col, flex, ph, down) {
        const y = nor(up);
        let x = cross(y, face);
        if (len(x) < 1e-3) x = cross(y, [0.3, 0.2, 1]);
        x = nor(x);
        const z = cross(x, y), base = P.length / 3;
        [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 1]].forEach(([a, b]) => {
          const p = add(add(add(root, x, a * w), y, b * h), z, (Math.abs(a) * 0.24 - 0.10) * w * (b ? 1 : 0.4));
          const [u, v] = cell(tile, a + 0.5, down ? b : 1 - b, 0.012);
          vert(p, nor(add(n, x, a * 0.9)), u, v, col, flex * (0.35 + 0.65 * b), ph, 1);
        });
        I.push(base, base + 1, base + 2, base, base + 2, base + 3);
      },
      done(T) {
        const g = new T.InstancedBufferGeometry();
        const f = (a, n) => new T.BufferAttribute(new Float32Array(a), n);
        g.setAttribute('position', f(P, 3)); g.setAttribute('nrm', f(N, 3)); g.setAttribute('uv', f(UV, 2)); g.setAttribute('col', f(C, 3)); g.setAttribute('sw', f(W, 3));
        g.setIndex(new T.BufferAttribute(new Uint16Array(I), 1));
        return g;
      }
    };
  }
  /** a → b へ、上（下）にたわむ曲線の点 */
  function curve(a, b, n, lift, rnd, wob) {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, k = Math.sin(Math.PI * t), p = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * t);
      p[1] += lift * k;
      if (wob && i && i < n) { p[0] += (rnd() - 0.5) * wob; p[2] += (rnd() - 0.5) * wob; }
      out.push(p);
    }
    return out;
  }

  /** 広葉樹・桜・もみじ・松：太い枝の先に葉のかたまりを作り、かたまりごとに小枝を付ける。lod 0：近く、1：中ほど */
  function broad(T, sp, H, R0, leafCol, barkCol, seed, lod) {
    const o = BROAD[sp], b = builder(), rnd = rng(seed), R = R0 * o.wide;
    const lum = o.lum || 1;
    const topY = H * 0.98, forkY = H * o.trunk, r0 = Math.max(0.09, H * 0.021 * o.fat);
    const bend = o.bend ? R * 0.32 : (o.lean || 0) * R, ba = rnd() * 6.283;
    // 幹
    const trunkTop = o.vase || sp === 'sakura' || sp === 'maple' ? forkY * 1.25 : H * (o.cone ? 0.9 : o.bend ? 0.84 : 0.60);
    const spine = [];
    const nT = lod ? 3 : 6;
    for (let i = 0; i <= nT; i++) {
      const t = i / nT;
      const s = o.bend ? Math.sin(t * 4.4) * bend * 0.8 : t * t * bend;
      spine.push([Math.cos(ba) * s, -0.35 + (trunkTop + 0.35) * t, Math.sin(ba) * s]);
    }
    const onTrunk = (y) => { const f = clamp((y + 0.35) / (trunkTop + 0.35), 0, 1) * nT, i = Math.min(nT - 1, Math.floor(f)), t = f - i; return [0, 1, 2].map((j) => spine[i][j] + (spine[i + 1][j] - spine[i][j]) * t); };
    const trunkR = (y) => r0 * (1 - 0.62 * clamp(y / trunkTop, 0, 1));
    b.tube(spine, spine.map((p, i) => (i === 0 ? r0 * 1.5 : trunkR(p[1]))), lod ? 5 : 8, o.bark, barkCol, 0);
    if (!lod) for (let k = 0; k < 5; k++) {                 // 根もとの張り出し
      const a = k * 1.2566 + rnd() * 0.6, d = [Math.cos(a), 0, Math.sin(a)];
      b.tube([add([0, r0 * 2.2, 0], d, r0 * 0.75), add([0, r0 * 0.5, 0], d, r0 * 1.5), add([0, -0.28, 0], d, r0 * 2.7)], [r0 * 0.34, r0 * 0.42, r0 * 0.2], 4, o.bark, barkCol, 0);
    }
    // 葉のかたまり
    const centre = [Math.cos(ba) * bend * 0.6, H * o.top, Math.sin(ba) * bend * 0.6];
    const low = o.vase ? H * 0.5 : Math.max(forkY + H * 0.08, H * 0.30);
    const clumps = [];
    const golden = 2.39996, spin = rnd() * 6.283;
    for (let k = 0; k < o.limbs; k++) {
      const f = (k + 0.5) / o.limbs;                        // 0 下 → 1 上
      const a = spin + k * golden + (rnd() - 0.5) * 0.5;
      const y = low + (topY - low) * (0.08 + 0.80 * f);
      let prof;                                             // その高さでの樹冠の半径
      if (o.cone) prof = 1 - 0.82 * f;
      else if (o.bend) prof = 1 - 0.68 * f;
      else { const e = (y - H * o.top) / (y > H * o.top ? topY * 1.02 - H * o.top : (H * o.top - low) * 1.35); prof = Math.sqrt(Math.max(0.05, 1 - e * e)); }
      const cr = R * o.clump * (0.86 + rnd() * 0.3) * (o.bend || o.cone ? 0.75 + 0.35 * prof : 1);
      const rad = Math.max(0, R * prof - cr * 0.72) * (0.86 + rnd() * 0.2);
      const c = [centre[0] + Math.cos(a) * rad, y - (o.droop ? R * o.droop * prof : 0), centre[2] + Math.sin(a) * rad];
      c[1] = Math.min(c[1], topY - cr * o.flat * 0.8);
      clumps.push([c, cr]);
    }
    if (!o.bend) clumps.push([[centre[0], topY - R * o.clump * o.flat * 0.95, centre[2]], R * o.clump * 1.02]);
    else clumps.push([[spine[nT][0], topY - 0.35, spine[nT][2]], R * o.clump * 0.8]);
    // 枝と小枝
    const total = clumps.reduce((s, c) => s + c[1] * c[1], 0);
    const cards = (lod ? 74 : 560) * (o.cone ? 1.1 : 1) * (o.many || 1);
    const unit = Math.sqrt(R * R * 4 * (0.5 + 0.5 * o.flat) * 3.3 / 560) * 1.95 * o.size * (lod ? 2.1 : 1);
    clumps.forEach(([c, cr], k) => {
      const from = o.vase || sp === 'sakura' || sp === 'maple' ? onTrunk(forkY * (0.86 + 0.36 * rnd())) : onTrunk(clamp(c[1] - len([c[0], 0, c[2]]) * (0.25 + o.up * 0.6), forkY, trunkTop));
      const l = len(sub(c, from)), r = clamp(trunkR(from[1]) * (o.vase || sp === 'sakura' ? 0.62 : 0.46), 0.03, 0.4);
      const pts = curve(from, c, lod ? 2 : 4, o.vase ? -l * 0.05 : sp === 'sakura' ? l * 0.13 : o.bend ? l * 0.04 : -l * 0.08, rnd, l * (o.bend || sp === 'sakura' ? 0.13 : 0.08));
      if (!lod || k % 2 === 0 || o.vase) b.tube(pts, pts.map((_, i) => r * (1 - 0.72 * i / (pts.length - 1))), lod ? 3 : 5, o.bark, barkCol, 0.25);
      const n = Math.max(3, Math.round(cards * cr * cr / total));
      for (let i = 0; i < n; i++) {
        // かたまりの表面（上に多く）に、球の上の等間隔の点で配る
        const t = (i + 0.5) / n, hy = o.layer ? 1 - 1.35 * t : 1 - 1.72 * t, hr = Math.sqrt(Math.max(0, 1 - hy * hy)), a = i * golden + k * 1.7;
        const q = [Math.cos(a) * hr, hy, Math.sin(a) * hr];
        const depth = 0.58 + 0.50 * rnd();
        const p = [c[0] + q[0] * cr * depth, c[1] + q[1] * cr * o.flat * depth, c[2] + q[2] * cr * depth];
        const out = nor([p[0] - centre[0], (p[1] - centre[1]) * 1.1 + R * 0.12, p[2] - centre[2]]);
        const nn = nor(add(add(q, out, 0.9), [0, 1, 0], 0.25));
        const w = unit * (0.82 + rnd() * 0.42);
        let up = nor(add(add(q, out, 0.7), [rnd() - 0.5, 0.15 + rnd() * 0.5, rnd() - 0.5], 0.9));
        let face = [nn[0] + (rnd() - 0.5) * 1.3, nn[1] + (rnd() - 0.5) * 0.9 + 0.2, nn[2] + (rnd() - 0.5) * 1.3];
        if (o.layer) { up = nor([q[0] + rnd() - 0.5, o.bend ? 0.75 : 0.10, q[2] + rnd() - 0.5]); face = o.bend ? [q[2] + rnd() - 0.5, 0.35, -q[0] + rnd() - 0.5] : [(rnd() - 0.5) * 0.9, 1, (rnd() - 0.5) * 0.9]; }
        if (o.droop && q[1] < 0.1) up = nor([q[0], -0.55, q[2]]);
        // 奥と下は暗く（空の光が届かない）
        const e = clamp((p[1] - low) / (topY - low), 0, 1), inner = clamp(len(sub(p, centre)) / R, 0, 1);
        const ao = (0.46 + 0.34 * e + 0.26 * inner) * (0.86 + 0.14 * q[1]) * (0.88 + rnd() * 0.26) * lum;
        const warm = (rnd() - 0.5) * 0.14, col = [leafCol[0] * ao * (1 + warm), leafCol[1] * ao, leafCol[2] * ao * (1 - warm)];
        const root = add(p, up, -w * 0.46);
        if (!lod && i % 9 === 0) b.tube([pts[2 + (i % 3)], add(root, up, w * 0.3)], [r * 0.24, r * 0.07], 3, o.bark, barkCol, 0.6);
        b.card(root, up, face, w, w, o.tile, nn, col, 1, rnd() * 6.283);
      }
    });
    return b;
  }

  /** 杉・からまつ：まっすぐな幹に、たれた枝を段々に */
  function conifer(T, sp, H, R0, leafCol, barkCol, seed, lod) {
    const b = builder(), rnd = rng(seed), larch = sp === 'larch';
    const R = R0 * (larch ? 1.05 : 0.86), r0 = Math.max(0.08, H * (larch ? 0.014 : 0.019));
    const base = H * (larch ? 0.16 : 0.24), lean = (rnd() - 0.5) * 0.25, nT = lod ? 3 : 6, pts = [];
    for (let i = 0; i <= nT; i++) { const t = i / nT; pts.push([lean * t * t, -0.5 + (H * 0.985 + 0.5) * t, lean * 0.6 * t * t]); }
    b.tube(pts, pts.map((_, i) => (i ? 1 : 1.45) * r0 * (1 - 0.94 * i / nT)), lod ? 5 : 8, 12, barkCol, 0);
    if (!lod) for (let k = 0; k < 5; k++) {
      const a = k * 1.2566 + rnd(), d = [Math.cos(a), 0, Math.sin(a)];
      b.tube([add([0, r0 * 2.6, 0], d, r0 * 0.8), add([0, -0.3, 0], d, r0 * 2.2)], [r0 * 0.3, r0 * 0.3], 4, 12, barkCol, 0);
    }
    const rows = lod ? 10 : 25, golden = 2.39996;
    let k = 0;
    for (let i = 0; i < rows; i++) {
      const f = i / (rows - 1), y = base + (H * 0.955 - base) * Math.pow(f, 0.92);
      const round = Math.pow(1 - f, larch ? 0.85 : 0.62) * Math.min(1, 0.72 + f * 2.2);     // 古い杉は下が少しせまい
      const reach = Math.max(0.22, R * round), n = Math.max(3, Math.round((lod ? 6 : 10) * (0.45 + 0.55 * round)));
      for (let j = 0; j < n; j++, k++) {
        const a = k * golden + rnd() * 0.5, L = reach * (0.78 + rnd() * 0.32), d = [Math.cos(a), 0, Math.sin(a)];
        const y0 = y + (rnd() - 0.5) * (H - base) / rows * 0.9;
        const root = [lean * f * f, y0, 0], drop = larch ? 0.02 : 0.10 + 0.26 * (1 - f);
        const tip = [d[0] * L, y0 - L * drop + (f > 0.75 ? L * 0.5 : 0), d[2] * L];
        if (!lod && f < 0.85 && (larch || j % 3 === 0)) b.tube([root, add(root, sub(tip, root), 0.62)], [r0 * 0.24 * (1 - f * 0.6), 0.012], 3, 12, barkCol, 0.4);
        const parts = lod || reach < R * 0.4 ? 1 : 2;
        for (let m = 0; m < parts; m++) {                   // 内側と先の 2 枚
          const s = parts === 1 ? 0.0 : m * 0.42, w = (parts === 1 ? L * 1.12 : L * 0.74) * (lod ? 1.1 : 1);
          const o = add(root, sub(tip, root), s), up = nor([d[0] + (rnd() - 0.5) * 0.5, (tip[1] - y0) / L - 0.10 - m * 0.16, d[2] + (rnd() - 0.5) * 0.5]);
          const side = rnd() - 0.5;
          const nn = nor([d[0], 0.55 + 0.5 * f, d[2]]);
          const ao = (0.40 + 0.34 * (s + 0.35) + 0.30 * f) * (0.86 + rnd() * 0.28) * 1.16, warm = (rnd() - 0.5) * 0.12;
          b.card(o, up, [d[0] * 0.25 - d[2] * side * 1.5, 1, d[2] * 0.25 + d[0] * side * 1.5], Math.max(0.5, w * (larch ? 0.8 : 0.98)), Math.max(0.55, w), 3, nn,
            [leafCol[0] * ao * (1 + warm), leafCol[1] * ao, leafCol[2] * ao * (1 - warm)], 0.8, rnd() * 6.283);
        }
      }
    }
    for (let j = 0; j < (lod ? 2 : 3); j++) b.card([lean, H * 0.88, 0], [0, 1, 0], [Math.cos(j * 1.05), 0, Math.sin(j * 1.05)], H * 0.075, H * 0.13, 3, [Math.cos(j * 1.05) * 0.4, 0.9, 0.2], leafCol, 0.9, j);
    return b;
  }

  /** しだれ柳 */
  function willow(T, H, R0, leafCol, barkCol, seed, lod) {
    const b = builder(), rnd = rng(seed), R = R0 * 1.18, r0 = H * 0.026, lean = [(rnd() - 0.5) * 0.7, 0, (rnd() - 0.5) * 0.7];
    const fork = add([0, H * 0.42, 0], lean, 0.8);
    b.tube(lod ? [[0, -0.3, 0], fork] : [[0, -0.3, 0], [0.05, H * 0.14, 0.04], add([0, H * 0.29, 0], lean, 0.4), fork], lod ? [r0 * 1.3, r0 * 0.8] : [r0 * 1.5, r0 * 1.05, r0 * 0.9, r0 * 0.8], lod ? 5 : 8, 14, barkCol, 0);
    const n = 9;
    for (let k = 0; k < n; k++) {
      const a = k * 2.39996 + rnd() * 0.4, far = k < 6 ? 0.80 : 0.36, d = [Math.cos(a), 0, Math.sin(a)];
      const top = add([lean[0], H * (k < 6 ? 0.72 : 0.90) - rnd() * H * 0.12, lean[2]], d, R * far * (0.72 + rnd() * 0.40));
      const pts = curve(fork, top, lod ? 2 : 5, (top[1] - fork[1]) * 0.62, rnd, 0.16);
      b.tube(pts, pts.map((_, i) => r0 * 0.5 * (1 - 0.8 * i / (pts.length - 1))), lod ? 3 : 5, 14, barkCol, 0.3);
      const m = lod ? 5 : 22;
      for (let i = 0; i < m; i++) {                          // 枝に沿って、すだれのようにたらす
        const t = 0.34 + 0.72 * (i + rnd() * 0.6) / m, f = Math.min(0.999, t) * (pts.length - 1), q = Math.floor(f), s = f - q;
        const p = [0, 1, 2].map((j) => pts[q][j] + (pts[q + 1][j] - pts[q][j]) * s);
        const o = add(p, d, (t - 0.6) * 0.7), side = [-d[2], 0, d[0]], off = (rnd() - 0.5) * R * 0.62;
        const root = add(o, side, off), h = clamp((root[1] - H * 0.14) * (0.42 + rnd() * 0.56), 0.8, H * 0.7);
        const w = (lod ? 1.6 : 0.80) * (0.85 + rnd() * 0.3) * (H / 5.5), ry = rnd() * 3.1416;
        const nn = nor([root[0] * 0.8, 0.8, root[2] * 0.8]), ao = (0.62 + 0.40 * clamp(Math.hypot(root[0], root[2]) / R, 0, 1)) * (0.86 + rnd() * 0.3) * 1.14;
        b.card(root, [(rnd() - 0.5) * 0.14 + d[0] * 0.06, -1, (rnd() - 0.5) * 0.14 + d[2] * 0.06], [Math.cos(ry), 0, Math.sin(ry)], w, h, 7, nn, leafCol.map((c) => c * ao), 2.4, rnd() * 6.283, true);
        if (i % 3 === 0) b.card(add(p, [0, -0.25, 0], 1), [d[0] + rnd() - 0.5, 0.7, d[2] + rnd() - 0.5], [d[2], 0.6, -d[0]], w * 1.3, w * 1.3, 1, nn, leafCol.map((c) => c * ao), 0.8, rnd() * 6);   // こずえの若い枝
      }
    }
    return b;
  }

  function bamboo(T, H, R0, leafCol, barkCol, seed, lod) {
    const b = builder(), rnd = rng(seed), n = lod ? 4 : 7, green = [leafCol[0] * 1.5, leafCol[1] * 1.35, leafCol[2] * 1.1];
    for (let k = 0; k < n; k++) {
      const a = k * 2.4, r = R0 * 0.7 * Math.sqrt((k + 0.4) / n), h = H * (0.82 + rnd() * 0.18), x = Math.cos(a) * r, z = Math.sin(a) * r, l = 0.5 + rnd() * 0.5;
      const at = (t) => [x + Math.cos(a) * l * t * t, -0.2 + h * t - 0.35 * t * t * t, z + Math.sin(a) * l * t * t];
      b.tube(lod ? [at(0), at(0.6), at(1)] : [at(0), at(0.3), at(0.6), at(0.82), at(1)], lod ? [0.05, 0.04, 0.01] : [0.055, 0.05, 0.04, 0.028, 0.008], lod ? 3 : 5, 15, green, 0.5);
      const m = lod ? 5 : 14;
      for (let i = 0; i < m; i++) {
        const t = 0.42 + 0.58 * (i + rnd()) / m, p = at(t), q = rnd() * 6.283, w = (lod ? 1.5 : 0.95) * (0.8 + rnd() * 0.4), ao = (0.6 + 0.5 * t) * (0.85 + rnd() * 0.3) * 1.15;
        b.card(p, [Math.cos(q), 0.15 - rnd() * 0.5, Math.sin(q)], [rnd() - 0.5, 1, rnd() - 0.5], w, w, 8, nor([Math.cos(q), 0.8, Math.sin(q)]), leafCol.map((c) => c * ao), 1.4, rnd() * 6);
      }
    }
    return b;
  }

  /** 茂み（つつじ・庭木の下草）・草・しだ */
  function under(T, sp, H, R0, leafCol, barkCol, seed, lod) {
    const b = builder(), rnd = rng(seed);
    if (sp === 'grass') {
      const n = lod ? 2 : 5, w = Math.max(0.34, R0 * 2.0), h = Math.max(0.3, H * 1.05);
      for (let k = 0; k < n; k++) {
        const a = k * 3.1416 / n + rnd() * 0.3, x = lod ? 0 : (rnd() - 0.5) * w * 0.5, z = lod ? 0 : (rnd() - 0.5) * w * 0.5, ao = 0.95 + rnd() * 0.35;
        b.card([x, -0.04, z], [(rnd() - 0.5) * 0.3, 1, (rnd() - 0.5) * 0.3], [Math.cos(a), 0, Math.sin(a)], w * 1.2, h, 9, [0, 1, 0], leafCol.map((c) => c * ao), 1.3, rnd() * 6);
      }
      return b;
    }
    if (sp === 'fern') {
      const n = lod ? 4 : 9;
      for (let k = 0; k < n; k++) {
        const a = k * 6.283 / n + rnd() * 0.4, l = Math.max(0.35, R0 * 1.15) * (0.8 + rnd() * 0.35), ao = 0.8 + rnd() * 0.4;
        b.card([0, 0.03, 0], [Math.cos(a), 0.62 + rnd() * 0.45, Math.sin(a)], [-Math.cos(a) * 0.6, 1, -Math.sin(a) * 0.6], l * 0.62, l, 11, [Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3], leafCol.map((c) => c * ao), 0.7, rnd() * 6);
      }
      return b;
    }
    if (sp === 'flower') {                                  // 花だん：緑の葉の上に、色の花
      const n = lod ? 4 : 12;
      for (let k = 0; k < n; k++) {
        const a = k * 2.39996, r = R0 * 0.8 * Math.sqrt((k + 0.3) / n), w = R0 * (lod ? 1.3 : 0.75), up = k % 2, h = H * (up ? 0.95 : 0.6), ao = 0.85 + rnd() * 0.3;
        b.card([Math.cos(a) * r, h - w * 0.4, Math.sin(a) * r], [rnd() - 0.5, 0.8, rnd() - 0.5], [rnd() - 0.5, 1, rnd() - 0.5], w, w, up ? 2 : 10, [Math.cos(a) * 0.3, 1, Math.sin(a) * 0.3],
          up ? leafCol.map((c) => c * ao * 1.1) : [0.12 * ao, 0.24 * ao, 0.07 * ao], 0.5, rnd() * 6);
      }
      return b;
    }
    const n = lod ? 9 : 30, R = R0 * 1.04, h = Math.max(0.4, H);
    if (!lod) for (let k = 0; k < 4; k++) { const a = k * 1.57 + rnd(); b.tube([[0, -0.1, 0], [Math.cos(a) * R * 0.5, h * 0.6, Math.sin(a) * R * 0.5]], [0.035, 0.012], 3, 15, barkCol, 0.2); }
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, y = 1 - 0.98 * t, hr = Math.sqrt(1 - y * y), a = i * 2.39996, q = [Math.cos(a) * hr, y, Math.sin(a) * hr], lump = 0.80 + 0.22 * Math.sin(a * 3 + seed);
      const w = Math.sqrt(R * Math.max(R, h)) * (lod ? 1.15 : 0.74) * (0.85 + rnd() * 0.3), p = [q[0] * R * lump * 0.76, 0.06 + q[1] * h * lump * 0.74, q[2] * R * lump * 0.76];
      const up = nor(add(q, [rnd() - 0.5, 0.7, rnd() - 0.5], 0.8)), ao = (0.52 + 0.52 * y) * (0.86 + rnd() * 0.3) * 1.12;
      b.card(add(p, up, -w * 0.5), up, [q[0] + (rnd() - 0.5), q[1] + 0.3, q[2] + (rnd() - 0.5)], w, w, 10, nor(add(q, [0, 1, 0], 0.4)), leafCol.map((c) => c * ao), 0.5, rnd() * 6);
    }
    return b;
  }
  const UNDER = { flower: 1, bush: 1, grass: 1, fern: 1 };
  function build(T, sp, H, R, leafCol, barkCol, seed, lod) {
    if (sp === 'cedar' || sp === 'larch') return conifer(T, sp, H, R, leafCol, barkCol, seed, lod);
    if (sp === 'willow') return willow(T, H, R, leafCol, barkCol, seed, lod);
    if (sp === 'bamboo') return bamboo(T, H, R, leafCol, barkCol, seed, lod);
    if (UNDER[sp]) return under(T, sp, H, R, leafCol, barkCol, seed, lod);
    return broad(T, sp, H, R, leafCol, barkCol, seed, lod);
  }

  // ---------- 描き方 ----------
  const WIND = `
uniform float uTime, uGust;
vec2 treeWind(vec3 w) {        // 突風：ゆっくり地面を渡る波
  float a = sin(uTime * 0.55 + w.x * 0.050 + w.z * 0.032), b = sin(uTime * 0.31 - w.x * 0.021 + w.z * 0.047 + 1.7);
  return vec2(0.80, 0.60) * uGust * (0.42 + 0.40 * a + 0.34 * b * a);
}`;
  const LIGHT = `
varying vec3 vView, vN;
uniform vec3 uAmb, uSunC, uSunV, uUpV;
uniform vec4 uFx;
uniform mat4 uShM;
uniform sampler2D uShT;
uniform vec3 fogColor;
uniform float fogNear, fogFar, uPass, uShake;
float treeShadow() {
  vec3 q = (uShM * vec4(vView, 1.0)).xyz;
  vec2 e = abs(q.xy - 0.5);
  float edge = smoothstep(0.5, 0.42, max(e.x, e.y)) * step(q.z, 1.0), o = 0.0009, z = q.z - 0.0045;
  float k = step(z, texture2D(uShT, q.xy + vec2(o, o * 0.4)).r) + step(z, texture2D(uShT, q.xy - vec2(o, o * 0.4)).r) + step(z, texture2D(uShT, q.xy + vec2(-o * 0.4, o)).r);
  return 1.0 - (1.0 - k / 3.0) * edge * uFx.x;
}
vec3 treeLight(vec3 base, vec3 n, float leaf) {
  float d = dot(n, uSunV), up = dot(n, uUpV), sh = treeShadow();
  float w = mix(max(d, 0.0), clamp((d + 0.45) / 1.45, 0.0, 1.0), leaf);
  vec3 L = uAmb * (0.80 + 0.24 * up) + uSunC * w * sh * 1.25;
  float back = pow(max(dot(normalize(vView), uSunV), 0.0), 3.0);
  vec3 through = base * vec3(1.15, 1.12, 0.55) * uSunC * leaf * (0.16 + 1.5 * back) * sh;     // 葉を透ける日の光
  return base * L + through;
}
vec4 treeOut(vec3 c) {
  return vec4(mix(c, fogColor, smoothstep(fogNear, fogFar, -vView.z)), 1.0);
}
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }`;
  const VERT = `
attribute vec3 nrm, col, sw;
attribute vec4 iPos, iRot;
varying vec2 vUv, vMix;
varying vec3 vCol, vView, vN;
varying float vLeaf;
uniform vec3 uEye;
uniform vec4 uRange;           // 入る距離・幅、出る距離・幅
uniform float uTall;
uniform float uPass;
${WIND}
void main() {
  float s = iPos.w, d = distance(iPos.xz, uEye.xz);
  vMix = uPass > 1.5 ? vec2(2.0, -1.0) : vec2(uRange.x <= 0.0 ? 2.0 : smoothstep(uRange.x - uRange.y, uRange.x, d), smoothstep(uRange.z - uRange.w, uRange.z, d));
  if (uPass > 0.5 && uPass < 1.5) vMix = vec2(step(0.5, vMix.x) * 2.0, step(0.5, vMix.y));
  vUv = uv; vLeaf = sw.z;
  float hue = fract(iRot.w * 1.731) - 0.5;
  vCol = col * (sw.z > 0.5 ? iRot.z * vec3(1.0 + hue * 0.16, 1.0, 1.0 - hue * 0.14) : vec3(1.0));
  if (vMix.x <= 0.0 || vMix.y >= 1.0) { gl_Position = vec4(3.0, 3.0, 3.0, 1.0); vView = vec3(0.0); vN = vec3(0.0); return; }
  vec3 p = position * s;
  p = vec3(p.x * iRot.x + p.z * iRot.y, p.y, -p.x * iRot.y + p.z * iRot.x);
  vec3 n = vec3(nrm.x * iRot.x + nrm.z * iRot.y, nrm.y, -nrm.x * iRot.y + nrm.z * iRot.x);
  if (uGust > 0.0 && uPass < 0.5) {
    vec2 g = treeWind(iPos.xyz);
    float h = max(p.y, 0.0) / uTall, t = uTime;
    p.xz += g * h * h * 0.16 * min(uTall, 9.0) * 0.18;                                                // 幹のしなり
    float a = iRot.w + sw.y + p.x * 0.5;
    p.xz += (g * (0.35 + 0.65 * sin(t * 1.6 + a)) + vec2(sin(t * 2.3 + a * 1.3), cos(t * 2.0 + a)) * 0.10) * sw.x * 0.10;  // 枝
    p.y += sin(t * 3.4 + a * 2.1) * sw.x * sw.z * 0.018 * (0.5 + length(g));                          // 葉
  }
  vec4 mv = viewMatrix * vec4(p + iPos.xyz, 1.0);
  vView = mv.xyz;
  vN = mat3(viewMatrix) * n;
  gl_Position = projectionMatrix * mv;
}`;
  const FRAG = `
varying vec2 vUv, vMix;
varying vec3 vCol;
varying float vLeaf;
uniform sampler2D uMap;
uniform float uTexel, uSoft;
${LIGHT}
void main() {
  vec4 t = texture2D(uMap, vUv);
  vec2 dx = dFdx(vUv) * uTexel, dy = dFdy(vUv) * uTexel;
  float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy)) + 1e-6));
  float a = vLeaf > 0.5 ? t.a * (1.0 + lod * 0.26) : 1.0;                    // 遠くで葉がやせないように
  if (vLeaf > 0.5 && uPass < 0.5) a *= smoothstep(0.10, 0.52, abs(dot(normalize(cross(dFdx(vView), dFdy(vView))), normalize(vView))));   // 真横から見た板は消す
  float cut = uSoft > 0.5 ? clamp((a - 0.45) / max(fwidth(a), 0.02) + 0.5, 0.0, 1.0) : step(0.45, a);
  if (cut < 0.02) discard;
  if (uPass < 0.5) { float g = grain(gl_FragCoord.xy); if (g >= vMix.x || g < vMix.y) discard; }
  vec3 base = t.rgb * vCol;
  if (uPass > 1.5) { gl_FragColor = vec4(sqrt(base), 1.0); return; }          // 遠くの絵を作るとき
  if (uPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  gl_FragColor = treeOut(treeLight(base, normalize(vN), vLeaf));
  #include <colorspace_fragment>
  gl_FragColor.a = cut;
}`;
  // 遠くの木：1 枚の絵を、いつもこちらへ向ける。光は木の丸みを計算して当てる
  const FAR_VERT = `
attribute vec4 iPos, iRot;
attribute vec4 iCell;          // 絵の行・大きさ・下のはし・背の高さ
varying vec2 vUv, vQ;
varying vec3 vView, vN, vR, vF, vTint;
varying float vMix, vEnd;
uniform vec3 uEye, uFace;
uniform vec4 uRange;
uniform float uRows, uEnd, uPass;
${WIND}
void main() {
  vec3 to = uFace.y > 0.5 ? vec3(uFace.x, 0.0, uFace.z) : vec3(uEye.x - iPos.x, 0.0, uEye.z - iPos.z);
  float d = distance(iPos.xz, uEye.xz);
  vMix = uRange.x <= 0.0 ? 2.0 : smoothstep(uRange.x - uRange.y, uRange.x, d);
  vEnd = smoothstep(uEnd - 6.0, uEnd, d);
  if (uPass > 0.5) vMix = step(0.5, vMix) * 2.0;
  if (vMix <= 0.0) { gl_Position = vec4(3.0, 3.0, 3.0, 1.0); return; }
  vec3 f = normalize(to + vec3(1e-4, 0.0, 0.0)), r = vec3(f.z, 0.0, -f.x);
  float s = iPos.w * iCell.y;
  vec3 p = iPos.xyz + r * position.x * s + vec3(0.0, iCell.z * iPos.w + (position.y + 0.5) * s, 0.0);
  if (uPass < 0.5) p.xz += treeWind(iPos.xyz) * (position.y + 0.5) * (position.y + 0.5) * 0.16;
  // 木の向きから見た角度 → 4 つの絵のうち近いもの
  vec2 l = vec2(f.x * iRot.x - f.z * iRot.y, f.x * iRot.y + f.z * iRot.x);
  float k = mod(floor(atan(l.x, l.y) / 1.5707963 + 0.5) + 4.0, 4.0);
  vUv = vec2((k + 0.5 + position.x * 0.98) / 4.0, (iCell.x + 0.5 + position.y * 0.98) / uRows);
  vQ = position.xy * 2.0;
  float hue = fract(iRot.w * 1.731) - 0.5;
  vTint = iRot.z * vec3(1.0 + hue * 0.16, 1.0, 1.0 - hue * 0.14);
  vR = mat3(viewMatrix) * r; vF = mat3(viewMatrix) * f; vN = vec3(0.0);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vView = mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
  const FAR_FRAG = `
varying vec2 vUv, vQ;
varying vec3 vR, vF, vTint;
varying float vMix, vEnd;
uniform sampler2D uFar;
${LIGHT}
void main() {
  vec4 t = texture2D(uFar, vUv);
  if (t.a < 0.34) discard;
  if (uPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  float g = grain(gl_FragCoord.xy);
  if (g >= vMix || g < vEnd) discard;
  vec3 c = t.rgb / t.a;
  vec3 n = normalize(vR * vQ.x + uUpV * (vQ.y * 0.8 + 0.3) + vF * sqrt(max(0.05, 1.0 - dot(vQ, vQ) * 0.6)));
  gl_FragColor = treeOut(treeLight(c * c * vTint, n, 1.0));
  #include <colorspace_fragment>
}`;

  /** 型の形から、背の高さ・横幅・葉と幹の色を読む（木はその場所のために作った大きさのまま） */
  function measure(g) {
    const p = g.attributes.position.array, c = g.attributes.color.array, m = g.attributes.mat && g.attributes.mat.array;
    let hi = -1e9, x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i < p.length; i += 3) { hi = Math.max(hi, p[i + 1]); x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 2]); z1 = Math.max(z1, p[i + 2]); }
    const leaf = [0, 0, 0, 0], wood = [0, 0, 0, 0];
    for (let i = 0; i < p.length / 3; i++) {
      const o = (m ? m[i] === 7 : p[i * 3 + 1] > hi * 0.4) ? leaf : wood;
      for (let k = 0; k < 3; k++) o[k] += c[i * 3 + k] / 65535;
      o[3]++;
    }
    const mean = (o, d) => (o[3] ? [o[0] / o[3], o[1] / o[3], o[2] / o[3]] : d);
    return { H: hi, R: (x1 - x0 + z1 - z0) / 4, leaf: mean(leaf, [0.08, 0.2, 0.06]), wood: mean(wood, [0.12, 0.08, 0.05]) };
  }

  /**
   * 木を置く。o：{ T, scene, ctx, model, low, touch, every(name), geometry(name), seed }
   * 返り値：ここで描く型の名前の Set（FieldModel.draw は残りを今までの方法で描く）
   */
  function create(o) {
    const { T, scene, ctx, model, low, touch } = o;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const stage = Object.keys(IJC.FieldModels || {}).find((k) => IJC.FieldModels[k] === model) || '';
    const names = Object.keys(model.scatter || {}).filter((n) => ((model.group && model.group[n]) || 'tree') !== 'prop' && speciesOf(stage, n));
    if (!names.length) return new Set();
    const rand = rng(o.seed || 7);
    const size = low || touch ? 1024 : 2048;
    const a = atlas(size);
    const tex = new T.DataTexture(a.data, size, size, T.RGBAFormat);
    tex.colorSpace = T.SRGBColorSpace;
    tex.magFilter = T.LinearFilter;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = low ? 1 : 4;
    tex.needsUpdate = true;
    ctx.own(tex);
    const v = (x) => ({ value: x });
    const none = new T.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, T.RGBAFormat);
    none.needsUpdate = true;
    ctx.own(none);
    const shared = {
      uMap: v(tex), uTexel: v(size), uSoft: v(!low && !touch && (window.devicePixelRatio || 1) < 2 ? 1 : 0), uTime: v(0), uGust: v(reduce ? 0 : 1), uShake: v(0),
      uEye: v(new T.Vector3()), uFace: v(new T.Vector3()), uPass: v(0), uFar: v(none), uRows: v(1), uEnd: v(80),
      fogColor: v(new T.Color(1, 1, 1)), fogNear: v(30), fogFar: v(80),
      uAmb: v(new T.Vector3(0.9, 0.9, 0.9)), uSunC: v(new T.Vector3()), uSunV: v(new T.Vector3(0, 1, 0)), uUpV: v(new T.Vector3(0, 1, 0)),
      uFx: v(new T.Vector4()), uShM: v(new T.Matrix4().setPosition(9, 9, 9)), uShT: v(none)
    };
    const material = (range, tall) => {
      // uniforms は参照を分け合う（空の値は sky-kit が後から同じ名前で入れ替える）
      const m = new T.ShaderMaterial({ uniforms: Object.assign({}, shared, { uRange: v(range), uTall: v(tall) }), vertexShader: VERT, fragmentShader: FRAG, side: T.DoubleSide });
      m.alphaToCoverage = shared.uSoft.value > 0.5;
      // 葉のふちの透明度は「点の数」だけに使い、画面には残さない（残すとページの白が透ける）
      Object.assign(m, { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.ZeroFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
      m.userData.sky = true;
      ctx.own(m);
      return m;
    };
    const mesh = (geo, m, name, order) => {
      const x = new T.Mesh(geo, m);
      x.frustumCulled = false;
      x.matrixAutoUpdate = false;
      x.renderOrder = order;
      x.name = name;
      x.visible = false;
      ctx.add(x);
      return x;
    };
    const inst = (geo, n, more) => {
      const at = {};
      (more || ['iPos', 'iRot']).forEach((k) => { at[k] = new T.InstancedBufferAttribute(new Float32Array(n * 4), 4); at[k].setUsage(T.DynamicDrawUsage); geo.setAttribute(k, at[k]); });
      geo.instanceCount = 0;
      geo.boundingSphere = new T.Sphere(new T.Vector3(), 1e6);
      return at;
    };

    // 距離の決まり（m）：r0 まで細かい形、r1 まで中ほどの形、その先は絵
    const LIM = low ? { r0: 0, r1: 13, under: 16, tri: 12000 } : touch ? { r0: 7, r1: 20, under: 20, tri: 26000 } : { r0: 14, r1: 36, under: 34, tri: 62000 };
    const ranges = { near: new T.Vector4(0, 0, 15, 3), mid: new T.Vector4(15, 3, 34, 5), far: new T.Vector4(34, 5, 0, 0), un: new T.Vector4(0, 0, 9, 2), um: new T.Vector4(9, 2, 30, 6) };
    const types = [], trees = [];
    const sakura = [];
    names.forEach((name) => {
      const rows = model.scatter[name], sp = speciesOf(stage, name), mm = measure(o.geometry(name)), isUnder = !!UNDER[sp];
      let leaf = mm.leaf, use = sp;
      const pink = leaf[0] > leaf[1] * 1.15;
      if (sp === 'sakura') { if (pink) leaf = [1.0, 0.84, 0.88]; else use = 'oak'; }     // 花の時期でなければ葉桜
      const k = sp === 'sakura' && pink ? 1.0 : 1.55;
      leaf = leaf.map((c) => Math.min(1, c * k));
      const bark = sp === 'cedar' ? [0.30, 0.19, 0.13] : sp === 'sakura' ? [0.20, 0.15, 0.14] : sp === 'pine' ? [0.32, 0.22, 0.16] : mm.wood.map((c, i) => clamp(c * 1.5, 0.09, 0.34) * (i === 2 ? 0.95 : 1));
      const seed = hash(stage + name) + 11, H = mm.H, R = mm.R;
      const t = { name, sp: use, H, R: R * ((BROAD[use] || {}).wide || 1.15), under: isUnder, row: 0, near: null, mid: null };
      const make = (lod, range, order) => {
        const b = build(T, use, H, R, leaf, bark, seed, lod), g = b.done(T), at = inst(g, rows.length);
        return { tri: b.triangles, geo: g, at, n: 0, mesh: mesh(g, material(range, H), 'tree:' + name + ':' + lod, order) };
      };
      if (!low || isUnder) t.near = make(0, isUnder ? ranges.un : ranges.near, 3);
      t.mid = make(1, isUnder ? ranges.um : ranges.mid, 3);
      types.push(t);
      const every = o.every(name);
      rows.forEach((r, i) => {
        if (i % every) return;
        const x = { t, p: [r[0], r[1], r[2], r[4] === undefined ? 1 : r[4]], q: [Math.cos(r[3] || 0), Math.sin(r[3] || 0), 0.86 + rand() * 0.28, rand() * 6.283], d: 0 };
        trees.push(x);
        if (use === 'sakura') sakura.push(x);
      });
    });

    // 遠くの絵：1 枚の画像に「型 × 4 つの向き」
    const tall = types.filter((t) => !t.under);
    tall.forEach((t, i) => { t.row = i; t.box = Math.max(t.H + 0.5, t.R * 2.3) * 1.04; });
    let farGeo = null, farAt = null, farMesh = null, far = null;
    if (tall.length) {
      farGeo = new T.InstancedBufferGeometry();
      farGeo.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3));
      farGeo.setIndex([0, 1, 2, 0, 2, 3]);
      farAt = inst(farGeo, trees.length, ['iPos', 'iRot', 'iCell']);
      const m = new T.ShaderMaterial({ uniforms: Object.assign({}, shared, { uRange: v(ranges.far) }), vertexShader: FAR_VERT, fragmentShader: FAR_FRAG, side: T.DoubleSide });
      m.userData.sky = true;
      ctx.own(m);
      farMesh = mesh(farGeo, m, 'tree:far', 3);
    }
    /** 遠くの絵を描く（最初の 1 回だけ。空・光は入れず、色だけ） */
    function bake(renderer) {
      if (far || !farMesh) return;
      const S = low || touch ? 128 : 256;
      far = new T.WebGLRenderTarget(S * 4, S * tall.length, { depthBuffer: true, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter });
      ctx.own(far);
      const sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
      const old = new T.Color(), oa = renderer.getClearAlpha(), auto = renderer.autoClear;
      renderer.getClearColor(old);
      renderer.setClearColor(0x000000, 0);
      renderer.autoClear = false;
      renderer.setRenderTarget(far);
      renderer.clear();
      shared.uPass.value = 2;
      tall.forEach((t) => {
        const L = t.near || t.mid, g = L.geo;
        L.at.iPos.setXYZW(0, 0, 0, 0, 1); L.at.iRot.setXYZW(0, 1, 0, 1, 0);
        L.at.iPos.needsUpdate = L.at.iRot.needsUpdate = true;
        g.instanceCount = 1;
        const x = new T.Mesh(g, L.mesh.material), blend = L.mesh.material.blending;
        L.mesh.material.blending = T.NoBlending;
        x.frustumCulled = false;
        sc.add(x);
        cam.left = -t.box / 2; cam.right = t.box / 2; cam.bottom = -0.35; cam.top = t.box - 0.35;
        cam.updateProjectionMatrix();
        for (let k = 0; k < 4; k++) {
          const a = k * Math.PI / 2;
          cam.position.set(Math.sin(a) * 60, 0, Math.cos(a) * 60);
          cam.lookAt(0, 0, 0);
          far.viewport.set(k * S, t.row * S, S, S);
          far.scissor.set(k * S, t.row * S, S, S);
          far.scissorTest = true;
          renderer.setRenderTarget(far);
          renderer.render(sc, cam);
        }
        sc.remove(x);
        L.mesh.material.blending = blend;
        g.instanceCount = 0;
      });
      far.scissorTest = false;
      far.viewport.set(0, 0, S * 4, S * tall.length);
      shared.uPass.value = 0;
      renderer.setRenderTarget(null);
      renderer.setClearColor(old, oa);
      renderer.autoClear = auto;
      shared.uFar.value = far.texture;
      shared.uRows.value = tall.length;
    }

    // 桜の花びら：近くの桜の樹冠から、風に流れて落ちる
    let petals = null;
    if (sakura.length && !reduce && !low) {
      const n = touch ? 60 : 170, g = new T.InstancedBufferGeometry(), r = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) r[i] = rand();
      g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, 0, 0, -0.6, 0.25, 1, 0, 0, 0, 0.8, 0.25]), 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      g.setAttribute('iR', new T.InstancedBufferAttribute(r, 4));
      g.instanceCount = n;
      const uTree = v(Array.from({ length: 5 }, () => new T.Vector4(0, -99, 0, 1)));
      const m = new T.ShaderMaterial({
        uniforms: Object.assign({}, shared, { uTree }), side: T.DoubleSide,
        vertexShader: `attribute vec4 iR; varying vec3 vView, vN; uniform vec4 uTree[5]; ${WIND}
void main() {
  vec4 t = uTree[int(mod(float(gl_InstanceID), 5.0))];
  float f = fract(iR.x + uTime * (0.045 + 0.03 * iR.y)), a = iR.z * 6.283, r = sqrt(iR.w) * t.w * 0.95, top = t.w * (1.15 + 0.5 * iR.y);
  vec3 p = vec3(t.x + cos(a) * r, t.y + top * (1.0 - f), t.z + sin(a) * r);
  p.xz += vec2(0.8, 0.6) * f * (1.6 + 1.4 * iR.y) + vec2(sin(uTime * 1.7 + a * 3.0), cos(uTime * 1.4 + a)) * 0.22;
  float s = 0.030 * smoothstep(0.0, 0.05, f), k = uTime * (1.8 + 2.0 * iR.y) + a * 5.0;
  vec3 q = position * s;
  q = vec3(q.x * cos(k) + q.z * sin(k), q.y * cos(k * 0.7) - q.z * sin(k * 0.7), q.z * cos(k) - q.x * sin(k));
  vec4 mv = viewMatrix * vec4(p + q, 1.0); vView = mv.xyz; vN = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0);
  gl_Position = t.y < -50.0 ? vec4(3.0, 3.0, 3.0, 1.0) : projectionMatrix * mv;
}`,
        fragmentShader: `${LIGHT}
void main() { if (uPass > 0.5) discard; gl_FragColor = treeOut(treeLight(vec3(1.0, 0.78, 0.85), normalize(vN), 1.0));
#include <colorspace_fragment>
}`
      });
      m.userData.sky = true;
      ctx.own(m);
      petals = { mesh: mesh(g, m, 'petals', 6), uTree };
    }

    // 影の地図を使わない端末（スマホ・軽い画質）：木の下に、葉のすきまのある丸い影を敷く
    let blob = null;
    if (low || touch) {
      const g = new T.InstancedBufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1]), 3));
      g.setIndex([0, 2, 1, 0, 3, 2]);
      const at = inst(g, 28, ['iPos']);
      const m = new T.ShaderMaterial({
        uniforms: Object.assign({}, shared), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
        vertexShader: `attribute vec4 iPos; varying vec2 vQ; varying vec3 vW; varying float vD; ${WIND}
void main() { vQ = position.xz * 1.15; vW = iPos.xyz + position * iPos.w * 1.15 + vec3(0.0, 0.05, 0.0); vec4 mv = viewMatrix * vec4(vW, 1.0); vD = -mv.z; vW.xz += treeWind(iPos.xyz) * 0.12; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `varying vec2 vQ; varying vec3 vW; varying float vD; uniform vec4 uFx;
float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main() { float r = length(vQ), a = smoothstep(1.05, 0.55, r + (n(vW.xz * 1.4) - 0.5) * 0.5) * (0.62 + 0.38 * smoothstep(0.35, 0.6, n(vW.xz * 3.1)));
  gl_FragColor = vec4(0.02, 0.03, 0.06, a * 0.40 * clamp(uFx.x + 0.25, 0.0, 1.0) * smoothstep(30.0, 20.0, vD)); }`
      });
      m.userData.sky = true;
      ctx.own(m);
      blob = { mesh: mesh(g, m, 'tree:shade', 2), geo: g, at };
    }

    let k = 1, first = true;                               // k：近くの範囲の倍率（三角形が多い所で縮む）
    const fwd = new T.Vector3();
    const stat = { near: 0, mid: 0, far: 0, triangles: 0 };
    const put = (L, x) => { const i = L.n++; L.at.iPos.array.set(x.p, i * 4); L.at.iRot.array.set(x.q, i * 4); };
    /** 描く前：見える木を 3 つの段に分ける。mode 'shadow' は向きに関係なく近くの全部 */
    function update(camera, mode) {
      const c = camera.position, shadow = mode === 'shadow', fog = scene.fog;
      const end = Math.min((fog && fog.far) || 90, camera.far || 90) + 4, thin = scene.userData.detail || 1;
      shared.uTime.value = (performance.now() / 1000) % 3600;
      if (fog) { shared.fogColor.value.copy(fog.color); shared.fogNear.value = fog.near; shared.fogFar.value = fog.far; }
      shared.uEye.value.copy(c);
      shared.uEnd.value = end;
      shared.uPass.value = shadow ? 1 : 0;
      camera.getWorldDirection(fwd);
      const fl = Math.hypot(fwd.x, fwd.z) || 1, fx = fwd.x / fl, fz = fwd.z / fl;
      const steep = Math.abs(fwd.y) > 0.8;
      const seen = [];
      for (const x of trees) {
        const dx = x.p[0] - c.x, dz = x.p[2] - c.z, d = Math.hypot(dx, dz), r = x.t.R * x.p[3] + 1;
        if (d > (shadow ? 58 : x.t.under ? LIM.under * k * thin + 2 : end) + r) continue;
        if (!shadow && !steep && d > r + 2) {                // 画面の外（横 ±62 度より外）は描かない
          const f = dx * fx + dz * fz, s = Math.abs(dx * fz - dz * fx);
          if (f < -r || s > f * 1.9 + r * 2.2) continue;
        }
        x.d = d;
        seen.push(x);
      }
      const plan = () => {
        const r0 = LIM.r0 * k * thin, r1 = LIM.r1 * k * thin, u0 = 9 * k * thin;
        let tri = 0;
        for (const x of seen) {
          const t = x.t;
          if (t.under) tri += x.d < u0 && t.near ? t.near.tri : t.mid.tri;
          else tri += x.d < r0 ? t.near.tri + (x.d > r0 - 3 ? t.mid.tri : 0) : x.d < r1 ? t.mid.tri : 2;
        }
        return tri;
      };
      if (!shadow) {
        let tri = plan();
        if (first) { for (let i = 0; i < 24 && tri > LIM.tri; i++) { k *= 0.92; tri = plan(); } first = false; } else if (tri > LIM.tri) k = Math.max(0.25, k * 0.96);
        else if (tri < LIM.tri * 0.8 && k < 1) k = Math.min(1, k * 1.012);
      }
      const r0 = LIM.r0 * k * thin, r1 = LIM.r1 * k * thin, u0 = 9 * k * thin, u1 = LIM.under * k * thin;
      ranges.near.set(0, 0, Math.max(r0, 0.01), 3 * k); ranges.mid.set(r0, 3 * k, r1, 5 * k); ranges.far.set(r1, 5 * k, 0, 0);
      ranges.un.set(0, 0, u0, 2 * k); ranges.um.set(u0, 2 * k, u1, 6 * k);
      types.forEach((t) => { if (t.near) t.near.n = 0; t.mid.n = 0; });
      let nf = 0, tri = 0;
      for (const x of seen) {
        const t = x.t, a0 = t.under ? u0 : r0, a1 = t.under ? u1 : r1, b0 = (t.under ? 2 : 3) * k, b1 = 5 * k;
        if (t.near && x.d < a0) put(t.near, x);
        if (x.d < a1 && (x.d > a0 - b0 || !t.near)) put(t.mid, x);
        if (!t.under && x.d > a1 - b1) {
          farAt.iPos.array.set(x.p, nf * 4); farAt.iRot.array.set(x.q, nf * 4);
          farAt.iCell.setXYZW(nf, t.row, t.box, -0.35, t.H);
          nf++;
        }
      }
      let nn = 0, nm = 0;
      types.forEach((t) => [t.near, t.mid].forEach((L, i) => {
        if (!L) return;
        L.geo.instanceCount = L.n;
        L.mesh.visible = L.n > 0;
        if (!L.n) return;
        L.at.iPos.needsUpdate = L.at.iRot.needsUpdate = true;
        tri += L.n * L.tri;
        if (i) nm += L.n; else nn += L.n;
      }));
      if (farMesh) {
        farGeo.instanceCount = nf;
        farMesh.visible = nf > 0 && !!far;
        farAt.iPos.needsUpdate = farAt.iRot.needsUpdate = farAt.iCell.needsUpdate = true;
        const s = scene.userData.sky && scene.userData.sky.uniforms && scene.userData.sky.uniforms.uSunW.value;
        if (shadow && s) shared.uFace.value.set(s.x, 1, s.z); else shared.uFace.value.set(0, 0, 0);
      }
      if (petals) {
        petals.mesh.visible = !shadow;
        if (!shadow) {
          const near = sakura.map((x) => [Math.hypot(x.p[0] - c.x, x.p[2] - c.z), x]).filter((e) => e[0] < 30).sort((p, q) => p[0] - q[0]);
          petals.uTree.value.forEach((u, i) => { const e = near[i % Math.max(1, Math.min(5, near.length))]; if (e) u.set(e[1].p[0], e[1].p[1] + 0.05, e[1].p[2], e[1].t.H * 0.5 * e[1].p[3]); else u.set(0, -99, 0, 1); });
          if (!near.length) petals.mesh.visible = false;
        }
      }
      if (blob && !shadow) {
        let n = 0;
        for (const x of seen) if (!x.t.under && x.d < 28 && n < 28) blob.at.iPos.setXYZW(n++, x.p[0], x.p[1], x.p[2], x.t.R * x.p[3]);
        blob.geo.instanceCount = n;
        blob.mesh.visible = n > 0;
        blob.at.iPos.needsUpdate = true;
      }
      if (!shadow) { stat.near = nn; stat.mid = nm; stat.far = nf; stat.triangles = tri + nf * 2; stat.k = k; }
    }
    scene.userData.trees = { update, bake, stat, types: types.map((t) => ({ name: t.name, species: t.sp, near: t.near ? t.near.tri : 0, mid: t.mid.tri })), setWind(x) { shared.uGust.value = reduce ? 0 : x; } };
    return new Set(names);
  }

  IJC.TreeKit = { create, build, speciesOf, BROAD, STAGE };
})();
