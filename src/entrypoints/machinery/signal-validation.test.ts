import { describe, expect, test } from "bun:test";
import { ciWaitSummary } from "../../domain/delivery/ci-wait.ts";
import { MIRROR_EXTERNAL_ID } from "../../domain/delivery/standing-verdict.ts";
import { makeConfigDir, removeTemp, runWithFakeGh, scriptPath } from "./testing/harness.ts";

const HEAD = "a".repeat(40);
const record = ciWaitSummary({ pr: 7, branch: "atomaton/issue-7", ask: "600", askedByPerson: true, since: "2026-01-01T00:00:00Z" });
const waiting = { check_runs: [{ name: "atomaton-check", external_id: MIRROR_EXTERNAL_ID, output: { summary: record } }] };

/** The `gh workflow run` calls CI's last job makes, over what the head's checks answer. */
function signal(checks: unknown, prHead = HEAD): string[] {
  const config = makeConfigDir({});
  try {
    const r = runWithFakeGh(scriptPath("signal-validation.ts"), ["--repo", "o/r", "--head", HEAD, "--run-id", "42"], {
      cwd: config,
      rules: [
        { match: [`commits/${HEAD}/check-runs`], stdout: JSON.stringify(checks) },
        { match: ["pr", "view", "7", "headRefOid"], stdout: JSON.stringify({ headRefOid: prHead }) },
      ],
    });
    expect(r.status, r.stderr).toBe(0);
    return r.ghCalls.map((call) => call.join(" ")).filter((call) => call.startsWith("workflow run"));
  } finally {
    removeTemp(config);
  }
}

describe("signal-validation.ts", () => {
  test("starts the waiting validation with the run id and the request it was started for", () => {
    const [started, ...rest] = signal(waiting);
    expect(rest).toEqual([]);
    for (const arg of ["number=7", "ci_run=42", "ask=600", "asked_by_person=true"]) expect(started).toContain(arg);
  });

  test("starts nothing where no validation waits, or the pull request has moved on", () => {
    expect(signal({ check_runs: [] })).toEqual([]);
    expect(signal(waiting, "b".repeat(40))).toEqual([]);
  });
});
