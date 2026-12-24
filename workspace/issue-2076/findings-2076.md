# #2076 調査結果（最後の request_close_issue の summary にこの表を載せること。Issue 本文の終了条件）

| 場面 | 今の動き（根拠） | あるべき動き | 担当 |
|---|---|---|---|
| 子待ちの親に !stop：親自身 | 待ちを解いて人の番（request-stop.ts の parkExit） | 今のまま | - |
| 同：動いている子・PR | 停止依頼が届き、今のステップ後に止まる（work-tree.ts across/nodesToStop） | 今のまま | - |
| 同：子待ちの子（孫を持つ） | 停止依頼のコメントだけ。待ちは残り、人のコメントは消え、札も残る。park/hold/launch 記録の解除は指定ノードだけ（request-stop.ts main）。再現済み | 届いた全ノードで解いて人の番 | 子1 |
| 親を止めたあと /agent で起こす | 子孫が動いているかを見る関門がどこにもない（countOpenSiblings は集約だけ、startBlocker は closed/stop だけ） | 子孫が動いている間は断る。止まって動いていない子は妨げない | 子2 |
| 子だけ !stop | 親は待ったまま（childStillWorking: launched && !reported && !merged） | 今のまま | - |
| !resume（親） | 親の agent と子孫を同時に起こす（workflow の resumeStep + resume-subtree.ts） | 動く子がある親は起こさず子待ちに戻す | 子3 |
| !resume：待機中だった中間ノード | running 扱いで対象外、lastEnding=waiting、standingStop が残り孫の起動も塞ぐ。再現済み | 子待ちに戻し孫を起こす | 子1+子3 |
| !resume：止めたとき run の無かった親 | 「!resume」は turn の event でないので停止が立ったままで、子孫の dispatch が全部 blocked。判定関数で再現済み | 子孫が再開する | 子3 |

再現スクリプト: /tmp/atomaton-workspace/repro/repro.ts, repro2.ts（偽 gh を bin/ に置く）
別 Issue で扱い中: エージェント起点の親起こし=#2073, base-sync=#2080, waiting_issue=#2079
依存: 子3 は 子1・子2 のマージ後に起動する。

2026-12-24: #2082/#2083/#2084 はマージ済み。main を取り込んだ (b67622fb)。残りの穴「run 開始前に止まった子を !resume が起こさない」を #2264 (engineer) に切った。
#2264 がマージされたら: create_pr(main 向け) → 上の表を PR 本文と close の summary に載せる。
既知の未修正: 待ちの記録・停止の取り下げの書き込み失敗は警告のみ（#2084 の報告）。CI 誤判定は #2117。
