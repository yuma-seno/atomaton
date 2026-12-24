import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { importable, runWithFakeGh } from "../testing/harness.ts";

describe("threadStandingOn", () => {
  test("a writer's command is the node's request", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-standing-"));
    const shim = join(dir, "shim.ts");
    writeFileSync(
      shim,
      `import { threadStandingOn } from "${importable(join(import.meta.dir, "thread-standing.ts"))}";
const standing = threadStandingOn({ repo: "owner/repo", number: 42 });
console.log(JSON.stringify(standing.request));
`,
    );
    try {
      const command = { id: 55, body: "/engineer", user: { type: "User", login: "alice" }, created_at: "2024-01-01T00:00:00Z" };
      const r = runWithFakeGh(shim, [], {
        rules: [
          { match: ["collaborators/alice/permission"], stdout: "write" },
          { match: ["repos/owner/repo/issues/42/comments", "--paginate"], stdout: JSON.stringify([command]) },
        ],
      });
      expect(r.status).toBe(0);
      expect(JSON.parse(r.stdout)).toMatchObject({ read: true, request: { to: "agent", state: "waiting" } });
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
