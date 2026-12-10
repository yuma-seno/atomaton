/**
 * decide-reask.test.ts — whether a run gets its one second turn, and why.
 *
 * The turn itself is `ask-again.test.ts`'s, in a step of its own: atoma deletes the
 * credentials file it read, so the second turn cannot be launched from here. What
 * this pins is the judgement and its bounds — a failed or stopped first turn is
 * never asked, a run with no time left is warned about instead of asked, the
 * session is only touched when a turn will actually follow, and the loop guard's
 * abort is reached through the session's verdict rather than through an ending word
 * or an exit code.
 *
 * ## The thread is the other half of the judgement (#1161)
 *
 * The decision takes the thread as it stands beside the record the run left, so every
 * case below answers a thread read as well: this run's claim open on an open node is
 * the one shape that lets the reason through. A thread that cannot be read, a claim a
 * later run took, and a node that closed each ask nothing, whatever the run's own
 * record says — those are pinned here.
 *
 * The second turn is `sudo ... atoma run`, which tests cannot run, and nothing here
 * launches — that is the property, so no fake `sudo` is needed.
 */
import { describe, expect, test } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runWithFakeGh, scriptPath, type FakeGhRule } from "./testing/harness.ts";

const REPO = "yuma-seno/atomaton";
const NODE = "42";
/** This run's id: the one the claim it wrote at start carries. */
const RUN = "4242";

/** The breaking ending: two calls, so `endingCallProblem` refuses it. */
const BREAKING = "Done.\n\n/engineer\n\n@alice, your call.";
const PEOPLE = JSON.stringify({ humans: ["alice", "bob"], notify: "alice" });
const SESSION = JSON.stringify({ messages: [{ role: "assistant", content: BREAKING }] });

/**
 * A run that stopped on the sentence that announced its next step: `completed`, no
 * tool call in the last turn, nothing changed, and nobody named — the four facts
 * `domain/work/stalled-continuation.ts` reads. The ending word lives in the session,
 * which is where `read-run-ending.ts` reads it from.
 */
const STALLED_TEXT = "I will now read the file:";
const STALLED = JSON.stringify({
  messages: [{ role: "assistant", content: STALLED_TEXT }],
  atoma_runs: [{ ended_because: "completed" }],
});

/**
 * A run the loop guard stopped, in the shape a real one arrives in (#610): atoma
 * records the verdict beside `ended_because: "failed"`, because its `soft_stop_ending`
 * maps only a different guard that watches the model's own output. So the run reaches
 * here as a failure with exit 1 and the verdict in the session, and neither the exit
 * code nor the ending word may be what the decision reads.
 */
const LOOP_ABORT = {
  rule: "identical_answers",
  tool: "read",
  arguments: '{"path":"src/domain/tool_loop.rs"}',
  count: 4,
  call: 5,
  capped: false,
  last_error: null,
};
const LOOP = JSON.stringify({
  messages: [{ role: "assistant", content: "", tool_calls: [{ function: { name: "read" } }] }],
  atoma_runs: [{ ended_because: "failed", loop_abort: LOOP_ABORT }],
});

/**
 * The claim this run wrote at start, as its comment reads on the thread.
 *
 * `atomaton:took=<ask> run=<id>` is the machinery's own marker — a bot comment, so the
 * readers take the tag for the machinery speaking rather than for a quotation.
 */
function claimOf(run: string): FakeGhRule {
  return {
    match: ["--paginate", "/comments"],
    stdout: JSON.stringify([
      {
        id: 901,
        body: `<!-- atomaton:took=900 run=${run} -->\nAtomaton: claimed this turn.`,
        user: { type: "Bot" },
        created_at: "2026-12-10T10:17:43Z",
        author_association: "CONTRIBUTOR",
      },
    ]),
  };
}

/** The node's state, answered open unless a case says otherwise. */
function nodeState(state: "open" | "closed"): FakeGhRule {
  return {
    match: [`repos/${REPO}/issues/${NODE}`],
    // The comments read shares this prefix; this rule answers the state alone.
    notMatch: ["/comments"],
    stdout: JSON.stringify({ state }),
  };
}

interface RunResult {
  status: number;
  stdout: string;
  /** What the script logged: the decision, with the two facts only a person reads. */
  log: string;
  /** The session's roles after the decision, in order. */
  messages: string[];
  /** What the machinery told the run, in order. */
  notes: string[];
  /** Whether the decision kept a copy of the session to restore from. */
  keptSession: boolean;
}

function run(opts: {
  exitCode: string;
  deadlineOffsetSecs?: number;
  output?: string;
  /** The session atoma left; the breaking ending by default. */
  session?: string;
  /** The claim this run holds on the thread, and whether it is this run's. */
  thread?: FakeGhRule[];
  /** Arguments to leave out, to hold the caller's contract. */
  omit?: string;
}): RunResult {
  const dir = mkdtempSync(join(tmpdir(), "atomaton-decide-"));
  try {
    // The definitions live under the machinery root's `.github/atomaton/`, exactly
    // where a deployed tree carries them — the decision resolves them itself.
    const defs = join(dir, ".github", "atomaton", "agent-definitions");
    mkdirSync(defs, { recursive: true });
    writeFileSync(join(defs, "engineer.md"), "---\nname: engineer\n---\n");
    const runDir = join(dir, "run");
    mkdirSync(runDir, { recursive: true });
    writeFileSync(join(runDir, "session.json"), opts.session ?? SESSION);
    writeFileSync(join(runDir, "atomaton_output.txt"), opts.output ?? BREAKING);
    writeFileSync(join(runDir, "callees.json"), PEOPLE);

    const deadline = Math.floor(Date.now() / 1000) + (opts.deadlineOffsetSecs ?? 3600);
    const args: Record<string, string> = {
      "run-dir": runDir,
      repo: REPO,
      node: NODE,
      run: RUN,
      "deadline-at": String(deadline),
      "min-budget-secs": "60",
      "exit-code": opts.exitCode,
    };
    const argv: string[] = [];
    for (const [flag, value] of Object.entries(args)) {
      if (flag === opts.omit) continue;
      argv.push(`--${flag}`, value);
    }

    const decided = runWithFakeGh(scriptPath("decide-reask.ts"), argv, {
      rules: opts.thread ?? [claimOf(RUN), nodeState("open")],
      env: { AGENT: "engineer", ATOMATON_MACHINERY_ROOT: dir },
    });
    const session = JSON.parse(readFileSync(join(runDir, "session.json"), "utf8")) as {
      messages?: Array<{ role: string; content: string }>;
    };
    const messages = session.messages ?? [];
    return {
      status: decided.status ?? -1,
      stdout: decided.stdout ?? "",
      log: decided.stderr ?? "",
      messages: messages.map((m) => m.role),
      notes: messages.filter((m) => m.role === "user").map((m) => m.content),
      keptSession: existsSync(join(runDir, "session_before_reask.json")),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("decide-reask.ts", () => {
  test("a failed first turn is never asked", () => {
    const r = run({ exitCode: "3" });
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout).toContain("reask=\n");
    expect(r.stdout).toContain("exit_code=3");
    expect(r.stdout).toContain("ending_invalid=false");
    expect(r.messages, "the session stands as atoma wrote it").toEqual(["assistant"]);
    expect(r.keptSession, "and nothing is kept to restore from").toBe(false);
  });

  test("and nor is a run the person stopped", () => {
    // atoma exits 2 for a stop, and the first turn was cut off mid-sentence: asking it
    // to finish the sentence would be asking it to ignore the person who said stop.
    const r = run({ exitCode: "2", session: STALLED, output: STALLED_TEXT });
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("reask=\n");
    expect(r.stdout).toContain("exit_code=2");
    expect(r.messages).toEqual(["assistant"]);
  });

  test("a breaking ending with no time left refuses its calls without a second turn", () => {
    const r = run({ exitCode: "0", deadlineOffsetSecs: -10 });
    expect(r.status).toBe(0);
    expect(r.stdout, "and there is no turn to hand a budget to").toContain("reask=\n");
    expect(r.stdout).toContain("reask_budget=0");
    expect(r.stdout).toContain("ending_invalid=true");
    expect(r.stdout).toContain("exit_code=0");
    expect(r.messages, "nothing is injected when there is no time to ask").toEqual(["assistant"]);
    expect(r.keptSession, "and nothing is kept to restore from").toBe(false);
  });

  test("a breaking ending is rejected in the session, and a second turn is asked for", () => {
    const r = run({ exitCode: "0" });
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout).toContain("reask=ending\n");
    expect(r.stdout, "the budget decided for the second turn travels with the reason").toMatch(/reask_budget=[1-9]\d*\n/);
    expect(r.log, "the note was in the session before the asking step ran").toContain("injected=true");
    expect(r.stdout).toContain("exit_code=0");
    expect(r.messages, "the rejection is a user turn in the session").toContain("user");
    expect(r.notes[0], "and it names both calls").toContain("/engineer");
    expect(r.keptSession, "the first ending is kept to restore from if the second turn dies").toBe(true);
  });

  test("a stalled run is continued the same way", () => {
    const r = run({ exitCode: "0", session: STALLED, output: STALLED_TEXT });
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout).toContain("reask=stalled\n");
    expect(r.messages, "the note is a user turn in the session").toEqual(["assistant", "user"]);
    expect(r.keptSession).toBe(true);
  });

  test("a run the loop guard stopped is asked for one more turn", () => {
    const r = run({ exitCode: "1", session: LOOP });
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout, "the reason comes from the verdict, not the exit code").toContain("reask=loop\n");
    expect(r.stdout, "the first turn's exit travels unchanged: the second turn's is the one that counts").toContain("exit_code=1");
    expect(r.stdout).toContain("ending_invalid=false");
    expect(r.messages, "the note is a user turn in the session").toEqual(["assistant", "user"]);
    expect(r.notes[0], "and it names the call that repeated").toContain('{"path":"src/domain/tool_loop.rs"}');
    expect(r.keptSession).toBe(true);
  });

  test("a loop abort with no time left keeps the first turn's ending", () => {
    const r = run({ exitCode: "1", session: LOOP, deadlineOffsetSecs: -10 });
    expect(r.status, r.stdout).toBe(0);
    expect(r.stdout).toContain("reask=\n");
    expect(r.stdout, "nothing was asked, so nothing changed the exit").toContain("exit_code=1");
    expect(r.messages, "nothing is injected when there is no time to ask").toEqual(["assistant"]);
  });

  /**
   * The pin's other half: a binary older than v0.6.0 records no verdict, and an
   * ordinary failure has none either. There is nothing to tell the run, so it keeps
   * the ending it had -- and the word `loop`, which nothing here reads, changes
   * nothing.
   */
  test("a loop ending with no verdict is treated as it is today", () => {
    const r = run({
      exitCode: "1",
      session: JSON.stringify({
        messages: [{ role: "assistant", content: "Nothing here." }],
        atoma_runs: [{ ended_because: "loop" }],
      }),
    });
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("reask=\n");
    expect(r.stdout).toContain("exit_code=1");
    expect(r.messages).toEqual(["assistant"]);
  });

  test("a caller that leaves an argument out is refused, not defaulted", () => {
    const r = run({ exitCode: "0", omit: "min-budget-secs" });
    expect(r.status, "a missing bound cannot be read as a budget").toBe(2);
  });

  /**
   * The thread's half of the judgement (#1161). Each of these is a run whose own record
   * says "ask me again" — a stalled shape, which the case above pins as asked — and a
   * thread that says this run is not the one to ask.
   */
  describe("the thread decides whether this run may be asked at all", () => {
    const stalled = { exitCode: "0", session: STALLED, output: STALLED_TEXT };

    test("a thread nobody can read asks nothing", () => {
      const r = run({ ...stalled, thread: [{ match: ["--paginate", "/comments"], code: 1, stderr: "gh: Not Found" }] });
      expect(r.status, r.stdout).toBe(0);
      expect(r.stdout, "the run's own record is not enough on its own").toContain("reask=\n");
      expect(r.messages, "and nothing is put in the session").toEqual(["assistant"]);
      expect(r.keptSession).toBe(false);
    });

    test("a claim another run took asks nothing", () => {
      const r = run({ ...stalled, thread: [claimOf("999"), nodeState("open")] });
      expect(r.status, r.stdout).toBe(0);
      expect(r.stdout).toContain("reask=\n");
      expect(r.messages).toEqual(["assistant"]);
    });

    test("a closed node asks nothing", () => {
      const r = run({ ...stalled, thread: [claimOf(RUN), nodeState("closed")] });
      expect(r.status, r.stdout).toBe(0);
      expect(r.stdout).toContain("reask=\n");
      expect(r.messages).toEqual(["assistant"]);
    });
  });
});
