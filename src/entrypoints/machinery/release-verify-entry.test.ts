/**
 * release-verify-entry.test.ts — which program a release appoints, and the ways that
 * question is answered with "none".
 *
 * The reader exists because the second stage must run the release's own verifier and must
 * not be told which program that is by the tree under judgement. Every refusal here is a
 * state in which the second stage has nothing it may run, and each one has to be a refusal
 * rather than an empty answer: an empty path would reach the stage below as "run nothing",
 * and running nothing looks exactly like finding nothing wrong.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RELEASE_MANIFEST, RUNTIME_ROOT } from "../../domain/machinery/machinery-layout.ts";
import type { ReleaseFiles } from "./lib/release-files.ts";
import { extractRelease, verificationEntry } from "./release-verify-entry.ts";

const ENTRY = `${RUNTIME_ROOT}/scripts/validate-deliverable.ts`;

let root = "";

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-entry-"));
  mkdirSync(join(root, ".github"), { recursive: true });
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

/** A tree claiming `version`, as an update leaves it. */
function tree(version = "v2.0.0"): void {
  writeFileSync(join(root, RELEASE_MANIFEST), `${JSON.stringify({ version, files: [RELEASE_MANIFEST] })}\n`);
}

/** A release asset: what its manifest says, and what its archive carries. */
function release(named: string | undefined, carries: string[] = named === undefined ? [] : [named]) {
  return (_tag: string): { files: ReleaseFiles } => ({
    files: {
      manifest:
        named === undefined
          ? { version: "v2.0.0", files: [RELEASE_MANIFEST, ...carries] }
          : { version: "v2.0.0", verify: named, files: [RELEASE_MANIFEST, ...carries] },
      files: new Map([RELEASE_MANIFEST, ...carries].map((path) => [path, ""])),
    },
  });
}

describe("the verification entry a release appoints", () => {
  test("the release's own field is the answer", () => {
    tree();
    expect(verificationEntry(root, release(ENTRY))).toMatchObject({ entry: ENTRY });
  });

  /**
   * The tree's copy of the manifest is not consulted, and this is what says so: a tree that
   * wrote its own `verify` field into its manifest is still judged by the program the
   * RELEASE names. A pull request free to choose its verifier is a pull request free to
   * choose one that finds nothing.
   */
  test("a field the tree wrote into its own manifest does not name the program", () => {
    const decoy = `${RUNTIME_ROOT}/scripts/check-live-tools.ts`;
    writeFileSync(
      join(root, RELEASE_MANIFEST),
      `${JSON.stringify({ version: "v2.0.0", verify: decoy, files: [RELEASE_MANIFEST, decoy] })}\n`,
    );
    expect(verificationEntry(root, release(ENTRY))).toMatchObject({ entry: ENTRY });
  });

  test("a release published before the field existed is a refusal, not an empty path", () => {
    tree();
    const answered = verificationEntry(root, release(undefined));
    expect("why" in answered).toBe(true);
    expect((answered as { why: string }).why).toContain("names no verification entry");
  });

  /**
   * The first stage compares the runtime root and `.github/workflows`. Anything else is
   * code the pull request wrote, whatever the release says about it, and running it here
   * would be running the pull request's code against the pull request's tree.
   */
  test("a program outside the roots the first stage compares is refused", () => {
    tree();
    const answered = verificationEntry(root, release(".github/atomaton/config.yaml"));
    expect("why" in answered).toBe(true);
    expect((answered as { why: string }).why).toContain("has proved nothing about this path");
  });

  test("a program the release does not ship is refused", () => {
    tree();
    const answered = verificationEntry(root, release(ENTRY, []));
    expect("why" in answered).toBe(true);
    expect((answered as { why: string }).why).toContain("its asset does not carry it");
  });

  test("a release that cannot be read is refused with the reader's reason", () => {
    tree();
    const answered = verificationEntry(root, () => ({ why: "v2.0.0's asset carries no manifest" }));
    expect(answered).toEqual({ why: "v2.0.0's asset carries no manifest" });
  });

  test("a tree that cannot say which release it is has no program to ask for", () => {
    expect("why" in verificationEntry(root, release(ENTRY))).toBe(true);
    writeFileSync(join(root, RELEASE_MANIFEST), "not json");
    expect("why" in verificationEntry(root, release(ENTRY))).toBe(true);
  });

  /**
   * The tag asked for is the one the tree claims. It is a claim — the first stage holds the
   * tree against that release's asset, and the asset binds itself to its tag — but it is
   * the claim that decides which download happens, so it must be the tree's own.
   */
  test("the release downloaded is the one the tree names", () => {
    tree("v9.9.9");
    const asked: string[] = [];
    verificationEntry(root, (tag) => {
      asked.push(tag);
      return release(ENTRY)(tag);
    });
    expect(asked).toEqual(["v9.9.9"]);
  });
});

describe("the release extracted for the job that runs it", () => {
  const files = (paths: Record<string, string>): ReleaseFiles => ({
    manifest: { version: "v2.0.0", files: Object.keys(paths) },
    files: new Map(Object.entries(paths)),
  });

  test("the runtime root and the manifest are written, and nothing else the release ships", () => {
    const out = join(root, "out");
    extractRelease(
      files({
        [ENTRY]: "// entry\n",
        [RELEASE_MANIFEST]: "{}\n",
        ".github/atomaton/config.yaml": "not code\n",
        ".github/workflows/atomaton-check.yml": "name: x\n",
      }),
      out,
    );
    expect(readFileSync(join(out, ENTRY), "utf8")).toBe("// entry\n");
    expect(existsSync(join(out, RELEASE_MANIFEST))).toBe(true);
    expect(existsSync(join(out, ".github/atomaton/config.yaml"))).toBe(false);
    expect(existsSync(join(out, ".github/workflows"))).toBe(false);
  });

  test("a listed path that climbs out of the directory is not written", () => {
    const out = join(root, "out");
    extractRelease(files({ [`${RUNTIME_ROOT}/../../../escaped.txt`]: "x" }), out);
    expect(existsSync(join(root, "escaped.txt"))).toBe(false);
  });
});
