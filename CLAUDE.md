# CLAUDE.md

ブラウザで動く練習用 MIDI プレーヤー。ビルド不要の静的サイトで、GitHub Pages で公開する。仕様と使い方は `README.md`。

## 方針

- 公開リポジトリなので、楽譜や MIDI など著作物由来のデータを置かない。曲は利用者が各自の端末から読み込む
- 外部ライブラリを使わない（MIDI 解析、Web Audio、canvas 描画はすべて `index.html` 内）

## ハーネス

- 動作確認: `python3 -m http.server <port> --bind 127.0.0.1` で配信し、Playwright で開く。手元の MIDI をファイル入力から追加し、再生・一時停止・シーク・ループ・削除・オフライン再読み込みを確認する
- Service Worker は localhost か HTTPS でしか動かない
- 公開: `main` に push すると GitHub Pages（ブランチ `main` のルート）に反映される
