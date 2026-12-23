# #2167 engineer: timeout on gh.ts run()  (request: Refs #2167, do not close; only run() in gh.ts)

Not committed: commit_and_push got "API rate limit exceeded for installation" (11:49-11:52 UTC).
Re-apply the edits below, run typecheck + focused tests (do NOT run full `bun run test` locally,
the shell stopped answering after it), commit, create_pr(reviewer="reviewer").
Verified before the shell died: gh.test.ts + adapters.test.ts = 87 pass. Typecheck not run
(a by-reading review expects it to pass).

## src/adapters/github/gh.ts — replace `function run`
```ts
/**
 * How long one `run` child may take. `spawnSync` blocks the process, so no deadline a
 * caller holds is looked at until the child is gone. This stops a hang, and is not a budget:
 * it has to leave room for a release download or a long paginated read.
 */
const RUN_TIMEOUT_MS = 10 * 60_000;

function run(cmd: string[], env?: Record<string, string | undefined>): RunResult {
  const proc = Bun.spawnSync({
    cmd,
    stdout: "pipe",
    stderr: "pipe",
    timeout: RUN_TIMEOUT_MS,
    ...(env === undefined ? {} : { env }),
  });
  const stdout = proc.stdout ? proc.stdout.toString("utf8").trim() : "";
  const stderr = proc.stderr ? proc.stderr.toString("utf8").trim() : "";
  if (!proc.exitedDueToTimeout) return { code: proc.exitCode ?? 1, stdout, stderr };
  // A failure even if the child trapped the signal and exited 0: its output may be cut short.
  // "timed out" is wording `looksTransient` and `classifyDispatchRejection` match, so a hung
  // call is retried wherever a dropped connection would be.
  const reason = `${cmd[0]} timed out after ${RUN_TIMEOUT_MS / 1000}s and was stopped`;
  return { code: 1, stdout, stderr: stderr ? `${stderr}\n${reason}` : reason };
}
```

## src/adapters/github/gh.test.ts — insert before `describe("mustSucceed"`
```ts
describe("a call that does not return", () => {
  /**
   * The real `gh` wrapper over a fake that never finishes. The bound is minutes long, so the
   * child process shortens whatever `spawnSync` was asked for and reports what that was.
   */
  test("it is stopped and comes back as a failure that says it timed out", () => {
    const dir = mkdtempSync(join(tmpdir(), "gh-hang-"));
    const impl = join(dir, "fake-gh.ts");
    writeFileSync(impl, "setTimeout(() => {}, 20_000);\n");
    try {
      const script = `
        const spawn = Bun.spawnSync;
        let asked;
        Bun.spawnSync = (options) => {
          asked = options.timeout;
          return spawn({ ...options, timeout: asked === undefined ? undefined : 200 });
        };
        const { gh } = await import(${JSON.stringify(GH)});
        const result = gh("api", "user");
        process.stdout.write(JSON.stringify({ asked, result }));
      `;
      const proc = Bun.spawnSync({
        cmd: [process.execPath, "-e", script],
        stdout: "pipe",
        stderr: "pipe",
        env: { ...process.env, ATOMATON_FAKE_GH: impl },
      });
      if (proc.exitCode !== 0) throw new Error(proc.stderr.toString());
      const { asked, result } = JSON.parse(proc.stdout.toString()) as { asked: number; result: { code: number; stderr: string } };
      expect(asked).toBe(600_000);
      expect(result.code).not.toBe(0);
      expect(result.stderr).toContain("timed out after 600s");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
```

## PR body points
- 10 min; applies to gh(), gitRun and dispatch (all go through run()).
- "timed out" is treated as transient: ghRead retries (worst ~30 min), dispatchWorkflowRetrying
  retries too (a timed-out dispatch may have been accepted; same as existing transport timeouts).
- Not covered: ghBytes and gitRunWith have their own spawnSync with no timeout.
- Not expected to fix the 30s test timeout in #2167's title.
