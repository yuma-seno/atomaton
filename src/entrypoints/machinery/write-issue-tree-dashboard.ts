#!/usr/bin/env bun
/**
 * write-issue-tree-dashboard.ts — the issue tree dashboard, one static page.
 *
 * Runs at the start and the end of an agent run (the two steps in
 * `workflows/atomaton-runner.wac.ts`), and again from
 * `workflows/atomaton-sub-issue-closed.wac.ts` as an issue closes — so a node that
 * ends `needs you` stops reading that way the moment the close lands, rather than on
 * the next run's start. It collects every issue with its sub-issue parent, its pull
 * requests and the people in both, and pushes `data.json` with the page that draws it to
 * the root of the orphan `atomaton-dashboard` branch — `index.html`, so Pages needs
 * nothing more than "branch: atomaton-dashboard / root". The page also holds the same
 * data itself (`domain/record/issue-tree-dashboard-page.ts`). `state.json`, which the data
 * is built from, goes in the same commit (schemas: `docs/concepts/issue-tree.md`).
 *
 * Usage:
 *   write-issue-tree-dashboard.ts [--repo OWNER/REPO] [--run-number N] (--node N | --rebuild-if-stale)
 *   write-issue-tree-dashboard.ts [--repo OWNER/REPO] --node N --comment-by LOGIN --comment-at ISO
 *   write-issue-tree-dashboard.ts [--repo OWNER/REPO] [--run-number N] --stdout [--json]
 *
 * `--node` is the issue (or pull request) a run is on, or the issue that closed: the write
 * reads around it. `--rebuild-if-stale` is the patrol's: it reads everything, when the last
 * read of everything is older than `FULL_READ_MAX_AGE_MS`.
 *
 * `--run-number` is the run whose start or end writes the page, and a caller that is
 * not a run leaves it off: the header then carries no run number at all (see
 * `WriteDashboardArgs`).
 *
 * `--stdout` prints instead of pushing, which is how to look at the page without
 * touching the branch: the page, or `data.json` with `--json`. Either reads everything,
 * since it does not fetch the branch.
 *
 * `--comment-by` and `--comment-at` are a person's comment, from `workflows/atomaton-manual-comment.wac.ts`:
 * its time is landed on what `state.json` holds, with no GitHub API call (`writeHumanComment`).
 *
 * ## A dashboard must never be the thing that breaks the run
 *
 * The same rule the metrics report keeps (see `write-metrics-report.ts`'s module
 * comment). Everything here is wrapped so a refused API call, a missing branch or a
 * failed push leaves a `::warning::` on the job and the run's own work untouched.
 *
 * ## What is collected
 *
 * Every issue with its sub-issue parent (the replayed link history, not GitHub's present
 * link) and every pull request with its head commit's check verdict. Each node also brings
 * its author, its recent commenters (logins and avatar URLs — the page draws GitHub's own
 * images) and its last three comments, which is where the agent's name is: every run's
 * ending comment ends `_run by [engineer](run url)_`, and nothing else on the thread says
 * which agent holds the node. Three comments is what that needs — the run that just ended,
 * and the claim the machinery posts after it. Asking for more would put every agent's full
 * report in the response, for names that are in the footers anyway.
 *
 * Each node also brings who wrote its last `HUMAN_WINDOW` comments and when, without the bodies,
 * for `lastHumanComment`: bot comments come in runs, so three would miss the person before them.
 * A read of everything pages further back on a thread where that window holds no person. A
 * write around a node does not, having a request bound: it says nothing about such a node,
 * and the state keeps what it had (anything newer than that would be inside the window). On a
 * pull request only the conversation is read: review bodies and line comments are not counted.
 *
 * A pull request is attached to the issue its `atomaton/issue-N` branch names, else to the
 * issues its body names, and is rendered as a row of its own under its issue. One that
 * names none is listed apart in `data.json`.
 *
 * ## Around one node, and everything once an hour
 *
 * The API budget is per installation and hourly (#1958, #2134). A run's two writes and a
 * close's read only around their node, in at most `MAX_REQUESTS` requests (`readAround`):
 * the most recently updated issues and pull requests (which brings what the run itself just
 * made), the node with its pull requests, parent and open children by number, and the
 * replayed parent of the node and of any issue the state does not know. The patrol reads
 * everything (`collectAll`) when the last such read is older than `FULL_READ_MAX_AGE_MS`;
 * that is what brings what no run looked at — a person's close or merge, a CI result on
 * another node, a re-parenting, a deleted issue — at most about an hour late.
 *
 * A run never reads everything, not even on a branch with no `state.json`: it starts from an
 * empty state, and the page holds only what it read until the patrol's job, for which no read
 * of everything is as old as one can be, reads everything. `data.json` is only ever built
 * from `state.json`, never read back.
 *
 * A push that is refused means somebody else wrote the branch. What was read is landed again
 * on the new tip (`applyReading` keeps, per item, whichever was read later) and pushed again;
 * nothing is read from GitHub twice.
 */
import { parseArgs } from "node:util";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { replayedParents } from "../../adapters/github/link-history.ts";
import { ghGraphqlRead, ghGraphqlReadLookups, gitRun, type RunResult } from "../../adapters/github/gh.ts";
import { defineScript } from "./lib/script-ref.ts";
import { AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import type {
  HumanComment,
  MachineState,
  Person,
  PrData,
} from "../../domain/record/issue-tree-dashboard.ts";
import { renderDashboardPage } from "../../domain/record/issue-tree-dashboard-page.ts";
import {
  DASHBOARD_BRANCH,
  DASHBOARD_DATA_PATH,
  renderDashboardData,
  type DashboardData,
  type IssueRecord,
  type LinkedPr,
  type Snapshot,
} from "../../domain/record/issue-tree-dashboard-data.ts";
import {
  applyHumanComment,
  applyReading,
  emptyState,
  FULL_READ_MAX_AGE_MS,
  fullReadIsDue,
  numbersAround,
  parseState,
  snapshotOf,
  type DashboardState,
  type Reading,
} from "../../domain/record/issue-tree-dashboard-state.ts";
import LOGO_SVG from "../../../assets/logo.svg" with { type: "text" };

export interface WriteDashboardArgs {
  /** The issue or pull request the write reads around: a run's own node, or the issue that closed. */
  node?: string;
  /**
   * The run whose start or end writes the page.
   *
   * Optional because not every writer is a run: `atomaton-sub-issue-closed` regenerates
   * the page as an issue closes, where no agent run exists to name. Left off, the page
   * carries no run number — deliberately not `GITHUB_RUN_NUMBER`, which is always set
   * in a step and would fill the header with the workflow's own run number, the number
   * a reader takes for the run of the issue.
   */
  "run-number"?: string;
  /** A person's comment on `node`: its author's login. Given with `comment-at`, nothing is read from GitHub. */
  "comment-by"?: string;
  /** When that comment was posted, ISO 8601. */
  "comment-at"?: string;
}

export const ref = defineScript<WriteDashboardArgs>(import.meta.url);

/** The page's name on that branch, at the root so Pages can serve the branch as-is. */
const PAGE_PATH = "index.html";
/** What `data.json` is built from, with each item's read time (`issue-tree-dashboard-state.ts`). */
const STATE_PATH = "state.json";

/**
 * Bound on a walk (a page of the walk each), so a pathological repo cannot make the step unbounded.
 * Hitting it is reported and marked in `data.json`, never silent.
 */
const MAX_PAGES = 200;
/**
 * Pushes tried before giving up on a branch other writers keep moving. A push is refused
 * only because another writer's landed, so ten writers finishing at once all get theirs in.
 */
const PUSH_ATTEMPTS = 10;
/** The longest wait before a push is tried again, drawn at random so the writers spread out. */
const PUSH_WAIT_MAX_MS = 3_000;
/** The most GraphQL requests a write around one node makes (#2134). */
export const MAX_REQUESTS = 10;
/**
 * How many of the most recently updated issues, and of pull requests, a write around a node reads.
 *
 * The page sizes here sit just under where GitHub charges another point for a request.
 * GitHub's cost is the number of connection requests (one for each list, plus one per parent
 * for each list nested in it) divided by 100 and rounded: the recent page costs 2 at 35 and
 * 3 at 36, a page of the walk over issues 1 at 49 and 2 at 50, and one over pull requests
 * 1 at 37 and 2 at 38. GraphQL has its own hourly bucket, and these reads were a large part
 * of what emptied it. A list added to `ISSUE_FIELDS` or `PR_FIELDS` moves the boundary, so
 * work it out again when one is.
 */
export const RECENT = 35;
/** Issues in one page of the walk over everything. See `RECENT`. */
export const ISSUES_PAGE = 49;
/** Pull requests in one page of the walk over everything. See `RECENT`. */
export const PRS_PAGE = 37;
/** Issues and pull requests asked by number in one request, one alias each. */
const BY_NUMBER_BATCH = 25;
/** Issues whose parent a write around a node replays: one history request, as `link-history.ts` batches. */
const PARENTS_MAX = 25;
/** How many of a node's most recent comments the walk asks for. */
const COMMENTS = 3;
/** How many comments back a node is searched for a person's: the most one connection gives. */
const HUMAN_WINDOW = 100;
/** How many commenters a row has room for, beside the person who opened it. */
const COMMENTERS_SHOWN = 2;

export interface RepoCoordinates {
  owner: string;
  name: string;
}

export function repoCoordinates(repo: string): RepoCoordinates {
  const [owner, name] = repo.split("/", 2);
  if (!owner || !name) throw new Error(`--repo must be OWNER/REPO, got ${repo}`);
  return { owner, name };
}

/** A login and the avatar GitHub keeps for it. */
export interface PersonNode {
  login: string;
  avatarUrl: string;
}

export interface CommentNode {
  /** Null for a comment whose author's account is gone. */
  author: PersonNode | null;
  body: string;
}

/** A comment as far as telling a person's apart needs it. */
export interface AuthoredAt {
  /** `__typename` is the REST API's `user.type`. */
  author: { __typename: string; login: string } | null;
  createdAt: string;
}

/** One page of a thread read backwards from its newest comment; `nodes` oldest first. */
export interface ThreadPage {
  pageInfo: { hasPreviousPage: boolean; startCursor: string | null };
  nodes: AuthoredAt[];
}

export interface IssueNode {
  number: number;
  title: string;
  state: "OPEN" | "CLOSED";
  updatedAt: string;
  labels: { nodes: { name: string }[] };
  author?: PersonNode | null;
  comments?: { nodes: CommentNode[] };
  thread?: ThreadPage;
}

export interface PrNode {
  number: number;
  title: string;
  state: "OPEN" | "MERGED" | "CLOSED";
  isDraft: boolean;
  updatedAt: string;
  body: string;
  headRefName: string;
  labels: { nodes: { name: string }[] };
  author?: PersonNode | null;
  comments?: { nodes: CommentNode[] };
  thread?: ThreadPage;
  commits: {
    nodes: { commit: { statusCheckRollup?: { state: string } | null } }[];
  };
}

interface GraphqlPage {
  repository: {
    issues?: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: IssueNode[] };
    pullRequests?: { pageInfo: { hasNextPage: boolean; endCursor: string | null }; nodes: PrNode[] };
  } | null;
}

/** The one read the walk makes, injectable so the mapping can be tested without a network. */
export type GraphqlReader = <T>(query: string, variables: Record<string, string | number>) => T;

const THREAD_FIELDS = "pageInfo { hasPreviousPage startCursor } nodes { createdAt author { __typename login } }";

const THREAD_FIELD = `thread: comments(last: ${HUMAN_WINDOW}) { ${THREAD_FIELDS} }`;

/** What is read of an issue, by every query here: the walk, the recent page and a read by number. */
const ISSUE_FIELDS = `
          number title state updatedAt
          labels(first: 40) { nodes { name } }
          author { login avatarUrl }
          comments(last: ${COMMENTS}) { nodes { author { login avatarUrl } body } }
          ${THREAD_FIELD}`;

/** What is read of a pull request, likewise. */
const PR_FIELDS = `
          number title state isDraft updatedAt body headRefName
          labels(first: 40) { nodes { name } }
          author { login avatarUrl }
          comments(last: ${COMMENTS}) { nodes { author { login avatarUrl } body } }
          ${THREAD_FIELD}
          commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }`;

const ISSUES_QUERY = `
  query($owner: String!, $name: String!, $cursor: String) {
    repository(owner: $owner, name: $name) {
      issues(first: ${ISSUES_PAGE}, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, CLOSED]) {
        pageInfo { hasNextPage endCursor }
        nodes {${ISSUE_FIELDS}
        }
      }
    }
  }`;

const PRS_QUERY = `
  query($owner: String!, $name: String!, $cursor: String) {
    repository(owner: $owner, name: $name) {
      pullRequests(first: ${PRS_PAGE}, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, MERGED, CLOSED]) {
        pageInfo { hasNextPage endCursor }
        nodes {${PR_FIELDS}
        }
      }
    }
  }`;

/** The most recently updated issues and pull requests, in one request. */
const RECENT_QUERY = `
  query($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      issues(first: ${RECENT}, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, CLOSED]) {
        nodes {${ISSUE_FIELDS}
        }
      }
      pullRequests(first: ${RECENT}, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, MERGED, CLOSED]) {
        nodes {${PR_FIELDS}
        }
      }
    }
  }`;

/** Issues and pull requests by number, one alias each (`k<number>`). */
const byNumberQuery = (numbers: readonly number[]): string => `
  query($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {${numbers
      .map((n) => `
      k${n}: issueOrPullRequest(number: ${n}) {
        __typename
        ... on Issue {${ISSUE_FIELDS}
        }
        ... on PullRequest {${PR_FIELDS}
        }
      }`)
      .join("")}
    }
  }`;

/** The comments before those already searched, of one issue or pull request. */
const EARLIER_COMMENTS_QUERY = `
  query($owner: String!, $name: String!, $number: Int!, $cursor: String!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        ... on Issue { comments(last: ${HUMAN_WINDOW}, before: $cursor) { ${THREAD_FIELDS} } }
        ... on PullRequest { comments(last: ${HUMAN_WINDOW}, before: $cursor) { ${THREAD_FIELDS} } }
      }
    }
  }`;

/** Walk one connection, newest first, until it ends or meets the bound (`truncated`). */
function walk<T>(
  kind: "issues" | "pullRequests",
  query: string,
  coords: RepoCoordinates,
  read: GraphqlReader,
): { nodes: T[]; truncated: boolean } {
  const nodes: T[] = [];
  let cursor = "";
  for (let page = 0; page < MAX_PAGES; page++) {
    const data: GraphqlPage = read<GraphqlPage>(query, { owner: coords.owner, name: coords.name, cursor });
    const conn = data.repository?.[kind];
    // Not an empty list: publishing it would drop every node of this kind.
    if (!conn) throw new Error(`GraphQL returned no ${kind} for ${coords.owner}/${coords.name}`);
    nodes.push(...(conn.nodes as unknown as T[]));
    if (!conn.pageInfo.hasNextPage || conn.pageInfo.endCursor === null) return { nodes, truncated: false };
    cursor = conn.pageInfo.endCursor;
  }
  return { nodes, truncated: true };
}

/** The check verdict GitHub combines from the head commit's check runs and statuses. */
export function checksOf(pr: PrNode): PrData["checks"] {
  const state = pr.commits.nodes[0]?.commit.statusCheckRollup?.state;
  if (state === undefined) return "NONE";
  if (state === "SUCCESS") return "SUCCESS";
  if (state === "FAILURE" || state === "ERROR") return "FAILURE";
  return "PENDING";
}

/**
 * The issues a pull request's own record links it to.
 *
 * An atomaton branch names the one issue the PR delivers, and that wins: the body of a
 * sub-issue's PR also says `Part of #<parent>`, and reading that too put the same PR
 * under both the child and its parent (#1816). Only a PR with no such branch falls back
 * to its body's keywords.
 */
export function issuesForPr(pr: PrNode): number[] {
  const branch = /(?:^|\/)issue-(\d+)(?:$|-)/.exec(pr.headRefName);
  if (branch) return [Number(branch[1])];
  const found = new Set<number>();
  for (const m of pr.body.matchAll(/(?:close[sd]?|fix(?:e[sd]?)?|resolve[sd]?|part\s+of)\s+#(\d+)/gi)) {
    found.add(Number(m[1]));
  }
  return [...found];
}

/** Who opened a node, when the API named somebody — a deleted account's author is null. */
export function personOf(author: PersonNode | null | undefined): Person | undefined {
  if (!author?.login) return undefined;
  return { login: author.login, avatarUrl: author.avatarUrl || undefined };
}

/**
 * The agent the node's last run named.
 *
 * Every run's ending comment carries `_run by [engineer](run url)_` (the footer in
 * `entrypoints/machinery/lib/post-result/footer.ts`), and that is the only place the
 * thread says which agent holds a node — the turn label says a run is on it, never
 * whose. The newest comment with a footer wins, because the claim the machinery posts
 * after a run carries none.
 */
export function agentOf(node: { comments?: { nodes: CommentNode[] } }): string | undefined {
  const footer = new RegExp(`_run by \\[(${AGENT_NAME_PATTERN})\\]\\(`);
  const comments = node.comments?.nodes ?? [];
  for (let i = comments.length - 1; i >= 0; i--) {
    const named = footer.exec(comments[i]?.body ?? "");
    if (named?.[1]) return named[1];
  }
  return undefined;
}

/** Who joined the thread, most recent first, the person who opened it left out. */
export function commentersOf(
  node: { comments?: { nodes: CommentNode[] } },
  author: string | undefined,
): Person[] {
  const seen = new Set<string>(author ? [author] : []);
  const people: Person[] = [];
  for (const comment of [...(node.comments?.nodes ?? [])].reverse()) {
    const person = personOf(comment.author);
    if (!person || seen.has(person.login)) continue;
    seen.add(person.login);
    people.push(person);
    if (people.length === COMMENTERS_SHOWN) break;
  }
  return people;
}

/**
 * The newest comment in `page` a person wrote: `null` when the thread holds none, `undefined`
 * when the page holds none and the thread goes back further.
 *
 * A person is `user.type` "User". That leaves out the machinery, which posts as an app, and
 * every `[bot]` login, since no user's login can hold a bracket.
 */
export function lastHumanCommentOf(page: ThreadPage | undefined): HumanComment | null | undefined {
  for (let i = (page?.nodes.length ?? 0) - 1; i >= 0; i--) {
    const { author, createdAt } = page!.nodes[i]!;
    if (author?.__typename === "User") return { login: author.login, at: createdAt };
  }
  return page?.pageInfo.hasPreviousPage ? undefined : null;
}

/** `lastHumanCommentOf` over the whole thread, reading further back until it can answer. */
function searchThread(coords: RepoCoordinates, node: IssueNode | PrNode, read: GraphqlReader): HumanComment | null | undefined {
  let page = node.thread;
  let found = lastHumanCommentOf(page);
  for (let n = 0; found === undefined && page?.pageInfo.startCursor && n < MAX_PAGES; n++) {
    page = read<{ repository: { issueOrPullRequest: { comments: ThreadPage } | null } | null }>(EARLIER_COMMENTS_QUERY, {
      owner: coords.owner,
      name: coords.name,
      number: node.number,
      cursor: page.pageInfo.startCursor,
    }).repository?.issueOrPullRequest?.comments;
    if (!page) throw new Error(`GraphQL returned no comments for #${node.number}`);
    found = lastHumanCommentOf(page);
  }
  return found;
}

/** An issue as the page takes it, before its pull requests are attached. */
export function issueDataOf(issue: IssueNode, parentNumber?: number): IssueRecord {
  const lastHumanComment = lastHumanCommentOf(issue.thread);
  return {
    ...(lastHumanComment === undefined ? {} : { lastHumanComment }),
    number: issue.number,
    title: issue.title,
    labels: issue.labels.nodes.map((l) => l.name),
    updatedAt: issue.updatedAt,
    state: issue.state as MachineState,
    parentNumber,
    author: personOf(issue.author),
    commenters: commentersOf(issue, issue.author?.login),
    agent: agentOf(issue),
  };
}

/** A pull request as the page takes it — a row of its own, not a chip on its issue. */
export function prDataOf(pr: PrNode): PrData {
  const lastHumanComment = lastHumanCommentOf(pr.thread);
  return {
    ...(lastHumanComment === undefined ? {} : { lastHumanComment }),
    number: pr.number,
    title: pr.title,
    state: pr.state,
    draft: pr.isDraft,
    checks: checksOf(pr),
    labels: pr.labels.nodes.map((l) => l.name),
    updatedAt: pr.updatedAt,
    author: personOf(pr.author),
    commenters: commentersOf(pr, pr.author?.login),
    agent: agentOf(pr),
  };
}

/** Issues as records, each with its replayed parent. */
function withParents(coords: RepoCoordinates, issues: readonly IssueNode[], read: GraphqlReader): IssueRecord[] {
  // The parent is the replayed one (`link-history.ts`), not GitHub's present link: a person
  // re-parenting a tree that has started must not move it on the page either.
  const parents = replayedParents(`${coords.owner}/${coords.name}`, issues.map((i) => i.number), read);
  return issues.map((issue) => ({
    ...issueDataOf(issue, parents.get(issue.number)),
    lastHumanComment: searchThread(coords, issue, read) ?? null,
  }));
}

const linkedPr = (pr: PrNode): LinkedPr => ({ ...prDataOf(pr), issues: issuesForPr(pr) });

/** Every issue and every pull request. */
export function collectAll(coords: RepoCoordinates, read: GraphqlReader = ghGraphqlRead): Snapshot {
  const issues = walk<IssueNode>("issues", ISSUES_QUERY, coords, read);
  const prs = walk<PrNode>("pullRequests", PRS_QUERY, coords, read);
  return {
    issues: withParents(coords, issues.nodes, read),
    prs: prs.nodes.map((pr) => ({ ...linkedPr(pr), lastHumanComment: searchThread(coords, pr, read) ?? null })),
    truncated: [...(issues.truncated ? ["issues"] : []), ...(prs.truncated ? ["pullRequests"] : [])],
  };
}

/** A read of everything, as a reading the state takes. `readAt` is the time before its first request. */
export function readEverything(coords: RepoCoordinates, readAt: string, read: GraphqlReader = ghGraphqlRead): Reading {
  const snapshot = collectAll(coords, read);
  return {
    readAt,
    issues: snapshot.issues,
    prs: snapshot.prs,
    parents: new Map(snapshot.issues.map((issue) => [issue.number, issue.parentNumber])),
    full: { truncated: snapshot.truncated },
  };
}

/** A reader that refuses the request past `max`, so the bound is kept by the code and not by a count in a comment. */
export function boundedReader(read: GraphqlReader, max: number): GraphqlReader {
  let sent = 0;
  return (<T>(query: string, variables: Record<string, string | number>): T => {
    if (sent >= max) throw new Error(`a write around one node may send ${max} requests, and this would be one more`);
    sent++;
    return read<T>(query, variables);
  }) as GraphqlReader;
}

interface RecentPage {
  repository: { issues?: { nodes: IssueNode[] }; pullRequests?: { nodes: PrNode[] } } | null;
}

type ByNumber = ({ __typename: "Issue" } & IssueNode) | ({ __typename: "PullRequest" } & PrNode) | null;

/**
 * What a write for `node` reads, in at most `MAX_REQUESTS` requests: the recently updated
 * issues and pull requests, then what `numbersAround` names that the first did not bring,
 * then the parents — last, because a long history is the one read that can run long. A
 * parent read that fails or meets the bound is left out: the state keeps the parent it had,
 * and the patrol's read of everything replays it.
 */
export function readAround(
  coords: RepoCoordinates,
  node: number,
  state: DashboardState,
  readAt: string,
  read: GraphqlReader = ghGraphqlReadLookups,
): Reading {
  const bounded = boundedReader(read, MAX_REQUESTS);
  const vars = { owner: coords.owner, name: coords.name };
  const recent = bounded<RecentPage>(RECENT_QUERY, vars).repository;
  if (!recent?.issues || !recent.pullRequests) throw new Error(`GraphQL returned no recent issues for ${coords.owner}/${coords.name}`);
  const issues = recent.issues.nodes.map((issue) => issueDataOf(issue));
  const prs = recent.pullRequests.nodes.map(linkedPr);

  const seen = new Set([...issues, ...prs].map((item) => item.number));
  const wanted = numbersAround(state, node).filter((n) => !seen.has(n));
  for (let i = 0; i < wanted.length; i += BY_NUMBER_BATCH) {
    const chunk = wanted.slice(i, i + BY_NUMBER_BATCH);
    const found = bounded<{ repository: Record<string, ByNumber> | null }>(byNumberQuery(chunk), vars).repository;
    if (!found) throw new Error(`GraphQL returned no repository for ${coords.owner}/${coords.name}`);
    for (const n of chunk) {
      const item = found[`k${n}`];
      // Gone (deleted, transferred, a discussion) reads as null -- `ghGraphqlReadLookups` keeps
      // GitHub's NOT_FOUND from failing the write -- and the patrol's read of everything removes it.
      if (item?.__typename === "Issue") issues.push(issueDataOf(item));
      else if (item?.__typename === "PullRequest") prs.push(linkedPr(item));
    }
  }

  const known = new Set(state.issues.map((issue) => issue.number));
  const read_ = new Set(issues.map((issue) => issue.number));
  const toReplay = [...new Set([node, ...issues.map((issue) => issue.number).filter((n) => !known.has(n))])]
    .filter((n) => read_.has(n))
    .slice(0, PARENTS_MAX);
  const parents = new Map<number, number | undefined>();
  try {
    const replayed = replayedParents(`${coords.owner}/${coords.name}`, toReplay, bounded);
    for (const n of toReplay) parents.set(n, replayed.get(n));
  } catch (error) {
    const why = error instanceof Error ? error.message : String(error);
    console.log(`::warning::Issue tree dashboard: the parents were not read (${why}); the page keeps the ones it had until the patrol reads everything`);
  }
  return { readAt, issues, prs, parents };
}

function log(message: string): void {
  console.error(`[dashboard] ${message}`);
}

/**
 * The orphan-branch write, modelled on `lib/atomaton-data.ts`'s saveSession.
 *
 * `build` is given what the tip just fetched holds (`published(path)`) and is called again on
 * the new tip after a refused push, so what is pushed always lands on what it replaces. It
 * returns `undefined` when there is nothing to write. Between attempts the writer waits a
 * random while (`pause`), so writers refused together do not all try again together.
 */
export function publishDashboard(
  build: (published: (path: string) => string | undefined) => { files: Record<string, string>; message: string } | undefined,
  repoDir = ".",
  pause: (attempt: number) => void = () => Bun.sleepSync(Math.floor(Math.random() * PUSH_WAIT_MAX_MS)),
  { createBranch = true }: { createBranch?: boolean } = {},
): string | undefined {
  const worktreeDir = mkdtempSync(`${tmpdir()}/atomaton-dashboard-wt-`);
  const inRepo = (...args: string[]): RunResult => gitRun("-C", repoDir, ...args);
  /** Every command in the worktree, via `-C` so nothing here depends on the caller's cwd. */
  const inTree = (...args: string[]): RunResult => gitRun("-C", worktreeDir, ...args);
  try {
    const listed = inRepo("ls-remote", "--exit-code", "origin", DASHBOARD_BRANCH);
    // `--exit-code` makes 2 mean "no such branch"; anything else non-zero is a failure to
    // ask, which must not be read as an absent branch and answered by creating one.
    if (listed.code === 2) {
      if (!createBranch) return undefined;
      // The empty tree, whose SHA git pins forever: the branch starts as one root
      // commit holding the page, and every later write fast-forwards onto it.
      // Identity first, as `lib/atomaton-data.ts` does: a commit-tree without one
      // fails, and its empty stdout would push `:refs/heads/...` — a branch delete.
      inRepo("config", "user.email", "action@github.com");
      inRepo("config", "user.name", "GitHub Actions");
      // 4b825dc6... is Git's canonical empty-tree SHA (never changes).
      const treeCommit = inRepo("commit-tree", "4b825dc642cb6eb9a060e54bf8d69288fbee4904", "-m", `init: ${DASHBOARD_BRANCH} dashboard`);
      if (treeCommit.code !== 0 || !treeCommit.stdout) {
        return `could not start ${DASHBOARD_BRANCH}: commit-tree failed ${treeCommit.stderr || treeCommit.stdout || "(no output)"}`;
      }
      // Refused when another writer created it first, which is as good: the fetch below takes theirs.
      inRepo("push", "origin", `${treeCommit.stdout}:refs/heads/${DASHBOARD_BRANCH}`);
    } else if (listed.code !== 0) {
      return `could not ask for ${DASHBOARD_BRANCH}: ${listed.stderr || listed.stdout || `exit ${listed.code}`}`;
    }
    const fetched = inRepo("fetch", "origin", DASHBOARD_BRANCH);
    if (fetched.code !== 0) return `could not fetch ${DASHBOARD_BRANCH}: ${fetched.stderr || fetched.stdout}`;
    if (inRepo("worktree", "add", "--detach", worktreeDir, `origin/${DASHBOARD_BRANCH}`).code !== 0) {
      return `could not check out ${DASHBOARD_BRANCH}`;
    }
    // A detached worktree of a fetched branch has no identity of its own; the
    // commit here is machinery, so the identity is the Actions one (same as
    // `lib/atomaton-data.ts`).
    inTree("config", "user.email", "action@github.com");
    inTree("config", "user.name", "GitHub Actions");
    const published = (path: string): string | undefined => {
      try {
        return readFileSync(`${worktreeDir}/${path}`, "utf8");
      } catch {
        return undefined;
      }
    };
    let refused = "";
    for (let attempt = 0; attempt < PUSH_ATTEMPTS; attempt++) {
      if (attempt > 0) {
        pause(attempt);
        const refetched = inTree("fetch", "origin", DASHBOARD_BRANCH);
        if (refetched.code !== 0) return `could not fetch ${DASHBOARD_BRANCH}: ${refetched.stderr || refetched.stdout}`;
        inTree("reset", "--hard", `origin/${DASHBOARD_BRANCH}`);
      }
      const built = build(published);
      if (built === undefined) return undefined;
      const { files, message } = built;
      for (const [path, content] of Object.entries(files)) writeFileSync(`${worktreeDir}/${path}`, content);
      inTree("add", ...Object.keys(files));
      // An unchanged page is success, the way `lib/atomaton-data.ts` reads it.
      if (inTree("diff", "--cached", "--quiet").code === 0) return undefined;
      if (inTree("commit", "-m", message).code !== 0) return "could not commit the page";
      const pushed = inTree("push", "origin", `HEAD:${DASHBOARD_BRANCH}`);
      if (pushed.code === 0) return undefined;
      refused = pushed.stderr || pushed.stdout;
    }
    return `could not push to ${DASHBOARD_BRANCH} in ${PUSH_ATTEMPTS} attempts: ${refused}`;
  } finally {
    rmSync(worktreeDir, { recursive: true, force: true });
    inRepo("worktree", "prune");
  }
}

/** The dashboard's data for `snapshot`, as of `now`. */
function renderData(snapshot: Snapshot, repo: string, runNumber: string | undefined, now: number, fullReadAt: string | undefined): DashboardData {
  if (snapshot.truncated.length > 0) {
    console.log(`::warning::Issue tree dashboard is incomplete: the ${snapshot.truncated.join(" and ")} walk hit its page bound`);
  }
  return renderDashboardData(snapshot, { repo, runNumber }, new Date(now).toISOString(), fullReadAt);
}

export interface WriteDashboardOptions {
  repo: string;
  runNumber?: string;
  /** A run's or a close's write: read around this node. */
  node?: number;
  /** The patrol's: read everything, if the last read of everything is old. */
  rebuildIfStale?: boolean;
  read?: GraphqlReader;
  repoDir?: string;
  clock?: () => number;
  pause?: (attempt: number) => void;
}

function dataFile(data: DashboardData): string {
  return `${JSON.stringify(data, null, 2)}\n`;
}

/** The files one commit on the branch holds, all from `state`. */
function filesOf(state: DashboardState, data: DashboardData): Record<string, string> {
  return { [PAGE_PATH]: renderDashboardPage(LOGO_SVG, data), [DASHBOARD_DATA_PATH]: dataFile(data), [STATE_PATH]: `${JSON.stringify(state, null, 2)}\n` };
}

/** One write of the branch. Returns why nothing was written, or `undefined` when it was (or had no need to be). */
export function writeDashboard(options: WriteDashboardOptions): string | undefined {
  const { repo, runNumber, node, rebuildIfStale = false, read = ghGraphqlReadLookups, clock = Date.now } = options;
  if (rebuildIfStale === (node !== undefined)) throw new Error("give exactly one of --node N and --rebuild-if-stale");
  const coords = repoCoordinates(repo);
  /** Read once, on the first tip: a refused push lands the same reading on the next one. */
  let reading: Reading | "skip" | undefined;
  let count = 0;
  const why = publishDashboard(
    (published) => {
      const state = parseState(published(STATE_PATH), repo);
      if (reading === undefined) {
        // Taken before the first request, so anything that changes during the read is newer than it.
        const now = clock();
        const readAt = new Date(now).toISOString();
        if (rebuildIfStale && !fullReadIsDue(state, now)) {
          log(`everything was read at ${state?.fullReadAt}, less than ${FULL_READ_MAX_AGE_MS / 60_000} minutes ago: nothing to do`);
          reading = "skip";
        } else if (node === undefined) {
          reading = readEverything(coords, readAt, read);
        } else {
          reading = readAround(coords, node, state ?? emptyState(repo), readAt, read);
        }
        if (reading !== "skip") {
          log(`read ${reading.full ? "everything" : `around #${node}`}: ${reading.issues.length} issues and ${reading.prs.length} pull requests`);
        }
      }
      if (reading === "skip") return undefined;
      const next = applyReading(state ?? emptyState(repo), reading);
      const snapshot = snapshotOf(next);
      count = snapshot.issues.length;
      const data = renderData(snapshot, repo, runNumber, Date.parse(reading.readAt), next.fullReadAt);
      // The commit says which run wrote the page, and a writer that is not a run says
      // only when — a close between two runs is the case that has no number.
      const message = runNumber === undefined
        ? `dashboard: between runs (${count} issues)`
        : `dashboard: after run ${runNumber} (${count} issues)`;
      return { files: filesOf(next, data), message };
    },
    options.repoDir,
    options.pause,
  );
  if (!why) log(`wrote ${DASHBOARD_BRANCH} (${count} issues)`);
  return why;
}

export interface WriteHumanCommentOptions {
  repo: string;
  node: number;
  comment: HumanComment;
  repoDir?: string;
  clock?: () => number;
  pause?: (attempt: number) => void;
}

/**
 * A person's comment on the branch, from its event alone. With no branch, no readable state or
 * no such node yet, nothing is written: the next write that reads GitHub brings the comment.
 */
export function writeHumanComment(options: WriteHumanCommentOptions): string | undefined {
  const { repo, node, comment, clock = Date.now } = options;
  return publishDashboard(
    (published) => {
      const state = parseState(published(STATE_PATH), repo);
      const next = state && applyHumanComment(state, node, comment);
      if (!next) return undefined;
      const data = renderData(snapshotOf(next), repo, undefined, clock(), next.fullReadAt);
      return { files: filesOf(next, data), message: `dashboard: a comment on #${node}` };
    },
    options.repoDir,
    options.pause,
    { createBranch: false },
  );
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      "run-number": { type: "string" },
      node: { type: "string" },
      "comment-by": { type: "string" },
      "comment-at": { type: "string" },
      "rebuild-if-stale": { type: "boolean", default: false },
      stdout: { type: "boolean", default: false },
      json: { type: "boolean", default: false },
    },
  });
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!repo) throw new Error("no --repo and no GITHUB_REPOSITORY: nowhere to read the issues from");
  const runNumber = values["run-number"];

  if (values.stdout) {
    // Everything is collected here, so this is also when everything was last read.
    const now = Date.now();
    const data = renderData(collectAll(repoCoordinates(repo)), repo, runNumber, now, new Date(now).toISOString());
    console.log(values.json ? dataFile(data) : renderDashboardPage(LOGO_SVG, data));
    return;
  }

  const node = values.node === undefined || values.node === "" ? undefined : Number(values.node);
  if (node !== undefined && !(Number.isInteger(node) && node > 0)) throw new Error(`--node must be an issue number, got ${values.node}`);
  const { "comment-by": login, "comment-at": at } = values;
  const why = login && at && node !== undefined
    ? writeHumanComment({ repo, node, comment: { login, at } })
    : writeDashboard({ repo, runNumber, node, rebuildIfStale: values["rebuild-if-stale"] });
  if (why) {
    // A dashboard is never the thing that breaks a run — see the module comment.
    console.log(`::warning::Issue tree dashboard not written: ${why}`);
    log(`not written: ${why}`);
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.log(`::warning::Issue tree dashboard not written: ${error instanceof Error ? error.message : String(error)}`);
  });
}
