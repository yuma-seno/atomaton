/**
 * What a planning job hands the workflow, and the field names the workflow reads back
 * out of `matrix.*`.
 *
 * The contract is the reason this file exists: a matrix entry that lost `runs_on`, or a
 * `timeout_minutes` that stayed out of the published shape, is not a broken plan — it is
 * a job that runs on the wrong machine or is killed at the wrong minute, with nothing in
 * the log saying so.
 */
import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { DeclaredJob } from "../../../domain/delivery/declared-jobs.ts";
import { WAVE_LIMIT, WAVE_QUEUE_MINUTES } from "../../../domain/delivery/wave-plan.ts";
import { waveOutput } from "../../../domain/delivery/wave-plan.ts";
import { publishWaves } from "./publish-matrix.ts";

const job = (over: Partial<DeclaredJob> & { name: string }): DeclaredJob => ({
  runsOn: ["ubuntu-latest"],
  commands: [`./${over.name}.sh`],
  secrets: [],
  wave: 1,
  timeoutMinutes: 30,
  ...over,
});

let directory = "";
let outputPath = "";

beforeEach(() => {
  directory = mkdtempSync(join(tmpdir(), "atomaton-publish-"));
  outputPath = join(directory, "github_output");
  writeFileSync(outputPath, "");
  process.env.GITHUB_OUTPUT = outputPath;
});

afterEach(() => {
  delete process.env.GITHUB_OUTPUT;
  rmSync(directory, { recursive: true, force: true });
});

/** The outputs the step wrote, as the workflow would read them. */
function published(): Record<string, unknown[]> {
  const values: Record<string, unknown[]> = {};
  for (const line of readFileSync(outputPath, "utf8").split("\n")) {
    const at = line.indexOf("=");
    if (at > 0) values[line.slice(0, at)] = JSON.parse(line.slice(at + 1)) as unknown[];
  }
  return values;
}

describe("publishWaves", () => {
  test("every slot is published, and an empty one is `[]` rather than absent", () => {
    publishWaves([job({ name: "lint" })], { what: "`checks` job" });
    const outputs = published();
    for (const slot of [1, 2, 3, 4, 5]) {
      expect(outputs[waveOutput(slot)], `slot ${slot}`).toEqual(
        slot === 1 ? [{ ...entry(), name: "lint", commands: ["./lint.sh"] }] : [],
      );
    }
    // A sixth slot would be read by a job that does not exist; the limit is what keeps
    // the two in step.
    expect(WAVE_LIMIT).toBe(5);
  });

  /**
   * Both keys the job's own YAML is read from: the machine and the ceiling. A matrix
   * that carried neither would still plan and still run — on the wrong runner, for
   * whatever the job's own number said.
   */
  test("an entry carries the runner and the ceiling its job reads out of the matrix", () => {
    publishWaves([job({ name: "slow", timeoutMinutes: 90, runsOn: ["self-hosted", "gpu"] })], { what: "deployment" });
    expect(published()[waveOutput(1)]).toEqual([
      {
        name: "slow",
        runs_on: '["self-hosted","gpu"]',
        commands: ["./slow.sh"],
        secrets: [],
        wave: 1,
        timeout_minutes: 90,
        ref: "",
      },
    ]);
  });

  /**
   * The waves are packed again over what the run selected, so the workflow's five slots
   * fill from the front. A run that selected only the declared wave 2 runs it as `w1`.
   */
  test("a selection that skipped a wave is published from the first slot", () => {
    publishWaves([job({ name: "second", wave: 2 }), job({ name: "third", wave: 3 })], { what: "deployment" });
    const outputs = published();
    expect((outputs[waveOutput(1)] as { name: string }[]).map((it) => it.name)).toEqual(["second"]);
    expect((outputs[waveOutput(2)] as { name: string }[]).map((it) => it.name)).toEqual(["third"]);
    expect(outputs[waveOutput(3)]).toEqual([]);
  });

  /**
   * A check's two jobs: the split is `domain/delivery/check-jobs.ts`'s rule, and the
   * output's name is how the workflow's job says which half it is. Both halves of the
   * SAME wave, which is what keeps the two from running across a wave boundary.
   */
  test("a split publishes one matrix per wave and kind", () => {
    publishWaves(
      [
        job({ name: "lint" }),
        job({ name: "cloud", wave: 2, secrets: ["AWS_ROLE_ARN"] }),
        job({ name: "unit", wave: 2 }),
      ],
      {
        what: "`checks` job",
        splits: [
          { name: "uncredentialled", wants: (it) => it.secrets.length === 0 },
          { name: "credentialled", wants: (it) => it.secrets.length > 0 },
        ],
      },
    );
    const outputs = published();
    const names = (key: string) => (outputs[key] as { name: string }[]).map((it) => it.name);
    expect(names(waveOutput(1, "uncredentialled"))).toEqual(["lint"]);
    expect(names(waveOutput(1, "credentialled"))).toEqual([]);
    expect(names(waveOutput(2, "uncredentialled"))).toEqual(["unit"]);
    expect(names(waveOutput(2, "credentialled"))).toEqual(["cloud"]);
  });

  /** A deployment's `ref` is the tree it ships; a check has none, and says so by `""`. */
  test("a deployment's ref is carried, and a check's is empty", () => {
    publishWaves([{ job: job({ name: "ship" }), ref: "refs/tags/v1.0.0" }], { what: "deployment" });
    expect((published()[waveOutput(1)] as { ref: string }[])[0]?.ref).toBe("refs/tags/v1.0.0");
  });

  test("the wait a dispatched run is given is not published here — the plan derives it", () => {
    publishWaves([], { what: "deployment" });
    // The queue allowance is the plan's own number; publishing it twice is two numbers
    // that can disagree.
    expect(Object.keys(published()).sort()).toEqual(
      [1, 2, 3, 4, 5].map((slot) => waveOutput(slot)).sort(),
    );
    expect(WAVE_QUEUE_MINUTES).toBeGreaterThan(0);
  });
});

/** The shape every entry is published in, spelled once so a test can add to it. */
function entry(): Record<string, unknown> {
  return {
    name: "",
    runs_on: '["ubuntu-latest"]',
    commands: [],
    secrets: [],
    wave: 1,
    timeout_minutes: 30,
    ref: "",
  };
}
