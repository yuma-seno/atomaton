/**
 * agent-on-issue.ts — which agent last worked on a node, read from its thread.
 *
 * ## Why this exists
 *
 * "Who was working here" is asked in three places that have nothing else in common:
 * `/resume` fills in the name a person left out, the aggregation gate re-invokes
 * whoever was on the parent, and a subtree resume walks every node asking the same
 * thing. Each answered it its own way, and one of them answered it with a literal
 * `"atomaton"` -- so a project that renamed its atomaton got an aggregation
 * that dispatched an agent with no definition, from a workflow nobody was watching.
 *
 * ## Where the answer is
 *
 * The thread, not a store. A node's thread names an agent in two places, written at
 * opposite ends of a run: a RESULT comment carries `atomaton:agent` (written by
 * `post-result-comment.ts`), and a REQUEST carries the name too -- a person's
 * `/agent` command, or the `atomaton:dispatch` marker `dispatchRunner` writes when it
 * starts a run. The newest of the two is the answer, and there is nothing extra to
 * keep in sync. A store would be a second answer to a question the thread already
 * answers, and the half that falls behind is the half nobody reads.
 *
 * Reading only the result comment was a defect: a run that ends by calling a
 * session-ending tool (`launch_sub_agent`, `create_pr`, `request_close_issue`) posts
 * no result comment at all, and an atomaton that decomposes work ends exactly that
 * way -- so the parent of every orchestrated subtree had no `atomaton:agent` on it,
 * and the aggregation gate read `""`. The request that started the run is always
 * there, so it is the fallback. See `mostRecentAgent` below.
 *
 * ## Why newest first
 *
 * An issue worked by an atomaton and then an engineer must resume the engineer.
 * Taking the first match in chronological order would resume whoever went first,
 * every time, for the whole life of the issue.
 *
 * ## Why the reading is the shaped one (#1192)
 *
 * The two records are read out of comments the machinery did not write, and a raw
 * body cannot tell the three apart that this question must:
 *
 *   - a line a person typed with no entitlement to start a run (`/reviewer` on an
 *     issue an outside contributor passed by), which the entry points refuse (#217)
 *     and which must not come back through `/resume` or an aggregation
 *   - a tag in somebody's words -- a person explaining the wire format, or a notice
 *     quoting a removed comment verbatim -- which is a record only where the
 *     machinery wrote it
 *   - a fence, which makes a marker or a command a sample rather than a request
 *
 * So it starts from `shapeComment` (`adapters/github/thread.ts`): the one shaping that
 * drops a person's tags, decides the quotation, and carries the author's membership.
 * What is left is prose the author could be held to, and the commands in it are read
 * by `parseCommentCommand` -- one definition of the syntax, shared with the entry
 * points and the thread fold.
 *
 * ## Why it lives here rather than in `domain/`
 *
 * The pure half -- "the last body that names an agent" -- is a fold over strings,
 * but the question the callers ask is about a GitHub node, and answering it needs
 * `gh`. `domain/` may not reach the world, so the reader is here beside the other
 * modules that read a thread, and the tag format stays in `tags.ts` where it is
 * defined.
 */
import { listComments, shapeComment, type Comment } from "./thread.ts";
import { AGENT_TAG, proseOnly } from "./tags.ts";
import { parseCommentCommand } from "../../domain/work/comment-command.ts";
import type { ThreadEntry } from "../../domain/work/thread.ts";
import { authorCanWrite } from "./author-can-write.ts";

/** Whether the person with this login may start a run here; the caller binds the repository. */
export type CanWrite = (login: string | undefined) => boolean;

/**
 * The agent one shaped comment names -- as the run that reported, or as the run a
 * request asks for -- or `""` when it names none.
 *
 * The tags are only read where the machinery wrote them, which the shaping has
 * already enforced on a person's body (`withoutTags`) and the quotation skip enforces
 * on a notice's preserved text. The command half is the one question the shaping
 * cannot answer alone: a person's `/reviewer` is a request only when they could start
 * a run here, and the same gate is what the entry points apply to a comment before
 * they start one (#217) -- `/resume` and the aggregation must not be the way around
 * it.
 */
function agentNamedBy(entry: ThreadEntry, canWrite: CanWrite): string {
  if (entry.quoted === true) return "";
  const reported = entry.isHuman ? undefined : AGENT_TAG.readProse(entry.body);
  if (reported !== undefined) return reported;
  // `parseCommentCommand` reads both a person's `/agent` command and the
  // `atomaton:dispatch` marker the machinery writes -- one definition of "this body
  // asks for an agent", shared with the thread reader and the entry parser. Prose
  // only, for the same reason the tag read above is (#304): a marker or command quoted
  // in a fenced sample is documentation, and the machinery writes both in prose.
  const agent = parseCommentCommand(proseOnly(entry.body)).agent;
  // Asked only of a person's actual command, so a thread of ordinary remarks makes no call.
  if (agent !== "" && entry.isHuman && !canWrite(entry.authorLogin)) return "";
  return agent;
}

/**
 * The agent named by the most recent comment that names one, or `""`.
 *
 * Empty is a real answer and not an error: a node nothing has run on has no agent
 * to resume, and every caller says so in its own way rather than dispatching an
 * agent called "".
 *
 * ## Two records, and why both are read
 *
 * A node's thread names an agent in two places, written at opposite ends of a run:
 *
 *   - a RESULT comment carries `atomaton:agent`, written by `post-result-comment.ts`
 *     when a run ends and reports
 *   - a REQUEST carries the name too -- a person's `/agent` command, or the
 *     `atomaton:dispatch` marker `dispatchRunner` writes when it starts a run
 *
 * Reading only the first was the defect this fallback fixes. A run that ends by
 * calling a session-ending tool -- `launch_sub_agent`, `create_pr`,
 * `request_close_issue` -- posts no result comment at all (atoma's loop stops the
 * moment the tool returns, so there is no closing text to post), and an atomaton
 * that decomposes work ends exactly that way. So the parent of every orchestrated
 * subtree had no `atomaton:agent` on it, and the aggregation gate -- which asks this
 * question to re-invoke the parent -- read `""` and dispatched an agent called "".
 *
 * The request is always there: a run is started by a person's command or by the
 * machinery's marker, and neither is skipped. So the newest of the two records is
 * the answer, and a node whose last run left no report is still named by the request
 * that started it.
 *
 * Newest-first across BOTH, not "result first": a node asked for `/engineer` after an
 * atomaton's result comment must answer `engineer`, and preferring the result would
 * answer `atomaton` for the rest of the node's life.
 *
 * The comments arrive whole and unread: shaping them is this function's job, because
 * a caller that shaped them itself would be a second reading of the same evidence.
 */
export function mostRecentAgent(comments: readonly Comment[], canWrite: CanWrite): string {
  for (let i = comments.length - 1; i >= 0; i--) {
    const named = agentNamedBy(shapeComment(comments[i]!), canWrite);
    if (named !== "") return named;
  }
  return "";
}

/**
 * The same question, asked about a node.
 *
 * A failed read returns `""` rather than throwing, which is the same answer as a
 * node nothing ran on. The callers treat both as "nobody to start", and the
 * alternative -- failing a dispatch over a mention-like lookup -- would turn a
 * transient API error into work that never resumes.
 *
 * The read is `listComments`, the shared one: the pages past the first are split
 * there, and a read that did not split them used to throw here and answer `""` — which
 * `/resume` reads as "nobody to start", silently skipping the node.
 */
export function mostRecentAgentOn(repo: string, number: number, list = listComments): string {
  try {
    return mostRecentAgent(list(repo, number), (login) => authorCanWrite(repo, login));
  } catch {
    return "";
  }
}
