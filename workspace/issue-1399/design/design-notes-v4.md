# atomaton-dashboard v4 — #1399 の設計メモ

`dashboard-v4.html` が本体です。`dashboard-v4-scope.html` は Show のプルダウンを開いた状態、`dashboard-v4-people.html` は People を開いた状態。同じ CSS で、開いているものだけが違います。前の版（v3）は `designs/1399/v3/` にあります。

## v3 から変えたこと

**Pull request を Issue と同じ行にした。** 行の形は Issue と同じで、`PR` のラベル、紫の番号、左の紫のレールの3つで一目で分かれます。行は、その PR が届ける Issue の子として、sub-issue より先に並びます。

これで「PR のラベルにホバーしたら題名」は要らなくなりました。題名が行にあるからです。狭い画面では PR 行が `Pull requests · 2` の1行に畳まれ、開けば題名ごと出ます。

**PR の状態語を CI の事実に置き換えた。** `draft` / `CI running` / `CI failing` / `CI green` / `merged` / `closed` の6つです。v2 の `review` は「チェックが緑」を意味していて、レビュー中かどうかは見ていませんでした。`checksOf` はすでに PENDING / FAILURE / SUCCESS を返しているので、そのまま語にできます。`merged` だけ GitHub と同じ紫にして、Issue の4状態と混ざらないようにしました。

**動いているエージェントを行に出した。** 青いバッジが「いま run が動いている」、灰色が「止まっている（`needs you` で park 中など）」。

出どころは、その node の最新コメントの footer `_run by [agent](run)`（`post-result-comment` が必ず書く）か、`<!-- atomaton:dispatch=<agent> -->` のマーカーです。どちらも既存の GraphQL クエリに `comments(last: 5) { nodes { body } }` を足せば取れます。480 Issue × 5 で 2400 ノードなので、重いほうの変更です。安い代替は `atomaton-data` の `sessions/issue-N/<agent>.json` を `git ls-tree` で読む方法で、「最後に走った人」は分かりますが、いま動いているかは分かりません。名前は sessions から、live かどうかは `atomaton/in-progress` ラベルから、という組み合わせが一番安いと考えています。

**スコープをプルダウンにした。** `Show: Active ▾` の1つで、中に Active / Needs you / Running / Open / Done / All と件数が並びます。チップの列はやめました。常に見たい数字だけヘッダーに残して、`3 need you` を赤いピルにしています。`Done` は GitHub の closed と同じ集合です（`classifyState` が CLOSED を先に見るため）。

## 挙動の2つの不具合について

**閉じた Issue が needs you のまま残る。** ページは run の開始と終了でしか書かれません。close は run を起こさないので、ページは閉じる前の状態を持ち続けます。直すのは生成側です。`atomaton-sub-issue-closed` は `issues: closed` で動いているので、そこに dashboard の書き出しを足し、root Issue の close も拾えるように範囲を広げるのが素直です。同じブランチへ push する書き手が2人になるので、concurrency か再試行が要ります。

同じ理由で、ラベルが変わったとき（人が答えて `waiting-for-person` が外れたとき）と、CI が終わったときも、ページは古いままです。`labeled` / `unlabeled` と `check_suite: completed` を足すか、15分ごとの定期更新を1本置くと、「いつ更新されるか」の説明がイベントの一覧で済みます。

**Open なだけの PR が review になる。** 上の状態語で解消します。チェックが緑なら `CI green`、走っていれば `CI running` です。

## データの追加

- PR: `title`、`author { login avatarUrl }`、`comments(last: 5) { nodes { body } }`。いまの `PRS_QUERY` はこのどれも取っていません。
- Issue: `author { login avatarUrl }`、`comments(last: 5) { nodes { author { login avatarUrl } body } }`。
- アバターは生成時に data URI で埋め込みます。v2 の「外部リクエストを一切しない」を守れて、ログインで畳めば20人分ほどです。

## 決めたこと

- 同じ PR が複数の Issue を閉じるときは、**最小番号の Issue の下にだけ**行を出します。同じ PR 行が2箇所に出ると、状態が片方だけ古く見えるためです。
- エージェントがいない行は `—` だけ。空のバッジは置きません。
- フィルタは行を隠すだけ、並び替えは DOM の並べ替え。描き直しません。
- フィルタは URL のクエリ、折りたたみは localStorage（v3 から変更なし）。

## 決めていないこと

- CI の verdict が NONE の PR を何と呼ぶか（`no CI` か、`open` に寄せるか）。
- `Done` のスコープで、閉じた Issue の下の merged PR をどこまで出すか。
- エージェントの名前を thread から取るか sessions から取るか（上の2案）。

## 確かめていないこと

- この環境に CJK フォントが無いので、見本の題名は英語です。日本語の題名が折り返したときの見え方は見ていません。
- 実データ量では通していません。見本は 15 行、実物は 339 Issue と 302 PR です。
- アバターは頭文字の丸です。GitHub の実画像を並べた見え方は見ていません。
- Chromium だけで見ています。Safari と Firefox は未確認です。
- PR 行の折りたたみは、狭い画面のときだけ JS で閉じています（プロトタイプは1行）。
