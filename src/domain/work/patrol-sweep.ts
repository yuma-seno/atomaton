/**
 * patrol-sweep.ts — which open nodes one patrol pass gets to, when it cannot get to all.
 *
 * A pass stops itself at a time budget, so a fixed order would leave the same tail unread
 * every time (#2163). Each run starts somewhere else and wraps around instead.
 */

/** The golden ratio's fraction: consecutive runs' starts spread evenly over any list length. */
const STEP = (Math.sqrt(5) - 1) / 2;

/**
 * `items`, starting at the place this run number picks. Run number 0 — none known — is the
 * list as it is. Derived from the run number so that no position has to be saved: the pass
 * has no `contents: write`. Not random, which would leave coverage to chance.
 */
export function rotatedForRun<T>(items: readonly T[], runNumber: number): T[] {
  const start = Math.floor(((runNumber * STEP) % 1) * items.length);
  return [...items.slice(start), ...items.slice(0, start)];
}

/** Visit `items` in order until `deadline` passes; returns how many were not reached. */
export function visitUntil<T>(items: readonly T[], deadline: number, now: () => number, visit: (item: T) => void): number {
  for (const [index, item] of items.entries()) {
    if (now() >= deadline) return items.length - index;
    visit(item);
  }
  return 0;
}
