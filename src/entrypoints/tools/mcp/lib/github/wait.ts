/** wait.ts — `wait_for_issue`: parking the run's issue on an issue that already exists. */
import { positiveInt, z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";

export const WAIT_FOR_ISSUE_SCHEMA = z.object({
  issue: positiveInt("The number of the existing issue this one waits for."),
  summary: z
    .string()
    .min(1)
    .describe("What was done, what is left, and why it needs that issue. Posted as this run's report."),
});

export async function waitForIssueTool(_args: z.infer<typeof WAIT_FOR_ISSUE_SCHEMA>): Promise<McpToolResult> {
  return "";
}
