/**
 * comment-write-sites.test.ts — nothing may post, edit or delete a comment behind
 * `adapters/github/ops/comment.ts`.
 *
 * Two spellings reach a comment: the `gh issue comment` / `gh pr comment` argv, and the
 * comments endpoint through `gh api`. The first is refused outright. The second is also how
 * a comment is read, so the files that read are listed, and none of them may carry a write.
 */
import { describe, expect, test } from "bun:test";
import { codeOf, productionSources } from "./source-files.ts";

const COMPONENT = "src/adapters/github/ops/comment.ts";

/** The argv of a post, as an array or as `gh(...)`'s arguments. */
const POST_ARGV = /["'`](issue|pr)["'`]\s*,\s*["'`]comment["'`]/;

/** Workflow steps that post from their own shell script, which cannot import a component. */
const SHELL_STEPS = ["src/workflows/atomaton-manual-comment.wac.ts", "src/workflows/atomaton-pr-closed.wac.ts"];

/** The comments endpoint, of one node, of one comment or of the repository. */
const ENDPOINT = /issues\/[^\s`"']*comments/;

/** The files outside the component that name the endpoint, each to read. */
const READERS: Record<string, string> = {
  "src/adapters/github/comment-list.ts": "lists a node's comments",
  "src/adapters/github/issue-index.ts": "sweeps the repository's comments for the search index",
  "src/adapters/github/node-body.ts": "reads one comment's body",
  "src/adapters/github/removed-comment.ts": "reads the removed comment's own body and author",
  "src/adapters/github/repo-comments.ts": "sweeps the repository's comments",
  "src/entrypoints/machinery/guard-comment-during-run.ts": "reads the comment back before deleting it",
  "src/entrypoints/machinery/save-agent-session.ts": "reads its own comment back",
  "src/entrypoints/machinery/watch-for-stop.ts": "polls for new comments",
};

/** A line that names the endpoint and a writing method, or hands it to a writing call. */
const WRITE_OF_ENDPOINT = /^(?=.*issues\/[^\s`"']*comments)(?=.*(\bgh(As)?\(|["'](POST|PATCH|DELETE)["'])).*$/m;

const outside = productionSources().filter((path) => path !== COMPONENT);

describe("comment writes", () => {
  test("post through the component, not through their own argv", () => {
    const offenders = outside.filter((path) => !SHELL_STEPS.includes(path) && POST_ARGV.test(codeOf(path)));
    expect(offenders, `call ops/comment.ts instead: ${offenders.join(", ")}`).toEqual([]);
  });

  test("reach the comments endpoint only from the component and the listed readers", () => {
    const named = outside.filter((path) => ENDPOINT.test(codeOf(path)));
    expect(named.sort(), "a write belongs in ops/comment.ts; a new read is added to READERS").toEqual(
      Object.keys(READERS).sort(),
    );
  });

  test("are not made by a listed reader", () => {
    const offenders = Object.keys(READERS).filter((path) => WRITE_OF_ENDPOINT.test(codeOf(path)));
    expect(offenders, `call ops/comment.ts instead: ${offenders.join(", ")}`).toEqual([]);
  });

  test("still have the shell steps the exemption names", () => {
    expect(SHELL_STEPS.filter((path) => !POST_ARGV.test(codeOf(path)))).toEqual([]);
  });
});
