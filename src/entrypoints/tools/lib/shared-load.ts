/**
 * shared-load.ts — a slow load that is started once and waited for up to a
 * deadline. The search server's reranker is what it holds; it is separate so a
 * test can hand it a load of its own and a fake clock.
 */

/**
 * How long after a search call began it stops waiting for the reranker and answers
 * in first-stage order.
 *
 * A bound is needed because transformers.js sets no timeout on its download: an
 * endpoint that accepts the connection and never answers leaves `from_pretrained`
 * pending forever. It has to stay under the search server's `request_timeout_secs`
 * with room for scoring, or atoma cuts the call off and no answer arrives at all.
 * It is not shorter because a run whose model cache failed to restore downloads the
 * model inside its first search, and that has to be waited for.
 */
export const RERANKER_DEADLINE_MS = 240_000;

export function sharedLoad<T>(load: () => Promise<T>): {
  /** The load in flight or already done; starts one if there is none. */
  start(): Promise<T>;
  /** `start()`, rejecting once `deadline` (epoch ms) passes. The load itself keeps going. */
  until(deadline: number): Promise<T>;
} {
  let loading: Promise<T> | undefined;

  function start(): Promise<T> {
    if (loading) return loading;
    loading = load();
    // A failed load is forgotten so the next caller tries again: a download can
    // fail for reasons that do not repeat.
    loading.catch(() => {
      loading = undefined;
    });
    return loading;
  }

  async function until(deadline: number): Promise<T> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const expired = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error("the reranker was not ready before this call's deadline")),
        Math.max(0, deadline - Date.now()),
      );
    });
    try {
      return await Promise.race([start(), expired]);
    } finally {
      clearTimeout(timer);
    }
  }

  return { start, until };
}
