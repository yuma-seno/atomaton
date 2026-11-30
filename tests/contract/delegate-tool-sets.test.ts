/**
 * delegate-tool-sets.test.ts — the delegate tools files, held to the properties their
 * sub-runs' promise rests on.
 *
 * ## What this file used to be, and why it is not
 *
 * It compared each `tools.yaml` against `EXACT_DELEGATE_TOOL_SETS` item by item: the
 * servers named, and every tool the sub-run ends up holding. Both are statements of the
 * configuration as it is today, so a delegate gaining a tool was a test edit, and the
 * table they compared against is already held to the running programs by
 * `delegate-live-tools.test.ts`, which asks each server what it offers.
 *
 * What is left is what no count of names can hold: the read-only pair withholds the
 * tools that write, and no allowlist pattern names a tool its program does not provide.
 * The other direction — a read entry deleted from an allowlist, which narrows a sub-run
 * that was promised a tool — is not held here at all: the delegate tools files are not
 * among the servers `check_live_tools.ts` asks, so nothing static notices it and the
 * loss shows up as a sub-run that cannot reach what its caller described.
 *
 * ## Why the allowlist is worth a property rather than a list
 *
 * `files_readonly` is the same program as `files`, so the allowlist is everything that
 * separates a sub-run that may write from one that may not. An entry added back leaves
 * no dead pattern behind, and `unprefixed: true` lost from a server entry leaves no
 * dead pattern either — the measured shape of that second loss is a sub-run that
 * refuses every tool it is offered. Both are caught below as properties of the entry,
 * which survive adding a tool to the program and fail on the entry ceasing to withhold
 * or to apply.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { EXACT_DELEGATE_TOOL_SETS, type DelegateToolSet } from "../../src/domain/machinery/delegates.ts";

const DELEGATES_DIR = join(process.cwd(), "src/content/delegates");

interface ShippedServer {
  command?: string;
  args?: unknown;
  unprefixed?: boolean;
  hooks?: { tool_allowlist?: string[] };
}

/**
 * The tools `mcp/files.ts` offers that change a file.
 *
 * A fact about the program rather than a copy of any configuration: a delegate handed
 * `files_readonly` starts that program, and these two are the whole of what it can do
 * that a read-only sub-run must not.
 */
const WRITES = ["edit", "write"];

function delegateServers(delegate: string): Record<string, ShippedServer> {
  const path = join(DELEGATES_DIR, delegate, "tools.yaml");
  const parsed = Bun.YAML.parse(readFileSync(path, "utf8").replaceAll("\r\n", "\n")) as {
    watch?: Record<string, unknown>;
    servers?: Record<string, ShippedServer>;
  };
  return parsed.servers ?? {};
}

/** Every delegate folder the roster offers, which is what decides a sub-run can exist. */
function offeredDelegates(): string[] {
  const roster = Bun.YAML.parse(readFileSync(join(DELEGATES_DIR, "delegates.yaml"), "utf8")) as Record<
    string,
    string[]
  >;
  return [...new Set(Object.values(roster).flat())].sort();
}

describe("the tool sets the delegates hand their sub-runs", () => {
  for (const expected of EXACT_DELEGATE_TOOL_SETS) {
    describe(expected.delegate, () => {
      const servers = delegateServers(expected.delegate);

      /**
       * A pattern that matches nothing is applied as nothing — and inside an
       * allowlist, "nothing" is the whole server. Each entry must name a tool the
       * server's program actually provides, which is what keeps a rename inside the
       * program from turning the allowlist into a silent refusal of everything.
       */
      test("every allowlist pattern names a tool its server provides", () => {
        for (const one of expected.servers) {
          const allowlist = servers[one.server]?.hooks?.tool_allowlist;
          if (allowlist === undefined) continue;
          const dead = allowlist.filter((pattern) => !one.provides.includes(pattern));
          expect(
            dead,
            `${expected.delegate}/tools.yaml: ${one.server}'s tool_allowlist names ` +
              `${dead.join(", ")}, which its program (offering ${one.provides.join(", ")}) does not. ` +
              "A pattern matching nothing is applied as nothing, and inside an allowlist that is " +
              "a refusal of the whole server.",
          ).toEqual([]);
        }
      });
    });
  }

  /**
   * The promise the read-only folders make, read from the folders themselves.
   *
   * Read-only is not the folder's name here but what its tools file does: a delegate
   * handed `files_readonly` is one its caller was told cannot change anything. Nothing
   * else notices an entry added back — `edit` in the allowlist names a tool the program
   * provides, so it is not dead, and the sub-run simply gains the ability to write. A
   * `shell` is the same capability by another route, which is why the read-only tools
   * files carry none.
   */
  test("a delegate handed files_readonly cannot write", () => {
    let readOnly = 0;
    for (const delegate of offeredDelegates()) {
      const servers = delegateServers(delegate);
      const entry = servers.files_readonly;
      if (entry === undefined) continue;
      readOnly += 1;

      // Without this the allowlist matches no name at all, so the server that withheld
      // a tool refuses every one of them. That is a different failure from a widened
      // allowlist and the allowlist cannot show it on its own.
      expect(
        entry.unprefixed,
        `${delegate}/tools.yaml: files_readonly is not unprefixed, so no allowlist pattern matches ` +
          "any name and the sub-run is refused every tool it is offered.",
      ).toBe(true);
      const allowlist = entry.hooks?.tool_allowlist;
      expect(
        allowlist,
        `${delegate}/tools.yaml: files_readonly with no tool_allowlist withholds nothing, ` +
          "which is the whole of what makes this delegate read-only.",
      ).toBeDefined();
      expect(
        (allowlist ?? []).filter((tool) => WRITES.includes(tool)),
        `${delegate} hands its sub-run files_readonly to stop it writing, and its allowlist lets it.`,
      ).toEqual([]);
      expect(
        Object.keys(servers),
        `${delegate} hands its sub-run a shell, which is a way to write.`,
      ).not.toContain("shell");
    }

    // A walk that found no read-only delegate would pass every check above.
    expect(
      readOnly,
      "no delegate is handed files_readonly; check the walk's starting directory",
    ).toBeGreaterThan(0);
  });

  /**
   * The premise the read-only delegates rest on, in the files themselves.
   *
   * `files_readonly` is the same program as `files`, so one allowlist is the whole
   * difference and `provides` is one list for both names. If the two ever stop
   * pointing at the same program, the allowlist stops being the thing that makes the
   * read-only delegate read-only, and the promise table needs rewriting rather than
   * adjusting.
   */
  test("delegate_readonly's files_readonly is the same program as delegate's files", () => {
    const writing = delegateServers("delegate");
    const reading = delegateServers("delegate_readonly");
    expect(reading.files_readonly?.command).toBe(writing.files?.command);
    expect(reading.files_readonly?.args).toEqual(writing.files?.args);
  });

  /**
   * The set a delegate hands its sub-run is what its caller is told it gets: the
   * tool descriptions promise bare names ("its own `grep`, `glob` and `read`"), and
   * every delegate in the table must deliver the names those sentences were written
   * against. A delegate absent from the table is a promise nobody holds — the table
   * is the only statement of the set, so a folder that skips it ships unchecked.
   */
  test("every delegate the roster offers is in the table", () => {
    const held = EXACT_DELEGATE_TOOL_SETS.map((one: DelegateToolSet) => one.delegate).sort();
    expect(
      offeredDelegates(),
      "delegates.yaml offers a folder the promise table does not hold. Add it to " +
        "EXACT_DELEGATE_TOOL_SETS, or its sub-run's tools ship unchecked.",
    ).toEqual(held);
  });
});
