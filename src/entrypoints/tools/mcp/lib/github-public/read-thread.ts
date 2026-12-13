/**
 * read-thread.ts — `read_public_thread`: one thread of somebody else's repository,
 * whole.
 *
 * ## What "whole" costs, and how it is bounded
 *
 * A result is resent on every later turn of the session, so a read that returned an
 * entire conversation would be rent charged for the rest of the run. The answer is
 * split three ways out of the one budget: a quarter for the opening body, half for the
 * conversation, a quarter for the reviews — the last of which is what a pull request is
 * read for, and which an unbounded comment read would leave nothing for. Each part says
 * what it dropped, in the text where the cut is, so a truncated read cannot be mistaken
 * for a complete one.
 *
 * ## The range contract is `get_issue_comments`'
 *
 * Same argument names, same meanings: `from` alone is that one comment, `to` alone is
 * the window ending there, a comment over its share comes back as a marked segment
 * naming the `body_offset` that reads the rest, and `body_offset` itself is refused
 * unless the range names exactly one comment. The one difference is the default, and it
 * follows from what the tool is for: `get_issue_comments` with no range starts at the
 * END of a conversation, because a caller who names no comment wants to know where
 * things stand on a thread they are already working. This tool is reading a stranger's
 * thread for the first time, so it starts at the BEGINNING — the opening body and the
 * first replies are where the context is, and `showing` says which comments those were
 * and how to read the rest.
 *
 * ## Why the conversation comes from `listComments`
 *
 * It reads the whole conversation, including the pages a named range never reaches, and
 * that waste is deliberate: `adapters/github/thread.ts` is the one reader of a node's
 * comments, and `tests/contract/comment-read-sites.test.ts` exists because nine
 * spellings of "every comment on this node" had four different page strategies, two of
 * which could not read a long thread at all. A tenth — even a leaner one that fetched
 * only the pages its range needed — is the defect that test was written against. So the
 * range is cut from a complete read, and `total` is the length of one.
 */
import { positiveInt, z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { listComments } from "../../../../../adapters/github/thread.ts";
import { readCommentBody } from "../../../../../domain/work/comment-body.ts";
import { selectCommentRange } from "../../../../../domain/work/comment-range.ts";
import { MIN_COMMENT_BUDGET, TOOL_OUTPUT_BUDGET, capText } from "../../../../../shared/tool-output.ts";
import { EXTERNAL_REPO_ARG, fail, restGet } from "./read.ts";

export const READ_PUBLIC_THREAD_DESCRIPTION =
  "Read one issue or pull request from ANOTHER repository in full: the object itself — title, state, URL, author, " +
  "whether a pull request was merged — and its conversation. A pull request carries its reviews as well. `repo` is " +
  "`owner/name` and `number` shares one number space between the two kinds, so `kind` in the answer says which one " +
  "the number named. `from` and `to` select comments exactly as `get_issue_comments` selects them — `from` alone " +
  "reads that one comment, `to` alone the window ending there — and naming neither reads the beginning of the " +
  "thread as far as one result's budget carries; `showing` always says which comments those were and of how many, " +
  "so pass `from` to read the rest. A comment longer than its share comes back as a marked segment naming the " +
  "`body_offset` that reads the rest, which needs `from` naming that one comment. Reads only: nothing here writes " +
  "to that repository.";

export const READ_PUBLIC_THREAD_SCHEMA = z.object({
  repo: EXTERNAL_REPO_ARG,
  number: positiveInt("Positive issue or pull request number in `repo`, without a leading '#'."),
  from: positiveInt(
    "First comment to return, counting from 1 in the order they were posted. " +
      "Omit to start at the beginning of the thread.",
  ).optional(),
  to: positiveInt("Last comment to return, inclusive. Defaults to `from`, so passing only `from` reads one comment.").optional(),
  // A character offset, not a comment number, so it is not `positiveInt`: 0 is a valid
  // offset and means the beginning.
  body_offset: z.coerce
    .number()
    .int()
    .min(0)
    .describe(
      "Character offset into ONE comment's body, 0-based. Set it to the offset a cut body's marker named to read " +
        "the rest. Only valid when the range selects exactly one comment: pass `from` naming that comment, and `to` " +
        "equal to it or omitted.",
    )
    .optional(),
});

/**
 * How the read's budget is split between the three parts of the answer.
 *
 * As shares of the one budget rather than as three numbers, because the property that
 * matters is that they still add up: a body allowed its own budget beside a conversation
 * allowed the whole of one is how a single answer outgrows what the session should pay
 * for it.
 */
const BODY_SHARE = Math.floor(TOOL_OUTPUT_BUDGET / 4);
const COMMENTS_SHARE = Math.floor(TOOL_OUTPUT_BUDGET / 2);
const REVIEWS_SHARE = TOOL_OUTPUT_BUDGET - BODY_SHARE - COMMENTS_SHARE;

/** How many comments the conversation's share holds at the per-comment floor — the default read. */
const COMMENTS_SHOWN = Math.floor(COMMENTS_SHARE / MIN_COMMENT_BUDGET);

/** How many review bodies the reviews' share holds at the same floor. */
const REVIEWS_SHOWN = Math.floor(REVIEWS_SHARE / MIN_COMMENT_BUDGET);

/**
 * The fields of each REST object this tool reads, and nothing else.
 *
 * `gh api` answers the whole object: the author's avatar URL, the label objects, the
 * reactions URL, the repository the row belongs to. None of it is what a caller reading
 * a thread came for, and all of it is resent on every later turn.
 */
interface RestIssue {
  number?: number;
  title?: string;
  state?: string;
  body?: string | null;
  html_url?: string;
  created_at?: string;
  closed_at?: string | null;
  user?: { login?: string };
  pull_request?: { merged_at?: string | null };
}

interface RestReview {
  state?: string;
  body?: string | null;
  submitted_at?: string;
  user?: { login?: string };
}

/**
 * A pull request's reviews, and whether there are more than were shown.
 *
 * One row past what is shown is fetched on purpose: a page that came back exactly full
 * says nothing about what is behind it, while a row past the cut is GitHub saying there
 * is at least one more. So "there are more" is measured rather than hedged.
 *
 * One page, not `--paginate`: a review list is short, and the only question about its
 * length is whether it ran past what this read shows.
 */
function reviewsOf(repo: string, number: number): { shown: Record<string, unknown>[]; showing: string } {
  const rows = restGet<RestReview[]>(`repos/${repo}/pulls/${number}/reviews?per_page=${REVIEWS_SHOWN + 1}`);
  if (!Array.isArray(rows)) fail(`GitHub returned no review list for #${number}.`);
  return {
    shown: rows.slice(0, REVIEWS_SHOWN).map((review) => ({
      state: review.state,
      author: review.user?.login,
      submitted_at: review.submitted_at,
      // A review's body is its verdict in prose, and `capText`'s marker says how much
      // was dropped — not `readCommentBody`'s, whose continuation names a `from` and a
      // `body_offset` this tool reads COMMENTS with, which a review is not.
      body: typeof review.body === "string" ? capText(review.body, MIN_COMMENT_BUDGET).text : "",
    })),
    showing:
      rows.length > REVIEWS_SHOWN ? `the first ${REVIEWS_SHOWN} review(s); there are more` : `all ${rows.length} review(s)`,
  };
}

export function readPublicThread(a: z.infer<typeof READ_PUBLIC_THREAD_SCHEMA>): string {
  const { repo, number } = a;
  const issue = restGet<RestIssue>(`repos/${repo}/issues/${number}`);
  // The issue endpoint answers a pull request too, with a `pull_request` object — that
  // is the only thing that tells the two apart at a shared number.
  const pr = issue.pull_request;

  const all = listComments(repo, number);
  const total = all.length;
  // The three cases are `get_issue_comments`': `from` alone is that one comment, `to`
  // alone is the window ENDING there, neither is the beginning of the thread.
  //
  // `from` stays undefined when only `to` was named, because the window is what
  // `selectCommentRange` computes from an absent `from`. Filling in 1 made `{to: 40}`
  // read comments 1-40, where the same call on `get_issue_comments` reads 36-40 — and
  // the description here says the window.
  const from = a.from ?? (a.to === undefined ? 1 : undefined);
  const to = a.to ?? (a.from === undefined ? COMMENTS_SHOWN : a.from);
  const range = selectCommentRange(total, from, to);

  // A continuation names ONE comment, because a character offset has no meaning across
  // several — the same refusal, and for the same reason, as `get_issue_comments`.
  if (a.body_offset !== undefined && range.count !== 1) {
    fail(
      "`body_offset` continues ONE comment, so the range has to name exactly one: " +
        (range.count === 0 ? `${range.showing}.` : `this read selects comment(s) ${range.from}-${range.to} of ${total}.`) +
        " Pass `from` naming the comment whose cut marker gave the offset.",
    );
  }

  const budget = Math.max(MIN_COMMENT_BUDGET, Math.floor(COMMENTS_SHARE / Math.max(1, range.count)));
  const comments = all.slice(range.from - 1, range.to).map((comment, i) => {
    const index = range.from + i;
    const body = comment.body ?? "";
    // Only a one-comment range can carry an offset, so no comment in a wider range is
    // ever read mid-body.
    const offset = range.count === 1 ? (a.body_offset ?? 0) : 0;
    if (offset > 0 && offset >= body.length) {
      fail(
        `Comment ${index} is ${body.length} characters long; \`body_offset\` ${offset} is past its end. ` +
          "Pass the offset its cut marker named, or omit it to read from the beginning.",
      );
    }
    return {
      index,
      author: comment.user?.login,
      created_at: comment.created_at,
      body: readCommentBody(body, { index, budget, offset }).text,
    };
  });

  const reviews = pr === undefined ? undefined : reviewsOf(repo, number);
  const body = typeof issue.body === "string" ? issue.body : "";
  return JSON.stringify({
    repo,
    number,
    kind: pr === undefined ? "issue" : "pull_request",
    title: issue.title,
    state: issue.state,
    url: issue.html_url,
    author: issue.user?.login,
    created_at: issue.created_at,
    closed_at: issue.closed_at ?? null,
    // A merged pull request is `state: "closed"` like any abandoned one, and which of
    // the two it was is the first thing a reader of somebody else's thread asks.
    ...(pr === undefined ? {} : { merged: pr.merged_at != null }),
    body: capText(body, BODY_SHARE).text,
    total_comments: total,
    // Always stated, never implied: an empty selection has to say why it is empty, or
    // it reads as "there is nothing there".
    showing: range.showing,
    comments,
    ...(reviews === undefined ? {} : { reviews: reviews.shown, reviews_showing: reviews.showing }),
  });
}
