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
