/**
 * record-gh-calls.ts — sum a job's `gh` call file into one `GhCallRecord`, and keep it.
 *
 * Run as a job's last step (`if: always()`). Prints
 * `[gh-calls] workflow=… job=… total=…`, then keeps the record one of two ways:
 *
 * - `--push true`: commits it to `atomaton-data` as `metrics/records/calls/<key>.json`.
 *   Only for jobs that may write the repository's contents and run no project command;
 *   `tests/contract/gh-call-steps.test.ts` holds the list.
 * - otherwise, or when that push fails: writes `gh-calls-<job>.json`, which the next
 *   step uploads as the artifact `gh-calls-<key>` for patrol to collect.
 *
 * The record also holds each MCP tool's calls, from that file and from its untrusted
 * sibling (`untrustedCallsFile`).
 *
 * Exits 0 whatever happens: a measurement must not fail the job it measures.
 *
 * Needs env `ATOMATON_GH_CALLS_FILE` (the file every process of the job appends to),
 * plus `GITHUB_RUN_ID`, `GITHUB_RUN_ATTEMPT`, `GITHUB_WORKFLOW`, `GITHUB_JOB`.
 *
 * Usage:
 *
 *   record-gh-calls.ts [--out-dir DIR] [--index N] [--push true]
 *
 * `--out-dir` defaults to the current directory. `--index` is a matrix job's
 * `strategy.job-index`: one job id runs once per entry, and each entry is its own record.
 */
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { readGhCallLines } from "../../adapters/github/gh-call-file.ts";
import { buildGhCallRecord, GH_CALLS_FILE_ENV, ghCallRecordLine, type GhCallRecord, untrustedCallsFile } from "../../domain/record/gh-calls.ts";
import { callKey, callRecordPath } from "../../domain/record/metric-records.ts";
import { commitDataChanges, type DataChanges } from "./lib/atomaton-data.ts";
import { defineScript } from "./lib/script-ref.ts";

/** CLI contract for this script, used by the `*.wac.ts` workflows to build a typed argv. */
export interface RecordGhCallsArgs {
  "out-dir"?: string;
  index?: string;
  /** `"true"` to push; any other value, or none, leaves an artifact. */
  push?: "true";
}

export const ref = defineScript<RecordGhCallsArgs>(import.meta.url);

/** The file the upload step picks up; the artifact's name, not this, carries the key. */
export function recordFileName(record: GhCallRecord): string {
  return `gh-calls-${record.job}.json`;
}

/** What `keepGhCallRecord` needs from outside, so a test can stand in for git and the disk. */
export interface KeepDeps {
  commit: (changes: DataChanges, message: string) => string | undefined;
  write: (path: string, content: string) => void;
  remove: (path: string) => void;
  log: (line: string) => void;
}

/**
 * One line of a failed save for the log. git's stderr opens with `To <remote>`, which
 * says nothing; the line that says why starts with `!`, `error:`, or `fatal:`.
 */
export function failureLine(why: string): string {
  const lines = why.split("\n");
  const first = lines[0] ?? "";
  const telling = lines.find((line) => /^\s*(!|error:|fatal:)/.test(line));
  return telling === undefined || telling === first ? first : `${first} / ${telling.trim()}`;
}

/**
 * Push the record when asked to, and leave the artifact's file when not or when the push
 * did not land. Returns where it went: `pushed`, or `artifact`.
 *
 * The file is written before the push and removed once it lands, not written after it
 * fails: a push that hangs is ended by the step's timeout, and nothing after that line
 * runs. A file left beside a push that did land is the same record under the same key,
 * which the collection counts once.
 *
 * A record whose key cannot be built (no run id in the environment) is never pushed: its
 * path would be one nothing can collect, and two such jobs would overwrite each other.
 */
export function keepGhCallRecord(
  record: GhCallRecord,
  options: { push: boolean; index?: string; outDir: string },
  deps: KeepDeps,
): "pushed" | "artifact" {
  const content = `${JSON.stringify(record)}\n`;
  const key = callKey({ runId: record.runId, attempt: record.attempt, job: record.job, index: options.index });
  const file = join(options.outDir, recordFileName(record));
  deps.write(file, content);
  if (options.push) {
    if (key === undefined) {
      deps.log(`[gh-calls] not pushed: no record key for run=${record.runId} attempt=${record.attempt} job=${record.job}; keeping an artifact`);
    } else {
      let why: string | undefined;
      try {
        why = deps.commit({ writes: [{ path: callRecordPath(key), content }] }, `atomaton: gh calls of ${key}`);
      } catch (error) {
        // A throw is a failed push too, and must not cost the record its artifact.
        why = (error as Error).message || "commit threw";
      }
      if (why === undefined) {
        deps.log(`[gh-calls] pushed ${callRecordPath(key)}`);
        try {
          deps.remove(file);
        } catch (error) {
          deps.log(`[gh-calls] could not remove the artifact's file; the collection counts it once: ${(error as Error).message}`);
        }
        return "pushed";
      }
      deps.log(`[gh-calls] push failed, keeping an artifact: ${failureLine(why)}`);
    }
  }
  return "artifact";
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { "out-dir": { type: "string" }, index: { type: "string" }, push: { type: "string" } },
  });
  try {
    const file = process.env[GH_CALLS_FILE_ENV];
    const lines = file ? readGhCallLines(file) : [];
    const untrusted = file ? readGhCallLines(untrustedCallsFile(file)) : [];
    const record = buildGhCallRecord(lines, process.env, new Date().toISOString(), untrusted);
    console.log(ghCallRecordLine(record));
    keepGhCallRecord(
      record,
      { push: values.push === "true", index: values.index, outDir: values["out-dir"] ?? "." },
      {
        commit: commitDataChanges,
        write: (path, content) => writeFileSync(path, content),
        remove: (path) => rmSync(path, { force: true }),
        log: (line) => console.log(line),
      },
    );
  } catch (error) {
    console.log(`[gh-calls] could not be recorded: ${(error as Error).message.split("\n")[0]}`);
  }
}

if (import.meta.main) main();
