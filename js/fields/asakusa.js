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

  E.registerLayout(ID, ({ makeKit }) => F.withLayout(base, ID, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      const m = model();
      if (!m) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, m, { seed: 31, touchKeep: { bush: 2, 'bush-b': 2 } });
      const low = ctx.quality === 'low';
      const list = (m.layout.field.people || []).filter((p, i) => !low || i < 6);
      F.people(T, scene, ctx, m, list.filter((p) => (p.pose || 'stand') !== 'stand'), makeKit(T, ctx).put);
      // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      F.crowd(T, scene, ctx, m, { walk: m.layout.walk, solid: m.layout.solid, stand: list.filter((p) => (p.pose || 'stand') === 'stand'),
        spacing: 3.2, max: 40, busy: [{ rect: [-4, -130, 4, -2], k: 3 }, { rect: [-41, 2, 41, 35], k: 1.6 }], seed: 31 });
    },
    backdrop(T, ctx) {
      if (model()) return F.backdrop(T, ctx, model());
      return base.backdrop ? base.backdrop(T, ctx) : new T.Group();
    }
  }));
})();
