import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parentChain, runWithFakeGh, scriptPath } from "./testing/harness.ts";

/** #2 is under #1; the freeze mark is on whichever `frozen` names. */
function guard(number: number, frozen: number | number[] | "unreadable", control?: string): string | undefined {
  const dir = mkdtempSync(join(tmpdir(), "freeze-guard-"));
  const output = join(dir, "output");
  writeFileSync(output, "");
  const node = (n: number) => [
    {
      match: ["api", `repos/o/r/issues/${n}/comments`],
      stdout: JSON.stringify(
        [frozen].flat().includes(n) ? [{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }] : [],
      ),
    },
    { match: ["api", `repos/o/r/issues/${n}`], notMatch: ["comments"], stdout: '{"state":"open"}' },
  ];
  try {
    const r = runWithFakeGh(
      scriptPath("freeze-guard.ts"),
      ["--number", String(number), ...(control === undefined ? [] : ["--control", control])],
      {
        env: { GITHUB_REPOSITORY: "o/r", GITHUB_OUTPUT: output },
        rules: [
          ...(frozen === "unreadable" ? [{ match: ["graphql"], code: 1, stdout: "HTTP 403" }] : []),
          ...node(1),
          ...node(2),
          ...parentChain(2, 1),
        ],
      },
    );
    expect(r.status, r.stderr).toBe(0);
    return /^frozen=(.*)$/m.exec(readFileSync(output, "utf8"))?.[1];
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("freeze-guard.ts", () => {
  test("a node is frozen by its own mark and by one above it", () => {
    expect(guard(1, 1)).toBe("true");
    expect(guard(2, 1)).toBe("true");
    expect(guard(1, 2)).toBe("false");
  });

  test("only an unfreeze on the frozen node itself passes", () => {
    expect(guard(1, 1, "unfreeze")).toBe("false");
    expect(guard(2, 1, "unfreeze")).toBe("true");
    expect(guard(1, 1, "resume")).toBe("true");
  });

  test("an inner freeze cannot be lifted while an outer one holds", () => {
    expect(guard(2, [1, 2], "unfreeze")).toBe("true");
  });

  test("a chain that cannot be read is not called frozen", () => {
    expect(guard(2, "unreadable")).toBe("false");
  });
});
