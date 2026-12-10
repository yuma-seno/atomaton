/**
 * open-pull-request.ts — the pull request standing open on a head branch, as both
 * halves of the update lane ask it.
 *
 * The update run asks before it opens one, so a second run edits the pull request
 * it already made instead of failing on a duplicate. The notice asks before it
 * dispatches an update at all, so an hourly cron does not start a run per hour for a
 * release that is still waiting on one pull request.
 *
 * The answer is a number, `0` for none, and never an exception: a read that fails is
 * not evidence that no pull request exists, so each caller gets to decide -- the
 * update opens or edits as though none is there (which is recoverable), and the
 * notice dispatches rather than silently skipping a release.
 *
 * ## Why the token is required, and why it is this token
 *
 * The read is made as the update lane's credential, and it takes an `UpdateToken`
 * rather than a `string`. A workflow that declares `permissions` gets `none` for every
 * scope it does not list, and `atomaton-new-release.yml` declares no `pull-requests`:
 * on a private repository its own token cannot list pull requests at all. The refusal
 * would come back as this function's `0` -- "no pull request is open" -- and the cron
 * would dispatch the same update every hour for as long as the release is waiting.
 *
 * That is why there is no default and no fallback: `token = ""` reading as the ambient
 * identity meant a caller who forgot the argument, or a repository whose secret was
 * empty, got an answer that looked like a clean "none" and was a refused question. The
 * type makes the missing argument a compile error, and the caller that has no secret
 * decides what to do about it in its own words (`update-atomaton.ts` exits, the notice
 * warns and writes its notice).
 *
 * ## Whose pull request it is
 *
 * `gh pr list --head <branch>` matches a branch NAME, and a branch name is not unique
 * across a repository and its forks: every fork can hold `atomaton/update-<tag>`
 * (`update-branch.ts`), and a pull request opened from it lands in this repository's
 * list. The update would then rewrite that pull request's title and body with
 * `gh pr edit` and merge it, which is somebody else's work. So the answer says whose
 * branch each pull request's head is -- `isCrossRepository` is false exactly when the
 * head branch lives in this repository, the same fact `lib/pr-head-branch.ts` refuses a
 * checkout on -- and only that one counts. A fork's pull request is answered as "none",
 * so the caller opens its own rather than editing that one.
 */
import { ghReadAs } from "../../../adapters/github/gh.ts";
import type { UpdateToken } from "../../../adapters/github/update-token.ts";

/** One entry of `gh pr list --json number,isCrossRepository`, as GitHub sent it. */
interface OpenPullRequest {
  number?: unknown;
  isCrossRepository?: unknown;
}

export function openPrForHead(repo: string, branch: string, token: UpdateToken): number {
  const argv = [
    "pr", "list", "--repo", repo, "--head", branch, "--state", "open",
    "--json", "number,isCrossRepository",
  ];
  const result = ghReadAs(token, ...argv);
  if (result.code !== 0) {
    // Named rather than swallowed: `0` is the answer that dispatches an update (or
    // opens a second pull request), so the reason it was given belongs in the log of
    // the run that acted on it.
    const why = (result.stderr || result.stdout).split("\n")[0] ?? "";
    console.error(`WARN could not list open pull requests on ${branch}: ${why || `gh exited ${result.code}`}`);
    return 0;
  }
  try {
    const parsed = JSON.parse(result.stdout || "[]") as OpenPullRequest[];
    let mine = 0;
    for (const pr of parsed) {
      const number = Number(pr.number ?? 0);
      // `!== false` skips a field GitHub did not send as well as a fork's: a pull
      // request this read cannot place in this repository is not one it may hand to a
      // caller that edits it.
      if (pr.isCrossRepository !== false) {
        // Named, because a run that opens a second pull request over somebody else's
        // same-named branch looks like a duplicate-avoidance failure otherwise.
        console.error(
          `WARN ignoring pull request #${number} on ${branch}: its head branch is not in ${repo}`,
        );
        continue;
      }
      if (mine === 0 && Number.isInteger(number) && number > 0) mine = number;
    }
    return mine;
  } catch {
    return 0;
  }
}
