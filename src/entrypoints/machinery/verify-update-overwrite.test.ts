/**
 * verify-update-overwrite.test.ts — the first-stage answer an update pull request gets
 * instead of the deliverable check.
 *
 * The criteria held here are the ones that make the exemption safe to give at all:
 *
 *   1. a branch whose overwrite commit carries the release's machinery, byte for byte,
 *      is exempted
 *   2. one byte off, and it is refused with the differing path named
 *   3. a tree that merely SAYS it is a new release is refused — the claim is what an
 *      ordinary pull request could make
 *   4. an ordinary pull request is not touched: it keeps the deliverable check
 *   5. a release that cannot be read is refused with the reason, never passed
 *
 * The comparison is pinned to the overwrite commit's TREE rather than the branch head,
 * so criteria 1 and 2 are also held after a follow-up commit has landed on top — that
 * is `#1374`/`#1375`'s work, and this check must stay green through it.
 *
 * Real repositories, built here: what is under test is a git read of a commit that is
 * not checked out anywhere, and a fixture map could not be wrong in the way a real tree
 * can. `update-atomaton.test.ts` builds its fixtures the same way.
 */
import { afterAll, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { isMachineryCodePath } from "../../domain/machinery/machinery-code.ts";
import { hermeticEnv, runWithFakeGh } from "./testing/harness.ts";
import {
  OVERWRITE_TRAILER,
  reportsFor,
  verifyOverwrite,
  type ReleaseLookup,
} from "./verify-update-overwrite.ts";

const MADE: string[] = [];
afterAll(() => {
  for (const dir of MADE) rmSync(dir, { recursive: true, force: true });
});

function temp(prefix: string): string {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  MADE.push(dir);
  return dir;
}

/** `git` in `dir`, throwing when it fails — a fixture that half-stands proves nothing. */
function gitIn(dir: string, args: string[]): string {
  const r = spawnSync("git", args, { cwd: dir, encoding: "utf8", env: hermeticEnv() });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${r.stderr}`);
  return r.stdout;
}

function write(dir: string, files: Record<string, string>): void {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
}

function commit(dir: string, message: string): void {
  gitIn(dir, ["add", "-A"]);
  gitIn(dir, ["-c", "user.name=fixture", "-c", "user.email=fixture@example.test", "commit", "-q", "-m", message]);
}

const BASE = "v0.42.1";
const UPDATE = "v0.43.0";

/** The machinery a release ships: two runtime files and a workflow. */
const MACHINERY = {
  ".github/atomaton-runtime/scripts/aggregate-sub-issues.ts": "export const aggregate = 1;\n",
  ".github/atomaton-runtime/tools/mcp/github.ts": "export const github = 2;\n",
  ".github/workflows/atomaton-validate-pr.yml": "name: Atomaton Validate PR\n",
} as const;

/**
 * Files a release also ships that are NOT machinery: the definitions and the config
 * this check must not judge, because they are what an update of its own accord replaces
 * and what the second stage validates.
 */
const DATA = {
  ".github/atomaton/config.yaml": "base_branch: main\n",
  ".github/atomaton/agent-definitions/engineer.md": "role: engineer\n",
} as const;

const ALL_RELEASE_FILES = { ...MACHINERY, ...DATA };

function manifest(version: string, files: readonly string[]): string {
  return `${JSON.stringify({ version, files }, null, 2)}\n`;
}

/** The release as `lib/release-files.ts` hands it over. */
function release(tag: string, files: Record<string, string> = ALL_RELEASE_FILES) {
  return { manifest: { version: tag, files: Object.keys(files) }, files: new Map(Object.entries(files)) };
}

/** A release that cannot be read, as the lookup answers one. */
function noRelease(why: string): ReleaseLookup {
  return () => ({ why });
}

interface Fixture {
  /** What the tree's manifest says at the head. */
  readonly version?: string;
  /** The files the head holds, when they are not the release's own. */
  readonly head?: Record<string, string>;
  /**
   * The overwrite commit's trailers. `null` writes the head in one commit with no
   * trailer at all — a pull request that claims a release without overwriting anything.
   */
  readonly trailers?: { readonly tag: string } | null;
  /** A follow-up commit on top of the overwrite one, as `#1374` leaves one. */
  readonly followUp?: Record<string, string>;
}

/**
 * A checkout of a branch: the base release's tree, then the overwrite commit, then
 * whatever was committed after it.
 */
function branch(fixture: Fixture = {}): string {
  const dir = temp("update-overwrite-");
  const old: Record<string, string> = { ...DATA };
  for (const path of Object.keys(MACHINERY)) old[path] = `// ${BASE}\n`;
  const version = fixture.version ?? UPDATE;

  write(dir, { ...old, ".github/atomaton-release.json": manifest(BASE, Object.keys(ALL_RELEASE_FILES)) });
  gitIn(dir, ["-c", "init.defaultBranch=main", "init", "-q"]);
  commit(dir, "seed");

  const head = { ...(fixture.head ?? ALL_RELEASE_FILES), ".github/atomaton-release.json": manifest(version, Object.keys(ALL_RELEASE_FILES)) };
  write(dir, head);
  if (fixture.trailers === null) {
    commit(dir, "claim a new release");
  } else {
    const tag = fixture.trailers?.tag ?? version;
    commit(dir, `Overwrite the delivery tree\n\n${OVERWRITE_TRAILER}: ${tag}\nAtomaton-From: ${BASE}`);
  }

  if (fixture.followUp !== undefined) {
    write(dir, fixture.followUp);
    commit(dir, "follow the release");
  }
  return dir;
}

describe("which paths are compared", () => {
  test("the code that runs is machinery, and the project's own files are not", () => {
    expect(isMachineryCodePath(".github/atomaton-runtime/scripts/run.ts")).toBe(true);
    expect(isMachineryCodePath(".github/workflows/atomaton-check.yml")).toBe(true);
    // A project edits these, so a tree that replaces them is doing the ordinary thing:
    // `validate-deliverable.ts` judges them, and the second stage does after the merge.
    // Refusing them here would forbid what the follow-up commits restore.
    expect(isMachineryCodePath(".github/atomaton/config.yaml")).toBe(false);
    expect(isMachineryCodePath(".github/atomaton/agent-definitions/engineer.md")).toBe(false);
    // A root is not a file, and a directory that merely begins with its name is not it.
    expect(isMachineryCodePath(".github/atomaton-runtime")).toBe(false);
    expect(isMachineryCodePath(".github/atomaton-runtime-evil/x.ts")).toBe(false);
  });
});

describe("an update pull request whose machinery is the release's", () => {
  test("is exempted, and the exemption names what was compared", () => {
    const verdict = verifyOverwrite({ root: branch(), baseVersion: BASE, release: () => release(UPDATE) });
    expect(verdict.kind).toBe("exempted");
    if (verdict.kind !== "exempted") return;
    expect(verdict.tag).toBe(UPDATE);
    // The DATA paths are shipped by the release and are not compared: only the code is.
    expect(verdict.paths).toBe(Object.keys(MACHINERY).length);
    expect(verdict.commit).toMatch(/^[0-9a-f]{40}$/);

    const files = reportsFor(verdict);
    expect(files.problems).toEqual([]);
    expect(files.exempt).toHaveLength(1);
    expect(files.exempt[0]).toContain(UPDATE);
  });

  /**
   * The whole reason the criterion is pinned to the overwrite commit: the follow-up
   * that restores a project's local differences edits the machinery in a later commit,
   * and a head comparison would turn this red every time.
   */
  test("stays exempted after a follow-up commit edited the machinery", () => {
    const verdict = verifyOverwrite({
      root: branch({ followUp: { ".github/atomaton-runtime/tools/mcp/github.ts": "export const github = 3;\n" } }),
      baseVersion: BASE,
      release: () => release(UPDATE),
    });
    expect(verdict.kind).toBe("exempted");
  });

  /**
   * A file of the project's own under the machinery's directories is not a difference.
   * `.github/workflows/release.yml` is this repository's own and no release ships it, so
   * demanding set equality here would refuse every update pull request there ever is.
   */
  test("a file of the project's own beside the machinery is not a difference", () => {
    const verdict = verifyOverwrite({
      root: branch({ head: { ...ALL_RELEASE_FILES, ".github/workflows/release.yml": "name: Release\n" } }),
      baseVersion: BASE,
      release: () => release(UPDATE),
    });
    expect(verdict.kind).toBe("exempted");
  });
});

describe("a machinery that is not the release's", () => {
  test("one byte off is refused, and the path is named", () => {
    const verdict = verifyOverwrite({
      root: branch({
        head: { ...ALL_RELEASE_FILES, ".github/atomaton-runtime/scripts/aggregate-sub-issues.ts": "export const aggregate = 2;\n" },
      }),
      baseVersion: BASE,
      release: () => release(UPDATE),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems).toHaveLength(1);
    expect(verdict.problems[0]).toContain(".github/atomaton-runtime/scripts/aggregate-sub-issues.ts");
    expect(verdict.problems[0]).toContain(UPDATE);
    // And the same refusal is what the caller writes into `--report`.
    expect(reportsFor(verdict)).toEqual({ problems: [...verdict.problems], exempt: [] });
  });

  test("a path the release ships and the overwrite did not write is refused, and named", () => {
    // A path the new release adds and this tree never received: the release's own
    // machinery includes it, so a tree without it is not that release's tree.
    const missing = ".github/atomaton-runtime/scripts/new-in-this-release.ts";
    const verdict = verifyOverwrite({
      root: branch(),
      baseVersion: BASE,
      release: () => release(UPDATE, { ...ALL_RELEASE_FILES, [missing]: "export const added = 1;\n" }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems.some((problem) => problem.includes(missing) && problem.includes("not in the overwrite commit's tree"))).toBe(true);
  });

  /** A tree claiming a release, with no overwrite commit behind the claim. */
  test("a tree that merely says it is a new release is refused", () => {
    const verdict = verifyOverwrite({ root: branch({ trailers: null }), baseVersion: BASE, release: () => release(UPDATE) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(OVERWRITE_TRAILER);
    expect(verdict.problems[0]).toContain("no commit");
  });

  /** The trailer is what says WHICH release the machinery was compared against, so it
   * has to be the release the tree claims, or a tree could be judged against an older
   * one whose files it happens to hold. */
  test("an overwrite commit naming another release than the tree is refused", () => {
    const verdict = verifyOverwrite({
      root: branch({ trailers: { tag: BASE } }),
      baseVersion: BASE,
      release: () => release(UPDATE),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(BASE);
    expect(verdict.problems[0]).toContain(UPDATE);
  });
});

describe("what must never come back green", () => {
  test("a release asset that cannot be read refuses with the reason", () => {
    const verdict = verifyOverwrite({
      root: branch(),
      baseVersion: BASE,
      release: noRelease(`could not download ${UPDATE}'s asset: HTTP 404`),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("could not download");
    expect(verdict.problems[0]).toContain("404");
  });

  test("an asset whose own manifest names another release refuses", () => {
    const verdict = verifyOverwrite({
      root: branch(),
      baseVersion: BASE,
      release: () => ({ manifest: { version: BASE, files: [] }, files: new Map() }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(BASE);
  });

  test("an asset with no machinery code in it refuses", () => {
    const verdict = verifyOverwrite({
      root: branch(),
      baseVersion: BASE,
      release: () => release(UPDATE, DATA),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("no machinery code");
  });

  test("a tree with no release manifest refuses", () => {
    const dir = branch();
    rmSync(join(dir, ".github/atomaton-release.json"));
    const verdict = verifyOverwrite({ root: dir, baseVersion: BASE, release: () => release(UPDATE) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("atomaton-release.json");
  });
});

describe("an ordinary pull request", () => {
  test("is not an update, and keeps the deliverable check", () => {
    let looked = false;
    const verdict = verifyOverwrite({
      root: branch({ version: BASE, trailers: null }),
      baseVersion: BASE,
      release: (tag) => {
        looked = true;
        return release(tag);
      },
    });
    expect(verdict).toEqual({ kind: "ordinary", version: BASE });
    // Nothing about a release was fetched: the question was answered by the two
    // manifests alone, and an ordinary pull request costs no network call at all.
    expect(looked).toBe(false);
    expect(reportsFor(verdict)).toEqual({ problems: [], exempt: [] });
  });
});

/**
 * The CLI, over a real checkout and a fake `gh`: the reason a release cannot be read
 * has to reach `--report`, because the caller's rule is that a non-zero exit with an
 * empty report is a broken job rather than a verdict.
 */
describe("the script", () => {
  test("writes why a release could not be read and exits refused", () => {
    const base = temp("update-overwrite-base-");
    write(base, { ".github/atomaton-release.json": manifest(BASE, []) });
    const root = branch();
    const report = join(temp("update-overwrite-report-"), "problems.txt");
    const exempt = join(temp("update-overwrite-exempt-"), "exempt.txt");

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      ["--root", root, "--report", report, "--exempt", exempt],
      {
        cwd: base,
        rules: [{ match: ["release", "download"], code: 1, stderr: "HTTP 404: Not Found" }],
      },
    );

    expect(run.status).toBe(1);
    expect(readFileSync(report, "utf8")).toContain("HTTP 404");
    expect(readFileSync(exempt, "utf8")).toBe("");
  });
});
