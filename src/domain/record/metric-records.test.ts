import { describe, expect, test } from "bun:test";
import {
  callKey,
  callRecordPath,
  callsArtifactName,
  emptyLedger,
  parseCallRecord,
  parseCallsArtifactName,
  parseLedger,
  parseTokenRecord,
  reconcile,
  tokenKey,
  tokenRecordPath,
} from "./metric-records.ts";

const tokens = { issue: 7, total: 30, prompt: 20, completion: 10, at: "2026-01-01T00:00:00Z" };
const call = { runId: "9", attempt: "1", workflow: "Patrol", job: "scan", at: "2026-01-01T00:00:00Z", counts: { "pr view": 2 } };

describe("keys and artifact names", () => {
  test("a matrix index makes jobs of one id distinct", () => {
    expect(callKey({ runId: "9", attempt: "1", job: "check", index: 0 })).toBe("9-1-check-0");
    expect(callKey({ runId: "9", attempt: "1", job: "check", index: 1 })).toBe("9-1-check-1");
    expect(callKey({ runId: "9", attempt: "2", job: "validate-pr" })).toBe("9-2-validate-pr");
    expect(callKey({ runId: "9", attempt: "2", job: "scan", index: "" })).toBe("9-2-scan");
  });
  test("a missing or unsafe part makes no key", () => {
    expect(callKey({ runId: "", attempt: "1", job: "scan" })).toBeUndefined();
    expect(callKey({ runId: "9", attempt: "1", job: "../x" })).toBeUndefined();
    expect(tokenKey("../12")).toBeUndefined();
    expect(tokenKey("")).toBeUndefined();
    expect(tokenKey("7975012889")).toBe("7975012889");
  });
  test("an artifact name reads back to its key", () => {
    expect(parseCallsArtifactName(callsArtifactName("9-2-check-3"))).toEqual({ key: "9-2-check-3", runId: "9", attempt: "2" });
    for (const name of ["gh-calls-scan", "other-9-1-scan", "gh-calls-9-1-a/b"]) {
      expect(parseCallsArtifactName(name), name).toBeUndefined();
    }
  });
});

describe("parsing records", () => {
  test("run and attempt come from the key, not the content", () => {
    expect(parseCallRecord("5-3-scan", JSON.stringify({ ...call, extra: true }))).toEqual({ ...call, runId: "5", attempt: "3" });
  });
  test("a count that is not a number is refused", () => {
    for (const counts of [{ a: "1" }, { a: -1 }, [1], null]) {
      expect(parseCallRecord("9-1-scan", JSON.stringify({ ...call, counts }))).toBeUndefined();
    }
    expect(parseTokenRecord(JSON.stringify({ ...tokens, total: "30" }))).toBeUndefined();
    expect(parseTokenRecord("not json")).toBeUndefined();
  });
  test("a ledger that cannot be read is not an empty one", () => {
    expect(parseLedger("{")).toBeUndefined();
    expect(parseLedger("{}")).toBeUndefined();
    expect(parseLedger(JSON.stringify(emptyLedger()))).toEqual(emptyLedger());
  });
});

describe("reconcile", () => {
  const files = [
    { path: tokenRecordPath("100"), content: JSON.stringify(tokens) },
    { path: callRecordPath("9-1-scan"), content: JSON.stringify(call) },
  ];

  test("folds the files into the ledger by key", () => {
    const out = reconcile({ ...emptyLedger(), since: "s" }, files);
    expect(out.ledger).toEqual({ since: "s", tokens: { "100": tokens }, calls: { "9-1-scan": call } });
    expect(out.folded).toEqual(files.map((f) => f.path));
    expect(out.rejected).toEqual([]);
  });
  test("a record already in the ledger is counted once, and its file is still removable", () => {
    const first = reconcile(emptyLedger(), files).ledger;
    const again = reconcile(first, [{ path: tokenRecordPath("100"), content: JSON.stringify({ ...tokens, total: 99 }) }, files[1]!]);
    expect(again.ledger).toEqual(first);
    expect(again.folded).toHaveLength(2);
  });
  test("an unreadable file is rejected and stays out; other paths are ignored", () => {
    const bad = callRecordPath("9-1-bad");
    const out = reconcile(emptyLedger(), [{ path: bad, content: "{" }, { path: "metrics/report.md", content: "#" }]);
    expect(out).toEqual({ ledger: emptyLedger(), folded: [], rejected: [bad] });
  });
});
