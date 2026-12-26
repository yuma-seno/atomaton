/**
 * unfetched.ts — telling a job that stopped while fetching what it runs on from any
 * other job that did not finish.
 */

/** A job of a workflow run, as far as this judgement reads one. */
export interface RunJob {
  readonly name: string;
  readonly conclusion: string | null;
  readonly steps: readonly { readonly name: string; readonly conclusion: string | null }[];
}

export function isFetchStep(_name: string): boolean {
  return false;
}
