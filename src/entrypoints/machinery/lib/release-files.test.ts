/**
 * release-files.test.ts — an adopted tree's own manifest, read by the machinery that
 * arrived with an older release.
 *
 * ## Why this reader and not the other one
 *
 * `releaseFiles(tag)` reads the manifest out of a release ASSET, and it is the reader this
 * release's new `verify` field was added to. `readLocalManifest()` reads the copy committed
 * in the tree, and it keeps answering the two questions it was written for: which release
 * is this tree, and what did the release ship that this tree does not have.
 *
 * The property held here is the one an update depends on across a version boundary. The
 * machinery in an adopter's repository is the release they took, and the manifest an update
 * pull request brings is the NEXT release's — a manifest with a field that machinery was
 * never written to expect. Forward compatibility is not a promise anybody can make on the
 * reader's behalf, so what is held is the reader's side of it: the field is ignored, the
 * answer it does give is unchanged, and nothing about the extra field is an error.
 *
 * This is why the field could be added at all (#1375). A release whose manifest older
 * machinery choked on would stall every adopter at the first update after it, with the
 * stall landing on `validate-deliverable.ts` reading the tree rather than on anything that
 * names the field.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { MACHINERY_ROOT_VAR, RELEASE_MANIFEST, RUNTIME_ROOT } from "../../../domain/machinery/machinery-layout.ts";
import { readLocalManifest } from "./release-files.ts";

let root = "";

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "atomaton-local-manifest-"));
  mkdirSync(join(root, dirname(RELEASE_MANIFEST)), { recursive: true });
  process.env[MACHINERY_ROOT_VAR] = root;
});

afterEach(() => {
  delete process.env[MACHINERY_ROOT_VAR];
  rmSync(root, { recursive: true, force: true });
});

function write(manifest: unknown): void {
  writeFileSync(join(root, RELEASE_MANIFEST), `${JSON.stringify(manifest)}\n`);
}

describe("the release a tree says it came from", () => {
  test("a manifest carrying a field this reader does not know is read as its version and its files", () => {
    const files = [RELEASE_MANIFEST, `${RUNTIME_ROOT}/scripts/run.ts`];
    write({ version: "v3.0.0", verify: `${RUNTIME_ROOT}/scripts/validate-deliverable.ts`, files });
    expect(readLocalManifest()).toEqual({ manifest: { version: "v3.0.0", files } });
  });

  test("a field of an unexpected type is not an error either", () => {
    write({ version: "v3.0.0", verify: 7, files: [RELEASE_MANIFEST] });
    expect(readLocalManifest()).toEqual({ manifest: { version: "v3.0.0", files: [RELEASE_MANIFEST] } });
  });

  test("a manifest that carries neither a version nor a file list is still refused", () => {
    write({ verify: `${RUNTIME_ROOT}/scripts/validate-deliverable.ts` });
    expect("why" in readLocalManifest()).toBe(true);
  });
});
