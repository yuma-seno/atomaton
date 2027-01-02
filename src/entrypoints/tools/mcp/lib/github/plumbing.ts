/**
 * plumbing.ts — what every github tool family shares: the process's own startup, the
 * `gh` invocation helpers, and the argument schemas the tools are defined with.
 *
 * ## The startup, and why it lives here
 *
 * A family module cannot say which of its calls happens first, but this one can: it is
 * the entry's first dependency, so what sits at the top of it runs before a tool is
 * registered. `log`, then `hardenCredentialHolder`, then `REPO` — the order the single
 * file had, kept because the hardening narrows `PATH` and resolving the repository is
 * the call that benefits from running after it (`lib/harden.ts`). Resolved first, one
 * `git` would run while a directory a peer can write to was still on this `PATH`.
 *
 * IMPORTANT: this process's `process.stdout` IS the JSON-RPC transport — never
 * `console.log()` in this file or in anything it calls in-process; always
 * `console.error()` (`log()` below) for logging.
 */

import { DEFECT_KINDS, NON_SERVER_SOURCES } from "../../../../../domain/work/filed-issue.ts";
import { ghGraphqlRead, ghRead, splitConcatenatedJson } from "../../../../../adapters/github/gh.ts";
import { resolveRepoSlug } from "../../../../../adapters/github/repo-slug.ts";
import { positiveInt, stringArray, z } from "../../../../../adapters/mcp/mcp-tool.ts";
import { isIssueRun, isPrRun, nodeNumber } from "../../../../../adapters/runner/run-node.ts";
import { hardenCredentialHolder } from "../../../lib/harden.ts";

export function log(msg: string): void {
  console.error(`[atomaton-github] ${msg}`);
}

// On the trusted OS user: this process holds a credential, and the shell and every
// third-party server run as a different one, so neither can read its environment.
// Within this class it still makes itself unreadable to its peers and drops
// writable directories from its PATH. See `../lib/harden.ts` for what that closes,
// what it costs, and what it deliberately leaves open.
hardenCredentialHolder(log);
// Resolved once at load and silently: `main()` below refuses a run whose
// environment and checkout both named no repository, which is where the message
// saying what to do about it belongs.
export const REPO = resolveRepoSlug() ?? "";

export function mcpFail(message: string): never {
  throw new Error(message);
}

export function ghJsonOrThrow<T>(...args: string[]): T {
  const { code, stdout, stderr } = ghRead(...args);
  if (code) mcpFail(stderr || stdout);
  return stdout ? (JSON.parse(stdout) as T) : (null as T);
}

/**
 * A `gh api` LIST read with every page of it, or a tool error.
 *
 * `ghJsonOrThrow` cannot read a paginated listing: with `--paginate`, `gh` writes each
 * page's array back to back, so from the second page on the stream is not one JSON
 * document and `JSON.parse` throws on it. The tempting way out — leave `--paginate` off
 * and parse the page that comes — is what `list_pr_review_comments` did, and it hid
 * every review comment past the first page while still reporting `omitted: 0`. This
 * tool's contract says a non-zero `omitted` is the reason to believe something was left
 * out, so the loss was indistinguishable from a short thread.
 *
 * `splitConcatenatedJson` is the repository's splitter for exactly this shape; the
 * flattening below is `ghPaginated`'s. This reads with `ghRead` rather than
 * `ghPaginated` only to keep this file's failure policy, which is one: a failed read is
 * a tool error here, never an empty list — an empty review comment list is the answer
 * that means "nobody commented on this code".
 */
export function ghJsonPagesOrThrow<T>(...args: string[]): T[] {
  const { code, stdout, stderr } = ghRead(...args, "--paginate");
  if (code) mcpFail(stderr || stdout);
  const flat: T[] = [];
  for (const page of splitConcatenatedJson(stdout)) {
    if (Array.isArray(page)) flat.push(...(page as T[]));
  }
  return flat;
}

/**
 * How many objects a listing's filter matches, as GitHub counts them.
 *
 * A list answer stops at `limit`, so its length is how many were SHOWN and never how
 * many there are: 30 back from a repository holding 87 is a page, and nothing in the
 * answer said so. `totalCount` is GitHub's own count of the same filter in one request,
 * and unlike `gh --paginate` it does not stop counting at the pagination ceiling.
 *
 * A failure is not the listing's failure — the rows are already read, and the count is
 * decoration on them — so the reason is returned for the answer to carry instead of
 * being thrown over a list that succeeded. The caller shapes the two cases into the
 * same fields, which is why the two keys are spelled here rather than there.
 */
export function filterCount(
  field: "issues" | "pullRequests",
  states: string[],
  labels: string[],
): { total: number } | { total_unavailable: string } {
  const [owner, repo] = REPO.split("/", 2);
  if (!owner || !repo) return { total_unavailable: `"${REPO}" is not an owner/name repository` };
  // States and labels are spelled into the query rather than passed as variables:
  // `gh api graphql -F` in this adapter carries scalars, and a GraphQL list literal is
  // exactly what a JSON array already reads as. Only the label names come from a caller,
  // and `JSON.stringify` quotes them as GraphQL strings.
  const filter = [
    `states:[${states.join(",")}]`,
    ...(labels.length ? [`labels:${JSON.stringify(labels)}`] : []),
  ].join(",");
  const query =
    `query($owner:String!,$repo:String!){repository(owner:$owner,name:$repo){` +
    `${field}(${filter}){totalCount}}}`;
  try {
    const data = ghGraphqlRead<{ repository?: Record<string, { totalCount: number } | undefined> }>(query, {
      owner,
      repo,
    });
    const count = data.repository?.[field]?.totalCount;
    // A missing field is GitHub answering something else, not zero of them.
    return typeof count === "number" ? { total: count } : { total_unavailable: "GitHub returned no totalCount" };
  } catch (error) {
    return { total_unavailable: (error as Error).message };
  }
}

export async function resolveIssueId(number: number): Promise<string> {
  const [owner, repo] = REPO.split("/", 2);
  const d = ghGraphqlRead<{ repository: { issue: { id: string } } }>(
    "query($owner:String!,$repo:String!,$num:Int!){repository(owner:$owner,name:$repo){issue(number:$num){id}}}",
    { owner: owner!, repo: repo!, num: number },
  );
  return d.repository.issue.id;
}

/**
 * What each shape of tool calls its number.
 *
 * These were both `number`, with `adapters/mcp/mcp-tool.ts` folding four synonyms into it —
 * `issue_number`, `pr_number`, `pull_number`, `pull_request_number` — before the
 * schema was allowed to see the call. Only ONE of those was ever observed
 * (`issue_number`, three times in one run); the other three were speculative, which
 * that file's own comment forbids: "a speculative synonym is indistinguishable from a
 * typo, and quietly accepting a typo is the defect strictness exists to prevent".
 *
 * So the name is the one a model reaches for, and there are no synonyms. Every tool
 * here addresses exactly one kind of object — the schemas were already split
 * issue-shaped and PR-shaped, and each tool's name (`get_issue`, `merge_pr`) fixes
 * which — so there is nothing ambiguous about spelling it out. The same repair as
 * atoma#24's `load_skill`, which had grown five spellings of one argument.
 *
 * Constants because each name is written twice: once in the schema below and once in
 * the refusal a caller reads when they leave it out. That is exactly the pair that
 * drifted in atoma#24.
 */
export const ISSUE_NUMBER_ARG = "issue_number";
const PR_NUMBER_ARG = "pull_number";

/**
 * Schema for read-only ISSUE lookups whose `number` defaults to the node this run
 * sits on.
 *
 * Deliberately not used for mutations. Inferring the target of an irreversible,
 * outward-facing action from an environment variable turns a malformed call into a
 * wrong merge instead of an error message.
 *
 * The default is the run's NODE (`adapters/runner/run-node.ts`), which on a pull
 * request run is the pull request itself: issues and pull requests share one
 * number space, so the number resolves either way, and the result says which one
 * came back with `kind`. A defaulted PR read during an issue run is refused
 * instead — see `PR_CONTEXT_NUMBER_ARG_SCHEMA` below for the failure that refusal
 * exists for.
 */
export const ISSUE_CONTEXT_NUMBER_ARG_SCHEMA = z.object({
  [ISSUE_NUMBER_ARG]: positiveInt("Issue number (no `#`). Omit to use this run's node (issue or PR).").optional(),
});

/**
 * Schema for a read-only PULL REQUEST lookup that may default to this run's own.
 *
 * The default is available only when the run really is a pull request run —
 * `isPrRun()` from `adapters/runner/run-node.ts`, which reads the `TYPE` the
 * runner sets. Issues and pull requests share one number space, so an issue
 * run's number is a perfectly valid-looking pull request number belonging to a
 * different thing entirely — and the resulting `gh pr view <issue-number>` fails
 * with a GitHub error about resolving a PullRequest, which reads as a broken
 * tool rather than a missing argument.
 */
export const PR_CONTEXT_NUMBER_ARG_SCHEMA = z.object({
  [PR_NUMBER_ARG]: positiveInt("PR number (no `#`). Omit only on a PR run; required on an issue run.").optional(),
});


export const ISSUE_COMMENTS_SCHEMA = z.object({
  [ISSUE_NUMBER_ARG]: positiveInt("Issue number (no `#`). Omit for this run's issue.").optional(),
  from: positiveInt("First comment (1-based, matches `search_issues`'s `comment`).").optional(),
  to: positiveInt("Last comment, inclusive (default: `from`).").optional(),
  // A character offset, not a comment number, so it is not `positiveInt`: 0 is a
  // valid offset and means the beginning.
  body_offset: z.coerce
    .number()
    .int()
    .min(0)
    .describe("0-based char offset into ONE truncated comment (`from` required, `to` equal or omitted).")
    .optional(),
});

/**
 * Resolve an issue read's target, falling back to the node this run sits on.
 *
 * Models omit it entirely when they are already reasoning about a single issue,
 * which used to surface as a required-argument error and burn an iteration. On an
 * issue run the node is the issue; on a pull request run it is the pull request,
 * whose number answers the issue-shaped read because the number space is shared —
 * and the result's `kind` says which one came back. The conflation this replaces
 * is #248: the run's environment used to hold the SESSION's issue under
 * `ISSUE_NUMBER`, which on a pull request run was the parent issue, not the node.
 */
export function issueContextNumber(args: { issue_number?: number }): number {
  if (args[ISSUE_NUMBER_ARG] !== undefined) return args[ISSUE_NUMBER_ARG];
  const node = nodeNumber();
  if (node === undefined) {
    mcpFail(
      `\`${ISSUE_NUMBER_ARG}\` was omitted and this run has no node number in its environment. ` +
        `Pass \`${ISSUE_NUMBER_ARG}\` explicitly.`,
    );
  }
  return node;
}

/**
 * Resolve a pull request read's target, falling back to this run's own pull request
 * only when the run is a pull request run.
 *
 * The type check is the whole point. Issues and pull requests share one number
 * space, so a number that is an issue's here is a perfectly valid-looking pull
 * request number belonging to a different thing entirely — and the resulting
 * `gh pr view <issue-number>` fails with a GitHub error about resolving a
 * PullRequest, which reads as a broken tool rather than a missing argument.
 */
export function prContextNumber(args: { pull_number?: number }): number {
  if (args[PR_NUMBER_ARG] !== undefined) return args[PR_NUMBER_ARG];
  if (!isPrRun()) {
    mcpFail(
      `\`${PR_NUMBER_ARG}\` was omitted, and this run is on ` +
        (isIssueRun() ? `issue #${nodeNumber()}` : "neither an issue nor a pull request") +
        ". Pass the pull request's number explicitly — an issue's number is not a pull request's.",
    );
  }
  const node = nodeNumber();
  if (node === undefined) {
    mcpFail(
      `\`${PR_NUMBER_ARG}\` was omitted and this run has no node number in its environment. ` +
        `Pass \`${PR_NUMBER_ARG}\` explicitly.`,
    );
  }
  return node;
}

/**
 * The arguments of BOTH issue-creating tools.
 *
 * One schema rather than two, because the two differ in the edge they record -- a
 * link under this run's issue, or no parent at all -- and not in what the caller
 * provides. Two copies would be the pair that drifts.
 */
export const ISSUE_ARGS_SCHEMA = z.object({
  title: z.string().min(1).describe("Concise issue title."),
  body: z.string().optional().describe("Markdown body (required; empty/whitespace refused)."),
  labels: stringArray("Existing repo labels to apply.").optional(),
});

/**
 * `create_root_issue`'s arguments: the shared ones, plus the one only it takes.
 *
 * Separate from `ISSUE_ARGS_SCHEMA` because a child is linked under its parent and has no
 * use for a second edge to an issue that waits for it.
 */
export const ROOT_ISSUE_ARGS_SCHEMA = ISSUE_ARGS_SCHEMA.extend({
  path: z
    .string()
    .min(1)
    .nullable()
    .describe(
      "Defect file path or `null` (decision/missing tool). Outside yuma-seno/atomaton, release-delivered files error and post upstream text.",
    ),
  defect: z
    .object({
      source: z.string().min(1).describe(
        `Server name (e.g. \`shell\`, \`github\`) or ${NON_SERVER_SOURCES.map((s) => `\`${s}\``).join(", ")}.`,
      ),
      kind: z.enum(DEFECT_KINDS).describe(
        "`no_answer` (timeout/crash), `error` (failed/refused), `wrong_result` (bad output), `missing` (absent tool/dep).",
      ),
    })
    .nullable()
    .describe("Dedup key for defects, or `null` otherwise."),
  waiting_issue: z
    .number()
    .int()
    .positive()
    .optional()
    .describe(
      "This run's issue if blocked (ends session; `commit_and_push` first). Sub-issues needing default-branch fixes omit and call `return_to_parent`.",
    ),
});

export const LIST_ISSUES_SCHEMA = z.object({
  state: z.enum(["open", "closed", "all"]).optional().describe("State filter (default: 'open')."),
  labels: stringArray("Filter by existing repo labels.").optional(),
  limit: positiveInt("Max issues (default 30, max 100).").max(100).optional(),
});

export const CREATE_PR_SCHEMA = z.object({
  title: z.string().min(1).describe("Concise PR title."),
  body: z.string().optional().describe("Markdown body (traceability metadata added automatically)."),
  // Required, and one value (#1107): every pull request has a next holder, and the
  // caller names it -- an agent's name, or `""` for a person. Left optional, the two
  // ways of saying nobody (an omitted argument and `""`) produced the same pull
  // request, so "nobody was chosen" and "a person takes it" were indistinguishable in
  // the call itself, and a pull request nobody had chosen for was the common outcome.
  // The argument is not split into a name plus a flag: one value is what the body line,
  // the dispatch and the label all read.
  reviewer: z
    .string()
    .describe('Required next holder: existing agent name (e.g. `reviewer`, dispatched on green CI) or `""` (hands PR to a person).'),
  on_red: z
    .string()
    .optional()
    .describe('Agent dispatched on red CI (required when `reviewer` is an agent; refused when `""`). Use `reviewer` if red is intended.'),
});

/** Schema for `hand_off_after_ci`. */
export const HAND_OFF_AFTER_CI_SCHEMA = z.object({
  on_green: z.string().describe("Agent dispatched on green CI."),
  on_red: z.string().describe("Agent dispatched on red CI."),
  report: z.string().describe("Closing report posted as the run's comment (ends session)."),
});

/**
 * Schema for replacing the body of a pull request that already exists.
 *
 * `pull_number` is required rather than defaulting to this run's node, which is the rule
 * this file states for every mutation ("Deliberately not used for mutations", above
 * `ISSUE_CONTEXT_NUMBER_ARG_SCHEMA`). Both of its reasons hold here, and this tool adds
 * a third: the body of any pull request can be replaced, so a call with the argument
 * left out has no self-evident target — and the read-only default would have made it
 * this run's node, whose number on an issue run names a different object entirely.
 */
export const UPDATE_PR_SCHEMA = z.object({
  [PR_NUMBER_ARG]: positiveInt("PR number (no `#`). Required."),
  body: z
    .string()
    .describe("New Markdown prose only; omit `/<agent>`, tags, `Part of #N`, `Opened by`, and closing keywords (preserved automatically)."),
});

export const LIST_PRS_SCHEMA = z.object({
  state: z.enum(["open", "closed", "merged", "all"]).optional().describe("State filter (default: 'open')."),
  limit: positiveInt("Max PRs (default 30, max 100).").max(100).optional(),
});

export const SEARCH_CODE_SCHEMA = z.object({
  query: z.string().min(1).describe("GitHub code-search query (scoped to this repo)."),
});
export const GET_BRANCH_SCHEMA = z.object({
  // `branch`, not `name`, so this and `sync_branch` call one thing by one name.
  branch: z.string().min(1).describe("Branch name (e.g. 'main')."),
});
export const GET_CHECK_RUNS_SCHEMA = z.object({
  ref: z.string().min(1).describe("Commit SHA, branch, or tag."),
});
export const LIST_WORKFLOW_RUNS_SCHEMA = z.object({
  workflow: z.string().min(1).optional().describe("Workflow filename (e.g. 'atomaton-check.yml') or numeric id."),
  branch: z.string().min(1).optional().describe("Head branch filter."),
  status: z
    .enum([
      "queued", "in_progress", "completed", "waiting", "requested", "pending",
      "success", "failure", "cancelled", "skipped", "timed_out", "action_required", "neutral", "stale",
    ])
    .optional()
    .describe("Run status or conclusion filter."),
  limit: positiveInt("Max runs, newest first (default 10, max 50).").max(50).optional(),
});
export const GET_WORKFLOW_RUN_SCHEMA = z.object({
  run_id: positiveInt("Workflow run id (from `list_workflow_runs`)."),
  from: positiveInt("1-based start job (failed jobs first; see `note` when truncated).").optional(),
});
export const GET_JOB_LOG_SCHEMA = z.object({
  job_id: positiveInt("Job id (from `get_workflow_run`)."),
  end_line: positiveInt("1-based inclusive end line (reads window ending here).").optional(),
});
export const SYNC_BRANCH_SCHEMA = z.object({
  branch: z.string().optional().describe("Branch to sync (default: current branch)."),
});

export const COMMIT_AND_PUSH_SCHEMA = z.object({
  message: z.string().describe("Commit message."),
  resolved_paths: stringArray("Conflicted path(s) resolved in the worktree (no conflict markers); required for every unmerged path.").optional(),
});

const BASE_FILE_EDIT_SCHEMA = z.object({
  path: z.string().min(1).describe("Path under `.github/atomaton/` on the base branch (`config.yaml` refused)."),
  old: z.string().optional().describe("Unique exact text to replace on the base branch."),
  new: z.string().optional().describe("Replacement for `old`."),
  content: z.string().optional().describe("Whole new file (mutually exclusive with `old`/`new`)."),
});

export const OPEN_BASE_EDIT_PR_SCHEMA = z.object({
  title: z.string().min(1).describe("PR title."),
  message: z.string().min(1).describe("Commit message."),
  files: z.array(BASE_FILE_EDIT_SCHEMA).min(1).describe("Files to amend (`old`/`new` or `content`)."),
  body: z.string().optional().describe("Explanation appended below the generated header, reviewer line, and file list."),
  reviewer: z.string().optional().describe('Reviewer agent (default: `reviewer`; `""` leaves it for a person).'),
});

/**
 * Fields of one REST object, and nothing else.
 *
 * Every tool below that reached `gh api` returned the response whole. That is not
 * a small waste: a tool result joins the session and is resent on every later
 * inference in it, so an unread field is rent charged for the rest of the issue's
 * life. Measured on this repository:
 *
 *   get_check_runs   24,954 -> 1,363 bytes   (18x; `app` is 2,244 bytes PER RUN,
 *                                             the same App description eight times)
 *   get_branch       11,614 ->    81 bytes   (143x; `commit` is 11,164 of it)
 *   get_pr_reviews      905 ->   ~400 bytes  (2x; already trimmed by `gh --json`)
 *
 * A projection is strictly better than a cap: the cap loses information and this
 * loses none. Note the pattern in those numbers -- the tools using `gh --json`
 * were already light and the ones using `gh api` were heavy, because `gh --json`
 * makes you name what you want.
 *
 * `unknown` in, typed out: these come from `ghJsonOrThrow`, and asserting a shape
 * that GitHub might change would be a lie the compiler believes.
 */
export function pick<K extends string>(source: unknown, keys: readonly K[]): Partial<Record<K, unknown>> {
  if (typeof source !== "object" || source === null) return {};
  const record = source as Record<string, unknown>;
  const out: Partial<Record<K, unknown>> = {};
  for (const key of keys) if (record[key] !== undefined) out[key] = record[key];
  return out;
}
