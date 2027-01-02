/**
 * comment-list.ts — the one read of a node's comments.
 *
 * Apart from `thread.ts` so that what `thread.ts` itself depends on can read a thread
 * without importing its way back to it (`awaited-issues.ts`).
 */
import { ghRead, mustSucceed, splitConcatenatedJson } from "./gh.ts";

/**
 * A comment as this needs it: an id to exclude by, a body to read, who wrote it, and
 * when.
 *
 * The shape `listComments` hands back, and the reason it reads whole comment objects
 * rather than a projected body list: the readers here need the id (to exclude a
 * comment), `user.type` (to tell a person from the machinery) and `created_at` (to
 * order an ask against an event outside the thread).
 */
export interface Comment {
  id: number;
  body?: string;
  /** When the comment was written, as GitHub reports it. Present on every comment the API returns. */
  created_at?: string;
  /** When the body was last written; an edit moves it. */
  updated_at?: string;
  user?: { login?: string; type?: string };
}

/**
 * A node's comments, oldest first, as one read.
 *
 * The ONE read of "every comment on this node". It was nine implementations with four
 * page strategies before: some parsed the whole stdout as one document (which throws
 * from the second page on), one split the pages by hand, one asked `--jq "[.[].body]"`
 * and lost the ids two callers need, and one read line-per-comment. Every question
 * about a thread starts from this list, so the page strategy — `--paginate` with the
 * retrying `ghRead`, pages flattened by `splitConcatenatedJson` — is decided here and
 * nowhere else.
 *
 * Whole comment objects rather than a projection: `shapeComment` needs `user.type`,
 * `readRunWatchThread` needs `created_at`, `claim-turn` needs `id`, and a projection
 * that satisfies one reader is a read the others have to re-make. A caller that wants
 * only the bodies asks `commentBodies`.
 *
 * Throws when the read fails. The failure POLICY is the caller's and stays there —
 * `aggregation.ts` answers `undetermined`, the ending read answers `readable: false`,
 * validation lets it crash — but a shared reader cannot choose between them.
 */
export function listComments(repo: string, number: string | number): Comment[] {
  const listed = ghRead("api", `repos/${repo}/issues/${number}/comments`, "--paginate");
  mustSucceed(listed, `read comments on #${number}`);
  // `--paginate` writes one JSON array per page back to back, so from the second page
  // on the stream is not one JSON document and `JSON.parse` throws on it — a node with
  // more than one page of comments read as an unreadable thread, and every reader here
  // answers an unreadable thread by standing down. Split the pages and flatten, the
  // way `ghPaginated` does; this read keeps `ghRead` rather than `ghPaginated` because
  // it is the retrying kind (see `splitConcatenatedJson` for the split of labour).
  const pages = splitConcatenatedJson(listed.stdout);
  const flat: Comment[] = [];
  for (const page of pages) {
    if (Array.isArray(page)) flat.push(...(page as Comment[]));
  }
  return flat;
}
