import { afterAll, describe, expect, test } from "bun:test";
import { crc32 } from "node:zlib";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { NOTICE_MARKER } from "./notify-new-release.ts";
import { updateBranchFor, updateTitle, pushArgs, branchDisagreementComment } from "./update-atomaton.ts";
import { updateTokenFromEnv } from "../../adapters/github/update-token.ts";
import { RELEASE_MANIFEST } from "../../domain/machinery/machinery-layout.ts";
import { PR_ENTRY_WORKFLOW } from "../../domain/delivery/shipped-workflows.ts";
import { ASSET_NAME } from "./notify-new-release.ts";
import { runWithFakeGh, scriptPath, hermeticEnv, commentWrites, ghBodyOf, type FakeGhRule } from "./testing/harness.ts";
import {
  BASE_FILES, CHECK, GONE, TARGET_FILES, UPSTREAM_REPO, cleanupTemps, fixtureRepo, gitIn, pushedTip, rules, temp, zipOf,
  type Tree,
} from "./testing/update-fixture.ts";
import { declinedUpdateMarker } from "./lib/declined-update.ts";
import { configDeclaration } from "../../domain/delivery/deliverable-integrity.ts";

/**
 * The update, end to end against a real git repository and a fake `gh`.
 *
 * Everything the script does is either a write into a tree, a git command, or a
 * `gh` call — so the fixture is all three: a checkout whose files exist, an origin
 * that is a real bare repository the push can land in (measured afterwards by
 * asking the bare repo for the branch), and a `gh` that answers the reads the run
 * makes. Nothing about the push or the commit is mocked; only GitHub's API is.
 */

afterAll(cleanupTemps);

const run = (
  dir: string,
  extraArgs: string[] = [],
  env: Record<string, string> = {},
  options: {
    notice?: number;
    noPrEntry?: boolean;
    openPr?: number;
    closedPr?: number;
    mergedPr?: number;
    /** The releases' own trees, for a test whose release ships something in particular. */
    base?: Tree;
    target?: Tree;
  } = {},
  // Prepended, because the rules for a dispatch are MORE specific than the ones
  // above: a `gh api .../issues/9/comments` call would otherwise match the generic
  // `issue comment` rule, whose match is two substrings that argv carries inside one
  // path segment.
  extraRules: FakeGhRule[] = [],
) =>
  runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo", ...extraArgs], {
    cwd: dir,
    rules: [...extraRules, ...rules("v0.2.0", options)],
    env,
  });

describe("a run that cannot start", () => {
  test("no token is a red run that touches nothing", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("ATOMATON_UPDATE_TOKEN");
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
  });

  test("a dirty working tree is refused before anything is written", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    writeFileSync(join(dir, CHECK), "a person's uncommitted edit\n");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("not clean");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).toBeNull();
  });

  test("a checkout with no manifest is refused, rather than reading as up to date", () => {
    const bare = temp("update-bare-nothing-");
    const r = run(bare, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("cannot say which release it came from");
  });

  test("an unreadable target release is a red run, not an empty one", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: rules("v0.2.0", { downloadFail: "target" }),
    });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain("the target release (v0.2.0) could not be read");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
  });
});

describe("a run that is already settled", () => {
  test("the tree is on the release asked for: nothing is done, nothing is called", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.2.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    // The one read it makes is the latest release's tag; no write follows.
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
  });
});

describe("what this repository has is read from its commit, not from its disk", () => {
  const KEPT = ".github/workflows/atomaton-kept.yml";
  const base: Tree = { ...BASE_FILES, [KEPT]: "kept: one\n" };
  const target: Tree = { ...TARGET_FILES, [KEPT]: "kept: one\n" };
  /** Check the tree out again as a Windows clone does: CRLF on disk, LF in git. */
  const asCrlf = (dir: string): void => {
    gitIn(dir, ["config", "core.autocrlf", "true"]);
    for (const path of [CHECK, GONE, KEPT, RELEASE_MANIFEST]) rmSync(join(dir, path));
    gitIn(dir, ["checkout", "--", "."]);
    expect(readFileSync(join(dir, KEPT), "utf8")).toBe("kept: one\r\n");
  };

  test("a CRLF checkout nobody edited differs from its release nowhere", () => {
    const { dir } = fixtureRepo(base, "v0.1.0");
    asCrlf(dir);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base, target });
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("applied:");
    expect(r.stderr).not.toContain("replacing content");
    // The unedited leftover is still recognised as the release's own copy.
    expect(existsSync(join(dir, GONE))).toBe(false);
  });

  test("one committed edit is the one difference", () => {
    const { dir } = fixtureRepo({ ...base, [KEPT]: "kept: by the adopter\n" }, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base, target });
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("1 of them replacing content");
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).toContain(KEPT);
  });
});

describe("a clean update", () => {
  test("applies the plan, pushes the branch, opens the pull request, vouches for it and leaves the merge to the auto-merge job", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    // The tree now holds the target's content, and the dropped file is gone.
    expect(readFileSync(join(dir, CHECK), "utf8")).toBe("check: two\n");
    expect(existsSync(join(dir, GONE))).toBe(false);

    // The branch reached the origin, and its commit is the machinery's.
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    expect(created).toHaveLength(1);
    const create = created[0] ?? [];
    expect(create).toContain("--head");
    expect(create).toContain(updateBranchFor("v0.2.0"));
    expect(create).toContain(updateTitle("v0.2.0"));

    // The marker names the kind the auto-merge job reads, and the pull request is opened
    // with the ambient (workflow) token, not the update token.
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).toContain("<!-- atomaton:auto-merge=update -->");

    // The provenance status is written on the head, validation is dispatched for it, and
    // the run neither polls nor merges.
    const status = r.ghCalls.filter((call) => call.join(" ").includes("statuses/abc123"));
    expect(status).toHaveLength(1);
    expect(status[0]).toContain("context=atomaton/auto-merge");
    expect(status[0]).toContain("state=success");
    const sent = r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run");
    expect(sent.length).toBeGreaterThan(0);
    expect(sent.every((call) => call.includes("atomaton-validate-pr.yml"))).toBe(true);
    expect(r.ghCalls.filter((call) => call[0] === "pr" && (call[1] === "checks" || call[1] === "merge"))).toEqual([]);
  });

  test("a release that changes a definition is validated, without the mark that would merge it", () => {
    const sentFor = (path: string) => {
      const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
      const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { target: { ...TARGET_FILES, [path]: "new upstream\n" } });
      expect(r.status).toBe(0);
      return {
        marked: r.ghCalls.some((call) => call.join(" ").includes("context=atomaton/auto-merge")),
        validated: r.ghCalls.some((call) => call[0] === "workflow" && call.includes("atomaton-validate-pr.yml")),
      };
    };
    expect(sentFor(".github/atomaton/models.yaml")).toEqual({ marked: true, validated: true });
    expect(sentFor(".github/atomaton/agent-definitions/engineer.md")).toEqual({ marked: false, validated: true });
  });

  test("an update that does not merge itself is still validated", () => {
    const CONFIG = ".github/atomaton/config.yaml";
    const checks = "checks:\n  jobs:\n    - name: verify\n";
    const sentFor = (tree: Tree, releases: { base: Tree; target: Tree }) => {
      const { dir } = fixtureRepo(tree, "v0.1.0");
      const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, releases);
      expect(r.status).toBe(0);
      return {
        marked: r.ghCalls.some((call) => call.join(" ").includes("context=atomaton/auto-merge")),
        validated: r.ghCalls.some((call) => call[0] === "workflow" && call.includes("atomaton-validate-pr.yml")),
      };
    };
    // A path this repository had written is replaced.
    expect(sentFor({ ...BASE_FILES, [CHECK]: "check: mine\n" }, { base: BASE_FILES, target: TARGET_FILES })).toEqual({
      marked: false,
      validated: true,
    });
    // The release drops a `checks` entry.
    const base = { ...BASE_FILES, [CONFIG]: checks };
    expect(sentFor(base, { base, target: { ...TARGET_FILES, [CONFIG]: "checks:\n  jobs: []\n" } })).toEqual({
      marked: false,
      validated: true,
    });
  });

  /**
   * A fork holds branches of its own, and `atomaton/update-<tag>` in somebody's fork is
   * the same name as this repository's. The read that looks for an existing pull request
   * matches on that name, so before it asked whose branch it was, this run rewrote a
   * stranger's title and body and merged it. Now the fork's pull request is not an
   * answer, and the run opens its own.
   */
  test("a fork's pull request on the same branch is neither rewritten nor merged", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, {}, [
      { match: ["pr", "list"], stdout: JSON.stringify([{ number: 12, state: "OPEN", isCrossRepository: true }]) },
    ]);
    expect(r.status).toBe(0);
    expect(r.stderr, "the pull request it passed over is named").toContain("#12");

    const pr = r.ghCalls.filter((call) => call[0] === "pr");
    expect(pr.filter((call) => call[1] === "edit"), "somebody else's pull request is not rewritten").toEqual([]);
    expect(pr.filter((call) => call[1] === "merge"), "and not merged").toEqual([]);

    const created = pr.filter((call) => call[1] === "create");
    expect(created, "its own is opened instead").toHaveLength(1);
    expect(created[0]).toContain(updateBranchFor("v0.2.0"));
  });

  /**
   * Two runs for one release is this script's ordinary case — the release applies it
   * inline and the notice dispatches the same update — so the run that reads first can
   * still be applying, committing and pushing when the other one's pull request appears
   * on the branch. The edit-or-open decision is therefore taken from a read of its own at
   * the point of use: reusing the answer from the top of the run opens a second pull
   * request, which GitHub refuses.
   */
  test("a pull request the other run opened while this one pushed is edited, not duplicated", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, {}, [
      // The first read is the declined question, answered before the other run got there.
      { match: ["pr", "list"], attempt: 1, stdout: "[]" },
      // The second is the decision itself, answered after it did.
      {
        match: ["pr", "list"],
        attempt: 2,
        stdout: JSON.stringify([{ number: 9, state: "OPEN", isCrossRepository: false }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(
      r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create"),
      "the pull request the other run opened stands",
    ).toEqual([]);
    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("9");
  });

  /** The other half of that read: this repository's own pull request is updated in place. */
  test("the pull request this repository already has is edited, not opened again", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 9 });
    expect(r.status).toBe(0);

    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("9");
    expect(edited[0]).toContain(updateTitle("v0.2.0"));
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toEqual([]);
  });
});

/**
 * A version a person declined by closing its pull request (#1227).
 *
 * The close is the only trace that decision leaves on GitHub, so a run that reads only
 * the OPEN pull requests sees a branch nobody has touched and takes the release again.
 * Both halves of the update lane read `prOnHead` now, which answers the close
 * separately; what these pin is that this half acts on it -- nothing is applied,
 * pushed, opened or started, and the person is told why where they will look.
 */
describe("a version whose pull request a person closed", () => {
  /** A comment on the thread: the machinery's own unless it is written as somebody's. */
  type ThreadComment = string | { body: string; by: "person" };

  /**
   * The read of the source thread that decides whether the news was already said.
   *
   * The author matters now (#1262): whether the marker is a record or a quotation is
   * exactly who wrote it, so only a `by: "person"` body is a person's.
   */
  const thread = (threadComments: ThreadComment[]): FakeGhRule => ({
    match: ["api", "repos/owner/repo/issues/42/comments"],
    stdout: JSON.stringify(
      threadComments.map((comment, index) => {
        const byPerson = typeof comment !== "string";
        return { id: index + 1, body: byPerson ? comment.body : comment, user: { type: byPerson ? "User" : "Bot" } };
      }),
    ),
  });

  /** The comment this run posted, or undefined when it posted none. */
  const comments = (calls: string[][]): string[][] => calls.filter((call) => call[0] === "issue" && call[1] === "comment");

  test("nothing is applied, pushed, opened or started", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([])]);
    expect(r.status).toBe(0);

    expect(readFileSync(join(dir, CHECK), "utf8"), "the tree the person closed the pull request on is left alone").toBe(
      "check: one\n",
    );
    expect(pushedTip(bare, updateBranchFor("v0.2.0")), "and no commit is pushed onto its branch").toBeNull();
    expect(
      r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list"),
      "no pull request is opened, rewritten or merged over a declined version",
    ).toEqual([]);
    expect(r.ghCalls.filter((call) => call[0] === "workflow"), "and no update is started").toEqual([]);
    expect(r.stderr).toContain("#12");
    expect(r.stderr).toContain("declined");
  });

  /**
   * The reason and the next step, once. The hourly notice is what would post the same
   * sentence every hour, and the marker is what the next run finds and stands down on.
   */
  test("the reason and the next step are said once on the thread that asked", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const first = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([])]);
    expect(first.status).toBe(0);

    const said = comments(first.ghCalls);
    expect(said, "one comment, on the thread that asked").toHaveLength(1);
    expect(said[0]).toContain("42");
    const body = said[0]?.[said[0].indexOf("--body") + 1] ?? "";
    expect(body).toContain(declinedUpdateMarker("v0.2.0"));
    expect(body, "which pull request was closed").toContain("#12");
    expect(body, "and what taking it anyway looks like").toContain("reopen");

    const again = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([body])]);
    expect(again.status).toBe(0);
    expect(comments(again.ghCalls), "the same state is not the same news twice").toEqual([]);
  });

  /**
   * The marker is a record only where the MACHINERY wrote it (#1262).
   *
   * This repository's threads quote the wire format constantly. Read off the raw body, a
   * person's quotation of the marker counted as this run's own notice, so the dedupe
   * fired and the person the decline was addressed to was never told. Both ways of
   * quoting it are here: fenced, which the tag readers step over, and in prose, which
   * the shaping strips.
   */
  test("a person quoting the marker does not stand in for the notice", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const said: ThreadComment[] = [
      { body: ["The notice reads:", "", "```", declinedUpdateMarker("v0.2.0"), "```"].join("\n"), by: "person" },
      { body: `Does ${declinedUpdateMarker("v0.2.0")} mean the release is not taken?`, by: "person" },
    ];
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread(said)]);
    expect(r.status).toBe(0);
    expect(comments(r.ghCalls), "the machinery had not said it, so this run says it").toHaveLength(1);
  });

  /**
   * A thread carrying the form nothing could read — `update-declined` before it was a
   * registered tag — is told once more, because that marker is not evidence the person
   * ever got the sentence. From there the marker this run writes counts, which is where
   * the cost of registering the tag stops.
   */
  test("a thread carrying only the old wire form is told once more", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const legacy = "<!-- atomaton:update-declined:v0.2.0 -->\nv0.2.0 was declined here.";
    const r = run(dir, ["--source", "42"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [thread([legacy])]);
    expect(r.status).toBe(0);
    expect(comments(r.ghCalls)).toHaveLength(1);
  });

  /** With nobody asking, the open notice is the thread the machinery already keeps. */
  test("with no thread asking, it is said on the open notice", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12, notice: 7 }, [
      { match: ["api", "repos/owner/repo/issues/7/comments"], stdout: "[]" },
    ]);
    expect(r.status).toBe(0);
    const said = comments(r.ghCalls);
    expect(said).toHaveLength(1);
    expect(said[0]).toContain("7");
    expect(said[0]?.[said[0].indexOf("--body") + 1] ?? "").toContain(declinedUpdateMarker("v0.2.0"));
  });

  /**
   * The last venue, and the one this configuration always has: `update.on_new_release:
   * pr-agent` writes no notice while a pull request stands, so an update started from
   * the Actions button (no `--source`) has nowhere else to put the reason. The pull
   * request the person closed is the thread they are looking at.
   */
  test("with neither a thread nor a notice, it is said on the pull request that was closed", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 12 }, [
      { match: ["api", "repos/owner/repo/issues/12/comments"], stdout: "[]" },
    ]);
    expect(r.status).toBe(0);
    const said = comments(r.ghCalls);
    expect(said).toHaveLength(1);
    expect(said[0]).toContain("12");
    expect(said[0]?.[said[0].indexOf("--body") + 1] ?? "").toContain(declinedUpdateMarker("v0.2.0"));
  });

  /**
   * A merge is the release APPLIED, not a decline, so it decides nothing about the
   * version. The tree is still on the old release in this fixture, which is the state a
   * merged pull request whose merge did not land would leave.
   */
  test("a merged pull request is not a decline", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { mergedPr: 12 });
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toHaveLength(1);
  });

  /**
   * The way back in, with no state of its own: a reopened pull request IS an open one,
   * and the run resumes on it exactly as it does on one it never closed.
   */
  test("reopening the pull request resumes the update on it", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 12 });
    expect(r.status).toBe(0);
    const edited = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "edit");
    expect(edited).toHaveLength(1);
    expect(edited[0]).toContain("12");
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toEqual([]);
  });
});

describe("a clean update continued", () => {
  // The release that cannot be started by an event. `pull_request_target`
  // runs the default branch's copy of its workflow, so the release that adds that
  // workflow cannot be handed over by it -- and the same pull request removes the
  // `pull_request` trigger that used to do the job. Nothing fires, the required check
  // never registers, and the wait times out with the tree still on the old release.
  //
  // The dispatch is validation rather than the check workflow, because validation is
  // what writes the mirrored context a ruleset reads.
  test("the release that adds the entry workflow dispatches validation itself", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { noPrEntry: true });
    expect(r.status).toBe(0);

    const sent = r.ghCalls.filter((call) => call[0] === "workflow" && call[1] === "run");
    expect(sent.length, "a hand-off for the pull request this run opened").toBeGreaterThan(0);
    expect(sent[0]).toContain("atomaton-validate-pr.yml");
    expect(sent[0]).toContain("number=9");
    expect(sent[0]).toContain(`branch=${updateBranchFor("v0.2.0")}`);
    // The read that decides it, named so the test fails if the decision moves to a
    // different question -- a version number, or the pull request's own tree.
    expect(r.ghCalls.filter((call) => call.join(" ").includes(`contents/.github/workflows/${PR_ENTRY_WORKFLOW}`))).toHaveLength(1);
  });

  test("a notice standing open is closed, with the pull request named", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);
    const closed = r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close");
    expect(closed).toHaveLength(1);
    const close = closed[0] ?? [];
    expect(close).toContain("12");
    const comment = close[close.indexOf("--comment") + 1] ?? "";
    expect(comment).toContain(NOTICE_MARKER);
    expect(comment).toContain("#9");
  });

  test("what the old release shipped and the new one dropped is sorted by two downloads alone", () => {
    const SAME = ".github/atomaton/skills/same.md";
    const EDITED = ".github/atomaton/skills/edited.md";
    const THEIRS = ".github/workflows/theirs.yml";
    const base: Tree = { ...BASE_FILES, [SAME]: "old: one\n", [EDITED]: "old: one\n" };
    const { dir } = fixtureRepo(base, "v0.1.0");
    for (const [path, content] of [[EDITED, "old: edited\n"], [THEIRS, "mine\n"]] as const) {
      writeFileSync(join(dir, path), content);
    }
    gitIn(dir, ["add", "-A"]);
    gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "adopter files"]);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base });
    expect(r.status, r.stderr).toBe(0);
    expect(existsSync(join(dir, SAME)), "unedited since the old release shipped it").toBe(false);
    expect(existsSync(join(dir, EDITED))).toBe(true);
    expect(existsSync(join(dir, THEIRS))).toBe(true);
    const downloads = r.ghCalls.filter((call) => call[0] === "release" && call[1] === "download");
    expect(downloads.map((call) => call[2])).toEqual(["v0.1.0", "v0.2.0"]);
    expect(r.ghCalls.filter((call) => call.some((arg) => arg.endsWith("/releases")))).toEqual([]);
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).toContain(`\`${EDITED}\``);
    expect(body).not.toContain(THEIRS);
    expect(body.match(/このリリースから配られなくなったファイル/g), "one section, whatever it lists").toHaveLength(1);
    expect(body).toContain(`| \`${SAME}\` |`);
  });

  test("a tree with nothing the release dropped has no such section", () => {
    const base: Tree = { [CHECK]: "check: one\n" };
    const { dir } = fixtureRepo(base, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base });
    expect(r.status).toBe(0);
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).not.toContain("このリリースから配られなくなったファイル");
  });
});

/**
 * The one stop this version has: a tree that differs from the release it came from.
 *
 * The update overwrites the delivery tree with the release's own files, so it cannot
 * tell the repository's words from the release's — and until the work that preserves
 * them lands, applying over them would delete them with no trace. So the run refuses
 * before it writes anything, and the paths are the report.
 */
/**
 * What an overwrite replaces is reported, not refused (#1374).
 *
 * The update overwrites the delivery tree with the release's own files, so a path this
 * repository had written itself cannot survive the copy. Refusing the whole plan over
 * one, as this run used to, left an adopting tree unable to take any release at all —
 * including the release that fixes its update path. So the release is taken, the paths
 * are named in the pull request, and the follow-up issue the first-stage check opens
 * hands them back. The half that must still wait is the merge: it is the restoring
 * commits that finish this pull request, not the run's own check.
 */
describe("an update that replaces content this repository wrote", () => {
  test("the overwrite applies, the pull request names the path, and nothing merges yet", () => {
    const { dir, bare } = fixtureRepo({ ...BASE_FILES, [CHECK]: "check: customised by the adopter\n" }, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    // The overwrite happened: the release's copy is what the tree holds now, and the
    // commit is the machinery's on the update branch.
    expect(readFileSync(join(dir, CHECK), "utf8")).toBe("check: two\n");
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();

    const created = r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create");
    expect(created).toHaveLength(1);
    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).toContain(`\`${CHECK}\``);
    expect(body, "the kind of difference is part of what is reported").toContain("upstream modified");
    expect(body).toContain("Machinery paths this overwrite replaced");
    expect(body).toContain("opens one follow-up issue");
    expect(body, "the body does not promise a merge this run will not make").toContain("does not merge itself");

    // The merge is the follow-up's, not this run's: nothing is merged, and the notice
    // stays open because the release is on a branch rather than on the base branch.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "merge")).toEqual([]);
    expect(r.ghCalls.filter((call) => call[0] === "issue" && call[1] === "close")).toEqual([]);
    expect(r.stderr, "the log says why it stands").toContain("stands unmerged");
  });

  /**
   * The second kind of difference, and the one easiest to get wrong: a deletion. The
   * overwrite puts the release's copy back, which is why this path is in the list — the
   * tree deliberately does not have it, and the follow-up is where that is decided.
   */
  test("a path this tree deleted is replaced too, and named", () => {
    // The tree deleted `GONE`; both releases still ship it, unchanged, so the release
    // being taken has nothing to say about the path and the tree alone decided it.
    const keptOnly: Tree = { [CHECK]: "check: one\n" };
    const target: Tree = { [CHECK]: "check: two\n", [GONE]: "gone: one\n" };
    // The tree lacks `GONE`, which its own release shipped, and the target still ships it.
    const { dir, bare } = fixtureRepo(keptOnly, "v0.1.0");
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: rules("v0.2.0", { base: BASE_FILES, target, notice: 12 }),
    });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).not.toBeNull();
    expect(existsSync(join(dir, GONE)), "the overwrite put the release's copy back").toBe(true);

    const createIndex = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
    const body = createIndex === -1 ? "" : ghBodyOf(r.ghCalls[createIndex]!, r.ghBodies[createIndex]);
    expect(body).toContain(`\`${GONE}\``);
  });

  /**
   * The thread that asked hears the state it is actually in.
   *
   * `--source` is the thread a `!upgrade` came from, and the note this run leaves there
   * used to say "once the checks pass, it can merge" for every unmerged pull request.
   * On this pull request that is the one piece of advice that undoes the change: the
   * merge waits for the commits the follow-up issue asks for, and a person who merges
   * first puts the release on the base branch with this repository's own words still
   * missing.
   */
  test("the thread that asked is told the merge waits for the restoring commits", () => {
    const { dir } = fixtureRepo({ ...BASE_FILES, [CHECK]: "check: customised by the adopter\n" }, "v0.1.0");
    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    const asked = writes.find((write) => write.number === "31")?.body ?? "";
    expect(asked).toContain("does not merge itself yet");
    expect(asked).toContain("follow-up issue");
    expect(asked, "the sentence that would undo the follow-up").not.toContain("once they pass, it can merge");
  });

  /**
   * And the notice hears it too, which is the half an `!upgrade` on the notice itself
   * loses: there `--source` IS the notice, so the source thread is skipped as a
   * duplicate and the replaced paths would otherwise reach nobody. The hourly
   * re-dispatch re-posts the same body, so the report is deduped by its words.
   */
  test("the notice is told once, however often the update is re-dispatched", () => {
    // Two dispatches of one release are two checkouts of the tree it is applied to, not
    // one tree run twice: the first run takes the release, and a second run in the same
    // checkout is an update with nothing to do.
    const first = fixtureRepo({ ...BASE_FILES, [CHECK]: "customised\n" }, "v0.1.0");
    const began = run(first.dir, ["--source", "12"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(began.status).toBe(0);
    const said = commentWrites(began.ghCalls).find((write) => write.number === "12")?.body ?? "";
    expect(said).toContain("does not merge itself yet");

    const again = fixtureRepo({ ...BASE_FILES, [CHECK]: "customised\n" }, "v0.1.0");
    const second = run(again.dir, ["--source", "12"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/12/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(second.status).toBe(0);
    expect(
      commentWrites(second.ghCalls).filter((write) => write.number === "12"),
      "the notice already says it",
    ).toEqual([]);
  });
});

/**
 * The two trailers the first-stage check reads (#1373).
 *
 * `Atomaton-Overwrite` names the release this tree became, `Atomaton-From` the one it
 * came from; together they pick an overwrite commit out of a branch's history, and
 * `Atomaton-From` is the release whose asset the local differences are recomputed
 * against. Read back through git's own trailer parser, because the next reader is git.
 */
describe("the overwrite commit", () => {
  test("names both releases, as trailers git can read", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    const trailers = spawnSync(
      "git",
      ["--git-dir", bare, "log", "-1", "--format=%(trailers)", updateBranchFor("v0.2.0")],
      { encoding: "utf8", env: hermeticEnv() },
    ).stdout;
    expect(trailers).toContain("Atomaton-Overwrite: v0.2.0");
    expect(trailers).toContain("Atomaton-From: v0.1.0");
  });
});

/**
 * A push that refuses the deletion of an abandoned workflow, as GitHub does for a token
 * without the `workflow` scope. The wording is an assumption (see `refused-paths.ts`);
 * the stub remote is a `pre-receive` hook that says it for a tree lacking the path.
 */
describe("a push that refuses an abandoned deletion", () => {
  const BRANCH = updateBranchFor("v0.2.0");

  function refuseDeletionOf(bare: string, path: string): void {
    const hook = join(bare, "hooks", "pre-receive");
    mkdirSync(dirname(hook), { recursive: true });
    writeFileSync(
      hook,
      `#!/bin/sh\nwhile read old new ref; do\n  if ! git cat-file -e "$new:${path}" 2>/dev/null; then\n` +
        `    echo "refusing to allow a Personal Access Token to create or update workflow \\\`${path}\\\` without \\\`workflow\\\` scope" >&2\n    exit 1\n  fi\ndone\n`,
    );
    chmodSync(hook, 0o755);
  }

  test("the file stays, the commit names it, and the branch is pushed", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    refuseDeletionOf(bare, GONE);
    // v0.1.0 shipped `GONE` unedited, which is what makes it abandoned rather than modified.
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status, r.stderr).toBe(0);

    const tip = pushedTip(bare, BRANCH);
    expect(tip).not.toBeNull();
    const show = (args: string[]) => spawnSync("git", ["--git-dir", bare, ...args], { encoding: "utf8", env: hermeticEnv() });
    expect(show(["cat-file", "-e", `${BRANCH}:${GONE}`]).status, "the refused file is kept").toBe(0);
    expect(show(["log", "-1", "--format=%(trailers)", BRANCH]).stdout).toContain(`Atomaton-Refused: ${GONE}`);
    expect(show(["rev-list", "--count", `${BRANCH}`, "^main"]).stdout.trim(), "one commit, amended").toBe("1");
  });

  test("a failure that names no abandoned path is still red", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    mkdirSync(join(bare, "hooks"), { recursive: true });
    const hook = join(bare, "hooks", "pre-receive");
    writeFileSync(hook, "#!/bin/sh\necho 'rejected for another reason' >&2\nexit 1\n");
    chmodSync(hook, 0o755);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).not.toBe(0);
    expect(pushedTip(bare, BRANCH)).toBeNull();
  });
});

describe("an update that is nothing but a name", () => {
  test("a target whose contents match the tree's release changes nothing and opens nothing", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    // The target zip's manifest names the same release the tree came from, so the
    // plan is empty however the tag is spelled.
    const r = runWithFakeGh(scriptPath("update-atomaton.ts"), ["--repo", "owner/repo"], {
      cwd: dir,
      env: { ATOMATON_UPDATE_TOKEN: "tok" },
      rules: [
        { match: ["repos/yuma-seno/atomaton/releases/latest"], stdout: "v0.2.0" },
        { match: ["v0.1.0", "release", "download", "-D"], writes: [{ name: ASSET_NAME, from: zipOf("base.zip", "v0.1.0", BASE_FILES) }] },
        { match: ["v0.2.0", "release", "download", "-D"], writes: [{ name: ASSET_NAME, from: zipOf("target.zip", "v0.1.0", BASE_FILES) }] },
        { match: ["repos/owner/repo"], stdout: "main" },
      ],
    });
    expect(r.status).toBe(0);
    expect(r.ghCalls.filter((call) => call[0] === "pr" || call[0] === "issue")).toEqual([]);
    expect(pushedTip(bare, updateBranchFor("v0.2.0"))).toBeNull();
  });
});

/**
 * The branch the push lands on, read before it is written.
 *
 * One release can be noticed twice — the release workflow applies it inline and the
 * notice dispatches the same update — and both runs commit the same tree under
 * different commits. The push is a `--force`, so without reading the branch first the
 * second run replaces the first's commit, and a resolver's commit on that branch with
 * it. That is a tree nobody can tell apart and a commit nobody can use: a run checked
 * out on the losing one has no way to publish. #1026 measured it.
 */
describe("the branch the push lands on", () => {
  const BRANCH = updateBranchFor("v0.2.0");

  /**
   * A checkout whose update branch already carries a commit this run cannot reproduce.
   *
   * A resolver's work on the branch — the one tree the plan will never produce again —
   * so every run against this fixture stands down at the remote head.
   */
  function branchHoldingAResolversCommit(): { dir: string; bare: string; tip: string } {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(dir, ["switch", "-q", "-c", BRANCH]);
    writeFileSync(join(dir, CHECK), "check: resolved by hand\n");
    gitIn(dir, [
      "-c", "user.name=resolver", "-c", "user.email=resolver@example.test",
      "commit", "-q", "-am", "resolve the collision",
    ]);
    gitIn(dir, ["push", "--quiet", "origin", BRANCH]);
    gitIn(dir, ["switch", "-q", "main"]);
    const tip = pushedTip(bare, BRANCH);
    if (tip === null) throw new Error("the fixture's resolver commit is not on the branch");
    return { dir, bare, tip };
  }

  test("a second run for the same release stands down instead of replacing the first commit", () => {
    // Two checkouts of the same tree, as the two entrances have: the trees are
    // identical and the commits that apply them are not.
    const first = fixtureRepo(BASE_FILES, "v0.1.0");
    expect(run(first.dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }).status).toBe(0);
    const tip = pushedTip(first.bare, BRANCH);
    expect(tip).not.toBeNull();

    const second = fixtureRepo(BASE_FILES, "v0.1.0");
    // The two entrances run in their own checkouts, so their base commits are never the
    // same object even when the tree is: amend keeps the tree and moves the commit.
    gitIn(second.dir, [
      "-c", "user.name=fixture", "-c", "user.email=fixture@example.test",
      "commit", "-q", "--amend", "-m", "seed, second checkout",
    ]);
    gitIn(second.dir, ["remote", "set-url", "origin", first.bare]);
    const r = run(second.dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    // The shape that made the force-push destructive: same tree, different commit.
    expect(gitIn(second.dir, ["rev-parse", "HEAD"]).trim()).not.toBe(tip ?? "");
    expect(gitIn(second.dir, ["rev-parse", "HEAD^{tree}"]).trim()).toBe(
      gitIn(first.dir, ["rev-parse", "HEAD^{tree}"]).trim(),
    );

    expect(pushedTip(first.bare, BRANCH), "the first run's commit is still the branch").toBe(tip);
    expect(r.stderr).toContain("standing down");

    // The stand-down is at the push, not at the pull request: the same tree is already
    // on its way, so this run carries on to the pull request and its checks.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create")).toHaveLength(1);
  });

  test("a branch carrying a commit this run did not make is left alone", () => {
    const { dir, bare, tip } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "the resolver's commit is still the branch").toBe(tip);
    expect(r.stderr).toContain("holds a tree this run did not produce");
    // Nothing describes a tree the branch does not hold: no pull request was opened
    // or rewritten from this run's plan.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && (call[1] === "create" || call[1] === "edit"))).toEqual([]);
  });

  /**
   * Where a stood-down run says why (#1202).
   *
   * It pushes nothing, opens nothing and merges nothing, so the log used to be the only
   * record — and nobody watching the update reads an Actions log. The reason and the next
   * step go to the thread that asked, else the notice, else nowhere.
   */
  test("the thread that asked is told the reason and the next step", () => {
    const { dir } = branchHoldingAResolversCommit();

    // A notice stands open as well, so a run that told it instead of the thread that asked
    // is a run this test sees.
    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["31"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
    expect(writes[0]?.body, "and what a person does about it").toContain(`Deleting \`${BRANCH}\``);
    // Nothing stands on this branch, so the delete really is the clean slate the old
    // advice promised -- and the comment says which condition makes it one.
    expect(writes[0]?.body).toContain("while nothing has been opened on the branch");
  });

  test("with nobody asking, the open notice is told instead", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 });
    expect(r.status).toBe(0);

    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["12"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
    expect(writes[0]?.body).toContain(`Deleting \`${BRANCH}\``);
    expect(writes[0]?.body).toContain("while nothing has been opened on the branch");
  });

  /**
   * The advice and the decline rule, in the order a person follows them (#1227's review).
   *
   * A stand-down used to end with "delete the branch and run the update again". That is
   * no longer a retry when a pull request stands on the branch: deleting it closes the
   * pull request, and a close without a merge is how the update now reads "this version
   * was declined". So the advice would end the version it was trying to re-apply, and the
   * branch it sends the person to delete is one the update never creates again.
   *
   * This pins both halves: the stand-down names the way that works (finish it on the
   * branch) and says what a delete costs, and the run after the delete reads the closed
   * pull request and leaves the version alone rather than re-applying it.
   */
  test("a stood-down branch whose pull request stands is not reset by deleting it", () => {
    const { dir, bare, tip } = branchHoldingAResolversCommit();
    const standing = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 4 });
    expect(standing.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "a standing pull request does not make the branch this run's").toBe(tip);

    const said = commentWrites(standing.ghCalls);
    expect(said.map((write) => write.number)).toEqual(["31"]);
    const body = said[0]?.body ?? "";
    expect(body).toContain("holds a tree this run did not produce");
    // The way that works, named: finish it on the branch and merge the pull request that
    // is standing on it, by hand.
    expect(body).toContain("merge #4");
    expect(body, "and why the delete is not a retry here").toContain(`Deleting \`${BRANCH}\` is not a reset`);
    expect(body).toContain("closes #4");
    expect(body, "the advice that would end the version is not given").not.toContain("run the update again");

    // A person does what that advice used to say. GitHub closes the pull request with the
    // branch, and the closed pull request is the answer the next run gets.
    gitIn(dir, ["push", "--quiet", "origin", "--delete", BRANCH]);
    expect(pushedTip(bare, BRANCH)).toBeNull();

    const next = fixtureRepo(BASE_FILES, "v0.1.0");
    gitIn(next.dir, ["remote", "set-url", "origin", bare]);
    const after = run(next.dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { closedPr: 4 }, [
      { match: ["api", "repos/owner/repo/issues/31/comments"], stdout: "[]" },
    ]);
    expect(after.status).toBe(0);
    expect(pushedTip(bare, BRANCH), "a declined version does not get its branch back").toBeNull();
    expect(
      after.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list"),
      "and no pull request is opened over it",
    ).toEqual([]);
    expect(after.stderr).toContain("declined");

    // The news a person gets afterwards is the decline, not another round of the same
    // stand-down: this is what the delete turned out to mean.
    const told = commentWrites(after.ghCalls);
    expect(told).toHaveLength(1);
    expect(told[0]?.body).toContain("was declined here: pull request #4 was closed without being merged");
  });

  test("with neither, nothing is posted and the log is the whole of it", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);

    expect(commentWrites(r.ghCalls)).toEqual([]);
    expect(r.stderr).toContain("holds a tree this run did not produce");
  });

  /**
   * The notice re-dispatches this update hourly while the branch stands, and without a
   * check the same report lands every hour on the thread a person is already reading
   * (#1223). The thread is read before the write, and the identical words already on it
   * are the report — the second run posts nothing.
   */
  test("the same stand-down is not posted a second time onto the thread that asked", () => {
    const { dir } = branchHoldingAResolversCommit();
    // No pull request stands in this fixture, so the words are the no-pull-request ones.
    const said = branchDisagreementComment("v0.2.0", BRANCH, 0);

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/31/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls), "the report is already on #31").toEqual([]);
  });

  test("the same stand-down is not posted a second time onto the notice either", () => {
    const { dir } = branchHoldingAResolversCommit();
    // No pull request stands in this fixture, so the words are the no-pull-request ones.
    const said = branchDisagreementComment("v0.2.0", BRANCH, 0);

    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/12/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: said }]),
      },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls), "the report is already on #12").toEqual([]);
  });

  /** The check reads the words, not the thread: different words are a different report. */
  test("a stand-down whose words are not on the thread yet is still posted", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      {
        match: ["api", "repos/owner/repo/issues/31/comments"],
        notMatch: ["POST"],
        stdout: JSON.stringify([{ id: 1, body: "a different comment entirely" }]),
      },
    ]);
    expect(r.status).toBe(0);
    const writes = commentWrites(r.ghCalls);
    expect(writes.map((write) => write.number)).toEqual(["31"]);
    expect(writes[0]?.body).toContain("holds a tree this run did not produce");
  });

  /**
   * A thread that cannot be read is answered anyway: the report reaching a person is
   * worth more than the dedupe is, and the next hour's run still dedupes what this one
   * posts.
   */
  test("a thread that cannot be read is answered, rather than the report being dropped", () => {
    const { dir } = branchHoldingAResolversCommit();

    const r = run(dir, ["--source", "31"], { ATOMATON_UPDATE_TOKEN: "tok" }, { notice: 12 }, [
      { match: ["api", "repos/owner/repo/issues/31/comments"], code: 1, stderr: "gh: Not Found (HTTP 403)" },
    ]);
    expect(r.status).toBe(0);
    expect(commentWrites(r.ghCalls).map((write) => write.number)).toEqual(["31"]);
    expect(r.stderr).toContain("could not read #31");
  });

  test("a branch the origin does not hold yet is pushed, as it always was", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    expect(pushedTip(bare, BRANCH)).toBe(gitIn(dir, ["rev-parse", "HEAD"]).trim());
  });

  test("an origin that cannot be read is a red run, not a push over what it holds", () => {
    const { dir, bare } = fixtureRepo(BASE_FILES, "v0.1.0");
    // Not a missing branch: the remote itself is unreadable, so what the branch holds
    // is unknown — and a ref this run could not read is not one it may replace.
    gitIn(dir, ["remote", "set-url", "origin", join(dir, "not-a-repository.git")]);
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(`could not read ${BRANCH} from origin`);
    expect(pushedTip(bare, BRANCH)).toBeNull();
    // The `pr list` read is the run's first question now (a declined version is not
    // applied at all), so what this pins is that no pull request was WRITTEN.
    expect(r.ghCalls.filter((call) => call[0] === "pr" && call[1] !== "list")).toEqual([]);
  });
});

/**
 * The push argv, asserted as argv.
 *
 * The fixture above pushes to a bare repository over a file path, which takes the
 * other branch of `pushArgs` and cannot see a credential at all. Which credentials
 * a push carries is decided entirely in the argv, so that is what these read:
 * a checkout's `http.https://github.com/.extraheader` is reset, or it authenticates
 * the push as the run's own token and a `contents: read` job gets a 403.
 */
describe("the push argv", () => {
  const BRANCH = "atomaton/update-v0.24.0";
  // Through the boundary, not as a literal: `pushArgs` takes the update lane's own type,
  // because a push made as the workflow's token starts no `push` event at all.
  const TOKEN = updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: "ATOMATON_TOKEN" });
  if (TOKEN === null) throw new Error("the fixture secret is empty");

  test("a GitHub https remote is pushed with the update token, the checkout's header reset", () => {
    expect(pushArgs("https://github.com/owner/repo", TOKEN, BRANCH)).toEqual([
      "-c",
      "http.extraheader=",
      "-c",
      "http.https://github.com/.extraheader=",
      "push",
      "--force",
      "https://x-access-token:ATOMATON_TOKEN@github.com/owner/repo",
      `HEAD:refs/heads/${BRANCH}`,
    ]);
  });

  test("a `.git` suffix is not carried into the URL the token is put in", () => {
    expect(pushArgs("https://github.com/owner/repo.git", TOKEN, BRANCH)).toContain(
      "https://x-access-token:ATOMATON_TOKEN@github.com/owner/repo",
    );
  });

  test("a remote that is not GitHub https keeps the checkout's own credentials", () => {
    // A test's file remote, and an SSH remote the checkout already carries: the
    // update token is not this run's to add there, and no header is reset.
    for (const url of ["/tmp/atomaton-fixture/remote.git", "git@github.com:owner/repo.git"]) {
      expect(pushArgs(url, TOKEN, BRANCH)).toEqual([
        "push",
        "--force",
        url,
        `HEAD:refs/heads/${BRANCH}`,
      ]);
    }
  });
});

const SKILL = ".github/atomaton/skills/demo/SKILL.md";
const DEFINITION_BASE: Tree = { ...BASE_FILES, [SKILL]: "one\n" };
const DEFINITION_TARGET: Tree = { [CHECK]: "check: two\n", [SKILL]: "two\n" };

/** The body of the one pull request the run created. */
function createdBody(r: { ghCalls: string[][]; ghBodies: (string | null)[] }): string {
  const index = r.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "create");
  return index === -1 ? "" : ghBodyOf(r.ghCalls[index]!, r.ghBodies[index]);
}

describe("the definitions a release brings", () => {
  test("are left as the project has them, and shown as a diff in the pull request body", () => {
    const { dir, bare } = fixtureRepo(DEFINITION_BASE, "v0.1.0");
    const before = readFileSync(join(dir, SKILL), "utf8");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { base: DEFINITION_BASE, target: DEFINITION_TARGET });
    expect(r.status).toBe(0);

    expect(readFileSync(join(dir, SKILL), "utf8"), "the tree's definition is untouched").toBe(before);
    const tip = pushedTip(bare, updateBranchFor("v0.2.0")) ?? "";
    expect(spawnSync("git", ["--git-dir", bare, "show", `${tip}:${SKILL}`], { encoding: "utf8" }).stdout).toBe(before);
    expect(
      r.ghCalls.filter((call) => call[0] === "pr" && call[1] === "create"),
      "one pull request: nothing is stacked",
    ).toHaveLength(1);

    const body = createdBody(r);
    const section = body.slice(body.indexOf("## 定義の差分"));
    expect(section).toContain("```diff");
    expect(section).toContain("-one");
    expect(section).toContain("+two");
  });

  test("a release that does not change them says so under the same heading", () => {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(r.status).toBe(0);
    const body = createdBody(r);
    expect(body).toContain("## 定義の差分");
    expect(body).toContain("does not change the definitions");
    expect(body).not.toContain("```diff");
  });
});

describe("the config.yaml warnings in the pull request body", () => {
  const DECLARATION = ".github/atomaton-runtime/config-declaration.json";
  const WITH_DECLARATION: Tree = { ...TARGET_FILES, [DECLARATION]: JSON.stringify(configDeclaration("v0.2.0")) };
  const CLEAN = "agents:\n  on_config_finding: engineer\n  on_agent_issue: engineer\n";
  const STALE = `${CLEAN}  on_update_conflict: engineer\nupdate:\n  on_new_release: pr-agent\n`;

  /** An update of a tree whose config.yaml is `config`, and the body of the pull request it opens. */
  function bodyFor(config: string): { body: string; before: string; dir: string } {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0", config);
    const agent = join(dir, ".github/atomaton/agent-definitions/engineer.md");
    mkdirSync(dirname(agent), { recursive: true });
    writeFileSync(agent, "---\n---\n");
    gitIn(dir, ["add", "-A"]);
    gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "agent"]);
    const before = readFileSync(join(dir, ".github/atomaton/config.yaml"), "utf8");
    const r = run(dir, [], { ATOMATON_UPDATE_TOKEN: "tok" }, { target: WITH_DECLARATION });
    expect(r.status, r.stderr).toBe(0);
    return { body: createdBody(r), before, dir };
  }

  test("name a retired key and a value outside the closed set, and leave config.yaml alone", () => {
    const { body, before, dir } = bodyFor(STALE);
    const section = body.slice(body.indexOf("## config.yaml の警告"));
    expect(section).toContain("agents.on_update_conflict");
    expect(section).toContain("update.on_new_release");
    expect(section).toContain("pr-agent");
    expect(readFileSync(join(dir, ".github/atomaton/config.yaml"), "utf8")).toBe(before);
  });

  test("are absent when the config has nothing the release rejects", () => {
    const { body } = bodyFor(CLEAN);
    expect(body).not.toContain("config.yaml の警告");
    expect(body).toContain("## 定義の差分");
  });
});

describe("the Opened by footnote on update pull requests", () => {
  function repoWithEngineer(): string {
    const { dir } = fixtureRepo(BASE_FILES, "v0.1.0");
    const agent = join(dir, ".github/atomaton/agent-definitions/engineer.md");
    mkdirSync(dirname(agent), { recursive: true });
    writeFileSync(agent, "---\n---\n");
    gitIn(dir, ["add", "-A"]);
    gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-m", "agent"]);
    return dir;
  }

  test("is written on create and edit when engineer exists, and omitted without it", () => {
    const created = run(repoWithEngineer(), [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(created.status, created.stderr).toBe(0);
    const createBody = createdBody(created);
    expect(createBody.endsWith("\n---\n_Opened by `engineer`_\n")).toBe(true);
    expect(createBody).not.toContain("atomaton:origin-agent");

    const edited = run(repoWithEngineer(), [], { ATOMATON_UPDATE_TOKEN: "tok" }, { openPr: 9 });
    expect(edited.status, edited.stderr).toBe(0);
    const editIndex = edited.ghCalls.findIndex((call) => call[0] === "pr" && call[1] === "edit");
    const editBody = editIndex === -1 ? "" : ghBodyOf(edited.ghCalls[editIndex]!, edited.ghBodies[editIndex]);
    expect(editBody.endsWith("\n---\n_Opened by `engineer`_\n")).toBe(true);
    expect(editBody).not.toContain("atomaton:origin-agent");

    const without = run(fixtureRepo(BASE_FILES, "v0.1.0").dir, [], { ATOMATON_UPDATE_TOKEN: "tok" });
    expect(without.status, without.stderr).toBe(0);
    expect(createdBody(without)).not.toContain("Opened by");
  });
});
