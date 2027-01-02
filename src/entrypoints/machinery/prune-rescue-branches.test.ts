import { describe, expect, test } from "bun:test";
import { rmSync } from "node:fs";
import { makeConfigDir, parentChain, runWithFakeGh, scriptPath } from "./testing/harness.ts";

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
          { match: ["repos/owner/repo/issues/3", "--jq"], stdout: "closed" },
          { match: ["repos/owner/repo/issues/3"], stdout: JSON.stringify({ state: "closed", state_reason: "completed" }) },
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

  test("a closed node under a freeze keeps its rescue branch: no DELETE is sent", () => {
    // The freeze gate before the DELETE (`leftFrozen`): node 3 is closed, but the Bot's
    // freeze mark on its thread means nothing is written.
    const configDir = makeConfigDir({});
    try {
      const freeze = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
      const result = runWithFakeGh(scriptPath("prune-rescue-branches.ts"), [], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          { match: ["matching-refs"], stdout: "refs/heads/atomaton/rescue/3/engineer" },
          { match: ["DELETE"] },
          { match: ["repos/owner/repo/issues/3/comments"], stdout: JSON.stringify([freeze]) },
          { match: ["repos/owner/repo/issues/3", "--jq"], stdout: "closed" },
          { match: ["repos/owner/repo/issues/3"], notMatch: ["comments"], stdout: '{"state":"closed"}' },
          ...parentChain(3),
        ],
      });
      expect(result.ghCalls.map((call) => call.join(" ")).filter((call) => call.includes("DELETE"))).toEqual([]);
      expect(result.status).toBe(0);
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  });

  test("a sub-issue a stop closed keeps its rescue branch: it goes on from there", () => {
    const configDir = makeConfigDir({});
    try {
      const marker = { id: 1, body: "<!-- atomaton:unfinished=0 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" };
      const result = runWithFakeGh(scriptPath("prune-rescue-branches.ts"), [], {
        cwd: configDir,
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          { match: ["matching-refs"], stdout: "refs/heads/atomaton/rescue/3/engineer" },
          { match: ["DELETE"] },
          { match: ["repos/owner/repo/issues/3/comments"], stdout: JSON.stringify([marker]) },
          { match: ["repos/owner/repo/issues/3/timeline"], stdout: "[]" },
          { match: ["repos/owner/repo/issues/3", "--jq"], stdout: "closed" },
          { match: ["repos/owner/repo/issues/3"], notMatch: ["comments"], stdout: '{"state":"closed","state_reason":"not_planned"}' },
          ...parentChain(3),
        ],
      });
      expect(result.ghCalls.map((call) => call.join(" ")).filter((call) => call.includes("DELETE"))).toEqual([]);
      expect(result.stdout + result.stderr).not.toContain("could not tell");
      expect(result.status).toBe(0);
    } finally {
      rmSync(configDir, { recursive: true, force: true });
    }
  });
});
