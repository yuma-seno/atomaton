import { describe, expect, test } from "bun:test";
import {
  COLLECT_STATE_PATH,
  callKey,
  callRecordPath,
  callsArtifactName,
  emptyLedger,
  ledgerDay,
  ledgerPath,
  parseCallRecord,
  parseCallsArtifactName,
  parseCollectState,
  parseLedger,
  parseTokenRecord,
  reconcile,
  reportRecords,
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
  test("304s and graphql.used are read when written, and older records still parse", () => {
    const newer = { ...call, notModified: 4, graphqlUsed: { start: 3, end: 9 }, coreUsed: { start: 1, end: "x" } };
    expect(parseCallRecord("9-1-scan", JSON.stringify(newer))).toEqual({ ...call, notModified: 4, graphqlUsed: { start: 3, end: 9 }, coreUsed: { start: 1 } });
    expect(parseCallRecord("9-1-scan", JSON.stringify({ ...call, notModified: 0 }))).toEqual(call);
    expect(parseCallRecord("9-1-scan", JSON.stringify({ ...call, notModified: "4" }))).toEqual(call);
    expect(parseCallRecord("9-1-scan", JSON.stringify(call))).toEqual(call);
  });
  test("the graphql points a job used are read back, and a side that is not a count is dropped", () => {
    const text = JSON.stringify({ ...call, coreUsed: { start: 1, end: 4 }, graphqlUsed: { start: 20, end: "x" } });
    expect(parseCallRecord("9-1-scan", text)).toEqual({ ...call, coreUsed: { start: 1, end: 4 }, graphqlUsed: { start: 20 } });
  });
  test("quota readings are read back, and one that is not a reading is dropped", () => {
    const good = { token: "github.token", bucket: "core", at: "2026-01-01T00:00:00Z", limit: 77, remaining: 3 } as const;
    const limits = [good, { ...good, token: "x | y" }, { ...good, bucket: "a|b" }, { ...good, limit: "77" }, { ...good, at: "soon" }, null];
    expect(parseCallRecord("9-1-scan", JSON.stringify({ ...call, limits }))).toEqual({ ...call, limits: [good] });
    expect(parseCallRecord("9-1-scan", JSON.stringify({ ...call, limits: "none" }))).toEqual(call);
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
  test("a state that cannot be read is not a first collection", () => {
    expect(parseCollectState("{}")).toEqual({});
    expect(parseCollectState(JSON.stringify({ since: "2026-01-01T00:00:00Z" }))).toEqual({ since: "2026-01-01T00:00:00Z" });
    expect(parseCollectState(JSON.stringify({ since: "yesterday" }))).toBeUndefined();
    expect(parseCollectState(JSON.stringify({ since: 1 }))).toBeUndefined();
    expect(parseCollectState("{")).toBeUndefined();
  });
  test("a ledger file is named by the UTC day", () => {
    expect(ledgerPath(ledgerDay(Date.parse("2026-01-01T23:59:59Z")))).toBe("metrics/ledger/2026-01-01.json");
    expect(ledgerPath(ledgerDay(Date.parse("2026-01-02T08:30:00+09:00")))).toBe("metrics/ledger/2026-01-01.json");
  });
  test("the day is the calendar's, across month ends, leap days and centuries", () => {
    const days = ["1970-01-01", "2000-02-29", "2024-02-29", "2024-03-01", "2025-12-31", "2100-02-28", "2100-03-01", "2400-02-29"];
    for (const day of days) {
      const start = Date.parse(`${day}T00:00:00Z`);
      expect(ledgerDay(start), day).toBe(day);
      expect(ledgerDay(start + 86_399_999), day).toBe(day);
    }
    for (let ms = 0; ms < 5e12; ms += 7_777_777_777) expect(ledgerDay(ms)).toBe(new Date(ms).toISOString().slice(0, 10));
  });
});

describe("reconcile", () => {
  const files = [
    { path: tokenRecordPath("100"), content: JSON.stringify(tokens) },
    { path: callRecordPath("9-1-scan"), content: JSON.stringify(call) },
  ];

  test("folds the files into the ledger by key", () => {
    const out = reconcile(emptyLedger(), files);
    expect(out.ledger).toEqual({ tokens: { "100": tokens }, calls: { "9-1-scan": call } });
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

/**
 * What a report reads: no API, only the ledger's days and the files the patrol has not folded
 * in yet. Whether a ledger exists at all is what tells "not collected" apart from "none".
 */
describe("reportRecords", () => {
  const day = (tokensByKey: Record<string, unknown>, callsByKey: Record<string, unknown> = {}) =>
    JSON.stringify({ tokens: tokensByKey, calls: callsByKey });
  const other = { ...tokens, issue: 8, total: 99 };

  test("no day of the ledger is not collected, even with record files waiting", () => {
    const read = reportRecords([{ path: tokenRecordPath("5"), content: JSON.stringify(tokens) }]);
    expect(read.collected).toBe(false);
    expect(read.tokens).toEqual([tokens]);
  });

  test("the state alone is collected: a first collection that found nothing writes only that", () => {
    expect(reportRecords([{ path: COLLECT_STATE_PATH, content: "{}" }]).collected).toBe(true);
  });

  test("an empty day is collected, and holds nothing", () => {
    expect(reportRecords([{ path: ledgerPath("2026-01-01"), content: day({}) }])).toEqual({
      tokens: [],
      calls: [],
      collected: true,
      unreadable: [],
    });
  });

  test("the days are joined by key: a record in two days is one, every key of every day is there", () => {
    const read = reportRecords([
      { path: ledgerPath("2026-01-01"), content: day({ "5": tokens }, { "9-1-scan": call }) },
      { path: ledgerPath("2026-01-02"), content: day({ "5": { ...tokens, total: 7 }, "6": other }) },
    ]);
    // The earlier day's record is kept: the key is the comment, written once.
    expect(read.tokens).toEqual([tokens, other]);
    expect(read.calls).toEqual([call]);
  });

  test("the files not folded in yet are added; one the ledger holds is not counted twice", () => {
    const read = reportRecords([
      { path: ledgerPath("2026-01-01"), content: day({ "5": tokens }) },
      { path: tokenRecordPath("5"), content: JSON.stringify(tokens) },
      { path: tokenRecordPath("6"), content: JSON.stringify(other) },
      { path: callRecordPath("9-1-scan"), content: JSON.stringify(call) },
    ]);
    expect(read.tokens).toEqual([tokens, other]);
    expect(read.calls).toEqual([call]);
  });

  test("a day that cannot be read is named, and the other days are still read", () => {
    const read = reportRecords([
      { path: ledgerPath("2026-01-01"), content: "not json" },
      { path: ledgerPath("2026-01-02"), content: day({ "6": other }) },
      { path: tokenRecordPath("x"), content: JSON.stringify(tokens) },
    ]);
    expect(read.collected).toBe(true);
    expect(read.tokens).toEqual([other]);
    expect(read.unreadable).toEqual([ledgerPath("2026-01-01"), tokenRecordPath("x")]);
  });

  test("files beside the ledger are not days of it", () => {
    const read = reportRecords([
      { path: "metrics/ledger/README.md", content: "x" },
      { path: "metrics/report.md", content: "x" },
    ]);
    expect(read).toEqual({ tokens: [], calls: [], collected: false, unreadable: [] });
  });
});
