/**
 * sub-issue-report.ts — how a finished sub-issue's result reaches its parent.
 *
 * ## The gap this fills
 *
 * Three things can notice that a sub-issue is done, and only one of them used to hand
 * the parent anything to read. A pull request merge triggered `aggregate-sub-issues.ts`,
 * which read every child's title and linked pull requests and wrote them into the
 * parent's persisted session on the `atomaton-data` branch (`beforeDispatch` in
 * `adapters/aggregation.ts`). The two IN-PROCESS closes — `request_close_issue`'s
 * `concludeIssue`, and `merge_pr`'s close-directly fallback — reached the same gate
 * having told nobody, so a parent woken by one of those was re-invoked with no idea what
 * its children had done. Worse, it was the path where the child's own words existed:
 * `request_close_issue`'s `summary` is written for the parent to read, and it was posted
 * to the CHILD's thread, which the parent never opens.
 *
 * ## Why a comment, and not the session file
 *
 * The injection was reachable only from the workflow-side path because it is a write to
 * a file on the `atomaton-data` orphan branch — a git artifact that the machinery
 * scripts own (`entrypoints/machinery/lib/atomaton-data.ts`) and that an MCP tool
 * running inside an agent's job has no reason to touch. But the summary the two
 * in-process paths hold does not need a file: it is text, and the parent's thread is
 * the one medium both sides already write to and both sides already read. So the report
 * is a comment on the parent, and the parent's next run reads it exactly the way it
 * reads everything else that happened there.
 *
 * ## What is NOT posted, and why that is right
 *
 * The two workflow-side completions — a person closing a sub-issue by hand, and a person
 * merging its pull request — have no summary to carry: no agent ran, and nothing wrote
 * down what it found. There is nothing to say beyond what GitHub already shows, so
 * nothing is said. That is the existing behaviour of both gates, unchanged.
 *
 * ## The one comment a completion gets
 *
 * The report is not the only thing the machinery wants to say about a finished child: a
 * gate that finds siblings still open posts a "N sub-task(s) still in progress" line.
 * That line used to be a comment of its own, next to the report the same completion had
 * already left on the same thread — two comments, and two notifications to everyone
 * watching, for one event. It is edited into the report now (`mergeProgressIntoReport`
 * below), because an edit reaches the same readers and notifies nobody. The line itself
 * is prose, never a command: the report is `llm-context=include`, so a line beginning
 * with `/` would read to the parent's own thread readers as somebody asking that node
 * for an agent — and an ask nothing claimed is what makes the gate answer `parent-busy`
 * and take its marker back.
 */
import { describeNeeds } from "./unfinished.ts";
import type { IssueLinks } from "../../domain/work/issue-links.ts";
import { commentOnDetailed, updateCommentDetailed, updateCommentFromView } from "./ops/comment.ts";
import { issueLinks } from "./issue-links.ts";
import { listComments, type Comment } from "./thread.ts";
import type { Fresh } from "./fresh.ts";
import { restandThread, type NodeThread } from "./node-snapshot.ts";
import { LLM_CONTEXT_TAG, withoutTags } from "./tags.ts";
import { actorOfUserType } from "./actor.ts";
import { commandLinesIn } from "../../domain/work/comment-command.ts";
import type { LinkedPr } from "../../domain/work/issue-links.ts";

export interface SubIssueReport {
  /** The sub-issue that finished. */
  child: number;
  /** What its closing run said, in its own words. Empty when it said nothing. */
  report: string;
  /** Set when the child is unfinished: the issue it needs, or `STOPPED`. */
  needs?: number;
  /**
   * The pull requests GitHub links to the child.
   *
   * `undefined` means they could not be read, which is not the same answer as an empty
   * list and is reported as its own sentence — the same rule that made the old
   * `gatherSubResults` track "none found" and "could not look" apart.
   */
  pullRequests?: readonly LinkedPr[];
}

/**
 * The folded block the parent's thread carries: `<details>`, so a thread with
 * several finished children is still scannable, with `llm-context` written as
 * `include` because this is context the parent's aggregation is meant to read
 * rather than bookkeeping.
 *
 * The child's number is in the body rather than the summary line, so the summary keeps
 * the one spelling the folded-report convention has.
 */
export function subIssueReportBody(report: SubIssueReport): string {
  // The child's words are not this machinery's speech, and they land on a node whose
  // state readers act on: tags are stripped first (a quoted `atomaton:aggregated=N`
  // would make the gate answer `already-aggregated` and leave the parent with no marker
  // to take back), then command lines are defused. Our own `llm-context` line is added
  // below, so it cannot be stripped by either.
  const said = withoutCommands(withoutTags(report.report.trim()));
  const lines = [
    // A different heading, so `reportedChildOf` does not count the child as done.
    ...(report.needs === undefined
      ? subIssueReportHeaderLines(report.child)
      : [`${UNFINISHED_OPENING}${report.child}** (${describeNeeds(report.needs)})`]),
    "",
    ...(said === "" ? ["Its closing run wrote no summary."] : [said]),
    "",
  ];

  if (report.pullRequests === undefined) {
    lines.push("Its pull requests could not be read.");
  } else if (report.pullRequests.length === 0) {
    lines.push("No pull requests are linked to it.");
  } else {
    lines.push("Linked pull requests:", ...report.pullRequests.map((pr) => `- #${pr.number} ${pr.title} (${pr.state})`));
  }

  lines.push("", "</details>");
  return lines.join("\n");
}

/**
 * The opening of a report, which is the one thing that says "this child's report".
 *
 * Written by `subIssueReportBody` and matched by `findSubIssueReport` from this one
 * function, so the writer and the finder cannot drift. It is a PREFIX and not the
 * fold or the heading on their own, because both of those can appear later inside the
 * child's own words: a report whose text quotes `**Sub-issue #9**` must not be taken
 * for #9's report. Nothing the child wrote can precede this opening — the machinery
 * writes it first.
 *
 * The `sub-result` tag is deliberately not what the finder keys on either: the
 * fallback progress comment carries that tag too, and taking it for a report would
 * rewrite a person-facing sentence into a fold nobody asked for — while the child's
 * own run then posts its report after it, which is the two comments this exists to
 * avoid.
 */
const REPORT_FOLD_OPEN = "<details><summary>Report</summary>";

/**
 * The opening every report carries, up to the child's number.
 *
 * One spelling for the writer and both finders: `subIssueReportHeaderLines` completes it
 * and `reportedChildOf` parses the number off the end, so a change to the fold or to the
 * heading cannot leave one of them matching a shape nobody writes.
 */
const REPORT_OPENING = `${LLM_CONTEXT_TAG.write("include")}\n${REPORT_FOLD_OPEN}\n\n**Sub-issue #`;

const UNFINISHED_OPENING = `${LLM_CONTEXT_TAG.write("include")}\n${REPORT_FOLD_OPEN}\n\n**Unfinished sub-issue #`;

function subIssueReportHeaderLines(child: number): string[] {
  return [`${REPORT_OPENING}${child}**`];
}

/**
 * The line a parent's thread gets while its subtree is still open.
 *
 * Wording unchanged from the comment it replaces, because this is what a person reads
 * about a finished child that is not the last one. No leading `/` and no tag: see the
 * module comment for the one this lands in.
 */
export function subIssueProgressLine(child: number, remaining: number, needs?: number): string {
  const ended = needs === undefined ? "completed" : `ended unfinished (${describeNeeds(needs)})`;
  return `Atomaton: Sub-task #${child} ${ended}. ${remaining} sub-task(s) still in progress.`;
}

/** How every line of that family starts, which is how a later run recognises its own. */
const PROGRESS_OPENING = "Atomaton: Sub-task #";

/**
 * `body` with the progress line replaced by `line`.
 *
 * Replaced, not appended. The gate can run more than once over the same completion — a
 * retried event, two callers racing — and it is idempotent only if the second run
 * produces the same body as the first, while the count it carries can have changed in
 * between as siblings closed. The line is recognised by the opening of the sentence
 * family this module writes, so a body with no such line is simply appended to.
 */
export function withProgressLine(body: string, line: string): string {
  const kept = body.split("\n").filter((text) => !text.trimStart().startsWith(PROGRESS_OPENING));
  return `${kept.join("\n").replace(/\s+$/, "")}\n\n${line}`;
}

/** A comment on the parent's thread, as the merger below needs it. */
export interface SubIssueComment {
  /** What `--method PATCH repos/{repo}/issues/comments/{id}` takes. */
  id: string;
  body: string;
}

/**
 * Every child whose report stands on `parent`'s thread.
 *
 * One read of the thread for all of them, where `findSubIssueReport` reads it once per
 * child: the aggregation gate asks about every open sibling at once, and a parent with
 * five of them would otherwise read the same thread five times to answer one question.
 *
 * The rule is the finder's, spelled once: a report is a body that opens with the header
 * `subIssueReportBody` writes, and a person's words are theirs even when they quote that
 * shape. Throws when the thread cannot be read — "no child has reported" and "nobody
 * could look" must not be the same answer to a gate that decides whether a parent is
 * re-invoked.
 */
export function reportedChildren(repo: string, parent: number): ReadonlySet<number> {
  const reported = new Set<number>();
  for (const comment of listComments(repo, parent)) {
    if (actorOfUserType(comment.user?.type) === "person") continue;
    const child = reportedChildOf(comment.body ?? "");
    if (child !== undefined) reported.add(child);
  }
  return reported;
}

/** The child a body is a completion report about, or `undefined` when it is not one. */
function reportedChildOf(body: string): number | undefined {
  const text = body.trimStart();
  if (!text.startsWith(REPORT_OPENING)) return undefined;
  const digits = /^(\d+)\*\*/.exec(text.slice(REPORT_OPENING.length));
  return digits === null ? undefined : Number(digits[1]);
}

/**
 * `child`'s report among its parent's `comments`, if the child's closing run has posted it.
 */
export function findSubIssueReport(comments: readonly Comment[], child: number): SubIssueComment | undefined {
  const header = subIssueReportHeaderLines(child).join("\n");
  for (const comment of comments) {
    const body = comment.body ?? "";
    // A person's words are their own, even when they quote this shape.
    if (actorOfUserType(comment.user?.type) === "person") continue;
    if (!body.trimStart().startsWith(header)) continue;
    return { id: String(comment.id), body };
  }
  return undefined;
}

/** Whether the line went into the report, and the parent's thread as read for it. */
export interface ProgressMerge {
  /** The thread has no second comment for this completion to make. */
  readonly merged: boolean;
  /** Absent when the thread could not be read. */
  readonly parent?: Fresh<NodeThread>;
}

/**
 * `child`'s report comment on `parent`, edited to carry `line`.
 *
 * Not merged when there is no report to edit yet, or the edit did not land, and the gate
 * then posts the line as its own comment. Losing the race costs a comment and never
 * information: the line says the same thing either way, and no decision anywhere reads it.
 */
export function mergeProgressIntoReport(repo: string, parent: number, child: number, line: string): ProgressMerge {
  let thread: Fresh<NodeThread>;
  try {
    thread = restandThread(repo, parent);
  } catch (error) {
    console.error(`[atomaton-report] could not look for #${child}'s report on #${parent}: ${(error as Error).message}`);
    return { merged: false };
  }
  const found = findSubIssueReport(thread.comments, child);
  if (found === undefined) return { merged: false, parent: thread };

  const body = withProgressLine(found.body, line);
  // Already carrying this exact line (the second run over the same completion).
  if (body === found.body) return { merged: true, parent: thread };

  const { code, stdout, stderr } = updateCommentFromView(thread, found.id, body);
  if (code !== 0) {
    console.error(
      `[atomaton-report] WARN could not add the progress line to #${child}'s report on #${parent}: ${stderr || stdout}`,
    );
    return { merged: false, parent: thread };
  }
  return { merged: true, parent: thread };
}

/**
 * Post `child`'s report on the issue it is under.
 *
 * Returns whether anything was posted. A root issue has no parent and gets nothing —
 * there is no thread to carry it — and a read that failed posts nothing either, because
 * where the report goes is the one thing this cannot guess. Neither is an error: the
 * close it follows has already happened, and a parent that gets no report is where the
 * machinery was before this module existed.
 */
export function reportSubIssueToParent(
  repo: string,
  child: number,
  report: string,
  links: IssueLinks = issueLinks(repo, child),
  needs?: number,
): boolean {
  if (links.unavailable) {
    console.error(
      `[atomaton-report] WARN could not read #${child}'s parent, so nothing was posted there: ${links.unavailable}`,
    );
    return false;
  }

  const parent = links.parent?.number ?? 0;
  if (parent === 0) return false;

  const body = subIssueReportBody({ child, report, needs, pullRequests: links.pullRequests });
  const { code, stdout, stderr } = commentOnDetailed(repo, parent, body);
  if (code !== 0) {
    console.error(`[atomaton-report] WARN could not post #${child}'s report on #${parent}: ${stderr || stdout}`);
    return false;
  }
  return true;
}

/**
 * The child's words, with anything a reader would take for a command defused.
 *
 * The report lands on a node that is very much alive, and the gate under it is about to
 * wake that node's agent. Two forms count, and each does its own damage: a `/name` line
 * is somebody asking for an agent, and an ask nobody claimed is what makes the gate stand
 * down with `parent-busy` and take its `atomaton:aggregated` marker back; a
 * `<!-- atomaton:dispatch=name -->` line is the machinery's own marker, which
 * `mostRecentAgentOn` reads as the agent the parent was asked for. Neither is
 * hypothetical — a directive is the ordinary way a model's report ends.
 *
 * Escaped rather than removed: a backslash in front of the character the reader starts
 * at is rendered away by CommonMark, so the page reads unchanged while the stored text
 * no longer begins with a command.
 *
 * `commandLinesIn` is the definition of which lines those are, shared with the guards
 * that refuse an agent-written body for the same reason. It matches BOTH forms through
 * `parseCommentCommand`, which is why the escape cannot be a search for `/`.
 */
function withoutCommands(text: string): string {
  const commandLines = new Set(commandLinesIn(text));
  if (commandLines.size === 0) return text;
  return text
    .split("\n")
    .map((line) => (commandLines.has(line.trim()) ? defuseCommandStart(line) : line))
    .join("\n");
}

/**
 * A backslash in front of the character the parser starts at — `/` for a command, `<`
 * for a dispatch marker.
 *
 * Found by searching for the first of either and not by position, because `lineForms`
 * strips list bullets and quote markers before it reads: `- /engineer` is a command to
 * the ask reader, and the backslash has to go after the bullet rather than in front of
 * it.
 */
function defuseCommandStart(line: string): string {
  const at = line.search(/[<\/]/);
  return at < 0 ? line : `${line.slice(0, at)}\\${line.slice(at)}`;
}
