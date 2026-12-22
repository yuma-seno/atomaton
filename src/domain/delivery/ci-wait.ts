/**
 * ci-wait.ts — the record a validation leaves when it stops to wait for the shipped CI.
 *
 * It lives in the `output.summary` of the mirror check run on the head commit, so it is
 * keyed by the commit CI judges and is replaced by the verdict that ends the wait. Not a
 * thread comment: CI's last job has a commit to look up and no thread. Not a commit
 * status: validation holds no `statuses: write`, which is what keeps the provenance
 * status trustworthy.
 */
import { CHECK_JOB_NAME } from "./required-check.ts";
import { isMirrorCheckRun } from "./standing-verdict.ts";

export interface CiWaitRecord {
  pr: number;
  branch: string;
  /** The `--ask` and `--asked-by-person` the validation was started with, for the one that resumes it. */
  ask: string;
  askedByPerson: boolean;
  /** When the wait began; a later validation of the same run keeps it, so the wait has one ceiling. */
  since: string;
  /** The CI run waited on, when it already existed. Absent for a run started after the record. */
  run?: number;
}

const PREFIX = "atomaton-ci-wait ";

export function ciWaitSummary(record: CiWaitRecord): string {
  return `${PREFIX}${JSON.stringify(record)}`;
}

export function readCiWaitSummary(summary: string | null | undefined): CiWaitRecord | undefined {
  if (!summary?.startsWith(PREFIX)) return undefined;
  try {
    const record = JSON.parse(summary.slice(PREFIX.length)) as CiWaitRecord;
    return Number.isInteger(record.pr) && record.pr > 0 && typeof record.branch === "string" && record.branch !== ""
      ? record
      : undefined;
  } catch {
    return undefined;
  }
}

/** The pending wait a commit's check runs carry, if any. */
export function pendingCiWait(
  runs: readonly { name?: string; external_id?: string | null; output?: { summary?: string | null } | null }[],
): CiWaitRecord | undefined {
  for (const run of runs) {
    if (run.name !== CHECK_JOB_NAME || !isMirrorCheckRun({ external_id: run.external_id ?? null })) continue;
    const record = readCiWaitSummary(run.output?.summary);
    if (record) return record;
  }
  return undefined;
}

export function ciWaitExpired(record: Pick<CiWaitRecord, "since">, timeoutSeconds: number, nowMs: number): boolean {
  return nowMs - Date.parse(record.since) >= timeoutSeconds * 1000;
}
