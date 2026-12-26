/**
 * child-run.ts — whether an agent run is already working on a child, asked before one is
 * launched onto it.
 *
 * The one judgement of it for both launch paths (`launch_sub_agent` and the launch gate),
 * through `dispatchSubAgent`. Not inside `dispatchRunner`: a run that dispatches its own
 * successor is still live while it does, and would be refused.
 */
import { askingRunId, listLiveRuns, liveRunForNode, readRunStatus } from "../../../adapters/github/run-status.ts";
import { listComments, readers, shapeComment } from "../../../adapters/github/thread.ts";
import { standingAskVerdict } from "../../../adapters/github/node-lock.ts";
import { DISPATCH_TAG } from "../../../adapters/github/tags.ts";
import { isRequest, shapedThread } from "../../../domain/work/thread.ts";
import { RUNNER_WORKFLOW } from "../../../domain/delivery/shipped-workflows.ts";

export type ChildRun =
  /** `launched`: what the thread has waiting or running was asked for by a launch's marker. */
  | { readonly read: true; readonly running: boolean; readonly launched: boolean }
  | { readonly read: false; readonly why: string };

export function readChildRun(repo: string, issue: number): ChildRun {
  try {
    const entries = listComments(repo, issue).map((comment) => ({ id: comment.id, ...shapeComment(comment) }));
    const shaped = shapedThread(entries, readers);
    const newestAsk = shaped.comments.findLast((entry) => !entry.quoted && isRequest(entry.body, readers));
    // A turn handed back to a person means no launch is behind what is running, even
    // though an older marker is still on the thread.
    const launched =
      shaped.holder !== "person" && newestAsk !== undefined && !newestAsk.isHuman && DISPATCH_TAG.hasProse(newestAsk.body);

    // Runner runs only: the entry workflows also run for a new issue and for any comment,
    // with no agent in them. A person's command runs the runner as a CALLED workflow,
    // which GitHub lists no run for, so its claim is what shows it.
    const presence = liveRunForNode(repo, issue, askingRunId(), listLiveRuns(repo, [RUNNER_WORKFLOW]));
    if (!presence.read) return { read: false, why: presence.why };
    if (presence.live) return { read: true, running: true, launched };

    // A marker nobody has claimed is no request to the dispatch's own guard, so a launch
    // made before GitHub lists its run would go out twice. The stale-ask judgement says
    // whether that run can still be coming.
    if (launched && shaped.holder === "machine") {
      const { standing, verdict } = standingAskVerdict(repo, issue, { source: "run-infrastructure", node: presence });
      if (standing !== undefined && !standing.claimed && !standing.answered && verdict !== "release") {
        return { read: true, running: true, launched };
      }
    }

    // A claim left by a run that crashed or finished is not a run.
    const claim = shaped.openClaim;
    if (claim === undefined || claim.run <= 0) return { read: true, running: false, launched };
    const status = readRunStatus(repo, claim.run);
    if (!status.read) return { read: false, why: status.why };
    return { read: true, running: !status.finished, launched };
  } catch (error) {
    return { read: false, why: (error as Error).message };
  }
}
