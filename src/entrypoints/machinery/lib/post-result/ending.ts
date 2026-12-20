/**
 * ending.ts — the phase of `post-result-comment.ts` that classifies the ending.
 *
 * One word in (`--ended-because`, or `failed` when a failed step left none), and out
 * comes the tag value the thread carries and the sentences a person reads. Pure: the
 * callers read the word the same way because it is decided in one place.
 *
 * The tag value is the middle of the three layers that say where a turn went and why it
 * moved — `Ending` in `domain/work/turn.ts`, this, and the thread's `TurnEvent`. It has
 * six words against the ten endings because it answers a narrower question: was the node
 * interrupted, and who holds it now. Both halves have a reader — the thread's shaping
 * folds `handoff` and `waiting` into its events, and `/resume` resumes the `stopped` ones
 * and nothing else — and the three layers are held against each other in one table in
 * `docs/reference/glossary.md`.
 */
import type { TurnEnding } from "../../../../domain/work/turn.ts";

/**
 * The ending as `atomaton:ended` spells it: the verb the thread carries, which is the
 * whole of what `/resume` can learn about how a turn ended.
 *
 * Six words answer for the ten endings, and each says the destination and nothing more
 * — `stopped`, `limit` and `done` leave the node with nobody working on it, `handoff`
 * says a named agent holds it, `waiting` says the machinery does, and `refused` says
 * the successor the ending promised will not come. The endings under each are in
 * `docs/reference/glossary.md`'s table.
 *
 * `stopped` is the only value with a reader — `lastEnding` compares against it —
 * so the rest collapse to "not interrupted". Kept as its own function so the
 * projection is visible rather than inlined into a tag write.
 *
 * Written as an exhaustive switch rather than the two-line `if` it was, so that
 * adding an ending is a type error here instead of a silent landing on `done`. That
 * silence is what `no-report` cost: it reached this projection as "not stopped, not
 * spent" and was filed with the runs that finished.
 *
 * `no-report` still answers `done`, and that is a decision rather than a fall-through.
 * The tag says whether a node was INTERRUPTED, because `/resume` picks the nodes a
 * person can pick up where something left off. A run that reported nothing was not
 * interrupted — it ended believing itself finished — so resuming it would restart an
 * agent with nothing left to do. What that run needs is a person, and the mention
 * below is what fetches one.
 */
/**
 * The request tags an ending carries: who it is for, and the commit whose checks it waits
 * for. A hand-off is for the agent it named; a park or a checks wait is for the subtree
 * (the machinery collects it). Every other ending makes no request.
 */
export function requestTags(ending: TurnEnding): { to?: "agent" | "subtree"; checksSha?: string } {
  switch (ending.ended) {
    case "handed-off":
      return { to: "agent", ...(ending.checksSha === undefined ? {} : { checksSha: ending.checksSha }) };
    case "parked":
    case "awaiting-checks":
      return { to: "subtree" };
    default:
      return {};
  }
}

export function endedTag(ending: TurnEnding): string {
  switch (ending.ended) {
    case "stopped":
      return "stopped";
    case "spent":
    case "looped":
      return "limit";
    // The one ending whose destination is an agent: the node keeps a run.
    // `domain/work/thread.ts` reads it to tell a comment arriving mid-turn from one
    // arriving after the work came back, which the three older values could not answer.
    case "handed-off":
      return "handoff";
    // A parked run's own ending was written by the tool that parked it — this
    // switch answers for the shape only, and the shape a park leaves on the thread
    // is `waiting` (#208).
    case "parked":
      return "waiting";
    // The same word for a different hold (#937): the turn is not over and a run is
    // coming — the validation the ending armed, and after it the same agent again. It
    // is `waiting` rather than `handoff` because the thread's ball must read as the
    // machinery's and not as an agent's: `threadHold`'s `parked` is what lets a green
    // verdict dispatch the agent this pull request names, and `chain` would refuse
    // the very collection this ending exists to schedule.
    case "awaiting-checks":
      return "waiting";
    // The chain's own limit refused the hand-off, so the turn ends with nothing coming:
    // `refused` is the tag's word for exactly that (#194), and `done` said instead that
    // the node handed back cleanly while a successor the limit had just cancelled was
    // still being promised by the comment above. Nothing names a next agent here — the
    // refusal is what a person reads, and the notice that carries it is built from this
    // answer rather than spelling the verb a second time.
    case "chain-over":
      return "refused";
    case "failed":
    case "no-report":
    case "finished":
      return "done";
  }
}

/**
 * Whether the run ended before it was done, either way round.
 *
 * `failed` belongs here and the three places that read this agree on why: each asks
 * "did the run reach its own closing judgement?". A failed run did not — it died
 * mid-work — so its salvaged text is a fragment rather than a conclusion
 * (`buildCommentBody`'s warning), its mentions are names in a sentence rather than
 * calls (`notACall` in `main`), and the footer says the run did not finish. Leaving
 * it out made a failed run read as one that finished, which is how a failure filed
 * itself with the runs that reported.
 *
 * `context_limit` is here for the same "did it reach its closing judgement?" question,
 * and it is also in `reachedLimit`: the window filling is a ceiling, not a failure.
 *
 * It is deliberately NOT in `reachedLimit`: a failure is not a ceiling, and the tool
 * tally that explains a limit decision would be an explanation of the wrong thing.
 */
export function cutShort(endedBecause: string | undefined): boolean {
  return (
    endedBecause === "stopped" ||
    endedBecause === "runtime" ||
    endedBecause === "iterations" ||
    endedBecause === "loop" ||
    endedBecause === "context_limit" ||
    endedBecause === "failed"
  );
}

/**
 * The ways a run stops itself at a limit: the clock, an iteration ceiling, the
 * repetition circuit breaker, or the model's context window. The tally these share
 * is what a person deciding between retrying and re-scoping needs; the old limit
 * notice named only the first three, and this comment is now the one that says it.
 */
export function reachedLimit(endedBecause: string | undefined): boolean {
  return (
    endedBecause === "runtime" ||
    endedBecause === "iterations" ||
    endedBecause === "loop" ||
    endedBecause === "context_limit"
  );
}

/**
 * How it was cut short, in the words for the person reading the comment.
 *
 * `runtime` and `iterations` are one ending to `turn.ts` — the decisions below it
 * turn on the same answer for either — and two different sentences here, which is
 * why the core's own word travels this far rather than a boolean.
 *
 * This said "ran out of iterations" for both, and the runner passes
 * `--max-runtime-secs` and no `--max-iterations`. So the ceiling it hits is always
 * the clock, and that sentence was always the wrong one.
 *
 * `context_limit` is the fourth ceiling and gets its own sentence rather than being
 * folded into "ran out of time": the window filled, and the way out -- a larger
 * `context_limit`, or a smaller task -- is different from waiting less.
 */
export function howItWasCutShort(endedBecause: string | undefined): string {
  if (endedBecause === "stopped") return "was stopped";
  if (endedBecause === "loop") return "got stuck repeating itself";
  if (endedBecause === "failed") return "did not finish";
  if (endedBecause === "context_limit") return "ran out of context";
  return endedBecause === "iterations" ? "ran out of iterations" : "ran out of time";
}

/**
 * Whether the run's log says the provider refused the prompt as too long.
 *
 * The core logs an `ATOMA_LLM_ERROR:` line for a failed inference and then exits as a
 * failure with no record of why, so without this the ending is "failed" and nobody is
 * told that the conversation, not the task, was too big. It is the context window
 * filling, so it is `context_limit` to everything downstream.
 */
export function promptTooLong(log: string): boolean {
  return log.split("\n").some((line) => line.includes("ATOMA_LLM_ERROR") && /prompt is too long/i.test(line));
}
