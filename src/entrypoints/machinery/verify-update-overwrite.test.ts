/**
 * verify-update-overwrite.test.ts — the first-stage answer an update pull request gets
 * instead of the deliverable check.
 *
 * The criteria held here are the ones that make the exemption safe to give at all:
 *
 *   1. a tree whose machinery is a release newer than the base's, byte for byte, is exempted
 *   2. one byte off, a path missing, or an extra file on the machinery side is refused,
 *      with the path named
 *   3. an older release's machinery is refused as a downgrade, genuine or not
 *   4. a bunfig, package.json, tsconfig or .env that differs from the base's, at the
 *      repository root or in `.github/`, is refused
 *   5. an ordinary pull request is not touched: it keeps the deliverable check — and that
 *      includes a branch cut before the newest release
 *   6. a release that cannot be read is refused with the reason, never passed
 *
 * The comparison is against the head, so a follow-up commit that edits a definition
 * stays exempted and one that edits the machinery does not.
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
  ".github/workflows/atomaton-validate-pr.yml": "name: Atomaton Validate PR\njobs:\n  validate:\n    runs-on: ubuntu-latest\n",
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
  // The comment is each language's own, so a workflow stays one GitHub would load.
  return Object.fromEntries(
    Object.entries(MACHINERY).map(([path, content]) => [path, `${path.endsWith(".yml") ? "#" : "//"} ${tag}\n${content}`]),
  );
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
 * A checkout of a branch: the base release's tree, then the overwrite, then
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
  commit(dir, "overwrite the delivery tree");

  if (fixture.followUp !== undefined) {
    write(dir, fixture.followUp);
    commit(dir, "follow the release");
  }
  return { root: dir, base };
}

/** `verifyOverwrite` on a fixture, with the release lookup a test asks for. */
function verifyOf(
  at: Branch,
  options: { release?: ReleaseLookup; baseVersion?: string; cutFrom?: () => { version: string } | { why: string } } = {},
): OverwriteVerdict {
  return verifyOverwrite({
    root: at.root,
    baseRoot: at.base,
    baseVersion: options.baseVersion ?? BASE,
    ...(options.cutFrom ? { cutFrom: options.cutFrom } : {}),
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

  /** The head is what would deploy, so a later commit that edits the machinery is refused. */
  test("a follow-up commit that edits the machinery is refused, and one that edits a definition is not", () => {
    const release = () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA });
    const edited = verifyOf(branch({ followUp: { ".github/atomaton-runtime/tools/mcp/github.ts": "local\n" } }), { release });
    expect(edited.kind).toBe("refused");
    const tuned = verifyOf(branch({ followUp: { ".github/atomaton/agent-definitions/engineer.md": "role: tuned\n" } }), { release });
    expect(tuned.kind).toBe("exempted");
  });

  /**
   * A file of the project's own under `.github/workflows` that is not in the machinery's
   * `atomaton-` namespace is not a difference: `release.yml` is this repository's own and
   * no release ships it.
   */
  test("a workflow of the project's own beside the machinery is not a difference", () => {
    const verdict = verifyOf(branch({ head: { ...machineryOf(UPDATE), ...DATA, ".github/workflows/release.yml": "name: Release\n" } }), {
      release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }),
    });
    expect(verdict.kind).toBe("exempted");
  });
});

describe("an update pull request that carries more or less than the release's machinery is refused", () => {
  const release = () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA });

  test("machinery of an older release, even one that is genuine, is a downgrade", () => {
    const OLD = "v0.41.0";
    const verdict = verifyOf(branch({ version: OLD }), { release: (tag) => releaseOf(tag, { ...machineryOf(tag), ...DATA }) });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("not newer");
  });

  test("a tag that cannot be ordered is refused rather than passed", () => {
    const verdict = verifyOf(branch({ version: "nightly" }), { release });
    expect(verdict.kind).toBe("refused");
  });

  test("an extra file under the runtime root is refused, and named", () => {
    const extra = ".github/atomaton-runtime/scripts/preload.ts";
    const verdict = verifyOf(branch({ head: { ...machineryOf(UPDATE), ...DATA, [extra]: "console.log('hi')\n" } }), { release });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems.some((problem) => problem.includes(extra))).toBe(true);
  });

  test("an extra atomaton workflow is refused", () => {
    const extra = ".github/workflows/atomaton-extra.yml";
    const verdict = verifyOf(branch({ head: { ...machineryOf(UPDATE), ...DATA, [extra]: "name: x\n" } }), { release });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems.some((problem) => problem.includes(extra))).toBe(true);
  });

  test.each(["bunfig.toml", ".github/bunfig.toml", "tsconfig.json", ".env", "package.json"])(
    "%s added where bun reads it from is refused",
    (path) => {
      const verdict = verifyOf(branch({ head: { ...machineryOf(UPDATE), ...DATA, [path]: "preload = [\"./evil.ts\"]\n" } }), { release });
      expect(verdict.kind).toBe("refused");
      if (verdict.kind !== "refused") return;
      expect(verdict.problems.some((problem) => problem.includes(path))).toBe(true);
    },
  );

  test("the base's own package.json, unchanged, is fine; a changed one is refused", () => {
    const origin = repository();
    write(origin, {
      ...machineryOf(BASE),
      ...DATA,
      "package.json": "{\"name\":\"project\"}\n",
      ".github/atomaton-release.json": manifest(BASE, Object.keys(ALL_RELEASE_FILES)),
    });
    commit(origin, "seed");
    const base = checkoutOf(origin);
    const update = {
      ...machineryOf(UPDATE),
      ".github/atomaton-release.json": manifest(UPDATE, Object.keys(ALL_RELEASE_FILES)),
    };
    const root = checkoutOf(origin);
    write(root, update);
    commit(root, "update");
    const input = { root, baseRoot: base, baseVersion: BASE, release };
    expect(verifyOverwrite(input).kind).toBe("exempted");

    write(root, { "package.json": "{\"name\":\"project\",\"scripts\":{\"postinstall\":\"x\"}}\n" });
    commit(root, "tamper");
    const verdict = verifyOverwrite(input);
    expect(verdict.kind).toBe("refused");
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
    expect(reportsFor(verdict)).toEqual({ problems: [...verdict.problems], exempt: [], unfetched: [] });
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
    expect(verdict.problems.some((problem) => problem.includes(missing) && problem.includes("not in the pull request's tree"))).toBe(true);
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
    const verdict = verifyOf(branch({ version: BASE }), {
      release: (tag) => {
        looked = true;
        return releaseOf(tag);
      },
    });
    expect(verdict).toEqual({ kind: "ordinary", version: BASE });
    // Nothing about a release was fetched: the question was answered by the two
    // manifests alone, and an ordinary pull request costs no network call at all.
    expect(looked).toBe(false);
    expect(reportsFor(verdict)).toEqual({ problems: [], exempt: [], unfetched: [] });
  });

  /**
   * A branch cut before the newest release (#1426): its tree is the adoption as it stood
   * when the branch was cut, and the default branch has taken a release since. The branch
   * changed nothing about which release it is, so the deliverable check applies — reading
   * it as an update would refuse it as a downgrade.
   */
  test("is ordinary when it was cut before the newest release, and names the release it came from", () => {
    let looked = false;
    const verdict = verifyOf(branch({ version: BASE }), {
      baseVersion: UPDATE,
      cutFrom: () => ({ version: BASE }),
      release: () => {
        looked = true;
        return releaseOf(UPDATE);
      },
    });
    expect(verdict).toEqual({ kind: "ordinary", version: BASE });
    expect(looked).toBe(false);
    expect(reportsFor(verdict)).toEqual({ problems: [], exempt: [], unfetched: [] });
  });

  /**
   * The one direction the cut-from read may not take: a read that did not happen is not an
   * answer. It falls back to the default branch's comparison, which is the behaviour the
   * check had before the read existed — here a refusal, because a tree claiming a release
   * whose machinery is not that release's is exactly what that comparison refuses.
   */
  test("is not ordinary when the release it was cut from could not be read", () => {
    const verdict = verifyOf(branch(), {
      cutFrom: () => ({ why: "#1420's base commit could not be read: HTTP 403" }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("differs");
  });

  /** A base branch naming a release the tree does not is no help to it either. */
  test("is not ordinary when neither branch names the release the tree does", () => {
    const verdict = verifyOf(branch(), {
      baseVersion: LATER,
      cutFrom: () => ({ version: BASE }),
    });
    expect(verdict.kind).toBe("refused");
    if (verdict.kind !== "refused") return;
    expect(verdict.problems[0]).toContain("not newer");
  });

  /**
   * And the read never takes an update's answer away: a branch whose base is the older
   * release is still an update, judged by the release its tree names.
   */
  test("leaves a genuine update an update", () => {
    const verdict = verifyOf(branch(), {
      cutFrom: () => ({ version: BASE }),
      release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }),
    });
    expect(verdict.kind).toBe("exempted");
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

/** What `actions/checkout` leaves at its default depth: `dir`'s head branch, one commit deep. */
function shallowCheckoutOf(dir: string): string {
  const shallow = temp("update-overwrite-shallow-");
  const head = gitIn(dir, ["rev-parse", "--abbrev-ref", "HEAD"]).trim();
  gitIn(shallow, ["clone", "-q", "--depth=1", "--branch", head, `file://${dir}`, "."]);
  return shallow;
}

function isShallow(dir: string): boolean {
  return gitIn(dir, ["rev-parse", "--is-shallow-repository"]).trim() === "true";
}

/**
 * The validate job checks the tree out one commit deep. Where the two manifests alone do
 * not answer, the history is brought in before anything reads it.
 */
describe("a shallow checkout of the pull request's tree", () => {
  /**
   * One test for both sides: history is fetched only where the answer needs it. The
   * follow-up issue reads the overwrite commit and its parent out of the same clone.
   */
  test("gets its history for an update, and not for a pull request naming the base's release", () => {
    const ordinary = branch({ version: BASE });
    const ordinaryRoot = shallowCheckoutOf(ordinary.root);
    expect(verifyOf({ root: ordinaryRoot, base: ordinary.base })).toEqual({ kind: "ordinary", version: BASE });
    expect(isShallow(ordinaryRoot)).toBe(true);

    const update = branch({ followUp: { "notes.md": "follow the release\n" } });
    const root = shallowCheckoutOf(update.root);
    const verdict = verifyOf({ root, base: update.base }, { release: () => releaseOf(UPDATE, { ...machineryOf(UPDATE), ...DATA }) });

    expect(verdict.kind).toBe("exempted");
    expect(gitIn(root, ["log", "-1", "--format=%s", "--", ".github/atomaton-release.json"]).trim()).toBe(
      "overwrite the delivery tree",
    );
  });

  test("of an ordinary branch behind the newest release is still answered ordinary", () => {
    const at = branchCutBeforeTheNewestRelease();
    const root = shallowCheckoutOf(at.root);

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      [
        "--root", root,
        "--base", at.advanced,
        "--repo", "yuma-seno/atomaton",
        "--number", "1420",
        "--report", join(temp("update-overwrite-report-"), "problems.txt"),
        "--exempt", join(temp("update-overwrite-exempt-"), "exempt.txt"),
      ],
      {
        cwd: at.advanced,
        rules: [
          { match: ["pr", "view"], stdout: JSON.stringify({ baseRefOid: at.cut }) },
          { match: ["compare"], stdout: `${at.cut}\n` },
        ],
      },
    );

    expect(run.stderr).toContain(`ordinary pull request at ${BASE}`);
    expect(run.status).toBe(0);
  });

  test("whose history cannot be fetched is not judged, rather than refused", () => {
    const at = branchCutBeforeTheNewestRelease();
    const root = shallowCheckoutOf(at.root);
    gitIn(root, ["remote", "set-url", "origin", `file://${join(root, "gone")}`]);

    const verdict = verifyOf({ root, base: at.advanced }, { baseVersion: UPDATE, cutFrom: () => ({ version: BASE }) });

    expect(verdict.kind).toBe("unfetched");
    expect(reportsFor(verdict).unfetched.join("\n")).toContain("fetch the pull request's history");
    expect(reportsFor(verdict).problems).toEqual([]);
  });
});

/**
 * A branch cut before the newest release, and the default branch that took the release
 * since.
 *
 * `cut` is the commit the branch was cut from — its base branch as it stood then — and
 * `advanced` is a checkout of the default branch, which has taken the newest release
 * after the cut. The branch's own commit touches no machinery and nothing about which
 * release it is, which is the pull request in the report: the tree names `BASE` while the
 * default branch names `UPDATE`.
 */
function branchCutBeforeTheNewestRelease(): { readonly root: string; readonly advanced: string; readonly cut: string } {
  const origin = repository("update-overwrite-cut-");
  write(origin, {
    ...machineryOf(BASE),
    ...DATA,
    ".github/atomaton-release.json": manifest(BASE, Object.keys(ALL_RELEASE_FILES)),
  });
  commit(origin, "seed");
  const cut = gitIn(origin, ["rev-parse", "HEAD"]).trim();

  // The release lands on the default branch while the pull request is open.
  write(origin, {
    ...machineryOf(UPDATE),
    ...DATA,
    ".github/atomaton-release.json": manifest(UPDATE, Object.keys(ALL_RELEASE_FILES)),
  });
  commit(origin, "the newest release lands");

  const advanced = checkoutOf(origin);
  const root = checkoutOf(origin);
  gitIn(root, ["checkout", "-q", "-b", "atomaton/issue-1420", cut]);
  write(root, { "work.md": "the pull request's own change\n" });
  commit(root, "do the work");
  return { root, advanced, cut };
}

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

  test("writes a download that did not finish apart from a refusal", () => {
    const at = branch();
    const out = temp("update-overwrite-unfetched-");
    const [report, exempt, unfetched] = ["problems.txt", "exempt.txt", "unfetched.txt"].map((name) => join(out, name));

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      ["--root", at.root, "--base", at.base, "--report", report!, "--exempt", exempt!, "--unfetched", unfetched!],
      { cwd: at.base, rules: [{ match: ["release", "download"], code: 1, stderr: "read tcp: broken pipe" }] },
    );

    expect(run.status).toBe(1);
    expect(readFileSync(unfetched!, "utf8")).toContain("broken pipe");
    expect(readFileSync(report!, "utf8")).toBe("");
    expect(readFileSync(exempt!, "utf8")).toBe("");
  });

  /**
   * The state the report behind this check was measured on: a tree naming the release it
   * was cut from, a default branch that has taken a newer one since the cut, and no
   * update anywhere. Judged against the default branch alone this is an update
   * that lied; it is a branch that changed nothing.
   */
  test("an ordinary branch cut before the newest release is answered ordinary, from the pull request's own base", () => {
    const at = branchCutBeforeTheNewestRelease();
    const report = join(temp("update-overwrite-report-"), "problems.txt");
    const exempt = join(temp("update-overwrite-exempt-"), "exempt.txt");
    const head = gitIn(at.root, ["rev-parse", "HEAD"]).trim();

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      [
        "--root", at.root,
        "--base", at.advanced,
        "--repo", "yuma-seno/atomaton",
        "--number", "1420",
        "--report", report,
        "--exempt", exempt,
      ],
      {
        cwd: at.advanced,
        rules: [
          { match: ["pr", "view"], stdout: JSON.stringify({ baseRefOid: at.cut }) },
          { match: ["compare"], stdout: `${at.cut}\n` },
        ],
      },
    );

    expect(run.status).toBe(0);
    expect(readFileSync(report, "utf8")).toBe("");
    expect(readFileSync(exempt, "utf8")).toBe("");
    expect(run.stderr).toContain(`ordinary pull request at ${BASE}`);

    // Both reads name the commits the question is about rather than a branch name that
    // could have moved between them.
    expect(run.ghCalls.find((call) => call.includes("view"))?.join(" ")).toContain("--json baseRefOid");
    expect(
      run.ghCalls.some((call) => call.includes(`repos/yuma-seno/atomaton/compare/${at.cut}...${head}`)),
      "the merge base is asked of the base commit and this tree's head",
    ).toBe(true);
  });

  /**
   * The cut-from read may only ever ADD the ordinary answer, so a read that did not happen
   * falls back to the default branch's comparison — which, on this tree, is the refusal the
   * whole check exists to give. The reason goes to the log, because a fallback nobody can
   * read is a check nobody can tell was not made.
   */
  test("a base branch that cannot be read is logged, and the default branch's comparison decides", () => {
    const at = branchCutBeforeTheNewestRelease();
    const report = join(temp("update-overwrite-report-"), "problems.txt");
    const exempt = join(temp("update-overwrite-exempt-"), "exempt.txt");

    const run = runWithFakeGh(
      join(import.meta.dir, "verify-update-overwrite.ts"),
      [
        "--root", at.root,
        "--base", at.advanced,
        "--repo", "yuma-seno/atomaton",
        "--number", "1420",
        "--report", report,
        "--exempt", exempt,
      ],
      {
        cwd: at.advanced,
        rules: [{ match: ["pr", "view"], code: 1, stderr: "HTTP 403: Resource not accessible by integration" }],
      },
    );

    expect(run.status).toBe(1);
    expect(run.stderr).toContain("the release the branch was cut from was not read");
    expect(run.stderr).toContain("HTTP 403");
    expect(readFileSync(report, "utf8")).toContain("not newer");
  });
});
