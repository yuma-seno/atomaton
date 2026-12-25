import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runWithFakeGh, scriptPath } from "./testing/harness.ts";
import { claim, dispatched, nodeRules, person, waiting } from "./testing/node-fixture.ts";

const RECEIVED = "受け取りました。今の run が終わったら渡します";

/** The guard on comment #123 of #9. */
function guard(comments: object[], options: { liveRun?: boolean; commands?: number; body?: string } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-guard-"));
  const output = join(dir, "output");
  const r = runWithFakeGh(
    scriptPath("guard-comment-during-run.ts"),
    [
      "--number", "9", "--comment-id", "123", "--commenter", "octocat",
      "--parsed", "true", "--state", "open", "--commands", String(options.commands ?? 1),
    ],
    {
      env: { GITHUB_REPOSITORY: "owner/repo", GITHUB_OUTPUT: output },
      rules: [
        ...nodeRules(9, comments, options),
        { match: ["api", "issues/comments/123", "--jq"], stdout: options.body ?? "/reviewer" },
        { match: ["api", "DELETE"] },
        { match: ["issue", "comment"] },
      ],
    },
  );
  const written = existsSync(output) ? readFileSync(output, "utf8") : "";
  rmSync(dir, { recursive: true, force: true });
  expect(r.status).toBe(0);
  return {
    deleted: r.ghCalls.some((call) => call.includes("DELETE")),
    said: r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "comment").map((call) => call.join(" ")),
    blocked: written.includes("blocked=true"),
  };
}

const running = [person(100, "/engineer"), claim(101, 100)];

describe("guard-comment-during-run.ts", () => {
  test("keeps a command written during a run and says it will be handed on", () => {
    const result = guard([...running, person(123, "/reviewer")], { liveRun: true });
    expect(result).toEqual({ deleted: false, said: [expect.stringContaining(RECEIVED)], blocked: true });
  });

  test("keeps a command written while the asked run has not started", () => {
    const result = guard([dispatched(100, "engineer"), person(123, "/reviewer")]);
    expect(result).toEqual({ deleted: false, said: [expect.stringContaining(RECEIVED)], blocked: true });
  });

  // Nothing is delivered for a comment with no command, so no delivery is promised.
  test("keeps a plain comment written during a run without a promise", () => {
    const result = guard([...running, person(123, "a note")], { liveRun: true, commands: 0, body: "a note" });
    expect(result).toEqual({ deleted: false, said: [], blocked: true });
  });

  // GitHub does not guarantee that a comment just posted is in the listing.
  test("keeps a command the listing does not show yet while a run holds the node", () => {
    const result = guard(running, { liveRun: true });
    expect(result).toEqual({ deleted: false, said: [expect.stringContaining(RECEIVED)], blocked: true });
  });

  test("lets a command on a node waiting for its children through", () => {
    const result = guard([...running, waiting(102, 100), person(123, "/engineer")]);
    expect(result).toEqual({ deleted: false, said: [], blocked: false });
  });

  // #217
  test("deletes a comment carrying more than one command", () => {
    const result = guard([person(123, "/engineer\n/reviewer")], { commands: 2, body: "/engineer\n/reviewer" });
    expect(result).toMatchObject({ deleted: true, blocked: true });
    expect(result.said).toHaveLength(1);
  });
});
