/**
 * metric-records.ts — the metric records on `atomaton-data`, and the ledger they end up in.
 *
 * Each run adds a file of its own, so no two writers touch one path. The patrol folds the
 * files into the ledger and removes them in the same commit; a report reads the ledger
 * and whatever files are left. Both go through `reconcile`, which joins them by key, so a
 * record seen in two places is one record.
 *
 * | path                               | written by        | key                  |
 * | ---------------------------------- | ----------------- | -------------------- |
 * | `metrics/records/tokens/<key>.json` | the runner job    | the result comment id |
 * | `metrics/records/calls/<key>.json`  | a job that may push | `callKey`           |
 * | `metrics/ledger.json`              | the patrol only   | both of the above    |
 */
import type { GhCallRecord } from "./gh-calls.ts";
import type { TokenRecord } from "./metrics.ts";

export const LEDGER_PATH = "metrics/ledger.json";
export const TOKEN_RECORDS_DIR = "metrics/records/tokens";
export const CALL_RECORDS_DIR = "metrics/records/calls";

/** Every `gh-calls-*` artifact name starts with this, whatever follows. */
export const GH_CALLS_ARTIFACT_PREFIX = "gh-calls-";

export interface Ledger {
  /** Where the patrol's next comment read starts from (ISO). Absent until a first full read. */
  since?: string;
  /** Result comment id -> what that run reported. */
  tokens: Record<string, TokenRecord>;
  /** `callKey` -> what that job asked GitHub for. */
  calls: Record<string, GhCallRecord>;
}

export const emptyLedger = (): Ledger => ({ tokens: {}, calls: {} });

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
  const { workflow, job, at, counts, coreUsed } = v;
  if (typeof workflow !== "string" || typeof job !== "string" || typeof at !== "string") return undefined;
  if (!isObject(counts) || !Object.values(counts).every(isCount)) return undefined;
  const record: GhCallRecord = { runId: id.runId, attempt: id.attempt, workflow, job, at, counts: counts as Record<string, number> };
  if (isObject(coreUsed)) {
    const { start, end } = coreUsed;
    record.coreUsed = { ...(isCount(start) ? { start } : {}), ...(isCount(end) ? { end } : {}) };
  }
  return record;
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
  if (v.since !== undefined && typeof v.since !== "string") return undefined;
  return v as unknown as Ledger;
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
