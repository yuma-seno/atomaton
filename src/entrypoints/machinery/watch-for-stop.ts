#!/usr/bin/env bun
/**
 * watch-for-stop.ts — Poll an issue/PR for a stop request and, when one arrives,
 * create the file `atoma run --stop-file` is watching.
 *
 * Runs in the background for the length of the agent step and is killed with it.
 *
 * ## Why polling
 *
 * A stop is decided outside the job, and nothing outside a job can write into that
 * job's filesystem. Something inside has to go and look. GitHub has no push channel
 * a running job can subscribe to, so this is the only shape available, and its cost
 * is one API request per interval — around 110 for a full-length run.
 *
 * Each poll is a conditional request for the first page (`If-None-Match`, the ETag kept
 * in this process's memory); 304 means nothing changed. A full first page is the sign
 * of a thread that spans pages, and then every page is read, because a stop past the
 * first one has to be found and the ETag cannot see it (`stopRequestedSince`).
 *
 * ## Why it only looks at requests newer than the run
 *
 * A stop from last week is not a stop of this run. Without the cutoff, an issue that
 * was ever stopped could never be worked on again: every run would find the old
 * request on its first poll and stop before doing anything.
 *
 * ## Why it never fails the step
 *
 * It is a background process inside the step that runs the agent. Exiting non-zero
 * would say the run failed, and "GitHub returned a 502 while we were polling" is not
 * a failed run. A poll that cannot answer lets work continue, and is kept apart from
 * "no stop yet": failures in a row are logged, or a watcher that never reads the
 * thread looks exactly like a quiet one.
 *
 * Usage:
 *   watch-for-stop.ts --number N --stop-file PATH --since ISO8601 [--interval-seconds N]
 */
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { actorOfUserType } from "../../adapters/github/actor.ts";
import { gh, ghPaginated } from "../../adapters/github/gh.ts";
import { FREEZE_STOP_TAG, STOP_TAG } from "../../adapters/github/tags.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface WatchForStopArgs {
  number: string | number;
  "stop-file": string;
  /** ISO 8601. Requests at or before this instant belong to an earlier run. */
  since: string;
  "interval-seconds"?: string | number;
}

export const ref = defineScript<WatchForStopArgs>(import.meta.url);

/**
 * 30 seconds.
 *
 * The trade is between how long a person waits after typing `/stop` and how much of
 * the repository's hourly API budget one run spends. At 30 seconds a full-length run
 * costs about 110 requests against a 1000/hour limit, and a person waits at most half
 * a minute plus however long the agent's current tool call takes -- which is usually
 * the larger half.
 */
const DEFAULT_INTERVAL_SECONDS = 30;

export interface StopComment {
  body?: string;
  created_at?: string;
  /** Who wrote it, as the API reports it — read to tell the machinery's receipt from a person's prose. */
  user?: { type?: string } | null;
}

/**
 * Whether GitHub says a person wrote this comment.
 *
 * An ABSENT `user` is not a person here, and that is the one place this disagrees with
 * `actor.ts`'s direction on purpose. The read asks for whole comment objects rather than
 * a projection, so nothing in this file drops the field: when it is missing, or `null`
 * (a deleted account), the API has told us nothing about the author and the only
 * question left is which way to fall. Falling towards "not a person" keeps a stop
 * working, and losing one leaves a run nobody can interrupt — the same direction the
 * unparseable timestamp below takes. The tag itself is written only by the machinery
 * (`request-stop.ts`) in a comment `github-actions[bot]` posts.
 */
function writtenByPerson(comment: StopComment): boolean {
  // `?.` as well: one authorless comment must not throw the poll and leave the run unwatchable.
  return comment.user?.type !== undefined && actorOfUserType(comment.user.type) === "person";
}

/**
 * Whether any of these comments is a stop request belonging to this run.
 *
 * Exported for its test: the cutoff is the part that is easy to get subtly wrong, and
 * getting it wrong in the permissive direction means an issue that can never be
 * worked on again.
 */
export function stopRequested(comments: StopComment[], since: Date): boolean {
  return comments.some((c) => {
    // A stop tag counts only where the machinery is speaking, which is two questions.
    //
    // WHO: the receipt `request-stop.ts` posts is the machinery's; a person typing the
    // wire form into their own comment is writing about the format, and `/stop` is the
    // way to ask (#1192).
    //
    // WHERE: the notice that preserves a removed comment carries that comment verbatim,
    // and a stop tag inside the preserved text is the DELETED author's words on a notice
    // whose own line says the comment will not be acted on -- acting on it would stop a
    // run the notice told somebody would keep going. Preserved text is always fenced
    // (`adapters/github/removed-comment.ts`), so the prose is the machinery's own
    // speech.
    //
    // Not `isQuotation`: a stop RECEIPT quotes the removed comment too, and its stop tag
    // is in its prose. Refusing every body that quotes anybody made `/stop` + `/reviewer`
    // delete the comment, say the run would stop, and leave the run going (#297).
    if (writtenByPerson(c)) return false;
    if (!STOP_TAG.hasProse(c.body ?? "") && !FREEZE_STOP_TAG.hasProse(c.body ?? "")) return false;
    const at = c.created_at ? Date.parse(c.created_at) : NaN;
    // An unparseable timestamp is not a reason to ignore a stop somebody asked for.
    // The failure it risks -- stopping one run early -- is recoverable by a comment;
    // the other direction is a run nobody can interrupt.
    return Number.isNaN(at) || at > since.getTime();
  });
}

/**
 * Whether a stop request has been posted since `since` — reading every page of the delta.
 *
 * `?since=` is the API's own answer to "anything NEW since this run started", and it is
 * still a LIST: GitHub returns it in pages, a hundred comments at a time. Reading one
 * page left the run unstoppable exactly when the issue was busiest — a `/stop` written
 * after the first page sat on a page nobody fetched, and the run continued to its
 * time limit.
 *
 * A read that fails answers `unreadable` with why, never a throw: the next poll asks
 * again, and a 502 while polling is not a failed run.
 *
 * Exported for its test: the paging and the failure answer are the two things here that
 * are invisible from the loop that calls it.
 */
export function stopRequestedSince(
  repo: string,
  number: string,
  since: Date,
  memory: { etag?: string } = {},
): StopReading {
  const url = `repos/${repo}/issues/${number}/comments?per_page=100&since=${encodeURIComponent(since.toISOString())}`;
  try {
    // `-i` because the ETag is a response header. A 304 is answered without a body, and
    // is the whole point: an unchanged thread is the common poll, and a conditional
    // request that answers 304 is not charged to the rate limit (see #1648).
    const conditional = memory.etag === undefined ? [] : ["-H", `If-None-Match: ${memory.etag}`];
    const { stdout, stderr } = gh("api", "-i", ...conditional, url);
    // The exit code is not read: `gh` exits non-zero for a 304, which is an answer here.
    const response = parseHttpResponse(stdout);
    if (response === null) return unreadable(stderr.trim() || "no HTTP response");
    if (response.status === 304) return { state: "none" };
    if (response.status !== 200) return unreadable(`HTTP ${response.status}`);

    const page = JSON.parse(response.body) as StopComment[];
    // The ETag covers page one only. A full page means newer comments may sit on a page
    // whose change this ETag cannot see, so such a poll is never skipped.
    if (page.length >= 100) {
      delete memory.etag;
      return reading(stopRequested(ghPaginated<StopComment>("api", url), since));
    }
    if (response.etag !== undefined) memory.etag = response.etag;
    return reading(stopRequested(page, since));
  } catch (error) {
    return unreadable(error instanceof Error ? error.message : String(error));
  }
}

export type StopReading = { state: "stop" } | { state: "none" } | { state: "unreadable"; reason: string };

const reading = (stop: boolean): StopReading => ({ state: stop ? "stop" : "none" });
const unreadable = (reason: string): StopReading => ({ state: "unreadable", reason });

/** Poll until a read finds a stop, saying so when reads keep failing. */
export async function pollUntilStopped(
  read: () => StopReading,
  wait: () => Promise<unknown>,
  log: (line: string) => void,
): Promise<void> {
  let failures = 0;
  for (;;) {
    await wait();
    const answer = read();
    if (answer.state === "unreadable") {
      failures += 1;
      // One failure is noise the next poll repairs; a run of them is not.
      if (failures >= 2) log(`could not read the thread ${failures} times in a row: ${answer.reason}`);
      continue;
    }
    if (failures >= 2) log(`reading the thread again after ${failures} failures`);
    failures = 0;
    if (answer.state === "stop") return;
  }
}

/** The status, ETag and body of `gh api -i` output; `null` when it is not an HTTP response. */
export function parseHttpResponse(
  output: string,
): { status: number; etag?: string; body: string } | null {
  const split = output.search(/\r?\n\r?\n/);
  const head = split === -1 ? output : output.slice(0, split);
  const body = split === -1 ? "" : output.slice(split).trim();
  const status = /^HTTP\/\S+\s+(\d{3})/.exec(head)?.[1];
  if (status === undefined) return null;
  const etag = /^etag:\s*(.+?)\s*$/im.exec(head)?.[1];
  return { status: Number(status), ...(etag === undefined ? {} : { etag }), body };
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: {
      number: { type: "string" },
      "stop-file": { type: "string" },
      since: { type: "string" },
      "interval-seconds": { type: "string" },
    },
  });

  if (!values.number || !values["stop-file"] || !values.since) {
    console.error("usage: watch-for-stop.ts --number N --stop-file PATH --since ISO8601");
    process.exit(2);
  }

  const repo = process.env.GITHUB_REPOSITORY ?? "";
  const since = new Date(values.since);
  const intervalMs = (Number(values["interval-seconds"]) || DEFAULT_INTERVAL_SECONDS) * 1000;

  console.error(`Watching #${values.number} for a stop request since ${since.toISOString()}`);

  const memory: { etag?: string } = {};
  await pollUntilStopped(
    () => stopRequestedSince(repo, String(values.number), since, memory),
    () => Bun.sleep(intervalMs),
    (line) => console.error(line),
  );
  // Content, not an empty file: a person reading the run's directory afterwards
  // should find out why the run stopped without having to know what the path means.
  writeFileSync(values["stop-file"], `stop requested on #${values.number}\n`);
  console.error(`Stop request found; wrote ${values["stop-file"]}`);
}

if (import.meta.main) await main();
