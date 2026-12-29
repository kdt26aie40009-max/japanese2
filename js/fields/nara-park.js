/**
 * 奈良公園（東大寺のあたり）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（nara-park.model.js）は 3D を開くときだけ読み込む（地図の preload）。
 * - 地図（出発点・歩ける場所・通れない場所・地点・人）はモデルの layout を使う：実際の配置に近い形
 *   （南の参道と芝生の鹿 → 南大門 → 鏡池の横の参道 → 中門の前 → 西の入口 → 八角燈籠・大仏殿）。
 *   モデルを読み込めなかったときは、エンジンの地図と造形のまま動く（field-model.js の withLayout）。鹿は動かない飾り。
 * - 元の形は tools/blender/fields/nara_park.py（Blender で作り、nara-park.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'nara-park';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];

  E.registerLayout(ID, ({ makeKit }) => F.withLayout(base, ID, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      const m = model();
      if (!m) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, m, { seed: 52, touchKeep: { bush: 2 } });
      const low = ctx.quality === 'low';
      const list = (m.layout.field.people || []).filter((p, i) => !low || i < 5);
      F.people(T, scene, ctx, m, list.filter((p) => (p.pose || 'stand') !== 'stand'), makeKit(T, ctx).put);
      // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      F.crowd(T, scene, ctx, m, { walk: m.layout.walk, solid: m.layout.solid, stand: list.filter((p) => (p.pose || 'stand') === 'stand'),
        spacing: 8, max: 44, seed: 52 });
    },
    backdrop(T, ctx) {
      if (model()) return F.backdrop(T, ctx, model());
      return base.backdrop ? base.backdrop(T, ctx) : new T.Group();
    }
  }));
})();
