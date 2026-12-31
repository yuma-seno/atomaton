/**
 * start-chain.ts — read the nodes `startBlocker` judges: a node and every ancestor above
 * it, each with its state and the `!stop` that still stands on it.
 *
 * The walk is `parentChain`'s (depth limit, cycle guard). A pull request's edge up is the
 * `atomaton:parent-issue` tag and an issue's is GitHub's own sub-issue link, as in
 * `notify.ts`.
 */
import { isMerged } from "../../domain/work/closed-target.ts";
import type { ChainNode } from "../../domain/work/start-blocker.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import type { Fresh, NodeRef } from "./fresh.ts";
import { ghRead } from "./gh.ts";
import { parentChain, parentIssueOf, type ParentIssue } from "./parent-issue.ts";
import { PARENT_ISSUE_TAG, STOP_TAG } from "./tags.ts";
import { readers, threadOrUnreadable } from "./thread.ts";
import { readTargetState } from "./target-state.ts";

/**
 * The chain from `number` up to the root, one entry per node read.
 *
 * `ownRun` is the run that already holds the turn on `number`, when the caller is that
 * run: its claim is written AFTER the stop it must still see, and a claim hides every
 * stop behind it, so that one claim is read past.
 *
 * A lookup of the next edge that failed ends the chain with an unreadable entry: an
 * ancestor nobody could name is an ancestor nobody could check.
 */
export function readStartChain(repo: string, number: number, ownRun?: number): ChainNode[] {
  const chain: ChainNode[] = [];
  const read = (current: number): { data: ChainNode; parent: ParentIssue } => {
    const state = readTargetState(current, repo);
    if (!state.known) {
      // Without the state there is no kind, so no edge: the walk ends on this node.
      return { data: { number: current, read: false, of: "state", why: state.why }, parent: { known: true, parent: 0 } };
    }
    const parent = state.kind === "pr" ? tagParentOf(repo, current) : parentIssueOf(repo, current);
    const nodeState = state.state === "open" ? "open" : isMerged(state) ? "merged" : "closed";
    const stopAt = nodeState === "open" ? standingStopAt(repo, current, current === number ? ownRun : undefined) : undefined;
    if (stopAt === "unreadable") {
      return { data: { number: current, read: false, of: "thread", why: `could not read the thread on #${current}` }, parent };
    }
    return { data: { number: current, read: true, kind: state.kind, state: nodeState, ...(stopAt === undefined ? {} : { stopAt }) }, parent };
  };
  let last: { number: number; parent: ParentIssue } | undefined;
  for (const hop of parentChain(number, read)) {
    chain.push(hop.data);
    last = hop;
  }
  if (last !== undefined && !last.parent.known) {
    chain.push({ number: 0, read: false, of: "parent", why: `the parent of #${last.number} could not be read: ${last.parent.why}` });
  }
  return chain;
}

/** `readStartChain` as a view a write may be decided from. */
export function restandStartChain(repo: string, number: number, ownRun?: number): Fresh<NodeRef & { readonly chain: ChainNode[] }> {
  return { repo, number: String(number), chain: readStartChain(repo, number, ownRun), fresh: true };
}

/** A pull request's parent: the tag in its body, and none is a root. */
function tagParentOf(repo: string, number: number): ParentIssue {
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/issues/${number}`, "--jq", ".body");
  if (code !== 0) return { known: false, why: (stderr || stdout || `gh exited ${code}`).trim().split("\n")[0] ?? "" };
  return { known: true, parent: PARENT_ISSUE_TAG.readProse(stdout) ?? 0 };
}

/** When the stop standing on this node was written, `undefined` when none stands. */
export function standingStopAt(repo: string, number: number, ownRun: number | undefined): number | undefined | "unreadable" {
  const entries = threadOrUnreadable(repo, number);
  if (entries === undefined) return "unreadable";
  const standing = readThreadStanding({
    readers:
      ownRun === undefined
        ? readers
        : {
            ...readers,
            claim: (body) => {
              const claim = readers.claim(body);
              return claim?.run === ownRun ? undefined : claim;
            },
          },
    thread: () => entries,
    stopRequested: (body) => STOP_TAG.hasProse(body),
  });
  if (!standing.readable || standing.standingStop === undefined) return undefined;
  const id = standing.standingStop.id;
  const at = entries.find((entry) => entry.id === id)?.createdAt;
  return at === undefined ? undefined : Date.parse(at);
}
