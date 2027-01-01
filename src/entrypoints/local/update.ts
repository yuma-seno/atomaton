#!/usr/bin/env bun
/**
 * update.ts — take a newer Atomaton release onto this checkout, as a pull request from
 * the person running it.
 *
 *     bun .github/atomaton-runtime/local-scripts/update.ts [--to vX.Y.Z]
 *
 * For a repository with no `ATOMATON_UPDATE_TOKEN`: the push, the pull request and its
 * validation are made with the `gh` login of whoever runs this, which is a person, so the
 * checks run. The work is `update-atomaton.ts`'s own (`openUpdatePullRequest`), not a
 * second copy of it: the branch, the commit and its `Atomaton-Overwrite` trailer are what
 * the workflow's update writes, so the first-stage check and the follow-up issue treat
 * this pull request like any other update.
 *
 * It stops at the pull request. It does not wait for the checks and does not merge: a
 * person opened it, and a person reads and merges it.
 *
 * Stops before writing anything when: the tree is dirty, `gh` is not logged in or its
 * token has no `workflow` scope (a push that changes a workflow is refused without it),
 * the tree is already on the release, or a pull request for the release is open.
 *
 * The branch is cut from `origin/<base_branch>`, not from wherever this checkout is, and
 * this checkout is put back on its own branch when the run ends.
 */
import { parseArgs } from "node:util";
import { ghRead, ghReadAs, gitRun, gitRunWith } from "../../adapters/github/gh.ts";
import { baseBranch } from "../../adapters/github/branch-reads.ts";
import { updateTokenFromGhLogin, type UpdateToken } from "../../adapters/github/update-token.ts";
import { openUpdatePullRequest, requireCleanTree } from "../machinery/update-atomaton.ts";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

/**
 * Whether the token carries `workflow` scope, or `null` when GitHub does not say.
 *
 * A classic or OAuth token (what `gh auth login` stores) answers in `X-OAuth-Scopes`; a
 * fine-grained token has no such header, and a scope that cannot be read is not one that
 * is missing -- the push is then the one that tells.
 */
function hasWorkflowScope(token: UpdateToken): boolean | null {
  const answer = ghReadAs(token, "api", "-i", "user");
  if (answer.code !== 0) fail(`gh could not reach GitHub with its login: ${answer.stderr.trim() || answer.stdout.trim()}`);
  const header = /^x-oauth-scopes:(.*)$/im.exec(answer.stdout);
  if (header === null) return null;
  return header[1]!.split(",").map((scope) => scope.trim()).includes("workflow");
}

/** Where this checkout is, as a name `git switch` takes back: its branch, or the commit when detached. */
function currentPlace(): { args: string[]; label: string } {
  const branch = gitRun("symbolic-ref", "--short", "-q", "HEAD");
  if (branch.code === 0 && branch.stdout !== "") return { args: [branch.stdout], label: branch.stdout };
  const commit = gitRun("rev-parse", "HEAD");
  if (commit.code !== 0) fail(`could not read where this checkout is: ${commit.stderr}`);
  return { args: ["--detach", commit.stdout], label: commit.stdout };
}

function main(): void {
  const { values } = parseArgs({ args: Bun.argv.slice(2), options: { to: { type: "string" } } });

  requireCleanTree();

  const token = updateTokenFromGhLogin(ghRead);
  if (token === null) fail("gh is not logged in. Run `gh auth login`, then run this again. Nothing has been changed.");
  if (hasWorkflowScope(token) === false) {
    fail(
      "the gh login has no `workflow` scope, and a release ships workflows, which GitHub refuses to push without it. " +
        "Run `gh auth refresh -h github.com -s workflow`, then run this again. Nothing has been changed.",
    );
  }

  const named = ghRead("repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner");
  const repo = named.stdout.trim();
  if (named.code !== 0 || repo === "") fail(`could not tell which repository this is: ${named.stderr.trim()}`);

  const base = baseBranch();
  if (!base.known) fail(`could not tell this project's base branch: ${base.why}`);
  // Not `gitRun`, which drops what a person's git needs to reach origin (`SSH_AUTH_SOCK`,
  // a proxy): this is their own checkout, with no run's token to keep from it.
  const fetched = gitRunWith({ env: {} }, "fetch", "--quiet", "origin", `+refs/heads/${base.branch}:refs/remotes/origin/${base.branch}`);
  if (fetched.code !== 0) fail(`could not fetch ${base.branch} from origin: ${fetched.stderr}`);

  // The update is computed from the tree it stands in, so it stands on the base branch as
  // origin has it, whatever this checkout was doing. Put back at exit -- also on the
  // run's own `process.exit`s -- because a person's checkout is not the update's to keep.
  const home = currentPlace();
  const moved = gitRun("switch", "--quiet", "--detach", `origin/${base.branch}`);
  if (moved.code !== 0) fail(`could not switch to origin/${base.branch}: ${moved.stderr}`);
  process.on("exit", () => {
    const back = gitRun("switch", "--quiet", ...home.args);
    if (back.code !== 0) {
      console.error(`error: could not switch back to ${home.label}: ${back.stderr}. Run \`git status\` to see where this checkout is.`);
    }
  });

  const result = openUpdatePullRequest({ repo, source: 0, tag: values.to ?? "", token, stopIfOpen: true });
  if ("stopped" in result) {
    const where = result.pr === undefined ? "" : `: https://github.com/${repo}/pull/${result.pr}`;
    console.error(`stopped, nothing written: ${result.why}${where}`);
    process.exit(result.stopped === "branch-differs" ? 1 : 0);
  }
  console.error(
    `opened https://github.com/${repo}/pull/${result.prNumber} on ${result.branch}. ` +
      "Its checks are running; this does not wait for them and does not merge. Read it and merge it yourself.",
  );
}

main();
