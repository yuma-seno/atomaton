/**
 * collect-metrics.ts — bring the metrics records into the ledger on `atomaton-data`, a
 * little at a time, from the patrol.
 *
 * The metrics report used to read everything it shows every time it ran: every comment
 * of the repository for the token lines, and every `gh-calls-*` artifact of the last six
 * hours. Each of those reads is a call against the quota the report measures. This reads
 * only what is new since the last collection (`metrics/collect-state.json`'s `since`) and
 * adds it to today's ledger file (`metrics/ledger/<YYYY-MM-DD>.json`), so the report can
 * read the ledger instead of the API.
 *
 * ## One day per file
 *
 * A file rewritten on every collection is stored again in the branch's history every
 * time. One file per UTC day keeps that copy the size of a day -- about a megabyte at
 * the end of a busy one -- where a month's file would be thirty times that, rewritten
 * just as often. Earlier days are read, for the keys they hold, and never written.
 *
 * ## What it reads
 *
 * - the record files jobs committed (`metrics/records/`), which it folds into the ledger
 *   and removes in the same commit;
 * - the token line of every comment updated since `since`;
 * - the artifacts listed since `since`, less those whose key some day already holds;
 * - on the first collection only, the call records the report cached in `rows.json`,
 *   because the artifacts they came from are listed from six hours back and no further.
 *
 * `domain/record/collect.ts` decides all of it; this file is the reading and writing.
 *
 * ## When it fails
 *
 * A read that does not finish (a comment page, a listing page) does not move `since`,
 * so the next collection reads it again; what was read is still kept. A ledger file of
 * today that cannot be read stops the collection: writing over it would lose its records.
 * Exit 1 when nothing could be kept, 0 otherwise -- the log says what was missed.
 *
 * Usage:
 *
 *   collect-metrics.ts
 */
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { downloadArtifact, listArtifactPage, type ArtifactPage } from "../../adapters/github/artifacts.ts";
import { commentsUpdatedSince } from "../../adapters/github/repo-comments.ts";
import {
  MAX_LIST_PAGES,
  type ListedArtifact,
  type RepoComment,
  absorbCachedCalls,
  absorbComments,
  absorbFiles,
  artifactRecord,
  heldDays,
  heldKeys,
  listingEnds,
  listingFrom,
  nextSince,
  pickArtifacts,
  readStart,
} from "../../domain/record/collect.ts";
import {
  CALL_RECORDS_DIR,
  COLLECT_STATE_PATH,
  type Ledger,
  ROWS_PATH,
  TOKEN_RECORDS_DIR,
  emptyLedger,
  ledgerDay,
  ledgerPath,
  parseCollectState,
  parseLedger,
} from "../../domain/record/metric-records.ts";
import { type DataChanges, commitDataChanges, fetchDataTip, readDataFiles } from "./lib/atomaton-data.ts";
import { defineScript } from "./lib/script-ref.ts";
import { zipRawEntries } from "./lib/zip-read.ts";

/** No arguments: everything it needs is on `atomaton-data` and behind the token. */
export type CollectMetricsArgs = Record<never, never>;

export const ref = defineScript<CollectMetricsArgs>(import.meta.url);

/** What the collection reaches outside itself, so a test can stand in for each. */
export interface CollectIo {
  now(): number;
  fetchTip(): ReturnType<typeof fetchDataTip>;
  readFiles(pathspecs: readonly string[]): ReturnType<typeof readDataFiles>;
  /** Throws when a page cannot be read. */
  comments(since: string | undefined): RepoComment[];
  /** Throws when the page cannot be read. */
  listPage(page: number): ArtifactPage;
  download(id: number): Uint8Array | null;
  commit(changes: DataChanges, message: string): string | undefined;
  log(message: string): void;
}

const io: CollectIo = {
  now: () => Date.now(),
  fetchTip: fetchDataTip,
  readFiles: readDataFiles,
  comments: commentsUpdatedSince,
  listPage: listArtifactPage,
  download: downloadArtifact,
  commit: commitDataChanges,
  log: (message) => console.log(`[collect-metrics] ${message}`),
};

/** The `.json` members of an artifact's zip, as text; undefined when it is not a zip. */
function zipTexts(bytes: Uint8Array): string[] | undefined {
  const dir = mkdtempSync(join(tmpdir(), "gh-calls-"));
  try {
    const zip = join(dir, "artifact.zip");
    writeFileSync(zip, bytes);
    const read = zipRawEntries(zip);
    if ("why" in read) return undefined;
    return [...read.entries].filter(([name]) => name.endsWith(".json")).map(([, content]) => new TextDecoder().decode(content));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const message = (error: unknown) => (error as Error).message.split("\n")[0];

/** One collection. The exit code: 1 when nothing could be kept. */
export function collect(io: CollectIo): number {
  const t0 = io.now();
  const tip = io.fetchTip();
  if (tip.kind === "failed") {
    io.log(tip.why);
    return 1;
  }

  // Every day a read can reach back into, for the keys it holds; only today's is written.
  const today = ledgerDay(t0);
  const days = heldDays(t0);
  const read = tip.kind === "absent" ? { files: [] } : io.readFiles([TOKEN_RECORDS_DIR, CALL_RECORDS_DIR, COLLECT_STATE_PATH, ...days.map(ledgerPath)]);
  if ("why" in read) {
    io.log(read.why);
    return 1;
  }
  const byPath = new Map(read.files.map((f) => [f.path, f.content]));

  const earlier: Ledger[] = [];
  let ledger = emptyLedger();
  for (const day of days) {
    const text = byPath.get(ledgerPath(day));
    if (text === undefined) continue;
    const parsed = parseLedger(text);
    if (parsed === undefined && day === today) {
      io.log(`${ledgerPath(day)} cannot be read as a ledger; not writing over it.`);
      return 1;
    }
    if (parsed === undefined) io.log(`${ledgerPath(day)} cannot be read as a ledger; its keys are not known to this collection.`);
    else if (day === today) ledger = parsed;
    else earlier.push(parsed);
  }
  const held = heldKeys(earlier);

  // No state is a first collection. A state that cannot be read is not: it reads from a
  // day back rather than from the beginning, and does not take the report's cache again.
  const stateText = byPath.get(COLLECT_STATE_PATH);
  const first = stateText === undefined;
  const state = first ? {} : parseCollectState(stateText);
  if (state === undefined) io.log(`${COLLECT_STATE_PATH} cannot be read; reading from a day back.`);
  const since = state === undefined ? new Date(0).toISOString() : state.since;
  const start = readStart(since, t0);
  const startIso = start.since === undefined ? undefined : new Date(start.since).toISOString();
  if (start.clamped && state !== undefined) io.log(`since ${since} is more than a day back; reading from ${startIso}.`);

  let added = 0;
  if (first) {
    const rows = tip.kind === "absent" ? { files: [] } : io.readFiles([ROWS_PATH]);
    if ("why" in rows) {
      // Writing the state now would make the next collection a later one, and the cache would never be read.
      io.log(`the report's cache could not be read; the next collection is the first again: ${rows.why}`);
      return 1;
    }
    const text = rows.files[0]?.content;
    if (text !== undefined) {
      const cached = absorbCachedCalls(ledger, held, text);
      added += cached.added;
      io.log(`first collection: ${cached.added} call records from the report's cache${cached.dropped > 0 ? `, ${cached.dropped} dropped` : ""}.`);
    }
  }

  const files = read.files.filter((f) => f.path.startsWith(`${TOKEN_RECORDS_DIR}/`) || f.path.startsWith(`${CALL_RECORDS_DIR}/`));
  const absorbed = absorbFiles(ledger, held, files);
  added += absorbed.added;
  for (const path of absorbed.rejected) io.log(`${path} is not a record; left where it is.`);

  let complete = true;
  try {
    added += absorbComments(ledger, held, io.comments(startIso));
  } catch (error) {
    complete = false;
    io.log(`the comments could not be read; the next collection reads them again: ${message(error)}`);
  }

  const from = listingFrom(start.since, t0);
  const listed: ListedArtifact[] = [];
  let ended = false;
  for (let page = 1; page <= MAX_LIST_PAGES && !ended; page++) {
    try {
      const got = io.listPage(page);
      listed.push(...got.artifacts);
      ended = listingEnds(got.artifacts, got.last, from);
    } catch (error) {
      io.log(`the artifacts could not be listed past page ${page - 1}: ${message(error)}`);
      break;
    }
  }
  if (!ended) {
    complete = false;
    io.log(`the artifact listing did not reach ${new Date(from).toISOString()}; the next collection lists from the same point.`);
  }

  const picked = pickArtifacts(heldKeys([held, ledger]), listed, from);
  for (const a of picked.refused) io.log(`${a.name} (artifact ${a.id}) was uploaded by run ${a.runId}, not the run its name says; not read.`);
  const unread = [...picked.unread];
  for (const { key, artifact } of picked.take) {
    const bytes = io.download(artifact.id);
    if (bytes === null) {
      unread.push(artifact);
      continue;
    }
    const texts = zipTexts(bytes);
    const record = texts === undefined ? undefined : artifactRecord(key, texts);
    if (record === undefined) {
      io.log(`${artifact.name} (artifact ${artifact.id}) does not hold one call record; dropped.`);
      continue;
    }
    ledger.calls[key] = record;
    added++;
  }

  const next = nextSince({ since: start.since, t0, complete, unread });
  const nextIso = next.since === undefined ? undefined : new Date(next.since).toISOString();
  for (const a of next.givenUp) io.log(`${a.name} (artifact ${a.id}) could not be downloaded for a day; given up.`);

  const writes: { path: string; content: string }[] = [];
  if (added > 0) writes.push({ path: ledgerPath(today), content: `${JSON.stringify(ledger)}\n` });
  if (first || nextIso !== since) writes.push({ path: COLLECT_STATE_PATH, content: `${JSON.stringify(nextIso === undefined ? {} : { since: nextIso })}\n` });
  if (writes.length === 0 && absorbed.folded.length === 0) {
    io.log("nothing new.");
    return 0;
  }
  const why = io.commit(
    { writes, deletes: absorbed.folded },
    `atomaton: collect ${added} metric records, fold ${absorbed.folded.length} record files`,
  );
  if (why !== undefined) {
    io.log(`could not commit the collection; the next one reads the same again: ${why}`);
    return 1;
  }
  io.log(`${added} records into ${ledgerPath(today)}, ${absorbed.folded.length} record files folded, ${unread.length} artifacts left for later; next from ${nextIso ?? "the beginning"}.`);
  return 0;
}

if (import.meta.main) process.exit(collect(io));
