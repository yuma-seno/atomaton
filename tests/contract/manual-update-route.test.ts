/**
 * manual-update-route.test.ts — the by-hand upgrade route is the update's own route:
 * the machinery overwritten, the definitions merged three ways, or it is not written
 * down at all.
 *
 * ## The failure this exists for
 *
 * `docs/setup/update.md` said taking a release by hand was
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
 * The update used to merge nothing: it overwrote the delivery tree and handed back what
 * the tree had written. It now overwrites the machinery only, and merges the
 * definitions three ways against the release the tree came from, on a branch stacked on
 * the update's (#1431). So the by-hand route is the same two halves: extract the
 * machinery, merge the definitions with `git merge-file`, and find what the extract
 * replaced. What this file pins moved with it; it used to assert that no merge ran.
 *
 * ## What is pinned, and why each one
 *
 * - **One source for the block.** The notice renders `handProcedureCommands`, and the
 *   page's appendix block must equal it line for line. Two copies of a procedure do not
 *   stay equal on their own — this pair did not.
 * - **The block overwrites the machinery, and merges the definitions.** An extract of the
 *   whole archive would replace a definition with the release's copy and discard the
 *   tree's words with nothing compared, which is the failure the stacked update exists
 *   to remove. The extract names the machinery's roots, and `git merge-file` does the
 *   definitions against the release the tree came from.
 * - **It compares against the release the commit records.** The extract replaces the
 *   manifest, so a base read from the worktree afterwards is the release being taken,
 *   and every path would differ from itself. Read from the commit, it is the release the
 *   tree came from, which is the comparison a local difference actually means.
 * - **It walks the release's file list, not the diff.** A diff against the extract
 *   cannot see a path this tree deleted: the extract created it, so it is already
 *   upstream's copy and nothing differs. The release's own manifest is the domain the
 *   plan enumerates.
 * - **What a path was comes from the base release, and only then what happened to it.**
 *   `HEAD` alone cannot tell a path the reader deleted from one the release has just
 *   added, and it says nothing at all about a file of the reader's standing where the
 *   release adds one — the case the extract replaces with the reader's copy gone.
 * - **Only definitions are merged, and only machinery is reported.** Merging the
 *   machinery would keep a reverted fix; reporting a definition as "changed here" would
 *   be the follow-up the update no longer makes.
 * - **The block stages nothing.** The archive is downloaded into the repository root and
 *   removed there; `git add -A` between the two would commit the archive.
 * - **The page still says what happens to what it replaces.** The prose is the part that
 *   stops the next editor from describing the route as a second way to do the same
 *   thing, and the part that tells a reader their copy is still in `HEAD`.
 *
 * What this cannot see: whether the block still works. Nothing here runs it — a shell
 * guard refuses `git init` to an agent, and the block needs a repository and two release
 * assets. It HAS been run, once, outside this file: the extracted block against stubs for
 * `git`, `gh` and `unzip`, over a tree with an edited path, a deleted path, a file of the
 * reader's where the release adds one, and a path the release adds with nothing under it.
 * Corrected, it printed `changed here` / `deleted here` / `yours where the release adds
 * one` and nothing for the fourth. Before that fix it printed the release's new path as
 * `deleted here` — a deletion the reader never made — and said nothing about the reader's
 * own file, whose copy the extract had just replaced.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { handProcedureCommands, noticeBody } from "../../src/entrypoints/machinery/notify-new-release.ts";

const DOC = "docs/setup/update.md";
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
   * The route the machinery runs overwrites the machinery and merges the definitions, so
   * this one does both. A block that extracts the whole archive is a second procedure
   * that loses a definition's local words, and a block that merges the machinery keeps a
   * reverted fix.
   */
  test("the block overwrites the machinery and merges the definitions three ways", () => {
    const block = handProcedureCommands("v0.2.0");
    const joined = block.join("\n");
    const extract = block.find((line) => line.startsWith("unzip -o ")) ?? "";
    expect(extract, "the machinery is taken by overwriting").toContain(".github/atomaton-runtime/");
    expect(extract).toContain(".github/workflows/");
    expect(extract, "the definitions are not extracted over").not.toContain(".github/atomaton/");
    expect(joined, "the definitions are merged, not overwritten").toContain("git merge-file");
    expect(joined, "against the release the tree came from, with the update's marker labels").toContain(
      'git merge-file -p -L ours -L base -L theirs "$p" "$d/$p" "$n/$p" > "$t"',
    );
    expect(joined, "a conflicted file is never written: the merge goes to a temp file and is copied in only on success").toContain(
      'then cp "$t" "$p"; else echo "conflict, left as yours: $p"',
    );
    expect(joined, "no merge writes into the tree's own file").not.toMatch(/git merge-file -L/);
    expect(appendix, "the page says what a conflict leaves and who resolves it").toContain("conflict, left as yours");
    expect(appendix, "and no longer tells the reader to search for markers").not.toContain("<<<<<<<");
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
    const compare = lineAt('elif ! git show "HEAD:$p" | cmp');
    expect(base, "the base release is read from the commit").toBeGreaterThan(-1);
    expect(extract, "the block still downloads and extracts the archive").toBeGreaterThan(-1);
    expect(base, "read before the extract replaces the file it names").toBeLessThan(extract);
    expect(compare, "the extract alone reports nothing about what it replaced").toBeGreaterThan(extract);
    expect(block.join("\n"), "the comparison needs both releases' assets").toContain('gh release download "$base"');
  });

  /**
   * What the path WAS comes from the base release, and what this tree did with it comes
   * from `HEAD` only after that. The order is the whole of it, and it was wrong once:
   * with `HEAD` asked first, a path the release newly ADDS reads as one the reader
   * deleted, and a file of the reader's standing where the release adds one is never
   * printed at all — while the extract has already replaced it. The base release's copy
   * is the only thing in the block that can tell the three apart.
   */
  test("the base release decides what a path was, before HEAD decides what happened to it", () => {
    const block = handProcedureCommands("v0.2.0");
    // The machinery's arm of the loop: the definitions' arm asks the same questions for
    // a different reason, and is pinned by the test above.
    const machinery = block.slice(block.findIndex((line) => line.trim() === "*)"));
    const at = (needle: string) => machinery.findIndex((line) => line.trimStart().startsWith(needle));
    const baseFirst = at('if [ ! -f "$d/$p" ]');
    const added = at('if git show "HEAD:$p" > /dev/null 2>&1; then echo "yours where the release adds one');
    const deleted = at("elif ! git show");
    expect(baseFirst, "the base release's own copy is the first question asked of a path").toBeGreaterThan(-1);
    expect(added, "a file of the reader's where the release adds one is reported").toBeGreaterThan(baseFirst);
    expect(deleted, "and only a path the base shipped can read as deleted").toBeGreaterThan(added);
    // No branch prints anything for a path the base never shipped and HEAD does not have:
    // that is the release adding a file, which is not a local difference.
    expect(machinery.join("\n"), "a released-only path is not news").not.toContain("added here");
  });

  /**
   * The archive is downloaded into the repository root, which the block requires, and
   * removed at the end. Anything that stages the tree in between would put the archive
   * itself in the reader's next commit — and nothing here reads the index: the two sides
   * are `git show HEAD:` and the extracted base release.
   */
  test("the block stages nothing, so the archive is never committed", () => {
    const joined = handProcedureCommands("v0.2.0").join("\n");
    expect(joined, "the archive lives in the repository root while the block runs").toContain(
      "unzip -o atomaton-delivery.zip",
    );
    expect(joined, "and nothing stages it").not.toMatch(/^git add /m);
    expect(joined, "it is removed from the worktree at the end").toContain("rm -rf");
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
    expect(prose, "the extract overwrites the machinery").toContain("overwriting");
    expect(prose, "the definitions are merged, as the update merges them").toContain("merged three ways");
    expect(prose, "what it replaced is a decision per path").toContain("decision");

    expect(notice).toContain("This is the update's machinery route");
    // The update's merge is its own, not `git merge-file` run by the workflow, and the
    // notice must not say otherwise.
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
