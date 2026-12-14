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
 *      ordinary pull request could make, including when the base's own history carries
 *      an overwrite commit the branch could have inherited
 *   4. an ordinary pull request is not touched: it keeps the deliverable check
 *   5. a release that cannot be read is refused with the reason, never passed — and so
 *      is a release whose manifest names a file its archive does not carry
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
  type OverwriteVerdict,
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

/** Where a tree starts: an empty directory with `main` as its branch. */
function repository(prefix = "update-overwrite-"): string {
  const dir = temp(prefix);
  gitIn(dir, ["-c", "init.defaultBranch=main", "init", "-q"]);
  return dir;
}

/** A second checkout of `dir` at the commit it stands at now — the base the job holds. */
function checkoutOf(dir: string): string {
  const base = temp("update-overwrite-base-");
  gitIn(base, ["clone", "-q", dir, "."]);
  return base;
}

const BASE = "v0.42.1";
const UPDATE = "v0.43.0";
const LATER = "v0.44.0";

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

/** The machinery of `tag`, as its own release would ship it. */
function machineryOf(tag: string): Record<string, string> {
  return Object.fromEntries(Object.keys(MACHINERY).map((path) => [path, `// ${tag}\n${MACHINERY[path as keyof typeof MACHINERY]}`]));
}

function manifest(version: string, files: readonly string[]): string {
  return `${JSON.stringify({ version, files }, null, 2)}\n`;
}

/** The release as `lib/release-files.ts` hands it over. */
function releaseOf(tag: string, files: Record<string, string> = ALL_RELEASE_FILES) {
  return { manifest: { version: tag, files: Object.keys(files) }, files: new Map(Object.entries(files)) };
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

interface Branch {
  /** The pull request's own checkout: its head, and the history behind it. */
  readonly root: string;
  /** The base's checkout: the commits the branch did not write. */
  readonly base: string;
}

/**
 * A checkout of a branch: the base release's tree, then the overwrite commit, then
 * whatever was committed after it — and a second checkout of the base it was cut from,
 * standing at that base.
 */
function branch(fixture: Fixture = {}): Branch {
  const dir = repository();
  const old: Record<string, string> = { ...DATA };
  for (const path of Object.keys(MACHINERY)) old[path] = `// ${BASE}\n`;
  const version = fixture.version ?? UPDATE;

  write(dir, { ...old, ".github/atomaton-release.json": manifest(BASE, Object.keys(ALL_RELEASE_FILES)) });
  commit(dir, "seed");
  // Cut from the base, exactly as the update machinery cuts it: same repository, same
  // objects, and nothing of the branch in it yet.
  const base = checkoutOf(dir);

  const head = {
    ...(fixture.head ?? machineryOf(version)),
    ...Object.fromEntries(Object.entries(DATA)),
    ".github/atomaton-release.json": manifest(version, Object.keys(ALL_RELEASE_FILES)),
  };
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
  return { root: dir, base };
}

/** `verifyOverwrite` on a fixture, with the release lookup a test asks for. */
function verifyOf(
  at: Branch,
  options: { release?: ReleaseLookup; baseVersion?: string } = {},
): OverwriteVerdict {
  return verifyOverwrite({
    root: at.root,
    baseRoot: at.base,
    baseVersion: options.baseVersion ?? BASE,
    release: options.release ?? (() => releaseOf(UPDATE)),
  });
}

describe("an update pull request whose machinery is the release's", () => {
  test("is exempted, and the exemption names what was compared", () => {
    const verdict = verifyOf(branch(), { release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }) });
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
    const verdict = verifyOf(branch({ followUp: { ".github/atomaton-runtime/tools/mcp/github.ts": "local\n" } }), {
      release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }),
    });
    expect(verdict.kind).toBe("exempted");
  });

  /**
   * A file of the project's own under the machinery's directories is not a difference.
   * `.github/workflows/release.yml` is this repository's own and no release ships it, so
   * demanding set equality here would refuse every update pull request there ever is.
   */
  test("a file of the project's own beside the machinery is not a difference", () => {
    const verdict = verifyOf(branch({ head: { ...machineryOf(UPDATE), ...DATA, ".github/workflows/release.yml": "name: Release\n" } }), {
      release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }),
    });
    expect(verdict.kind).toBe("exempted");
  });
});

describe("a machinery that is not the release's", () => {
  test("one byte off is refused, and the path is named", () => {
    const verdict = verifyOf(
      branch({
        head: {
          ...machineryOf(UPDATE),
          ...DATA,
          ".github/atomaton-runtime/scripts/aggregate-sub-issues.ts": "// one byte off\n",
        },
      }),
      { release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }) },
    );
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
    const verdict = verifyOf(branch(), {
      release: () =>
        releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA, [missing]: "export const added = 1;\n" }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems.some((problem) => problem.includes(missing) && problem.includes("not in the overwrite commit's tree"))).toBe(true);
  });

  /** A tree claiming a release, with no overwrite commit behind the claim. */
  test("a tree that merely says it is a new release is refused", () => {
    const verdict = verifyOf(branch({ trailers: null }), { release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(OVERWRITE_TRAILER);
    expect(verdict.problems[0]).toContain("no commit");
  });

  /** The trailer is what says WHICH release the machinery was compared against, so it
   * has to be the release the tree claims, or a tree could be judged against an older
   * one whose files it happens to hold. */
  test("an overwrite commit naming another release than the tree is refused", () => {
    const verdict = verifyOf(branch({ trailers: { tag: BASE } }), {
      release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(BASE);
    expect(verdict.problems[0]).toContain(UPDATE);
  });

  /**
   * The base's own history carries an overwrite commit, and the branch inherits it.
   *
   * This is what a default branch looks like after its first update: the overwrite
   * commit is merged and never leaves. A pull request can then claim that older tag,
   * with no overwrite of its own, and — unless what the base carries is excluded — be
   * exempted against a tree it never wrote, free to edit `.github/atomaton/` afterwards
   * with nothing looking at it. That is criterion 3's case.
   *
   * The release that moved the base past the inherited tag is applied WITHOUT a trailer
   * here, which is a supported route (`unzip -o` over the delivery tree): it is what
   * makes the newest inherited trailer the tag the impostor claims.
   */
  test("a trailer commit the base already carries is not the branch's own", () => {
    const origin = repository();
    write(origin, {
      ...machineryOf(BASE),
      ...DATA,
      ".github/atomaton-release.json": manifest(BASE, Object.keys(ALL_RELEASE_FILES)),
    });
    commit(origin, "seed");
    // The update that left its mark on the history.
    write(origin, {
      ...machineryOf(UPDATE),
      ...DATA,
      ".github/atomaton-release.json": manifest(UPDATE, Object.keys(ALL_RELEASE_FILES)),
    });
    commit(origin, `Overwrite the delivery tree\n\n${OVERWRITE_TRAILER}: ${UPDATE}\nAtomaton-From: ${BASE}`);
    // And a later release, applied without one.
    write(origin, {
      ...machineryOf(LATER),
      ...DATA,
      ".github/atomaton-release.json": manifest(LATER, Object.keys(ALL_RELEASE_FILES)),
    });
    commit(origin, "Apply the delivery tree by hand");
    const base = checkoutOf(origin);

    // A branch from that base, claiming the inherited tag and adding an edit of its own
    // that nothing in this check looks at.
    const root = checkoutOf(origin);
    write(root, {
      ".github/atomaton-release.json": manifest(UPDATE, Object.keys(ALL_RELEASE_FILES)),
      ".github/atomaton/agent-definitions/engineer.md": "role: engineer\nmcp_servers: whatever I like\n",
    });
    commit(root, "claim an older release");

    const verdict = verifyOverwrite({
      root,
      baseRoot: base,
      baseVersion: LATER,
      release: (tag) => releaseOf(tag, { ...machineryOf(tag), ...DATA }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(OVERWRITE_TRAILER);
  });
});

describe("what must never come back green", () => {
  test("a release asset that cannot be read refuses with the reason", () => {
    const verdict = verifyOf(branch(), {
      release: () => ({ why: `could not download ${UPDATE}'s asset: HTTP 404` }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("could not download");
    expect(verdict.problems[0]).toContain("404");
  });

  test("an asset whose own manifest names another release refuses", () => {
    const verdict = verifyOf(branch(), { release: () => ({ manifest: { version: BASE, files: [] }, files: new Map() }) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain(BASE);
  });

  test("an asset with no machinery code in it refuses", () => {
    const verdict = verifyOf(branch(), { release: () => releaseOf(UPDATE, DATA) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("no machinery code");
  });

  /**
   * The manifest is the release's list of what it ships, and the archive reader hands
   * back only the members it found — so an incomplete asset would narrow the comparison
   * to nothing and pass. It refuses instead, naming what it could not read.
   */
  test("a machinery path its own manifest names and its archive lacks refuses, named", () => {
    const unreadable = ".github/workflows/atomaton-validate-pr.yml";
    // A manifest that lists the path, and an archive that does not carry it: `releaseOf`
    // derives one list from the other, so this one is spelled out.
    const shipped: Record<string, string> = { ...machineryOf(UPDATE), ...DATA };
    delete shipped[unreadable];
    const verdict = verifyOf(branch(), {
      release: () => ({
        manifest: { version: UPDATE, files: Object.keys({ ...machineryOf(UPDATE), ...DATA }) },
        files: new Map(Object.entries(shipped)),
      }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems.some((problem) => problem.includes(unreadable) && problem.includes("not in its asset"))).toBe(true);
  });

  test("a tree with no release manifest refuses", () => {
    const at = branch();
    rmSync(join(at.root, ".github/atomaton-release.json"));
    const verdict = verifyOf(at);
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("atomaton-release.json");
  });

  test("a base whose own history cannot be read refuses", () => {
    const at = branch();
    const verdict = verifyOverwrite({
      root: at.root,
      baseRoot: join(at.base, "not-a-checkout"),
      baseVersion: BASE,
      release: () => releaseOf(UPDATE),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("base");
  });
});

describe("an ordinary pull request", () => {
  test("is not an update, and keeps the deliverable check", () => {
    let looked = false;
    const verdict = verifyOf(branch({ version: BASE, trailers: null }), {
      release: (tag) => {
        looked = true;
        return releaseOf(tag);
      },
    });
    expect(verdict).toEqual({ kind: "ordinary", version: BASE });
    // Nothing about a release was fetched: the question was answered by the two
    // manifests alone, and an ordinary pull request costs no network call at all.
    expect(looked).toBe(false);
    expect(reportsFor(verdict)).toEqual({ problems: [], exempt: [] });
  });
});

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

/**
 * The CLI, over a real checkout and a fake `gh`: the reason a release cannot be read
 * has to reach `--report`, because the caller's rule is that a non-zero exit with an
 * empty report is a broken job rather than a verdict.
 */
describe("the script", () => {
  test("writes why a release could not be read and exits refused", () => {
    const at = branch();
    const report = join(temp("update-overwrite-report-"), "problems.txt");
    const exempt = join(temp("update-overwrite-exempt-"), "exempt.txt");

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      ["--root", at.root, "--base", at.base, "--report", report, "--exempt", exempt],
      {
        cwd: at.base,
        rules: [{ match: ["release", "download"], code: 1, stderr: "HTTP 404: Not Found" }],
      },
    );

    expect(run.status).toBe(1);
    expect(readFileSync(report, "utf8")).toContain("HTTP 404");
    expect(readFileSync(exempt, "utf8")).toBe("");
  });
});
