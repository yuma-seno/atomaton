import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { linkHistoryRule } from "../../entrypoints/machinery/testing/harness.ts";
import { FAKE_GH_IMPL } from "../../entrypoints/machinery/testing/fake-gh-env.ts";

/** `busyDescendants` of #1, whose one child #5 carries the copy of a `!stop` typed on #1 and a fresh request. */
function busyUnderParent(parentThread: unknown[]): unknown {
  const now = new Date().toISOString();
  const bot = (id: number, body: string) => ({ id, body, user: { type: "Bot" }, created_at: now });
  const rules = [
    linkHistoryRule(5, 1),
    linkHistoryRule(1, null),
    {
      match: ["api", "issues/5/comments"],
      stdout: JSON.stringify([
        bot(20, "<!-- atomaton:stop=requested -->\n<!-- atomaton:stop-from=1 -->"),
        bot(21, "<!-- atomaton:dispatch=engineer -->\nAtomaton: `engineer` starting."),
      ]),
    },
    { match: ["api", "issues/1/comments"], stdout: JSON.stringify(parentThread) },
    { match: ["run", "list"], stdout: "[]" },
    { match: ["api", "repos/o/r/issues/"], stdout: JSON.stringify({ state: "open", labels: [] }) },
  ];
  const script = `
    const { busyDescendants } = await import(${JSON.stringify(join(import.meta.dir, "busy-descendants.ts"))});
    const links = (_repo, number) => ({ children: number === 1 ? [{ number: 5, state: "open" }] : [], pullRequests: [] });
    process.stdout.write(JSON.stringify(busyDescendants("o/r", 1, undefined, links)));
  `;
  const proc = Bun.spawnSync({
    cmd: [process.execPath, "-e", script],
    stdout: "pipe",
    stderr: "pipe",
    env: {
      ...process.env,
      ATOMATON_FAKE_GH: FAKE_GH_IMPL,
      FAKE_GH_RESPONSES: JSON.stringify(rules),
      GH_TOKEN: "fake-gh-must-be-used",
      GITHUB_TOKEN: "fake-gh-must-be-used",
    },
  });
  if (proc.exitCode !== 0) throw new Error(`child failed: ${proc.stderr.toString()}`);
  return JSON.parse(proc.stdout.toString());
}

describe("busyDescendants: a request on a child under a stop copied from its parent", () => {
  test("is withdrawn while nobody has asked on the parent since", () => {
    expect(busyUnderParent([])).toEqual({ kind: "idle" });
  }, 30_000);

  test("counts the child as working once a person has asked on the parent", () => {
    const asked = { id: 10, body: `<!-- atomaton:person-asked=${Date.now() + 60_000} -->`, user: { type: "Bot" } };
    expect(busyUnderParent([asked])).toEqual({ kind: "busy", numbers: [5] });
  }, 30_000);
});
