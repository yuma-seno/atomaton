# Issue #1193 — 更新の流れの修正（2026-12-10 の run のメモ）

## 分解

- #1201（engineer）: PR 探索を自分のリポジトリに絞る。open-pull-request.ts:34 `openPrForHead`、呼び出し側 update-atomaton.ts:667-711。
- #1202（engineer）: 枝の食い違いで退くとき、理由と次の手を source スレッド → 開いた知らせ Issue の順で残す。update-atomaton.ts:632-636。
- 決定待ち: 人が閉じた更新 PR を「その版を見送る」意思と扱うか。#1201・#1202 が閉じたあと、@yuma-seno に推奨つきで一度だけ質問する。答えが出てから 3 つ目の leaf を作る。

## 推奨（質問時に使う）

閉じた更新 PR は「その版を見送る」意思と扱うことを推奨。理由: 閉じても意味がなければ、版を拒む手段が一つも無くなる（枝は毎 run 作り直され、チェックが緑なら自動マージされる）。知らせの Issue が閉じても開き直る現状（notify-new-release.ts、findOpenNotice は open しか見ない、notice-issue.ts:42）と足並みを揃えるなら「閉じる＝意味なし」になるが、それだと拒否の操作が存在しない。

## 読み取りで確認済みの事実

- openPrForHead: `gh pr list --repo --head <branch> --state open --json number`。`gh` 失敗時も 0 を返す（重複 PR の恐れ、範囲外として記録済み）。
- 食い違い退き: WARN 1 行 + 裸の return。findOpenNotice は 732 行目以降のみ。
- 知らせ Issue: findOpenNotice（lib/notice-issue.ts:42）は open のみ。閉じたら次 run 新規作成。
- 枝名: updateBranchFor(tag) = `atomaton/update-<tag>`（lib/update-branch.ts:10-12）。
- この 3 スクリプトの専用試験ファイルは存在しない。contract 試験が wiring を参照するのみ。

## delegate の失敗

free delegate は orcarouter/free の枠切れ（402）で使えない。有料 delegate_large は動いた。
