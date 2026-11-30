/**
 * exact-tool-sets.test.ts — the two shipped servers whose promise is what they withhold,
 * and the live check's own expectation.
 *
 * ## What this file used to be, and why it is not
 *
 * It held `defaults.yaml` to `EXACT_TOOL_SETS` item by item: every server in the table
 * present, with exactly the tools in its `tool_allowlist`. That made adding a tool to a
 * server a test edit, and the table it compared against is already the one
 * `check_live_tools.ts` holds to a running core — the only thing that can see an
 * allowlist that has stopped being applied.
 *
 * The cost of dropping the comparison is real and is written here rather than left to
 * be discovered: the live check points `ATOMATON_MACHINERY_ROOT` at the default branch,
 * so a widened allowlist is caught on the release that ships it and not on the pull
 * request that widened it. What was given up for that is a second, hand-maintained copy
 * of every set — which is the thing that made adding a tool a test edit.
 *
 * What stayed is the rule the item-by-item list was really protecting, one test per
 * server, and neither is a count: the read-only server withholds the tools that write,
 * and the environment server withholds the one that dispatches an agent. Plus the two
 * entries whose paths decide whether their server starts at all.
 *
 * ## The direction of the live check's comparison
 *
 * `EXACT_TOOL_SETS` is the authority and the live server is what is checked against it
 * — never the reverse. An expectation computed from `tool_allowlist` would move with
 * every edit to `tool_allowlist`, which is precisely the defect: deleting `read` from
 * the list would delete it from the expectation too, and the comparison would pass over
 * a server that had just been widened.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { DELEGATES_DIR } from "../../src/domain/machinery/machinery-layout.ts";

interface ShippedServer {
  command?: string;
  args?: string[];
  unprefixed?: boolean;
  hooks?: { tool_allowlist?: string[] };
}

const DEFAULTS = "src/entrypoints/tools/defaults.yaml";
const CHECK = "src/entrypoints/machinery/check_live_tools.ts";

/**
 * The tools `mcp/files.ts` offers that change a file.
 *
 * A fact about the program, not a copy of any configuration: every server named
 * `files_readonly` starts that program, and these two are the whole of what it can do
 * that a read-only agent must not.
 */
const WRITES = ["edit", "write"];

const servers = (
  Bun.YAML.parse(readFileSync(DEFAULTS, "utf8").replaceAll("\r\n", "\n")) as {
    servers?: Record<string, ShippedServer>;
  }
).servers ?? {};

describe("the read-only server", () => {
  /**
   * `files_readonly` is `mcp/files.ts` — the same program `files` runs, whose `edit`
   * and `write` are the tools that change a file. If the two ever stop being the same
   * command, the allowlist stops being the thing that makes one of them safe, and the
   * reasoning in `effective-tools.ts` needs rewriting rather than adjusting.
   */
  test("files_readonly is the same program as files", () => {
    expect(servers.files_readonly?.command).toBe(servers.files?.command as string);
    expect(servers.files_readonly?.args).toEqual(servers.files?.args as string[]);
    // And `unprefixed`, which is the shape atoma's hook dispatch was measured failing
    // on: tool names carry no server prefix, so nothing in a name says which server
    // declared the hooks that apply to it.
    expect(servers.files_readonly?.unprefixed).toBe(true);
  });

  /**
   * The allowlist withholds the tools that write, and that is the whole promise.
   *
   * It is not a dead-pattern check: `edit` in this list names a tool the program
   * provides, so it applies, and what it does is hand a writing tool to every agent
   * that holds this server because it was told it cannot write. Nothing static reads it
   * but this test — the release-time live check does, one release later, and only for
   * the servers `EXACT_TOOL_SETS` names.
   */
  test("its allowlist withholds the tools that write", () => {
    expect(
      servers.files_readonly,
      `${DEFAULTS} no longer ships files_readonly, which is the server this promise is about`,
    ).toBeDefined();
    const allowlist = servers.files_readonly?.hooks?.tool_allowlist;
    expect(
      allowlist,
      `${DEFAULTS}: files_readonly with no tool_allowlist withholds nothing at all`,
    ).toBeDefined();
    expect(
      (allowlist ?? []).filter((tool) => WRITES.includes(tool)),
      `${DEFAULTS}: files_readonly is the same program as files, so a writing tool in its allowlist ` +
        "is a server described as changing nothing that can change a file.",
    ).toEqual([]);
  });
});

describe("the environment server", () => {
  /**
   * `atomaton_env` is `atomaton`, started with the one tool that dispatches an agent
   * withheld.
   *
   * The withholding is the whole of the containment. The engineer and the auditor hold
   * this server and not `atomaton`, so nothing in their run has `launch_sub_agent` and
   * the core's own `duplicate_tool` check never sees a second claim of it — which is
   * why an allowlist that stopped withholding hands either of them the ability to
   * dispatch an agent with nothing else objecting.
   */
  test("atomaton_env cannot dispatch an agent", () => {
    expect(
      servers.atomaton_env,
      `${DEFAULTS} no longer ships atomaton_env, which is the server this promise is about`,
    ).toBeDefined();
    // The same program, so that the allowlist is the only thing separating the two
    // servers and `launch_sub_agent` is the only capability in question.
    expect(servers.atomaton_env?.command).toBe(servers.atomaton?.command as string);
    expect(servers.atomaton_env?.args).toEqual(servers.atomaton?.args as string[]);
    // And `unprefixed`, without which a pattern matches no name at all and the
    // allowlist neither withholds nor hands over anything.
    expect(servers.atomaton_env?.unprefixed).toBe(true);
    const allowlist = servers.atomaton_env?.hooks?.tool_allowlist;
    expect(
      allowlist,
      `${DEFAULTS}: atomaton_env with no tool_allowlist withholds nothing at all`,
    ).toBeDefined();
    expect(
      allowlist,
      `${DEFAULTS}: atomaton_env is the server an engineer and an auditor are given ` +
        "instead of atomaton, so a dispatcher in its allowlist is a run that can start another.",
    ).not.toContain("launch_sub_agent");
  });
});

describe("the live check's expectation", () => {
  /**
   * It reads the table, not the configuration.
   *
   * The saving that destroys this check is one line: take the expected set from the
   * tools file's own `tool_allowlist` instead of from `EXACT_TOOL_SETS`. It looks
   * like removing a duplicate and it makes every comparison tautological — the
   * deleted entry disappears from both sides at once. So the source of the
   * expectation is pinned rather than left to read naturally.
   */
  test("comes from effective-tools.ts and never from the allowlist it is checking", () => {
    const source = readFileSync(CHECK, "utf8").replaceAll("\r\n", "\n");
    expect(source).toContain("EXACT_TOOL_SETS");
    const code = source
      .split("\n")
      .filter((line) => !/^\s*(\*|\/\*|\/\/)/.test(line))
      .join("\n");
    expect(
      code.includes("tool_allowlist"),
      "the expected set must be a second, independent statement of the promise; reading tool_allowlist " +
        "here would make it agree with whatever the allowlist has become",
    ).toBe(false);
  });
});

/**
 * The delegate's paths, held to the one rule that decides whether it starts.
 *
 * `mcp/delegate.ts` resolves `--delegates-dir` and `--tools-file` with
 * `machineryPath()`, which is the single place that reads `ATOMATON_MACHINERY_ROOT`.
 * A value in `defaults.yaml` that already carries the root is therefore prefixed
 * twice — `<root>/<root>/.github/...` — and the server refuses to start, which is
 * what happened on the release that first shipped these two entries.
 *
 * The script path in the same entry is the opposite case and is why this is a test
 * rather than a rule about "no root in defaults.yaml": nothing resolves that one but
 * the shell, so it must carry the root itself.
 */
describe("the delegate entries' paths", () => {
  const DELEGATES = ["delegate", "delegate_readonly"];

  /** The value that follows `flag` in an entry's `args`, or undefined. */
  function argAfter(server: ShippedServer, flag: string): string | undefined {
    const args = server.args ?? [];
    const at = args.indexOf(flag);
    return at === -1 ? undefined : args[at + 1];
  }

  for (const name of DELEGATES) {
    test(`${name} passes --delegates-dir layout-relative, not root-prefixed`, () => {
      const value = argAfter(servers[name] ?? {}, "--delegates-dir");
      expect(value, `${name} no longer passes --delegates-dir`).toBeDefined();
      expect(
        value,
        `${name}'s --delegates-dir is resolved by machineryPath() in mcp/delegate.ts, so it must be ` +
          `the layout-relative path. A value carrying ATOMATON_MACHINERY_ROOT is prefixed twice and ` +
          `the server will not start.`,
      ).toBe(DELEGATES_DIR);
    });

    test(`${name}'s script path carries the root, because nothing else resolves it`, () => {
      const script = (servers[name]?.args ?? [])[1] ?? "";
      expect(
        script,
        `${name}'s script path is handed to the shell, which does not read ATOMATON_MACHINERY_ROOT; ` +
          `it must carry the root itself.`,
      ).toContain("${ATOMATON_MACHINERY_ROOT:-.}");
    });
  }
});
