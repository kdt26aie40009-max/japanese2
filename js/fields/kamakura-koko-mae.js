/**
 * 聖地巡礼：鎌倉高校前（江ノ電の駅・踏切・坂道・海岸・住宅街）の 3D の地図。担当：Claude 3（最初の版）・Claude 2（第 3 期）
 *
 * - 第 3 期：実際の距離に作り直した（駅のホームは線路の北、踏切は駅から約 126 m 東、坂道・国道 134 号・護岸の階段も実際の位置）。
 *   家・店は国土交通省 3D都市モデル（Project PLATEAU）鎌倉市（2024年度）の外形と高さから 1 棟ずつ作る。
 * - js/features/tourism3d.js と js/fields/field-model.js のあとに読み込む。
 * - 造形は Blender で作ったモデル（kamakura-koko-mae.model.js）。3D を開くときだけ読み込む（地図の preload）。
 *   読み込めなかったときは、ここの簡単な造形（箱と板）で同じ地図を歩ける。
 * - 元の形は tools/blender/fields/kamakura_koko_mae.py（Blender で作り、kamakura-koko-mae.blend に保存）。
 *   歩ける場所（WALK）と高さ（heightAt）は、その Python と同じ数字にする。
 * - 線路の中には入れない。踏切の上だけ通れる。電車が近づくと警報灯が光り、遮断機が下りて踏切に入れない。
 *   踏切の中にいるときに遮断機が下りても、外へは出られる（電車は踏切の手前で待つ）。
 * - 電車（2 両）は西と東から交互に来て、駅に止まる。国道の車は、横断歩道（踏切の西）に人がいると止まる。
 * - アニメの絵・キャラクター・場面の画像は使わない。看板・電車・車に文字・番号・ロゴはない。
 */
(function () {
  'use strict';
  const E = window.IJC && window.IJC.Tourism3D;
  const F = window.IJC && window.IJC.FieldModel;
  if (!E) return;
  const ID = 'kamakura-koko-mae';
  const model = () => (window.IJC.FieldModels || {})[ID] || null;

  // ---------- 地図（tools/blender/fields/kamakura_koko_mae.py の WALK と同じ） ----------
  // 実際の距離（駅 → 踏切 約 126 m）。z は線路からの距離（線路を東西のまっすぐな線に直した）。高さは線路を 0
  const CROSS = { x0: 122.6, x1: 128.6, z0: -2, z1: 2 };
  const PLAT = { x0: -44, x1: 10.6, y: 0.7 };
  const STAIR = { x0: 117, x1: 131, y: -5.4 };
  const WALL_Z0 = 15.2, WALL_Z1 = 20;
  const STATION_X = -17;      // 電車が止まる位置（2 両の真ん中）
  const TRAIN_HALF = 12.6;    // 電車の長さの半分
  const TRAIN_W = -240, TRAIN_E = 280;   // 電車が見えなくなる所（ここで向きを変えて戻ってくる）
  const WALK = [
    { rect: [-43.5, -4.6, 10.6, -2.6], y: 0.7 },           // ホーム（線路側の縁から 1 m は入らない）
    { rect: [10.6, -9.4, 14.4, -2.6], y: 0.7 },            // 駅の出入口
    { seg: [13.8, -8.4, 34.3, -6.0], r: 1.7, ya: 0.7, yb: 0.7 },    // 線路沿いの道（駅 → 東）
    { seg: [34.3, -6.0, 80.5, -5.6], r: 1.7, ya: 0.7, yb: 0.7 },
    { seg: [80.5, -5.6, 122.6, -6.2], r: 1.7, ya: 0.7, yb: 0.36 },  // 線路沿いの道（→ 踏切の北）
    { rect: [122.6, -2.0, 128.6, 2.0], y: 0.36 },          // 踏切（板の上＝レールの高さ）
    { rect: [122.6, 2.0, 128.6, 6.6], y: 0.13 },              // 踏切の南（国道の歩道へ）
    { seg: [125.7, -3.0, 127.2, -17.1], r: 3.0, ya: 0.36, yb: 1.6 },  // 坂道（踏切 → 北）
    { seg: [127.2, -17.1, 124.5, -46.1], r: 3.0, ya: 1.6, yb: 4.8 },
    { seg: [124.5, -46.1, 121.0, -69.5], r: 3.0, ya: 4.8, yb: 8.3 },
    { seg: [121.0, -69.5, 119.2, -98.0], r: 3.0, ya: 8.3, yb: 10.5 },
    { seg: [127.2, -17.1, 151.2, -27.9], r: 3.0, ya: 1.6, yb: 6.5 },  // 東へ上る道
    { seg: [151.2, -27.9, 168.5, -28.5], r: 3.0, ya: 6.5, yb: 8.5 },
    { seg: [168.5, -28.5, 184.7, -25.9], r: 2.5, ya: 8.5, yb: 9.4 },
    { seg: [124.5, -46.1, 132.2, -38.2], r: 2.5, ya: 4.8, yb: 4.4 },  // 坂の途中から東への道
    { seg: [132.2, -38.2, 151.2, -27.9], r: 2.5, ya: 4.4, yb: 6.5 },
    { rect: [-60.0, 3.0, 200.0, 6.6], y: 0.13 },              // 国道の北の歩道
    { rect: [113.5, 6.6, 117.5, 13.4], y: 0 },             // 横断歩道
    { rect: [-60.0, 13.4, 200.0, 15.2], y: 0.13 },            // 国道の南の歩道（護岸の上）
    { rect: [115.5, 15.2, 132.5, 17.2], stairs: true },    // 海岸へ下りる階段（東へ下る）
    { rect: [131.2, 15.2, 135.3, 20.5], y: -5.4, low: true },  // 階段の下の踊り場
    { rect: [-40.0, 20.0, 200.0, 37.0], beach: true }      // 砂浜
  ];
  // 道のそばの芝・土（歩ける。tools/blender/fields/kamakura_koko_mae.py が書く）
  // LAWN-BEGIN（自動生成）：[x0, z0, x1, z1, 四すみの高さ（x0z0, x1z0, x0z1, x1z1）]
  const LAWN = [
    [117.5,-102.5,120.5,-100.5,10.48,10.46,10.46,10.46], [120.5,-102.5,121,-100.5,10.46,10.47,10.46,10.46], [117,-102,117.5,-100,10.46,10.46,10.46,10.46], [121,-102,122,-99.5,10.46,10.47,10.46,10.46], [122,-101.5,122.5,-99,10.46,10.47,10.46,10.46],
    [122.5,-101,123,-99,10.46,10.47,10.46,10.46], [115,-100.5,117,-99,10.53,10.46,10.46,10.46], [117.5,-100.5,118,-100,10.46,10.46,10.46,10.46], [120.5,-100.5,121,-100,10.46,10.46,10.46,10.46], [123,-100.5,124.5,-98.5,10.46,10.58,10.46,10.46],
    [121.5,-99.5,122,-99,10.46,10.46,10.46,10.46], [115,-99,116.5,-98.5,10.46,10.46,10.46,10.46], [123.5,-98.5,124.5,-96,10.46,10.46,10.29,10.41], [124.5,-97.5,125.5,-94.5,10.45,10.76,10.34,11.39], [124.5,-94.5,125.5,-94,10.34,11.39,10.31,11.47],
    [123.5,-96,124,-93,10.29,10.29,10.05,10.05], [125,-94,125.5,-91,10.75,11.47,10.6,11.6], [125,-90.5,125.5,-90,10.55,11.59,10.5,11.57], [128,-38.5,129,-38,3.89,4.45,3.84,4.44], [128,-38,128.5,-35,3.84,3.83,3.51,3.5],
    [129,-38,129.5,-36.5,4.44,4.42,3.66,4.38], [128.5,-37.5,129,-34.5,3.78,4.42,3.45,3.45], [128.5,-34.5,129,-33.5,3.45,3.45,3.34,3.34], [129.5,-37.5,130,-35.5,4.41,4.39,3.55,4.36], [130,-37,130.5,-34.5,4.38,4.37,3.43,4.38],
    [130.5,-36.5,131.5,-34,4.36,4.37,3.37,4.49], [131.5,-36,132,-33,4.38,4.41,4.2,4.39], [132,-35.5,133,-32.5,4.47,4.55,4.13,4.52], [132,-32.5,133,-31.5,4.13,4.52,3.27,3.95], [133,-35,134,-32,4.58,4.66,4.27,4.65],
    [133,-32,134,-29,4.27,4.65,3.27,3.48], [133,-29,134,-26,3.27,3.48,3.07,3.32], [133,-26,134,-23,3.07,3.32,3,3.17], [134,-34.5,135,-31.5,4.69,4.77,4.42,4.78], [134,-31.5,135,-28.5,4.42,4.78,3.41,3.62],
    [134,-28.5,135,-25.5,3.41,3.62,3.34,3.53], [134,-25.5,135,-23.5,3.34,3.53,3.2,3.37], [121,-34,122,-32,3.47,3.46,3.25,3.24], [129,-34,130,-33.5,3.39,3.38,3.34,3.33], [131,-34,131.5,-33.5,4.42,4.49,4.26,4.42],
    [135,-34,136,-31,4.79,4.88,4.56,4.91], [135,-31,136,-29.5,4.56,4.91,3.76,4.14], [122,-33.5,123,-32.5,3.41,3.4,3.3,3.29], [129.5,-33.5,130.5,-33,3.33,3.32,3.28,3.26], [136,-33.5,137,-30.5,4.9,4.99,4.71,5.04],
    [136,-30.5,137,-29.5,4.71,5.04,4.14,4.59], [130,-33,131,-31.5,3.27,3.27,3.11,3.11], [137,-33,137.5,-30,5.01,5.05,4.86,5.03], [137,-30,137.5,-28.5,4.86,5.03,4.03,4.13], [122.5,-32.5,123,-32,3.29,3.29,3.24,3.23],
    [131,-32.5,131.5,-32,3.22,3.27,3.16,3.22], [137.5,-32.5,138.5,-29.5,5.08,5.16,4.8,5.16], [137.5,-29.5,138.5,-28.5,4.8,5.16,4.13,4.33], [138.5,-32,139.5,-29,5.19,5.27,4.94,5.29], [138.5,-29,139.5,-28.5,4.94,5.29,4.33,4.52],
    [130,-31.5,130.5,-29.5,3.11,3.1,2.89,2.88], [132.5,-31.5,133,-28.5,3.71,3.95,3.05,3.21], [132.5,-28.5,133,-25.5,3.05,3.21,2.98,3.11], [132.5,-25.5,133,-22.5,2.98,3.11,2.87,2.96], [139.5,-31.5,140.5,-28.5,5.29,5.38,4.52,4.69],
    [122.5,-31,123,-28,3.13,3.12,2.8,2.8], [122.5,-28,123,-25,2.8,2.8,2.47,2.47], [122.5,-25,123,-22,2.47,2.47,2.14,2.14], [122.5,-22,123,-19,2.14,2.14,1.82,1.81], [122.5,-19,123,-18,1.82,1.81,1.71,1.7],
    [130.5,-31,131,-28,3.05,3.05,2.72,2.72], [130.5,-28,131,-25,2.72,2.72,2.39,2.39], [130.5,-25,131,-24.5,2.39,2.39,2.34,2.33], [140.5,-31,141.5,-28.5,5.4,5.49,4.69,4.86], [151,-31,151.5,-30.5,6.46,6.51,6.42,6.47],
    [121.5,-30.5,122.5,-27.5,3.08,3.07,2.75,2.75], [121.5,-27.5,122.5,-25.5,2.75,2.75,2.53,2.53], [132,-30.5,132.5,-27.5,3.15,3.3,2.77,2.92], [132,-27.5,132.5,-26.5,2.77,2.92,2.64,2.78], [141.5,-30.5,142.5,-28.5,5.51,5.6,4.86,5.03],
    [171.5,-30.5,172,-30,8.61,8.63,8.61,8.64], [123,-30,123.5,-27,3.01,3.01,2.69,2.68], [123,-27,123.5,-24,2.69,2.68,2.36,2.35], [123,-24,123.5,-21,2.36,2.35,2.03,2.02], [123,-21,123.5,-18,2.03,2.02,1.7,1.7],
    [142.5,-30,143.5,-28.5,5.62,5.7,5.03,5.77], [174.5,-30,175,-29.5,8.77,8.8,8.78,8.8], [131.5,-29.5,132,-28,2.92,3.02,2.74,2.83], [136.5,-29.5,137,-29,4.36,4.59,4.08,4.29], [143.5,-29.5,144,-27.5,5.73,5.77,5.12,5.21],
    [186,-29.5,186.5,-27.5,9.36,9.36,9.36,9.36], [135,-29,135.5,-26,3.68,3.78,3.55,3.64], [135,-26,135.5,-23.5,3.55,3.64,3.37,3.46], [144,-29,145,-28.5,5.79,5.88,5.82,5.9], [181,-29,181.5,-28.5,9.13,9.16,9.14,9.16],
    [186.5,-29,187.5,-26.5,9.36,9.38,9.36,9.36], [135.5,-28.5,136,-25.5,3.72,3.82,3.61,3.7], [135.5,-25.5,136,-24,3.61,3.7,3.5,3.58], [143,-28.5,143.5,-27,5.73,5.77,5,5.08], [144,-28.5,144.5,-27.5,5.82,5.86,5.21,5.29],
    [184,-28.5,184.5,-28,9.3,9.33,9.3,9.33], [185.5,-28.5,186,-28,9.36,9.36,9.36,9.36], [187.5,-28.5,188,-25.5,9.36,9.37,9.36,9.36], [187.5,-25.5,188,-23,9.36,9.36,9.36,9.31], [136,-28,139,-27,3.78,4.39,3.76,4.32],
    [142.5,-28,143,-27,4.99,5.08,4.91,5], [188,-28,188.5,-25,9.36,9.39,9.36,9.36], [188,-25,188.5,-24,9.36,9.36,9.36,9.35], [139,-27.5,139.5,-27,4.36,4.44,4.32,4.4], [140,-27.5,142.5,-27,4.53,4.95,4.49,4.91],
    [131.5,-27,132,-25.5,2.62,2.71,2.45,2.52], [136,-27,137.5,-26.5,3.76,4.06,3.75,4.03], [140.5,-27,142,-26.5,4.57,4.83,4.54,4.79], [131,-26.5,131.5,-24.5,2.55,2.57,2.33,2.34], [136,-26.5,137,-24.5,3.75,3.94,3.62,3.79],
    [140.5,-26.5,141,-26,4.54,4.62,4.5,4.58], [187,-26.5,187.5,-23.5,9.36,9.36,9.36,9.36], [187,-23.5,187.5,-22.5,9.36,9.36,9.36,9.31], [188.5,-26.5,189,-25.5,9.36,9.37,9.36,9.35], [132,-26,132.5,-23,2.58,2.94,2.83,2.91],
    [132,-23,132.5,-22.5,2.83,2.91,2.79,2.87], [168.5,-26,171.5,-24,8.45,8.64,8.44,8.66], [122,-25.5,122.5,-22.5,2.53,2.53,2.2,2.2], [122,-22.5,122.5,-20.5,2.2,2.2,1.99,1.98], [137,-25.5,137.5,-24.5,3.87,3.95,3.79,3.87],
    [156,-25.5,157,-25,7,7.12,7,7.12], [159,-25.5,162,-25,7.35,7.7,7.35,7.7], [167.5,-25.5,168.5,-24,8.33,8.45,8.33,8.44], [171.5,-25.5,174.5,-24,8.65,8.81,8.66,8.82], [174.5,-25.5,175,-24,8.81,8.84,8.82,8.85],
    [131.5,-25,132,-24.5,2.39,2.9,2.34,2.93], [159.5,-25,162,-23.5,7.41,7.7,7.41,7.7], [167,-25,167.5,-24,8.27,8.33,8.27,8.33], [175,-25,178,-23.5,8.84,9,8.86,9.02], [186.5,-25,187,-22.5,9.36,9.36,9.36,9.36],
    [123.5,-24.5,124,-21.5,2.41,2.4,2.08,2.07], [123.5,-21.5,124,-18.5,2.08,2.07,1.75,1.75], [123.5,-18.5,124,-18,1.75,1.75,1.7,1.69], [130,-24.5,130.5,-22.5,2.34,2.34,2.12,2.53], [136,-24.5,136.5,-24,3.62,3.7,3.58,3.67],
    [159,-24.5,159.5,-23.5,7.35,7.4,7.35,7.41], [162,-24.5,162.5,-23.5,7.69,7.75,7.7,7.76], [178,-24.5,181,-23.5,9.01,9.17,9.02,9.18], [186,-24.5,186.5,-22,9.36,9.36,9.36,9.33], [129.5,-24,130,-21.5,2.29,2.29,2.02,2.37],
    [131,-24,132,-22,2.28,2.9,2.58,2.75], [156,-24,158,-23,7,7.23,7.02,7.27], [172,-24,175,-23.5,8.69,8.85,8.7,8.86], [181,-24,184,-22.5,9.18,9.34,9.19,9.35], [185,-24,186,-22,9.36,9.36,9.36,9.36],
    [134,-23.5,134.5,-23,3.2,3.29,3.17,3.25], [175.5,-23.5,178.5,-23,8.88,9.05,8.89,9.05], [178.5,-23.5,179.5,-23,9.05,9.1,9.05,9.1], [180,-23.5,181,-23,9.13,9.18,9.13,9.18], [184,-23.5,185,-22,9.34,9.36,9.36,9.36],
    [130.5,-23,131,-21.5,2.17,2.66,2.46,2.54], [133,-23,133.5,-22.5,3,3.08,2.96,3.04], [156.5,-23,157.5,-22.5,7.08,7.21,7.14,7.27], [180.5,-23,181,-22.5,9.16,9.18,9.16,9.19], [121.5,-22.5,122,-21.5,2.21,2.2,2.11,2.09],
    [181.5,-22.5,184,-22,9.22,9.35,9.19,9.36], [130,-22,130.5,-21.5,2.07,2.49,2.37,2.46], [124,-19.5,124.5,-17.5,1.86,1.85,1.64,1.59], [124,-16.5,124.5,-15,1.48,1.53,1.35,1.35], [122.5,-16,124,-13,1.42,1.43,1.16,1.17],
    [122.5,-13,124,-10.5,1.16,1.17,0.94,0.96], [122,-14,122.5,-11,1.25,1.25,0.98,0.99], [122,-11,122.5,-9.5,0.98,0.99,0.85,0.86], [11,-11.5,13.5,-11,1.03,0.66,0.67,0.66], [12,-11,13.5,-10.5,0.66,0.66,0.66,0.66],
    [12.5,-10.5,13.5,-9.5,0.66,0.66,0.66,0.66], [122.5,-10.5,123.5,-9.5,0.94,0.95,0.86,0.86], [12.5,-9.5,13,-9,0.66,0.66,0.66,0.66], [123,-9.5,123.5,-9,0.86,0.86,0.82,0.82], [14,-7,15.5,-5.5,0.66,0.66,0.66,0.66],
    [15.5,-6.5,18.5,-5,0.66,0.66,0.66,0.66], [18.5,-6.5,20,-5,0.66,0.66,0.66,0.66], [20,-6,23,-4.5,0.66,0.66,0.66,0.66], [23,-6,24,-4.5,0.66,0.66,0.66,0.66], [14,-5.5,14.5,-5,0.66,0.66,0.66,0.66],
    [15,-5.5,15.5,-5,0.66,0.66,0.66,0.66], [24,-5.5,27,-4,0.66,0.66,0.66,0.66], [27,-5.5,28.5,-4,0.66,0.66,0.66,0.66], [-43,-5,-42,-4.5,0.66,0.66,0.66,0.66], [10.5,-5,11,-4.5,0.66,0.66,0.66,0.66],
    [16.5,-5,19.5,-4.5,0.66,0.66,0.62,0.66], [19.5,-5,20,-4.5,0.66,0.66,0.66,0.66], [28.5,-5,31.5,-4,0.66,0.66,0.66,0.66], [31.5,-5,32.5,-4,0.66,0.66,0.66,0.66], [19.5,-4.5,20.5,-3.5,0.66,0.66,0.3,0.36],
    [21,-4.5,24,-4,0.66,0.66,0.62,0.66], [32.5,-4.5,35.5,-4,0.66,0.66,0.66,0.66], [35.5,-4.5,38.5,-4,0.66,0.66,0.66,0.66], [38.5,-4.5,41.5,-4,0.66,0.66,0.66,0.66], [41.5,-4.5,44.5,-4,0.66,0.66,0.66,0.66],
    [44.5,-4.5,47.5,-4,0.66,0.66,0.66,0.66], [47.5,-4.5,50.5,-4,0.66,0.66,0.66,0.66], [50.5,-4.5,53.5,-4,0.66,0.66,0.66,0.66], [53.5,-4.5,56.5,-4,0.66,0.66,0.66,0.66], [56.5,-4.5,59.5,-4,0.66,0.66,0.66,0.66],
    [59.5,-4.5,62.5,-4,0.66,0.66,0.66,0.66], [62.5,-4.5,65.5,-4,0.66,0.66,0.66,0.66], [65.5,-4.5,68.5,-4,0.66,0.66,0.66,0.66], [68.5,-4.5,69,-4,0.66,0.66,0.66,0.66], [87.5,-4.5,90.5,-4,0.6,0.58,0.6,0.58],
    [90.5,-4.5,93.5,-4,0.58,0.56,0.58,0.56], [93.5,-4.5,96.5,-4,0.56,0.53,0.56,0.53], [96.5,-4.5,99.5,-4,0.53,0.51,0.53,0.51], [99.5,-4.5,102.5,-4,0.51,0.48,0.51,0.48], [102.5,-4.5,105.5,-4,0.48,0.46,0.48,0.46],
    [105.5,-4.5,108.5,-4,0.46,0.43,0.46,0.43], [108.5,-4.5,111.5,-4,0.43,0.41,0.43,0.41], [111.5,-4.5,114.5,-4,0.41,0.39,0.41,0.39], [114.5,-4.5,117.5,-4,0.39,0.36,0.39,0.36], [117.5,-4.5,120.5,-4,0.36,0.34,0.36,0.34],
    [120.5,-4.5,122,-4,0.34,0.33,0.34,0.33], [122.5,-4.5,123,-4,0.32,0.43,0.38,0.38], [25,-4,28,-3.5,0.66,0.66,0.57,0.61], [28,-4,31,-3.5,0.66,0.66,0.61,0.61], [60,-4,63,-3.5,0.66,0.66,0.61,0.61],
    [63,-4,66,-3.5,0.66,0.66,0.61,0.61], [66,-4,69,-3.5,0.66,0.66,0.61,0.61], [69,-4,72,-3.5,0.66,0.66,0.61,0.61], [72,-4,75,-3.5,0.66,0.66,0.61,0.61], [75,-4,78,-3.5,0.66,0.66,0.61,0.61],
    [78,-4,81,-3.5,0.66,0.66,0.61,0.61], [81,-4,84,-3.5,0.66,0.63,0.61,0.59], [84,-4,87,-3.5,0.63,0.61,0.59,0.56], [87,-4,90,-3.5,0.61,0.58,0.56,0.54], [90,-4,93,-3.5,0.58,0.56,0.54,0.52],
    [93,-4,96,-3.5,0.56,0.54,0.52,0.5], [96,-4,99,-3.5,0.54,0.51,0.5,0.47], [99,-4,100,-3.5,0.51,0.5,0.47,0.47], [100,-4,103,-3.5,0.5,0.48,0.47,0.44], [103,-4,106,-3.5,0.48,0.45,0.44,0.42],
    [106,-4,109,-3.5,0.45,0.43,0.42,0.4], [109,-4,112,-3.5,0.43,0.41,0.4,0.38], [112,-4,115,-3.5,0.41,0.38,0.38,0.35], [115,-4,118,-3.5,0.38,0.36,0.35,0.33], [118,-4,121,-3.5,0.36,0.33,0.33,0.31],
    [121,-4,121.5,-3.5,0.33,0.33,0.31,0.31]
  ];
  // 歩ける所に立つ木・植え込み：[x, z, r]
  const LAWN_TREES = [
    [141,-29.08,0.28], [122.36,-26.35,0.39], [116.77,-80.53,0.37], [116.9,-78.62,0.39], [123.08,-11.81,0.45],
    [123.23,-99.64,0.38], [123.22,-96.67,0.38], [123.01,-22.24,0.35], [139.25,-18.67,0.43], [129.06,-36.99,0.34],
    [129.58,-29.68,0.39], [130.21,-32.12,0.43], [129.99,-26.91,0.46], [134.94,-25.19,0.37], [186.5,-23.18,0.34],
    [138.53,-31,0.41], [156.97,-23.86,0.36], [123.09,-13.95,0.35], [153.32,-31.53,0.36], [134.56,-29.32,0.27],
    [131.05,-30.9,0.35], [136.48,-26.29,0.34], [11.15,-11.78,0.46], [79.21,-3.12,0.46], [20.16,-3.27,0.43]
  ];
  // LAWN-END
  const ROAM = WALK.concat(LAWN.map((r) => ({ rect: r.slice(0, 4), lawn: 1 })));
  // 立ち止まっている人
  const PEOPLE = [
    { x: -14.5, z: -3.4, top: 0x3f6f8f, bottom: 0x30343a, face: 0 },             // ホームで電車を待つ人
    { x: 98.0, z: -6.9, top: 0xc06a4a, bottom: 0x3a3a46, face: 0 },              // 線路沿いの道で海を見る人
    { x: 128.6, z: -30.0, top: 0x5a7a4a, bottom: 0x3a3430, face: -Math.PI / 2 }, // 坂道の端に立つ近所の人
    { x: 150.0, z: 27.5, top: 0xe0b040, bottom: 0x2f4a6a, face: Math.PI }        // 浜の人
  ];
  // 町の人（seichi-kit.js の crowd）。歩く人の道：歩ける所の線に、歩道・浜の真ん中の線を足す（端どうしがつながるように分ける）
  const CROWD_PATHS = [
    { seg: [122.6, -6.2, 125.7, -3.0], r: 1.4 },              // 線路沿いの道 → 踏切
    { seg: [125.7, -3.0, 125.7, 4.8], r: 1.6 },               // 踏切を渡る（遮断機が下りている間は手前で待つ）
    { seg: [-55.0, 4.8, 115.5, 4.8], r: 1.5 },                // 国道の北の歩道
    { seg: [115.5, 4.8, 125.7, 4.8], r: 1.5 },
    { seg: [125.7, 4.8, 195.0, 4.8], r: 1.5 },
    { seg: [115.5, 4.8, 115.5, 14.3], r: 1.6 },               // 横断歩道（国道を渡る）
    { seg: [-55.0, 14.3, 115.5, 14.3], r: 0.85 },             // 国道の南の歩道（護岸の上）
    { seg: [115.5, 14.3, 195.0, 14.3], r: 0.85 },
    { seg: [-30.0, 27.0, 190.0, 27.0], r: 5.0 },              // 浜を歩く人
    { seg: [-40.0, -3.7, 10.0, -3.7], r: 0.9 }                // ホーム（電車を待つ間に歩く人）
  ];
  // 立っている人（手で決めた所）。写真を撮る人は歩道の上から（車道・踏切の中に立たない）
  const CROWD_SPOTS = [
    { x: -24.0, z: -3.8, ry: 0, act: 'phone', role: 'student' }, { x: -6.5, z: -3.6, ry: 0, act: 'wait', role: 'tourist' },
    { x: -31.0, z: -3.9, ry: 0.3, act: 'wait', role: 'local', extra: true },
    { x: 119.2, z: 5.6, ry: Math.atan2(126 - 119.2, -25 - 5.6), act: 'photo', role: 'tourist' },
    { x: 120.8, z: 6.0, ry: Math.atan2(126 - 120.8, -25 - 6.0), act: 'photo', role: 'tourist' },
    { x: 117.6, z: 5.2, ry: Math.atan2(126 - 117.6, -25 - 5.2), act: 'look', role: 'tourist', extra: true },
    { x: 124.0, z: -13.0, ry: Math.atan2(125 - 124, 30 + 13), act: 'photo', role: 'tourist' },
    { x: 100.0, z: 14.6, ry: 0.1, act: 'look', role: 'tourist' }, { x: 101.1, z: 14.5, ry: -0.2, act: 'talk', role: 'tourist', extra: true },
    { x: 146.0, z: 26.0, ry: 0.2, act: 'look', role: 'tourist' }, { x: 146.7, z: 26.3, ry: 0.1, act: 'look', role: 'tourist', kid: true },
    { x: 134.0, z: 19.2, ry: 0.1, act: 'photo', role: 'tourist' },
    { x: 129.6, z: -36.0, ry: -2.0, act: 'talk', role: 'local' }, { x: 128.8, z: -36.9, ry: 1.1, act: 'talk', role: 'local' }
  ];
  const SOLID = [{ seg: [12.0, -2.7, 13.9, -2.7], r: 1.2 }]     // 出入口の横の白い小屋
    .concat(LAWN_TREES.map(([x, z, r]) => ({ seg: [x, z, x, z], r })))
    .concat(PEOPLE.map((p) => ({ seg: [p.x, p.z, p.x, p.z], r: 0.4 })))
    .concat([{ seg: [117.6, 15.32, 135.6, 15.32], r: 0.14 },   // 階段の上の手すり（歩道から落ちない）
      { seg: [128.7, 2.85, 129.15, 2.55], r: 0.35 }, { seg: [122.5, -2.85, 122.05, -2.55], r: 0.35 }]);   // 遮断機の柱と箱

  function shapeW(sh, x, z) {
    if (sh.rect) {
      const [x0, z0, x1, z1] = sh.rect;
      if (x < x0 || x > x1 || z < z0 || z > z1) return null;
      return [Math.min(3, x - x0, x1 - x, z - z0, z1 - z) + 1e-3, sh.y];
    }
    const [ax, az, bx, bz] = sh.seg;
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
    const d = Math.hypot(ax + dx * t - x, az + dz * t - z);
    if (d > sh.r) return null;
    return [sh.r - d + 1e-3, sh.ya + (sh.yb - sh.ya) * t];
  }
  const stairY = (x) => (x <= STAIR.x0 ? 0 : x >= STAIR.x1 ? STAIR.y : STAIR.y * Math.floor((x - STAIR.x0) / (STAIR.x1 - STAIR.x0) * 32) / 32);
  const beachY = (z) => STAIR.y - 0.1 * (z - WALL_Z1);
  /** 歩ける所の高さ（Python の walk_y と同じ式）。重なる形の高さを、ふちからの距離の重みで混ぜる */
  function heightAt(x, z) {
    const h = plainHeight(x, z);
    return F && F.snap ? F.snap(model(), x, z, h, 0.5) : h;   // モデルの実際の面（歩道・階段）に合わせる
  }
  const lawnCells = new Map();                                // 4 m 四方ごとの芝・土の長方形
  LAWN.forEach((r) => {
    for (let i = Math.floor(r[0] / 4); i <= Math.floor(r[2] / 4); i++) {
      for (let j = Math.floor(r[1] / 4); j <= Math.floor(r[3] / 4); j++) {
        const k = i * 4096 + j;
        if (!lawnCells.has(k)) lawnCells.set(k, []);
        lawnCells.get(k).push(r);
      }
    }
  });
  const lawnAt = (x, z) => lawnCells.get(Math.floor(x / 4) * 4096 + Math.floor(z / 4)) || [];
  function plainHeight(x, z) {
    if (z > WALL_Z0) {
      const st = WALK[19].rect, ld = WALK[20].rect;
      if (x >= st[0] && x <= st[2] && z >= st[1] && z <= st[3]) return stairY(x);
      if (x >= ld[0] && x <= ld[2] && z >= ld[1] && z <= ld[3]) return STAIR.y;
      if (z >= WALL_Z1) return beachY(z);
    }
    let sw = 0, sy = 0;
    for (const sh of WALK) {
      if (sh.stairs || sh.beach || sh.low) continue;
      const r = shapeW(sh, x, z);
      if (r) { sw += r[0]; sy += r[0] * r[1]; }
    }
    if (sw > 0) return sy / sw;
    if (z < -3) {                                            // 芝・土：四すみの高さをまぜる
      for (const r of lawnAt(x, z)) {
        if (x < r[0] || x > r[2] || z < r[1] || z > r[3]) continue;
        const u = (x - r[0]) / (r[2] - r[0]), v = (z - r[1]) / (r[3] - r[1]);
        return (r[4] * (1 - u) + r[5] * u) * (1 - v) + (r[6] * (1 - u) + r[7] * u) * v;
      }
    }
    return 0;
  }

  // ---------- 動く物の状態（3D を作るたびに初めに戻す） ----------
  const inCross = (p, pad) => p.x > CROSS.x0 - pad && p.x < CROSS.x1 + pad && p.z > CROSS.z0 - pad && p.z < CROSS.z1 + pad;
  let S = null;
  function reset() {
    S = {
      player: { x: 0, z: 0 },
      // 電車：dir +1 は東へ、-1 は西へ。phase：'in'（駅へ）→ 'dwell'（停車）→ 'out'（去る）→ 'gap'（次まで）
      train: { x: TRAIN_W + 10, v: 0, dir: 1, phase: 'in', wait: 0, mesh: null },
      gate: 0,            // 0：上がっている、1：下りている
      closing: false,
      blink: 0,
      trapped: false,     // 遮断機が下りたとき踏切の中にいた（外へ出られるようにする）
      cars: [],
      arms: [], lampsA: null, lampsB: null, onMat: null, offMat: null
    };
  }
  reset();

  const MAX_V = 8.5, ACC = 1.1;
  /** 電車：目標の位置で止まるように速さを決める */
  function drive(tr, stopAt, dt) {
    const dist = stopAt == null ? Infinity : (stopAt - tr.x) * tr.dir;
    const brake = Math.sqrt(Math.max(0, 2 * ACC * Math.max(0, dist - 0.05)));
    const want = Math.min(MAX_V, brake);
    tr.v += Math.max(-ACC * 1.6 * dt, Math.min(ACC * dt, want - tr.v));
    if (tr.v < 0) tr.v = 0;
    const step = tr.v * dt;
    tr.x += tr.dir * (stopAt == null ? step : Math.min(step, Math.max(0, dist)));
  }

  function updateTrain(dt) {
    const tr = S.train;
    const front = tr.x + tr.dir * TRAIN_HALF;
    const rear = tr.x - tr.dir * TRAIN_HALF;
    // 踏切までの距離（前の端から。通り過ぎたら負）
    const toCross = tr.dir > 0 ? CROSS.x0 - 0.8 - front : front - (CROSS.x1 + 0.8);
    const onCross = Math.max(front, rear) > CROSS.x0 - 0.8 && Math.min(front, rear) < CROSS.x1 + 0.8;
    const passed = tr.dir > 0 ? rear > CROSS.x1 + 0.8 : rear < CROSS.x0 - 0.8;
    const approaching = !passed && (toCross > 0 || onCross);
    // 遮断機：駅に止まらずに踏切へ来る電車（発車の 4 秒前からを含む）が近いときに下ろす
    const willCross = tr.phase === 'out' || (tr.phase === 'in' && tr.dir < 0) || (tr.phase === 'dwell' && tr.dir > 0 && tr.wait < 4);
    S.closing = approaching && willCross && (toCross < 42 || onCross);
    // 人が踏切の中にいるときは、踏切の手前で止まる
    const holdAt = approaching && toCross > -0.01 && inCross(S.player, 0.3)
      ? tr.x + tr.dir * Math.max(0, toCross) : null;

    if (tr.phase === 'in') {
      const stop = STATION_X;
      const before = (stop - tr.x) * tr.dir;
      const target = holdAt != null && (holdAt - tr.x) * tr.dir < before ? holdAt : stop;
      drive(tr, target, dt);
      if (Math.abs(tr.x - stop) < 0.06 && tr.v < 0.05) { tr.phase = 'dwell'; tr.wait = 14; tr.v = 0; }
    } else if (tr.phase === 'dwell') {
      tr.wait -= dt;
      if (tr.wait <= 0) tr.phase = 'out';
    } else if (tr.phase === 'out') {
      drive(tr, holdAt, dt);
      if (tr.x > TRAIN_E || tr.x < TRAIN_W) { tr.phase = 'gap'; tr.wait = 9; tr.v = 0; }
    } else {
      tr.wait -= dt;
      if (tr.wait <= 0) {
        tr.dir = -tr.dir;
        tr.x = tr.dir > 0 ? TRAIN_W : TRAIN_E;
        tr.phase = 'in';
        tr.v = MAX_V;
      }
    }
    if (tr.mesh) {
      tr.mesh.position.x = tr.x;
      tr.mesh.visible = tr.phase !== 'gap';
    }
  }

  function updateGate(dt) {
    const before = S.gate;
    S.gate = Math.max(0, Math.min(1, S.gate + (S.closing ? dt / 1.6 : -dt / 1.3)));
    if (S.gate > 0.5 && before <= 0.5 && inCross(S.player, 0)) S.trapped = true;
    if (!inCross(S.player, 0)) S.trapped = false;
    const angle = (1 - S.gate) * 1.38; // 上がると 79°
    S.arms.forEach((a) => { a.mesh.rotation.z = a.side * angle; });
    S.blink += dt;
    const on = (S.closing || S.gate > 0.02) ? Math.floor(S.blink * 2.2) % 2 : -1;
    if (S.lampsA) {
      S.lampsA.material = on === 0 ? S.onMat : S.offMat;
      S.lampsB.material = on === 1 ? S.onMat : S.offMat;
    }
  }

  // 国道 134 号の車（日本は左側通行：東へ行く車は北の車線）。横断歩道（踏切の西）に人がいると止まる
  const CAR_LANES = [{ z: 8.3, dir: 1 }, { z: 11.7, dir: -1 }];
  const CAR_X0 = -150, CAR_X1 = 330;
  function updateCars(dt) {
    const onWalk = S.player.x > 112.9 && S.player.x < 118.1 && S.player.z > 6.2 && S.player.z < 13.8;
    S.cars.forEach((c) => {
      const lane = CAR_LANES[c.lane];
      const front = c.x + lane.dir * 2.4;
      const stopLine = lane.dir > 0 ? 112.4 : 118.6;
      const dist = (stopLine - front) * lane.dir;
      // 前の車
      let gap = Infinity;
      S.cars.forEach((o) => {
        if (o === c || o.lane !== c.lane) return;
        const d = (o.x - c.x) * lane.dir;
        if (d > 0 && d < gap) gap = d;
      });
      let want = 11;
      if (onWalk && dist > -0.5) want = Math.min(want, Math.sqrt(Math.max(0, 2 * 3 * Math.max(0, dist - 0.3))));
      want = Math.min(want, Math.max(0, (gap - 7) * 1.2));
      c.v += Math.max(-6 * dt, Math.min(2.5 * dt, want - c.v));
      c.x += lane.dir * Math.max(0, c.v) * dt;
      if (c.x > CAR_X1) c.x -= CAR_X1 - CAR_X0;
      if (c.x < CAR_X0) c.x += CAR_X1 - CAR_X0;
      c.mesh.position.set(c.x, 0.02, lane.z);
    });
  }

  // ---------- 簡単な造形（モデルを読み込めなかったとき） ----------
  function buildPlain(T, scene, ctx, K) {
    const M = (c) => ctx.mat(c);
    const plane = (x0, z0, x1, z1, y, color) => {
      const m = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), M(color));
      m.rotation.x = -Math.PI / 2;
      m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      ctx.add(m);
    };
    plane(-150, -150, 260, WALL_Z0, -0.01, 0x7d9a5c);
    plane(-150, 6.6, 260, 13.4, 0.005, 0x5d5f62);
    plane(-150, 3, 260, 6.6, 0.02, 0xa9a59c);
    plane(-150, 13.4, 260, WALL_Z0, 0.02, 0xa9a59c);
    plane(-150, WALL_Z1, 260, 40, -6.5, 0xd6c7a4);
    plane(-250, 38, 350, 260, -7.6, 0x3f7d9c);
    // 坂道・道（傾けた板を並べる）
    WALK.forEach((sh) => {
      if (!sh.seg) return;
      const [ax, az, bx, bz] = sh.seg;
      const L = Math.hypot(bx - ax, bz - az), dy = sh.yb - sh.ya;
      const g = new T.Mesh(new T.PlaneGeometry(sh.r * 2, Math.hypot(L, dy)), M(0x5d5f62));
      g.rotation.order = 'YXZ';
      g.rotation.y = Math.atan2(-(bx - ax), -(bz - az));
      g.rotation.x = -Math.PI / 2 + Math.atan2(dy, L);
      g.position.set((ax + bx) / 2, (sh.ya + sh.yb) / 2 + 0.02, (az + bz) / 2);
      ctx.add(g);
    });
    K.boxes([
      [TRAIN_E - TRAIN_W + 40, 0.2, 3.2, (TRAIN_E + TRAIN_W) / 2, 0.1, 0],   // 線路
      [PLAT.x1 - PLAT.x0, PLAT.y, 3.6, (PLAT.x0 + PLAT.x1) / 2, PLAT.y / 2, -3.4],   // ホーム
      [39, 0.12, 2.8, -10.5, PLAT.y + 2.9, -3.6],                          // ホームの屋根
      [STAIR.x1 - STAIR.x0 + 1.5, 0.3, 2.2, (STAIR.x0 + STAIR.x1) / 2, -2.8, 16.3]   // 階段（簡単な板）
    ], M(0x8a857c));
    const houses = [];
    for (let z = -12; z > -95; z -= 11) houses.push([7, 5.5, 7, 117, heightAt(125, z) + 2.75, z], [7, 5.5, 7, 135, heightAt(127, z) + 2.75, z]);
    for (let x = 20; x < 110; x += 12) houses.push([8, 5.5, 7, x, 4.5, -18]);
    K.boxes(houses, M(0xe6dccb));
  }

  /**
   * 立っている人（顔は描かない簡単な形）。描く回数を減らすため、全員を 1 つの形にまとめる（頂点の色で塗り分け）
   */
  function people(T, ctx) {
    const parts = [];
    const color = new T.Color();
    PEOPLE.forEach((p) => {
      const y0 = heightAt(p.x, p.z);
      [[new T.CylinderGeometry(0.26, 0.3, 0.9, 8), 0.45, p.bottom], [new T.CylinderGeometry(0.22, 0.27, 0.7, 8), 1.25, p.top],
        [new T.SphereGeometry(0.17, 10, 8), 1.78, 0xe8c9a4],
        [new T.SphereGeometry(0.18, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 1.8, 0x2e2622]].forEach(([g0, y, c]) => {
        const g = g0.toNonIndexed();
        g0.dispose();
        g.rotateY(p.face);
        g.translate(p.x, y0 + y, p.z);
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
    const mat = ctx.mat(0xfffffb); // この色の材質はここだけで使う（頂点の色を掛ける）
    mat.vertexColors = true;
    ctx.add(new T.Mesh(geo, mat));
  }

  /** 電車・遮断機・警報灯・車（モデルがあればモデルの形、なければ箱） */
  function buildMoving(T, ctx) {
    const m = model();
    const paint = ctx.basic(0xfffffd);
    paint.vertexColors = true;
    const shape = (name, fallback) => {
      if (m && F && m.meshes[name]) return new T.Mesh(F.geometry(T, m, name), paint);
      return fallback();
    };
    const tr = shape('obj:train', () => {
      const g = new T.Mesh(new T.BoxGeometry(25, 2.8, 2.45), ctx.mat(0x2f6a4e));
      g.geometry.translate(0, 2.35, 0);
      return g;
    });
    tr.position.set(S.train.x, 0, 0);
    ctx.add(tr);
    S.train.mesh = tr;
    // 遮断機の棒：南は東の柱から西へ、北は西の柱から東へ
    [{ x: CROSS.x1 + 0.55 - 0.45, z: 2.55 + 0.3, ry: Math.PI, side: -1 },
      { x: CROSS.x0 - 0.55 + 0.45, z: -2.55 - 0.3, ry: 0, side: 1 }].forEach((a) => {
      const pivot = new T.Group();
      pivot.position.set(a.x, 0.95, a.z);
      pivot.rotation.y = a.ry;
      const arm = shape('obj:arm', () => {
        const g = new T.Mesh(new T.BoxGeometry(6.2, 0.1, 0.1), ctx.mat(0xe9c22e));
        g.geometry.translate(3.1, 0, 0);
        return g;
      });
      pivot.add(arm);
      ctx.add(pivot);
      S.arms.push({ mesh: arm, side: 1 });
    });
    // 警報灯（左右で交互に光る）
    S.onMat = ctx.basic(0xff3b2a);
    S.offMat = ctx.basic(0x4a1c18);
    const geo = new T.SphereGeometry(0.12, 8, 6);
    S.lampsA = ctx.inst(geo, S.offMat, 4);
    S.lampsB = ctx.inst(geo.clone(), S.offMat, 4);
    const dummy = new T.Object3D();
    let ia = 0, ib = 0;
    [[CROSS.x1 + 0.55, 2.55], [CROSS.x0 - 0.55, -2.55]].forEach(([px, pz]) => {
      [-0.42, 0.42].forEach((dx, k) => {
        [0.15, -0.15].forEach((dz) => {
          dummy.position.set(px + dx, 2.22, pz + dz);
          dummy.updateMatrix();
          if (k === 0) S.lampsA.setMatrixAt(ia++, dummy.matrix);
          else S.lampsB.setMatrixAt(ib++, dummy.matrix);
        });
      });
    });
    // 国道の車
    const kinds = ['obj:car-a', 'obj:car-b', 'obj:car-c', 'obj:car-d', 'obj:car-a'];
    const colors = [0xf1f1ee, 0x3d5f8a, 0xb9bcbf, 0x8a2f2a, 0xf1f1ee];
    const low = ctx.quality === 'low';
    kinds.slice(0, low ? 3 : 5).forEach((name, i) => {
      const lane = i % 2;
      const mesh = shape(name, () => {
        const g = new T.Mesh(new T.BoxGeometry(4.2, 1.4, 1.7), ctx.mat(colors[i]));
        g.geometry.translate(0, 0.75, 0);
        return g;
      });
      if (CAR_LANES[lane].dir < 0) mesh.rotation.y = Math.PI;
      const c = { lane, x: -120 + i * 57, v: 10, mesh };
      ctx.add(mesh);
      S.cars.push(c);
    });
  }

  const layout = {
    // 駅の出入口（ホームの東の端。線路沿いの道に出た所）。北を向いて始まる
    spawn: { x: 12.4, z: -7.6, yaw: 0 },
    fogFar: 160,
    sky: 0xc3dbec,
    walk: ROAM,
    solid: SOLID,
    points: {
      station: { x: -12, z: -3.5 },
      crossing: { x: 120.5, z: -6.0 },
      slope: { x: 126.4, z: -32 },
      beach: { x: 142, z: 27 }
    },
    // 地図・ナビ（Claude 3 の地図が読む）：巡礼ルート・目的地・車道。名前・解説・出典は data/tourism-seichi.js の destinations
    map: {
      route: [[12.4, -7.6], [-12, -3.5], [12.4, -7.6], [34.3, -6.0], [80.5, -5.6], [120.5, -6.0], [126.0, -9.0], [127.2, -17.1],
        [126.4, -32], [127.2, -17.1], [125.7, -3.0], [125.7, 4.8], [115.5, 4.8], [115.5, 14.3], [117.5, 16.2], [131.0, 16.2],
        [133.2, 18.0], [142, 27]],
      dest: [
        { id: 'station', x: -12, z: -3.5, kind: 'station', label: '鎌倉高校前駅（無人駅）' },
        { id: 'crossing', x: 125.6, z: 0, kind: 'anime', label: '鎌倉高校前1号踏切（アニメの聖地として知られる）' },
        { id: 'slope', x: 126.4, z: -32, kind: 'view', label: '坂道（踏切と海が見える）' },
        { id: 'beach', x: 142, z: 27, kind: 'beach', label: '七里ヶ浜の海岸' }
      ],
      roads: [{ rect: [-60.0, 6.6, 200.0, 13.4] }, { seg: [125.7, -3.0, 127.2, -17.1], r: 2.4 }, { seg: [127.2, -17.1, 124.5, -46.1], r: 2.4 },
        { seg: [124.5, -46.1, 119.2, -98.0], r: 2.4 }, { seg: [127.2, -17.1, 151.2, -27.9], r: 2.4 }]
    },
    // 撮影の位置：坂道の歩道から踏切と海の方を見る（車道・踏切の中に立たない）
    shots: [{ id: 'crossing', x: 124.0, z: -13.0, ry: Math.atan2(125.6 - 124.0, 0 + 13.0) }],
    heightAt,
    /** 遮断機が下りている間は踏切に入れない（中にいたときは外へ出られる） */
    blocked(x, z) {
      return S.gate > 0.15 && !S.trapped && x > CROSS.x0 - 0.01 && x < CROSS.x1 + 0.01 && z > CROSS.z0 && z < CROSS.z1;
    },
    preload: () => (F ? F.load(ID) : Promise.resolve(null)),
    build(T, scene, ctx) {
      reset();
      // 霧の始まりを遠くする（坂の上から踏切の向こうの海が見えるように）。軽量表示ではエンジンが近くに戻す
      if (scene.fog) scene.fog.near = 48;
      const K = makeKit ? makeKit(T, ctx) : null;
      const m = model();
      if (m && F) {
        F.draw(T, scene, ctx, m, { seed: 53, touchKeep: { grass: 2, 'beach-grass': 2, hydrangea: 2, bush: 2 } });
        // 海：遠くの景色（島・富士山）より先に描く（霧の色の海が遠くの景色を隠さないように）
        if (m.meshes['sea:']) {
          const paint = ctx.basic(0xfffffd);
          paint.vertexColors = true;
          const sea = new T.Mesh(F.geometry(T, m, 'sea:'), paint);
          sea.renderOrder = -20;
          ctx.add(sea);
        }
        // 細部（'d:'）は F.draw が近くだけ描く（ここで重ねて描かない）
      } else if (K) {
        buildPlain(T, scene, ctx, K);
      }
      // 立っている人と町の人：共通の人物モデル（seichi-kit.js の crowd）。読み込めないときは簡単な形
      const SK = window.IJC.SeichiKit;
      S.crowd = SK && SK.townCrowd ? SK.townCrowd(T, scene, ctx, {
        shapes: WALK.filter((sh) => sh.seg).concat(CROWD_PATHS), height: (x, z) => heightAt(x, z), solid: SOLID,
        roads: layout.map.roads,
        busy: layout.map.dest.map((d) => ({ rect: [d.x - 20, d.z - 20, d.x + 20, d.z + 20], k: d.kind === 'anime' ? 2.5 : 1.6 })),
        spots: PEOPLE.map((p, i) => ({ x: p.x, z: p.z, ry: p.face, act: ['wait', 'look', 'look', 'look'][i], role: i === 2 ? 'local' : 'tourist',
          top: p.top, bottom: p.bottom })).concat(CROWD_SPOTS),
        walkers: 14, maxVisible: 22, seed: 1192, students: true, radius: 95,
        focus: [[12.4, -7.6], [-12, -3.5], [120.5, -6], [126.4, -32], [142, 27]],
        // 遮断機が下りている間は踏切に入らない
        sharedSkip: (sh) => sh === CROWD_PATHS[1],   // 共通の群衆は踏切を渡らない（遮断機で止まれないため）
        blockedAt: (x, z) => S.gate > 0.05 && x > CROSS.x0 - 0.4 && x < CROSS.x1 + 0.4 && z > CROSS.z0 - 0.4 && z < CROSS.z1 + 0.4
      }) : null;
      if (!S.crowd) people(T, ctx);
      if (SK && SK.shotMarks) SK.shotMarks(T, ctx, layout.shots, (x, z) => heightAt(x, z));
      buildMoving(T, ctx);
    },
    update(dt, now, pos) {
      if (!S) return;
      S.player.x = pos.x;
      S.player.z = pos.z;
      updateTrain(dt);
      updateGate(dt);
      updateCars(dt);
      if (S.crowd) S.crowd.update(dt, pos);
    },
    backdrop(T, ctx) {
      const m = model();
      return m && F ? F.backdrop(T, ctx, m) : new T.Group();
    },
    /** テスト用：電車と遮断機の様子 */
    state: () => S && ({ train: { x: S.train.x, v: S.train.v, dir: S.train.dir, phase: S.train.phase }, gate: S.gate, trapped: S.trapped,
      crowd: S.crowd ? S.crowd.state() : null })
  };

  let makeKit = null;
  E.registerLayout(ID, (kit) => { makeKit = kit.makeKit; return layout; });
})();
