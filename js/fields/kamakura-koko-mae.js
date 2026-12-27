/**
 * 聖地巡礼：鎌倉高校前（江ノ電の駅・踏切・坂道・海岸・住宅街）の 3D の地図。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - 造形は Blender で作ったモデル（kamakura-koko-mae.model.js）。3D を開くときだけ読み込む（地図の preload）。
 *   読み込めなかったときは、ここの簡単な造形（箱と板）で同じ地図を歩ける。
 * - 元の形は tools/blender/fields/kamakura_koko_mae.py（Blender で作り、kamakura-koko-mae.blend に保存）。
 *   歩ける場所（WALK）と高さ（heightAt）は、その Python と同じ数字にする。
 * - 線路の中には入れない。踏切の上だけ通れる。電車が近づくと警報灯が光り、遮断機が下りて踏切に入れない。
 *   踏切の中にいるときに遮断機が下りても、外へは出られる（電車は踏切の手前で待つ）。
 * - 電車（2 両）は西と東から交互に来て、駅に止まる。国道の車は、横断歩道に人がいると止まる。
 * - アニメの絵・キャラクター・場面の画像は使わない。看板・電車・車に文字・番号・ロゴはない。
 */
(function () {
  'use strict';
  const E = window.IJC && window.IJC.Tourism3D;
  const F = window.IJC && window.IJC.FieldModel;
  if (!E) return;
  const ID = 'kamakura-koko-mae';
  const model = () => (window.IJC.FieldModels || {})[ID] || null;

  // ---------- 地図（tools/blender/fields/kamakura_koko_mae.py の WALK と同じ） ----------
  const CROSS = { x0: 16.5, x1: 22.5, z0: -2, z1: 2 };
  const PLAT = { x0: -34, x1: -6, y: 0.6 };
  const TOP = 9;
  const STAIRS = [[32, 35.5], [-26, -22.5]];
  const STATION_X = -20;      // 電車が止まる位置（2 両の真ん中）
  const TRAIN_HALF = 12.6;    // 電車の長さの半分
  const WALK = [
    { rect: [-33.5, 2.9, -6, 4.7] },      // ホーム（線路側の縁から 1 m は入らない）
    { rect: [-6, 3.0, -2.6, 4.7] },       // ホームのスロープ
    { rect: [-2.6, 3.0, 0.6, 7.6] },      // 駅の出入口
    { rect: [-70, 5.3, 80, 7.6] },        // 国道の北の歩道
    { rect: [7, 2.7, 15, 5.3] },          // 踏切の前の撮影場所
    { rect: [16.5, 2.0, 22.5, 5.3] },     // 踏切の南
    { rect: [16.5, -2.0, 22.5, 2.0] },    // 踏切
    { rect: [16.5, -64, 22.5, -2.0] },    // 坂道
    { rect: [-50, -70, 70, -64] },        // 坂の上の道
    { rect: [-50, -37.6, 16.5, -33.6] },  // 西の路地
    { rect: [22.5, -27.6, 60, -23.6] },   // 東の路地
    { rect: [26, 7.6, 30, 12.6] },        // 横断歩道
    { rect: [-70, 12.6, 80, 15] },        // 国道の南の歩道
    { rect: [32, 15, 35.5, 20] },         // 海岸へ下りる階段（東）
    { rect: [-26, 15, -22.5, 20] },       // 海岸へ下りる階段（西）
    { rect: [-70, 20, 80, 33] }           // 砂浜
  ];
  // 国道の南の歩道のヤシ（Python と同じ並べ方）・ホームと歩道で立ち止まっている人
  const PALMS = [];
  for (let x = -118; x < 125; x += 14) {
    if (Math.abs(x - 28) > 4 && Math.abs(x - 33.7) > 3 && Math.abs(x + 24.2) > 3) PALMS.push(x);
  }
  const PEOPLE = [
    { x: -14.5, z: 4.2, top: 0x3f6f8f, bottom: 0x30343a, face: Math.PI },        // ホームで電車を待つ人
    { x: 10.5, z: 4.6, top: 0xc06a4a, bottom: 0x3a3a46, face: Math.PI },         // 撮影場所の人
    { x: 22.0, z: -45.0, top: 0x5a7a4a, bottom: 0x3a3430, face: -Math.PI / 2 },  // 坂道の端に立つ近所の人
    { x: 38.0, z: 27.5, top: 0xe0b040, bottom: 0x2f4a6a, face: Math.PI }         // 浜の人
  ];
  const SOLID = PALMS.map((x) => ({ seg: [x, 14.35, x, 14.35], r: 0.45 }))
    .concat(PEOPLE.map((p) => ({ seg: [p.x, p.z, p.x, p.z], r: 0.4 })));

  function hill(z) {
    if (z >= -3) return 0;
    const t = Math.min(1, (-3 - z) / 61);
    return TOP * (0.5 * t + 0.5 * t * t * (3 - 2 * t));
  }
  /** 歩ける所の高さ（Python の walk_y と同じ式） */
  function heightAt(x, z) {
    if (z < -2) return hill(z);
    if (z >= 15) {
      if (z < 20 && STAIRS.some(([a, b]) => x >= a && x <= b)) return -3 * (z - 15) / 5;
      if (z >= 20) return -3 - 0.04 * (z - 20);
      return 0;
    }
    if (z > 1.9 && z < 5) {
      if (x >= PLAT.x0 && x <= PLAT.x1) return PLAT.y;
      if (x > PLAT.x1 && x < -2.6) return PLAT.y * (-2.6 - x) / 3.4;
    }
    return 0;
  }

  // ---------- 動く物の状態（3D を作るたびに初めに戻す） ----------
  const inCross = (p, pad) => p.x > CROSS.x0 - pad && p.x < CROSS.x1 + pad && p.z > CROSS.z0 - pad && p.z < CROSS.z1 + pad;
  let S = null;
  function reset() {
    S = {
      player: { x: 0, z: 0 },
      // 電車：dir +1 は東へ、-1 は西へ。phase：'in'（駅へ）→ 'dwell'（停車）→ 'out'（去る）→ 'gap'（次まで）
      train: { x: -150, v: 0, dir: 1, phase: 'in', wait: 0, mesh: null },
      gate: 0,            // 0：上がっている、1：下りている
      closing: false,
      blink: 0,
      trapped: false,     // 遮断機が下りたとき踏切の中にいた（外へ出られるようにする）
      cars: [],
      arms: [], lampsA: null, lampsB: null, onMat: null, offMat: null
    };
  }
  reset();

  const MAX_V = 8.5, ACC = 1.1;
  /** 電車：目標の位置で止まるように速さを決める */
  function drive(tr, stopAt, dt) {
    const dist = stopAt == null ? Infinity : (stopAt - tr.x) * tr.dir;
    const brake = Math.sqrt(Math.max(0, 2 * ACC * Math.max(0, dist - 0.05)));
    const want = Math.min(MAX_V, brake);
    tr.v += Math.max(-ACC * 1.6 * dt, Math.min(ACC * dt, want - tr.v));
    if (tr.v < 0) tr.v = 0;
    const step = tr.v * dt;
    tr.x += tr.dir * (stopAt == null ? step : Math.min(step, Math.max(0, dist)));
  }

  function updateTrain(dt) {
    const tr = S.train;
    const front = tr.x + tr.dir * TRAIN_HALF;
    const rear = tr.x - tr.dir * TRAIN_HALF;
    // 踏切までの距離（前の端から。通り過ぎたら負）
    const toCross = tr.dir > 0 ? CROSS.x0 - 0.8 - front : front - (CROSS.x1 + 0.8);
    const onCross = Math.max(front, rear) > CROSS.x0 - 0.8 && Math.min(front, rear) < CROSS.x1 + 0.8;
    const passed = tr.dir > 0 ? rear > CROSS.x1 + 0.8 : rear < CROSS.x0 - 0.8;
    const approaching = !passed && (toCross > 0 || onCross);
    // 遮断機：駅に止まらずに踏切へ来る電車（発車の 4 秒前からを含む）が近いときに下ろす
    const willCross = tr.phase === 'out' || (tr.phase === 'in' && tr.dir < 0) || (tr.phase === 'dwell' && tr.dir > 0 && tr.wait < 4);
    S.closing = approaching && willCross && (toCross < 42 || onCross);
    // 人が踏切の中にいるときは、踏切の手前で止まる
    const holdAt = approaching && toCross > -0.01 && inCross(S.player, 0.3)
      ? tr.x + tr.dir * Math.max(0, toCross) : null;

    if (tr.phase === 'in') {
      const stop = STATION_X;
      const before = (stop - tr.x) * tr.dir;
      const target = holdAt != null && (holdAt - tr.x) * tr.dir < before ? holdAt : stop;
      drive(tr, target, dt);
      if (Math.abs(tr.x - stop) < 0.06 && tr.v < 0.05) { tr.phase = 'dwell'; tr.wait = 14; tr.v = 0; }
    } else if (tr.phase === 'dwell') {
      tr.wait -= dt;
      if (tr.wait <= 0) tr.phase = 'out';
    } else if (tr.phase === 'out') {
      drive(tr, holdAt, dt);
      if (Math.abs(tr.x) > 160) { tr.phase = 'gap'; tr.wait = 9; tr.v = 0; }
    } else {
      tr.wait -= dt;
      if (tr.wait <= 0) {
        tr.dir = -tr.dir;
        tr.x = -tr.dir * 160;
        tr.phase = 'in';
        tr.v = MAX_V;
      }
    }
    if (tr.mesh) {
      tr.mesh.position.x = tr.x;
      tr.mesh.visible = tr.phase !== 'gap';
    }
  }

  function updateGate(dt) {
    const before = S.gate;
    S.gate = Math.max(0, Math.min(1, S.gate + (S.closing ? dt / 1.6 : -dt / 1.3)));
    if (S.gate > 0.5 && before <= 0.5 && inCross(S.player, 0)) S.trapped = true;
    if (!inCross(S.player, 0)) S.trapped = false;
    const angle = (1 - S.gate) * 1.38; // 上がると 79°
    S.arms.forEach((a) => { a.mesh.rotation.z = a.side * angle; });
    S.blink += dt;
    const on = (S.closing || S.gate > 0.02) ? Math.floor(S.blink * 2.2) % 2 : -1;
    if (S.lampsA) {
      S.lampsA.material = on === 0 ? S.onMat : S.offMat;
      S.lampsB.material = on === 1 ? S.onMat : S.offMat;
    }
  }

  const CAR_LANES = [{ z: 8.9, dir: 1 }, { z: 11.3, dir: -1 }];
  function updateCars(dt) {
    const onWalk = S.player.x > 25.4 && S.player.x < 30.6 && S.player.z > 7.4 && S.player.z < 12.8;
    S.cars.forEach((c) => {
      const lane = CAR_LANES[c.lane];
      const front = c.x + lane.dir * 2.4;
      const stopLine = lane.dir > 0 ? 24.4 : 31.6;
      const dist = (stopLine - front) * lane.dir;
      // 前の車
      let gap = Infinity;
      S.cars.forEach((o) => {
        if (o === c || o.lane !== c.lane) return;
        const d = (o.x - c.x) * lane.dir;
        if (d > 0 && d < gap) gap = d;
      });
      let want = 11;
      if (onWalk && dist > -0.5) want = Math.min(want, Math.sqrt(Math.max(0, 2 * 3 * Math.max(0, dist - 0.3))));
      want = Math.min(want, Math.max(0, (gap - 7) * 1.2));
      c.v += Math.max(-6 * dt, Math.min(2.5 * dt, want - c.v));
      c.x += lane.dir * Math.max(0, c.v) * dt;
      if (c.x > 135) c.x -= 270;
      if (c.x < -135) c.x += 270;
      c.mesh.position.set(c.x, 0.02, lane.z);
    });
  }

  // ---------- 簡単な造形（モデルを読み込めなかったとき） ----------
  function buildPlain(T, scene, ctx, K) {
    const M = (c) => ctx.mat(c);
    const plane = (x0, z0, x1, z1, y, color) => {
      const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), M(color));
      m.rotation.x = -Math.PI / 2;
      m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      ctx.add(m);
    };
    plane(-130, -130, 130, 15, -0.01, 0x7d9a5c);
    plane(-130, 7.6, 130, 12.6, 0.005, 0x5d5f62);
    plane(-130, 20, 130, 36, -3.2, 0xd6c7a4);
    plane(-200, 36, 200, 200, -3.72, 0x3f7d9c);
    // 坂道（傾けた板）・護岸
    const slope = new T.Mesh(new T.PlaneGeometry(6, Math.hypot(62, TOP)), M(0x5d5f62));
    slope.rotation.x = -Math.PI / 2 - Math.atan2(TOP, 62);
    slope.position.set(19.5, TOP / 2, -33);
    ctx.add(slope);
    plane(-50, -70, 70, -64, TOP + 0.01, 0x5d5f62);
    const wall = new T.Mesh(new T.PlaneGeometry(260, Math.hypot(5, 3)), M(0xb4b0a6));
    wall.rotation.x = -Math.PI / 2 + Math.atan2(3, 5);
    wall.position.set(0, -1.5, 17.5);
    ctx.add(wall);
    K.boxes([
      [360, 0.2, 3.2, 10, 0.1, 0],                       // 線路
      [28, PLAT.y, 3.1, -20, PLAT.y / 2, 3.45],          // ホーム
      [10.5, 0.12, 2.6, -20, PLAT.y + 2.9, 3.7]          // ホームの屋根
    ], M(0x8a857c));
    // 家（坂道の両側）
    const houses = [];
    for (let z = -8; z > -62; z -= 10) {
      houses.push([7, 5.5, 7, 10, hill(z) + 2.75, z], [7, 5.5, 7, 29, hill(z) + 2.75, z]);
    }
    for (let x = -45; x < 60; x += 11) houses.push([7, 5.5, 7, x, TOP + 2.75, -76]);
    K.boxes(houses, M(0xe6dccb));
  }

  /**
   * 立っている人（顔は描かない簡単な形）。描く回数を減らすため、全員を 1 つの形にまとめる（頂点の色で塗り分け）
   */
  function people(T, ctx) {
    const parts = [];
    const color = new T.Color();
    PEOPLE.forEach((p) => {
      const y0 = heightAt(p.x, p.z);
      [[new T.CylinderGeometry(0.26, 0.3, 0.9, 8), 0.45, p.bottom], [new T.CylinderGeometry(0.22, 0.27, 0.7, 8), 1.25, p.top],
        [new T.SphereGeometry(0.17, 10, 8), 1.78, 0xe8c9a4],
        [new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1.8, 0x2e2622]].forEach(([g0, y, c]) => {
        const g = g0.toNonIndexed();
        g0.dispose();
        g.rotateY(p.face);
        g.translate(p.x, y0 + y, p.z);
        color.setHex(c);
        const n = g.attributes.position.count;
        const col = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b; }
        g.setAttribute('color', new T.BufferAttribute(col, 3));
        parts.push(g);
      });
    });
    let total = 0;
    parts.forEach((g) => { total += g.attributes.position.count; });
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
    let o = 0;
    parts.forEach((g) => {
      pos.set(g.attributes.position.array, o * 3);
      nor.set(g.attributes.normal.array, o * 3);
      col.set(g.attributes.color.array, o * 3);
      o += g.attributes.position.count;
      g.dispose();
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const mat = ctx.mat(0xfffffb); // この色の材質はここだけで使う（頂点の色を掛ける）
    mat.vertexColors = true;
    ctx.add(new T.Mesh(geo, mat));
  }

  /** 電車・遮断機・警報灯・車（モデルがあればモデルの形、なければ箱） */
  function buildMoving(T, ctx) {
    const m = model();
    const paint = ctx.basic(0xfffffd);
    paint.vertexColors = true;
    const shape = (name, fallback) => {
      if (m && F && m.meshes[name]) return new T.Mesh(F.geometry(T, m, name), paint);
      return fallback();
    };
    const tr = shape('obj:train', () => {
      const g = new T.Mesh(new T.BoxGeometry(25, 2.8, 2.45), ctx.mat(0x2f6a4e));
      g.geometry.translate(0, 2.35, 0);
      return g;
    });
    tr.position.set(S.train.x, 0, 0);
    ctx.add(tr);
    S.train.mesh = tr;
    // 遮断機の棒：南は東の柱から西へ、北は西の柱から東へ
    [{ x: CROSS.x1 + 0.55 - 0.45, z: 2.55 + 0.3, ry: Math.PI, side: -1 },
      { x: CROSS.x0 - 0.55 + 0.45, z: -2.55 - 0.3, ry: 0, side: 1 }].forEach((a) => {
      const pivot = new T.Group();
      pivot.position.set(a.x, 0.95, a.z);
      pivot.rotation.y = a.ry;
      const arm = shape('obj:arm', () => {
        const g = new T.Mesh(new T.BoxGeometry(6.2, 0.1, 0.1), ctx.mat(0xe9c22e));
        g.geometry.translate(3.1, 0, 0);
        return g;
      });
      pivot.add(arm);
      ctx.add(pivot);
      S.arms.push({ mesh: arm, side: 1 });
    });
    // 警報灯（左右で交互に光る）
    S.onMat = ctx.basic(0xff3b2a);
    S.offMat = ctx.basic(0x4a1c18);
    const geo = new T.SphereGeometry(0.12, 8, 6);
    S.lampsA = ctx.inst(geo, S.offMat, 4);
    S.lampsB = ctx.inst(geo.clone(), S.offMat, 4);
    const dummy = new T.Object3D();
    let ia = 0, ib = 0;
    [[CROSS.x1 + 0.55, 2.55], [CROSS.x0 - 0.55, -2.55]].forEach(([px, pz]) => {
      [-0.42, 0.42].forEach((dx, k) => {
        [0.15, -0.15].forEach((dz) => {
          dummy.position.set(px + dx, 2.22, pz + dz);
          dummy.updateMatrix();
          if (k === 0) S.lampsA.setMatrixAt(ia++, dummy.matrix);
          else S.lampsB.setMatrixAt(ib++, dummy.matrix);
        });
      });
    });
    // 国道の車
    const kinds = ['obj:car-a', 'obj:car-b', 'obj:car-c', 'obj:car-d', 'obj:car-a'];
    const colors = [0xf1f1ee, 0x3d5f8a, 0xb9bcbf, 0x8a2f2a, 0xf1f1ee];
    const low = ctx.quality === 'low';
    kinds.slice(0, low ? 3 : 5).forEach((name, i) => {
      const lane = i % 2;
      const mesh = shape(name, () => {
        const g = new T.Mesh(new T.BoxGeometry(4.2, 1.4, 1.7), ctx.mat(colors[i]));
        g.geometry.translate(0, 0.75, 0);
        return g;
      });
      if (CAR_LANES[lane].dir < 0) mesh.rotation.y = Math.PI;
      const c = { lane, x: -120 + i * 57, v: 10, mesh };
      ctx.add(mesh);
      S.cars.push(c);
    });
  }

  const layout = {
    // 駅の入り口（スロープの下）。線路と駅のほうを向いて始まる
    spawn: { x: -0.8, z: 7.2, yaw: 0 },
    fogFar: 160,
    sky: 0xc3dbec,
    walk: WALK,
    solid: SOLID,
    points: {
      station: { x: -19, z: 3.8 },
      crossing: { x: 19.5, z: 6.4 },
      slope: { x: 19.5, z: -27 },
      beach: { x: 30, z: 26 }
    },
    heightAt,
    /** 遮断機が下りている間は踏切に入れない（中にいたときは外へ出られる） */
    blocked(x, z) {
      return S.gate > 0.15 && !S.trapped && x > CROSS.x0 - 0.01 && x < CROSS.x1 + 0.01 && z > CROSS.z0 && z < CROSS.z1;
    },
    preload: () => (F ? F.load(ID) : Promise.resolve(null)),
    build(T, scene, ctx) {
      reset();
      // 霧の始まりを遠くする（坂の上から踏切の向こうの海が見えるように）。軽量表示ではエンジンが近くに戻す
      if (scene.fog) scene.fog.near = 48;
      const K = makeKit ? makeKit(T, ctx) : null;
      const m = model();
      if (m && F) {
        F.draw(T, scene, ctx, m, { seed: 53, touchKeep: { grass: 2, 'beach-grass': 2, hydrangea: 2, bush: 2 } });
        // 海：遠くの景色（島・富士山）より先に描く（霧の色の海が遠くの景色を隠さないように）
        if (m.meshes['sea:']) {
          const paint = ctx.basic(0xfffffd);
          paint.vertexColors = true;
          const sea = new T.Mesh(F.geometry(T, m, 'sea:'), paint);
          sea.renderOrder = -20;
          ctx.add(sea);
        }
      } else if (K) {
        buildPlain(T, scene, ctx, K);
      }
      people(T, ctx);
      buildMoving(T, ctx);
    },
    update(dt, now, pos) {
      if (!S) return;
      S.player.x = pos.x;
      S.player.z = pos.z;
      updateTrain(dt);
      updateGate(dt);
      updateCars(dt);
    },
    backdrop(T, ctx) {
      const m = model();
      return m && F ? F.backdrop(T, ctx, m) : new T.Group();
    },
    /** テスト用：電車と遮断機の様子 */
    state: () => S && ({ train: { x: S.train.x, v: S.train.v, dir: S.train.dir, phase: S.train.phase }, gate: S.gate, trapped: S.trapped })
  };

  let makeKit = null;
  E.registerLayout(ID, (kit) => { makeKit = kit.makeKit; return layout; });
})();
