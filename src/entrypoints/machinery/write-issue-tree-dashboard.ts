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
 *   write-issue-tree-dashboard.ts [--repo OWNER/REPO] [--run-number N] [--stdout] [--json]
 *
 * `--run-number` is the run whose start or end writes the page, and a caller that is
 * not a run leaves it off: the header then carries no run number at all (see
 * `WriteDashboardArgs`).
 *
 * `--stdout` prints the page instead of pushing it, which is how to look at it
 * without touching the branch; with `--json` it prints `data.json` instead.
 *
 * ## A dashboard must never be the thing that breaks the run
 *
 * The same rule the metrics report keeps (see `write-metrics-report.ts`'s module
 * comment). Everything here is wrapped so a refused API call, a missing branch or a
 * failed push leaves a `::warning::` on the job and the run's own work untouched.
 *
 * ## What is collected
 *
 * Two GraphQL walks: open and recently-updated closed issues with their sub-issue parent
 * (the replayed link history, not GitHub's present link), and the repository's pull requests with their head
 * commit's check verdict. Each node also brings its author, its recent commenters
 * (logins and avatar URLs — the page draws GitHub's own images) and its last three
 * comments, which is where the agent's name is: every run's ending comment ends
 * `_run by [engineer](run url)_`, and nothing else on the thread says which agent
 * holds the node. Three comments is what that needs — the run that just ended, and
 * the claim the machinery posts after it. Asking for more would put every agent's
 * full report in the response, for names that are in the footers anyway.
 *
 * A pull request is attached to the issues its body closes and to the issue its
 * `atomaton/issue-N` branch names — the two ways this tree's own machinery links
 * them — and is rendered as a row of its own under its issue.
 */
import { parseArgs } from "node:util";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { replayedParents } from "../../adapters/github/link-history.ts";
import { ghGraphqlRead, gitRun, type RunResult } from "../../adapters/github/gh.ts";
import { defineScript } from "./lib/script-ref.ts";
import { AGENT_NAME_PATTERN } from "../../domain/work/agent-name.ts";
import type {
  DashboardMeta,
  IssueData,
  MachineState,
  Person,
  PrData,
} from "../../domain/record/issue-tree-dashboard.ts";
import { renderDashboard } from "../../domain/record/issue-tree-dashboard.ts";
import { renderDashboardData } from "../../domain/record/issue-tree-dashboard-data.ts";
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

/** How many closed issues are worth fetching, newest first. The page filters them. */
const CLOSED_CEILING = 400;
/** Bound on the walk, so a pathological repo cannot make the step unbounded. */
const MAX_PAGES = 60;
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
    nodes: {
      commit: {
        status?: { state: string } | null;
        checkSuites?: { nodes: { conclusion: string | null }[] } | null;
      };
    }[];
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

const PRS_QUERY = `
  query($owner: String!, $name: String!, $cursor: String) {
    repository(owner: $owner, name: $name) {
      pullRequests(first: 80, after: $cursor, orderBy: {field: UPDATED_AT, direction: DESC}, states: [OPEN, MERGED, CLOSED]) {
        pageInfo { hasNextPage endCursor }
        nodes {
          number title state isDraft updatedAt body headRefName
          labels(first: 40) { nodes { name } }
          author { login avatarUrl }
          comments(last: ${COMMENTS}) { nodes { author { login avatarUrl } body } }
          commits(last: 1) { nodes { commit { status { state } checkSuites(first: 10) { nodes { conclusion } } } } }
        }
      }
    }
  }`;

/** Walk one paginated GraphQL connection until it ends, or the bound is met. */
function walk(
  kind: "issues" | "pullRequests",
  coords: RepoCoordinates,
  read: GraphqlReader,
): { issues: IssueNode[]; prs: PrNode[] } {
  const issues: IssueNode[] = [];
  const prs: PrNode[] = [];
  let cursor: string | null = null;
  for (let page = 0; page < MAX_PAGES; page++) {
    const data: GraphqlPage = read<GraphqlPage>(kind === "issues" ? ISSUES_QUERY : PRS_QUERY, {
      owner: coords.owner,
      name: coords.name,
      cursor: cursor ?? "",
    });
    const conn = data.repository?.[kind];
    if (!conn) break;
    if (kind === "issues") issues.push(...(conn.nodes as IssueNode[]));
    else prs.push(...(conn.nodes as PrNode[]));
    if (!conn.pageInfo.hasNextPage || conn.pageInfo.endCursor === null) break;
    cursor = conn.pageInfo.endCursor;
    if (kind === "issues") {
      const closed = issues.filter((i) => i.state === "CLOSED").length;
      if (closed >= CLOSED_CEILING) break;
    }
  }
  return { issues, prs };
}

/**
 * The check verdict a head commit carries: GitHub Actions reports through check
 * suites, older integrations through the commit status; either one failing means
 * failing, and neither means none.
 */
export function checksOf(pr: PrNode): PrData["checks"] {
  const commit = pr.commits.nodes[0]?.commit;
  const status = commit?.status?.state ?? "PENDING";
  const conclusions = commit?.checkSuites?.nodes.map((s) => s.conclusion) ?? [];
  if (status === "FAILURE" || status === "ERROR" ||
      conclusions.some((c) => c === "FAILURE" || c === "TIMED_OUT" || c === "CANCELLED" || c === "ACTION_REQUIRED")) {
    return "FAILURE";
  }
  if (status === "SUCCESS" && (conclusions.length === 0 || conclusions.every((c) => c === "SUCCESS" || c === "SKIPPED" || c === "NEUTRAL"))) {
    return "SUCCESS";
  }
  if (status === "PENDING" || status === "EXPECTED" || conclusions.length === 0) return "PENDING";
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
export function issueDataOf(issue: IssueNode, parentNumber?: number): Omit<IssueData, "prs"> {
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

export function collectIssues(
  coords: RepoCoordinates,
  read: GraphqlReader = ghGraphqlRead,
): IssueData[] {
  const { issues: rawIssues } = walk("issues", coords, read);
  const { prs: rawPrs } = walk("pullRequests", coords, read);

  // Only issues the walk fetched can carry a pull request: a closed parent beyond the
  // ceiling is not on the page, so neither is the pull request that named it.
  const byIssue = new Map<number, PrData[]>(rawIssues.map((i) => [i.number, []]));
  for (const pr of rawPrs) {
    const data = prDataOf(pr);
    for (const number of issuesForPr(pr)) byIssue.get(number)?.push(data);
  }

  // The parent is the replayed one (`link-history.ts`), not GitHub's present link: a person
  // re-parenting a tree that has started must not move it on the page either.
  const parents = replayedParents(`${coords.owner}/${coords.name}`, rawIssues.map((i) => i.number), read);
  return rawIssues.map((issue) => ({
    ...issueDataOf(issue, parents.get(issue.number)),
    prs: byIssue.get(issue.number) ?? [],
  }));
}

function utcClock(now: number): string {
  return new Date(now).toISOString().slice(11, 16);
}

function log(message: string): void {
  console.error(`[dashboard] ${message}`);
}

/** The orphan-branch write, modelled on `lib/atomaton-data.ts`'s saveSession. */
function pushPage(files: Record<string, string>, message: string): string | undefined {
  const worktreeDir = mkdtempSync(`${tmpdir()}/atomaton-dashboard-wt-`);
  /** Every command in the worktree, via `-C` so nothing here depends on the caller's cwd. */
  const inTree = (...args: string[]): RunResult => gitRun("-C", worktreeDir, ...args);
  const writeAndCommit = (): string | undefined => {
    for (const [path, content] of Object.entries(files)) writeFileSync(`${worktreeDir}/${path}`, content);
    inTree("add", ...Object.keys(files));
    // An unchanged page is the normal case for a quiet repository — success, the
    // way `lib/atomaton-data.ts` reads it, not a warning.
    if (inTree("diff", "--cached", "--quiet").code === 0) return undefined;
    if (inTree("commit", "-m", message).code !== 0) return "could not commit the page";
    return undefined;
  };
  try {
    if (gitRun("ls-remote", "--exit-code", "origin", BRANCH).code !== 0) {
      // The empty tree, whose SHA git pins forever: the branch starts as one root
      // commit holding the page, and every later write fast-forwards onto it.
      // Identity first, as `lib/atomaton-data.ts` does: a commit-tree without one
      // fails, and its empty stdout would push `:refs/heads/...` — a branch delete.
      gitRun("config", "user.email", "action@github.com");
      gitRun("config", "user.name", "GitHub Actions");
      // 4b825dc6... is Git's canonical empty-tree SHA (never changes).
      const treeCommit = gitRun("commit-tree", "4b825dc642cb6eb9a060e54bf8d69288fbee4904", "-m", `init: ${BRANCH} dashboard`);
      if (treeCommit.code !== 0 || !treeCommit.stdout) {
        return `could not start ${BRANCH}: commit-tree failed ${treeCommit.stderr || treeCommit.stdout || "(no output)"}`;
      }
      const created = gitRun("push", "origin", `${treeCommit.stdout}:refs/heads/${BRANCH}`);
      if (created.code !== 0) return `could not create ${BRANCH}: ${created.stderr || created.stdout}`;
    }
    const fetched = gitRun("fetch", "origin", BRANCH);
    if (fetched.code !== 0) return `could not fetch ${BRANCH}: ${fetched.stderr || fetched.stdout}`;
    if (gitRun("worktree", "add", "--detach", worktreeDir, `origin/${BRANCH}`).code !== 0) {
      return `could not check out ${BRANCH}`;
    }
    // A detached worktree of a fetched branch has no identity of its own; the
    // commit here is machinery, so the identity is the Actions one (same as
    // `lib/atomaton-data.ts`).
    inTree("config", "user.email", "action@github.com");
    inTree("config", "user.name", "GitHub Actions");
    const committed = writeAndCommit();
    if (committed) return committed;
    const pushed = inTree("push", "origin", `HEAD:${BRANCH}`);
    if (pushed.code !== 0) {
      // Someone else wrote the branch between our fetch and our push. One re-fetch
      // and re-push covers the ordinary case — two runs ending together.
      inTree("fetch", "origin", BRANCH);
      inTree("reset", "--hard", `origin/${BRANCH}`);
      const again = writeAndCommit();
      if (again) return again;
      const retried = inTree("push", "origin", `HEAD:${BRANCH}`);
      if (retried.code !== 0) return `could not push to ${BRANCH}: ${retried.stderr || retried.stdout}`;
    }
    return undefined;
  } finally {
    rmSync(worktreeDir, { recursive: true, force: true });
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      repo: { type: "string" },
      "run-number": { type: "string" },
      stdout: { type: "boolean", default: false },
      json: { type: "boolean", default: false },
    },
  });
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!repo) throw new Error("no --repo and no GITHUB_REPOSITORY: nowhere to read the issues from");
  const runNumber = values["run-number"];
  const now = Date.now();
  const coords = repoCoordinates(repo);
  const issues = collectIssues(coords);
  const meta: DashboardMeta = {
    repo,
    logoSvg: LOGO_SVG,
    generatedAtUtc: utcClock(now),
    runNumber,
  };
  const html = renderDashboard(issues, meta, now);
  const data = `${JSON.stringify(renderDashboardData(issues, meta, new Date(now).toISOString()), null, 2)}\n`;
  if (values.stdout) {
    console.log(values.json ? data : html);
    return;
  }
  // The commit says which run wrote the page, and a writer that is not a run says
  // only when — a close between two runs is the case that has no number.
  const message = runNumber === undefined
    ? `dashboard: between runs (${issues.length} issues)`
    : `dashboard: after run ${runNumber} (${issues.length} issues)`;
  const why = pushPage({ [PAGE_PATH]: html, [DATA_PATH]: data }, message);
  if (why) {
    // A dashboard is never the thing that breaks a run — see the module comment.
    console.log(`::warning::Issue tree dashboard not written: ${why}`);
    log(`not written: ${why}`);
  } else {
    log(`wrote ${PAGE_PATH} and ${DATA_PATH} to ${BRANCH} (${issues.length} issues)`);
  }
}

if (import.meta.main) {
  main().catch((error: unknown) => {
    console.log(`::warning::Issue tree dashboard not written: ${error instanceof Error ? error.message : String(error)}`);
  });
}
