import { describe, expect, spyOn, test } from "bun:test";
import * as issues from "../../adapters/github/ops/issue.ts";
import { JOBLESS_RUN_MARKER, JOBLESS_RUN_TITLE, RUNNER_STALL_MARKER, RUNNER_STALL_TITLE } from "../../domain/delivery/runner-health.ts";
import * as notices from "./lib/notice-issue.ts";
import { syncWaitingNotice } from "./patrol-runner-health.ts";
import { postedBody, runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const SCRIPT = scriptPath("patrol-runner-health.ts");
const queuedRun = (id: number) => ({
  id,
  name: `w${id}`,
  status: "queued",
  created_at: new Date(Date.now() - 60 * 60_000).toISOString(),
  html_url: `https://github.com/o/r/actions/runs/${id}`,
});
const open = (number: number, body: string) => JSON.stringify([{ number, body, state: "OPEN" }]);

/** `jobs` maps a run ID to its job count; `open` names the notices already standing. */
function patrol(runs: number[], jobs: Record<number, number>, standing: { stall?: string; jobless?: string } = {}) {
  const rules: FakeGhRule[] = [
    { match: ["actions/runs?status=queued"], stdout: JSON.stringify({ workflow_runs: runs.map(queuedRun) }) },
    ...Object.entries(jobs).map(([id, total]) => ({ match: [`actions/runs/${id}/jobs`], stdout: JSON.stringify({ total_count: total }) })),
    { match: ["issue", "list", JOBLESS_RUN_TITLE], stdout: standing.jobless === undefined ? "[]" : open(20, standing.jobless) },
    { match: ["issue", "list", RUNNER_STALL_TITLE], stdout: standing.stall === undefined ? "[]" : open(10, standing.stall) },
    { match: ["repos/o/r/issues/20"], stdout: JSON.stringify({ body: standing.jobless ?? "" }) },
    { match: ["issue"], stdout: "" },
  ];
  const result = runWithFakeGh(SCRIPT, ["--repo", "o/r"], { rules });
  expect(result.status).toBe(0);
  const writes = result.ghCalls.filter((c) => c[0] === "issue" && c[1] !== "list");
  return { writes, ghCalls: result.ghCalls };
}

describe("patrol-runner-health.ts", () => {
  test("a queued run with no job gets one jobless-run notice, and a second pass leaves it alone", () => {
    const first = patrol([1], { 1: 0 });
    expect(first.writes).toHaveLength(1);
    const create = first.writes[0] ?? [];
    expect(create.slice(0, 2)).toEqual(["issue", "create"]);
    expect(create).toContain(JOBLESS_RUN_TITLE);
    const body = postedBody(create);
    expect(body).toContain(JOBLESS_RUN_MARKER);
    expect(body).toContain("run ID 1");
    expect(body).toContain("https://github.com/o/r/actions/runs/1");
    expect(body).toContain("GitHub Support");

    const second = patrol([1], { 1: 0 }, { jobless: body });
    expect(second.writes).toEqual([]);
  });

  test("a new jobless run is appended to the standing notice", () => {
    const first = postedBody(patrol([1], { 1: 0 }).writes[0]);
    const { writes } = patrol([1, 2], { 1: 0, 2: 0 }, { jobless: first });
    expect(writes).toHaveLength(1);
    expect(writes[0]?.slice(0, 3)).toEqual(["issue", "edit", "20"]);
    const body = postedBody(writes[0]);
    expect(body).toContain("run ID 1");
    expect(body).toContain("run ID 2");
    expect(body).toContain("atomaton:jobless-run-ids 1,2 ");
  });

  test("a stalled run with jobs is still a runner-wait notice", () => {
    const { writes } = patrol([1], { 1: 2 });
    expect(writes).toHaveLength(1);
    expect(writes[0]).toContain(RUNNER_STALL_TITLE);
    expect(postedBody(writes[0])).toContain(RUNNER_STALL_MARKER);
  });

  test("a mix is sorted into the two notices", () => {
    const { writes } = patrol([1, 2], { 1: 3, 2: 0 });
    expect(writes).toHaveLength(2);
    const waiting = writes.find((c) => c.includes(RUNNER_STALL_TITLE));
    const jobless = writes.find((c) => c.includes(JOBLESS_RUN_TITLE));
    expect(postedBody(waiting)).toContain("w1");
    expect(postedBody(waiting)).not.toContain("w2");
    expect(postedBody(jobless)).toContain("run ID 2");
    expect(postedBody(jobless)).not.toContain("run ID 1");
  });

  test("an open runner-wait notice for jobless runs only is closed and replaced by the jobless notice", () => {
    const { writes } = patrol([1], { 1: 0 }, { stall: `${RUNNER_STALL_MARKER}\nold` });
    expect(writes.map((c) => c.slice(0, 3).join(" "))).toContain("issue close 10");
    expect(writes.some((c) => c[1] === "create" && c.includes(JOBLESS_RUN_TITLE))).toBe(true);
  });

  test("a jobs read that fails leaves the run on the runner-wait side", () => {
    const rules: FakeGhRule[] = [
      { match: ["actions/runs?status=queued"], stdout: JSON.stringify({ workflow_runs: [queuedRun(1)] }) },
      { match: ["actions/runs/1/jobs"], code: 1, stderr: "boom" },
      { match: ["issue", "list"], stdout: "[]" },
      { match: ["issue"], stdout: "" },
    ];
    const { ghCalls } = runWithFakeGh(SCRIPT, ["--repo", "o/r"], { rules });
    const creates = ghCalls.filter((c) => c[0] === "issue" && c[1] === "create");
    expect(creates).toHaveLength(1);
    expect(creates[0]).toContain(RUNNER_STALL_TITLE);
  });

  describe("a standing notice with one stuck and one recovered run", () => {
    const standing = () => postedBody(patrol([1, 2], { 1: 0, 2: 0 }).writes[0]);
    /** Run 2 has left the queued listing; `run` and `jobs` answer the reads of it alone. */
    function pass(body: string, run: Partial<FakeGhRule>, jobs: Partial<FakeGhRule> = {}, listed: number[] = [1]) {
      const rules: FakeGhRule[] = [
        { match: ["actions/runs?status=queued"], stdout: JSON.stringify({ workflow_runs: listed.map(queuedRun) }) },
        { match: ["actions/runs/1/jobs"], stdout: JSON.stringify({ total_count: 0 }) },
        { match: ["actions/runs/2/jobs"], ...jobs },
        { match: ["actions/runs/2"], ...run },
        { match: ["issue", "list", JOBLESS_RUN_TITLE], stdout: open(20, body) },
        { match: ["issue", "list"], stdout: "[]" },
        { match: ["repos/o/r/issues/20"], stdout: JSON.stringify({ body }) },
        { match: ["issue"], stdout: "" },
      ];
      const { ghCalls } = runWithFakeGh(SCRIPT, ["--repo", "o/r"], { rules });
      return ghCalls.filter((c) => c[0] === "issue" && c[1] !== "list");
    }
    const status = (word: string) => ({ stdout: JSON.stringify({ status: word }) });

    test("the recovered run leaves the list and the ID line, by an edit that mentions nobody", () => {
      const writes = pass(standing(), status("completed"));
      expect(writes.map((c) => c.slice(0, 3).join(" "))).toEqual(["issue edit 20"]);
      const body = postedBody(writes[0]);
      expect(body).toContain("atomaton:jobless-run-ids 1 ");
      expect(body).toContain("[w1](https://github.com/o/r/actions/runs/1) (run ID 1)");
      expect(body).not.toContain("run ID 2");
      expect(body).not.toContain("@");
    });

    test("a queued run that now has a job, or that was deleted, is removed too", () => {
      for (const writes of [
        pass(standing(), status("queued"), { stdout: JSON.stringify({ total_count: 1 }) }),
        pass(standing(), { code: 1, stderr: "gh: Not Found (HTTP 404)" }),
      ]) {
        expect(postedBody(writes[0])).toContain("atomaton:jobless-run-ids 1 ");
      }
    });

    test("a run that cannot be read stays", () => {
      expect(pass(standing(), { code: 1, stderr: "boom" })).toEqual([]);
      expect(pass(standing(), status("queued"), { code: 1, stderr: "boom" })).toEqual([]);
    });

    const onlyRun2 = () => postedBody(patrol([2], { 2: 0 }).writes[0]);

    test("a stuck run that fell out of the listing keeps the notice open", () => {
      expect(pass(onlyRun2(), status("queued"), { stdout: JSON.stringify({ total_count: 0 }) }, [])).toEqual([]);
    });

    test("when every listed run has recovered, the list is emptied and the notice closed", () => {
      const writes = pass(onlyRun2(), status("completed"), {}, []);
      expect(writes.map((c) => c.slice(0, 3).join(" "))).toEqual(["issue edit 20", "issue close 20"]);
      expect(postedBody(writes[0])).toContain("atomaton:jobless-run-ids  -->");
      expect(postedBody(writes[0])).not.toContain("(run ID");
    });
  });
});

/** The waiting notice, over fakes of the lookup and the components: what was written. */
function written(standing: number) {
  const find = spyOn(notices, "findOpenNotice").mockReturnValue(standing);
  const write = spyOn(notices, "writeNotice").mockReturnValue({ code: 0, stdout: "", stderr: "" });
  const close = spyOn(issues, "closeIssue").mockReturnValue({ code: 0, stdout: "", stderr: "" });
  const said = spyOn(console, "log").mockImplementation(() => {});
  try {
    syncWaitingNotice("o/r", [{ id: 1, name: "w1", url: "https://github.com/o/r/actions/runs/1", minutesQueued: 60 }]);
    return { writes: write.mock.calls.map((call) => ({ number: call[1], body: call[2].body })), closes: close.mock.calls.length };
  } finally {
    for (const spy of [find, write, close, said]) spy.mockRestore();
  }
}

describe("syncWaitingNotice", () => {
  test("mentions the owner when it opens the notice", () => {
    const { writes, closes } = written(0);
    expect(writes.map((w) => w.number)).toEqual([0]);
    expect(writes[0]?.body).toContain("@o");
    expect(closes).toBe(0);
  });

  test("does not mention the owner again when it rewrites a standing notice", () => {
    const { writes } = written(10);
    expect(writes.map((w) => w.number)).toEqual([10]);
    expect(writes[0]?.body).not.toContain("@o");
  });
});
