/**
 * issue-close-sites.test.ts — nothing may close an issue behind
 * `adapters/github/ops/issue.ts`.
 *
 * A workflow step's own shell script cannot import a component, so one that closes an
 * issue would be listed here as an exemption. None does today.
 */
import { describe, expect, test } from "bun:test";
import { codeOf, productionSources } from "./source-files.ts";

const COMPONENT = "src/adapters/github/ops/issue.ts";

const SPELLINGS: Record<string, RegExp> = {
  "the argv": /["'`]issue["'`]\s*,\s*["'`]close["'`]/,
  "a shell command": /\bgh issue close\b/,
  "a REST field": /["'`]state=closed["'`]/,
  "a REST body": /\bstate["']?\s*:\s*["']closed["']/,
  "the GraphQL mutation": /\bcloseIssue\s*\(\s*input\b/,
};

describe("issue closes", () => {
  const outside = productionSources().filter((path) => path !== COMPONENT);

  for (const [name, spelling] of Object.entries(SPELLINGS)) {
    test(`are not spelled as ${name} outside the component`, () => {
      const offenders = outside.filter((path) => spelling.test(codeOf(path)));
      expect(offenders, `call ops/issue.ts instead: ${offenders.join(", ")}`).toEqual([]);
    });
  }
});
