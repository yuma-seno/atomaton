import { afterEach, describe, expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { AUTO_MERGE_TAG } from "../../src/adapters/github/tags.ts";
import { AUTO_MERGE_KINDS, PROVENANCE_CONTEXT } from "../../src/domain/delivery/auto-merge.ts";
import { hermeticEnv } from "../../src/entrypoints/machinery/testing/harness.ts";

/**
 * release.test.ts — `release.yml` bumps the version, opens the pull request and ends.
 *
 * The workflow is hand-written, so nothing generates these facts and they are held
 * here. The one that matters most: the merge gate does not look at a pull request's
 * files, and the `atomaton/auto-merge` status is what lets this one merge without a
 * person. The workflow may therefore write that status only after it has seen that
 * `package.json` is all the pull request changes — so the step is run, not read.
 */
interface Step {
  name?: string;
  id?: string;
  uses?: string;
  if?: string;
  run?: string;
  env?: Record<string, string>;
  "continue-on-error"?: boolean;
}
interface Job {
  needs?: string;
  permissions?: Record<string, string>;
  steps: Step[];
}
interface Workflow {
  name: string;
  on: { workflow_dispatch: { inputs: Record<string, { type: string; options?: string[]; default?: unknown }> } };
  permissions: Record<string, string>;
  jobs: Record<string, Job>;
}

const text = readFileSync(".github/workflows/release.yml", "utf8");
const workflow = Bun.YAML.parse(text) as Workflow;
const steps = workflow.jobs.release?.steps ?? [];
const scripts = Object.values(workflow.jobs)
  .flatMap((job) => job.steps)
  .map((step) => step.run ?? "")
  .join("\n");
const openStep = steps.find((step) => step.id === "open");

describe("Release", () => {
  test("a person dispatches it, choosing the bump and whether to mark it for adoption", () => {
    expect(workflow.name).toBe("Release");
    expect(Object.keys(workflow.on)).toEqual(["workflow_dispatch"]);
    const inputs = workflow.on.workflow_dispatch.inputs;
    expect(Object.keys(inputs)).toEqual(["bump", "adopt"]);
    expect(inputs.bump?.options).toEqual(["patch", "minor", "major"]);
    expect(inputs.adopt).toMatchObject({ type: "boolean", default: false });
    expect(workflow.jobs["refuse-bot"]?.steps[0]?.run).toContain("[bot]");
  });

  test("one job follows the bot refusal, with these permissions and no secret", () => {
    expect(Object.keys(workflow.jobs)).toEqual(["refuse-bot", "release"]);
    expect(workflow.jobs.release?.needs).toBe("refuse-bot");
    expect(workflow.permissions).toEqual({ contents: "read" });
    expect(workflow.jobs.release?.permissions).toEqual({
      contents: "write",
      "pull-requests": "write",
      actions: "write",
      statuses: "write",
    });
    expect(text).not.toContain("secrets.");
  });

  test("it ends without waiting for anything, and merges nothing", () => {
    for (const waiting of [/\bsleep\b/, /gh run watch/, /gh pr checks/, /\b(while|until)\b.*\bdo\b/, /gh pr merge/, /--auto\b/]) {
      expect(scripts).not.toMatch(waiting);
    }
  });

  test("no step goes on past a failed one", () => {
    for (const step of steps) {
      expect(step.if, step.name ?? step.uses).toBeUndefined();
      expect(step["continue-on-error"], step.name ?? step.uses).toBeUndefined();
    }
  });

  test("the pull request's check is started by the installed validation dispatch", () => {
    const last = steps.at(-1)?.run ?? "";
    expect(last).toContain("bun .github/atomaton-runtime/scripts/dispatch-pr-validation.ts");
    expect(existsSync(".github/atomaton-runtime/scripts/dispatch-pr-validation.ts")).toBe(true);
  });
});

const temps: string[] = [];
afterEach(() => {
  for (const dir of temps.splice(0)) rmSync(dir, { recursive: true, force: true });
});

/** Run the step that opens the pull request, in a repository of its own, with `gh` stubbed. */
function open(options: { adopt?: boolean; alsoChanges?: string; commitsItself?: boolean } = {}) {
  const root = mkdtempSync(join(tmpdir(), "atomaton-release-"));
  temps.push(root);
  const work = join(root, "work");
  const log = join(root, "gh.log");
  const git = (cwd: string, ...args: string[]) => {
    const done = spawnSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() });
    if (done.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${done.stderr}`);
    return done.stdout.trim();
  };
  const write = (path: string, content: string) => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  };

  git(root, "init", "-q", "--bare", "origin.git");
  git(root, "init", "-q", "-b", "main", "work");
  write(join(work, "package.json"), '{\n  "version": "1.2.3"\n}\n');
  const bump = readFileSync(resolve(".github/atomaton/scripts/bump-version.sh"), "utf8");
  const extra = options.alsoChanges ? `echo extra > ${options.alsoChanges}\n` : "";
  const commit = options.commitsItself
    ? `git add ${options.alsoChanges} && git -c user.name=x -c user.email=x@example.com commit -qm extra\n`
    : "";
  write(join(work, ".github/atomaton/scripts/bump-version.sh"), `${bump}\n${extra}${commit}`);
  git(work, "add", "-A");
  git(work, "-c", "user.name=x", "-c", "user.email=x@example.com", "commit", "-qm", "fixture");
  git(work, "remote", "add", "origin", join(root, "origin.git"));

  write(join(root, "bin/gh"), `#!/usr/bin/env bash
printf '%s\\n' "$*" >> ${JSON.stringify(log)}
if [ "$1 $2" = "pr create" ]; then
  cp "\${@: -1}" ${JSON.stringify(join(root, "body.md"))}
  echo https://github.com/o/r/pull/7
fi
`);
  chmodSync(join(root, "bin/gh"), 0o755);

  const run = spawnSync("bash", ["-e", "-c", openStep?.run ?? "exit 99"], {
    cwd: work,
    encoding: "utf8",
    env: {
      ...hermeticEnv(),
      PATH: `${join(root, "bin")}:${process.env.PATH ?? ""}`,
      BUMP: "patch",
      ADOPT: String(options.adopt ?? false),
      ACTOR: "someone",
      GITHUB_REPOSITORY: "o/r",
      GITHUB_OUTPUT: join(root, "output"),
      RUNNER_TEMP: root,
    },
  });
  const ghCalls = existsSync(log) ? readFileSync(log, "utf8").split("\n").filter(Boolean) : [];
  const pushed = git(join(root, "origin.git"), "for-each-ref", "--format=%(refname:short)", "refs/heads");
  return { root, work, run, ghCalls, pushed, git };
}

describe("opening the release pull request", () => {
  test("a bump of package.json alone is pushed, opened with the marker, then vouched for", () => {
    const r = open();
    expect(r.run.status, r.run.stderr).toBe(0);
    expect(r.pushed).toBe("release/v1.2.4");
    expect(r.ghCalls.map((call) => call.split(" ").slice(0, 2).join(" "))).toEqual(["pr create", "api -X"]);
    const sha = r.git(r.work, "rev-parse", "HEAD");
    expect(r.ghCalls[1]).toContain(`repos/o/r/statuses/${sha} `);
    expect(r.ghCalls[1]).toContain("state=success");
    expect(r.ghCalls[1]).toContain(`context=${PROVENANCE_CONTEXT} `);
    const kind = AUTO_MERGE_TAG.readProse(readFileSync(join(r.root, "body.md"), "utf8"));
    expect(kind).toBe("release");
    expect(AUTO_MERGE_KINDS[kind ?? ""], "merged with the workflow's own token").toBe("workflow");
    expect(readFileSync(join(r.root, "output"), "utf8")).toBe("pr=7\nbranch=release/v1.2.4\n");
    expect(r.git(r.work, "log", "-1", "--format=%(trailers:key=Atomaton-Adopt,valueonly)")).toBe("");
  });

  test("`adopt` puts the trailer on the commit that declares the version", () => {
    const r = open({ adopt: true });
    expect(r.run.status, r.run.stderr).toBe(0);
    expect(r.git(r.work, "log", "-1", "--format=%(trailers:key=Atomaton-Adopt,valueonly)")).toBe("true");
  });

  for (const [name, options] of [
    ["another file in the work tree", { alsoChanges: "other.txt" }],
    ["another file the bump script committed itself", { alsoChanges: "other.txt", commitsItself: true }],
  ] as const) {
    test(`${name}: nothing is pushed, opened or vouched for`, () => {
      const r = open(options);
      expect(r.run.status).not.toBe(0);
      expect(`${r.run.stdout}${r.run.stderr}`).toContain("other.txt");
      expect(r.pushed).toBe("");
      expect(r.ghCalls).toEqual([]);
    });
  }
});
