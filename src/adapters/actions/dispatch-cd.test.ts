/**
 * dispatch-cd.test.ts — the merge dispatch, and the one shape it hands the shipped
 * deployment.
 *
 * The assertion this file exists for is the ABSENCE of `--ref` on the shipped path: a
 * dispatch at a ref runs that ref's copy of the workflow and of every script it calls,
 * so a merge would be deployed by whatever the merged branch happened to carry. The
 * deployment is started at the default branch and told which ref it is for (#813).
 */
import { afterAll, describe, expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { makeConfigDir, removeTemp, runWithFakeGh } from "../../entrypoints/machinery/testing/harness.ts";

/** `dispatchCd` alone in a process of its own, which is what a fake `gh` can stand in front of. */
const CALLER = mkdtempSync(join(tmpdir(), "atomaton-dispatch-cd-"));
const SCRIPT = join(CALLER, "call.ts");
writeFileSync(
  SCRIPT,
  `import { dispatchCd } from ${JSON.stringify(resolve("src/adapters/actions/dispatch-targets.ts"))};\ndispatchCd(Bun.argv[2]);\n`,
);
afterAll(() => removeTemp(CALLER));

const MERGE_CONFIG = { deploy: { on_merge: [{ name: "release", commands: ["./release.sh"] }] } };

/** `gh workflow view --yaml`, cut down to the part that answers the question. */
const DECLARES_REF = `
'on':
  workflow_dispatch:
    inputs:
      trigger:
        type: string
      ref:
        type: string
`;

/**
 * The shipped workflow as the release that PREDATES the `ref` input declares it: the
 * state of a tree whose machinery is newer than its default branch's deployment.
 */
const DECLARES_NO_REF = `
'on':
  workflow_dispatch:
    inputs:
      trigger:
        type: string
      target:
        type: string
`;

/** Run the script with a config of the test's own, never this repository's. */
function dispatch(config: Record<string, unknown>, viewYaml = DECLARES_REF, branch = "main") {
  const dir = makeConfigDir(config);
  try {
    return runWithFakeGh(SCRIPT, [branch], {
      cwd: dir,
      rules: [
        { match: ["workflow", "view"], stdout: viewYaml },
        { match: ["workflow", "run"], stdout: "" },
      ],
    });
  } finally {
    removeTemp(dir);
  }
}

const sent = (calls: string[][]) => calls.find((call) => call[0] === "workflow" && call[1] === "run") ?? [];

describe("dispatchCd", () => {
  test("the deployment is started at the default branch, with the branch as an input", () => {
    const r = dispatch(MERGE_CONFIG);
    expect(r.status).toBe(0);
    const call = sent(r.ghCalls);
    expect(call).toContain("atomaton-deploy.yml");
    expect(call.join(" "), "a dispatch at the merged branch would run that branch's file").not.toContain("--ref");
    expect(call).toContain("trigger=merge");
    expect(call).toContain("ref=refs/heads/main");
    // No push behind it: an agent's merge fires none, so there is no delta to carry.
    expect(call.join(" ")).not.toContain("push_before=");
  });

  /**
   * GitHub refuses a dispatch naming an input a workflow does not declare, and that
   * refusal would be a merge that deploys nothing (#813).
   */
  test("a default branch that has not got the input yet is dispatched the old way", () => {
    const r = dispatch(MERGE_CONFIG, DECLARES_NO_REF);
    expect(r.status).toBe(0);
    const call = sent(r.ghCalls);
    expect(call).toContain("--ref");
    expect(call).toContain("main");
    expect(call).toContain("trigger=merge");
    expect(call.join(" "), "an input the workflow does not declare would be refused").not.toContain("ref=refs/");
  });

  test("a read that could not answer counts as the old way, which every repository had", () => {
    const dir = makeConfigDir(MERGE_CONFIG);
    try {
      const r = runWithFakeGh(SCRIPT, ["main"], {
        cwd: dir,
        rules: [
          { match: ["workflow", "view"], code: 1, stdout: "" },
          { match: ["workflow", "run"], stdout: "" },
        ],
      });
      expect(r.status).toBe(0);
      expect(sent(r.ghCalls)).toContain("--ref");
    } finally {
      removeTemp(dir);
    }
  });

  /**
   * A project naming its own deployment workflow keeps the dispatch it always had:
   * `--ref` at the branch, no inputs. Their file was not written to read ours, and
   * nothing here knows when it wants to run.
   */
  test("a project's own deployment workflow is started at the branch it names", () => {
    const r = dispatch({ deploy: { your_workflow: "cd.yml" } });
    expect(r.status).toBe(0);
    const call = sent(r.ghCalls);
    expect(call).toContain("cd.yml");
    expect(call).toContain("--ref");
    expect(call).toContain("main");
    expect(call.join(" "), "only the shipped workflow understands `trigger`").not.toContain("trigger=");
    // Their destination is theirs: nothing is read from the default branch to decide how
    // to start it.
    expect(r.ghCalls.filter((candidate) => candidate[0] === "workflow" && candidate[1] === "view")).toEqual([]);
  });
});
