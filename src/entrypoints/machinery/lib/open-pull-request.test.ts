/**
 * open-pull-request.test.ts — the read the notice makes before it dispatches, and the
 * one the update makes before it edits.
 *
 * Two things decide whether an hourly cron starts an update once per release or once
 * per hour: the answer, and the identity the question is asked as. The answer is
 * pinned through the update's own fixtures (`update-atomaton.test.ts`); this pins the
 * identity, because a `gh pr list` that is refused comes back as "no pull request is
 * open" -- the answer that dispatches -- and argv look identical either way.
 *
 * The third is whose pull request the answer is. `--head` matches a branch NAME, and a
 * fork holds names of its own: `atomaton/update-<tag>` in somebody's fork is the same
 * string as this repository's branch, and a read that answered with it would have the
 * update rewrite and merge a stranger's pull request.
 *
 * The seam is the fake `gh`'s own environment, one function deep (`ghReadAs` builds the
 * child's env). Nothing above it can see which token a read carried, or what GitHub
 * answered.
 */
import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openPrForHead } from "./open-pull-request.ts";

const LIB = join(import.meta.dir, "open-pull-request.ts");
const TOKEN_MODULE = join(import.meta.dir, "../../../adapters/github/update-token.ts");

/** What `gh pr list` answers for a pull request whose head branch is this repository's. */
const OURS = [{ number: 4, isCrossRepository: false }];

interface Ran {
  number: number;
  token: string;
  argv: string[];
  stderr: string;
}

/**
 * Ask the real module, with a fake `gh` that records what it was given.
 *
 * `answer` is the JSON `gh pr list --json number,isCrossRepository` prints, so a test
 * says whose branch each pull request's head is. `refuse` makes the fake exit non-zero
 * with a permission message, which is what a private repository answers a job without
 * `pull-requests`. The token is minted the way a caller has to: through the boundary,
 * inside the child, from the secret.
 */
function search(token: string, options: { answer?: unknown[]; refuse?: boolean } = {}): Ran {
  const dir = mkdtempSync(join(tmpdir(), "open-pr-"));
  const impl = join(dir, "fake-gh.ts");
  const seen = join(dir, "seen.json");
  writeFileSync(
    impl,
    'import { writeFileSync } from "node:fs";\n' +
      `writeFileSync(${JSON.stringify(seen)}, JSON.stringify({ token: process.env.GH_TOKEN ?? "", argv: process.argv.slice(2) }));\n` +
      (options.refuse
        ? 'console.error("HTTP 403: Resource not accessible by integration");\nprocess.exit(1);\n'
        : `process.stdout.write(${JSON.stringify(JSON.stringify(options.answer ?? OURS))});\n`),
  );
  try {
    const script = `
      const { openPrForHead } = await import(${JSON.stringify(LIB)});
      const { updateTokenFromEnv } = await import(${JSON.stringify(TOKEN_MODULE)});
      const token = updateTokenFromEnv({ ATOMATON_UPDATE_TOKEN: ${JSON.stringify(token)} });
      if (token === null) throw new Error("the fixture secret is empty");
      process.stdout.write(JSON.stringify({ number: openPrForHead("o/r", "atomaton/update-v0.2.0", token) }));
    `;
    const proc = Bun.spawnSync({
      cmd: [process.execPath, "-e", script],
      stdout: "pipe",
      stderr: "pipe",
      env: { ...process.env, ATOMATON_FAKE_GH: impl, GH_TOKEN: "the-ambient-token" },
    });
    if (proc.exitCode !== 0) throw new Error(proc.stderr.toString() || proc.stdout.toString());
    const { number } = JSON.parse(proc.stdout.toString()) as { number: number };
    const ran = JSON.parse(readFileSync(seen, "utf8")) as { token: string; argv: string[] };
    return { number, stderr: proc.stderr.toString(), ...ran };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("openPrForHead", () => {
  /**
   * The notice's case. Its workflow declares `contents: read` and `issues: write`
   * and nothing else, so the ambient token cannot make this call on a private
   * repository -- and this module answers a refused read with `0`, which the notice
   * reads as "dispatch".
   */
  test("the read is made as the update token, not the ambient identity", () => {
    const r = search("the-pat");
    expect(r.number).toBe(4);
    expect(r.token).toBe("the-pat");
    expect(r.argv.slice(0, 2)).toEqual(["pr", "list"]);
    // The field the answer is filtered on has to be in the projection: without it every
    // pull request reads as somebody else's, and the caller opens a duplicate.
    expect(r.argv[r.argv.indexOf("--json") + 1]).toContain("isCrossRepository");
  });

  /**
   * The update's case, and the one this read exists to get right. A fork can hold
   * `atomaton/update-<tag>` too, so the same branch name appears in this repository's
   * list while the pull request belongs to somebody else -- and `0` is what keeps the
   * update from rewriting its title and body and merging it.
   */
  test("a fork's pull request on the same branch name is not this repository's", () => {
    const r = search("the-pat", { answer: [{ number: 12, isCrossRepository: true }] });
    expect(r.number).toBe(0);
    // And it says which pull request it passed over, so a run that opens its own
    // over that branch can be read afterwards for the reason.
    expect(r.stderr).toContain("WARN");
    expect(r.stderr).toContain("#12");
    expect(r.stderr).toContain("not in o/r");
  });

  /** Ordered lists put somebody else's first: the fork's is not the answer they shadow. */
  test("this repository's own pull request is answered beside a fork's", () => {
    const r = search("the-pat", {
      answer: [
        { number: 12, isCrossRepository: true },
        { number: 9, isCrossRepository: false },
      ],
    });
    expect(r.number).toBe(9);
  });

  /**
   * A read that failed is not an answer of "none", and the callers act on `0` by
   * opening or dispatching. The reason it was given goes to the log, where the run
   * that acted on it can be read afterwards.
   */
  test("a refused read is 0 and says why, rather than looking like a clean answer", () => {
    const r = search("the-pat", { refuse: true });
    expect(r.number).toBe(0);
    expect(r.stderr).toContain("WARN");
    expect(r.stderr).toContain("403");
  });

  /**
   * The fallback this used to have — `token = ""`, read as the ambient identity — was
   * the way a caller that forgot the argument got "no pull request is open" instead of
   * an error. The parameter is the update lane's own type now, so it is a compile
   * error, and this is the assertion that keeps it one: if `string` ever satisfies the
   * parameter again, `@ts-expect-error` has nothing to expect and `bun run typecheck`
   * fails on this line.
   */
  test("a plain string is not a token this read may be made with", () => {
    const ask = () =>
      // @ts-expect-error — `GITHUB_TOKEN` is a `string`; the update lane's credential is not one.
      openPrForHead("o/r", "atomaton/update-v0.2.0", "the-ambient-token");
    expect(typeof ask).toBe("function");
  });
});
