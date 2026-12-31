/**
 * run-record.ts — what one run left behind, as a type of its own (#1161).
 *
 * ## Why this is not part of the thread's standing
 *
 * `thread-standing.ts` answers "whose the turn is, and what the thread says now". It
 * cannot answer "how did this run end": `ended_because`, whether the closing turn
 * called a tool, the loop guard's verdict, and what the closing message called are
 * written by the run itself — into the session it saved and the message it ended on —
 * and none of that is on the thread. Two interfaces with no field in common is what
 * keeps them from being mistaken for each other when one decision is handed both.
 *
 * ## Why a value rather than the files
 *
 * These facts used to be read where they were wanted, so a decision's input was the
 * shape of `session.json` plus the shape of `atomaton_ops.log`: `decide-reask.ts` read
 * both, and `should-continue-stalled.ts` beside it read the session a second time. One
 * reader here, and a decision takes the record — `decideReask` cannot reach a file even
 * by accident (`reask-decision.ts`).
 *
 * The files are still read by `entrypoints/machinery/decide-reask.ts`, because reading
 * a file is the outer layer's job: the domain may not import `node:fs` (see
 * `tests/contract/layering.test.ts`), and this module is pure.
 *
 * Whether the run changed anything used to be one of these facts, because the stalled
 * re-ask refused a run that had already committed. That re-ask is gone (#1297) and the
 * fact went with it: `summarize-run.ts` answers it for the chain's limits, which are
 * the reader that acts on it.
 */
import { endingCalls, type EndingCalls } from "./ending-calls.ts";
import type { AddresseeResolver } from "./addressee.ts";
import { loopAbortFromSession, type LoopAbort } from "./loop-continuation.ts";
import { lastTurnCalledTools, parseSession, type Session } from "./session.ts";

/**
 * What one finished run left behind.
 *
 * Not a union and not optional per field: every fact here is one the reader can answer
 * for any run, including a run that wrote nothing (the session is then missing, and the
 * record says so with `undefined` rather than by being absent itself).
 */
export interface RunRecord {
  /**
   * This run's own id, as GitHub names it.
   *
   * The claim a run writes at start names it too (`atomaton:took=<ask> run=<id>`), so
   * this is the value that answers "is the open claim still mine". A string, because
   * an id that could not be read leaves "" — which matches no claim, the safe side.
   */
  readonly run: string;
  /**
   * The status atoma returned for this turn, as the runner recorded it.
   *
   * Read beside `endedBecause` rather than instead of it: a session that was never
   * written has no word at all, and this is then the only thing that says whether the
   * run finished. It is also what a stop reaches first — atoma exits `2` for one.
   */
  readonly exitCode: string;
  /** The core's `ended_because` for the run that just finished, when it wrote one. */
  readonly endedBecause: string | undefined;
  /** Whether the last assistant message carried tool calls. */
  readonly lastTurnCalledTools: boolean;
  /** The loop guard's verdict, when it is what stopped this run. */
  readonly loopAbort: LoopAbort | undefined;
  /** What the closing message called, in prose order. */
  readonly calls: EndingCalls;
}

/**
 * How the record gets its facts: three files the run left and the run's identity.
 *
 * The session arrives as the text of `session.json` rather than as a parsed value, so
 * "a session that did not parse" is decided in one place (`parseSession`) and the
 * caller never holds half a document.
 */
export interface RunRecordReads {
  /** The text of `session.json`, or `undefined` when the run wrote none. */
  readonly session: string | undefined;
  /** The message the run's closing turn ended on — `atomaton_output.txt`. */
  readonly closingMessage: string;
  /** The roster a `/name` line is resolved against — `agentResolver` over the definitions. */
  readonly resolveAgent: AddresseeResolver;
  /** The logins an `@name` reaches, read before the run (`read-callees.ts`). */
  readonly humans: Iterable<string>;
  /** `--exit-code`: the status atoma returned for this turn. */
  readonly exitCode: string;
  /** This run's id, from `github.run_id`. */
  readonly run: string;
}

/** The record, read from what the run left. */
export function readRunRecord(reads: RunRecordReads): RunRecord {
  const session = parseSession(reads.session);
  return {
    run: reads.run,
    exitCode: reads.exitCode,
    endedBecause: endedBecauseFromSession(session),
    lastTurnCalledTools: lastTurnCalledTools(session),
    loopAbort: loopAbortFromSession(session),
    calls: endingCalls(reads.closingMessage, { resolveAgent: reads.resolveAgent, humans: reads.humans }),
  };
}

/**
 * What the core wrote about the run that just finished, if it wrote anything.
 *
 * The last entry of `atoma_runs` rather than any of them: a session is resumed across
 * runs, and an earlier run's ending is not this run's. Moved here from
 * `read-run-ending.ts`, where it was defined for the one script that read it; the
 * record needs the same answer, and two readings of one word is two answers waiting to
 * disagree.
 */
export function endedBecauseFromSession(session: Session | undefined): string | undefined {
  const runs = session?.atoma_runs;
  if (!Array.isArray(runs) || runs.length === 0) return undefined;
  const last = runs[runs.length - 1] as { ended_because?: unknown };
  return typeof last?.ended_because === "string" && last.ended_because !== "" ? last.ended_because : undefined;
}

/** The kinds of inference failure atoma records, as `inference_failure.kind`. */
export const FAILURE_KINDS = ["transient", "quota", "auth", "request", "provider"] as const;

export type FailureKind = (typeof FAILURE_KINDS)[number];

/** The word as a kind this tree knows, or nothing. */
export function asFailureKind(word: unknown): FailureKind | undefined {
  return FAILURE_KINDS.find((kind) => kind === word);
}

/**
 * Why the run that just finished failed, if the core wrote it.
 *
 * `runsBefore` is how many `atoma_runs` entries the session held before this run. A run
 * that dies without saving leaves the previous run's record last, so an entry counts
 * only when the list has grown past that.
 */
export function failureKindFromSession(session: Session | undefined, runsBefore: number): FailureKind | undefined {
  const runs = session?.atoma_runs;
  if (!Array.isArray(runs) || runs.length <= runsBefore) return undefined;
  const last = runs[runs.length - 1] as { ended_because?: unknown; inference_failure?: { kind?: unknown } };
  return last?.ended_because === "failed" ? asFailureKind(last.inference_failure?.kind) : undefined;
}
