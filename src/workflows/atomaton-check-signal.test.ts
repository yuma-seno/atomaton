import { describe, expect, test } from "bun:test";
import { atomatonCheck } from "./atomaton-check.wac.ts";
import { atomatonValidatePr } from "./atomaton-validate-pr.wac.ts";

type Job = {
  needs?: string[];
  if?: string;
  permissions?: Record<string, string>;
  steps: { name?: string; if?: string; with?: Record<string, unknown>; run?: string }[];
};

const jobsOf = (workflow: unknown) => (workflow as { workflow: { jobs: Record<string, Job> } }).workflow.jobs;

describe("CI's last job starts the validation that waits for it", () => {
  const job = jobsOf(atomatonCheck)["signal-validation"] as Job;

  test("after the verdict, whatever it concluded", () => {
    expect(job.needs).toEqual(["atomaton-check"]);
    expect(job.if).toContain("always()");
  });

  test("with actions: write and only the default branch's code", () => {
    expect(job.permissions?.actions).toBe("write");
    expect(job.steps.flatMap((step) => step.with?.ref ?? [])).toEqual(["${{ github.event.repository.default_branch }}"]);
    expect(job.steps.some((step) => step.run?.includes("signal-validation.ts"))).toBe(true);
  });

  test("and a validation that only stopped to wait does not expire its wait", () => {
    const steps = jobsOf(atomatonValidatePr).validate!.steps;
    const expiry = steps.find((step) => step.name?.startsWith("Hand the node back"));
    expect(expiry?.if).toContain("parked != 'true'");
  });
});
