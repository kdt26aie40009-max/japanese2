/**
 * 聖地巡礼：須賀神社と男坂の階段（新宿区須賀町）の 3D の地図。担当：Claude 2
 *
 * - 地図（歩ける所・高さ・地点）は js/fields/suga-jinja.layout.js（Blender のスクリプトが書き出す）。
 *   造形は suga-jinja.model.js（3D を開くときだけ読み込む）。元：tools/blender/fields/suga_jinja.py と suga-jinja.blend。
 * - 地図 © OpenStreetMap contributors（道・建物の位置と大きさ）、標高 国土地理院（谷と台地の高低差）。
 * - 社殿・墓地・駐車場・家の敷地には入れない。アニメの絵・キャラクター・場面の画像は使わない。
 */
(function () {
  'use strict';
  const K = window.IJC && window.IJC.SeichiKit;
  if (!K) return;
  K.stage('suga-jinja', {
    backdropEye: 1.6,   // 遠くの景色を歩く人の目の高さに合わせる
    seed: 1634,
    touchKeep: { grass: 2, bush: 2, hydrangea: 2, pot: 2, garden: 2 },
    colors: { ground: 0x7f8f68, walk: 0x6a6b6d }
  });
})();
