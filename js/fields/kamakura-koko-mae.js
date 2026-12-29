/**
 * 聖地巡礼：鎌倉高校前（江ノ電の駅・踏切・坂道・海岸・住宅街）の 3D の地図。担当：Claude 3（最初の版）・Claude 2（第 3 期）
 *
 * - 第 3 期：実際の距離に作り直した（駅のホームは線路の北、踏切は駅から約 126 m 東、坂道・国道 134 号・護岸の階段も実際の位置）。
 *   家・店は国土交通省 3D都市モデル（Project PLATEAU）鎌倉市（2024年度）の外形と高さから 1 棟ずつ作る。
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - 造形は Blender で作ったモデル（kamakura-koko-mae.model.js）。3D を開くときだけ読み込む（地図の preload）。
 *   読み込めなかったときは、ここの簡単な造形（箱と板）で同じ地図を歩ける。
 * - 元の形は tools/blender/fields/kamakura_koko_mae.py（Blender で作り、kamakura-koko-mae.blend に保存）。
 *   歩ける場所（WALK）と高さ（heightAt）は、その Python と同じ数字にする。
 * - 線路の中には入れない。踏切の上だけ通れる。電車が近づくと警報灯が光り、遮断機が下りて踏切に入れない。
 *   踏切の中にいるときに遮断機が下りても、外へは出られる（電車は踏切の手前で待つ）。
 * - 電車（2 両）は西と東から交互に来て、駅に止まる。国道の車は、横断歩道（踏切の西）に人がいると止まる。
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
  // 実際の距離（駅 → 踏切 約 126 m）。z は線路からの距離（線路を東西のまっすぐな線に直した）。高さは線路を 0
  const CROSS = { x0: 122.6, x1: 128.6, z0: -2, z1: 2 };
  const PLAT = { x0: -44, x1: 10.6, y: 0.7 };
  const STAIR = { x0: 117, x1: 131, y: -5.4 };
  const WALL_Z0 = 15.2, WALL_Z1 = 20;
  const DETAIL_NEAR = 46;     // 細部（'d:'）を描く距離
  const STATION_X = -17;      // 電車が止まる位置（2 両の真ん中）
  const TRAIN_HALF = 12.6;    // 電車の長さの半分
  const TRAIN_W = -240, TRAIN_E = 280;   // 電車が見えなくなる所（ここで向きを変えて戻ってくる）
  const WALK = [
    { rect: [-43.5, -4.6, 10.6, -2.6], y: 0.7 },           // ホーム（線路側の縁から 1 m は入らない）
    { rect: [10.6, -9.4, 14.4, -2.6], y: 0.7 },            // 駅の出入口
    { seg: [13.8, -8.4, 34.3, -6.0], r: 1.7, ya: 0.7, yb: 0.7 },    // 線路沿いの道（駅 → 東）
    { seg: [34.3, -6.0, 80.5, -5.6], r: 1.7, ya: 0.7, yb: 0.7 },
    { seg: [80.5, -5.6, 122.6, -6.2], r: 1.7, ya: 0.7, yb: 0.36 },  // 線路沿いの道（→ 踏切の北）
    { rect: [122.6, -2.0, 128.6, 2.0], y: 0.36 },          // 踏切（板の上＝レールの高さ）
    { rect: [122.6, 2.0, 128.6, 6.6], y: 0 },              // 踏切の南（国道の歩道へ）
    { seg: [125.7, -3.0, 127.2, -17.1], r: 3.0, ya: 0.36, yb: 1.6 },  // 坂道（踏切 → 北）
    { seg: [127.2, -17.1, 124.5, -46.1], r: 3.0, ya: 1.6, yb: 4.8 },
    { seg: [124.5, -46.1, 121.0, -69.5], r: 3.0, ya: 4.8, yb: 8.3 },
    { seg: [121.0, -69.5, 119.2, -98.0], r: 3.0, ya: 8.3, yb: 10.5 },
    { seg: [127.2, -17.1, 151.2, -27.9], r: 3.0, ya: 1.6, yb: 6.5 },  // 東へ上る道
    { seg: [151.2, -27.9, 168.5, -28.5], r: 3.0, ya: 6.5, yb: 8.5 },
    { seg: [168.5, -28.5, 184.7, -25.9], r: 2.5, ya: 8.5, yb: 9.4 },
    { seg: [124.5, -46.1, 132.2, -38.2], r: 2.5, ya: 4.8, yb: 4.4 },  // 坂の途中から東への道
    { seg: [132.2, -38.2, 151.2, -27.9], r: 2.5, ya: 4.4, yb: 6.5 },
    { rect: [-60.0, 3.0, 200.0, 6.6], y: 0 },              // 国道の北の歩道
    { rect: [113.5, 6.6, 117.5, 13.4], y: 0 },             // 横断歩道
    { rect: [-60.0, 13.4, 200.0, 15.2], y: 0 },            // 国道の南の歩道（護岸の上）
    { rect: [115.5, 15.2, 132.5, 17.2], stairs: true },    // 海岸へ下りる階段（東へ下る）
    { rect: [131.2, 15.2, 135.3, 20.5], y: -5.4, low: true },  // 階段の下の踊り場
    { rect: [-40.0, 20.0, 200.0, 37.0], beach: true }      // 砂浜
  ];
  // 立ち止まっている人
  const PEOPLE = [
    { x: -14.5, z: -3.4, top: 0x3f6f8f, bottom: 0x30343a, face: 0 },             // ホームで電車を待つ人
    { x: 98.0, z: -6.9, top: 0xc06a4a, bottom: 0x3a3a46, face: 0 },              // 線路沿いの道で海を見る人
    { x: 128.6, z: -30.0, top: 0x5a7a4a, bottom: 0x3a3430, face: -Math.PI / 2 }, // 坂道の端に立つ近所の人
    { x: 150.0, z: 27.5, top: 0xe0b040, bottom: 0x2f4a6a, face: Math.PI }        // 浜の人
  ];
  // 町の人（seichi-kit.js の crowd）。歩く人の道：歩ける所の線に、歩道・浜の真ん中の線を足す（端どうしがつながるように分ける）
  const CROWD_PATHS = [
    { seg: [122.6, -6.2, 125.7, -3.0], r: 1.4 },              // 線路沿いの道 → 踏切
    { seg: [125.7, -3.0, 125.7, 4.8], r: 1.6 },               // 踏切を渡る（遮断機が下りている間は手前で待つ）
    { seg: [-55.0, 4.8, 115.5, 4.8], r: 1.5 },                // 国道の北の歩道
    { seg: [115.5, 4.8, 125.7, 4.8], r: 1.5 },
    { seg: [125.7, 4.8, 195.0, 4.8], r: 1.5 },
    { seg: [115.5, 4.8, 115.5, 14.3], r: 1.6 },               // 横断歩道（国道を渡る）
    { seg: [-55.0, 14.3, 115.5, 14.3], r: 0.85 },             // 国道の南の歩道（護岸の上）
    { seg: [115.5, 14.3, 195.0, 14.3], r: 0.85 },
    { seg: [-30.0, 27.0, 190.0, 27.0], r: 5.0 },              // 浜を歩く人
    { seg: [-40.0, -3.7, 10.0, -3.7], r: 0.9 }                // ホーム（電車を待つ間に歩く人）
  ];
  // 立っている人（手で決めた所）。写真を撮る人は歩道の上から（車道・踏切の中に立たない）
  const CROWD_SPOTS = [
    { x: -24.0, z: -3.8, ry: 0, act: 'phone', role: 'student' }, { x: -6.5, z: -3.6, ry: 0, act: 'wait', role: 'tourist' },
    { x: -31.0, z: -3.9, ry: 0.3, act: 'wait', role: 'local', extra: true },
    { x: 119.2, z: 5.6, ry: Math.atan2(126 - 119.2, -25 - 5.6), act: 'photo', role: 'tourist' },
    { x: 120.8, z: 6.0, ry: Math.atan2(126 - 120.8, -25 - 6.0), act: 'photo', role: 'tourist' },
    { x: 117.6, z: 5.2, ry: Math.atan2(126 - 117.6, -25 - 5.2), act: 'look', role: 'tourist', extra: true },
    { x: 124.0, z: -13.0, ry: Math.atan2(125 - 124, 30 + 13), act: 'photo', role: 'tourist' },
    { x: 100.0, z: 14.6, ry: 0.1, act: 'look', role: 'tourist' }, { x: 101.1, z: 14.5, ry: -0.2, act: 'talk', role: 'tourist', extra: true },
    { x: 146.0, z: 26.0, ry: 0.2, act: 'look', role: 'tourist' }, { x: 146.7, z: 26.3, ry: 0.1, act: 'look', role: 'tourist', kid: true },
    { x: 134.0, z: 19.2, ry: 0.1, act: 'photo', role: 'tourist' },
    { x: 129.6, z: -36.0, ry: -2.0, act: 'talk', role: 'local' }, { x: 128.8, z: -36.9, ry: 1.1, act: 'talk', role: 'local' }
  ];
  const SOLID = PEOPLE.map((p) => ({ seg: [p.x, p.z, p.x, p.z], r: 0.4 }))
    .concat([{ seg: [117.6, 15.32, 135.6, 15.32], r: 0.14 },   // 階段の上の手すり（歩道から落ちない）
      { seg: [128.7, 2.85, 129.15, 2.55], r: 0.35 }, { seg: [122.5, -2.85, 122.05, -2.55], r: 0.35 }]);   // 遮断機の柱と箱

  function shapeW(sh, x, z) {
    if (sh.rect) {
      const [x0, z0, x1, z1] = sh.rect;
      if (x < x0 || x > x1 || z < z0 || z > z1) return null;
      return [Math.min(3, x - x0, x1 - x, z - z0, z1 - z) + 1e-3, sh.y];
    }
    const [ax, az, bx, bz] = sh.seg;
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
    const d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d > sh.r) return null;
    return [sh.r - d + 1e-3, sh.ya + (sh.yb - sh.ya) * t];
  }
  const stairY = (x) => (x <= STAIR.x0 ? 0 : x >= STAIR.x1 ? STAIR.y : STAIR.y * (x - STAIR.x0) / (STAIR.x1 - STAIR.x0));
  const beachY = (z) => STAIR.y - 0.1 * (z - WALL_Z1);
  /** 歩ける所の高さ（Python の walk_y と同じ式）。重なる形の高さを、ふちからの距離の重みで混ぜる */
  function heightAt(x, z) {
    if (z > WALL_Z0) {
      const st = WALK[19].rect, ld = WALK[20].rect;
      if (x >= st[0] && x <= st[2] && z >= st[1] && z <= st[3]) return stairY(x);
      if (x >= ld[0] && x <= ld[2] && z >= ld[1] && z <= ld[3]) return STAIR.y;
      if (z >= WALL_Z1) return beachY(z);
    }
    let sw = 0, sy = 0;
    for (const sh of WALK) {
      if (sh.stairs || sh.beach || sh.low) continue;
      const r = shapeW(sh, x, z);
      if (r) { sw += r[0]; sy += r[0] * r[1]; }
    }
    return sw > 0 ? sy / sw : 0;
  }

  // ---------- 動く物の状態（3D を作るたびに初めに戻す） ----------
  const inCross = (p, pad) => p.x > CROSS.x0 - pad && p.x < CROSS.x1 + pad && p.z > CROSS.z0 - pad && p.z < CROSS.z1 + pad;
  let S = null;
  function reset() {
    S = {
      player: { x: 0, z: 0 },
      // 電車：dir +1 は東へ、-1 は西へ。phase：'in'（駅へ）→ 'dwell'（停車）→ 'out'（去る）→ 'gap'（次まで）
      train: { x: TRAIN_W + 10, v: 0, dir: 1, phase: 'in', wait: 0, mesh: null },
      gate: 0,            // 0：上がっている、1：下りている
      closing: false,
      blink: 0,
      trapped: false,     // 遮断機が下りたとき踏切の中にいた（外へ出られるようにする）
      cars: [],
      detail: [],         // 近くだけ描く細部の形：[形, 中心, 半径]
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
      if (tr.x > TRAIN_E || tr.x < TRAIN_W) { tr.phase = 'gap'; tr.wait = 9; tr.v = 0; }
    } else {
      tr.wait -= dt;
      if (tr.wait <= 0) {
        tr.dir = -tr.dir;
        tr.x = tr.dir > 0 ? TRAIN_W : TRAIN_E;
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

  // 国道 134 号の車（日本は左側通行：東へ行く車は北の車線）。横断歩道（踏切の西）に人がいると止まる
  const CAR_LANES = [{ z: 8.3, dir: 1 }, { z: 11.7, dir: -1 }];
  const CAR_X0 = -150, CAR_X1 = 330;
  function updateCars(dt) {
    const onWalk = S.player.x > 112.9 && S.player.x < 118.1 && S.player.z > 6.2 && S.player.z < 13.8;
    S.cars.forEach((c) => {
      const lane = CAR_LANES[c.lane];
      const front = c.x + lane.dir * 2.4;
      const stopLine = lane.dir > 0 ? 112.4 : 118.6;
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
      if (c.x > CAR_X1) c.x -= CAR_X1 - CAR_X0;
      if (c.x < CAR_X0) c.x += CAR_X1 - CAR_X0;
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
    plane(-150, -150, 260, WALL_Z0, -0.01, 0x7d9a5c);
    plane(-150, 6.6, 260, 13.4, 0.005, 0x5d5f62);
    plane(-150, 3, 260, 6.6, 0.02, 0xa9a59c);
    plane(-150, 13.4, 260, WALL_Z0, 0.02, 0xa9a59c);
    plane(-150, WALL_Z1, 260, 40, -6.5, 0xd6c7a4);
    plane(-250, 38, 350, 260, -7.6, 0x3f7d9c);
    // 坂道・道（傾けた板を並べる）
    WALK.forEach((sh) => {
      if (!sh.seg) return;
      const [ax, az, bx, bz] = sh.seg;
      const L = Math.hypot(bx - ax, bz - az), dy = sh.yb - sh.ya;
      const g = new T.Mesh(new T.PlaneGeometry(sh.r * 2, Math.hypot(L, dy)), M(0x5d5f62));
      g.rotation.order = 'YXZ';
      g.rotation.y = Math.atan2(-(bx - ax), -(bz - az));
      g.rotation.x = -Math.PI / 2 + Math.atan2(dy, L);
      g.position.set((ax + bx) / 2, (sh.ya + sh.yb) / 2 + 0.02, (az + bz) / 2);
      ctx.add(g);
    });
    K.boxes([
      [TRAIN_E - TRAIN_W + 40, 0.2, 3.2, (TRAIN_E + TRAIN_W) / 2, 0.1, 0],   // 線路
      [PLAT.x1 - PLAT.x0, PLAT.y, 3.6, (PLAT.x0 + PLAT.x1) / 2, PLAT.y / 2, -3.4],   // ホーム
      [39, 0.12, 2.8, -10.5, PLAT.y + 2.9, -3.6],                          // ホームの屋根
      [STAIR.x1 - STAIR.x0 + 1.5, 0.3, 2.2, (STAIR.x0 + STAIR.x1) / 2, -2.8, 16.3]   // 階段（簡単な板）
    ], M(0x8a857c));
    const houses = [];
    for (let z = -12; z > -95; z -= 11) houses.push([7, 5.5, 7, 117, heightAt(125, z) + 2.75, z], [7, 5.5, 7, 135, heightAt(127, z) + 2.75, z]);
    for (let x = 20; x < 110; x += 12) houses.push([8, 5.5, 7, x, 4.5, -18]);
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
    // 駅の出入口（ホームの東の端。線路沿いの道に出た所）。北を向いて始まる
    spawn: { x: 12.4, z: -7.6, yaw: 0 },
    fogFar: 160,
    sky: 0xc3dbec,
    walk: WALK,
    solid: SOLID,
    points: {
      station: { x: -12, z: -3.5 },
      crossing: { x: 120.5, z: -6.0 },
      slope: { x: 126.4, z: -32 },
      beach: { x: 142, z: 27 }
    },
    // 地図・ナビ（Claude 3 の地図が読む）：巡礼ルート・目的地・車道。名前・解説・出典は data/tourism-seichi.js の destinations
    map: {
      route: [[12.4, -7.6], [-12, -3.5], [12.4, -7.6], [34.3, -6.0], [80.5, -5.6], [120.5, -6.0], [126.0, -9.0], [127.2, -17.1],
        [126.4, -32], [127.2, -17.1], [125.7, -3.0], [125.7, 4.8], [115.5, 4.8], [115.5, 14.3], [117.5, 16.2], [131.0, 16.2],
        [133.2, 18.0], [142, 27]],
      dest: [
        { id: 'station', x: -12, z: -3.5, kind: 'station', label: '鎌倉高校前駅（無人駅）' },
        { id: 'crossing', x: 125.6, z: 0, kind: 'anime', label: '鎌倉高校前1号踏切（アニメの聖地として知られる）' },
        { id: 'slope', x: 126.4, z: -32, kind: 'view', label: '坂道（踏切と海が見える）' },
        { id: 'beach', x: 142, z: 27, kind: 'beach', label: '七里ヶ浜の海岸' }
      ],
      roads: [{ rect: [-60.0, 6.6, 200.0, 13.4] }, { seg: [125.7, -3.0, 127.2, -17.1], r: 2.4 }, { seg: [127.2, -17.1, 124.5, -46.1], r: 2.4 },
        { seg: [124.5, -46.1, 119.2, -98.0], r: 2.4 }, { seg: [127.2, -17.1, 151.2, -27.9], r: 2.4 }]
    },
    // 撮影の位置：坂道の歩道から踏切と海の方を見る（車道・踏切の中に立たない）
    shots: [{ id: 'crossing', x: 124.0, z: -13.0, ry: Math.atan2(125.6 - 124.0, 0 + 13.0) }],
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
        // 細部（'d:'：窓わく・室外機・点字ブロックなど）は近くだけ描く。省電力の画質では描かない
        if (ctx.quality !== 'low') {
          const paint = ctx.basic(0xfffffd);
          paint.vertexColors = true;
          Object.keys(m.meshes).filter((n) => n.startsWith('d:')).forEach((name) => {
            const d = new T.Mesh(F.geometry(T, m, name), paint);
            const bs = d.geometry.boundingSphere;
            d.visible = false;
            ctx.add(d);
            S.detail.push([d, bs.center, bs.radius]);
          });
        }
      } else if (K) {
        buildPlain(T, scene, ctx, K);
      }
      // 立っている人と町の人：共通の人物モデル（seichi-kit.js の crowd）。読み込めないときは簡単な形
      const SK = window.IJC.SeichiKit;
      S.crowd = SK && SK.townCrowd ? SK.townCrowd(T, scene, ctx, {
        shapes: WALK.filter((sh) => sh.seg).concat(CROWD_PATHS), height: (x, z) => heightAt(x, z), solid: SOLID,
        roads: layout.map.roads,
        busy: layout.map.dest.map((d) => ({ rect: [d.x - 20, d.z - 20, d.x + 20, d.z + 20], k: d.kind === 'anime' ? 2.5 : 1.6 })),
        spots: PEOPLE.map((p, i) => ({ x: p.x, z: p.z, ry: p.face, act: ['wait', 'look', 'look', 'look'][i], role: i === 2 ? 'local' : 'tourist',
          top: p.top, bottom: p.bottom })).concat(CROWD_SPOTS),
        walkers: 14, maxVisible: 22, seed: 1192, students: true, radius: 95,
        focus: [[12.4, -7.6], [-12, -3.5], [120.5, -6], [126.4, -32], [142, 27]],
        // 遮断機が下りている間は踏切に入らない
        sharedSkip: (sh) => sh === CROWD_PATHS[1],   // 共通の群衆は踏切を渡らない（遮断機で止まれないため）
        blockedAt: (x, z) => S.gate > 0.05 && x > CROSS.x0 - 0.4 && x < CROSS.x1 + 0.4 && z > CROSS.z0 - 0.4 && z < CROSS.z1 + 0.4
      }) : null;
      if (!S.crowd) people(T, ctx);
      if (SK && SK.shotMarks) SK.shotMarks(T, ctx, layout.shots, (x, z) => heightAt(x, z));
      buildMoving(T, ctx);
    },
    update(dt, now, pos) {
      if (!S) return;
      S.player.x = pos.x;
      S.player.z = pos.z;
      updateTrain(dt);
      updateGate(dt);
      updateCars(dt);
      if (S.crowd) S.crowd.update(dt, pos);
      for (const [d, c, r] of S.detail) d.visible = Math.hypot(c.x - pos.x, c.z - pos.z) - r < DETAIL_NEAR;
    },
    backdrop(T, ctx) {
      const m = model();
      return m && F ? F.backdrop(T, ctx, m) : new T.Group();
    },
    /** テスト用：電車と遮断機の様子 */
    state: () => S && ({ train: { x: S.train.x, v: S.train.v, dir: S.train.dir, phase: S.train.phase }, gate: S.gate, trapped: S.trapped,
      detail: S.detail.length, detailOn: S.detail.filter((e) => e[0].visible).length, crowd: S.crowd ? S.crowd.state() : null })
  };

  let makeKit = null;
  E.registerLayout(ID, (kit) => { makeKit = kit.makeKit; return layout; });
})();
