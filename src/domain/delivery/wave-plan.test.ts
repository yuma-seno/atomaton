/**
 * The waves a list runs in, and what a job waiting on them must allow.
 *
 * The two halves are tested together because they are one decision: the wait is derived
 * from the plan, so a plan that can be packed wrongly is a wait that is wrong for it.
 */
import { describe, expect, test } from "bun:test";
import {
  DEFAULT_CHECK_TIMEOUT_MINUTES,
  DEFAULT_CHECK_WAIT_MINUTES,
  MAX_TIMEOUT_MINUTES,
  WAVE_LIMIT,
  WAVE_QUEUE_MINUTES,
  WAIT_CEILING_MINUTES,
  waveGapProblem,
  waveMinutes,
  wavePlan,
  waitFor,
  waitMinutes,
  waitProblem,
} from "./wave-plan.ts";

const entry = (name: string, wave: number, timeoutMinutes = 30) => ({ name, wave, timeoutMinutes });

describe("wavePlan", () => {
  test("groups by wave and keeps the declared order inside one", () => {
    const plan = wavePlan([entry("a", 1), entry("b", 2), entry("c", 1)]);
    expect(plan.map((wave) => wave.map((job) => job.name))).toEqual([
      ["a", "c"],
      ["b"],
    ]);
  });

  /**
   * The selection is what is packed, not the declaration. `on_demand` picks one target
   * and `on_tag` keeps the entries whose pattern claims the tag, so the first declared
   * wave can be missing — and a run must not wait in a hole for it.
   */
  test("the selection is renumbered from 1, so a wave the run skipped is not a hole", () => {
    const plan = wavePlan([entry("late", 3), entry("later", 4)]);
    expect(plan.map((wave) => wave.map((job) => job.name))).toEqual([["late"], ["later"]]);
  });

  test("nothing selected is no waves rather than one empty one", () => {
    expect(wavePlan([])).toEqual([]);
  });
});

describe("what a waiter must allow", () => {
  /**
   * Waves are serial, so the plan lasts as long as the slowest entry of each — not as
   * long as all of them. Two entries in one wave cost one timeout, not two.
   */
  test("each wave costs its slowest entry, and the waves add up", () => {
    const plan = wavePlan([entry("a", 1, 10), entry("b", 1, 40), entry("c", 2, 5)]);
    expect(waveMinutes(plan)).toBe(45);
  });

  /**
   * A queue allowance per wave, not one for the plan: each wave is a fresh set of jobs
   * and each may wait for a runner. A plan with no wave still has the planning job in
   * front of the answer, so it is not zero either.
   */
  test("the wait is the plan plus a queue allowance for each wave", () => {
    expect(waitFor([])).toBe(WAVE_QUEUE_MINUTES);
    expect(waitFor([entry("a", 1)])).toBe(DEFAULT_CHECK_TIMEOUT_MINUTES + WAVE_QUEUE_MINUTES);
    expect(waitFor([entry("a", 1), entry("b", 2)])).toBe(2 * (DEFAULT_CHECK_TIMEOUT_MINUTES + WAVE_QUEUE_MINUTES));
    expect(DEFAULT_CHECK_WAIT_MINUTES).toBe(waitFor([entry("a", 1)]));
  });

  /** The platform's ceiling is not raised by asking for a longer wait. */
  test("the wait never exceeds what one job can last", () => {
    expect(waitMinutes(WAIT_CEILING_MINUTES * 10)).toBe(WAIT_CEILING_MINUTES);
  });

  /**
   * Reported rather than clamped: a wait that gives up first writes a failing verdict
   * for a check nobody has seen the answer to, and only the project that raised the
   * timeout can fix it.
   */
  test("a plan a waiting job cannot cover is a problem, and it says which way out", () => {
    // One wave can hold an entry of up to the ceiling less its own queue allowance, and
    // two waves have to share it with two allowances.
    expect(waitProblem([entry("a", 1, WAIT_CEILING_MINUTES - WAVE_QUEUE_MINUTES)])).toBe("");
    expect(waitProblem([entry("a", 1, WAIT_CEILING_MINUTES)])).toContain("GitHub stops a job at six hours");
    const problem = waitProblem([entry("a", 1, 200), entry("b", 2, 200)]);
    expect(problem).toContain("queue for each of the 2 wave(s)");
    expect(problem).toContain("the same wave");
  });
});

describe("waveGapProblem", () => {
  test("waves 1..n in order are what a list is expected to declare", () => {
    expect(waveGapProblem([1])).toBe("");
    expect(waveGapProblem([1, 1, 2, 3])).toBe("");
  });

  /**
   * A gap is a fault in the list, and the renumbering in `wavePlan` is deliberately not
   * what judges it: a project that wrote wave 3 with no wave 2 meant a wait that
   * nothing fills, and silently packing it into 1..n would hide that.
   */
  test("a missing wave is named, with the waves that are there", () => {
    const problem = waveGapProblem([1, 3]);
    expect(problem).toContain("wave 1, wave 3");
    expect(problem).toContain("wave 2 has no entry");
    expect(waveGapProblem([2])).toContain("wave 1 has no entry");
  });
});

/** The numbers the shipped lists and the workflow slots are kept in step by. */
test("the limits are the ones the configuration is judged by", () => {
  expect(WAVE_LIMIT).toBe(5);
  expect(MAX_TIMEOUT_MINUTES).toBe(360);
});
