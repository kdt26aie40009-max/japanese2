/**
 * 奈良公園（東大寺のあたり）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（nara-park.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・歩ける場所・通れない場所・地点・鹿の位置はエンジンの地図と同じ。鹿は動かない飾り。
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

  E.registerLayout(ID, ({ makeKit }) => Object.assign({}, base, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      if (!model()) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, model(), { seed: 52, touchKeep: { bush: 2 } });
      makeKit(T, ctx).person(6.5, 7.6, 0x6b8e3a, 0x30343a, -Math.PI / 2); // 鹿せんべいを売る人
    },
    backdrop(T, ctx) {
      return model() ? F.backdrop(T, ctx, model()) : (base.backdrop ? base.backdrop(T, ctx) : new T.Group());
    }
  }));
})();
