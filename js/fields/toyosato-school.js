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

  K.stage('toyosato-school', {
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
