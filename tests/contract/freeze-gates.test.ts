/**
 * Every workflow an event starts asks about a freeze before anything that writes.
 *
 * Scripts ask at their own writes; the close and comment workflows write through several
 * steps and jobs, so there the question is asked once and everything after it waits on the
 * answer. This holds that nothing was added beside it.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

type Step = { id?: string; name?: string; if?: string };
type Job = { needs?: string | string[]; if?: string; steps?: Step[] };

const jobsOf = (name: string): Record<string, Job> =>
  (Bun.YAML.parse(readFileSync(`dist/.github/workflows/${name}.yml`, "utf8")) as { jobs: Record<string, Job> }).jobs;

const asksForOpen = (condition: string | undefined): boolean => /outputs\.frozen != 'true'/.test(condition ?? "");

/** A job is skipped with a job it needs, unless its `if:` asks to run anyway. */
function gated(jobs: Record<string, Job>, name: string): boolean {
  const job = jobs[name]!;
  if (asksForOpen(job.if)) return true;
  if (/always\(\)|cancelled\(\)|failure\(\)/.test(job.if ?? "")) return false;
  return [job.needs ?? []].flat().some((need) => gated(jobs, need));
}

describe("freeze gates of the generated workflows", () => {
  for (const [workflow, asking] of [
    ["atomaton-pr-closed", "freeze-guard"],
    ["atomaton-sub-issue-closed", "branch-guard"],
  ] as const) {
    test(`every job of ${workflow} waits on the answer`, () => {
      const jobs = jobsOf(workflow);
      expect(jobs[asking]?.steps?.some((step) => step.id === "freeze")).toBe(true);
      expect(Object.keys(jobs).filter((name) => name !== asking && !gated(jobs, name))).toEqual([]);
    });
  }

  test("the reopen of a closed issue waits on the answer", () => {
    const steps = jobsOf("atomaton-sub-issue-closed")["branch-guard"]!.steps!;
    expect(asksForOpen(steps.find((step) => step.id === "guard")?.if)).toBe(true);
  });

  test("every step of a comment's handling after the question waits on the answer", () => {
    const steps = jobsOf("atomaton-manual-comment").parse!.steps!;
    const asked = steps.findIndex((step) => step.id === "freeze");
    expect(asked).toBeGreaterThan(0);
    // The guard deletes comments, so the question comes ahead of it.
    expect(steps.findIndex((step) => step.id === "guard")).toBeGreaterThan(asked);
    const after = steps.slice(asked + 1).filter((step) => !/gh[ -]call/.test(step.name ?? ""));
    expect(after.length).toBeGreaterThan(0);
    expect(after.filter((step) => !asksForOpen(step.if)).map((step) => step.name)).toEqual([]);
  });
});
