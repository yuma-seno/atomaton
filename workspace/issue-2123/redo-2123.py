import re
def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) == count, (p, old, s.count(old))
    open(p, "w").write(s.replace(old, new))

p = "src/workflows/actions/setup-bun.ts"
sub(p, " * (setup-bun's own cache saved at the end of the job.)\n */", """ * (setup-bun's own cache saved at the end of the job.)
 *
 * ## The cache is given a minute
 *
 * A slow cache service once held a restore for minutes and the job's own timeout
 * then cancelled it (#2123), so both cache steps are bounded and may fail: the
 * download is always there to fall back on. A restore that did not succeed is not
 * followed by a save, which would wait on the same service again.
 *
 * It may also leave a partial binary, which is deleted: setup-bun keeps whatever
 * answers `--revision` with the version asked for, as a binary cut short by a few
 * KB still does, and fails the step on one it cannot execute.
 */""")
sub(p, 'import { CustomAction, TypedOutputsStep }', 'import { Condition, CustomAction, TypedOutputsStep }')
sub(p, "/**\n * Key, restore, install, save on a miss.", """/** A step that hits this is a failed step, and the job goes on. */
const BOUNDED = { "timeout-minutes": 1, "continue-on-error": true };

/**
 * Key, restore, install, save on a miss.""")
sub(p, 'id: RESTORE_STEP_ID, with: cached });\n', """id: RESTORE_STEP_ID, ...BOUNDED, with: cached });
  const discard = new TypedOutputsStep({
    name: "Discard a partly restored Bun",
    if: Condition.isNot(restore.rawOutcome, "success"),
    shell: "bash",
    run: `rm -f ${BUN_PATH}\\n`,
  });
""")
sub(p, """    if: `${restore.rawOutputs["cache-hit"]} != 'true'`,
""", """    if: Condition.is(restore.rawOutcome, "success").and(Condition.isNot(restore.rawOutputs["cache-hit"], "true")),
    ...BOUNDED,
""")
sub(p, "[key, restore, new SetupBunAction(), save]", "[key, restore, discard, new SetupBunAction(), save]")

p = "src/workflows/actions/base.ts"
sub(p, " * names its own, next to the reason.\n *\n", """ * names its own, next to the reason.
 *
 * Ten rather than five because getting Bun onto the runner can itself be slow: a
 * cache restore and then a download once used up five and the job was cancelled
 * before its script started (#2123). The price is that a job that really hung is
 * noticed up to five minutes later.
 *
""")
sub(p, "SCRIPT_JOB_TIMEOUT_MINUTES = 5;", "SCRIPT_JOB_TIMEOUT_MINUTES = 10;")

for p, n in [("src/workflows/atomaton-check.wac.ts", 2), ("src/workflows/atomaton-deploy.wac.ts", 1)]:
    sub(p, '"timeout-minutes": 5,', '"timeout-minutes": SCRIPT_JOB_TIMEOUT_MINUTES,', n)
    sub(p, "import { DefinedJob, JobCondition, TypedOutputsStep }", "import { DefinedJob, JobCondition, SCRIPT_JOB_TIMEOUT_MINUTES, TypedOutputsStep }")
sub("src/workflows/atomaton-update.wac.ts", "not the shared five: it downloads", "not the shared script-job one: it downloads")
sub("src/workflows/atomaton-validate-pr.wac.ts", "// Not the five minutes a script job gets:", "// Not the bound a script job gets:")

p = "tests/contract/setup-bun.test.ts"
sub(p, "with?: Record<string, unknown> };", 'with?: Record<string, unknown>; "timeout-minutes"?: number; "continue-on-error"?: boolean };')
sub(p, "type Step = { id?: string; name?: string; uses?: string; run?: string; if?: string; ", "type Step = {\n  id?: string; name?: string; uses?: string; run?: string; if?: string;\n  ")
sub(p, "restores, installs and saves", "restores, discards a partial file, installs and saves")
sub(p, "const [key, restore, install, save] = steps.slice(at - 2, at + 2);", "const [key, restore, discard, install, save] = steps.slice(at - 3, at + 2);")
sub(p, "        // setup-bun's own cache is keyed", """        expect(discard?.if).toBe(`steps.${restore?.id}.outcome != 'success'`);
        expect(discard?.run).toBe(`rm -f ${BUN_PATH}\\n`);

        // setup-bun's own cache is keyed""")
sub(p, "and only on a miss.\n", "and only on a miss that was not cut off.\n")
sub(p, """        expect(save?.if).toBe(`steps.${restore?.id}.outputs.cache-hit != 'true'`);
""", """        expect(save?.if).toBe(
          `(steps.${restore?.id}.outcome == 'success') && (steps.${restore?.id}.outputs.cache-hit != 'true')`,
        );

        // A slow cache service costs a minute and never the job.
        for (const step of [restore, save]) {
          expect(step?.["timeout-minutes"]).toBe(1);
          expect(step?.["continue-on-error"]).toBe(true);
        }
""")
