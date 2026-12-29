/**
 * 姫路城の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（himeji-castle.model.js）は 3D を開くときだけ読み込む（地図の preload）。
 * - 地図（出発点・歩ける場所・高さ・通れない場所・地点・人）はモデルの layout を使う：実際の配置に近い形
 *   （内堀の桜門橋 → 大手門 → 三の丸広場 → 菱の門 → 西の丸 / いの門〜ほの門の上り道 → 備前丸と大天守）。
 *   歩ける場所の形に高さがあり、坂と段を上る（field-model.js の heightAt）。
 *   モデルを読み込めなかったときは、エンジンの地図と造形のまま動く（field-model.js の withLayout）。
 * - 元の形は tools/blender/fields/himeji_castle.py（Blender で作り、himeji-castle.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'himeji-castle';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];
  const ANIM = { stand: 1, pray: 1 };   // 動く街の人（F.crowd）で描く姿。ほか（巫女さんなど）は今までの形（F.people）

  E.registerLayout(ID, ({ makeKit }) => F.withLayout(base, ID, {
    preload: () => Promise.all([F.load(ID), F.load('traffic')]).then((r) => r[0]),   // 第 5 期：走る車の形も読む
    map: { roads: [{ rect: [-90, 92, 90, 104] }, { rect: [-8, 92, 18, 150] }] },   // 第 5 期：地図（Space）に描く車道
    build(T, scene, ctx) {
      const m = model();
      if (!m) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, m, { seed: 46, touchKeep: { bush: 2 } });
      const low = ctx.quality === 'low';
      const list = (m.layout.field.people || []).filter((p, i) => !low || i < 6);
      F.people(T, scene, ctx, m, list.filter((p) => !ANIM[p.pose || 'stand']), makeKit(T, ctx).put);
      // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      F.crowd(T, scene, ctx, m, { walk: m.layout.walk, solid: m.layout.solid, stand: list.filter((p) => ANIM[p.pose || 'stand']),
        spacing: 6, max: 30, hi: 2, budget: 14500, seed: 46 });
      // 第 5 期：内堀の南の通り（東西）と大手前通りを走る車（左側通行）。大手前通りから来た車は左へ曲がって西へ、
      // 東から来た車の一部は左へ曲がって大手前通りを南へ。信号は東西（A）と大手前通り（B）の 2 つの組
      if (F.traffic) F.traffic(T, scene, ctx, {
        lanes: [F.road(-110, 110, 94.8, { stop: -9.2, cars: 3, speed: 10 }), F.road(110, -110, 99.6, { stop: 19.2, cars: 3, speed: 10, bus: 0.2 }),
          { path: [[-4.8, 170], [-4.8, 106], [-6.5, 103.6], [-10, 102.4], [-110, 102.4]], stops: [{ at: [-4.8, 105.6], group: 'B' }], cars: 2, speed: 9 },
          { path: [[110, 102.4], [22, 102.4], [16.5, 104], [14.8, 108], [14.8, 170]], stops: [{ at: [19.2, 102.4], group: 'A' }], cars: 2, speed: 9 }],
        signals: [{ kind: 'car', x: -9.6, z: 91.8, ry: -Math.PI / 2, group: 'A' }, { kind: 'car', x: 19.6, z: 104.2, ry: Math.PI / 2, group: 'A' },
          { kind: 'car', x: -8.2, z: 106.2, ry: 0, group: 'B' }],
        cycle: { A: 22, B: 12 }, seed: 46
      });
    },
    backdrop(T, ctx) {
      if (model()) return F.backdrop(T, ctx, model());
      return base.backdrop ? base.backdrop(T, ctx) : new T.Group();
    }
  }));
})();
