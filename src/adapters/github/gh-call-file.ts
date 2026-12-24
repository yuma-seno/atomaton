/**
 * gh-call-file.ts — the file a job's processes append their `gh` call counts to.
 *
 * The path is an env var rather than a convention so a child process (an MCP server
 * inherits the job's env) writes where its parent job reads. Unset means nobody
 * asked for a record, and nothing is written.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { GH_CALLS_FILE_ENV, ghCallLine, untrustedCallsFile } from "../../domain/record/gh-calls.ts";

/** Append one JSONL line. Never throws: a measurement must not fail the process it measures. */
export function appendGhCallLine(line: string, env: Readonly<Record<string, string | undefined>> = process.env): void {
  const file = env[GH_CALLS_FILE_ENV];
  // An unwritable file loses this process's counts; the stderr line still has them.
  if (file) tryAppend(file, line);
}

function tryAppend(file: string, line: string): boolean {
  try {
    appendFileSync(file, `${line}\n`);
    return true;
  } catch {
    return false;
  }
}

/** A store per call rather than a variable, so calls that overlap keep their own name. */
const toolCall = new AsyncLocalStorage<string>();

/** The MCP tool whose call is running here, if one is. */
export function currentTool(): string | undefined {
  return toolCall.getStore();
}

/**
 * Run one MCP tool call: record that `tool` was called, and give its name to every `gh`
 * call `fn` makes. Recorded on arrival, since a server is stopped with SIGKILL.
 */
export function runAsToolCall<T>(tool: string, fn: () => T, env: Readonly<Record<string, string | undefined>> = process.env): T {
  const file = env[GH_CALLS_FILE_ENV];
  const line = ghCallLine({ toolCall: tool });
  if (file && !tryAppend(file, line)) tryAppend(untrustedCallsFile(file), line);
  return toolCall.run(tool, fn);
}

/** The lines of the job's file; empty when there is none. */
export function readGhCallLines(file: string): string[] {
  return existsSync(file) ? readFileSync(file, "utf8").split("\n") : [];
}
