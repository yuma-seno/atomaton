/**
 * held-writes.ts — a run on a stopped or frozen node writes nothing to GitHub.
 *
 * A stop is taken at the agent's next turn and a freeze does not end a run at all, so a
 * run can still be calling tools after either. Each writing server wraps its dispatch here.
 * The list a server passes is of the tools that only read, so a tool added later is held
 * until somebody says it writes nothing.
 */
import { resolveRepoSlug } from "../../../adapters/github/repo-slug.ts";
import { holdOn } from "../../../adapters/github/hold-gate.ts";
import { nodeNumber } from "../../../adapters/runner/run-node.ts";
import type { McpDispatch } from "../../../adapters/mcp/mcp-tool.ts";

/**
 * The arguments by which a tool names a node other than the run's own to write to.
 * `wait_for_issue` is the exception: its `issue` is the one waited for, which it does not write.
 */
const TARGET_ARGS = ["pull_number", "issue"] as const;

/** Why nothing may be written from this run's node or one of `named`, or `undefined`. */
export function writesHeld(repo: string, named: readonly number[] = []): string | undefined {
  for (const number of new Set([nodeNumber() ?? 0, ...named])) {
    if (!repo || !Number.isInteger(number) || number <= 0) continue;
    const why = holdOn(repo, number);
    if (why !== undefined) return why;
  }
  return undefined;
}

export function refuseWhileHeld(dispatch: McpDispatch, readOnly: readonly string[]): McpDispatch {
  const reads = new Set(readOnly);
  return async (name, args) => {
    if (!reads.has(name)) {
      const keys = name === "wait_for_issue" ? [] : TARGET_ARGS;
      const named = keys.map((key) => Number((args as Record<string, unknown> | undefined)?.[key]));
      const why = writesHeld(resolveRepoSlug() ?? "", named);
      if (why !== undefined) {
        throw new Error(
          `${name} wrote nothing: ${why}. Nothing is written to GitHub while it stands, so do not retry. ` +
            "End with your report.",
        );
      }
    }
    return dispatch(name, args);
  };
}
