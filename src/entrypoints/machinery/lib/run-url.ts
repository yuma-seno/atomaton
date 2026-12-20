/**
 * The URL of a workflow run, built from what the runner's environment always holds
 * rather than from a value a caller must remember to pass.
 *
 * A notice that says "its log:" and then an empty line was the shape every caller that
 * threaded the URL through an argument could produce; building it where the notice is
 * written leaves no argument to come up empty.
 */
export function runUrlOf(runId: number, env: Record<string, string | undefined> = process.env): string {
  const server = (env.GITHUB_SERVER_URL ?? "").trim() || "https://github.com";
  return `${server}/${env.GITHUB_REPOSITORY ?? ""}/actions/runs/${runId}`;
}
