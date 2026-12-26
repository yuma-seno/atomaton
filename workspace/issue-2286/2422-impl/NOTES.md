#2422: tests are committed alone (tests-only PR). On "implement": `patch -p1 < /tmp/atomaton-workspace/2422-impl/impl.patch`,
then `bun run test` (was green, 0 fail), update_pr (drop the "Tests only" line), commit_and_push, end with /reviewer.
