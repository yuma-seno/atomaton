import { describe, expect, test } from "bun:test";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { NOT_COLLECTED, classifyCall, recordsSection, rowsText, skillsUnder } from "./write-metrics-report.ts";
import { absorbComments } from "../../domain/record/collect.ts";
import { emptyLedger, ledgerPath, reportRecords } from "../../domain/record/metric-records.ts";
import { parseTokenLine, renderTokenLine } from "../../domain/record/token-line.ts";

/**
 * `skillsUnder` is the list the report subtracts the loaded skills from, so when it
 * comes back empty the report has nothing to call unused. It came back empty on every
 * run for as long as it asked git: the machinery is a release zip unpacked into
 * `${RUNNER_TEMP}/atomaton-machinery`, which is not a git repository, and `git
 * ls-files` over a path outside a repository lists nothing and says nothing.
 *
 * These are the two answers that must stay distinguishable -- a list, and not knowing
 * -- because the empty list in between is the one that reads as good news.
 */
describe("skillsUnder", () => {
  function tree(files: readonly string[]): string {
    const root = mkdtempSync(`${tmpdir()}/skills-`);
    for (const file of files) {
      const at = file.lastIndexOf("/");
      if (at > 0) mkdirSync(`${root}/${file.slice(0, at)}`, { recursive: true });
      writeFileSync(`${root}/${file}`, "# skill");
    }
    return root;
  }

  /**
   * The name is the directory's, not a path with a suffix taken off it. A run loads
   * `pipeline-setup`: the category is where the file lives, not part of what it is
   * called, and the loader rejects a `SKILL.md` whose `name` says otherwise.
   */
  test("names a skill by the directory its SKILL.md sits in", () => {
    const root = tree(["delivery/pipeline-setup/SKILL.md", "engineering/tdd/SKILL.md"]);
    expect(skillsUnder(root)).toEqual(["pipeline-setup", "tdd"]);
  });

  test("a directory that is not there is not an empty catalogue", () => {
    expect(skillsUnder(`${tmpdir()}/atomaton-no-such-skills-dir`)).toBeUndefined();
  });

  /**
   * The case that hid `delivery/pipeline-setup` at zero loads: a readable directory
   * holding nothing this recognises answers the same as an unreadable one. A deployed
   * tree always ships skills, so either way this looked in the wrong place.
   */
  test("a directory with no skill in it is not an empty catalogue either", () => {
    expect(skillsUnder(tree(["README.txt"]))).toBeUndefined();
    expect(skillsUnder(tree([]))).toBeUndefined();
  });

  /**
   * A loose `.md` is a file the loader ignores, so counting it here would list it as
   * never loaded, on every report, for as long as it exists. The resources beside a
   * `SKILL.md` are not skills either.
   */
  test("ignores a loose .md and the resources beside a SKILL.md", () => {
    const root = tree([
      "engineering/tdd/SKILL.md",
      "engineering/tdd/scripts/run.mjs",
      "engineering/tdd/assets/template.fodt",
      "engineering/notes.md",
      "README.txt",
    ]);
    expect(skillsUnder(root)).toEqual(["tdd"]);
  });
});

/**
 * Both branches are keyed on a tool's name, and a name this file gets wrong is silent:
 * the call is still counted, it just carries nothing.
 *
 * That is not hypothetical. The `act` branch read `endsWith("shell_execute")`, the name
 * the shell server used before it was renamed to `bash`, so no call ever set an act
 * again — `byAct` came back empty and the report simply lost its section on what the
 * guard argued about. Nothing failed, on either side of the rename.
 */
describe("classifyCall", () => {
  const args = (o: unknown) => JSON.stringify(o);

  test("a bash call is read for what the command was doing", () => {
    expect(classifyCall("bash", args({ command: "grep -rn foo src/" })).act).toBe("search");
    expect(classifyCall("bash", args({ command: "sed -n '1,40p' src/a.ts" })).act).toBe("open");
    expect(classifyCall("bash", args({ command: "echo x > file" })).act).toBe("edit");
    expect(classifyCall("bash", args({ command: "bun test" })).act).toBe("verify");
  });

  /**
   * The name as it was before the rename, kept here to say what the test is for. It must
   * NOT classify: a prefixed or renamed spelling matching means the equality has been
   * loosened back into the suffix test that went stale.
   */
  test("a name this server no longer has classifies nothing", () => {
    expect(classifyCall("shell_execute", args({ command: "grep -rn foo src/" })).act).toBeUndefined();
    expect(classifyCall("shell__bash", args({ command: "grep -rn foo src/" })).act).toBeUndefined();
  });

  /** atoma's own tool, so the core's prefix is straddled rather than spelled out. */
  test("load_skill is read for the skill, under any prefix", () => {
    expect(classifyCall("atoma_builtin__load_skill", args({ skill_name: "engineering/tdd" })).skill).toBe("engineering/tdd");
    expect(classifyCall("load_skill", args({ skill_name: "engineering/tdd" })).skill).toBe("engineering/tdd");
  });

  test("arguments that will not parse are a call with nothing in it", () => {
    expect(classifyCall("bash", "{not json")).toEqual({ act: "other" });
    expect(classifyCall("atoma_builtin__load_skill", "{not json")).toEqual({});
  });

  test("a tool that is neither carries nothing", () => {
    expect(classifyCall("create_pr", args({}))).toEqual({});
  });
});

/**
 * The report reads the tokens and the API calls from the ledger the patrol collects, and asks
 * GitHub nothing. Until the patrol has written a ledger, the report must say the figures are
 * not collected rather than show an empty section that reads as "no calls".
 */
describe("the tokens and the API calls, from the ledger", () => {
  const now = new Date("2026-01-01T12:30:00Z");
  const call = { runId: "9", attempt: "1", workflow: "Patrol", job: "scan", at: "2026-01-01T12:10:00Z", counts: { "pr view": 2 } };
  const ledger = (calls: Record<string, unknown>) => ({ path: ledgerPath("2026-01-01"), content: JSON.stringify({ tokens: {}, calls }) });

  test("with no ledger yet, the section says not collected, not that there are no records", () => {
    const section = recordsSection(reportRecords([]), now);
    expect(section).toContain("## GitHub API calls");
    expect(section).toContain(NOT_COLLECTED);
    expect(section).toContain("未回収");
    expect(section).not.toContain("No `gh` call records yet");
  });

  test("with a ledger, the calls it holds are in the section", () => {
    const section = recordsSection(reportRecords([ledger({ "9-1-scan": call })]), now);
    expect(section).not.toContain(NOT_COLLECTED);
    expect(section).toContain("### Last hour, all runs");
    expect(section).toContain("**Patrol**");
  });

  test("a file that could not be read is said, beside what could", () => {
    const section = recordsSection(reportRecords([ledger({ "9-1-scan": call }), { path: ledgerPath("2026-01-02"), content: "" }]), now);
    expect(section).toContain("**Patrol**");
    expect(section).toContain(`could not be read (${ledgerPath("2026-01-02")})`);
  });

  test("a branch that could not be read says so, not that the patrol has not collected", () => {
    const section = recordsSection({ tokens: [], calls: [], collected: false, unreadable: ["could not list metrics"] }, now);
    expect(section).not.toContain(NOT_COLLECTED);
    expect(section).toContain("could not be read (could not list metrics)");
  });

  /**
   * The old report cached its call records in `rows.json`, and the patrol's first collection
   * takes them from there. A report that rewrote the rows without them before that collection
   * would lose them, so they are carried until a ledger exists, and dropped after.
   */
  test("the rows carry the old call cache over until a ledger exists, and drop it after", () => {
    const previous = JSON.stringify({ sessions: [{ path: "old" }], ghCalls: [{ runId: "1" }] });
    expect(JSON.parse(rowsText([{ path: "new" }], reportRecords([]), previous))).toEqual({
      sessions: [{ path: "new" }],
      ghCalls: [{ runId: "1" }],
    });
    expect(JSON.parse(rowsText([{ path: "new" }], reportRecords([ledger({})]), previous))).toEqual({ sessions: [{ path: "new" }] });
    expect(JSON.parse(rowsText([], reportRecords([]), "not json"))).toEqual({ sessions: [] });
    expect(JSON.parse(rowsText([], reportRecords([]), undefined))).toEqual({ sessions: [] });
  });

  /**
   * What the report used to make of one comment, read straight off the API, against what it now
   * reads back from the ledger the collection wrote. Per comment id they must be the same record.
   */
  test("a comment's tokens read from the ledger are the ones the full read of the comments gave", () => {
    const apiComments = [
      { id: 101, issue_url: "https://api.github.com/repos/o/r/issues/2133", created_at: "2026-01-01T10:00:00Z",
        body: `done\n\n${renderTokenLine({ total: "1,234", prompt: "1,000", completion: "234", cached: "800" })}` },
      { id: 102, issue_url: "https://api.github.com/repos/o/r/issues/7", created_at: "2026-01-01T11:00:00Z",
        body: renderTokenLine({ total: "30", prompt: "20", completion: "10" }) },
      { id: 103, issue_url: "https://api.github.com/repos/o/r/issues/7", created_at: "2026-01-01T11:30:00Z", body: "no line here" },
    ];
    // The removed `tokensReported`, as it was.
    const fullRead = apiComments.flatMap((comment) => {
      const figures = parseTokenLine(comment.body);
      if (!figures) return [];
      return [{ issue: Number(/(\d+)$/.exec(comment.issue_url)?.[1] ?? 0), ...figures, at: comment.created_at }];
    });

    const today = emptyLedger();
    // The adapter's jq: `issue: (.issue_url | split("/") | last | tonumber)`.
    absorbComments(today, emptyLedger(), apiComments.map((c) => ({
      id: c.id, body: c.body, issue: Number(c.issue_url.split("/").at(-1)), createdAt: c.created_at,
    })));
    const read = reportRecords([{ path: ledgerPath("2026-01-01"), content: JSON.stringify(today) }]);

    expect(fullRead).toHaveLength(2);
    expect(read.tokens).toEqual(fullRead);
    expect(Object.keys(today.tokens)).toEqual(["101", "102"]);
  });
});
