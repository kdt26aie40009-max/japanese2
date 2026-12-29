/**
 * 共通 NPC（人物）を three.js で組み立てる。担当：Claude 3
 *
 * - 形と動きは npc-model.data.js（tools/blender/npc.py で Blender から書き出す。手で直さない）。
 * - 動き（kit.clips）：walk・idle と、その場の talk・photo・phone・shop・pray・serve（接客）・stock（品出し）。
 *   photo は両手でカメラを顔の前（約 1.5m）に、phone は右手でスマホを胸の前（約 1.24m）に構える形
 * - data の lod（遠く用の軽い形）と props（カメラ・スマホ・袋・リュック）は街の人（js/fields/field-model.js）だけが使う
 * - three.js の標準機能だけを使う（SkinnedMesh・Skeleton・AnimationMixer）。外部の読み込み器は要らない。
 * - 軽くするための仕組み
 *   - 形（位置・骨の重み・三角形）は全員で共有し、人ごとに持つのは色だけ
 *   - 骨（Skeleton）は「動きと位相」ごとに共有する（rig）。同じ rig の人は同じ動きで、描画は 1 人 1 回
 *   - 骨のテクスチャ（three.js が骨ごとに作る）は rig の数だけ。人の数に比例しない
 * - 使い方
 *     const kit = IJC.NpcModel.kit(T, own);           // own(x) は破棄する物の登録（任意）
 *     const walker = kit.rig('walk', 0.25);           // 動きと位相（0〜1）
 *     const npc = kit.make({ top: 0x3c6e9f, bottom: 0x30343a }, walker);
 *     scene.add(npc); npc.position.set(x, 0, z); npc.rotation.y = ry;  // ry = 0 で +Z を向く
 *     // 毎フレーム：kit.update(dt)。歩く人は kit.walkSpeed（m/秒）で前へ動かすと足がすべらない
 *     // 片付け：kit.dispose()（形・素材・骨のテクスチャ）。scene から外すのは呼ぶ側
 * - 動きを止める設定（prefers-reduced-motion）のときは kit.update が何もしない（その場で立った姿勢）
 */
(function () {
  'use strict';
  const IJC = (window.IJC = window.IJC || {});

  function kit(T, own) {
    const D = IJC.NpcModelData;
    if (!T || !D) throw new Error('NPC model not loaded');
    const keep = (x) => (own ? own(x) : x);
    const owned = [];
    const hold = (x) => { owned.push(x); return keep(x); };
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // ---------- 共有する形 ----------
    const n = D.pos.length / 3;
    const position = new T.Float32BufferAttribute(D.pos, 3);
    const si = new Uint16Array(n * 4);
    const sw = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { // データは 1 頂点に [骨 1, 骨 2, 重み 1, 重み 2]
      si[i * 4] = D.skin[i * 4];
      si[i * 4 + 1] = D.skin[i * 4 + 1];
      sw[i * 4] = D.skin[i * 4 + 2];
      sw[i * 4 + 1] = D.skin[i * 4 + 3];
    }
    const skinIndex = new T.Uint16BufferAttribute(si, 4);
    const skinWeight = new T.Float32BufferAttribute(sw, 4);
    const index = new T.Uint16BufferAttribute(D.index, 1);
    let normal = null;
    {
      const g = new T.BufferGeometry();
      g.setAttribute('position', position);
      g.setIndex(index);
      g.computeVertexNormals();
      normal = g.getAttribute('normal');
    }
    const material = hold(new T.MeshLambertMaterial({ vertexColors: true }));
    const bounds = new T.Sphere(new T.Vector3(0, 0.9, 0), 1.05);
    const lin = new T.Color();

    // ---------- 動き ----------
    const clips = {};
    Object.entries(D.clips).forEach(([name, c]) => {
      const tracks = D.bones.map((b, i) => new T.QuaternionKeyframeTrack(b.n + '.quaternion', c.times, c.q[i]));
      tracks.push(new T.VectorKeyframeTrack(D.bones[0].n + '.position', c.times, c.hips));
      clips[name] = new T.AnimationClip(name, c.times[c.times.length - 1], tracks);
    });

    function bones() {
      const list = D.bones.map((b) => {
        const bone = new T.Bone();
        bone.name = b.n;
        bone.position.fromArray(b.t);
        bone.quaternion.fromArray(b.q);
        return bone;
      });
      D.bones.forEach((b, i) => { if (b.p >= 0) list[b.p].add(list[i]); });
      list[0].updateMatrixWorld(true);
      return list;
    }

    // ---------- rig：骨と動きを共有する組 ----------
    const rigs = [];
    function rig(name, phase) {
      const list = bones();
      const skeleton = hold(new T.Skeleton(list));
      const mixer = new T.AnimationMixer(list[0]);
      const clip = clips[name] || clips.idle;
      const action = mixer.clipAction(clip);
      action.play();
      mixer.setTime((phase || 0) * clip.duration);
      list[0].updateMatrixWorld(true);
      const r = { name, root: list[0], skeleton, mixer, action };
      rigs.push(r);
      return r;
    }

    /**
     * 人を 1 人作る。colors：{ top, bottom, hair, skin, shoes, sleeve }（16 進の色。省略は既定の色）。
     * sleeve は腕（ひじから先と二の腕）の色：省略すると肌の色（半袖）。上着と同じ色にすると長袖
     */
    function make(colors, r) {
      const c = colors || {};
      const color = new Float32Array(n * 3);
      const pal = D.parts.map((p) => {
        const t = D.tint && D.tint[p];            // ほお・口：その人の肌の色に掛ける
        if (t) {
          if (c.skin == null) return D.palette[p];
          lin.set(c.skin);
          return [lin.r * t[0], lin.g * t[1], lin.b * t[2]];
        }
        const v = p === 'sleeve' && c.sleeve == null ? c.skin : c[p];
        if (v == null) return D.palette[p === 'sleeve' ? 'skin' : p];
        lin.set(v); // three.js の色は線形の値
        return [lin.r, lin.g, lin.b];
      });
      const shade = D.shade;   // 頂点ごとの明るさ（わきの下・襟元などの陰。0〜100）
      for (let i = 0; i < n; i++) {
        const k = shade ? shade[i] / 100 : 1;
        const q = pal[D.part[i]];
        color[i * 3] = q[0] * k;
        color[i * 3 + 1] = q[1] * k;
        color[i * 3 + 2] = q[2] * k;
      }
      const g = hold(new T.BufferGeometry());
      g.setAttribute('position', position);
      g.setAttribute('normal', normal);
      g.setAttribute('skinIndex', skinIndex);
      g.setAttribute('skinWeight', skinWeight);
      g.setAttribute('color', new T.BufferAttribute(color, 3));
      g.setIndex(index);
      g.boundingSphere = bounds.clone();
      const mesh = new T.SkinnedMesh(g, material);
      mesh.bindMode = T.DetachedBindMode; // 骨は人の外にあり、人の位置・向きは mesh で決める
      mesh.bind((r || rig('idle', 0)).skeleton, new T.Matrix4());
      mesh.boundingSphere = bounds.clone();
      mesh.name = 'npc';
      return mesh;
    }

    let still = false;
    function update(dt) {
      if (reduce) {
        if (!still) { rigs.forEach((r) => { r.mixer.setTime(0); r.root.updateMatrixWorld(true); }); still = true; }
        return;
      }
      rigs.forEach((r) => { r.mixer.update(dt); r.root.updateMatrixWorld(true); });
    }

    function dispose() {
      rigs.forEach((r) => r.mixer.stopAllAction());
      owned.forEach((x) => x.dispose && x.dispose());
      owned.length = 0;
      rigs.length = 0;
    }

    return { rig, make, update, dispose, walkSpeed: D.walkSpeed, clips: Object.keys(clips), triangles: D.index.length / 3 };
  }

  IJC.NpcModel = { kit };
})();
