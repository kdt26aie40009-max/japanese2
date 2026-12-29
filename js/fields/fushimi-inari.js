/**
 * 伏見稲荷大社の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込み、registerLayout で登録する。
 * - モデル（fushimi-inari.model.js）は 3D を開くときだけ読み込む（地図の preload）。
 * - 地図（出発点・歩ける場所・通れない場所・地点・人）はモデルの layout を使う：実際の配置に近い大きさ
 *   （楼門 → 外拝殿 → 内拝殿、本殿の裏の山道 → 奥宮 → 二筋の千本鳥居 → 奥社奉拝所、表参道と駅前・参道の商店街）。
 *   モデルを読み込めなかったときは、エンジンの地図と造形のまま動く（field-model.js の withLayout）。
 * - 光と影は Blender で頂点の色に焼き込んである。画面では光の計算をしない。
 * - 元の形は tools/blender/fields/fushimi_inari.py（Blender で作り、fushimi-inari.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'fushimi-inari';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];
  const ANIM = { stand: 1, pray: 1 };   // 動く街の人（F.crowd）で描く姿。ほか（巫女さんなど）は今までの形（F.people）

  E.registerLayout(ID, ({ makeKit }) => {
    const L = F.withLayout(base, ID, {
      preload: () => Promise.all([F.load(ID), F.load('traffic')]).then((r) => r[0]),   // 第 5 期：走る車の形も読む
      map: { roads: [{ rect: [-60, 65.2, 60, 76] }] },   // 第 5 期：地図（Space）に描く車道
      build(T, scene, ctx) {
        const m = model();
        if (!m) { base.build(T, scene, ctx); return; }
        F.draw(T, scene, ctx, m, { seed: 88, touchKeep: { fern: 2, grass: 2, 'bush-b': 2, 'cedar-c': 2, 'broad-b': 2, rock: 2 } });
        // 人：姿ごとにまとめて描く（内拝殿の前の人は手を合わせる。巫女さんは授与所に）
        const low = ctx.quality === 'low';
        const list = (m.layout.field.people || []).filter((p, i) => !low || p.role !== 'visitor' || i % 2 === 0).map((p) => {
          const praying = p.role === 'visitor' && Math.abs(p.z - L.points.honden.z + 2.6) < 0.6;
          return Object.assign({ pose: p.role === 'staff' ? 'miko' : praying ? 'pray' : 'stand' }, p);
        });
        F.people(T, scene, ctx, m, list.filter((p) => !ANIM[p.pose]), makeKit(T, ctx).put);
        // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
        F.crowd(T, scene, ctx, m, { walk: L.walk, solid: L.solid, stand: list.filter((p) => ANIM[p.pose]), spacing: 5.5, max: 40, hi: 10, busy: [{ rect: [-8, -3, 8, 40], k: 1.8 }], seed: 88 });
        // 第 5 期：大鳥居の前の通りを走る車（左側通行）と、横断歩道の信号
        if (F.traffic) F.traffic(T, scene, ctx, {
          lanes: [F.road(-100, 100, 67.9, { stop: -5.6, cars: 4, speed: 9, bus: 0.1 }), F.road(100, -100, 73.3, { stop: 5.6, cars: 4, speed: 9, bus: 0.1 })],
          signals: [{ kind: 'car', x: -6.2, z: 65.0, ry: -Math.PI / 2, group: 'A' }, { kind: 'car', x: 6.2, z: 76.2, ry: Math.PI / 2, group: 'A' },
            { kind: 'walk', x: -4.9, z: 65.0, ry: 0, group: 'B' }, { kind: 'walk', x: 4.9, z: 65.0, ry: 0, group: 'B' },
            { kind: 'walk', x: -4.9, z: 76.2, ry: Math.PI, group: 'B' }, { kind: 'walk', x: 4.9, z: 76.2, ry: Math.PI, group: 'B' }],
          cycle: { A: 22, B: 14 }, seed: 88
        });
      },
      backdrop(T, ctx) {
        if (model()) return F.backdrop(T, ctx, model());
        return base.backdrop ? base.backdrop(T, ctx) : new T.Group();
      }
    });
    return L;
  });
})();
