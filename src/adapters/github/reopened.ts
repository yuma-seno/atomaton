/**
 * reopened.ts — when a node was last reopened, or that it never was.
 *
 * ## Why this exists (#1196)
 *
 * The aggregation gate claims a completion with an `atomaton:aggregated=<n>` marker, and
 * it reads that marker as "this completion was dealt with". That is true forever as long
 * as nothing reopens the child — but reopening a sub-issue is a documented, ordinary step
 * (`docs/how-to/stop-resume-restart.md`: reopen it, then `!resume`), and
 * a child that is reopened and closed again is a NEW completion the old marker says
 * nothing about. The gate stood down on the old marker, nobody was told, and the parent
 * was never re-invoked.
 *
 * ## Why the reopen and not the close time
 *
 * The obvious comparison — the child's `closed_at` against the marker's `created_at` —
 * answers the wrong question, and wrongly in the direction that starts a second run. A
 * child's pull request can merge while the child is still open: the gate aggregates on
 * `issueLinks`' merged pull request (`sibling-check.ts`), writes its marker, and native
 * auto-close lands on the child a moment LATER. `closed_at` is then newer than the marker
 * for a completion the marker already covered, and a close-time rule would aggregate that
 * one twice.
 *
 * A reopen is not that: it says the completion the marker claimed was undone, so whatever
 * close follows it is a different piece of work. That is the fact this reader answers, and
 * it is the one the marker can be compared against.
 *
 * ## Why GraphQL
 *
 * The timeline's reopen events are the only record of it — the issue object carries the
 * last close, not the last reopen. `timelineItems(last:1, itemTypes:[REOPENED_EVENT])`
 * asks for exactly the one event, rather than reading a whole timeline backwards through
 * pages to find it.
 */
import { ghGraphqlRead } from "./gh.ts";

/**
 * What a node's timeline says about reopening.
 *
 * Three answers, not two, in the shape `parent-issue.ts` uses for the same reason:
 * `at: undefined` is "never reopened", and `known: false` is a read that failed. The
 * two lead to opposite places — "never reopened" makes an old marker stand, and a
 * failed read must not — so they cannot share a spelling.
 */
export type LastReopen = { known: true; at: string | undefined } | { known: false; why: string };

const QUERY = `
query($owner:String!, $name:String!, $number:Int!) {
  repository(owner:$owner, name:$name) {
    issueOrPullRequest(number:$number) {
      ... on Issue {
        timelineItems(last:1, itemTypes:[REOPENED_EVENT]) {
          nodes {
            ... on ReopenedEvent { createdAt }
          }
        }
      }
    }
  }
}`;

/**
 * Whether `number` was reopened after `since`. An unreadable timeline is `false`: the
 * caller's answer for it is to keep what it holds.
 */
export function reopenedAfter(repo: string, number: number, since: string): boolean {
  const reopened = lastReopenedAt(repo, number);
  return reopened.known && reopened.at !== undefined && reopened.at >= since;
}

/**
 * When `number` was last reopened, `at: undefined` when it never was, or why that could
 * not be read.
 *
 * Never throws: every caller is deciding whether to start a run, and `ghGraphqlRead`'s own
 * retry is what a transient failure has to get past before this answers `known: false`.
 */
export function lastReopenedAt(repo: string, number: number): LastReopen {
  const [owner, name] = repo.split("/", 2);
  if (!owner || !name) {
    return { known: false, why: `'${repo}' is not an owner/name repository` };
  }
  try {
    const data = ghGraphqlRead<{
      repository: {
        issueOrPullRequest: { timelineItems?: { nodes: ({ createdAt?: string } | null)[] } } | null;
      } | null;
    }>(QUERY, { owner, name, number });
    const nodes = data.repository?.issueOrPullRequest?.timelineItems?.nodes ?? [];
    const at = nodes[0]?.createdAt;
    return { known: true, at: at === undefined || at === "" ? undefined : at };
  } catch (error) {
    const why = `could not read when #${number} was last reopened: ${(error as Error).message}`;
    console.error(`[atomaton-aggregation] WARN ${why}`);
    return { known: false, why };
  }
}
