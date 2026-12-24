import { describe, expect, test } from "bun:test";
import { rotatedForRun, visitUntil } from "./patrol-sweep.ts";

/** One pass in which each visit takes one tick and the budget is `budget` ticks. */
function pass(nodes: number[], runNumber: number, budget: number): { visited: number[]; unreached: number } {
  let clock = 0;
  const visited: number[] = [];
  const unreached = visitUntil(rotatedForRun(nodes, runNumber), budget, () => clock, (node) => {
    visited.push(node);
    clock += 1;
  });
  return { visited, unreached };
}

const nodes = Array.from({ length: 95 }, (_, i) => i);

describe("a patrol pass that runs out of time", () => {
  test.each([1, 10, 60])("still reaches every node over successive runs (%i per run)", (budget) => {
    const seen = new Set<number>();
    for (let run = 500; run < 500 + nodes.length * 3; run += 1) {
      for (const node of pass(nodes, run, budget).visited) seen.add(node);
    }
    expect(seen.size).toBe(nodes.length);
  });

  test("says how many nodes it did not reach", () => {
    expect(pass(nodes, 7, 60).unreached).toBe(35);
  });
});

describe("a patrol pass inside its budget", () => {
  test("visits every node exactly once, wherever it starts", () => {
    const { visited, unreached } = pass(nodes, 7, 1000);
    expect(visited.toSorted((a, b) => a - b)).toEqual(nodes);
    expect(unreached).toBe(0);
  });

  test("starts from the top when there is no run number", () => {
    expect(pass(nodes, 0, 1000).visited).toEqual(nodes);
  });
});
