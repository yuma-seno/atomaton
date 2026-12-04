/**
 * removed-comment.ts — taking a person's command off the thread, and the notice that
 * says why.
 *
 * ## Why the preserved block lives here
 *
 * The words of a removed comment are preserved by two notices — the in-progress
 * guard's and the stop receipt's — and the block they share lived in an entrypoint's
 * `lib/`, which is the wrong side of the dependency rule for the third caller. A
 * refused dispatch lives in `adapters/actions/dispatch.ts`, and adapters may not
 * reach entrypoints (see `tests/contract/layering.test.ts`). So the block moved here,
 * where the removal that needs it lives, and the guard and the stop receipt import it
 * from here as well: one definition of "preserved", which is what it was for.
 *
 * ## The take-down
 *
 * A person's command the machinery has definitively resolved never to act on comes
 * down, and its author is told why (#822). The decision that it will never be acted
 * on is `askStanding`'s (`domain/work/thread.ts`), or the caller's where the caller
 * knows something the thread does not — a validation that concluded without
 * dispatching, a target that is closed. This module is everything else: the two I/O
 * checks that make deleting safe, the delete, and the notice.
 *
 * The I/O checks are not the caller's, because a caller that forgets one deletes the
 * wrong thing:
 *
 *   - the author must be a PERSON. Machinery comments are markers, claims and
 *     endings, and removing one would take the thread's own record of what happened.
 *   - the body must carry at least one command line the machinery would read
 *     (`commandsIn(proseOnly(body))`), so an ordinary remark that happens to be old
 *     is never mistaken for a request.
 *
 * Both are read fresh, immediately before the DELETE, because the thread has moved
 * since the caller looked at it. So is the thread itself: a claim or an answer for
 * this ask appearing in between silences the removal entirely.
 *
 * A comment that is already gone, and a read that fails, are quiet no-ops: the
 * caller's answer is already "nothing runs for this", and the take-down repeating
 * itself — three sites can reach one ask — must not post two notices.
 *
 * ## The closing record
 *
 * The claim that supersedes an older command is the one caller whose reason IS the
 * thread's own future (#827): it passes `supersededBy`, and the notice then carries
 * `atomaton:supersede=<ask> by=<ask> run=<run>` — the ask that came down, and the
 * claim that replaced it. That is what turns "superseded" from a read-time
 * re-derivation into a record: `askStanding` reads it back as `superseded`, and the
 * other take-down sites read it too instead of arriving at the same dead ask again.
 * It is written only when the DELETE landed, by `takenDownNotice` below, because a
 * record of closing an ask whose comment is still on the page would be a closing that
 * did not happen.
 *
 * ## Why the notice carries the quoted text
 *
 * Same as the guard's: somebody's command is deleted, and what they wrote is what
 * they will want back. It rides inside `<details>`, tagged `atomaton:quotes=<id>`, so
 * every reader of the thread takes it for a quotation rather than as the machinery
 * speaking — without that tag the quoted `/reviewer` inside the notice is read back
 * as a live request, which is the whole defect this exists to remove, wearing a
 * message that claims to fix it.
 */
import { gh, ghRead } from "./gh.ts";
import { commentOn } from "./comments.ts";
import { actorOfUserType } from "./actor.ts";
import { HOLD_TAG, LLM_CONTEXT_TAG, QUOTES_TAG, proseOnly, SUPERSEDE_TAG } from "./tags.ts";
import { listComments, readers, readAskState, type Comment } from "./thread.ts";
import { askStanding, type AskStanding } from "../../domain/work/thread.ts";
import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
import { mentionPrefix } from "../../domain/work/mention.ts";

/**
 * Ceiling on the preserved text, so the notice stays well under GitHub's 65,536-character
 * limit on a comment body even when the removed comment did not.
 */
export const MAX_PRESERVED_CHARS = 30_000;

/**
 * A code fence one run longer than the longest run of backticks in `text`.
 *
 * The fence is what keeps the quoted text verbatim. A comment that itself contains a
 * fence -- somebody's own code block, exactly the thing worth preserving -- closes an
 * ordinary triple fence early, and everything after it leaves the block and is read as
 * this notice's speech. One longer than the longest run in the text closes last. The
 * floor is three: the ordinary fence, for a body carrying none.
 */
export function fenceFor(text: string): string {
  let longest = 0;
  for (const run of text.match(/`+/g) ?? []) longest = Math.max(longest, run.length);
  return "`".repeat(Math.max(3, longest + 1));
}

/**
 * The `<details>` block that keeps a removed comment's text, wrapped in a fence that
 * closes last.
 *
 * Returned as lines for the caller to append to its own notice, which is where the
 * `llm-context=exclude` and `quotes` tags go: this block is the quotation, not the
 * notice. The comment's id is not taken here -- the caller writes the tag, because it
 * is the one that knows whether the comment was actually deleted.
 */
export function preservedCommentBlock(original: string): string[] {
  const truncated = original.length > MAX_PRESERVED_CHARS;
  const kept = truncated ? original.slice(0, MAX_PRESERVED_CHARS) : original;
  const fence = fenceFor(kept);
  return [
    "<details><summary>Your comment, as you wrote it</summary>",
    "",
    fence,
    kept,
    fence,
    ...(truncated ? ["", `The comment was longer than ${MAX_PRESERVED_CHARS.toLocaleString("en-US")} characters; the rest is not preserved here.`] : []),
    "",
    "</details>",
  ];
}

/**
 * The sentence a person reads for each of the two dead standings the thread itself
 * decided.
 *
 * A caller that knows why from something outside the thread passes its own instead —
 * a verdict's summary, a closed target — and then this is not consulted.
 */
function standingReason(standing: "newer-ask" | "moved-past"): string {
  return standing === "newer-ask"
    ? "A newer command on this issue/PR is the one the machinery took up, so this one was never going to be acted on."
    : "The machinery had already moved past this command by the time it could have been acted on, so it was never run.";
}

/**
 * The notice that replaces a command the machinery will never run.
 *
 * Tags first (audience, then the quotation's id), then the two sentences a person
 * needs: what happened to their comment and why, and that commenting again is the way
 * to still get the run. The quoted text follows inside `<details>`, and only when the
 * comment really was deleted and read back — a notice quoting a comment still on the
 * page would show it twice, and one presenting a quotation when the text could not be
 * read would claim a preservation that did not happen.
 *
 * `reason` is a sentence, not a clause: the callers that supply one own a sentence
 * already (`ValidationOutcome.summary`, the closed-target rule), and slicing one into
 * a subordinate clause is how a notice starts reading like a machine.
 *
 * `supersededBy` is the claim that took the turn from this ask. It rides on the notice
 * only when the DELETE landed, for the reason the whole record exists: the tag says an
 * ask was closed, and an ask whose command is still on the page was not.
 */
function takenDownNotice(opts: {
  mention: string;
  /** The command as the parser named it (`/reviewer`, `!stop`). */
  command: string;
  reason: string;
  /** Whether the DELETE landed. Failed, the notice says so — the comment is still there. */
  deleted: boolean;
  /** The body as it was read before the DELETE; quoted only when the delete landed. */
  original: string;
  commentId: number;
  /** The claim that replaced this ask, when the removal IS that replacement (#827). */
  supersededBy?: { ask: number; run: number };
}): string {
  const what = opts.deleted
    ? `Your \`${opts.command}\` command will never be run, so the comment carrying it was removed.`
    : `Your \`${opts.command}\` command will never be run, and the comment carrying it could not be removed.`;
  const record =
    opts.deleted && opts.supersededBy !== undefined
      ? SUPERSEDE_TAG.write({ supersede: opts.commentId, by: opts.supersededBy.ask, run: opts.supersededBy.run })
      : undefined;
  const lines = [
    LLM_CONTEXT_TAG.write("exclude"),
    ...(opts.deleted ? [QUOTES_TAG.write(opts.commentId)] : []),
    ...(record === undefined ? [] : [record]),
    `${opts.mention}${what}`,
    opts.reason,
    "",
    "Comment again if you still want that run.",
  ];
  if (opts.deleted && opts.original !== "") lines.push("", ...preservedCommentBlock(opts.original));
  return lines.join("\n");
}

/** What a take-down did, for the caller's log line. */
export type TakeDownOutcome =
  /** Deleted, and the author told why. */
  | "removed"
  /** Not a person's command, or one the thread still leaves a run for. Nothing touched. */
  | "kept"
  /** The comment is not there (any more), or could not be read. Nothing to do. */
  | "gone"
  /** The DELETE was refused. The author was told their command will not be acted on. */
  | "failed";

/** The comment as the take-down reads it: the text, and whose it is. */
interface CommentRead {
  body: string;
  login: string;
  type: string;
}

/**
 * Take a person's command off the node, unless the thread or its author says not to.
 *
 * The callers are the moments the machinery establishes that no run will ever claim
 * the ask: a validation that concluded without dispatching, a dispatch refused because
 * the ask is dead, a target that is closed, and a claim proving an older command was
 * left behind. Each passes the ask it resolved; `reason` is the caller's own sentence
 * when the reason is something the thread does not carry, and omitted where the
 * thread's `askStanding` is the whole answer.
 *
 * `repo` may be absent — the runner's own hand-off dispatch does not name one — and
 * then the reads go through `{owner}/{repo}`, which `gh api` fills in from the
 * checkout, and the notice is posted without `--repo`, the same way
 * `dispatch.ts`'s own notices are.
 *
 * `supersededBy` is the claim-turn sweep's alone: the claim it just wrote is what
 * replaced this ask, and the notice records that (see "The closing record"). Every
 * other caller's reason is not a replacement — a closed target, a verdict that
 * dispatched nobody — and passes nothing, so those notices carry no record.
 */
export function takeDownPersonCommand(opts: {
  repo?: string;
  number: number | string;
  /** The ask comment id: the comment itself, which is what comes down. */
  askId: number;
  /** Why nothing will run for it, in the caller's words. Omitted, the thread's standing decides. */
  reason?: string;
  /** The claim that replaced this ask, when a claim is what closed it (#827). */
  supersededBy?: { ask: number; run: number };
  log?: (message: string) => void;
}): TakeDownOutcome {
  const log = opts.log ?? ((message: string) => console.error(message));
  const repo = (opts.repo ?? "").trim();
  const apiPath = `repos/${repo || "{owner}/{repo}"}`;

  // Read BEFORE the delete: after it, the text is gone, and the author is whose the
  // comment is. A 404 is the ordinary case when two of this module's callers reach one
  // ask, so it is the quiet arm — not an error.
  const read = ghRead("api", `${apiPath}/issues/comments/${opts.askId}`, "--jq", "{body: .body, login: .user.login, type: .user.type}");
  if (read.code !== 0) {
    log(`comment #${opts.askId} on #${opts.number} could not be read (${read.stderr || `gh exited ${read.code}`}); nothing removed`);
    return "gone";
  }
  let comment: CommentRead;
  try {
    comment = JSON.parse(read.stdout) as CommentRead;
  } catch {
    log(`comment #${opts.askId} on #${opts.number} did not read back as JSON; nothing removed`);
    return "gone";
  }
  if (actorOfUserType(comment.type) !== "person") {
    log(`comment #${opts.askId} on #${opts.number} is the machinery's own; nothing removed`);
    return "kept";
  }
  const original = comment.body ?? "";
  const commands = commandsIn(proseOnly(original)).map(commandLabel);
  if (commands.length === 0) {
    log(`comment #${opts.askId} on #${opts.number} carries no command the machinery would read; nothing removed`);
    return "kept";
  }

  // The thread as it stands NOW. The callers decided on a read that is already seconds
  // old, and a run claiming this ask in between is exactly the race that must win:
  // deleting a claimed request would take the thread's record of work that started.
  let standing: AskStanding;
  try {
    standing = askStanding(readAskState(repo || "{owner}/{repo}", opts.number).comments, readers, opts.askId);
  } catch (e) {
    log(`the thread on #${opts.number} could not be read, so comment #${opts.askId} was kept: ${e}`);
    return "kept";
  }
  if (standing === "claimed" || standing === "answered" || standing === "superseded") {
    log(`comment #${opts.askId} on #${opts.number} has been ${standing}; nothing removed`);
    return "kept";
  }
  // The two derived dead standings are the ones the thread itself decided; a live
  // newest request is only dead when the caller says why, and that sentence is the
  // reason. (`superseded` returned above: a notice already records the closing, and a
  // second one would say the same thing twice.)
  const reason = opts.reason ?? (standing === "newest" ? undefined : standingReason(standing));
  if (reason === undefined) {
    log(`comment #${opts.askId} on #${opts.number} is still the newest request; nothing removed`);
    return "kept";
  }

  const deleted = gh("api", "--method", "DELETE", `${apiPath}/issues/comments/${opts.askId}`).code === 0;
  const notice = takenDownNotice({
    mention: mentionPrefix(comment.login),
    command: commands[0]!,
    reason,
    deleted,
    original,
    commentId: opts.askId,
    supersededBy: opts.supersededBy,
  });
  if (repo !== "") {
    if (!commentOn(repo, opts.number, notice)) log(`could not post the take-down notice on #${opts.number}`);
  } else if (gh("issue", "comment", String(opts.number), "--body", notice).code !== 0) {
    log(`could not post the take-down notice on #${opts.number}`);
  }
  log(
    `comment #${opts.askId} on #${opts.number} (${commands[0]}) ${deleted ? "was removed" : "could not be removed"}; ` +
      `its author was told why no run will start from it`,
  );
  return deleted ? "removed" : "failed";
}

/**
 * Take back the machinery's own hold markers that no run will ever take up (#965).
 *
 * A hold marker (`HOLD_TAG`) says the machinery has asked for a run on this node — a
 * validation is running, and its verdict decides what happens next. The turn is the
 * machinery's while it stands, so the guard removes a person's comment there with a
 * notice saying to wait. That is right while a verdict is coming and wrong the moment
 * none is: the newest event would stay `asked` forever, and every comment a person wrote
 * on the pull request would be removed for a run nobody started.
 *
 * The caller knows the case it is in — `validate-pull-request.ts` calls this where its
 * verdict dispatches nobody — so the judgement is not repeated here. What is here is the
 * part a caller must not have to remember: a marker a run has CLAIMED is kept. The push
 * comment `commit_and_push` writes is both the hold and the ask the re-validated run
 * takes up, and deleting it would erase the record of work that started.
 *
 * The machinery's own comments only, read from the same listing every reader uses. A
 * read that fails removes nothing: a failed read is not "no hold is live".
 *
 * Returns how many were removed.
 */
export function takeDownUnclaimedHoldMarkers(opts: {
  repo: string;
  number: number | string;
  log?: (message: string) => void;
}): number {
  const log = opts.log ?? ((message: string) => console.error(message));
  let comments: Comment[];
  try {
    comments = listComments(opts.repo, opts.number);
  } catch (e) {
    log(`the thread on #${opts.number} could not be read, so no hold marker was taken down: ${e}`);
    return 0;
  }
  // Every ask a run has taken up. A hold marker named here is the record of a run that
  // started, not a wait nobody is coming for.
  //
  // Read through `readers.claim`, the one definition of what a claim is (#972): a
  // `took` marker quoted in an agent's report is not one. And a person's comment names
  // no claim either — every writer of one is the machinery — which `entryOf` already
  // applies to the shaping and this read has to apply for itself, because it walks the
  // raw listing.
  const claimed = new Set<number>();
  for (const comment of comments) {
    if (actorOfUserType(comment.user?.type) === "person") continue;
    const took = readers.claim(comment.body ?? "");
    if (took !== undefined) claimed.add(took.ask);
  }
  let removed = 0;
  for (const comment of comments) {
    if (actorOfUserType(comment.user?.type) === "person") continue;
    if (!HOLD_TAG.hasProse(comment.body ?? "")) continue;
    if (claimed.has(comment.id)) continue;
    if (gh("api", "--method", "DELETE", `repos/${opts.repo}/issues/comments/${comment.id}`).code !== 0) {
      log(`hold marker #${comment.id} on #${opts.number} could not be removed`);
      continue;
    }
    removed += 1;
  }
  if (removed > 0) log(`took down ${removed} hold marker(s) on #${opts.number}: no verdict is coming to take them up`);
  return removed;
}
