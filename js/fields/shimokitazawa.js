/**
 * 聖地巡礼：下北沢（東京都世田谷区）の 3D ステージ。担当：Claude 2
 * - 地図（歩ける所・高さ・地点）は shimokitazawa.layout.js、造形は shimokitazawa.model.js（どちらも Blender のスクリプト
 *   tools/blender/fields/shimokitazawa.py が書き出す。元データは shimokitazawa.blend）。
 * - 地図 © OpenStreetMap contributors（道・建物・駅・線路の位置と大きさ）、標高 国土地理院（東と南へ下がる土地）。
 * - 店の看板は無地（実在の店の名前・ロゴなし）。ライブハウスの階段は架空の例で、地下の入口のホールまで入れる。
 * - 駅は改札の前まで。アニメの絵・キャラクター・場面の画像・音楽は使わない。
 */
(function () {
  'use strict';
  const K = window.IJC && window.IJC.SeichiKit;
  if (!K) return;
  K.stage('shimokitazawa', {
    backdropEye: 1.6,   // 遠くの景色を歩く人の目の高さに合わせる
    seed: 2022,
    touchKeep: { grass: 2, bush: 2, garden: 2 },
    colors: { ground: 0x8f8b82, walk: 0x5f6164 }
  });
})();
