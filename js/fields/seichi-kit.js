/**
 * 聖地巡礼の 3D ステージ共通（地図・高さ・階・立っている人・モデルの表示）。担当：Claude 2
 *
 * - js/features/tourism3d.js と js/fields/field-model.js のあと、各ステージの <ID>.layout.js と <ID>.js の前に読み込む。
 * - 地図は Blender のスクリプト（tools/blender/fields/seichi_kit.py の Spec）が js/fields/<ID>.layout.js に書き出す。
 *   ここの高さ（地形の格子＋平らな所・坂・階段）と歩ける所の計算は、Python の Spec.height / Spec.walkable と同じ。
 * - 階のある所（zones）では、いまの階の歩ける所だけ歩ける（lsolid はその階の家具など）。階段（link のある坂）を
 *   上り下りすると階が変わる（link の 2 つの階のどちらかにいるときだけ）。
 * - 造形はモデル（<ID>.model.js）。3D を開くときだけ読み込む。読み込めなかったときは、地形と道の簡単な形で歩ける。
 */
(function () {
  'use strict';
  const IJC = window.IJC;
  const E = IJC && IJC.Tourism3D;
  const F = IJC && IJC.FieldModel;
  IJC.SeichiLayouts = IJC.SeichiLayouts || {};

  function segT(seg, x, z) {
    const [ax, az, bx, bz] = seg;
    const dx = bx - ax, dz = bz - az;
    const l2 = dx * dx + dz * dz;
    const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
    return [t, Math.hypot(ax + dx * t - x, az + dz * t - z)];
  }
  /** 坂の上か：[t, 当たったか]。sq のある坂は端が丸くない（Python の _on_pad と同じ） */
  function onPad(p, x, z) {
    const [ax, az, bx, bz] = p.seg;
    const dx = bx - ax, dz = bz - az;
    const l2 = dx * dx + dz * dz;
    const raw = l2 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0;
    if (p.sq && (raw < 0 || raw > 1)) return [0, false];
    const [t, d] = segT(p.seg, x, z);
    return [t, d <= p.r];
  }
  function inPoly(poly, x, z) {
    let inside = false;
    for (let i = 0, n = poly.length; i < n; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[(i + 1) % n];
      if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside;
    }
    return inside;
  }
  function inShape(sh, x, z) {
    if (sh.rect) return x >= sh.rect[0] && x <= sh.rect[2] && z >= sh.rect[1] && z <= sh.rect[3];
    if (sh.poly) return inPoly(sh.poly, x, z);
    return segT(sh.seg, x, z)[1] <= sh.r;
  }

  /** 地形の格子（cm の整数）の高さ（Python の Spec.ground と同じ） */
  function groundOf(t) {
    if (!t) return () => 0;
    return (x, z) => {
      const fx = Math.min(Math.max((x - t.x0) / t.step, 0), t.nx - 1.000001);
      const fz = Math.min(Math.max((z - t.z0) / t.step, 0), t.nz - 1.000001);
      const i = Math.floor(fx), j = Math.floor(fz);
      const u = fx - i, v = fz - j, h = t.h, nx = t.nx;
      const a = h[j * nx + i], b = h[j * nx + i + 1], c = h[(j + 1) * nx + i], d = h[(j + 1) * nx + i + 1];
      return ((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v) / 100;
    };
  }

  /** 高さ（Python の Spec.height と同じ順：初めに当たった上書きを使い、なければ地形） */
  function heightOf(L) {
    const ground = groundOf(L.terrain);
    return (x, z, level) => {
      for (const p of L.pads) {
        if (p.level != null && p.level !== level) continue;
        if (p.ya != null) {
          const [t, hit] = onPad(p, x, z);
          if (hit) return p.ya + (p.yb - p.ya) * t;
        } else if (inShape(p, x, z)) return p.y;
      }
      return ground(x, z);
    };
  }

  /** 立っている人（顔は描かない簡単な形）を 1 つの形にまとめる（頂点の色で塗り分け） */
  function people(T, ctx, list, heightAt) {
    if (!list || !list.length) return;
    const parts = [];
    const color = new T.Color();
    list.forEach((p) => {
      const y0 = heightAt(p.x, p.z);
      const sit = p.sit ? -0.45 : 0;
      [[new T.CylinderGeometry(0.26, 0.3, 0.9, 8), 0.45, p.bottom], [new T.CylinderGeometry(0.22, 0.27, 0.7, 8), 1.25, p.top],
        [new T.SphereGeometry(0.17, 10, 8), 1.78, 0xe8c9a4],
        [new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1.8, p.hair || 0x2e2622]].forEach(([g0, y, c], k) => {
        const g = g0.toNonIndexed();
        g0.dispose();
        if (k === 0 && p.sit) g.scale(1, 0.5, 1);
        g.rotateY(p.face || 0);
        g.translate(p.x, y0 + y + (k ? sit : sit / 2), p.z);
        color.setHex(c);
        const n = g.attributes.position.count;
        const col = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b; }
        g.setAttribute('color', new T.BufferAttribute(col, 3));
        parts.push(g);
      });
    });
    let total = 0;
    parts.forEach((g) => { total += g.attributes.position.count; });
    const pos = new Float32Array(total * 3), nor = new Float32Array(total * 3), col = new Float32Array(total * 3);
    let o = 0;
    parts.forEach((g) => {
      pos.set(g.attributes.position.array, o * 3);
      nor.set(g.attributes.normal.array, o * 3);
      col.set(g.attributes.color.array, o * 3);
      o += g.attributes.position.count;
      g.dispose();
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('color', new T.BufferAttribute(col, 3));
    const mat = ctx.mat(0xfffffa); // この色の材質はここだけで使う（頂点の色を掛ける）
    mat.vertexColors = true;
    ctx.add(new T.Mesh(geo, mat));
  }

  /** モデルがないとき：地形の板と、歩ける所の帯（高さに合わせる） */
  function plain(T, ctx, L, heightAt, colors) {
    const t = L.terrain;
    const ground = groundOf(t);
    if (t) {
      const w = (t.nx - 1) * t.step, d = (t.nz - 1) * t.step;
      const g = new T.PlaneGeometry(w, d, t.nx - 1, t.nz - 1);
      g.rotateX(-Math.PI / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i) + t.x0 + w / 2, z = p.getZ(i) + t.z0 + d / 2;
        p.setXYZ(i, x, ground(x, z) - 0.05, z);
      }
      g.computeVertexNormals();
      ctx.add(new T.Mesh(g, ctx.mat(colors.ground || 0x8a9a6a)));
    }
    const mat = ctx.mat(colors.walk || 0x8f8d88);
    L.walk.forEach((sh) => {
      let ax, az, bx, bz, wdt;
      if (sh.rect) {
        const [x0, z0, x1, z1] = sh.rect;
        if (x1 - x0 >= z1 - z0) { ax = x0; bx = x1; az = bz = (z0 + z1) / 2; wdt = z1 - z0; } else { az = z0; bz = z1; ax = bx = (x0 + x1) / 2; wdt = x1 - x0; }
      } else if (sh.seg) {
        [ax, az, bx, bz] = sh.seg;
        wdt = sh.r * 2;
      } else return;
      const len = Math.hypot(bx - ax, bz - az);
      const n = Math.max(1, Math.ceil(len / 2));
      const g = new T.PlaneGeometry(wdt, Math.max(len, 0.01), 1, n);
      g.rotateX(-Math.PI / 2);
      const ry = Math.atan2(bx - ax, bz - az);
      g.rotateY(ry);
      g.translate((ax + bx) / 2, 0, (az + bz) / 2);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i), sh.level || 1) + 0.03);
      g.computeVertexNormals();
      ctx.add(new T.Mesh(g, mat));
    });
  }

  /**
   * ステージを登録する。opts:
   *  - seed・touchKeep：F.draw に渡す
   *  - water：['water:river'] のような、先に描く（遠くの景色を隠さない）水面の名前
   *  - backdropEye：目の高さ（m）。あると遠くの景色（far:）の高さを歩く人の目の高さに合わせて動かす
   *    （谷の底と台地のように高さの違う所を歩くステージ用。far: は目の高さを 0 として作る）
   *  - colors：{ ground, walk }（モデルがないときの色）
   *  - init(S)・build(T, scene, ctx, api)・update(dt, S, pos, api)・blocked(x, z, S)：ステージ固有の動き
   */
  function stage(ID, opts) {
    const L = IJC.SeichiLayouts[ID];
    if (!E || !L) return null;
    opts = opts || {};
    const model = () => (IJC.FieldModels || {})[ID] || null;
    const height = heightOf(L);
    const zones = L.zones || [];
    const links = L.pads.filter((p) => p.link);
    let S = null;
    let makeKit = null;
    let farInner = null;
    const inZone = (x, z) => zones.length > 0 && zones.some((zn) => inShape(zn, x, z));
    const levelAt = (x, z) => (S && inZone(x, z) ? S.level : 1);
    const heightAt = (x, z) => height(x, z, levelAt(x, z));
    function reset() {
      S = { level: 1, player: { x: L.spawn.x, z: L.spawn.z }, t: 0 };
      if (opts.init) opts.init(S);
    }
    reset();
    const api = { L, model, heightAt, height, inShape, get S() { return S; } };
    /** 階段（link）の真ん中を上へ越えたら上の階、下へ越えたら下の階（Python の Spec.cross_level と同じ） */
    function crossLevel(level, x0, z0, x1, z1) {
      for (const p of links) {
        const [t0, h0] = onPad(p, x0, z0);
        const [t1, h1] = onPad(p, x1, z1);
        if (!h0 || !h1) continue;
        if (level === p.link[0] && t0 <= 0.5 && t1 > 0.5) return p.link[1];
        if (level === p.link[1] && t0 >= 0.5 && t1 < 0.5) return p.link[0];
      }
      return level;
    }

    const layout = {
      spawn: L.spawn,
      fogFar: L.fogFar,
      sky: L.sky,
      walk: L.walk,
      solid: L.solid,
      points: L.points,
      heightAt,
      blocked(x, z) {
        if (inZone(x, z)) {
          if (!L.walk.some((s) => (s.level || 1) === S.level && inShape(s, x, z))) return true;
          if ((L.lsolid || []).some((s) => s.level === S.level && inShape(s, x, z))) return true;
        }
        return !!(opts.blocked && opts.blocked(x, z, S));
      },
      /**
       * 試験用：階 level で (x0, z0) から (x1, z1) へ一歩進んだあとの階。歩けなければ 0
       * （橋の上と下の河原のように、階を数えないと行けるかどうか分からない地図のため。遊ぶときは使わない）
       */
      walkStep(level, x0, z0, x1, z1) {
        if (!S) reset();
        const lv = zones.length ? crossLevel(level, x0, z0, x1, z1) : 1;
        const keep = S.level;
        S.level = lv;
        const ok = E.canWalk(layout, x1, z1);
        S.level = keep;
        return ok ? lv : 0;
      },
      preload: () => (F ? F.load(ID) : Promise.resolve(null)),
      build(T, scene, ctx) {
        reset();
        if (scene.fog && L.fogNear) scene.fog.near = L.fogNear;
        const m = model();
        if (m && F) {
          F.draw(T, scene, ctx, m, { seed: opts.seed || 7, touchKeep: opts.touchKeep || {} });
          (opts.water || []).forEach((name) => {
            if (!m.meshes[name]) return;
            const paint = ctx.basic(0xfffffd);
            paint.vertexColors = true;
            const w = new T.Mesh(F.geometry(T, m, name), paint);
            w.renderOrder = -20;
            ctx.add(w);
          });
        } else {
          plain(T, ctx, L, height, opts.colors || {});
        }
        people(T, ctx, L.people, heightAt);
        api.kit = makeKit ? makeKit(T, ctx) : null;
        if (opts.build) opts.build(T, scene, ctx, api);
      },
      update(dt, now, pos) {
        if (!S) return;
        S.t += dt;
        const px = S.player.x, pz = S.player.z;
        if (Math.hypot(pos.x - px, pos.z - pz) > 3) {
          S.level = 1;   // 地点へ移動したとき（地点と出発点はどれも 1 階）
        } else {
          S.level = crossLevel(S.level, px, pz, pos.x, pos.z);
        }
        S.player.x = pos.x;
        S.player.z = pos.z;
        if (farInner && farInner.parent) {
          farInner.position.y = (heightAt(pos.x, pos.z) + opts.backdropEye) / (farInner.parent.scale.x || 1);
        }
        if (opts.update) opts.update(dt, S, pos, api);
      },
      backdrop(T, ctx) {
        const m = model();
        if (!m || !F) return new T.Group();
        const g = F.backdrop(T, ctx, m);
        if (!opts.backdropEye) return g;
        const outer = new T.Group();   // エンジンが大きさと横の位置を決める。中の高さはここで目に合わせる
        outer.add(g);
        farInner = g;
        g.position.y = (heightAt(L.spawn.x, L.spawn.z) + opts.backdropEye) / 1.4;
        return outer;
      },
      /** テスト用：いまの階など */
      state: () => S && Object.assign({ level: S.level }, opts.state ? opts.state(S) : {})
    };
    E.registerLayout(ID, (kit) => { makeKit = kit.makeKit; return layout; });
    return layout;
  }

  IJC.SeichiKit = { stage, inShape, segT, groundOf, heightOf, people };
})();
