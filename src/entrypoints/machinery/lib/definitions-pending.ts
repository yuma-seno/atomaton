/**
 * definitions-pending.ts — whether an update's definitions are still on a branch
 * stacked under it (#1437).
 *
 * ## The state this answers for
 *
 * An update pull request replaces the machinery and leaves `.github/atomaton/` as this
 * tree wrote it, and the definitions arrive afterwards on a branch stacked on the update
 * branch (`lib/stacked-update.ts`). Until that child merges, the update branch carries
 * the NEW machinery against the OLD definitions — a combination nothing was meant to
 * run — so its checks can be red for a reason the machinery's own flow is already
 * fixing. That red is a state on the way to a verdict, not the verdict.
 *
 * Everything that reads a red as "start an engineer" therefore asks this first. The
 * answer is deliberately one fact — the child's pull request number while it is open —
 * so a caller that has it stops, and the words it writes can name what it is waiting on.
 *
 * ## Why the read is the listing and not the branch
 *
 * A MERGED child is not a pending one, and GitHub's own answer is the one to trust: a
 * pull request is open until its merge closes it, so an open child whose base is the
 * update branch means its commits are not in that branch yet. Reading the definitions
 * branch's existence instead cannot tell the two apart — the branch stays after the
 * merge — and reading a trailer or a body would be reading a claim about the state
 * rather than the state.
 *
 * ## An unreadable listing is NOT "pending"
 *
 * The asymmetry is the point, and it runs the other way from the one a guard usually
 * takes. Suppressing a dispatch that should have happened deletes the only thing that
 * fixes a red pull request; dispatching once too often costs one run on a branch whose
 * checks say it is broken. So a read that fails answers nothing pending, says so in the
 * log, and leaves the existing verdict in charge — the same direction `lib/open-pull-request.ts`
 * leans for the same reason.
 */
import { ghRead } from "../../../adapters/github/gh.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { definitionsOrdinalOn, isUpdateBranch } from "./update-branch.ts";

/** One row of the open-pull-request listing, as `gh pr list` sends it. */
interface ListedPullRequest {
  number?: unknown;
  headRefName?: unknown;
  isCrossRepository?: unknown;
}

/**
 * The open child among `listed`, or nothing — the naming rule alone, without a `gh`.
 *
 * Split from the read because what has to be right here is which rows count, and that is
 * a rule about names and forks rather than about the wire: a row whose head is not one of
 * this update's definitions branches is not the child, and neither is a fork's — a pull
 * request from one would name a branch nobody here is merging, which is the same reason
 * `prOnHead` refuses one.
 *
 * The newest ordinal wins when several are open. The machinery opens the next number only
 * when the previous branch has no pull request standing on it (`planStackedBranch`), so a
 * second one is the rebuild of a branch it could not reuse, and it is the one that carries
 * the definitions the update is actually waiting on.
 */
export function definitionsPendingIn(
  listed: readonly ListedPullRequest[],
  updateBranch: string,
): number | undefined {
  let newest: { ordinal: number; number: number } | undefined;
  for (const row of listed) {
    const number = Number(row.number ?? 0);
    if (!Number.isInteger(number) || number <= 0) continue;
    if (row.isCrossRepository !== false) continue;
    const ordinal = definitionsOrdinalOn(updateBranch, String(row.headRefName ?? ""));
    if (ordinal === undefined) continue;
    if (newest === undefined || ordinal > newest.ordinal) newest = { ordinal, number };
  }
  return newest?.number;
}

/**
 * The open definitions pull request stacked on `updateBranch`, while it is open.
 *
 * `undefined` for a branch that is not an update branch at all, for one whose child has
 * merged, and for a listing that could not be read.
 */
export function definitionsPendingOn(repo: string, updateBranch: string): number | undefined {
  if (!isUpdateBranch(updateBranch)) return undefined;
  const result = ghRead(
    "pr", "list", "--repo", repo, "--base", updateBranch, "--state", "open",
    "--json", "number,headRefName,isCrossRepository",
  );
  if (result.code !== 0) {
    const why = (result.stderr || result.stdout).split("\n")[0] ?? "";
    console.error(
      `WARN could not list the pull requests into ${updateBranch}: ${why || `gh exited ${result.code}`}; ` +
        "reading it as no definitions pending",
    );
    return undefined;
  }
  let decoded: unknown;
  try {
    decoded = JSON.parse(result.stdout || "[]");
  } catch {
    return undefined;
  }
  if (!Array.isArray(decoded)) return undefined;
  return definitionsPendingIn(decoded as ListedPullRequest[], updateBranch);
}

/**
 * The same answer for a pull request known only by number: read its head, then ask.
 *
 * The patrol walks a listing of nodes and carries no branch for any of them, so the head
 * is one read here — through `adapters/github/pull-request.ts`, which is the one place a
 * pull request is read by number. A pull request that cannot be read is not a pending one,
 * by the rule above.
 */
export function definitionsPendingOnPullRequest(repo: string, number: number): number | undefined {
  const read = readPullRequest<{ headRefName?: string }>(repo, number, "headRefName");
  if (!read.known) {
    console.error(`WARN ${read.why}; reading #${number} as no definitions pending`);
    return undefined;
  }
  return definitionsPendingOn(repo, (read.value.headRefName ?? "").trim());
}
