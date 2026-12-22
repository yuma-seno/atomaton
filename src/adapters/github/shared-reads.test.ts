/**
 * One judgment asks for each node once; anything that may have changed a node, or that is
 * not inside a judgment, is read afresh.
 */
import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { parentChain, runWithFakeGh, type FakeGhRule } from "../../entrypoints/machinery/testing/harness.ts";

const dir = mkdtempSync(join(tmpdir(), "atomaton-shared-reads-"));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

const ADAPTERS = import.meta.dir;

/** The `gh` calls one script makes. */
function calls(name: string, body: string, rules: FakeGhRule[]): string[] {
  const script = join(dir, `${name}.ts`);
  writeFileSync(
    script,
    `import { gh, sharedReads } from "${ADAPTERS}/gh.ts";
import { readIssueField, readIssueObject } from "${ADAPTERS}/issue-object.ts";
import { parentIssueOf } from "${ADAPTERS}/parent-issue.ts";
import { readStartChain } from "${ADAPTERS}/start-chain.ts";
${body}
`,
  );
  const run = runWithFakeGh(script, [], { rules });
  expect(run.status, run.stderr).toBe(0);
  return run.ghCalls.map((call) => call.join(" "));
}

const OBJECT: FakeGhRule = { match: ["repos/o/r/issues/5"], stdout: JSON.stringify({ state: "open", body: "hello" }) };

describe("sharedReads", () => {
  test("readers of different fields share one request", () => {
    const made = calls(
      "shared",
      `sharedReads(() => { readIssueObject("o/r", 5); readIssueField("o/r", 5, "body"); readIssueField("o/r", 5, "state"); });`,
      [OBJECT],
    );
    expect(made).toEqual(["api repos/o/r/issues/5"]);
  });

  test("a write drops what was read, so the read-back sees it", () => {
    const made = calls(
      "write",
      `sharedReads(() => { readIssueObject("o/r", 5); gh("issue", "comment", "5"); readIssueObject("o/r", 5); });`,
      [{ match: ["issue", "comment"] }, OBJECT],
    );
    expect(made.filter((call) => call === "api repos/o/r/issues/5")).toHaveLength(2);
  });

  test("outside a judgment, and in the next one, the node is read again", () => {
    const made = calls(
      "outside",
      `readIssueObject("o/r", 5); readIssueObject("o/r", 5);
sharedReads(() => readIssueObject("o/r", 5)); sharedReads(() => readIssueObject("o/r", 5));`,
      [OBJECT],
    );
    expect(made).toHaveLength(4);
  });

  test("a failed read is not remembered", () => {
    const made = calls(
      "failed",
      `sharedReads(() => { readIssueObject("o/r", 5); readIssueObject("o/r", 5); });`,
      [{ match: ["repos/o/r/issues/5"], code: 1, stdout: "HTTP 404: Not Found" }],
    );
    expect(made).toHaveLength(2);
  });

  test("a parent walk reads each node's link history once", () => {
    const made = calls(
      "walk",
      `sharedReads(() => { let n = 5; for (;;) { const p = parentIssueOf("o/r", n); if (!p.known || p.parent === 0) break; n = p.parent; } });`,
      parentChain(5, 4, 3),
    );
    const asked = made.join("\n").match(/n\d+: issueOrPullRequest/g) ?? [];
    expect(asked.sort()).toEqual(["n3: issueOrPullRequest", "n4: issueOrPullRequest", "n5: issueOrPullRequest"]);
  });

  test("the start check asks for no node's object, thread or history twice", () => {
    const made = calls("chain", `readStartChain("o/r", 5);`, [
      { match: ["repos/o/r/issues/5/comments"], stdout: "[]" },
      { match: ["repos/o/r/issues/4/comments"], stdout: "[]" },
      ...parentChain(5, 4),
      OBJECT,
      { match: ["repos/o/r/issues/4"], stdout: JSON.stringify({ state: "open", body: "" }) },
    ]);
    const rest = made.filter((call) => !call.startsWith("api graphql"));
    expect(rest.length).toBe(new Set(rest).size);
    const asked = made.join("\n").match(/n\d+: issueOrPullRequest/g) ?? [];
    expect(asked.length).toBe(new Set(asked).size);
  });
});
