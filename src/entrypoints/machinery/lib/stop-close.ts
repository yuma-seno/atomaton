/**
 * stop-close.ts — what `!stop` does to the tree: mark the typed node, mark everything under
 * it, release what the machinery waits on there, and close it.
 *
 * The typed node is marked first and read back. From then on the start chain refuses the
 * whole subtree, so a child that completes or a CI run that lands while the rest is still
 * being closed starts nothing. It stays open. Branches are kept, and nothing here wakes a
 * parent: a close made with the workflow's token raises no event.
 */
import { commentOn, commentOnVerified } from "../../../adapters/github/ops/comment.ts";
import { closeIssue } from "../../../adapters/github/ops/issue.ts";
import { closePullRequest } from "../../../adapters/github/ops/pull-request.ts";
import { requesterLookup } from "../../../adapters/github/notify.ts";
import { STOP_FROM_TAG, STOP_TAG, UNFINISHED_TAG, stopRequestTagsOnly, withLLMContext } from "../../../adapters/github/tags.ts";
import { STOPPED } from "../../../adapters/github/unfinished.ts";
import { readWorkTree, type ReceiptOutcome } from "../../../adapters/github/work-tree.ts";
import { receiptRepeatsRunReport, sameLogin } from "../../../domain/work/stop-receipt.ts";
import { descendants, stopReachedNotice, subtree, type RunHolding, type WorkNode } from "../../../domain/work/work-tree.ts";
import { resumeWaiters } from "../resume-waiting-issue.ts";
import { restandWear } from "../../../adapters/github/node-snapshot.ts";
import { applyTurnLabels } from "./turn-labels.ts";

/** How many times the tree is read again for nodes that appeared while it was being closed. */
const PASSES = 3;

export interface StopFacts {
  holding: RunHolding;
  /** Nodes with a run in flight that were told to stop. */
  reached: number[];
  /** Nodes no mark could be posted on. They are left open. */
  unreached: number[];
  closed: number[];
  unclosed: number[];
  /** What could not be read, so may not have been covered. */
  problems: string[];
}

export interface StopCloseRequest {
  /** The login that typed the stop. */
  actor: string;
  receipt: (facts: StopFacts) => string;
  /** Whether a run holds the typed node, asked when the receipt is written. */
  runHoldingRoot: () => RunHolding;
  /** False when the receipt says something the run's report will not. */
  receiptOnlyRepeats: boolean;
  /** Undo what the machinery waits on at one node. False when a write did not land. */
  release: (number: number) => boolean;
}

export interface StopCloseResult extends StopFacts {
  /** What became of the typed node's mark. Anything but `posted` means nothing else was done. */
  mark: "posted" | "unverified" | "failed";
  /** What became of the receipt. */
  root: ReceiptOutcome;
  /** False when a release write did not land. */
  released: boolean;
}

/** Nodes nearest the root last. */
function deepestFirst(nodes: readonly WorkNode[]): WorkNode[] {
  const parentOf = new Map(nodes.map((node) => [node.number, node.parent]));
  const depth = (number: number): number => {
    let at = number;
    let steps = 0;
    for (const seen = new Set<number>(); !seen.has(at) && parentOf.get(at) !== undefined; steps += 1) {
      seen.add(at);
      at = parentOf.get(at)!;
    }
    return steps;
  };
  return [...nodes].sort((a, b) => depth(b.number) - depth(a.number));
}

export function stopAndClose(repo: string, root: number, request: StopCloseRequest): StopCloseResult {
  const result: StopCloseResult = {
    mark: "posted",
    root: "failed",
    released: true,
    holding: "unknown",
    reached: [],
    unreached: [],
    closed: [],
    unclosed: [],
    problems: [],
  };

  const marked = commentOnVerified(repo, root, stopRequestTagsOnly());
  if (!marked.ok) {
    result.mark = marked.id === null ? "failed" : "unverified";
    result.root = result.mark;
    return result;
  }

  const requester = requesterLookup(repo, request.actor);
  const seen = new Set<number>([root]);
  let rootRepeats = false;

  for (let pass = 0; ; pass += 1) {
    const tree = readWorkTree(repo, root);
    for (const problem of tree.problems) if (!result.problems.includes(problem)) result.problems.push(problem);
    const all = subtree(tree.nodes, root);
    if (pass === 0 && request.receiptOnlyRepeats && all.some((node) => node.running)) {
      const rootRequester = requester(root);
      rootRepeats = receiptRepeatsRunReport({
        actor: request.actor,
        requester: rootRequester,
        aRunReports: rootRequester !== "" && all.some((node) => node.running && sameLogin(rootRequester, requester(node.number))),
      });
    }
    // A merged pull request has left the tree: there is nothing left there to hold or close.
    const fresh = descendants(all, root).filter(
      (node) => !seen.has(node.number) && !(node.kind === "pr" && node.state === "done"),
    );
    if (fresh.length === 0) break;
    if (pass === PASSES) {
      result.unclosed.push(...fresh.filter((node) => node.state === "open").map((node) => node.number));
      break;
    }

    const marks: WorkNode[] = [];
    for (const node of fresh) {
      seen.add(node.number);
      const open = node.state === "open";
      const quiet =
        !(open || node.running) ||
        (node.running && receiptRepeatsRunReport({ actor: request.actor, requester: requester(node.number), aRunReports: true }));
      const tags = quiet
        ? stopRequestTagsOnly(root)
        : withLLMContext("exclude", [STOP_TAG.write("requested"), STOP_FROM_TAG.write(root), stopReachedNotice(root)].join("\n"));
      // Without the mark a closed issue reads as given up, so it is written on the same comment.
      // On a pull request it keeps the rescue branch and the session.
      const body = open ? `${tags}\n${UNFINISHED_TAG.write(STOPPED)}` : tags;
      if (!commentOn(repo, node.number, body)) {
        result.unreached.push(node.number);
        continue;
      }
      if (node.running) result.reached.push(node.number);
      marks.push(node);
    }

    // Every mark is up before anything is released or closed: the mark is what ends a
    // freeze lower down, and a release under a freeze writes nothing.
    const standing = marks.filter((node) => node.state === "open" || node.running);
    for (const node of standing) {
      // One node's failure must not cost the others their release.
      try {
        if (!request.release(node.number)) result.released = false;
      } catch (e) {
        console.error(`::error::could not release #${node.number}: ${e}`);
        result.released = false;
      }
    }

    const open = deepestFirst(all).filter((node) => node.state === "open" && marks.some((mark) => mark.number === node.number));
    // Pull requests first: a pull request left open under a closed issue is invisible there.
    for (const node of [...open.filter((n) => n.kind === "pr"), ...open.filter((n) => n.kind === "issue")]) {
      // No branch is deleted: the branch is what the work is picked up from.
      const close = node.kind === "pr"
        ? closePullRequest(repo, node.number)
        : closeIssue(repo, node.number, { reason: "not planned" });
      if (close.code !== 0) {
        result.unclosed.push(node.number);
        continue;
      }
      result.closed.push(node.number);
      try {
        applyTurnLabels("closed", restandWear(repo, node.number));
        if (node.kind === "issue" && !resumeWaiters(repo, node.number)) result.released = false;
      } catch (e) {
        console.error(`::error::could not finish closing #${node.number}: ${e}`);
        result.released = false;
      }
    }
  }

  result.holding = request.runHoldingRoot();
  const onlyRepeats =
    rootRepeats &&
    result.holding !== "unknown" &&
    [result.unreached, result.closed, result.unclosed, result.problems].every((list) => list.length === 0);
  if (onlyRepeats) {
    result.root = "suppressed";
    return result;
  }
  const posted = commentOnVerified(repo, root, request.receipt(result));
  result.root = posted.ok ? "posted" : posted.id === null ? "failed" : "unverified";
  return result;
}
