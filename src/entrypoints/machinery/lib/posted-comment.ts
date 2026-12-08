/**
 * posted-comment.ts — a comment that was written, read back, and found to be there.
 *
 * ## Why `code === 0` is not the answer
 *
 * Every writer of an ending used to take the CLI's exit status for the thread's state.
 * The status is a claim about the command, not about the comment: a `--jq` the
 * subcommand does not have exits before posting anything (#143), a body GitHub refuses
 * exits non-zero with the comment nowhere, and a run that treated either as "posted"
 * leaves the thread promising an ending it does not have. `claim-turn.ts` has always
 * done the other thing — post, read the listing back, and throw when the read does not
 * show the claim — and this is that shape, once, for the writers of an ending.
 *
 * ## What "read back" means here
 *
 * The comment is fetched again by id and compared with what was sent. Not with a
 * summary of it: the whole body, because the body is the thing the next reader parses
 * (its `atomaton:ended` tag is how every later decision learns whose turn this node is
 * on), and a body that differs even in one tag line is a thread that says something
 * else. Trailing whitespace is trimmed on both sides — GitHub is entitled to normalise
 * the end of a document, and a comment that differs only there says the same thing.
 *
 * The comparison is deliberately NOT retried. A comment that exists and holds a body
 * other than the one just sent holds it for good, so a second read would return the
 * same answer; only a read that FAILED is retried, because GitHub does not guarantee
 * that a comment it has just accepted is readable yet — the race `claim-turn.ts`
 * polls for.
 *
 * ## Every failure is the caller's, loudly
 *
 * There is no return value that means "probably fine". A caller that cannot write its
 * comment throws, and the step goes red: the thread is then empty where the machinery
 * promised something, and red is the only signal left that says so.
 */
import { commentOnWithIdDetailed, readCommentBody } from "../../../adapters/github/comments.ts";

/**
 * Delays between reads while waiting for GitHub to show the comment it just accepted.
 *
 * The same shape as `claim-turn.ts`'s, shorter: this reads one comment by id rather
 * than a paginated listing, so the window it is riding out is the narrower one. Two
 * retries, because a third buys nothing a re-run would not.
 */
const READ_BACK_DELAYS_MS = [1_000, 2_000];

export interface PostedComment {
  /** The new comment's id, as GitHub handed it back. */
  readonly id: string;
  /** Its body as GitHub holds it now — the answer this function judged. */
  readonly body: string;
}

export interface PostCommentArgs {
  /** `owner/name`. Required: there is no path to read the comment back on without it. */
  repo: string;
  number: number | string;
  body: string;
  /**
   * What is being written, as the failure sentence names it: "the result comment on
   * #42", "the limit notice on #42". It completes "could not post …".
   */
  what: string;
}

/**
 * Post one comment, read it back, and return it only once the thread holds it whole.
 *
 * Throws — never returns a half-success — when the post fails, when GitHub answers no
 * id (nothing to read), when the read never succeeds, and when the body that comes
 * back is not the body that went out. `what` is in every one of those sentences, so a
 * red step names the write that was lost rather than the function that lost it.
 */
export async function postCommentVerified(args: PostCommentArgs): Promise<PostedComment> {
  const repo = args.repo.trim();
  if (repo === "") {
    throw new Error(`could not post ${args.what}: no repository to post to`);
  }

  const posted = commentOnWithIdDetailed(repo, args.number, args.body);
  if (!posted.ok) {
    throw new Error(`could not post ${args.what}: ${posted.stderr || posted.stdout}`);
  }
  if (posted.id === null) {
    throw new Error(
      `could not post ${args.what}: the comments API answered no id, so there is nothing to read back`,
    );
  }

  const wrote = args.body.trimEnd();
  let lastRead = "the read answered nothing";
  for (let attempt = 0; attempt <= READ_BACK_DELAYS_MS.length; attempt += 1) {
    const read = readCommentBody(repo, posted.id);
    if (read.code === 0) {
      if (read.stdout.trimEnd() === wrote) return { id: posted.id, body: read.stdout };
      // The comment exists and holds a different body, so this is the answer and not
      // a race: re-reading it would return what this read did.
      throw new Error(
        `${args.what} did not read back as written: comment ${posted.id} was accepted ` +
          `with a different body (${describeMismatch(wrote, read.stdout)})`,
      );
    }
    lastRead = read.stderr || read.stdout || `exit ${read.code}`;
    const delay = READ_BACK_DELAYS_MS[attempt];
    if (delay === undefined) break;
    await Bun.sleep(delay);
  }
  throw new Error(`${args.what} never read back on #${args.number} (comment ${posted.id}): ${lastRead}`);
}

/**
 * Where two bodies first disagree, for the failure's own sentence.
 *
 * The body is a page; quoting it whole into an error tells the reader to compare two
 * pages in a log. A line number and the first line they differ on is enough to tell a
 * truncated write from a body GitHub rewrote.
 */
function describeMismatch(wrote: string, read: string): string {
  const want = wrote.split("\n");
  const got = read.split("\n");
  for (let line = 0; line < Math.max(want.length, got.length); line += 1) {
    if (want[line] === got[line]) continue;
    const show = (text: string | undefined) =>
      text === undefined ? "(nothing)" : JSON.stringify(text.length > 80 ? `${text.slice(0, 77)}...` : text);
    return `line ${line + 1}: wrote ${show(want[line])}, read ${show(got[line])}`;
  }
  return "the same lines, differing only in trailing whitespace";
}
