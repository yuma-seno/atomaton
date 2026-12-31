#!/usr/bin/env bun
/**
 * read-run-ending.ts — asks the run how it ended, instead of guessing from outside.
 *
 * The core records this itself. `atoma`'s runner classifies every ending —
 * `completed`, `iterations`, `runtime`, `stopped`, `loop`, `context_limit`, `failed` — and writes it into the
 * session it just saved, as the last entry of `atoma_runs`. `write-metrics-report.ts`
 * has been reading those records for some time.
 *
 * The runner was not. It read the exit code, saw `2`, and then tested whether the
 * stop file existed:
 *
 *     if [ -f "${STOP_FILE}" ]; then stop_requested=true; else limit_reached=true; fi
 *
 * with a comment saying only this job could tell the two apart, "because only this
 * job asked". That was never true — the run knew, and had written it down.
 *
 * The log is not read. It carries the agent's own words, so any phrase looked for in it
 * can be written there by a run that only discussed it (#1888).
 *
 * ## What the guess got wrong
 *
 * Two things, and one of them reaches a person.
 *
 * It collapsed two endings into one. `iterations` and `runtime` are different
 * ceilings, and the result comment says "ran out of iterations" for both. This
 * runner passes `--max-runtime-secs` and no `--max-iterations`, so the ceiling it
 * hits is ALWAYS the clock — which makes that sentence always the wrong one.
 *
 * And it raced. The stop file is written by a watcher while the run is going; a run
 * that reached its time limit at the moment somebody typed `/stop` exits for the
 * clock and is reported as stopped, because by then the file is there.
 *
 * ## The fallback
 *
 * A session that cannot be read leaves the old guess in place, because there is
 * nothing better to say and `stop_requested` decides whether a person is told their
 * stop landed. It is the only place left that tests the file, and it is reached only
 * when the run failed to write the session it was told to write.
 *
 * ## And whether it left a report
 *
 * The same file answers a second question, so it is opened once and asked both.
 * `domain/work/turn.ts` had no word for a run that ran to an ordinary end and said
 * nothing — those landed on `finished` and were read as completed — and the fact it
 * needs is in the session: the last assistant message either carries text or carries
 * only tool calls. Nothing is asked of the agent; `reported` is read off the record.
 *
 * The reading itself is `domain/record/closing-report.ts`, not here. It was here, and
 * that was wrong the moment the metrics report needed the same answer about the same
 * sessions: a second spelling of "did it report" is a second answer waiting to
 * disagree with this one.
 *
 * ## And whether that ending was one of the ceilings
 *
 * `limit_reached` is `reachedLimit`'s answer for the word, published here so the run's
 * own limit notice is gated on the same rule the result comment's prose uses. The two
 * were separate lists — the domain's four ceilings, the workflow's `if:` with three —
 * and the run that fell through the gap (the context window) got no notice at all.
 *
 * ## And, for a failed run, why
 *
 * The one thing written for a failed exit: `failure_kind`, from the record this run
 * added to the session. It decides whether the patrol resumes the run, so anything short
 * of that record writes nothing.
 *
 * Usage:
 *   read-run-ending.ts --session FILE --exit-code N [--stop-file FILE] [--runs-before N]
 * For an exit of 0, 2 or a person's stop, writes `ended_because=<word>`,
 * `reported=<true|false>` and `limit_reached=<true|false>` to $GITHUB_OUTPUT. For any
 * other exit, writes `failure_kind=<kind>` when the run recorded one.
 */
import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { leftClosingReport } from "../../domain/record/closing-report.ts";
import { endedBecauseFromSession, failureKindFromSession } from "../../domain/work/run-record.ts";
import { parseSession } from "../../domain/work/session.ts";
import { STOPPED } from "./lib/atoma-launch.ts";
import { reachedLimit } from "./lib/post-result/ending.ts";
import { defineScript } from "./lib/script-ref.ts";
import { writeStepOutput } from "./lib/step-output.ts";

export interface ReadRunEndingArgs {
  session: string;
  "exit-code": string;
  "stop-file"?: string;
  /** How many `atoma_runs` entries the session held before this run. */
  "runs-before"?: string;
}

export const ref = defineScript<ReadRunEndingArgs>(import.meta.url);

/** The exit status the core uses for an ending somebody asked for, session written. */
const SOFT_STOP = "2";

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      session: { type: "string" },
      "exit-code": { type: "string" },
      "stop-file": { type: "string" },
      "runs-before": { type: "string" },
    },
  });

  const exitCode = values["exit-code"] ?? "";
  // The launcher ended atoma after a person's stop. The session is not asked: atoma may not have saved, and the last record would be an earlier run's.
  if (exitCode === String(STOPPED)) {
    writeStepOutput({ ended_because: "stopped", reported: false, limit_reached: false });
    console.error(`read-run-ending: ended_because=stopped (exit ${exitCode})`);
    return;
  }
  const sessionPath = values.session ?? "";
  // One read, one parse, two questions, so both facts about this run come from the
  // same document. A session runs to tens of megabytes on a long thread, and opening
  // it twice also leaves room for it to change between the two answers.
  const session = parseSession(existsSync(sessionPath) ? readFileSync(sessionPath, "utf8") : undefined);
  const recorded = endedBecauseFromSession(session);
  const reported = leftClosingReport(session);

  // A failed exit has no ending to read: `decide-turn-ending.ts` takes it from the
  // step's outcome. Only why it failed is read.
  if (exitCode !== "0" && exitCode !== SOFT_STOP) {
    const runsBefore = values["runs-before"] ?? "";
    // Not `Number(runsBefore)` alone: an unwritten count is "", which is 0, and would
    // accept an earlier run's record.
    const kind = /^\d+$/.test(runsBefore) ? failureKindFromSession(session, Number(runsBefore)) : undefined;
    if (kind !== undefined) writeStepOutput({ failure_kind: kind });
    console.error(`read-run-ending: exit ${exitCode || "(none)"}, failure_kind=${kind ?? "(not recorded)"}`);
    return;
  }

  let ending: string;
  if (recorded !== undefined) {
    ending = recorded;
  } else if (exitCode === SOFT_STOP) {
    // The only remaining reader of the stop file, and only when the run did not
    // write the session it was told to write.
    const stopFile = values["stop-file"] ?? "";
    ending = stopFile !== "" && existsSync(stopFile) ? "stopped" : "runtime";
    console.error(`read-run-ending: no record in the session; guessing "${ending}" from the stop file`);
  } else {
    ending = exitCode === "0" ? "completed" : "failed";
    console.error(`read-run-ending: no record in the session; taking "${ending}" from exit ${exitCode || "(none)"}`);
  }

  // The ceiling's own question, asked once for every reader that needs it: the limit
  // notice's step gate, which used to hold its own copy of the list.
  const limit = reachedLimit(ending);
  writeStepOutput({ ended_because: ending, reported, limit_reached: limit });
  console.error(`read-run-ending: ended_because=${ending} reported=${reported} limit_reached=${limit}`);
}

if (import.meta.main) main();
