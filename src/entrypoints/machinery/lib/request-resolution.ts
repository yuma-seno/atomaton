/**
 * request-resolution.ts — ask `RESOLVER_AGENT` to bring the base into a conflicted
 * ancestor branch.
 *
 * Shared by the two things that make this request: the gate that holds a run
 * (`base-sync-gate.ts`, through `sync-ancestor-branches.ts`) and the patrol that wakes an
 * ancestor nobody asked (`patrol-turns.ts`). One spelling, so the request an agent reads
 * is the same whichever of them wrote it.
 */
import { dispatchRunner, type DispatchOutcome } from "../../../adapters/actions/dispatch.ts";
import { commentOnWithId } from "../../../adapters/github/comments.ts";
import { DISPATCH_TAG, withLLMContext } from "../../../adapters/github/tags.ts";
import { RESOLVER_AGENT } from "./base-sync-gate.ts";

/**
 * Post the request on `ancestor` and dispatch the resolver on it. `undefined` when the
 * request could not be posted, so nothing was dispatched.
 *
 * The request is a comment of its own, used as the dispatch's marker: the agent reads the
 * thread, and a marker alone only says it is starting. A refused dispatch takes the comment
 * back down.
 */
export function requestResolution(repo: string, ancestor: number, child: number, log: (message: string) => void): DispatchOutcome | undefined {
  const request = withLLMContext(
    "include",
    [
      DISPATCH_TAG.write(RESOLVER_AGENT),
      `Atomaton: #${child} cannot start because the base branch conflicts with this issue's branch.`,
      "Call `merge_base_into_branch` to bring the base into the branch, resolve the conflicts and push.",
      "Do not open a pull request, and end without calling anyone.",
    ].join("\n"),
  );
  const id = commentOnWithId(repo, ancestor, request);
  if (id === null) {
    log(`WARN could not post the resolution request on #${ancestor}`);
    return undefined;
  }
  const outcome = dispatchRunner({
    context: `resolving the base conflict on #${ancestor} for #${child}`,
    agent: RESOLVER_AGENT,
    type: "issue",
    number: ancestor,
    repo,
    markerCommentId: id,
  });
  log(`resolution request to ${RESOLVER_AGENT} on #${ancestor}: ${outcome}`);
  return outcome;
}
