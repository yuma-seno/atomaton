/**
 * gh-call-file.ts — the file a job's processes append their `gh` call counts to.
 *
 * The path is an env var rather than a convention so a child process (an MCP server
 * inherits the job's env) writes where its parent job reads. Unset means nobody
 * asked for a record, and nothing is written.
 */
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { GH_CALLS_FILE_ENV } from "../../domain/delivery/api-usage.ts";

/** Append one JSONL line. Never throws: a measurement must not fail the process it measures. */
export function appendGhCallLine(line: string, env: Readonly<Record<string, string | undefined>> = process.env): void {
  const file = env[GH_CALLS_FILE_ENV];
  if (!file) return;
  try {
    appendFileSync(file, `${line}\n`);
  } catch {
    // An unwritable file loses this process's counts; the stderr line still has them.
  }
}

/** The lines of the job's file; empty when there is none. */
export function readGhCallLines(file: string): string[] {
  return existsSync(file) ? readFileSync(file, "utf8").split("\n") : [];
}
