# atomaton のブラウザアイコン

`atomaton.svg` が本体です。タイル（角丸の四角）に、幹が1本と枝が2本。issue tree をそのまま描いています。

## なぜこの形か

タブのアイコンは 16px で読めなければ何も言えません。その大きさで残るのは、太い線と単純なシルエットだけです。3案を作って 16px で見比べました。

- **枝（採用）** — 幹1本・枝2本。線がまっすぐで太さが一定なので、16px でも欠けない。issue tree という、この ページが描いているものをそのまま指す。
- **A のモノグラム（`atomaton-alt-a.svg`）** — 16px でもっとも確実に読めるのは文字です。ただ、タブの中では「文字の形をしたアイコン」の一つになり、隣のタブと見分ける手がかりが弱い。
- **3つの点と線（不採用）** — きれいだが、16px では点がぼやけて線が消える。
- **3本のバー（不採用）** — 16px では隙間が1px を切り、3本が1つの塊になる。

枝にした理由は、16px でシルエットが残ることと、このページの題（issue tree）を直接的にはっきり指すことの両方です。A は同じタイルと同じ色で作ってあるので、差し替えたいときは `atomaton-alt-a.svg` を `atomaton.svg` の代わりに置くだけです。

## 色

| 用途 | 値 | 出どころ |
| --- | --- | --- |
| タイル | `#1D4ED8` | dashboard の `--run`（走っている、の青） |
| 図形 | `#F7F7F5` | near-white。`#fff` より紙に見える |
| モノクロ版のインク | `#1B1B1F` | near-black |

コントラストは約 7:1 で、図形が意味を運ぶのに必要な 3:1 を大きく超えています。タイルが背景を持つので、ライトのタブでもダークのタブでも同じように見えます。

## サイズ

| ファイル | 使いどころ |
| --- | --- |
| `atomaton.svg` | ブラウザのアイコン（SVG を読むブラウザ） |
| `atomaton-16.png` / `-32.png` / `-48.png` | タブ、ブックマーク、ブックマークバー |
| `atomaton-180.png` | `apple-touch-icon`（ホーム画面） |
| `atomaton-512.png` | README、SNS のカード、大きいところ |
| `atomaton-mono.svg` / `-512.png` | 1色で置きたいところ（印刷、白黒の資料） |

## ページへの入れ方

この ページは `issue-tree-dashboard.ts` が1ファイルで書き出していて、外部へのリクエストを持ちません。アイコンも同じ約束の中で入れるなら、SVG を data URI にして `<head>` に1行足すのが一番小さいです。

```html
<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5NiA5NiI+PHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiByeD0iMjAiIGZpbGw9IiMxRDRFRDgiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNGN0Y3RjUiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTMyIDIyIFY3NCIvPjxwYXRoIGQ9Ik0zMiAzNCBINjQiLz48cGF0aCBkPSJNMzIgNjIgSDY0Ii8+PC9nPjwvc3ZnPg==">
```

これは 286 バイトの SVG を base64 にした 384 文字で、`favicon-datauri.txt` にそのまま置いてあります。サーバのルートにファイルとして置く手もあります（`atomaton-dashboard` ブランチの `index.html` の隣に `favicon.svg`）が、その場合はページが2ファイルになります。

## モックについて

`tab-preview.png` は、タブの中でどう見えるかを確かめるために作った**模擬**です。ブラウザのスクリーンショットではありません。ライトとダークのタブ帯に 16px で置き、下に 16/32/48/96 を並べています。

## 確かめていないこと

- 実際の Chrome・Safari・Edge のタブでは見ていません。見たのは上のモックと、Chromium の描写だけです。
- `.ico` は作っていません。16/32 の PNG と SVG で足りる想定ですが、古い環境を切るなら `.ico` が要ります。
- ブランドカラーは決まっていないので、dashboard の青（`--run`）を借りました。別の色が決まったら `--run` ではなく独立したブランド色に切り出すべきです。
- Windows のタスクバー、macOS の Dock、ホーム画面の実際の見え方は未確認です。
- 文字を組んだロゴ（ワードマーク）は作っていません。必要なら別の仕事です。
