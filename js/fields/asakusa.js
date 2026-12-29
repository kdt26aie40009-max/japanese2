/**
 * 浅草（浅草寺）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（asakusa.model.js）は 3D を開くときだけ読み込む（地図の preload）。
 * - 地図（出発点・歩ける場所・通れない場所・地点・人）はモデルの layout を使う：実際の配置に近い大きさ
 *   （雷門通り → 雷門 → 仲見世（新仲見世・伝法院通りが横切る）→ 宝蔵門 → 常香炉・お水舎・五重塔 → 本堂）。
 *   モデルを読み込めなかったときは、エンジンの地図と造形のまま動く（field-model.js の withLayout）。
 * - 元の形は tools/blender/fields/asakusa.py（Blender で作り、asakusa.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'asakusa';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];
  const ANIM = { stand: 1, pray: 1 };   // 動く街の人（F.crowd）で描く姿。ほか（巫女さんなど）は今までの形（F.people）

  E.registerLayout(ID, ({ makeKit }) => F.withLayout(base, ID, {
    preload: () => Promise.all([F.load(ID), F.load('traffic')]).then((r) => r[0]),   // 第 5 期：走る車の形も読む
    map: { roads: [{ rect: [-70, 9.2, 70, 29.8] }] },   // 第 5 期：地図（Space）に描く車道
    build(T, scene, ctx) {
      const m = model();
      if (!m) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, m, { seed: 31, touchKeep: { bush: 2, 'bush-b': 2 } });
      const low = ctx.quality === 'low';
      const list = (m.layout.field.people || []).filter((p, i) => !low || i < 6 || p.role === 'clerk');
      F.people(T, scene, ctx, m, list.filter((p) => !ANIM[p.pose || 'stand']), makeKit(T, ctx).put);
      // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      // 第 5 期：雷門通りの横断歩道は、歩行者の信号（B）が青のときだけ渡る（赤のときは手前で待つ）
      let tr = null;
      // 車道の上：立ち止まらず、赤の間は渡り始めない（横断歩道の両はし z = 9.8・29.2 で待つ。車線から 2m 離れている）
      const crossing = (x, z) => Math.abs(x) < 3.6 && z > 9.2 && z < 29.8;
      const cr = F.crowd(T, scene, ctx, m, { walk: m.layout.walk, solid: m.layout.solid, stand: list.filter((p) => ANIM[p.pose || 'stand']),
        spacing: 3.2, max: 44, hi: 10, busy: [{ rect: [-4, -130, 4, -2], k: 3 }, { rect: [-41, 2, 41, 35], k: 1.6 }], seed: 31,
        road: crossing, closed: (x, z) => !!tr && crossing(x, z) && tr.state('B') !== 'g' });
      // 第 5 期：雷門通りを走る車（左側通行・片側 2 車線。観光バスもまじる）と、横断歩道の信号
      if (F.traffic) {
        tr = F.traffic(T, scene, ctx, {
          lanes: [F.road(-110, 110, 11.8, { stop: -5.4, cars: 4, speed: 9, bus: 0.15 }), F.road(-110, 110, 16.9, { stop: -5.4, cars: 3, speed: 10 }),
            F.road(110, -110, 22.1, { stop: 5.4, cars: 3, speed: 10 }), F.road(110, -110, 27.2, { stop: 5.4, cars: 4, speed: 9, bus: 0.15 })],
          signals: [{ kind: 'car', x: -5.6, z: 8.95, ry: -Math.PI / 2, group: 'A' }, { kind: 'car', x: 5.6, z: 30.1, ry: Math.PI / 2, group: 'A' },
            { kind: 'walk', x: -3.9, z: 8.95, ry: 0, group: 'B' }, { kind: 'walk', x: 3.9, z: 8.95, ry: 0, group: 'B' },
            { kind: 'walk', x: -3.9, z: 30.1, ry: Math.PI, group: 'B' }, { kind: 'walk', x: 3.9, z: 30.1, ry: Math.PI, group: 'B' }],
          cycle: { A: 24, B: 14 }, avoid: cr && cr.actors, seed: 31
        });
      }
    },
    backdrop(T, ctx) {
      if (model()) return F.backdrop(T, ctx, model());
      return base.backdrop ? base.backdrop(T, ctx) : new T.Group();
    }
  }));
})();
