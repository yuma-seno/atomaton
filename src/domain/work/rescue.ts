/**
 * rescue.ts — the pure half of keeping a run's uncommitted work: where it is kept,
 * what the snapshot records about itself, and what a person is told.
 *
 * A run that ends abnormally leaves a work tree nobody committed, and the job is
 * discarded with it. So the machinery pushes that tree to a branch of its own --
 * never the issue's branch, which only the agent writes to -- and the next run of the
 * same agent on the same node applies it before the agent starts.
 */

/**
 * One branch per node and agent. Outside `atomaton/issue-*` on purpose: that prefix means
 * "an issue's delivery", and a branch under it blocks the issue's close and is resumed
 * by runs. Issues and pull requests share one number space, so the number is enough.
 */
export const RESCUE_PREFIX = "atomaton/rescue/";

export function rescueBranch(number: number | string, agent: string): string {
  return `${RESCUE_PREFIX}${number}/${agent}`;
}

/** The node a rescue branch belongs to, or `undefined` for a ref that is not one. */
export function rescueNodeOf(branch: string): number | undefined {
  const match = /^atomaton\/rescue\/(\d+)\/.+$/.exec(branch);
  return match ? Number(match[1]) : undefined;
}

/**
 * Only an ending known to be an ordinary one discards the snapshot. Every other word,
 * and no word at all (a failed or cancelled agent step publishes none), keeps the work:
 * the direction that costs a leftover branch rather than an hour of work.
 */
export function endedNormally(endedBecause: string | undefined): boolean {
  return endedBecause === "completed";
}

/** What the snapshot commit records beyond its tree and parents. */
export interface SnapshotMeta {
  /** The commit the run was on. The snapshot's changes are measured from it. */
  readonly head: string;
  /** `MERGE_HEAD`'s commits, when the run ended in the middle of a merge. */
  readonly mergeHeads: readonly string[];
  /** The unmerged index entries, as `git ls-files -u` prints them. */
  readonly unmerged: readonly string[];
  /** Paths the snapshot does not hold. */
  readonly skipped: readonly string[];
  readonly runId: string;
}

const META_PREFIX = "atomaton-rescue: ";

export function snapshotMessage(meta: SnapshotMeta): string {
  return `Work of a run that has not finished\n\n${META_PREFIX}${JSON.stringify(meta)}\n`;
}

export function parseSnapshotMessage(message: string): SnapshotMeta | undefined {
  const line = message.split("\n").find((l) => l.startsWith(META_PREFIX));
  if (line === undefined) return undefined;
  try {
    const raw = JSON.parse(line.slice(META_PREFIX.length)) as Partial<SnapshotMeta>;
    const sha = (value: unknown): value is string => typeof value === "string" && /^[0-9a-f]{40,64}$/.test(value);
    const strings = (value: unknown): string[] =>
      Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
    if (!sha(raw.head)) return undefined;
    return {
      head: raw.head,
      mergeHeads: strings(raw.mergeHeads).filter(sha),
      unmerged: strings(raw.unmerged),
      skipped: strings(raw.skipped),
      runId: typeof raw.runId === "string" ? raw.runId.replace(/\D/g, "") : "",
    };
  } catch {
    return undefined;
  }
}

/**
 * A path as it may appear in a comment. Paths are whatever the run named its files, so
 * the characters that could open a tag or leave the code span are taken out.
 */
export function quotedPath(path: string): string {
  return `\`${path.replace(/[`<>\r\n]/g, "?")}\``;
}

export function pathList(paths: readonly string[], limit = 10): string {
  const shown = paths.slice(0, limit).map(quotedPath).join(", ");
  return paths.length > limit ? `${shown} and ${paths.length - limit} more` : shown;
}
