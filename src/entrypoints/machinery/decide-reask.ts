#!/usr/bin/env bun
/**
 * decide-reask.ts — whether the one second turn a run is allowed is wanted, and why it
 * is being asked for.
 *
 * An ending that calls two things, a run that stopped on a sentence having changed
 * nothing, and a run the loop guard stopped are different failures with the same
 * remedy: a user turn in the session, then the same atoma invocation again. So a run
 * gets at most ONE extra turn.
 *
 * ## The decision is `decideReask`'s, and this is its two inputs
 *
 * `domain/work/reask-decision.ts` answers `"" | "ending" | "stalled" | "loop"` from the
 * thread as it stands (`ThreadStanding`) and the record this run left (`RunRecord`).
 * This script makes the reads both need, in the order the judgement needs them: the
 * record off the three files the turn left, the standing off GitHub, then the decision.
 *
 * The stalled question used to be a spawned process (`should-continue-stalled.ts`,
 * reading `session.json` a second time) and the ending question a second one
 * (`check-ending.ts`), so one run's ending was parsed twice before anything was
 * decided. Both are values here.
 *
 * ## Why the step that runs this holds a token
 *
 * The thread read is `readRunWatchThread`'s, so it needs `GH_TOKEN`. Nothing else here
 * does — no comment is posted and the session is only written in place — which is why
 * this lives in a step of its own, seconds long, rather than in the step whose bash
 * lives for the whole of `atoma run` (`src/workflows/runner/report.ts`).
 *
 * ## Why the turn itself is not here
 *
 * atoma reads the credentials file and deletes it before starting any tool server
 * — deliberate, tested, and what keeps the file and the servers from ever
 * coexisting — so the file this run wrote is gone by the time the first turn is
 * over. A second turn needs a second one, and only a step that holds the values can
 * write one. Holding them here would mean holding them in the step whose bash lives
 * for the whole of the first turn, which is the one thing the two-mechanism design
 * exists to prevent (`write-credentials-file.ts`, and the step in
 * `src/workflows/atomaton-runner.wac.ts`).
 *
 * So this decides, backs the session up and puts the note in, and `ask-again.ts`
 * in the next step runs the turn on a credentials file of its own. The bound is
 * unchanged and still held in one place: no second reason is ever looked for.
 *
 * The note is put in by the sibling scripts, spawned rather than imported: they are
 * entry points in their own right, tested as processes, and the argv is the same one
 * the runner has always passed them. A sibling that fails takes this script down with
 * it — the step then reports no reason and asks nothing, rather than asking for a turn
 * with the note missing from the session.
 *
 * Writes `reask=`, `reask_budget=`, `exit_code=` and `ending_invalid=` as this step's
 * outputs, which is where the asking step and the ending step read them from. The
 * stderr line beside them adds `injected`: whether the note was already in the session
 * when the next step was entered, which is what makes a failed ask legible afterwards.
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { agentResolver } from "../../adapters/runner/agent-definitions.ts";
import { NOT_ONE_CALL, endingCallProblem } from "../../domain/work/ending-calls.ts";
import { decideReask } from "../../domain/work/reask-decision.ts";
import { readRunRecord } from "../../domain/work/run-record.ts";
import { AGENT_DEFINITIONS_DIR } from "../../domain/machinery/machinery-layout.ts";
import { machineryRoot } from "../../adapters/runner/machinery.ts";
import { agentBudget, changedSoFar } from "./lib/agent-env.ts";
import { readCalleesFile } from "./lib/callees.ts";
import { requireFlags } from "./lib/flags.ts";
import { writeStepOutput } from "./lib/step-output.ts";
import { defineScript } from "./lib/script-ref.ts";
import { threadStandingOn } from "./lib/thread-standing.ts";

export interface DecideReaskArgs {
  "run-dir": string;
  /** `owner/repo`, for the thread the standing is read from. */
  repo: string;
  /** The node this run sits on — the issue's or the pull request's number. */
  node: string;
  /** This run's own id, from `github.run_id`: the one the claim it wrote carries. */
  run: string;
  "deadline-at": string;
  "min-budget-secs": string;
  "exit-code": string;
}

export const ref = defineScript<DecideReaskArgs>(import.meta.url);

/** Runs one of the sibling scripts the way the runner always has, inheriting output. */
function sibling(script: string, args: string[]): void {
  const run = spawnSync("bun", ["run", join(import.meta.dir, script), ...args], { stdio: "inherit" });
  if (run.status !== 0) {
    throw new Error(`decide-reask: ${script} exited ${run.status}`);
  }
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      "run-dir": { type: "string" },
      repo: { type: "string" },
      node: { type: "string" },
      run: { type: "string" },
      "deadline-at": { type: "string" },
      "min-budget-secs": { type: "string" },
      "exit-code": { type: "string" },
    },
  });
  requireFlags("decide-reask", ["run-dir", "repo", "node", "run", "deadline-at", "min-budget-secs", "exit-code"], values);

  const runDir = values["run-dir"]!;
  const session = join(runDir, "session.json");
  const sessionBefore = join(runDir, "session_before_reask.json");
  const output = join(runDir, "atomaton_output.txt");
  const problemFile = join(runDir, "ending-problem.txt");
  const peopleFile = join(runDir, "callees.json");
  const root = machineryRoot() ?? ".";
  const exitCode = values["exit-code"]!;

  // The two inputs the decision takes. The record is what the run left behind (the
  // session, the message it ended on, the ops log's progress); the standing is the
  // thread as it reads now, made by the read itself so a thread that moved while this
  // step started is not judged from a snapshot taken before it.
  const record = readRunRecord({
    session: existsSync(session) ? readFileSync(session, "utf8") : undefined,
    closingMessage: existsSync(output) ? readFileSync(output, "utf8") : "",
    resolveAgent: agentResolver(join(root, AGENT_DEFINITIONS_DIR)),
    humans: readCalleesFile(peopleFile).humans,
    exitCode,
    run: values.run!,
    changed: changedSoFar(join(runDir, "atomaton_ops.log")),
  });
  const standing = threadStandingOn({ repo: values.repo!, number: values.node! });

  let reask = decideReask({ standing, record });

  let budgetSecs = 0;
  let endingInvalid = false;
  let injected = false;

  if (reask !== "") {
    const { budget, floored } = agentBudget(Number(values["deadline-at"]), Date.now() / 1000, Number(values["min-budget-secs"]));
    if (floored) {
      // No time for a second turn. An ending that made no one clear call -- two
      // calls, or a call-shaped line no reader would start -- is posted with its calls
      // left as text, and the result comment says so -- see post-result-comment.ts's
      // --ending-invalid. A stalled run simply keeps the message it ended on, and a
      // loop abort keeps the ending and the verdict the session already holds, which
      // is what names the repeated call in its comment.
      if (reask === "ending") {
        console.error(`::warning::the closing message ${NOT_ONE_CALL}, and there is no time left to ask again; nothing it calls will be started`);
        endingInvalid = true;
      } else if (reask === "loop") {
        // The loop guard's verdict stays in the session, which is where
        // post-result-comment.ts reads it: a run that gets no second turn still
        // names the call that repeated in its comment.
        console.error("::warning::the loop guard stopped this run and there is no time left to ask again");
      } else {
        console.error("::warning::the run stopped on a sentence having changed nothing, and there is no time left to ask again");
      }
      reask = "";
    } else {
      budgetSecs = budget;
      // The session as the first turn left it, kept before the note goes in: the
      // second turn may die, and the ending this run actually had is the one above.
      copyFileSync(session, sessionBefore);
      if (reask === "ending") {
        console.error(`::warning::the closing message ${NOT_ONE_CALL}; asking for it again`);
        // The rejection names the calls, and the rule that decided the ending above is
        // the rule that writes them: `inject-ending-rejection.ts` reads this file and
        // puts its words in the session.
        writeFileSync(problemFile, endingCallProblem(record.calls) ?? "");
        sibling("inject-ending-rejection.ts", ["--session", session, "--problem-file", problemFile]);
      } else if (reask === "loop") {
        console.error("::warning::the loop guard stopped this run; asking for one more turn");
        sibling("inject-loop-continuation.ts", ["--session", session]);
      } else {
        console.error("::warning::the run stopped on a sentence having changed nothing; asking for it again");
        sibling("inject-stalled-continuation.ts", ["--session", session]);
      }
      injected = true;
    }
  }

  console.error(`decide-reask: reask=${reask || "none"} budget_secs=${budgetSecs} injected=${injected} ending_invalid=${endingInvalid}`);
  // The step's outputs, written by the script rather than captured out of its stdout:
  // the step that runs this is one command, and a value parsed out of a pipe is a
  // second spelling of every name below. `stdout` because the answer is also the
  // thing a person reads when running this by hand.
  writeStepOutput(
    { reask, reask_budget: budgetSecs, exit_code: exitCode, ending_invalid: endingInvalid },
    { stdout: true },
  );
}

if (import.meta.main) main();
