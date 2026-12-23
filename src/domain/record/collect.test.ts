import { describe, expect, test } from "bun:test";
import {
  type ListedArtifact,
  absorbCachedCalls,
  absorbComments,
  absorbFiles,
  artifactRecord,
  heldDays,
  heldKeys,
  listingEnds,
  listingFrom,
  nextSince,
  pickArtifacts,
  readStart,
} from "./collect.ts";
import { callRecordPath, emptyLedger, tokenRecordPath } from "./metric-records.ts";
import { renderTokenLine } from "./token-line.ts";

const HOUR = 3_600_000;
const t0 = Date.parse("2026-01-02T00:30:00Z");
const iso = (ms: number) => new Date(ms).toISOString();
const call = { runId: "9", attempt: "1", workflow: "Patrol", job: "scan", at: "2026-01-01T00:00:00Z", counts: { "pr view": 2 } };
const artifact = (name: string, at: number, runId?: number, id = 1): ListedArtifact => ({
  id,
  name,
  createdAt: iso(at),
  runId: runId ?? Number(/^gh-calls-(\d+)/.exec(name)?.[1]),
});

describe("where a read starts", () => {
  test("a since more than a day back reads from a day back, and says so", () => {
    expect(readStart(iso(t0 - 30 * HOUR), t0)).toEqual({ since: t0 - 24 * HOUR, clamped: true });
    expect(readStart(iso(t0 - 2 * HOUR), t0)).toEqual({ since: t0 - 2 * HOUR, clamped: false });
    expect(readStart(undefined, t0)).toEqual({ clamped: false });
  });
  test("the listing reads an hour behind the start, and a first one as far back as the cache", () => {
    expect(listingFrom(t0 - 2 * HOUR, t0)).toBe(t0 - 3 * HOUR);
    expect(listingFrom(undefined, t0)).toBe(t0 - 7 * HOUR);
  });
});

describe("where a listing ends", () => {
  const from = t0 - 3 * HOUR;
  test("a page with one artifact newer than the start does not end it, however old the rest", () => {
    const page = [artifact("gh-calls-1-1-a", from - 5 * HOUR), artifact("gh-calls-2-1-a", from + 1)];
    expect(listingEnds(page, false, from)).toBe(false);
  });
  test("a page all older than the start ends it", () => {
    expect(listingEnds([artifact("gh-calls-1-1-a", from - 1)], false, from)).toBe(true);
  });
  test("the last page ends it", () => {
    expect(listingEnds([artifact("gh-calls-1-1-a", t0)], true, from)).toBe(true);
    expect(listingEnds([], false, from)).toBe(true);
  });
});

describe("which ledger days are read", () => {
  test("every day back to a day and an hour before the collection", () => {
    expect(heldDays(t0)).toEqual(["2025-12-31", "2026-01-01", "2026-01-02"]);
    expect(heldDays(Date.parse("2026-01-02T12:00:00Z"))).toEqual(["2026-01-01", "2026-01-02"]);
  });
});

describe("absorbing", () => {
  test("a record file goes into today, unless an earlier day holds its key", () => {
    const earlier = emptyLedger();
    earlier.calls["9-1-scan"] = call;
    const today = emptyLedger();
    const out = absorbFiles(today, earlier, [
      { path: callRecordPath("9-1-scan"), content: JSON.stringify({ ...call, job: "other" }) },
      { path: callRecordPath("10-1-scan"), content: JSON.stringify(call) },
      { path: tokenRecordPath("55"), content: JSON.stringify({ issue: 3, total: 3, prompt: 2, completion: 1 }) },
      { path: callRecordPath("11-1-scan"), content: "not json" },
    ]);
    expect(out.added).toBe(2);
    expect(Object.keys(today.calls)).toEqual(["10-1-scan"]);
    expect(today.calls["10-1-scan"]?.runId).toBe("10");
    expect(Object.keys(today.tokens)).toEqual(["55"]);
    expect(earlier.calls["9-1-scan"]?.job).toBe("scan");
    expect(out.folded.sort()).toEqual([callRecordPath("10-1-scan"), callRecordPath("9-1-scan"), tokenRecordPath("55")].sort());
    expect(out.rejected).toEqual([callRecordPath("11-1-scan")]);
  });

  test("a result comment's token line is kept by comment id, once", () => {
    const earlier = emptyLedger();
    earlier.tokens["1"] = { issue: 1, total: 1, prompt: 1, completion: 0 };
    const today = emptyLedger();
    const line = renderTokenLine({ total: "1,200", prompt: "1,000", completion: "200", cached: "800" });
    const comment = (id: number, body: string) => ({
      id,
      body,
      issue: 42,
      createdAt: "2026-01-01T10:00:00Z",
    });
    const added = absorbComments(today, earlier, [
      comment(1, line),
      comment(2, `done\n\n${line}`),
      comment(3, "no tokens here"),
      comment(2, line),
    ]);
    expect(added).toBe(1);
    expect(today.tokens).toEqual({
      "2": { issue: 42, total: 1200, prompt: 1000, completion: 200, cached: 800, at: "2026-01-01T10:00:00Z" },
    });
  });

  test("the report's cache comes in with the artifact id in the key, so a matrix's jobs stay apart", () => {
    const today = emptyLedger();
    const rows = JSON.stringify({
      ghCalls: [
        { ...call, job: "checks", artifactId: 501 },
        { ...call, job: "checks", artifactId: 502 },
        { ...call, job: "checks", artifactId: 502 },
        { ...call, job: "checks" },
        { ...call, job: "checks", artifactId: 503, counts: { x: -1 } },
      ],
    });
    expect(absorbCachedCalls(today, emptyLedger(), rows)).toEqual({ added: 2, dropped: 2 });
    expect(Object.keys(today.calls).sort()).toEqual(["9-1-checks-a501", "9-1-checks-a502"]);
    expect(absorbCachedCalls(emptyLedger(), emptyLedger(), "{")).toEqual({ added: 0, dropped: 0 });
  });

  test("what any day holds is one view", () => {
    const a = emptyLedger();
    a.calls.x = call;
    const b = emptyLedger();
    b.tokens.y = { issue: 1, total: 1, prompt: 1, completion: 0 };
    expect(Object.keys(heldKeys([a, b]).calls)).toEqual(["x"]);
    expect(Object.keys(heldKeys([a, b]).tokens)).toEqual(["y"]);
  });
});

describe("picking artifacts", () => {
  const from = t0 - 3 * HOUR;
  test("an artifact whose key the ledger holds is not downloaded again", () => {
    const held = emptyLedger();
    held.calls["9-1-scan"] = call;
    const picked = pickArtifacts(held, [artifact("gh-calls-9-1-scan", t0), artifact("gh-calls-10-1-scan", t0)], from);
    expect(picked.take.map((p) => p.key)).toEqual(["10-1-scan"]);
  });
  test("an artifact the report's cache was read from is not downloaded again under its own key", () => {
    const held = emptyLedger();
    absorbCachedCalls(held, emptyLedger(), JSON.stringify({ ghCalls: [{ ...call, artifactId: 77 }] }));
    const picked = pickArtifacts(held, [artifact("gh-calls-9-1-scan", t0, 9, 77), artifact("gh-calls-9-1-other", t0, 9, 78)], from);
    expect(picked.take.map((p) => p.artifact.id)).toEqual([78]);
  });
  test("an artifact named for another run is refused", () => {
    const picked = pickArtifacts(emptyLedger(), [artifact("gh-calls-9-1-scan", t0, 10)], from);
    expect(picked.take).toEqual([]);
    expect(picked.refused.map((a) => a.name)).toEqual(["gh-calls-9-1-scan"]);
  });
  test("older than the window, named without a key, or listed twice: not taken", () => {
    const picked = pickArtifacts(
      emptyLedger(),
      [
        artifact("gh-calls-9-1-scan", from - 1),
        artifact("gh-calls-scan", t0, 9),
        artifact("gh-calls-10-1-scan", t0, 10, 1),
        artifact("gh-calls-10-1-scan", t0, 10, 2),
      ],
      from,
    );
    expect(picked.take.map((p) => p.artifact.id)).toEqual([1]);
  });
  test("past the limit, artifacts are left unread", () => {
    const listed = [1, 2, 3].map((n) => artifact(`gh-calls-${n}-1-scan`, t0 - n));
    const picked = pickArtifacts(emptyLedger(), listed, from, 2);
    expect(picked.take.map((p) => p.key)).toEqual(["1-1-scan", "2-1-scan"]);
    expect(picked.unread.map((a) => a.name)).toEqual(["gh-calls-3-1-scan"]);
  });
  test("an artifact is a record only if it holds one file, and that file is one", () => {
    expect(artifactRecord("9-1-scan", [JSON.stringify(call)])?.runId).toBe("9");
    expect(artifactRecord("9-1-scan", [JSON.stringify(call), JSON.stringify(call)])).toBeUndefined();
    expect(artifactRecord("9-1-scan", ["{}"])).toBeUndefined();
    expect(artifactRecord("9-1-scan", [])).toBeUndefined();
  });
});

describe("where the next collection starts", () => {
  test("a read that did not finish leaves since where it was", () => {
    const since = t0 - 2 * HOUR;
    expect(nextSince({ since, t0, complete: false, unread: [] })).toEqual({ since, givenUp: [] });
    expect(nextSince({ since: undefined, t0, complete: false, unread: [] })).toEqual({ since: undefined, givenUp: [] });
  });
  test("one that did starts the next just before it began", () => {
    expect(nextSince({ since: undefined, t0, complete: true, unread: [] }).since).toBe(t0 - 5 * 60_000);
  });
  test("an artifact left unread holds it back, unless it is more than a day old", () => {
    const recent = artifact("gh-calls-1-1-a", t0 - 3 * HOUR);
    const old = artifact("gh-calls-2-1-a", t0 - 25 * HOUR);
    expect(nextSince({ since: undefined, t0, complete: true, unread: [recent, old] })).toEqual({
      since: t0 - 3 * HOUR,
      givenUp: [old],
    });
  });
});
