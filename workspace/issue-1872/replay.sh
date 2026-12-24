#!/bin/bash
# Replays the source-side resolution of the merge of main into atomaton/issue-1872.
# Run from the repo root, after merge_base_into_branch reported conflicts.
W=/tmp/atomaton-workspace
python3 -I $W/res.py src/domain/work/turn.ts $W/h_turn.txt
for f in src/entrypoints/machinery/decide-turn-ending.ts src/entrypoints/machinery/lib/agent-env.ts src/entrypoints/machinery/lib/agent-env.test.ts src/entrypoints/machinery/lib/post-result/comment-body.ts src/entrypoints/machinery/post-result-comment.ts src/entrypoints/tools/mcp/lib/github/git.ts src/workflows/runner/report.ts src/domain/work/turn-standing.ts; do
  git diff 75e774b9^ 75e774b9 -- $f | git apply -R --3way; done
python3 -I $W/res.py src/entrypoints/machinery/lib/post-result/comment-body.ts o
python3 -I $W/res.py src/domain/work/turn-labels.ts t $W/h_tl.txt
python3 -I $W/res.py src/entrypoints/machinery/lib/thread-standing.ts o
python3 -I $W/res.py src/adapters/github/thread.ts t t
python3 -I $W/res.py src/entrypoints/machinery/patrol-turns.ts $W/h_p.txt $W/h_p2.txt
python3 -I $W/res.py src/entrypoints/machinery/reconcile-run-ending.ts t
python3 -I $W/res.py src/workflows/atomaton-validate-pr.wac.ts t
python3 -I $W/res.py src/domain/work/pr-validation.ts o
python3 -I $W/red.py
python3 -I $W/pat.py
python3 -I $W/post.py
