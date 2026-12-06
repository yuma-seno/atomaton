import { rmSync } from "node:fs";
import { makeConfigDir, runWithFakeGh } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";
import { readRunWatchThread, readers } from "/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts";
import { handbackStands } from "/home/runner/work/atomaton/atomaton/src/domain/work/handback.ts";

const ask = { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } };
const ending = {
  id: 900,
  body: "Atomaton: the hand-off was refused, so the turn is nobody's agent's.\n<!-- atomaton:ended=refused answers=55 run=4359 -->",
  created_at: "2024-01-01T00:01:00Z",
  user: { type: "Bot" },
};
const probe = `
const { readRunWatchThread, readers } = await import("/home/runner/work/atomaton/atomaton/src/adapters/github/thread.ts");
const { handbackStands } = await import("/home/runner/work/atomaton/atomaton/src/domain/work/handback.ts");
const t = readRunWatchThread("owner/repo", "42").entries;
console.error("ENTRIES", JSON.stringify(t));
console.error("VERDICT", JSON.stringify(handbackStands({ thread: t, readers, checks: undefined, checksScope: "none", nodeClosed: false, anchor: { newest: 900, ask: 55, run: 4359 }, justWritten: false })));
`;
const configDir = makeConfigDir({});
try {
  const r = runWithFakeGh("/tmp/atomaton-workspace/probe.ts", [], {
    cwd: configDir,
    env: { GITHUB_REPOSITORY: "owner/repo" },
    rules: [
      { match: ["repos/owner/repo/issues/42/comments", "--paginate"], stdout: JSON.stringify([ask, ending]) },
    ],
  });
  console.log("stderr:", r.stderr);
} finally {
  rmSync(configDir, { recursive: true, force: true });
}
