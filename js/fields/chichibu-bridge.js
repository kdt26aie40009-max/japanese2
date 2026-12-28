/**
 * 聖地巡礼：秩父・旧秩父橋のまわり（埼玉県秩父市、荒川の谷）の 3D ステージ。担当：Claude 2
 * - 地図（歩ける所・高さ・階・地点）は chichibu-bridge.layout.js、造形は chichibu-bridge.model.js（どちらも Blender の
 *   スクリプト tools/blender/fields/chichibu_bridge.py が書き出す。元データは chichibu-bridge.blend）。
 * - 地図 © OpenStreetMap contributors（2 本の橋・道・階段・建物・川・林）、標高 国土地理院（高さは標高 − 170 m）。
 * - 旧秩父橋（1931年のアーチ橋）の床と、その下の河原の両方を歩ける（橋の床は 2 階として扱う）。
 *   川の水面は先に描く（water:river）。遠くの山は目の高さに合わせて動かす（谷の底でも台地でも同じ見上げる角度）。
 *   札所の堂の中は作らない。
 * - アニメの絵・キャラクター・場面・ポスターの構図・音楽は使わない。
 */
(function () {
  'use strict';
  const K = window.IJC && window.IJC.SeichiKit;
  if (!K) return;
  K.stage('chichibu-bridge', {
    seed: 2011,
    touchKeep: { grass: 2, bush: 2, garden: 2, rock: 2 },
    water: ['water:river'],
    backdropEye: 1.6,
    colors: { ground: 0x809a5e, walk: 0x6a6b6d }
  });
})();
