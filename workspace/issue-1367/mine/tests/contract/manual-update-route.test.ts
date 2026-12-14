/**
 * manual-update-route.test.ts — the by-hand upgrade route is the overwrite, or it is
 * not written down at all.
 *
 * ## The failure this exists for
 *
 * `docs/runtime/tasks/move-to-a-newer-release.md` said taking a release by hand was
 * "equivalent" to the workflow, and printed: download, `unzip -o`, `git diff`, and a
 * `git checkout -- .github/atomaton/config.yaml` for the rest. That was not the
 * workflow. `unzip -o` overwrites every path the archive holds, so an edit of the
 * adopter's to a file upstream also changed was replaced by upstream's copy with no
 * conflict to see, and the one file the recipe singled out for a `git checkout` was
 * `config.yaml` — the file whose both-sides collisions the update machinery reported,
 * since its plan had no per-path exception anywhere. So the page describing that merge
 * carried, one heading below, a recipe that exempted a file from it.
 *
 * The notice attributed the same commands to the workflow, in its own words ("which is
 * what the workflow automates"), and the two copies had already drifted apart: the
 * page's block had the `git checkout` line and the notice's did not, and their comments
 * disagreed about which root to run at.
 *
 * ## What changed underneath it
 *
 * The update merges nothing any more: it overwrites the delivery tree with the release's
 * own files, and a path this tree had written is named in one follow-up issue and
 * restored by a commit on the update's pull request. So the by-hand route could not go
 * on being "the extract plus the merge the machinery runs" — there is no such merge to
 * be the same as — and it is now the same shape as the machinery: extract, then find
 * what the extract replaced. What this file pins moved with it.
 *
 * ## What is pinned, and why each one
 *
 * - **One source for the block.** The notice renders `handProcedureCommands`, and the
 *   page's appendix block must equal it line for line. Two copies of a procedure do not
 *   stay equal on their own — this pair did not.
 * - **The block overwrites, and has no merge in it.** `git merge-file` was the old
 *   route's whole justification; a page that still prints it describes a procedure the
 *   machinery does not run, and the next editor reads it as the thing to preserve.
 * - **It compares against the release the commit records.** The extract replaces the
 *   manifest, so a base read from the worktree afterwards is the release being taken,
 *   and every path would differ from itself. Read from the commit, it is the release the
 *   tree came from, which is the comparison a local difference actually means.
 * - **It walks the release's file list, not the diff.** A diff against the extract
 *   cannot see a path this tree deleted: the extract created it, so it is already
 *   upstream's copy and nothing differs. The release's own manifest is the domain the
 *   plan enumerates.
 * - **The page still says what happens to what it replaces.** The prose is the part that
 *   stops the next editor from describing the route as a second way to do the same
 *   thing, and the part that tells a reader their copy is still in `HEAD`.
 *
 * What this cannot see: whether the block still works. Nothing here runs it — a shell
 * guard refuses `git init` to an agent, and the block needs a repository and two release
 * assets. Each part of it is the update's own measurement (`release-files.ts` reads the
 * same manifest, `update-plan.ts` makes the same comparison), and the restore is
 * `git show HEAD:<path>`, which needs no fixture to be right.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { handProcedureCommands, noticeBody } from "../../src/entrypoints/machinery/notify-new-release.ts";

const DOC = "docs/runtime/tasks/move-to-a-newer-release.md";
const doc = readFileSync(DOC, "utf8");

/** The page's by-hand appendix, from its heading to the end of the file. */
const appendix = doc.slice(doc.indexOf("## Appendix: by hand"));

/** The appendix's first fenced block: the procedure an adopter copies. */
const fence = /```bash\n([\s\S]*?)```/.exec(appendix)?.[1] ?? "";

/** The version the block takes, which is what the two copies are compared through. */
const namedTag = /^gh release download (v\S+) -R /m.exec(fence)?.[1] ?? "";

/** The body of a notice whose plan was NOT computed — the shape that has to keep the block. */
const notice = noticeBody({
  localVersion: "v0.1.0",
  latestVersion: "v0.2.0",
  window: null,
  windowWhy: "the releases could not be read",
  markedReleases: null,
  removed: null,
  removedWhy: "the assets could not be read",
  plan: null,
  planWhy: "the assets could not be read",
  autoUpdateFailure: null,
});

describe("the by-hand upgrade route", () => {
  test("the page still has its appendix, and the block names the release it takes", () => {
    expect(doc, `${DOC} must still have the by-hand section this whole file is about`).toContain(
      "## Appendix: by hand",
    );
    expect(namedTag, "without a version in the block there is nothing to compare the copies through").toMatch(/^v\S+$/);
  });

  /**
   * The single source, checked from both ends: the page renders what the function
   * writes, and the notice renders the same function. Fixing one copy and not the
   * other is how the `git checkout` line survived in one of them.
   */
  test("the page's block is the notice's block, line for line", () => {
    expect(fence.trimEnd().split("\n")).toEqual(handProcedureCommands(namedTag));

    const command = handProcedureCommands("v0.2.0");
    expect(notice, "the notice must render that block for the release it announces").toContain(
      ["```bash", ...command, "```"].join("\n"),
    );
  });

  /**
   * The route the machinery runs has no merge in it, so neither has this one. A block
   * that still merges three ways is a second procedure, and the difference between the
   * two is the whole of what this file is about.
   */
  test("the block takes the release by overwriting, and merges nothing", () => {
    const block = handProcedureCommands("v0.2.0");
    const joined = block.join("\n");
    expect(joined, "the extract is what takes the release").toContain("unzip -o ");
    expect(joined, "the update merges nothing, so neither does this").not.toContain("git merge-file");
    expect(joined, "and there are no markers to resolve").not.toContain("-L ");
    expect(appendix, "nor does the page describe resolving markers anywhere").not.toContain("<<<<<<<");
  });

  /**
   * The extract replaces the manifest, so the release this tree came from has to be read
   * out of the commit — before the extract, and not out of the worktree afterwards,
   * where it is the release being taken and every path differs from itself.
   */
  test("it reads the release the tree came from, and compares against it", () => {
    const block = handProcedureCommands("v0.2.0");
    const lineAt = (needle: string) => block.findIndex((line) => line.trimStart().startsWith(needle));

    const base = lineAt("base=$(git show HEAD:.github/atomaton-release.json");
    const extract = lineAt("unzip -o ");
    const compare = lineAt("elif [ -f \"$d/$p\" ]");
    expect(base, "the base release is read from the commit").toBeGreaterThan(-1);
    expect(extract, "the block still downloads and extracts the archive").toBeGreaterThan(-1);
    expect(base, "read before the extract replaces the file it names").toBeLessThan(extract);
    expect(compare, "the extract alone reports nothing about what it replaced").toBeGreaterThan(extract);
    expect(block.join("\n"), "the comparison needs both releases' assets").toContain('gh release download "$base"');
  });

  /**
   * `git diff --name-only` was the first shape of this loop, and it is the shape that
   * misses a file the tree deleted: the extract creates it, so it already holds the
   * release's copy and no diff mentions it. The release's own manifest is the domain the
   * plan enumerates, which is what makes the cases line up.
   */
  test("it walks the release's file list, not the diff", () => {
    const block = handProcedureCommands("v0.2.0");
    expect(block.filter((line) => line.includes(".files[]")), "the loop's input is the release's manifest").toHaveLength(1);
    expect(block.join("\n"), "a diff is not the plan's domain").not.toContain("git diff --name-only");
  });

  /**
   * Where the reader's copy of a replaced path still is. Without this line the list is a
   * report of what was lost rather than the first half of a restore.
   */
  test("it says where the replaced path's own copy still is", () => {
    expect(handProcedureCommands("v0.2.0").join("\n")).toContain("git show HEAD:<path>");
    expect(appendix).toContain("git checkout HEAD -- <path>");
  });

  /**
   * The prose, which is what a person reads before the commands and what stops the next
   * editor from describing the route as a second way to do the same thing. Both places
   * say it: the page in its own words, the notice in its own.
   */
  test("both places say the route is the overwrite the update runs", () => {
    const prose = appendix.replace(/```[\s\S]*?```/g, "");
    expect(prose, "the extract overwrites what the release ships").toContain("overwriting");
    expect(prose, "and it is the update's route now").toContain("what an update is now");
    expect(prose, "what it replaced is a decision per path").toContain("decision");

    expect(notice).toContain("This is the update's own route");
    // The update stopped merging, so the notice must not offer a merge as the way to
    // reconcile what the overwrite replaced.
    expect(notice).not.toContain("the same `git merge-file` the update runs");
    expect(notice).not.toContain("add the merge back");
  });

  /**
   * And the sentences that made the two routes read as interchangeable are gone:
   * "equivalent" on the page, "which is what the workflow automates" in the notice.
   * A file-wide check, because either sentence puts the bypass back wherever it is
   * written.
   */
  test("neither place calls the hand route equivalent to the workflow", () => {
    expect(doc).not.toContain("Doing it by hand is equivalent");
    expect(notice, "the notice must not attribute this procedure to the workflow").not.toContain(
      "which is what the workflow automates",
    );
  });
});
