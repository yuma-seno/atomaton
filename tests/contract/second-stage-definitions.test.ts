/**
 * second-stage-definitions.test.ts — the update pull request's second stage, as the
 * workflow that runs it declares (#1375).
 *
 * ## The gap the stage exists for
 *
 * The first stage (#1373) waives the deliverable check for a pull request whose machinery
 * is a release's, byte for byte: the definitions in that tree are the release's, and the
 * validator on the default branch is the older release and cannot read them. What the
 * waiver does not look at is anything the pull request writes into `.github/atomaton/`
 * AFTER the update itself — which is the whole of what the follow-up issue #1374 opens
 * is for. The second stage is what looks, and it looks by running the release's own
 * verifier against the tree.
 *
 * ## What is held here, and why each one is a way for that to be useless
 *
 * 1. It runs on the pull request, gated on the first stage HAVING PROVED the machinery. A
 *    stage that runs on any tree runs a program against bytes nobody compared; a stage that
 *    never runs is the waiver with no answer behind it.
 * 2. The job that runs the release's program holds `contents: read` and nothing else, with
 *    no secret in reach of any of its steps. The program is a release's and the tree it
 *    reads was assembled by a pull request; neither may reach a check-run write or the
 *    repository's other permissions.
 * 3. Which program to run is READ, never spelled. The release names it in its manifest, and
 *    the path is passed from one job to the next as a value. A path written into the
 *    workflow is a path that stops being the release's the first time it moves.
 * 4. The verdict is written after this stage, by the job that mirrors the required check —
 *    only that job can write one — and it reads the stage's answer. A stage whose failure
 *    the mirrored check never sees is a stage that cannot make anything red.
 *
 * Arguments, not shell text: `argument()` reads what a step hands a script, and how the
 * command is quoted or wrapped is asserted nowhere.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = {
  name?: string;
  id?: string;
  if?: string;
  uses?: string;
  with?: Record<string, unknown>;
  env?: Record<string, string>;
  run?: string;
};

type Job = {
  if?: string;
  needs?: string[];
  "timeout-minutes"?: number;
  permissions?: Record<string, string>;
  secrets?: unknown;
  outputs?: Record<string, string>;
  env?: Record<string, string>;
  steps?: Step[];
};

type Workflow = { jobs?: Record<string, Job> };

const WORKFLOWS = "dist/.github/workflows";

function load(file: string): Workflow {
  return Bun.YAML.parse(readFileSync(`${WORKFLOWS}/${file}`, "utf8")) as Workflow;
}

function job(name: string): Job {
  const found = load("atomaton-validate-pr.yml").jobs?.[name];
  expect(found, `no job named ${name}`).toBeDefined();
  return found as Job;
}

/** The values a step passes to a script under `flag`, wherever the shell put them. */
function argument(target: Step | undefined, flag: string): string | undefined {
  const escaped = flag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`${escaped}(?:=|\\s+)(?:"([^"]*)"|'([^']*)'|([^\\s"']+))`, "g");
  return [...(target?.run ?? "").matchAll(pattern)].map((match) => match[1] ?? match[2] ?? match[3] ?? "")[0];
}

/** The step that runs a deployed script, by the file name the build put it under. */
function stepRunning(steps: Step[], script: string): Step {
  const found = steps.find((candidate) => (candidate.run ?? "").includes(script));
  expect(found, `no step runs ${script}`).toBeDefined();
  return found as Step;
}

const SECOND_STAGE = "verify-followed-definitions.ts";
const ENTRY_READER = "release-verify-entry.ts";

describe("the second stage of an update pull request's validation", () => {
  /**
   * Criterion 1: the stage runs where the first stage proved something.
   *
   * The gate is the first stage's exemption sentence, and the dependency is what makes the
   * sentence exist before the gate is read. Without `needs`, GitHub resolves the output to
   * the empty string, the job is skipped for every pull request — including the update pull
   * requests it exists for — and the skip reads as "nothing to do".
   */
  test("it runs after the first stage, and only on a tree it proved", () => {
    const definitions = job("definitions");
    expect(definitions.needs, "the stage waits for the job that proves the machinery").toEqual(["machinery"]);
    expect(definitions.if, "and only runs where that job exempted the deliverable check").toBe(
      "needs.machinery.outputs.exempt != ''",
    );
  });

  /**
   * Criterion 2: no secret, and one permission.
   *
   * Exactly `contents: read` — not the workflow's set with one key removed, which is what a
   * job-level `permissions:` block replaces anyway. Asserted as equality rather than as
   * absence so that a key added for a good reason has to be argued for here.
   */
  test("the job that runs the release's program holds nothing but a read of the repository", () => {
    const definitions = job("definitions");
    expect(definitions.permissions).toEqual({ contents: "read" });
    expect(definitions.secrets, "no secret is passed to the job").toBeUndefined();
  });

  /**
   * The same criterion from the other side, because `permissions:` bounds the token and says
   * nothing about what a step is handed. A `GH_TOKEN` in one step's `env:` puts a credential
   * in the reach of the program the job exists to run.
   */
  test("no step of that job is handed a credential", () => {
    const definitions = job("definitions");
    const envs = [definitions.env ?? {}, ...(definitions.steps ?? []).map((step) => step.env ?? {})];
    for (const [name, value] of envs.flatMap((env) => Object.entries(env))) {
      expect(name, "no credential is named in this job's environment").not.toMatch(/token|secret/i);
      expect(String(value), "and none is read from the run's context").not.toMatch(/github\.token|secrets\./);
    }
  });

  /**
   * Criterion 3: the entry is read, not spelled.
   *
   * Two halves. The program's path reaches the running step as the value the job before it
   * published — `needs.machinery.outputs.entry` — so the workflow never holds it. And the
   * job that does the running names one deployed script and no other: the runner, whose
   * argument for the program is that value. The deliverable step elsewhere in this workflow
   * does spell the default branch's validator, and that is a different question: it is this
   * release's own check, in the job that holds it, not the release the tree took.
   */
  test("the program to run is a value from the release's manifest, never a path in the workflow", () => {
    const definitions = job("definitions");
    const secondStage = stepRunning(definitions.steps ?? [], SECOND_STAGE);
    expect(argument(secondStage, "--entry"), "the entry is the one the release named").toBe(
      "${{ needs.machinery.outputs.entry }}",
    );

    const deployed = (definitions.steps ?? []).flatMap((candidate) => [
      ...(candidate.run ?? "").matchAll(/atomaton-runtime\/scripts\/([a-z0-9_-]+\.ts)/g),
    ]);
    // The closing `gh`-call record step is on every job and runs from the default branch.
    expect(
      deployed.map((match) => match[1]).filter((script) => script !== "record-gh-calls.ts"),
      "only the runner is written into this job",
    ).toEqual([SECOND_STAGE]);
  });

  /**
   * The other half of criterion 3: where the value comes from.
   *
   * The reader runs in the job that already holds the release download, reads the pull
   * request's tree as data, and publishes the path — so the job with no credential is
   * handed an answer rather than a download of its own.
   */
  test("the entry is read from the release, in the job that holds the release download", () => {
    const machinery = job("machinery");
    const reader = stepRunning(machinery.steps ?? [], ENTRY_READER);
    expect(argument(reader, "--root"), "read from the pull request's tree, as data").toBe("pr-head");
    expect(machinery.outputs?.entry, "and published for the job that cannot download it").toBe(
      "${{ steps.entry.outputs.entry }}",
    );
    expect(machinery.outputs?.exempt, "beside the first stage's answer, which gates it").toBe(
      "${{ steps.entry.outputs.exempt }}",
    );
  });

  /**
   * Criterion 1's other half: the first stage reads the merge base the branch was cut at out
   * of the pull request's clone, so the clone needs the history.
   */
  test("the first stage's checkout carries the history its merge-base read needs", () => {
    const machinery = job("machinery");
    const head = (machinery.steps ?? []).find(
      (step) => step.uses?.startsWith("actions/checkout@") && step.with?.path !== undefined,
    );
    expect(head, "the pull request's tree is checked out").toBeDefined();
    expect(head?.with?.["fetch-depth"], "with the commits the merge base is in").toBe(0);
  });

  /**
   * The verdict job needs the history only for a tree the manifests alone do not answer,
   * and the first-stage script fetches it there. A full clone here costs every ordinary
   * pull request minutes on a slow runner.
   */
  test("the verdict job checks the pull request's tree out shallow", () => {
    const head = (job("validate").steps ?? []).find((step) => step.with?.path === "pr-head");
    expect(head, "the pull request's tree is checked out").toBeDefined();
    // Absent is the action's default, one commit.
    expect(head?.with?.["fetch-depth"] ?? 1).toBe(1);
  });

  /**
   * The default branch's checkout is what the runner is run from, in every job that runs a
   * machinery script. A job whose only checkout is the pull request's, under `pr-head/`, has
   * no script at all and fails with "module not found" before the verifier is ever asked.
   */
  test("every job that runs a machinery script has the default branch checked out for it", () => {
    const jobs = Object.entries(load("atomaton-validate-pr.yml").jobs ?? {});
    const running = jobs.filter(([, job]) =>
      (job.steps ?? []).some((step) => (step.run ?? "").includes("./.github/atomaton-runtime/scripts/")),
    );
    expect(running.map(([name]) => name).length, "some job runs a machinery script").toBeGreaterThan(0);
    for (const [name, job] of running) {
      const root = (job.steps ?? []).find(
        (step) => step.uses?.startsWith("actions/checkout@") && step.with?.path === undefined,
      );
      expect(root, `${name} runs a machinery script but checks out no tree to run it from`).toBeDefined();
    }
  });

  /** A budget below the install step's worst case turns a network hiccup into a red update. */
  test("its budget is sized for its own install step", () => {
    expect(job("definitions")["timeout-minutes"]).toBeGreaterThanOrEqual(30);
  });

  /**
   * The point of extracting the release (#1474): nothing in the first or second stage executes
   * anything from the pull request's tree. `pr-head` is the tree under judgement, so it may be
   * named only as the value of a data option such as `--root`; a command, an interpreter's
   * script argument, a `cd` into it or an action under it would each run the pull request's
   * own code, in the job that holds the release download or the one that judges the tree.
   */
  test("no step of the first or second stage executes anything from the pull request's tree", () => {
    const HEAD = "pr-head";
    const underHead = (token: string) => new RegExp(`(^|/)${HEAD}(/|$)`).test(token);
    for (const name of ["machinery", "definitions"]) {
      for (const step of job(name).steps ?? []) {
        expect(step.uses ?? "", `${name}: "${step.name}" is an action taken from ${HEAD}`).not.toContain(HEAD);
        const tokens = (step.run ?? "")
          .split(/\s+/)
          .map((token) => token.replace(/^["']|["']$/g, ""))
          .filter(Boolean);
        tokens.forEach((token, index) => {
          if (!underHead(token)) return;
          expect(
            token === HEAD && /^--[a-z-]+$/.test(tokens[index - 1] ?? ""),
            `${name}: "${step.name}" uses ${token} other than as an option's value`,
          ).toBe(true);
        });
      }
    }
  });

  /** The positive half: the program run against `pr-head` is the one received as an artifact. */
  test("the stage runs the release's program from the artifact it received", () => {
    const steps = job("definitions").steps ?? [];
    const download = steps.findIndex((step) => step.uses?.startsWith("actions/download-artifact@"));
    const run = steps.findIndex((step) => (step.run ?? "").includes(SECOND_STAGE));
    expect(download, "the release's program is received").toBeGreaterThanOrEqual(0);
    expect(download, "before the stage that runs it").toBeLessThan(run);
    expect(steps[download]?.with?.name).toBe("atomaton-release-verifier");
    expect(argument(steps[run], "--release-dir")).toBe("${RUNNER_TEMP}/atomaton-release-verifier");
    expect(argument(steps[run], "--root"), "the tree under judgement is data").toBe("pr-head");

    const upload = (job("machinery").steps ?? []).find((step) => step.uses?.startsWith("actions/upload-artifact@"));
    expect(upload?.with?.name, "uploaded by the job that holds the download").toBe("atomaton-release-verifier");
  });

  /**
   * Criterion 4: a red second stage is a red pull request.
   *
   * The mirrored check run is written by `validate-pull-request.ts` in the `validate` job,
   * and only that job can write one — the stage's own job has `contents: read`. So the
   * verdict waits for the stage (`needs`) and reads its answer (`--definitions-report`), and
   * it runs whatever the stage concluded (`always()`), because a `needs` that failed
   * silently skips this job and leaves the required context pending for ever.
   */
  test("the verdict waits for the stage, reads its answer, and runs whatever it concluded", () => {
    const validate = job("validate");
    expect(validate.needs, "the verdict is written after both stages").toEqual(["machinery", "definitions"]);
    expect(validate.if, "and is not skipped when a stage fails").toBe("always()");

    const verdict = stepRunning(validate.steps ?? [], "validate-pull-request.ts");
    expect(argument(verdict, "--definitions-report"), "the stage's answer reaches the script that decides").toBeTruthy();
    expect(verdict.env?.DEFINITIONS_PROBLEMS, "as the value the stage published").toBe(
      "${{ needs.definitions.outputs.problems }}",
    );
    expect(argument(verdict, "--machinery-result"), "beside the results, so a stage that never ran is not a pass").toBe(
      "${{ needs.machinery.result }}",
    );
    expect(argument(verdict, "--definitions-result")).toBe("${{ needs.definitions.result }}");
  });
});
