import { describe, expect, test } from "bun:test";
import { endedTag, requestTags } from "./ending.ts";

describe("the mark an ending leaves says what happened", () => {
  test("a run that ended on work already started, or on CI, ended", () => {
    expect(endedTag({ ended: "parked" })).toBe("done");
    expect(endedTag({ ended: "awaiting-checks" })).toBe("done");
  });

  test("it asks for nobody, and keeps the commit whose checks it ended on", () => {
    expect(requestTags({ ended: "parked" })).toEqual({});
    expect(requestTags({ ended: "awaiting-checks" }, "abc1234")).toEqual({ checksSha: "abc1234" });
  });
});
