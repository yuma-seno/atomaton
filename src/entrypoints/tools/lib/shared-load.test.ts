import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import { RERANKER_DEADLINE_MS, sharedLoad } from "./shared-load.ts";

describe("sharedLoad", () => {
  beforeEach(() => void jest.useFakeTimers());
  afterEach(() => void jest.useRealTimers());

  /** A load that takes `ms` of fake time, counting how often it was started. */
  function slowLoad(ms: number) {
    const counted = { starts: 0 };
    const shared = sharedLoad(() => {
      counted.starts++;
      return new Promise<string>((resolve) => setTimeout(() => resolve("model"), ms));
    });
    return { shared, counted };
  }

  /** Observed without awaiting, so the fake clock can be moved while it is pending. */
  function outcome(promise: Promise<string>): Promise<string> {
    return promise.catch((error: Error) => error.message);
  }

  test("a load far longer than 45s is waited for by the first search", async () => {
    const { shared } = slowLoad(180_000);
    const first = outcome(shared.until(Date.now() + RERANKER_DEADLINE_MS));
    jest.advanceTimersByTime(180_000);
    expect(await first).toBe("model");
  });

  test("calls arriving during the load wait for that same load", async () => {
    const { shared, counted } = slowLoad(100_000);
    void shared.start();
    jest.advanceTimersByTime(30_000);
    const second = outcome(shared.until(Date.now() + RERANKER_DEADLINE_MS));
    jest.advanceTimersByTime(30_000);
    const third = outcome(shared.until(Date.now() + RERANKER_DEADLINE_MS));
    jest.advanceTimersByTime(40_000);
    expect(await Promise.all([second, third])).toEqual(["model", "model"]);
    expect(counted.starts).toBe(1);
  });

  test("a load that never finishes is given up at the deadline, not before", async () => {
    const shared = sharedLoad(() => new Promise<string>(() => {}));
    let settled: string | undefined;
    const call = outcome(shared.until(Date.now() + RERANKER_DEADLINE_MS)).then((value) => (settled = value));
    jest.advanceTimersByTime(RERANKER_DEADLINE_MS - 1);
    await Promise.resolve();
    expect(settled).toBeUndefined();
    jest.advanceTimersByTime(1);
    expect(await call).toContain("deadline");
  });

  test("a failed load is tried again by the next call", async () => {
    let starts = 0;
    const shared = sharedLoad(async () => {
      if (++starts === 1) throw new Error("download failed");
      return "model";
    });
    expect(await outcome(shared.until(Date.now() + 1000))).toBe("download failed");
    expect(await outcome(shared.until(Date.now() + 1000))).toBe("model");
  });
});
