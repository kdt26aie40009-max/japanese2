/**
 * 聖地巡礼：豊郷小学校旧校舎群（滋賀県犬上郡豊郷町）の 3D ステージ。担当：Claude 2
 * - 地図（歩ける所・高さ・階）は toyosato-school.layout.js、造形は toyosato-school.model.js（どちらも Blender のスクリプト
 *   tools/blender/fields/toyosato_school.py が書き出す）。
 * - 校舎の中は 1〜3 階を歩ける（中央の階段で上り下りする）。見学できない部屋は扉を閉めた形。
 */
(function () {
  'use strict';
  const K = window.IJC && window.IJC.SeichiKit;
  if (!K) return;
  K.stage('toyosato-school', {
    backdropEye: 1.6,   // 遠くの景色を歩く人の目の高さに合わせる
    seed: 1937,
    touchKeep: { grass: 2, bush: 2, garden: 2 },
    colors: { ground: 0x86995c, walk: 0x6a6b6d }
  });
})();
