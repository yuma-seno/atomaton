/**
 * ancestor-sync.ts — bring the branches above an issue up to its base, top down.
 *
 * A child's run starts on its parent's branch. When that branch is behind the base,
 * the child's work is cut from an old tree. This merges, through `POST /merges`, the
 * base into the root's branch and each branch into the one below it, so the child
 * starts from a tree that has everything the base has.
 *
 * Only the branches ABOVE the issue are touched; the issue's own branch is the run's.
 * A branch that is not on origin is skipped: it is cut later from its (synced) parent.
 *
 * Writes to origin, which is why it is not in `resolve-issue-branch.ts` — that file
 * promises to read and create nothing.
 *
 * Best-effort: a read that fails, a 404, or any refusal other than a conflict answers
 * `unknown`, never a throw, so the caller can carry on without the sync.
 */
import { gh, sharedReads } from "./gh.ts";
import { parentChain, parentIssueOf } from "./parent-issue.ts";
import { workBranchOf } from "./branch-placement.ts";
import { baseBranch } from "./branch-reads.ts";

/**
 * - `synced`: every ancestor branch holds its parent's (or the base's) tip. `advanced`
 *   names the branches this call moved (201), which are the ones whose open pull request
 *   needs a validation: a push made with GITHUB_TOKEN raises no event.
 * - `held`: the merge into #`at`'s branch conflicted (409); that ancestor needs a person
 *   or an engineer before anything below it can follow.
 * - `unknown`: something could not be read or answered, so nothing is claimed.
 */
export type AncestorSync =
  | { readonly kind: "synced"; readonly advanced: readonly string[] }
  | { readonly kind: "held"; readonly at: number }
  | { readonly kind: "unknown"; readonly why: string };

function log(message: string): void {
  console.error(`[atomaton-ancestor-sync] ${message}`);
}

function unknown(why: string): AncestorSync {
  log(`WARN ${why}`);
  return { kind: "unknown", why };
}

export function syncAncestorBranches(repo: string, issue: number): AncestorSync {
  // The issue first, then each ancestor up to the root.
  const hops = sharedReads(() => [...parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))]);
  const last = hops[hops.length - 1]!;
  if (!last.parent.known) return unknown(last.parent.why);
  const ancestors = hops.slice(1).map((hop) => hop.number).reverse();
  if (ancestors.length === 0) return { kind: "synced", advanced: [] };

  const base = baseBranch();
  if (!base.known) return unknown(base.why);

  // What the next present ancestor takes in: the base for the root, then each
  // branch that was merged into.
  let head = base.branch;
  const advanced: string[] = [];
  for (const ancestor of ancestors) {
    const work = workBranchOf(repo, ancestor);
    if (!work.known) return unknown(work.why);
    // Delivered away (`""`) or never created: nothing to bring up to date.
    if (!work.branch || !work.present) continue;

    const merged = gh("api", `repos/${repo}/merges`, "-X", "POST", "-f", `base=${work.branch}`, "-f", `head=${head}`);
    if (merged.code) {
      const text = `${merged.stderr} ${merged.stdout}`;
      if (/HTTP 409(?![0-9])/.test(text)) return { kind: "held", at: ancestor };
      return unknown(`could not merge ${head} into ${work.branch}: ${text.trim()}`);
    }
    // 201 merged, 204 already up to date: both leave the branch holding `head`, and
    // only the 201 carries a body.
    if (merged.stdout.trim()) advanced.push(work.branch);
    head = work.branch;
  }
  return { kind: "synced", advanced };
}
