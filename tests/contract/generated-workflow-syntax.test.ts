/**
 * generated-workflow-syntax.test.ts — every workflow `bun run synth` writes is YAML.
 *
 * ## What it pins, and what it is defending against
 *
 * The workflows in `dist/.github/workflows/` are the deliverable's own pipeline: they
 * are shipped to adopters and they are what THIS repository runs. `dist/` is the
 * release, so a file here that no YAML parser accepts is a release whose workflow is
 * rejected at load time — GitHub then creates a run with no jobs and fails it, with
 * nothing in the log pointing at the file. That is #1328, and it happened on a release
 * whose generated `if:` lines had come back hard-wrapped at 500 characters.
 *
 * The tests below hold both ends: that the files this tree generates parse, and that
 * the same call rejects the damage when it is put back in. The second half is what
 * makes the first worth anything — a parser that accepts everything would pass the
 * first half on the incident's own asset.
 *
 * ## Why `js-yaml` and not the parser already in the tree
 *
 * `Bun.YAML` is the runtime's own parser, and `bun run synth` is the runtime's own
 * writer: one reading the other is the arrangement that lets a shared blind spot
 * through unnoticed. `js-yaml` is an independent YAML 1.2 implementation, and it is
 * already in `node_modules` through the workflow generator (`@github-actions-workflow-ts/cli`).
 *
 * GitHub Actions itself parses with the go-yaml family, which this is not — so this
 * check cannot claim to accept exactly what GitHub accepts. It rejects what the
 * incident shipped, which is the thing it was written for; anything go-yaml is
 * stricter about and this is not remains unmeasured here.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { loadAll } from "js-yaml";
import { hardWrap, WRAP_COLUMN } from "./hard-wrap.ts";

const WORKFLOWS = "dist/.github/workflows";

/** The generated workflows, sorted so a failure reads the same way twice. */
function generated(): string[] {
  return readdirSync(WORKFLOWS)
    .filter((name) => name.endsWith(".yml"))
    .sort();
}

/** What a YAML parser finds wrong with `text`, as one line naming the file. */
function problems(name: string, text: string): string[] {
  try {
    loadAll(text, { filename: name });
    return [];
  } catch (error) {
    return [`${name}: ${(error as Error).message}`];
  }
}

/**
 * A workflow in the shape the incident broke, reduced to the one thing about it that
 * mattered: one job whose `if:` is longer than the wrap column, in a file that is
 * otherwise unremarkable. Derived from the real `atomaton-deploy.yml` condition that
 * came back as `needs.plan-deploy.out` + `puts.w5 == '[]')))`.
 */
const WORKFLOW = [
  "name: atomaton-deploy",
  "on:",
  "  workflow_call:",
  "jobs:",
  "  dispatch-new-tags:",
  `    if: \${{ always() && (${Array.from({ length: 12 }, (_, wave) => `(needs.plan-deploy.outputs.w${wave} == '[]')`).join(" && ")}) }}`,
  "    runs-on: ubuntu-latest",
  "    steps:",
  "      - run: echo dispatch",
  "",
].join("\n");

describe("the workflows this tree generates", () => {
  test("every one of them parses as YAML", () => {
    const files = generated();
    expect(files.length, "no workflows in dist/; run `bun run synth` first").toBeGreaterThan(0);
    for (const file of files) {
      expect(problems(file, readFileSync(join(WORKFLOWS, file), "utf8")), file).toEqual([]);
    }
  });

  /**
   * The reversed half, and the reason the check above is not decoration: put the
   * incident's damage back into a valid workflow and this parser has to refuse it. The
   * fixture is not a copy of the asset that shipped — that file is not in the tree —
   * but the damage is the incident's: a newline at column 500, the continuation at
   * column 0, inside a long `if:`.
   */
  test("a line hard-wrapped at 500 characters is refused", () => {
    const long = WORKFLOW.split("\n").some((line) => line.length > WRAP_COLUMN);
    expect(long, `the fixture must be longer than ${WRAP_COLUMN} characters to be wrapped`).toBe(true);
    expect(problems("fixture.yml", WORKFLOW), "the fixture is valid YAML before the damage").toEqual([]);

    const damaged = problems("damaged.yml", hardWrap(WORKFLOW));
    expect(damaged.length, "a workflow hard-wrapped at 500 characters was accepted as YAML").toBeGreaterThan(0);
    expect(damaged[0], "the finding names the file it is about").toStartWith("damaged.yml:");
  });
});
