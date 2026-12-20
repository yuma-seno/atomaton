#!/usr/bin/env bun
/**
 * decide-turn-ending.ts — reads how this turn ended off the thread as it stands, and
 * publishes what each following step needs of it.
 *
 * Five outputs, each the one fact a following step or the run's log needs:
 *
 *   ended               the ending's own word, for the run's log
 *   dispatch_to         the agent to start now, or empty
 *   chain_over_to       the agent that WOULD have started, but the chain's limit
 *                       stopped it, or empty
 *   arm_checks          the machinery arms a wait for the checks this turn needed, and
 *                       nothing else in the run did
 *   held_by_open_work   work is open under this node, so it is not a person's to take
 *
 * The guard judgment — whether the ending left the node a person's — is deliberately not
 * among them. The label move is `manage-turn-labels.ts`' reconciling act, which reads the
 * thread for itself (#1122 group 3), so the copy this step used to publish had no reader.
 *
 * They are published rather than derived in the workflow because the workflow is
 * where the previous version of `dispatch_to` lived — `DISPATCH_NEXT_GUARD`, a
 * four-term Actions expression thirty lines below the step that asked the domain
 * the neighbouring question. `docs/concepts/how-it-works.md`
 * forbids that shape, and it sat beside the paragraph forbidding it. See
 * `domain/work/turn.ts`.
 *
 * ## The thread, read here, at the moment of the decision (#1122)
 *
 * Every fact about the NODE comes from one canonical read (`lib/thread-standing.ts`)
 * made in this process: whether a run this turn started is still coming, how much work
 * is open under the node, whether the head still owes a required check, and whether the
 * node's own state says the judgement landed. They used to arrive as step outputs from
 * steps of their own, read seconds earlier — and the runs where those readings
 * disagreed wrote one ending onto the thread and moved the label for another (#1105).
 *
 * Who runs next is not a step output at all any more: it is the `atomaton:next` tag on
 * the result comment this run posted, read back here. So the dispatch is a fact on the
 * thread rather than a value passed beside it — a run whose comment never posted (the
 * handover stood it down) dispatches nobody, which is the shape that used to start a
 * successor off an output nobody had published.
 *
 * ## Why it must not fail
 *
 * This runs under `if: always()`, and what hangs off it is the dispatch, the arm of a
 * check wait, and the limit's notice, so exiting before writing them leaves each of them
 * unanswered. The label move that used to hang off it is the label script's own read now
 * (#1122 group 3), and does not depend on this step at all.
 *
 * So a missing, empty or unrecognised `--outcome` is not an error here. It is
 * treated as any other non-success outcome: `succeeded` becomes false, the turn
 * `failed`, and the ending is the one a failed run leaves. That is also what the inline
 * bash it replaced (`steps.atoma.outcome != 'success'`) did with an empty string.
 *
 * `--outcome` carries GitHub Actions' own `steps.atoma.outcome` value directly:
 * "success" | "failure" | "cancelled" | "skipped".
 *
 * Usage:
 *   decide-turn-ending.ts --outcome success --number N --run-id R
 *     [--type issue|pr] [--ended-because runtime] [--loop-limit-reached true]
 *     [--reported true]
 */
import { parseArgs } from "node:util";
import { addresseeName, addresseeOf } from "../../domain/work/addressee.ts";
import {
  armsChecksWait,
  nextToDispatch,
  refusedByChainLimit,
} from "../../domain/work/turn.ts";
import { ENDED_TAG, NEXT_TAG, isResultComment } from "../../adapters/github/tags.ts";
import type { ThreadStanding } from "../../domain/work/thread-standing.ts";
import { endingFromStanding } from "../../domain/work/turn-standing.ts";
import { agentResolver } from "../../adapters/runner/agent-definitions.ts";
import { isTrue } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { threadStandingOn } from "./lib/thread-standing.ts";

export interface DecideTurnEndingArgs {
  outcome: string;
  /** The node this run worked on, and its kind: what the canonical read is asked about. */
  number: number | string;
  type?: string;
  /** This run's own `github.run_id`, which identifies the ending it wrote on the thread. */
  "run-id": string | number;
  "ended-because"?: string;
  "loop-limit-reached"?: string;
  /**
   * Whether the run left a report, as `read-run-ending.ts` read it off the session.
   *
   * Absent means not reported, and that is the safe direction rather than the
   * convenient one: the ending it produces mentions a person, and being told about a
   * run that did report is a smaller harm than a run that reported nothing being
   * filed as a success — which is the state this argument exists to end.
   */
  reported?: string;
}

export const ref = defineScript<DecideTurnEndingArgs>(import.meta.url);

/**
 * The `atomaton:next` tag on the result comment THIS run posted, resolved.
 *
 * Walked newest-first over the shaped comments, because the ending this script decides
 * is the one the run wrote — and the smallest identity that says "this one" is the run
 * id on its own `atomaton:ended` tag (#285). A body that is not a result comment is
 * stepped over: the limit's notice and the refusal record carry endings too, and they
 * answer this run's ask without being the hand-off it made.
 *
 * `undefined` covers three shapes that all dispatch nobody: no comment was posted (the
 * handover stood the ending down), the ending named no agent, and the name no longer
 * resolves against the roster. All three are the direction that starts nothing.
 */
function handedOffByRun(
  standing: ThreadStanding,
  runId: number,
): { directive?: ReturnType<typeof addresseeOf>; pushedSha?: string } {
  if (!standing.readable || runId <= 0) return {};
  for (let index = standing.comments.length - 1; index >= 0; index -= 1) {
    const body = standing.comments[index]!.body;
    if (!isResultComment(body)) continue;
    if (ENDED_TAG.readProse(body)?.run !== runId) continue;
    const named = NEXT_TAG.readProse(body);
    // The sha is read off the same comment as the name: the comment is where the push's
    // `when=checks@<sha>` was written, so this step cannot disagree with it.
    return {
      directive: named === undefined ? undefined : addresseeOf(agentResolver()(named)),
      pushedSha: ENDED_TAG.readProse(body)?.checksSha,
    };
  }
  return {};
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      outcome: { type: "string" },
      number: { type: "string" },
      type: { type: "string" },
      "run-id": { type: "string" },
      "ended-because": { type: "string" },
      "loop-limit-reached": { type: "string" },
      reported: { type: "string" },
    },
  });
  if (!values.outcome) {
    console.error("decide-turn-ending: --outcome missing/empty -- treating as a failed turn");
  }

  const isPullRequest = values.type === "pr";
  const runId = Number(values["run-id"] ?? 0) || 0;
  // One read, at the decision (#1066): the thread, the run listing it is judged against,
  // the node's closure, the head's checks on a pull request, and the issue tree under
  // anything else. A node whose number was not passed cannot be judged, and the read is
  // then the empty thread — which decides nothing, and leaves the labels to
  // what the thread already says (the projection, not this step).
  const standing = threadStandingOn({
    repo: process.env.GITHUB_REPOSITORY ?? "",
    number: values.number ?? "",
    runLiveness: true,
    siblings: !isPullRequest,
    mergeSignals: isPullRequest,
  });

  const handed = handedOffByRun(standing, runId);
  const decided = endingFromStanding(standing, {
    succeeded: values.outcome === "success",
    endedBecause: values["ended-because"] ?? "",
    loopLimitReached: isTrue(values["loop-limit-reached"]),
    reported: isTrue(values.reported),
    isPullRequest,
    // Read off the comment this run wrote, not passed beside it (#1122). A failed or
    // stopped run's comment carries no `next` — its closing message was not a hand-off —
    // so failure and interruption still outrank any name its text contained.
    directive: handed.directive,
    ...(handed.pushedSha === undefined ? {} : { pushedSha: handed.pushedSha }),
  });
  const ending = decided.ending;

  const dispatched = nextToDispatch(ending);
  const refused = refusedByChainLimit(ending);
  const published = {
    ended: ending.ended,
    dispatch_to: dispatched === undefined ? "" : addresseeName(dispatched.agent),
    chain_over_to: refused === undefined ? "" : addresseeName(refused.agent),
    arm_checks: String(armsChecksWait(ending)),
    // Beside the ending's word, because the chain limit is decided ABOVE the park
    // (#1118): the word says the hand-off was refused, and this says the node is not a
    // person's to take because work is still open under it. The limit's notice reads it
    // before it invites anybody to resume.
    held_by_open_work: String(decided.heldByOpenWork),
  };

  writeStepOutput(published);
  console.error(
    `decide-turn-ending: outcome=${values.outcome ?? "(missing)"} -> ` +
      Object.entries(published).map(([key, value]) => `${key}=${value || "(none)"}`).join(" "),
  );
}

if (import.meta.main) main();
