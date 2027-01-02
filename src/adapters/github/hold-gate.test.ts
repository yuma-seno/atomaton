import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { linkHistoryRule, runWithFakeGh } from "../../entrypoints/machinery/testing/harness.ts";

describe("holdOn", () => {
  const stop = { id: 1, body: "<!-- atomaton:stop=requested -->", user: { type: "Bot" }, created_at: "2026-01-01T00:00:00Z" };

  function read(state: string, comments: object[]): unknown {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-hold-"));
    try {
      const script = join(dir, "call.ts");
      const source = pathToFileURL(join(import.meta.dir, "hold-gate.ts")).href;
      writeFileSync(
        script,
        `const { holdOn } = await import(${JSON.stringify(source)});
process.stdout.write(JSON.stringify({ why: holdOn("o/r", 9) ?? null }));\n`,
      );
      const r = runWithFakeGh(script, [], {
        rules: [
          { match: ["api", "issues/9/comments"], stdout: JSON.stringify(comments) },
          linkHistoryRule(9, null),
          { match: ["api", "repos/o/r/issues/9"], notMatch: ["comments"], stdout: JSON.stringify({ state, state_reason: "completed" }) },
        ],
      });
      return (JSON.parse(r.stdout) as { why: unknown }).why;
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  // An agent may close the issue it is working on and go on running.
  test("a `!stop` typed on a closed node still holds it", () => {
    expect(read("closed", [stop])).toContain("#9");
    expect(read("open", [stop])).toContain("#9");
  });

  test("a closed node nobody stopped is not held", () => {
    expect(read("closed", [])).toBeNull();
  });
});
