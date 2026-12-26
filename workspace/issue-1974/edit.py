import re
p='src/entrypoints/machinery/deliver-pending.test.ts'
s=open(p).read()
s=s.replace('import { describe, expect, test } from "bun:test";\n','''import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
''')
s+='''
// Delivery is only the start of a run: what the person wrote has to be in what that run reads.
describe("fetch-events.ts after a delivery", () => {
  const written = "/reviewer\\nX の扱いを確認してください";
  const remark = "Y も見てください";
  const refused = "/engineer\\n/reviewer";
  const thread = [
    person(100, "/engineer"),
    claim(101, 100),
    person(102, written),
    person(103, remark),
    // The guard is deleting this one (#217), and the delete may not have landed yet.
    person(104, refused),
    done(105, 100),
    bot(MARKER_ID, `${DISPATCH_TAG.write("reviewer")}\\n${DISPATCHES_TAG.write({ kind: "comment", id: 102 })}`),
  ];

  test.each(["issue", "pr"])("the %s session holds what was kept, and not what the guard refuses", (type) => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-test-"));
    try {
      const out = join(dir, "events.json");
      const pull = {
        number: 9,
        title: "t",
        body: "",
        labels: [],
        user: { login: "octocat", type: "User" },
        head: { sha: "0123456789" },
        created_at: "2026-01-01T00:00:00Z",
        updated_at: "2026-01-01T00:00:00Z",
      };
      const r = runWithFakeGh(scriptPath("fetch-events.ts"), ["--type", type, "--number", "9", "--out", out], {
        env: { GITHUB_REPOSITORY: "owner/repo" },
        rules: [
          { match: ["pulls/9", "application/vnd.github.v3.diff"], stdout: "" },
          { match: ["pulls/9/reviews"], stdout: "[]" },
          { match: ["pulls/9/comments"], stdout: "[]" },
          { match: ["issues/9/comments"], stdout: JSON.stringify(thread) },
          { match: ["api", "pulls/9"], stdout: JSON.stringify(pull) },
          { match: ["api", "issues/9"], stdout: JSON.stringify(pull) },
          ...unlinkedIssue(9),
        ],
      });
      expect(r.status).toBe(0);
      const contents = (JSON.parse(readFileSync(out, "utf8")) as { content: string }[]).map((event) => event.content);
      expect(contents).toContain(written);
      expect(contents).toContain(remark);
      expect(contents).not.toContain(refused);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
'''
s=s.replace('import { commentWrites, runWithFakeGh, scriptPath }','import { commentWrites, runWithFakeGh, scriptPath, unlinkedIssue }')
open(p,'w').write(s)
