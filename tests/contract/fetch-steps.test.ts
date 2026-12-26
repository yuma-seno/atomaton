import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { isFetchStep } from "../../src/domain/delivery/unfetched.ts";

interface Step {
  name?: string;
  uses?: string;
}

/** The actions whose whole work is bringing something to the runner. */
const FETCHING = /^(actions\/checkout|actions\/download-artifact|actions\/cache(\/restore)?|oven-sh\/setup-bun)@/;

const stepsOf = (file: string): Step[] => {
  const workflow = Bun.YAML.parse(readFileSync(`dist/.github/workflows/${file}`, "utf8")) as {
    jobs: Record<string, { steps?: Step[] }>;
  };
  return Object.values(workflow.jobs).flatMap((job) => job.steps ?? []);
};

/** A fetch step the judgement does not know by name would be reported as an unexplained stop (#2377). */
describe("every step of the shipped CI that fetches is known as one", () => {
  for (const file of ["atomaton-check.yml", "atomaton-validate-pr.yml"]) {
    test(file, () => {
      const fetching = stepsOf(file).filter((step) => FETCHING.test(step.uses ?? "") || step.name === "Install Atoma CLI");
      expect(fetching.length).toBeGreaterThan(0);
      expect(fetching.filter((step) => !isFetchStep(step.name ?? "")).map((step) => step.name ?? step.uses)).toEqual([]);
    });
  }
});
