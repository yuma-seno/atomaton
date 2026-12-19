import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mostRecentAgent } from "./resolve-resume-agent.ts";
import { AGENT_TAG, DISPATCH_TAG } from "../../adapters/github/tags.ts";
import type { Comment } from "../../adapters/github/thread.ts";
import { runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

let nextId = 1;

/** A comment the machinery wrote: a result comment, a dispatch marker, a notice. */
const machine = (body: string): Comment => ({ id: nextId++, body, user: { type: "Bot" } });

/** A comment a person wrote — by default somebody who can write, the only kind whose command counts. */
const human = (body: string, member = true): Comment => ({
  id: nextId++,
  body,
  user: { type: "User", login: member ? "alice" : "outsider" },
});

const from = (agent: string) => machine(`${AGENT_TAG.write(agent)}\nwork happened`);
/** The permission answer: `alice` can write, nobody else can. */
const canWrite = (login: string | undefined) => login === "alice";

const asked = (agent: string) => human(`/${agent}`);
const dispatched = (agent: string) => machine(`${DISPATCH_TAG.write(agent)}\nAtomaton: \`${agent}\` starting on this issue.`);

/** The thread on #5, as `gh` answers it: whole comment objects, newest last. */
function thread(comments: Comment[]): FakeGhRule {
  return {
    match: ["repos/o/r/issues/5/comments"],
    stdout: JSON.stringify(comments),
  };
}

/** A thread that could not be read: `gh` exited non-zero, so nothing says anything. */
const UNREADABLE: FakeGhRule = {
  match: ["repos/o/r/issues/5/comments"],
  code: 1,
  stdout: '{"message":"Not Found"}',
};

/**
 * Run the script the way `!resume`'s workflow step runs it, and keep the two things a
 * caller acts on: the `agent` step output, and every comment that reached the issue.
 */
function resume(rules: FakeGhRule[]): { status: number | null; stderr: string; agent: string; posted: string[] } {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-resume-"));
  try {
    const out = join(dir, "out");
    writeFileSync(out, "");
    const r = runWithFakeGh(scriptPath("resolve-resume-agent.ts"), ["--number", "5"], {
      env: { GITHUB_REPOSITORY: "o/r", GITHUB_OUTPUT: out },
      // A comment post is answered so a case that wrongly makes one fails on the
      // assertions below rather than on a fake with no rule for it.
      rules: [...rules, { match: ["issue comment"], stdout: "" }],
    });
    return {
      status: r.status,
      stderr: r.stderr,
      agent: readFileSync(out, "utf8").match(/^agent=(.*)$/m)?.[1] ?? "",
      posted: r.ghCalls
        .filter((argv) => argv.slice(0, 2).join(" ") === "issue comment")
        .map((argv) => argv[argv.indexOf("--body") + 1] ?? ""),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("resolve-resume-agent.ts", () => {
  // An issue worked by an atomaton and then an engineer must resume the
  // engineer. Reading in chronological order would resume whoever went first, for
  // the whole life of the issue.
  test("takes the agent from the most recent comment that names one", () => {
    expect(mostRecentAgent([from("atomaton"), human("a human comment"), from("engineer")], canWrite)).toBe("engineer");
  });

  test("skips comments that name no agent", () => {
    expect(mostRecentAgent([from("engineer"), human("looks good to me"), human("+1")], canWrite)).toBe("engineer");
  });

  test("finds nothing on an issue no agent has run on", () => {
    expect(mostRecentAgent([human("please look at this"), machine("")], canWrite)).toBe("");
    expect(mostRecentAgent([], canWrite)).toBe("");
  });

  // The defect this fallback fixes: an atomaton that decomposes work ends by
  // calling `launch_sub_agent`, which is a session-ending tool -- so it posts no
  // result comment and leaves no `atomaton:agent`. The request that started it is
  // the only record, and the aggregation gate reads this to re-invoke the parent.
  test("falls back to the request when the run left no result comment", () => {
    expect(mostRecentAgent([asked("atomaton"), machine("Atomaton: Launched sub-agent(s): #23→engineer")], canWrite)).toBe("atomaton");
    expect(mostRecentAgent([dispatched("atomaton"), machine("Atomaton: Launched sub-agent(s): #23→engineer")], canWrite)).toBe("atomaton");
  });

  // Newest-first across BOTH records, not "result first": a node asked for
  // `/engineer` after an atomaton's result comment must answer `engineer`.
  test("the newest record wins, whichever kind it is", () => {
    expect(mostRecentAgent([from("atomaton"), asked("engineer")], canWrite)).toBe("engineer");
    expect(mostRecentAgent([asked("engineer"), from("atomaton")], canWrite)).toBe("atomaton");
  });

  // The guard's notice preserving a removed comment is the newest body on the node,
  // and the removed text is inside it VERBATIM -- `/engineer` on a line of its own.
  // Reading it would make the deleted comment name the next agent after all, which is
  // the power the guard removed it to take away; the notice's own line says the
  // comment will not be acted on. The walk steps over it and finds the record
  // underneath -- the dispatch marker that actually started the run.
  test("a command from somebody who cannot write names nobody", () => {
    expect(mostRecentAgent([from("atomaton"), human("/engineer", false)], canWrite)).toBe("atomaton");
  });

  test("the notice quoting a removed comment does not name the next agent", () => {
    const notice = [
      "<!-- atomaton:llm-context=exclude -->",
      "<!-- atomaton:quotes=123 -->",
      "@octocat Your comment was removed because the ball is with an agent on this issue/PR.",
      "<details><summary>Your comment, as you wrote it</summary>",
      "",
      "```",
      "/engineer",
      "```",
      "",
      "</details>",
    ].join("\n");
    expect(mostRecentAgent([dispatched("atomaton"), machine(notice)], canWrite)).toBe("atomaton");
  });
});

/**
 * What the script does with the answer, which is where #1047 lived.
 *
 * The read can fail, and a failure used to arrive as `""` -- the same answer as "nothing
 * has ever run here" -- and this caller POSTS that answer on the issue. So a thread nobody
 * read was reported to the person as a fact about the thread ("found no previous run"),
 * and the one thing a `!resume` in that state needs to be told is that nobody looked.
 */
describe("resolve-resume-agent.ts under `!resume`", () => {
  test("a thread that could not be read is a warning, not a 'found no previous run'", () => {
    const r = resume([UNREADABLE]);

    // The failure is visible as itself, and nothing claims the issue never ran.
    expect(r.stderr).toContain("::warning::could not read the thread on #5");
    expect(r.stderr).toContain("whether there is a run here to continue is unknown");
    expect(r.stderr).not.toContain("found no previous run");
    expect(r.posted).toEqual([]);
    // No agent to start, which is what an empty output means -- the step still answers.
    expect(r.agent).toBe("");
    expect(r.status).toBe(0);
  });

  test("a thread that was read and names an agent resumes it, and says nothing on the issue", () => {
    const r = resume([thread([from("atomaton"), from("engineer")])]);

    expect(r.agent).toBe("engineer");
    expect(r.stderr).toContain("Resuming engineer");
    expect(r.stderr).not.toContain("::warning::");
    expect(r.posted).toEqual([]);
  });

  // The behaviour this script always had, kept: a thread that WAS read and names nobody
  // is a confirmed answer, and the report that `!resume` produced no run goes on the
  // issue so the person is not left watching nothing happen.
  test("a thread that was read and names nobody reports it", () => {
    const r = resume([thread([human("please look at this")])]);

    expect(r.agent).toBe("");
    expect(r.stderr).not.toContain("::warning::");
    expect(r.posted).toHaveLength(1);
    expect(r.posted[0]).toContain("found no previous run on this issue to continue");
  });
});
