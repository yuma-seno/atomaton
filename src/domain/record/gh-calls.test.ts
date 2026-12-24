import { describe, expect, test } from "bun:test";
import { buildGhCallRecord, ghCallLine, ghCallRecordLine, hourLabel, lastHour, type GhCallRecord, renderGhCalls, usageByHour, usageByRun, type LimitReading } from "./gh-calls.ts";
import { parseCallRecord } from "./metric-records.ts";

const rec = (o: Partial<GhCallRecord>): GhCallRecord => ({
  runId: "1", attempt: "1", workflow: "wf", job: "j", at: "2026-01-01T10:10:00Z", counts: {}, ...o,
});
const now = new Date("2026-01-01T10:30:00Z");
const records = [
  rec({ counts: { "pr view": 2 }, coreUsed: { start: 10, end: 15 }, graphqlUsed: { start: 100, end: 107 }, notModified: 4 }),
  rec({ job: "k", counts: { "api repos/:repo/issues/:n": 3 }, notModified: 1 }),
  rec({ runId: "2", workflow: "other", at: "2026-01-01T09:50:00Z", counts: { "pr view": 4 } }),
  rec({ runId: "3", at: "2026-01-01T07:00:00Z", counts: { "pr view": 7 } }),
];

describe("gh calls", () => {
  test("per run: totals, stage breakdown and core.used delta", () => {
    const [r1] = usageByRun(records);
    expect(r1!.total).toBe(5);
    expect(r1!.byStage["wf / j"]).toEqual({ "pr view": 2 });
    expect(r1!.byStage["wf / k"]).toEqual({ "api repos/:repo/issues/:n": 3 });
    expect(r1!.coreUsedDelta).toBe(5);
    expect(r1!.graphqlUsedDelta).toBe(7);
    expect(r1!.notModified).toBe(5);
    expect(usageByRun(records)[1]!.graphqlUsedDelta).toBeUndefined();
  });
  test("per hour sums every run by workflow", () => {
    const hours = usageByHour(records);
    expect(hours.map((h) => hourLabel(h.hour))).toEqual(["2026-01-01 07:00", "2026-01-01 09:00", "2026-01-01 10:00"]);
    expect(hourLabel(Date.parse("2024-02-29T23:30:00Z"))).toBe("2024-02-29 23:00");
    expect(hours[1]!.byWorkflow).toEqual({ other: { "pr view": 4 } });
    expect(hours[2]!.total).toBe(5);
    expect(hours[2]!.notModified).toBe(5);
    expect(hours[1]!.notModified).toBe(0);
  });
  test("last hour keeps only the last 60 minutes", () => {
    expect(lastHour(records, now).map((r) => r.runId)).toEqual(["1", "1", "2"]);
  });
  test("report shows last hour by workflow and endpoint, and stages per run", () => {
    const text = renderGhCalls(records, now).join("\n");
    expect(text).toContain("| wf | `pr view` | 2 |");
    expect(text).toContain("| other | `pr view` | 4 |");
    expect(text).toContain("| 1 | wf / j | `pr view` | 2 |");
    expect(text).toContain("| **1#1** |  |  | 5 | 5 | 5 | 7 |");
    expect(text).toContain("| 2026-01-01 10:00 | 1 | 5 | 5 |");
  });
  test("by run lists the latest 20 runs whatever order the records arrive in", () => {
    const newestFirst = Array.from({ length: 22 }, (_, i) =>
      rec({ runId: `r${22 - i}`, at: `2026-01-01T10:${String(22 - i).padStart(2, "0")}:00Z` }),
    );
    const text = renderGhCalls(newestFirst, now).join("\n");
    const listed = Array.from(text.matchAll(/\*\*r\d+#1\*\*/g), (m) => m[0]);
    expect(listed).toEqual(Array.from({ length: 20 }, (_, i) => `**r${i + 3}#1**`));
  });
  test("empty input renders an explanation", () => {
    expect(renderGhCalls([], now).join("\n")).toContain("No `gh` call records yet");
  });
});

describe("buildGhCallRecord", () => {
  const env = { GITHUB_RUN_ID: "9", GITHUB_RUN_ATTEMPT: "2", GITHUB_WORKFLOW: "Runner", GITHUB_JOB: "agent" };
  test("sums the counts of every process and names the job", () => {
    const lines = [
      ghCallLine({ counts: { "api rate_limit": 1, "pr view": 2 } }),
      ghCallLine({ counts: { "pr view": 3 } }),
    ];
    const record = buildGhCallRecord(lines, env, "2026-01-01T00:00:00.000Z");
    expect(record).toEqual({
      runId: "9", attempt: "2", workflow: "Runner", job: "agent", at: "2026-01-01T00:00:00.000Z",
      counts: { "api rate_limit": 1, "pr view": 5 },
    });
    expect(ghCallRecordLine(record)).toBe("[gh-calls] workflow=Runner job=agent total=6");
  });
  test("coreUsed takes start and end from separate lines", () => {
    const lines = [ghCallLine({ coreUsed: { start: 10 } }), ghCallLine({ counts: { "pr view": 1 } }), ghCallLine({ coreUsed: { end: 25 } })];
    expect(buildGhCallRecord(lines, env, "t").coreUsed).toEqual({ start: 10, end: 25 });
  });
  test("304s are summed across processes, and graphql.used is taken like coreUsed", () => {
    const lines = [
      ghCallLine({ coreUsed: { start: 10 }, graphqlUsed: { start: 100 } }),
      ghCallLine({ counts: { "api repos/:repo/issues/:n": 3 }, notModified: 2 }),
      ghCallLine({ counts: { "pr view": 1 }, notModified: 1 }),
      ghCallLine({ coreUsed: { end: 12 }, graphqlUsed: { end: 104 } }),
    ];
    const record = buildGhCallRecord(lines, env, "t");
    expect(record.notModified).toBe(3);
    expect(record.graphqlUsed).toEqual({ start: 100, end: 104 });
    expect(ghCallRecordLine(record)).toBe("[gh-calls] workflow=Runner job=agent total=4 not-modified=3 graphql=4");
  });
  test("no 304 and no graphql reading leave both out", () => {
    const record = buildGhCallRecord([ghCallLine({ counts: { a: 1 } })], env, "t");
    expect("notModified" in record).toBe(false);
    expect("graphqlUsed" in record).toBe(false);
  });
  test("graphqlUsed is kept beside coreUsed, from the same lines or separate ones", () => {
    const lines = [ghCallLine({ coreUsed: { start: 10 }, graphqlUsed: { start: 40 } }), ghCallLine({ graphqlUsed: { end: 55 } })];
    const record = buildGhCallRecord(lines, env, "t");
    expect(record.coreUsed).toEqual({ start: 10 });
    expect(record.graphqlUsed).toEqual({ start: 40, end: 55 });
    expect(buildGhCallRecord([ghCallLine({ coreUsed: { end: 1 } })], env, "t").graphqlUsed).toBeUndefined();
  });
  test("a torn or blank line is skipped, and no lines make an empty record", () => {
    expect(buildGhCallRecord(["", "{\"counts\":{\"a\":", ghCallLine({ counts: { a: 1 } })], env, "t").counts).toEqual({ a: 1 });
    const empty = buildGhCallRecord([], env, "t");
    expect(empty.counts).toEqual({});
    expect(empty.coreUsed).toBeUndefined();
  });
});

describe("by MCP tool", () => {
  const env = { GITHUB_RUN_ID: "9", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW: "Runner", GITHUB_JOB: "agent" };
  const at = "2026-01-01T00:30:00.000Z";
  const now = new Date("2026-01-01T01:00:00.000Z");
  const lines = [
    ghCallLine({ toolCall: "s/quiet" }),
    ghCallLine({ toolCall: "s/quiet" }),
    ghCallLine({ toolCall: "s/quiet" }),
    ghCallLine({ toolCall: "s/busy" }),
    ghCallLine({ toolCall: "s/busy" }),
    ghCallLine({ counts: { "api graphql": 2 }, tool: "s/busy" }),
    ghCallLine({ counts: { "pr view": 1 }, tool: "s/busy" }),
    ghCallLine({ counts: { "api rate_limit": 1 } }),
  ];
  /** The record as the report reads it back from the branch. */
  const stored = (record: GhCallRecord) => parseCallRecord("9-1-agent", JSON.stringify(record))!;
  const toolRows = (records: GhCallRecord[]) => {
    const out = renderGhCalls(records, now);
    return out.slice(out.indexOf("| tool | times called | API calls | per call | by endpoint |") + 2, out.indexOf("### Last hour, all runs") - 1);
  };

  test("each tool shows its calls, its API calls and their endpoints, the most API calls first", () => {
    const record = stored(buildGhCallRecord(lines, env, at));
    expect(toolRows([record, record])).toEqual([
      "| `s/busy` | 4 | 6 | 1.5 | `api graphql` 4, `pr view` 2 |",
      "| `s/quiet` | 6 | 0 | 0.0 |  |",
    ]);
  });
  test("the untrusted file adds tool calls only, in rows apart from the job's own file", () => {
    const untrusted = [
      ghCallLine({ toolCall: "s/shell" }),
      ghCallLine({ toolCall: "s/busy" }),
      ghCallLine({ toolCall: "s/busy" }),
      ghCallLine({ toolCall: "s/busy" }),
      ghCallLine({ toolCall: "s/a|b" }),
      ghCallLine({ counts: { forged: 99 }, tool: "s/shell", coreUsed: { end: 1 } }),
      "null",
    ];
    const record = buildGhCallRecord(lines, env, at, untrusted);
    // The same name in both files: the sub-run's calls stay, and the job's row is unchanged.
    expect(toolRows([stored(record)])).toEqual([
      "| `s/busy` | 2 | 3 | 1.5 | `api graphql` 2, `pr view` 1 |",
      "| `s/busy@untrusted` | 3 | 0 | 0.0 |  |",
      "| `s/quiet` | 3 | 0 | 0.0 |  |",
      "| `s/shell@untrusted` | 1 | 0 | 0.0 |  |",
    ]);
    expect(record.counts.forged).toBeUndefined();
    expect(record.coreUsed).toBeUndefined();
  });
  test("a record from before the tool field, or with a broken one, is still reported", () => {
    const old = buildGhCallRecord([ghCallLine({ counts: { "pr view": 1 } })], env, at);
    expect(renderGhCalls([stored(old)], now)).toContain("No tool call was recorded.");
    const broken = stored({ ...old, tools: { "s/x": { calls: "many" } } as unknown as GhCallRecord["tools"] });
    expect(broken.counts).toEqual({ "pr view": 1 });
    expect(broken.tools).toBeUndefined();
  });
});

describe("quotas", () => {
  const env = { GITHUB_RUN_ID: "1", GITHUB_RUN_ATTEMPT: "1", GITHUB_WORKFLOW: "wf", GITHUB_JOB: "j" };
  const reading = (at: string, remaining: number, o: Partial<LimitReading> = {}): LimitReading => ({
    token: "github.token", bucket: "core", at, limit: 77, remaining, ...o,
  });

  test("a job keeps the lowest remaining of each token and quota in each hour", () => {
    const lines = [
      ghCallLine({ limits: [reading("2026-01-01T09:10:00Z", 50)] }),
      ghCallLine({ limits: [reading("2026-01-01T09:20:00Z", 40), reading("2026-01-01T09:20:00Z", 60, { token: "ATOMATON_UPDATE_TOKEN" })] }),
      ghCallLine({ limits: [reading("2026-01-01T09:30:00Z", 45), reading("2026-01-01T10:00:00Z", 70)] }),
    ];
    expect(buildGhCallRecord(lines, env, "t").limits).toEqual([
      reading("2026-01-01T09:20:00Z", 40),
      reading("2026-01-01T09:20:00Z", 60, { token: "ATOMATON_UPDATE_TOKEN" }),
      reading("2026-01-01T10:00:00Z", 70),
    ]);
  });

  test("the report shows, per hour and quota, GitHub's limit and the lowest remaining", () => {
    const out = renderGhCalls([
      rec({ limits: [reading("2026-01-01T09:20:00Z", 40), reading("2026-01-01T10:05:00Z", 70)] }),
      rec({ runId: "2", limits: [reading("2026-01-01T09:40:00Z", 30), reading("2026-01-01T09:40:00Z", 4, { token: "ATOMATON_UPDATE_TOKEN", bucket: "graphql", limit: 88 })] }),
    ], now).join("\n");
    expect(out).toContain("### Quotas by hour");
    const table = out.split("### Quotas by hour")[1]!.split("###")[0]!.split("\n").filter((line) => line.startsWith("|"));
    const cells = (line: string) => line.split("|").slice(1, -1).map((c) => c.trim());
    const header = cells(table[0]!);
    const row = (hour: string) => Object.fromEntries(cells(table.find((l) => l.includes(hour))!).map((c, i) => [header[i], c]));
    expect(row("2026-01-01 09:00")).toMatchObject({
      "github.token core": "30 / 77",
      "github.token graphql": "unknown",
      "github.token search": "unknown",
      "ATOMATON_UPDATE_TOKEN core": "unknown",
      "ATOMATON_UPDATE_TOKEN graphql": "4 / 88",
    });
    expect(row("2026-01-01 10:00")).toMatchObject({ "github.token core": "70 / 77", "ATOMATON_UPDATE_TOKEN graphql": "unknown" });
  });
});
