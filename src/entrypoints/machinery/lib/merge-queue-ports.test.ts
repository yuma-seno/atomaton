import { describe, expect, test } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FAKE_GH_IMPL } from "../testing/fake-gh-env.ts";
import { hermeticEnv, importable, makeConfigDir, removeTemp } from "../testing/harness.ts";
import { reads, VIEW } from "../testing/marked-pull.ts";
import { rootPullReads } from "../testing/fake-gh-env.ts";

/** Runs `body` against `githubQueuePorts("o/r")` as `ports`, and reports what it returned and what `gh` was asked. */
function withPorts(body: string, rules: unknown[], env: Record<string, string> = {}): { result: unknown; calls: string[] } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-queue-ports-"));
  const configDir = makeConfigDir({});
  const log = join(dir, "gh.log");
  const script = join(dir, "run.ts");
  writeFileSync(
    script,
    `import { githubQueuePorts } from ${JSON.stringify(importable(join(import.meta.dir, "merge-queue-ports.ts")))};
const ports = githubQueuePorts("o/r");
console.log(JSON.stringify({ result: (() => { ${body} })() ?? null }));`,
  );
  try {
    const proc = Bun.spawnSync({
      cmd: [process.execPath, script],
      stdout: "pipe",
      stderr: "pipe",
      env: {
        ...hermeticEnv(),
        ...env,
        ATOMATON_MACHINERY_ROOT: configDir,
        ATOMATON_FAKE_GH: FAKE_GH_IMPL,
        FAKE_GH_LOG: log,
        FAKE_GH_RESPONSES: JSON.stringify(rules),
      },
    });
    expect(proc.exitCode, proc.stderr.toString()).toBe(0);
    const calls = existsSync(log) ? readFileSync(log, "utf8").split("\n").filter(Boolean) : [];
    return {
      result: (JSON.parse(proc.stdout.toString().trim().split("\n").at(-1)!) as { result: unknown }).result,
      calls: calls.map((line) => (JSON.parse(line) as string[]).join(" ")),
    };
  } finally {
    removeTemp(dir);
    removeTemp(configDir);
  }
}

const pull = (over: object = {}): string =>
  JSON.stringify({
    number: 7,
    state: "open",
    head: "abc123",
    branch: "release/v1",
    base: "main",
    body: VIEW.body,
    authoredByBot: true,
    intoDefaultBranch: true,
    ...over,
  });

describe("which pull requests the queue may merge as the machinery", () => {
  const status = (login: string) =>
    JSON.stringify([{ context: "atomaton/auto-merge", state: "success", creator: { login } }]);
  const vouched = (statuses: string, over: object = {}): unknown =>
    withPorts(`return ports.vouched(${pull(over)});`, [{ match: ["commits/abc123/statuses"], stdout: statuses }]).result;

  test("only a marked one a bot opened, whose head the job's own status vouches for", () => {
    const genuine = status("github-actions[bot]");
    expect([
      vouched(genuine),
      vouched("[]"),
      vouched(status("alice")),
      vouched(genuine, { authoredByBot: false }),
      vouched(genuine, { body: "" }),
    ]).toEqual(["release", null, null, null, null]);
  });

  test("an approved update is merged though it changes workflows, and only with the update's token", () => {
    const view = { ...VIEW, body: "<!-- atomaton:auto-merge=update -->\n" };
    const attempt = (env: Record<string, string>) => {
      const { result, calls } = withPorts(
        `return ports.merge(7, "abc123").kind;`,
        [
          { match: ["pr", "view", "7", "isDraft,author"], stdout: JSON.stringify(view) },
          { match: ["pr", "view", "7", "body"], stdout: JSON.stringify({ body: view.body }) },
          ...reads([".github/workflows/x.yml", "src/a.ts"]),
          { match: ["api", "issues/7/comments"], stdout: "[]" },
          ...rootPullReads(7),
          { match: ["pr", "merge"], stdout: "" },
        ],
        env,
      );
      return { merged: result === "merged", asked: calls.some((c) => c.includes("pr merge 7")) };
    };
    expect([attempt({ ATOMATON_UPDATE_TOKEN: "tok" }), attempt({})]).toEqual([
      { merged: true, asked: true },
      { merged: false, asked: false },
    ]);
  });
});

test("the open pull requests say who opened each and whether it aims at the default branch", () => {
  const wire = (number: number, type: string, base: string) => ({
    number,
    state: "open",
    body: null,
    head: { sha: "abc123", ref: "x" },
    base: { ref: base, repo: { default_branch: "main" } },
    user: { type },
  });
  const { result } = withPorts(
    `return ports.openPulls("main").map((p) => [p.authoredByBot, p.intoDefaultBranch]);`,
    [{ match: ["pulls?state=open"], stdout: JSON.stringify([wire(1, "Bot", "main"), wire(2, "User", "parent")]) }],
  );
  expect(result).toEqual([
    [true, true],
    [false, false],
  ]);
});

describe("carrying the provenance status", () => {
  /** The reads `carryProvenance` decides on, and the status it writes. */
  const carry = (kind: string, own: string[], broughtIn: string[]) => {
    const files = (paths: string[]) => JSON.stringify({ count: paths.length, paths });
    const { result, calls } = withPorts(
      `return ports.carryProvenance(${pull({ head: "aaa" })}, ${JSON.stringify(kind)}, "bbb");`,
      [
        { match: ["compare/main...bbb"], stdout: files(own) },
        { match: ["compare/aaa...bbb"], stdout: files(broughtIn) },
        { match: ["statuses/bbb"], stdout: "{}" },
      ],
    );
    return { why: result, status: calls.find((c) => c.includes("repos/o/r/statuses/bbb")) };
  };

  test("a head that still meets the job's conditions gets the successful status", () => {
    const { why, status } = carry("release", ["package.json"], []);
    expect(why).toBeNull();
    expect(status).toContain("state=success");
    expect(status).toContain("context=atomaton/auto-merge");
  });

  test("an update the base has changed a path of gets none", () => {
    const { why, status } = carry("update", ["a.ts"], ["a.ts"]);
    expect(why).toContain("`a.ts`");
    expect(status).toBeUndefined();
  });
});

describe("the queue's own answer about a freeze", () => {
  test("a pull request with a freeze mark on it reads as frozen", () => {
    const freeze = { id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } };
    const { result } = withPorts(`return ports.frozen(7);`, [
      { match: ["api", "issues/7/comments"], stdout: JSON.stringify([freeze]) },
      ...rootPullReads(7),
    ]);
    expect(result).toBe(true);
  });
});
