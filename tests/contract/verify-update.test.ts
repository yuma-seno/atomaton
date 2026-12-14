/**
 * verify-update.test.ts — the previous release's machinery is run against the tree
 * this checkout would publish, before the release exists.
 *
 * ## The failure this exists for
 *
 * v0.42.1 moved `defaults.yaml` from `atomaton-runtime/tools/` to the runtime root, and
 * the update's plan deleted the old path from every tree that had not touched it. The
 * check that gates the update pull request runs the DEFAULT branch's
 * `validate-deliverable.ts` against the pull request's tree, so the reading was done by
 * the PREVIOUS release's code — which spells the path the release had just stopped
 * shipping. It died with
 *
 *     could not write the tools file from config.yaml: ENOENT ... /tools/defaults.yaml
 *
 * and the required check never went green. No adopter could merge the update, and every
 * one of them needed a ruleset edit and a hand merge. Nothing had run that pair before
 * the release existed.
 *
 * ## What the fixtures are, and what they are not
 *
 * They are not a copy of v0.42.0. The previous release here ships one small script that
 * does the two things the real one does and nothing else: refuses a tree that claims a
 * release it is not (the fetch this check stamps around), and reads its defaults out of
 * the tree under review (the read that died). A fixture that reproduced v0.42.0's
 * bundles would test whether this file can copy them, not whether the check notices a
 * release that takes a path away.
 *
 * Both ends are built the way the release builds them: `dist/` with `buildManifest`,
 * the asset with the same `(cd tree && zip -qr … .github)` that `publish-release.sh`
 * runs, and both reached through the fake `gh` the machinery's own tests use, so the
 * download is exercised rather than stubbed.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { hermeticEnv, runWithFakeGh, type FakeGhRule } from "../../src/entrypoints/machinery/testing/harness.ts";
import { RELEASE_MANIFEST } from "../../src/domain/machinery/machinery-layout.ts";
import { buildManifest } from "../../src/domain/machinery/release-manifest.ts";
import { candidateTree, intakeTree } from "../../src/verify-update.ts";

/** The release whose machinery does the reading. */
const TAG = "v0.1.0";
/** The release being published — the tree the update pull request would hold. */
const NEXT = "v0.2.0";

/** Below `.github`, which is where every path a release ships begins. */
const DEFAULTS_THEN = "atomaton-runtime/tools/defaults.yaml";
const DEFAULTS_NOW = "atomaton-runtime/defaults.yaml";
const VALIDATOR_THEN = "atomaton-runtime/scripts/validate-deliverable.ts";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const VERIFY = join(REPO_ROOT, "src/verify-update.ts");

/** The system `zip`, which is what `publish-release.sh` builds the asset with. */
const ZIP = Bun.which("zip");
const NO_ZIP = ZIP === null;

function temporary(prefix: string): string {
  return mkdtempSync(join(tmpdir(), prefix));
}

/** Writes `files` under `root/.github`, keyed below `.github`. */
function tree(root: string, files: Record<string, string>, version: string): string {
  const paths = Object.keys(files).map((path) => `.github/${path}`);
  const manifest = buildManifest(version, paths);
  for (const [path, content] of Object.entries(files)) {
    const at = join(root, ".github", path);
    mkdirSync(dirname(at), { recursive: true });
    writeFileSync(at, content);
  }
  writeFileSync(join(root, RELEASE_MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`);
  return root;
}

/**
 * The previous release's deliverable validation, in the two behaviours that matter here.
 *
 * `own` is the version it is: a tree claiming anything else is answered `cannot check`
 * (exit 2), which is what the real script does for a release it cannot download — and
 * what the check's stamp exists to keep out of the simulation. Otherwise it reads its
 * defaults out of the tree under review and reports the read's failure the way the real
 * one reported the ENOENT.
 */
function validator(own: string): string {
  return `#!/usr/bin/env bun
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  args: Bun.argv.slice(2),
  options: {
    root: { type: "string" },
    atoma: { type: "string" },
    report: { type: "string" },
    "cannot-check": { type: "string" },
  },
  strict: true,
});

const root = values.root ?? ".";
const report = values.report ?? "";
const cannotCheck = values["cannot-check"] ?? "";
const claim = JSON.parse(readFileSync(join(root, ${JSON.stringify(RELEASE_MANIFEST)}), "utf8")).version;

if (claim !== ${JSON.stringify(own)}) {
  writeFileSync(report, "");
  writeFileSync(cannotCheck, \`the tree claims \${claim} and this script is ${own}: it is another release's tree\\n\`);
  process.exit(2);
}

try {
  readFileSync(join(root, ".github/${DEFAULTS_THEN}"), "utf8");
} catch (error) {
  writeFileSync(report, \`could not write the tools file from config.yaml: \${error.message}\\n\`);
  writeFileSync(cannotCheck, "");
  process.exit(1);
}

writeFileSync(report, "");
writeFileSync(cannotCheck, "");
`;
}

/** A published release: its tree on disk, and the asset `gh release download` hands over. */
interface Previous {
  readonly root: string;
  readonly asset: string;
  readonly rule: FakeGhRule;
}

/** The previous release as it ships, with `files` added or substituted below `.github`. */
function previousRelease(version = TAG, extra: Record<string, string> = {}): Previous {
  if (ZIP === null) throw new Error("no zip binary; the calling test should have skipped");
  const dir = temporary("verify-update-previous-");
  const root = join(dir, "tree");
  tree(
    root,
    {
      [VALIDATOR_THEN]: validator(version),
      [DEFAULTS_THEN]: "tools: {}\n",
      "atomaton/config.yaml": "checks:\n  jobs: []\n",
      ...extra,
    },
    version,
  );
  const asset = join(dir, "atomaton-delivery.zip");
  const zipped = spawnSync(ZIP, ["-qr", asset, ".github"], { cwd: root, env: hermeticEnv() });
  if (zipped.status !== 0) throw new Error(`zip failed: ${zipped.stderr.toString()}`);
  return {
    root,
    asset,
    rule: { match: ["release", "download", version], writes: [{ name: "atomaton-delivery.zip", from: asset }] },
  };
}

/** The tree this checkout would publish, at `version`, with `files` below `.github`. */
function candidate(version = NEXT, files: Record<string, string> = {}): string {
  const dir = temporary("verify-update-dist-");
  const dist = join(dir, "dist");
  tree(
    dist,
    {
      [DEFAULTS_NOW]: "tools: {}\n",
      "atomaton/config.yaml": "checks:\n  jobs: []\n",
      ...files,
    },
    version,
  );
  return dist;
}

/** The check, run the way the `verify` job runs it. */
function check(args: string[], rules: FakeGhRule[]): { status: number | null; stdout: string; stderr: string } {
  const run = runWithFakeGh(VERIFY, args, { rules });
  return { status: run.status, stdout: run.stdout, stderr: run.stderr };
}

describe("the previous release's validation against the tree a release would publish", () => {
  test("a tree that still reads as the previous release did passes", () => {
    if (NO_ZIP) return;
    const previous = previousRelease();
    // A release that did not move the file: the tree holds the path the old check reads.
    const dist = candidate(NEXT, { [DEFAULTS_THEN]: "tools: {}\n" });

    const run = check(["--dist", dist, "--from", TAG], [previous.rule]);

    expect(run.stdout).toContain("::notice::");
    expect(run.stdout).toContain(TAG);
    expect(run.status).toBe(0);
  });

  test("a tree that takes the path the previous release reads away is red, and says which read", () => {
    if (NO_ZIP) return;
    // The incident: the defaults file moved, and only the new release knows where to.
    const previous = previousRelease();
    const dist = candidate();

    const run = check(["--dist", dist, "--from", TAG], [previous.rule]);

    expect(run.status).toBe(1);
    expect(run.stdout).toContain(`::error::${TAG}'s check reports:`);
    expect(run.stdout).toContain(`.github/${DEFAULTS_THEN}`);
    expect(run.stdout).toContain("ENOENT");
  });

  test("the tree is judged as the previous release, so no fetch of the unpublished one happens", () => {
    if (NO_ZIP) return;
    // The candidate claims v0.2.0. Unstamped, the fixture answers `cannot check` — the
    // real script's exit 2 for a release with no asset yet — and every release would be
    // red for a reason that has nothing to do with the update. The stamp is the one
    // fact the simulation invents, and this is what it is for.
    const previous = previousRelease();
    const dist = candidate(NEXT, { [DEFAULTS_THEN]: "tools: {}\n" });

    const run = check(["--dist", dist, "--from", TAG], [previous.rule]);

    expect(run.stdout).not.toContain("cannot");
    expect(run.status).toBe(0);
  });

  test("which release is latest is read when none is named", () => {
    if (NO_ZIP) return;
    const previous = previousRelease();
    const dist = candidate(NEXT, { [DEFAULTS_THEN]: "tools: {}\n" });

    const run = check(["--dist", dist], [
      { match: ["api", "releases/latest"], stdout: `${TAG}\n` },
      previous.rule,
    ]);

    expect(run.status).toBe(0);
  });

  test("a tree that is exactly the latest release has nothing to take", () => {
    if (NO_ZIP) return;
    const previous = previousRelease();
    const dist = candidate(TAG, { [DEFAULTS_THEN]: "tools: {}\n" });

    const run = check(["--dist", dist, "--from", TAG], [previous.rule]);

    expect(run.status).toBe(0);
    expect(run.stdout).toContain("nothing to take");
  });

  test("a previous release that cannot be read is a failure, not a pass", () => {
    const dist = candidate();
    const run = check(["--dist", dist, "--from", TAG], [
      { match: ["release", "download", TAG], code: 1, stderr: "HTTP 404: Not Found" },
    ]);

    expect(run.status).toBe(1);
    expect(run.stdout).toContain("::error::");
    expect(run.stdout).toContain(TAG);
  });

  test("a previous release that ships no validation is a failure, and names it", () => {
    if (NO_ZIP) return;
    // A release from before the script existed: there is nothing to run the tree past,
    // and "nothing to run" is not "consistent".
    const dir = temporary("verify-update-old-");
    const root = join(dir, "tree");
    tree(root, { [DEFAULTS_THEN]: "tools: {}\n" }, TAG);
    const asset = join(dir, "atomaton-delivery.zip");
    const zipped = spawnSync(ZIP!, ["-qr", asset, ".github"], { cwd: root, env: hermeticEnv() });
    expect(zipped.status).toBe(0);

    const run = check(["--dist", candidate(), "--from", TAG], [
      { match: ["release", "download", TAG], writes: [{ name: "atomaton-delivery.zip", from: asset }] },
    ]);

    expect(run.status).toBe(1);
    expect(run.stdout).toContain("ships no");
    expect(run.stdout).toContain("scripts/validate-deliverable.ts");
  });

  test("a dist that was never built is a failure, and says what builds it", () => {
    const dir = temporary("verify-update-nodist-");
    const run = check(["--dist", join(dir, "dist"), "--from", TAG], []);

    expect(run.status).toBe(1);
    expect(run.stdout).toContain("bun run synth");
  });
});

describe("the stamped claim", () => {
  test("keeps the tree's own file list and changes only the version", () => {
    const files = new Map([
      [".github/atomaton/config.yaml", "checks:\n  jobs: []\n"],
      [".github/atomaton-runtime/defaults.yaml", "tools: {}\n"],
    ]);
    const stamped = intakeTree({ version: NEXT, files }, TAG);
    const manifest = JSON.parse(stamped.get(RELEASE_MANIFEST) ?? "{}") as { version: string; files: string[] };

    expect(manifest.version).toBe(TAG);
    expect(manifest.files).toEqual([
      ".github/atomaton-release.json",
      ".github/atomaton-runtime/defaults.yaml",
      ".github/atomaton/config.yaml",
    ]);
    expect(stamped.get(".github/atomaton-runtime/defaults.yaml")).toBe("tools: {}\n");
    expect(stamped.size).toBe(3);
  });

  test("the candidate tree is read from dist as a release keys it", () => {
    if (NO_ZIP) return;
    const dist = candidate(NEXT, { "atomaton/skills/x/SKILL.md": "# x\n" });
    const read = candidateTree(dist);

    expect("why" in read).toBe(false);
    if ("why" in read) return;
    expect(read.version).toBe(NEXT);
    expect(read.files.get(".github/atomaton/skills/x/SKILL.md")).toBe("# x\n");
    expect(read.files.has(RELEASE_MANIFEST)).toBe(true);
    expect(readFileSync(join(dist, RELEASE_MANIFEST), "utf8")).toContain(NEXT);
    rmSync(dist, { recursive: true, force: true });
  });
});
