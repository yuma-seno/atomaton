/** A tree of issues under the fake `gh`, for scripts that walk one. */
import { linkHistoryRule, type FakeGhRule } from "./harness.ts";

export interface FakeTree {
  readonly threads: Record<number, unknown[]>;
  readonly children: Record<number, number[]>;
  /** The issues that are closed, and when. Every other one reads open. */
  readonly closed?: Record<number, string>;
}

export const bot = (id: number, body: string, createdAt = "2026-01-01T00:00:00Z") => ({
  id,
  body,
  created_at: createdAt,
  user: { type: "Bot", login: "github-actions[bot]" },
});

export const person = (id: number, body: string, createdAt = "2026-01-01T00:00:00Z") => ({
  id,
  body,
  created_at: createdAt,
  user: { type: "User", login: "someone" },
});

export function treeRules({ threads, children, closed = {} }: FakeTree): FakeGhRule[] {
  const stateOf = (n: number) => (closed[n] === undefined ? "OPEN" : "CLOSED");
  const numbers = Object.keys(threads).map(Number);
  const parentOf = (n: number) => numbers.find((p) => children[p]?.includes(n)) ?? null;
  const history = numbers.map((n) => linkHistoryRule(n, parentOf(n), { state: stateOf(n), closedAt: closed[n] }));
  // The reader batches issues into one query, answered whole by the first rule naming them.
  const together = numbers.flatMap((a) =>
    numbers
      .filter((b) => b !== a)
      .map((b) => ({
        match: ["graphql", `n${a}: issueOrPullRequest`, `n${b}: issueOrPullRequest`],
        stdout: JSON.stringify({
          data: {
            repository: Object.assign(
              {},
              ...history.map((rule) => (JSON.parse(rule.stdout ?? "{}") as { data: { repository: object } }).data.repository),
            ),
          },
        }),
      })),
  );
  return [
    ...together,
    ...history,
    ...numbers.map((n) => ({
      match: ["graphql", `number=${n}`],
      stdout: JSON.stringify({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              parent: parentOf(n) === null ? null : { number: parentOf(n) },
              subIssues: {
                nodes: (children[n] ?? []).map((number) => ({ number, title: `#${number}`, state: stateOf(number), labels: { nodes: [] } })),
              },
              closedByPullRequestsReferences: { nodes: [] },
              timelineItems: { nodes: [] },
            },
          },
        },
      }),
    })),
    ...numbers.flatMap((n) => [
      { match: ["api", `issues/${n}/comments`, "POST"], stdout: "555" },
      { match: ["api", `issues/${n}/comments`], stdout: JSON.stringify(threads[n]), appendPosted: n },
      {
        match: ["api", `repos/o/r/issues/${n}`],
        stdout: JSON.stringify({ state: stateOf(n).toLowerCase(), closed_at: closed[n] ?? null, body: "", labels: [] }),
      },
    ]),
    { match: ["pr", "list"], stdout: "[]" },
    { match: ["actions/runs?created"], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) },
    { match: ["actions/runs/"], stdout: JSON.stringify({ status: "in_progress" }) },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["issue", "comment"], stdout: "" },
    { match: ["workflow", "run"], stdout: "" },
  ];
}
