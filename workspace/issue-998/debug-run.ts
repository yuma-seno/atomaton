import { rmSync } from "node:fs";
import { makeConfigDir, runWithFakeGh, scriptPath } from "/home/runner/work/atomaton/atomaton/src/entrypoints/machinery/testing/harness.ts";

const ask = { id: 55, body: "/engineer", created_at: "2024-01-01T00:00:00Z", user: { type: "User" } };
const ending = {
  id: 900,
  body: "Atomaton: the hand-off was refused, so the turn is nobody's agent's.\n<!-- atomaton:ended=refused answers=55 run=4359 -->",
  created_at: "2024-01-01T00:01:00Z",
  user: { type: "Bot" },
};
const configDir = makeConfigDir({});
try {
  const r = runWithFakeGh(
    scriptPath("manage-turn-labels.ts"),
    ["--phase", "with-person", "--number", "42", "--ask", "55", "--run-id", "4359"],
    {
      cwd: configDir,
      env: { GITHUB_REPOSITORY: "owner/repo" },
      rules: [
        { match: ["repos/owner/repo/issues/42/comments", "--paginate"], stdout: JSON.stringify([ask, ending]) },
        { match: ["repos/{owner}/{repo}/issues/42"], stdout: JSON.stringify({ state: "open", labels: [{ name: "atomaton/in-progress" }, { name: "atomaton/waiting-for-person" }] }) },
        { match: ["label"] },
        { match: ["issue", "edit"] },
      ],
    },
  );
  console.log("status", r.status);
  console.log("stderr:", r.stderr);
  console.log("calls:", JSON.stringify(r.ghCalls, null, 1));
} finally {
  rmSync(configDir, { recursive: true, force: true });
}
