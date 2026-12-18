/**
 * refused-paths.ts — which of the update's deletions a push refused.
 *
 * `.github/workflows/` can only be written by a token with the `workflow` scope, and a
 * deletion of an abandoned workflow is a write to it. A token without the scope has the
 * whole push refused, and the refusal names the path.
 *
 * ASSUMPTION, not measured: GitHub's wording for a refused deletion, and whether it
 * names every path it refuses, were not observable where this was written. The wording
 * known is "refusing to allow a Personal Access Token to create or update workflow
 * `<path>` without `workflow` scope". A line is therefore taken as a refusal when it
 * says one of the refusal words and carries the path; confirm against a real refusal.
 *
 * Only paths the caller passes in can come back. A refusal naming anything else, and
 * any stderr that names no path, stays a plain failure.
 */

const REFUSAL_WORDS = /refus|scope|permission|denied|declined/i;

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * The `abandoned` paths whose deletion the push's rejection output names, in the order
 * `abandoned` lists them.
 *
 * The path must stand on its own: `a.yml` is not named by a line about `a.yml.bak`.
 */
export function refusedAbandonedPaths(stderr: string, abandoned: readonly string[]): string[] {
  const lines = stderr.split("\n").filter((line) => REFUSAL_WORDS.test(line));
  return abandoned.filter((path) => {
    const named = new RegExp(`(?<![\\w./-])${escapeRegExp(path)}(?![\\w/-]|\\.\\w)`);
    return lines.some((line) => named.test(line));
  });
}
