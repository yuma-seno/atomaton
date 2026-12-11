#!/usr/bin/env bun
/**
 * summarize-run.ts — write the step outputs the post steps consume, from the
 * run's own artifacts.
 *
 * ## What it is not, any more (#1122)
 *
 * Nothing here decides anything about the node. It used to publish four judgements of
 * that kind — `directive`, `readiness_blockers`, `readiness_unread` and `merged` — each
 * read from the run's own artifacts and each a claim about the thread: who the turn
 * hands to, what the head still owes, and whether a merge delivered the judgement. They
 * were read here, carried as step outputs, and consumed by two steps several steps
 * later, which is how a comment and a label came to describe different endings
 * (#1105). Those four are now answered where they belong: `directive` off the words the
 * result comment posts, and the rest off the canonical read at the moment of the
 * decision (`domain/work/turn-standing.ts`).
 *
 * What is left is what this run knows about ITSELF, and only because nothing on the
 * thread can know it before the comment exists:
 *
 *   - `result` — the report the comment will carry;
 *   - `ending_invalid` — whether the closing message broke the one-call rule, so
 *     nothing it named may be started and the comment says so;
 *   - `changed` — whether the run pushed, opened or merged anything. Written onto the
 *     thread as `atomaton:changed`, and counted from THERE by `domain/work/progress.ts`;
 *     this is the run's own record of its doing, not a judgement about the node.
 *
 * `result` keeps the random-delimiter form — a run's report can contain any string,
 * including one that looks like a delimiter.
 *
 * ## It runs for a run that died, too
 *
 * The step that calls this used to run it only when atoma exited with 0 or 2, so a hard
 * failure wrote none of these outputs and `changed` fell back to "no" — the result
 * comment then said `atomaton:changed=no` about a run that had pushed a commit and
 * opened a pull request before it died. The facts below are read from the run's own
 * log and output file, which exist either way.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { changedSoFar } from "./lib/agent-env.ts";
import { defineScript } from "./lib/script-ref.ts";
import { stepOutputPath, writeStepOutput } from "./lib/step-output.ts";

export interface SummarizeRunArgs {
  "run-dir": string;
  "ending-invalid": string;
}

export const ref = defineScript<SummarizeRunArgs>(import.meta.url);

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      "run-dir": { type: "string" },
      "ending-invalid": { type: "string" },
    },
  });
  const runDir = values["run-dir"];
  if (!runDir) {
    console.error("summarize-run: --run-dir is required");
    process.exit(2);
  }
  if (!stepOutputPath()) {
    console.error("summarize-run: GITHUB_OUTPUT is not set; there is nowhere to write the run's outputs");
    process.exit(2);
  }

  const endingInvalid = values["ending-invalid"] === "true";

  const outputFile = join(runDir, "atomaton_output.txt");
  const result = existsSync(outputFile) ? readFileSync(outputFile, "utf8") : "";
  // Store multiline result as a step output under a delimiter the agent's own output
  // cannot close; `writeStepOutput` draws it fresh each run.
  writeStepOutput({ result: { multiline: result } });

  // Whether the closing message's calls were refused, so the comment can say so and
  // nothing it named is started (`domain/work/ending-calls.ts`).
  writeStepOutput({ ending_invalid: endingInvalid });

  // Whether this run changed anything: the most direct signal of a chain that is
  // not getting anywhere. Written onto the thread by the comment, and counted from
  // there by `domain/work/progress.ts` — this is the run's own record of what it did,
  // which is the one thing no thread can know before the comment exists.
  writeStepOutput({ changed: changedSoFar(join(runDir, "atomaton_ops.log")) });
}

if (import.meta.main) main();
