# #2062 の引き継ぎ (engineer)

実装と確認は済み。残りはコミットと PR 作成だけ (GitHub API のレート制限で commit_and_push が失敗)。

作業ツリーが残っていなければ、リポジトリ直下で `python3 -I /tmp/atomaton-workspace/nodraft.py` を実行すると同じ編集になる。
確認済み: `bunx tsc --noEmit` exit 0、`bun test src/domain tests/contract/{agent-definitions,push-sites,skill-catalog}.test.ts` 1624 pass、
`bun test src/entrypoints/tools/mcp/mcp.test.ts -t "create_pr|update_pr"` 30 pass。全件は CI に任せる (shell が固まった: #2185)。

## commit message
テストを先に出す PR を draft で開くのをやめる
(理由: 赤の CI でマージは止まるので draft は重複。途中で止まると draft の PR が残る。)

## PR (reviewer="reviewer")
title: テストを先に出す PR を draft で開くのをやめる

- `create_pr` の `draft` と `mark_ready_for_review` を削除 (他の使い道なし)。
- テストだけの PR は本文に `Tests only — implementation to follow.` を書く。reviewer はこの一文と「差分がテストだけ」の両方で見分ける。
  緑ならテストが変更を確かめていないので差し戻し。テスト以外が入った後の赤は欠陥。実装後は engineer が update_pr で一文を消し、`/reviewer` で終える。
- 赤で止まる試験 (既存で足りる。追加なし): merge-readiness.test.ts の
  ルールセットあり = "a blocked verdict names the required check that is failing"、
  なし = "a repository that cannot have branch rules > a failing check blocks the merge even though GitHub calls it mergeable"、
  作業ブランチ = "refuses a head nothing has validated, and a red one"。
- 取り込み後: 人が開いた draft を止める blocker とダッシュボード表示は残す。エージェントが取り込み前に draft で開いた PR は、人が「Ready for review」を押す。
  本文に一文のない古いテストだけの PR は、reviewer が赤を欠陥として engineer に返し、実装が足されて進む。
  このリポジトリの draft は #1965 (yuma-seno が手で開いたもの) だけとの前段の調査。対応不要。
