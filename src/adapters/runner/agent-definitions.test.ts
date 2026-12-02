/**
 * agent-definitions.test.ts — the roster a name has to be on, and what it answers when
 * there is no roster to read.
 *
 * `hasAgentDefinition` was tested beside `extract-directive.ts`, which was the only
 * caller; it moved here with the function, and `unknownAgentRefusal` is tested for the
 * one thing a boundary depends on: a directory that cannot be read is an EMPTY roster,
 * never an error and never a made-up name — that emptiness is what makes the boundary
 * accept a name unchecked rather than refusing every handoff.
 *
 * The roster is the deployed one, resolved through `ATOMATON_MACHINERY_ROOT`, so these
 * tests point that variable at a directory they made instead of taking it apart.
 */
import { describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { definedAgents, hasAgentDefinition, unknownAgentRefusal } from "./agent-definitions.ts";

/** A machinery root holding `files` as `.github/atomaton/agent-definitions/<file>`. */
function machineryRootOf(files: string[]): string {
  const root = mkdtempSync(join(tmpdir(), "atomaton-defroot-"));
  const dir = join(root, ".github/atomaton/agent-definitions");
  mkdirSync(dir, { recursive: true });
  for (const file of files) writeFileSync(join(dir, file), "---\nname: x\n---\n");
  return root;
}

function defDirOf(files: string[]): string {
  return join(machineryRootOf(files), ".github/atomaton/agent-definitions");
}

/** Run `body` with `ATOMATON_MACHINERY_ROOT` pointing at `root`. */
function withMachineryRoot<T>(root: string, body: () => T): T {
  const previous = process.env.ATOMATON_MACHINERY_ROOT;
  process.env.ATOMATON_MACHINERY_ROOT = root;
  try {
    return body();
  } finally {
    if (previous === undefined) delete process.env.ATOMATON_MACHINERY_ROOT;
    else process.env.ATOMATON_MACHINERY_ROOT = previous;
  }
}

/**
 * The same bar a line clears, for a name that arrives as a bare value.
 *
 * A person's command carries the name it typed rather than text to be read, and it
 * has to be checked the same way: a name with no definition would fail at
 * `gh workflow run`, which is the moment there is nowhere left to report it.
 */
describe("hasAgentDefinition", () => {
  const dir = defDirOf(["reviewer.md"]);

  test("accepts a name with a definition", () => {
    expect(hasAgentDefinition("reviewer", dir)).toBe(true);
  });

  test("rejects a name with no definition", () => {
    expect(hasAgentDefinition("engineer", dir)).toBe(false);
  });

  test("rejects the empty name, which is nobody", () => {
    expect(hasAgentDefinition("", dir)).toBe(false);
  });
});

describe("definedAgents", () => {
  test("lists every definition by its bare name, sorted", () => {
    expect(definedAgents(defDirOf(["reviewer.md", "engineer.md", "atomaton.md"]))).toEqual([
      "atomaton",
      "engineer",
      "reviewer",
    ]);
  });

  test("leaves out what is not a definition", () => {
    expect(definedAgents(defDirOf(["reviewer.md", "notes.txt", "README"]))).toEqual(["reviewer"]);
  });

  test("answers an empty list for a directory that is not there", () => {
    expect(definedAgents(join(tmpdir(), "atomaton-defdir-does-not-exist"))).toEqual([]);
  });
});

describe("unknownAgentRefusal", () => {
  test("names the roster a refused name is not on", () => {
    const root = machineryRootOf(["reviewer.md", "engineer.md"]);
    const refusal = withMachineryRoot(root, () => unknownAgentRefusal("yuma-seno"))!;
    // The name as it arrived, and the names that would have worked: the caller's next
    // turn is the only thing that can fix it, and this message is all it gets.
    expect(refusal).toContain("`yuma-seno`");
    expect(refusal).toContain("Agents that do have a definition: engineer, reviewer.");
  });

  test("says nothing about a name that has a definition", () => {
    const root = machineryRootOf(["reviewer.md", "engineer.md"]);
    expect(withMachineryRoot(root, () => unknownAgentRefusal("engineer"))).toBeUndefined();
  });

  test("says nothing about the empty name, which is nobody", () => {
    expect(unknownAgentRefusal("")).toBeUndefined();
  });

  test("accepts unchecked when no roster can be read", () => {
    // An unset `ATOMATON_MACHINERY_ROOT` in a process outside the machinery tree is the
    // case this exists for: nothing can be judged, which is not the same as nothing
    // being allowed, so the name goes through and the log says why.
    const root = machineryRootOf([]);
    rmSync(join(root, ".github"), { recursive: true, force: true });
    expect(withMachineryRoot(root, () => unknownAgentRefusal("yuma-seno"))).toBeUndefined();
  });
});
