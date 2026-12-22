# #2037 engineer notes (run of 2026-12-22)

WARNING: running `bun test src/entrypoints/machinery` whole in one shell call hung the shell tool. Run narrower sets.

## Base
atomaton/issue-1958 does not exist on origin yet; create_pr resolves the base itself.

## "Before" [gh-calls], runner job 157648455008 (run 51058442974, job total=301)
metrics report 116 (artifacts zip 113 = sibling #2034); dashboard 42 graphql at end (+ ~42 at start);
post-result 15 (graphql5, run list4, issue2, comments2, run1, comment1); labels reconciling 13
(run list4, graphql3, issue3, comments1, labels1, label create1); claim-turn 12 (comments6, graphql3, issue2, comment1);
dispatch-agent 12 (comments5, graphql3, issue3, dispatch1); turn-ending 9 (run list4, graphql3, issue1, comments1);
fetch-events 8 (graphql5, issue1, comments1, pr list1); resolve-issue-branch 6 (graphql2, refs2, issue1, pulls1);
sync-ancestor 5 (graphql3, ref1, pulls1); restore-workspace 3 (graphql3 = parent walk, one per hop);
read-callees 3; wake-held 3 (graphql); decide-reask 2; report-cancelled 2; dispatch-loop 1; labels closing 1 (issue).

## Design idea
- opt-in per-judgment memo (`sharedNodeReads(fn)`), any write through gh/ghGraphql/ghAs/dispatch clears it; race checks / read-backs stay outside.
- parent chain walk (workspaceScope, resolveNotify) -> one nested GraphQL `parent{parent{...}}`.
- one reader per kind: issue object REST, comments REST (thread.ts listComments), parent/sub-issues.

## Run 3 (after recover): code committed to branch atomaton/issue-2037
sharedReads in gh.ts, issue-object.ts, link-history per-node memo, scopes on judgments. Next: tests, contract test, counts, PR.
