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

  /** 形の一覧を 4 m 四方の区画に分け、(x, z) の区画にかかる形だけを元の順で返す関数を作る（毎フレーム何度も呼ぶため） */
  const EMPTY = [];
  function cellIndex(shapes) {
    const cells = new Map();
    shapes.forEach((sh) => {
      let b = sh.rect;
      if (!b) {
        const pts = sh.poly || [[sh.seg[0], sh.seg[1]], [sh.seg[2], sh.seg[3]]], r = sh.poly ? 0 : sh.r;
        const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
        b = [Math.min(...xs) - r, Math.min(...zs) - r, Math.max(...xs) + r, Math.max(...zs) + r];
      }
      for (let i = Math.floor(b[0] / 4); i <= Math.floor(b[2] / 4); i++) {
        for (let j = Math.floor(b[1] / 4); j <= Math.floor(b[3] / 4); j++) {
          const k = i * 65536 + j, list = cells.get(k);
          if (list) list.push(sh); else cells.set(k, [sh]);
        }
      }
    });
    return (x, z) => cells.get(Math.floor(x / 4) * 65536 + Math.floor(z / 4)) || EMPTY;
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

  /** 階段の上の割合 t → 段の踏み面の高さの割合（Python の _tread と同じ。段の初めの 35% で上がる） */
  function tread(t, n, up) {
    if (!up) return 1 - tread(1 - t, n, true);
    const k = Math.min(Math.floor(t * n), n - 1);
    return (k + Math.min(1, (t * n - k) / 0.35)) / n;
  }
  function boundsOf(sh) {
    if (sh.rect) return sh.rect;
    if (sh.poly) {
      const xs = sh.poly.map((p) => p[0]), zs = sh.poly.map((p) => p[1]);
      return [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
    }
    const [ax, az, bx, bz] = sh.seg;
    return [Math.min(ax, bx) - sh.r, Math.min(az, bz) - sh.r, Math.max(ax, bx) + sh.r, Math.max(az, bz) + sh.r];
  }
  /** 8 m の格子の索引（形の順番は元のまま）。毎フレームの高さの計算で、近くの形だけを見る */
  function indexOf(list) {
    const g = new Map();
    list.forEach((sh) => {
      const b = boundsOf(sh);
      for (let i = Math.floor(b[0] / 8); i <= Math.floor(b[2] / 8); i++) {
        for (let j = Math.floor(b[1] / 8); j <= Math.floor(b[3] / 8); j++) {
          const k = i * 4096 + j;
          if (!g.has(k)) g.set(k, []);
          g.get(k).push(sh);
        }
      }
    });
    const none = [];
    return (x, z) => g.get(Math.floor(x / 8) * 4096 + Math.floor(z / 8)) || none;
  }

  /** 高さ（Python の Spec.height と同じ順：初めに当たった上書きを使い、なければ地形。縁石のある歩道は kerbs の分だけ高い） */
  function heightOf(L) {
    const ground = groundOf(L.terrain);
    const near = indexOf(L.pads);
    const kerbs = indexOf(L.kerbs || []);
    const base = (x, z, level) => {
      let sw = 0, sy = 0;
      for (const p of near(x, z)) {
        if (p.level != null && p.level !== level) continue;
        if (p.ya != null) {
          const [t, hit] = onPad(p, x, z);
          if (!hit) continue;
          if (!(p.n || p.sq || p.link || p.level != null)) {
            // ふつうの道：重なる道どうしは、真ん中に近いほど強くまぜる（交差点で段にならない）
            const q = 1 - segT(p.seg, x, z)[1] / p.r, w = (p.top ? 30 * Math.min(1, 3 * q) : q * q) + 1e-4;
            sw += w;
            sy += w * (p.ya + (p.yb - p.ya) * t);
          } else if (!sw) return p.ya + (p.yb - p.ya) * (p.n ? tread(t, p.n, p.yb >= p.ya) : t);
        } else if (!sw && inShape(p, x, z)) return p.y;
      }
      return sw ? sy / sw : ground(x, z);
    };
    return (x, z, level) => {
      let h = 0;
      if (level === 1 || level == null) {
        for (const k of kerbs(x, z)) {
          const d = segT(k.seg, x, z)[1];
          if (d <= k.a) { h = 0; break; }
          if (d <= k.r) h = k.h;
        }
      }
      return base(x, z, level) + h;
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
      if (sh.lawn) return;                                        // 芝生など：地形の板がそのまま見える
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
    // 計算の高さを、モデルの実際の面（歩道の縁・石段）に合わせる（足が埋まる・浮くのを防ぐ）
    const plainHeight = heightOf(L);
    const height = (x, z, level) => {
      const h = plainHeight(x, z, level);
      return F && F.snap ? F.snap(model(), x, z, h, 0.5) : h;
    };
    const zones = L.zones || [];
    const links = L.pads.filter((p) => p.link);
    let S = null;
    let makeKit = null;
    let farInner = null;
    let townsfolk = null, cars = null;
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
          // 細部（'d:'：窓わく・室外機・雨どいなど）は F.draw が近くだけ描く（ここで重ねて描かない）
        } else {
          plain(T, ctx, L, height, opts.colors || {});
        }
        // 座っている人は簡単な形のまま。立っている人と町の人は共通の人物モデル（crowd）
        const sitters = (L.people || []).filter((p) => p.sit);
        people(T, ctx, sitters, heightAt);
        const C = L.crowd || {};
        const spots = (L.people || []).filter((p) => !p.sit).map((p) => ({ x: p.x, z: p.z, ry: p.face || 0, act: p.act || 'talk',
          role: p.role || 'local', top: p.top, bottom: p.bottom, who: p.who, level: p.level,
          y: p.level > 1 ? height(p.x, p.z, p.level) : undefined }))
          .concat(C.spots || []);
        const co = opts.crowd || {};
        // 人が多い所：目的地（作品の場面の場所・駅・社寺）のまわり 25 m
        const busy = ((L.map && L.map.dest) || []).map((d) => ({ rect: [d.x - 25, d.z - 25, d.x + 25, d.z + 25], k: d.kind === 'anime' ? 2.5 : 1.8 }));
        townsfolk = co === false ? null : townCrowd(T, scene, ctx, {
          shapes: L.walk.filter((sh) => !sh.lawn), solid: L.solid, busy, height, spots, roads: (L.map && L.map.roads) || [], walkers: co.walkers != null ? co.walkers : (C.walkers || 12),
          maxVisible: co.maxVisible || C.maxVisible || 22, seed: co.seed || 5, students: !!co.students,
          focus: [[L.spawn.x, L.spawn.z]].concat(Object.values(L.points || {}).map((q) => [q.x, q.z])), radius: co.radius || 75, hi: co.hi,
          wear: co.wear, visible: co.visible ? (a, camera) => co.visible(a, camera, S, api) : undefined
        });
        api.crowd = townsfolk;
        // 車・信号・横断歩道と撮影の位置（town_prep.py のデータ）
        cars = traffic(T, ctx, L.traffic, (x, z) => height(x, z, 1));
        shotMarks(T, ctx, L.shots, height);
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
        if (townsfolk) townsfolk.update(dt, pos);
        if (cars) cars.update(dt, pos);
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
      state: () => S && Object.assign({ level: S.level, crowd: townsfolk ? townsfolk.state() : null, traffic: cars ? cars.state() : null },
        opts.state ? opts.state(S) : {})
    };
    E.registerLayout(ID, (kit) => { makeKit = kit.makeKit; return layout; });
    return layout;
  }

  // ---------------------------------------------------------------------------------------------
  // 町の人（通行人・観光客・店の人・買い物の人）。共通の人物モデル（IJC.NpcModel、担当 Claude 3）を使い、置き方と動きはここ
  // ---------------------------------------------------------------------------------------------
  // - 歩く人：歩ける所の線（seg）をつないだ道の網の上を、左側（日本の歩道の習慣）を歩く。分かれ道で道を選び、ときどき立ち止まる。
  //   連れ（家族・友だち）は先の人の横を一緒に歩く。遊ぶ人の前に来ると止まって待つ
  // - 立っている人：act で動きを決める。talk（立ち話：向き合って体を少し揺らす）・photo（写真：カメラを顔の前へ上げ下げ）・
  //   phone（スマートフォン）・shop（店の前で品物を見る・手に袋）・clerk（店の人：前かけ）・look（見回す）・wait（待つ）・
  //   pray（お参り：社の方を向いて静かに立つ）。共通モデルにその名前の動きがあれば使い、なければ立った姿勢＋ここの小さな動き
  // - 軽くする：遊ぶ人に近い人から maxVisible 人だけ描く（1 人 1 回の描画）。小物（カメラ・袋など）は種類ごとに 1 回の描画
  // - 当たり判定はない（人が道をふさがない）。人の顔・服に実在の人物・キャラクターを似せない
  const CROWD_TOPS = {
    local: [0x5b6573, 0x7a6a58, 0x3f4a5c, 0x8a8a84, 0x6b5a4e, 0x4e5f52, 0xa39c8f, 0x2f3640],
    tourist: [0xc0563f, 0x3f7cb0, 0xe0a83a, 0x5aa070, 0xd27c96, 0xf0ebe0, 0x7b5fa8, 0x2f8f9a],
    student: [0x2c3446, 0xf2f0ea],
    clerk: [0xf2efe6, 0x3c5f8a, 0x8b2f2a, 0x2f3a33],
    staff: [0x2f6f9f, 0x3d6b4a]
  };
  const CROWD_BOTTOMS = [0x30343a, 0x3a3a46, 0x4a4440, 0x5c5248, 0x26303f, 0x6f6a60, 0x8a7d6a];
  const CROWD_HAIR = [0x231d1a, 0x2e2622, 0x3b2c22, 0x15120f, 0x5a4636, 0x8c8a86];
  /** 人物の表示の設定（Claude 3 の IJC.Tourism3D.peopleLevel / peopleShare）：1（多い）・0.35（少ない）・0（なし）。古い版では 1 */
  function peopleShare() {
    const E = window.IJC && IJC.Tourism3D;
    if (!E || typeof E.peopleLevel !== 'function') return 1;
    const lv = E.peopleLevel();
    if (typeof E.peopleShare === 'function') return E.peopleShare(lv);
    return lv === 'none' ? 0 : lv === 'few' ? 0.35 : 1;
  }

  function crowdRng(seed) {
    let s = (seed >>> 0) || 1;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }

  /**
   * 町の人を作る。o:
   *  - shapes：歩ける所（seg のものを道の網にする。level があればその階）
   *  - height(x, z, level)：高さ
   *  - spots：[{ x, z, ry, act, role, level, kid, top, bottom }]（立っている人）
   *  - walkers：歩く人の数（連れを含めない）。focus：[[x, z], …] のまわり radius m の道だけを歩く
   *  - maxVisible：一度に描く人の数（画質が low のときは自動で減らす）。seed：並びの乱数
   *  - blockedAt(x, z)：歩く人が入らない所（踏切が閉まっているなど。任意）
   * 返り値：{ update(dt, pos), state() }
   */
  function crowd(T, scene, ctx, o) {
    if (!IJC.NpcModel || !IJC.NpcModelData) return null;
    const low = ctx.quality === 'low';
    const rnd = crowdRng(o.seed || 11);
    const pick = (a) => a[Math.floor(rnd() * a.length) % a.length];
    const owned = [];
    const kit = IJC.NpcModel.kit(T, (x) => { owned.push(x); return x; });
    const has = (name) => kit.clips.indexOf(name) >= 0;
    // 骨と動きは「動き × 位相」ごとに共有（4 つの位相でばらつかせる）
    const rigs = {};
    const rigOf = (name, k) => {
      const clip = has(name) ? name : (name === 'walk' ? 'walk' : 'idle');
      const key = clip + k;
      if (!rigs[key]) rigs[key] = kit.rig(clip, k / 4 + 0.07);
      return rigs[key];
    };
    const people = [];
    function person(role, kid, fix) {
      const tops = CROWD_TOPS[role] || CROWD_TOPS.local;
      const colors = { top: pick(tops), bottom: pick(CROWD_BOTTOMS), hair: pick(CROWD_HAIR) };
      if (role === 'student') colors.bottom = 0x2c3446;
      if (fix && fix.top != null) colors.top = fix.top;
      if (fix && fix.bottom != null) colors.bottom = fix.bottom;
      const k = Math.floor(rnd() * 4);
      const mesh = kit.make(colors, rigOf('idle', k));
      if (kid) mesh.scale.setScalar(0.72);
      mesh.visible = false;
      scene.add(mesh);
      const p = { mesh, role, kid: !!kid, k, x: 0, z: 0, y: 0, ry: 0, level: 1, props: [], phase: rnd() * 6.28, clip: 'idle',
        rank: rnd(), keep: role === 'clerk' || role === 'staff' || !!(fix && fix.keep) };
      people.push(p);
      return p;
    }
    function setClip(p, name) {
      if (p.clip === name) return;
      p.clip = name;
      p.mesh.skeleton = rigOf(name, p.k).skeleton;
    }

    // ---------- 小物（種類ごとに 1 つの InstancedMesh。色は人ごと） ----------
    const PROP = {
      camera: [[0.13, 0.085, 0.07, 0, 0, 0]],
      phone: [[0.075, 0.14, 0.012, 0, 0, 0]],
      bag: [[0.26, 0.3, 0.11, 0, 0, 0], [0.02, 0.12, 0.02, -0.08, 0.2, 0], [0.02, 0.12, 0.02, 0.08, 0.2, 0]],
      backpack: [[0.3, 0.38, 0.15, 0, 0, 0]],
      apron: [[0.36, 0.58, 0.018, 0, 0, 0]]
    };
    const AT = {   // 人の足元からの位置（x：右、y：上、z：前）。h は上げ下げする物の上げた高さ
      camera: [0, 1.5, 0.24], phone: [0.06, 1.24, 0.27], bag: [0.3, 0.62, 0.02], backpack: [0, 1.17, -0.21], apron: [0, 0.98, 0.17]
    };
    const PROP_COL = { camera: [0x1c1c1e, 0x3a3a3c, 0xd9d6cf], phone: [0x1c1c1e, 0x8a8f96, 0xd9c7b8],
      bag: [0xe7dcc6, 0xb43a32, 0x3d6c9a, 0x2f2f2f, 0xd9b46a], backpack: [0x2f3b4c, 0x4c5a3a, 0x8c2f2a, 0x1f1f22, 0xc98a2b],
      apron: [0x2b3a55, 0x7a2d26, 0x3b4a3a, 0x5a4636] };
    const propMesh = {};
    const propUse = {};
    const white = ctx.mat(0xfefefe);
    function propGeo(parts) {
      const gs = parts.map(([w, h, d, x, y, z]) => { const g = new T.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); return g; });
      let n = 0;
      gs.forEach((g) => { n += g.attributes.position.count; });
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
      let off = 0;
      gs.forEach((g) => { pos.set(g.attributes.position.array, off * 3); nor.set(g.attributes.normal.array, off * 3); off += g.attributes.position.count; g.dispose(); });
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
      return geo;
    }
    function giveProp(p, kind) {
      p.props.push({ kind, col: pick(PROP_COL[kind]) });
      propUse[kind] = (propUse[kind] || 0) + 1;
    }

    // ---------- 道の網 ----------
    const R = o.radius || 75;
    const focus = o.focus || [];
    const nearFocus = (x, z) => !focus.length || focus.some(([fx, fz]) => Math.hypot(fx - x, fz - z) < R);
    const segs = [];
    (o.shapes || []).forEach((sh) => {
      if (!sh.seg || sh.r < 0.75) return;
      const [ax, az, bx, bz] = sh.seg;
      const len = Math.hypot(bx - ax, bz - az);
      if (len < 0.8) return;
      const lv = sh.level || 1;
      segs.push({ a: [ax, az], b: [bx, bz], len, r: sh.r, level: lv, ok: nearFocus((ax + bx) / 2, (az + bz) / 2),
        ha: o.height(ax, az, lv), hb: o.height(bx, bz, lv), next: [[], []] });
    });
    // 端どうしが 1.2 m 以内・高さの差が 0.6 m 以内ならつながっている
    for (let i = 0; i < segs.length; i++) {
      for (let j = 0; j < segs.length; j++) {
        if (i === j) continue;
        const A = segs[i], B = segs[j];
        [[A.a, A.ha], [A.b, A.hb]].forEach(([pa, ha], ea) => {
          [[B.a, B.ha], [B.b, B.hb]].forEach(([pb, hb], eb) => {
            if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) < 1.2 && Math.abs(ha - hb) < 0.6) A.next[ea].push([j, eb]);
          });
        });
      }
    }
    const usable = segs.map((s, i) => i).filter((i) => segs[i].ok && segs[i].len > 2);

    // ---------- 歩く人 ----------
    const walkers = [];
    function placeOnSeg(w) {
      const s = segs[w.seg];
      const ux = (s.b[0] - s.a[0]) / s.len, uz = (s.b[1] - s.a[1]) / s.len;
      const dir = w.dir;
      const t = dir > 0 ? w.t : s.len - w.t;
      const cx = s.a[0] + ux * t, cz = s.a[1] + uz * t;
      // 進む向きの左（three.js：+x 東・+z 南。向き (dx, dz) の左は (dz, -dx)）
      const dx = ux * dir, dz = uz * dir;
      const off = Math.min(w.off, Math.max(0.15, s.r - 0.4));
      return [cx + dz * off, cz - dx * off, Math.atan2(dx, dz), s.level, dx, dz];
    }
    function nextSeg(w) {
      const s = segs[w.seg];
      const end = w.dir > 0 ? 1 : 0;
      let opts2 = s.next[end].filter(([j]) => segs[j].ok);
      if (!opts2.length) opts2 = s.next[end];
      if (!opts2.length) { w.dir = -w.dir; w.t = 0; return; }
      const [j, e] = opts2[Math.floor(w.random() * opts2.length) % opts2.length];
      w.seg = j;
      w.dir = e === 0 ? 1 : -1;
      w.t = 0;
    }
    const nWalk = Math.min(usable.length ? (low ? Math.ceil((o.walkers || 12) * 0.5) : (o.walkers || 12)) : 0, 40);
    for (let i = 0; i < nWalk; i++) {
      const role = rnd() < 0.5 ? 'tourist' : (o.students && rnd() < 0.3 ? 'student' : 'local');
      const lead = person(role, false);
      const si = usable[Math.floor(rnd() * usable.length) % usable.length];
      const w = { p: lead, seg: si, dir: rnd() < 0.5 ? 1 : -1, t: rnd() * segs[si].len, off: 0.35 + rnd() * 0.9,
        speed: kitSpeed() * (0.9 + rnd() * 0.2), wait: rnd() * 2, mates: [], random: crowdRng(Math.floor(rnd() * 1e9)) };
      if (role === 'tourist') giveProp(lead, rnd() < 0.55 ? 'backpack' : 'bag');
      else if (rnd() < 0.35) giveProp(lead, 'bag');
      // 連れ：観光客の 4 割は 2 人、家族は子ども
      if (rnd() < (role === 'tourist' ? 0.4 : 0.2)) {
        const kid = rnd() < 0.3;
        const m = person(kid ? 'tourist' : role, kid);
        if (!kid && rnd() < 0.4) giveProp(m, 'bag');
        w.mates.push(m);
      }
      walkers.push(w);
    }
    function kitSpeed() { return kit.walkSpeed || 1.05; }

    // ---------- 立っている人 ----------
    const standers = [];
    (o.spots || []).forEach((s) => {
      if (low && s.extra) return;
      const p = person(s.role || (s.act === 'clerk' ? 'clerk' : 'tourist'), s.kid, s);
      p.x = s.x; p.z = s.z; p.ry = s.ry || 0; p.level = s.level || 1;
      p.act = s.act || 'wait';
      p.y = o.height(p.x, p.z, p.level);
      if (p.act === 'photo') giveProp(p, 'camera');
      if (p.act === 'phone' || (p.act === 'wait' && rnd() < 0.5)) giveProp(p, 'phone');
      if (p.act === 'shop') giveProp(p, 'bag');
      if (p.act === 'clerk') giveProp(p, 'apron');
      if (p.role === 'tourist' && p.act !== 'photo' && rnd() < 0.4) giveProp(p, 'backpack');
      setClip(p, { talk: 'talk', photo: 'photo', phone: 'phone', shop: 'idle', clerk: 'idle', pray: 'idle' }[p.act] || 'idle');
      standers.push(p);
    });

    Object.keys(propUse).forEach((kind) => {
      const m = new T.InstancedMesh(propGeo(PROP[kind]), white, propUse[kind]);
      m.count = 0;
      m.frustumCulled = false;
      m.name = 'crowd-' + kind;
      scene.add(m);
      propMesh[kind] = m;
    });
    // 片付け：エンジンは画面を閉じるとき scene の形（geometry）を捨てる。そのときに骨のテクスチャと素材も捨てる
    const keeper = new T.Object3D();
    keeper.name = 'crowd-dispose';
    keeper.geometry = { dispose() { kit.dispose(); } };
    scene.add(keeper);

    const maxVisible = Math.max(4, low ? Math.min(8, o.maxVisible || 22) : (o.maxVisible || 22));
    const NEAR = low ? 40 : 62;
    const m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), v3 = new T.Vector3(), sc = new T.Vector3(), off4 = new T.Matrix4();
    const tint = new T.Color();
    let clock = 0, sortT = 0, shown = 0;
    const heading = (a, b, k) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * k; };

    function update(dt, pos) {
      clock += dt;
      kit.update(dt);
      // 歩く人
      for (const w of walkers) {
        const p = w.p;
        if (w.wait > 0) {
          w.wait -= dt;
          setClip(p, 'idle');
          w.mates.forEach((m) => setClip(m, 'idle'));
        } else {
          let [x, z, , , dx, dz] = placeOnSeg(w);
          const ahead = (pos.x - x) * dx + (pos.z - z) * dz;
          const blocked = (Math.hypot(pos.x - x, pos.z - z) < 1.1 && ahead > 0) ||
            (o.blockedAt && o.blockedAt(x + dx * 0.8, z + dz * 0.8));
          if (blocked) {
            setClip(p, 'idle');
            w.mates.forEach((m) => setClip(m, 'idle'));
          } else {
            setClip(p, 'walk');
            w.mates.forEach((m) => setClip(m, 'walk'));
            w.t += w.speed * dt;
            if (w.t >= segs[w.seg].len) {
              w.t -= segs[w.seg].len;
              nextSeg(w);
              if (w.random() < 0.1) w.wait = 1.5 + w.random() * 4;   // 分かれ道で立ち止まる（地図を見る・店を見る）
            }
          }
        }
        const [x, z, ry, lv, dx, dz] = placeOnSeg(w);
        p.x = x; p.z = z; p.level = lv;
        p.ry = heading(p.ry, ry, Math.min(1, dt * 6));
        p.y = o.height(x, z, lv);
        w.mates.forEach((m, i) => {
          const side = w.off > 0.6 ? -0.6 : 0.6;
          m.x = x + dz * side * (i + 1) - dx * 0.25; m.z = z - dx * side * (i + 1) - dz * 0.25;
          m.level = lv; m.ry = p.ry; m.y = o.height(m.x, m.z, lv);
        });
      }
      // 立っている人の小さな動き
      for (const p of standers) {
        const t = clock + p.phase;
        let ry = p.baseRy == null ? (p.baseRy = p.ry) : p.baseRy;
        const dPlayer = Math.hypot(pos.x - p.x, pos.z - p.z);
        if (p.act === 'talk' && !has('talk')) ry += Math.sin(t * 0.9) * 0.12;
        else if (p.act === 'look') ry += Math.sin(t * 0.35) * 0.7;
        else if (p.act === 'shop') ry += Math.sin(t * 0.25) * 0.35;
        else if (p.act === 'clerk') ry += (Math.sin(t * 0.18) > 0.85 ? Math.PI * 0.4 : 0);
        if (dPlayer < 2.2 && p.act !== 'pray' && p.act !== 'photo') ry = Math.atan2(pos.x - p.x, pos.z - p.z);  // 近くに来た人を見る
        p.ry = heading(p.ry, ry, Math.min(1, dt * 3));
        p.lift = p.act === 'photo' ? (Math.sin(t * 0.7) > -0.2 ? 1 : 0) : 1;
      }
      // 描く人：近い順に maxVisible 人（0.25 秒ごとに選び直す）
      sortT -= dt;
      if (sortT <= 0) {
        sortT = 0.25;
        // 人物の表示の設定（多い・少ない・なし）。店の人（clerk・staff）と keep の人はいつも出す
        const share = peopleShare();
        const list = people.map((p) => [p, Math.hypot(pos.x - p.x, pos.z - p.z)])
          .filter((e) => e[1] < NEAR && (e[0].keep || e[0].rank < share)).sort((a, b) => a[1] - b[1]);
        people.forEach((p) => { p.show = false; });
        list.slice(0, maxVisible).forEach((e) => { e[0].show = true; });
        shown = Math.min(list.length, maxVisible);
      }
      const counts = {};
      for (const p of people) {
        p.mesh.visible = !!p.show;
        if (!p.show) continue;
        p.mesh.position.set(p.x, p.y, p.z);
        p.mesh.rotation.y = p.ry;
        if (!p.props.length) continue;
        q.setFromAxisAngle(up, p.ry);
        const s = p.kid ? 0.72 : 1;
        m4.compose(v3.set(p.x, p.y, p.z), q, sc.set(s, s, s));
        for (const pr of p.props) {
          const mesh = propMesh[pr.kind];
          const i = counts[pr.kind] = (counts[pr.kind] || 0);
          if (i >= mesh.instanceMatrix.count) continue;
          const at = AT[pr.kind];
          let y = at[1];
          if (pr.kind === 'camera' && !p.lift) y = 1.12;          // 写真を撮らない間はカメラを胸の前に下げる
          if (pr.kind === 'phone' && p.clip === 'walk') y = 0.86;  // 歩くときは手に持って下げる
          off4.makeTranslation(at[0], y, at[2]);
          mesh.setMatrixAt(i, off4.premultiply(m4));
          mesh.setColorAt(i, tint.setHex(pr.col));
          counts[pr.kind] = i + 1;
        }
      }
      Object.keys(propMesh).forEach((k) => {
        const mesh = propMesh[k];
        mesh.count = counts[k] || 0;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      });
    }
    update(0, { x: (focus[0] || [0, 0])[0], z: (focus[0] || [0, 0])[1] });
    const api = {
      update,
      state: () => ({ people: people.length, walkers: walkers.length, standing: standers.length, shown, segs: usable.length,
        clips: kit.clips.slice(), props: Object.keys(propMesh).map((k) => k + ':' + propMesh[k].count).join(' ') })
    };
    IJC.SeichiKit.lastCrowd = api;   // 試験用：いま開いているステージの町の人
    return api;
  }

  // ---------------------------------------------------------------------------------------------
  // 第 5 期：町の人は Claude 3 の共通の群衆（IJC.FieldModel.crowd：描画 2 回・接客や写真の動き）があればそれを使う。
  // なければ上の crowd()（人物の表示の設定にも合わせる）
  // ---------------------------------------------------------------------------------------------
  function townCrowd(T, scene, ctx, o) {
    const FM = IJC.FieldModel;
    const D = IJC.NpcModelData;
    if (FM && typeof FM.crowd === 'function' && FM.bakeVat && D && D.lod && D.props && !o.ownKit) {
      const shapes = o.shapes || [];
      // sharedSkip：共通の群衆では歩かせない道（止まる仕組み blockedAt がないため。鎌倉の踏切など）
      const lv1 = shapes.filter((sh) => (sh.level || 1) === 1 && !(o.sharedSkip && o.sharedSkip(sh)));
      const upper = shapes.filter((sh) => (sh.level || 1) > 1);
      // 高さ：橋の上（上の階だけの所）はその階、ほかは 1 階
      const nearUpper = cellIndex(upper), nearLv1 = cellIndex(lv1);
      const hf = (x, z) => {
        for (const sh of nearUpper(x, z)) if (inShape(sh, x, z) && !nearLv1(x, z).some((s) => inShape(s, x, z))) return o.height(x, z, sh.level);
        return o.height(x, z, 1);
      };
      const stand = (o.spots || []).map((s) => ({
        // 立つ姿（Claude 3 の第 5 期：pray・photo・phone・talk・shop。古い版は pray 以外をふつうの立ち方にする）
        x: s.x, z: s.z, ry: s.ry || 0, pose: { pray: 'pray', photo: 'photo', phone: 'phone', talk: 'talk', shop: 'shop' }[s.act],
        role: s.act === 'clerk' || s.role === 'clerk' || s.role === 'staff' ? 'staff' : s.role,
        top: s.top, bottom: s.bottom, keep: !!s.keep, who: s.who, level: s.level, y: s.y
      }));
      // opts.height が使えない古い版のために、高さだけを持つ model も渡す（opts.height があればそちらが使われる）
      const model = { layout: { heights: true, walk: [] }, _height: hf };
      const r = FM.crowd(T, scene, ctx, model, {
        walk: lv1, solid: o.solid || [], stand, height: hf, seed: o.seed || 5, busy: o.busy || [],
        spacing: o.spacing || 9, max: Math.round((o.maxVisible || 22) * 1.6), hi: o.hi || 10, near: o.near || 55,
        // 車道には立ち止まらない・立ち話の輪を作らない（road）。closed(x, z)：歩く人がそこへ入り始めない（踏切が閉まっているなど）
        // 道の真ん中 6 割だけ（端は店先・歩く所。店の人を消さない）
        road: (o.roads || []).length ? (() => {
          const core = o.roads.map((sh) => (sh.seg ? { seg: sh.seg, r: sh.r * 0.6 } : sh));
          const near = cellIndex(core);
          return (x, z) => near(x, z).some((sh) => inShape(sh, x, z));
        })() : undefined,
        closed: o.blockedAt,
        wear: o.wear, visible: o.visible      // 着る物（豊郷の制服）・見える人だけ描く（階のちがう人を隠す）
      });
      if (r) {
        const api = { shared: true, update() {}, state: () => ({ shared: true, people: r.actors.length, routes: r.routes.length }) };
        IJC.SeichiKit.lastCrowd = api;
        return api;
      }
    }
    return crowd(T, scene, ctx, o);
  }

  // ---------------------------------------------------------------------------------------------
  // 車・信号・横断歩道・停止線（data：layout.traffic。tools/blender/fields/town_prep.py が OSM の車道と信号から作る）
  // ---------------------------------------------------------------------------------------------
  // - 車は左側通行。前の車・赤と黄の信号の停止線・遊ぶ人（前 7 m、横 2.2 m 以内）で止まる。道の端で消え、遊ぶ人から遠い所で出直す
  // - 信号は横向きの灯器（青・黄・赤）。組 0 と組 1 が交互に青。描画は車 1 回・信号 2 回・白線 1 回
  // - 車に当たり判定はない（車の方が止まる）。車の形に実在の車種・会社の名前やマークは付けない
  const CAR_COLORS = [0xf2f2ee, 0xe9e9e4, 0x1f2124, 0x8a9096, 0x3a4a62, 0x7d2a2a, 0xc9c3b4, 0x2f4a3a, 0xd8d2c4, 0x4d4f54];
  function carGeometry(T) {
    const parts = [];
    const color = new T.Color();
    const add = (w, h, d, x, y, z, c) => {
      const g = new T.BoxGeometry(w, h, d).toNonIndexed();
      g.translate(x, y, z);
      color.setHex(c);
      const n = g.attributes.position.count;
      const col = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b; }
      g.setAttribute('color', new T.BufferAttribute(col, 3));
      parts.push(g);
    };
    // 前後と上下で幅の変わる六面体（下の面の z0..z1・幅 w0、上の面の z2..z3・幅 w1）
    const hexa = (y0, z0, z1, w0, y1, z2, z3, w1, c) => {
      const g = new T.BoxGeometry(1, 1, 1).toNonIndexed(), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const up = p.getY(i) > 0, f = p.getZ(i) > 0, w = up ? w1 : w0;
        p.setXYZ(i, Math.sign(p.getX(i)) * w / 2, up ? y1 : y0, up ? (f ? z3 : z2) : (f ? z1 : z0));
      }
      g.computeVertexNormals();
      color.setHex(c);
      const col = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b; }
      g.setAttribute('color', new T.BufferAttribute(col, 3));
      parts.push(g);
    };
    hexa(0.24, -2.08, 2.1, 1.62, 0.6, -2.14, 2.16, 1.72, 0xffffff);       // 車体の下（色は車ごと）
    hexa(0.6, -2.14, 2.16, 1.72, 0.88, -2.06, 1.98, 1.6, 0xffffff);       // ボンネットとトランク
    hexa(0.88, -1.72, 1.02, 1.54, 1.36, -1.08, 0.34, 1.26, 0x26303a);     // 窓
    hexa(1.36, -1.12, 0.38, 1.3, 1.43, -0.98, 0.24, 1.18, 0xffffff);      // 屋根
    [-1, 1].forEach((q) => {                                              // 窓の柱（前・中・後ろ）
      add(0.05, 0.5, 0.07, q * 0.71, 1.12, -0.36, 0xffffff);
      add(0.42, 0.13, 0.05, q * 0.58, 0.68, 2.13, 0xfff4d8);              // 前の灯
      add(0.36, 0.14, 0.05, q * 0.62, 0.7, -2.1, 0x9a1c16);               // 後ろの灯
      add(0.16, 0.12, 0.1, q * 0.88, 0.95, 0.72, 0x30343a);               // 鏡
    });
    add(0.8, 0.12, 0.05, 0, 0.5, 2.14, 0x23272c);                         // 前の口
    add(0.36, 0.16, 0.03, 0, 0.42, -2.13, 0xe9ebe8);                      // 番号の板（文字なし）
    [[-0.76, 1.32], [0.76, 1.32], [-0.76, -1.3], [0.76, -1.3]].forEach(([x, z]) => {
      [[0.31, 0.2, 0x1b1c1e], [0.18, 0.22, 0xa9adb2]].forEach(([r, w, c]) => {
        const g = new T.CylinderGeometry(r, r, w, 10).toNonIndexed();
        g.rotateZ(Math.PI / 2);
        g.translate(x, 0.31, z);
        color.setHex(c);
        const n = g.attributes.position.count, col = new Float32Array(n * 3);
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
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(nor, 3));
    g.setAttribute('color', new T.BufferAttribute(col, 3));
    return g;
  }

  function traffic(T, ctx, data, height) {
    if (!data || !(data.lanes || []).length) return null;
    const low = ctx.quality === 'low';
    const rnd = crowdRng(907);
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const lanes = data.lanes.map((ln) => {
      const P = ln.pts;
      const acc = [0];
      for (let i = 1; i < P.length; i++) acc.push(acc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, acc, L: acc[acc.length - 1], speed: ln.speed || 5, stops: [], w: ln.w || 5 };
    });
    (data.stops || []).forEach((st) => { if (lanes[st.lane]) lanes[st.lane].stops.push(st); });
    const at = (ln, s, out) => {
      const A = ln.acc, P = ln.P;
      let i = 1;
      while (i < A.length - 1 && A[i] < s) i++;
      const t = Math.max(0, Math.min(1, (s - A[i - 1]) / ((A[i] - A[i - 1]) || 1)));
      const a = P[i - 1], b = P[i];
      out.x = a[0] + (b[0] - a[0]) * t;
      out.z = a[1] + (b[1] - a[1]) * t;
      out.dx = (b[0] - a[0]) / ((A[i] - A[i - 1]) || 1);
      out.dz = (b[1] - a[1]) / ((A[i] - A[i - 1]) || 1);
      const ya = a.length > 2 ? a[2] : null, yb = b.length > 2 ? b[2] : null;
      out.y = ya != null && yb != null ? ya + (yb - ya) * t : height(out.x, out.z);
      return out;
    };
    // 車：道の長さ 45 m に 1 台（太い道）・70 m に 1 台。1 本に 5 台まで。軽い画質では半分
    const cars = [];
    lanes.forEach((ln, li) => {
      const n = Math.min(5, Math.max(1, Math.round(ln.L / (ln.speed > 6 ? 45 : 70) * (low ? 0.5 : 1))));
      for (let k = 0; k < n; k++) {
        cars.push({ ln, li, s: ln.L * (k + rnd() * 0.6) / n, v: ln.speed * (0.8 + rnd() * 0.3), want: ln.speed * (0.85 + rnd() * 0.3),
          c: CAR_COLORS[Math.floor(rnd() * CAR_COLORS.length)], len: 0.9 + rnd() * 0.22, hidden: false, p: {} });
      }
    });
    const gCar = carGeometry(T);
    const matCar = ctx.mat(0xffffff).clone();
    matCar.vertexColors = true;
    const carMesh = new T.InstancedMesh(gCar, matCar, Math.max(1, cars.length));
    carMesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    carMesh.frustumCulled = false;
    const col = new T.Color();
    cars.forEach((c, i) => carMesh.setColorAt(i, col.setHex(c.c)));
    carMesh.name = 'traffic-cars';
    ctx.add(carMesh);

    // 信号：柱・腕・灯器の箱（灰色の箱 4 つ）と灯（3 つ）
    const sigs = data.signals || [];
    const box = new T.BoxGeometry(1, 1, 1);
    const sigMesh = new T.InstancedMesh(box, ctx.mat(0x6c6f72), Math.max(1, sigs.length * 4));
    const lampMesh = new T.InstancedMesh(new T.CylinderGeometry(0.15, 0.15, 0.08, 10).rotateX(Math.PI / 2), ctx.basic(0xffffff),
      Math.max(1, sigs.length * 3));
    const m4 = new T.Matrix4(), q = new T.Quaternion(), v = new T.Vector3(), sc = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    const put = (mesh, i, x, y, z, ry, w, h, d) => {
      q.setFromAxisAngle(up, ry);
      mesh.setMatrixAt(i, m4.compose(v.set(x, y, z), q, sc.set(w, h, d)));
    };
    sigs.forEach((s, i) => {
      const y0 = height(s.x, s.z);
      const rx = Math.cos(s.ry), rz = -Math.sin(s.ry);           // 車から見て右（道の真ん中の方）
      const arm = Math.max(1.6, s.arm || 2.5);
      const hx = s.x + rx * arm, hz = s.z + rz * arm;
      put(sigMesh, i * 4, s.x, y0 + 2.75, s.z, s.ry, 0.2, 5.5, 0.2);                                  // 柱
      put(sigMesh, i * 4 + 1, s.x + rx * arm / 2, y0 + 5.35, s.z + rz * arm / 2, s.ry, arm, 0.1, 0.1); // 腕
      put(sigMesh, i * 4 + 2, hx, y0 + 5.2, hz, s.ry, 1.25, 0.42, 0.28);                               // 灯器
      put(sigMesh, i * 4 + 3, hx - Math.sin(s.ry) * 0.16, y0 + 5.2, hz - Math.cos(s.ry) * 0.16, s.ry, 1.4, 0.56, 0.04);  // 背板
      // 灯：車から見て左から青・黄・赤
      [-0.4, 0, 0.4].forEach((o, k) => {
        put(lampMesh, i * 3 + k, hx - rx * o + Math.sin(s.ry) * 0.16, y0 + 5.2, hz - rz * o + Math.cos(s.ry) * 0.16, s.ry, 1, 1, 1);
      });
    });
    sigMesh.name = 'traffic-signals';
    lampMesh.name = 'traffic-lamps';
    if (sigs.length) { ctx.add(sigMesh); ctx.add(lampMesh); }

    // 白線：横断歩道のしま（0.45 m・すき間 0.45 m）と停止線
    const lines = [];
    (data.crossings || []).forEach((c) => {
      const n = Math.max(2, Math.floor(c.w / 0.9));
      const ax = Math.cos(c.ry), az = -Math.sin(c.ry);           // 道を横切る向き
      for (let k = 0; k < n; k++) {
        const o = (k - (n - 1) / 2) * 0.9;
        lines.push([c.x + ax * o, c.z + az * o, c.ry, 0.45, c.len || 3]);
      }
    });
    lanes.forEach((ln) => ln.stops.forEach((st) => {
      const p = at(ln, st.s, {});
      lines.push([p.x, p.z, Math.atan2(p.dx, p.dz), (ln.w / 2) - 0.2, 0.3]);
    }));
    const lineMesh = new T.InstancedMesh(box, ctx.mat(0xe9e6dc), Math.max(1, lines.length));
    lines.forEach(([x, z, ry, w, d], i) => put(lineMesh, i, x, height(x, z) + 0.022, z, ry, w, 0.02, d));
    lineMesh.name = 'traffic-lines';
    if (lines.length) ctx.add(lineMesh);
    [sigMesh, lampMesh, lineMesh].forEach((m) => { m.instanceMatrix.needsUpdate = true; });

    // 信号の時間：組 0 青 18 秒 → 黄 3 → 全部赤 2 → 組 1 青 14 → 黄 3 → 全部赤 2
    const CYCLE = 42;
    const lightOf = (g, t) => {
      const u = ((t % CYCLE) + CYCLE) % CYCLE;
      if (g === 0) return u < 18 ? 'g' : u < 21 ? 'y' : 'r';
      return u < 23 ? 'r' : u < 37 ? 'g' : u < 40 ? 'y' : 'r';
    };
    const LAMP = { g: 0x35d07f, y: 0xffc23a, r: 0xff3b30, off: 0x2a2d30 };
    let clock = rnd() * CYCLE, lastLights = '';
    function update(dt, pos) {
      if (!reduce) clock += dt;
      // 灯の色（変わったときだけ書く）
      const key = lightOf(0, clock) + lightOf(1, clock);
      if (key !== lastLights && sigs.length) {
        lastLights = key;
        sigs.forEach((s, i) => {
          const L = lightOf(s.g, clock);
          ['g', 'y', 'r'].forEach((k, j) => lampMesh.setColorAt(i * 3 + j, col.setHex(L === k ? LAMP[k] : LAMP.off)));
        });
        lampMesh.instanceColor.needsUpdate = true;
      }
      const tmp = {};
      // 同じ線の車を前から順に
      for (const c of cars) {
        if (reduce) break;
        const ln = c.ln;
        if (c.hidden) {
          at(ln, 0, tmp);
          if (Math.hypot(tmp.x - pos.x, tmp.z - pos.z) > 32 && !cars.some((o) => o !== c && o.ln === ln && !o.hidden && o.s < 10)) {
            c.hidden = false;
            c.s = 0;
            c.v = c.want * 0.7;
          } else continue;
        }
        let limit = c.want;
        // 前の車
        for (const o of cars) {
          if (o === c || o.ln !== ln || o.hidden || o.s <= c.s) continue;
          const gap = o.s - c.s - 4.6 * Math.max(o.len, c.len);
          if (gap < 10) limit = Math.min(limit, Math.max(0, gap - 1.5) * 0.9);
        }
        // 信号の停止線（黄は止まれる距離なら止まる）
        for (const st of ln.stops) {
          const d = st.s - c.s - 2.2;
          if (d < -0.5 || d > 30) continue;
          const L = lightOf(st.g, clock);
          if (L === 'r' || (L === 'y' && d > 3)) limit = Math.min(limit, Math.max(0, d) * 0.6);
        }
        // 遊ぶ人（前 7 m・横 2.2 m）
        at(ln, c.s, tmp);
        const px = pos.x - tmp.x, pz = pos.z - tmp.z;
        const ahead = px * tmp.dx + pz * tmp.dz, side = Math.abs(px * tmp.dz - pz * tmp.dx);
        if (ahead > 0 && ahead < 7 + c.v * 0.6 && side < 2.2) limit = 0;
        c.v += Math.max(-6 * dt, Math.min(2.2 * dt, limit - c.v));
        c.s += Math.max(0, c.v) * dt;
        if (c.s >= ln.L) c.hidden = true;
      }
      cars.forEach((c, i) => {
        if (c.hidden) { put(carMesh, i, 0, -50, 0, 0, 0.001, 0.001, 0.001); return; }
        const p = at(c.ln, c.s, c.p);
        put(carMesh, i, p.x, p.y + 0.02, p.z, Math.atan2(p.dx, p.dz), 1, 1, c.len);
      });
      carMesh.instanceMatrix.needsUpdate = true;
    }
    update(0, { x: 1e6, z: 1e6 });
    return {
      update,
      state: () => ({ cars: cars.length, moving: cars.filter((c) => !c.hidden && c.v > 0.3).length, lanes: lanes.length,
        signals: sigs.length, lights: lastLights, lines: lines.length })
    };
  }

  // ---------------------------------------------------------------------------------------------
  // 撮影の位置（data：layout.shots [{ id, x, z, ry }]）：足もとの丸い板と向きの矢印（文字・作品の絵はない）。描画 1 回
  // ---------------------------------------------------------------------------------------------
  function shotMarks(T, ctx, shots, height) {
    if (!(shots || []).length) return null;
    const disc = new T.CylinderGeometry(0.75, 0.75, 0.04, 24).toNonIndexed();
    const arrow = new T.BufferGeometry();
    arrow.setAttribute('position', new T.BufferAttribute(new Float32Array([0.32, 0.05, 0.55, -0.32, 0.05, 0.55, 0, 0.05, 1.25]), 3));
    arrow.computeVertexNormals();
    const paint = (g, c) => {
      const n = g.attributes.position.count;
      const a = new Float32Array(n * 3);
      const cc = new T.Color(c);
      for (let i = 0; i < n; i++) { a[i * 3] = cc.r; a[i * 3 + 1] = cc.g; a[i * 3 + 2] = cc.b; }
      g.setAttribute('color', new T.BufferAttribute(a, 3));
      return g;
    };
    paint(disc, 0x2aa7b8);
    paint(arrow, 0xf4f1e8);
    const pos = new Float32Array(disc.attributes.position.count * 3 + 9);
    pos.set(disc.attributes.position.array, 0);
    pos.set(arrow.attributes.position.array, disc.attributes.position.count * 3);
    const nor = new Float32Array(pos.length), colA = new Float32Array(pos.length);
    nor.set(disc.attributes.normal.array, 0);
    for (let i = disc.attributes.position.count * 3 + 1; i < pos.length; i += 3) nor[i] = 1;
    colA.set(disc.attributes.color.array, 0);
    colA.set(arrow.attributes.color.array, disc.attributes.position.count * 3);
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(nor, 3));
    g.setAttribute('color', new T.BufferAttribute(colA, 3));
    disc.dispose();
    arrow.dispose();
    const mat = ctx.basic(0xffffff).clone();
    mat.vertexColors = true;
    mat.transparent = true;
    mat.opacity = 0.85;
    const mesh = new T.InstancedMesh(g, mat, shots.length);
    const m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0);
    shots.forEach((s, i) => {
      q.setFromAxisAngle(up, s.ry || 0);
      mesh.setMatrixAt(i, m4.compose(new T.Vector3(s.x, height(s.x, s.z, s.level || 1) + 0.06, s.z), q, new T.Vector3(1, 1, 1)));
    });
    mesh.name = 'shot-marks';
    ctx.add(mesh);
    return mesh;
  }

  IJC.SeichiKit = { stage, inShape, segT, groundOf, heightOf, people, crowd, townCrowd, traffic, shotMarks, peopleShare };
})();
