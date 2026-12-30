/** return.ts — `return_to_parent`: giving a sub-issue back to its parent unfinished. */
import { positiveInt, z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";

export const RETURN_TO_PARENT_SCHEMA = z.object({
  needs: positiveInt("The number of the issue that has to be completed before this one can be."),
  summary: z
    .string()
    .min(1)
    .describe("What was done, what is left, and why it needs that issue. The parent reads this as the sub-issue's report."),
});

/** Placeholder: the tests come first. */
export async function returnToParentTool(_args: z.infer<typeof RETURN_TO_PARENT_SCHEMA>): Promise<McpToolResult> {
  return { text: "" };
}
