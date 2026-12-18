/**
 * synth-determinism.test.ts — the same source builds the same bytes, twice.
 *
 * ## What it pins, and what it is defending against
 *
 * `bun run synth` is the release: `dist/` is what `publish-release.sh` zips and what
 * the update machinery writes onto an adopter's `.github/`. A build that reads the
 * clock, a random name or the machine it happens to be on produces an artifact that
 * differs on every run, so "the bytes in the asset are the bytes this checkout built"
 * stops being a claim anybody can check — the comparison fails on every release and
 * the check is turned off. That is how a check gets muted rather than fixed, and the
 * cheapest insurance against it is this: build twice, compare.
 *
 * ## What two builds in one place can and cannot see
 *
 * Twice, in the SAME throwaway tree, is what is measured: it catches a build that
 * writes the time, a counter, a temporary name or anything else that is not a function
 * of `src/`. It cannot catch a build that varies with the ENVIRONMENT — bun's version,
 * the OS, a cache — because both runs share one. That difference is #1328's open
 * question, not this file's claim.
 *
 * ## Why the build runs in a copy
 *
 * `bun test` runs files in parallel and a dozen of them read `dist/`. Rebuilding the
 * real one under them hands an occasional `ENOENT` to a file running beside this one,
 * which is the flaky failure `test-builds-first.test.ts` records; the copy holds this
 * tree's `package.json`, `wac.config.ts`, `src/` and `assets/logo.svg` (the one asset a
 * build imports), so the command measured is this
 * tree's command and only the tree it writes into is a throwaway one.
 */
import { describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/** Every file under `root`, `root`-relative and POSIX, path → bytes. */
function tree(root: string): Map<string, Uint8Array> {
  const files = new Map<string, Uint8Array>();
  const collect = (dir: string, prefix: string): void => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const at = join(dir, entry.name);
      const name = prefix === "" ? entry.name : `${prefix}/${entry.name}`;
      if (entry.isDirectory()) collect(at, name);
      else files.set(name, readFileSync(at));
    }
  };
  collect(root, "");
  return files;
}

/**
 * The paths the two trees disagree about — a file only one of them has, or one whose
 * bytes differ. Empty means the two builds are the same artifact.
 *
 * A function with its own test below, because it is the only thing standing between
 * "this suite passes" and "this suite would notice": a comparison that returned `[]`
 * whatever it was given would leave the determinism test green forever.
 */
function differences(first: Map<string, Uint8Array>, second: Map<string, Uint8Array>): string[] {
  const out: string[] = [];
  for (const [path, bytes] of first) {
    const other = second.get(path);
    if (other === undefined) out.push(`${path} is in the first build and not in the second`);
    else if (Buffer.compare(bytes, other) !== 0) out.push(`${path} is not the same bytes in both builds`);
  }
  for (const path of second.keys()) {
    if (!first.has(path)) out.push(`${path} is in the second build and not in the first`);
  }
  return out.sort();
}

/** This tree's build inputs in a directory of their own; `node_modules` is a symlink. */
function throwawayTree(): string {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-determinism-"));
  cpSync("package.json", join(dir, "package.json"));
  cpSync("wac.config.ts", join(dir, "wac.config.ts"));
  cpSync("src", join(dir, "src"), { recursive: true });
  mkdirSync(join(dir, "assets"));
  cpSync("assets/logo.svg", join(dir, "assets", "logo.svg"));
  // "junction" for the reason `test-builds-first.test.ts` records: a directory symlink
  // needs one on Windows, where this repository is also developed.
  symlinkSync(join(process.cwd(), "node_modules"), join(dir, "node_modules"), "junction");
  return dir;
}

/** `bun run synth` in `dir` — the command the release runs, from `package.json`. */
function synth(dir: string): void {
  const run = spawnSync("bun", ["run", "synth"], { encoding: "utf8", cwd: dir, env: hermeticEnv(), timeout: 300_000 });
  expect(run.status, `\`bun run synth\` failed in the throwaway tree:\n${run.stdout}\n${run.stderr}`).toBe(0);
}

/** Writes `files` under `root`, fixture-relative. */
function place(root: string, files: Record<string, string>): void {
  for (const [path, content] of Object.entries(files)) {
    const at = join(root, path);
    mkdirSync(dirname(at), { recursive: true });
    writeFileSync(at, content);
  }
}

describe("two builds of this tree", () => {
  test("write the same bytes, so a release is a function of the source", () => {
    const dir = throwawayTree();
    try {
      synth(dir);
      const first = tree(join(dir, "dist"));
      expect(first.size, "the build wrote nothing").toBeGreaterThan(0);

      synth(dir);
      const second = tree(join(dir, "dist"));

      // Named rather than counted: whichever file started carrying the clock has to be
      // the thing a reader sees, because the fix is in that file, not in this one.
      expect(differences(first, second)).toEqual([]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 600_000);

  /**
   * The comparison itself, against a build that is not a function of its source. The
   * fixture is what nothing in this tree does today — write the time, write a file one
   * run and not the other — and all three findings are here because a path that
   * disappeared is as much a difference as one that changed.
   */
  test("are told apart when the build varies between runs", () => {
    const dir = mkdtempSync(join(tmpdir(), "atomaton-determinism-fixture-"));
    try {
      const first = join(dir, "first");
      const second = join(dir, "second");
      place(first, {
        "workflows/atomaton-deploy.yml": "name: atomaton-deploy\n",
        "atomaton-runtime/now.txt": "2026-12-13T00:00:00Z\n",
        "atomaton-runtime/gone.txt": "only the first build wrote this\n",
      });
      place(second, {
        "workflows/atomaton-deploy.yml": "name: atomaton-deploy\n",
        "atomaton-runtime/now.txt": "2026-12-13T00:00:01Z\n",
        "atomaton-runtime/extra.json": "{}\n",
      });

      expect(differences(tree(first), tree(second))).toEqual([
        "atomaton-runtime/extra.json is in the second build and not in the first",
        "atomaton-runtime/gone.txt is in the first build and not in the second",
        "atomaton-runtime/now.txt is not the same bytes in both builds",
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
