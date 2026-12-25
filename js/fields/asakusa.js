/**
 * 浅草（浅草寺）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（asakusa.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・歩ける場所・地点はエンジンの地図と同じ。通れない場所に、おみくじを結ぶ棚だけ足した。
 * - 元の形は tools/blender/fields/asakusa.py（Blender で作り、asakusa.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'asakusa';
  const base = E.LAYOUTS[ID];
  if (!E || !F || !base) return;

  E.registerLayout(ID, ({ makeKit }) => Object.assign({}, base, {
    solid: base.solid.concat([{ rect: [-13.7, -53.3, -10.3, -52.7] }]), // おみくじを結ぶ棚
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      const model = window.IJC.FieldModels[ID];
      if (!model) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, model, { seed: 31, touchKeep: { bush: 2, 'bush-b': 2 } });
      const K = makeKit(T, ctx);
      K.person(4.0, -20.5, 0x3f6d8e, 0x30343a, -Math.PI / 2); // 店の人（店の中）
      K.person(2.8, 5, 0x3c6e9f, 0x30343a, Math.PI * 0.85);   // 雷門の前の案内の人
    }
  }));
})();
