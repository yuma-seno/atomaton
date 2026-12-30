/**
 * follow-up-issue.ts — the one issue an update's overwritten paths live on.
 *
 * `domain/machinery/update-follow-up.ts` says what the issue contains; this module
 * asks GitHub whether it already exists and, if it does not, opens it. The two halves
 * are apart because only one of them needs a network, and the body — the part with a
 * requirement in it — is the part a test can hold without one.
 *
 * ## One issue, and the direction the search must not fail in
 *
 * A validation runs every time the update branch moves, and each green first stage
 * asks the same question about the same branch and tag. Opening an issue without
 * looking first would leave one per push. So the search comes first, and a search that
 * could not be performed opens nothing: the failure that compounds is a duplicate, and
 * the failure that does not is an issue this run did not write and the next validation
 * will. `notice-issue.ts` argues the same choice for the release notice.
 *
 * The marker is checked in the body rather than searched for, and the search is the
 * title's own words, for that file's reason: title words are certainly indexed and a
 * hidden HTML comment is not. Both directions stay safe — an issue whose title happens
 * to match and which no update wrote is not counted, and one this update wrote is
 * found however it was retitled, because the marker goes with the body.
 *
 * ## A closed issue is not the answer
 *
 * The search asks for every state and the answer is filtered to open. A follow-up
 * somebody closed without restoring the paths is a decision about that branch as it
 * stood; a branch whose update is re-run needs the paths named again, and reopening
 * somebody's closed issue is not this machinery's to do.
 */
import { gh, ghRead } from "../../../adapters/github/gh.ts";
import { closeIssue } from "../../../adapters/github/ops/issue.ts";

function log(message: string): void {
  console.error(`[follow-up-issue] ${message}`);
}

/**
 * Either the follow-up is settled or it could not be established — two shapes, so a
 * caller cannot read "nothing to restore" out of a read or a write that failed.
 */
export type FollowUpOutcome =
  /** `number` is the issue carrying the list, and 0 when there was nothing to restore. */
  | { readonly done: true; readonly number: number; readonly opened: boolean }
  | { readonly done: false; readonly why: string };

export interface FollowUpIssueRequest {
  readonly repo: string;
  /** The issue's title, from `followUpTitle`. */
  readonly title: string;
  /** The issue search, from `followUpTitleQuery`. */
  readonly query: string;
  /** The body's first line: what makes this update's issue findable, from `followUpMarker`. */
  readonly marker: string;
  /** The whole body, from `followUpBody`. */
  readonly body: string;
}

/**
 * The issue's number from the URL `gh issue create` prints.
 *
 * 0 when the last segment is not a number, which leaves the caller with an issue that
 * exists and no number to say so — logged, never fatal: the work is there either way,
 * and a number is what a comment would name.
 */
function numberOf(url: string): number {
  const match = /\/issues\/(\d+)\s*$/.exec(url.trim());
  return match?.[1] === undefined ? 0 : Number(match[1]);
}

/** Whether an issue the search answered is this update's follow-up, and still open. */
function isThisFollowUp(entry: unknown, marker: string): boolean {
  const issue = entry as { body?: unknown; state?: unknown };
  // `state` absent is left to the server's own filter; present and not open is a
  // closed follow-up, which is not one this run may count.
  return (
    typeof issue.body === "string" &&
    issue.body.includes(marker) &&
    (issue.state === undefined || issue.state === "OPEN")
  );
}

/**
 * Open the follow-up issue for this update, unless one already stands.
 *
 * `opened` is what tells the caller whether anything new happened, and it is the
 * answer the dispatch reads: an issue this run did not open has already been given to
 * whoever the project names, or it is waiting for a person, and starting an agent on
 * it again would be a second run on one piece of work.
 */
export function ensureFollowUpIssue(request: FollowUpIssueRequest): FollowUpOutcome {
  const found = findStanding(request);
  if ("why" in found) return { done: false, why: found.why };
  if (found.number > 0) {
    log(`#${found.number} already carries this update's follow-up; nothing was opened`);
    return { done: true, number: found.number, opened: false };
  }

  const created = gh(
    "issue", "create", "--repo", request.repo,
    "--title", request.title,
    "--body", request.body,
  );
  if (created.code !== 0) {
    const why = created.stderr.trim() || `gh exited ${created.code}`;
    log(`WARN could not open the follow-up issue in ${request.repo}: ${why}`);
    return { done: false, why };
  }
  const number = numberOf(created.stdout);
  // No `--assignee`: an assignee here would be this module naming a person, which it has
  // no way to know.
  log(`opened${number > 0 ? ` #${number}` : ""}: ${created.stdout.trim()}`);
  return { done: true, number, opened: true };
}

/**
 * Close the open follow-up this branch's marker names, because the paths it lists were
 * never overwritten.
 *
 * Only an issue that is still open and carries the marker is touched, so a person's own
 * closed issue stays as they left it. Returns the closed number, or 0 when nothing was
 * closed; a failure is logged, since the issue staying open is the state it was in.
 */
export function closeStandingFollowUp(request: Pick<FollowUpIssueRequest, "repo" | "query" | "marker">, comment: string): number {
  const found = findStanding(request);
  if ("why" in found || found.number === 0) return 0;
  const closed = closeIssue(request.repo, found.number, { comment });
  if (closed.code !== 0) {
    log(`WARN could not close #${found.number} in ${request.repo}: ${closed.stderr.trim() || `gh exited ${closed.code}`}`);
    return 0;
  }
  log(`closed #${found.number}: ${comment}`);
  return found.number;
}

/** The open issue carrying `marker` (0 when none), or why the search could not be made. */
function findStanding(request: Pick<FollowUpIssueRequest, "repo" | "query" | "marker">): { number: number } | { why: string } {
  const listed = ghRead(
    "issue", "list", "--repo", request.repo, "--state", "all",
    "--search", request.query,
    "--json", "number,body,state",
  );
  if (listed.code !== 0) {
    const why = listed.stderr.trim() || `gh exited ${listed.code}`;
    log(`WARN could not look for an existing follow-up in ${request.repo}: ${why}`);
    return { why };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(listed.stdout || "[]");
  } catch {
    log(`WARN the follow-up search in ${request.repo} did not answer with JSON`);
    return { why: "the issue search did not answer with JSON" };
  }
  if (!Array.isArray(parsed)) {
    log(`WARN the follow-up search in ${request.repo} did not answer with a list`);
    return { why: "the issue search did not answer with a list" };
  }
  const standing = parsed.find((entry) => isThisFollowUp(entry, request.marker)) as { number?: unknown } | undefined;
  const standingNumber = Number(standing?.number ?? 0);
  return { number: Number.isInteger(standingNumber) && standingNumber > 0 ? standingNumber : 0 };
}
