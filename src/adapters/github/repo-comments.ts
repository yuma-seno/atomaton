/**
 * repo-comments.ts — every issue and pull request comment of the repository, updated
 * since a time.
 *
 * Not a node's thread (that is `thread.ts`'s `listComments`, and
 * `tests/contract/comment-read-sites.test.ts` keeps it the only one): this is the
 * repository-wide endpoint, read by the patrol's collection for the token line each
 * run's result comment carries.
 *
 * `since` is GitHub's, and it compares the UPDATED time. That is the one wanted: the
 * token line is added to a comment that already exists (`post-result/footer.ts`), so a
 * comment created before `since` and edited after it is read.
 *
 * Only comments that carry a token line come back whole; the rest are not needed, and
 * a body is most of what a page weighs.
 */
import type { RepoComment } from "../../domain/record/collect.ts";
import { ghPaginated } from "./gh.ts";

/** Throws when a page cannot be read: a partial answer would move the collection past what it missed. */
export function commentsUpdatedSince(since: string | undefined): RepoComment[] {
  const query = `per_page=100${since === undefined ? "" : `&since=${encodeURIComponent(since)}`}`;
  return ghPaginated<RepoComment>(
    "api",
    `repos/{owner}/{repo}/issues/comments?${query}`,
    "--jq",
    '[.[] | select((.body // "") | test("_Tokens:")) | {id, body, issue: (.issue_url | split("/") | last | tonumber), createdAt: .created_at}]',
  );
}
