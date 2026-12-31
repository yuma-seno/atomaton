/**
 * machinery-code.test.ts — the three classes an update sorts a release's paths into.
 *
 * ## The failure this exists for
 *
 * A path that is in none of the classes is not refused by anything: the update's plan
 * walks the release, asks each path what it is, and a path nothing answers for is one
 * no update ever writes or merges — an adopter's copy of it silently stops moving. The
 * classes are therefore held to the tree here, from the release's own side
 * (`src/content/` and the generated ruleset), rather than restated as a second list.
 *
 * The second failure is the exception. `.github/atomaton-release.json` is
 * machine-side, and the tempting simplification is to fold it into
 * [`isMachineryCodePath`] so that "what an update replaces" is one predicate. That
 * would put the version ledger in the set the first-stage check compares byte for
 * byte, and — for a caller reading "what does a run execute" — in a set that has
 * nothing to do with execution.
 */
import { describe, expect, test } from "bun:test";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  DEFINITION_PATHS,
  MACHINERY_OVERWRITE_EXCEPTIONS,
  isAgentInstructionPath,
  isDefinitionPath,
  isMachineryCodePath,
  isOverwrittenByUpdate,
} from "./machinery-code.ts";
import { RELEASE_MANIFEST, RULESETS_DIR, USER_ROOT } from "./machinery-layout.ts";

/**
 * Every path a release ships under `.github/atomaton/`, as `build-dist.ts` produces it.
 *
 * `src/content/` is copied there verbatim (`BUILT_FROM`), and the ruleset is the one
 * shipped path written from source rather than copied — `deployment-contract.test.ts`
 * holds both ends of that mapping to the trees that exist.
 */
function shippedUnderUserRoot(): string[] {
  const found: string[] = [];
  const walk = (dir: string, prefix: string): void => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) walk(path, `${prefix}/${entry}`);
      else found.push(`${prefix}/${entry}`);
    }
  };
  walk("src/content", USER_ROOT);
  found.push(`${RULESETS_DIR}/main.json`);
  return found;
}

describe("the machinery, as a run sees it", () => {
  test("the runtime and the workflows are executed, and the definitions are not", () => {
    expect(isMachineryCodePath(".github/atomaton-runtime/scripts/run.ts")).toBe(true);
    expect(isMachineryCodePath(".github/workflows/atomaton-check.yml")).toBe(true);
    expect(isMachineryCodePath(`${USER_ROOT}/config.yaml`)).toBe(false);
    expect(isMachineryCodePath(`${USER_ROOT}/agent-definitions/engineer.md`)).toBe(false);
  });

  /**
   * The ledger is data: nothing executes it, so a reader asking what a run runs must
   * not be handed it.
   */
  test("the release ledger is not machinery code", () => {
    expect(isMachineryCodePath(RELEASE_MANIFEST)).toBe(false);
  });
});

describe("what an update replaces", () => {
  test("machinery code, and the ledger that is not code", () => {
    expect(isOverwrittenByUpdate(".github/atomaton-runtime/tools/packages.json")).toBe(true);
    expect(isOverwrittenByUpdate(".github/workflows/atomaton-check.yml")).toBe(true);
    expect(isOverwrittenByUpdate(RELEASE_MANIFEST)).toBe(true);
  });

  /** The exception is one exact path, and a near-miss is not it. */
  test("the exception is the ledger's path, not a prefix of it", () => {
    expect(MACHINERY_OVERWRITE_EXCEPTIONS).toEqual([RELEASE_MANIFEST]);
    expect(isOverwrittenByUpdate(`${RELEASE_MANIFEST}.bak`)).toBe(false);
    expect(isOverwrittenByUpdate(`${RELEASE_MANIFEST}/x`)).toBe(false);
  });

  test("a definition is merged, never replaced", () => {
    for (const path of shippedUnderUserRoot()) {
      expect(isOverwrittenByUpdate(path), `${path} is a project's, and replacing it is the defect this split exists for`).toBe(
        false,
      );
    }
  });
});

describe("what an update merges", () => {
  test("every path a release ships under the project's root is a definition path", () => {
    const shipped = shippedUnderUserRoot();
    expect(shipped).toContain(`${USER_ROOT}/README.md`);
    expect(shipped).toContain(`${USER_ROOT}/config.yaml`);
    expect(shipped).toContain(`${RULESETS_DIR}/main.json`);
    expect(shipped.filter((path) => !isDefinitionPath(path))).toEqual([]);
  });

  test("the entry itself and anything under it, for a directory and for a file", () => {
    expect(isDefinitionPath(`${USER_ROOT}/skills/delivery/conventions/SKILL.md`)).toBe(true);
    expect(isDefinitionPath(`${USER_ROOT}/skills`)).toBe(true);
    expect(isDefinitionPath(`${USER_ROOT}/config.yaml`)).toBe(true);
    expect(isDefinitionPath(`${USER_ROOT}/delegates/delegate/agent.md`)).toBe(true);
  });

  /**
   * A path a project keeps where no release ships anything is in no class — and `/` is
   * what keeps a sibling directory that shares a prefix out of the class.
   */
  test("a path no release ships, and siblings that share a prefix, are in no class", () => {
    expect(isDefinitionPath(`${USER_ROOT}/scripts/publish-release.sh`)).toBe(false);
    expect(isDefinitionPath(`${USER_ROOT}/skills-old/conventions/SKILL.md`)).toBe(false);
    expect(isDefinitionPath(RELEASE_MANIFEST)).toBe(false);
    expect(isDefinitionPath(".github/atomaton-runtime/scripts/run.ts")).toBe(false);
  });

  test("the class is the layout's own paths, not a second list of literals", () => {
    expect(DEFINITION_PATHS).toContain(`${USER_ROOT}/config.yaml`);
    expect(DEFINITION_PATHS).toContain(`${USER_ROOT}/rulesets`);
  });
});

describe("which changes an agent has to take in", () => {
  test("definitions, delegates, skills and the prompt template, and nothing else a project tunes", () => {
    const paths = [
      "agent-definitions/engineer.md",
      "delegates/delegate/agent.md",
      "skills/testing/SKILL.md",
      "prompt-template.md",
      "config.yaml",
      "models.yaml",
      "rulesets/main.json",
      "README.md",
      "skills-old/testing/SKILL.md",
    ].map((path) => `${USER_ROOT}/${path}`);
    expect(paths.filter(isAgentInstructionPath)).toEqual(paths.slice(0, 4));
  });
});
