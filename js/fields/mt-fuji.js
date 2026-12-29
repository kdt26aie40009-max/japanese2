/**
 * 富士山周辺（河口湖・浅間神社・五合目）の造形（Blender で作ったモデルを表示する）。担当：Claude 3
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - モデル（mt-fuji.model.js）は 3D を開くときだけ読み込む（地図の preload）。読み込めなかったときは、エンジンの造形のまま動く。
 * - 出発点・地点はエンジンの地図と同じ。モデルがあるときだけ、湖のほとりの遊歩道を西へのばし（カフェ・桜並木・ラベンダー）、
 *   随神門・狛犬・馬を通れない場所に足す（walk・solid は getter）。湖・閉じた登山道・賽銭箱は前のまま（tests/tour-check.js が確かめる）。
 * - 遠くの富士山は backdrop（モデルの far:）。元の形は tools/blender/fields/mt_fuji.py（Blender で作り、mt-fuji.blend に保存）。
 */
(function () {
  'use strict';
  const E = window.IJC.Tourism3D;
  const F = window.IJC.FieldModel;
  const ID = 'mt-fuji';
  const base = E && E.LAYOUTS[ID];
  if (!E || !F || !base) return;
  const model = () => window.IJC.FieldModels[ID];

  const WALK_MODEL = [...base.walk, { rect: [-60, -14, -34, -7] }];   // 湖のほとりの西の続き（mt_fuji.py の WALK と同じ）
  const SOLID_MODEL = [
    ...base.solid,
    { rect: [1.1, -33.3, 3.9, -30.3] }, { rect: [8.1, -33.3, 10.9, -30.3] },   // 随神門の両側の部屋
    { rect: [2.3, -35.5, 3.3, -34.5] }, { rect: [8.7, -35.5, 9.7, -34.5] },    // 狛犬
    { rect: [41.9, -54.7, 43.3, -52.5] }, { rect: [42.4, -57.1, 43.8, -54.9] } // 五合目の馬
  ];
  // 人：x, z, 向き, 上着, ズボン
  const PEOPLE = [
    [7.3, 6, -Math.PI / 2, 0x2f6a5a, 0x30343a],    // 案内所の人
    [-28, -6.2, 0, 0xb5655a, 0x3a3a46],            // 湖のほとりの人
    [45, -60, -Math.PI / 2, 0x2f4a6a, 0x30343a],   // 五合目の係の人
    [-46, -9.5, Math.PI, 0xe2b04a, 0x4a4440],      // 湖を見る人
    [-52, -12.5, 2.6, 0x6a8caf, 0x30343a],
    [4.5, -41, 0.4, 0xc77d9a, 0x3a3a46],           // 境内
    [29, -60, 2.2, 0x7a9a5a, 0x30343a],            // 五合目
    [38, -66, -2.6, 0xd9d2c5, 0x4a4440]
  ].map(([x, z, ry, top, bottom]) => ({ pose: 'stand', x, z, ry, top, bottom }));

  E.registerLayout(ID, ({ makeKit }) => Object.defineProperties(Object.assign({}, base, {
    preload: () => F.load(ID),
    build(T, scene, ctx) {
      if (!model()) { base.build(T, scene, ctx); return; }
      F.draw(T, scene, ctx, model(), { seed: 37, touchKeep: { grass: 2, bush: 2 } });
      const low = ctx.quality === 'low';
          // 第 4 期：街の人（歩く人・立ち止まる人・店の人。field-model.js の crowd）。立っている人はその場で立ちの動き
      F.crowd(T, scene, ctx, model(), { walk: WALK_MODEL, solid: SOLID_MODEL, stand: PEOPLE.filter((p, i) => !low || i < 3),
        spacing: 7, max: 36, hi: 8, seed: 37 });
    },
    backdrop(T, ctx) {
      return model() ? F.backdrop(T, ctx, model()) : base.backdrop(T, ctx);
    }
  }), { // Object.assign は getter を値にしてしまうので、ここで getter を付ける
    heightAt: { enumerable: true, get: () => F.footing(model()) || base.heightAt },   // 石の台などの面に足を合わせる
    walk: { enumerable: true, get: () => (model() ? WALK_MODEL : base.walk) },
    solid: { enumerable: true, get: () => (model() ? SOLID_MODEL : base.solid) }
  }));
})();
