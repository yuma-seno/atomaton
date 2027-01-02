#!/usr/bin/env bun
/**
 * One dashboard writer, for the test that runs ten at once against one bare origin
 * (`write-issue-tree-dashboard.test.ts`, "ten writers at once").
 *
 * Usage: dashboard-writer.ts <repo dir> <node | full> <read time, ISO 8601>
 *
 * The repository written is the one `GITHUB_SERVER_URL` / `GITHUB_REPOSITORY` name.
 *
 * `full` reads everything (#1 alone); a node reads its own issue and #1, titled by the node,
 * so the test can tell which writer's #1 the branch ended with. The read time is the clock, so
 * the order of the reads is the test's and not the order the processes happen to start in.
 */
import { ISSUES_PAGE, PRS_PAGE, RECENT, writeDashboard, type GraphqlReader } from "../write-issue-tree-dashboard.ts";

const [repoDir, which, readAt] = Bun.argv.slice(2);
if (!repoDir || !which || !readAt) throw new Error("usage: dashboard-writer.ts <repo dir> <node | full> <read time>");
process.chdir(repoDir);
const full = which === "full";
const node = full ? undefined : Number(which);

const issue = (number: number, title: string) => ({
  number,
  title,
  state: "OPEN",
  updatedAt: readAt,
  labels: { nodes: [] },
  comments: { nodes: [] },
});
const NO_MORE = { hasNextPage: false, endCursor: null };
const issues = full ? [issue(1, "seed")] : [issue(1, `read by ${node}`), issue(node!, `node ${node}`)];

const read = (<T,>(query: string): T => {
  if (query.includes(`issues(first: ${ISSUES_PAGE}, after`)) return { repository: { issues: { pageInfo: NO_MORE, nodes: issues } } } as T;
  if (query.includes(`pullRequests(first: ${PRS_PAGE}, after`)) return { repository: { pullRequests: { pageInfo: NO_MORE, nodes: [] } } } as T;
  if (query.includes(`issues(first: ${RECENT}, orderBy`)) return { repository: { issues: { nodes: issues }, pullRequests: { nodes: [] } } } as T;
  // Histories: every issue under nobody.
  const aliases = [...query.matchAll(/n(\d+): issueOrPullRequest/g)].map((m) => Number(m[1]));
  return {
    repository: Object.fromEntries(
      aliases.map((n) => [
        `n${n}`,
        {
          __typename: "Issue",
          number: n,
          title: "",
          state: "OPEN",
          stateReason: null,
          labels: { nodes: [] },
          linkEvents: { pageInfo: NO_MORE, nodes: [] },
          comments: { pageInfo: NO_MORE, nodes: [] },
        },
      ]),
    ),
  } as T;
}) as GraphqlReader;

const why = writeDashboard({
  repo: "owner/repo",
  ...(full ? { rebuildIfStale: true } : { node }),
  read,
  clock: () => Date.parse(readAt),
  pause: () => Bun.sleepSync(Math.floor(Math.random() * 300)),
});
if (why) {
  console.log(why);
  process.exit(1);
}
