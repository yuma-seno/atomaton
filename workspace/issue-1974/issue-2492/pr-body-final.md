ラベルを書く処理は、書く直前に読んだノードの状態(`Fresh<NodeWear>`)だけを受け取るようにしました。あわせて、reviewer が CI 待ちのあいだに自分を呼び直すと、run の終わりに「人の番」が書かれる不具合を直しています。

受け入れ条件 1 は、**ノードの状態とラベルの読み取りについてだけ**満たしています。引数の `phase`(どちらの番か)を古いスレッド判定から作っても、型エラーにはなりません。`restand` を呼び手ごとに足すと書き込みのたびに GraphQL の読み取りが増え、持ち主の「API の回数を増やさない」に反するためです。

## 型の形(#2493・#2494 が続く形)

- GitHub の内容から書き込みを決める関数は、`Fresh` の読み取りを引数で受け取り、自分では読みません。
- ラベル書き込みでは `applyTurnLabels(phase, restandWear(repo, number), options)` とし、呼び手が自分の最後の書き込みのあとで読んで、そのまま渡します。
- `restand` は使いません。`restand` はラベルを取得せず、スレッドの GraphQL 読み取りが増えます。`restandWear` は `applyTurnLabels` が中で行っていた REST の読み取り 1 回を移したものです。
- 古い状態を渡すと型エラーになることは `lib/turn-labels.test.ts` の `@ts-expect-error` で確かめています(`bun run typecheck` で検査)。

## 直した不具合

`manage-turn-labels --act reconciling` は、次の依頼が CI 待ちでも、自分が受けた依頼の再起動の要否を調べていました。その依頼のあとには自分の `done` があるので「人に返した」と判定し、`waiting-for-person` のままにしていました。`labelPhase` は、機械の番では再起動の判定をしないようにしました。CI 待ちと起動後の両方を、patrol と run の終わりの 4 通りで `patrol-turns.test.ts` に足しています。既存の表の期待値は変えていません。

## API の回数(base `47d200751` との比較)

同じ試験データを base と新しいコードに流し、偽の `gh` が受けた呼び出しをスクリプトの実行ごとに数えました。

| スクリプト | シナリオ数 | 合計(前 → 後) | 増 / 減 |
| --- | --- | --- | --- |
| patrol-turns | 192 | 4381 → 4381 | 0 / 0 |
| manage-turn-labels | 47 | 336 → 332 | 0 / 1 |
| validate-pull-request | 127 | 2176 → 2176 | 0 / 0 |
| request-stop | 35 | 839 → 839 | 0 / 0 |
| reconcile-run-ending | 79 | 737 → 737 | 0 / 0 |
| post-result-comment | 82 | 734 → 734 | 0 / 0 |
| expire-checks-wait | 30 | 440 → 440 | 0 / 0 |
| resume-subtree | 11 | 395 → 395 | 0 / 0 |
| dispatch-agent | 31 | 269 → 269 | 0 / 0 |
| resume-waiting-issue | 16 | 139 → 139 | 0 / 0 |
| report-cancelled-run | 16 | 44 → 44 | 0 / 0 |

減った 1 件は、直した不具合のシナリオです(13 → 9)。`auto-merge`、`merge-queue-ports`、MCP の `issues.ts` はこの方法では数えていません。3 つとも同じ読み取りが呼び手側へ移っただけです。

`bun run lint` は通り、`bun run test` は 6506 件すべて成功です。#2461 の「残した判定」の表の行は動かしていません。
