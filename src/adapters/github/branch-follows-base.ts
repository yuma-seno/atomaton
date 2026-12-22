/**
 * branch-follows-base.ts — does an issue's branch hold everything it is meant to follow?
 *
 * "What it follows" is the branch of the nearest ancestor that has one on origin, and the
 * configured base when there is none: the same hop `syncAncestorBranches` merges from.
 * The answer is GitHub's compare API, `behind_by`, so a branch that took the merge and one
 * a person pushed the merge to read the same.
 *
 * `true` also answers for an issue with no branch of its own on origin: there is nothing
 * of it to be behind. `undefined` is "could not tell", which a caller treats as no.
 */
import { ghRead, sharedReads } from "./gh.ts";
import { parentChain, parentIssueOf } from "./parent-issue.ts";
import { workBranchOf } from "./branch-placement.ts";
import { baseBranch } from "./branch-reads.ts";

function log(message: string): void {
  console.error(`[atomaton-follows-base] ${message}`);
}

export function branchFollowsBase(repo: string, issue: number): boolean | undefined {
  const own = workBranchOf(repo, issue);
  if (!own.known) {
    log(`WARN ${own.why}`);
    return undefined;
  }
  if (!own.branch || !own.present) return true;

  const hops = sharedReads(() => [...parentChain(issue, (n) => ({ data: null, parent: parentIssueOf(repo, n) }))]);
  const top = hops[hops.length - 1]!.parent;
  if (!top.known) {
    log(`WARN ${top.why}`);
    return undefined;
  }
  let follows: string | undefined;
  for (const hop of hops.slice(1)) {
    const work = workBranchOf(repo, hop.number);
    if (!work.known) {
      log(`WARN ${work.why}`);
      return undefined;
    }
    if (work.branch && work.present) {
      follows = work.branch;
      break;
    }
  }
  if (follows === undefined) {
    const base = baseBranch();
    if (!base.known) {
      log(`WARN ${base.why}`);
      return undefined;
    }
    follows = base.branch;
  }

  const compared = ghRead("api", `repos/${repo}/compare/${follows}...${own.branch}`, "--jq", ".behind_by");
  const behind = Number(compared.stdout.trim());
  if (compared.code || compared.stdout.trim() === "" || !Number.isInteger(behind)) {
    log(`WARN could not compare ${follows} with ${own.branch}: ${compared.stderr.trim()}`);
    return undefined;
  }
  return behind === 0;
}
