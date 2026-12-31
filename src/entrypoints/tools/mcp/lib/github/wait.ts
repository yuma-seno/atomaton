/** wait.ts — `wait_for_issue`: parking the run's issue on an issue that already exists. */
import { leftFrozen } from "../../../../../adapters/github/freeze-gate.ts";
import { commentOnDetailed } from "../../../../../adapters/github/ops/comment.ts";
import { parentChain, parentIssueOf } from "../../../../../adapters/github/parent-issue.ts";
import { WAITING_ISSUE_TAG } from "../../../../../adapters/github/tags.ts";
import { readTargetState } from "../../../../../adapters/github/target-state.ts";
import { positiveInt, z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";
import { logOp } from "../../../../../adapters/runner/ops-log.ts";
import { nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { resumeWaiters } from "../../../../machinery/resume-waiting-issue.ts";
import { enterWait, runIssue } from "./issues.ts";
import { REPO, mcpFail } from "./plumbing.ts";

export const WAIT_FOR_ISSUE_SCHEMA = z.object({
  issue: positiveInt("The number of the existing issue this one waits for."),
  summary: z
    .string()
    .min(1)
    .describe("What was done, what is left, and why it needs that issue. Posted as this run's report."),
});

/** Why `own` cannot start waiting for `awaited`, or `undefined`. */
function refusal(own: number, awaited: number): string | undefined {
  if (awaited === own) return `#${own} cannot wait for itself.`;
  const state = readTargetState(awaited, REPO);
  if (!state.known) return `Could not read #${awaited}: ${state.why}.`;
  if (state.kind === "pr") return `#${awaited} is a pull request. \`issue\` is the issue to wait for.`;
  if (state.state === "done") {
    return (
      `#${awaited} is already completed, so there is nothing to wait for. ` +
      "Take its change in with merge_base_into_branch and carry on."
    );
  }
  if (state.state === "abandoned") return `#${awaited} was closed without being completed, so nothing will deliver it.`;
  return refusalForAncestor(own, awaited);
}

/** An ancestor waits for its children to close, so neither side would ever go on. */
function refusalForAncestor(own: number, awaited: number): string | undefined {
  for (const { parent } of parentChain(own, (n) => ({ data: null, parent: parentIssueOf(REPO, n) }))) {
    if (!parent.known) return `${parent.why}.`;
    if (parent.parent === awaited) {
      return `#${awaited} is above #${own} in its tree and waits for #${own} to close, so this wait would never end.`;
    }
  }
  return undefined;
}

export async function waitForIssueTool(args: z.infer<typeof WAIT_FOR_ISSUE_SCHEMA>): Promise<McpToolResult> {
  const node = nodeNumber();
  const own = node === undefined ? undefined : runIssue(node);
  if (own === undefined) mcpFail("wait_for_issue could not find the issue this run works on, so it did nothing.");
  const summary = args.summary.trim();
  if (!summary) mcpFail("summary must be a non-empty string");
  const awaited = args.issue;
  const refused = leftFrozen(REPO, own, "parking")
    ? `#${own} is under a freeze, so it was not parked.`
    : refusal(own, awaited);
  if (refused !== undefined) mcpFail(`${refused} Nothing was written.`);

  // Parked only once the waiter is on record, or nothing would ever resume it. The tag is
  // on the first line, the one place `resume-waiting-issue.ts` reads it from a comment.
  const recorded = commentOnDetailed(REPO, awaited, `${WAITING_ISSUE_TAG.write(own)}\n#${own} is waiting for this issue.`);
  if (!recorded.ok) mcpFail(`Could not comment on #${awaited}, so #${own} is not waiting: ${recorded.stderr || recorded.stdout}`);
  const wait = enterWait(own, awaited, summary);
  if (!wait.entered) mcpFail(`#${own} is NOT waiting: the comment that parks it could not be posted (${wait.error}). Call this again.`);
  logOp("wait_for_issue", { number: own, awaited });

  // A close that landed before the park found nobody waiting. Only a known close: settling
  // an issue that is still open would hand the waiter to a person.
  const now = readTargetState(awaited, REPO);
  const stranded = now.known && now.state !== "open" && !resumeWaiters(REPO, awaited);

  return {
    text:
      `#${own} now waits for #${awaited}: this session ends here.` +
      (stranded ? ` #${awaited} has already closed, and resuming #${own} failed.` : ""),
    meta: { session_ends: true },
  };
}
