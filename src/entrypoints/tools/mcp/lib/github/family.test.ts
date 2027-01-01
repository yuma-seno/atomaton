import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { DashboardDataIssue } from "../../../../../domain/record/issue-tree-dashboard-data.ts";
import { hermeticEnv, repositoryAt, serveAsRepository } from "../../../../machinery/testing/harness.ts";
import { getIssueFamily } from "./family.ts";

const AS_OF = "2026-12-22T15:36:00.000Z";

function issue(number: number, parent: number | null, more: Partial<DashboardDataIssue> = {}): DashboardDataIssue {
  return {
    number, parent, title: `Issue ${number}`, url: "", state: "open", subtreeState: "open", labels: [], commenters: [], lastHumanComment: null, children: [],
    progress: { done: 0, total: 0 }, updatedAt: AS_OF, prs: [], ...more,
  };
}

const pr = { number: 20, title: "", url: "", state: "OPEN" as const, draft: true, checks: "FAILURE" as const, updatedAt: AS_OF, turnState: "open" as const, labels: [], commenters: [], lastHumanComment: null, issues: [] };
const tree = [
  issue(1, null, {
    state: "running",
    progress: { done: 1, total: 2 },
    children: [
      issue(2, 1, { children: [issue(4, 2)], prs: [{ ...pr, turnState: "needs" }] }),
      issue(3, 1, { state: "done", prs: [{ ...pr, number: 30, state: "MERGED", draft: false, checks: "SUCCESS" }] }),
    ],
  }),
  issue(6, 5),
];

describe("get_issue_family", () => {
  const saved = {
    cwd: process.cwd(),
    NUMBER: process.env.NUMBER,
    TYPE: process.env.TYPE,
    GITHUB_SERVER_URL: process.env.GITHUB_SERVER_URL,
    GITHUB_REPOSITORY: process.env.GITHUB_REPOSITORY,
  };
  let root: string;

  const git = (cwd: string, ...args: string[]) => {
    const proc = Bun.spawnSync({ cmd: ["git", "-c", "user.name=t", "-c", "user.email=t@t", ...args], cwd, env: hermeticEnv() });
    if (proc.exitCode !== 0) throw new Error(proc.stderr.toString());
  };

  /** Commit `data.json` to the stub origin's dashboard branch. */
  const publish = (content: string) => {
    const origin = join(root, "origin");
    writeFileSync(join(origin, "data.json"), content);
    git(origin, "add", "data.json");
    git(origin, "commit", "-m", "data");
  };
  const publishTree = () => publish(JSON.stringify({ schemaVersion: 2, repo: "o/r", generatedAt: AS_OF, issues: tree }));

  const run = (number: number, type = "issue") => {
    process.env.NUMBER = String(number);
    process.env.TYPE = type;
    return getIssueFamily();
  };

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "family-"));
    git(root, "init", "-b", "atomaton-dashboard", "origin");
    git(root, "init", "-b", "main", "work");
    git(join(root, "work"), "remote", "add", "origin", `file://${join(root, "origin")}`);
    serveAsRepository(root, join(root, "origin"));
    Object.assign(process.env, repositoryAt(root));
    process.chdir(join(root, "work"));
  });

  afterEach(() => {
    process.chdir(saved.cwd);
    for (const name of ["NUMBER", "TYPE", "GITHUB_SERVER_URL", "GITHUB_REPOSITORY"] as const) {
      if (saved[name] === undefined) delete process.env[name];
      else process.env[name] = saved[name];
    }
    rmSync(root, { recursive: true, force: true });
  });

  test("returns the parent, siblings, self and children with their pull requests", () => {
    publishTree();
    const out = run(2);
    expect(out).toContain(AS_OF);
    expect(out).toContain("parent #1 [running] children 1/2 — Issue 1");
    expect(out).toContain("sibling #3 [done]");
    expect(out).toContain("PR #30 MERGED CI SUCCESS turn open");
    expect(out).toContain("self #2 [open]");
    expect(out).toContain("PR #20 OPEN draft CI FAILURE turn needs");
    expect(out).toContain("child #4 [open]");
  });

  test("a pull request run starts from the issue holding that pull request", () => {
    publishTree();
    expect(run(20, "pr")).toContain("self #2 ");
  });

  test("what the data lacks is said to be missing from it", () => {
    publishTree();
    expect(run(99)).toContain(`Issue #99 is not in the dashboard data (data last written ${AS_OF}, not everything has been read yet (an item's age is unknown))`);
    expect(run(99, "pr")).toContain("The issue for PR #99 is not in the dashboard data");
    expect(run(6)).toContain("parent #5: not in the data");
    expect(run(6)).toContain("does not mean it does not exist");
  });

  test("shows when everything was last read beside when the data was written", () => {
    publishTree();
    expect(run(2)).toContain(`data last written ${AS_OF}, not everything has been read yet`);
    const full = "2026-12-22T14:40:00.000Z";
    publish(JSON.stringify({ schemaVersion: 2, repo: "o/r", generatedAt: AS_OF, fullReadAt: full, issues: tree }));
    expect(run(2)).toContain(`data last written ${AS_OF}, everything last read ${full}`);
  });

  test("reads the newest commit on the branch, on every call", () => {
    publishTree();
    run(2);
    publish(JSON.stringify({ schemaVersion: 2, repo: "o/r", generatedAt: "2026-12-23T00:00:00.000Z", issues: tree }));
    expect(run(2)).toContain("2026-12-23T00:00:00.000Z");
  });

  test("says why when the data cannot be had", () => {
    expect(run(2)).toContain("Could not fetch data.json on the atomaton-dashboard branch");
    publish("not json");
    expect(run(2)).toContain("Could not parse");
    publish(JSON.stringify({ schemaVersion: 99, generatedAt: AS_OF }));
    expect(run(2)).toContain("schemaVersion 99");
  });
});
