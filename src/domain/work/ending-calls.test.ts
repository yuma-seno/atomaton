import { describe, expect, test } from "bun:test";
import { addresseeName, resolver } from "./addressee.ts";
import { endingCallProblem, endingCalls, rejectionMessage } from "./ending-calls.ts";
import { addressed } from "./testing/addressee.ts";

const CALLABLE = {
  resolveAgent: resolver(() => ["engineer", "reviewer", "atomaton"]),
  humans: ["yuma-seno", "some-reviewer"],
};

/** The agents a message called, by name: the count is about names, not identities. */
const agentNames = (output: string, callable = CALLABLE) => endingCalls(output, callable).agents.map(addresseeName);

/** The call-shaped lines no reader would start, as they were written. */
const unreadable = (output: string, callable = CALLABLE) => endingCalls(output, callable).unreadable;

describe("what a closing message calls", () => {
  test("a bare directive line calls that agent", () => {
    expect(agentNames("/engineer\n\nPlease build it.")).toEqual(["engineer"]);
    expect(endingCalls("/engineer\n\nPlease build it.", CALLABLE).humans).toEqual([]);
  });

  /** The markdown-mangled form still dispatches, so it still counts. */
  test("a backticked directive line counts the same", () => {
    expect(agentNames("/`engineer`")).toEqual(["engineer"]);
  });

  /** A line naming something with no definition dispatches nothing. */
  test("a name with no definition is not a call", () => {
    expect(agentNames("/nobody")).toEqual([]);
    expect(agentNames("/agent reviewer")).toEqual([]);
  });

  /**
   * A reader acts on what the roster held, and on nothing else. When the roster cannot
   * be READ (#823's empty environment) the name is `unverified`, which a writer may
   * accept and a reader may not -- so the count here does not depend on an environment
   * it cannot see.
   */
  test("a name nothing could check is not a call", () => {
    expect(agentNames("/engineer", { ...CALLABLE, resolveAgent: resolver(() => []) })).toEqual([]);
  });

  test("a known participant mentioned in prose is a call", () => {
    expect(endingCalls("I think @Yuma-Seno should decide.", CALLABLE).humans).toEqual(["Yuma-Seno"]);
  });

  test("a stranger is not a call, because the comment will not reach them", () => {
    expect(endingCalls("Thanks to @torvalds.", CALLABLE).humans).toEqual([]);
  });

  test("a mention inside a code span is not a call", () => {
    expect(endingCalls("Write `@yuma-seno` to ask.", CALLABLE).humans).toEqual([]);
    expect(endingCalls("```\n@yuma-seno\n```", CALLABLE).humans).toEqual([]);
  });

  test("the same name twice is one call", () => {
    const calls = endingCalls("@yuma-seno and again @YUMA-SENO\n/engineer\n/engineer", CALLABLE);
    expect(calls.agents.map(addresseeName)).toEqual(["engineer"]);
    expect(calls.humans).toEqual(["yuma-seno"]);
  });
});

/**
 * The other half of the ending: a line that has the shape of a call and that no reader
 * starts anything from. It is a defect, not a quiet line — see the header of
 * `ending-calls.ts` for why the false positive is cheaper than the dropped turn.
 */
describe("a call-shaped line no reader would start", () => {
  test("the request on the call's own line is a defect, quoted as it was written", () => {
    const line = "/engineer issue #63 を実装してください: 受け入れ基準は…";
    const output = `Done.\n\n${line}`;
    expect(agentNames(output), "nothing is dispatched from it").toEqual([]);
    expect(unreadable(output)).toEqual([line]);
    const problem = endingCallProblem(endingCalls(output, CALLABLE));
    expect(problem).toContain(line);
    expect(problem, "and the one sentence that fixes it").toContain("the name alone on its line");
  });

  /** The spelling a model's markdown leaves: a bullet, and the name fenced on its own. */
  test("a bullet and a fenced name do not hide it", () => {
    const line = "- `/engineer` issue #63 を実装してください: 受け入れ基準は…";
    expect(unreadable(line)).toEqual([line]);
  });

  test("a name alone in backticks is still a call", () => {
    expect(agentNames("`/engineer`")).toEqual(["engineer"]);
    expect(endingCallProblem(endingCalls("Done.\n\n`/engineer`", CALLABLE))).toBeUndefined();
  });

  /** `/name recover` is the resume form, and `extract-directive.ts` starts nothing from it. */
  test("the resume form starts nothing, so it is a defect", () => {
    expect(unreadable("/engineer recover")).toEqual(["/engineer recover"]);
  });

  /**
   * palm #63's first ending: a bare `/atomaton` that WAS read, and the hand-off the run
   * meant, which was not. One valid call is not enough — the second line is the one it
   * lost the turn on.
   */
  test("a valid call beside an unreadable line is still a defect", () => {
    const output = "/atomaton\n\n/engineer issue #63 を実装してください: 受け入れ基準は…";
    const calls = endingCalls(output, CALLABLE);
    expect(calls.agents.map(addresseeName)).toEqual(["atomaton"]);
    const problem = endingCallProblem(calls);
    expect(problem).toContain("/engineer issue #63");
    expect(problem).toContain("no reader would start");
  });

  test("a name the roster does not hold is a defect, because it starts nobody", () => {
    const calls = endingCalls("Done.\n\n/enginer", CALLABLE);
    expect(calls.agents).toEqual([]);
    expect(calls.unreadable).toEqual(["/enginer"]);
    expect(endingCallProblem(calls)).toContain("/enginer");
  });

  test("a line that is not about a call is not a defect", () => {
    expect(endingCallProblem(endingCalls("Use /engineer for implementation work.", CALLABLE))).toBeUndefined();
    expect(endingCallProblem(endingCalls("Done; nothing left to run.", CALLABLE))).toBeUndefined();
  });
});

describe("a call glued to the end of a sentence", () => {
  /** The first line of PR #2039's 12:36Z verdict (#2052). */
  const glued =
    "Checking that my merge-base check against `main` works (the clone is shallow), then writing the verdict: the 40-artifact cap is below the measured hourly volume./atomaton";

  test("is a defect, and starts nobody", () => {
    const output = `${glued}\nFix the 40-artifact cap in PR #2039.`;
    expect(agentNames(output)).toEqual([]);
    expect(unreadable(output)).toEqual([glued]);
  });

  test("is read after every sentence-ending mark", () => {
    for (const mark of [".", "。", "!", "?", "！", "？"]) {
      const line = `直してください${mark}/engineer`;
      expect(unreadable(line), mark).toEqual([line]);
    }
  });

  test.each([
    "I checked against `main`./atomaton",
    "通ったのは `bun run test`。/engineer",
    'He called it "done"./engineer',
    "See [the run](https://example.com/r)./atomaton",
    "See `https://example.com/r`./atomaton",
  ])("is read after a quote, a code span or a link: %p", (line) => {
    expect(unreadable(line)).toEqual([line]);
  });

  test.each([
    "Run `./engineer",
    '"./engineer',
    'Run ("./engineer',
    "Run ./engineer",
    "./engineer",
    "Run ../engineer",
    "see (./engineer",
    "https://example.com/reviewer",
    "https://example.com/?/reviewer",
    "src/content/reviewer",
    "Ask /reviewer",
    "Done. /reviewer",
    "Done./reviewer is who to ask",
    "Done./nobody",
  ])("leaves %p alone", (line) => {
    expect(unreadable(line)).toEqual([]);
  });

  test("is let be when a later line makes the call", () => {
    const calls = endingCalls(`${glued}\n\n/engineer\nFix it.`, CALLABLE);
    expect(calls.unreadable).toEqual([]);
    expect(endingCallProblem(calls)).toBeUndefined();
  });

  test("is still a defect when the call that reads came before it", () => {
    expect(unreadable("/engineer\nThen done./reviewer")).toEqual(["Then done./reviewer"]);
  });
});

describe("the one-call rule", () => {
  test("nobody is allowed, and is how a run asks the machinery to notify", () => {
    expect(endingCallProblem({ agents: [], humans: [], unreadable: [] })).toBeUndefined();
  });

  test("one agent is allowed", () => {
    expect(endingCallProblem({ agents: [addressed("engineer")], humans: [], unreadable: [] })).toBeUndefined();
  });

  test("one person is allowed", () => {
    expect(endingCallProblem({ agents: [], humans: ["yuma-seno"], unreadable: [] })).toBeUndefined();
  });

  test("an agent and a person is two calls, and the problem names both", () => {
    expect(endingCallProblem({ agents: [addressed("engineer")], humans: ["yuma-seno"], unreadable: [] })).toBe(
      "calls 2 things: `/engineer`, `@yuma-seno`",
    );
  });

  test("two of either is two calls", () => {
    expect(
      endingCallProblem({ agents: [addressed("engineer"), addressed("reviewer")], humans: [], unreadable: [] }),
    ).toBe("calls 2 things: `/engineer`, `/reviewer`");
    expect(endingCallProblem({ agents: [], humans: ["a", "b"], unreadable: [] })).toBe("calls 2 things: `@a`, `@b`");
  });

  test("an unreadable line is named beside the calls that were made", () => {
    const problem = endingCallProblem({
      agents: [addressed("engineer"), addressed("reviewer")],
      humans: [],
      unreadable: ["/atomaton fix it"],
    });
    expect(problem).toContain("calls 2 things: `/engineer`, `/reviewer`");
    expect(problem).toContain('It also has a call-shaped line no reader would start: "/atomaton fix it"');
  });
});

describe("the message handed back to the run", () => {
  test("states what was wrong and what the rule is", () => {
    const message = rejectionMessage("calls 2 things: `/engineer`, `@yuma-seno`");
    expect(message).toContain("Your closing message was not posted");
    expect(message).toContain("calls 2 things: `/engineer`, `@yuma-seno`");
    expect(message).toContain("calls at most one thing");
    // The fix for an unreadable call, where the run reads the rule again.
    expect(message).toContain("with the request on the lines after it");
    // The fallback is stated, because it is what happens next and not a threat.
    expect(message).toContain("with its calls left as text");
  });
});
