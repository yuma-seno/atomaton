import { afterEach, beforeEach, describe, expect, test } from "bun:test";

import { capped, PAUSE_CAP_VAR } from "./pause.ts";

describe("how long a pause between retries is", () => {
  let before: string | undefined;
  beforeEach(() => {
    before = process.env[PAUSE_CAP_VAR];
    delete process.env[PAUSE_CAP_VAR];
  });
  afterEach(() => {
    if (before === undefined) delete process.env[PAUSE_CAP_VAR];
    else process.env[PAUSE_CAP_VAR] = before;
  });

  test("with no cap set, it is the length the caller asked for", () => {
    expect(capped(6_000)).toBe(6_000);
  });

  test("a cap holds a longer pause to it and leaves a shorter one alone", () => {
    process.env[PAUSE_CAP_VAR] = "5";
    expect([capped(6_000), capped(2)]).toEqual([5, 2]);
  });

  test.each(["", "  ", "fast", "-1"])("a value that is not a length (%p) is no cap", (value) => {
    process.env[PAUSE_CAP_VAR] = value;
    expect(capped(6_000)).toBe(6_000);
  });
});
