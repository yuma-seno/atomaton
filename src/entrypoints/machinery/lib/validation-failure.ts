/**
 * validation-failure.ts — a validation that failed says why on the pull
 * request and hands the turn to a person (#2195). Without this the hold, a parked turn or a
 * person's command stays the machinery's with nothing running, and the guard takes down the
 * comment that would start it again.
 */
import { commentFromView } from "../../../adapters/github/comments.ts";
import { resolveNotify } from "../../../adapters/github/notify.ts";
import { restandSnapshot, type NodeRead, restandWear } from "../../../adapters/github/node-snapshot.ts";
import { readPullRequest } from "../../../adapters/github/pull-request.ts";
import { STOP_TAG, VALIDATION_REFUSED_TAG, withLLMContext } from "../../../adapters/github/tags.ts";
import { readers, threadOrUnreadable } from "../../../adapters/github/thread.ts";
import { turnHeader } from "../../../adapters/github/turn-comment.ts";
import { validationRefusalLines } from "../../../adapters/github/validation-refusal.ts";
import { mentionPrefix } from "../../../domain/work/mention.ts";
import { standNode } from "../../../domain/work/node-standing.ts";
import { newestEventEntry } from "../../../domain/work/thread.ts";
import { readThreadStanding, type ReadableStanding } from "../../../domain/work/thread-standing.ts";
import { projectTurnLabels } from "../../../domain/work/turn-labels.ts";
import { applyTurnLabels } from "./turn-labels.ts";

export interface ValidationFailure {
  repo: string;
  number: string;
  /** The comment this validation was started for, or "" when nothing named one. */
  ask: string;
  why: string;
  /** What `gh` or the exception said, quoted on the pull request. */
  cause: string;
}

/**
 * Whether the newest word on the thread is this report handing `head` to a person. The
 * patrol asks before it restarts a validation, so the turn is not taken straight back.
 */
export function handedBackOnFailure(standing: ReadableStanding, head: string): boolean {
  const newest = newestEventEntry(standing.comments, readers);
  return head !== "" && newest !== undefined && VALIDATION_REFUSED_TAG.readProse(newest.body) === head;
}

/** Whether the report landed on the pull request. */
export function reportValidationFailure(failure: ValidationFailure): boolean {
  const { repo, number, ask, why, cause } = failure;
  const view = restandSnapshot(repo, Number(number));
  const { read } = view;
  // Asked of REST when the one GraphQL read failed: a refusal that names no head releases no
  // hold, and the patrol would start the same validation again.
  const head = read.read ? read.found.head : readHead(repo, number);
  const standing = standNode(read, Date.now());
  // Waiting on CI is not the machinery's to keep here: this run was the CI being waited on.
  // An unreadable node, a closed pull request and a machine turn each leave it, and the
  // reason is still written.
  const handsBack =
    read.read &&
    read.found.open &&
    standing.kind === "settled" &&
    !(standing.turn.holder === "machine" && standing.turn.on !== "checks");
  // A parked turn keeps its claim open until something answers that very ask.
  const answers = (read.read ? openAsk(repo, number, read.found.thread) : undefined) ?? (Number(ask) || undefined);
  const run = process.env.GITHUB_RUN_ID ?? "";

  const lines = [
    ...validationRefusalLines(
      head,
      // Says nothing about a verdict: some failures come after one.
      `Atomaton: the validation of this pull request failed: ${why}.` +
        (run === "" ? "" : ` [The run](https://github.com/${repo}/actions/runs/${run}) has the log.`),
      cause,
    ),
    "",
    handsBack
      ? `${mentionPrefix(notifyOrNobody(repo, number))}Nothing is running now and the turn is yours. Comment \`/reviewer\` to have it validated again.`
      : "The turn is left where it is.",
  ];
  // `turnHeader` carries the context tag itself.
  const body = handsBack
    ? [...turnHeader({ ended: "done", audience: "person", ...(answers ? { answers } : {}) }), ...lines].join("\n")
    : withLLMContext("exclude", lines.join("\n"));
  const posted = commentFromView(view, body);
  if (!posted.ok) {
    // The hold stays, and the patrol starts the validation again from it.
    console.log(`::error::the failed validation could not be reported on #${number}: ${posted.stderr || posted.stdout}`);
    return false;
  }
  // No hand-off check (#632): it would start a validation for the check this run never
  // wrote, which fails the same way and starts the next.
  if (handsBack) applyTurnLabels(projectTurnLabels(undefined, "giving-back").phase, restandWear(repo, number), { handoffCheck: false });
  return true;
}

/** The ask of the claim still open on this thread, read from the comments already in hand. */
function openAsk(repo: string, number: string, comments: NodeRead["thread"]): number | undefined {
  const standing = readThreadStanding({
    readers,
    thread: () => threadOrUnreadable(repo, number, () => comments),
    stopRequested: (body) => STOP_TAG.hasProse(body),
  });
  return standing.readable ? standing.openClaim?.ask : undefined;
}

function readHead(repo: string, number: string): string {
  const read = readPullRequest<{ headRefOid?: string }>(repo, Number(number), ["headRefOid"]);
  return read.known ? (read.value.headRefOid ?? "") : "";
}

function notifyOrNobody(repo: string, number: string): string {
  try {
    return resolveNotify(repo, Number(number));
  } catch (error) {
    console.log(`::warning::could not resolve who to notify: ${(error as Error).message}`);
    return "";
  }
}
