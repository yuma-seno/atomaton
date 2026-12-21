#!/usr/bin/env bun
/**
 * release-pr.ts — the three steps of the shipped release workflow, one phase each.
 *
 * A release is a pull request that bumps the version; this opens it and ends. Nothing
 * here waits for a check or a merge: the merge is `validate-pr`'s auto-merge job, which
 * recognises the pull request by its marker, its bot author, the provenance status
 * written below and the files it changed.
 *
 * ## Why three phases, not one
 *
 * The bump command is the repository's own code, and `GH_TOKEN` is what can push and
 * open a pull request. So the phase that runs the command is given no token (the
 * workflow's step carries none, and the checkout keeps none), and the phase that holds
 * the token runs nothing the repository wrote.
 *
 *   guard   refuse when `release.bump` is unset or a marked release pull request is open
 *   bump    run `release.bump.command <bump>`; fail unless exactly files inside
 *           `release.bump.paths` changed
 *   open    push `atomaton/release/<run id>`, open the pull request, write the provenance
 *           status on its head, start its validation
 *
 * Usage: release-pr.ts --phase guard|bump|open --repo OWNER/REPO --bump patch|minor|major
 */
import { parseArgs } from "node:util";
import { dispatchPrValidation } from "../../adapters/actions/dispatch-targets.ts";
import { gh, gitRun } from "../../adapters/github/gh.ts";
import { loadConfig } from "../../adapters/runner/config.ts";
import { PROVENANCE_CONTEXT, autoMergeMarkerKind } from "../../domain/delivery/auto-merge.ts";
import { pathClaimedBy } from "../../domain/delivery/path-patterns.ts";
import { defineScript } from "./lib/script-ref.ts";

export interface ReleasePrArgs {
  phase: "guard" | "bump" | "open";
  repo: string;
  bump: string;
}

export const ref = defineScript<ReleasePrArgs>(import.meta.url);

/** The marker the merge gate reads; its kind must be one `AUTO_MERGE_KINDS` knows. */
export const RELEASE_MARKER = "<!-- atomaton:auto-merge=release -->";

const BUMPS = ["patch", "minor", "major"];

function fail(message: string): never {
  console.error(`::error::${message}`);
  process.exit(1);
}

/** `release.bump`, or the end of the run: an unset key is a refusal that names it. */
function declaredBump(): { command: string; paths: string[] } {
  const bump = loadConfig().release?.bump;
  const command = bump?.command?.trim() ?? "";
  const paths = bump?.paths ?? [];
  if (!command || paths.length === 0) {
    fail(
      "`release.bump` is not set in .github/atomaton/config.yaml. Declare `release.bump.command` " +
        "(run with patch, minor or major as $1) and `release.bump.paths` (the only files it may change).",
    );
  }
  return { command, paths };
}

function guard(repo: string): void {
  declaredBump();
  const listed = gh("pr", "list", "--repo", repo, "--state", "open", "--limit", "100", "--json", "number,body");
  if (listed.code !== 0) fail(`could not list open pull requests: ${listed.stderr.trim() || `gh exited ${listed.code}`}`);
  const open = (JSON.parse(listed.stdout || "[]") as { number: number; body?: string }[]).filter(
    (pr) => autoMergeMarkerKind(pr.body ?? "") === "release",
  );
  if (open.length > 0) {
    fail(`a release pull request is already open (#${open[0]!.number}). Merge or close it before starting another.`);
  }
}

/** Every path the working tree differs from HEAD in, untracked files included. */
function changedPaths(): string[] {
  // Two plain name lists rather than `status --porcelain`: its entries start with a
  // space for an unstaged change, and `gitRun` trims its output.
  const lists = [
    gitRun("diff", "--name-only", "-z", "HEAD"),
    gitRun("ls-files", "--others", "--exclude-standard", "-z"),
  ];
  const broken = lists.find((list) => list.code !== 0);
  if (broken) fail(`git could not list the changed files: ${broken.stderr.trim()}`);
  return lists.flatMap((list) => list.stdout.split("\0").filter(Boolean));
}

function bump(kind: string): void {
  const { command, paths } = declaredBump();
  // Not through gh.ts: this is the repository's own command, and it runs with the
  // environment this step was given, which holds no token.
  const ran = Bun.spawnSync(["bash", "-c", `${command} "$1"`, "release-bump", kind], {
    stdout: "inherit",
    stderr: "inherit",
  });
  if (ran.exitCode !== 0) fail(`\`${command} ${kind}\` exited ${ran.exitCode}.`);
  const changed = changedPaths();
  if (changed.length === 0) fail(`\`${command} ${kind}\` changed nothing, so there is no release to open.`);
  const outside = changed.filter((file) => !pathClaimedBy(file, paths));
  if (outside.length > 0) {
    fail(`\`${command} ${kind}\` changed files outside \`release.bump.paths\`: ${outside.join(", ")}.`);
  }
  console.error(`release bump changed: ${changed.join(", ")}`);
}

function open(repo: string, kind: string): void {
  const { paths } = declaredBump();
  const token = process.env.GH_TOKEN ?? "";
  const runId = process.env.GITHUB_RUN_ID ?? "";
  if (!token || !runId) fail("GH_TOKEN and GITHUB_RUN_ID are required to open the release pull request.");
  const branch = `atomaton/release/${runId}`;
  const title = `release: ${kind} bump`;

  const must = (result: { code: number; stderr: string }, what: string): void => {
    if (result.code !== 0) fail(`${what} failed: ${result.stderr.trim() || `exit ${result.code}`}`);
  };
  must(gitRun("config", "user.name", "github-actions[bot]"), "git config");
  must(gitRun("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"), "git config");
  must(gitRun("checkout", "-q", "-b", branch), "git checkout");
  // Only the declared paths: what the bump step verified is all that may be committed.
  must(gitRun("add", "--", ...paths), "git add");
  must(gitRun("commit", "-q", "-m", title), "git commit");
  // The checkout keeps no credential, so the push carries the token in its URL.
  must(
    gitRun("push", `https://x-access-token:${token}@github.com/${repo}`, `HEAD:refs/heads/${branch}`),
    `push of ${branch}`,
  );

  const body = `${RELEASE_MARKER}\n\nOpened by the release workflow: \`release.bump.command ${kind}\`. It merges when CI is green.`;
  const created = gh("pr", "create", "--repo", repo, "--head", branch, "--title", title, "--body", body);
  must(created, "opening the pull request");
  const number = Number(/\/pull\/(\d+)/.exec(created.stdout)?.[1]);
  if (!Number.isInteger(number)) fail(`the pull request was opened (${created.stdout.trim()}) but its number could not be read.`);

  const head = gitRun("rev-parse", "HEAD").stdout.trim();
  must(
    gh(
      "api", "-X", "POST", `repos/${repo}/statuses/${head}`,
      "-f", "state=success", "-f", `context=${PROVENANCE_CONTEXT}`,
      "-f", "description=Opened by the release workflow",
    ),
    "writing the provenance status",
  );
  if (!dispatchPrValidation(repo, number, branch, { head })) fail(`could not start validation for PR #${number}.`);
  console.error(`opened release pull request #${number}; its merge is the auto-merge job's`);
}

function main(): void {
  const { values } = parseArgs({
    args: Bun.argv.slice(2),
    options: { phase: { type: "string" }, repo: { type: "string" }, bump: { type: "string" } },
  });
  const repo = (values.repo ?? process.env.GITHUB_REPOSITORY ?? "").trim();
  const kind = (values.bump ?? "").trim();
  if (!BUMPS.includes(kind)) fail(`bump must be one of ${BUMPS.join(", ")}; got '${kind}'.`);
  switch (values.phase) {
    case "guard": return guard(repo);
    case "bump": return bump(kind);
    case "open": return open(repo, kind);
    default: fail("usage: release-pr.ts --phase guard|bump|open --repo OWNER/REPO --bump patch|minor|major");
  }
}

if (import.meta.main) main();
