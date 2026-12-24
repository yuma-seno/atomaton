/**
 * metric-records.ts — the metric records on `atomaton-data`, and the ledger they end up in.
 *
 * Each run adds a file of its own, so no two writers touch one path. The patrol folds the
 * files into the ledger and removes them in the same commit; a report reads the ledger
 * and whatever files are left. Both go through `reconcile`, which joins them by key, so a
 * record seen in two places is one record.
 *
 * The ledger is one file per UTC day, and the patrol only ever rewrites the current day's.
 * A file rewritten every half hour stays in the branch's history once per rewrite, so the
 * file that is rewritten has to stay small: a day's records are about a megabyte, where a
 * month's would be tens of megabytes written forty-eight times a day. A record goes into
 * the day it was collected on, not the day it happened, so a late record never reopens a
 * past day. The same key can therefore turn up in two days' files; a reader joins the
 * files by key like everything else here.
 *
 * | path                                | written by          | key                   |
 * | ----------------------------------- | ------------------- | --------------------- |
 * | `metrics/records/tokens/<key>.json` | the runner job      | the result comment id |
 * | `metrics/records/calls/<key>.json`  | a job that may push | `callKey`             |
 * | `metrics/ledger/<YYYY-MM-DD>.json`  | the patrol only     | both of the above     |
 * | `metrics/collect-state.json`        | the patrol only     | -                     |
 */
import { type GhCallRecord, LIMIT_BUCKETS, LIMIT_TOKENS, type LimitReading, TOOL_NAME, UNTRUSTED_SUFFIX } from "./gh-calls.ts";
import type { TokenRecord } from "./metrics.ts";

export const LEDGER_DIR = "metrics/ledger";
export const COLLECT_STATE_PATH = "metrics/collect-state.json";
/**
 * The metrics report's rows: one per session, with its runs and its call tallies -- the
 * same data the report summarises, for the slice nobody has thought of yet. The report used
 * to cache the call records in it too; it carries them over until a ledger exists, and the
 * first collection takes them.
 */
export const ROWS_PATH = "metrics/rows.json";
export const TOKEN_RECORDS_DIR = "metrics/records/tokens";
export const CALL_RECORDS_DIR = "metrics/records/calls";

/** Every `gh-calls-*` artifact name starts with this, whatever follows. */
export const GH_CALLS_ARTIFACT_PREFIX = "gh-calls-";

/** One day's file of the ledger. */
export interface Ledger {
  /** Result comment id -> what that run reported. */
  tokens: Record<string, TokenRecord>;
  /** `callKey` -> what that job asked GitHub for. */
  calls: Record<string, GhCallRecord>;
}

export const emptyLedger = (): Ledger => ({ tokens: {}, calls: {} });

/** The UTC day a time falls on, as the ledger names its files. */
export function ledgerDay(ms: number): string {
  // The UTC calendar day, by arithmetic: domain/ is handed times, it does not make Dates.
  // Days since 1970-01-01 to a civil date (Howard Hinnant's `civil_from_days`).
  const z = Math.floor(ms / 86_400_000) + 719_468;
  const era = Math.floor(z / 146_097);
  const doe = z - era * 146_097;
  const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36_524) - Math.floor(doe / 146_096)) / 365);
  const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
  const month = mp < 10 ? mp + 3 : mp - 9;
  const year = yoe + era * 400 + (month <= 2 ? 1 : 0);
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
export const ledgerPath = (day: string): string => `${LEDGER_DIR}/${day}.json`;

/** Where the patrol's next read starts from. */
export interface CollectState {
  /** ISO. Absent before the first collection, which reads every comment. */
  since?: string;
}

/** A comment id as a key. Anything but digits is refused, so it cannot name another path. */
export function tokenKey(commentId: string): string | undefined {
  return /^\d+$/.test(commentId) ? commentId : undefined;
}

/** The parts of a call key that can be read back out of it. */
export interface CallKey {
  key: string;
  runId: string;
  attempt: string;
}

/**
 * `<runId>-<attempt>-<job>[-<index>]`. The job id and the index are not split apart again:
 * a job id may itself end in `-<digits>`.
 */
const CALL_KEY = /^(\d+)-(\d+)-[A-Za-z_][A-Za-z0-9_-]*$/;

export function parseCallKey(key: string): CallKey | undefined {
  const match = CALL_KEY.exec(key);
  return match ? { key, runId: match[1]!, attempt: match[2]! } : undefined;
}

/**
 * The key of one job of one run attempt, or undefined when a part is missing or malformed.
 * `index` is `strategy.job-index`, required in a matrix: its jobs share one `GITHUB_JOB`.
 */
export function callKey(job: { runId: string; attempt: string; job: string; index?: string | number }): string | undefined {
  const suffix = job.index === undefined || job.index === "" ? "" : `-${job.index}`;
  return parseCallKey(`${job.runId}-${job.attempt}-${job.job}${suffix}`)?.key;
}

export const tokenRecordPath = (key: string): string => `${TOKEN_RECORDS_DIR}/${key}.json`;
export const callRecordPath = (key: string): string => `${CALL_RECORDS_DIR}/${key}.json`;

/** The artifact a job that does not push leaves. The key is in the name, so a listing says what is already held. */
export const callsArtifactName = (key: string): string => `${GH_CALLS_ARTIFACT_PREFIX}${key}`;

/** The key out of an artifact name; undefined for any other artifact, including one named without a key. */
export function parseCallsArtifactName(name: string): CallKey | undefined {
  return name.startsWith(GH_CALLS_ARTIFACT_PREFIX) ? parseCallKey(name.slice(GH_CALLS_ARTIFACT_PREFIX.length)) : undefined;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;

function jsonObject(text: string): Record<string, unknown> | undefined {
  try {
    const value: unknown = JSON.parse(text);
    return isObject(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

/** A token record file, or undefined when it is not one. Only the known fields are carried. */
export function parseTokenRecord(text: string): TokenRecord | undefined {
  const v = jsonObject(text);
  if (!v) return undefined;
  const { issue, total, prompt, completion, cached, at } = v;
  if (!isCount(issue) || !isCount(total) || !isCount(prompt) || !isCount(completion)) return undefined;
  if (cached !== undefined && !isCount(cached)) return undefined;
  if (at !== undefined && typeof at !== "string") return undefined;
  return { issue, total, prompt, completion, ...(cached === undefined ? {} : { cached }), ...(at === undefined ? {} : { at }) };
}

/**
 * A call record from a file or an artifact, or undefined when it is not one.
 *
 * The content is not trusted: a job that runs a pull request's code can write anything
 * into its artifact. `runId` and `attempt` therefore come from the key, not the text.
 */
export function parseCallRecord(key: string, text: string): GhCallRecord | undefined {
  const id = parseCallKey(key);
  const v = jsonObject(text);
  if (!id || !v) return undefined;
  const { workflow, job, at, counts, coreUsed, notModified, graphqlUsed, limits } = v;
  if (typeof workflow !== "string" || typeof job !== "string" || typeof at !== "string") return undefined;
  if (!isObject(counts) || !Object.values(counts).every(isCount)) return undefined;
  const record: GhCallRecord = { runId: id.runId, attempt: id.attempt, workflow, job, at, counts: counts as Record<string, number> };
  if (isObject(coreUsed)) record.coreUsed = startEnd(coreUsed);
  // Both written since conditional reads (`adapters/github/gh-conditional.ts`); older records have neither.
  if (isCount(notModified) && notModified > 0) record.notModified = notModified;
  if (isObject(graphqlUsed)) record.graphqlUsed = startEnd(graphqlUsed);
  const tools = toolUsages(v.tools);
  if (tools) record.tools = tools;
  const readings = Array.isArray(limits) ? limits.flatMap(limitReading) : [];
  if (readings.length > 0) record.limits = readings;
  return record;
}

/** The entries of `tools` that are well formed; older records have none. */
function toolUsages(value: unknown): GhCallRecord["tools"] {
  if (!isObject(value)) return undefined;
  const tools: NonNullable<GhCallRecord["tools"]> = {};
  for (const [name, used] of Object.entries(value)) {
    const bare = name.endsWith(UNTRUSTED_SUFFIX) ? name.slice(0, -UNTRUSTED_SUFFIX.length) : name;
    if (!TOOL_NAME.test(bare) || !isObject(used)) continue;
    const { calls, counts } = used;
    if (!isCount(calls) || !isObject(counts) || !Object.values(counts).every(isCount)) continue;
    tools[name] = { calls, counts: counts as Record<string, number> };
  }
  return Object.keys(tools).length > 0 ? tools : undefined;
}

/** One reading, or nothing. The names are matched against the known ones because they reach the report's markdown. */
function limitReading(v: unknown): LimitReading[] {
  if (!isObject(v)) return [];
  const token = LIMIT_TOKENS.find((t) => t === v.token);
  const bucket = LIMIT_BUCKETS.find((b) => b === v.bucket);
  const { at, limit, remaining } = v;
  if (!token || !bucket || typeof at !== "string" || Number.isNaN(Date.parse(at)) || !isCount(limit) || !isCount(remaining)) return [];
  return [{ token, bucket, at, limit, remaining }];
}

function startEnd({ start, end }: Record<string, unknown>): { start?: number; end?: number } {
  return { ...(isCount(start) ? { start } : {}), ...(isCount(end) ? { end } : {}) };
}

/**
 * The ledger's text, or undefined when it cannot be read as one.
 *
 * Undefined is not an empty ledger: writing over it would drop records whose files and
 * artifacts are already gone. A ledger that does not exist yet is `emptyLedger()`.
 */
export function parseLedger(text: string): Ledger | undefined {
  const v = jsonObject(text);
  if (!v || !isObject(v.tokens) || !isObject(v.calls)) return undefined;
  return { tokens: v.tokens as Ledger["tokens"], calls: v.calls as Ledger["calls"] };
}

/** The collector's state, or undefined when it cannot be read as one. */
export function parseCollectState(text: string): CollectState | undefined {
  const v = jsonObject(text);
  if (!v || (v.since !== undefined && (typeof v.since !== "string" || Number.isNaN(Date.parse(v.since))))) return undefined;
  return v.since === undefined ? {} : { since: v.since };
}

export interface Reconciled {
  /** The ledger with every readable file folded in. */
  ledger: Ledger;
  /** Files the ledger now accounts for: the patrol removes them in the commit that writes it. */
  folded: string[];
  /** Files under a record directory that could not be read as a record. */
  rejected: string[];
}

/**
 * Join the ledger and the remaining record files by key. A key the ledger already holds
 * keeps the ledger's record. Paths outside the two record directories are ignored.
 */
export function reconcile(ledger: Ledger, files: readonly { path: string; content: string }[]): Reconciled {
  const tokens = { ...ledger.tokens };
  const calls = { ...ledger.calls };
  const folded: string[] = [];
  const rejected: string[] = [];

  function fold<T>(into: Record<string, T>, path: string, key: string | undefined, read: (key: string) => T | undefined): void {
    const record = key === undefined ? undefined : (into[key] ?? read(key));
    if (key === undefined || record === undefined) {
      rejected.push(path);
      return;
    }
    into[key] = record;
    folded.push(path);
  }

  for (const { path, content } of files) {
    const slash = path.lastIndexOf("/");
    const dir = path.slice(0, slash);
    const name = path.slice(slash + 1);
    const stem = name.endsWith(".json") ? name.slice(0, -".json".length) : undefined;
    if (dir === TOKEN_RECORDS_DIR) {
      fold(tokens, path, stem && tokenKey(stem), () => parseTokenRecord(content));
    } else if (dir === CALL_RECORDS_DIR) {
      fold(calls, path, stem && parseCallKey(stem)?.key, (key) => parseCallRecord(key, content));
    }
  }
  return { ledger: { ...ledger, tokens, calls }, folded, rejected };
}

/** What a report reads: the ledger's days, joined with the record files the patrol has not folded in yet. */
export interface ReportRecords {
  tokens: TokenRecord[];
  calls: GhCallRecord[];
  /**
   * False until the patrol has collected once (a day of the ledger, or its state): the figures
   * are then not collected yet, not zero. A first collection that found nothing writes only
   * the state, and from then on an empty ledger is an answer.
   */
  collected: boolean;
  /** Ledger days and record files that could not be read. What they hold is missing from the figures. */
  unreadable: string[];
}

/**
 * The records a report reads out of `files`: every day of the ledger and the remaining record
 * files. The days are joined by key like the files, because a record collected late can sit in
 * two days' files. Nothing here asks GitHub: what is not on the branch yet is in the next report.
 * `files` may hold `COLLECT_STATE_PATH` too, which says only that the patrol has collected.
 */
export function reportRecords(files: readonly { path: string; content: string }[]): ReportRecords {
  const joined = emptyLedger();
  const unreadable: string[] = [];
  let collected = false;
  for (const { path, content } of files) {
    if (path === COLLECT_STATE_PATH) collected = true;
    if (!path.startsWith(`${LEDGER_DIR}/`) || !path.endsWith(".json")) continue;
    collected = true;
    const day = parseLedger(content);
    if (day === undefined) {
      unreadable.push(path);
      continue;
    }
    for (const [key, record] of Object.entries(day.tokens)) joined.tokens[key] ??= record;
    for (const [key, record] of Object.entries(day.calls)) joined.calls[key] ??= record;
  }
  const { ledger, rejected } = reconcile(joined, files);
  return {
    tokens: Object.values(ledger.tokens),
    calls: Object.values(ledger.calls),
    collected,
    unreadable: [...unreadable, ...rejected],
  };
}
