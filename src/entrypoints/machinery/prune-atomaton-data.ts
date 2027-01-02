#!/usr/bin/env bun
/**
 * prune-atomaton-data.ts — remove the scratch a finished issue left behind.
 *
 * See `domain/machinery/atomaton-data-pruning.ts` for why the rule is the issue's state rather than
 * an age, and what is deliberately left alone. This file is the part that talks to
 * GitHub and to git.
 *
 * Runs when an issue closes -- that is when its stored files become dead, so the
 * trigger and the condition are the same event and no schedule has to approximate it.
 * Anything one run misses is taken by the next issue to close.
 *
 * Usage:
 *   prune-atomaton-data.ts [--repo OWNER/REPO] [--dry-run]
 *
 * `--dry-run` prints what it would delete and touches nothing, which is how to look at
 * a store before letting this loose on it.
 *
 * ## Why deleting files rather than rewriting history
 *
 * The history is where the bytes are, and only a force-push reclaims them. That is
 * exactly what must not happen here: sessions are written by runs that are going on
 * right now, from jobs that fetched this branch minutes ago, and a rewritten history
 * turns their next push into a conflict they have no handling for. So this removes
 * files and leaves the history, which keeps the working tree bounded and lets the
 * history grow slowly. Reclaiming it is a separate decision nobody has had to make yet.
 */
import { parseArgs } from "node:util";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ghGraphqlReadLookups } from "../../adapters/github/gh.ts";
import { dataRepo } from "../../adapters/github/git-network.ts";
import { readThreads, rememberingRuns, standFound } from "../../adapters/github/node-snapshot.ts";
import { prunablePaths, pruneCommitMessage, issueNumberOf } from "../../domain/machinery/atomaton-data-pruning.ts";
import { defineScript } from "./lib/script-ref.ts";
import { issueOutcome } from "../../adapters/github/outcome.ts";
import { standingUnfinishedMarker } from "../../adapters/github/unfinished.ts";

export const ref = defineScript(import.meta.url);

const BRANCH = "atomaton-data";

function log(message: string): void {
  console.error(`[prune-atomaton-data] ${message}`);
}

interface IssueState {
  number: number;
  /** `open` or `closed`. */
  state: string;
  /** Closed without being completed. */
  abandoned: boolean;
}

/** Issues asked by number in one request, one alias each: this bounds the query's size. */
const STATE_BATCH = 100;

/**
 * The largest number GraphQL's `Int` holds. An issue number is one, so a stored number
 * past it is no issue; asked about, it would fail the whole lookup -- every other number
 * with it -- rather than come back unresolved.
 */
const LARGEST_ISSUE_NUMBER = 2 ** 31 - 1;

type StateLookup = { __typename?: string; state?: string; stateReason?: string | null } | null;

/**
 * The state of each issue the store holds files for, in one request per hundred.
 *
 * Only the numbers the store names are asked about. Every issue the repository has used
 * to be listed — open and closed, pull requests included, a hundred to a page — to answer
 * for the few dozen numbers the store holds, and that listing grows with the repository
 * while the store does not: two thousand issues were forty-odd requests every time one
 * closed. A number the lookup does not resolve to an issue — deleted, transferred, a pull
 * request, too large to be an issue — gets no state, which `isOver` reads as "could not be
 * read" and keeps.
 */
function issueStates(repo: string, stored: readonly number[]): Map<number, IssueState> {
  const byNumber = new Map<number, IssueState>();
  const [owner, name] = repo.split("/");
  if (!owner || !name) throw new Error(`"${repo}" is not an owner/name repository`);
  const numbers = stored.filter((n) => n <= LARGEST_ISSUE_NUMBER);
  for (let i = 0; i < numbers.length; i += STATE_BATCH) {
    const chunk = numbers.slice(i, i + STATE_BATCH);
    const aliases = chunk
      .map((n) => `n${n}: issueOrPullRequest(number: ${n}) { __typename ... on Issue { state stateReason } }`)
      .join("\n");
    const data = ghGraphqlReadLookups<{ repository?: Record<string, StateLookup> | null }>(
      `query($owner:String!, $name:String!) { repository(owner:$owner, name:$name) { ${aliases} } }`,
      { owner, name },
    );
    for (const n of chunk) {
      const found = data.repository?.[`n${n}`];
      if (found?.__typename !== "Issue" || typeof found.state !== "string") continue;
      byNumber.set(n, {
        number: n,
        state: found.state.toLowerCase(),
        abandoned: issueOutcome(found.stateReason) === "abandoned",
      });
    }
  }
  return byNumber;
}

/**
 * Whether this issue is closed, which makes its files candidates for deletion. An issue
 * that cannot be read is not evidence of anything.
 */
function isClosed(states: Map<number, IssueState>, issue: number): boolean {
  const found = states.get(issue);
  if (found === undefined) log(`#${issue} could not be read; leaving its files alone`);
  return found?.state === "closed";
}

function storedPaths(): string[] {
  const listed = dataRepo().git(["ls-tree", "-r", "--name-only", `origin/${BRANCH}`]);
  if (listed.code !== 0) {
    log(`could not list ${BRANCH}: ${listed.stderr || listed.stdout}`);
    return [];
  }
  return listed.stdout.split("\n").map((line) => line.trim()).filter(Boolean);
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { repo: { type: "string" }, "dry-run": { type: "boolean" } },
  });
  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  if (!repo) {
    console.error("usage: prune-atomaton-data.ts [--repo OWNER/REPO] [--dry-run]");
    process.exit(2);
  }

  if (dataRepo().git(["fetch", "origin", BRANCH]).code !== 0) {
    log(`${BRANCH} does not exist; nothing to prune`);
    return;
  }

  const paths = storedPaths();
  const stored = [...new Set(paths.map(issueNumberOf).filter((n): n is number => n !== undefined))];
  const states = issueStates(repo, stored);
  // Closed is not yet dead: an agent can close its issue and keep going, and its next
  // save would resurrect what was removed. Whether a run is still going is asked once,
  // just before the delete -- asked any earlier, the answer could be stale by then.
  const closed = prunablePaths(paths, (issue) => isClosed(states, issue));
  // A failed read keeps the files, like an unreadable thread below.
  const isUnfinished = (issue: number): boolean => {
    try {
      return standingUnfinishedMarker(repo, issue) !== undefined;
    } catch (e) {
      log(`could not read the thread on #${issue}; leaving its files alone: ${(e as Error).message}`);
      return true;
    }
  };

  log(`${paths.length} stored files, ${closed.paths.length} belong to closed issues`);
  if (closed.paths.length === 0) return;

  // Kept across push retries: a finished run stays finished.
  const liveRun = rememberingRuns(repo, "finished");
  /**
   * The part of `candidates` that no run is working on. "Working on" is the machine's turn
   * (`standNode`), not the `atomaton/in-progress` label: the label is written late, so a
   * run that died leaves it set and one that has just started has none. A turn nobody
   * could read is not "nothing is running", so those files stay too.
   */
  const dead = (candidates: readonly string[]) => {
    const { issues } = prunablePaths(candidates, () => true);
    const threads = readThreads(repo, issues);
    const kept = new Set(issues.filter((issue) => {
      const standing = standFound(repo, threads.get(issue)!, { liveRun });
      if (standing.kind === "unreadable") {
        log(`could not read the thread on #${issue}; leaving its files alone: ${standing.why}`);
        return true;
      }
      // An unfinished sub-issue is picked up again, work files and all.
      if (states.get(issue)?.abandoned && isUnfinished(issue)) return true;
      if (standing.turn.holder !== "machine") return false;
      log(`#${issue} is closed but a run is still in flight on it; leaving its files alone`);
      return true;
    }));
    return prunablePaths(candidates, (issue) => !kept.has(issue));
  };

  if (values["dry-run"]) {
    for (const path of dead(closed.paths).paths) console.error(`  would delete ${path}`);
    return;
  }

  // A worktree, like `saveSession`: the current checkout may hold work in progress,
  // and this must not be the thing that disturbs it.
  const worktree = mkdtempSync(join(tmpdir(), "atomaton-data-prune-"));
  try {
    dataRepo().git(["worktree", "add", worktree, `origin/${BRANCH}`]);
    const git = (...args: string[]) => dataRepo().git(args, { cwd: worktree });
    git("config", "user.email", "action@github.com");
    git("config", "user.name", "GitHub Actions");

    for (let attempt = 1; attempt <= 3; attempt++) {
      git("fetch", "origin", BRANCH);
      git("reset", "--hard", `origin/${BRANCH}`);

      // Re-checked against the freshly fetched tree: a path removed since the listing
      // above would fail the whole `git rm`.
      const present = closed.paths.filter((path) => existsSync(join(worktree, path)));
      if (present.length === 0) {
        log("nothing left to delete after the refetch");
        return;
      }

      const decision = dead(present);
      if (decision.paths.length === 0) {
        log("every closed issue still has a run on it; nothing to do");
        return;
      }

      log(`issues: ${decision.issues.map((n) => `#${n}`).join(", ")}`);
      git("rm", "-q", "--", ...decision.paths);
      git("commit", "-m", pruneCommitMessage(decision));

      if (git("push", "origin", `HEAD:${BRANCH}`).code === 0) {
        log(`deleted ${decision.paths.length} files`);
        return;
      }
      log(`push attempt ${attempt} lost a race; refetching`);
      Bun.sleepSync(attempt * 2000);
    }
    log("gave up after three attempts; the next issue to close will try again");
  } finally {
    dataRepo().git(["worktree", "remove", "--force", worktree]);
    rmSync(worktree, { recursive: true, force: true });
  }
}

if (import.meta.main) main();
