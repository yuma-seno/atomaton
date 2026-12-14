# #1404 目視確認の再現手順（2026-12-14 の run で実測したもの）

## 分かったこと

- この実行環境には **CJK フォントが無い**（`fc-list :lang=ja` が空）。
  Chrome で日本語を描くと全部 □（豆腐）になる。
- `bun add` は `bun is unable to write files to tempdir: EACCES` で失敗する。
  **npm** なら通る: `npm install --cache /tmp/verify/.npmcache <pkg>`。
- `node_modules/playwright-core` を repo に symlink すれば
  `bun src/content/skills/design/screenshot/scripts/shot.mjs ...` が
  そのまま動く（commit されない。今回の run の終わりに削除した）。

## 再現手順（/tmp は run をまたがない。作り直す）

```
mkdir -p /tmp/verify && cd /tmp/verify && npm install --cache .npmcache playwright-core @fontsource/noto-sans-jp
ln -s /tmp/verify/node_modules/playwright-core \
   /home/runner/work/atomaton/atomaton/node_modules/playwright-core
```

フォントは `data:` URL で埋め込む（`file://` のページから `file://` の
フォントは読めない — 実測）。woff2:
`/tmp/verify/node_modules/@fontsource/noto-sans-jp/files/noto-sans-jp-japanese-400-normal.woff2`

```html
<style>@font-face{font-family:"Noto Sans JP";font-weight:400;
  src:url("data:font/woff2;base64,...") format("woff2")}</style>
```

図をラスタライズするときは XML 宣言の無い SVG を HTML に**インライン**で
埋め、`<meta charset="utf-8">` を必ず入れる（無いと mojibake する）。

## 残っていること

- `fonts-noto-cjk` を `environment.setup_commands` に入れるのは #1405 /
  #1406（config.yaml は governed）。入るまで screenshot スキルは日本語で
  終了コード 1 を返す（設計どおり）。
- PNG は `business-docs` ブランチの `design/1404/` に公開済みで、PR #1419
  の本文に貼ってある。
