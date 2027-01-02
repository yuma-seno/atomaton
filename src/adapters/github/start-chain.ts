/**
 * start-chain.ts — read the nodes `startBlocker` judges: a node and every ancestor above
 * it, each with its state and the stops on its thread.
 *
 * The walk is `parentChain`'s (depth limit, cycle guard). A pull request's edge up is the
 * `atomaton:parent-issue` tag and an issue's is GitHub's own sub-issue link, as in
 * `notify.ts`.
 */
import { isMerged } from "../../domain/work/closed-target.ts";
import type { ChainNode } from "../../domain/work/start-blocker.ts";
import { readThreadStanding } from "../../domain/work/thread-standing.ts";
import type { Fresh, NodeRef } from "./fresh.ts";
import { holdMarks, type HoldMarks, type HoldSource } from "../../domain/work/tree-hold.ts";
import { ghRead } from "./gh.ts";
import { parentChain, parentIssueOf, type ParentIssue } from "./parent-issue.ts";
import { holdReads } from "./hold-reads.ts";
import { PARENT_ISSUE_TAG } from "./tags.ts";
import { readers, threadOrUnreadable } from "./thread.ts";
import { readTargetState } from "./target-state.ts";

/**
 * The chain from `number` up to the root, one entry per node read.
 *
 * A lookup of the next edge that failed ends the chain with an unreadable entry: an
 * ancestor nobody could name is an ancestor nobody could check.
 */
export function readStartChain(repo: string, number: number): ChainNode[] {
  const chain: ChainNode[] = [];
  const read = (current: number): { data: ChainNode; parent: ParentIssue } => {
    const state = readTargetState(current, repo);
    if (!state.known) {
      // Without the state there is no kind, so no edge: the walk ends on this node.
      return { data: { number: current, read: false, of: "state", why: state.why }, parent: { known: true, parent: 0 } };
    }
    const parent = state.kind === "pr" ? tagParentOf(repo, current) : parentIssueOf(repo, current);
    const nodeState = state.state === "open" ? "open" : isMerged(state) ? "merged" : "closed";
    const marks = holdMarksOn(repo, current);
    // A node that is not open blocks whatever its thread says; its marks still say that a
    // run left on it is to write nothing.
    if (marks === "unreadable" && nodeState !== "open") {
      return { data: { number: current, read: true, kind: state.kind, state: nodeState, threadUnread: true }, parent };
    }
    if (marks === "unreadable") {
      return { data: { number: current, read: false, of: "thread", why: `could not read the thread on #${current}` }, parent };
    }
    return { data: { number: current, read: true, kind: state.kind, state: nodeState, ...marks }, parent };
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
export function restandStartChain(repo: string, number: number): Fresh<NodeRef & { readonly chain: ChainNode[] }> {
  return { repo, number: String(number), chain: readStartChain(repo, number), fresh: true };
}

/** A pull request's parent: the tag in its body, and none is a root. */
function tagParentOf(repo: string, number: number): ParentIssue {
  const { code, stdout, stderr } = ghRead("api", `repos/${repo}/issues/${number}`, "--jq", ".body");
  if (code !== 0) return { known: false, why: (stderr || stdout || `gh exited ${code}`).trim().split("\n")[0] ?? "" };
  return { known: true, parent: PARENT_ISSUE_TAG.readProse(stdout) ?? 0 };
}

/** The `hold` read of `readThreadStanding` for `number`. */
export function holdSource(repo: string, number: number): HoldSource {
  return {
    reads: holdReads,
    number,
    above: () => readStartChain(repo, number).slice(1).map((node) => (node.read ? node : { number: node.number })),
  };
}

/** The stops and what lifts them on one node's thread. */
export function holdMarksOn(repo: string, number: number): HoldMarks | "unreadable" {
  const entries = threadOrUnreadable(repo, number);
  if (entries === undefined) return "unreadable";
  // The shaped comments, so that a tag a person wrote is not read as the machinery's.
  const standing = readThreadStanding({ readers, thread: () => entries });
  if (!standing.readable) return "unreadable";
  const writtenAt = new Map(entries.map((entry) => [entry.id, entry.createdAt]));
  return holdMarks(
    standing.comments.map((comment) => ({ ...comment, createdAt: writtenAt.get(comment.id) })),
    holdReads,
  ).marks;
}
