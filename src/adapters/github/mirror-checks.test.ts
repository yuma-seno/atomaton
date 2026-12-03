import { describe, expect, test } from "bun:test";
import { MIRROR_EXTERNAL_ID, isMirrorCheckRun, mirrorCheckRunBody } from "./mirror-checks.ts";

/**
 * How this repository's mirror check is told apart from every other run wearing the
 * required context's name (#836).
 *
 * The identification is the marker and nothing else. An empty `external_id` used to be
 * accepted because the mirrors written before the marker carried one, and that made the
 * read depend on the writer's manners — an empty `external_id` is also what a check run
 * posted by any other app carries. Both halves are pinned here: the read recognises only
 * the marker, and the write cannot produce a body without one.
 */
describe("which check run is the mirror", () => {
  const run = (external_id?: string | null) => ({
    name: "atomaton-check",
    status: "completed",
    conclusion: "success",
    ...(external_id === undefined ? {} : { external_id }),
  });

  test("the marker is a mirror", () => {
    expect(isMirrorCheckRun(run(MIRROR_EXTERNAL_ID))).toBe(true);
  });

  // Every value here was adopted as a mirror by the rule this replaced — the empty
  // string explicitly, and the near-misses through its trim.
  test("nothing but the marker is", () => {
    for (const id of ["", " ", "atomaton-mirror ", " atomaton-mirror", "atomaton mirror", "another-app"]) {
      expect(isMirrorCheckRun(run(id)), JSON.stringify(id)).toBe(false);
    }
  });

  // A run with no `external_id` on the object at all, which is how a caller that dropped
  // the field would arrive.
  test("a run carrying no external_id is not a mirror", () => {
    expect(isMirrorCheckRun(run(undefined))).toBe(false);
    expect(isMirrorCheckRun(run(null))).toBe(false);
  });
});

describe("the body that creates a mirror", () => {
  test("carries the marker, whatever the caller passes", () => {
    expect(mirrorCheckRunBody("atomaton-check", "abc1234", "completed", "success")).toEqual({
      name: "atomaton-check",
      head_sha: "abc1234",
      status: "completed",
      conclusion: "success",
      external_id: MIRROR_EXTERNAL_ID,
    });
  });

  // The point of the builder: a creation body is not assembled field by field at the
  // call site, so no verdict can be written without the marker a later read needs.
  test("is a mirror to the read above", () => {
    const body = mirrorCheckRunBody("atomaton-check", "abc1234", "completed", "failure");
    expect(isMirrorCheckRun(body)).toBe(true);
  });
});
