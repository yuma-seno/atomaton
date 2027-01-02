#!/usr/bin/env bun
/**
 * ask-again.ts — the one second turn a run is allowed, run on the reason
 * `decide-reask.ts` decided and the note it already put in the session.
 *
 * ## Why this is a script of its own
 *
 * atoma reads the credentials file and deletes it before starting any tool server
 * — deliberate, tested, and what keeps the file and the servers from ever
 * coexisting — so the file this run wrote is gone once the first turn is over. A
 * second turn therefore needs a second file, and only a step holding the values can
 * write one. The decision step holds none, by the same rule that keeps them out of
 * "Run agent"; the step that calls this writes a fresh file and holds the values for
 * its own length. See the step's comment for what that window costs.
 *
 * ## What it carries
 *
 * Everything that has to happen after the note went in: the launch, the closing
 * check on the second message (a second message is a closing message too, whoever
 * asked for it), what a person's stop during the ask means, and the restore that
 * keeps the first turn's ending when the second attempt dies without one. The
 * decision itself stays in `decide-reask.ts`, so "two turns, no more" is held in
 * one file.
 *
 * Prints `exit_code=` and `ending_invalid=` to stdout. The caller's step writes both
 * into its outputs, and the ending classification reads them there.
 */
import { BUN_ISOLATION_FLAGS } from "../../domain/machinery/bun-isolation.ts";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { AGENT_DEFINITIONS_DIR } from "../../domain/machinery/machinery-layout.ts";
import { NOT_ONE_CALL } from "../../domain/work/ending-calls.ts";
import { machineryRoot } from "../../adapters/runner/machinery.ts";
import { buildAgentEnv } from "./lib/agent-env.ts";
import { launchAtoma, STOPPED, STOP_WATCH_LOG } from "./lib/atoma-launch.ts";
import { requireFlags } from "./lib/flags.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface AskAgainArgs {
  "run-dir": string;
  "tool-cache": string;
  "tools-file": string;
  "credentials-file": string;
  "stop-file": string;
  reask: string;
  "budget-secs": string;
  "exit-code": string;
}

export const ref = defineScript<AskAgainArgs>(import.meta.url);

/**
 * The first turn's report with `again` after it, one blank line between them, or
 * `again` alone when there is no report to stand beside. Trailing blank lines of the
 * report go, so the seam is one blank line rather than however many the first turn's
 * file ended with.
 */
function beside(firstFile: string, again: string): string {
  const first = (existsSync(firstFile) ? readFileSync(firstFile, "utf8") : "").replace(/\s+$/, "");
  return first.length > 0 ? `${first}\n\n${again}` : again;
}

/** Runs one of the sibling scripts the way the runner always has, inheriting output. */
function sibling(script: string, args: string[]): void {
  const run = spawnSync("bun", [...BUN_ISOLATION_FLAGS, "run", join(import.meta.dir, script), ...args], { stdio: "inherit" });
  if (run.status !== 0) {
    throw new Error(`ask-again: ${script} exited ${run.status}`);
  }
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      "run-dir": { type: "string" },
      "tool-cache": { type: "string" },
      "tools-file": { type: "string" },
      "credentials-file": { type: "string" },
      "stop-file": { type: "string" },
      reask: { type: "string" },
      "budget-secs": { type: "string" },
      "exit-code": { type: "string" },
    },
  });
  requireFlags(
    "ask-again",
    ["run-dir", "tool-cache", "tools-file", "credentials-file", "stop-file", "reask", "budget-secs", "exit-code"],
    values,
  );

  const runDir = values["run-dir"]!;
  const session = join(runDir, "session.json");
  const sessionBefore = join(runDir, "session_before_reask.json");
  const output = join(runDir, "atomaton_output.txt");
  const outputAgain = join(runDir, "atomaton_output_again.txt");
  const problemFile = join(runDir, "ending-problem.txt");
  const routeFile = join(runDir, "ending-route.txt");
  const peopleFile = join(runDir, "callees.json");
  const stopFile = values["stop-file"]!;
  const root = machineryRoot() ?? ".";
  const reask = values.reask!;

  const checkArgs = ["--output-file", output, "--def-dir", join(root, AGENT_DEFINITIONS_DIR), "--problem-file", problemFile, "--people-file", peopleFile];

  // The launch builds `--agent-def .../<agent>.md`, so an empty name is a path to a
  // file that cannot exist -- atoma would die on a missing definition instead of
  // asking anything, and the run would look as though it had tried. The step hands
  // this in from the same value the first turn used.
  const agent = process.env.AGENT ?? "";
  if (agent === "") {
    console.error("ask-again: AGENT is empty; the second turn would have no agent definition to run");
    process.exit(2);
  }

  let exitCode = values["exit-code"]!;
  // Nothing upstream can hand this in as refused: an ending whose calls were refused
  // for want of time is never asked, and the first ending survives only when the
  // second attempt dies without one -- which is the branch below that says so.
  let endingInvalid = false;

  // No prompt: the note is a user message in the session now, and a run with
  // no prompt source continues from the session -- the documented path, and
  // the reason this does not use `--prompt-file`.
  const secondExit = await launchAtoma({
    agent,
    machineryRoot: root,
    toolsFile: values["tools-file"]!,
    credentialsFile: values["credentials-file"]!,
    stopFile,
    stopWatchLog: join(runDir, STOP_WATCH_LOG),
    session,
    logsFile: join(runDir, "atomaton_logs.txt"),
    appendLogs: true,
    envEntries: buildAgentEnv(process.env, {
      toolCache: values["tool-cache"]!,
      runDir,
    }),
    outFile: outputAgain,
    budgetSecs: Number(values["budget-secs"]),
  });

  if (secondExit === 0 && existsSync(outputAgain) && readFileSync(outputAgain, "utf8").length > 0) {
    const again = readFileSync(outputAgain, "utf8");
    // The second turn's message replaces the first. Both reasons that ask for a turn
    // are a fault in the first message — an ending that called two things or a line no
    // reader could start, and a turn the loop guard abandoned — so publishing the first
    // beside the second would publish the fault rather than the answer.
    writeFileSync(output, again);
    rmSync(outputAgain, { force: true });
    // The exit code published below is the second turn's: `ending` arrives at 0 already,
    // while a loop abort's own exit would describe the run by the turn that was
    // abandoned rather than by the one whose report is being published.
    exitCode = "0";
    // The second message is a closing message too, whichever reason asked for
    // it, so it gets the same check. It is not asked again: one extra turn is
    // the bound.
    sibling("check-ending.ts", checkArgs);
    if (readFileSync(problemFile, "utf8").length > 0) {
      console.error(`::warning::the closing message still ${NOT_ONE_CALL}; nothing it calls will be started`);
      endingInvalid = true;
      writeFileSync(routeFile, "asked-again-still-invalid");
    }
  } else if (existsSync(stopFile)) {
    // The person stopped while the machinery was asking again. That outranks the
    // retry: the run ends on a stop, and what the second attempt wrote -- often a
    // fragment, sometimes nothing -- is published beside the first turn's report
    // rather than over it. A stop ends the turn; it does not unsay the report the
    // run already delivered, and replacing it left the thread with the fragment.
    // `STOPPED` stays itself: atoma was ended from outside, so nothing downstream
    // may take the session's last record for this turn's.
    exitCode = secondExit === STOPPED ? String(STOPPED) : "2";
    const stopped = existsSync(outputAgain) ? readFileSync(outputAgain, "utf8") : "";
    if (stopped.length > 0) writeFileSync(output, beside(output, stopped));
    rmSync(outputAgain, { force: true });
  } else {
    // The second attempt failed or was cut off without the person asking. The
    // first run's ending is the one this run actually had, so put the session
    // back as it was. An ending that broke the rule keeps its calls refused.
    copyFileSync(sessionBefore, session);
    if (reask === "ending") {
      endingInvalid = true;
      writeFileSync(routeFile, "asked-again-failed");
    }
    rmSync(outputAgain, { force: true });
  }

  console.error(`ask-again: exit_code=${exitCode} ending_invalid=${endingInvalid}`);
  process.stdout.write(`exit_code=${exitCode}\nending_invalid=${endingInvalid}\n`);
}

if (import.meta.main) await main();
