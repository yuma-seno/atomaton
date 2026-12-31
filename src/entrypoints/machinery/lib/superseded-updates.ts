/**
 * superseded-updates.ts — the older update pull requests, once a newer one is open.
 *
 * Each is closed (its branch kept), unless it carries a commit the update run did not
 * write: that is somebody's work the newer pull request does not have, so it stays open
 * and is only told of the newer one. A close reads as "this version is declined"
 * (`prOnHead`), which is per branch and so per version.
 */
import { commentFromView, commentOnDetailed } from "../../../adapters/github/comments.ts";
import type { Fresh } from "../../../adapters/github/fresh.ts";
import { restandThread, type NodeThread } from "../../../adapters/github/node-snapshot.ts";
import { gh, ghRead, splitConcatenatedJson } from "../../../adapters/github/gh.ts";
import { withLLMContext } from "../../../adapters/github/tags.ts";
import {
  UPDATE_BRANCH_PREFIX,
  followUpMarker,
  followUpTitleQuery,
  isUpdateBranch,
} from "../../../domain/machinery/update-follow-up.ts";
import { isNewerRelease } from "../verify-update-overwrite.ts";
import { closeStandingFollowUp } from "./follow-up-issue.ts";

interface Superseding {
  readonly repo: string;
  /** The newer pull request and the release it takes. */
  readonly pr: number;
  readonly tag: string;
  /** The identity the update run commits as; any other author or committer is somebody else. */
  readonly machineryEmail: string;
  readonly log: (line: string) => void;
}

interface Listed {
  number?: number;
  headRefName?: string;
  isCrossRepository?: boolean;
}

interface Commit {
  commit?: { author?: { email?: string }; committer?: { email?: string } };
}

/** Close, or tell, every open update pull request for a release older than `tag`. */
export function supersedeOlderUpdates(newer: Superseding): void {
  const { repo, log } = newer;
  const listed = ghRead(
    "pr", "list", "--repo", repo, "--state", "open", "--limit", "200",
    "--json", "number,headRefName,isCrossRepository",
  );
  let open: Listed[];
  try {
    if (listed.code !== 0) throw new Error(listed.stderr.trim() || `gh exited ${listed.code}`);
    open = JSON.parse(listed.stdout || "[]") as Listed[];
  } catch (error) {
    log(`WARN could not look for older update pull requests: ${(error as Error).message}`);
    return;
  }
  for (const { number, headRefName: branch, isCrossRepository } of open) {
    // A fork's branch can carry any name, so only this repository's are the update's.
    if (number === undefined || branch === undefined || isCrossRepository !== false || !isUpdateBranch(branch)) continue;
    const tag = branch.slice(UPDATE_BRANCH_PREFIX.length);
    if (isNewerRelease(newer.tag, tag) !== true) continue;
    if (onlyMachineryCommits(newer, number)) close(newer, number, branch, tag);
    else tellOfNewer(newer, number);
  }
}

/** False when anybody else wrote or rewrote a commit, or when that cannot be read. */
function onlyMachineryCommits({ repo, machineryEmail, log }: Superseding, number: number): boolean {
  const read = ghRead("api", `repos/${repo}/pulls/${number}/commits`, "--paginate");
  try {
    if (read.code !== 0) throw new Error(read.stderr.trim() || `gh exited ${read.code}`);
    const commits = splitConcatenatedJson(read.stdout).flat() as Commit[];
    return (
      commits.length > 0 &&
      commits.every(({ commit }) => commit?.author?.email === machineryEmail && commit.committer?.email === machineryEmail)
    );
  } catch (error) {
    log(`WARN could not read the commits of #${number}: ${(error as Error).message}`);
    return false;
  }
}

function close({ repo, pr, tag: newTag, log }: Superseding, number: number, branch: string, tag: string): void {
  const closed = gh(
    "pr", "close", String(number), "--repo", repo, "--comment",
    withLLMContext("exclude", `Superseded by #${pr}, which takes ${newTag}. The branch \`${branch}\` is kept.`),
  );
  if (closed.code !== 0) {
    log(`WARN could not close #${number}: ${closed.stderr.trim() || `gh exited ${closed.code}`}`);
    return;
  }
  log(`closed #${number}: superseded by #${pr}`);
  // Its follow-up asks for work on a branch nobody will merge; the newer pull request
  // gets its own from its validation.
  closeStandingFollowUp(
    { repo, query: followUpTitleQuery(tag), marker: followUpMarker(branch, tag) },
    withLLMContext("exclude", `#${number} was closed as superseded by #${pr} (${newTag}), so this is no longer asked for there.`),
  );
}

/** Said once: the same newer pull request gives the same words. */
function tellOfNewer({ repo, pr, tag, log }: Superseding, number: number): void {
  const said = withLLMContext(
    "exclude",
    `#${pr} takes ${tag}, a newer release than this pull request's. This one carries commits the update did not ` +
      `write (or its commits could not be read), so it is left open: bring anything still needed over to #${pr}, ` +
      "then close this one.",
  );
  let view: Fresh<NodeThread> | undefined;
  try {
    view = restandThread(repo, number);
    if (view.comments.some((comment) => (comment.body ?? "") === said)) return;
  } catch (error) {
    log(`WARN could not read #${number} to check whether this was already said: ${(error as Error).message}`);
  }
  const told = view ? commentFromView(view, said) : commentOnDetailed(repo, number, said);
  if (!told.ok) log(`WARN could not comment on #${number}: ${told.stderr.trim()}`);
}
