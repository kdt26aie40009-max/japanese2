/**
 * 姫路城の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（himeji-castle.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・歩ける場所・通れない場所・地点はエンジンの地図と同じ。石垣の上の段は歩ける場所の外。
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

  E.registerLayout(ID, ({ makeKit }) => Object.assign({}, base, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      if (!model()) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, model(), { seed: 13, touchKeep: { bush: 2 } });
      const K = makeKit(T, ctx);
      K.person(3, 6, 0x2f4a6a, 0x30343a, Math.PI * 0.85);       // 案内の人
      K.person(2.2, -60.6, 0x2f4a6a, 0x30343a, Math.PI);         // 入口の係の人
    },
    backdrop(T, ctx) {
      return model() ? F.backdrop(T, ctx, model()) : (base.backdrop ? base.backdrop(T, ctx) : new T.Group());
    }
  }));
})();
