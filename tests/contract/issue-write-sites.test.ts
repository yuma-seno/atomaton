/**
 * issue-write-sites.test.ts — nothing may open an issue, or rewrite its title or body,
 * behind `adapters/github/ops/issue.ts`.
 *
 * `ops/label.ts` spells `gh issue edit --add-label`, a label write held by
 * `label-write-sites.test.ts`, so it is exempt from the argv spelling.
 */
import { describe, expect, test } from "bun:test";
import { codeOf, productionSources } from "./source-files.ts";

const COMPONENT = "src/adapters/github/ops/issue.ts";
const LABEL_COMPONENT = "src/adapters/github/ops/label.ts";

const SPELLINGS: Record<string, { pattern: RegExp; exempt?: string }> = {
  "a create or edit command's argv": { pattern: /["'`]issue["'`]\s*,\s*["'`](create|edit)["'`]/, exempt: LABEL_COMPONENT },
  // An argument has to follow, so an error message naming the command is not one.
  "a shell command": { pattern: /\bgh issue (create|edit)\s+["'$-]/ },
  "the REST collection": { pattern: /repos\/[^"'`\n]*\/issues(?=["'`])/ },
  "a REST title or body edit": { pattern: /\/issues\/\$\{[^}]*\}["'`][^\n)]*["'`](title|body)=/ },
  "a GraphQL mutation": { pattern: /\b(createIssue|updateIssue)\s*\(\s*input\b/ },
};

describe("opening and rewriting issues", () => {
  const outside = productionSources().filter((path) => path !== COMPONENT);

  for (const [name, { pattern, exempt }] of Object.entries(SPELLINGS)) {
    test(`is not spelled as ${name} outside the component`, () => {
      const offenders = outside.filter((path) => path !== exempt && pattern.test(codeOf(path)));
      expect(offenders, `call ops/issue.ts instead: ${offenders.join(", ")}`).toEqual([]);
    });
  }
});
