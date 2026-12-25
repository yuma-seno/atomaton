import { PARENT_ISSUE_TAG } from "./github/tags.ts";
/**
 * adapters.test.ts — direct tests for adapter functions that lost a standalone
 * CLI entry point during the "system" refactor (their logic was absorbed into
 * what is now src/adapters/ and is called directly, via import, by every caller
 * instead of a subprocess spawn -- see aggregation.ts's doc comment).
 *
 * At the root of `src/adapters/` rather than inside one of its folders because
 * it reaches across them: `mcp/`, `github/` and `atoma/`. A test that spans a
 * boundary belongs above it.
 *
 * Since these are plain functions (no `main()`/CLI), each test spawns a
 * tiny generated shim script that imports and calls the target function,
 * reusing the SAME fake-`gh`-via-PATH test harness used for real CLI
 * scripts (src/entrypoints/machinery/testing/harness.ts) -- subprocess isolation is
 * required here, not just convenient: mutating process.env.PATH/
 * FAKE_GH_RESPONSES and calling a gh()-shelling function in the SAME
 * long-lived bun:test process has previously given wrong results (a
 * documented gotcha -- see git history), so every test that needs a faked
 * `gh` MUST spawn a fresh subprocess, never call such a function in-process.
 */
import { describe, expect, test } from "bun:test";
import { unknownToolMessage } from "../adapters/mcp/mcp-tool.ts";
import { nothingToCommit } from "../adapters/github/gh.ts";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { hermeticEnv, linkHistoryRule, makeConfigDir, runWithFakeGh, type FakeGhRule, importable } from "../entrypoints/machinery/testing/harness.ts";
import { LAUNCH_GATE_DONE_TAG, LAUNCH_GATE_TAG } from "../adapters/github/tags.ts";
import { extractImageUrls, sniffMimeType } from "../adapters/github/issue-images.ts";
import { recordBody } from "./github/launch-gate-thread.ts";
import { looksTransient } from "../adapters/github/gh.ts";

// The modules these shims import all live one folder down, in `github/`. Spelled
// from this file rather than from the working directory, because a shim is written
// to a temp directory and resolves its imports from there.
const GITHUB_DIR = join(import.meta.dir, "github");

/** Writes a temp .ts file containing `code` and returns its absolute path. */
function makeShim(code: string): { file: string; dir: string } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-lib-shim-"));
  const file = join(dir, "shim.ts");
  writeFileSync(file, code);
  return { file, dir };
}

/**
 * The siblings come from GitHub's own sub-issue links now, with their labels in the
 * same request — the `atomaton:parent=N in:body` search is gone, along with the tag
 * it read. See `adapters/github/parent-issue.ts`.
 *
 * "Launched" is read from each child's thread now, not the `atomaton/launched` label,
 * so every child the count looks at needs a comment read answered. A child with a
 * dispatch marker was launched; one with an empty thread was not.
 */
describe("sibling-check.ts countOpenSiblings", () => {
  const SUB_ISSUE = ["atomaton/sub-issue"];
  /** One child, as its own history answers: its title, state and labels, and that it sits under #5. */
  const child = (
    number: number,
    state: string,
    labels: string[] = SUB_ISSUE,
    history: { events?: unknown[]; comments?: { createdAt: string; body: string; author?: { __typename: string; login: string } }[] } = {},
  ) => ({
    number,
    state,
    labels,
    ...history,
  });
  /**
   * The links `issueLinks(5)` reads: its own query names the candidates, and the replay
   * reads #5's history (a root) and one batched history answer for the candidates.
   */
  const links = (...children: ReturnType<typeof child>[]): FakeGhRule[] => {
    const repository: Record<string, unknown> = {};
    for (const c of children) {
      const rule = linkHistoryRule(c.number, 5, { title: `#${c.number}`, state: c.state, labels: c.labels, events: c.events, comments: c.comments });
      Object.assign(repository, JSON.parse(rule.stdout ?? "{}").data.repository);
    }
    return [
      {
        match: ["graphql", "number=5"],
        stdout: JSON.stringify({
          data: {
            repository: {
              issueOrPullRequest: {
                __typename: "Issue",
                subIssues: { nodes: children.map((c) => ({ number: c.number })) },
              },
            },
          },
        }),
      },
      linkHistoryRule(5, null),
      ...(children.length === 0
        ? []
        : [
            {
              match: ["graphql", `n${children[0]!.number}: issueOrPullRequest(number: ${children[0]!.number})`],
              stdout: JSON.stringify({ data: { repository } }),
            },
          ]),
    ];
  };

  /**
   * A child's thread: dispatched by an agent (`launched`), dispatched by somebody who is
   * not one (`"by-hand"`), or never dispatched at all (`false`).
   *
   * The three are the distinction #1283 rests on — `atomaton:dispatched-by` is written
   * only by a dispatch another agent made, so a bare marker is a person's or the
   * machinery's run.
   */
  const thread = (number: number, launched: boolean | "by-hand"): FakeGhRule => ({
    match: ["api", `issues/${number}/comments`],
    stdout:
      launched === false
        ? "[]"
        : JSON.stringify([
            {
              id: 1,
              body:
                launched === "by-hand"
                  ? "<!-- atomaton:dispatch=engineer -->"
                  : "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
              user: { type: "Bot" },
            },
          ]),
  });

  function count(options: string, rules: FakeGhRule[]): string {
    const configDir = makeConfigDir({});
    const { file, dir } = makeShim(`
      import { countOpenSiblings } from "${importable(join(GITHUB_DIR, "sibling-check.ts"))}";
      console.log(countOpenSiblings(${options}));
    `);
    try {
      return runWithFakeGh(file, [], { cwd: configDir, rules }).stdout.trim();
    } finally {
      rmSync(configDir, { recursive: true, force: true });
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("counts the open, launched sub-issues", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [
        ...links(child(10, "OPEN"), child(11, "OPEN")),
        thread(10, true),
        thread(11, true),
        reports(),
      ]),
    ).toBe("2");
  });

  /** A launch held for CI counts as working; once a person's stop settles it, it does not. */
  describe("a launch-gate record on the parent", () => {
    const record = { id: "g1", sha: "abc1234", by: "atomaton", reds: 0, tasks: [{ issue: 10, agent: "engineer" }, { issue: 11, agent: "engineer" }] };
    const parentThread = (...bodies: string[]): FakeGhRule => ({
      match: ["api", "issues/5/comments"],
      stdout: JSON.stringify(bodies.map((body, index) => ({ id: index + 1, body, user: { type: "Bot" } }))),
    });
    const held = LAUNCH_GATE_TAG.write(record);
    const stopped = LAUNCH_GATE_DONE_TAG.write({ id: "g1", outcome: "stopped", reds: 0 });
    test("is counted while it waits for CI", () => {
      expect(count(`{ repo: "owner/repo", parent: 5 }`, [...links(), parentThread(held)])).toBe("2");
    });
    test("is not counted once a stop settled it", () => {
      expect(count(`{ repo: "owner/repo", parent: 5 }`, [...links(), parentThread(held, stopped)])).toBe("0");
    });
  });

  /** The sub-issue link is the parent-child edge; a label is display only (#1703). */
  test("counts a launched sub-issue that wears no label", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [
        ...links(child(10, "OPEN", [])),
        thread(10, true),
        reports(),
      ]),
    ).toBe("1");
  });

  /** Replayed, not read off GitHub's present link: a person's link made after work started is no child. */
  test("a sub-issue a person linked after it started is not counted", () => {
    const person = { __typename: "ParentIssueAddedEvent", createdAt: "2026-03-01T00:00:00Z", actor: { __typename: "User", login: "someone" }, parent: { number: 5 } };
    const started = { createdAt: "2026-02-01T00:00:00Z", body: "<!-- atomaton:dispatch=engineer -->", author: { __typename: "Bot", login: "github-actions" } };
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [
        ...links(child(10, "OPEN", SUB_ISSUE, { events: [person], comments: [started] })),
        thread(10, true),
        reports(),
      ]),
    ).toBe("0");
  });

  /** The close's own judge reads the same replayed children: a person's late link does not hold the close. */
  test("siblingsHoldingClose ignores a sub-issue a person linked after it started", () => {
    const person = { __typename: "ParentIssueAddedEvent", createdAt: "2026-03-01T00:00:00Z", actor: { __typename: "User", login: "someone" }, parent: { number: 5 } };
    const started = { createdAt: "2026-02-01T00:00:00Z", body: "<!-- atomaton:dispatch=engineer -->", author: { __typename: "Bot", login: "github-actions" } };
    const configDir = makeConfigDir({});
    const { file, dir } = makeShim(`
      import { siblingsHoldingClose } from "${importable(join(GITHUB_DIR, "sibling-check.ts"))}";
      console.log(JSON.stringify(siblingsHoldingClose({ repo: "owner/repo", parent: 5 })));
    `);
    try {
      const r = runWithFakeGh(file, [], {
        cwd: configDir,
        rules: [...links(child(10, "OPEN", [], { events: [person], comments: [started] })), thread(10, "by-hand"), reports()],
      });
      expect(JSON.parse(r.stdout.trim())).toEqual({ unlaunched: [], startedElsewhere: [] });
    } finally {
      rmSync(configDir, { recursive: true, force: true });
      rmSync(dir, { recursive: true, force: true });
    }
  });

  test("prints 0 when no siblings are open", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [
        ...links(child(10, "CLOSED"), child(11, "CLOSED")),
      ]),
    ).toBe("0");
  });

  /**
   * #1283: work stays with whoever started it. A child a person started by hand is
   * running on their account — its close does not wake this parent
   * (`adapters/aggregation.ts` reads the same fact) — so counting it here would hold the
   * parent's aggregation on a completion that will never come.
   */
  test("a sub-issue a person started does not block the count", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [
        ...links(child(10, "OPEN"), child(11, "OPEN")),
        thread(10, "by-hand"),
        thread(11, true),
        reports(),
      ]),
    ).toBe("1");
  });

  /**
   * The narrowness is deliberate and predates this change: a sub-issue nobody has
   * dispatched yet -- a later phase in a dependency-ordered plan -- must not block the
   * atomaton, or the count never reaches zero.
   */
  test("a sub-issue that was never launched does not block the count", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [...links(child(10, "OPEN")), thread(10, false), reports()]),
    ).toBe("0");
  });

  /** The parent's thread, with completion reports standing on it. */
  const reports = (...children: number[]): FakeGhRule => ({
    match: ["api", "issues/5/comments"],
    stdout: JSON.stringify(
      children.map((child, index) => ({
        id: 900 + index,
        body:
          "<!-- atomaton:llm-context=include -->\n<details><summary>Report</summary>\n\n" +
          `**Sub-issue #${child}**\n\nWhat it did.\n\n</details>`,
        user: { type: "Bot" },
      })),
    ),
  });

  /** #2060: the child's close is what finishes it. */
  test("a child still open blocks the count though it posted its completion report", () => {
    expect(
      count(`{ repo: "owner/repo", parent: 5 }`, [...links(child(10, "OPEN")), thread(10, true), reports(10)]),
    ).toBe("1");
  });

  /**
   * This number decides whether the atomaton is re-invoked. The parent's thread holds the
   * launches held for CI, so one nobody could read must not be counted as holding none.
   */
  test("a parent's thread that could not be read throws rather than counting zero", () => {
    const configDir = makeConfigDir({});
    const { file, dir } = makeShim(`
      import { countOpenSiblings } from "${importable(join(GITHUB_DIR, "sibling-check.ts"))}";
      console.log(countOpenSiblings({ repo: "owner/repo", parent: 5 }));
    `);
    try {
      const r = runWithFakeGh(file, [], {
        cwd: configDir,
        rules: [
          ...links(child(10, "OPEN")),
          thread(10, true),
          { match: ["api", "issues/5/comments"], code: 1, stdout: "gh: server error" },
        ],
      });
      expect(r.status).not.toBe(0);
      expect(r.stdout.trim()).toBe("");
    } finally {
      rmSync(configDir, { recursive: true, force: true });
      rmSync(dir, { recursive: true, force: true });
    }
  });

  /**
   * The reader the two gates above rest on, asked on its own (#1283).
   *
   * Three answers, and each one decides something: an agent's launch marker makes the
   * child the parent's to wait for and to accept, a bare marker says somebody else
   * started it, and a thread nobody can read throws rather than answering "not ours" —
   * a read that failed must never be the quiet answer here.
   */
  test("wasLaunchedByAgentOn tells an agent's launch from a person's", () => {
    const launched = (rules: FakeGhRule[]): { status: number | null; out: string; err: string } => {
      const configDir = makeConfigDir({});
      const { file, dir } = makeShim(`
        import { wasLaunchedByAgentOn } from "${importable(join(GITHUB_DIR, "thread.ts"))}";
        console.log(wasLaunchedByAgentOn("owner/repo", 10));
      `);
      try {
        const r = runWithFakeGh(file, [], { cwd: configDir, rules });
        return { status: r.status, out: r.stdout.trim(), err: r.stderr };
      } finally {
        rmSync(configDir, { recursive: true, force: true });
        rmSync(dir, { recursive: true, force: true });
      }
    };

    expect(launched([thread(10, true)]).out).toBe("true");
    expect(launched([thread(10, "by-hand")]).out, "a bare marker is somebody else's run").toBe("false");
    expect(launched([{ match: ["api", "issues/10/comments"], stdout: "[]" }]).out, "never started").toBe("false");

    const failed = launched([{ match: ["api", "issues/10/comments"], code: 1, stdout: "gh: server error" }]);
    expect(failed.status, "a read that failed is not the answer 'nobody started it'").not.toBe(0);
    expect(failed.out).toBe("");
  });

  test("links that could not be read throw rather than counting zero", () => {
    const configDir = makeConfigDir({});
    const { file, dir } = makeShim(`
      import { countOpenSiblings } from "${importable(join(GITHUB_DIR, "sibling-check.ts"))}";
      console.log(countOpenSiblings({ repo: "owner/repo", parent: 5 }));
    `);
    try {
      const r = runWithFakeGh(file, [], {
        cwd: configDir,
        rules: [{ match: ["graphql"], code: 1, stdout: "boom" }],
      });
      expect(r.status).not.toBe(0);
      expect(r.stdout.trim()).toBe("");
    } finally {
      rmSync(configDir, { recursive: true, force: true });
      rmSync(dir, { recursive: true, force: true });
    }
  });

  /**
   * A launch held for CI counts its tasks as working, because nothing else would keep the
   * parent from concluding over children it has not handed out. When the CI it waits for
   * is stranded — dead with no verdict — nothing will ever settle it, and counting it
   * stops the parent from being woken to collect the children it already has.
   */
  describe("a launch held for CI", () => {
    const record = {
      id: "g1",
      sha: "abc1234",
      by: "atomaton",
      reds: 0,
      tasks: [{ issue: 20, agent: "engineer" }, { issue: 21, agent: "engineer" }],
    };
    const heldThread: FakeGhRule = {
      match: ["api", "issues/5/comments"],
      stdout: JSON.stringify([{ id: 1, body: recordBody(record, "Waiting for CI."), user: { type: "Bot" } }]),
    };
    const minutesAgo = (m: number): string => new Date(Date.now() - m * 60_000).toISOString();
    const ciRuns = (...runs: Record<string, unknown>[]): FakeGhRule => ({
      match: ["api", "head_sha=abc1234"],
      stdout: JSON.stringify({ workflow_runs: runs }),
    });
    const jobsOf = (id: number, total: number): FakeGhRule => ({
      match: ["api", `actions/runs/${id}/jobs`],
      stdout: JSON.stringify({ total_count: total, jobs: [] }),
    });
    const held = (...rules: FakeGhRule[]): string =>
      count(`{ repo: "owner/repo", parent: 5 }`, [...links(), heldThread, ...rules]);
    const queued = (id: number, minutes: number) => ({ id, status: "queued", conclusion: null, created_at: minutesAgo(minutes) });

    test("is not working when its CI sat queued with no jobs", () => {
      expect(held(ciRuns(queued(77, 30)), jobsOf(77, 0))).toBe("0");
    });

    test("is not working when its CI was cancelled", () => {
      expect(held(ciRuns({ id: 77, status: "completed", conclusion: "cancelled", created_at: minutesAgo(30) }))).toBe("0");
    });

    test("is working while its CI is queued with jobs, waiting for a runner", () => {
      expect(held(ciRuns(queued(77, 30)), jobsOf(77, 1))).toBe("2");
    });

    test("is working when its CI has no verdict yet because it is young", () => {
      expect(held(ciRuns(queued(77, 2)))).toBe("2");
    });

    test("is working when the CI runs could not be read", () => {
      expect(held({ match: ["api", "head_sha=abc1234"], code: 1, stdout: "gh: server error" })).toBe("2");
    });

    test("is working when its CI finished with a verdict", () => {
      expect(held(ciRuns({ id: 77, status: "completed", conclusion: "success", created_at: minutesAgo(30) }))).toBe("2");
    });
  });
});

describe("agent-name.ts", () => {
  test("accepts a bare lowercase name and rejects everything a shell would reinterpret", async () => {
    const { isAgentName } = await import("../domain/work/agent-name.ts");
    for (const valid of ["engineer", "atomaton", "e", "code-reviewer", "agent2"]) {
      expect(isAgentName(valid), valid).toBe(true);
    }
    for (const invalid of [
      "",
      "Engineer",
      "2fast",
      "-leading",
      "with space",
      "engineer implement the thing",
      'engineer"; id; #',
      "engineer$(id)",
      "../../etc/passwd",
      "engineer\nreviewer",
    ]) {
      expect(isAgentName(invalid), invalid).toBe(false);
    }
  });

  // The pattern is embedded in a bash `[[ =~ ]]` test in the generated runner
  // workflow and in three tag regexes, so it has to stay a plain character
  // class: no anchors, no groups, no escapes that only mean something to one of
  // those three engines.
  test("is exported as a bare pattern body the bash and tag consumers can embed", async () => {
    const { AGENT_NAME_PATTERN } = await import("../domain/work/agent-name.ts");
    expect(AGENT_NAME_PATTERN).toBe("[a-z][a-z0-9-]*");
  });
});

describe("tags.ts", () => {
  // Pure, no `gh` involved -- safe to test in-process directly.
  test("PARENT_ISSUE_TAG round-trips with the canonical numeric format", async () => {
    const { PARENT_ISSUE_TAG } = await import("../adapters/github/tags.ts");
    const written = PARENT_ISSUE_TAG.write(42);
    expect(written).toBe("<!-- atomaton:parent-issue=42 -->");
    expect(PARENT_ISSUE_TAG.read(`intro\n${written}\nmore text`)).toBe(42);
    expect(PARENT_ISSUE_TAG.read("<!-- atomaton:parent-issue=#42 -->")).toBeUndefined();
  });

  /**
   * The issue-to-issue half of this edge is not a tag any more — GitHub's own
   * sub-issue link is, and `adapters/github/parent-issue.ts` is the reader. `readAnyParentTag`
   * went with it: with one tag left there is nothing to choose between.
   */
  test("the issue-to-issue parent tag is gone", async () => {
    const tags = (await import("../adapters/github/tags.ts")) as Record<string, unknown>;
    expect(tags.PARENT_TAG).toBeUndefined();
    expect(tags.readAnyParentTag).toBeUndefined();
  });

  test("AGGREGATED_TAG idempotency marker", async () => {
    const { AGGREGATED_TAG } = await import("../adapters/github/tags.ts");
    const marker = AGGREGATED_TAG.write(9);
    expect(marker).toBe("<!-- atomaton:aggregated=9 -->");
    expect(AGGREGATED_TAG.has(`some comment\n${marker}`)).toBe(true);
    expect(AGGREGATED_TAG.has("some other comment")).toBe(false);
  });

  test("LLM_CONTEXT_TAG marks human-visible notifications for exclusion", async () => {
    const { LLM_CONTEXT_TAG } = await import("../adapters/github/tags.ts");
    const marker = LLM_CONTEXT_TAG.write("exclude");
    expect(marker).toBe("<!-- atomaton:llm-context=exclude -->");
    expect(LLM_CONTEXT_TAG.read(`${marker}\nAtomaton: operation started.`)).toBe("exclude");
  });
});

describe("mcp-tool schema helpers", () => {
  test("positiveInt accepts a number and its string form, rejecting non-integers", async () => {
    const { positiveInt } = await import("../adapters/mcp/mcp-tool.ts");
    const schema = positiveInt("issue number");

    expect(schema.parse(185)).toBe(185);
    expect(schema.parse("185")).toBe(185);

    for (const bad of ["abc", "", 0, -1, 1.5, "1.5", null, {}]) {
      expect(schema.safeParse(bad).success).toBe(false);
    }
  });

  test("stringArray accepts an array and wraps a bare string", async () => {
    const { stringArray } = await import("../adapters/mcp/mcp-tool.ts");
    const schema = stringArray("label names");

    expect(schema.parse(["a", "b"])).toEqual(["a", "b"]);
    expect(schema.parse("a")).toEqual(["a"]);

    for (const bad of [5, [1], null, {}]) {
      expect(schema.safeParse(bad).success).toBe(false);
    }
  });

  /**
   * The synonym table is gone, and these hold the line that made removing it safe.
   *
   * It folded `issue_number`, `pr_number`, `pull_number` and `pull_request_number`
   * into `number`, and `name` into `branch`, before the strict schema saw the call.
   * Only `issue_number` was ever observed. The tools name their arguments the way a
   * model reaches for them now — `issue_number` on an issue tool, `pull_number` on a
   * pull request one — so there is nothing left to fold.
   */
  describe("a strict schema is the whole mechanism", () => {
    const tool = async () => {
      const { defineMcpTool, positiveInt, z } = await import("../adapters/mcp/mcp-tool.ts");
      return defineMcpTool({
        name: "probe",
        description: "probe",
        schema: z.object({ issue_number: positiveInt("n").optional(), from: positiveInt("f").optional() }),
        handler: (a) => JSON.stringify(a),
      });
    };

    test("the declared name is taken as it is", async () => {
      const t = await tool();
      const { text } = await t.call({ issue_number: 42 });
      expect(JSON.parse(text)).toEqual({ issue_number: 42 });
    });

    /**
     * The point strictness exists for: a MISSPELLING is a different call and must not
     * succeed. `form` for `from` returned the default window and the agent read it as
     * the range it had asked for.
     */
    test("a misspelling is refused", async () => {
      const t = await tool();
      await expect(t.call({ issue_number: 1, form: 3 })).rejects.toThrow(/form/);
    });

    /** And a name nothing declares is refused rather than quietly renamed. */
    test("a synonym for a declared name is refused, not folded", async () => {
      const t = await tool();
      for (const spelling of ["number", "pr_number", "pull_number", "pull_request_number"]) {
        await expect(t.call({ [spelling]: 42 }), spelling).rejects.toThrow(new RegExp(spelling));
      }
    });

    test("the advertised schema says so, so the constraint reaches the model first", async () => {
      const t = await tool();
      expect(JSON.stringify(t.tool.inputSchema)).toContain("additionalProperties");
    });
  });

  // A lenient runtime must not cost us a precise contract: zod-to-json-schema
  // silently emits `{}` for schemas built the wrong way (see mcp-tool.ts's
  // header), which would leave the model with no shape at all to follow.
  test("helpers still advertise a precise JSON Schema", async () => {
    const { positiveInt, stringArray } = await import("../adapters/mcp/mcp-tool.ts");
    const { zodToJsonSchema } = await import("zod-to-json-schema");

    const numberSchema = zodToJsonSchema(positiveInt("issue number"), {
      target: "jsonSchema7",
      $refStrategy: "none",
    }) as Record<string, unknown>;
    expect(numberSchema.type).toBe("integer");
    expect(numberSchema.description).toBe("issue number");

    const labelsSchema = zodToJsonSchema(stringArray("label names"), {
      target: "jsonSchema7",
      $refStrategy: "none",
    }) as Record<string, any>;
    expect(labelsSchema.type).toBe("array");
    expect(labelsSchema.items.type).toBe("string");
  });
});

/**
 * `resolveBranch` answers "which branch is this run on", and every route has to
 * answer with a branch.
 *
 * It used to hand back whatever git printed. On a detached HEAD that is git's own
 * pseudo-entry, `(HEAD detached at pull/802/head)` -- `--format` does not suppress
 * it -- and `commit_and_push` passed it straight to `git push -u origin <that>`,
 * which answered `fatal: invalid refspec`. Two runs lost their commits to it (#247,
 * #803): an agent reading a raw git failure concludes the tool is broken, not that
 * its checkout has no branch to publish.
 *
 * A real repository, because the question is what git says -- the pseudo-entry is
 * git's output and a faked `git` would only assert this file's own idea of it.
 */
describe("branch-placement.ts resolveBranch", () => {
  function git(cwd: string, ...args: string[]): string {
    return execFileSync("git", args, { cwd, encoding: "utf8", env: hermeticEnv() }).trim();
  }

  /** A repository with one commit on a real branch, and git identity configured. */
  function makeRepo(): { root: string; repo: string } {
    const root = mkdtempSync(join(tmpdir(), "atomaton-resolve-branch-"));
    const repo = join(root, "repo");
    git(root, "init", "--initial-branch=main", repo);
    git(repo, "config", "user.name", "Atomaton Test");
    git(repo, "config", "user.email", "atomaton@example.com");
    writeFileSync(join(repo, "value.txt"), "one\n");
    git(repo, "add", "value.txt");
    git(repo, "commit", "-m", "initial");
    return { root, repo };
  }

  /** Calls `resolveBranch` in a subprocess whose cwd is `cwd`, and reports which way it went. */
  function resolveIn(cwd: string, env: Record<string, string>): { ok?: string; error?: string } {
    const { file, dir } = makeShim(`
      import { resolveBranch } from "${importable(join(GITHUB_DIR, "branch-placement.ts"))}";
      try {
        console.log(JSON.stringify({ ok: resolveBranch() }));
      } catch (e) {
        console.log(JSON.stringify({ error: (e as Error).message }));
      }
    `);
    try {
      return JSON.parse(runWithFakeGh(file, [], { cwd, env }).stdout.trim()) as { ok?: string; error?: string };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  test("BRANCH naming a real branch is the answer", () => {
    const { root, repo } = makeRepo();
    try {
      git(repo, "branch", "atomaton/issue-808");
      expect(resolveIn(repo, { BRANCH: "atomaton/issue-808" }).ok).toBe("atomaton/issue-808");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("on a real branch, HEAD names it", () => {
    const { root, repo } = makeRepo();
    try {
      expect(resolveIn(repo, { BRANCH: "" }).ok).toBe("main");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  /**
   * The `--points-at` route exists for exactly this: a detached HEAD that genuinely
   * sits at a branch tip, where the branch is the name the work belongs on. It must
   * keep answering, or the fix for the pseudo-entry would break the case the route
   * was written for. (`main` is deleted here so that only one branch points at the
   * commit -- with several, which one answers is git's listing order, and the route
   * is a fallback rather than a place to resolve that.)
   */
  test("a detached HEAD at a branch tip still answers with that branch", () => {
    const { root, repo } = makeRepo();
    try {
      git(repo, "branch", "atomaton/issue-808");
      git(repo, "checkout", "--detach", "HEAD");
      git(repo, "branch", "-D", "main");
      // The pseudo-entry is printed here too, and is what must be skipped.
      const listing = git(repo, "branch", "--format=%(refname:short)", "--points-at=HEAD").split("\n");
      expect(listing[0]).toStartWith("(");
      expect(listing).toContain("atomaton/issue-808");
      expect(resolveIn(repo, { BRANCH: "" }).ok).toBe("atomaton/issue-808");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  /**
   * The reported failure, reproduced: a checkout detached at a fetched pull-request
   * head, with no local branch pointing at it -- what a `pr` run has. `git branch
   * --points-at HEAD` prints `(HEAD detached at pull/802/head)` and nothing else,
   * and that description used to be returned as though it were a branch name.
   */
  test("a detached-HEAD description is never returned, and the refusal names the state", () => {
    const { root, repo } = makeRepo();
    try {
      git(repo, "update-ref", "refs/remotes/pull/802/head", git(repo, "rev-parse", "HEAD"));
      git(repo, "checkout", "--detach", "refs/remotes/pull/802/head");
      // No local branch at this commit, so the pseudo-entry is all git prints.
      git(repo, "branch", "-D", "main");
      expect(git(repo, "branch", "--format=%(refname:short)", "--points-at=HEAD")).toBe(
        "(HEAD detached at pull/802/head)",
      );

      const r = resolveIn(repo, { BRANCH: "HEAD" });
      expect(r.ok, "the pseudo-entry was returned as a branch name").toBeUndefined();
      // What the agent needs to know: this run has no branch to push. Not a refspec
      // error, which reads as the tool being broken.
      expect(r.error).toContain("detached checkout with no local branch");
      expect(r.error).toContain("no branch to push");
      expect(r.error).not.toContain("refspec");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  /** `BRANCH` is set by the runner, so a stale or wrong value must not be trusted either. */
  test("a BRANCH value that is not a local branch falls through to git", () => {
    const { root, repo } = makeRepo();
    try {
      expect(resolveIn(repo, { BRANCH: "atomaton/issue-808" }).ok, "a branch that does not exist").toBe("main");
      expect(resolveIn(repo, { BRANCH: "(HEAD detached at pull/802/head)" }).ok).toBe("main");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  test("no branch at all, and no BRANCH: the refusal rather than an empty string", () => {
    const { root, repo } = makeRepo();
    try {
      git(repo, "checkout", "--detach", "HEAD");
      git(repo, "branch", "-D", "main");
      const r = resolveIn(repo, { BRANCH: "" });
      expect(r.ok).toBeUndefined();
      expect(r.error).toContain("no branch to push");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  /** An issue run's first commit makes the branch, so the refusal must not say the work is unpublishable. */
  test("on an issue run the refusal points at commit_and_push; on a pull request run it does not", () => {
    const { root, repo } = makeRepo();
    try {
      git(repo, "checkout", "--detach", "HEAD");
      git(repo, "branch", "-D", "main");
      const issue = resolveIn(repo, { BRANCH: "", TYPE: "issue", NUMBER: "808" }).error;
      expect(issue).toContain("Call commit_and_push first");
      expect(issue).not.toContain("cannot publish");
      expect(resolveIn(repo, { BRANCH: "", TYPE: "pr", NUMBER: "802" }).error).toContain("cannot publish");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("issue-branches.ts collectIssueBranches", () => {
  /** Two branches of issue 12, as `matching-refs` reports them: a name and its tip. */
  const TIPS = { first: "a".repeat(40), second: "b".repeat(40) };
  const REFS = JSON.stringify([
    { ref: "refs/heads/atomaton/issue-12", object: { sha: TIPS.first } },
    { ref: "refs/heads/atomaton/issue-12-2", object: { sha: TIPS.second } },
  ]);

  function run(rules: FakeGhRule[]) {
    const configDir = makeConfigDir({});
    const { file, dir } = makeShim(`
      import { collectIssueBranches } from "${importable(join(GITHUB_DIR, "issue-branches.ts"))}";
      console.log(JSON.stringify(collectIssueBranches("owner/repo", 12)));
    `);
    try {
      return runWithFakeGh(file, [], { cwd: configDir, rules });
    } finally {
      rmSync(configDir, { recursive: true, force: true });
      rmSync(dir, { recursive: true, force: true });
    }
  }

  /** What `gh api repos/.../pulls?head=owner:<branch>` prints for one merged pull request. */
  const mergedPr = (sha: string, mergeCommit?: string) =>
    JSON.stringify([
      { merged_at: "2026-01-01T00:00:00Z", head: { sha }, ...(mergeCommit ? { merge_commit_sha: mergeCommit } : {}) },
    ]);

  // The merged flag decides whether a run resumes a branch or starts a new one,
  // and asking for it by head branch is what keeps that answer correct in a
  // repository with more pull requests than one page holds -- scanning the
  // repository's own list would read anything older than the first page as
  // unmerged and resume a branch whose commits are already released.
  test("asks about merged state per head branch, never as one repository-wide list", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-12"], stdout: REFS },
      { match: ["head=owner:atomaton/issue-12-2"], stdout: "[]" },
      { match: ["head=owner:atomaton/issue-12"], stdout: mergedPr(TIPS.first) },
    ]);

    expect(JSON.parse(r.stdout.trim())).toEqual({
      known: true,
      branches: [
        { name: "atomaton/issue-12", ordinal: 1, merged: true },
        { name: "atomaton/issue-12-2", ordinal: 2, merged: false },
      ],
    });
    for (const call of r.ghCalls) {
      const pulls = call.find((arg) => arg.includes("/pulls?"));
      if (pulls) expect(pulls).toContain("head=owner:");
    }
  });

  /**
   * The reported defect (#476). A parent issue's branch carries its children's merges
   * and outlives them, so it can still be the delivery of the whole aggregate after an
   * earlier pull request from the same name landed part of it. Reading "a pull request
   * from this branch merged" as "this branch's work is delivered" answered *merged* for
   * a tip nobody had delivered, the parent's aggregation run found nothing to resume,
   * it started on the base branch — and `create_pr` then had a head equal to its base
   * and could not open the pull request that delivers the branch at all.
   */
  test("a branch that moved on after a merged pull request is not merged", () => {
    const landed = "c".repeat(40);
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-12"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: TIPS.first } }]) },
      { match: ["head=owner:atomaton/issue-12"], stdout: mergedPr(landed) },
    ]);

    expect(JSON.parse(r.stdout.trim())).toEqual({
      known: true,
      branches: [{ name: "atomaton/issue-12", ordinal: 1, merged: false }],
    });
  });

  /**
   * The other half of the same rule. A landing leaves two commits: the one delivered
   * from the branch, and the merge commit it created on the base. Either can be the
   * tip — the merge commit's own parents are the base and `head.sha`, so a ref can
   * reach it without a pull request ever being made from that tip. Asking only about
   * `head.sha` reads such a branch as undelivered, resumes it, and the run finds
   * nothing to deliver and no pull request it can open — #476's dead end from the
   * opposite side. Real case: `atomaton/issue-418` at `7f6ce012`, PR #419's merge
   * commit, delivered from `87e54a9`.
   *
   * Note what this does NOT license: a parent branch whose children have landed
   * INTO it must still read unmerged, and does, because those children's pull
   * requests name the child as head and never appear in this branch's response.
   */
  test("a branch whose tip is the merge commit a pull request from it created is merged", () => {
    const delivered = "c".repeat(40);
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-12"], stdout: JSON.stringify([{ ref: "refs/heads/atomaton/issue-12", object: { sha: TIPS.first } }]) },
      { match: ["head=owner:atomaton/issue-12"], stdout: mergedPr(delivered, TIPS.first) },
    ]);

    expect(JSON.parse(r.stdout.trim())).toEqual({
      known: true,
      branches: [{ name: "atomaton/issue-12", ordinal: 1, merged: true }],
    });
  });

  /**
   * Not `[]`. The two callers want opposite things from an unread list: the one
   * that RESUMES a branch may safely start from the base, and the one that NAMES a
   * new branch would otherwise pick `atomaton/issue-12` while `-2` already exists.
   * Saying which answer this is, is what lets them differ.
   */
  test("says it could not read the list, rather than reporting no branches", () => {
    const r = run([{ match: ["matching-refs"], code: 1 }]);
    const read = JSON.parse(r.stdout.trim());
    expect(read.known).toBe(false);
    expect(read.why).toContain("could not list the branches");
  });

  test("treats a branch whose pull requests cannot be read as unmerged", () => {
    const r = run([
      { match: ["matching-refs/heads/atomaton/issue-12"], stdout: REFS },
      { match: ["head=owner:atomaton/issue-12"], code: 1 },
    ]);
    const read = JSON.parse(r.stdout.trim());
    expect(read.branches[0].merged).toBe(false);
  });
});

describe("issue-images.ts extractImageUrls", () => {
  test("finds a markdown image", () => {
    const urls = extractImageUrls("see ![shot](https://github.com/user-attachments/assets/abc) here");
    expect(urls).toEqual(["https://github.com/user-attachments/assets/abc"]);
  });

  // People paste this spelling when they want to set a width.
  test("finds an html image", () => {
    expect(extractImageUrls('<img src="https://example.com/a.png" width="400">')).toEqual([
      "https://example.com/a.png",
    ]);
  });

  test("returns nothing for a body with no image", () => {
    expect(extractImageUrls("just text, and a [link](https://example.com)")).toEqual([]);
  });

  test("keeps each url once", () => {
    const body = "![a](https://x/1.png)\n![b](https://x/1.png)";
    expect(extractImageUrls(body)).toEqual(["https://x/1.png"]);
  });

  // A body with thirty screenshots would otherwise put thirty images into every
  // later inference of that run.
  test("caps how many it takes", () => {
    const body = Array.from({ length: 9 }, (_, i) => `![](https://x/${i}.png)`).join("\n");
    expect(extractImageUrls(body).length).toBe(4);
  });
});

describe("issue-images.ts sniffMimeType", () => {
  const bytes = (...b: number[]) => new Uint8Array([...b, ...Array(12).fill(0)]);

  // The case that made this necessary: GitHub serves an attachment from
  // `user-attachments/assets/<uuid>`, which has no extension. A real one turned
  // out to be a JPEG, and the URL said nothing.
  test("reads the format from the bytes, not the name", () => {
    expect(sniffMimeType(bytes(0xff, 0xd8, 0xff, 0xe0))).toBe("image/jpeg");
    expect(sniffMimeType(bytes(0x89, 0x50, 0x4e, 0x47))).toBe("image/png");
    expect(sniffMimeType(bytes(0x47, 0x49, 0x46, 0x38))).toBe("image/gif");
  });

  test("recognises webp by both of its markers", () => {
    const webp = new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0x57, 0x45, 0x42, 0x50]);
    expect(sniffMimeType(webp)).toBe("image/webp");
    // RIFF alone is a container, not necessarily an image.
    expect(sniffMimeType(new Uint8Array([0x52, 0x49, 0x46, 0x46, 1, 2, 3, 4, 0, 0, 0, 0]))).toBe("");
  });

  // Better to skip an attachment than to announce a format that is not there.
  test("says nothing for bytes that are not a known image", () => {
    expect(sniffMimeType(bytes(0x25, 0x50, 0x44, 0x46))).toBe("");
    expect(sniffMimeType(new Uint8Array())).toBe("");
  });
});

/**
 * A failure from the far end is not an answer, and the difference decides whether a
 * run dies.
 *
 * One `HTTP 504` on a pull request lookup ended a run -- the reviewer never
 * started, and a red check appeared for a defect in neither the code nor the
 * machinery. What must NOT be retried matters just as much: a 404 is an answer, and
 * retrying it would turn a clear failure into three of them.
 */
describe("gh.ts looksTransient", () => {
  const failure = (stderr: string) => ({ code: 1, stdout: "", stderr });

  test("the far end failing is not an answer", () => {
    expect(looksTransient(failure("gh: HTTP 504")), "the failure that ended a run on #427").toBe(true);
    expect(looksTransient(failure("gh: HTTP 502 Bad Gateway"))).toBe(true);
    expect(looksTransient(failure("HTTP 429 rate limit exceeded")), "429 asks for a wait").toBe(true);
    expect(looksTransient(failure("dial tcp: i/o timeout"))).toBe(true);
    expect(looksTransient(failure("unexpected EOF"))).toBe(true);
  });

  test("a refusal IS an answer, and repeating the question does not change it", () => {
    expect(looksTransient(failure("gh: Not Found (HTTP 404)"))).toBe(false);
    expect(looksTransient(failure("gh: HTTP 403 Resource not accessible by integration"))).toBe(false);
    expect(looksTransient(failure("gh: HTTP 422 Validation Failed"))).toBe(false);
    expect(looksTransient(failure("unknown flag: --nope"))).toBe(false);
  });

  // A status code, not any digits that begin with one.
  test("reads a status code and not a longer number that starts with one", () => {
    expect(looksTransient(failure("gh: HTTP 500"))).toBe(true);
    expect(looksTransient(failure("gh: HTTP 5001"))).toBe(false);
  });
});

/**
 * The measured failure this fixes: an agent called `shell__execute`, was told
 * only `Unknown: execute`, and made the same mistake three times. The one place that
 * knew the right name was the dispatch map, and nothing asked it.
 */
describe("what a server says about a tool it does not have", () => {
  test("the near miss comes first, because that is what happened", () => {
    const message = unknownToolMessage("execute", ["shell_execute"]);
    expect(message).toContain("Did you mean 'shell_execute'?");
    expect(message.indexOf("Did you mean")).toBeLessThan(message.indexOf("Available"));
  });

  test("with no near miss, the list is still there", () => {
    const message = unknownToolMessage("nonsense", ["read_file", "write_file"]);
    expect(message).not.toContain("Did you mean");
    expect(message).toContain("Available: read_file, write_file.");
  });

  test("the name that was asked for is named, so a log says which call failed", () => {
    expect(unknownToolMessage("execute", ["shell_execute"])).toContain("'execute'");
  });

  /** Two candidates contain the name; guessing one of them would be worse than both. */
  test("several near misses are all offered", () => {
    const message = unknownToolMessage("read", ["read_file", "read_media_file", "write_file"]);
    expect(message).toContain("'read_file' or 'read_media_file'");
  });
});

/**
 * `git commit` with a clean tree exits non-zero, and `commit_and_push` treated that
 * as a failure and stopped -- skipping the push that still had work to do. It cost 23
 * recorded failures, and in the sessions where the agent had committed through the
 * shell first, it meant the commit never reached origin.
 */
describe("nothingToCommit", () => {
  const result = (stdout: string, stderr = "") => ({ code: 1, stdout, stderr });

  test("recognises a clean tree", () => {
    expect(nothingToCommit(result("On branch atomaton/issue-104\nnothing to commit, working tree clean"))).toBe(true);
  });

  test("recognises unstaged changes that were never added", () => {
    expect(nothingToCommit(result("no changes added to commit (use \"git add\")"))).toBe(true);
  });

  /** A real failure must stay a failure, or a broken hook would look like a clean tree. */
  test("a hook rejecting the commit is not a clean tree", () => {
    expect(nothingToCommit(result("", "pre-commit hook failed"))).toBe(false);
  });
});

/**
 * The question this asks GitHub decides which numbers it can answer for.
 *
 * It asked `issue(number:)`, which resolves only an issue: a pull request's number came
 * back null with a NOT_FOUND error, so every caller passing one got empty links and a
 * message that read like GitHub being unwell. Measured against the live API — "Could
 * not resolve to an Issue with the number of 826" for a pull request that exists and is
 * merged.
 */
describe("issue-links.ts issueLinks", () => {
  function links(payload: unknown, first: FakeGhRule[] = []) {
    const { file, dir } = makeShim(`
      import { issueLinks } from "${importable(join(GITHUB_DIR, "issue-links.ts"))}";
      console.log(JSON.stringify(issueLinks("owner/repo", 826)));
    `);
    try {
      // The query names the candidates; each one's title, state and place are its own
      // history's answer, so a rule per answer goes before the generic one (first match wins).
      const issue = (payload as { data?: { repository?: { issueOrPullRequest?: { __typename?: string; subIssues?: { nodes: { number: number; title: string; state: string; stateReason?: string }[] } } | null } } })
        .data?.repository?.issueOrPullRequest;
      const kids = issue?.__typename === "Issue" ? (issue.subIssues?.nodes ?? []) : [];
      const histories: FakeGhRule[] = [];
      if (issue?.__typename === "Issue") histories.push(linkHistoryRule(826, null));
      if (kids.length > 0) {
        const repository: Record<string, unknown> = {};
        for (const k of kids) {
          const rule = linkHistoryRule(k.number, 826, { title: k.title, state: k.state, stateReason: k.stateReason ?? null });
          Object.assign(repository, JSON.parse(rule.stdout ?? "{}").data.repository);
        }
        histories.push({
          match: ["graphql", `n${kids[0]!.number}: issueOrPullRequest(number: ${kids[0]!.number})`],
          stdout: JSON.stringify({ data: { repository } }),
        });
      }
      const r = runWithFakeGh(file, [], {
        rules: [...first, ...histories, { match: ["api", "graphql"], stdout: JSON.stringify(payload) }],
      });
      return JSON.parse(r.stdout || "{}") as {
        parent?: { number: number; state?: string };
        children: { number: number; state?: string }[];
        pullRequests: { number: number; state?: string }[];
        unavailable?: string;
      };
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  /**
   * The defect, as a pull request meets it. A pull request has no parent field and no
   * sub-issues; what it has is the issue it closes, which is its parent in the sense
   * `domain/work/work-tree.ts` means — a pull request is a leaf.
   */
  test("a pull request's number answers with the issue it closes", () => {
    const result = links({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "PullRequest",
            closingIssuesReferences: { nodes: [{ number: 803, title: "parent", state: "CLOSED" }] },
          },
        },
      },
    });
    expect(result.parent?.number).toBe(803);
    expect(result.children).toEqual([]);
    expect(result.pullRequests).toEqual([]);
    // The half that made this hard to see: empty links with no `unavailable` read as
    // "this really has none", which is what a reviewer acted on.
    expect(result.unavailable).toBeUndefined();
  });

  test("an issue still answers with its children and its pull requests", () => {
    const result = links({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            parent: null,
            subIssues: { nodes: [{ number: 807, title: "child", state: "CLOSED" }] },
            closedByPullRequestsReferences: {
              nodes: [{ number: 826, title: "pr", state: "MERGED", merged: true, body: "" }],
            },
            timelineItems: { nodes: [] },
          },
        },
      },
    });
    expect(result.children.map((c) => c.number)).toEqual([807]);
    expect(result.pullRequests.map((p) => p.number)).toEqual([826]);
  });

  /**
   * A pull request GitHub neither links nor cross-references is found in the repository's
   * open list, by its tag (#2351).
   */
  describe("the open pull request list", () => {
    const tagged = (number: number, parent: number) => ({
      number,
      title: "pr",
      state: "OPEN",
      merged: false,
      body: PARENT_ISSUE_TAG.write(parent),
    });
    const page = (nodes: unknown[], next?: string) => ({
      pageInfo: { hasNextPage: next !== undefined, endCursor: next ?? null },
      nodes,
    });
    const issueListing = (pullRequests: unknown) => ({
      data: {
        repository: {
          issueOrPullRequest: {
            __typename: "Issue",
            subIssues: { nodes: [] },
            closedByPullRequestsReferences: { nodes: [] },
            timelineItems: { nodes: [] },
          },
          pullRequests,
        },
      },
    });

    test("a pull request tagged for the issue is one of its pull requests", () => {
      const result = links(issueListing(page([tagged(900, 826), tagged(901, 5)])));
      expect(result.pullRequests.map((p) => [p.number, p.state])).toEqual([[900, "open"]]);
    });

    test("the list is read past its first page", () => {
      const second: FakeGhRule = {
        match: ["graphql", "after=page-2"],
        stdout: JSON.stringify({ data: { repository: { pullRequests: page([tagged(900, 826)]) } } }),
      };
      const result = links(issueListing(page([], "page-2")), [second]);
      expect(result.pullRequests.map((p) => p.number)).toEqual([900]);
    });

    /** Half a list cannot say that nothing is open. */
    test("a later page that cannot be read leaves the links unavailable", () => {
      const second: FakeGhRule = { match: ["graphql", "after=page-2"], code: 1, stderr: "gh: could not reach GitHub" };
      const result = links(issueListing(page([], "page-2")), [second]);
      expect(result.unavailable ?? "").toContain("could not reach GitHub");
    });
  });

  /** A number that names nothing is its own answer, and not an empty set of links. */
  test("a number that is neither says so rather than answering empty", () => {
    const result = links({ data: { repository: { issueOrPullRequest: null } } });
    expect(result.unavailable).toContain("was not found");
  });

  /**
   * How a node ended, which is the question `state` used to be unable to answer.
   *
   * It held GitHub's own word, so a closed issue read as `closed` whether somebody
   * finished it or decided against it, and a closed pull request read as `closed`
   * whether it merged or was dropped. Those are opposite outcomes, and the reader
   * that wanted the difference had to go back to GitHub for it — or, in the pull
   * request's case, read a second field that was set here and never read anywhere.
   *
   * `stateReason` is in the query for this. Nothing asked GitHub for it before.
   */
  describe("how a node ended", () => {
    const issueWith = (nodes: unknown[], prs: unknown[] = []) =>
      links({
        data: {
          repository: {
            issueOrPullRequest: {
              __typename: "Issue",
              parent: null,
              subIssues: { nodes },
              closedByPullRequestsReferences: { nodes: prs },
              timelineItems: { nodes: [] },
            },
          },
        },
      });

    test("an issue closed as completed landed", () => {
      const result = issueWith([{ number: 1, title: "c", state: "CLOSED", stateReason: "COMPLETED" }]);
      expect(result.children[0]?.state).toBe("done");
    });

    test("an issue closed as not planned was dropped", () => {
      const result = issueWith([{ number: 1, title: "c", state: "CLOSED", stateReason: "NOT_PLANNED" }]);
      expect(result.children[0]?.state).toBe("abandoned");
    });

    /** The work moved elsewhere, which is still not landing here. */
    test("an issue closed as a duplicate was dropped", () => {
      const result = issueWith([{ number: 1, title: "c", state: "CLOSED", stateReason: "DUPLICATE" }]);
      expect(result.children[0]?.state).toBe("abandoned");
    });

    /**
     * GitHub's own default for a close with nothing said. Reading a silent close as
     * abandonment would relabel every issue finished before the field existed.
     */
    test("an issue closed with no reason given landed", () => {
      const result = issueWith([{ number: 1, title: "c", state: "CLOSED" }]);
      expect(result.children[0]?.state).toBe("done");
    });

    test("an open issue is open, whatever reason is attached", () => {
      const result = issueWith([{ number: 1, title: "c", state: "OPEN", stateReason: "REOPENED" }]);
      expect(result.children[0]?.state).toBe("open");
    });

    test("a merged pull request landed", () => {
      const result = issueWith([], [{ number: 9, title: "p", state: "MERGED", merged: true, body: "" }]);
      expect(result.pullRequests[0]?.state).toBe("done");
    });

    /**
     * The case the old shape could not express at all: closed and unmerged read as
     * `closed`, exactly like the merged one beside it. A pull request carries no
     * `stateReason`, so reading it the way an issue is read would call every
     * abandoned one delivered — which is why the two kinds are mapped separately.
     */
    test("a pull request closed without merging was dropped", () => {
      const result = issueWith([], [{ number: 9, title: "p", state: "CLOSED", merged: false, body: "" }]);
      expect(result.pullRequests[0]?.state).toBe("abandoned");
    });
  });
});
