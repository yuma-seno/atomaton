import { describe, expect, test } from "bun:test";
import { RELEASE_MANIFEST, RELEASE_VERIFY_ENTRY } from "./machinery-layout.ts";
import { buildManifest, noLongerShipped } from "./release-manifest.ts";

describe("what a release says about itself", () => {
  test("it carries the version, so an adopted tree can answer which one it is", () => {
    expect(buildManifest("v0.1.77", []).version).toBe("v0.1.77");
  });

  /**
   * The file is meant to be diffed between releases. Two manifests in
   * filesystem-walk order differ wherever the walk did, which buries the change
   * somebody is looking for.
   */
  test("the list is sorted", () => {
    const manifest = buildManifest("v1", [".github/workflows/b.yml", ".github/atomaton/a.json"]);
    expect(manifest.files).toEqual([
      ".github/atomaton-release.json",
      ".github/atomaton/a.json",
      ".github/workflows/b.yml",
    ]);
  });

  /**
   * Otherwise an adopter comparing their tree against the list finds the manifest
   * in the tree and not in the list, and concludes upstream deleted it.
   */
  test("the manifest names itself", () => {
    expect(buildManifest("v1", []).files).toContain(RELEASE_MANIFEST);
  });

  /**
   * The release names the program that judges the definitions of a tree that takes it
   * (#1375), and it names it only when it ships one.
   *
   * The "only when" is not tidiness: `verify-release-archive.ts` compares this list with the
   * archive's entries, so a field naming a path the release does not carry makes every
   * release unbuildable. What that check cannot say is whether the field is there at all,
   * and the absence is answered where it is read: a tree from a release that names no
   * program cannot have its definitions judged, and the second stage refuses.
   */
  test("the release names the program that judges a tree's definitions", () => {
    expect(buildManifest("v1", [RELEASE_VERIFY_ENTRY]).verify).toBe(RELEASE_VERIFY_ENTRY);
  });

  test("a release that does not ship that program says nothing about it", () => {
    const manifest = buildManifest("v1", [".github/workflows/b.yml"]);
    expect("verify" in manifest).toBe(false);
    expect(manifest.files).not.toContain(RELEASE_VERIFY_ENTRY);
  });

  test("a path is recorded the same way whichever separator produced it", () => {
    const manifest = buildManifest("v1", [".github\\atomaton\\config.yaml"]);
    expect(manifest.files).toContain(".github/atomaton/config.yaml");
  });

  test("the same path listed twice is listed once", () => {
    const manifest = buildManifest("v1", [".github/a", ".github/a"]);
    expect(manifest.files.filter((p) => p === ".github/a")).toHaveLength(1);
  });
});

describe("what upstream no longer ships", () => {
  const manifest = buildManifest("v0.1.77", [
    ".github/workflows/atomaton-runner.yml",
    ".github/atomaton/config.yaml",
  ]);

  test("nothing, for a tree that matches", () => {
    expect(noLongerShipped(manifest, [...manifest.files])).toEqual([]);
  });

  /**
   * The case this exists for. Two workflows were deleted because work should start
   * only when somebody asks; `unzip -o` leaves both in place, and an adopter who
   * upgrades keeps the triggers and the behaviour that was removed.
   */
  test("a workflow the release dropped is reported", () => {
    const tree = [...manifest.files, ".github/workflows/atoma-auto-trigger.yml"];
    expect(noLongerShipped(manifest, tree)).toEqual([".github/workflows/atoma-auto-trigger.yml"]);
  });

  test("several, sorted", () => {
    const tree = [...manifest.files, ".github/workflows/z.yml", ".github/atomaton/old.md"];
    expect(noLongerShipped(manifest, tree)).toEqual([
      ".github/atomaton/old.md",
      ".github/workflows/z.yml",
    ]);
  });
});
