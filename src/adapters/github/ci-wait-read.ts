/** ci-wait-read.ts — the pending CI wait a commit carries (`domain/delivery/ci-wait.ts`). */
import { pendingCiWait, type CiWaitRecord } from "../../domain/delivery/ci-wait.ts";
import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";
import { ghRead } from "./gh.ts";

export type CiWaitRead = { known: true; record: CiWaitRecord | undefined } | { known: false; why: string };

export function readCiWaitOn(repo: string, sha: string): CiWaitRead {
  const read = ghRead(
    "api",
    `repos/${repo}/commits/${sha}/check-runs?check_name=${CHECK_JOB_NAME}&filter=all&per_page=100`,
  );
  if (read.code) return { known: false, why: read.stderr || read.stdout };
  try {
    const { check_runs = [] } = JSON.parse(read.stdout || "{}") as {
      check_runs?: Parameters<typeof pendingCiWait>[0];
    };
    return { known: true, record: pendingCiWait(check_runs) };
  } catch (error) {
    return { known: false, why: (error as Error).message };
  }
}
