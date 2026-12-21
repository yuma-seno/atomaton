/**
 * run-title-sites.test.ts — a run's display title is made and read in one place.
 *
 * `domain/work/run-title.ts` holds `formatRunTitle` and `parseRunTitle`. Two readers each
 * deciding for themselves what `#N` means is how a title's shape changes under one of them,
 * so a title is not picked apart anywhere else, and each workflow's `run-name` — a GitHub
 * expression that cannot call the function — is held to the function's output.
 */
import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { formatRunTitle, type RunKind } from "../../src/domain/work/run-title.ts";

const THE_ENTRANCE = "src/domain/work/run-title.ts";

/**
 * Check and Deploy runs are titled by a sha or a ref, not by a node, and are found by
 * `includes` on that value. That is a different question from which node a run is about.
 */
const NOT_A_NODE_TITLE: Record<string, string> = {
  "src/adapters/github/merge-signals.ts": "finds a Check run by the head sha its title names",
  "src/adapters/actions/ci-run.ts": "finds a Check run by title",
  "src/adapters/github/workflow-runs.ts": "finds a Check or Deploy run by title",
};

const TITLE_WORD = /display[-_ ]?title/i;
/** A call or literal that takes text apart. */
const PICKS_APART = /\.(?:match|matchAll|exec|test|split|replace|replaceAll|slice|substring|startsWith|endsWith|includes|indexOf)\(|new RegExp\(|=~/;

function sourceFiles(): string[] {
  return readdirSync("src", { recursive: true })
    .map(String)
    .map((name) => join("src", name).replaceAll("\\", "/"))
    .filter((path) => path.endsWith(".ts") && !path.endsWith(".test.ts"));
}

/** Lines of `text` where a display title is handled and picked apart, comments aside. */
export function titleReads(text: string): string[] {
  return text
    .split("\n")
    .filter((line) => !/^\s*(?:\/\/|\*|\/\*)/.test(line))
    .filter((line) => TITLE_WORD.test(line) && PICKS_APART.test(line));
}

describe("the one reader of a run's title", () => {
  test("no module outside run-title.ts picks a display title apart", () => {
    const offenders = sourceFiles()
      .filter((path) => path !== THE_ENTRANCE && !(path in NOT_A_NODE_TITLE))
      .filter((path) => titleReads(readFileSync(path, "utf8")).length > 0);
    expect(offenders, `these read a run title themselves instead of calling parseRunTitle: ${offenders.join(", ")}`).toEqual([]);
  });

  test("the check sees a title read for what it is", () => {
    expect(titleReads("const m = /^#(\\d+)$/.exec(run.displayTitle);")).toHaveLength(1);
    expect(titleReads("run.display_title.includes(sha)")).toHaveLength(1);
    expect(titleReads("parseRunTitle(run.displayTitle)?.number")).toEqual([]);
    expect(titleReads("// displayTitle.split(' ')")).toEqual([]);
  });
});

describe("each run-name is the shape formatRunTitle writes", () => {
  const expressions: [string, RunKind, string | undefined][] = [
    ["atomaton-runner.yml", "turn", "engineer"],
    ["atomaton-entry.yml", "turn", undefined],
    ["atomaton-validate-pr.yml", "turn", undefined],
    ["atomaton-manual-comment.yml", "manual-comment", undefined],
  ];
  for (const [file, kind, agent] of expressions) {
    test(file, () => {
      const name = (Bun.YAML.parse(readFileSync(`dist/.github/workflows/${file}`, "utf8")) as { "run-name": string })["run-name"];
      const rendered = name.replace(/\$\{\{\s*([^}]*?)\s*\}\}/g, (_, expression: string) =>
        /agent/.test(expression) ? "engineer" : "42",
      );
      expect(rendered).toBe(formatRunTitle({ ...(agent === undefined ? {} : { agent }), number: 42, kind }));
    });
  }
});
