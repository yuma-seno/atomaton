#!/usr/bin/env bun
/**
 * request-stop.ts — Act on a `!stop` comment: stop the work on and under an issue, close
 * what is under it (`lib/stop-close.ts`), and post the receipt.
 *
 * The request is a comment because nothing outside a workflow job can reach into that
 * job's filesystem. The running job polls for `STOP_TAG` and, when it finds one newer than
 * its own start, writes the file `atoma run --stop-file` is watching (`watch-for-stop.ts`).
 *
 * The person's `!stop` comment stays on the thread. The receipt is tagged
 * `llm-context=exclude`, so it is not read back into a session.
 *
 * Usage:
 *   request-stop.ts --number N --commenter LOGIN
 */
import { parseArgs } from "node:util";
import { cancelRun } from "../../adapters/github/ops/workflow-run.ts";
import { commentFromView, commentOn } from "../../adapters/github/ops/comment.ts";
import { ENDED_TAG, LLM_CONTEXT_TAG, STOP_REQUEST_NOTICE, STOP_TAG, proseOnly } from "../../adapters/github/tags.ts";
import { commandLabel, commandsIn } from "../../domain/work/comment-command.ts";
import { openClaimOn } from "../../adapters/github/thread.ts";
import { rememberingRuns, restandThread, restandWear, type NodeThread } from "../../adapters/github/node-snapshot.ts";
import { mostRecentAgentOn } from "../../adapters/github/agent-on-issue.ts";
import type { Request } from "../../domain/work/request.ts";
import { readRequest } from "../../adapters/github/request-thread.ts";
import { standingAskOn } from "../../adapters/github/node-lock.ts";
import { askingRunId, listLiveRuns, liveRunForNode, liveRunIdsFor, type LiveRunListing } from "../../adapters/github/run-status.ts";
import { handbackStands } from "../../domain/work/handback.ts";
import { handoverRecordBody } from "../../adapters/github/handover-record.ts";
import type { StandingAsk } from "../../domain/work/stale-lock.ts";
import type { WrappedUpHandover } from "../../domain/work/handover.ts";
import type { Fresh } from "../../adapters/github/fresh.ts";
import { cancelRunFromView } from "../../adapters/github/node-writes.ts";
import { stopAndClose, type StopFacts } from "./lib/stop-close.ts";
import type { RunHolding } from "../../domain/work/work-tree.ts";
import { applyTurnLabels } from "./lib/turn-labels.ts";
import { runHoldingOn } from "./lib/run-holding.ts";
import { projectTurnLabels } from "../../domain/work/turn-labels.ts";
import { defineScript } from "./lib/script-ref.ts";
import { doneBody, gateEntries } from "../../adapters/github/launch-gate-thread.ts";
import { gateStanding, stoppedLaunchDone } from "../../domain/work/launch-gate.ts";
import { restandThreadStanding } from "./lib/thread-standing.ts";

export interface RequestStopArgs {
  number: string | number;
  commenter: string;
}

export const ref = defineScript<RequestStopArgs>(import.meta.url);

/**
 * The command lines after the `/stop`, as the receipt names them.
 *
 * Pure and exported so the rule is testable without a fake GitHub: the first command
 * is the stop (the workflow only takes this path when it is), and everything the same
 * reader finds after it was read by nobody.
 *
 * Read as prose (#311), like every other reader of a person's comment: a command
 * inside a fenced sample was never picked up, so the receipt must not name it as
 * something that was "not acted on" -- nothing was ever going to act on it.
 */
export function commandsAfterStop(original: string): string[] {
  return commandsIn(proseOnly(original)).slice(1).map(commandLabel);
}

/**
 * Whether a `/stop` on this node writes the ending that closes a park (#208), from
 * the claim the thread leaves open.
 *
 * Both gates are about not writing an ending a lie would cost:
 *
 *   - `parked` — the newest event is a `waiting` ending that no later claim has taken
 *     back up. A live run's thread has an `asked` or nothing newest, and a park a resumed
 *     run took back up is not parked — an ending written here would release the guard
 *     while that run is still going: the interruption window 案1 exists to close, reopened
 *     by the stop itself.
 *   - `!claimed` — no claim took the park back up. A re-invoked parent claims the parked
 *     ask without writing a turn event, and its own ending will answer the claim in time.
 *
 * The two are one comparison in `openClaimOn` (`parkReading`), read by position so that a
 * notice the resumed turn drew afterwards cannot resurrect the park (#1210). `parkExit`
 * checks each gate on the shape it is handed rather than re-reading the thread, so a
 * caller holding the park and the claim as two facts gets the same answer.
 *
 * The ending's `run` is 0: no run wrote it, the person did. Everything else about
 * the shape is an ordinary ending, because the readers are the same readers.
 *
 * ## Why `/stop` is not the only way out any more, and why this shape stays (#462)
 *
 * This was the ONLY escape from a lock whose run had died: a claim with no ending after
 * it holds the turn forever, and before #462 nothing could take it away but a person
 * running `/stop` — or, worse, a hand-edited tag. The shape is unchanged on purpose, and
 * not because it went unnoticed: the escape route is now TWO others, and both are the
 * reason this one can stay as narrow as it is.
 *
 *   - a cancelled run closes its own claim from inside (`report-cancelled-run.ts`),
 *     and a claim whose run finished and never answered is ignored on the read — by
 *     the claim path (`claim-turn.ts`'s dead-claim exception) and by the dispatch
 *     hold (`latestRequestOn` in `adapters/github/thread.ts`, the judgement
 *     `domain/work/stale-lock.ts` makes) — so the node comes back without a person
 *     having to know `/stop` exists;
 *   - the guard no longer deletes a comment made under a stale lock
 *     (`domain/work/stale-lock.ts`), so the way in is open even before anything
 *     else heals.
 *
 * Widening this would be a second spelling of the same judgement, made from inside a run
 * with less information than either of those has: `/stop` sees one node's thread and
 * nothing about whether the run it names is still going. So it keeps its two gates and
 * answers the park a person is explicitly abandoning, which is a different act from the
 * read handing back a lock nobody is coming for.
 */
export function parkExit(
  openClaim: { ask: number; run: number; parked: boolean; claimed: boolean } | undefined,
): { ask: number; run: number } | undefined {
  if (openClaim === undefined || !openClaim.parked || openClaim.claimed) return undefined;
  return { ask: openClaim.ask, run: 0 };
}

/**
 * The comment that ends a park, as the person who stopped it reads it.
 *
 * ## Two waits, one sentence (#1339)
 *
 * The `waiting` ending this closes has two writers: a run that parks on a child, and
 * `post-result-comment`'s hold on unfinished checks (#937). "Parked on its subtree" was
 * true of the first and false of the second — a node with no children was told about a
 * subtree it never had — so the sentence says what holds for both: the stop ended the
 * wait, and nothing is running here now.
 *
 * `agent` is the command that starts work again, read by `mostRecentAgentOn` — the same
 * read `/resume` makes to fill in a name a person left out. Empty is a real answer (a
 * thread that names no agent, or one that could not be read), and it keeps the wording
 * that names no command: `/<agent>` for a definition this project does not have starts
 * nothing, so there is no name to guess.
 *
 * Its own comment rather than a line on the receipt, because the receipt quotes the
 * stopped comment when that comment carried more commands — and the thread reads a
 * quotation as somebody else's words, so an ending inside one would reach no reader
 * and the park would stay shut. No `quotes` tag here either: this is the machinery
 * ending the turn, not preserving anybody's words.
 */
export function parkEndedNotice(park: { ask: number; run: number }, agent: string): string {
  const wording =
    agent === ""
      ? "Atomaton: the turn this node's agent parked on its subtree came back to you — your stop ended the park. " +
        "Nothing is running on this node. Comment again to start new work."
      : `Atomaton: stopped. Nothing is running here now. Comment \`/${agent}\` to start it again.`;
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    ENDED_TAG.write({ verb: "stopped", answers: park.ask, run: 0 }),
    wording,
  ].join("\n");
}

/**
 * The comment that withdraws the request the thread still holds waiting.
 *
 * `answers=` names the request's own comment (`requestOf`'s `ask`), which is not the claim's
 * ask the park's ending answers: the park's `waiting` ending is itself the request, and only
 * a comment pointing at it moves it to `withdrawn`. Afterwards `requestOf` returns no wait,
 * so no reader — guard, dispatch, patrol — takes the node for one still waiting. Its own
 * comment, like the other two, so a quotation in the receipt cannot carry it out of sight.
 */
export function withdrawalNotice(ask: number): string {
  return [LLM_CONTEXT_TAG.write("exclude"), ENDED_TAG.write({ verb: "stopped", answers: ask, run: 0 })].join("\n");
}

/**
 * The settlement a stop writes when the node's last request never reached a run (#987),
 * from the ask the thread read leaves standing.
 *
 * A person's `!stop` overrules the freshness judgement (`askFreshness`). That judgement
 * exists so a dispatch whose run is real but not yet visible is not closed by a reader
 * guessing; here somebody said stop, and a marker that stays open for the grace window
 * holds the node shut — the guard removes everything a person writes — for a run that may
 * never start (a run cancelled while queued runs no step, so nothing inside can close it).
 * The run that does exist is cancelled by the caller.
 *
 * What still decides is the thread's own record: a claim, an answering ending or a
 * settlement means the ask is not stranded, and a run that took it is stopped through the
 * claim path instead.
 *
 * The record is `wrapped-up` and not an ending, because no run took this turn: an
 * ending would say one had, and the readers that treat an answered ask as a completed
 * handover would believe it (`domain/work/handover.ts`). `run=0` names no run, which is
 * the truth here — none existed — and is the same honest zero `answers=0` uses.
 */
export function strandedAskExit(standing: StandingAsk | undefined): WrappedUpHandover | undefined {
  if (standing === undefined || standing.claimed || standing.answered || standing.settled) return undefined;
  return { state: "wrapped-up", ask: standing.ask, run: 0 };
}

/**
 * The comment that hands a node back whose request no run ever took up (#987).
 *
 * Its own comment after the receipt, for the reason the park's ending is: the receipt
 * quotes the stopped comment when that comment carried more commands, and the thread
 * reads a quotation whole — a record inside one would reach no reader.
 */
export function strandedAskNotice(record: WrappedUpHandover): string {
  return handoverRecordBody(
    record,
    "Atomaton: the request this node was waiting on never reached a run — your stop ended the wait. " +
      "Nothing is running on this node. Comment again to start new work.",
  );
}

/**
 * The receipt on the typed issue: what was closed, what was not, and how to go on.
 *
 * `commands` are the other command lines the comment carried: nothing else reads them.
 */
export function stopRequestedNotice(commenter: string, facts: StopFacts, commands: readonly string[]): string {
  const list = (numbers: readonly number[]) => numbers.map((n) => `#${n}`).join(", ");
  const lines = [LLM_CONTEXT_TAG.write("exclude"), STOP_TAG.write("requested"), STOP_REQUEST_NOTICE];
  if (commands.length > 0) {
    const named = commands.map((line) => `\`${line}\``).join(", ");
    lines.push(
      "",
      `${commenter ? `${commenter}'s` : "The"} comment also carried ${named}, which was not acted on. Atomaton acts on ` +
        `one command per comment, so comment ${commands.length > 1 ? "each of them" : "it"} on its own` +
        // The advice is about the in-progress guard, which a run holds up: with no run
        // there is nothing to wait for, and with an unreadable thread nobody knows.
        `${facts.holding === "run" ? " once the run has reported" : ""}.`,
    );
  }
  lines.push(
    "",
    // The lag is real: a stop is taken at the agent's next turn, so it can finish a tool
    // call after the request. Without this line that reads as the command doing nothing.
    stopLagNotice(facts.holding),
  );
  if (facts.reached.length > 0) lines.push("", `The runs on ${list(facts.reached)} were also asked to stop.`);
  if (facts.closed.length > 0) {
    lines.push(
      "",
      `Closed under this issue, with every branch kept: ${list(facts.closed)}. This issue stays open.`,
      "",
      "`!resume` here lifts the stop on this issue only; it opens nothing. To go on with a closed sub-issue, " +
        "reopen it and comment a command on it, or tell the agent here to launch it again with `reopen_note`.",
    );
  }
  if (facts.unclosed.length > 0) {
    lines.push("", `Could not close ${list(facts.unclosed)}. Nothing starts there while the stop stands.`);
  }
  if (facts.unreached.length > 0) {
    lines.push(
      "",
      `The stop could not be written on ${list(facts.unreached)}, so nothing there was asked to stop or closed. ` +
        "Comment `!stop` here again.",
    );
  }
  if (facts.problems.length > 0) {
    lines.push("", "Not everything under this issue could be read, so something may still be open:", ...facts.problems.map((p) => `- ${p}`));
  }
  return lines.join("\n");
}

/**
 * The follow-up receipt naming what the stop released, so a person is never left with
 * only the "nothing was running" line when the stop in fact undid a wait or a hold.
 */
export function stopReleasedNotice(released: readonly string[]): string {
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    "The stop also released what the machinery was holding on this node, whether or not a run was alive:",
    ...released.map((item) => `- ${item}`),
  ].join("\n");
}

/**
 * What this node's stop does next, in the three states the read at the write can answer
 * (#1051).
 *
 * A stop is not instant, and that is the part people misread — but only a run that is
 * watching this thread will stop and report here. A node with none says so, and a thread
 * nobody could read says that instead of either answer, because "nothing was running"
 * is the one guess this must not make.
 */
function stopLagNotice(holding: RunHolding): string {
  if (holding === "idle") {
    return "No run was working on this node when the stop arrived, so there is nothing here to stop.";
  }
  if (holding === "unknown") {
    return (
      "Whether a run was working on this node could not be read, so this receipt cannot say " +
      "whether anything here has to stop. The stop went out anyway, in case one is there."
    );
  }
  return "The run will stop after its current step, so it may take a minute, and it will report here when it has.";
}

/** Said when the stop mark did not read back: nothing was closed on the strength of it. */
export function stopUnconfirmedNotice(): string {
  return [
    LLM_CONTEXT_TAG.write("exclude"),
    "The stop could not be confirmed on this thread, so nothing was closed. Comment `!stop` again.",
  ].join("\n");
}

/**
 * What a node's thread says the machinery is waiting on. Read apart from the release,
 * because the named node is read before the stop writes anything on it.
 */
interface Waits {
  /**
   * The thread these were read from, absent when it could not be listed (and then none of
   * them is set). Read before this script writes: a later read would see its own receipt.
   */
  view: Fresh<NodeThread> | undefined;
  park: { ask: number; run: number } | undefined;
  parkedAgent: string;
  stranded: WrappedUpHandover | undefined;
  waiting: Request | undefined;
}

function readWaits(repo: string, number: number, liveRuns: () => LiveRunListing): Waits {
  // The node's thread, read for the park (#208): a `/stop` on a node whose turn is
  // parked on its subtree is the ONLY thing that returns the turn — the run that parked
  // it is long gone, and nothing else writes an ending there. Best-effort, because a
  // failed read must not lose the rest of the stop. `parkExit` decides whether an ending
  // applies at all.
  // One listing answers every question below, all asked before anything is written.
  let view: Fresh<NodeThread> | undefined;
  const list = () => (view ??= restandThread(repo, number)).comments;
  let park: { ask: number; run: number } | undefined;
  let claim: ReturnType<typeof openClaimOn> = undefined;
  try {
    claim = openClaimOn(repo, number, list);
    park = parkExit(claim);
  } catch (e) {
    console.error(`::warning::could not read the thread on #${number}, so a parked turn could not be ended by this stop: ${e}`);
    park = undefined;
  }

  // The request the stop withdraws, read with the park and before anything is written. Not
  // while a run still holds the node: its claim is open, the stop reaches the run through the
  // receipt, and the run's own ending is what answers the request then — one written under
  // it would be the run's turn closed by somebody else. Best-effort like the park's read:
  // the stop and its receipt stand either way.
  let waiting: Request | undefined;
  try {
    const request = claim === undefined || park !== undefined ? readRequest(repo, number, list) : undefined;
    waiting = request?.state === "waiting" ? request : undefined;
  } catch (e) {
    console.error(`::warning::could not read the request on #${number}, so this stop could not withdraw it: ${e}`);
  }

  // The agent the ending names back (#1339): the same read `/resume` makes to fill in a
  // name a person left out, and `""` — nothing named one, or the thread could not be read
  // — is the wording that names no command.
  const parkedAgent = park === undefined ? "" : mostRecentAgentOn(repo, number, list);

  // And the other shape: a request no run ever took up (#987), read through #985's
  // device so this is not a second judgement about the same thread. Read only when the
  // park did not answer — a park's claim is the newer fact and ends with its own record,
  // and asking both questions about one node is how the two writers would come to
  // disagree about it.
  let stranded: WrappedUpHandover | undefined;
  if (park === undefined) {
    try {
      stranded = strandedAskExit(standingAskOn(repo, number, liveRunForNode(repo, number, askingRunId(), liveRuns()), undefined, undefined, list));
    } catch (e) {
      console.error(
        `::warning::could not read the standing request on #${number}, so this stop could not end a wait no run was coming for: ${e}`,
      );
      stranded = undefined;
    }
  }

  return { view, park, parkedAgent, stranded, waiting };
}

/**
 * Undo whatever the machinery is waiting on at one node a `!stop` reached, and hand the
 * node back to the person: a park, a request no run took up, a request still waiting and a
 * launch waiting for CI. One function for the named node and everything under it. `waits`
 * must have been read before this call writes anything.
 *
 * False when a write that had to land did not.
 */
function releaseNode(
  repo: string,
  number: number,
  waits: Waits,
  liveRuns: () => LiveRunListing,
): boolean {
  const { view, park, parkedAgent, stranded, waiting } = waits;
  let ok = true;

  // A person's stop outranks whatever the machinery is waiting on, alive run or not: a
  // launch waiting for CI is released here whatever the branches below
  // find. Each is best-effort and named in the follow-up receipt only when it happened.
  const released: string[] = [];
  let launch: Fresh<NodeThread> | undefined;
  try {
    launch = restandThread(repo, number);
    const done = stoppedLaunchDone(gateStanding(gateEntries(launch.comments)));
    if (done !== undefined) {
      const text = "A person stopped this node, so the launch waiting for CI was dropped: no child starts and no agent restarts on its result.";
      if (commentFromView(launch, doneBody(done, text)).ok) released.push("the launch waiting for CI");
      else {
        console.error(`::error::could not settle the pending launch record on #${number}`);
        ok = false;
      }
    }
  } catch (e) {
    console.error(`::warning::could not read the launch record on #${number}: ${e}`);
  }

  // The park is ended by its own comment, not by a tag on the receipt: a receipt
  // that quotes the stopped comment carries `atomaton:quotes`, and the thread skips
  // a quotation whole — an ending inside one would reach no reader. The labels move
  // with it (#223): the in-progress guard comes off, the waiting-for-person label
  // goes on — the node the park held is now the person's. When the node closed
  // meanwhile, `applyTurnLabels` takes both off instead (#352). Verified like every
  // label write (#1125): a move that does not land fails this run.
  if (park !== undefined && view !== undefined) {
    // ## The deliberate exception to the shared handover judgment (#998)
    //
    // The park exit does NOT pass `handbackStands`. A person's `/stop` is what the
    // machinery dispatches over: `parkExit` re-read the claim moments ago, the ending
    // it writes closes the turn the claim holds, and a newer dispatch on the thread is
    // the very thing a stop exists to overrule. Wiring the judgment here would let a
    // stale dispatch marker out-prioritize the person's stop, which is backwards. The
    // call site is where the exception is pinned, and the test that fixes it is the
    // one with a newer dispatch marker on the thread.
    const ending = commentFromView(view, parkEndedNotice(park, parkedAgent));
    if (ending.code !== 0) {
      // The ending IS the park's exit: without it the thread still reads parked, and the
      // labels are left where they are because moving them would say the turn is the
      // person's while nothing on the thread agrees.
      console.error(
        `::error::could not post the ending on #${number}, so the park still holds the node: ${ending.stderr || ending.stdout}`,
      );
      ok = false;
    } else {
      applyTurnLabels(projectTurnLabels(undefined, "giving-back").phase, restandWear(repo, number));
      console.error(`#${number} was parked; the stop ended the park and returned the turn.`);
    }
  } else if (stranded !== undefined) {
    // The same shape as the park's ending and for the same reason: its own comment, so
    // the receipt's quotation cannot carry it out of every reader's sight. The record
    // says no run took the request, which is what makes the guard keep the person's next
    // comment rather than remove it for a run that is not coming.
    //
    // ## This one passes the shared handover judgment first (#998)
    //
    // "No run ever took the request, so the turn is a person's" was decided on the
    // read that found the ask stranded — seconds old by the time the notice and the
    // labels write. A run that claimed the ask in the window, or a newer dispatch
    // somebody put on the thread, makes both false. The anchor is the stranded ask
    // itself with run `0`: no run ever took it, so the judgment's in-place claim check
    // (which reads the marker's one took line, and here reads ANY claim as a takeover
    // against run 0) is the check that can catch the window, and a newer event is
    // what the newest-event rule catches. A stand-down posts no notice and moves no
    // labels — the newer flow will speak for the node.
    // Read at the judgment (#1066): the ask was found stranded on an earlier read,
    // and a run that claimed it in the window makes "no run ever took it" false.
    const judged = restandThreadStanding({ repo, number });
    const verdict = handbackStands({
      standing: judged.standing,
      // Nothing machinery-side stands behind the head's checks for a stranded ask.
      checksScope: "none",
      anchor: { newest: stranded.ask, ask: stranded.ask, run: 0 },
    });
    if (verdict.stands) {
      const record = commentFromView(judged, strandedAskNotice(stranded));
      if (record.code !== 0) {
        // Same rule as the park's ending: the record is the write that hands the node
        // back, and labels moved over a record that never landed would leave the guard
        // and the thread disagreeing about whose turn this is.
        console.error(
          `::error::could not post the record on #${number}, so the wait it settles is still standing: ${record.stderr || record.stdout}`,
        );
        ok = false;
      } else {
        applyTurnLabels(projectTurnLabels(undefined, "giving-back").phase, restandWear(repo, number));
        console.error(`#${number}'s last request never reached a run; the stop ended the wait and returned the turn.`);
        // After the record, so a run that starts failing as it is cancelled finds the
        // ask already settled. A queued run runs no step, which is why nothing inside it
        // could have closed the ask.
        for (const id of liveRunIdsFor(liveRuns(), number, askingRunId())) {
          const cancel = cancelRunFromView(judged, id);
          if (cancel.code !== 0) console.error(`::warning::could not cancel run ${id} for #${number}: ${cancel.stderr || cancel.stdout}`);
        }
      }
    } else {
      console.error(`#${number}'s stranded-ask handback stands down: ${verdict.why}`);
    }
  }

  // The request, withdrawn last: the park's ending and the stranded record above are judged
  // against the newest comment of the thread, and this one is newer than both.
  if (waiting !== undefined && view !== undefined) {
    const withdrawn = commentFromView(view, withdrawalNotice(waiting.ask));
    if (withdrawn.code !== 0) {
      console.error(
        `::error::could not withdraw the request on #${number}, so it still reads as waiting: ${withdrawn.stderr || withdrawn.stdout}`,
      );
      ok = false;
    }
  }

  // The park and the stranded ask carry their own ending comment, which is their receipt.
  if (released.length > 0 && launch !== undefined) commentFromView(launch, stopReleasedNotice(released));

  return ok;
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      commenter: { type: "string" },
    },
  });

  if (!values.number) {
    console.error("usage: request-stop.ts --number N --commenter LOGIN");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const number = String(values.number);
  const root = Number(number);
  const commenter = values.commenter ?? "";
  // Absent in a direct call, which names no other command.
  const commands = commandsAfterStop(process.env.ATOMATON_COMMENT_BODY ?? "");

  // Every run listing this stop needs, read at most once, and only when a node asks.
  let listing: LiveRunListing | undefined;
  const liveRuns = () => (listing ??= listLiveRuns(repo));

  // Read before this run writes anything on the node.
  const rootWaits = readWaits(repo, root, liveRuns);

  // Shared with the receipt's read of the root, so a run's status is asked once.
  const liveRun = rememberingRuns(repo, "every-answer");
  const result = stopAndClose(repo, root, {
    actor: commenter,
    receipt: (facts) => stopRequestedNotice(commenter, facts, commands),
    // A receipt that says what became of other commands is posted whoever reads it (#297).
    receiptOnlyRepeats: commands.length === 0,
    // Read at the write, not from the tree: the receipt's sentence about a run is about now (#1051).
    runHoldingRoot: () => runHoldingOn({ repo, number: root, liveRun }).holding,
    release: (node) => releaseNode(repo, node, readWaits(repo, node, liveRuns), liveRuns),
  });
  for (const problem of result.problems) console.error(`::warning::${problem}`);

  if (result.mark !== "posted") {
    console.error(`::error::the stop mark on #${root} did not land, so nothing was closed`);
    if (result.mark === "unverified") commentOn(repo, number, stopUnconfirmedNotice());
    process.exit(1);
  }

  let failed = !result.released;
  if (!releaseNode(repo, root, rootWaits, liveRuns)) failed = true;
  if (result.root === "failed" || result.root === "unverified") {
    console.error(`::error::the receipt on #${root} did not land`);
    failed = true;
  }
  // A problem is a part of the tree nobody read, so it may still be open.
  if (result.unclosed.length > 0 || result.unreached.length > 0 || result.problems.length > 0) failed = true;

  console.error(
    `Stop requested across #${root}: closed ${result.closed.map((n) => `#${n}`).join(", ") || "nothing"}`,
  );
  // A red step is the point: every write above that did not land has left the thread
  // saying less than the machine did.
  if (failed) process.exit(1);
}

if (import.meta.main) main();
