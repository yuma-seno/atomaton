/**
 * record-gh-calls.ts — sum a job's `gh` call file into one `GhCallRecord`.
 *
 * Run as a job's last step (`if: always()`). Prints
 * `[gh-calls] workflow=… job=… total=…` and writes `gh-calls-<job>.json`, which the
 * job uploads as an artifact named `gh-calls-<job>` (read back by
 * `lib/gh-call-records.ts`). Exits 0 whatever happens.
 *
 * Needs env `ATOMATON_GH_CALLS_FILE` (the file every process of the job appends to),
 * plus `GITHUB_RUN_ID`, `GITHUB_RUN_ATTEMPT`, `GITHUB_WORKFLOW`, `GITHUB_JOB`.
 *
 * Usage:
 *
 *   record-gh-calls.ts [--out-dir DIR]     (default: the current directory)
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { readGhCallLines } from "../../adapters/github/gh-call-file.ts";
import { buildGhCallRecord, GH_CALLS_FILE_ENV, ghCallRecordLine, type GhCallRecord } from "../../domain/delivery/api-usage.ts";
import { defineScript } from "./lib/script-ref.ts";

/** CLI contract for this script, used by the `*.wac.ts` workflows to build a typed argv. */
export interface RecordGhCallsArgs {
  "out-dir"?: string;
}

export const ref = defineScript<RecordGhCallsArgs>(import.meta.url);

/** The artifact file name for a job; the reader finds artifacts by this prefix. */
export function recordFileName(record: GhCallRecord): string {
  return `gh-calls-${record.job}.json`;
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { "out-dir": { type: "string" } } });
  try {
    const lines = readGhCallLines(process.env[GH_CALLS_FILE_ENV] ?? "");
    const record = buildGhCallRecord(lines, process.env, new Date().toISOString());
    console.log(ghCallRecordLine(record));
    writeFileSync(join(values["out-dir"] ?? ".", recordFileName(record)), `${JSON.stringify(record)}\n`);
  } catch (error) {
    console.log(`[gh-calls] could not be recorded: ${(error as Error).message.split("\n")[0]}`);
  }
}

if (import.meta.main) main();
