/**
 * The waves a list runs in, and what a job waiting on them must allow.
 *
 * The two halves are tested together because they are one decision: the wait is derived
 * from the plan, so a plan that can be packed wrongly is a wait that is wrong for it.
 */
import { describe, expect, test } from "bun:test";
import {
  DEFAULT_CHECK_TIMEOUT_MINUTES,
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

  test("the wait is the plan plus the queue in front of it", () => {
    expect(waitMinutes(0)).toBe(WAVE_QUEUE_MINUTES);
    expect(waitFor([entry("a", 1)])).toBe(DEFAULT_CHECK_TIMEOUT_MINUTES + WAVE_QUEUE_MINUTES);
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
    expect(waitProblem(WAIT_CEILING_MINUTES - WAVE_QUEUE_MINUTES)).toBe("");
    const problem = waitProblem(WAIT_CEILING_MINUTES);
    expect(problem).toContain("GitHub stops a job at six hours");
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
