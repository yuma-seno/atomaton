/**
 * The fake `gh` answers `standNode` is built from, for one open issue of `owner/repo`
 * with no pull request, and no sub-issue unless `openChild` names one.
 */
import { DISPATCH_TAG, DISPATCHES_TAG, ENDED_TAG, TOOK_TAG } from "../../../adapters/github/tags.ts";
import { linkHistoryRule, unlinkedIssue, type FakeGhRule } from "./harness.ts";

const at = "2026-01-01T00:00:00Z";

export const person = (id: number, body: string) => ({ id, body, user: { type: "User", login: "octocat" }, created_at: at });
const bot = (id: number, body: string) => ({ id, body, user: { type: "Bot", login: "github-actions[bot]" }, created_at: at });

export const dispatched = (id: number, agent: string) => bot(id, DISPATCH_TAG.write(agent));
/** The dispatch that handed the request `ask` to `agent`. */
export const delivered = (id: number, agent: string, ask: number) =>
  bot(id, `${DISPATCH_TAG.write(agent)}\n${DISPATCHES_TAG.write({ kind: "comment", id: ask })}`);
export const claim = (id: number, ask: number, run = 7) => bot(id, TOOK_TAG.write({ ask, run }));
export const done = (id: number, answers: number, run = 7) => bot(id, ENDED_TAG.write({ verb: "done", answers, run }));
export const waiting = (id: number, answers: number, run = 7) => bot(id, ENDED_TAG.write({ verb: "waiting", answers, run }));

/** `number` with the one open sub-issue `child`. */
function parentOf(number: number, child: number): FakeGhRule[] {
  const issueOrPullRequest = {
    __typename: "Issue",
    subIssues: { nodes: [{ number: child }] },
    closedByPullRequestsReferences: { nodes: [] },
    timelineItems: { nodes: [] },
  };
  return [
    { match: ["graphql", "subIssues", `number=${number}`], stdout: JSON.stringify({ data: { repository: { issueOrPullRequest } } }) },
    linkHistoryRule(number, null),
    linkHistoryRule(child, number),
  ];
}

export function nodeRules(
  number: number,
  comments: readonly object[],
  options: { liveRun?: boolean; openChild?: number } = {},
): FakeGhRule[] {
  const live = options.liveRun === true
    ? [{ databaseId: 7, displayTitle: `engineer on #${number}`, status: "in_progress", createdAt: at, conclusion: "" }]
    : [];
  return [
    { match: ["api", `issues/${number}/comments`, "--paginate"], stdout: JSON.stringify(comments) },
    { match: ["run", "list", "atomaton-runner.yml"], stdout: JSON.stringify(live) },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["actions/runs/7"], stdout: options.liveRun === true ? "in_progress" : "completed" },
    { match: ["collaborators/octocat/permission"], stdout: "write" },
    ...(options.openChild === undefined ? unlinkedIssue(number) : parentOf(number, options.openChild)),
    { match: ["api", `repos/owner/repo/issues/${number}`], stdout: JSON.stringify({ state: "open", labels: [] }) },
  ];
}
