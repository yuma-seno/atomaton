def sub(path, old, new):
    s = open(path).read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))

P = "src/entrypoints/machinery/lib/notice-issue.ts"
sub(P, "  options: { retitle?: boolean } = {},\n): RunResult {\n  if (standing === 0) return createIssue(repo, notice);\n  return editIssue(",
"  options: { retitle?: boolean } = {},\n  issues: { createIssue: typeof createIssue; editIssue: typeof editIssue } = { createIssue, editIssue },\n): RunResult {\n  if (standing === 0) return issues.createIssue(repo, notice);\n  return issues.editIssue(")

P = "src/entrypoints/machinery/patrol-runner-health.ts"
sub(P, "export function syncWaitingNotice(repo: string, stalled: readonly StalledRun[]): void {\n  const notice = findOpenNotice(",
"""interface WaitingNoticePorts {
  findOpenNotice: typeof findOpenNotice;
  writeNotice: typeof writeNotice;
  closeIssue: typeof closeIssue;
}

export function syncWaitingNotice(
  repo: string,
  stalled: readonly StalledRun[],
  ports: WaitingNoticePorts = { findOpenNotice, writeNotice, closeIssue },
): void {
  const notice = ports.findOpenNotice(""")
sub(P, "      const closed = closeIssue(repo, notice, { comment: `${LLM_CONTEXT_TAG.write(\"exclude\")}\\nNo run has been queued",
"      const closed = ports.closeIssue(repo, notice, { comment: `${LLM_CONTEXT_TAG.write(\"exclude\")}\\nNo run has been queued")
sub(P, "const result = writeNotice(repo, notice, { title: RUNNER_STALL_TITLE, body });", "const result = ports.writeNotice(repo, notice, { title: RUNNER_STALL_TITLE, body });")

P = "src/entrypoints/machinery/lib/notice-issue.test.ts"
s = open(P).read()
start = s.index('describe("writeNotice"')
s = '''import { describe, expect, test } from "bun:test";
import { writeNotice } from "./notice-issue.ts";

const notice = { title: "the title", body: "the body" };

/** Fakes of the two writes: what each was called with. */
function written(standing: number, options?: { retitle?: boolean }) {
  const ok = { code: 0, stdout: "", stderr: "" };
  const creates: unknown[][] = [];
  const edits: unknown[][] = [];
  writeNotice("o/r", standing, notice, options, {
    createIssue: (...args) => (creates.push(args), ok),
    editIssue: (...args) => (edits.push(args), ok),
  });
  return { creates, edits };
}

describe("writeNotice", () => {
  test("opens the notice when none is standing", () => {
    expect(written(0)).toEqual({ creates: [["o/r", notice]], edits: [] });
  });

  test("rewrites only the body of a standing notice", () => {
    expect(written(7)).toEqual({ creates: [], edits: [["o/r", 7, { body: "the body" }]] });
  });

  test("rewrites the title too when asked to", () => {
    expect(written(7, { retitle: true })).toEqual({ creates: [], edits: [["o/r", 7, notice]] });
  });
});
'''
open(P, "w").write(s)

P = "src/entrypoints/machinery/patrol-runner-health.test.ts"
s = open(P).read()
s = s.replace('import * as issues from "../../adapters/github/ops/issue.ts";\n', '').replace('import * as notices from "./lib/notice-issue.ts";\n', '')
a = s.index("/** The waiting notice, over fakes")
b = s.index('describe("syncWaitingNotice"')
s = s[:a] + '''/** The waiting notice, over fakes of the lookup and the writes: what was written. */
function written(standing: number) {
  const ok = { code: 0, stdout: "", stderr: "" };
  const writes: { number: number; body: string }[] = [];
  let closes = 0;
  const said = spyOn(console, "log").mockImplementation(() => {});
  try {
    syncWaitingNotice("o/r", [{ id: 1, name: "w1", url: "https://github.com/o/r/actions/runs/1", minutesQueued: 60 }], {
      findOpenNotice: () => standing,
      writeNotice: (_repo, number, notice) => (writes.push({ number, body: notice.body }), ok),
      closeIssue: () => (closes++, ok),
    });
    return { writes, closes };
  } finally {
    said.mockRestore();
  }
}

''' + s[b:]
open(P, "w").write(s)
