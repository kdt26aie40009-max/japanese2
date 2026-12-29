# Local OCR assets

## Still photos

- [PP-OCRv3 ONNX models](https://github.com/Kazuhito00/PaddleOCRv3-ONNX-Sample/tree/05666adf8a3274017552cb3cac552cb1e134fb66/ppocr_onnx/model) from PaddleOCR, converted by Kazuhito00. Apache-2.0, see LICENSE. Multilingual_PP-OCRv3_det_infer.onnx and japan_PP-OCRv3_rec_infer.onnx are stored as paddle/det.onnx and paddle/rec.onnx.
- [Japanese dictionary](https://github.com/PaddlePaddle/PaddleOCR/blob/release/2.6/ppocr/utils/dict/japan_dict.txt) from PaddleOCR (Apache-2.0). The final space entry is restored in lens-detect.js before appending the recognizer's additional space class.
- [onnxruntime-web 1.14.0](https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.14.0.tgz) dist/ort.min.js, shared SIMD WASM in ../lens. See [MIT license](../lens/ORT-LICENSE) and [notices](../lens/ORT-ThirdPartyNotices.txt).

## 実写テスト

写真はリポジトリに含めない。再測定には以下のCommons原寸画像を外付けディスクの同一フォルダーに指定の名前で保存する。

- 2.jpg [Tokyo Station Signboard](https://commons.wikimedia.org/wiki/File:Tokyo_Station_Signboard.jpg) Lover of Romance~commonswiki, CC BY-SA 3.0
- 4.jpg [Yakitori Menu](https://commons.wikimedia.org/wiki/File:Yakitori_Menu_-_Tokyo_Japan.jpg) Donatingpictures, CC BY-SA 4.0
- 5.jpg [メニュー](https://commons.wikimedia.org/wiki/File:メニュー_(48840670392).jpg) Yuya Tamai, CC BY 2.0
- 7.jpg [ポテトチップス](https://commons.wikimedia.org/wiki/File:カルビー_ポテトチップス_うすしお味_-_石油原料節約パッケージ(2026).jpg) HiLens Image Works, CC0

Windows Chrome で `node tests/lens-photo-check.cjs <写真フォルダー> paddle` を実行する。全方式の比較では末尾の paddle を省き、@tesseract.js-data/jpn と jpn_vert の各 1.0.0 にある package/4.0.0/*.traineddata.gz を写真フォルダー配下の同じ相対パスに置く。出力した JSONL を `node tests/lens-model-check.cjs <モデルフォルダー> <JSONL>` に渡すと日本語が認識された行を英訳する。

2026-12-29 の指定6領域で、空白を除いて NFKC 正規化した完全一致は PaddleOCR 4件、既存の Tesseract 日本語整数版と浮動小数点版が各1件。縦書き専用 Tesseract は縦書き1件のみ試して不一致。PaddleOCR は駅名、味、料理名、注意文が一致し、装飾ロゴと縦書きメニューは未検出。方式ごとに行認識の設定が異なる。写真全体での一致率には換算できない。自動検出では駅名の末尾が落ち、包装裏面の小さい文字にも誤りが残った。M2M100 の英訳では正しく認識した味と料理名にも誤訳があった。

## Live and lightweight OCR

Unmodified distribution files selected on 2026-12-27. No CDN is needed. Serve the gzip file as binary data without an HTTP Content-Encoding header.

- [tesseract.js 6.0.1](https://registry.npmjs.org/tesseract.js/-/tesseract.js-6.0.1.tgz) — dist/tesseract.min.js and dist/worker.min.js with both bundled dependency notices. Apache-2.0, see LICENSE.md.
- [tesseract.js-core 6.0.0](https://registry.npmjs.org/tesseract.js-core/-/tesseract.js-core-6.0.0.tgz) — tesseract-core-lstm.wasm.js. Apache-2.0, see LICENSE.
- [@tesseract.js-data/jpn 1.0.0](https://registry.npmjs.org/@tesseract.js-data/jpn/-/jpn-1.0.0.tgz) — 4.0.0_best_int/jpn.traineddata.gz only. [Tesseract Japanese integer model](https://github.com/tesseract-ocr/tessdata_fast), Apache-2.0, see LICENSE. No package wrapper code is used.

Retain both license files and both min.js.LICENSE.txt notices in the public build.
