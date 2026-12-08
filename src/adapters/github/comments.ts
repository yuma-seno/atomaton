/**
 * comments.ts — the one place a comment is posted onto an issue or a pull request.
 *
 * Every script and MCP server in this repository posts through here. The argv is a fact
 * about how this repository talks to GitHub, and a dozen hand-written spellings of it is
 * how one of them came to carry `--jq` — see `commentOnWithId`, which is the one that has
 * to go through `gh api` rather than `gh issue comment` and says why.
 *
 * ## Three answers, one call
 *
 * `commentOn` answers "did it land", which is enough for an action the thread can see
 * either way. `commentOnDetailed` is the same call keeping what GitHub said, for a caller
 * whose comment IS the action and has to describe a failure. `commentOnConfirmed` is the
 * same call that reads the comment back, for a write whose landing is itself a fact
 * something else reads — the validation hold, the "nobody is scheduled" notice.
 * `commentOnWithId` is for a comment the caller may have to take back.
 * `updateCommentDetailed` is the same answer for a comment the caller is EDITING rather
 * than posting. A caller picks the answer it needs; none of them picks the argv.
 *
 * ## What it does not cover
 *
 * A caller that posts with no `--repo`, resolving the repository from the environment
 * instead, stays hand-written in its own file: `notify-limit-reached.ts` and
 * `report-cancelled-run.ts` hold no repository value to pass at all, and one site in
 * `request-stop.ts` deliberately posts without naming one. Each says so where it stands.
 * An optional `repo` here would put an argument every other caller must supply behind one
 * every caller would have to check.
 *
 * It lives outside `work-tree.ts`, where the three were first written, because the tree
 * walk brings `thread.ts`, `issue-links.ts` and the domain with it — and the scripts that
 * only want to post a comment were pulling that whole graph into their bundle.
 */
import { gh, ghRead, type RunResult } from "./gh.ts";

/** Post one comment, and say whether it landed. Used by every subtree-wide action. */
export function commentOn(repo: string, number: number | string, body: string): boolean {
  return gh("issue", "comment", String(number), "--repo", repo, "--body", body).code === 0;
}

/**
 * What GitHub answered, and the one thing its exit code means at every call site.
 *
 * Both channels kept as well as the verdict: stderr is where the real CLI writes its
 * errors, and the fake under the tests writes its fixture text to stdout — a caller that
 * reported only one of them would lose GitHub's own words on whichever half it dropped.
 * `code` rides along for the callers that hand the result to `mustSucceed`.
 */
export interface CommentPost extends RunResult {
  /** Whether the comment landed — `code === 0`, named for the callers that only ask that. */
  ok: boolean;
}

/**
 * Post one comment and keep what GitHub said when it did not land.
 *
 * `commentOn` answers "did it land", which is enough for an action the thread can see
 * either way. A caller whose comment IS the action — the stop request, which a run polls
 * for and nothing else delivers — needs the failure's text, or its error message names a
 * failure it cannot describe.
 */
export function commentOnDetailed(repo: string, number: number | string, body: string): CommentPost {
  const result = gh("issue", "comment", String(number), "--repo", repo, "--body", body);
  return { ...result, ok: result.code === 0 };
}

/**
 * Post one comment and return the new comment's id, or null when it did not land.
 *
 * Through `gh api --method POST /issues/{n}/comments`, and NOT `gh issue comment`,
 * because the id is the whole point: a caller that writes a comment it may have to take
 * back needs to know which one to delete, and `gh issue comment` prints the comment's URL
 * and nothing else.
 *
 * It used to be `gh issue comment ... --jq .id`, which cannot work. `--jq` belongs to
 * `gh api` and the list commands; `gh issue comment` has no such flag and exits before
 * posting:
 *
 *     unknown flag: --jq
 *     Usage: gh issue comment {<number> | <url>} [flags]
 *
 * Measured on the sub-issue close that filed this (#143): the comment was never written,
 * so the aggregation marker gating every later caller was missing from a parent whose
 * work was already done.
 *
 * The call is spelled the same way as `adapters/actions/dispatch.ts`'s
 * `postDispatchMarker`, which has returned an id this way since it was written — the two
 * write the same kind of marker for the same reason, and the aggregation one was the only
 * place that tried to get an id out of `gh issue comment`.
 */
export function commentOnWithId(repo: string, number: number | string, body: string): string | null {
  return postCommentWithId(repo, number, body).id;
}

/**
 * The same POST, keeping what GitHub said when it did not land.
 *
 * `commentOnWithId` answers `null` and no more, which is enough for a caller whose
 * fallback is "post it another way". A caller that has to DESCRIBE the failure — the one
 * confirming a hold or a notice (#1127) — needs gh's own words, and this is the one
 * spelling of the argv both go through.
 */
function postCommentWithId(
  repo: string,
  number: number | string,
  body: string,
): { id: string | null; result: RunResult } {
  const result = gh(
    "api",
    `repos/${repo}/issues/${number}/comments`,
    "--method",
    "POST",
    "-f",
    `body=${body}`,
    "--jq",
    ".id",
  );
  const id = result.code === 0 ? result.stdout.trim() || null : null;
  return { id, result };
}

/**
 * Post one comment and read it back: the answer for a write whose landing is itself a
 * fact something else reads.
 *
 * `commentOn`'s exit code is enough for a comment the thread merely carries. Two writes
 * are not that: the validation hold is what the guard reads to know the machinery holds
 * the node while CI runs, and the "nobody is scheduled" notice is the only thing that
 * tells a person the work is waiting for them. Both used to be written with nothing but
 * the CLI's exit code — and the notice not even that — so a post GitHub did not keep
 * left the thread saying nothing while the tool answered success, because the post that
 * was meant to prevent exactly that had no way to notice its own failure.
 *
 * Posting through `commentOnWithId` is what makes the read-back possible: the id is what
 * the POST answered with, so the read has an object to ask for rather than a thread to
 * guess in. `undefined` means the comment is on the thread; anything else is the reason
 * it is not, in the words of the call that failed, and what it costs is the caller's.
 *
 * It confirms the comment is THERE, not that every byte of its body came back: the id
 * came from the POST that carried that body, so a comment served at that id is this
 * comment. `--jq .id` is also the one read that cannot lose a body.
 */
export function commentOnConfirmed(repo: string, number: number | string, body: string): string | undefined {
  const { id, result } = postCommentWithId(repo, number, body);
  if (id === null) {
    const why = (result.stderr || result.stdout).trim() || "gh exited non-zero and said nothing";
    return `the post did not land: ${why}`;
  }
  const read = ghRead("api", `repos/${repo}/issues/comments/${id}`, "--jq", ".id");
  if (read.code !== 0) {
    return `comment ${id} was posted, but reading it back failed: ${(read.stderr || read.stdout).trim() || "gh exited non-zero and said nothing"}`;
  }
  const seen = read.stdout.trim();
  if (seen !== id) {
    return `the post answered with comment ${id}, but that id reads back as ${seen || "nothing"}`;
  }
  return undefined;
}

/**
 * Rewrite one existing comment in place, keeping what GitHub said when it did not land.
 *
 * `PATCH /issues/comments/{id}`, which is the same endpoint `commentOnWithId` posts to one
 * level up: a comment's body is replaced, and its place on the thread — and every reader
 * that already found it — is kept.
 *
 * For a caller that must keep ONE comment per fact rather than adding a second. That is
 * not the same decision as `commentOn`'s "is it worth saying"; the caller has already
 * decided the comment exists, and this is how it moves to the new answer. See
 * `REPORT_HEAD_TAG` for the one caller today.
 *
 * The id is taken either way round — the thread listing carries a number and
 * `commentOnWithId` returns a string — so neither caller converts it.
 */
export function updateCommentDetailed(repo: string, commentId: number | string, body: string): CommentPost {
  const result = gh("api", `repos/${repo}/issues/comments/${commentId}`, "--method", "PATCH", "-f", `body=${body}`);
  return { ...result, ok: result.code === 0 };
}
