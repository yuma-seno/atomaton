/**
 * conclude.ts — `request_close_issue`: concluding the issue this run is on.
 *
 * On the `github` server beside `merge_pr` and `close_sub_issue` because that is the
 * server a model names when it guesses: on a server of its own, calls to
 * `mcp__github__request_close_issue` failed with "No such tool available" (#2223).
 */
import { describeGateResult, needsAttention } from "../../../../../adapters/aggregation.ts";
import { recordEndingComment } from "../../../../../adapters/github/ending-comment.ts";
import { z, type McpToolResult } from "../../../../../adapters/mcp/mcp-tool.ts";
import { isPrRun, nodeNumber, refusePrRun } from "../../../../../adapters/runner/run-node.ts";
import { concludeIssue, type ConcludeIssueResult } from "../../../lib/conclude-issue.ts";
import { log, mcpFail } from "./plumbing.ts";

export const REQUEST_CLOSE_ISSUE_SCHEMA = z.object({
  summary: z
    .string()
    .min(1)
    .describe(
      "The body of the comment this call posts: what you concluded, and why the issue's work is " +
        "complete. The parent's aggregation reads this too, so it is the one place the conclusion " +
        "is written.",
    ),
  force: z
    .boolean()
    .optional()
    .describe(
      "Set it only when the branch still holds work you know is unwanted or has landed another way. " +
        "The tool checks the issue's branch and refuses the close while a merged pull request has " +
        "not landed its tip; force does not close either — it warns a person on the issue and asks " +
        "them to decide.",
    ),
});

export async function requestCloseIssue(args: z.infer<typeof REQUEST_CLOSE_ISSUE_SCHEMA>): Promise<McpToolResult> {
  // A pull request run has no issue to conclude, and this is the first thing the
  // call checks — before its arguments, because the refusal is about the node the
  // run sits on, not about what the caller passed.
  if (isPrRun()) {
    refusePrRun(
      "request_close_issue",
      "A pull request has no issue to conclude: its outcomes are the review it posts, a fix pushed with " +
        "commit_and_push, and merge_pr — and the issue it delivers is concluded by a run on that issue, " +
        "which merge_pr's post-merge dispatch starts.",
    );
  }

  const summary = args.summary.trim();

  if (!summary) mcpFail("summary must be a non-empty string");

  const issueNumber = nodeNumber();
  if (issueNumber === undefined) {
    mcpFail("request_close_issue could not read this run's own issue number (the environment's NUMBER is unset or not a positive integer)");
  }

  log(`Concluding issue #${issueNumber}`);

  // The module's own type, not a copy of its shape. The copy had already fallen
  // behind: `concludeIssue` gained the aggregation outcome and this annotation
  // hid it.
  let result: ConcludeIssueResult;
  try {
    result = await concludeIssue(issueNumber, summary, args.force === true);
  } catch (e) {
    const message = (e as Error).message ?? String(e);
    log(`concludeIssue failed for #${issueNumber}: ${message}`);
    mcpFail(`Failed to conclude issue #${issueNumber}: ${message}`);
  }

  // The branch gate's refusal, returned to the agent rather than thrown. It is a
  // refusal to act on — deliver the branch, then ask again — not a failure to
  // conclude, so it carries none of the "Failed to conclude" wrapping a thrown
  // error gets. The session stays open: the agent is the one caller that can
  // open the delivery pull request.
  if (result.outcome === "blocked") {
    mcpFail(result.message ?? "the close was blocked, and no reason was written down");
  }

  // One sentence for both outcomes, because the difference between them is not
  // the agent's to act on or to relay. The human-authored branch used to answer
  // "it has NOT been closed automatically", and the agent — handed that as the
  // last thing it heard before ending — wrote it into its report, so a person
  // asking for work got a paragraph about which tool declined to do what (#933).
  // Who may close the issue is decided here; what the reader sees is the comment.
  const concluded = `Issue #${issueNumber} is concluded: your conclusion is on the issue.`;

  if (result.outcome !== "closed") {
    // The close request is the comment this run ends on: the session ends here
    // whatever the person decides, so the machinery's footer goes onto it.
    recordEndingComment(result.commentId, String(issueNumber));
    return { text: `${concluded} Nothing else is yours to do here.`, meta: { session_ends: true } };
  }

  // What the aggregation gate actually did, not merely that it ran. The old
  // wording -- "Phase-gating/aggregation for its parent has been checked" -- was
  // true of every outcome, including the ones where nothing was dispatched and
  // nothing will retry.
  const aggregation = result.aggregation;
  const stalled = aggregation !== undefined && needsAttention(aggregation);
  // The one answer, used twice: whether this call ends the session. Recorded from
  // here rather than inside `concludeIssue`, because a stalled gate keeps the
  // session open — the run goes on, and a comment recorded as its ending would put
  // the footer on a comment that is not the ending.
  const ends = !stalled;
  // Recorded on exactly the paths whose meta carries `session_ends` below: the
  // comment `concludeIssue` posted is this run's ending one only when the session
  // ends here, and the footer plus the metrics token line go on it only then.
  if (ends) recordEndingComment(result.commentId, String(issueNumber));

  return {
    text: [
      concluded,
      aggregation ? describeGateResult(aggregation, issueNumber) : "",
      stalled
        ? "The parent was not re-invoked, and that is not yours to fix from here: what you found is " +
          "already on the parent's thread as a report, and this issue's own report is posted. The reason " +
          "is in the run log. End your turn without repeating it."
        : "Nothing else is yours to do here.",
    ]
      .filter(Boolean)
      .join(" "),
    // Ends only when something is going to happen next, matching create_pr and
    // launch_sub_agent.
    //
    // ## Why `stalled` keeps the session open, and what it does NOT do
    //
    // Keeping it open gives the model one more turn, and that is the whole of what it
    // does. The turn used to be justified as "you are the last thing able to act on
    // that: report it on the parent issue" -- and there is no such tool.
    // `request_close_issue` acts on the issue the run is already on; nothing in this
    // server comments on an arbitrary one. The instruction asked for something the
    // tool set cannot do, and
    // the run that closed #109 did the only thing left to it: posted a second comment
    // on its own thread saying the parent was out of reach (#143).
    //
    // So the message says what is true instead. `session_ends: true` on every outcome
    // would also be defensible -- nothing is waiting on this node, and the human-facing
    // sentence is already in the tool result for whoever reads the log -- but that is a
    // control-flow change rather than a wording one, and the failing path is now the
    // one thing #143 removed: the marker write cannot report `undetermined` on a
    // transient failure without also failing its own take-back.
    meta: ends ? { session_ends: true } : {},
  };
}
