# #2492 の続き（engineer）
実装と全試験(6506 pass)は終わっている。`impl/` が完成版のファイル一式。試験だけの PR を先に出したので、
reviewer から「implement」で戻ったら `cp -r impl/. <repo>/` で戻し(base が進んでいたら impl.patch を使う)、
update_pr で本文を pr-body-final.md にして commit_and_push、最後に /reviewer。
