/**
 * 富士山周辺（河口湖・浅間神社・五合目）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（mt-fuji.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・歩ける場所・通れない場所・地点はエンジンの地図と同じ。遠くの富士山は backdrop（モデルの far:）。
 * - 元の形は tools/blender/fields/mt_fuji.py（Blender で作り、mt-fuji.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'mt-fuji';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];

  E.registerLayout(ID, ({ makeKit }) => Object.assign({}, base, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      if (!model()) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, model(), { seed: 37, touchKeep: { grass: 2, bush: 2 } });
      const K = makeKit(T, ctx);
      K.person(7.3, 6, 0x2f6a5a, 0x30343a, -Math.PI / 2);     // 案内所の人
      K.person(-28, -6.2, 0xb5655a, 0x3a3a46, 0);             // 湖のほとりの人
      K.person(45, -60, 0x2f4a6a, 0x30343a, -Math.PI / 2);    // 五合目の係の人
    },
    backdrop(T, ctx) {
      return model() ? F.backdrop(T, ctx, model()) : base.backdrop(T, ctx);
    }
  }));
})();
