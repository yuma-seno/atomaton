/**
 * generated-workflow-line-length.test.ts — no generated workflow line is long enough to
 * be folded by something that only meant to reformat it.
 *
 * ## What it pins
 *
 * Every line of every file `bun run synth` writes is at most [`MAX_COLUMNS`] characters.
 *
 * ## Why a length, and not just "is valid YAML"
 *
 * `generated-workflow-syntax.test.ts` (#1331) holds the other end: the files parse. This
 * one holds the property that keeps them parseable through a tool that is not ours.
 * `atomaton-deploy.yml` came back from one release with a 518-character `if:` split at
 * column 500 — the continuation at column 0, inside a quoted expression — which no YAML
 * parser accepts, and GitHub answered with a run that had no jobs at all rather than with
 * a parse error (#1328). Nothing in the tree had written that break; a round trip through
 * a YAML library had, and a bound it never exceeds is what stops it happening again.
 *
 * 300 rather than 500: the release that broke was under the fold, so the fold is not a
 * number to write against. What produces long lines here is a command with many
 * arguments, and those fold at `COMMAND_COLUMNS` (`src/workflows/actions/script-call.ts`)
 * well inside this — a margin that survives an argument or two being added.
 *
 * ## What it does not say
 *
 * Nothing about the SOURCE files: a long line of TypeScript is ordinary, and what reaches
 * the deliverable is only what `synth` writes. Nothing about `dist/` in general either —
 * the runtime scripts are bundled from `src/` and are the build's own copy.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const WORKFLOWS = "dist/.github/workflows";

/** The longest line any generated workflow may hold. See this file's header for why 300. */
const MAX_COLUMNS = 300;

/** The generated workflows, sorted so a failure reads the same way twice. */
function generated(): string[] {
  return readdirSync(WORKFLOWS)
    .filter((name) => name.endsWith(".yml"))
    .sort();
}

/**
 * The over-long lines `contents` holds, as `file:line (columns): the beginning`.
 *
 * `file:line` rather than the line's text alone: what grows here is an expression, and
 * the file and position are what say which one without reproducing it in a failure.
 */
export function overlong(file: string, contents: string): string[] {
  return contents
    .split("\n")
    .flatMap((line, index) =>
      line.length > MAX_COLUMNS ? [`${file}:${index + 1} (${line.length}): ${line.slice(0, 100)}…`] : [],
    );
}

describe("the line length of the workflows this tree generates", () => {
  test(`no line is longer than ${MAX_COLUMNS} characters`, () => {
    const files = generated();
    expect(files.length, "no workflows in dist/; run `bun run synth` first").toBeGreaterThan(0);
    const long = files.flatMap((file) => overlong(file, readFileSync(join(WORKFLOWS, file), "utf8")));
    expect(long, "a line this long can come back folded mid-expression (#1328)").toEqual([]);
  });

  /**
   * The other half, because a detector that never fires is indistinguishable from a tree
   * that is fine: the shape that broke a release is reproduced and has to be caught.
   */
  test("and it catches the line that did break one", () => {
    // The 518-character `if:` a round trip folded at column 500, cut to one line again.
    const folded = `    if: (always() && !cancelled()) && (${"needs.deploy-w1.result == 'success' || ".repeat(12)}true)`;
    expect(folded.length).toBeGreaterThan(MAX_COLUMNS);
    expect(overlong("atomaton-deploy.yml", folded)).toHaveLength(1);
  });
});
