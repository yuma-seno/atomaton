#2434 implementation, set aside while the tests-only PR is reviewed.
Finished and verified on base 5753c297: typecheck ok, unit 6353 pass / 0 fail, e2e 14 pass (ATOMA_BIN=/usr/local/bin/atoma).
When told "implement": `cp -r /tmp/atomaton-workspace/impl/src/. src/` (tests are already committed and are not in this copy),
check `git diff`, run typecheck/test/e2e, commit_and_push, update_pr (drop the "Tests only" line), end with /reviewer.
If these files are gone or the base moved under them, diff before copying.
