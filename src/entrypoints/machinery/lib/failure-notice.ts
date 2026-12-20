/**
 * failure-notice.ts — the words a failed run leaves on its thread.
 *
 * One script speaks for a run that failed: `post-result-comment.ts`. It used to be two,
 * and the second existed only because the first ran on one side of a step outcome:
 *
 *   - a "Run agent" step that came back with the core recording `failed` — a session
 *     that died on its context budget, say — reached the result comment, which had
 *     nothing of the run's own to show. That is #441: the last assistant turn was a tool
 *     call, no tool had recorded an ending, and the thread received nothing at all. No
 *     comment, no `atomaton:ended` tag to release the thread's guard, and a person had
 *     to open the run and read its log to learn that anything had happened.
 *   - a "Run agent" step that exited non-zero — a hard crash — reached nothing, because
 *     every later step was gated on that step succeeding. A separate script
 *     (`report_run_failure.ts`) covered it, in a step of its own, with the same sentence.
 *
 * One event, two writers, and the cost was the gap the split invites: a run whose step
 * succeeded but whose core filed `failed` fell between them. So the post step now runs
 * for both outcomes and this is one caller. See `post-result-comment.ts`'s "This is the
 * only writer of a run's ending".
 */
import { existsSync, readFileSync } from "node:fs";
import { recoveryLines } from "../../../domain/work/comment-command.ts";
import { mentionPrefix } from "../../../domain/work/mention.ts";
import { redact } from "../../../shared/redaction.ts";

/**
 * Lines from the run's log that might say what went wrong, when no `ATOMA_LLM_ERROR`
 * line names it.
 *
 * `warn` is not here: harmless warnings filled the five lines and pushed the real
 * cause out. The reason for an inference failure is read from its own record instead.
 */
const INTERESTING = /error|fail|panic|exception|unauthorized/i;

/** The record atoma writes for a failed inference: `ATOMA_LLM_ERROR: label=… code=… type=… <prose>`. */
const LLM_ERROR_LINE = /ATOMA_LLM_ERROR/;

/** A comment is not a log viewer. */
const EXCERPT_LINES = 5;

/**
 * What a terminal writes that a code fence cannot render.
 *
 * The excerpt is lifted out of a log and quoted into a markdown comment, and a log is a
 * terminal's output: the WARN and ERROR lines #1179 quotes arrived coloured, so the
 * comment that reached the thread showed the parameter bytes (`[2m`, `[33m`) in front of
 * every word. And this body is read back and compared byte for byte with what was written
 * (`lib/posted-comment.ts`), where an ESC a read path spells `^[` is a difference that
 * reported a comment already on the thread as a write that never landed.
 *
 * ESC introduces three shapes: `[` CSI (colours, cursor moves), `]` OSC (hyperlinks,
 * titles) and the two-byte forms; the last alternative takes an introduction this does
 * not know along with its final byte. C0 and C1 controls go with the sequences — a tab
 * is the one a log line may legitimately keep — because they are terminal instructions
 * too, and none of them means anything inside a fence.
 */
const TERMINAL_ESCAPE = /\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\|$)|\u001b\[[0-?]*[ -/]*[@-~]|\u001b[()#][0-9A-Za-z]|\u001b[ -~]/g;

/** Everything a terminal uses for control, except the tab and the line break `logExcerpt` splits on. */
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g;

/**
 * One log line as text a comment can hold: no terminal formatting, no control characters.
 */
function plainText(line: string): string {
  return line.replace(TERMINAL_ESCAPE, "").replace(CONTROL, "");
}

/**
 * The excerpt, redacted and made plain, or nothing.
 *
 * The LAST matching lines rather than the first: a log opens with start-up chatter and
 * ends with why it stopped, so the tail is the part that answers the question.
 *
 * Silent on every failure. The notice is the thing that has to go out; an excerpt is an
 * improvement to it, not a precondition for it.
 */
export function logExcerpt(text: string): string {
  const lines = text.split("\n");
  // The recorded error, when there is one, is the cause; the grep is the fallback for a
  // binary that writes no such line.
  const recorded = lines.filter((line) => LLM_ERROR_LINE.test(line));
  return (recorded.length > 0 ? recorded : lines.filter((line) => INTERESTING.test(line)))
    .slice(-EXCERPT_LINES)
    // Plain first, then redacted: an escape sequence between the halves of a credential is
    // the one way a value the redactor knows by shape gets past it.
    .map((line) => redact(plainText(line)))
    .join("\n")
    .trim();
}

/** What kind of failure a run ended in. */
export type FailureCause = "auth" | "provider" | "transient" | "context_limit" | "tool" | "cancelled" | "unknown";

const CAUSE_SENTENCE: Record<FailureCause, string> = {
  auth: "the provider rejected the credentials (authentication)",
  provider: "the provider answered with an error",
  transient: "the provider had a temporary outage",
  context_limit: "the conversation reached the context limit",
  tool: "a tool or MCP server failed",
  cancelled: "the run was cancelled",
  unknown: "the cause is not recorded",
};

/** Same wording #1636 matches for a prompt over the limit, so the two agree. */
const CONTEXT_LIMIT = /prompt is too long|context[_ ](?:length|limit|window)|too many tokens/i;
const AUTH = /\b(?:401|403)\b|unauthori[sz]ed|authentication|invalid[_ ]api[_ ]key|permission_denied|forbidden/i;
// atoma records no cancellation of its own; the runner's signal is what the log shows.
const CANCELLED = /\bSIGTERM\b|\bSIGINT\b|cancell?ed/i;
// Only codes and types that mean "try again later". 500 (api_error), other 4xx and a
// connection drop with no code are left out: when unsure, the failure is not transient,
// because a transient run writes no ending and waits for the patrol to resume it.
const TRANSIENT = /\bcode=(?:429|502|503|504|529)\b|\btype=(?:overloaded_error|rate_limit_error)\b/;
const TOOL = /\bMCP\b|tool (?:call )?(?:failed|error)/i;

/**
 * The kind of failure, from the run's record rather than from a guess at the whole log:
 * an `ATOMA_LLM_ERROR` line (its `code=`, `type=` and prose) decides provider failures;
 * without one, a cancellation signal or a tool/MCP failure line does; otherwise unknown.
 */
export function failureCause(text: string): FailureCause {
  const lines = text.split("\n");
  const recorded = lines.filter((line) => LLM_ERROR_LINE.test(line)).at(-1);
  if (recorded !== undefined) {
    if (CONTEXT_LIMIT.test(recorded)) return "context_limit";
    if (AUTH.test(recorded)) return "auth";
    if (TRANSIENT.test(recorded)) return "transient";
    return "provider";
  }
  if (lines.some((line) => CANCELLED.test(line))) return "cancelled";
  if (lines.some((line) => TOOL.test(line) && /error|fail|closed/i.test(line))) return "tool";
  return "unknown";
}

/** The cause from a run's log file; "unknown" when it cannot be read. */
export function failureCauseFrom(path: string | undefined): FailureCause {
  if (!path || !existsSync(path)) return "unknown";
  try {
    return failureCause(readFileSync(path, "utf8"));
  } catch {
    return "unknown";
  }
}

/** The excerpt from a run's log file, or "". Missing, unreadable and unsupplied are one answer. */
export function logExcerptFrom(path: string | undefined): string {
  if (!path || !existsSync(path)) return "";
  try {
    return logExcerpt(readFileSync(path, "utf8"));
  } catch {
    return "";
  }
}

/**
 * What the failure notice says, from the line that names the run.
 *
 * The caller writes the tags above it — `post-result-comment.ts` through the result
 * comment's own header — and this is the prose under them.
 *
 * `notify` opens the notice with the person. The result comment, the only caller, names
 * the person in its own mention sentence at the bottom instead, where every other
 * ending on the thread names them, so it passes no `notify`.
 *
 * `runUrl` is passed by the caller whose comment carries no footer, and omitted by the
 * one whose footer already has the run link, so one fact is not printed twice in one
 * comment.
 *
 * The excerpt is last. It is usually about the infrastructure — "MCP server closed
 * connection", "Unexpected while resolving package" — which no agent and often no
 * person can act on. It is kept because occasionally it is the answer, and put below
 * the part that always matters.
 */
export function failureLines(args: {
  agent: string;
  excerpt: string;
  cause?: FailureCause;
  notify?: string;
  runUrl?: string;
}): string[] {
  const lines = [
    // No "the run failed": a run's colour is decided by whether the notice posted, and
    // a notice that landed leaves the run green — the same words would contradict the
    // run the reader can see.
    `${mentionPrefix(args.notify)}Atomaton: \`${args.agent}\` did not finish: ${CAUSE_SENTENCE[args.cause ?? "unknown"]}.`,
    "",
    // The fact somebody who has used Atomaton before will assume the opposite of.
    "**The session was saved.** What this run worked out is still there.",
    "",
    // The two ways forward, worded beside the one definition of the command syntax they
    // spell — shared with the run watch's notice, which says them for a run that never
    // got far enough to report anything at all.
    ...recoveryLines(args.agent),
  ];
  if (args.cause === "transient") {
    lines.push("", "Because the failure is temporary, the patrol will resume this run.");
  }
  if (args.runUrl) lines.push("", `Workflow logs: ${args.runUrl}`);
  if (args.excerpt) {
    lines.push("", "From the log, which is often about the infrastructure rather than the work:", "```", args.excerpt, "```");
  }
  return lines;
}
