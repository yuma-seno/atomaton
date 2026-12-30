# #2439: next run after the tests-only review says "implement"
- Restore: `cp -r /tmp/atomaton-workspace/impl/. .` (full implementation, incl. new freeze-gate.ts / freeze-guard.ts).
  If the base moved and touched those files, merge by hand against it instead of overwriting.
  With it: typecheck clean, `bun run test` 6378 pass / 0 fail (before the two fixture changes in claim-turn / expire-checks-wait tests; re-run).
- Then update_pr (drop the "Tests only" line), commit_and_push, end with /reviewer.
- PR body facts (Japanese):
  - calls, no freeze, before->after: conclude-issue "last sub-issue" rest 17->19, graphql 14->15; "sibling still open" rest 10->12, graphql 9->10;
    "reads closed during wait" rest 16->18, graphql 18->19; merge_pr post-merge restart total 32->35, comments 6->7.
  - one freeze check: root node 3 calls (state, graphql, comments); 2-node chain 7. Comment workflow: only for commands; ordinary comment only when about to delete.
  - not gated, on purpose: writes of an already-running process (validate-pull-request's own comments/checks), release detector / manual dispatchUpdate, runner-health notice issue.
  - gates without their own test: lost-wake, aggregation parent wake, auto-merge handBack/enqueue, turn-labels unlessFrozen, dispatch-pr-validation fork refusal, merge tool.
  - unreadable chain: executeMerge refuses, comment guard does not delete; run starts keep the old rule.
- Closing to the caller: end with `/atomaton`. Close condition: PR merged into atomaton/issue-2148 and verified at that head.
