#!/usr/bin/env bun
/**
 * write-issue-tree-dashboard.ts — the issue tree dashboard, one static page.
 *
 * Runs at the start and the end of an agent run (the two steps in
 * `workflows/atomaton-runner.wac.ts`), and again from
 * `workflows/atomaton-sub-issue-closed.wac.ts` as an issue closes — so a node that
 * ends `needs you` stops reading that way the moment the close lands, rather than on
 * the next run's start. It collects every issue with its sub-issue parent, its pull
 * requests and the people in both, renders the page the approved design
 * (`designs/1399/v6/dashboard-v6.html` on `business-docs`) specifies, and pushes it
 * to the root of the orphan `atomaton-dashboard` branch — `index.html`, so Pages needs
 * nothing more than "branch: atomaton-dashboard / root". `data.json` goes in the same
 * commit, built from the same issues (schema: `docs/concepts/issue-tree.md`).
 *
 * Usage:
 *   write-issue-tree-dashboard.ts [--repo OWNER/REPO] [--run-number N] [--full] [--stdout] [--json]
 *
 * `--run-number` is the run whose start or end writes the page, and a caller that is
 * not a run leaves it off: the header then carries no run number at all (see
 * `WriteDashboardArgs`).
 *
 * `--stdout` prints the page instead of pushing it, which is how to look at it
 * without touching the branch; with `--json` it prints `data.json` instead. It always reads
 * everything, since it does not fetch the branch.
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
 * A pull request is attached to the issue its `atomaton/issue-N` branch names, else to the
 * issues its body names, and is rendered as a row of its own under its issue. One that
 * names none is listed apart in `data.json`.
 *
 * ## Full or incremental
 *
 * The API budget is per installation and hourly (#1958), so a run's writes and a close's
 * start from the published `data.json` and re-read only the issues and pull requests
 * updated since it was collected, plus every open pull request — a CI result does not move
 * `updatedAt`. With no usable base, and with `--full` (the patrol), everything is read.
 * The patrol's rebuild is what repairs whatever an incremental write cannot see: a failed
 * write, a change that moved no `updatedAt`, a deleted issue.
 *
 * A push that is refused means somebody else wrote the branch. What was collected is then
 * never written over theirs: it is collected again against the new tip (a full rebuild
 * instead brings its own result up to date), and only that is pushed.
 */
import { parseArgs } from "node:util";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { replayedParents } from "../../adapters/github/link-history.ts";
import { ghGraphqlRead, gitRun, type RunResult } from "../../adapters/github/gh.ts";
import { defineScript } from "./lib/script-ref.ts";
import { AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import type {
  DashboardMeta,
  MachineState,
  Person,
  PrData,
} from "../../domain/record/issue-tree-dashboard.ts";
import { renderDashboard } from "../../domain/record/issue-tree-dashboard.ts";
import {
  assembleSnapshot,
  renderDashboardData,
  snapshotFromData,
  type IssueRecord,
  type LinkedPr,
  type Snapshot,
} from "../../domain/record/issue-tree-dashboard-data.ts";
import LOGO_SVG from "../../../assets/logo.svg" with { type: "text" };

export interface WriteDashboardArgs {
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
}

export const ref = defineScript<WriteDashboardArgs>(import.meta.url);

/** The orphan branch the dashboard is the only thing on. */
const BRANCH = "atomaton-dashboard";
/** The page's name on that branch, at the root so Pages can serve the branch as-is. */
const PAGE_PATH = "index.html";
/** The same tree as data, beside the page, written from the same collected issues. */
const DATA_PATH = "data.json";

/**
 * Bound on a walk (80 items a page), so a pathological repo cannot make the step unbounded.
 * Hitting it is reported and marked in `data.json`, never silent.
 */
const MAX_PAGES = 200;
/** How far before the base's collection time to re-read: clock skew and GitHub's indexing lag. */
const SINCE_MARGIN_MS = 10 * 60_000;
/** Pushes tried before giving up on a branch other writers keep moving. */
const PUSH_ATTEMPTS = 3;
/** How many of a node's most recent comments the walk asks for. */
const COMMENTS = 3;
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

export interface IssueNode {
  number: number;
  title: string;
  state: "OPEN" | "CLOSED";
  updatedAt: string;
  labels: { nodes: { name: string }[] };
  author?: PersonNode | null;
  comments?: { nodes: CommentNode[] };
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

const ISSUES_QUERY = `
  query($owner: String!, $name: String!, $cursor: String) {
    repository(owner: $owner, name: $name) {
      issues(first: 80, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, CLOSED]) {
        pageInfo { hasNextPage endCursor }
        nodes {
          number title state updatedAt
          labels(first: 40) { nodes { name } }
          author { login avatarUrl }
          comments(last: ${COMMENTS}) { nodes { author { login avatarUrl } body } }
        }
      }
    }
  }`;

const prsQuery = (states: string): string => `
  query($owner: String!, $name: String!, $cursor: String) {
    repository(owner: $owner, name: $name) {
      pullRequests(first: 80, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}, states: [${states}]) {
        pageInfo { hasNextPage endCursor }
        nodes {
          number title state isDraft updatedAt body headRefName
          labels(first: 40) { nodes { name } }
          author { login avatarUrl }
          comments(last: ${COMMENTS}) { nodes { author { login avatarUrl } body } }
          commits(last: 1) { nodes { commit { statusCheckRollup { state } } } }
        }
      }
    }
  }`;

/**
 * Walk one connection, newest first, until it ends, reaches items older than `since`, or
 * meets the bound (`truncated`).
 */
function walk<T extends { updatedAt: string }>(
  kind: "issues" | "pullRequests",
  query: string,
  coords: RepoCoordinates,
  read: GraphqlReader,
  since?: number,
): { nodes: T[]; truncated: boolean } {
  const nodes: T[] = [];
  let cursor = "";
  for (let page = 0; page < MAX_PAGES; page++) {
    const data: GraphqlPage = read<GraphqlPage>(query, { owner: coords.owner, name: coords.name, cursor });
    const conn = data.repository?.[kind];
    // Not an empty list: publishing it would drop every node of this kind.
    if (!conn) throw new Error(`GraphQL returned no ${kind} for ${coords.owner}/${coords.name}`);
    const got = conn.nodes as unknown as T[];
    const wanted = since === undefined ? got : got.filter((n) => Date.parse(n.updatedAt) >= since);
    nodes.push(...wanted);
    if (wanted.length < got.length || !conn.pageInfo.hasNextPage || conn.pageInfo.endCursor === null) {
      return { nodes, truncated: false };
    }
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

/** An issue as the page takes it, before its pull requests are attached. */
export function issueDataOf(issue: IssueNode, parentNumber?: number): IssueRecord {
  return {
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
  return {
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
  return issues.map((issue) => issueDataOf(issue, parents.get(issue.number)));
}

const linkedPr = (pr: PrNode): LinkedPr => ({ ...prDataOf(pr), issues: issuesForPr(pr) });

/** Every issue and every pull request. */
export function collectAll(coords: RepoCoordinates, read: GraphqlReader = ghGraphqlRead): Snapshot {
  const issues = walk<IssueNode>("issues", ISSUES_QUERY, coords, read);
  const prs = walk<PrNode>("pullRequests", prsQuery("OPEN, MERGED, CLOSED"), coords, read);
  return {
    issues: withParents(coords, issues.nodes, read),
    prs: prs.nodes.map(linkedPr),
    truncated: [...(issues.truncated ? ["issues"] : []), ...(prs.truncated ? ["pullRequests"] : [])],
  };
}

/** `base` with what changed since it was collected, and every open pull request, read again. */
export function updateSnapshot(
  base: Snapshot & { generatedAt: string },
  coords: RepoCoordinates,
  read: GraphqlReader = ghGraphqlRead,
): Snapshot {
  const since = Date.parse(base.generatedAt) - SINCE_MARGIN_MS;
  const issues = walk<IssueNode>("issues", ISSUES_QUERY, coords, read, since);
  const changed = walk<PrNode>("pullRequests", prsQuery("OPEN, MERGED, CLOSED"), coords, read, since);
  const open = walk<PrNode>("pullRequests", prsQuery("OPEN"), coords, read);

  const issueMap = new Map(base.issues.map((i) => [i.number, i]));
  for (const issue of withParents(coords, issues.nodes, read)) issueMap.set(issue.number, issue);
  const prMap = new Map(base.prs.map((p) => [p.number, p]));
  for (const pr of [...changed.nodes, ...open.nodes]) prMap.set(pr.number, linkedPr(pr));

  const truncated = new Set(base.truncated);
  if (issues.truncated) truncated.add("issues");
  if (changed.truncated || open.truncated) truncated.add("pullRequests");
  return { issues: [...issueMap.values()], prs: [...prMap.values()], truncated: [...truncated] };
}

function utcClock(now: number): string {
  return new Date(now).toISOString().slice(11, 16);
}

function log(message: string): void {
  console.error(`[dashboard] ${message}`);
}

/**
 * The orphan-branch write, modelled on `lib/atomaton-data.ts`'s saveSession.
 *
 * `build` is given the `data.json` at the tip just fetched and is called again after a
 * refused push, so what is pushed is always newer than what it replaces.
 */
export function publishDashboard(
  build: (publishedData: string | undefined) => { files: Record<string, string>; message: string },
  repoDir = ".",
): string | undefined {
  const worktreeDir = mkdtempSync(`${tmpdir()}/atomaton-dashboard-wt-`);
  const inRepo = (...args: string[]): RunResult => gitRun("-C", repoDir, ...args);
  /** Every command in the worktree, via `-C` so nothing here depends on the caller's cwd. */
  const inTree = (...args: string[]): RunResult => gitRun("-C", worktreeDir, ...args);
  try {
    if (inRepo("ls-remote", "--exit-code", "origin", BRANCH).code !== 0) {
      // The empty tree, whose SHA git pins forever: the branch starts as one root
      // commit holding the page, and every later write fast-forwards onto it.
      // Identity first, as `lib/atomaton-data.ts` does: a commit-tree without one
      // fails, and its empty stdout would push `:refs/heads/...` — a branch delete.
      inRepo("config", "user.email", "action@github.com");
      inRepo("config", "user.name", "GitHub Actions");
      // 4b825dc6... is Git's canonical empty-tree SHA (never changes).
      const treeCommit = inRepo("commit-tree", "4b825dc642cb6eb9a060e54bf8d69288fbee4904", "-m", `init: ${BRANCH} dashboard`);
      if (treeCommit.code !== 0 || !treeCommit.stdout) {
        return `could not start ${BRANCH}: commit-tree failed ${treeCommit.stderr || treeCommit.stdout || "(no output)"}`;
      }
      const created = inRepo("push", "origin", `${treeCommit.stdout}:refs/heads/${BRANCH}`);
      if (created.code !== 0) return `could not create ${BRANCH}: ${created.stderr || created.stdout}`;
    }
    const fetched = inRepo("fetch", "origin", BRANCH);
    if (fetched.code !== 0) return `could not fetch ${BRANCH}: ${fetched.stderr || fetched.stdout}`;
    if (inRepo("worktree", "add", "--detach", worktreeDir, `origin/${BRANCH}`).code !== 0) {
      return `could not check out ${BRANCH}`;
    }
    // A detached worktree of a fetched branch has no identity of its own; the
    // commit here is machinery, so the identity is the Actions one (same as
    // `lib/atomaton-data.ts`).
    inTree("config", "user.email", "action@github.com");
    inTree("config", "user.name", "GitHub Actions");
    let refused = "";
    for (let attempt = 0; attempt < PUSH_ATTEMPTS; attempt++) {
      if (attempt > 0) {
        const refetched = inTree("fetch", "origin", BRANCH);
        if (refetched.code !== 0) return `could not fetch ${BRANCH}: ${refetched.stderr || refetched.stdout}`;
        inTree("reset", "--hard", `origin/${BRANCH}`);
      }
      let published: string | undefined;
      try {
        published = readFileSync(`${worktreeDir}/${DATA_PATH}`, "utf8");
      } catch {
        published = undefined;
      }
      const { files, message } = build(published);
      for (const [path, content] of Object.entries(files)) writeFileSync(`${worktreeDir}/${path}`, content);
      inTree("add", ...Object.keys(files));
      // An unchanged page is success, the way `lib/atomaton-data.ts` reads it.
      if (inTree("diff", "--cached", "--quiet").code === 0) return undefined;
      if (inTree("commit", "-m", message).code !== 0) return "could not commit the page";
      const pushed = inTree("push", "origin", `HEAD:${BRANCH}`);
      if (pushed.code === 0) return undefined;
      refused = pushed.stderr || pushed.stdout;
    }
    return `could not push to ${BRANCH}: ${refused}`;
  } finally {
    rmSync(worktreeDir, { recursive: true, force: true });
    inRepo("worktree", "prune");
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      "run-number": { type: "string" },
      full: { type: "boolean", default: false },
      stdout: { type: "boolean", default: false },
      json: { type: "boolean", default: false },
    },
  });
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!repo) throw new Error("no --repo and no GITHUB_REPOSITORY: nowhere to read the issues from");
  const runNumber = values["run-number"];
  const coords = repoCoordinates(repo);

  const render = (snapshot: Snapshot, now: number) => {
    const meta: DashboardMeta = { repo, logoSvg: LOGO_SVG, generatedAtUtc: utcClock(now), runNumber };
    if (snapshot.truncated.length > 0) {
      console.log(`::warning::Issue tree dashboard is incomplete: the ${snapshot.truncated.join(" and ")} walk hit its page bound`);
    }
    return {
      html: renderDashboard(assembleSnapshot(snapshot).issues, meta, now),
      data: `${JSON.stringify(renderDashboardData(snapshot, meta, new Date(now).toISOString()), null, 2)}\n`,
    };
  };

  if (values.stdout) {
    const now = Date.now();
    const { html, data } = render(collectAll(coords), now);
    console.log(values.json ? data : html);
    return;
  }

  let own: (Snapshot & { generatedAt: string }) | undefined;
  let count = 0;
  const why = publishDashboard((published) => {
    // Read before the walk, so anything that changes during it is re-read next time.
    const now = Date.now();
    const base = values.full ? own : published === undefined ? undefined : snapshotFromData(published, repo);
    const snapshot = base ? updateSnapshot(base, coords) : collectAll(coords);
    own = { ...snapshot, generatedAt: new Date(now).toISOString() };
    count = snapshot.issues.length;
    log(`${base ? "updated" : "collected"} ${count} issues and ${snapshot.prs.length} pull requests`);
    const { html, data } = render(snapshot, now);
    // The commit says which run wrote the page, and a writer that is not a run says
    // only when — a close between two runs is the case that has no number.
    const message = runNumber === undefined
      ? `dashboard: between runs (${count} issues)`
      : `dashboard: after run ${runNumber} (${count} issues)`;
    return { files: { [PAGE_PATH]: html, [DATA_PATH]: data }, message };
  });
  if (why) {
    // A dashboard is never the thing that breaks a run — see the module comment.
    console.log(`::warning::Issue tree dashboard not written: ${why}`);
    log(`not written: ${why}`);
  } else {
    log(`wrote ${PAGE_PATH} and ${DATA_PATH} to ${BRANCH} (${count} issues)`);
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.log(`::warning::Issue tree dashboard not written: ${error instanceof Error ? error.message : String(error)}`);
  });
}
