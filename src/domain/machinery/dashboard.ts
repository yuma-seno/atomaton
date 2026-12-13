/**
 * dashboard.ts — where the issue-tree dashboard is published.
 *
 * Two files need this and neither owns the other: the machinery that writes the
 * page to an orphan branch, and the footer that links to it from every comment.
 * Spelled twice, a rename would move the page and leave every comment pointing at
 * a branch that no longer exists — one broken link in every comment, from one
 * missed copy. `DATA_BRANCH` and `INDEX_BRANCH` are single constants for the same
 * reason, and this one lives in `domain/` because a writer in `entrypoints/` and a
 * reader in `entrypoints/` may both reach here.
 */

/** The orphan branch the dashboard is the only thing on. */
export const DASHBOARD_BRANCH = "atomaton-dashboard";

/** The page's name on that branch, at the root so Pages can serve the branch as-is. */
export const DASHBOARD_PATH = "index.html";
