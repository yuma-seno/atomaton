/** ops/commit-status.ts — the commit status component. One attempt. */
import { gh, type RunResult } from "../gh.ts";

/** Put one status on `sha`. */
export function createCommitStatus(
  repo: string,
  sha: string,
  status: { state: "success"; context: string; description: string },
): RunResult {
  return gh(
    "api", "-X", "POST", `repos/${repo}/statuses/${sha}`,
    "-f", `state=${status.state}`, "-f", `context=${status.context}`,
    "-f", `description=${status.description}`,
  );
}
