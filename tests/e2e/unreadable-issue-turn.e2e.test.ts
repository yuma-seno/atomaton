/**
 * unreadable-issue-turn.e2e.test.ts — a run on an issue whose thread could not be read
 * does not end waiting for checks (#1701).
 *
 * The real `decide-turn-ending.ts` runs against the fake `gh`. An unreadable thread on a
 * pull request is a wait for its head's verdict; on an issue there is no head, so reading
 * it as one armed a validation of an issue number and parked the node on a run that never
 * came.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseGithubOutput, runWithFakeGh, scriptPath } from "../../src/entrypoints/machinery/testing/harness.ts";

const NODE = "5";
const THREAD_REFUSED = { match: [`repos/owner/repo/issues/${NODE}/comments`, "--paginate"], code: 1, stdout: "boom" };

function decide(type: "issue" | "pr"): Record<string, string> {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-unreadable-turn-"));
  const outputFile = join(dir, "out");
  writeFileSync(outputFile, "");
  try {
    runWithFakeGh(
      scriptPath("decide-turn-ending.ts"),
      ["--outcome", "success", "--number", NODE, "--type", type, "--run-id", "42", "--reported", "true"],
      { env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: outputFile }, rules: [THREAD_REFUSED] },
    );
    return parseGithubOutput(readFileSync(outputFile, "utf8"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("E2E: a node whose thread could not be read", () => {
  test("an issue does not end awaiting-checks, and arms nothing", () => {
    const out = decide("issue");
    // An issue nobody could read falls to the park, which `PARK_COLLECTION_MINUTES` recovers.
    expect(out.ended).toBe("parked");
    expect(out.arm_checks).toBe("false");
  });
});
