/**
 * 聖地巡礼：豊郷小学校旧校舎群（滋賀県犬上郡豊郷町）の 3D ステージ。担当：Claude 2
 * - 地図（歩ける所・高さ・階）は toyosato-school.layout.js、造形は toyosato-school.model.js（どちらも Blender のスクリプト
 *   tools/blender/fields/toyosato_school.py が書き出す）。
 * - 校舎の中は 1〜3 階を歩ける（中央の階段で上り下りする）。見学できない部屋は扉を閉めた形。校庭・芝生・裏の運動場も歩ける。
 */
(function () {
  'use strict';
  const K = window.IJC && window.IJC.SeichiKit;
  if (!K) return;
  // ---------- 3 階の部室の水そう（ガラス・水・泳ぐかめ）。台・わく・水草はモデル（toyosato_school.py の TANK と同じ位置） ----------
  const CU = 0.5721, SU = 0.8202, TANK = [6.2, -0.5];
  const at = (u, v) => [CU * u - SU * v, -SU * u - CU * v];
  let tank = null;
  function makeTank(T, ctx, api) {
    const F = window.IJC.FieldModel, m = api.model();
    if (!F || !m || !m.meshes.turtle) return null;
    const p = at(TANK[0], TANK[1]), f = at(5.2, -1.8);
    const g = new T.Group();
    g.position.set(p[0], api.height(f[0], f[1], 3) + 0.74, p[1]);
    g.rotation.y = Math.atan2(SU, CU);
    const clear = (color, opacity) => {
      const mat = new T.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false });
      mat.userData.noSky = true;
      return mat;
    };
    const water = new T.Mesh(new T.BoxGeometry(0.88, 0.32, 0.36), clear(0x7cc4d6, 0.26));
    water.position.y = 0.2;
    water.renderOrder = 6;
    const top = new T.Mesh(new T.PlaneGeometry(0.88, 0.36), clear(0xe4f7fb, 0.35));
    top.rotation.x = -Math.PI / 2;
    top.position.y = 0.362;
    top.renderOrder = 7;
    const glass = new T.Mesh(new T.BoxGeometry(0.91, 0.43, 0.39), clear(0xdff1f5, 0.1));
    glass.position.y = 0.22;
    glass.renderOrder = 8;
    const paint = ctx.basic(0xfffffd);
    paint.vertexColors = true;
    const turtle = new T.Mesh(F.geometry(T, m, 'turtle'), paint);
    turtle.scale.setScalar(0.85);
    g.add(water, top, glass, turtle);
    ctx.add(g);
    let t = 0;
    const still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const pos = (k) => [Math.sin(k * 0.42) * 0.27, 0.2 + Math.sin(k * 0.67) * 0.06, Math.sin(k * 0.84) * 0.07 - 0.02];
    const place = () => {
      const a = pos(t), b = pos(t + 0.05);
      turtle.position.set(a[0], a[1], a[2]);
      turtle.rotation.set(Math.sin(t * 2.2) * 0.06, Math.atan2(b[0] - a[0], b[2] - a[2]), Math.sin(t * 2.9) * 0.12);
    };
    place();
    return {
      update(dt, S) {
        g.visible = S.level === 3;       // ほかの階・外からは見えない
        if (!g.visible || still) return;
        t += dt;
        place();
      },
      state: () => ({ x: g.position.x, y: g.position.y, z: g.position.z, t, visible: g.visible })
    };
  }

  // ---------- 家具・楽器（モデルの 'd:f階:'）：いる階の物だけ描く。外からは窓の近くの 1・2 階だけ ----------
  let rooms = null;
  function findRooms(T, scene, api) {
    const F = window.IJC.FieldModel, m = api.model(), byGeo = new Map(), out = [];
    if (!F || !m) return out;
    Object.keys(m.meshes).forEach((n) => { const k = /^d:f(\d):/.exec(n); if (k) byGeo.set(F.geometry(T, m, n), +k[1]); });
    scene.traverse((o) => { if (o.geometry && byGeo.has(o.geometry)) out.push({ o, level: byGeo.get(o.geometry), c: o.geometry.boundingSphere }); });
    return out;
  }
  function showRooms(S, pos, api) {
    const inside = api.L.zones.some((z) => api.inShape(z, pos.x, pos.z));
    for (const r of rooms) {
      const near = Math.hypot(r.c.center.x - pos.x, r.c.center.z - pos.z) < 14 + r.c.radius;
      r.o.layers.mask = (inside ? r.level === S.level : r.level < 3 && near) ? 1 : 0;
    }
  }

  // ---------- 生徒と教員の服（一般的な制服の例。実在・作品の学校の制服ではない） ----------
  // 共通の人物（約 1.72 m、正面 +z）に足す形。骨：0 腰・1 腹・2 胸・4 頭・7/12 もも・8/13 すね
  const lin = (hex) => [16, 8, 0].map((k) => { const c = ((hex >> k) & 255) / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
  function part(slot) {
    const p = { pos: [], index: [], skin: [], col: [], slot: slot || null };
    /** 頂点（x, y, z）、骨（[骨, 骨, 重さ, 重さ]）、色 */
    p.v = (x, y, z, b, c) => { p.pos.push(x, y, z); p.skin.push(...b); p.col.push(...c); return p.pos.length / 3 - 1; };
    p.quad = (pts, b, c) => { const i = pts.map((q) => p.v(q[0], q[1], q[2], typeof b === 'function' ? b(q) : b, c)); p.index.push(i[0], i[1], i[2], i[0], i[2], i[3]); };
    return p;
  }
  /** 輪を重ねた筒：rows = [[y, rx, rz, cz]]（上から下）。a0〜a1 は角度（0 が正面 +z、右回り）。色は col(行, 列) */
  function tube(p, rows, n, bone, col, a0, a1, cx) {
    const from = a0 == null ? 0 : a0, to = a1 == null ? Math.PI * 2 : a1;
    const at = (r, k) => {
      const a = from + (to - from) * k / n, w = rows[r], g = w[4] ? 1 + w[4] * (k % 2 ? -1 : 1) : 1;
      return [(cx || 0) + Math.sin(a) * w[1] * g, w[0], (w[3] || 0) + Math.cos(a) * w[2] * g];
    };
    for (let r = 0; r + 1 < rows.length; r++) for (let k = 0; k < n; k++) p.quad([at(r, k), at(r + 1, k), at(r + 1, k + 1), at(r, k + 1)], (q) => bone(q, r), col(r, k));
  }
  const WHITE = [1, 1, 1], B = (b) => [b, 0, 1, 0];
  function uniform() {
    const parts = {};
    const torso = (q) => (q[1] < 1.0 ? B(0) : q[1] < 1.2 ? B(1) : B(2));
    // 上着：胴を少し外側からおおい、すそを腰の下まで伸ばす（色は人ごとの上着の色）
    let p = parts.jacket = part('top');
    tube(p, [[1.3, 0.172, 0.121], [1.2, 0.172, 0.121], [1.05, 0.165, 0.116], [0.96, 0.186, 0.136], [0.86, 0.196, 0.148]], 14, torso, (r, k) => (r === 3 && k % 7 === 0 ? [0.86, 0.86, 0.86] : WHITE));
    p.lo = part('top');
    tube(p.lo, [[1.3, 0.175, 0.124], [1.02, 0.17, 0.12], [0.86, 0.196, 0.148]], 8, torso, () => WHITE);
    // 白いシャツの胸元（V 字）・えり・ボタン
    p = parts.shirt = part(null);
    const white = lin(0xf6f5f0), navy = lin(0x1b2536), gold = lin(0xc9a54a);
    p.quad([[-0.052, 1.455, 0.062], [0, 1.2, 0.129], [0.052, 1.455, 0.062], [0, 1.462, 0.07]], B(2), white);
    p.quad([[-0.066, 1.4, 0.112], [-0.05, 1.33, 0.122], [0, 1.2, 0.131], [0, 1.4, 0.118]], B(2), white);
    p.quad([[0, 1.4, 0.118], [0, 1.2, 0.131], [0.05, 1.33, 0.122], [0.066, 1.4, 0.112]], B(2), white);
    for (const s of [-1, 1]) {
      const lapel = [[s * 0.062, 1.45, 0.085], [s * 0.098, 1.37, 0.112], [s * 0.012, 1.185, 0.136], [s * 0.034, 1.3, 0.131]];
      p.quad(s < 0 ? lapel : lapel.slice().reverse(), B(2), navy);
      const collar = [[s * 0.012, 1.468, 0.075], [s * 0.07, 1.475, 0.045], [s * 0.066, 1.43, 0.094], [s * 0.03, 1.412, 0.116]];
      p.quad(s > 0 ? collar.slice().reverse() : collar, B(2), white);
    }
    for (const y of [1.14, 1.04]) p.quad([[-0.012, y + 0.012, 0.133], [-0.012, y - 0.012, 0.133], [0.012, y - 0.012, 0.133], [0.012, y + 0.012, 0.133]], B(1), gold);
    // ひだのあるスカート（ひざの上まで）。歩くとももについて動く
    p = parts.skirt = part(null);
    const sk = [lin(0x4a5468), lin(0x39425a)], line = lin(0x8b95a8);
    const legs = (q) => {
      const w = 0.62 * Math.max(0, Math.min(1, (0.9 - q[1]) / 0.34)) * Math.min(1, Math.abs(q[0]) / 0.09);
      return [0, q[0] > 0 ? 7 : 12, 1 - w, w];
    };
    tube(p, [[1.0, 0.158, 0.112, 0, 0], [0.88, 0.186, 0.144, 0, 0.012], [0.6, 0.226, 0.196, 0, 0.035], [0.575, 0.229, 0.199, 0, 0.035], [0.545, 0.232, 0.202, 0, 0.035]], 24, legs, (r, k) => (r === 3 ? line : sk[k % 2]));
    p.lo = part(null);                  // 遠くの人：面を減らした形
    tube(p.lo, [[1.0, 0.158, 0.112], [0.88, 0.186, 0.144], [0.545, 0.232, 0.202]], 10, legs, () => lin(0x424b61));
    // リボン・ネクタイ
    p = parts.ribbon = part(null);
    const red = lin(0x9c2b3a), red2 = lin(0x7d2230);
    for (const s of [-1, 1]) {
      const wing = [[0, 1.408, 0.128], [s * 0.062, 1.43, 0.12], [s * 0.066, 1.37, 0.122], [0, 1.388, 0.13]];
      p.quad(s < 0 ? wing : wing.slice().reverse(), B(2), red);
      const tail = [[0, 1.395, 0.128], [s * 0.022, 1.395, 0.127], [s * 0.036, 1.315, 0.133], [s * 0.01, 1.32, 0.134]];
      p.quad(s > 0 ? tail.slice().reverse() : tail, B(2), red2);
    }
    p.quad([[-0.012, 1.412, 0.134], [-0.012, 1.384, 0.136], [0.012, 1.384, 0.136], [0.012, 1.412, 0.134]], B(2), red2);
    p = parts.tie = part(null);
    p.quad([[-0.016, 1.425, 0.124], [-0.011, 1.395, 0.13], [0.011, 1.395, 0.13], [0.016, 1.425, 0.124]], B(2), red2);
    p.quad([[-0.011, 1.395, 0.13], [-0.022, 1.215, 0.137], [0.022, 1.215, 0.137], [0.011, 1.395, 0.13]], B(2), red);
    // 紺の長いくつ下
    p = parts.socks = part(null);
    for (const s of [1, -1]) tube(p, [[0.44, 0.065, 0.067, 0], [0.3, 0.061, 0.064, -0.004], [0.07, 0.054, 0.055, -0.01]], 9, () => B(s > 0 ? 8 : 13), () => lin(0x222a3c), 0, Math.PI * 2, s * 0.101);
    // 長い髪・後ろで結んだ髪
    p = parts.longHair = part('hair');
    tube(p, [[1.74, 0.127, 0.128, -0.012], [1.6, 0.134, 0.136, -0.02], [1.45, 0.128, 0.135, -0.03], [1.3, 0.1, 0.12, -0.05]], 10, () => B(4), (r, k) => (k % 2 ? [0.9, 0.9, 0.9] : WHITE), Math.PI * 0.42, Math.PI * 1.58);
    p = parts.ponytail = part('hair');
    tube(p, [[1.72, 0.012, 0.012, -0.13], [1.7, 0.04, 0.034, -0.165], [1.58, 0.048, 0.04, -0.195], [1.42, 0.03, 0.026, -0.185], [1.36, 0.004, 0.004, -0.175]], 7, () => B(4), (r, k) => (k % 2 ? [0.9, 0.9, 0.9] : WHITE));
    // 教員：ひざ丈のスカート・名札
    p = parts.suitSkirt = part('top');
    tube(p, [[1.0, 0.158, 0.112], [0.86, 0.182, 0.136], [0.66, 0.178, 0.138], [0.5, 0.166, 0.134]], 14, legs, () => [0.92, 0.92, 0.92]);
    p = parts.nameCard = part(null);
    const strap = lin(0x2f6f9f), card = lin(0xf4f3ec);
    for (const s of [-1, 1]) {
      const st = [[s * 0.07, 1.44, 0.1], [s * 0.078, 1.43, 0.1], [s * 0.006, 1.17, 0.14], [s * -0.002, 1.17, 0.14]];
      p.quad(s < 0 ? st : st.slice().reverse(), B(2), strap);
    }
    p.quad([[-0.034, 1.17, 0.141], [-0.034, 1.08, 0.141], [0.034, 1.08, 0.141], [0.034, 1.17, 0.141]], B(1), card);
    Object.values(parts).forEach((q) => [q, q.lo].forEach((w) => { if (w) { delete w.v; delete w.quad; } }));

    const pick = (list, r) => list[Math.floor(r() * list.length)];
    const HAIR = [0x17120f, 0x1f1815, 0x2a1f19, 0x33251c].map(lin), SKIN = [0xf5d9bd, 0xf1cfae, 0xe8bf98, 0xdcae86].map(lin), SUIT = [0x2b3140, 0x3d3f45, 0x54504a, 0x4a3f3c].map(lin);
    return {
      parts,
      /** だれか（who）を決めて着せる：生徒（男女同じくらい）と教員だけにする */
      dress(a, rand, spec) {
        const u = rand();
        const who = (spec && spec.who) || (u < 0.45 ? 'girl' : u < 0.9 ? 'boy' : u < 0.95 ? 'teacherF' : 'teacherM');
        const girl = who === 'girl', pupil = girl || who === 'boy', female = girl || who === 'teacherF';
        a.who = who;
        a.kind = 'plain';
        a.has = [0, 0, 0, pupil && !spec && rand() < 0.45 ? 1 : 0];
        a.prop = lin(rand() < 0.5 ? 0x26304a : 0x4a3a30);
        a.sleeve = 1;
        a.skin = pick(SKIN, rand);
        a.hair = pick(HAIR, rand);
        a.top = pupil ? lin(0x26314a) : pick(SUIT, rand);
        a.bottom = female ? a.skin.slice() : pupil ? lin(0x4b5160) : a.top.map((c) => c * 0.9);
        a.scale = girl ? 0.9 + rand() * 0.05 : who === 'boy' ? 0.94 + rand() * 0.07 : female ? 0.95 : 1.01;
        a.wear = ['jacket', 'shirt'].concat(girl ? ['skirt', 'ribbon', 'socks'] : who === 'boy' ? ['tie'] : female ? ['suitSkirt', 'nameCard'] : ['tie', 'nameCard']);
        if (female) { const h = rand(); if (h < 0.4) a.wear.push('longHair'); else if (h < 0.75) a.wear.push('ponytail'); }
        if (spec) {                     // 立っている人：近くに物があっても店員の動きにしない
          a.clerk = false;
          a.keep = true;
          a.cycle = spec.pose === 'talk' ? ['talk', 'idle', 'talk'] : spec.pose === 'photo' ? ['photo', 'idle'] : spec.pose === 'phone' ? ['phone', 'idle', 'phone'] : ['idle', 'talk', 'idle'];
          a.has[0] = spec.pose === 'photo' ? 1 : 0;
          a.has[1] = spec.pose === 'phone' ? 1 : 0;
          a.clip = a.prev = a.cycle[0];
        }
      }
    };
  }
  /** 校舎の中の人は、同じ階にいるときだけ描く（外からは 1 階の人だけ） */
  function sameFloor(a, camera, S, api) {
    if (!S) return true;
    const inside = (x, z) => api.L.zones.some((q) => api.inShape(q, x, z));
    if (!inside(a.x, a.z)) return true;
    const lv = (a.spec && a.spec.level) || 1;
    return inside(camera.position.x, camera.position.z) ? lv === S.level : lv === 1;
  }

  K.stage('toyosato-school', {
    crowd: { walkers: 14, maxVisible: 16, hi: 6, wear: uniform(), visible: sameFloor },
    backdropEye: 1.6,   // 遠くの景色を歩く人の目の高さに合わせる
    seed: 1937,
    touchKeep: { grass: 2, bush: 2, garden: 2 },
    colors: { ground: 0x86995c, walk: 0x6a6b6d },
    build(T, scene, ctx, api) {
      tank = makeTank(T, ctx, api);
      rooms = findRooms(T, scene, api);
    },
    update(dt, S, pos, api) {
      if (tank) tank.update(dt, S);
      if (rooms) showRooms(S, pos, api);
    },
    state: () => ({ turtle: tank ? tank.state() : null, rooms: rooms ? rooms.filter((r) => r.o.layers.mask).map((r) => r.level) : [] })
  });
})();
