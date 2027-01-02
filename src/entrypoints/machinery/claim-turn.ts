#!/usr/bin/env bun
/**
 * claim-turn.ts — claim the turn: which run took up which ask (#285).
 *
 * The runner records the turn at start — either by appending a claim line to the
 * ask comment when the ask is the machinery's own dispatch marker, or by writing
 * one comment when it is somebody else's:
 *
 *     <!-- atomaton:llm-context=exclude -->
 *     <!-- atomaton:took=<ask comment id> run=<run id> -->
 *     Atomaton: claimed this turn.
 *
 * That comment (or that line) is the turn's identity from the taking side. The run watch
 * compares it against the endings by run id ("did THIS run take a turn", "did THIS
 * run report"), and `standNode` reads it, while the run lives, as the ball being with an agent.
 * What the claim replaces is estimation: a marker or a command inside a run's
 * lifetime used to be attributed by timestamp, and two runs close together were
 * attributed to the wrong one — #281's both halves.
 *
 * ## The race, and why it cannot happen here
 *
 * Two runs reaching for one ask is a dispatch-level failure (the ordering check or
 * the ask check should have stopped the second dispatch), so this is defence in
 * depth — but it is depth that cannot itself race, because the runner runs under
 * `atomaton-<type>-<number>` concurrency with `cancel-in-progress: false`: two runs
 * on one node are serialised, so the second claims only after the first has
 * finished. The check still runs, because queues are exactly when identity
 * mistakes are made: post the claim, wait until the listing shows it (GitHub does
 * not guarantee read-after-write — the same instrument `postDispatchMarker` runs),
 * then read the thread again and look for ANOTHER claim on the same ask with a
 * smaller comment id. Found one, this run backs off: it removes its own claim and
 * writes `claimed=false`, and the workflow steps that would take the turn are
 * gated off it. The other run — its claim is older — holds the turn, and a backed
 * off run leaves no ending, because it took no turn the thread names.
 *
 * ## The dead-claim exception (heal-on-read)
 *
 * An older claim blocks only while its RUN can still be working. A claim whose run
 * has finished and never answered is a dead claim — the state a cancelled or
 * vanished run leaves — and backing off to it would wedge the ask: no run claims
 * it, no ending answers it, and the outside sweep that used to release it is gone.
 * So the comparison consults the run (`adapters/github/run-status.ts`): a
 * `completed` run's claim is skipped, a live or unreadable one still blocks — the
 * conservative side is the one that does not release a working run's turn. On the
 * marker the same exception takes the dead line over, because a marker holds one
 * line and a dead one would keep every future dispatch out. The cancelled run's
 * own inside report (`report-cancelled-run.ts`) is what makes this rare: most
 * stopped runs close their claims themselves.
 *
 * The exception is for a claim whose run finished WITHOUT answering. A run that wrote
 * its ending did answer, and that ask is concluded: a second run reaching it — the
 * duplicate a lost dispatch response leaves behind (#1194) — backs off rather than
 * taking the claim over, because the work the first run reported is the work it would
 * otherwise repeat.
 *
 * ## Why a marker is claimed in place
 *
 * A dispatch marker is the machinery's own comment, and its id IS the ask
 * (`dispatch.ts` passes `ask = markerId`). The claim used to be a second comment
 * beside it, which left every dispatch as two comments on the same node — one
 * saying "an agent is starting" and one saying "the agent took it". Appending
 * the took line to the marker says both in one comment, and every reader of the
 * claim (`shapedThread`'s holder, `askSuperseded`'s claimed-ask set, the race
 * check below) reads it off the body exactly as before.
 *
 * The one thing that changes is how two claims on one marker are separated. A
 * separate claim had its own comment id and the smaller id held; a marker has one
 * id for both runs, so the marker can carry only one took line. Two runs on one
 * ask are already prevented by the dispatch-level checks and serialised by the
 * runner's per-node concurrency, so the second finds the marker claimed and backs
 * off there; the pre-check below is what makes that the same answer the id
 * comparison gave.
 *
 * A claim already on the marker is never taken back, whichever run id it names.
 * The separate-claim path backs off by deleting the comment it had just posted and
 * leaving every older claim standing, and that answer carries over unchanged: a
 * line of the same run id is an EARLIER ATTEMPT of this run (a re-run keeps
 * `github.run_id`), and it is the only record that a run took the ask and never
 * reported — the state `reconcile-run-ending.ts` heals. Removing it would delete
 * the claim of a dead attempt on the way in. And a line another run wrote was
 * never this run's to touch: the read-back below shows whose the marker holds, and
 * the answer is to stand down.
 *
 * ## The minted ask (#636)
 *
 * A run started by a new issue's body has no comment to claim — the body is the ask,
 * and the body is not a comment. It used to take no turn the thread could name,
 * write no claim, and stay silent on the watch: the honest shape of "the body is
 * not an ask", until #634 showed what that honesty cost. `standNode` reads
 * the ball from an open claim, so a body-started run was invisible to it for its
 * whole life — a person's comment mid-run arrived on the page and, worse, raced a
 * slash-command dispatch.
 *
 * So a run with no ask mints one. The claim step posts the machinery's dispatch
 * marker for the run's own agent — the same body `dispatchRunner` posts for a
 * machinery-dispatched run, `llm-context=exclude` and all — takes the marker's
 * comment id as its ask, and claims it in place like any other marker. One comment
 * says "an agent is starting on this issue", and the claim's line on it is the
 * naming what took it up. Every ending the run writes answers the marker back
 * (`ATOMATON_ASK_ID` carries the minted id from the runner), and the run watch
 * compares the pair by id exactly as it does for a claimed command.
 *
 * The agent name is required on this path. A marker read as an ask names the agent
 * the thread should route to (`parseCommentCommand` reads it off the dispatch tag),
 * so minting one without a name would put an unroutable ask on the thread; the run
 * exits non-zero instead.
 *
 * ## The exit code
 *
 * A claim GitHub refused is a machinery failure and exits non-zero: the run would
 * otherwise work without its identity on the thread, which is the state every
 * later comparison misreads. A backed-off claim is `0` — the back-off is the
 * correct outcome, not a fault — and the job goes green having done nothing,
 * which is what losing a race looks like.
 *
 * Usage:
 *   claim-turn.ts --number N --ask ID --run-id ID [--agent NAME] [--type issue|pr] [--repo R]
 * Writes `claimed=true|false` and `ask=<id>` to $GITHUB_OUTPUT.
 */
import { parseArgs } from "node:util";
import { ghRead, mustSucceed } from "../../adapters/github/gh.ts";
import { commentOn, commentOnWithIdDetailed, updateCommentDetailed, deleteComment, readCommentOnce } from "../../adapters/github/ops/comment.ts";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { DISPATCHES_TAG, DISPATCH_TAG, ENDED_TAG, PERSON_ASKED_TAG, TOOK_TAG, proseOnly, withLLMContext } from "../../adapters/github/tags.ts";
import { listComments, readers } from "../../adapters/github/thread.ts";
import { readPullRequest } from "../../adapters/github/pull-request.ts";
import { claimLivenessOn } from "../../adapters/github/node-lock.ts";
import { commandsIn } from "../../domain/work/comment-command.ts";
import { restandStartChain } from "../../adapters/github/start-chain.ts";
import { startBlocker } from "../../domain/work/start-blocker.ts";
import { dispatchBusyNotice } from "../../domain/work/closed-target.ts";
import { busyDescendants } from "../../adapters/github/busy-descendants.ts";
import { mostRecentAgentOn } from "../../adapters/github/agent-on-issue.ts";
import { closeAsk } from "../../adapters/github/removed-comment.ts";
import { commentFromViewWithId, deleteCommentFromView, updateCommentFromView } from "../../adapters/github/ops/comment.ts";
import type { Fresh, NodeRef } from "../../adapters/github/fresh.ts";
import { restandThread } from "../../adapters/github/node-snapshot.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { pauseAsync } from "../../adapters/runner/pause.ts";
import { freezeMarkOn, freezeOn, freezeStopBody } from "../../adapters/github/freeze-gate.ts";

export interface ClaimTurnArgs {
  number: string | number;
  /** The ask comment id this run takes up; empty when the run mints its own (see below). */
  ask?: string;
  "run-id"?: string;
  repo?: string;
  /**
   * The agent this run is, named on the marker an ask-less run mints for itself.
   *
   * Required once `--ask` is absent: the mint is a dispatch marker, and a marker
   * that names no agent would be an ask no reader could route (`parseCommentCommand`
   * reads the agent off the tag). The runner always has one; a call without it is a
   * broken dispatcher, which exits non-zero rather than claiming identity-less.
   */
  agent?: string;
  /** The node's kind, `"issue"` or `"pr"` — the marker's visible line says which. */
  type?: string;
}

export const ref = defineScript<ClaimTurnArgs>(import.meta.url);

/** Delays between reads while waiting for the listing to show the claim. */
const READ_DELAYS_MS = [1_000, 2_000, 4_000];

/**
 * Whether the run behind a claim has finished and can no longer write its ending.
 *
 * The heal-on-read lookup `raceOutcome` and the marker takeover ask. A run that
 * cannot be read is NOT finished — releasing a live run's claim is the harm the
 * conservative answer avoids, the same rule `domain/work/stale-lock.ts` states —
 * so an unreadable read lands on "the claim may be live" and blocks.
 */
function runFinishedOn(repo: string, run: number): boolean {
  const read = claimLivenessOn(repo, run).claim;
  return read !== undefined && read.read && read.finished;
}

/**
 * When a person opened this node, in epoch milliseconds — the request an ask-less run
 * answers. `undefined` when the machinery opened it, or it cannot be read.
 */
function openedByPersonAt(repo: string, number: number): number | undefined {
  const { code, stdout } = ghRead("api", `repos/${repo}/issues/${number}`, "--jq", '.user.type + " " + .created_at');
  const [type, createdAt] = stdout.trim().split(" ");
  const at = code === 0 && actorOfUserType(type) === "person" ? Date.parse(createdAt ?? "") : Number.NaN;
  return Number.isNaN(at) ? undefined : at;
}

/**
 * Whether a run has already answered the ask — its own ending on the thread (#1194).
 *
 * The ending (`ENDED_TAG`) names the ask it answers and the run that wrote it, so the
 * pair is the record that this ask was taken up and concluded. It is read from the
 * listing the caller already holds rather than from a second read of the thread, on the
 * path a run takes before it does any work. `answers=0` — a run that answered an issue's
 * body rather than a comment — matches no ask here, which is the honest answer for it.
 */
function answeredOn(comments: readonly { body: string }[], ask: number, run: number): boolean {
  return comments.some((comment) => {
    const ended = ENDED_TAG.readProse(comment.body);
    return ended !== undefined && ended.answers === ask && ended.run === run;
  });
}

/**
 * Every comment on the node, oldest first, as the claim reads them.
 *
 * The read is the shared `listComments`; the projection to ids, bodies and
 * authorship is this caller's, and a failed read THROWS here: the claim is the
 * turn's identity, and a run that could not see the older claims must not decide
 * it holds the turn.
 */
function readComments(repo: string, number: number) {
  const view = restandThread(repo, number);
  return {
    ...view,
    comments: view.comments.map((comment) => ({
      id: comment.id,
      body: comment.body ?? "",
      human: actorOfUserType(comment.user?.type) === "person",
      createdAt: comment.created_at ?? "",
      updatedAt: comment.updated_at ?? "",
    })),
  };
}

/**
 * Close the older commands this claim proves nobody will act on (#822).
 *
 * A claim is the moment the machinery knows which request the turn went to, and every
 * person's command OLDER than the ask just claimed is now behind it — a newer request
 * took the turn, or the thread moved on past it, both `askStanding`'s
 * (`domain/work/thread.ts`), so the same judgement the other closing sites use and not
 * a second one.
 *
 * This is the site that heals the residue nothing else can see. A validation cancelled
 * by `cancel-in-progress` — a second command arriving while the first still waited for
 * CI — writes no verdict and posts nothing, so no other site ever runs for the command
 * it was going to dispatch. The claim of the run that DID start is what proves the
 * older command was left behind.
 *
 * The ask being claimed is never touched (the walk stops at it), and the closing keeps
 * anything claimed or answered itself, which is what stops a command another run is
 * working from being closed under it.
 *
 * The comment STAYS where its author wrote it (#1289), and the notice carries the
 * record instead (#827): `atomaton:supersede=<ask> by=<claimed ask> run=<run>`, with the
 * ask it just claimed and this run's id. `askStanding` reads that back as `superseded`
 * rather than deriving `newer-ask` from the newer command still on the page, so the
 * comment left behind does not read as a request waiting for a turn and the next site to
 * reach the same ask posts nothing.
 *
 * ## The command this run IS the execution of (#1207)
 *
 * The premise here is that the claim proves nobody will take the older command up, and
 * for a command asking for the agent this run IS, the claim proves the opposite: the run
 * starting is what that command asked for. It is skipped — no removal, and none of the
 * "will never be run" notice a removal writes. `dispatch.ts`'s `refuseOutstandingRequest`
 * reaches the same answer one step earlier, for the request the dispatch is about to
 * execute; a command can be stranded by a dispatch that never fired, so the run's own
 * claim has to know it too.
 */
function closeOlderCommands(
  repo: string,
  number: number,
  ask: number,
  run: number,
  /** The agent this run is — the command it is the execution of names this. */
  agent: string,
  comments: readonly { id: number; body: string; human: boolean }[],
  log: (message: string) => void,
): void {
  // The request the claimed marker was dispatched for is the one this run executes.
  const served = requestOfAsk(comments, ask);
  for (const comment of comments) {
    if (comment.id >= ask) break;
    if (comment.id === served) continue;
    // The cheap half of the take-down's own checks, from the listing this run already
    // has: a comment carrying no command is never a candidate. The take-down repeats
    // them on a fresh read, because this listing is already seconds old.
    if (!comment.human || commandsIn(proseOnly(comment.body)).length === 0) continue;
    // A command naming no agent (a control command) is nobody's execution, and a run that
    // named no agent of its own makes no claim about which command it is.
    if (agent !== "" && readers.requestedAgent(comment.body) === agent) continue;
    try {
      closeAsk({ repo, number, askId: comment.id, closing: { kind: "replaced", by: { ask, run } }, log });
    } catch (e) {
      // The claim is the turn's identity and the sweep is housekeeping: a closing that
      // threw must not cost the run its claim, which would leave a claim no ending ever
      // closes. Half a sweep is logged and the claim goes ahead.
      log(`closing comment #${comment.id} failed, and the claim goes ahead: ${e}`);
    }
  }
}

/**
 * The line a person reads under the two tags.
 *
 * GitHub renders neither tag, so a body of tags alone reaches the page as an empty
 * comment — a run announcing itself looked like a comment somebody had posted and
 * left blank (#349). The tags are the record and must stay; this is the part a
 * person sees, written in the shape the dispatch marker uses for the same reason.
 * It carries no tag and no `/agent` command: prose that read as either would move
 * the turn this comment exists to name.
 */
const CLAIM_NOTICE = "Atomaton: claimed this turn.";

export function claimCommentBody(args: ClaimArgs): string {
  return withLLMContext("exclude", [...claimTags(args), CLAIM_NOTICE].join("\n"));
}

/** `askedByPerson` is when a person made the request this claim accepts; absent for the machinery's. */
type ClaimArgs = { ask: number; run: number; head?: string; askedByPerson?: number };

function claimTags({ askedByPerson, ...claim }: ClaimArgs): string[] {
  return [TOOK_TAG.write(claim), ...(askedByPerson === undefined ? [] : [PERSON_ASKED_TAG.write(askedByPerson)])];
}

/**
 * The claim line appended to a dispatch marker, which is this run's ask.
 *
 * Only the took line is added, and nothing else is rewritten: the marker's own
 * `llm-context` tag stays exactly as its writer set it. Turning a marker
 * `include` (the post-merge and rejection directives, which are the first user
 * message the re-invoked run reads) into `exclude` here would remove that
 * directive from the run's context — the claim would delete the instruction it
 * exists to let the run take up.
 */
export function claimOnMarkerBody(original: string, args: ClaimArgs): string {
  return [original.replace(/\s+$/, ""), ...claimTags(args)].join("\n");
}

/**
 * The commit a pull request stands at, for the claim to record; undefined on an issue or
 * when it cannot be read. A claim without a head only costs the validation its repeat
 * guard, so an unreadable head must not cost the run its claim.
 */
function headOf(repo: string, number: number, type: string): string | undefined {
  if (type !== "pr") return undefined;
  const read = readPullRequest<{ headRefOid?: string }>(repo, number, ["headRefOid"]);
  const sha = read.known ? (read.value.headRefOid ?? "") : "";
  return /^[0-9a-f]{7,64}$/.test(sha) ? sha : undefined;
}

/**
 * The marker an ask-less run mints for itself (#636), and its comment id.
 *
 * The body is the one `postDispatchMarker` writes for a machinery-dispatched run —
 * audience tag, dispatch tag with the agent, the request the dispatch serves, and the
 * visible line — because every reader treats the two as the same kind of comment: an
 * ask named `atomaton:dispatch=<agent>` that a run claims at start and answers with its
 * ending. Only who wrote it differs (the runner itself, at claim time, rather than
 * the dispatcher), and no reader asks for the author.
 *
 * The request it records is the node's BODY (`atomaton:dispatches=0`): an ask-less run
 * exists because the node was opened with a `/<agent>` line and nothing on the thread
 * asked for one (#1299). It is not `self` and not a comment id, and the difference is
 * what tells a later reader that no comment on this thread was served by this dispatch.
 *
 * Exits non-zero when GitHub refuses the POST: an ask that was not minted is a run
 * that cannot claim its turn, the same failure a refused claim is.
 */
export function markerBody(agent: string, type: string): string {
  const noun = type === "pr" ? "pull request" : "issue";
  return withLLMContext(
    "exclude",
    `${DISPATCH_TAG.write(agent)}\n${DISPATCHES_TAG.write({ kind: "body" })}\nAtomaton: \`${agent}\` starting on this ${noun}.`,
  );
}

async function mintMarker(repo: string, number: number, agent: string, type: string): Promise<number> {
  if (!agent) {
    // A marker read as an ask names the agent the thread routes to
    // (`parseCommentCommand` reads it off the dispatch tag). Minting one without a
    // name would leave an unroutable ask on the thread — refused, as `dispatchRunner`
    // refuses an empty agent.
    throw new Error("--agent is required when --ask is absent: an ask-less run mints its ask from a marker that names the agent");
  }
  const posted = commentOnWithIdDetailed(repo, number, markerBody(agent, type));
  mustSucceed(posted, `mint the dispatch marker on #${number}`);
  const markerId = Number(posted.stdout.trim());
  if (!Number.isInteger(markerId) || markerId <= 0) throw new Error(`the minted marker's id came back unreadable: ${posted.stdout.trim()}`);
  return markerId;
}

/**
 * The request a claimed ask stands for: the comment a dispatch marker records dispatching
 * (#2478), else the ask itself. A marker dispatched for the body is left alone: an ask-less
 * run mints the same record when a person starts it by hand, and that run must not back off.
 */
function requestOfAsk(comments: readonly { id: number; body: string; human?: boolean }[], ask: number): number {
  const marker = comments.find((comment) => comment.id === ask);
  if (marker === undefined || marker.human === true || !DISPATCH_TAG.hasProse(marker.body)) return ask;
  const link = DISPATCHES_TAG.readProse(marker.body);
  return link?.kind === "comment" ? link.id : ask;
}

/** The agent a body-dispatch marker (`atomaton:dispatches=0`) names, or undefined. */
function bodyMarkerAgent(comment: { body: string; human?: boolean }): string | undefined {
  if (comment.human === true || !DISPATCH_TAG.hasProse(comment.body)) return undefined;
  if (DISPATCHES_TAG.readProse(comment.body)?.kind !== "body") return undefined;
  return DISPATCH_TAG.readProse(comment.body);
}

/**
 * Whether another body-dispatch marker (`atomaton:dispatches=0`) for `agent` beats this run.
 *
 * When `mine` is omitted, this run has not claimed yet, so any answered or live/unreadable
 * earlier claim blocks it. When `mine` is given, an unanswered claim beats this run when it
 * was written earlier, or in the same second on a smaller comment id.
 */
function bodyMarkerBlocks(
  comments: readonly { id: number; body: string; human?: boolean; updatedAt?: string }[],
  agent: string,
  mine: { id: number; updatedAt: string } | undefined,
  runFinished: (run: number) => boolean,
): boolean {
  for (const comment of comments) {
    if (mine !== undefined && comment.id === mine.id) continue;
    if (bodyMarkerAgent(comment) !== agent) continue;
    const claim = TOOK_TAG.readProse(comment.body);
    if (claim === undefined) continue;
    if (answeredOn(comments, claim.ask, claim.run)) return true;
    if (mine !== undefined) {
      const otherAt = comment.updatedAt ?? "";
      if (otherAt > mine.updatedAt || (otherAt === mine.updatedAt && comment.id > mine.id)) continue;
    }
    if (claim.run > 0 && runFinished(claim.run)) continue;
    return true;
  }
  return false;
}

/**
 * Whether this run holds the turn for its ask: the claim is posted, visible, and
 * no older claim on the same ask exists.
 *
 * Split out of `main` so the read-after-write and the id comparison are testable
 * without GitHub: the caller hands in the comments as they stand and the id the
 * run's own claim carries.
 *
 * `runFinished` is the heal-on-read half (see the module comment on the marker
 * takeover): an older claim whose RUN has finished and never answered is a dead
 * claim, not a live holder, so it does not back this run off. A finished run that DID
 * answer is not dead — its ending says the ask is concluded, and this run must leave it
 * alone (#1194). The lookup is the caller's — pure here, I/O in `main` — and a claim that
 * names no run, or a run that could not be read, stays the conservative answer: it blocks.
 */
export function raceOutcome(
  comments: readonly { id: number; body: string; human?: boolean; updatedAt?: string }[],
  mine: { id: number; ask: number },
  runFinished?: (run: number) => boolean,
): "held" | "backed-off" {
  const myClaimAt = comments.find((comment) => comment.id === mine.id)?.updatedAt ?? "";
  for (const comment of comments) {
    // Prose only: a comment quoting a took tag in a fenced sample has not claimed
    // anything (#304).
    const claim = TOOK_TAG.readProse(comment.body);
    if (claim === undefined || comment.id === mine.id) continue;
    // Claims on one ask are separate comments, ordered by id. A claim on another comment
    // of the same request may be an edit of an older marker, so it is ordered by when it
    // was written.
    const sameAsk = claim.ask === mine.ask;
    if (sameAsk ? comment.id > mine.id : requestOfAsk(comments, claim.ask) !== requestOfAsk(comments, mine.ask)) continue;
    // An ending answering this ask under that run is the work already done, whichever
    // claim came first, and taking it over would do it again (#1194). It is looked for
    // anywhere on the thread.
    if (!answeredOn(comments, claim.ask, claim.run)) {
      const otherAt = comment.updatedAt ?? "";
      if (!sameAsk && (otherAt > myClaimAt || (otherAt === myClaimAt && comment.id > mine.id))) continue;
      if (runFinished !== undefined && claim.run > 0 && runFinished(claim.run)) continue;
    }
    return "backed-off";
  }
  return "held";
}

/** The one thing a run under a freeze leaves: what `!unfreeze` starts it again from. */
function recordStoppedByFreeze(repo: string, number: number, root: number, agent: string): void {
  const freeze = freezeMarkOn(repo, root);
  const name = agent || mostRecentAgentOn(repo, number);
  if (freeze === undefined || name === "" || !commentOn(repo, number, freezeStopBody(freeze, name, root))) {
    console.error(`::warning::#${number} is frozen and no record was left to start it again from.`);
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      ask: { type: "string" },
      "run-id": { type: "string" },
      repo: { type: "string" },
      agent: { type: "string" },
      type: { type: "string" },
    },
  });

  const repo = values.repo ?? process.env.GITHUB_REPOSITORY ?? "";
  const number = Number(values.number);
  const runId = Number(values["run-id"] ?? process.env.GITHUB_RUN_ID ?? 0);
  let ask = Number(values.ask ?? 0) || 0;
  // When the person whose request this run answers made it; stays absent for the machinery's.
  let askedByPerson: number | undefined;

  const record = (claimed: boolean, askId: number): void => {
    // The ask the run holds travels beside the claim, minted when it had none. The
    // runner passes it on to every ending writer (`ATOMATON_ASK_ID` and the two
    // machinery reports), so the ending answers the ask the claim opened even when the
    // ask was minted here rather than arriving in `--ask`.
    writeStepOutput({ claimed, ask: askId });
    console.error(`claim-turn: claimed=${claimed ? "true" : "false"} (ask=${askId}, run=${runId})`);
  };

  /**
   * Claim held: the sweep of older commands, then the output the runner carries.
   *
   * One wrapper rather than a call at each of the three paths that reach it, so a
   * fourth cannot claim the turn without sweeping — the residue this removes is
   * exactly what a forgotten call would leave. It takes the listing the race check has
   * just read: a second read of the same thread would be one round trip spent on the
   * same question, on the path a run takes before it does any work.
   */
  const claimHeld = (thread: ReturnType<typeof readComments>, release: (seen: Fresh<NodeRef>) => void): void => {
    // The node, or any node above it, may have closed or been stopped between the
    // dispatch (which checked) and this claim (#1688). Read AFTER the claim is on the
    // thread: an event before it shows here, one after it is found by `stop-on-close`,
    // which stops runs that hold a claim. Read before, it could fall between the two.
    // Only a person's ask lifts a stop, from the time they made it. An unreadable node is not a stopped one, the same as
    // `dispatchRunner`. Nothing is posted: a notice on a merged pull request is the defect.
    const started = restandStartChain(repo, number);
    const verdict = startBlocker(started.chain, askedByPerson ?? Number.NEGATIVE_INFINITY);
    if (verdict.kind === "blocked") {
      console.error(
        `claim-turn: #${verdict.node} is ${verdict.reason}; releasing the claim on #${number} without starting the agent`,
      );
      // The freeze may have read the tree before this claim was on it (`freeze-tree.ts`).
      if (verdict.reason === "frozen") recordStoppedByFreeze(repo, number, verdict.node, values.agent ?? "");
      release(started);
      record(false, ask);
      return;
    }
    if (verdict.kind === "unreadable") {
      console.error(`claim-turn: could not read #${verdict.node} (${verdict.why}); continuing`);
    }
    // Something under the node may have been asked for since the dispatch (#2083).
    const under = values.type === "issue" ? busyDescendants(repo, number, runId) : undefined;
    if (under !== undefined && under.kind !== "idle") {
      console.error(`claim-turn: work under #${number} is not idle; releasing the claim without starting the agent`);
      release(started);
      record(false, ask);
      const notice = dispatchBusyNotice({
        agent: (values.agent ?? "").trim(),
        number,
        busy: under.kind === "busy" ? under.numbers : [],
        ...(under.kind === "unreadable" ? { why: under.why } : {}),
        notify: "",
      });
      mustSucceed(
        commentFromViewWithId(started, withLLMContext("exclude", notice)),
        `post the refusal on #${number}`,
      );
      closeAsk({
        repo,
        number,
        askId: ask,
        closing: {
          kind: "never-run",
          reason: "Nothing is started on an issue while work under it is running, so this command was not run.",
        },
      });
      return;
    }
    closeOlderCommands(repo, number, ask, runId, (values.agent ?? "").trim(), thread.comments, (message) =>
      console.error(`claim-turn: ${message}`),
    );
    record(true, ask);
  };

  if (!Number.isInteger(number) || number <= 0) throw new Error("--number must be a positive number");
  const agent = (values.agent ?? "").trim();
  const isEntryIssue = ask <= 0 && process.env.GITHUB_EVENT_NAME === "issues";
  const runFinishedCache = new Map<number, boolean>();
  const runFinished = (run: number): boolean => {
    const cached = runFinishedCache.get(run);
    if (cached !== undefined) return cached;
    const finished = runFinishedOn(repo, run);
    runFinishedCache.set(run, finished);
    return finished;
  };
  // Ahead of the claim itself, which is a write. The ask stays open, and naming none
  // keeps the run from moving a label.
  const freeze = freezeOn(repo, number);
  if (freeze.kind === "frozen") {
    recordStoppedByFreeze(repo, number, freeze.node, values.agent ?? "");
    record(false, 0);
    return;
  }
  if (isEntryIssue && agent !== "") {
    const existing = readComments(repo, number);
    if (bodyMarkerBlocks(existing.comments, agent, undefined, runFinished)) {
      record(false, 0);
      return;
    }
  }
  // Whether the ask was minted here rather than arriving in `--ask` — the only
  // arrival that needs the visibility poll above.
  let minted = false;
  if (ask <= 0) {
    // No ask comment to claim: a run started by a new issue's body, or by anything
    // else that is not a comment. It mints the ask it needs — the dispatch marker a
    // machinery-dispatched run would have had — and claims that. See "The minted
    // ask" in the module comment.
    ask = await mintMarker(repo, number, agent, values.type ?? "");
    minted = true;
  }
  if (!Number.isInteger(runId) || runId <= 0) throw new Error("--run-id must be a positive number");
  let visibleComments: ReturnType<typeof readComments> | undefined;
  if (minted) {
    // GitHub does not guarantee read-after-write: until the listing shows the
    // marker this run just POSTed, the read below has not caught up, and an
    // invisible marker would drop the claim to the separate-comment path — a
    // second comment beside a marker that exists. Poll the same way the posted
    // claim does; one that never becomes visible is a read the race check cannot
    // be trusted on.
    for (let attempt = 0; attempt <= READ_DELAYS_MS.length; attempt += 1) {
      const read = readComments(repo, number);
      if (read.comments.some((comment) => comment.id === ask)) {
        visibleComments = read;
        break;
      }
      const delay = READ_DELAYS_MS[attempt];
      if (delay === undefined) {
        throw new Error(`the minted marker on #${number} never became visible, so the race check cannot be trusted`);
      }
      await pauseAsync(delay);
    }
  }

  const head = headOf(repo, number, values.type ?? "");
  const comments = visibleComments ?? readComments(repo, number);
  const askComment = comments.comments.find((comment) => comment.id === ask);
  if (askComment?.human === true) askedByPerson = Date.parse(askComment.createdAt);
  else if (minted) askedByPerson = openedByPersonAt(repo, number);
  // The machinery's own dispatch marker: it is not a person's comment, and its
  // body carries the dispatch tag that makes it the ask. Edited in place rather
  // than answered with a second comment — see the module comment.
  const isMarker = askComment !== undefined && !askComment.human && DISPATCH_TAG.hasProse(askComment.body);
  if (askComment !== undefined && isMarker) {
    const markerAgent = bodyMarkerAgent(askComment);
    // Manual workflow_dispatch runs mint a dispatches=0 marker too; do not match them
    // against earlier finished body markers or a person could not restart a body request.
    const matchBody = markerAgent !== undefined && (!minted || isEntryIssue);
    const original = askComment.body;
    const existing = TOOK_TAG.readProse(original);
    if (existing !== undefined) {
      // The marker already carries a claim, and only one can (the marker has one id,
      // so the older-id comparison the separate claim used cannot apply here). This
      // run backs off and leaves the line alone, whoever wrote it.
      //
      // Including a claim of the SAME run id, which is an earlier attempt of this
      // run: a re-run keeps `github.run_id`, and the line is then the only record
      // that a run took this ask and never reported. The watch heals exactly that
      // (`reconcile-run-ending.ts`), so removing it here would drop a dead attempt's
      // claim on the thread — the states the claim exists to make readable. The
      // separate-claim path below never had this problem: it deleted the comment IT
      // had just posted and left every older one standing.
      //
      // THE EXCEPTION is the heal-on-read half: a claim whose RUN has finished and
      // never answered is a dead claim, not a live holder — the marker would wedge
      // the ask forever (no run claims it, no ending answers it), which is the state
      // the outside sweep used to release. A completed run cannot be about to write
      // its ending, so taking the line over here is not a race; the fresh claim
      // carries the same ask and the same obligation. Same read `standNode` is given
      // (`runLivenessOn`): an unreadable run stays the conservative answer.
      //
      // An answered ask is the other side of it (#1194): the run took this ask and
      // wrote its ending, so the work a duplicate dispatch would do here is the work
      // already reported. Neither the line nor the ask is this run's to take.
      if (answeredOn(comments.comments, ask, existing.run) || !runFinished(existing.run)) {
        record(false, ask);
        return;
      }
      // Strip the dead claim's line and write this run's in its place — one line,
      // as the marker has always held.
      const stripped = original
        .split("\n")
        .filter((line) => !TOOK_TAG.hasProse(line))
        .join("\n");
      const takenOver = updateCommentFromView(comments, ask, claimOnMarkerBody(stripped, { ask, run: runId, head, askedByPerson }));
      mustSucceed(takenOver, `claim the dispatch marker on #${number}`);
      const readBack = readComments(repo, number).comments.find((comment) => comment.id === ask);
      const nowOurs = readBack === undefined ? undefined : TOOK_TAG.readProse(readBack.body);
      if (nowOurs === undefined || nowOurs.run !== runId) {
        throw new Error(`the takeover of the claim on #${number} did not read back as this run's`);
      }
      const thread = readComments(repo, number);
      if (matchBody) {
        const myUpdatedAt = thread.comments.find((comment) => comment.id === ask)?.updatedAt ?? "";
        if (bodyMarkerBlocks(thread.comments, markerAgent, { id: ask, updatedAt: myUpdatedAt }, runFinished)) {
          mustSucceed(deleteCommentFromView(thread, ask), `delete duplicate body marker on #${number}`);
          record(false, 0);
          return;
        }
      }
      const outcome = raceOutcome(thread.comments, { id: ask, ask }, runFinished);
      if (outcome === "held") {
        claimHeld(thread, (seen) => mustSucceed(updateCommentFromView(seen, ask, original), `release the claim on #${number}`));
        return;
      }
      const restored = updateCommentFromView(thread, ask, original);
      mustSucceed(restored, `take back the claim on #${number}`);
      record(false, ask);
      return;
    }

    if (!minted && matchBody && bodyMarkerBlocks(comments.comments, markerAgent, undefined, runFinished)) {
      mustSucceed(deleteCommentFromView(comments, ask), `delete duplicate body marker on #${number}`);
      record(false, 0);
      return;
    }

    const edited = updateCommentFromView(comments, ask, claimOnMarkerBody(original, { ask, run: runId, head, askedByPerson }));
    mustSucceed(edited, `claim the dispatch marker on #${number}`);

    // GitHub does not guarantee read-after-write, and that now applies to the
    // EDIT: until the listing shows this run's took line, the read may predate
    // it. A claim that never appeared is the same untrustworthy read the posted
    // claim refuses to judge a race on.
    let held: boolean | undefined;
    // The listing that shows the claim is also the one the race is judged on.
    let thread: ReturnType<typeof readComments> | undefined;
    for (let attempt = 0; attempt <= READ_DELAYS_MS.length; attempt += 1) {
      thread = readComments(repo, number);
      const current = thread.comments.find((comment) => comment.id === ask);
      const claim = current === undefined ? undefined : TOOK_TAG.readProse(current.body);
      if (claim !== undefined) {
        // Somebody else's claim overwrote this run's between the PATCH and this
        // read: the marker holds one claim, and it is not this run's.
        held = claim.run === runId;
        break;
      }
      const delay = READ_DELAYS_MS[attempt];
      if (delay === undefined) break;
      await pauseAsync(delay);
    }
    if (held === undefined || thread === undefined) throw new Error(`the claim on #${number} never became visible, so the race check cannot be trusted`);
    if (!held) {
      record(false, ask);
      return;
    }

    if (matchBody) {
      const myUpdatedAt = thread.comments.find((comment) => comment.id === ask)?.updatedAt ?? "";
      if (bodyMarkerBlocks(thread.comments, markerAgent, { id: ask, updatedAt: myUpdatedAt }, runFinished)) {
        mustSucceed(deleteCommentFromView(thread, ask), `delete duplicate body marker on #${number}`);
        record(false, 0);
        return;
      }
    }

    // The separate-claim comparison still runs: a claim posted on this ask
    // BEFORE the marker could carry one (the shape this replaced, or a claim
    // somebody wrote) is older and holds, and this run takes its line back —
    // unless that older claim's run is finished and never answered, which the
    // heal inside `raceOutcome` ignores.
    const outcome = raceOutcome(thread.comments, { id: ask, ask }, runFinished);
    if (outcome === "held") {
      claimHeld(thread, (seen) => mustSucceed(updateCommentFromView(seen, ask, original), `release the claim on #${number}`));
      return;
    }
    const restored = updateCommentFromView(thread, ask, original);
    // Leaving the line would name a run that never worked the ask — the
    // open-claim state the watch reads as an unanswered request. A failed
    // restore is the one back-off that cannot stay quiet: red, so it is
    // re-run, and the re-run's own claim either holds or is taken back by the
    // comparison above.
    mustSucceed(restored, `take back the claim on #${number}`);
    record(false, ask);
    return;
  }

  const posted = commentFromViewWithId(comments, claimCommentBody({ ask, run: runId, head, askedByPerson }));
  mustSucceed(posted, `post the claim on #${number}`);
  const claimId = Number(posted.stdout.trim());
  if (!Number.isInteger(claimId) || claimId <= 0) throw new Error(`the claim's id came back unreadable: ${posted.stdout.trim()}`);

  // GitHub does not guarantee read-after-write. Until the listing shows THIS
  // comment, the read may still predate it, and a race judged on that read would
  // judge a thread that has not caught up — the same instrument the dispatch
  // marker runs before its ordering check is trusted.
  let visible = false;
  for (let attempt = 0; attempt <= READ_DELAYS_MS.length; attempt += 1) {
    if (readComments(repo, number).comments.some((comment) => comment.id === claimId)) {
      visible = true;
      break;
    }
    const delay = READ_DELAYS_MS[attempt];
    if (delay === undefined) break;
    await pauseAsync(delay);
  }
  if (!visible) throw new Error(`the claim on #${number} never became visible, so the race check cannot be trusted`);

  const thread = readComments(repo, number);
  const outcome = raceOutcome(thread.comments, { id: claimId, ask }, (run) => runFinishedOn(repo, run));
  if (outcome === "held") {
    claimHeld(thread, (seen) => mustSucceed(deleteCommentFromView(seen, claimId), `release the claim on #${number}`));
    return;
  }

  // Another run's claim is older: it holds the turn. Take this one back.
  const removed = deleteCommentFromView(thread, claimId);
  // The claim staying up would name a run that never worked the ask — the
  // open-claim state the watch reads as an unanswered request. A failed delete
  // is the one back-off that cannot stay quiet: red, so it is re-run, and the
  // re-run's own claim either holds or deletes this one by the same comparison.
  mustSucceed(removed, `take back the claim on #${number}`);
  record(false, ask);
}

if (import.meta.main) void main();
