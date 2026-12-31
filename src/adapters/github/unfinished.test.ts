import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { runWithFakeGh } from "../../entrypoints/machinery/testing/harness.ts";

describe("standingUnfinishedMarker", () => {
  const marker = { id: 1, body: "<!-- atomaton:unfinished=0 -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" };

  function read(reopenedAt: string | undefined): unknown {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-unfinished-"));
    try {
      const script = join(dir, "call.ts");
      const source = pathToFileURL(join(import.meta.dir, "unfinished.ts")).href;
      writeFileSync(
        script,
        `const { standingUnfinishedMarker } = await import(${JSON.stringify(source)});
process.stdout.write(JSON.stringify({ needs: standingUnfinishedMarker("o/r", 9) ?? null }));\n`,
      );
      const nodes = reopenedAt === undefined ? [] : [{ createdAt: reopenedAt }];
      const r = runWithFakeGh(script, [], {
        rules: [
          { match: ["api", "issues/9/comments"], stdout: JSON.stringify([marker]) },
          { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest: { timelineItems: { nodes } } } } }) },
        ],
      });
      return (JSON.parse(r.stdout) as { needs: unknown }).needs;
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("a sub-issue a stop closed is unfinished while nobody has reopened it", () => {
    expect(read(undefined)).toBe(0);
    expect(read("2025-12-31T00:00:00Z")).toBe(0);
  });

  test("a person reopening it by hand ends that", () => {
    expect(read("2026-01-02T00:00:00Z")).toBeNull();
  });
});
