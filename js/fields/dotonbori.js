/**
 * 道頓堀の作り込み。担当：Claude 3
 *
 * - js/features/tourism3d.js のあとに読み込み、registerLayout で登録する。
 * - 読み込めなかったときは、エンジンの中の道頓堀の地図で動く。
 * - エンジンから使うもの：{ COLORS, rng, makeKit } だけ。makeKit は今のままで足り、追加・変更は要らない。
 *
 * 守っていること（data/tourism.js の assets.avoid）
 * - 看板・のれん・提灯は、文字のない架空の形と色だけ。絵は食べ物などの一般的な形を円と箱で作ったもの
 * - 実在の看板・立体看板・ネオンの意匠・店名・ロゴ・キャラクター・劇場の外観は作らない
 *   （例外：戎橋の南西のグリコサイン 1 枚。公開版で使う承諾は依頼者が確認。第 10 期）
 * - 川への飛び込みなどの危ない行動、道をふさぐ撮影は見せない
 * - 位置・大きさは学習用の例で、実際の地図ではない
 *
 * Blender のモデル（dotonbori.model.js。元は tools/blender/fields/dotonbori.py）
 * - 3D を開くときだけ読み込む（地図の preload）。js/fields/field-model.js のあとに読み込む。
 * - モデルがあるときは、地面・川・護岸・植え込みをモデルに任せ（下の JS の平らな板は作らない）、
 *   柳の並木・奥の高いビル・通りの東西の続き・夕方の光を足す。店先・看板・橋・人はこのファイルのまま。
 * - 読み込めなかったときは、今までどおりこのファイルだけで描く。
 */
(function () {
  'use strict';

  // ---------- 第 9 期：店の中と看板の絵（計算で描く 1 枚の画像。文字・ロゴ・実在の意匠なし） ----------
  // 置き場所は 16 × 16 のます。店の中 8、横の看板 8、縦の看板 8、大きな看板 6（正方形）と 2（横長）
  const CELL = { inside: (i) => [(i % 4) * 4, Math.floor((i % 8) / 4) * 2, 4, 2], board: (i) => [(i % 4) * 4, 4 + Math.floor((i % 8) / 4), 4, 1],
    tall: (i) => [i % 8, 6, 1, 4], big: (i) => (i % 6 < 2 ? [8 + (i % 6) * 4, 6, 4, 4] : [(i % 6 - 2) * 4, 10, 4, 4]), wide: (i) => [(i % 2) * 8, 14, 8, 2] };
  /**
   * 第 10 期：戎橋の南西の大きな看板（グリコサイン。2014 年からの 6 代目を、写真を見ながら曲線で描き直した絵）。
   * 権利：図柄・文字は江崎グリコの商標・著作物。公開版で使うことの承諾は得ていると、依頼者が確認した（2027-01-01）。
   * この看板だけの例外で、ほかの看板は今までどおり架空の図案にする。取り下げるときは signArt を別の絵に替える
   */
  const signArt = (() => {
    const W = 1024, H = 1960;

    /** 写真（右下がりの遠近のある撮影）の点 → 画面の点 */
    const P = (px, py) => {
      const u = (px - 565) / 350;
      const top = 60 - 80 * u;
      const v = (py - top) / (800 - top);
      return [W * (0.5 + (u - 0.47) * 0.98), H * (0.2 + (v - 0.075) * 0.86)];
    };
    /** 点を通るなめらかな閉じた線（Catmull–Rom）。[x, y, 1] の点は角のまま */
    function blob(c, pts, open) {
      const n = pts.length, q = pts.map((p) => [...P(p[0], p[1]), p[2]]);
      const at = (i) => (open ? q[Math.max(0, Math.min(n - 1, i))] : q[((i % n) + n) % n]);
      c.beginPath();
      c.moveTo(q[0][0], q[0][1]);
      for (let i = 0; i < (open ? n - 1 : n); i++) {
        const a = at(i - 1), b = at(i), d = at(i + 1), e = at(i + 2);
        const k1 = b[2] ? 0 : 1 / 6, k2 = d[2] ? 0 : 1 / 6;
        c.bezierCurveTo(b[0] + (d[0] - a[0]) * k1, b[1] + (d[1] - a[1]) * k1, d[0] - (e[0] - b[0]) * k2, d[1] - (e[1] - b[1]) * k2, d[0], d[1]);
      }
      if (!open) c.closePath();
    }

    const ARM_L = [[676, 338, 1], [655, 332], [628, 312], [606, 282], [590, 258], [577, 238], [578, 226], [584, 228], [584, 214], [590, 212], [593, 222],
      [596, 213], [602, 216], [602, 232], [607, 246], [622, 264], [645, 280], [672, 290], [700, 292, 1]];
    const ARM_R = [[735, 268, 1], [762, 246], [790, 212], [812, 172], [828, 132], [833, 104], [836, 88], [842, 92], [846, 70], [852, 68], [853, 80],
      [858, 72], [863, 78], [861, 96], [857, 118], [848, 152], [830, 192], [806, 232], [782, 262], [767, 300, 1]];
    const TORSO = [[684, 292, 1], [693, 296], [700, 306], [712, 312], [726, 306], [734, 294], [736, 280], [742, 266, 1], [752, 268], [757, 288], [766, 302, 1],
      [761, 330], [753, 360], [752, 392], [760, 416], [767, 436, 1], [748, 432], [728, 446], [719, 474, 1], [690, 474], [664, 470, 1], [667, 440], [675, 412], [671, 380],
      [668, 352], [674, 336, 1], [683, 320], [685, 304]];
    const LEG_BACK = [[664, 470, 1], [690, 474], [718, 474, 1], [717, 500], [712, 528], [716, 560], [724, 600], [726, 640], [724, 672], [728, 702, 1], [718, 706], [708, 704, 1],
      [702, 672], [692, 636], [690, 596], [692, 566], [680, 530], [669, 500]];
    const SHOE_BACK = [[708, 702, 1], [718, 706], [728, 702, 1], [734, 724], [735, 748], [728, 766], [716, 764], [707, 744], [705, 722]];
    const LEG_UP = [[719, 474, 1], [724, 452], [744, 432], [762, 434], [769, 452], [768, 476], [757, 500], [752, 522], [748, 532, 1], [738, 530], [728, 528, 1], [724, 510], [718, 494]];
    const SHOE_UP = [[728, 526, 1], [738, 530], [748, 530, 1], [753, 548], [752, 568], [744, 581], [735, 576], [731, 560], [727, 544]];
    const NECK = [[697, 250, 1], [696, 276], [688, 293, 1], [700, 308], [714, 312], [730, 304], [737, 272, 1], [727, 262], [725, 246, 1]];
    const FACE = [[688, 214, 1], [686, 226], [684, 236], [689, 246], [696, 258], [706, 266], [716, 265], [726, 254], [732, 240], [737, 228], [735, 216], [733, 204, 1], [712, 200]];
    const HAIR = [[687, 230, 1], [682, 216], [686, 202], [698, 194], [712, 190], [726, 192], [735, 202], [736, 218], [733, 226, 1], [729, 214], [727, 206], [712, 206], [698, 212], [692, 220]];

    function draw(c) {
      // 上：明るい面と赤い筆記体
      let g = c.createLinearGradient(0, 0, 0, H * 0.24);
      g.addColorStop(0, '#dfeaf6'); g.addColorStop(1, '#b9d2ec');
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#7f93a8';
      c.font = '600 40px "Yu Gothic UI",sans-serif';
      c.textAlign = 'left';
      c.save();
      c.translate(300, 96);
      c.fillText('すこやかな毎日、', 0, 0);
      c.fillText('ゆたかな人生', 40, 54);
      c.restore();
      c.save();                                   // Glico の筆記体（太い線で続けて書く）
      c.translate(262, 178);
      c.rotate(-0.06);
      c.lineCap = 'round'; c.lineJoin = 'round';
      const word = new Path2D('M150 36 C120 -6 40 6 18 84 C0 150 60 176 104 140 C128 120 138 96 140 84 C140 84 90 96 78 86 M140 84 C142 150 122 232 62 236 C20 236 26 196 80 172 C150 146 200 120 232 62 C252 20 226 -4 212 40 C196 92 200 150 222 152 C246 150 262 112 270 88 C262 128 264 152 282 152 C302 150 318 124 330 108 M392 100 C384 78 348 88 340 124 C336 156 372 162 402 128 C410 96 446 74 462 96 C474 130 440 164 416 150 C396 134 410 98 440 90 C462 92 482 96 512 78');
      c.strokeStyle = '#ffffff'; c.lineWidth = 46; c.stroke(word);
      c.strokeStyle = '#d5203a'; c.lineWidth = 30; c.stroke(word);
      c.fillStyle = '#d5203a'; c.beginPath(); c.arc(286, 44, 17, 0, 7); c.fill();
      c.restore();
      // 空：上が濃い青、下が明るい青。雲・星・赤い日の丸
      const y0 = H * 0.225;
      g = c.createLinearGradient(0, y0, 0, H);
      g.addColorStop(0, '#0d2f86'); g.addColorStop(0.3, '#1b57b4'); g.addColorStop(0.5, '#6db4ec'); g.addColorStop(0.56, '#2f7fd0'); g.addColorStop(1, '#0c3f9c');
      c.fillStyle = g;
      c.fillRect(0, y0, W, H - y0);
      const hy = H * 0.575;                       // 地平線
      for (const [x, y, r] of [[60, -60, 90], [150, -30, 70], [250, -14, 46], [960, -120, 110], [880, -60, 80], [780, -20, 50]]) {
        const w = c.createRadialGradient(x, hy + y, 0, x, hy + y, r * 1.5);
        w.addColorStop(0, 'rgba(255,255,255,.9)'); w.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = w;
        c.fillRect(x - r * 2, hy + y - r * 2, r * 4, r * 4);
      }
      // 走路の線（奥の 1 点から広がる）
      c.strokeStyle = 'rgba(240,250,255,.92)';
      for (const [x, w] of [[-1500, 6], [-760, 7], [-300, 9], [90, 13], [935, 13], [1330, 9], [1800, 7], [2540, 6]]) {
        c.lineWidth = w;
        c.beginPath(); c.moveTo(W / 2 + (x - W / 2) * 0.1, hy + 10); c.lineTo(x, H + 10); c.stroke();
      }
      c.fillStyle = '#d0202f';
      const sun = P(722, 356);
      c.beginPath(); c.arc(sun[0], sun[1], W * 0.268, 0, 7); c.fill();
      const s = [W * 0.69, H * 0.285];            // 光る星
      const halo = c.createRadialGradient(s[0], s[1], 0, s[0], s[1], 95);
      halo.addColorStop(0, 'rgba(255,255,255,.95)'); halo.addColorStop(0.25, 'rgba(180,220,255,.5)'); halo.addColorStop(1, 'rgba(120,180,255,0)');
      c.fillStyle = halo; c.fillRect(s[0] - 100, s[1] - 100, 200, 200);
      c.fillStyle = '#fff';
      c.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8, r = i % 2 ? 9 : i % 4 ? 44 : 92;
        c.lineTo(s[0] + Math.sin(a) * r, s[1] - Math.cos(a) * r);
      }
      c.fill();

      // 走る人：全体の白いふち → 黒い線と白い面
      const skin = '#fdf6ee', ink = '#15181f';
      const parts = [[LEG_BACK, skin], [SHOE_BACK, ink], [ARM_L, skin], [ARM_R, skin], [NECK, skin], [TORSO, '#ffffff'], [LEG_UP, skin], [SHOE_UP, ink], [FACE, skin], [HAIR, ink]];
      c.lineJoin = 'round'; c.lineCap = 'round';
      for (const [w, col] of [[46, '#ffffff'], [22, ink]]) {
        c.strokeStyle = col; c.lineWidth = w;
        parts.forEach(([p]) => { blob(c, p); c.stroke(); });
      }
      parts.forEach(([p, col]) => { blob(c, p); c.fillStyle = col; c.fill(); c.strokeStyle = ink; c.lineWidth = 9; c.stroke(); });
      const line = (pts, w, col) => { blob(c, pts, true); c.lineWidth = w; c.strokeStyle = col || ink; c.stroke(); };
      // 筋・指・ひざ・くつ
      line([[606, 262], [616, 276], [628, 288]], 6); line([[668, 312], [672, 324], [676, 336]], 8);
      line([[846, 100], [840, 130], [828, 160]], 6); line([[771, 262], [764, 282], [766, 300]], 8);
      line([[588, 230], [592, 238], [596, 242]], 5); line([[848, 84], [848, 96], [845, 104]], 5);
      line([[755, 446], [762, 462], [757, 480]], 7); line([[728, 520], [738, 512], [750, 516]], 6);
      line([[696, 566], [706, 572], [712, 560]], 6); line([[712, 610], [716, 640], [716, 670]], 6);
      line([[700, 326], [712, 332], [724, 326]], 5); line([[700, 276], [706, 288], [704, 298]], 6);
      [[710, 716, 730, 714], [711, 726, 731, 724], [712, 736, 732, 734], [732, 544, 748, 542], [733, 553, 749, 551]].forEach((l) => line([[l[0], l[1]], [l[2], l[3]]], 6, '#ffffff'));
      line([[706, 756], [718, 770], [734, 762]], 8, '#ffffff');
      // 顔：まゆ・目・鼻・ほほえみ・耳
      line([[690, 221], [696, 216], [704, 218]], 9); line([[714, 216], [722, 212], [730, 216]], 9);
      [[698, 230], [722, 227]].forEach(([x, y]) => { const e = P(x, y); c.fillStyle = ink; c.beginPath(); c.ellipse(e[0], e[1], 11, 9, 0, 0, 7); c.fill(); });
      line([[709, 226], [708, 236], [713, 240]], 6);
      line([[699, 248], [710, 254], [723, 245]], 8); line([[703, 253], [710, 256], [718, 252]], 5);
      // 胸の文字（縦書き）
      c.fillStyle = '#d5203a';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '900 118px "BIZ UDPGothic","Yu Gothic UI","Noto Sans JP",sans-serif';
      [['グ', 709, 340], ['リ', 711, 378], ['コ', 711, 414]].forEach(([ch, x, y]) => { const p = P(x, y); c.fillText(ch, p[0], p[1]); });
    }
    return (small) => {
      const cv = document.createElement('canvas'), k = small ? 0.5 : 1;
      cv.width = W * k; cv.height = H * k;
      const c = cv.getContext('2d');
      c.scale(k, k);
      draw(c);
      return cv;
    };
  })();
  function signAtlas(size, rng) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d'), rnd = rng(909), U = size / 16;
    const pick = (a) => a[Math.floor(rnd() * a.length)];
    const cell = ([cx, cy, cw, ch], fn) => {                    // 中の座標は 1 ます = 128
      g.save(); g.beginPath(); g.rect(cx * U, cy * U, cw * U, ch * U); g.clip();
      g.translate(cx * U, cy * U); g.scale(U / 128, U / 128); fn(cw * 128, ch * 128); g.restore();
    };
    const grad = (x0, y0, x1, y1, ...cols) => { const q = g.createLinearGradient(x0, y0, x1, y1); cols.forEach((k, i) => q.addColorStop(i / (cols.length - 1), k)); return q; };
    const glow = (x, y, r, col, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = a; g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    const oval = (x, y, a, b, col, rot) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, rot || 0, 0, 7); g.fill(); };
    const box = (x, y, w, h, col, r) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r || 0); g.fill(); };
    /** ネオンの管：太いにじみの上に、白い芯 */
    const neon = (col, w, path) => { g.lineCap = g.lineJoin = 'round'; [[w * 3.4, 0.22], [w * 1.9, 0.4], [w, 1]].forEach(([l, a]) => { g.globalAlpha = a; g.lineWidth = l; g.strokeStyle = col; g.beginPath(); path(); g.stroke(); }); g.globalAlpha = 1; g.lineWidth = w * 0.36; g.strokeStyle = 'rgba(255,255,255,.92)'; g.beginPath(); path(); g.stroke(); };
    const FOOD = {
      noodles(k) {
        [-14, 0, 14].forEach((dx, i) => { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4 * k; g.beginPath(); g.moveTo(dx * k, -34 * k); g.bezierCurveTo((dx - 9) * k, -44 * k, (dx + 9) * k, -50 * k, dx * k, (-60 - i * 2) * k); g.stroke(); });
        oval(0, -8 * k, 50 * k, 15 * k, '#8f1f18'); oval(0, -8 * k, 44 * k, 11 * k, '#d99a4e');
        g.strokeStyle = '#f7dc93'; g.lineWidth = 3 * k; for (let i = 0; i < 7; i++) { g.beginPath(); g.arc((-24 + i * 8) * k, -7 * k, 8 * k, 3.3, 6.1); g.stroke(); }
        oval(-20 * k, -13 * k, 9 * k, 6 * k, '#fff6e0'); oval(-20 * k, -13 * k, 4 * k, 3 * k, '#f2a22c'); oval(16 * k, -12 * k, 12 * k, 5 * k, '#b8694a', 0.2); oval(2 * k, -15 * k, 8 * k, 3 * k, '#4f9a4a');
        g.fillStyle = grad(-50 * k, 0, 50 * k, 0, '#8f1f18', '#e04a34', '#a3261c'); g.beginPath(); g.moveTo(-50 * k, -7 * k); g.bezierCurveTo(-46 * k, 34 * k, -24 * k, 36 * k, 0, 36 * k); g.bezierCurveTo(24 * k, 36 * k, 46 * k, 34 * k, 50 * k, -7 * k); g.bezierCurveTo(30 * k, 10 * k, -30 * k, 10 * k, -50 * k, -7 * k); g.fill();
        g.strokeStyle = '#5a3018'; g.lineWidth = 4.5 * k; [0, 9].forEach((d) => { g.beginPath(); g.moveTo((14 + d) * k, -12 * k); g.lineTo((48 + d) * k, -54 * k); g.stroke(); });
      },
      balls(k) {
        g.fillStyle = '#e6c48c'; g.beginPath(); g.moveTo(-62 * k, 8 * k); g.lineTo(62 * k, 8 * k); g.lineTo(48 * k, 30 * k); g.lineTo(-48 * k, 30 * k); g.fill();
        [-40, -13, 14, 41].forEach((x, i) => { const y = (i % 2 ? -2 : 0) * k; oval(x * k, y, 18 * k, 17 * k, grad(0, y - 17 * k, 0, y + 17 * k, '#e9a653', '#a55a22')); oval(x * k, y - 7 * k, 15 * k, 9 * k, '#5a2614'); g.strokeStyle = '#fff3cf'; g.lineWidth = 2.4 * k; g.beginPath(); for (let q = 0; q < 5; q++) g.lineTo((x - 11 + q * 5.5) * k, y - (q % 2 ? 12 : 4) * k); g.stroke(); for (let q = 0; q < 5; q++) oval((x - 9 + rnd() * 18) * k, y - (3 + rnd() * 9) * k, 1.8 * k, 1.2 * k, '#4f9a3f'); });
      },
      pancake(k) {
        oval(0, 8 * k, 58 * k, 26 * k, '#2a2624'); oval(0, 3 * k, 50 * k, 21 * k, '#c98a42'); oval(0, 0, 45 * k, 17 * k, '#6a2c14');
        g.strokeStyle = '#fff2cc'; g.lineWidth = 3 * k; g.beginPath(); for (let i = 0; i < 12; i++) g.lineTo((-38 + i * 7) * k, (i % 2 ? 9 : -9) * k); g.stroke();
        for (let i = 0; i < 26; i++) oval((rnd() * 70 - 35) * k, (rnd() * 20 - 10) * k, 2.4 * k, 1.5 * k, pick(['#5fae4a', '#3f8a3a', '#e0503a']));
      },
      skewer(k) {
        [-26, 0, 26].forEach((dx, j) => { g.strokeStyle = '#e9cf98'; g.lineWidth = 4 * k; g.beginPath(); g.moveTo((dx - 9) * k, 48 * k); g.lineTo((dx + 9) * k, -46 * k); g.stroke(); [-26, -4, 18].forEach((y, i) => oval((dx - y * 0.19) * k, y * k, 13 * k, 10 * k, grad(0, (y - 10) * k, 0, (y + 10) * k, ['#f0b45a', '#e9d8a8', '#d98a3c'][(i + j) % 3], '#8f4a1c'))); });
      },
      tea(k) {
        [-9, 9].forEach((dx) => { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4 * k; g.beginPath(); g.moveTo(dx * k, -28 * k); g.bezierCurveTo((dx - 10) * k, -38 * k, (dx + 10) * k, -46 * k, dx * k, -56 * k); g.stroke(); });
        g.fillStyle = grad(-28 * k, 0, 28 * k, 0, '#2f6a4a', '#6fb58a', '#2a5f42'); g.beginPath(); g.moveTo(-30 * k, -18 * k); g.lineTo(30 * k, -18 * k); g.quadraticCurveTo(30 * k, 34 * k, 16 * k, 36 * k); g.lineTo(-16 * k, 36 * k); g.quadraticCurveTo(-30 * k, 34 * k, -30 * k, -18 * k); g.fill(); oval(0, -18 * k, 30 * k, 8 * k, '#dff0c0');
      },
      sweets(k) {
        [['#f2a5bd', -34, 6], ['#fff4dc', 0, -2], ['#9cc46a', 34, 6]].forEach(([col, x, y]) => { oval(x * k, (y + 2) * k, 21 * k, 18 * k, 'rgba(0,0,0,.18)'); oval(x * k, y * k, 20 * k, 17 * k, col); oval((x - 6) * k, (y - 6) * k, 6 * k, 4 * k, 'rgba(255,255,255,.6)'); });
        box(-60 * k, 24 * k, 120 * k, 8 * k, '#7a4a2a', 3);
      },
      crab(k) {
        const col = grad(0, -30 * k, 0, 30 * k, '#ff7a4a', '#c8321f');
        g.strokeStyle = '#d8452c'; g.lineWidth = 7 * k; [-1, 1].forEach((s) => [0, 1, 2].forEach((i) => { g.beginPath(); g.moveTo(s * 26 * k, (4 + i * 7) * k); g.quadraticCurveTo(s * (52 + i * 2) * k, (-8 + i * 9) * k, s * (58 - i * 5) * k, (18 + i * 9) * k); g.stroke(); }));
        [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(s * 24 * k, -8 * k); g.lineTo(s * 42 * k, -26 * k); g.stroke(); oval(s * 46 * k, -34 * k, 14 * k, 9 * k, col, s * -0.8); });
        oval(0, 4 * k, 36 * k, 22 * k, col); [-10, 10].forEach((x) => { oval(x * k, -22 * k, 4 * k, 4 * k, '#fff'); oval(x * k, -22 * k, 2 * k, 2 * k, '#111'); });
      },
      note(k) { neon('#ff6fae', 7 * k, () => { g.moveTo(-18 * k, 24 * k); g.lineTo(-18 * k, -32 * k); g.lineTo(28 * k, -42 * k); g.lineTo(28 * k, 14 * k); }); oval(-28 * k, 26 * k, 13 * k, 9 * k, '#ffb3d3', -0.3); oval(18 * k, 16 * k, 13 * k, 9 * k, '#ffb3d3', -0.3); }
    };
    const foods = Object.keys(FOOD);
    const food = (n, x, y, k) => { g.save(); g.translate(x, y); FOOD[foods[n % foods.length]](k); g.restore(); };

    // 店の中：天井の明かり、棚の品物、カウンター、客席、料理人の影。奥ほど暗く
    for (let i = 0; i < 8; i++) cell(CELL.inside(i), (w, h) => {
      const wall = ['#8a5a34', '#c9b08a', '#6f3f2a', '#dfe3df', '#a87848', '#b98a5a', '#e4d8c4', '#7a4a38'][i];
      g.fillStyle = wall; g.fillRect(0, 0, w, h);
      g.fillStyle = grad(0, 0, 0, h, 'rgba(255,226,170,.45)', 'rgba(255,214,150,.18)', 'rgba(30,14,6,.42)'); g.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += i % 2 ? 64 : 38) { g.fillStyle = 'rgba(40,20,8,.16)'; g.fillRect(x, 0, 3, h); }
      for (let r = 0; r < 3; r++) {                               // 棚と品物
        const y = 74 + r * 34;
        box(16, y, w - 32, 5, '#4a2c1a');
        for (let x = 20; x < w - 36;) { const bw = 7 + rnd() * 13, bh = 12 + rnd() * 15; if (rnd() < 0.88) { const q = pick(['#c8372d', '#e9c46a', '#f3ecd8', '#3f7a52', '#2f5d8a', '#8a4a2a', '#d98aa0', '#5a3a26']); box(x, y - bh, bw, bh, q, 2); box(x + 1, y - bh + 2, 2, bh - 4, 'rgba(255,255,255,.4)'); } x += bw + 3; }
      }
      const seat = i % 3;
      if (seat < 2) {                                             // カウンターの向こう：調理台・なべ・湯気（人は描かない。店の人は立体で立つ）
        box(0, 128, w, 44, '#8d9297'); box(0, 126, w, 4, '#d5dade');
        [[0.2, '#3a3d42'], [0.48, '#b9bec3'], [0.78, '#3a3d42']].forEach(([f, col], q) => { const x = w * f + rnd() * 20; box(x - 24, 100, 48, 27, col, 4); box(x - 27, 97, 54, 5, '#5a5e64', 2); g.fillStyle = 'rgba(255,255,255,.16)'; [0, 1, 2].forEach((d) => { g.beginPath(); g.ellipse(x - 8 + d * 9, 84 - d * 12 - q * 2, 11 - d * 2, 12, 0, 0, 7); g.fill(); }); });
        box(0, 172, w, 84, grad(0, 172, 0, 256, '#a8703c', '#5a341c')); box(0, 168, w, 9, '#d9a868');
        for (let x = 24; x < w; x += 62) { oval(x, 166, 13, 5, '#f7f3ea'); if (rnd() < 0.7) oval(x, 162, 9, 5, pick(['#d9803a', '#c8452f', '#6fa04a'])); }
        for (let x = 40; x < w; x += 96) { oval(x, 218, 19, 6, '#7a2f22'); box(x - 3, 220, 6, 36, '#2a2422'); }
      } else {                                                    // 品物の台
        [0, 1, 2].forEach((r) => { box(12 + r * 4, 176 + r * 26, w - 24 - r * 8, 24, '#7a5434', 2); for (let x = 20; x < w - 34; x += 24) box(x, 164 + r * 26, 20, 18, pick(['#e7604a', '#f2c14e', '#f6efe0', '#6fae7a', '#5a94c4', '#e79ab5']), 3); });
      }
      for (let x = w / 8; x < w; x += w / 4) { box(x - 1, 0, 2, 26, '#2a1c14'); oval(x, 34, 15, 10, '#fff2cf'); glow(x, 38, 86, 'rgba(255,214,140,1)', 0.55); }
      g.fillStyle = grad(0, 0, 0, 60, 'rgba(30,14,6,.55)', 'rgba(0,0,0,0)'); g.fillRect(0, 0, w, 26);
      g.fillStyle = 'rgba(210,232,255,.07)'; g.beginPath(); g.moveTo(w * 0.1, h); g.lineTo(w * 0.34, 0); g.lineTo(w * 0.46, 0); g.lineTo(w * 0.22, h); g.fill();   // ガラスの映り込み
    });
    const BG = [['#fff6dc', '#ffd98a'], ['#c8241c', '#7a100c'], ['#fff', '#d6ecff'], ['#1d3f8f', '#0b1c4a'], ['#ffd23c', '#f2952a'], ['#0f5a46', '#06302a'], ['#ffe9f0', '#f7a8c0'], ['#2b1a4a', '#120a26']];
    const NE = ['#ff4a3c', '#ffc83c', '#3cc8ff', '#ff6fb4', '#4fe09a', '#b98aff'];
    const rays = (w, h, x, y, a, b, n) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let i = 0; i < n; i++) { const t = i * 6.2832 / n; g.beginPath(); g.moveTo(x, y); g.arc(x, y, w + h, t, t + 3.1416 / n); g.fill(); } };
    const waves = (x0, y0, w, h, r, a, b) => { for (let j = 0; j * r * 0.5 < h + r; j++) for (let i = -1; i * r * 2 < w + r * 2; i++) [1, 0.72, 0.44].forEach((k, q) => oval(x0 + i * r * 2 + (j % 2) * r, y0 + r + j * r * 0.5, r * k, r * k, q % 2 ? b : a)); };
    for (let i = 0; i < 8; i++) cell(CELL.board(i), (w, h) => {     // 横の看板：食べ物の絵と、色の帯・もよう
      const dark = i % 2 === 1;
      if (i % 4 === 0) rays(w, h, w * 0.5, h * 0.55, BG[i][0], BG[i][1], 26); else { g.fillStyle = grad(0, 0, 0, h, ...BG[i]); g.fillRect(0, 0, w, h); }
      if (i === 5 || i === 2) { g.globalAlpha = 0.35; waves(0, h * 0.55, w, h * 0.5, 26, dark ? '#2f8a6a' : '#8fc4e8', dark ? '#0f5a46' : '#ffffff'); g.globalAlpha = 1; }
      food(i, w * 0.5, h * 0.52, 0.86);
      [0.17, 0.83].forEach((f, s) => { if (i % 3 === 2) food(i, w * f, h * 0.55, 0.5); else [0, 1, 2].forEach((q) => oval(w * f + (q - 1) * 42, h * 0.5, 15, 15, [NE[(i + s) % 6], '#fff4d6', NE[(i + 3) % 6]][q])); });
      g.lineWidth = 7; g.strokeStyle = dark ? '#ffcf5a' : NE[i % 6]; g.strokeRect(6, 6, w - 12, h - 12);
      for (let x = 14; x < w; x += 25) { oval(x, 6, 3.4, 3.4, '#fffbe6'); oval(x, h - 6, 3.4, 3.4, '#fffbe6'); }
    });
    for (let i = 0; i < 8; i++) cell(CELL.tall(i), (w, h) => {      // 縦の看板：ちょうちん・食べ物・もようの段
      g.fillStyle = grad(0, 0, 0, h, ...BG[(i * 3 + 1) % 8]); g.fillRect(0, 0, w, h);
      const k = i % 4;
      if (k === 0) for (let y = 50; y < h; y += 82) { oval(w / 2, y, 34, 32, grad(w / 2 - 34, 0, w / 2 + 34, 0, '#c8241c', '#ff6a4a', '#b81c16')); box(w / 2 - 16, y - 36, 32, 7, '#1c1614'); box(w / 2 - 16, y + 29, 32, 7, '#1c1614'); g.strokeStyle = 'rgba(80,0,0,.35)'; g.lineWidth = 2; [-16, 0, 16].forEach((d) => { g.beginPath(); g.moveTo(w / 2 - 32, y + d); g.lineTo(w / 2 + 32, y + d); g.stroke(); }); }
      else if (k === 1) for (let y = 66, q = i; y < h; y += 126, q += 2) { oval(w / 2, y, 52, 52, '#fff6e0'); food(q, w / 2, y + 4, 0.68); }
      else if (k === 2) { for (let y = 40, q = 0; y < h - 20; y += 62, q++) neon(NE[(q + i) % 6], 6, () => { g.moveTo(22, y); g.bezierCurveTo(48, y - 34, 80, y + 34, 106, y); }); }
      else { waves(0, h * 0.46, w, h * 0.55, 22, '#2f8ac4', '#e8f6ff'); oval(w / 2, h * 0.24, 42, 42, '#ff5a3c'); }
      g.lineWidth = 7; g.strokeStyle = NE[(i * 2) % 6]; g.strokeRect(5, 5, w - 10, h - 10);
    });
    const PIC = [
      (w, h) => { rays(w, h, w / 2, h * 0.52, '#ffd23c', '#ffe88a', 36); food(6, w / 2, h * 0.54, 3.4); [0.12, 0.88].forEach((f) => food(1, w * f, h * 0.88, 0.7)); },
      (w, h) => { g.fillStyle = grad(0, 0, 0, h, '#050824', '#1a1f6a', '#6a2f8a'); g.fillRect(0, 0, w, h); [[0.3, 0.3, 150, 0], [0.72, 0.24, 110, 3], [0.62, 0.56, 130, 1], [0.2, 0.62, 90, 4]].forEach(([x, y, r, q]) => { glow(w * x, h * y, r * 1.2, NE[q], 0.5); for (let a = 0; a < 28; a++) { const t = a * 0.2244; for (let d = 0.3; d <= 1; d += 0.14) oval(w * x + Math.cos(t) * r * d, h * y + Math.sin(t) * r * d + d * d * 12, 4.4 * d, 4.4 * d, d > 0.8 ? '#fff8dc' : NE[(q + (a % 2)) % 6]); } }); g.fillStyle = '#04061a'; for (let x = 0; x < w; x += 34) g.fillRect(x, h - 40 - rnd() * 70, 32, 120); },
      (w, h) => { g.fillStyle = grad(0, 0, w, h, '#e8352a', '#8f0f1a'); g.fillRect(0, 0, w, h); g.globalAlpha = 0.25; waves(0, h * 0.62, w, h * 0.4, 46, '#ffb03c', '#c8241c'); g.globalAlpha = 1; food(0, w / 2, h * 0.52, 3.5); },
      (w, h) => { g.fillStyle = grad(0, 0, 0, h, '#d8f4ff', '#4fb4e8', '#1467b0'); g.fillRect(0, 0, w, h); [[0.32, 0.36, 1.5, 0.5], [0.66, 0.58, 1.9, -0.4], [0.36, 0.8, 1.1, 0.2]].forEach(([x, y, k, r]) => { g.save(); g.translate(w * x, h * y); g.rotate(r); [-1, 0, 1].forEach((t) => { g.fillStyle = 'rgba(255,120,80,.85)'; g.beginPath(); g.moveTo(-30 * k, 0); g.quadraticCurveTo(-80 * k, (t * 46 - 10) * k, -104 * k, t * 40 * k); g.quadraticCurveTo(-70 * k, (t * 20 + 10) * k, -30 * k, 6 * k); g.fill(); }); oval(0, 0, 46 * k, 25 * k, grad(0, -25 * k, 0, 25 * k, '#ff8a4a', '#e8301f', '#ffd9c0')); oval(28 * k, -6 * k, 6 * k, 6 * k, '#fff'); oval(29 * k, -6 * k, 3 * k, 3 * k, '#111'); g.restore(); }); for (let i = 0; i < 26; i++) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(rnd() * w, rnd() * h, 4 + rnd() * 12, 0, 7); g.stroke(); } },
      (w, h) => { g.fillStyle = grad(0, 0, 0, h, '#fff', '#ffe3ee', '#ff9cc4'); g.fillRect(0, 0, w, h); for (let i = 0; i < 34; i++) { const x = rnd() * w, y = rnd() * h, r = 12 + rnd() * 34; for (let k = 0; k < 5; k++) { const t = k * 1.2566 + i; oval(x + Math.cos(t) * r * 0.62, y + Math.sin(t) * r * 0.62, r * 0.52, r * 0.36, i % 3 ? '#ff7fb0' : '#ffffff', t); } oval(x, y, r * 0.2, r * 0.2, '#ffd23c'); } food(5, w / 2, h * 0.55, 2.2); },
      (w, h) => { g.fillStyle = '#0a0a18'; g.fillRect(0, 0, w, h); [0, 1, 2, 3, 4].forEach((q) => neon(NE[q], 9, () => g.arc(w / 2, h * 0.66, 60 + q * 40, 3.3, 6.12))); neon('#ffc83c', 9, () => { for (let k = 0; k <= 10; k++) { const t = k * 0.62832 - 1.5708, r = k % 2 ? 26 : 62; g.lineTo(w / 2 + Math.cos(t) * r, h * 0.70 + Math.sin(t) * r); } }); [0.2, 0.8].forEach((f) => neon('#3cc8ff', 7, () => { g.moveTo(w * f, h * 0.94); g.lineTo(w * f, h * 0.74); })); }
    ];
    const frame = (w, h, col) => { g.lineWidth = 12; g.strokeStyle = col; g.strokeRect(6, 6, w - 12, h - 12); };
    PIC.forEach((fn, i) => cell(CELL.big(i), (w, h) => { fn(w, h); frame(w, h, ['#e8352a', '#3cc8ff', '#ffc83c', '#ffffff', '#ff4a8a', '#b98aff'][i]); }));
    cell(CELL.wide(0), (w, h) => { rays(w, h, w * 0.5, h * 0.5, '#fff3c8', '#ffd98a', 40); [0, 1, 2, 3, 6].forEach((n, i) => { oval(w * (0.1 + i * 0.2), h * 0.52, 88, 88, ['#e8352a', '#1d4fa8', '#0f7a56', '#f2952a', '#7a2f9a'][i]); food(n, w * (0.1 + i * 0.2), h * 0.54, 1.25); }); frame(w, h, '#e8352a'); });
    cell(CELL.wide(1), (w, h) => { g.fillStyle = grad(0, 0, 0, h, '#0a1440', '#24409a'); g.fillRect(0, 0, w, h); waves(0, h * 0.5, w, h * 0.55, 40, '#2f9ad8', '#e8f8ff'); oval(w * 0.76, h * 0.36, 66, 66, '#ff5a3c'); [0.2, 0.42].forEach((f) => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * f - 90, h * 0.66); g.lineTo(w * f, h * 0.2); g.lineTo(w * f + 90, h * 0.66); g.fill(); }); frame(w, h, '#ffc83c'); });
    return c;
  }

  // ---------- 第 10 期：店の人の着る物（前掛け・はっぴ・はちまき・頭のバンダナなど。文字・紋・ロゴなし） ----------
  // 共通の人物（約 1.72 m、正面 +z）に足す形。骨：0 腰・1 腹・2 胸・4 頭・7/12 もも
  const linear = (hex) => [16, 8, 0].map((k) => { const c = ((hex >> k) & 255) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  let WEAR = null;
  function clerkWear() {
    if (WEAR) return WEAR;
    const parts = {}, ONE = [1, 1, 1], HEAD = () => [4, 0, 1, 0];
    const part = (name, slot) => (parts[name] = { pos: [], index: [], skin: [], col: [], slot });
    const quad = (p, pts, bone, c) => {
      const o = p.pos.length / 3;
      pts.forEach((q) => { p.pos.push(...q); p.skin.push(...bone(q)); p.col.push(...c); });
      p.index.push(o, o + 1, o + 2, o, o + 2, o + 3);
    };
    const body = (q) => {                                  // 胴は腰・腹・胸、すそは左右のももについて動く
      if (q[1] >= 1.2) return [2, 0, 1, 0];
      if (q[1] >= 1.0) return [1, 0, 1, 0];
      const w = 0.7 * Math.max(0, Math.min(1, (0.92 - q[1]) / 0.3)) * Math.min(1, Math.abs(q[0]) / 0.08);
      return [0, q[0] > 0 ? 7 : 12, 1 - w, w];
    };
    /** 輪を重ねた筒：rows = [[y, rx, rz, cz, 角度の半分（なければ 1 周）]]（上から下。角度 0 が正面） */
    const tube = (p, rows, n, bone, col, back) => {
      const at = (r, k) => { const w = rows[r], h = w[4] || Math.PI, a = (back ? Math.PI : 0) - h + 2 * h * k / n; return [Math.sin(a) * w[1], w[0], (w[3] || 0) + Math.cos(a) * w[2]]; };
      for (let r = 0; r + 1 < rows.length; r++) for (let k = 0; k < n; k++) quad(p, [at(r, k), at(r + 1, k), at(r + 1, k + 1), at(r, k + 1)], bone, typeof col === 'function' ? col(r, k) : col);
    };
    const tag = linear(0xf6f2e6), dark = [0.72, 0.72, 0.72];
    // 胸当ての付いた前掛け：胸当て・腰の帯・すそ・ポケット・肩のひも
    let p = part('apron', 'prop');
    tube(p, [[1.33, 0.182, 0.128, 0, 0.62], [1.2, 0.178, 0.13, 0, 0.9], [1.06, 0.176, 0.131, 0, 1.25]], 8, body, ONE);
    tube(p, [[1.07, 0.178, 0.134], [1.02, 0.18, 0.136]], 14, body, dark);
    tube(p, [[1.04, 0.178, 0.137, 0, 1.55], [0.9, 0.194, 0.15, 0, 1.6], [0.74, 0.202, 0.162, 0.006, 1.6], [0.58, 0.204, 0.17, 0.012, 1.55]], 12, body, (r, k) => (k % 4 === 1 ? [0.9, 0.9, 0.9] : ONE));
    quad(p, [[-0.085, 0.93, 0.15], [-0.085, 0.81, 0.163], [0.085, 0.81, 0.163], [0.085, 0.93, 0.15]], body, [0.82, 0.82, 0.82]);
    for (const s of [-1, 1]) {
      const st = [[s * 0.072, 1.465, 0.06], [s * 0.104, 1.325, 0.117], [s * 0.078, 1.325, 0.124], [s * 0.05, 1.47, 0.06]];
      quad(p, s < 0 ? st : st.slice().reverse(), () => [2, 0, 1, 0], dark);
    }
    // 腰から下の長い前掛け（帆前掛け）：太い帯・前で結んだひも・すその線
    p = part('maekake', 'prop');
    tube(p, [[1.05, 0.18, 0.137], [0.985, 0.184, 0.14]], 14, body, [1.7, 1.55, 1.3]);
    tube(p, [[1.0, 0.184, 0.143, 0, 1.45], [0.86, 0.2, 0.158, 0, 1.45], [0.68, 0.205, 0.17, 0.008, 1.4], [0.5, 0.205, 0.176, 0.016, 1.35], [0.46, 0.205, 0.177, 0.016, 1.35]], 10, body, (r) => (r === 3 ? [1.7, 1.55, 1.3] : ONE));
    for (const s of [-1, 1]) { const q = [[s * 0.004, 1.02, 0.146], [s * 0.016, 0.87, 0.168], [s * 0.036, 0.875, 0.166], [s * 0.026, 1.03, 0.143]]; quad(p, s > 0 ? q : q.slice().reverse(), body, [1.9, 1.75, 1.45]); }
    // はっぴ：前が少し開いた上着と、すそ・えりの色の線、帯
    p = part('happi', 'top');
    const gap = Math.PI - 0.2;
    tube(p, [[1.4, 0.176, 0.118, 0, gap], [1.3, 0.186, 0.128, 0, gap], [1.06, 0.18, 0.131, 0, gap], [0.92, 0.196, 0.146, 0, gap], [0.8, 0.208, 0.16, 0, gap - 0.04]], 14, body, (r, k) => (r === 3 && k % 2 ? [1.5, 1.5, 1.5] : ONE), true);
    p = part('eri', null);
    const edge = linear(0xf2eee2), obi = linear(0x24262c);
    for (const s of [-1, 1]) [[1.47, 0.066, 0.055, 1.3, 0.055, 0.126], [1.3, 0.055, 0.126, 1.06, 0.04, 0.136], [1.0, 0.04, 0.144, 0.8, 0.046, 0.164]].forEach(([y0, x0, z0, y1, x1, z1]) => {
      const q = [[s * x0, y0, z0 + 0.003], [s * x1, y1, z1 + 0.003], [s * (x1 - 0.032), y1, z1 + 0.006], [s * (x0 - 0.03), y0 + 0.01, z0 + 0.004]];
      quad(p, s < 0 ? q : q.slice().reverse(), body, edge);
    });
    tube(p, [[1.065, 0.186, 0.14], [1.0, 0.19, 0.145]], 14, body, obi);
    // ねじりはちまき（前で結ぶ）
    p = part('hachimaki', null);
    const white = linear(0xf4f1e8), red = linear(0xb83a30);
    tube(p, [[1.752, 0.13, 0.13, -0.006], [1.738, 0.141, 0.141, -0.006], [1.716, 0.141, 0.141, -0.006], [1.702, 0.132, 0.132, -0.006]], 20, HEAD, (r, k) => ((k + r) % 4 === 0 ? red : white));
    for (const s of [-1, 1]) { const q = [[0.05, 1.728, 0.13], [0.05 + s * 0.05, 1.752 + s * 0.008, 0.136], [0.05 + s * 0.058, 1.72 + s * 0.008, 0.136], [0.05, 1.716, 0.13]]; quad(p, s > 0 ? q.slice().reverse() : q, HEAD, white); }
    // 頭のバンダナ（三角巾）：前は生えぎわ、後ろで結ぶ
    const dome = (q, n, c) => tube(q, [[1.835, 0.012, 0.012, -0.01], [1.815, 0.075, 0.075, -0.01], [1.775, 0.122, 0.122, -0.008], [1.735, 0.141, 0.14, -0.006], [1.708, 0.143, 0.142, -0.006]], n, HEAD, c);
    p = part('bandana', 'prop');
    dome(p, 16, (r, k) => (r === 3 ? [0.8, 0.8, 0.8] : (k + r) % 5 === 0 ? [1.35, 1.35, 1.35] : ONE));
    for (const s of [-1, 1]) { const q = [[0, 1.712, -0.146], [s * 0.05, 1.66, -0.17], [s * 0.022, 1.61, -0.172], [0, 1.69, -0.148]]; quad(p, s > 0 ? q.slice().reverse() : q, HEAD, [0.85, 0.85, 0.85]); }
    // 白い調理の帽子（平らな形）
    p = part('cap', null);
    const cap = linear(0xf7f5ee), cap2 = linear(0xdcd8cc);
    tube(p, [[1.852, 0.01, 0.01, -0.008], [1.85, 0.118, 0.118, -0.008], [1.836, 0.136, 0.136, -0.008], [1.765, 0.142, 0.141, -0.006], [1.71, 0.142, 0.141, -0.006]], 16, HEAD, (r) => (r === 3 ? cap2 : cap));
    // 後ろでまとめた髪
    p = part('bun', 'hair');
    tube(p, [[1.735, 0.01, 0.01, -0.165], [1.72, 0.045, 0.036, -0.165], [1.685, 0.058, 0.046, -0.168], [1.65, 0.044, 0.036, -0.165], [1.632, 0.008, 0.008, -0.16]], 9, HEAD, (r, k) => (k % 2 ? [0.9, 0.9, 0.9] : ONE));
    // 名札（文字なし）と、首にかけた手ぬぐい
    p = part('badge', null);
    quad(p, [[0.066, 1.292, 0.1265], [0.066, 1.262, 0.1275], [0.122, 1.262, 0.116], [0.122, 1.292, 0.115]], body, tag);
    quad(p, [[0.066, 1.299, 0.127], [0.066, 1.292, 0.1275], [0.122, 1.292, 0.116], [0.122, 1.299, 0.1155]], body, linear(0xc8372d));
    p = part('towel', null);
    const tw = linear(0xf3f5f4), stripe = linear(0x4a78a8), B2 = () => [2, 0, 1, 0];
    tube(p, [[1.515, 0.066, 0.064, -0.012], [1.485, 0.088, 0.084, -0.012], [1.462, 0.086, 0.082, -0.01]], 12, B2, tw);
    for (const s of [-1, 1]) [[1.48, 0.07, 0.066, 1.33, 0.085, 0.131, tw], [1.33, 0.085, 0.131, 1.305, 0.085, 0.133, stripe], [1.305, 0.085, 0.133, 1.28, 0.085, 0.134, tw]].forEach(([y0, x0, z0, y1, x1, z1, c]) => {
      const q = [[s * (x0 + 0.02), y0, z0], [s * (x1 + 0.022), y1, z1 - 0.005], [s * (x1 - 0.028), y1, z1 + 0.004], [s * (x0 - 0.03), y0, z0 + 0.008]];
      quad(p, s < 0 ? q : q.slice().reverse(), B2, c);
    });

    const pick = (a, r) => a[Math.floor(r() * a.length)], L = (a) => a.map(linear);
    const SKIN = L([0xf7dcc2, 0xf3d1b0, 0xeac39d, 0xdfb28c]), HAIR = L([0x17120f, 0x211915, 0x33251c, 0x4a3426]), PANTS = L([0x25272d, 0x2c3550, 0x3c3a38]);
    const SHIRT = L([0xf4f1e8, 0x2b2b30, 0xf4f1e8, 0x3b5f8a, 0x7a2f2c]), CLOTH = L([0x25406e, 0xa8322a, 0x2f5f46, 0x3a3a40, 0x8a5a24]), HAPPI = L([0x1f3f7f, 0xa82a26, 0x2c5f4a, 0x24262e]);
    let no = 0;
    WEAR = {
      parts,
      /** spec.work：'cook'（焼く）・'sell'（売る）・'call'（店の前で呼び込み）。隣どうしが同じ姿にならないよう順に変える */
      dress(a, rand, spec) {
        const work = (spec && spec.work) || 'sell', k = no++, woman = k % 2 === 1;
        a.skin = pick(SKIN, rand); a.hair = pick(HAIR, rand); a.bottom = pick(PANTS, rand); a.prop = CLOTH[k % CLOTH.length];
        a.sleeve = rand() < 0.5 ? 1 : 0;
        a.has = [0, 0, 0, 0];
        a.scale = woman ? 0.92 + rand() * 0.04 : 0.98 + rand() * 0.05;
        if (work === 'call') {
          a.top = HAPPI[k % HAPPI.length]; a.sleeve = 1;
          a.wear = ['happi', 'eri'].concat(k % 3 === 2 ? [] : ['hachimaki']);
          a.cycle = ['call', 'idle', 'call', 'serve', 'talk'];
        } else {
          a.top = work === 'cook' && k % 2 ? SHIRT[0] : SHIRT[k % SHIRT.length];
          a.wear = work === 'cook' ? (k % 4 < 2 ? ['maekake', 'towel', 'hachimaki'] : ['apron', 'cap', 'towel']) : ['apron', 'badge'].concat(k % 3 === 0 ? ['bandana'] : []);
          a.cycle = work === 'cook' ? ['cook', 'cook', 'serve', 'cook', 'idle'] : ['serve', 'idle', 'talk', 'serve'];
        }
        if (woman) a.wear.push('bun');
        a.clip = a.prev = a.cycle[0];
      }
    };
    return WEAR;
  }

  function defineDotonbori({ COLORS, rng, makeKit }) {
    /**
     * 配置データ（造形と通れない場所 solid の両方で使う）。
     * - people：会話の相手（local＝近くの人・staff＝店員さん）、案内の人（guide）、写真を撮る観光客（tourist）、
     *   店の人（vendor）、通行人（visitor）。軽量表示では vendor と visitor を半分にする
     * - signs：案内板。id は docs/field-assets/signage.draft.json の看板 ID（文字は未描画。絵だけ）。
     *   ry は板の表が向く方向（0 で +z）、arrow は見る人から見た向き、post: false は店の上・壁に付ける板
     */
    const FIELD = {
      people: [
        { role: 'local', x: 1.9, z: -4.7, ry: -2.6, top: 0x7fa6cc, bottom: 0x30343a },               // 戎橋で道を教える近くの人（会話 dotonbori-way）
        { role: 'staff', x: 14, z: 9.35, ry: Math.PI, top: COLORS.white, bottom: 0x30343a },         // たこ焼きの店員さん（会話 dotonbori-line・order）
        { role: 'guide', x: 2.9, z: 12.3, ry: 0.5, top: 0x3c6e9f, bottom: 0x30343a },                // 商店街の案内の人
        { role: 'tourist', x: -1.7, z: -9.9, ry: Math.PI, top: 0xe2b04a, bottom: 0x4a4440 },         // 橋の端で写真を撮る観光客
        { role: 'visitor', x: -1.8, z: -12.5, ry: 0, top: 0xc77d9a, bottom: 0x30343a },              // 写真に写る人
        { role: 'vendor', x: -7.4, z: 9.3, ry: Math.PI, top: COLORS.white, bottom: 0x2f5d8a },       // お好み焼きの店の人
        { role: 'visitor', x: 16, z: 5.4, ry: -Math.PI / 2, top: 0x6a8caf, bottom: 0x30343a },       // たこ焼きの列（前の 2 人の位置は現行と同じ。tests/tour-check.js が確かめる）
        { role: 'visitor', x: 17.6, z: 5.4, ry: -Math.PI / 2, top: 0xb5655a, bottom: 0x3a3a46 },
        { role: 'visitor', x: 19.2, z: 5.4, ry: -Math.PI / 2, top: 0x7a9a5a, bottom: 0x30343a },
        { role: 'visitor', x: 20.8, z: 5.4, ry: -Math.PI / 2, top: 0xd9d2c5, bottom: 0x4a4440 },
        { role: 'visitor', x: -20, z: 7.3, ry: 0.2, top: 0x5a6d8f, bottom: 0x3a3a46 },               // 劇場の絵を見る人
        { role: 'visitor', x: 28, z: 7.3, ry: 0, top: 0x8f5e3b, bottom: 0x4a4440 },
        { role: 'visitor', x: -2.9, z: 10.6, ry: -Math.PI / 2, top: 0x7a9a5a, bottom: 0x30343a },    // 商店街の店先
        { role: 'visitor', x: -8, z: -2.2, ry: Math.PI, top: 0x6a8caf, bottom: 0x3a3a46 },           // 遊歩道で川を見る人
        { role: 'visitor', x: 9, z: -2.2, ry: Math.PI, top: 0xd9d2c5, bottom: 0x30343a },
        { role: 'visitor', x: -26, z: -2.2, ry: Math.PI, top: 0xe2b04a, bottom: 0x4a4440 },
        { role: 'visitor', x: -10, z: -16, ry: 0.3, top: 0x5a6d8f, bottom: 0x30343a },               // 北の岸
        { role: 'visitor', x: 12, z: -16, ry: -0.6, top: 0xc77d9a, bottom: 0x3a3a46 }
      ],
      signs: [
        { id: 'dt-s1', x: 14, z: 8.0, y: 3.75, ry: Math.PI, arrow: null, post: false, pic: 'takoyaki', s: 1.7 },    // たこやき（店の上）
        { id: 'dt-s3', x: 11.3, z: 8.36, y: 1.75, ry: Math.PI, arrow: null, post: false, pic: 'bag' },              // 持ち帰りできます（店先の壁）
        { id: 'dt-s2', x: 22.6, z: 5.4, ry: -2.5, arrow: null, pic: 'queue' },                                        // 最後尾はこちら（列の後ろ）
        { id: 'dt-s4', x: -7.4, z: 8.0, y: 3.75, ry: Math.PI, arrow: null, post: false, pic: 'okonomiyaki', s: 1.7 }, // おこのみやき（店の上）
        { id: 'dt-s6', x: -24, z: 7.1, y: 5.5, ry: Math.PI, arrow: null, post: false, pic: 'fan', s: 2 },           // 劇場（入口の上）
        { id: 'dt-s5', x: 4.6, z: -2.2, ry: 0, arrow: null, pic: 'river' },                                         // 川に入らないでください
        { id: 'dt-route', x: -4.4, z: 2.5, ry: 0, arrow: 'left' }                                                   // 遊歩道へ下りる所（矢印だけ）
      ]
    };

    /** 商店街で店先に台を出す店 [{ x（壁の面）, z, ry, w（台の幅）, work }]：JS の 6 軒と、モデルの店を 1 軒おき */
    let stallList = null, solidModel = null;
    const at2 = (q, dx, dz) => [q.x + dx * Math.cos(q.ry) + dz * Math.sin(q.ry), q.z - dx * Math.sin(q.ry) + dz * Math.cos(q.ry)];
    function stalls(model) {
      if (stallList) return stallList;
      stallList = [];
      [[-4.25, [12.1, 15.5, 18.9]], [4.05, [10.6, 14.2, 17.8]]].forEach(([x, zs]) => zs.forEach((z) => stallList.push({ x, z, ry: x < 0 ? Math.PI / 2 : -Math.PI / 2, w: 2.5 })));
      (model.shops || []).filter(([x]) => Math.abs(x) < 4.5).forEach(([x, z, ry, w], i) => {
        if (i % 2 === 0 && z < 46.5 && z > -49) stallList.push({ x, z, ry, w: Math.min(3.4, w * 0.72) });
      });
      stallList.forEach((q, i) => { q.work = i % 3 === 1 ? 'cook' : 'sell'; });
      return stallList;
    }

    const solid = [
      ...FIELD.people.map((p) => ({ rect: [p.x - 0.4, p.z - 0.4, p.x + 0.4, p.z + 0.4] })),
      ...FIELD.signs.filter((s) => s.post !== false).map((s) => { // 板の幅まで（板を通り抜けない）
        const hx = 0.66 * Math.abs(Math.cos(s.ry)) + 0.12;
        const hz = 0.66 * Math.abs(Math.sin(s.ry)) + 0.12;
        return { rect: [s.x - hx, s.z - hz, s.x + hx, s.z + hz] };
      }),
      ...[-11, 9.9].map((x) => ({ rect: [x - 0.25, 7.6, x + 0.25, 8] }))   // 通りの店先の提灯の柱
    ];

    // ---------- 造形 ----------

    function build(T, scene, ctx) {
      const { mat, basic, inst, add } = ctx;
      const K = makeKit(T, ctx);
      const { M, put } = K;
      const low = ctx.quality === 'low';
      const rand = rng(1612);
      const pick = (list) => list[Math.floor(rand() * list.length)];
      const F = window.IJC.FieldModel;
      const model = F && window.IJC.FieldModels && window.IJC.FieldModels.dotonbori;
      if (model) F.draw(T, scene, ctx, model, { seed: 16, touchKeep: { 'willow-s': 2 } });
      // 第 4 期：街の人（歩く人・立ち止まる人。field-model.js の crowd）。道頓堀はいちばん賑やかに
      // 第 5 期：店の人（店先の入口に立ち、接客・品出しをする。人の数の設定でも消えない）。
      // 通りの南と北の岸の表の建物（model.fronts）は 1 軒おき、屋根のある商店街は両側に 9 m ごと
      // 第 10 期：商店街は店先の台の後ろ（STALLS）、川沿いと北の岸は入口の脇で呼び込み。服・前掛け・動きは clerkWear
      const clerks = [];
      if (model) {
        stalls(model).forEach((q) => clerks.push({ x: q.x + Math.sin(q.ry) * 0.43, z: q.z + Math.cos(q.ry) * 0.43, ry: q.ry, work: q.work }));
        (model.fronts ? model.fronts.s : []).forEach(([x, w], i) => { if (i % 2 === 0 && w > 3.5 && Math.abs(x) < 56) clerks.push({ x: x + w * 0.22, z: 8.12, ry: Math.PI - 0.35, work: 'call' }); });
        (model.fronts ? model.fronts.n : []).forEach(([x, w], i) => { if (i % 2 === 1 && w > 3.5 && Math.abs(x) < 50) clerks.push({ x: x - w * 0.22, z: -16.5, ry: 0.35, work: 'call' }); });
        FIELD.people.forEach((p) => { if (p.role === 'staff' || p.role === 'vendor') clerks.push({ x: p.x, z: p.z - 0.05, ry: p.ry, work: 'cook' }); });
        clerks.forEach((c) => { c.role = 'clerk'; });
      }
      // 第 7 期：配置で決まっている人（道を教える人・店員さん・行列など）も、街の人と同じ形と動きで描く
      const placed = !model || !F.crowd ? [] : FIELD.people.filter((p) => p.role !== 'staff' && p.role !== 'vendor').map((p) => ({ ...p, keep: p.role !== 'visitor' && p.role !== 'tourist',
        pose: p.role === 'tourist' ? 'photo' : p.role === 'local' || p.role === 'guide' ? 'talk' : undefined }));
      if (model && F.crowd) F.crowd(T, scene, ctx, model, { walk: WALK_MODEL, solid: layout.solid, stand: placed, spacing: 3.0, max: 44, hi: 10, busy: [{ rect: [-4, -51, 4, 48], k: 2.2 }, { rect: [-57, 1, 57, 9], k: 1.6 }], seed: 16 });
      if (clerks.length && F.crowd) F.crowd(T, scene, ctx, model, { walk: [], stand: clerks, wear: clerkWear(), tone: [1.75, 1.6, 1.42], max: 12, hi: 6, budget: 26000, near: 34, seed: 29 });
      // 第 5 期：戎橋筋の南の端の先の通り（千日前の方）を走る車（タクシーの色もまじる）と、横断歩道の信号
      if (model && F.traffic) F.traffic(T, scene, ctx, {
        lanes: [F.road(-100, 100, 51.3, { stop: -5.4, cars: 4, speed: 8, bus: 0.12 }), F.road(100, -100, 55.3, { stop: 5.4, cars: 4, speed: 8, bus: 0.12 })],
        signals: [{ kind: 'car', x: -5.8, z: 48.9, ry: -Math.PI / 2, group: 'A' }, { kind: 'car', x: 5.8, z: 57.6, ry: Math.PI / 2, group: 'A' },
          { kind: 'walk', x: -4.5, z: 48.9, ry: 0, group: 'B' }, { kind: 'walk', x: 4.5, z: 48.9, ry: 0, group: 'B' },
          { kind: 'walk', x: -4.5, z: 57.6, ry: Math.PI, group: 'B' }, { kind: 'walk', x: 4.5, z: 57.6, ry: Math.PI, group: 'B' }],
        cycle: { A: 20, B: 12 }, seed: 16
      });

      // 動かない街並みは、地域ごとに 1 つの形に結合して描く（箱を 1 個ずつ置く InstancedMesh は、ソフト描画で
      // 部品の数だけ重くなった。docs/field-07）。光の計算はせず、面の向きごとの明るさを掛けた色を頂点に持たせる
      const lit = [];    // 箱 [幅, 高さ, 奥行き, x, y, z, 向き, 色]
      const glow = [];   // 光っている箱（同じ形）
      const quads = [];  // 薄い面 [幅, 高さ, 1, x, y, z, 向き, 色, 明るさ]
      const walls = [];  // 建物の壁（同じ形）
      const discs = [];  // 看板の円（同じ形）
      const lamps = [];  // 提灯 [x, y, z, 大きさ, 色]
      const panels = []; // 絵の板 [ます, 幅, 高さ, x, y, z, 向き, 明るさ]（第 9 期。signAtlas の絵）
      const panel = (cell, w, h, x, y, z, ry, k) => panels.push([cell, w, h, x, y, z, ry, k || 1]);
      const floors = []; // 地面の上の面 [幅, 奥行き, x, y, z, 色]。先に入れた物ほど下
      const bx = (color, w, h, d, x, y, z, ry) => lit.push([w, h, d, x, y, z, ry || 0, color]);
      const gl = (color, w, h, d, x, y, z, ry) => glow.push([w, h, d, x, y, z, ry || 0, color]);
      const lamp = (color, x, y, z, s) => lamps.push([x, y, z, s || 1, color]);

      /** 壁の向きごとの明るさ（日の向きは共通エンジンの光に合わせる：東と南が明るい） */
      const shade = (ry) => 0.42 + 0.14 * Math.max(0, Math.sin(ry)) + 0.1 * Math.max(0, Math.cos(ry));
      /** 建物の壁 4 面（上の面は目の高さから見えないので作らない） */
      const block = (color, w, h, d, x, y, z) => {
        [[0, w, 0, d / 2], [Math.PI, w, 0, -d / 2], [Math.PI / 2, d, w / 2, 0], [-Math.PI / 2, d, -w / 2, 0]].forEach(([ry, len, dx, dz]) =>
          walls.push([len, h, 1, x + dx, y, z + dz, ry, color, shade(ry)]));
      };

      /** 板の面の上に物を置く：dx は見る人から見て右、dy は上、dz は手前 */
      const face = (x, y, z, ry) => {
        const c = Math.cos(ry);
        const s = Math.sin(ry);
        const at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c];
        return {
          /** 光っている板・光の当たる板（表だけ）、光っている箱、光の当たる箱、光っている円 */
          pic(cell, w, h, dx, dy, dz, turn, k) { const [px, pz] = at(dx, dz); panel(cell, w, h, px, y + dy, pz, ry + (turn || 0), k); },
          glow(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); quads.push([w, h, 1, px, y + dy, pz, ry, color, 1]); },
          flat(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); quads.push([w, h, 1, px, y + dy, pz, ry, color, shade(ry)]); },
          lightBox(color, w, h, d, dx, dy, dz) { const [px, pz] = at(dx, dz); gl(color, w, h, d, px, y + dy, pz, ry); },
          solid(color, w, h, d, dx, dy, dz) { const [px, pz] = at(dx, dz); bx(color, w, h, d, px, y + dy, pz, ry); },
          disc(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); discs.push([w, h, 1, px, y + dy, pz, ry, color]); }
        };
      };

      /** 看板の絵（オリジナル。食べ物などの一般的な形だけ）。k は大きさ（1 で約 1m） */
      const PICS = {
        takoyaki(f, k, z) { // 舟の皿と、たこ焼き 3 つ
          f.glow(0xd9b27a, 0.95 * k, 0.14 * k, 0, -0.26 * k, z);
          [-0.29, 0, 0.29].forEach((dx) => {
            f.disc(0xb8692c, 0.3 * k, 0.3 * k, dx * k, -0.04 * k, z);
            f.disc(0x5a2d16, 0.22 * k, 0.12 * k, dx * k, 0.04 * k, z + 0.03);
          });
        },
        okonomiyaki(f, k, z) { // 丸い生地・ソース・マヨネーズの線
          f.disc(0xc98a3c, 0.85 * k, 0.6 * k, 0, 0, z);
          f.disc(0x5a2d16, 0.7 * k, 0.46 * k, 0, 0, z + 0.03);
          [-0.14, 0, 0.14].forEach((dy) => f.glow(0xfff3d6, 0.44 * k, 0.045 * k, 0, dy * k, z + 0.06));
        },
        noodles(f, k, z) { // どんぶりとはし
          f.glow(0xd1392c, 0.8 * k, 0.2 * k, 0, -0.1 * k, z);
          f.glow(0xd1392c, 0.46 * k, 0.14 * k, 0, -0.26 * k, z);
          f.glow(0xffe29a, 0.66 * k, 0.1 * k, 0, 0.05 * k, z);
          f.glow(0x6b3a22, 0.05 * k, 0.5 * k, 0.2 * k, 0.28 * k, z);
          f.glow(0x6b3a22, 0.05 * k, 0.5 * k, 0.31 * k, 0.28 * k, z);
        },
        tea(f, k, z) { // 湯のみと湯気
          f.glow(0x3f7d4f, 0.44 * k, 0.44 * k, 0, -0.12 * k, z);
          f.glow(0xd7f0c8, 0.44 * k, 0.07 * k, 0, 0.12 * k, z + 0.01);
          [-0.1, 0.1].forEach((dx) => f.glow(0xffffff, 0.05 * k, 0.2 * k, dx * k, 0.32 * k, z));
        },
        skewer(f, k, z) { // 串に刺した食べ物
          f.glow(0xf0dcae, 0.05 * k, 1.0 * k, 0, -0.06 * k, z);
          [0.26, 0, -0.26].forEach((dy) => f.disc(0xc9802f, 0.34 * k, 0.24 * k, 0, dy * k, z + 0.02));
        },
        note(f, k, z) { // 音符（歌の店）
          f.disc(0x7b3fa0, 0.26 * k, 0.2 * k, -0.2 * k, -0.24 * k, z);
          f.disc(0x7b3fa0, 0.26 * k, 0.2 * k, 0.2 * k, -0.18 * k, z);
          f.glow(0x7b3fa0, 0.06 * k, 0.52 * k, -0.1 * k, 0.04 * k, z);
          f.glow(0x7b3fa0, 0.06 * k, 0.52 * k, 0.3 * k, 0.1 * k, z);
          f.glow(0x7b3fa0, 0.46 * k, 0.1 * k, 0.1 * k, 0.33 * k, z);
        },
        fan(f, k, z) { // 芝居のうちわ
          f.disc(0xd1392c, 0.6 * k, 0.5 * k, 0, 0.08 * k, z);
          f.disc(0xffe9b0, 0.3 * k, 0.25 * k, 0, 0.08 * k, z + 0.03);
          f.glow(0x6b3a22, 0.07 * k, 0.32 * k, 0, -0.3 * k, z);
        },
        bag(f, k, z) { // 持ち帰りの袋
          f.glow(0xc98a3c, 0.36 * k, 0.36 * k, 0, -0.06 * k, z);
          f.glow(0x6b3a22, 0.2 * k, 0.04 * k, 0, 0.2 * k, z);
          [-0.09, 0.09].forEach((dx) => f.glow(0x6b3a22, 0.04 * k, 0.1 * k, dx * k, 0.15 * k, z));
        },
        queue(f, k, z) { // 並ぶ人
          [-0.34, 0, 0.34].forEach((dx, i) => {
            const c = i === 2 ? 0xd1392c : 0x4a5568;
            f.disc(c, 0.15 * k, 0.15 * k, dx * k, 0.13 * k, z);
            f.glow(c, 0.17 * k, 0.24 * k, dx * k, -0.08 * k, z);
          });
        },
        river(f, k, z) { // 波と赤い線（入らない）
          [-0.14, -0.03].forEach((dy, i) => [-0.36, -0.12, 0.12, 0.36].forEach((dx) => f.glow(0x2f7fa6, 0.16 * k, 0.05 * k, (dx + i * 0.06) * k, dy * k, z)));
          f.glow(0xd1392c, 1.0 * k, 0.07 * k, 0, 0.14 * k, z);
        }
      };

      // ---------- 地面・川・護岸 ----------
      // （モデルがあるときは、地面・水面・石だたみ・護岸・植え込みはモデルの物を使う）
      if (!model) {
        floors.push([170, 40, 0, 0, -33.4, 0x6c6870], [170, 40, 0, 0, 17.4, 0x6c6870], [170, 10.8, 0, -0.9, -8, 0x2c5870]);
        layout.walk.forEach(({ rect: [x0, z0, x1, z1] }, i) =>
          floors.push([x1 - x0, z1 - z0, (x0 + x1) / 2, 0.01 + i * 0.002, (z0 + z1) / 2, 0x9a918f]));
        // 石だたみの帯（商店街と通り）と、通りの端の線
        for (let i = 0; i < 6; i++) floors.push([6.6, 0.5, 0, 0.03, 19 - i * 2, 0x847b7a]);
        for (let i = 0; i < 17; i++) if (i !== 8) floors.push([0.5, 5.6, -32 + i * 4, 0.03, 5, 0x847b7a]);
      }
      floors.push([66, 0.12, 0, 0.035, 2.3, 0xb9a77a]);

      const STONE = 0x9c9488;
      const RAIL = 0x4b5058;
      if (!model) [-2.75, -13.25].forEach((z) => bx(STONE, 170, 1.2, 0.3, 0, -0.6, z));
      // 川沿いの柵：横の棒と柱だけにして、遊歩道から水面が見えるようにする
      [-2.7, -13.3].forEach((z) => [-1, 1].forEach((k) => {
        bx(RAIL, 40, 0.09, 0.09, k * 23.1, 1.0, z);
        bx(RAIL, 40, 0.05, 0.05, k * 23.1, 0.55, z);
        for (let i = 0; i <= (low ? 10 : 20); i++) bx(RAIL, 0.08, 1.0, 0.08, k * (3.1 + i * (low ? 4 : 2)), 0.5, z);
      }));
      // 通りと遊歩道のあいだの植え込み（下りる所はあける）と、下りる所の手すり・段の線
      if (!model) [[-48.75, 72.5], [-6.75, 7.5], [6.75, 7.5], [48.75, 72.5]].forEach(([x, w]) => {
        bx(STONE, w - 0.06, 0.5, 2.14, x, 0.25, 0.9);
        bx(0x3f6b3a, w - 0.4, 0.4, 1.8, x, 0.68, 0.9);
      });
      [-11.5, 11.5].forEach((x) => {
        for (let i = 0; i < 5; i++) floors.push([1.9, 0.08, x, 0.035, -0.1 + i * 0.5, 0xd8c98a]);
        [-1.1, 1.1].forEach((dx) => bx(RAIL, 0.07, 0.07, 1.9, x + dx, 1.05, 1.0));
      });

      // ---------- 戎橋：石の橋。欄干は川の上だけに付け（遊歩道をふさがない）、柱のあいだから川が見える ----------
      bx(STONE, 5.8, 0.6, 15, 0, -0.302, -8);
      [-5, -11].forEach((z) => bx(0x857d72, 5.4, 1.4, 1.0, 0, -1.2, z));
      [-2.95, 2.95].forEach((x) => {
        bx(STONE, 0.34, 0.16, 10.4, x, 1.02, -8);
        bx(STONE, 0.3, 0.14, 10.4, x, 0.07, -8);
        for (let i = 0; i < 11; i++) bx(STONE, 0.16, 0.85, 0.2, x, 0.55, -12.6 + i * 0.92);
        [-13.1, -9.7, -6.3, -2.9].forEach((z) => { // 親柱と、上の明かり
          bx(0x857d72, 0.46, 1.35, 0.46, x, 0.67, z);
          gl(0xffe2a8, 0.3, 0.34, 0.3, x, 1.52, z);
        });
      });
      // 橋の上の石だたみの帯
      for (let i = 0; i < 4; i++) floors.push([5.2, 0.3, 0, 0.03, -2.6 - i * 3.6, 0x7f7672]);

      // となりの橋（東の遠くに見える木の橋。渡れない）
      bx(0x6a4632, 4, 0.4, 11, 42, 0.1, -8);
      [-1.9, 1.9].forEach((dx) => {
        bx(0x7a5236, 0.16, 0.14, 11, 42 + dx, 1.1, -8);
        for (let i = 0; i < 6; i++) bx(0x7a5236, 0.14, 1.0, 0.14, 42 + dx, 0.6, -13 + i * 2);
      });

      // 遊覧の船（川に沿って進む向き。文字・マークなし）：船体・へさき・座席・屋根・明かり
      bx(0xe9e4da, 8, 0.6, 2.4, -24, -0.62, -8.4);
      bx(0xe9e4da, 1.7, 0.6, 1.7, -20, -0.62, -8.4, Math.PI / 4);
      bx(0x2f5d8a, 8.1, 0.14, 2.46, -24, -0.36, -8.4);
      for (let i = 0; i < 4; i++) bx(0xb5654a, 0.4, 0.5, 1.8, -26.6 + i * 1.6, 0, -8.4);
      [[-27, -9.4], [-27, -7.4], [-21.4, -9.4], [-21.4, -7.4]].forEach(([x, z]) => bx(0xe9e4da, 0.09, 1.6, 0.09, x, 0.4, z));
      bx(0xd8d2c4, 6.4, 0.12, 2.4, -24.2, 1.25, -8.4);
      for (let i = 0; i < 6; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -26.8 + i * 1.05, 1.0, -7.3, 0.5);

      // ---------- 建物：一階は明るい店先、上は窓、看板は絵と帯 ----------
      const WALLS = [0x948a88, 0x828a9c, 0x9c8a74, 0x757b8a, 0xa39084, 0x87798c];
      const NEON = [0xf05a4a, 0xf2c14e, 0x47b5e6, 0xf78fb3, 0x5fd39a, 0xb07fe0];
      let nPic = 0;

      /** x：中心、w：幅、h：高さ、front：正面の z、dir：建物が伸びる向き（-1 は北の岸、1 は通りの南）。
       *  o.noBody：建物の体と上の階の窓はモデル（Blender）が作る。ここでは一階の店先と看板だけ */
      function building(x, w, h, front, dir, o) {
        const opt = o || {};
        const ry = dir > 0 ? Math.PI : 0;
        if (!opt.noBody) block(opt.color || WALLS[nPic % WALLS.length], w, h, 10, x, h / 2, front + dir * 5);
        const f = face(x, 0, front, ry);
        // 窓：階ごとに暗い帯 1 枚と、明かりのついた窓
        if (!opt.noBody) for (let y = 5.6; y < h - 1; y += 2.9) {
          f.flat(0x2e3442, w * 0.84, 1.15, 0, y, 0.07);
          const n = low ? 1 : 2;
          for (let i = 0; i < n; i++) f.glow(pick([0xffd98f, 0xffe9bd, 0xf3c777, 0xbfdcf0]), w * 0.17, 0.95, (-0.31 + (i * 2 + Math.floor(rand() * 2)) * 0.205) * w, y, 0.11);
        }
        if (!opt.shop) {
          // 一階：明るい店の中・戸の桟・ひさし・のれん
          f.pic(CELL.inside(nPic * 3 + (dir > 0 ? 1 : 0)), w * 0.78, 2.3, 0, 1.2, 0.06);
          [-0.39, -0.13, 0.13, 0.39].forEach((k) => f.flat(0x3a261c, 0.08, 2.3, k * w, 1.2, 0.11));
          const cloth = pick([0xa8322a, 0x2f4f7f, 0x3a6b4a, 0x8a5a24]);
          f.solid(cloth, w * 0.88, 0.14, 0.75, 0, 2.62, 0.36);
          for (let i = 0; i < 4; i++) f.flat(cloth, w * 0.15, 0.55, (-0.255 + i * 0.17) * w, 2.22, 0.44);
        }
        // 横長の看板（絵つき）
        const accent = NEON[(nPic * 5) % NEON.length];
        if (!opt.noBoard) {
          f.flat(0x33303a, w * 0.84, 1.3, 0, 3.6, 0.14);
          f.pic(CELL.board((nPic * 3 + (dir > 0 ? 2 : 0)) % 8), w * 0.8, 1.14, 0, 3.6, 0.17);
          nPic++;
        } else nPic++;
        // 縦の看板（通りへ突き出す。色の枠と、明るい面に丸や帯）
        const side = nPic % 2 ? 1 : -1;
        const sh = 3 + Math.round(rand() * 2);
        const sy = 4.9 + sh / 2 + rand();
        if (!opt.noUpper && sy + sh / 2 < h + 0.6) {
          f.lightBox(accent, 0.26, sh, 1.15, side * (w / 2 - 0.5), sy, 0.72);
          [-1, 1].forEach((s) => f.pic(CELL.tall((nPic * 3 + (s > 0 ? 1 : 0)) % 8), 1.05, sh - 0.12, side * (w / 2 - 0.5) + s * 0.145, sy, 0.72, s * Math.PI / 2));
        }
        // 屋上の看板（しま模様・丸）
        if (opt.roofSign) {
          const c2 = NEON[(nPic * 3 + 1) % NEON.length];
          [-0.3, 0.3].forEach((k) => f.solid(0x3a3a40, 0.14, 1, 0.14, k * w, h + 0.5, -0.6));
          f.glow(c2, w * 0.8, 3, 0, h + 2.4, -0.52);
          f.pic(CELL.wide(nPic % 2), w * 0.77, 2.8, 0, h + 2.4, -0.46);
        }
      }

      // 川の北（川に向いた面）。モデルがあるときは、戎橋の北の心斎橋筋の入口（x = ±4.25 の内）をあける
      // モデルが表の建物（PLATEAU の間口と高さ）を持つときは、その位置に店先と看板だけを付ける（model.fronts）
      const fronts = model && model.fronts;
      // 戎橋の南西の大きな看板（model.moonSign：x0, x1, 下の高さ, 高さ, 面の z）の前は、一階の店先と横の看板だけ
      const moonSign = model && model.moonSign;
      const underMoonSign = (x, w) => moonSign && x + w / 2 > moonSign[0] - 0.5 && x - w / 2 < moonSign[1] + 0.5;
      if (fronts) fronts.n.forEach(([x, w, h], i) => building(x, w, h, -17, -1, { noBody: true, roofSign: i % 3 === 1 }));
      let bi = 0;
      if (!fronts) for (let x = -46; x <= 46; bi++) {
        const w = 5.4 + rand() * 2.6;
        const h = 9 + rand() * 10;
        if (!model || x > 4.25 || x + w < -4.25) building(x + w / 2, w - 0.15, h, -17, -1, { roofSign: bi % 3 === 1 });
        else if (x < -4.25) building((x - 4.25) / 2, -4.25 - x - 0.15, h, -17, -1, {});
        else if (x + w > 4.25) building((x + w + 4.25) / 2, x + w - 4.25 - 0.15, h, -17, -1, {});
        x += w;
      }
      // 通りの南。x = -7.4 はお好み焼き、14 はたこ焼きの店（下で店先を作る）、-24 は劇場
      if (fronts) fronts.s.forEach(([x, w, h], i) => building(x, w, h, 8.6, 1, underMoonSign(x, w)
        ? { noBody: true, noUpper: true } : { noBody: true, roofSign: i % 3 === 0 && w > 4 }));
      else [[-44.5, 6.4], [-37.5, 7], [-32.9, 2.2], [-14, 6], [7.3, 6.6], [21, 6.4], [27.6, 6.4], [34.2, 6.4], [41, 6.8]].forEach(([x, w], i) =>
        building(x, w - 0.15, 8 + rand() * 9, 8.6, 1, { roofSign: i % 3 === 0 && w > 4 }));
      building(-7.4, 6.3, 12, 10.2, 1, { shop: true, noBoard: true, noUpper: !!moonSign });
      building(14, 6.6, 11, 10.2, 1, { shop: true, noBoard: true });

      // ---------- 食べ物の店（たこ焼き・お好み焼き）：店の中が見える店先 ----------
      const balls = [];
      /** x：店の中心。店先の台は z = 8.05〜8.75、店員は台の後ろ（z = 9.3） */
      function foodShop(x, cloth, kind) {
        const f = face(x, 0, 8.4, Math.PI);
        f.pic(CELL.inside(kind === 'takoyaki' ? 0 : 3), 6, 2.7, 0, 1.35, -1.68);                                       // 明るい奥の壁
        [-3.1, 3.1].forEach((k) => f.solid(0x5a3c2a, 0.3, 3.2, 1.8, k, 1.6, -0.9));           // 左右の柱と壁
        f.solid(0x5a3c2a, 6.5, 0.4, 2.0, 0, 3.1, -0.8);                                      // はり（店の上の看板を受ける）
        f.solid(0x7a5236, 5.4, 0.92, 0.66, 0, 0.46, 0);                                      // 台
        f.glow(cloth, 5.42, 0.5, 0, 0.5, 0.355);                                         // 台の前の布
        f.solid(0x26262a, 2.6, 0.1, 0.6, 0, 0.97, 0);                                        // 鉄板
        for (let i = 0; i < 5; i++) f.flat(cloth, 1.02, 0.62, -2.3 + i * 1.15, 2.6, 0.225); // のれん
        // 棚：皿・ソースの入れ物（色だけ。商品名・マークなし）
        f.solid(0x7a5236, 5, 0.06, 0.3, 0, 1.75, -1.5);
        for (let i = 0; i < 8; i++) f.solid([0x5a2d16, 0xf2e3b6, 0x3f7d4f, 0xc8372d][i % 4], 0.18, 0.36, 0.18, -2.1 + i * 0.6, 1.96, -1.5);
        if (kind === 'takoyaki') {
          for (let i = 0; i < 18; i++) balls.push([x - 1.05 + (i % 9) * 0.26, 1.06, 8.24 + Math.floor(i / 9) * 0.28, 0.1]);
        } else {
          [-0.75, 0, 0.75].forEach((dx) => { // 鉄板のお好み焼き（平たい円の代わりに 8 角に重ねた箱）
            [0, Math.PI / 4].forEach((r) => bx(0xb9772f, 0.4, 0.07, 0.4, x + dx, 1.05, 8.4, r));
            bx(0x5a2d16, 0.3, 0.03, 0.3, x + dx, 1.1, 8.4, 0.4);
            bx(0xfff3d6, 0.26, 0.02, 0.04, x + dx, 1.125, 8.4, 0.3);
          });
        }
        // 持ち帰りの皿（舟）。見本を台の右に
        [1.75, 2.25].forEach((dx) => {
          f.solid(0xd9b27a, 0.4, 0.06, 0.24, dx, 0.96, 0.05);
          [-0.1, 0.1].forEach((e) => balls.push([x - dx + e, 1.04, 8.35, 0.075]));
        });
        for (let i = 0; i < 6; i++) lamp(i % 2 ? 0xfff1d8 : 0xff5a3c, x - 2.75 + i * 1.1, 3.02, 7.9, 0.8);
        const roofSign = face(x, 5.9, 10.2, Math.PI);                                        // 二階の壁の大きな絵
        roofSign.flat(0x33303a, 4.6, 2.5, 0, 0, 0.17);
        roofSign.glow(0xfff1d0, 4.3, 2.2, 0, 0, 0.21);
        PICS[kind](roofSign, 2.3, 0.24);
      }
      foodShop(14, 0xc8372d, 'takoyaki');
      foodShop(-7.4, 0x2f5d8a, 'okonomiyaki');

      // ---------- 劇場（架空の外観）：やぐら・絵の看板・提灯の列・のぼり ----------
      block(0xc9b89e, 12, 11, 10, -24, 5.5, 13.6);
      K.roofs([[13.6, 11.6, 2.6, -24, 11, 13.6]], mat(0x34323a));
      panel(CELL.inside(2), 4.6, 2.9, -24, 1.5, 8.53, Math.PI);
      [-2.4, 0, 2.4].forEach((dx) => bx(0x5b2a22, 0.28, 3.2, 0.28, -24 + dx, 1.6, 8.4));
      bx(0x5b2a22, 12.6, 0.36, 1.6, -24, 4.3, 7.9);
      [-28.3, -19.7].forEach((px) => { // 絵の看板（山と日の抽象的な絵。実在の芝居の絵ではない）
        const f = face(px, 2.3, 8.5, Math.PI);
        f.solid(0x5b2a22, 2.6, 2.6, 0.1, 0, 0, 0.02);
        f.pic(CELL.big(px < -24 ? 1 : 3), 2.3, 2.3, 0, 0, 0.105);
      });
      for (let i = 0; i < 11; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -30 + i * 1.2, 3.78, 7.5, 0.9);
      // やぐら（芝居の小屋の上の囲い。布に丸の模様だけ）
      bx(0x5b2a22, 4.2, 0.2, 1.8, -24, 6.6, 8.3);
      bx(0x3b3f6b, 4.2, 1.3, 1.7, -24, 7.4, 8.3);
      [-1.2, 0, 1.2].forEach((dx) => discs.push([0.75, 0.75, 1, -24 + dx, 7.4, 7.42, Math.PI, 0xfff1d0]));
      [-2.05, 2.05].forEach((dx) => bx(0x7a5236, 0.12, 2.2, 0.12, -24 + dx, 7.6, 7.45));
      for (let i = 0; i < 6; i++) { // のぼり
        const x = i < 3 ? -31.6 + i * 0.75 : -17.9 + (i - 3) * 0.75;
        bx(0x4a3226, 0.05, 3.4, 0.05, x - 0.3, 1.7, 8.2);
        bx([0xc8372d, 0x2f5d8a, 0xd9a53a][i % 3], 0.55, 2.5, 0.04, x, 2.05, 8.2);
        bx(0xfff1d0, 0.4, 0.3, 0.06, x, 2.6, 8.2);
      }

      // ---------- 商店街：両側の店先・入口の門・頭の上の提灯 ----------
      [-1, 1].forEach((k) => {
        const wall = k < 0 ? -4.25 : 4.05;
        if (k < 0) block(0x857b77, 5, 9.6, 10.5, wall - 2.55, 4.8, 15.55);                     // 店の建物（西はお好み焼きの店の奥から）
        else block(0x857b77, 5, 9.6, 12, wall + 2.55, 4.8, 14.8);
        (k < 0 ? [12.1, 15.5, 18.9] : [10.6, 14.2, 17.8]).forEach((z, i) => {
          const f = face(wall, 0, z, -k * Math.PI / 2);
          const n = i + (k > 0 ? 3 : 0);
          f.pic(CELL.inside(n + 1), 2.8, 2.2, 0, 1.2, 0.06);              // 明るい店の中
          if (!model) { f.solid(0x7a5236, 2.4, 0.8, 0.4, 0, 0.4, 0.28); for (let g = 0; g < 4; g++) f.solid([0xe9c46a, 0xd1495b, 0x8cb369, 0xf4e3c1][(g + n) % 4], 0.4, 0.2, 0.28, -0.84 + g * 0.56, 0.9, 0.28); }
          const cloth = [0xa8322a, 0x2f4f7f, 0x3a6b4a][n % 3];
          if (!model) f.solid(cloth, 3.2, 0.12, 0.7, 0, 2.62, 0.34);   // モデルがあるときは、店先の台（stalls）のひさし・のれん
          if (!model) for (let g = 0; g < 4; g++) f.flat(cloth, 0.62, 0.5, -1.02 + g * 0.68, 2.24, 0.32);
          f.flat(0x33303a, 3.1, 1.15, 0, 3.45, 0.11);                                   // 看板
          f.pic(CELL.board(n), 2.94, 1.0, 0, 3.45, 0.145);
          f.lightBox(NEON[n % NEON.length], 0.14, 1.9, 0.7, 1.5, 5.2, 0.5);                        // 小さな縦の看板
          [-1, 1].forEach((s) => f.pic(CELL.tall((n + 4 + s) % 8), 0.64, 1.82, 1.5 + s * 0.085, 5.2, 0.5, s * Math.PI / 2));
          f.flat(0x2e3442, 2.4, 1.0, -0.3, 6.6, 0.06);
          f.glow(0xffd98f, 0.9, 0.85, -0.7, 6.6, 0.095);
        });
      });
      // 門：柱と横の板。川の波の模様（オリジナル。商店街の名前・マークは入れない）
      [-3.85, 3.85].forEach((x) => bx(0xa8322a, 0.3, 5.2, 0.3, x, 2.6, 8.75));
      bx(0xa8322a, 8.2, 1.0, 0.3, 0, 5.1, 8.75);
      [8.95, 8.55].forEach((z) => {
        gl(0xfff1d0, 7.4, 0.7, 0.06, 0, 5.1, z);
        for (let i = 0; i < 9; i++) gl(i % 2 ? 0x47b5e6 : 0x2f7fa6, 0.6, 0.16, 0.1, -3 + i * 0.75, 4.98 + (i % 2) * 0.2, z);
      });
      [11.4, 15, 18.6].forEach((z) => { // 頭の上に渡した提灯
        bx(0x33303a, 8.2, 0.03, 0.03, 0, 4.7, z);
        for (let i = 0; i < 5; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -2.8 + i * 1.4, 4.4, z, 0.9);
      });
      // 商店街の南の端（出発点の後ろ）：突き当たりの店（モデルがあるときは、商店街がモデルの屋根の下で南へ続く）
      if (!model) building(0, 13, 9, 22.5, 1);

      // ---------- 川に映る看板の色（水面に置いた細い帯。光の計算なし） ----------
      const REF = [0x8a4a58, 0x8a7a48, 0x3f7f9c, 0x8a5a80, 0x4a8a74];
      if (!model || low) for (let i = 0; i < (low ? 20 : 48); i++) {   // 第 9 期：映り込みが描けるときは要らない
        const north = i % 2 === 0;
        const wide = 1.6 + rand() * 3;
        const x = -42 + i * (low ? 4.2 : 1.75) + rand();
        floors.push([wide, 0.16 + rand() * 0.22, x, -0.87, north ? -12.6 + rand() * 3.6 : -3.4 - rand() * 3.6, REF[i % REF.length]]);
      }

      // 第 10 期：商店街の店先。壁から 0.8 m あけて台を出し、そのあいだに店の人が立つ（前は台が壁についていて、人が台に埋まっていた）
      if (model) stalls(model).forEach((q, n) => {
        const f = face(q.x, 0, q.z, q.ry), w = q.w, hw = w / 2;
        const cloth = [0xa8322a, 0x2f4f7f, 0x3a6b4a, 0x8a5a24, 0x5a3a6a][n % 5], wood = [0x7a5236, 0x8a6644, 0x5f4330][n % 3];
        f.solid(wood, w - 0.1, 0.8, 0.06, 0, 0.4, 1.2);                                    // 台の前板・天板・脚もと
        f.solid(0xc9a274, w, 0.05, 0.5, 0, 0.825, 1.0);
        f.flat(cloth, w - 0.3, 0.34, 0, 0.6, 1.236);
        [-hw, hw].forEach((k) => f.solid(0x4a3628, 0.09, 2.62, 0.09, k, 1.31, 1.2));       // 柱と、ひさし・のれん
        f.solid(cloth, w + 0.24, 0.08, 1.36, 0, 2.64, 0.64);
        for (let g = 0; g < 5; g++) f.flat(cloth, w / 5 - 0.05, 0.3, -hw + w * (g + 0.5) / 5, 2.45, 1.28);
        f.lightBox(0xfff1cf, w * 0.6, 0.05, 0.1, 0, 2.55, 0.7);                            // 台を照らす明かり
        if (q.work === 'cook') {                                                            // 焼き台：鉄板・串や丸い焼き物・入れ物
          f.solid(0x2a2a2e, w * 0.5, 0.1, 0.4, 0, 0.9, 1.0);
          for (let g = 0; g < 12; g++) balls.push([...((p) => [p[0], 0.98, p[1]])(at2(q, -w * 0.19 + (g % 6) * w * 0.076, 0.92 + Math.floor(g / 6) * 0.17)), 0.055]);
          [0.36, 0.43].forEach((k, e) => f.solid(e ? 0xc8372d : 0xf2e3b6, 0.09, 0.22, 0.09, k * w, 0.96, 0.95));
          f.solid(0xd9b27a, 0.34, 0.05, 0.22, -w * 0.38, 0.875, 1.05);
        } else {                                                                            // 品物：かごと箱を、手前へ低く 2 列
          const C5 = [0xe9c46a, 0xd1495b, 0x8cb369, 0xf4e3c1, 0xd98aa0, 0x6a8caf];
          const m = Math.max(4, Math.round(w / 0.52));
          for (let g = 0; g < m; g++) {
            const dx = -hw + w * (g + 0.5) / m, c1 = C5[(g + n) % 6];
            f.solid(0xb98a55, w / m - 0.06, 0.07, 0.42, dx, 0.885, 1.0);
            if (!low) [-0.1, 0.1].forEach((e) => [0.9, 1.08].forEach((d, r2) => f.solid(c1, 0.13, r2 ? 0.1 : 0.16, 0.13, dx + e * (w / m / 0.52), r2 ? 0.96 : 0.99, d)));
            if (!low) [-0.1, 0.1].forEach((e) => f.flat(0xfff6e0, 0.1, 0.045, dx + e * (w / m / 0.52), 0.96, 1.147));   // 箱の帯（文字なし）
            else f.solid(c1, w / m - 0.14, 0.13, 0.32, dx, 0.97, 1.0);
          }
          f.solid(0xfff6e0, 0.2, 0.14, 0.02, hw - 0.28, 1.1, 1.18);                         // 値札の板（文字なし）
        }
      });

      // 第 9 期：モデル（Blender）が枠だけ作った店の中・大きな看板に、絵をはる
      if (model) {
        (model.shops || []).forEach(([x, z, ry, w], i) => {
          const f = face(x, 0, z, ry);
          f.pic(CELL.inside(i * 5 + 2), w * 0.78, 2.3, 0, 1.25, 0.07);
          if (!low) [-0.39, 0, 0.39].forEach((k) => f.flat(0x3a261c, 0.08, 2.3, k * w, 1.25, 0.1));
          f.pic(CELL.board((i * 3) % 8), w * 0.8, 1.1, 0, 3.6, 0.17);
        });
        (model.boards || []).forEach(([x, y, z, w, h, ry], i) => {
          const f = face(x, y + h / 2, z, ry), wide = w / h > 1.7;
          if (h > w * 1.35) { const a = Math.min(w, h * 0.62); f.pic(CELL.big(i * 5), w, a, 0, h / 2 - a / 2, 0); f.pic(CELL.wide(i), w, h - a - 0.12, 0, -h / 2 + (h - a - 0.12) / 2, 0); }
          else f.pic(wide ? CELL.wide(i) : CELL.big(i * 5), w, h, 0, 0, 0);
        });
      }

      // ---------- 街灯・店先の提灯の柱 ----------
      for (let x = -32; x <= 32; x += 8) {
        if (Math.abs(x) < 4) continue;
        bx(0x2b2b30, 0.12, 3, 0.12, x, 1.5, 0.9);
        gl(0xfff0c8, 0.42, 0.42, 0.42, x, 3.1, 0.9);
      }
      [-11, 9.9].forEach((x) => {
        bx(0x4a3226, 0.14, 2.6, 0.14, x, 1.3, 7.8);
        lamp(0xff5a3c, x, 2.1, 7.5, 1.1);
      });

      // ---------- 案内板（柱つき）と店の上の板：文字の場所をあけ、絵だけを付ける ----------
      const arrows = [];
      FIELD.signs.forEach((s) => {
        const k = s.s || 1;
        const y = s.y || 1.75;
        const f = face(s.x, y, s.z, s.ry);
        if (s.post !== false) f.solid(0x6b4a32, 0.1, 1.5, 0.1, 0, 0.75 - y, 0);
        f.solid(0x6b4a32, 1.3 * k, 0.62 * k, 0.08, 0, 0, 0);
        f.glow(0xfff6e6, 1.16 * k, 0.5 * k, 0, 0, 0.05);
        // 文字用に左の 0.8m × 0.4m をあける（Codex2 の ctx.sign 待ち）。絵・矢印は右
        if (s.pic) PICS[s.pic](face(s.x + Math.cos(s.ry) * 0.36 * k, y, s.z - Math.sin(s.ry) * 0.36 * k, s.ry), 0.4 * k, 0.07);
        if (s.arrow) arrows.push(s);
      });
      const arrowMesh = inst(new T.ConeGeometry(0.16, 0.34, 3), M.vermilion, arrows.length);
      const local = new T.Matrix4();
      const world = new T.Matrix4();
      arrows.forEach((s, i) => {
        const rz = s.arrow === 'left' ? Math.PI / 2 : s.arrow === 'right' ? -Math.PI / 2 : 0;
        world.makeRotationY(s.ry).setPosition(s.x, 0, s.z);
        local.makeRotationZ(rz).setPosition(0.38, s.y || 1.75, 0.07);
        arrowMesh.setMatrixAt(i, local.premultiply(world));
      });

      // ---------- 人：脚・体・頭・髪の 4 回の描画。写真を撮る観光客はカメラを持つ ----------
      const extra = (p) => p.role === 'visitor' || p.role === 'vendor';
      const people = FIELD.people.filter((p, i) => !low || !extra(p) || i % 2 === 0);
      // 共通の K.person と同じ形を部位ごとにまとめる。
      const tint = new T.Color();
      function personPart(geometry, y, color, clothing) {
        const mesh = inst(geometry, mat(color), people.length);
        people.forEach((p, i) => {
          put(mesh, i, p.x, y, p.z, p.ry);
          if (clothing) mesh.setColorAt(i, tint.setHex(p[clothing]));
        });
      }
      if (!placed.length) {   // モデルを読めなかったときだけ、簡単な形で描く
        personPart(new T.CylinderGeometry(0.26, 0.3, 0.9, 8), 0.45, 0xffffff, 'bottom');
        personPart(new T.CylinderGeometry(0.22, 0.27, 0.7, 8), 1.25, 0xffffff, 'top');
        personPart(new T.SphereGeometry(0.17, 10, 8), 1.78, 0xe8c9a4);
        personPart(new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1.8, 0x2e2622);
        const cam = FIELD.people.find((p) => p.role === 'tourist');
        bx(0x2b2b2b, 0.3, 0.2, 0.15, cam.x + Math.sin(cam.ry) * 0.3, 1.4, cam.z + Math.cos(cam.ry) * 0.3, cam.ry);
      }

      // ---------- まとめて描く（地域ごとに 1 つの形に結合） ----------
      // 地域：商店街・西・中央・東・長い物（柵など）・地面。画面の外と霧の先の地域は描かれない。
      // 形に入れる順は、手前の細かい物 → 薄い面（表側から）→ 壁。地面は最後（見えない所を塗らない）
      const parts = [0, 1, 2, 3, 4, 5].map(() => ({ pos: [], col: [], idx: [] }));
      const zone = (x, z, size) => (size > 20 ? 4 : z > 8.8 && Math.abs(x) < 7 ? 0 : x < -11 ? 1 : x > 11 ? 3 : 2);
      const c = new T.Color();
      /** 面を 1 枚足す。pts は表から見て左回り */
      const poly = (k, pts, hex, bright) => {
        const g = parts[k];
        const n = g.pos.length / 3;
        c.setHex(hex).multiplyScalar(bright);
        pts.forEach((p) => { g.pos.push(p[0], p[1], p[2]); g.col.push(c.r, c.g, c.b); });
        for (let i = 2; i < pts.length; i++) g.idx.push(n, n + i - 1, n + i);
      };
      const EYE = 1.6; // 目の高さは一定なので、上に見えない上の面・下に見えない下の面は作らない
      const cube = ([w, h, d, x, y, z, ry, hex], self) => {
        const k = zone(x, z, Math.max(w, d));
        const [cs, sn] = [Math.cos(ry), Math.sin(ry)];
        const p = (dx, dy, dz) => [x + dx * w / 2 * cs + dz * d / 2 * sn, y + dy * h / 2, z - dx * w / 2 * sn + dz * d / 2 * cs];
        const b = (a) => (self ? 1 : shade(ry + a));
        poly(k, [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], hex, b(0));
        poly(k, [p(1, -1, 1), p(1, -1, -1), p(1, 1, -1), p(1, 1, 1)], hex, b(Math.PI / 2));
        poly(k, [p(1, -1, -1), p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1)], hex, b(Math.PI));
        poly(k, [p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1)], hex, b(-Math.PI / 2));
        if (y + h / 2 < EYE) poly(k, [p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1)], hex, self ? 1 : 0.8);
        if (y - h / 2 > EYE) poly(k, [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)], hex, self ? 1 : 0.16);
      };
      const plate = ([w, h, , x, y, z, ry, hex, bright], round) => {
        const [cs, sn] = [Math.cos(ry), Math.sin(ry)];
        const p = (dx, dy) => [x + dx * w * cs, y + dy * h, z - dx * w * sn];
        const pts = round ? Array.from({ length: 10 }, (_, i) => p(Math.cos(i * Math.PI / 5) / 2, Math.sin(i * Math.PI / 5) / 2))
          : [p(-0.5, -0.5), p(0.5, -0.5), p(0.5, 0.5), p(-0.5, 0.5)];
        poly(zone(x, z, w), pts, hex, bright || 1);
      };
      /** 提灯：ふくらんだ 10 角の筒（下ほど明るい）と上下の黒い輪 */
      const lantern = ([x, y, z, s, hex]) => {
        const N = low ? 6 : 10, t = 2 * Math.PI / N;
        const ring = (dy, r) => Array.from({ length: N }, (_, i) => [x + Math.sin(i * t) * r * s, y + dy * s, z + Math.cos(i * t) * r * s]);
        const k = zone(x, z, 0);
        const rows = [[ring(-0.31, 0.15), ring(-0.27, 0.15), 0x1c1614, 1], [ring(-0.27, 0.17), ring(-0.1, 0.245), hex, 1], [ring(-0.1, 0.245), ring(0.1, 0.245), hex, 0.92], [ring(0.1, 0.245), ring(0.27, 0.17), hex, 0.74], [ring(0.27, 0.15), ring(0.31, 0.15), 0x1c1614, 1]];
        rows.forEach(([a, b, col, br]) => { for (let i = 0; i < N; i++) { const j = (i + 1) % N; poly(k, [a[i], a[j], b[j], b[i]], col, br); } });
        poly(k, rows[1][0].slice().reverse(), hex, 0.8);
      };
      glow.forEach((b) => cube(b, true));
      lamps.forEach(lantern);
      lit.forEach((b) => cube(b, false));
      discs.reverse().forEach((b) => plate(b, true));
      quads.reverse().forEach((b) => plate(b));
      walls.forEach((b) => plate(b));
      floors.reverse().forEach(([w, d, x, y, z, hex]) =>
        poly(5, [[x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2]], hex, 0.8));

      // 素材は共通エンジンの ctx.basic から受け取り（破棄も共通の経路）、この地図の中だけで頂点の色を使う設定にする
      const painted = basic(0xfffffd);
      painted.vertexColors = true;
      parts.forEach((g, k) => {
        if (!g.idx.length) return;
        const geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.Float32BufferAttribute(g.pos, 3));
        geo.setAttribute('color', new T.Float32BufferAttribute(g.col, 3));
        geo.setIndex(g.idx);
        const m = new T.Mesh(geo, painted);
        m.renderOrder = k === 5 ? 6 : 2;
        add(m);
      });
      // 絵の板：全部を 1 つの形にして 1 回で描く。自分で光る面なので、空の明るさを掛けない（noSky）
      const atlas = new T.CanvasTexture(signAtlas(low ? 1024 : 2048, rng));
      atlas.colorSpace = T.SRGBColorSpace;
      atlas.anisotropy = low ? 1 : 8;
      const lightMat = new T.MeshBasicMaterial({ map: atlas, vertexColors: true });
      lightMat.userData.noSky = true;
      if (ctx.own) { ctx.own(atlas); ctx.own(lightMat); }
      const pg = { pos: [], uv: [], col: [], idx: [] };
      panels.forEach(([[cx, cy, cw, ch], w, h, x, y, z, ry, k], i) => {
        const cs = Math.cos(ry), sn = Math.sin(ry), e = 0.03;
        [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].forEach(([a, b]) => {
          pg.pos.push(x + a * w * cs, y + b * h, z - a * w * sn);
          pg.uv.push((a < 0 ? cx + e : cx + cw - e) / 16, 1 - (b < 0 ? cy + ch - e : cy + e) / 16);
          pg.col.push(k, k, k);
        });
        pg.idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
      });
      const pgeo = new T.BufferGeometry();
      pgeo.setAttribute('position', new T.Float32BufferAttribute(pg.pos, 3));
      pgeo.setAttribute('uv', new T.Float32BufferAttribute(pg.uv, 2));
      pgeo.setAttribute('color', new T.Float32BufferAttribute(pg.col, 3));
      pgeo.setIndex(pg.idx);
      const pmesh = new T.Mesh(pgeo, lightMat);
      pmesh.name = 'dotonbori:panels';
      pmesh.renderOrder = 2;
      add(pmesh);
      if (moonSign) {                                          // 川の南の岸の大きな看板。下の Blender の形（枠・電球）の前に絵をはる
        const [x0, x1, y0, mh, mz] = moonSign, art = new T.CanvasTexture(signArt(low));
        art.colorSpace = T.SRGBColorSpace;
        art.anisotropy = low ? 1 : 8;
        const artMat = new T.MeshBasicMaterial({ map: art });
        artMat.userData.noSky = true;
        if (ctx.own) { ctx.own(art); ctx.own(artMat); }
        const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, mh), artMat);
        m.position.set((x0 + x1) / 2, y0 + mh / 2, mz - 0.27);
        m.rotation.y = Math.PI;
        m.renderOrder = 2;
        add(m);
      }
      const ballMesh = inst(new T.SphereGeometry(1, 6, 4), mat(0xc98a3c), balls.length);
      balls.forEach(([x, y, z, r], i) => put(ballMesh, i, x, y, z, 0, r));
    }

    /**
     * 地図：出発点・歩ける場所・地点は現行の道頓堀と同じ（スタンプ・近道・案内の動きを変えない）。
     * 変えるのは通れない場所（人・案内板）、空の色（夕方）だけ。遠景は付けない（共通の検査で富士山だけの機能）。
     * points の view は到着したときの視点の案（Codex2 の R3 待ち。今のエンジンは読まない）：
     * yaw の向きで地点を見て、back（m）だけ手前に立つ
     */
    const WALK_BASE = [
      { rect: [-3.5, 7, 3.5, 20] },          // 戎橋へ向かう商店街
      { rect: [-34, 2, 34, 8] },             // 川に沿った通り（劇場・たこ焼きの店）
      { rect: [-2.6, -16.5, 2.6, 2.5] },     // 戎橋（左右は欄干）
      { rect: [-34, -2.6, 34, -0.2] },       // 川沿いの遊歩道（南の岸）
      { rect: [-12.5, -0.6, -10.5, 2.4] },   // 遊歩道へ下りる所（西）
      { rect: [10.5, -0.6, 12.5, 2.4] },     // 遊歩道へ下りる所（東）
      { rect: [-20, -16.5, 20, -13.4] }      // 北の岸の遊歩道
    ];
    // モデル（Blender）があるときの歩ける場所：戎橋筋を南へ、川に沿った通りを東西へのばし、北の心斎橋筋に入れる。
    // 橋・川・遊歩道・植え込み・列の数字は WALK_BASE のまま（tests/tour-check.js が確かめる）。tools/blender/fields/dotonbori.py と同じ
    const WALK_MODEL = [
      { rect: [-3.5, 7, 3.5, 47] }, { rect: [-56, 2, 56, 8] }, ...WALK_BASE.slice(2),
      { rect: [-3.5, -50, 3.5, -16] }       // 心斎橋筋（屋根のある商店街）
    ];
    const hasModel = () => !!(window.IJC.FieldModels && window.IJC.FieldModels.dotonbori);
    const layout = {
      get spawn() { return hasModel() ? { x: 0, z: 36, yaw: 0 } : { x: 0, z: 16, yaw: 0 }; },
      get fogFar() { return hasModel() ? 130 : 80; },
      fogNear: 62,                           // 第 9 期：夜の街をくっきり（近くは霧なし、遠くだけ夜空になじむ）
      sky: 0x6d7099,
      map: { roads: [{ rect: [-60, 49, 60, 57.5] }] },   // 第 5 期：地図（Space）に描く車道
      get walk() { return hasModel() ? WALK_MODEL : WALK_BASE; },
      get solid() {
        if (!hasModel()) return solid;
        if (!solidModel) solidModel = solid.concat(stalls(window.IJC.FieldModels.dotonbori).map((q) => {   // 第 10 期：商店街の店先の台
          const s = Math.sign(q.x), a = Math.abs(q.x);
          return { rect: [s < 0 ? -a : a - 1.3, q.z - q.w / 2 - 0.1, s < 0 ? 1.3 - a : a, q.z + q.w / 2 + 0.1] };
        }));
        return solidModel;
      },
      preload: () => (window.IJC.FieldModel ? Promise.all([window.IJC.FieldModel.load('dotonbori'), window.IJC.FieldModel.load('traffic')]).then((r) => r[0]) : Promise.resolve(null)),
      points: {
        ebisubashi: { x: 0, z: -8, view: { yaw: Math.PI / 2, back: 1.6, pitch: -0.05 } },
        riverwalk: { x: -17, z: -1.4, view: { yaw: -Math.PI / 2, back: 2, pitch: -0.05 } },
        theater: { x: -24, z: 5.6, view: { yaw: Math.PI, back: 3, pitch: 0.12 } },
        'takoyaki-shop': { x: 14, z: 5.6, view: { yaw: Math.PI, back: 2.2, pitch: 0 } }
      },
      field: FIELD,
      build
    };
    return layout;
  }

  window.IJC.Tourism3D.registerLayout('dotonbori', defineDotonbori);
})();
