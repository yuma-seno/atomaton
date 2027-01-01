import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { makeConfigDir, runWithFakeGh, scriptPath } from "./testing/harness.ts";

describe("prune-rescue-branches.ts", () => {
  test("deletes the rescue branches of closed nodes only", () => {
    const configDir = makeConfigDir({});
    try {
      const refs = ["3/engineer", "4/engineer", "5/reviewer"].map((b) => `refs/heads/atomaton/rescue/${b}`);
      const result = runWithFakeGh(scriptPath("prune-rescue-branches.ts"), [], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          { match: ["matching-refs"], stdout: refs.join("\n") },
          { match: ["DELETE"] },
          { match: ["repos/owner/repo/issues/3"], stdout: JSON.stringify({ state: "closed" }) },
          { match: ["repos/owner/repo/issues/4"], stdout: JSON.stringify({ state: "open" }) },
          // Unreadable: the branch stays.
          { match: ["repos/owner/repo/issues/5"], code: 1 },
        ],
      });
      const deletes = result.ghCalls.map((call) => call.join(" ")).filter((call) => call.includes("DELETE"));
      expect(deletes).toEqual(["api -X DELETE repos/owner/repo/git/refs/heads/atomaton/rescue/3/engineer"]);
      expect(result.status).toBe(0);
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  });
});
