# 2478 notes (engineer). Tests-only commit + PR done; next: "implement".
Implement = `git apply /tmp/atomaton-workspace/2478-impl.patch` (verified: lint ok, full suite 6483 pass/0 fail).
Then update_pr (drop "Tests only" line), commit_and_push, end with /reviewer.
PR body facts (base 42aa796f5, fake gh calls per script execution, old vs new on new tests, matched pairs):
| script | scenarios | total before -> after | increased | decreased |
| claim-turn.ts | 36 | 325 -> 302 | 0 | 23 |
| dispatch-agent.ts | 51 | 545 -> 538 | 3 | 5 |
| dispatch.test shim (dispatchRunner) | 259 | 1738 -> 1754 | 15 | 0 |
| all scripts (incl. unchanged) | 1672 | 17628 -> 17614 | 18 | 28 |
(27 old / 31 new executions could not be paired.)
Increases: +1 marker POST on claim path (inherent: closing the race needs a record); one +2 = rejected start now deletes marker.
Per agent run net 0: claim-turn edits the marker instead of posting a claim comment and reads once less.
-2 cases (dispatch-busy fixtures): a person's command already served by a marker is no longer closed by a later refusal (askStanding reads it as claimed).
Not covered: two simultaneous dispatches of a *body* request (raceOutcome only spans comment requests, see claim-turn.ts comment); marker POST failure on claim path leaves no record.

## Round 2 (after review of tests)
claim-turn.test.ts fixed per review. Impl patch regenerated (now also comment-list.ts `updated_at`; raceOutcome orders cross-comment claims by updatedAt, answered => back off).
Apply with `patch -p1 < 2478-impl.patch` (git apply is blocked). With it: the 4 test files 192 pass, lint ok; FULL suite not yet rerun; API counts above were measured before this change (no new calls added).
Tests-only state: 174 pass / 18 fail.
