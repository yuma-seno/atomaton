/**
 * hand-off.ts — `hand_off_after_ci`: ending a pull request run with a request that waits
 * for the head's checks and names a different agent for each answer.
 *
 * The tool starts nobody. The run's ending reads the comment written here and arms the
 * wait (`armChecksWaitStep`), so Validate PR stays the only thing that starts an agent on
 * a verdict, whether CI is still running or had already finished.
 */
import { gitRun } from "../../../../../adapters/github/gh.ts";
import { postTurnCommentDetailed } from "../../../../../adapters/github/ending-comment.ts";
import { readPullRequestOrThrow } from "../../../../../adapters/github/pull-request.ts";
import {
  AGENT_TAG,
  CHANGED_TAG,
  ENDED_TAG,
  NEXT_ON_RED_TAG,
  NEXT_TAG,
  withLLMContext,
  withoutTags,
} from "../../../../../adapters/github/tags.ts";
import { z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";
import { OPS_LOG_PATH, logOp } from "../../../../../adapters/runner/ops-log.ts";
import { isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { changedSoFar } from "../../../../machinery/lib/agent-env.ts";
import { endingIdentity } from "../../../lib/turn-identity.ts";
import { HAND_OFF_AFTER_CI_SCHEMA, REPO, mcpFail } from "./plumbing.ts";
import { agentArgument } from "./pr-write.ts";

export function handOffAfterCi(a: z.infer<typeof HAND_OFF_AFTER_CI_SCHEMA>): McpToolResult {
  const number = nodeNumber();
  if (!isPrRun() || number === undefined) {
    mcpFail("hand_off_after_ci works on a pull request run. To open a pull request, call create_pr with `reviewer` and `on_red`.");
  }
  const onGreen = agentArgument("on_green", a.on_green);
  const onRed = agentArgument("on_red", a.on_red);
  const report = withoutTags(a.report).trim();
  if (!report) mcpFail("`report` must be a non-empty string.");

  const worktree = gitRun("status", "--porcelain");
  if (worktree.code) mcpFail(worktree.stderr || worktree.stdout);
  if (worktree.stdout.trim()) mcpFail("The worktree has uncommitted changes, which CI would not judge. Call commit_and_push first.");
  const local = gitRun("rev-parse", "HEAD");
  if (local.code) mcpFail(`Cannot resolve local HEAD: ${local.stderr || local.stdout}`);
  const head = local.stdout.trim();
  const pull = readPullRequestOrThrow<{ headRefOid: string; state: string }>(REPO, number, ["headRefOid", "state"]);
  if (pull.state !== "OPEN") mcpFail(`Pull request #${number} is not open, so there is nothing to hand on.`);
  if (pull.headRefOid !== head) {
    mcpFail(
      `Local HEAD ${head.slice(0, 7)} is not the head of #${number} (${pull.headRefOid.slice(0, 7)}). ` +
        "Call sync_branch and inspect its status; if it reports 'ahead', call commit_and_push first.",
    );
  }

  // The tags come first: a report that leaves a code block open would hide any after it.
  const agent = (process.env.AGENT ?? "").trim();
  const { answers = 0, run = 0 } = endingIdentity();
  const body = withLLMContext(
    "include",
    [
      ...(agent === "" ? [] : [AGENT_TAG.write(agent)]),
      CHANGED_TAG.write(changedSoFar(OPS_LOG_PATH) ? "yes" : "no"),
      ENDED_TAG.write({ verb: "waiting", answers, run, to: "agent", checksSha: head }),
      NEXT_TAG.write(onGreen),
      NEXT_ON_RED_TAG.write(onRed),
      report,
      "",
      `Atomaton: waiting for CI on ${head.slice(0, 7)}. \`${onGreen}\` follows if it passes, \`${onRed}\` if it does not.`,
    ].join("\n"),
  );
  const posted = postTurnCommentDetailed({ number: String(number), repo: REPO, body, sessionEnds: true });
  if (!posted.ok) mcpFail(`The comment could not be posted, so nothing waits on CI: ${posted.error}. Call this again.`);
  logOp("hand_off_after_ci", { number, onGreen, onRed });

  return {
    text: `#${number} waits for CI on ${head.slice(0, 7)}: this session ends here.`,
    meta: { session_ends: true },
  };
}
