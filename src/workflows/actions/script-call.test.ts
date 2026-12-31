/**
 * script-call.test.ts — where a folded script invocation is allowed to break.
 *
 * A `run:` step calls a deployed script with named flags, and a command with enough
 * arguments is folded with `\` continuations so that no generated line grows past the
 * bound `tests/contract/generated-workflow-line-length.test.ts` holds. Where the fold
 * lands is the whole subject here.
 *
 * A `\` continuation is legal anywhere between words — bash joins the lines before it
 * reads them — so a break between `--defaults` and its path would still RUN. It is wrong
 * anyway: a reviewer of the generated workflow has to reassemble an argument that is one
 * thing, and `atomaton-runner.test.ts` reads that pair as one string because for the step
 * it verifies, it is one string. The break belongs between arguments.
 *
 * The clone script is used as the vehicle because its two flags ARE the pair this went
 * wrong on (#1328's merge: main's step, this branch's folding), and because its `Args`
 * interface gives the values a type.
 */
import { ISOLATED_BUN } from "../../domain/machinery/bun-isolation.ts";
import { describe, expect, test } from "bun:test";
import { ref as cloneDeclaredRepositoriesRef } from "../../entrypoints/machinery/clone-declared-repositories.ts";
import { EXPORTED_MACHINERY, scriptCommandWithArgs, scriptFile } from "./script-call.ts";

/** Long enough that the two arguments cannot share a line however the fold chooses. */
const LONG = "x".repeat(150);
const ARGS = { defaults: `/defaults/${LONG}.yaml`, dest: `/repositories/${LONG}` };

function folded(): string {
  return scriptCommandWithArgs(EXPORTED_MACHINERY, cloneDeclaredRepositoriesRef, ARGS);
}

describe("an invocation too long for one generated line", () => {
  test("is folded, so no line reaches the length the contract forbids", () => {
    const lines = folded().split("\n");
    expect(lines.length, "these arguments cannot fit on one line").toBeGreaterThan(1);
    // 300 is `generated-workflow-line-length.test.ts`'s bound; this module folds at 240.
    for (const line of lines) expect(line.length).toBeLessThanOrEqual(300);
  });

  test("breaks between arguments, never between a flag and the value it names", () => {
    for (const line of folded().split("\n")) {
      expect(line, "a flag left dangling at the end of a line").not.toMatch(/--[a-z-]+ \\$/);
    }
  });

  /**
   * The other half of "the break is only formatting": joined back up, the text is the
   * command the script is meant to receive, in the order the args object gives.
   */
  test("and un-folds to exactly that command", () => {
    const unfolded = folded().replace(/ \\\n\s*/g, " ");
    const script = scriptFile(EXPORTED_MACHINERY, cloneDeclaredRepositoriesRef);
    expect(unfolded).toBe(`${ISOLATED_BUN} run ${script} --defaults "${ARGS.defaults}" --dest "${ARGS.dest}"`);
  });
});
