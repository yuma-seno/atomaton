def sub(path, old, new):
    s = open(path).read()
    assert s.count(old) == 1, (path, old, s.count(old))
    open(path, "w").write(s.replace(old, new))
def between(path, start, end, new):
    s = open(path).read()
    i = s.index(start); j = s.index(end, i)
    open(path, "w").write(s[:i] + new + s[j:])

p = "domain/work/request.test.ts"
between(p, '  test("a request can be for the subtree or for a person"', '\n  test(', '''  test("a request can be for a person", () => {
    const person = requestOf([{ id: 4, ended: { verb: "done", answers: 1, to: "person" } }]);
    expect(person).toMatchObject({ to: "person", state: "waiting" });
  });
''')
between(p, '  test("the newest request is the one read"', '});\n\ndescribe("waitingForChecks"', '''  test("the newest request is the one read", () => {
    const r = requestOf([handoff(), { id: 20, agent: "reviewer", next: "engineer", ended: { verb: "done", answers: 10, to: "agent" } }]);
    expect(r).toMatchObject({ ask: 20, addressee: "engineer", sender: "reviewer" });
  });

  test("a handoff without to= makes no request", () => {
    expect(requestOf([{ id: 5, agent: "engineer", next: "reviewer", ended: { verb: "handoff", answers: 1 } }])).toBeUndefined();
  });

  test("an old waiting ending is only a run that ended: it asks for nothing and gives back the ask it answered", () => {
    expect(requestOf([{ id: 5, ended: { verb: "waiting", answers: 1 } }])).toBeUndefined();
    expect(requestOf([handoff(), { id: 20, ended: { verb: "waiting", answers: 10 } }])).toMatchObject({ ask: 10, state: "returned" });
  });
''')

p = "domain/work/node-standing.test.ts"
sub(p, 'ending(id, "waiting", 0, 0, { launched: true, ...fields });', 'ending(id, "launched", 0, 0, { launched: true, ...fields });')
sub(p, '  // a handover with no child (#1946)\n', '''  [
    "children all closed and nothing started since: the parent is resumed",
    { comments: [handedOver(1, { at: ago(200) })], children: [{ number: 5, open: false, closedAt: ago(100) }] },
    person,
    { kind: "resume", agent: "engineer" },
  ],

  // a handover with no child (#1946)
''')

p = "adapters/github/tags.test.ts"
sub(p, '  test("the ending carries an optional to= and when=checks@<sha>", () => {', '''  test("an ending can say its run started work under the node", () => {
    expect(ENDED_TAG.readProse("<!-- atomaton:ended=launched answers=7 run=8 -->")).toEqual({ verb: "launched", answers: 7, run: 8 });
  });

  test("the ending carries an optional to= and when=checks@<sha>", () => {''')

p = "entrypoints/machinery/patrol-lost-wake.test.ts"
sub(p, 'const done: Child = { number: 6, closed: 3 };\n', '''const done: Child = { number: 6, closed: 3 };

describe("a parent whose run ended with its children launched", () => {
  const launched = [parked()[0]!, bot(2, "<!-- atomaton:ended=launched answers=1 run=100 -->\\nAtomaton: Launched sub-agent(s):\\n- #6→engineer", 4)];

  test("the patrol starts the aggregation once every child has closed", () => {
    expect(patrol({ thread: launched, children: [done] }).dispatches).toBe(1);
  });
});
''')

p = "entrypoints/tools/mcp/mcp.test.ts"
between(p, '      expect(await readers.ending(body)).toBe("waiting");', '    } finally {', '''      expect(body).toContain("atomaton:ended=launched ");
''')
sub(p, 'test("launch_sub_agent\'s dispatch comment ends the turn as `waiting`"', 'test("launch_sub_agent\'s dispatch comment ends the turn as `launched`"')
sub(p, 'expect(commentOnIssue(filed.calls, "21")).toContain("atomaton:ended=waiting");', 'expect(commentOnIssue(filed.calls, "21")).toContain("atomaton:ended=done ");')
sub(p, '''        expect(body).toContain("Reviewed: the change is sound.");
        expect(body).toContain("ended=waiting");''', '''        expect(body).toContain("Reviewed: the change is sound.");
        expect(body).toContain("ended=done ");''')

open("entrypoints/machinery/lib/post-result/ending.test.ts", "w").write('''import { describe, expect, test } from "bun:test";
import { endedTag, requestTags } from "./ending.ts";

describe("the mark an ending leaves says what happened", () => {
  test("a run that ended on work already started, or on CI, ended", () => {
    expect(endedTag({ ended: "parked" })).toBe("done");
    expect(endedTag({ ended: "awaiting-checks" })).toBe("done");
  });

  test("it asks for nobody, and keeps the commit whose checks it ended on", () => {
    expect(requestTags({ ended: "parked" })).toEqual({});
    expect(requestTags({ ended: "awaiting-checks" }, "abc1234")).toEqual({ checksSha: "abc1234" });
  });
});
''')
