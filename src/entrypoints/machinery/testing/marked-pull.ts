/** A green pull request marked for auto-merge, as the fake `gh` answers for it. */
const MARKED = "<!-- atomaton:auto-merge=release -->\n";
export const VIEW = {
  isDraft: false,
  author: { is_bot: true, login: "app/github-actions" },
  state: "OPEN",
  headRefOid: "abc123",
  headRefName: "atomaton/release-1.2.3",
  baseRefName: "main",
  title: "Release 1.2.3",
  labels: [],
  body: MARKED,
};

/** Every read the merge makes, the thread aside, answered for a green, mergeable pull request. */
export const reads = (files: string[]): unknown[] => [
  { match: ["pr", "view", "7", "mergeStateStatus"], stdout: JSON.stringify({ mergeStateStatus: "CLEAN" }) },
  { match: ["compare/"], stdout: "0" },
  {
    match: ["commits/abc123/check-runs"],
    stdout: JSON.stringify({
      check_runs: [
        { name: "atomaton-check", status: "completed", conclusion: "success", external_id: "", completed_at: "2026-01-01T00:00:00Z" },
      ],
    }),
  },
  { match: ["actions/runs?head_sha=abc123"], stdout: JSON.stringify({ workflow_runs: [] }) },
  { match: ["rules/branches/main"], stdout: "[]" },
  { match: ["pulls/7/files"], stdout: files.map((file) => JSON.stringify(["modified", file, ""])).join("\n") },
  { match: ["graphql"], stdout: JSON.stringify({ data: { repository: { issue: { parent: null } } } }) },
  {
    match: ["commits/abc123/statuses"],
    stdout: JSON.stringify([{ context: "atomaton/auto-merge", state: "success", creator: { login: "github-actions[bot]" } }]),
  },
  { match: ["git/refs/heads/"], stdout: "" },
  { match: ["workflow"], stdout: "" },
];
