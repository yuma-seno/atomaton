import { describe, expect, test } from "bun:test";
import { awaitedOn } from "./awaited-issues.ts";

const bot = (body: string) => ({ body, user: { type: "Bot" } });
const PARKED = bot("<!-- atomaton:ended=done answers=1 run=1 -->\n<!-- atomaton:awaits=40 -->");
const TOOK = bot("<!-- atomaton:took=5 run=2 -->");
const ended = (tag: string) => bot(`<!-- atomaton:ended=${tag} -->`);

const awaitedAfter = (...later: ReturnType<typeof bot>[]) => awaitedOn("owner/repo", 9, () => [PARKED, ...later].map((comment, id) => ({ id, ...comment })));

describe("awaitedOn", () => {
  test("a run that answered while the node was parked leaves the wait", () => {
    expect(awaitedAfter(TOOK, ended("done answers=5 run=2"))).toEqual([40]);
    expect(awaitedAfter(TOOK, ended("waiting answers=5 run=2"))).toEqual([40]);
  });

  test("a stop, a hand-off and the machinery handing the node back end the wait", () => {
    for (const tag of ["stopped answers=5 run=2", "handoff answers=5 run=2", "done answers=0 run=0", "done answers=5 run=2 to=agent"]) {
      expect(awaitedAfter(TOOK, ended(tag))).toEqual([]);
    }
  });

  test("the run a resume started collects the wait", () => {
    expect(awaitedAfter(bot("<!-- atomaton:resumed-by=40 -->"), TOOK, ended("done answers=5 run=2"))).toEqual([]);
  });
});
