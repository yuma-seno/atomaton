# atomaton — マスコット案とフィーチャーグラフィック

## マスコット4案

すべて 128 のグリッド、線と面は1色（`#15191F`）。`-dark.svg` は同じ形を `#F7F7F5` で描いたもので、暗い背景に置くとき用です。目はマスクで抜いてあるので、どの背景でも背景色が透けます。

| ファイル | 何か | なぜ |
| --- | --- | --- |
| `mascot-robot.svg` | 角丸の頭、目、口、アンテナ | atomaton の「automaton」そのもの。いちばん名前を説明している |
| `mascot-blob.svg` | まるい体、触角2本 | ノード1つと子2つ。issue tree を生き物にするとこうなる |
| `mascot-sprout.svg` | 芽（茎と2枚の葉） | 顔はない。マーク寄りで、大きい図版やアイコンに向く |
| `mascot-bug.svg` | 虫 | issue は bug、という言葉あそび。足が細いので小さいサイズでは粗く見える |

24px でも読めるのは robot と blob です。sprout は 24px だと芽だと分かるものの顔がないので「マスコット」ではありません。bug は 24px で足がトゲに見えます。

## フィーチャーグラフィック

`feature-dark.svg` / `feature-light.svg`、どちらも 1280×640。

- 左に「a」のマーク（角丸タイル、中の文字は抜き）。
- 右に issue tree の行。状態の点（青＝実行中、橙＝needs you、灰＝open、緑＝done）、タイトルを表す棒、PR のチップ（紫）と、行をつなぐレール。
- 文字は入れていません。ここにはフォントが無く、文字を `<text>` で置くとベクターとして残らず、環境によって違う形になるためです。README の見出しが名前を持ち、画像は絵に徹しています。

README では次のように置きます。

```md
![atomaton — an issue tree on one page](path/to/feature-dark.png)
```

## 確かめていないこと

- 実際の GitHub の README での表示は見ていません。見たのは Chromium の描写だけです。
- ダークテーマの README で `feature-light.png` を選ぶと浮きます。テーマ別に画像を出し分けるには `<picture>` と `prefers-color-scheme` が要りますが、README では効きません。どちらか1枚を選ぶか、両方並べる形になります。
- ワードマーク（文字を組んだロゴ）は作っていません。
