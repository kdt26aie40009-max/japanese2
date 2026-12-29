/**
 * 道頓堀の作り込み。担当：Claude 3
 *
 * - js/features/tourism3d.js のあとに読み込み、registerLayout で登録する。
 * - 読み込めなかったときは、エンジンの中の道頓堀の地図で動く。
 * - エンジンから使うもの：{ COLORS, rng, makeKit } だけ。makeKit は今のままで足り、追加・変更は要らない。
 *
 * 守っていること（data/tourism.js の assets.avoid）
 * - 看板・のれん・提灯は、文字のない架空の形と色だけ。絵は食べ物などの一般的な形を円と箱で作ったもの
 * - 実在の看板・立体看板・ネオンの意匠・店名・ロゴ・キャラクター・劇場の外観は作らない
 * - 川への飛び込みなどの危ない行動、道をふさぐ撮影は見せない
 * - 位置・大きさは学習用の例で、実際の地図ではない
 *
 * Blender のモデル（dotonbori.model.js。元は tools/blender/fields/dotonbori.py）
 * - 3D を開くときだけ読み込む（地図の preload）。js/fields/field-model.js のあとに読み込む。
 * - モデルがあるときは、地面・川・護岸・植え込みをモデルに任せ（下の JS の平らな板は作らない）、
 *   柳の並木・奥の高いビル・通りの東西の続き・夕方の光を足す。店先・看板・橋・人はこのファイルのまま。
 * - 読み込めなかったときは、今までどおりこのファイルだけで描く。
 */
(function () {
  'use strict';

  function defineDotonbori({ COLORS, rng, makeKit }) {
    /**
     * 配置データ（造形と通れない場所 solid の両方で使う）。
     * - people：会話の相手（local＝近くの人・staff＝店員さん）、案内の人（guide）、写真を撮る観光客（tourist）、
     *   店の人（vendor）、通行人（visitor）。軽量表示では vendor と visitor を半分にする
     * - signs：案内板。id は docs/field-assets/signage.draft.json の看板 ID（文字は未描画。絵だけ）。
     *   ry は板の表が向く方向（0 で +z）、arrow は見る人から見た向き、post: false は店の上・壁に付ける板
     */
    const FIELD = {
      people: [
        { role: 'local', x: 1.9, z: -4.7, ry: -2.6, top: 0x7fa6cc, bottom: 0x30343a },               // 戎橋で道を教える近くの人（会話 dotonbori-way）
        { role: 'staff', x: 14, z: 9.35, ry: Math.PI, top: COLORS.white, bottom: 0x30343a },         // たこ焼きの店員さん（会話 dotonbori-line・order）
        { role: 'guide', x: 2.9, z: 12.3, ry: 0.5, top: 0x3c6e9f, bottom: 0x30343a },                // 商店街の案内の人
        { role: 'tourist', x: -1.7, z: -9.9, ry: Math.PI, top: 0xe2b04a, bottom: 0x4a4440 },         // 橋の端で写真を撮る観光客
        { role: 'visitor', x: -1.8, z: -12.5, ry: 0, top: 0xc77d9a, bottom: 0x30343a },              // 写真に写る人
        { role: 'vendor', x: -7.4, z: 9.3, ry: Math.PI, top: COLORS.white, bottom: 0x2f5d8a },       // お好み焼きの店の人
        { role: 'visitor', x: 16, z: 5.4, ry: -Math.PI / 2, top: 0x6a8caf, bottom: 0x30343a },       // たこ焼きの列（前の 2 人の位置は現行と同じ。tests/tour-check.js が確かめる）
        { role: 'visitor', x: 17.6, z: 5.4, ry: -Math.PI / 2, top: 0xb5655a, bottom: 0x3a3a46 },
        { role: 'visitor', x: 19.2, z: 5.4, ry: -Math.PI / 2, top: 0x7a9a5a, bottom: 0x30343a },
        { role: 'visitor', x: 20.8, z: 5.4, ry: -Math.PI / 2, top: 0xd9d2c5, bottom: 0x4a4440 },
        { role: 'visitor', x: -20, z: 7.3, ry: 0.2, top: 0x5a6d8f, bottom: 0x3a3a46 },               // 劇場の絵を見る人
        { role: 'visitor', x: 28, z: 7.3, ry: 0, top: 0x8f5e3b, bottom: 0x4a4440 },
        { role: 'visitor', x: -2.9, z: 10.6, ry: -Math.PI / 2, top: 0x7a9a5a, bottom: 0x30343a },    // 商店街の店先
        { role: 'visitor', x: -8, z: -2.2, ry: Math.PI, top: 0x6a8caf, bottom: 0x3a3a46 },           // 遊歩道で川を見る人
        { role: 'visitor', x: 9, z: -2.2, ry: Math.PI, top: 0xd9d2c5, bottom: 0x30343a },
        { role: 'visitor', x: -26, z: -2.2, ry: Math.PI, top: 0xe2b04a, bottom: 0x4a4440 },
        { role: 'visitor', x: -10, z: -16, ry: 0.3, top: 0x5a6d8f, bottom: 0x30343a },               // 北の岸
        { role: 'visitor', x: 12, z: -16, ry: -0.6, top: 0xc77d9a, bottom: 0x3a3a46 }
      ],
      signs: [
        { id: 'dt-s1', x: 14, z: 8.0, y: 3.75, ry: Math.PI, arrow: null, post: false, pic: 'takoyaki', s: 1.7 },    // たこやき（店の上）
        { id: 'dt-s3', x: 11.3, z: 8.36, y: 1.75, ry: Math.PI, arrow: null, post: false, pic: 'bag' },              // 持ち帰りできます（店先の壁）
        { id: 'dt-s2', x: 22.6, z: 5.4, ry: -2.5, arrow: null, pic: 'queue' },                                        // 最後尾はこちら（列の後ろ）
        { id: 'dt-s4', x: -7.4, z: 8.0, y: 3.75, ry: Math.PI, arrow: null, post: false, pic: 'okonomiyaki', s: 1.7 }, // おこのみやき（店の上）
        { id: 'dt-s6', x: -24, z: 7.1, y: 5.5, ry: Math.PI, arrow: null, post: false, pic: 'fan', s: 2 },           // 劇場（入口の上）
        { id: 'dt-s5', x: 4.6, z: -2.2, ry: 0, arrow: null, pic: 'river' },                                         // 川に入らないでください
        { id: 'dt-route', x: -4.4, z: 2.5, ry: 0, arrow: 'left' }                                                   // 遊歩道へ下りる所（矢印だけ）
      ]
    };

    const solid = [
      ...FIELD.people.map((p) => ({ rect: [p.x - 0.4, p.z - 0.4, p.x + 0.4, p.z + 0.4] })),
      ...FIELD.signs.filter((s) => s.post !== false).map((s) => { // 板の幅まで（板を通り抜けない）
        const hx = 0.66 * Math.abs(Math.cos(s.ry)) + 0.12;
        const hz = 0.66 * Math.abs(Math.sin(s.ry)) + 0.12;
        return { rect: [s.x - hx, s.z - hz, s.x + hx, s.z + hz] };
      }),
      ...[-11, 9.9].map((x) => ({ rect: [x - 0.25, 7.6, x + 0.25, 8] }))   // 通りの店先の提灯の柱
    ];

    // ---------- 造形 ----------

    function build(T, scene, ctx) {
      const { mat, basic, inst, add } = ctx;
      const K = makeKit(T, ctx);
      const { M, put } = K;
      const low = ctx.quality === 'low';
      const rand = rng(1612);
      const pick = (list) => list[Math.floor(rand() * list.length)];
      const F = window.IJC.FieldModel;
      const model = F && window.IJC.FieldModels && window.IJC.FieldModels.dotonbori;
      if (model) F.draw(T, scene, ctx, model, { seed: 16, touchKeep: { 'willow-s': 2 } });
      // 第 4 期：街の人（歩く人・立ち止まる人。field-model.js の crowd）。道頓堀はいちばん賑やかに
      // 第 5 期：店の人（店先の入口に立ち、接客・品出しをする。人の数の設定でも消えない）。
      // 通りの南と北の岸の表の建物（model.fronts）は 1 軒おき、屋根のある商店街は両側に 9 m ごと
      const clerks = [];
      if (model && model.fronts) {
        const tops = [0xf2eee6, 0x2b2b30, 0xa8322a, 0x2f4f7f];
        model.fronts.s.forEach(([x, w], i) => { if (i % 2 === 0 && w > 3.5 && Math.abs(x) < 56) clerks.push({ x: x + w * 0.22, z: 8.15, ry: Math.PI }); });
        model.fronts.n.forEach(([x, w], i) => { if (i % 2 === 1 && w > 3.5 && Math.abs(x) < 50) clerks.push({ x: x - w * 0.22, z: -16.55, ry: 0 }); });
        for (let z = 12; z < 47; z += 9) clerks.push({ x: -3.8, z, ry: Math.PI / 2 }, { x: 3.6, z: z + 4.5, ry: -Math.PI / 2 });
        for (let z = -20; z > -50; z -= 9) clerks.push({ x: -3.8, z, ry: Math.PI / 2 }, { x: 3.8, z: z - 4.5, ry: -Math.PI / 2 });
        clerks.forEach((c, i) => Object.assign(c, { role: 'clerk', top: tops[i % tops.length], bottom: 0x2a2c30 }));
      }
      // 第 7 期：配置で決まっている人（道を教える人・店員さん・行列など）も、街の人と同じ形と動きで描く
      const placed = !model || !F.crowd ? [] : FIELD.people.map((p) => ({ ...p, keep: p.role !== 'visitor' && p.role !== 'tourist',
        role: p.role === 'staff' || p.role === 'vendor' ? 'clerk' : p.role,
        pose: p.role === 'tourist' ? 'photo' : p.role === 'local' || p.role === 'guide' ? 'talk' : undefined }));
      if (model && F.crowd) F.crowd(T, scene, ctx, model, { walk: WALK_MODEL, solid, stand: clerks.concat(placed), spacing: 3.0, max: 44, hi: 10, busy: [{ rect: [-4, -51, 4, 48], k: 2.2 }, { rect: [-57, 1, 57, 9], k: 1.6 }], seed: 16 });
      // 第 5 期：戎橋筋の南の端の先の通り（千日前の方）を走る車（タクシーの色もまじる）と、横断歩道の信号
      if (model && F.traffic) F.traffic(T, scene, ctx, {
        lanes: [F.road(-100, 100, 51.3, { stop: -5.4, cars: 4, speed: 8, bus: 0.12 }), F.road(100, -100, 55.3, { stop: 5.4, cars: 4, speed: 8, bus: 0.12 })],
        signals: [{ kind: 'car', x: -5.8, z: 48.9, ry: -Math.PI / 2, group: 'A' }, { kind: 'car', x: 5.8, z: 57.6, ry: Math.PI / 2, group: 'A' },
          { kind: 'walk', x: -4.5, z: 48.9, ry: 0, group: 'B' }, { kind: 'walk', x: 4.5, z: 48.9, ry: 0, group: 'B' },
          { kind: 'walk', x: -4.5, z: 57.6, ry: Math.PI, group: 'B' }, { kind: 'walk', x: 4.5, z: 57.6, ry: Math.PI, group: 'B' }],
        cycle: { A: 20, B: 12 }, seed: 16
      });

      // 動かない街並みは、地域ごとに 1 つの形に結合して描く（箱を 1 個ずつ置く InstancedMesh は、ソフト描画で
      // 部品の数だけ重くなった。docs/field-07）。光の計算はせず、面の向きごとの明るさを掛けた色を頂点に持たせる
      const lit = [];    // 箱 [幅, 高さ, 奥行き, x, y, z, 向き, 色]
      const glow = [];   // 光っている箱（同じ形）
      const quads = [];  // 薄い面 [幅, 高さ, 1, x, y, z, 向き, 色, 明るさ]
      const walls = [];  // 建物の壁（同じ形）
      const discs = [];  // 看板の円（同じ形）
      const lamps = [];  // 提灯 [x, y, z, 大きさ, 色]
      const floors = []; // 地面の上の面 [幅, 奥行き, x, y, z, 色]。先に入れた物ほど下
      const bx = (color, w, h, d, x, y, z, ry) => lit.push([w, h, d, x, y, z, ry || 0, color]);
      const gl = (color, w, h, d, x, y, z, ry) => glow.push([w, h, d, x, y, z, ry || 0, color]);
      const lamp = (color, x, y, z, s) => lamps.push([x, y, z, s || 1, color]);

      /** 壁の向きごとの明るさ（日の向きは共通エンジンの光に合わせる：東と南が明るい） */
      const shade = (ry) => 0.42 + 0.14 * Math.max(0, Math.sin(ry)) + 0.1 * Math.max(0, Math.cos(ry));
      /** 建物の壁 4 面（上の面は目の高さから見えないので作らない） */
      const block = (color, w, h, d, x, y, z) => {
        [[0, w, 0, d / 2], [Math.PI, w, 0, -d / 2], [Math.PI / 2, d, w / 2, 0], [-Math.PI / 2, d, -w / 2, 0]].forEach(([ry, len, dx, dz]) =>
          walls.push([len, h, 1, x + dx, y, z + dz, ry, color, shade(ry)]));
      };

      /** 板の面の上に物を置く：dx は見る人から見て右、dy は上、dz は手前 */
      const face = (x, y, z, ry) => {
        const c = Math.cos(ry);
        const s = Math.sin(ry);
        const at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c];
        return {
          /** 光っている板・光の当たる板（表だけ）、光っている箱、光の当たる箱、光っている円 */
          glow(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); quads.push([w, h, 1, px, y + dy, pz, ry, color, 1]); },
          flat(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); quads.push([w, h, 1, px, y + dy, pz, ry, color, shade(ry)]); },
          lightBox(color, w, h, d, dx, dy, dz) { const [px, pz] = at(dx, dz); gl(color, w, h, d, px, y + dy, pz, ry); },
          solid(color, w, h, d, dx, dy, dz) { const [px, pz] = at(dx, dz); bx(color, w, h, d, px, y + dy, pz, ry); },
          disc(color, w, h, dx, dy, dz) { const [px, pz] = at(dx, dz); discs.push([w, h, 1, px, y + dy, pz, ry, color]); }
        };
      };

      /** 看板の絵（オリジナル。食べ物などの一般的な形だけ）。k は大きさ（1 で約 1m） */
      const PICS = {
        takoyaki(f, k, z) { // 舟の皿と、たこ焼き 3 つ
          f.glow(0xd9b27a, 0.95 * k, 0.14 * k, 0, -0.26 * k, z);
          [-0.29, 0, 0.29].forEach((dx) => {
            f.disc(0xb8692c, 0.3 * k, 0.3 * k, dx * k, -0.04 * k, z);
            f.disc(0x5a2d16, 0.22 * k, 0.12 * k, dx * k, 0.04 * k, z + 0.03);
          });
        },
        okonomiyaki(f, k, z) { // 丸い生地・ソース・マヨネーズの線
          f.disc(0xc98a3c, 0.85 * k, 0.6 * k, 0, 0, z);
          f.disc(0x5a2d16, 0.7 * k, 0.46 * k, 0, 0, z + 0.03);
          [-0.14, 0, 0.14].forEach((dy) => f.glow(0xfff3d6, 0.44 * k, 0.045 * k, 0, dy * k, z + 0.06));
        },
        noodles(f, k, z) { // どんぶりとはし
          f.glow(0xd1392c, 0.8 * k, 0.2 * k, 0, -0.1 * k, z);
          f.glow(0xd1392c, 0.46 * k, 0.14 * k, 0, -0.26 * k, z);
          f.glow(0xffe29a, 0.66 * k, 0.1 * k, 0, 0.05 * k, z);
          f.glow(0x6b3a22, 0.05 * k, 0.5 * k, 0.2 * k, 0.28 * k, z);
          f.glow(0x6b3a22, 0.05 * k, 0.5 * k, 0.31 * k, 0.28 * k, z);
        },
        tea(f, k, z) { // 湯のみと湯気
          f.glow(0x3f7d4f, 0.44 * k, 0.44 * k, 0, -0.12 * k, z);
          f.glow(0xd7f0c8, 0.44 * k, 0.07 * k, 0, 0.12 * k, z + 0.01);
          [-0.1, 0.1].forEach((dx) => f.glow(0xffffff, 0.05 * k, 0.2 * k, dx * k, 0.32 * k, z));
        },
        skewer(f, k, z) { // 串に刺した食べ物
          f.glow(0xf0dcae, 0.05 * k, 1.0 * k, 0, -0.06 * k, z);
          [0.26, 0, -0.26].forEach((dy) => f.disc(0xc9802f, 0.34 * k, 0.24 * k, 0, dy * k, z + 0.02));
        },
        note(f, k, z) { // 音符（歌の店）
          f.disc(0x7b3fa0, 0.26 * k, 0.2 * k, -0.2 * k, -0.24 * k, z);
          f.disc(0x7b3fa0, 0.26 * k, 0.2 * k, 0.2 * k, -0.18 * k, z);
          f.glow(0x7b3fa0, 0.06 * k, 0.52 * k, -0.1 * k, 0.04 * k, z);
          f.glow(0x7b3fa0, 0.06 * k, 0.52 * k, 0.3 * k, 0.1 * k, z);
          f.glow(0x7b3fa0, 0.46 * k, 0.1 * k, 0.1 * k, 0.33 * k, z);
        },
        fan(f, k, z) { // 芝居のうちわ
          f.disc(0xd1392c, 0.6 * k, 0.5 * k, 0, 0.08 * k, z);
          f.disc(0xffe9b0, 0.3 * k, 0.25 * k, 0, 0.08 * k, z + 0.03);
          f.glow(0x6b3a22, 0.07 * k, 0.32 * k, 0, -0.3 * k, z);
        },
        bag(f, k, z) { // 持ち帰りの袋
          f.glow(0xc98a3c, 0.36 * k, 0.36 * k, 0, -0.06 * k, z);
          f.glow(0x6b3a22, 0.2 * k, 0.04 * k, 0, 0.2 * k, z);
          [-0.09, 0.09].forEach((dx) => f.glow(0x6b3a22, 0.04 * k, 0.1 * k, dx * k, 0.15 * k, z));
        },
        queue(f, k, z) { // 並ぶ人
          [-0.34, 0, 0.34].forEach((dx, i) => {
            const c = i === 2 ? 0xd1392c : 0x4a5568;
            f.disc(c, 0.15 * k, 0.15 * k, dx * k, 0.13 * k, z);
            f.glow(c, 0.17 * k, 0.24 * k, dx * k, -0.08 * k, z);
          });
        },
        river(f, k, z) { // 波と赤い線（入らない）
          [-0.14, -0.03].forEach((dy, i) => [-0.36, -0.12, 0.12, 0.36].forEach((dx) => f.glow(0x2f7fa6, 0.16 * k, 0.05 * k, (dx + i * 0.06) * k, dy * k, z)));
          f.glow(0xd1392c, 1.0 * k, 0.07 * k, 0, 0.14 * k, z);
        }
      };

      // ---------- 地面・川・護岸 ----------
      // （モデルがあるときは、地面・水面・石だたみ・護岸・植え込みはモデルの物を使う）
      if (!model) {
        floors.push([170, 40, 0, 0, -33.4, 0x6c6870], [170, 40, 0, 0, 17.4, 0x6c6870], [170, 10.8, 0, -0.9, -8, 0x2c5870]);
        layout.walk.forEach(({ rect: [x0, z0, x1, z1] }, i) =>
          floors.push([x1 - x0, z1 - z0, (x0 + x1) / 2, 0.01 + i * 0.002, (z0 + z1) / 2, 0x9a918f]));
        // 石だたみの帯（商店街と通り）と、通りの端の線
        for (let i = 0; i < 6; i++) floors.push([6.6, 0.5, 0, 0.03, 19 - i * 2, 0x847b7a]);
        for (let i = 0; i < 17; i++) if (i !== 8) floors.push([0.5, 5.6, -32 + i * 4, 0.03, 5, 0x847b7a]);
      }
      floors.push([66, 0.12, 0, 0.035, 2.3, 0xb9a77a]);

      const STONE = 0x9c9488;
      const RAIL = 0x4b5058;
      if (!model) [-2.75, -13.25].forEach((z) => bx(STONE, 170, 1.2, 0.3, 0, -0.6, z));
      // 川沿いの柵：横の棒と柱だけにして、遊歩道から水面が見えるようにする
      [-2.7, -13.3].forEach((z) => [-1, 1].forEach((k) => {
        bx(RAIL, 40, 0.09, 0.09, k * 23.1, 1.0, z);
        bx(RAIL, 40, 0.05, 0.05, k * 23.1, 0.55, z);
        for (let i = 0; i <= (low ? 10 : 20); i++) bx(RAIL, 0.08, 1.0, 0.08, k * (3.1 + i * (low ? 4 : 2)), 0.5, z);
      }));
      // 通りと遊歩道のあいだの植え込み（下りる所はあける）と、下りる所の手すり・段の線
      if (!model) [[-48.75, 72.5], [-6.75, 7.5], [6.75, 7.5], [48.75, 72.5]].forEach(([x, w]) => {
        bx(STONE, w - 0.06, 0.5, 2.14, x, 0.25, 0.9);
        bx(0x3f6b3a, w - 0.4, 0.4, 1.8, x, 0.68, 0.9);
      });
      [-11.5, 11.5].forEach((x) => {
        for (let i = 0; i < 5; i++) floors.push([1.9, 0.08, x, 0.035, -0.1 + i * 0.5, 0xd8c98a]);
        [-1.1, 1.1].forEach((dx) => bx(RAIL, 0.07, 0.07, 1.9, x + dx, 1.05, 1.0));
      });

      // ---------- 戎橋：石の橋。欄干は川の上だけに付け（遊歩道をふさがない）、柱のあいだから川が見える ----------
      bx(STONE, 5.8, 0.6, 15, 0, -0.302, -8);
      [-5, -11].forEach((z) => bx(0x857d72, 5.4, 1.4, 1.0, 0, -1.2, z));
      [-2.95, 2.95].forEach((x) => {
        bx(STONE, 0.34, 0.16, 10.4, x, 1.02, -8);
        bx(STONE, 0.3, 0.14, 10.4, x, 0.07, -8);
        for (let i = 0; i < 11; i++) bx(STONE, 0.16, 0.85, 0.2, x, 0.55, -12.6 + i * 0.92);
        [-13.1, -9.7, -6.3, -2.9].forEach((z) => { // 親柱と、上の明かり
          bx(0x857d72, 0.46, 1.35, 0.46, x, 0.67, z);
          gl(0xffe2a8, 0.3, 0.34, 0.3, x, 1.52, z);
        });
      });
      // 橋の上の石だたみの帯
      for (let i = 0; i < 4; i++) floors.push([5.2, 0.3, 0, 0.03, -2.6 - i * 3.6, 0x7f7672]);

      // となりの橋（東の遠くに見える木の橋。渡れない）
      bx(0x6a4632, 4, 0.4, 11, 42, 0.1, -8);
      [-1.9, 1.9].forEach((dx) => {
        bx(0x7a5236, 0.16, 0.14, 11, 42 + dx, 1.1, -8);
        for (let i = 0; i < 6; i++) bx(0x7a5236, 0.14, 1.0, 0.14, 42 + dx, 0.6, -13 + i * 2);
      });

      // 遊覧の船（川に沿って進む向き。文字・マークなし）：船体・へさき・座席・屋根・明かり
      bx(0xe9e4da, 8, 0.6, 2.4, -24, -0.62, -8.4);
      bx(0xe9e4da, 1.7, 0.6, 1.7, -20, -0.62, -8.4, Math.PI / 4);
      bx(0x2f5d8a, 8.1, 0.14, 2.46, -24, -0.36, -8.4);
      for (let i = 0; i < 4; i++) bx(0xb5654a, 0.4, 0.5, 1.8, -26.6 + i * 1.6, 0, -8.4);
      [[-27, -9.4], [-27, -7.4], [-21.4, -9.4], [-21.4, -7.4]].forEach(([x, z]) => bx(0xe9e4da, 0.09, 1.6, 0.09, x, 0.4, z));
      bx(0xd8d2c4, 6.4, 0.12, 2.4, -24.2, 1.25, -8.4);
      for (let i = 0; i < 6; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -26.8 + i * 1.05, 1.0, -7.3, 0.5);

      // ---------- 建物：一階は明るい店先、上は窓、看板は絵と帯 ----------
      const WALLS = [0x948a88, 0x828a9c, 0x9c8a74, 0x757b8a, 0xa39084, 0x87798c];
      const NEON = [0xf05a4a, 0xf2c14e, 0x47b5e6, 0xf78fb3, 0x5fd39a, 0xb07fe0];
      const BOARD = [0xfff1d0, 0xffd98a, 0xffe6ea, 0xd9f1ff, 0xe6f7df];
      const FOOD = ['noodles', 'tea', 'skewer', 'note', 'okonomiyaki', 'takoyaki'];
      let nPic = 0;

      /** x：中心、w：幅、h：高さ、front：正面の z、dir：建物が伸びる向き（-1 は北の岸、1 は通りの南）。
       *  o.noBody：建物の体と上の階の窓はモデル（Blender）が作る。ここでは一階の店先と看板だけ */
      function building(x, w, h, front, dir, o) {
        const opt = o || {};
        const ry = dir > 0 ? Math.PI : 0;
        if (!opt.noBody) block(opt.color || WALLS[nPic % WALLS.length], w, h, 10, x, h / 2, front + dir * 5);
        const f = face(x, 0, front, ry);
        // 窓：階ごとに暗い帯 1 枚と、明かりのついた窓
        if (!opt.noBody) for (let y = 5.6; y < h - 1; y += 2.9) {
          f.flat(0x2e3442, w * 0.84, 1.15, 0, y, 0.07);
          const n = low ? 1 : 2;
          for (let i = 0; i < n; i++) f.glow(pick([0xffd98f, 0xffe9bd, 0xf3c777, 0xbfdcf0]), w * 0.17, 0.95, (-0.31 + (i * 2 + Math.floor(rand() * 2)) * 0.205) * w, y, 0.11);
        }
        if (!opt.shop) {
          // 一階：明るい店の中・戸の桟・ひさし・のれん
          f.glow(pick([0xffcf8a, 0xffdfae, 0xffc27a]), w * 0.78, 2.3, 0, 1.2, 0.06);
          [-0.26, 0, 0.26].forEach((k) => f.flat(0x4a3226, 0.1, 2.3, k * w, 1.2, 0.11));
          const cloth = pick([0xa8322a, 0x2f4f7f, 0x3a6b4a, 0x8a5a24]);
          f.solid(cloth, w * 0.88, 0.14, 0.75, 0, 2.62, 0.36);
          for (let i = 0; i < 4; i++) f.flat(cloth, w * 0.15, 0.55, (-0.255 + i * 0.17) * w, 2.22, 0.44);
        }
        // 横長の看板（絵つき）
        const pic = opt.pic || FOOD[nPic % FOOD.length];
        const accent = NEON[(nPic * 5) % NEON.length];
        if (!opt.noBoard) {
          f.flat(0x33303a, w * 0.84, 1.3, 0, 3.6, 0.14);
          f.glow(BOARD[nPic % BOARD.length], w * 0.8, 1.14, 0, 3.6, 0.17);
          PICS[pic](face(x, 3.6, front, ry), 1.05, 0.2);
          [-0.29, 0.29].forEach((k) => f.glow(accent, w * 0.16, 0.2, k * w, 3.6, 0.205));
          nPic++;
        } else nPic++;
        // 縦の看板（通りへ突き出す。色の枠と、明るい面に丸や帯）
        const side = nPic % 2 ? 1 : -1;
        const sh = 3 + Math.round(rand() * 2);
        const sy = 4.9 + sh / 2 + rand();
        if (!opt.noUpper && sy + sh / 2 < h + 0.6) {
          f.lightBox(accent, 0.26, sh, 1.15, side * (w / 2 - 0.5), sy, 0.72);
          f.lightBox(0xfff6e0, 0.32, sh - 0.3, 0.85, side * (w / 2 - 0.5), sy, 0.72);
          for (let i = 0; i < sh; i++) f.lightBox(i % 2 ? accent : 0x3b3550, 0.38, 0.36, 0.5, side * (w / 2 - 0.5), sy - sh / 2 + 0.55 + i * ((sh - 0.8) / Math.max(1, sh - 1)), 0.72);
        }
        // 屋上の看板（しま模様・丸）
        if (opt.roofSign) {
          const c2 = NEON[(nPic * 3 + 1) % NEON.length];
          [-0.3, 0.3].forEach((k) => f.solid(0x3a3a40, 0.14, 1, 0.14, k * w, h + 0.5, -0.6));
          f.glow(c2, w * 0.8, 3, 0, h + 2.4, -0.52);
          f.glow(0x2b2740, w * 0.74, 2.7, 0, h + 2.4, -0.46);
          if (nPic % 2) [0, 1, 2].forEach((i) => f.disc([accent, 0xfff1d0, c2][i], 1.9 - i * 0.6, 1.9 - i * 0.6, 0, h + 2.4, -0.42 + i * 0.05));
          else for (let i = 0; i < 5; i++) f.glow(i % 2 ? c2 : 0xfff1d0, w * 0.09, 0.7 + (i % 3) * 0.6, (-0.26 + i * 0.13) * w, h + 2.4, -0.39);
        }
      }

      // 川の北（川に向いた面）。モデルがあるときは、戎橋の北の心斎橋筋の入口（x = ±4.25 の内）をあける
      // モデルが表の建物（PLATEAU の間口と高さ）を持つときは、その位置に店先と看板だけを付ける（model.fronts）
      const fronts = model && model.fronts;
      // 戎橋の南西の大きな看板（model.moonSign：x0, x1, 下の高さ, 高さ, 面の z）の前は、一階の店先と横の看板だけ
      const moonSign = model && model.moonSign;
      const underMoonSign = (x, w) => moonSign && x + w / 2 > moonSign[0] - 0.5 && x - w / 2 < moonSign[1] + 0.5;
      if (fronts) fronts.n.forEach(([x, w, h], i) => building(x, w, h, -17, -1, { noBody: true, roofSign: i % 3 === 1 }));
      let bi = 0;
      if (!fronts) for (let x = -46; x <= 46; bi++) {
        const w = 5.4 + rand() * 2.6;
        const h = 9 + rand() * 10;
        if (!model || x > 4.25 || x + w < -4.25) building(x + w / 2, w - 0.15, h, -17, -1, { roofSign: bi % 3 === 1 });
        else if (x < -4.25) building((x - 4.25) / 2, -4.25 - x - 0.15, h, -17, -1, {});
        else if (x + w > 4.25) building((x + w + 4.25) / 2, x + w - 4.25 - 0.15, h, -17, -1, {});
        x += w;
      }
      // 通りの南。x = -7.4 はお好み焼き、14 はたこ焼きの店（下で店先を作る）、-24 は劇場
      if (fronts) fronts.s.forEach(([x, w, h], i) => building(x, w, h, 8.6, 1, underMoonSign(x, w)
        ? { noBody: true, noUpper: true } : { noBody: true, roofSign: i % 3 === 0 && w > 4 }));
      else [[-44.5, 6.4], [-37.5, 7], [-32.9, 2.2], [-14, 6], [7.3, 6.6], [21, 6.4], [27.6, 6.4], [34.2, 6.4], [41, 6.8]].forEach(([x, w], i) =>
        building(x, w - 0.15, 8 + rand() * 9, 8.6, 1, { roofSign: i % 3 === 0 && w > 4 }));
      building(-7.4, 6.3, 12, 10.2, 1, { shop: true, noBoard: true, noUpper: !!moonSign });
      building(14, 6.6, 11, 10.2, 1, { shop: true, noBoard: true });

      // ---------- 食べ物の店（たこ焼き・お好み焼き）：店の中が見える店先 ----------
      const balls = [];
      /** x：店の中心。店先の台は z = 8.05〜8.75、店員は台の後ろ（z = 9.3） */
      function foodShop(x, cloth, kind) {
        const f = face(x, 0, 8.4, Math.PI);
        f.glow(0xffd08a, 6, 2.7, 0, 1.35, -1.68);                                       // 明るい奥の壁
        [-3.1, 3.1].forEach((k) => f.solid(0x5a3c2a, 0.3, 3.2, 1.8, k, 1.6, -0.9));           // 左右の柱と壁
        f.solid(0x5a3c2a, 6.5, 0.4, 2.0, 0, 3.1, -0.8);                                      // はり（店の上の看板を受ける）
        f.solid(0x7a5236, 5.4, 0.92, 0.66, 0, 0.46, 0);                                      // 台
        f.glow(cloth, 5.42, 0.5, 0, 0.5, 0.355);                                         // 台の前の布
        f.solid(0x26262a, 2.6, 0.1, 0.6, 0, 0.97, 0);                                        // 鉄板
        for (let i = 0; i < 5; i++) f.flat(cloth, 1.02, 0.62, -2.3 + i * 1.15, 2.6, 0.225); // のれん
        // 棚：皿・ソースの入れ物（色だけ。商品名・マークなし）
        f.solid(0x7a5236, 5, 0.06, 0.3, 0, 1.75, -1.5);
        for (let i = 0; i < 8; i++) f.solid([0x5a2d16, 0xf2e3b6, 0x3f7d4f, 0xc8372d][i % 4], 0.18, 0.36, 0.18, -2.1 + i * 0.6, 1.96, -1.5);
        if (kind === 'takoyaki') {
          for (let i = 0; i < 18; i++) balls.push([x - 1.05 + (i % 9) * 0.26, 1.06, 8.24 + Math.floor(i / 9) * 0.28, 0.1]);
        } else {
          [-0.75, 0, 0.75].forEach((dx) => { // 鉄板のお好み焼き（平たい円の代わりに 8 角に重ねた箱）
            [0, Math.PI / 4].forEach((r) => bx(0xb9772f, 0.4, 0.07, 0.4, x + dx, 1.05, 8.4, r));
            bx(0x5a2d16, 0.3, 0.03, 0.3, x + dx, 1.1, 8.4, 0.4);
            bx(0xfff3d6, 0.26, 0.02, 0.04, x + dx, 1.125, 8.4, 0.3);
          });
        }
        // 持ち帰りの皿（舟）。見本を台の右に
        [1.75, 2.25].forEach((dx) => {
          f.solid(0xd9b27a, 0.4, 0.06, 0.24, dx, 0.96, 0.05);
          [-0.1, 0.1].forEach((e) => balls.push([x - dx + e, 1.04, 8.35, 0.075]));
        });
        for (let i = 0; i < 6; i++) lamp(i % 2 ? 0xfff1d8 : 0xff5a3c, x - 2.75 + i * 1.1, 3.02, 7.9, 0.8);
        const roofSign = face(x, 5.9, 10.2, Math.PI);                                        // 二階の壁の大きな絵
        roofSign.flat(0x33303a, 4.6, 2.5, 0, 0, 0.17);
        roofSign.glow(0xfff1d0, 4.3, 2.2, 0, 0, 0.21);
        PICS[kind](roofSign, 2.3, 0.24);
      }
      foodShop(14, 0xc8372d, 'takoyaki');
      foodShop(-7.4, 0x2f5d8a, 'okonomiyaki');

      // ---------- 劇場（架空の外観）：やぐら・絵の看板・提灯の列・のぼり ----------
      block(0xc9b89e, 12, 11, 10, -24, 5.5, 13.6);
      K.roofs([[13.6, 11.6, 2.6, -24, 11, 13.6]], mat(0x34323a));
      gl(0xffd08a, 4.6, 2.9, 0.06, -24, 1.5, 8.57);
      [-2.4, 0, 2.4].forEach((dx) => bx(0x5b2a22, 0.28, 3.2, 0.28, -24 + dx, 1.6, 8.4));
      bx(0x5b2a22, 12.6, 0.36, 1.6, -24, 4.3, 7.9);
      [-28.3, -19.7].forEach((px) => { // 絵の看板（山と日の抽象的な絵。実在の芝居の絵ではない）
        const f = face(px, 2.3, 8.5, Math.PI);
        f.solid(0x5b2a22, 2.6, 2.6, 0.1, 0, 0, 0.02);
        f.glow(0xf3e3bd, 2.3, 2.3, 0, 0, 0.105);
        f.disc(0xd1392c, 0.8, 0.8, 0.45, 0.5, 0.14);
        f.glow(0x3a6b4a, 2.3, 0.55, 0, -0.85, 0.145);
        f.glow(0x2f5d8a, 1.2, 0.5, -0.4, -0.4, 0.135);
      });
      for (let i = 0; i < 11; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -30 + i * 1.2, 3.78, 7.5, 0.9);
      // やぐら（芝居の小屋の上の囲い。布に丸の模様だけ）
      bx(0x5b2a22, 4.2, 0.2, 1.8, -24, 6.6, 8.3);
      bx(0x3b3f6b, 4.2, 1.3, 1.7, -24, 7.4, 8.3);
      [-1.2, 0, 1.2].forEach((dx) => discs.push([0.75, 0.75, 1, -24 + dx, 7.4, 7.42, Math.PI, 0xfff1d0]));
      [-2.05, 2.05].forEach((dx) => bx(0x7a5236, 0.12, 2.2, 0.12, -24 + dx, 7.6, 7.45));
      for (let i = 0; i < 6; i++) { // のぼり
        const x = i < 3 ? -31.6 + i * 0.75 : -17.9 + (i - 3) * 0.75;
        bx(0x4a3226, 0.05, 3.4, 0.05, x - 0.3, 1.7, 8.2);
        bx([0xc8372d, 0x2f5d8a, 0xd9a53a][i % 3], 0.55, 2.5, 0.04, x, 2.05, 8.2);
        bx(0xfff1d0, 0.4, 0.3, 0.06, x, 2.6, 8.2);
      }

      // ---------- 商店街：両側の店先・入口の門・頭の上の提灯 ----------
      const ALLEY = ['tea', 'noodles', 'skewer', 'okonomiyaki', 'note', 'takoyaki'];
      [-1, 1].forEach((k) => {
        const wall = k < 0 ? -4.25 : 4.05;
        if (k < 0) block(0x857b77, 5, 9.6, 10.5, wall - 2.55, 4.8, 15.55);                     // 店の建物（西はお好み焼きの店の奥から）
        else block(0x857b77, 5, 9.6, 12, wall + 2.55, 4.8, 14.8);
        (k < 0 ? [12.1, 15.5, 18.9] : [10.6, 14.2, 17.8]).forEach((z, i) => {
          const f = face(wall, 0, z, -k * Math.PI / 2);
          const n = i + (k > 0 ? 3 : 0);
          f.glow([0xffcf8a, 0xffdfae, 0xffc27a][i], 2.8, 2.2, 0, 1.2, 0.06);              // 明るい店の中
          f.solid(0x7a5236, 2.4, 0.8, 0.4, 0, 0.4, 0.28);                                     // 店先の台
          for (let g = 0; g < 4; g++) f.solid([0xe9c46a, 0xd1495b, 0x8cb369, 0xf4e3c1][(g + n) % 4], 0.4, 0.2, 0.28, -0.84 + g * 0.56, 0.9, 0.28);
          const cloth = [0xa8322a, 0x2f4f7f, 0x3a6b4a][n % 3];
          f.solid(cloth, 3.2, 0.12, 0.7, 0, 2.62, 0.34);
          for (let g = 0; g < 4; g++) f.flat(cloth, 0.62, 0.5, -1.02 + g * 0.68, 2.24, 0.32);
          f.flat(0x33303a, 3.1, 1.15, 0, 3.45, 0.11);                                   // 看板
          f.glow(BOARD[n % BOARD.length], 2.94, 1.0, 0, 3.45, 0.145);
          PICS[ALLEY[n]](face(wall, 3.45, z, -k * Math.PI / 2), 0.95, 0.18);
          f.lightBox(NEON[n % NEON.length], 0.14, 1.9, 0.7, 1.5, 5.2, 0.5);                        // 小さな縦の看板
          f.lightBox(0xfff6e0, 0.18, 1.6, 0.5, 1.5, 5.2, 0.5);
          f.flat(0x2e3442, 2.4, 1.0, -0.3, 6.6, 0.06);
          f.glow(0xffd98f, 0.9, 0.85, -0.7, 6.6, 0.095);
        });
      });
      // 門：柱と横の板。川の波の模様（オリジナル。商店街の名前・マークは入れない）
      [-3.85, 3.85].forEach((x) => bx(0xa8322a, 0.3, 5.2, 0.3, x, 2.6, 8.75));
      bx(0xa8322a, 8.2, 1.0, 0.3, 0, 5.1, 8.75);
      [8.95, 8.55].forEach((z) => {
        gl(0xfff1d0, 7.4, 0.7, 0.06, 0, 5.1, z);
        for (let i = 0; i < 9; i++) gl(i % 2 ? 0x47b5e6 : 0x2f7fa6, 0.6, 0.16, 0.1, -3 + i * 0.75, 4.98 + (i % 2) * 0.2, z);
      });
      [11.4, 15, 18.6].forEach((z) => { // 頭の上に渡した提灯
        bx(0x33303a, 8.2, 0.03, 0.03, 0, 4.7, z);
        for (let i = 0; i < 5; i++) lamp(i % 2 ? 0xfff1d8 : 0xff6a4d, -2.8 + i * 1.4, 4.4, z, 0.9);
      });
      // 商店街の南の端（出発点の後ろ）：突き当たりの店（モデルがあるときは、商店街がモデルの屋根の下で南へ続く）
      if (!model) building(0, 13, 9, 22.5, 1);

      // ---------- 川に映る看板の色（水面に置いた細い帯。光の計算なし） ----------
      const REF = [0x8a4a58, 0x8a7a48, 0x3f7f9c, 0x8a5a80, 0x4a8a74];
      for (let i = 0; i < (low ? 20 : 48); i++) {
        const north = i % 2 === 0;
        const wide = 1.6 + rand() * 3;
        const x = -42 + i * (low ? 4.2 : 1.75) + rand();
        floors.push([wide, 0.16 + rand() * 0.22, x, -0.87, north ? -12.6 + rand() * 3.6 : -3.4 - rand() * 3.6, REF[i % REF.length]]);
      }

      // ---------- 街灯・店先の提灯の柱 ----------
      for (let x = -32; x <= 32; x += 8) {
        if (Math.abs(x) < 4) continue;
        bx(0x2b2b30, 0.12, 3, 0.12, x, 1.5, 0.9);
        gl(0xfff0c8, 0.42, 0.42, 0.42, x, 3.1, 0.9);
      }
      [-11, 9.9].forEach((x) => {
        bx(0x4a3226, 0.14, 2.6, 0.14, x, 1.3, 7.8);
        lamp(0xff5a3c, x, 2.1, 7.5, 1.1);
      });

      // ---------- 案内板（柱つき）と店の上の板：文字の場所をあけ、絵だけを付ける ----------
      const arrows = [];
      FIELD.signs.forEach((s) => {
        const k = s.s || 1;
        const y = s.y || 1.75;
        const f = face(s.x, y, s.z, s.ry);
        if (s.post !== false) f.solid(0x6b4a32, 0.1, 1.5, 0.1, 0, 0.75 - y, 0);
        f.solid(0x6b4a32, 1.3 * k, 0.62 * k, 0.08, 0, 0, 0);
        f.glow(0xfff6e6, 1.16 * k, 0.5 * k, 0, 0, 0.05);
        // 文字用に左の 0.8m × 0.4m をあける（Codex2 の ctx.sign 待ち）。絵・矢印は右
        if (s.pic) PICS[s.pic](face(s.x + Math.cos(s.ry) * 0.36 * k, y, s.z - Math.sin(s.ry) * 0.36 * k, s.ry), 0.4 * k, 0.07);
        if (s.arrow) arrows.push(s);
      });
      const arrowMesh = inst(new T.ConeGeometry(0.16, 0.34, 3), M.vermilion, arrows.length);
      const local = new T.Matrix4();
      const world = new T.Matrix4();
      arrows.forEach((s, i) => {
        const rz = s.arrow === 'left' ? Math.PI / 2 : s.arrow === 'right' ? -Math.PI / 2 : 0;
        world.makeRotationY(s.ry).setPosition(s.x, 0, s.z);
        local.makeRotationZ(rz).setPosition(0.38, s.y || 1.75, 0.07);
        arrowMesh.setMatrixAt(i, local.premultiply(world));
      });

      // ---------- 人：脚・体・頭・髪の 4 回の描画。写真を撮る観光客はカメラを持つ ----------
      const extra = (p) => p.role === 'visitor' || p.role === 'vendor';
      const people = FIELD.people.filter((p, i) => !low || !extra(p) || i % 2 === 0);
      // 共通の K.person と同じ形を部位ごとにまとめる。
      const tint = new T.Color();
      function personPart(geometry, y, color, clothing) {
        const mesh = inst(geometry, mat(color), people.length);
        people.forEach((p, i) => {
          put(mesh, i, p.x, y, p.z, p.ry);
          if (clothing) mesh.setColorAt(i, tint.setHex(p[clothing]));
        });
      }
      if (!placed.length) {   // モデルを読めなかったときだけ、簡単な形で描く
        personPart(new T.CylinderGeometry(0.26, 0.3, 0.9, 8), 0.45, 0xffffff, 'bottom');
        personPart(new T.CylinderGeometry(0.22, 0.27, 0.7, 8), 1.25, 0xffffff, 'top');
        personPart(new T.SphereGeometry(0.17, 10, 8), 1.78, 0xe8c9a4);
        personPart(new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1.8, 0x2e2622);
        const cam = FIELD.people.find((p) => p.role === 'tourist');
        bx(0x2b2b2b, 0.3, 0.2, 0.15, cam.x + Math.sin(cam.ry) * 0.3, 1.4, cam.z + Math.cos(cam.ry) * 0.3, cam.ry);
      }

      // ---------- まとめて描く（地域ごとに 1 つの形に結合） ----------
      // 地域：商店街・西・中央・東・長い物（柵など）・地面。画面の外と霧の先の地域は描かれない。
      // 形に入れる順は、手前の細かい物 → 薄い面（表側から）→ 壁。地面は最後（見えない所を塗らない）
      const parts = [0, 1, 2, 3, 4, 5].map(() => ({ pos: [], col: [], idx: [] }));
      const zone = (x, z, size) => (size > 20 ? 4 : z > 8.8 && Math.abs(x) < 7 ? 0 : x < -11 ? 1 : x > 11 ? 3 : 2);
      const c = new T.Color();
      /** 面を 1 枚足す。pts は表から見て左回り */
      const poly = (k, pts, hex, bright) => {
        const g = parts[k];
        const n = g.pos.length / 3;
        c.setHex(hex).multiplyScalar(bright);
        pts.forEach((p) => { g.pos.push(p[0], p[1], p[2]); g.col.push(c.r, c.g, c.b); });
        for (let i = 2; i < pts.length; i++) g.idx.push(n, n + i - 1, n + i);
      };
      const EYE = 1.6; // 目の高さは一定なので、上に見えない上の面・下に見えない下の面は作らない
      const cube = ([w, h, d, x, y, z, ry, hex], self) => {
        const k = zone(x, z, Math.max(w, d));
        const [cs, sn] = [Math.cos(ry), Math.sin(ry)];
        const p = (dx, dy, dz) => [x + dx * w / 2 * cs + dz * d / 2 * sn, y + dy * h / 2, z - dx * w / 2 * sn + dz * d / 2 * cs];
        const b = (a) => (self ? 1 : shade(ry + a));
        poly(k, [p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1)], hex, b(0));
        poly(k, [p(1, -1, 1), p(1, -1, -1), p(1, 1, -1), p(1, 1, 1)], hex, b(Math.PI / 2));
        poly(k, [p(1, -1, -1), p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1)], hex, b(Math.PI));
        poly(k, [p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1)], hex, b(-Math.PI / 2));
        if (y + h / 2 < EYE) poly(k, [p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1)], hex, self ? 1 : 0.8);
        if (y - h / 2 > EYE) poly(k, [p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1)], hex, self ? 1 : 0.16);
      };
      const plate = ([w, h, , x, y, z, ry, hex, bright], round) => {
        const [cs, sn] = [Math.cos(ry), Math.sin(ry)];
        const p = (dx, dy) => [x + dx * w * cs, y + dy * h, z - dx * w * sn];
        const pts = round ? Array.from({ length: 10 }, (_, i) => p(Math.cos(i * Math.PI / 5) / 2, Math.sin(i * Math.PI / 5) / 2))
          : [p(-0.5, -0.5), p(0.5, -0.5), p(0.5, 0.5), p(-0.5, 0.5)];
        poly(zone(x, z, w), pts, hex, bright || 1);
      };
      /** 提灯：6 角の筒と下の面 */
      const lantern = ([x, y, z, s, hex]) => {
        const ring = (dy) => Array.from({ length: 6 }, (_, i) => [x + Math.sin(i * Math.PI / 3) * 0.24 * s, y + dy * s, z + Math.cos(i * Math.PI / 3) * 0.24 * s]);
        const [a, b] = [ring(-0.28), ring(0.28)];
        const k = zone(x, z, 0);
        for (let i = 0; i < 6; i++) { const j = (i + 1) % 6; poly(k, [a[i], a[j], b[j], b[i]], hex, i % 2 ? 0.9 : 1); }
        poly(k, a.slice().reverse(), hex, 0.7);
      };
      glow.forEach((b) => cube(b, true));
      lamps.forEach(lantern);
      lit.forEach((b) => cube(b, false));
      discs.reverse().forEach((b) => plate(b, true));
      quads.reverse().forEach((b) => plate(b));
      walls.forEach((b) => plate(b));
      floors.reverse().forEach(([w, d, x, y, z, hex]) =>
        poly(5, [[x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2]], hex, 0.8));

      // 素材は共通エンジンの ctx.basic から受け取り（破棄も共通の経路）、この地図の中だけで頂点の色を使う設定にする
      const painted = basic(0xfffffd);
      painted.vertexColors = true;
      parts.forEach((g, k) => {
        if (!g.idx.length) return;
        const geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.Float32BufferAttribute(g.pos, 3));
        geo.setAttribute('color', new T.Float32BufferAttribute(g.col, 3));
        geo.setIndex(g.idx);
        const m = new T.Mesh(geo, painted);
        m.renderOrder = k === 5 ? 6 : 2;
        add(m);
      });
      const ballMesh = inst(new T.SphereGeometry(1, 6, 4), mat(0xc98a3c), balls.length);
      balls.forEach(([x, y, z, r], i) => put(ballMesh, i, x, y, z, 0, r));
    }

    /**
     * 地図：出発点・歩ける場所・地点は現行の道頓堀と同じ（スタンプ・近道・案内の動きを変えない）。
     * 変えるのは通れない場所（人・案内板）、空の色（夕方）だけ。遠景は付けない（共通の検査で富士山だけの機能）。
     * points の view は到着したときの視点の案（Codex2 の R3 待ち。今のエンジンは読まない）：
     * yaw の向きで地点を見て、back（m）だけ手前に立つ
     */
    const WALK_BASE = [
      { rect: [-3.5, 7, 3.5, 20] },          // 戎橋へ向かう商店街
      { rect: [-34, 2, 34, 8] },             // 川に沿った通り（劇場・たこ焼きの店）
      { rect: [-2.6, -16.5, 2.6, 2.5] },     // 戎橋（左右は欄干）
      { rect: [-34, -2.6, 34, -0.2] },       // 川沿いの遊歩道（南の岸）
      { rect: [-12.5, -0.6, -10.5, 2.4] },   // 遊歩道へ下りる所（西）
      { rect: [10.5, -0.6, 12.5, 2.4] },     // 遊歩道へ下りる所（東）
      { rect: [-20, -16.5, 20, -13.4] }      // 北の岸の遊歩道
    ];
    // モデル（Blender）があるときの歩ける場所：戎橋筋を南へ、川に沿った通りを東西へのばし、北の心斎橋筋に入れる。
    // 橋・川・遊歩道・植え込み・列の数字は WALK_BASE のまま（tests/tour-check.js が確かめる）。tools/blender/fields/dotonbori.py と同じ
    const WALK_MODEL = [
      { rect: [-3.5, 7, 3.5, 47] }, { rect: [-56, 2, 56, 8] }, ...WALK_BASE.slice(2),
      { rect: [-3.5, -50, 3.5, -16] }       // 心斎橋筋（屋根のある商店街）
    ];
    const hasModel = () => !!(window.IJC.FieldModels && window.IJC.FieldModels.dotonbori);
    const layout = {
      get spawn() { return hasModel() ? { x: 0, z: 36, yaw: 0 } : { x: 0, z: 16, yaw: 0 }; },
      get fogFar() { return hasModel() ? 110 : 80; },
      sky: 0x6d7099,
      map: { roads: [{ rect: [-60, 49, 60, 57.5] }] },   // 第 5 期：地図（Space）に描く車道
      get walk() { return hasModel() ? WALK_MODEL : WALK_BASE; },
      solid,
      preload: () => (window.IJC.FieldModel ? Promise.all([window.IJC.FieldModel.load('dotonbori'), window.IJC.FieldModel.load('traffic')]).then((r) => r[0]) : Promise.resolve(null)),
      points: {
        ebisubashi: { x: 0, z: -8, view: { yaw: Math.PI / 2, back: 1.6, pitch: -0.05 } },
        riverwalk: { x: -17, z: -1.4, view: { yaw: -Math.PI / 2, back: 2, pitch: -0.05 } },
        theater: { x: -24, z: 5.6, view: { yaw: Math.PI, back: 3, pitch: 0.12 } },
        'takoyaki-shop': { x: 14, z: 5.6, view: { yaw: Math.PI, back: 2.2, pitch: 0 } }
      },
      field: FIELD,
      build
    };
    return layout;
  }

  window.IJC.Tourism3D.registerLayout('dotonbori', defineDotonbori);
})();
