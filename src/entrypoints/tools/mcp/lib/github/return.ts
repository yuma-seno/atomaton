/** return.ts — `return_to_parent`: giving a sub-issue back to its parent unfinished. */
import { describeGateResult } from "../../../../../adapters/aggregation.ts";
import { positiveInt, z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";
import { isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { returnToParent, type ReturnResult } from "../../../lib/return-to-parent.ts";
import { runIssue } from "./issues.ts";
import { REPO, log, mcpFail } from "./plumbing.ts";

export const RETURN_TO_PARENT_SCHEMA = z.object({
  needs: positiveInt("The number of the issue that has to be completed before this one can be."),
  summary: z
    .string()
    .min(1)
    .describe("What was done, what is left, and why it needs that issue. The parent reads this as the sub-issue's report."),
});

export async function returnToParentTool(args: z.infer<typeof RETURN_TO_PARENT_SCHEMA>): Promise<McpToolResult> {
  const node = nodeNumber();
  const issue = node === undefined ? undefined : runIssue(node);
  if (issue === undefined) mcpFail("return_to_parent could not find the issue this run works on, so it did nothing.");
  const summary = args.summary.trim();
  if (!summary) mcpFail("summary must be a non-empty string");

  log(`Returning issue #${issue} to its parent, needing #${args.needs}`);
  let result: ReturnResult;
  try {
    result = await returnToParent({
      repo: REPO,
      issue,
      needs: args.needs,
      summary,
      ...(isPrRun() ? { pr: node } : {}),
    });
  } catch (e) {
    mcpFail(`Failed to return #${issue} to its parent: ${(e as Error).message}`);
  }
  if (result.outcome === "refused") mcpFail(result.message);

  return {
    text:
      `Issue #${issue} went back to its parent unfinished, needing #${args.needs}. ` +
      `${describeGateResult(result.aggregation, issue)} Nothing else is yours to do here.`,
    meta: { session_ends: true },
  };
}
